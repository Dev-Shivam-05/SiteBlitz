# Sitara media worker: one long-lived Python process so the speech model and the browser load once.
# Protocol: one JSON object per line on stdin -> one JSON object per line on stdout, matched by "id".
#   {"id":1,"op":"transcribe","path":"in.oga"}                      -> {"id":1,"ok":true,"text":"...","language":"hi"}
#   {"id":2,"op":"speak","text":"...","voice":"hi-IN-SwaraNeural","out":"x.ogg"} -> {"id":2,"ok":true,"path":"x.ogg","seconds":4.1}
#   {"id":3,"op":"render","html":"<html>..","out":"x.png","width":1080,"height":1350} -> {"id":3,"ok":true,"path":"x.png"}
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
        capture_output=True, check=True,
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
        [FFMPEG, "-y", "-loglevel", "error", "-i", mp3, "-c:a", "libopus", "-b:a", "48k", "-ar", "48000", "-ac", "1", out],
        check=True,
    )
    os.remove(mp3)
    probe = subprocess.run(
        [FFMPEG.replace("ffmpeg", "ffprobe") if FFMPEG.endswith("ffmpeg") else "ffprobe",
         "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", out],
        capture_output=True, text=True,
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


async def render(html, out, width, height):
    b = await browser()
    page = await b.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
    try:
        await page.set_content(html, wait_until="load")
        await page.wait_for_timeout(150)
        await page.screenshot(path=out, type="png")
    finally:
        await page.close()
    return {"path": out}


async def handle(msg):
    op = msg.get("op")
    t0 = time.time()
    if op == "transcribe":
        res = await asyncio.to_thread(transcribe, msg["path"])
    elif op == "speak":
        res = await speak(msg["text"], msg["voice"], msg["out"], msg.get("rate", "+0%"))
    elif op == "render":
        res = await render(msg["html"], msg["out"], int(msg.get("width", 1080)), int(msg.get("height", 1350)))
    elif op == "ping":
        res = {"pong": True}
    elif op == "warm":
        await asyncio.to_thread(whisper)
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
