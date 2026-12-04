# Sitara media worker: one long-lived Python process so the speech model and the browser load once.
# Protocol: one JSON object per line on stdin -> one JSON object per line on stdout, matched by "id".
#   {"id":1,"op":"transcribe","path":"in.oga"}                      -> {"id":1,"ok":true,"text":"...","language":"hi"}
#   {"id":2,"op":"speak","text":"...","voice":"hi-IN-SwaraNeural","out":"x.ogg"} -> {"id":2,"ok":true,"path":"x.ogg","seconds":4.1}
#   {"id":3,"op":"render","html":"<html>..","out":"x.png","width":1080,"height":1350} -> {"id":3,"ok":true,"path":"x.png"}
#   {"id":4,"op":"preview","page_html":..,"stage_html":..,"bezel_html":..,"screen":{..},"out_dir":..,"stem":..}
#        -> {"id":4,"ok":true,"slices":[jpg..],"video":"x.mp4","page":"x-page.png"}
#   {"id":5,"op":"film","page_html":..,"film_html":..,"hole":{..},"laptop":{..},"out_dir":..,"stem":..}
#        -> {"id":5,"ok":true,"video":"x.mp4" (720x1280, ~16 s),"slices":[jpg..],"page":"x-page.png"}
# Run with `py -3 -I worker.py` (isolated mode, so nothing in this folder can shadow a library).
import asyncio
import json
import os
import subprocess
import sys
import tempfile
import time

sys.stdout.reconfigure(encoding="utf-8")
sys.stdin.reconfigure(encoding="utf-8")

# small: ~14 s for a 7 s note on this CPU (turbo took ~40 s); only used when Gemini speech-to-text fails.
WHISPER_MODEL = os.environ.get("SITARA_WHISPER_MODEL", "Systran/faster-whisper-small")
# The model is already in the local Hugging Face cache; without this the hub check can hang for minutes.
os.environ.setdefault("HF_HUB_OFFLINE", "1")
FFMPEG = os.environ.get("FFMPEG", "ffmpeg")

_whisper = None
_browser = None
_pw = None


def whisper():
    global _whisper
    if _whisper is None:
        # Windows Application Control blocks PyAV's DLL on this machine. faster-whisper imports av at module load but
        # only needs it to decode files; a stub lets it import, and ffmpeg decodes the audio instead (decode_pcm).
        import types

        if "av" not in sys.modules:
            try:
                import av  # noqa: F401
            except ImportError:
                sys.modules["av"] = types.ModuleType("av")
        from faster_whisper import WhisperModel

        # CPU only on this machine; int8 keeps a 10 s voice note at a few seconds.
        _whisper = WhisperModel(WHISPER_MODEL, device="cpu", compute_type="int8")
    return _whisper


def decode_pcm(path):
    """16 kHz mono float32 samples via ffmpeg (what faster-whisper expects)."""
    import numpy as np

    raw = subprocess.run(
        [FFMPEG, "-nostdin", "-loglevel", "error", "-i", path, "-f", "s16le", "-ac", "1", "-ar", "16000", "-"],
        capture_output=True, check=True, stdin=subprocess.DEVNULL,
    ).stdout
    return np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0


def transcribe(path):
    segments, info = whisper().transcribe(decode_pcm(path), beam_size=1, vad_filter=True)
    text = " ".join(s.text.strip() for s in segments).strip()
    return {"text": text, "language": info.language, "probability": round(info.language_probability, 3)}


async def speak(text, voice, out, rate="+0%"):
    import edge_tts

    mp3 = out + ".mp3"
    await edge_tts.Communicate(text, voice, rate=rate).save(mp3)
    # Telegram shows a voice bubble only for OGG/Opus.
    subprocess.run(
        [FFMPEG, "-nostdin", "-y", "-loglevel", "error", "-i", mp3, "-c:a", "libopus", "-b:a", "48k", "-ar", "48000", "-ac", "1", out],
        check=True, stdin=subprocess.DEVNULL,
    )
    os.remove(mp3)
    probe = subprocess.run(
        [FFMPEG.replace("ffmpeg", "ffprobe") if FFMPEG.endswith("ffmpeg") else "ffprobe",
         "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", out],
        capture_output=True, text=True, stdin=subprocess.DEVNULL,
    )
    try:
        seconds = round(float(probe.stdout.strip()), 1)
    except ValueError:
        seconds = None
    return {"path": out, "seconds": seconds}


