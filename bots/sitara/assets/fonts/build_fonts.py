"""Builds the display fonts Sitara's homepage previews embed (bots/sitara/assets/fonts/*.woff2).

Why: the previews render in headless Chrome from an HTML string (no network at render time, no file:// access), so each
font is embedded as a base64 data URI. Only the Latin glyphs a preview can use are kept, so each file stays small.
Body text uses DM Sans and the heavy grotesque Mona Sans from src/fonts (the site's own, already subset).

  1. downloads each family from the Google Fonts CSS2 API with `text=` set to CHARS (one woff2 with those glyphs);
  2. narrows variable axes with fontTools' instancer where the preview needs only part of the range.
Characters outside CHARS fall back to the next font in the CSS stack (Nirmala UI, Yu Gothic, Dubai for scripts).

Run (Python 3 with fontTools and brotli):  py -3 -I bots/sitara/assets/fonts/build_fonts.py
All families are SIL Open Font License 1.1; subsetting and embedding are permitted.
"""
import io
import os
import re
import urllib.parse
import urllib.request

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

OUT = os.path.dirname(os.path.abspath(__file__))
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0 Safari/537.36"

CHARS = "".join(chr(c) for c in range(0x20, 0x7F)) + "".join(chr(c) for c in range(0xA0, 0x100)) + "".join(
    chr(c)
    for c in (
        0x2010, 0x2011, 0x2013, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2032, 0x2033,
        0x20B9, 0x20AC, 0x20A6, 0x2122, 0x2190, 0x2192, 0x2197, 0x2212, 0x00D7, 0x2605, 0x2713,
    )
)

FONTS = [
    # (output file, CSS2 family spec, axis limits for the instancer or None)
    ("fraunces.woff2", "Fraunces:opsz,wght@9..144,400..700", {"wght": (400, 700)}),
    ("fraunces-italic.woff2", "Fraunces:ital,opsz,wght@1,9..144,400..600", {"wght": (400, 600)}),
    ("instrument-serif.woff2", "Instrument+Serif", None),
    ("instrument-serif-italic.woff2", "Instrument+Serif:ital@1", None),
    ("bricolage.woff2", "Bricolage+Grotesque:opsz,wght@12..96,500..800", {"wght": (500, 800)}),
    ("manrope.woff2", "Manrope:wght@400..800", None),
]


def fetch(url: str) -> bytes:
    with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
        return r.read()


def main() -> None:
    text = urllib.parse.quote(CHARS)
    for name, family, limits in FONTS:
        css = fetch(f"https://fonts.googleapis.com/css2?family={family}&text={text}&display=swap").decode()
        urls = re.findall(r"url\((https://[^)]+)\)", css)
        if len(urls) != 1:
            raise SystemExit(f"{name}: expected one file, got {len(urls)}")
        data = fetch(urls[0])
        if limits:
            font = TTFont(io.BytesIO(data))
            font = instancer.instantiateVariableFont(font, limits)
            font.flavor = "woff2"
            buf = io.BytesIO()
            font.save(buf)
            data = buf.getvalue()
        with open(os.path.join(OUT, name), "wb") as f:
            f.write(data)
        print(f"{name}: {len(data) // 1024} KB")


if __name__ == "__main__":
    main()
