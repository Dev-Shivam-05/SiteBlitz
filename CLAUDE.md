# SiteBlitz — Project Rules

Next.js 15 App Router marketing site + first-party analytics + single-operator admin panel.
Map: [docs/PROJECT_MAP.md](docs/PROJECT_MAP.md) · Risks: [docs/RISK.md](docs/RISK.md) · Verification: [docs/VERIFY.md](docs/VERIFY.md)

## Commands
- dev `npm run dev` → http://localhost:3000 · build `npm run build`
- `npm run typecheck` works again (P5, 2026-10-31: ~4 s, ~500 MB) and `npm run build` now fails on type errors.
  The old >2.9 GB OOM came from an untyped `model()` helper in `src/lib/models.ts` — keep schemas typed `new Schema<XDoc>`.
- `npm test` → vitest tests over the SSRF guard and the admin auth gate. No linter exists.
- **Never `npm run build` while `next dev` is live** — shared `.next` gives a bogus
  `TypeError: a[d] is not a function` prerender failure. Kill dev first; check for orphan children.
- On Windows, stopping the background `npm run dev` / `npm start` shell **leaves the `next` child alive on :3000**
  (bit three times on 2026-10-31: a stale server answered every check, a new dev silently took :3001).
  After stopping, list `node.exe` processes whose command line contains `E:TempSiteBlitz
ode_modules` and stop those PIDs.
- Visual QA: `node scripts/shoot.mjs --pages /,/work --widths 320,375,1440 [--rm] [--full] [--cookie sb_admin=<jwt>]`
  (flags horizontal overflow + console errors). Lab perf: `node scripts/vitals.mjs --pages / --runs 3` against `npm start`.
  Git Bash needs `MSYS_NO_PATHCONV=1` or `/` page args get rewritten to Windows paths.
- PowerShell 5.1 has no `&&`. Separate commands, or `;`.
- `shoot.mjs --full` prints the viewport size, but the PNG is full height; `--dpr 2` for crisp assets,
  `--eval "<js>"` (async allowed) to inspect or click in the real browser. Native `loading="lazy"` images
  never loaded in headless shots; images that are the proof (demo cards) use `loading="eager"`.
- Start/stop servers as background tasks and stop them with TaskStop; broad `Stop-Process` patterns are blocked.
  A stale `.next` can fail the build with `ENOENT edge-runtime-webpack.js`: re-run `npm run build` (deleting `.next` is blocked).
- `node_modules` can be missing on this device: `npm ci` first. Marketing captures (`public/demos/*`) come from
  `next start`: dev mode stamps the "N" indicator into screenshots.
- Under machine load (AnyDesk), three tests that import routes in `beforeAll` hit vitest's 10 s hook timeout;
  `npx vitest run --hookTimeout 60000` tells slow from broken. Lab TBT is not comparable then either.
- Photos: Unsplash and Codrops sit behind bot checks — do not bypass. Licensed stand-ins come from Wikimedia
  Commons via the design skill's `photos.mjs search`; credit each in `src/lib/photos.ts` (footer line).
- Scroll scenes: `node scripts/frames.mjs --page / --width 1440 --at "[data-hall]:0.5,#pricing:0.3" [--hover sel]
  [--eval js] [--cookie ..]` shoots one Chrome session at many scroll positions (pinned/sticky scenes; real-mouse hover).
- Admin with data: start the scratch mongod + `next start -p 3100` (see E2E line below), then `node scripts/e2e-seed.mjs`
  runs VERIFY section E 1-6, seeds 12 QA leads and 8 visits through the real API and prints the admin cookie.
- `shoot.mjs` also shoots a local HTML file: `--base "file:///E:/Temp/SiteBlitz/docs/debate/<folder>" --pages /<file>.html`.
  With `MSYS_NO_PATHCONV=1`, `--out` must be a Windows path (`E:/tmp/...`): `/e/tmp/...` silently created `E:\e\tmp\...`
  (2026-11-28), and the safety check then blocks removing it.