async def browser():
    global _browser, _pw
    if _browser is None or not _browser.is_connected():
        from playwright.async_api import async_playwright

        _pw = await async_playwright().start()
        _browser = await _pw.chromium.launch(channel="chrome")
    return _browser


async def render(html, out, width, height, dpr=1, full=False, transparent=False):
    b = await browser()
    page = await b.new_page(viewport={"width": width, "height": height}, device_scale_factor=dpr)
    try:
        await page.set_content(html, wait_until="load")
        await page.wait_for_timeout(150)
        await page.screenshot(path=out, type="png", full_page=full, omit_background=transparent)
    finally:
        await page.close()
    return {"path": out}


def smoother(p):
    """ffmpeg expression: smootherstep of p (already clipped to 0..1), a soft ease-in-out for the scroll."""
    return f"(({p})*({p})*({p})*(({p})*(({p})*6-15)+10))"


def scroll_expr(stops, t0, move, hold):
    """Scroll offset (px) over time: from 0 through each stop, easing `move` s and resting `hold` s at every stop."""
    parts, prev = [], 0
    for i, y in enumerate(stops):
        start = t0 + i * (move + hold)
        p = f"clip((t-{start:.3f})/{move:.3f},0,1)"
        parts.append(f"{y - prev}*{smoother(p)}")
        prev = y
    return "+".join(parts) or "0"


def pick_stops(tops, span, count=4):
    """Scroll stops at section starts spread down the page, the last one the very bottom."""
    if span <= 0:
        return []
    stops = []
    for f in [i / count for i in range(1, count)]:
        target = span * f
        near = min(tops, key=lambda y: abs(y - target)) if tops else target
        y = near if abs(near - target) < span * 0.16 else target
        y = int(max(0, min(span, y)))
        if not stops or y - stops[-1] > span * 0.12:
            stops.append(y)
    if not stops or span - stops[-1] > 40:
        stops.append(span)
    return stops


async def _page(html, w, h, dpr):
    b = await browser()
    page = await b.new_page(viewport={"width": w, "height": h}, device_scale_factor=dpr)
    await page.set_content(html, wait_until="load")
    await page.evaluate("document.fonts.ready.then(() => 1)")
    return page


