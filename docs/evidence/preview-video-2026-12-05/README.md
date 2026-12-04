# Preview film v4: evidence (2026-12-05, S5)

Render command: `node bots/sitara/preview-lab.mjs --film --only h-navsari-food,p-max-gu,p-min-hi,jp-ramen,us-dentist,in-salon --out <dir>`.
All six are fictional lab samples (preview-lab.mjs). The output is one 720x1280, 30 fps H.264 video of 15.8 s, about 1.4-1.8 MB.

`sheet.jpg` shows all six cases. `<case>-f1..f6.jpg` are frames taken at 0, 2.0, 5.6, 8.6 and 10.9 s, then 0.8 s before the end.
`h-navsari-food-sample.mp4` is one full video: the friend's case, a fictional Navsari restaurant that asked for "minimalist and modern" and did not like the colours.

## What each frame shows
- f1 (t=0, Telegram thumbnail): their site, with their name in the top bar and the hero headline fully visible.
  The frame also carries "sample photo", "photos, services = sample" and "by SiteBlitz".
- f2: the WhatsApp callout pointing at the real action bar button. The text is in their language.
- f3: the page scrolls to services and prices.
- f4: an example customer WhatsApp message slides up. It is labelled "EXAMPLE" and as the kind of message that reaches them.
- f5: the same site on a laptop, with the phone beside it (2.4 s).
- f6: the end card holds for 4.6 s. It shows their name, "This could be your website", and the real Launch price for their market (₹7,999 in India, US$299 abroad).
  Below that come the split ("half now, half after you see the site"), "2 working days after your details" (from offer.ts), and "Tap Order below / or tell me what to change".

## Render times (whole job: page render, desktop shot, stills, ffmpeg)
| Case | Language | Market | Render, run 1 | Render, run 2 |
|---|---|---|---|---|
| in-salon | Roman Hindi | IN, ₹ | 15.5 s (first in the run, warm-up) | 16.8 s (first in the run) |
| jp-ramen | English | JP, US$ | 13.3 s | - |
| us-dentist | English | US, US$ | 16.2 s | - |
| p-min-hi | Devanagari Hindi | IN, ₹ | 33.4 s (machine load spike, stills step 21 s) | 11.1 s |
| p-max-gu | Gujarati | IN, ₹ | 13.0 s | - |
| h-navsari-food | Roman Hindi | IN, ₹ | 9.3 s | - |

The median is 13.2 s, and 5 of the 7 timed runs finished in under 17 s.
The old preview (album plus a 12 s scroll video) took 28.5 s for the same friend case.
The worker splits the job into page, desk, stills and video steps; each step's time is in the lab output. ffmpeg is the biggest step, at about 5-7 s.
If the film fails, the preview falls back to the old album and video (sitara.mjs sendPreview; `SITARA_PREVIEW_FILM=0` forces the fallback).

## Known limits
- One run hit 33 s while the PC was busy (AnyDesk plus other sessions). The worker gives the film 90 s before it falls back.
- The laptop shot is small on a phone screen (2.4 s by design, after the debate round 1 advice: laptop at most 2.5 s).
- Photos are licensed stand-ins (assets/CREDITS.md). The dosa and Gujarati thali photos were added for this round.