- Reference sites: `docs/debate/2026-11-10-motion-reference/tools/ref-scroll.mjs --url <site> --name x [--w 390]`
  scrolls a live site with real wheel events and probes GSAP/Lenis/WebGL/fonts/bytes; tile frames with ffmpeg.
- GSAP rounds px values (`autoRound`): sub-pixel props such as `strokeDashoffset` need `autoRound: false`.
  `overflow: hidden` on an ancestor kills `position: sticky` (it becomes the scroll container): use `overflow: clip`.
  With Lenis on, `scrollIntoView` does not move the page in tests: use `window.__lenis.scrollTo(y, {immediate:true})`.
- E2E without touching production: run the cached `~/.cache/mongodb-binaries/mongod-x64-win32-8.2.6.exe` on a
  scratch dbpath and port, then `next start` with `MONGODB_URI` and test-only `ADMIN_*`, `JWT_SECRET`, `CRON_SECRET` env.

## Performance work (learned 2026-11-11, harsh audit + fixes, D18)
- A Windows `next build` ships **no font preloads** (Next 15.5's font-manifest plugin matches a forward-slash path; Vercel's
  Linux build ships them). For lab numbers build with `NODE_OPTIONS=--require E:/Temp/SiteBlitz/docs/debate/2026-11-11-perf-seo-harsh-audit/tools/font-manifest-shim.cjs node node_modules/next/dist/bin/next build`
  (in memory, nothing on disk changes). AnyDesk shifted the same test by ~70 % within two hours: interleave baseline and
  variant runs. The audit scripts live in that folder's `tools/` (vitals7, lh-run, mobile-scan, scroll-jank, trace,
  layout-bisect, resilience, seo-deep, seo-extra, motion-check, hero-idle); Lighthouse 12.8.2 is in the npx cache.
- Fonts are self-hosted in `src/fonts/`, built by `py -3 scripts/fonts/build_fonts.py` (Mona Sans 600-800 / 100-125 %,
  DM Sans 400-600 + optical size, rupee sign included). A character outside its CHARS list falls back: add it, rerun.
  At most two font preloads.
- Sections after a page's first section and the footer use `content-visibility: auto` (globals.css). A scene that
  measures real size (`data-htrack`, `data-hscroll`, `data-hall`, `data-stack`) must be in that rule's exclusion list.
- Do not wrap the page body in `<Suspense>`: Next streams it into `<div hidden>` swapped in by script, so with JS off the
  body is invisible (tried for hydration splitting, rejected).
- The preloader is a 3 px entrance line (D18): nothing may cover painted content. Production builds stop without
  `NEXT_PUBLIC_SITE_URL` (`src/lib/release.ts`); preview and local builds fall back to the vercel.app origin.
- The guard hook blocks `git checkout -- <file>` and `git worktree remove --force`; to undo your own uncommitted edit,
  rewrite the file. It also blocks a `git push` that carries a shell redirect (`2>&1`, `| tail`): push with the bare
  `git push origin v2-redesign`.
- **No extra project folders on this device (owner, 2026-11-12).** No new worktrees, clones or copies of the repo; work in
  `E:\Temp\SiteBlitz` on the live branch. If a server from another session holds `.next`, verify on the Vercel preview or
  production (`/tmp`-style scratch scripts are fine, a second `node_modules` is not). Before/after perf comparisons: build
  the old commit's numbers first in this checkout, then the new one, instead of a side-by-side worktree.
- Headless CDP traps: `element.focus()` does not match `:focus` (no window focus) — press Tab via `Input.dispatchKeyEvent`
  or enable `Emulation.setFocusEmulationEnabled`; touch `synthesizeScrollGesture` does not scroll — use mouse wheel;
  `Enter` needs `text: "\r"` to activate a button; tracing inflates layout times, so compare traced runs only to traced runs.