async def preview(msg):
    """Homepage preview: crisp phone-screen slices for an album + a 1080x1920 video.
    msg: page_html, stage_html, bezel_html, screen {x,y,w,h}, out_dir, stem.
    Video: title card (stage_html in data-mode=title) -> the phone on the stage with the page's hero entering (CSS
    animations stepped frame by frame) -> eased stops at section starts down the page -> end card (data-mode=end).
    The page's bottom action bar ([data-actbar]) is cut out once and laid over every screen, as on a real phone.
    A page or stage without those hooks still works (no bar, the stage repeats as title and end)."""
    from PIL import Image

    t_start = time.time()
    tm = {}
    out_dir, stem, sc = msg["out_dir"], msg["stem"], msg["screen"]
    tmp = tempfile.mkdtemp(prefix=stem + "-", dir=out_dir)
    page_png = os.path.join(out_dir, stem + "-page.png")
    bar_png = os.path.join(tmp, "bar.png")
    stage_png, title_png, end_png = (os.path.join(tmp, f"{n}.png") for n in ("stage", "title", "end"))
    bezel_png = os.path.join(tmp, "bezel.png")

    # 1. The page at 2x (780 px wide; 844 CSS px is one phone screen), animations finished.
    page = await _page(msg["page_html"], 390, 844, 2)
    try:
        await page.evaluate("document.getAnimations().forEach(a => a.finish())")
        has_bar = await page.evaluate("!!document.querySelector('[data-actbar]')")
        bar_h = 0
        if has_bar:
            bar = page.locator("[data-actbar]")
            await bar.screenshot(path=bar_png)
            bar_h = await page.evaluate("document.querySelector('[data-actbar]').getBoundingClientRect().height")
            await page.evaluate("document.querySelector('[data-actbar]').style.display='none'")
        tops = await page.evaluate(
            "[...document.body.children].filter(e => e.offsetHeight > 140).map(e => e.getBoundingClientRect().top + scrollY)")
        await page.screenshot(path=page_png, type="png", full_page=True)
    finally:
        await page.close()
    import base64
    import io

    with Image.open(page_png) as full:
        first = full.convert("RGB").crop((0, 0, full.width, min(full.height, 1688)))
        first.thumbnail((452, 980))
        buf = io.BytesIO()
        first.save(buf, "JPEG", quality=88)
    glimpse = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()
    tm["page"] = time.time() - t_start

    # 2. Hero entrance frames at the exact screen size (dpr = screen width / 390).
    fps = 30
    dpr = sc["w"] / 390
    vh = round(sc["h"] / dpr)
    hero_secs = 2.0
    page = await _page(msg["page_html"], 390, vh, dpr)
    n_frames = 0
    try:
        has_anim = await page.evaluate("document.getAnimations().length")
        if has_bar:
            await page.evaluate("document.querySelector('[data-actbar]').style.display='none'")
        steps = int(hero_secs * fps) if has_anim else 1
        for i in range(steps):
            ms = i * 1000 / fps
            await page.evaluate(f"document.getAnimations().forEach(a => {{ a.pause(); a.currentTime = {ms}; }})")
            await page.screenshot(path=os.path.join(tmp, f"h{i:03d}.jpg"), type="jpeg", quality=90)
            n_frames += 1
    finally:
        await page.close()
    tm["hero"] = time.time() - t_start

    # 3. Stage, title card, end card (one page, three modes), and the transparent bezel.
    b = await browser()
    page = await b.new_page(viewport={"width": 1080, "height": 1920})
    try:
        await page.set_content(msg["stage_html"], wait_until="load")
        await page.evaluate("document.fonts.ready.then(() => 1)")
        await page.screenshot(path=stage_png, type="png")
        await page.evaluate("u => { const g = document.querySelector('[data-glimpse]'); if (g) { g.src = u; return g.decode().catch(() => 0); } }", glimpse)
        for mode, out in (("title", title_png), ("end", end_png)):
            await page.evaluate(f"document.documentElement.dataset.mode = '{mode}'")
            await page.screenshot(path=out, type="png")
    finally:
        await page.close()
    await render(msg["bezel_html"], bezel_png, 1080, 1920, transparent=True)
    tm["stage"] = time.time() - t_start

    # 4. Album: three phone screens starting at section tops, each with the action bar at its foot.
    img = Image.open(page_png).convert("RGB")
    w, h = img.size
    screen_h = 1688
    bar_img = Image.open(bar_png).convert("RGB") if has_bar and os.path.exists(bar_png) else None
    span_css = max(0, h / 2 - 844)
    if h <= screen_h:
        tops_px = [0]
    else:
        want = [0, span_css * 0.38, span_css * 0.72]
        tops_px = []
        for f in want:
            near = min(tops, key=lambda y: abs(y - f)) if tops and f > 0 else f
            y = near if abs(near - f) < 300 else f
            tops_px.append(int(min(h - screen_h, max(0, y * 2))))
    slices = []
    for i, top in enumerate(dict.fromkeys(tops_px)):
        part = os.path.join(out_dir, f"{stem}-s{i + 1}.jpg")
        shot = img.crop((0, top, w, min(h, top + screen_h)))
        if bar_img is not None and shot.height == screen_h:
            shot.paste(bar_img.resize((w, round(bar_img.height * w / bar_img.width))), (0, screen_h - round(bar_img.height * w / bar_img.width)))
        shot.save(part, "JPEG", quality=90)
        slices.append(part)
    tm["slices"] = time.time() - t_start

    # 5. Video.
    scaled_h = round(h * sc["w"] / w / 2) * 2
    span = max(0, scaled_h - sc["h"])
    tops_scaled = [round(y * sc["w"] / 390) for y in tops]
    stops = pick_stops(tops_scaled, span)
    move, hold, t0 = 0.8, 0.95, 0.25
    scroll_secs = t0 + len(stops) * (move + hold) + 0.2 if stops else 1.0
    title_secs, end_secs, xf = 1.9, 2.0, 0.45
    hero_len = n_frames / fps if n_frames > 1 else 0.6
    seg_b = hero_len + scroll_secs
    total = title_secs + seg_b + end_secs - 2 * xf
    bar_vh = round(bar_h * sc["w"] / 390) if has_bar else 0
    video = os.path.join(out_dir, stem + ".mp4")
    norm = f"fps={fps},format=yuv420p,setsar=1"
    hero_in = ["-framerate", str(fps), "-i", os.path.join(tmp, "h%03d.jpg")] if n_frames > 1 else ["-i", os.path.join(tmp, "h000.jpg")]

    def still(i, secs, pre="", fmt="format=yuv420p,"):
        # Decode a still ONCE and repeat it in memory: `-loop 1` re-decoded the tall page PNG for every frame (~10 s).
        return f"[{i}:v]{pre}{fmt}loop=loop=-1:size=1:start=0,settb=1/{fps},setpts=N,trim=duration={secs:.3f},fps={fps},setsar=1"

    hero_chain = (f"[4:v]scale={sc['w']}:{sc['h']},{norm},trim=duration={hero_len},setpts=PTS-STARTPTS[hero]" if n_frames > 1
                  else still(4, hero_len, f"scale={sc['w']}:{sc['h']},") + "[hero]")
    fc = [
        # A: title card, faded up from black.
        still(0, title_secs) + "[A]",
        # B: hero frames then the eased scroll, on the stage, under the bar and the bezel.
        hero_chain,
        still(2, scroll_secs, f"scale={sc['w']}:{scaled_h},") + f",crop={sc['w']}:{sc['h']}:0:'{scroll_expr(stops, t0, move, hold)}'[scroll]",
        "[hero][scroll]concat=n=2:v=1:a=0[screen]",
        still(1, seg_b) + "[stage]",
        f"[stage][screen]overlay={sc['x']}:{sc['y']}:shortest=1[s1]",
    ]
    inputs = ["-i", title_png, "-i", stage_png, "-i", page_png, "-i", bezel_png, *hero_in, "-i", end_png]
    if has_bar:
        inputs += ["-i", bar_png]
        fc.append(still(6, seg_b, f"scale={sc['w']}:{bar_vh},", "") + "[bar]")
        fc.append(f"[s1][bar]overlay={sc['x']}:{sc['y'] + sc['h'] - bar_vh}:shortest=1[s2]")
    else:
        fc.append("[s1]null[s2]")
    fc += [
        still(3, seg_b, "", "format=rgba,") + "[bz]",
        f"[s2][bz]overlay=0:0:shortest=1,{norm},trim=duration={seg_b}[B]",
        still(5, end_secs) + "[C]",
        f"[A][B]xfade=transition=smoothup:duration={xf}:offset={title_secs - xf:.3f}[AB]",
        f"[AB][C]xfade=transition=fade:duration={xf}:offset={title_secs + seg_b - 2 * xf:.3f},format=yuv420p[o]",
    ]
    subprocess.run(
        [FFMPEG, "-nostdin", "-y", "-loglevel", "error", *inputs,
         "-filter_complex", ";".join(fc), "-map", "[o]", "-t", f"{total:.3f}", "-r", str(fps),
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-threads", "4", "-movflags", "+faststart", video],
        check=True, capture_output=True, stdin=subprocess.DEVNULL,
    )
    tm["video"] = time.time() - t_start
    import shutil

    shutil.rmtree(tmp, ignore_errors=True)
    return {"page": page_png, "slices": slices, "video": video, "height": h, "seconds": round(total, 2),
            "stops": stops, "timings": {k: round(v, 2) for k, v in tm.items()}}


async def film(msg):
    """Preview FILM v4 (harsh review 2026-12-05): a ~16 s 720x1280 film of THEIR site, see cards.mjs previewFilmHtml.
    msg: page_html (their homepage), film_html (layers, html[data-mode]), hole {x,y,w,h} and laptop {x,y,w,h} in 1080x1920
    CSS px, out_dir, stem, slices (bool, default false: 3 phone screens for an album fallback).
    P (9.4 s): their site fills the frame from frame 0 under their name (the thumbnail), a slow zoom out of the hero, the
    WhatsApp button called out, an eased scroll to their services, an EXAMPLE WhatsApp message sliding up.
    L (2.4 s): the desktop site in a laptop + a small phone. E (4.6 s): the offer and the next step over their dimmed site.
    Chrome renders each layer once; ffmpeg makes all motion (no per-frame screenshots)."""
    from PIL import Image, ImageDraw, ImageFilter
    import base64
    import io
    import shutil

    t_start = time.time()
    tm = {}
    out_dir, stem, hole, lap = msg["out_dir"], msg["stem"], msg["hole"], msg["laptop"]
    tmp = tempfile.mkdtemp(prefix=stem + "-", dir=out_dir)
    P = lambda n: os.path.join(tmp, n)  # noqa: E731
    page_png = os.path.join(out_dir, stem + "-page.png")
    S = 2 / 3                      # 1080x1920 CSS -> 720x1280 video
    OW, OH, fps = 720, 1280, 30
    hx, hy, hw, hh = round(hole["x"] * S), round(hole["y"] * S), round(hole["w"] * S), round(hole["h"] * S)
    hw -= hw % 2
    hh -= hh % 2

    # 1. Their page at phone width, 2x: full screenshot, the action bar cut out, section tops.
    page = await _page(msg["page_html"], 390, 844, 2)
    try:
        await page.evaluate("document.getAnimations().forEach(a => a.finish())")
        has_bar = await page.evaluate("!!document.querySelector('[data-actbar]')")
        bar_h = 0
        if has_bar:
            await page.locator("[data-actbar]").screenshot(path=P("bar.png"))
            bar_h = await page.evaluate("document.querySelector('[data-actbar]').getBoundingClientRect().height")
            await page.evaluate("document.querySelector('[data-actbar]').style.display='none'")
        tops = await page.evaluate(
            "[...document.querySelectorAll('body > *, body > * > section, main > *, section')].filter(e => e.offsetHeight > 140).map(e => e.getBoundingClientRect().top + scrollY)")
        # Bottom of the hero headline: frame 0 must show the whole headline (it was cut at the action bar).
        h1_bottom = await page.evaluate("(() => { const h = document.querySelector('h1'); return h ? h.getBoundingClientRect().bottom + scrollY : 0; })()")
        await page.screenshot(path=page_png, type="png", full_page=True)
    finally:
        await page.close()
    tm["page"] = time.time() - t_start

    # 2. The same page at desktop width (top 1.9 screens) for the laptop.
    b = await browser()
    dpage = await b.new_page(viewport={"width": 1280, "height": 800})
    try:
        await dpage.set_content(msg["page_html"], wait_until="load")
        await dpage.evaluate("document.fonts.ready.then(() => 1)")
        await dpage.evaluate("document.getAnimations().forEach(a => a.finish())")
        await dpage.evaluate("(() => { const b = document.querySelector('[data-actbar]'); if (b) b.style.display = 'none'; })()")
        await dpage.screenshot(path=P("desk_full.png"), type="png", clip={"x": 0, "y": 0, "width": 1280, "height": 1520})
    finally:
        await dpage.close()
    tm["desk"] = time.time() - t_start

    # 3. From the phone page: the hero crop (zoom source), the small phone, the dimmed end-card background.
    k = hw / 390                                   # video px per CSS px of their page
    view_css = hh / k - (bar_h if has_bar else 0)  # page height visible above the action bar
    # 130 css px under the headline (was 56): the action-button callout sits there and must not cover the headline (round 3).
    y0_css = max(0, h1_bottom + 130 - view_css) if h1_bottom else 0
    with Image.open(page_png) as full:
        pw, ph = full.size
        src_h = round(hh * pw / hw)
        y0_src = min(max(0, ph - src_h), round(y0_css * pw / 390))
        hero = full.convert("RGB").crop((0, y0_src, pw, min(ph, y0_src + src_h)))
    y0v = round(y0_src * hw / pw)                  # the same offset in video px (start of the scroll)
    hero.save(P("hero.png"))
    first = hero.crop((0, 0, pw, min(hero.height, round(pw * 844 / 390))))
    mini_w, mini_h, rim = 196, 424, 8
    shot = first.resize((mini_w, round(first.height * mini_w / first.width))).crop((0, 0, mini_w, mini_h))
    mini = Image.new("RGBA", (mini_w + 2 * rim, mini_h + 2 * rim), (0, 0, 0, 0))
    ImageDraw.Draw(mini).rounded_rectangle((0, 0, mini.width - 1, mini.height - 1), radius=34, fill=(17, 18, 20, 255))
    mask = Image.new("L", (mini_w, mini_h), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, mini_w - 1, mini_h - 1), radius=27, fill=255)
    mini.paste(shot, (rim, rim), mask)
    mini.save(P("mini.png"))
    bgimg = hero.copy()
    bgimg.thumbnail((540, 960))
    bgimg = bgimg.filter(ImageFilter.GaussianBlur(2))
    buf = io.BytesIO()
    bgimg.save(buf, "JPEG", quality=80)
    end_bg = "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()

    # 4. Every layer of the film from one page load, at 720x1280.
    fpage = await b.new_page(viewport={"width": 1080, "height": 1920}, device_scale_factor=S)
    try:
        await fpage.set_content(msg["film_html"], wait_until="load")
        await fpage.evaluate("document.fonts.ready.then(() => 1)")
        await fpage.evaluate("u => document.documentElement.style.setProperty('--bg', `url(${u})`)", end_bg)
        for mode, transparent in (("frame", True), ("cw", True), ("chat", True), ("desk", False), ("end", False)):
            await fpage.evaluate(f"document.documentElement.dataset.mode = '{mode}'")
            await fpage.screenshot(path=P(f"{mode}.png"), type="png", omit_background=transparent)
    finally:
        await fpage.close()
    tm["stills"] = time.time() - t_start

    # 5. Album fallback (off by default: the film is the preview now).
    slices = []
    if msg.get("slices", False):
        img = Image.open(page_png).convert("RGB")
        w, h = img.size
        bar_img = Image.open(P("bar.png")).convert("RGB") if has_bar and os.path.exists(P("bar.png")) else None
        span_css = max(0, h / 2 - 844)
        want = [0, span_css * 0.38, span_css * 0.72] if h > 1688 else [0]
        tops_px = []
        for f in want:
            near = min(tops, key=lambda y: abs(y - f)) if tops and f > 0 else f
            y = near if abs(near - f) < 300 else f
            tops_px.append(int(min(max(0, h - 1688), max(0, y * 2))))
        for i, top in enumerate(dict.fromkeys(tops_px)):
            part = os.path.join(out_dir, f"{stem}-s{i + 1}.jpg")
            cut = img.crop((0, top, w, min(h, top + 1688)))
            if bar_img is not None and cut.height == 1688:
                bh = round(bar_img.height * w / bar_img.width)
                cut.paste(bar_img.resize((w, bh)), (0, 1688 - bh))
            cut.save(part, "JPEG", quality=88)
            slices.append(part)

    # 6. Timeline and the ffmpeg graph.
    scaled_h = round(ph * hw / pw / 2) * 2
    span = max(0, scaled_h - hh)
    after_hero = sorted(t for t in tops if t > max(420, h1_bottom + 40))
    y1 = min(span, round(after_hero[0] * k) - 30) if after_hero else round(span * 0.35)
    # Stops are relative to y0v (where the hero frame left off).
    stops = [max(0, y1 - y0v)] if span > y0v else []
    # V4.1 (harsh review round 2): ownership 0-2 s (their hero + name), customer utility 2-5 s (the action-button callout,
    # then the EXAMPLE customer message over the hero), their services 5-8.6 s, laptop, then the offer.
    Z, xf = 5.2, 0.3                               # hero segment (zoom, callout, example message); cross-fades
    t0, move, hold = 0.2, 1.0, 2.2
    Sg = t0 + move + hold                          # scroll to their services
    Pt = Z + Sg
    L, E = 2.4, 4.8
    total = Pt + L + E - 2 * xf
    lx, ly, lw, lh = round(lap["x"] * S), round(lap["y"] * S), round(lap["w"] * S), round(lap["h"] * S)
    lw -= lw % 2
    lh -= lh % 2
    with Image.open(P("desk_full.png")) as dimg:
        dh = round(dimg.height * lw / dimg.width / 2) * 2
    pan = max(0, min(dh - lh, 220))
    bar_vh = round(bar_h * k) if has_bar else 0
    chat_at, chat_out = 2.4, Z - 0.45
    video = os.path.join(out_dir, stem + ".mp4")
    norm = f"fps={fps},format=yuv420p,setsar=1"
    zf = int(Z * fps)

    def still(i, secs, pre="", fmt="format=yuv420p,"):
        return f"[{i}:v]{pre}{fmt}loop=loop=-1:size=1:start=0,settb=1/{fps},setpts=N,trim=duration={secs:.3f},fps={fps},setsar=1"

    inputs = []

    def inp(path):
        inputs.extend(["-i", path])
        return len(inputs) // 2 - 1

    i_hero, i_page, i_frame, i_cw, i_chat = inp(P("hero.png")), inp(page_png), inp(P("frame.png")), inp(P("cw.png")), inp(P("chat.png"))
    i_desk, i_dshot, i_mini, i_end = inp(P("desk.png")), inp(P("desk_full.png")), inp(P("mini.png")), inp(P("end.png"))
    i_bar = inp(P("bar.png")) if has_bar else None
    ease_chat = smoother(f"clip((t-{chat_at:.2f})/0.5,0,1)")
    fc = [
        # P: the hero zooms out slowly to the exact first scroll frame, then the eased scroll to their services.
        f"[{i_hero}:v]scale={hw}:-2,zoompan=z='1.07-0.07*{smoother(f'min(on/{zf - 1},1)')}':x='iw/2-iw/zoom/2':y=0:d={zf}:s={hw}x{hh}:fps={fps},{norm}[z]",
        still(i_page, Sg, f"scale={hw}:{scaled_h},") + f",crop={hw}:{hh}:0:'{y0v}+{scroll_expr(stops, t0, move, hold)}'[sc]",
        "[z][sc]concat=n=2:v=1:a=0[site]",
        f"color=c=0x0a0a0c:s={OW}x{OH}:r={fps}:d={Pt:.3f},format=yuv420p[p0]",
        f"[p0][site]overlay={hx}:{hy}:shortest=1[p1]",
    ]
    if has_bar:
        fc += [still(i_bar, Pt, f"scale={hw}:{bar_vh},", "") + "[bar]", f"[p1][bar]overlay={hx}:{hy + hh - bar_vh}[p2]"]
    else:
        fc.append("[p1]null[p2]")
    fc += [
        still(i_frame, Pt, "", "format=rgba,") + "[fr]",
        "[p2][fr]overlay=0:0[p3]",
        still(i_cw, Pt, "", "format=rgba,") + f",fade=t=in:st=0.9:d=0.3:alpha=1,fade=t=out:st={chat_at - 0.15:.2f}:d=0.3:alpha=1[cw]",
        f"[p3][cw]overlay=0:'16*(1-clip((t-0.9)/0.3,0,1))'[p4]",
        still(i_chat, Pt, "", "format=rgba,") + f",fade=t=in:st={chat_at:.2f}:d=0.35:alpha=1,fade=t=out:st={chat_out:.2f}:d=0.35:alpha=1[ch]",
        f"[p4][ch]overlay=0:'260*(1-{ease_chat})',{norm}[P]",
        # L: their desktop site in the laptop, panning; a small phone slides in at the front.
        still(i_desk, L) + "[l0]",
        still(i_dshot, L, f"scale={lw}:{dh},") + f",crop={lw}:{lh}:0:'{pan}*{smoother(f'clip((t-0.3)/{L - 0.6},0,1)')}'[ds]",
        f"[l0][ds]overlay={lx}:{ly}[l1]",
        still(i_mini, L, "", "format=rgba,") + "[mn]",
        f"[l1][mn]overlay='-260+320*{smoother('clip((t-0.2)/0.5,0,1)')}':{OH - 440 - 150},{norm}[L]",
        # E: the offer and the next step over their own (dimmed) site.
        still(i_end, E) + f",{norm}[E]",
        f"[P][L]xfade=transition=slideleft:duration={xf}:offset={Pt - xf:.3f}[PL]",
        f"[PL][E]xfade=transition=fade:duration={xf}:offset={Pt + L - 2 * xf:.3f},format=yuv420p[o]",
    ]
    subprocess.run(
        [FFMPEG, "-nostdin", "-y", "-loglevel", "error", *inputs,
         "-filter_complex", ";".join(fc), "-map", "[o]", "-t", f"{total:.3f}", "-r", str(fps),
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "22", "-threads", "0", "-movflags", "+faststart", video],
        check=True, capture_output=True, stdin=subprocess.DEVNULL,
    )
    tm["video"] = time.time() - t_start
    shutil.rmtree(tmp, ignore_errors=True)
    return {"page": page_png, "slices": slices, "video": video, "width": OW, "height": OH, "seconds": round(total, 2),
            "stops": stops, "timings": {k2: round(v, 2) for k2, v in tm.items()}}


