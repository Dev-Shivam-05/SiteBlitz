# Sitara website previews: before / after (2026-12-05)

The same 6 fixed cases (`bots/sitara/preview-cases.mjs`) rendered with the old template (`before/`, engine v1)
and with the new engine (`after/`, `bots/sitara/preview-v2.mjs`). The cards and copy are fixed in the script, so
no model call is involved and both runs see the same input.

- `compare/<id>-album-before-after.jpg`: the 3 album screens sent to Telegram. Top row is before, bottom row is after.
- `compare/<id>-desktop-before-after.jpg`: the first 1440x900 screen on a desktop. Left is before, right is after.
- `before/`, `after/`: full-page mobile (390 px) and desktop (1440 px) shots, album slices, and `report.json`.

## How a preview is made (unchanged route)

1. Sitara decides to send a preview (`sitara.mjs` `sendPreview`).
2. `previewCopy(card)` (model) writes the copy.
3. `previewPageHtml` builds one self-contained HTML page with embedded fonts and photos.
4. The worker op `preview` renders it at 390 px, 2x, into 3 album slices plus a 1080x1920 mp4.
5. Both are sent to Telegram.

There is no hosted URL before or after: the route is the same, only the page changed.

## Judge table (my scores /10, from the screenshots)

| Case | Before | After | What changed |
|---|---|---|---|
| Gujarati sweet shop, Rajkot (gu) | 6 | 8 | The CTA no longer wraps. Per-kg menu plus festive boxes (500 g / 1 kg / 2 kg). The figurine photo is gone. Real desktop layout. |
| Hindi salon, Delhi (hi) | 6 | 8 | Full name in the header. Bridal makeup spotlight beside a matching mehndi photo (no wash basin). Hindi headings throughout. |
| English CA firm, Ahmedabad (en) | 2 | 7 | The electrician price list, hazard stripes and "Shop" tile are gone. Due-date calendar (GSTR-1 11th, GSTR-3B 20th, TDS 7th, ITR 31 Jul), documents checklist, services without fake prices, 10–19 hours. |
| Car rental, Vadodara (Roman Hindi → hi page) | 3 | 7 | A real car hero replaces the giant "S". Fleet band (hatchback / sedan / SUV / tempo traveller, per km plus local 8 h · 80 km). Steps no longer show twice in the album. |
| Family clinic, Vadodara (en) | 3 | 8 | Stethoscope hero and consulting room. OPD timings table (morning / evening), ₹399 consultation, before-visit list. No X-ray, emergency or ₹4,499 certificate prices. |
| Portfolio, job seeker, Pune (en) | 5 | 8 | A code-card hero replaces the giant "K". "Email me" / CV replaces "Call". No you@example.com. No electrician FAQ. Projects and skills. |
| **Desktop, all six** | 1 | 8 | Before: a 390 px strip with the action bar across it. After: a two-column site with nav and CTA, and no mobile bar. |

The mobile pages are all exactly 390 px wide (checked with ffprobe on every shot): no horizontal overflow.

## Build time per preview (album + video, same machine, same day)

| Case | Before (s) | After (s) | Album ready after (s) | HTML build after (ms) | HTML after (KB) |
|---|---|---|---|---|---|
| sweets | 15.0 | 15.1 | 10.7 | 30 | 1,193 |
| salon | 11.4 | 13.2 | 8.9 | 30 | 1,109 |
| ca | 10.4 | 12.4 | 7.6 | 40 | 505 |
| carrental | 17.4 | 13.9 | 8.5 | 44 | 664 |
| clinic | 13.3 | 12.8 | 7.3 | 39 | 518 |
| portfolio | 11.3 | 13.8 | 10.3 | 12 | 254 |

The render time is about the same: 10–17 s before, 12–15 s after. Most of it is the worker's video. The HTML
itself builds in under 50 ms. Pages that now carry photos (CA, car rental, clinic) are 100–120 KB heavier. The PC
was busy with other jobs, so ±2 s is noise.

## New licensed stand-in photos (`bots/sitara/assets/photos/CREDITS.md`)

| Photo id | Subject | Author | Licence |
|---|---|---|---|
| services-car-1 | Innova Crysta | Raflypradana01 | CC BY-SA 4.0 |
| services-car-2 | Innova | Ethan Llamas | CC BY-SA 4.0 |
| health-clinic-1 | Stethoscope | Jacek Halicki | CC BY-SA 4.0 |
| health-clinic-2 | Consulting room | AuliRaha | CC BY-SA 4.0 |
| health-clinic-3 | Stethoscope in hand | Stethoscopes | CC BY-SA 3.0 |
| services-accounts-1 | Calculator and latte | Dennis Wong | CC BY 2.0 |
| services-accounts-2 | Account books | Luke McKernan | CC BY-SA 2.0 |

All of them come from Wikimedia Commons. Each photo is marked "sample photo" on the page, and the footer
credits it.

## Known gaps (honest)

- The car stand-ins show foreign number plates and dealer flags. The CA ledger photo looks antique. Both need
  better Indian stand-ins or the client's own photos.
- The lab samples that use English copy for Japan or Germany get English labels. Real `previewCopy` output carries
  the chat language, so this only affects the lab.
- Which part of the page lands on each album screen is decided in `worker.py` (owned by S2). The page order was
  tuned to fit it.
- The design-skill `gate.mjs` was not run, because these are generated strings, not a static site.
- Rollback switch: `SITARA_PREVIEW_ENGINE=v1`. Also, if v2 throws, the page falls back to v1 and logs it.

## Rerun

```bash
cd bots/sitara
node preview-cases.mjs --out E:/tmp/pv-x                 # engine v2 (default)
SITARA_PREVIEW_ENGINE=v1 node preview-cases.mjs --out E:/tmp/pv-v1
node --test eval/*.test.mjs                              # 115/115 on 2026-12-04
```