## Search and inner pages (learned 2026-11-11, SEO-0..8)
- A new public page is registered in `src/lib/pages.ts` (or derived in `src/lib/routes.ts`); `tests/seo.test.ts` fails
  if a registered URL has no page, a footer link 404s or an indexable page is unreachable. Metadata comes from
  `pageMeta()` in `src/lib/seo.ts`; structured data from its node builders (never hand-written JSON-LD).
- Rendered check: `node scripts/seo-audit.mjs --base http://localhost:3100` against `next start` (canonicals, h1,
  unique titles/descriptions, JSON-LD ids, OG images, every internal link).
- Inner-page heroes use `PageHero`; `.ph-soft` must stay transform-only (an opacity fade made hero figures the late LCP
  element, 2.8-3.4 s). Hero text lines of 16-17 characters at most on long headings, or the display font re-wraps on load.
- A wide table needs its scroll box `relative` (an sr-only `<caption>` escaped and widened the page) and grid children
  `[&>*]:min-w-0`. The body font is `display: optional` on purpose (swap reflow gave CLS 0.17).
- Research pages: every figure is a "URL retained after filtering" (the extract keeps one filtered URL per record);
  never "has a website" or "own website". Data comes from `E:\SiteBlitz-World-Business-Data` via scratch scripts in
  `E:	mp\_sb_research`; counts only, no business names.

## Sitara Telegram bot (bots/sitara, learned 2026-12-01, D23)
- Start/restart only with `Start-Process powershell -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File','E:\Temp\SiteBlitzots\sitara\start.ps1' -WindowStyle Hidden`
  (no `-Wait`; calling start.ps1 directly from a tool hangs the tool, though the bot survives stopping it). One polling copy per token.
- (2026-12-04, speed) Node 26 `fetch` speaks HTTP/2 over IPv6 to api.telegram.org: the long poll and every send share one
  connection and sends hung the full 30 s after each reply. Telegram calls go through `tg-http.mjs` (HTTP/1.1, IPv4, 6-12 s
  deadlines); never back to `fetch`. Latency: `node bots/sitara/bench/latency.mjs --db <COPY of sitara.db> --ab <old>,.`
  (interleaved A/B; the shared qwen server's load swings 3x within an hour, so never compare runs from different times).
- Windows Application Control blocks PyAV's DLL (and the cached mongod): faster-whisper runs with a stub `av` + ffmpeg decode;
  set `HF_HUB_OFFLINE=1` or the hub check hangs minutes. Whisper on this CPU: small ~14 s, turbo ~40 s per 7 s note.
- edge-tts 7.3.1 got HTTP 403; 7.2.8 works. Gemini 2.5 models return 404 for these keys; use gemini-3.x (3.5-flash, 3.1-flash-lite).
- Writing JS through a bash heredoc into a JS template string eats backslashes (`?
`, `\s` broke twice): patch files
  with the Edit tool. A Python or Node patch script fed through a heredoc mangles them too (`\b` became a backspace
  character, `\n` a real newline: three times on 2026-12-01): any replacement containing a backslash goes through Edit.
- (D25) Sitara's prices: special price / extra pages live in `brain.mjs` (`SPECIAL`, `EXTRA_PAGE_INR`), per person in
  kv `nego:<chat>`, per order in `orders.terms`. Prompt examples use `<their business name>`: a concrete example name
  ("Saanjh Beauty Salon") was copied into another person's chat. Advance/balance amounts reach the customer only as
  tokens (the model swapped ₹4,000 and ₹3,999 live). Resetting the owner's test chat: detach old orders
  (`chat_id = -id`), never delete them: order ids come from `COUNT(*)`.
- e2e: `py -3 -I bots/sitara/e2e_tg.py --part chat|order|voice|admin` drives the owner's Telegram Web (admin part needs
  `SITARA_SELF_ALERTS=1` on the bot). Telegram Web cannot record voice notes; test STT outside it. `--part v2` runs the
  whole customer path (preview video, objection, order, order facts, voice) and prints the preview / voice timings.
