# Sitara media worker: one long-lived Python process so the speech model and the browser load once.
# Protocol: one JSON object per line on stdin -> one JSON object per line on stdout, matched by "id".
#   {"id":1,"op":"transcribe","path":"in.oga"}                      -> {"id":1,"ok":true,"text":"...","language":"hi"}
#   {"id":2,"op":"speak","text":"...","voice":"hi-IN-SwaraNeural","out":"x.ogg"} -> {"id":2,"ok":true,"path":"x.ogg","seconds":4.1}
#   {"id":3,"op":"render","html":"<html>..","out":"x.png","width":1080,"height":1350} -> {"id":3,"ok":true,"path":"x.png"}
#   {"id":4,"op":"preview","page_html":..,"stage_html":..,"bezel_html":..,"screen":{..},"out_dir":..,"stem":..}
#        -> {"id":4,"ok":true,"slices":[jpg..],"video":"x.mp4","page":"x-page.png"}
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


def ease_expr(hold, move, span):
    """ffmpeg expression for the scroll offset: still for `hold` s, smoothstep over `move` s, then still."""
    p = f"clip((t-{hold})/{move},0,1)"
    return f"({span})*({p})*({p})*(3-2*({p}))"


async def preview(msg):
    """Homepage preview: crisp phone-screen slices for an album + a scrolling video inside a phone on the stage.
    msg: page_html, stage_html, bezel_html, screen {x,y,w,h}, out_dir, stem."""
    from PIL import Image

    out_dir, stem, sc = msg["out_dir"], msg["stem"], msg["screen"]
    page_png = os.path.join(out_dir, stem + "-page.png")
    stage_png = os.path.join(out_dir, stem + "-stage.png")
    bezel_png = os.path.join(out_dir, stem + "-bezel.png")
    # The page at 2x (780 px wide); 844 CSS px is one phone screen.
    await render(msg["page_html"], page_png, 390, 844, dpr=2, full=True)
    await render(msg["stage_html"], stage_png, 1080, 1920)
    await render(msg["bezel_html"], bezel_png, 1080, 1920, transparent=True)

    img = Image.open(page_png).convert("RGB")
    w, h = img.size
    screen_h = 1688
    slices = []
    tops = [0] if h <= screen_h else [0, max(0, (h - screen_h) // 2), h - screen_h]
    for i, top in enumerate(dict.fromkeys(tops)):
        part = os.path.join(out_dir, f"{stem}-s{i + 1}.jpg")
        img.crop((0, top, w, min(h, top + screen_h))).save(part, "JPEG", quality=90)
        slices.append(part)

    # Video: the page scaled to the screen width, scrolled top -> bottom with an ease, under the bezel.
    scaled_h = round(h * sc["w"] / w / 2) * 2
    span = max(0, scaled_h - sc["h"])
    hold, move, total = 1.2, 6.4, 9.0
    video = os.path.join(out_dir, stem + ".mp4")
    fc = (
        f"[1:v]scale={sc['w']}:{scaled_h},crop={sc['w']}:{sc['h']}:0:'{ease_expr(hold, move, span)}'[s];"
        f"[0:v][s]overlay={sc['x']}:{sc['y']}[v];[v][2:v]overlay=0:0,format=yuv420p[o]"
    )
    subprocess.run(
        [FFMPEG, "-nostdin", "-y", "-loglevel", "error",
         "-loop", "1", "-framerate", "30", "-i", stage_png,
         "-loop", "1", "-framerate", "30", "-i", page_png,
         "-loop", "1", "-framerate", "30", "-i", bezel_png,
         "-filter_complex", fc, "-map", "[o]", "-t", str(total), "-r", "30",
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "21", "-movflags", "+faststart", video],
        check=True, capture_output=True, stdin=subprocess.DEVNULL,
    )
    for f in (stage_png, bezel_png):
        try:
            os.remove(f)
        except OSError:
            pass
    return {"page": page_png, "slices": slices, "video": video, "height": h}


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