async def handle(msg):
    op = msg.get("op")
    t0 = time.time()
    if op == "transcribe":
        res = await asyncio.to_thread(transcribe, msg["path"])
    elif op == "speak":
        res = await speak(msg["text"], msg["voice"], msg["out"], msg.get("rate", "+0%"))
    elif op == "render":
        res = await render(msg["html"], msg["out"], int(msg.get("width", 1080)), int(msg.get("height", 1350)),
                           float(msg.get("dpr", 1)), bool(msg.get("full")), bool(msg.get("transparent")))
    elif op == "preview":
        res = await preview(msg)
    elif op == "film":
        res = await film(msg)
    elif op == "ping":
        res = {"pong": True}
    elif op == "warm":
        # Only the browser: whisper is a rare fallback now (Gemini hears voice notes) and loading it at start took
        # 48-238 s on this PC, during which every render and voice note waited.
        await browser()
        res = {"warm": True}
    else:
        raise ValueError(f"unknown op {op}")
    res["ms"] = int((time.time() - t0) * 1000)
    return res


async def main():
    loop = asyncio.get_running_loop()
    reader = asyncio.StreamReader()
    await loop.connect_read_pipe(lambda: asyncio.StreamReaderProtocol(reader), sys.stdin)

    async def run(msg):
        try:
            res = await handle(msg)
            out = {"id": msg.get("id"), "ok": True, **res}
        except Exception as e:  # report every failure to the caller; the bot decides the fallback
            out = {"id": msg.get("id"), "ok": False, "error": f"{type(e).__name__}: {e}"}
        sys.stdout.write(json.dumps(out, ensure_ascii=False) + "\n")
        sys.stdout.flush()

    while True:
        line = await reader.readline()
        if not line:
            break
        line = line.decode("utf-8").strip()
        if not line:
            continue
        try:
            msg = json.loads(line)
        except json.JSONDecodeError:
            continue
        asyncio.create_task(run(msg))


if __name__ == "__main__":
    if sys.platform == "win32":
        # Proactor loop cannot connect_read_pipe on a console stdin; read stdin on a thread instead.
        async def main_win():
            q: asyncio.Queue = asyncio.Queue()
            loop = asyncio.get_running_loop()

            def pump():
                for raw in sys.stdin:
                    loop.call_soon_threadsafe(q.put_nowait, raw)
                loop.call_soon_threadsafe(q.put_nowait, None)

            import threading

            threading.Thread(target=pump, daemon=True).start()

            async def run(msg):
                try:
                    res = await handle(msg)
                    out = {"id": msg.get("id"), "ok": True, **res}
                except Exception as e:
                    out = {"id": msg.get("id"), "ok": False, "error": f"{type(e).__name__}: {e}"}
                sys.stdout.write(json.dumps(out, ensure_ascii=False) + "\n")
                sys.stdout.flush()

            while True:
                raw = await q.get()
                if raw is None:
                    break
                raw = raw.strip()
                if not raw:
                    continue
                try:
                    msg = json.loads(raw)
                except json.JSONDecodeError:
                    continue
                asyncio.create_task(run(msg))

        asyncio.run(main_win())
    else:
        asyncio.run(main())