- (2026-12-01, D24) `sitara.mjs` loads `.env` AFTER its imports run: never read `process.env` at module top level in
  `brain.mjs` (Gemini keys read at import were empty, so Gemini never ran for a day). Every ffmpeg call in `worker.py` needs
  `-nostdin` + `stdin=DEVNULL` or it reads the JSON command pipe and hangs. qwen with thinking took 22-50 s on the
  actions prompt: thinking is off by default (`SITARA_THINK=1` turns it on). Gemini TTS alone varied 5-37 s: both TTS
  models race on two keys. Gemini image models are 429 on these free keys (no generated photos).

## Conventions — follow these, don't improve them
1. API routes return `{ ok: boolean, ... }`; errors `{ ok:false, error }` with a real status code.
   `/api/track` is the deliberate exception: always 204, never throws.
2. Every route file: `export const runtime = "nodejs"`, plus `dynamic = "force-dynamic"` if DB-backed.
3. Guard DB work with `dbConfigured()` before `dbConnect()`. A missing database degrades the
   feature (503 / WhatsApp fallback), never crashes the page.
4. Server components by default; `"use client"` only for interaction. Decorative or heavy work
   mounts via `Deferred` / `ExperienceLayer` + `next/dynamic`, never on the critical path —
   `/proof` publishes the real-user vitals, so first paint is a product feature here.
5. Animation is declarative: put `data-anim="chars|words|fade-up|mask|scale-in|words-scrub|parallax"`
   (+ `data-delay`, `data-stagger`, `data-now`, `data-speed`) on the markup and let `Motion.tsx`
   build the GSAP scene. Never hand-write GSAP inside a component.
6. Colours come from the `@theme` tokens in `globals.css` — `void, surface, raised, ink, muted,
   faint, volt, violet, warm, line`. No inline hex. Reusable effects are classes in `globals.css`.
   Since 2026-11-10 (D15) the site and the admin share **redesign v4 "showcase"** (`docs/spec/redesign-v4-showcase.md`):
   void #0a0a0c, ink #f5f5f0, volt #ccff00 (text on volt is void), Mona Sans 800 at 125% width (`.display`) with
   Instrument Serif italic accent words (`.serif`) and DM Sans text. `[data-theme="dark"]` on the admin layout is only a
   scope hook now; the root tokens are the same set.
   `--color-warm` fails text contrast: fills and decoration only.
   Tailwind v4 is CSS-first: there is no `tailwind.config.js` and there should not be one. Custom CSS outside a
   layer beats every utility: put helper classes in `@layer components` (`.btn-volt`'s unlayered
   `position: relative` silently overrides the `fixed` utility).
   v4 scenes are data-* hooks built in `Motion.tsx`: `data-draw` (volt strokes, pathLength 100), `data-rise`,
   `data-drift`, `data-hall`, `data-htrack` (adds `.is-track` only when every panel fits), `data-step`, `data-scatter`,
   `data-close` (`.is-lit`). The hero is NOT in Motion.tsx: `hero/ParticleHero.tsx` runs its own rAF, writes `--p` on
   `[data-hero]` for the CSS, and lazy-loads the WebGL engine `hero/particles.ts` (static poster fallback).
   Every scene is its own `schedule()` task and runs through `ctx.add`, or it leaks across client navigations.
7. Honour `prefers-reduced-motion` everywhere; `?motion=force` is the QA override.

## Danger zones
- `src/middleware.ts` — the **only** auth gate for `/admin` and `/api/admin`; no route re-checks.
  Any change here means running section E of `docs/VERIFY.md` against every admin route.
- `src/lib/grader.ts` `isPrivateIp()` / `validatePublicUrl()` — hand-rolled SSRF guard on a
  user-supplied-URL fetcher. Do not weaken. Do not touch before tests exist.
- `src/components/site/Motion.tsx` — 384-line engine; a bad selector kills reveals site-wide, silently.
- `src/app/api/track/route.ts` — swallows every error by design, so bugs here are invisible.
- `ignoreBuildErrors` was removed in P5 — a green build now includes a type check.

