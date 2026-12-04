# Preview film v4.1: evidence (2026-12-05, S5)

The frames, `sheet.jpg` and the sample video are **v4.1**: the changes after debate round 2 are listed below. v4 is in git history (commit fa07888).

Render command: `node bots/sitara/preview-lab.mjs --film --only h-navsari-food,p-max-gu,p-min-hi,jp-ramen,us-dentist,in-salon --out <dir>`.
All six are fictional lab samples (preview-lab.mjs). The output is one 720x1280, 30 fps H.264 video of 15.2 s (v4 was 15.8 s), about 1.4-1.8 MB.

`sheet.jpg` shows all six cases. `<case>-f1..f6.jpg` are frames taken at 0, 1.8, 3.6, 7.4 and 9.6 s, then 0.8 s before the end.
`h-navsari-food-sample.mp4` is one full video: the friend's case, a fictional Navsari restaurant that asked for "minimalist and modern" and did not like the colours.

## What each frame shows (v4.1)
- f1 (t=0, the Telegram thumbnail): their site with their name in the top bar and the hero headline fully visible.
  "sample photo", "photos, services, prices = sample" and "by SiteBlitz" are on screen.
- f2 (1.8 s): the callout for the site's real main button (WhatsApp / LINE / Book), in their language.
- f3 (3.6 s): an EXAMPLE customer message from a customer of their trade, labelled as an example.
- f4 (7.4 s): the page scrolls to their services and sample prices.
- f5 (9.6 s): the same site on a laptop, with the phone in front.
- f6 (end): the end card shows their name, "This could be your website", the Launch price for their market, the exact split, the delivery term and the next step.

## Render times, v4 (whole job: page render, desktop shot, stills, ffmpeg)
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

## v4.1 (after debate round 2)
- Order of the film: their hero and name (0-2 s), then the button callout, then at 2.4 s the EXAMPLE customer message (it was at about 8.6 s in v4).
  After that comes the scroll to their services, the laptop (2.4 s) and the end card (4.8 s).
- The callout and the example panel follow the site's real main button. Japan says "Customers message you on LINE" with a LINE panel.
  The US says "Customers book right here" with a "Booking request" panel. India says WhatsApp. v4 said WhatsApp everywhere.
- The end card shows the exact split from offer.ts: ₹4,000 now and ₹3,999 after the site is seen (US$150 + US$149 abroad). It says "all your details" for the delivery clock.
- Labels now read "photos, services, prices = sample". The film caption also says prices are sample and that third-party hosting is not included.
- The note reads "aisa message aapko aa sakta hai" (it was "aap tak aayega").
- Accent text on the dark overlays is lightened until it is readable.
- After "Another colour" the end card asks "Naya colour kaisa laga?", with Liked it / Change more buttons and no Order push.
- `themes-chooser-h-navsari-food.png` is sent on a second "Another colour" tap: three themes of their real page, picked with buttons A, B and C (render 2.0-2.5 s).

| Case | v4.1 render (quiet PC, about 23:30 IST) |
|---|---|
| in-salon | 6.7 s (first in the run) |
| jp-ramen | 5.2 s |
| us-dentist | 4.5 s |
| p-min-hi | 5.6 s |
| p-max-gu | 4.9 s |
| h-navsari-food | 4.8 s |

## v4.2 (after debate round 3)
- The hero crop leaves 130 css px under the headline (was 56). The callout now sits over the body line, not the headline.
  The `h-navsari-food-*` and `us-dentist-*` frames and the sample video are v4.2 (render 7.6 s and 12.4 s while another job ran); the sheet is still v4.1.
- Maroon, navy, teal and green themes carry their own background tint and text colour (round 3 values: maroon bg #f7ebdd and text #57202b,
  navy bg #eaf0f8 and text #142b49). The theme chooser image is re-rendered with them.
- sendPreview renders the fallback still alongside the film. The film has a hard 22 s deadline (was 90 s), then the still goes out with the same caption and buttons.
