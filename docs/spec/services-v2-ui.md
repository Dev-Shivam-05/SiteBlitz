# Services v2 UI (2026-12-03)

Owner's request via the Director: every service gets a proper section on /services and its own detail page (developer
job support was missing), and home, services and client work get "a clearly better, modern look" with the brand colours
and fonts kept (BRAND.md allows no change; tokens stay redesign v4, D15).

The session ran without the owner on the line, so spec-lock could not wait for a one-word approval. The values below
were decided in the session and are listed here so they can be overruled row by row.

| # | Item | Locked value |
|---|---|---|
| 1 | Tokens and fonts | Unchanged: void / surface / raised / ink / muted / faint / volt / line; Mona Sans 800 display, Instrument Serif accent, DM Sans text. No inline hex in components. |
| 2 | New service | `/services/developer-job-support` (people): pairing, debugging, code review, a new stack on real tasks, task planning, mock interviews. Custom quote. Never proxy work (FAQ says so). Stacks named: only those this studio builds with. |
| 3 | Service visuals | `src/components/site/ServiceVisual.tsx`: one HTML/CSS UI fragment per service (websites = the real SS Rentals capture in a browser frame; SEO result + JSON-LD; app + admin panel; Sitara chat quoting offer.ts; CRM board; content week + business profile; resume + profile; code review diff; job-alerts group; care checklist). `aria-hidden`, no captions, no counts or results. |
| 4 | Visual ground | `.sv`: raised ground, 28 px blueprint grid, volt radial light at the top right. |
| 5 | Loops | CSS only, 1.2-3.6 s cycles (pulse 3 s, float 3.6 s, typing dots 1.5 s, caret 1.2 s); off under reduced motion. |
| 6 | Hover | Cards lift 2 px (`-translate-y-0.5`) with a volt/50 border; photos zoom 1.03 inside their frame; included cards draw a 2 px volt top line. |
| 7 | /services | Hero (kept) -> jump index of all 9 services (pills, 44 px tall) -> businesses stack (websites, SEO & GEO, apps, chatbots & AI, CRM & software, marketing) -> people stack (career help, developer job support, job alerts; investments "coming soon" note) -> website rows (kept) -> fit -> process -> close. |
| 8 | Panel stack | `.svc-panel`, radius 28 px, surface ground. At >= 1024 x 720: sticky, `top: 96px + i x 14px`, height `min(600px, 100vh - 210px)`, 14vh scroll each; Motion.tsx `[data-stack]` dims the panel beneath (existing scene, first use). Below that: a plain list, gap 16 px. Panel grid 5fr text / 7fr visual; text first on phones. |
| 9 | Home "What we do" | Bento on 12 columns: websites 6 x 2 rows, apps / chatbots / CRM / marketing 3 each; people: career help / job support / job alerts 4 each; investments as a dashed line. Radius 24 px; visual 224 px tall (websites fills its card). |
| 10 | Service detail hero | Priced pages keep the giant price. Quoted pages show their visual (5:4, radius 24 px) with "Price: custom quote, in writing" and the timeline under it instead of the word "Quote". |
| 11 | Client work | SS Rentals in a browser frame (real host in the address bar) with the phone capture overlapping, two actions (Open the live site, Ask for one like it), then the five facts as tiles (5 columns desktop, 2 tablet, 1 phone). Same component on home and /work; the project is listed once (clientWork.ts). |

## Verification
- `npm test`, `npm run typecheck`, `npm run build`.
- `scripts/shoot.mjs` at 1440 and 390 for /, /services, every /services/* page and /work, normal and `--rm`
  (overflow and console errors reported by the script).