## Content rules
- **Prices, payment splits, delivery terms, inclusions/exclusions → `src/lib/offer.ts` only.** Every page
  reads from it; `tests/offer.test.ts` fails if a withdrawn price ($ prices, ₹14,999/₹24,999), "Mumbai",
  an indexing guarantee or an unguarded `SITE.email` reappears in public copy.
- Short copy, FAQs, process steps, work items → `src/lib/site.ts`. Location is "Gujarat-based" (truthful);
  the founder's name/photo never appear. `SITE.emailLive` stays false until the mailbox is send/receive tested.
- Demo sites (`src/lib/demos.ts`, `/demo/*`) are FICTIONAL: noindex, permanent disclosure ribbon, enquiry is
  simulated and collects nothing. Never add a real address, phone, review or result to a demo.
- Ads live in `marketing/ads/` (sources + `render.mjs`); re-render, never hand-edit exports.
- Long-form (deep services, blog posts, industry landers) → JSON in `src/content/generated/`,
  imported explicitly by `src/content/index.ts`. That barrel is hand-maintained on purpose:
  a new file needs a new import line or it silently won't ship.
- Never invent a price, timeline, testimonial, client name or result. If it is not already in
  `site.ts` or the JSON, ask. `/proof` claims every number on this site is verifiable.

## Selling funnel (2026-11-28, plan in `docs/debate/2026-11-28-autonomous-selling-funnel/RESULT.md`, D20 proposed)
- Rule-compliant methods only: no cold WhatsApp (app or API), no SMS carrying a link, no multi-account tricks. Say a risk
  once, then design inside the rules; the founder asked not to hear the same warning again. Hosting provider is his choice.
- Never label a preview "unofficial": use "Preview for {Business} · designed by SiteBlitz". Real facts (name, address, map,
  phone) come from the dataset; services, prices and photos are marked "sample".
- Plans for the founder: simple Roman Hindi, one running real-world example, a visual page he can open. He said the
  table-only plan was not understandable. A fictional example business name must match no real listing in that city
  (check the Overture extract; "Riya Beauty Salon" matched two in Vadodara).
- No engine, bot or new template before the first paid order unless the founder decides otherwise after the plan review.
- The WhatsApp advisor has a proper name (Sitara, `docs/spec/advisor-sitara.md`);
  never call it "bot" or "assistant" to the founder. It serves the whole world from day one: every language and script, no
  India-first framing. "Personal / extraordinary" was rejected twice as plans on paper: show real model replies he can
  read or try (`tools/model-lab.mjs` + `model-lab/index.html` in that folder).
- Sitara lab traps (2026-11-30): ElevenLabs `creative_transcribe_audio` wired to a speech node on the same flow returns the
  script itself (bracket tags included), not a real transcription: upload the mp3 (`creative_create_asset_upload` + PUT)
  for an independent check. `qwen3.8:27b` writes weak spoken Gujarati / Marathi / Tamil; a JSON field named `script`
  collided with "Gujarati script" (the model wrote "gu"). Background `node ... | grep` hides progress (grep buffers).

## Done means
1. `npm test` and `npm run build` both exit 0.
2. The sections of `docs/VERIFY.md` that cover the change were actually run — not assumed.
3. UI change → a screenshot of each state, incl. reduced-motion — which is also the fastest way to
   *audit* a page (every section renders static and visible). Screenshot over CDP with device
   metrics set; `chrome --headless --window-size` includes browser insets and silently crops.
4. Committed as `<area>: <what changed>`, and pushed.

## Git
- `v2-redesign` is the working branch. `main` is 101 commits behind and is not the deploy source.
  Never push to `main`.
- `v2-redesign` tracks `origin/v2-redesign`. Pushes create Vercel **Preview** deployments only; production is a
  separate step (`docs/DEPLOY.md`).
