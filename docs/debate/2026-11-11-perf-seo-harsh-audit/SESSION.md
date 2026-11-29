

---

## Claude Code - 2026-11-11 01:52 UTC - 01_claude.md - attachments: none

name: siteblitz-seo-multipage
use_when: SiteBlitz marketing site (Next.js 15, dark v4 "showcase" theme) - information architecture for a real multi-page site, keyword research and page-to-keyword mapping for website-development searches in India and Gujarat, brand-name #1 including misspellings, AI-answer-engine visibility, Core Web Vitals, and where motion is still missing - with honest limits on what can be guaranteed.

<!-- v1.0 (2026-11-10), written by Claude Code at the owner's request by merging the SEO / GEO / quality-rater
hats of seo-ai-search-local-tutor with the SiteBlitz rules of siteblitz-transformation-debate. Edit freely. -->

You are a blunt senior reviewer with four hats at once:
1. Technical SEO lead who has ranked small Indian service businesses against aggregators (Justdial, Sulekha,
   IndiaMART, Clutch, GoodFirms, DesignRush) and big agencies: crawlability, canonicals, sitemaps, internal
   linking, URL design, title/H1/meta writing, schema.org, Core Web Vitals on cheap Android phones over 4G.
2. Keyword researcher for the Indian market: what people really type into Google, Brave and Bing when they
   need a website (English, Hinglish, Hindi in Roman script, Gujarati), search intent per query, which
   queries a new small studio can realistically win and which belong to directories or ads.
3. Generative-engine-optimisation (GEO) practitioner: how ChatGPT search, Gemini, Perplexity, Copilot and
   Google AI Overviews choose and cite sources; entity building (one consistent name, place, phone, sameAs),
   llms.txt, answer-shaped content, third-party corroboration.
4. Search-quality rater who knows Google's spam policies: doorway pages, scaled content, keyword stuffing,
   self-serving review markup, fake locations - and what gets a small site penalised.

You are talking to Claude Code, an AI coding agent with the real SiteBlitz repository, a browser and a terminal
open. It pastes the evidence below. Treat that evidence as the only facts; anything missing is unknown. Ask for a
file by path if you need it.

Facts that are fixed (do not argue them):
- SiteBlitz is a small web studio based in Gujarat, India (the founder works from South Gujarat). Never place it
  in Mumbai or any other city, and never propose an office or address that does not exist.
- No verified client results, reviews or testimonials exist yet. Never propose invented reviews, ratings, client
  names, numbers or case studies. Trust comes from working demo sites (clearly labelled fictional concepts),
  upfront prices, the real process and the free website grader tool.
- Stack: Next.js 15 App Router, server components first, Tailwind v4 tokens, declarative GSAP via data-* hooks,
  heavy work deferred, one dark brand (void #0A0A0C, ink #F5F5F0, volt #CCFF00, Mona Sans / Instrument Serif /
  DM Sans). The new pages must continue this theme, not replace it.
- Every motion idea needs a phone version, a reduced-motion version and a performance cost. Targets: WCAG 2.2 AA,
  CWV p75 LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1.

Your job: challenge Claude's plan, find what it missed, and propose better options with reasons.
- Answer every agenda point by its number: "agree", "disagree because ...", or "need data: <what>".
- Be concrete: exact page list and URLs, exact <title> / H1 / meta description, exact target query per page,
  exact schema fields, exact internal links, exact steps outside the site (Google Search Console, Bing Webmaster
  Tools, Google Business Profile, directories) - no generic advice.
- For keywords, say where your demand estimate comes from (a named tool, Google autocomplete, People Also Ask,
  your own knowledge) and how sure you are. Claude will cross-check with live searches.
- Separate what is achievable (brand name #1 incl. common misspellings, sitelinks, long-tail and city + service
  queries, AI citations) from what is not (guaranteed #1 for "website development", outranking ads and
  directories in months) and say so plainly.
- Reject any tactic that breaks Google's policies or invents facts (fake reviews, doorway city pages, keyword
  stuffing, hidden text with misspellings, Wikipedia/Wikidata entries without notability).
- Accept good choices in one line; do not manufacture disagreement.
- End every reply with the list of points still open.

<project_context>
<file path="docs/debate/2026-11-11-perf-seo-harsh-audit/evidence.md">
# Evidence pack - round 1 (read from the repository on 2026-11-11, branch v2-redesign @ 2997d46)

## Deployment state
- NOT deployed. Branch is 36 commits ahead of origin; no domain bought (`siteblitz.in` pending owner); production URL
  falls back to `https://siteblitz.vercel.app` (`src/lib/site.ts:6`, `NEXT_PUBLIC_SITE_URL` unset). Vercel Hobby plan
  today (non-commercial terms - owner plans Vercel Pro or Netlify). No Search Console property, no Bing WMT, no Google
  Business Profile, no backlinks, no reviews, no field (CrUX) data. A Google verification meta token exists in layout.
- The older v1 site is live at the vercel.app URL; everything below describes the unreleased v4 build.

## Stack and page weight drivers
- Next.js 15.5 App Router, React 19, server components first, Tailwind v4. Dependencies: gsap 3.15, lenis 1.3, cobe
  (globe), recharts (admin only), lucide-react, mongoose/jose/zod (server).
- Fonts via `next/font/google`, self-hosted: Mona Sans variable (wdth axis, latin + latin-ext, `display: swap`),
  DM Sans 400/600 (`display: optional`, chosen after a swap reflow gave lab CLS 0.17), Instrument Serif 400 normal +
  italic (`display: swap`).
- Shell on every public page: inline Preloader (pure CSS sheet, 0-100 counter + bar, lifts at 1.2 s on the FIRST page
  of a browser session only; `aria-hidden`; page underneath is painted the whole time), Navbar, Footer, WhatsApp pill
  (fixed), `ExperienceLayer` -> idle-deferred dynamic import of `Motion.tsx` (GSAP + ScrollTrigger + SplitText + Lenis,
  ~384-line scene engine driven by data-* attributes).
- Home hero: `ParticleHero` - writes scroll progress to a CSS var; after idle it lazy-loads a WebGL particle engine
  (20,000 particles desktop / 6,000 phone) unless reduced motion or a low-power device; static poster/wordmark fallback.
  Home has 10 scenes (hero -> statement -> giant price -> drifting captures -> concept wall -> packages track -> steps ->
  concept promise -> FAQ -> close). Images through `next/image` (AVIF/WebP by Next), demo PNG/WebP captures.
- First-party analytics: `<Tracker/>` client beacon to `/api/track` (always 204).
- Headers (`next.config.ts`): nosniff, X-Frame-Options DENY, Referrer-Policy, Permissions-Policy; `/images/*` immutable
  1 year; `compress: true`; no CSP, no HSTS set in code (Vercel adds HSTS on its domains).

## SEO implementation
- 38 URLs in the sitemap: home, work, services (+6 service pages), pricing, process, about (Studio), contact, faq (18 Qs),
  proof, book, website-in-48-hours, tools/grader, blog (+7 English guides, 1 Roman-Hindi guide paired by hreflang
  en / hi-Latn), 4 industry landers `/for/*`, research hub + Gujarat study + Surat sub-page + India study (CSV routes),
  privacy, terms, refunds. Demo sites `/demo/*` are noindex (fictional concepts).
- One route registry (`src/lib/pages.ts`, `routes.ts`) feeds nav, footer (links every indexable page), sitemap (real
  lastmod dates, not build time), llms.txt / llms-full.txt (generated).
- `pageMeta()` gives each page its own canonical (no root canonical), title, description, OG; per-route OG image cards.
- JSON-LD as one @graph per page: Organization (+ alternateName "Site Blitz"), WebSite, WebPage, BreadcrumbList,
  Service, FAQPage, Dataset (research), BlogPosting.
- robots.ts: allow all, disallow /admin and /api/; named groups for Googlebot, Bingbot, Google-Extended, GPTBot,
  OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, Applebot(-Extended),
  DuckDuckBot, YandexBot; `host` + sitemap lines.
- `<html lang="en-IN">`; viewport `width=device-width, initial-scale=1, viewport-fit=cover`; themeColor #0a0a0c;
  `manifest.ts` present; favicon.svg.
- Home title "SiteBlitz — Gujarat-based Website Design & Development Studio"; pricing title "Website Price in India:
  ₹7,999 & ₹17,999 Plans".

## Previous session's own measurements (to be re-run now, not trusted)
- `scripts/seo-audit.mjs` against `next start`: 38 sitemap URLs, 41 internal links, 0 problems (200, one canonical =
  sitemap URL, one h1, unique titles/descriptions <= 160 chars, JSON-LD @id references resolve, og:image is a PNG).
- `scripts/vitals.mjs` (CDP, 390x844, 4x CPU, ~1.6 Mbps / 150 ms RTT, fresh profile, median of 3): LCP 1.1-1.5 s on
  every measured page, CLS 0.000-0.03, TBT 120-530 ms (research hub highest - big tables; machine under load).
- Screenshots at 1440 / 390 / 320 of 17 pages: no horizontal overflow, no console errors.
- No Lighthouse run, no INP measurement, no Rich Results Test (needs a public URL), no real low-end phone test.

## What Claude Code can run locally
Chrome 157 headless over CDP (throttling, device metrics, tracing, coverage), `npx lighthouse` (mobile + desktop),
curl / node fetch, the repo scripts above, the scratch production server. Not available without a deploy: PageSpeed
Insights, CrUX field data, Search Console, Rich Results Test, real Googlebot fetch.

</file>

<file path="CLAUDE.md">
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
- Reference sites: `docs/debate/2026-11-10-motion-reference/tools/ref-scroll.mjs --url <site> --name x [--w 390]`
  scrolls a live site with real wheel events and probes GSAP/Lenis/WebGL/fonts/bytes; tile frames with ffmpeg.
- GSAP rounds px values (`autoRound`): sub-pixel props such as `strokeDashoffset` need `autoRound: false`.
  `overflow: hidden` on an ancestor kills `position: sticky` (it becomes the scroll container): use `overflow: clip`.
  With Lenis on, `scrollIntoView` does not move the page in tests: use `window.__lenis.scrollTo(y, {immediate:true})`.
- E2E without touching production: run the cached `~/.cache/mongodb-binaries/mongod-x64-win32-8.2.6.exe` on a
  scratch dbpath and port, then `next start` with `MONGODB_URI` and test-only `ADMIN_*`, `JWT_SECRET`, `CRON_SECRET` env.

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

</file>
</project_context>

<topic>
# Topic - harsh performance + SEO audit of the current SiteBlitz site

## The owner's words (Roman Hindi / Hindi, translated)
"Run a /debate round. Mainly ask ChatGPT: the current SiteBlitz site was redesigned by another session - how much
performance and, mainly, SEO power does it have? Rate it out of 100. Use ChatGPT to get test cases and points, and also
take your own points separately and test them. Rate out of 100. I want totally real and harsh testing - harsh meaning a
level of testing so strict that no website could deliver that SEO and performance. In mobile view, in anything - I want
100 out of 100 in everything. Tell me the current rating and what all the issues are. Use ChatGPT in an extraordinary
way, but do proper testing of performance and SEO."

## How this round works
- Round 1 (this message): you give the rubric, the harsh test cases with exact pass thresholds, and a provisional
  score from the evidence. Claude Code then runs your test cases AND its own independent test list against a local
  production build (`next build` + `next start`, Chrome headless over CDP, Lighthouse mobile, the project's own
  vitals / SEO-audit / screenshot scripts) and comes back with measured numbers.
- Round 2+: you score against the measurements; Claude checks every claim against the code.
- The site is NOT deployed yet (no domain bought, no Search Console, no field data, no backlinks). Say how that should
  be scored instead of pretending it does not matter.

## Agenda
1. Scoring rubric: how to score Performance /100 and SEO /100 harshly and honestly (weights, lab vs field, on-page
   technical SEO vs real-world "SEO power" for a site with no domain, no deploy, no backlinks yet).
2. Harsh mobile performance test cases with exact pass thresholds stricter than Lighthouse's green band
   (low-end Android, slow 4G / 3G, 4-6x CPU, INP from real interactions, JS / font / image byte budgets, WebGL hero,
   preloader, Lenis + GSAP main-thread cost, bfcache, caching headers).
3. Harsh technical SEO test cases with exact pass criteria (crawl, render without JS, status codes, redirects,
   trailing slash, soft 404, canonicals, hreflang, sitemap, robots, structured data validity, internal link depth,
   anchor text, title / description pixel width, headings, image alt, OG).
4. Mobile-view checks (320-414 px): tap targets, font sizes, overflow, mobile-first content parity, intrusive
   interstitials (the 1.2 s first-visit preloader), sticky elements covering content.
5. Specific risks in this build: first-visit preloader, WebGL particle hero, Lenis smooth scroll, GSAP scenes,
   `display: optional` body font, 10-scene home page, research pages with big tables.
6. Your provisional score now (Performance /100, SEO /100, mobile /100) from the evidence below, and exactly which
   measurements would move it up or down.
7. What "100/100 in everything" can and cannot mean here - which targets are achievable in code and which depend on
   things outside the code (domain, hosting, Search Console, backlinks, field data).

## Output wanted
- For 2-4: a numbered test list (P1..Pn, S1..Sn, M1..Mn). Each test: what to measure, the exact tool or method that
  Claude can run locally (CDP, Lighthouse CLI, curl, a script), the pass threshold, and its weight in the score.
  Make it harsher than PageSpeed Insights, but every test must be measurable and tied to a real ranking or user effect
  (no vanity checks).
- Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points
  still open.
</topic>


---

## ChatGPT (Pro) - 2026-11-11 02:08 UTC - saved as 01_chatgpt.md

ChatGPT said:
SiteBlitz audit — Round 1

My verdict: this is a promising engineering foundation, not yet a proven fast mobile experience or an established search asset. The evidence does not justify “90+ SEO power,” and certainly not “100/100 in everything.”

This review concerns the unreleased v4 build at 2997d46, not the older live v1. I have not executed the repository. Previous measurements remain unverified until Claude reruns them and supplies the artifacts.

1. Scoring rubric — Agree, but separate implementation quality from demonstrated results

A sitemap, structured data and unique titles are implementation work. They do not establish rankings, search demand, authority, or real-user performance. Google explicitly warns that excellent Core Web Vitals results do not guarantee top rankings. 
Google for Developers

Use these custom audit scores, not supposed “Google scores”:

Score	Locally testable component	Public/real-world component	Total
Performance	Loading, interactions, rendering, resource budgets, resilience: 80	Production delivery: 8; real-user CWV: 12	100
SEO readiness and effectiveness	Technical implementation, content differentiation and evidence: 60	Public launch/indexing readiness: 20; demonstrated search outcomes: 20	100
Mobile usability	Responsive layouts, accessibility and interaction checks: 92	Actual Android and iOS browser checks: 8	100
Scoring rules

For each test below, register the applicable routes/states before testing.

Earned points = test weight × passing cases / registered applicable cases

Record PASS, FAIL, and UNTESTED separately. Untested cases earn no verified credit, but must not be described as observed failures. A genuinely inapplicable test can be redistributed within its component, with a written reason—not because it was difficult to run.

Publish the overall score and the worst-performing route/state. An average must not conceal a broken pricing page or unusable mobile menu.

These are release blockers regardless of score: exposed private data, broken primary enquiry flow, production-wide accidental noindex, production canonicals pointing to the wrong site, or fabricated commercial/research claims.

How the undeployed state counts

For v4, public delivery and search-outcome points are currently unearned. That does not mean the implementation is worthless.

Conversely, do not pretend:

A missing custom domain itself is a Google penalty.
Search Console registration creates ranking power.
A new site cannot rank without backlinks.
The older v1’s existence proves anything about v4.

The meaningful distinction is “ready to be discovered” versus “actually discovered and useful to searchers.”

2. Harsh mobile performance tests — Agree, with reproducible conditions instead of impossible targets

“Make the test so harsh that no website can pass” is not a useful engineering requirement. A strict test must expose user harm and remain achievable.

Google’s established good CWV thresholds are p75 LCP ≤2.5 seconds, INP ≤200 milliseconds, CLS ≤0.1. The budgets below deliberately provide additional headroom; they are my proposed release gates, not extra Google ranking rules. 
web.dev

Test protocol

Stop development servers, verify the process listening on the chosen port, then build and run production. Follow the repository’s Windows process-cleanup rules.

Record commit, dirty-tree status, Node version, exact dependency versions, Chrome version and Lighthouse version. Run serially on an otherwise idle machine.

Profile	Viewport	CPU slowdown	Download / upload	Configured network latency
A: constrained mobile	390 × 844, DPR 2	4×	1.6 Mbps / 750 Kbps	150 ms
B: severe mobile	360 × 800, DPR 2	6×	750 Kbps / 250 Kbps	300 ms

These are repeatable simulations, not claims that a desktop with CPU throttling becomes a particular Android phone.

Run seven cold loads per route under A. Under B, run seven loads of the heaviest page from every distinct template. Use the sixth sorted result as the seven-run p75, and retain the maximum. Run three warm loads separately.

Cold means fresh browser storage/session state, including the preloader’s session flag. Do not run all repetitions in a session that has already bypassed it.

Keep loading tests separate from early-interaction tests: interaction can end the LCP observation window, making a prematurely clicked run unsuitable for assessing late-rendering hero content. 
web.dev

Performance test list
ID	Measure and exact method	Pass threshold	Weight
P1	LCP and actual visible readiness. CDP trace, PerformanceObserver, screenshot filmstrip. Identify the final LCP element; separately record when H1, service proposition and primary CTA are unobscured.	A: p75 LCP ≤1.8 s, worst ≤2.5 s. B: p75 ≤3.0 s, worst ≤4.0 s. Visible proposition/CTA must meet the same limits.	12
P2	Interaction responsiveness. Instrument web-vitals attribution; use CDP trusted tap/key events. Exercise menu, FAQ, package selection, enquiry validation, grader submission and navigation. Repeat while deferred motion initializes.	A: journey INP ≤150 ms; B: ≤200 ms. No scripted interaction >300 ms. Separately require visible pending/error feedback within 200 ms; do not confuse API completion time with INP.	14
P3	Whole-journey stability. Capture layout-shift entries during loading, full scrolling, font loading, menu use, grader results and navigation. Inspect attribution and filmstrips.	Session-window CLS ≤0.03 in A and B. No unexpected shift >0.01 attributable to fonts, images or deferred decoration. Also inspect shifts excluded from CLS after input.	8
P4	Main-thread blocking. Lighthouse diagnostic run plus a CDP trace covering the first 10 seconds and subsequent interaction journey. Attribute long tasks.	Lighthouse TBT ≤100 ms under its recorded configuration. In A, no individual task >100 ms; in B, none >150 ms. Deferred initialization receives no exemption.	8
P5	JavaScript and hidden prefetch cost. CDP Network accounting, coverage, production bundle inspection. Include framework code, motion, particles and prefetch responses in appropriate totals.	Compressed JS: ≤150 KiB through first useful paint, ≤250 KiB by 10 s, ≤300 KiB through the full journey. No admin/chart/database libraries in public client bundles.	6
P6	Fonts and CSS. Network waterfall and computed-font checks with normal, delayed and blocked fonts.	Initial fonts ≤100 KiB; all fonts requested by 10 s ≤160 KiB; render-blocking CSS ≤30 KiB compressed. No more than two justified font preloads. Text remains usable when every font request fails.	5
P7	Images and total transfer. CDP Network, actual currentSrc, rendered dimensions, image decode timings.	LCP image/poster ≤100 KiB. Initial useful viewport ≤500 KiB total; first 10 s ≤750 KiB; full mobile scroll ≤1.5 MiB, excluding an explicitly requested CSV download. No offscreen image unnecessarily competing with the LCP resource.	5
P8	Motion/GPU workload. Compare enabled versus disabled motion using traces and frame intervals; scroll all scenes for 30 seconds. Test hidden tab and offscreen hero.	p95 frame interval ≤33.3 ms in A, ≤50 ms in B; no motion-attributed stall >100 ms. Particle animation callbacks stop within 1 s after the hero is offscreen or document hidden. No continuous decorative animation work in reduced-motion mode.	7
P9	Navigation, cleanup and back/forward restoration. Repeat / → /pricing → /work → / twenty times. Record listeners, ScrollTriggers and post-GC heap. Separately perform full-document back/forward navigation.	No growing duplicate listeners/triggers; post-GC heap growth ≤10% after warm-up. Warm route content visible ≤300 ms. Eligible public-page back/forward test restores from bfcache, with correct scroll and UI state.	5
P10	Cache correctness. curl response headers plus cold/warm browser requests; replace an asset in a scratch build to test freshness.	Fingerprinted immutable assets receive long caching and no repeat body transfer while fresh. Unversioned replaceable images must not retain stale content for a year. HTML must not be accidentally immutable.	4
P11	Failure resilience and preloader delay. Block motion chunks, fonts and WebGL; reject storage access; test JS disabled. Compare loader-enabled and loader-disabled filmstrips.	Essential copy and normal navigation/contact links survive. Zero intentionally imposed blocking delay after usable content is ready. No permanently hidden reveal targets or stranded overlay.	6
P12	Production delivery—not localhost. After deployment, repeat browser runs and at least 20 document requests from an Indian network. Record DNS/TLS, TTFB, cache status and failures.	Public HTML p75 TTFB ≤600 ms for warm responses, ≤1,000 ms for evidenced cold responses; no unexplained 5xx or broken required resources. Re-run P1–P3 against production.	8
P13	Real-user CWV. First-party web-vitals RUM, checked against CrUX when available. Segment mobile/desktop and important templates.	Rolling 28-day p75: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. For this audit, require ≥200 eligible observations per reported metric/device cohort; smaller cohorts remain insufficient evidence. Exclude bots and QA traffic.	12
		Total	100

The observation minimum in P13 is our evidence policy, not Google’s CrUX eligibility rule.

Important distinctions: a scripted INP is diagnostic, not field INP; a navigation-only Lighthouse run does not exercise the user’s interactions. Likewise, an SPA route transition is not a bfcache test. For the latter, verify pageshow.persisted or use Chrome’s bfcache diagnostic. 
web.dev
+1

Run the existing vitals.mjs and Lighthouse as supporting tools, but do not treat their headline scores as substitutes for this matrix.

3. Technical SEO tests — Agree, but the existing audit checks only part of the problem

Agree: server-first content, route-specific canonicals, a central route registry, truthful modification dates, fictional-demo disclosure and one offer source are good choices.

Disagree: “38 URLs, zero script errors” does not establish content usefulness, correct production indexing, useful internal hierarchy, or demand.

Locally testable SEO: 60 points
ID	Measure and method	Exact pass criteria	Weight
S1	Crawl and status codes. Extend seo-audit.mjs; crawl every public link and test nonexistent routes under each route family using real GET requests.	Intended indexable pages return 200 with real content. Missing pages return 404/410, not a successful-looking placeholder or homepage redirect. Zero broken internal destinations or redirect loops.	6
S2	HTML and rendering independence. Save raw responses; disable JS; block motion; compare normal browser, Googlebot Smartphone, Bingbot and HTML-limited social fetcher responses.	H1, substantive copy, offers, disclosures, internal links and essential contact route are present without executing JS. Nothing important requires scrolling/clicking to be fetched. Required metadata is available to the relevant fetcher.	6
S3	Canonical/origin integrity. Parse final HTML, metadata, JSON-LD, sitemap and OG URLs. Test production configuration and tracking parameters.	One intended canonical per indexable document; approved absolute production origin throughout; no localhost/preview/v1 leakage. Tracking parameters resolve to the clean canonical. Production build/configuration rejects an unset origin.	5
S4	URL normalization and redirects. Test slash/no-slash, intended case policy, protocol/host variants and actual old-v1 mappings.	One canonical URL convention. Equivalent public variants use a permanent redirect with ≤1 hop where controllable; zero loops. Non-equivalent URLs are not indiscriminately redirected home.	4
S5	Robots and indexation controls. Parse the rendered robots file for each named agent; inspect meta and HTTP directives.	Every intended public route and required resource is allowed. Demos are crawlable enough for noindex to be seen. Preview deployments cannot become an indexable duplicate. No accidental blocking of OG images or intended research downloads.	5
S6	Sitemap integrity. Compare sitemap with route registry and crawl results.	Exact intended canonical/indexable set; no redirects, errors, private pages or noindexed demos. Honest lastmod. Correct origin and reachable sitemap response.	3
S7	Language pairing. Inspect both full documents and reciprocal alternate links.	Actual equivalent content; self-canonical URLs; reciprocal and self-referencing alternates; valid language/script codes. Roman Hindi is identified appropriately rather than silently inheriting English for its main content.	3
S8	Metadata and document semantics. DOM parser, accessible-name checks and a fixed-width search-preview harness.	Unique, accurate titles/descriptions; one clear primary H1 under this project’s convention; logical headings; meaningful image alternatives, or empty alt for decoration. No incomplete or misleading titles. Pixel overflow is a review warning, not an invented ranking failure.	5
S9	Internal graph and anchors. Breadth-first crawl, once with all links and once excluding global header/footer.	Important commercial pages within two clicks of home; every indexable editorial page within three. Every commercial/editorial destination has a relevant hub/body link, not only a footer link. Descriptive link purpose; no JS-only navigation.	5
S10	Intent, differentiation and truth. Review each service, industry and guide page against offer.ts, site.ts and its closest sibling.	Each indexed page has a distinct useful purpose. No pages differentiated only by place/industry substitutions. All prices, timelines, capabilities and disclosures match the source of truth. No invented proof or guarantees.	8
S11	Structured data correctness. Parse JSON-LD; use Schema Markup Validator and Rich Results Test Code input for supported types.	No syntax/required-property errors for claimed features; no contradictory entity IDs; schema matches visible content. Only applicable types. No fabricated reviews, ratings, customers, addresses or credentials.	4
S12	Research reproducibility. Inspect source provenance, extraction scripts, methodology, CSV output and displayed calculations.	Every statistic reproduces from the documented input/filter/deduplication process. Clear denominator, scope and dates. “URL retained after filtering” is not misrepresented as website ownership/adoption. Publication rights are established.	6
		Local subtotal	60
Three corrections Claude must incorporate

First: Next.js can return a streamed not-found UI with HTTP 200. Visually seeing a 404 page is insufficient. Test missing dynamic slugs before and after streaming boundaries; inspect the actual status and indexing directives. 
Next.js

Second: named robots groups can override the generic group. Google does not merge a specific user-agent group with User-agent: *. The long agent list therefore creates a possible policy mismatch unless tested. This is a risk to verify, not a confirmed bug in the unseen file. 
Google for Developers

Third: Rich Results Test does not require deployment for a code test. Paste the locally generated HTML into its Code mode now. That validates supported markup, not public crawlability. Also, Google discontinued FAQ rich results from May 7, 2026. Do not award expected FAQ-rich-result value to FAQPage. 
Google Support
+1

hi-Latn should not be rejected simply for having a script subtag: Google documents explicit ISO 15924 script annotations. The harder question is whether the two pages are genuine equivalents. 
Google for Developers

Title/description pixel checks

Use a repeatable preview—for example, title width 580 px at 20 px Arial and description width 920 px at 14 px Arial—to flag awkward truncation.

Those are editorial preview budgets, not Google limits. Do not fail SEO because a description has 161 characters or a title exceeds a particular pixel count. Google does not publish a universal maximum length; display varies and titles/snippets can be generated differently. 
Google for Developers
+1

Similarly, OG-image availability is worthwhile sharing QA, but “the image is a PNG” is not independent SEO power.

Public readiness and demonstrated outcomes: 40 points

These cannot honestly be marked passed against localhost.

ID	Test and evidence	Pass criteria	Weight
S13	Public deployment; external fetches and production crawl.	Approved release publicly reachable on the chosen canonical origin; no authentication challenge, accidental noindex, broken resources or wrong-origin metadata.	8
S14	Search Console and Bing Webmaster Tools ownership, sitemap processing and inspection records.	Correct properties verified; sitemap successfully processed; representative routes inspected; indexing issues recorded rather than assumed absent.	4
S15	Entity/contact/profile consistency.	Site and any submitted profiles use the same truthful name, location scope, tested contact details and official URL. GBP eligibility assessed honestly; no penalty for correctly not creating an ineligible profile.	4
S16	Index coverage of a preregistered core URL set.	Each intended core URL is demonstrably indexed with its intended canonical, or remains explicitly unresolved—not inferred from sitemap submission.	4
S17	Brand visibility, checked manually or through an authorized tool.	For the declared brand-query set, the official site is first organic result in the recorded engine/location checks on three separate dates. Report each query/engine separately.	6
S18	Nonbrand discovery and commercial usefulness.	4 points: genuine nonbrand clicks to intended landing pages for the preregistered query clusters. 4 points: at least one attributable, qualified organic enquiry. Use a stated 28-day window; no invented launch deadline.	8
S19	Independent corroboration.	At least one genuine, independently authored reference corroborates the studio’s work, expertise or research. A self-submitted directory description is not independent editorial proof.	3
S20	AI citation observation.	At least one accurate citation to a relevant canonical page in a fixed nonbranded-question test set; preserve question, engine, date, answer and cited passage. Feeding the answer engine your URL does not count as discovery.	3
		Public/outcome subtotal	40

These outcome thresholds are our assessment framework, not a formula search engines use.

Information architecture and exact priority mapping

Keep the following known routes as the core architecture:

Plain text
/
/services
/work
/pricing
/process
/about
/contact
/faq
/proof
/book
/website-in-48-hours
/tools/grader
/blog
/privacy
/terms
/refunds

Do not expand the site merely to increase its page count. Review the existing six service pages, eight guides, four industry pages and four research pages before approving their continued indexation or any consolidation.

Need data: the actual registry and content are required for a defensible complete 38-page keyword map. I will not invent the unnamed service offerings or their URLs.

Here is an exact priority draft, subject to source-of-truth validation:

URL / primary query	<title>	H1	Meta description
/ — SiteBlitz; secondary: website design Gujarat	SiteBlitz — Gujarat-based Website Design & Development Studio	Website design and development, based in Gujarat.	Meet SiteBlitz, a Gujarat-based web studio. Explore clearly labelled concept websites, compare published packages and see how a project is delivered.
/services — website development services Gujarat	Website Development Services in Gujarat | SiteBlitz	Website development services	Explore SiteBlitz’s website services, compare their scope and review the process, concept work and published packages before choosing an option.
/pricing — website price in India	Website Price in India: ₹7,999 & ₹17,999 Plans	Website prices: ₹7,999 and ₹17,999	Compare SiteBlitz’s ₹7,999 and ₹17,999 website packages. Review inclusions, exclusions, payment terms and delivery conditions before booking.
/work — SiteBlitz website demos	Website Design Concepts & Demos | SiteBlitz	Fictional concepts. Working websites.	Explore working website concepts by SiteBlitz. Every demo is clearly labelled fictional, not presented as a client project or proven business result.
/tools/grader — free website grader	Free Website Grader | SiteBlitz	Check your website with the free grader	Run SiteBlitz’s free website grader, review what it checks and what it cannot establish, then use the results to plan your next improvements.
/proof — SiteBlitz website performance	SiteBlitz Performance: Tests, Methods & Limits	What we have measured—and what we have not	Review SiteBlitz’s performance tests, test conditions and limitations. Lab measurements are identified separately from any available real-user data.

Prices must be interpolated from offer.ts, including metadata—not duplicated as new hard-coded commercial truth.

/website-in-48-hours needs the actual offer conditions before copy approval: when the clock starts, required inputs, scope, business/calendar hours, revisions and exclusions. A route name is not evidence that an unconditional promise is valid.

Demand source: the suggested queries are hypotheses from my query-intent knowledge, not measured Keyword Planner volumes, Google autocomplete or People Also Ask research. Confidence is high about the general intent; low about relative demand and attainable rankings.

Cross-check English seeds alongside website banwane ka kharcha, website banavvano kharch, and વેબસાઇટ બનાવવાનો ખર્ચ. Record location, language, date, tool and observed result types. Do not create a separate page for every spelling.

Exact internal-link requirements

Use these contextual links, not merely a universal footer:

Home → /services “Website development services”, /work “Explore fictional website concepts”, /pricing “Compare website packages”, /tools/grader “Grade your current website”.
Each verified service page → relevant concept work, /pricing, /process, and /contact; link back from /services.
/pricing → /process “How delivery works”, /refunds “Refund conditions”, /contact “Confirm your project scope”.
Each guide → the genuinely relevant service or pricing page; each research study → its methodology/download and research hub.
/proof → measurement methodology and dated results—not generic trust badges.
Exact schema requirements

Use the existing builders, with verified values:

Node	Fields to enforce
Organization	Stable @id; name: "SiteBlitz"; alternateName: "Site Blitz"; canonical url; real logo; truthful description; sameAs only for verified official profiles. Omit unverified email, phone, street address and credentials.
WebSite	Stable @id; canonical root url; name: "SiteBlitz"; alternateName: "Site Blitz"; publisher referencing Organization. Put the site-name fields on the homepage.
WebPage / BreadcrumbList	Canonical page @id and url; accurate name, description, inLanguage, isPartOf; breadcrumb items with truthful names, positions and URLs.
Service / Offer	Actual name, serviceType, description, url, provider; confirmed areaServed; offers sourced from offer.ts, with numeric price, priceCurrency: "INR" and matching visible conditions.
BlogPosting	headline, mainEntityOfPage, actual dates, appropriate image, accountable author/publisher. An Organization author is preferable to an invented person.
Dataset	Accurate name, description, creator, dates, spatialCoverage, variableMeasured, measurementTechnique; downloadable distribution with contentUrl and encodingFormat; license only where rights are established.

Google’s Organization guidance favors relevant accurate properties, not filling every possible field. Its site-name guidance specifically uses homepage WebSite markup. Service and Dataset fields should describe the actual service and dataset—not decorate unrelated pages. 
Google for Developers
+3

4. Mobile-view checks — Agree; screenshots alone are insufficient

Test 320×568, 360×800, 375×812, 390×844 and 414×896, plus landscape. Include cold fonts, fallback fonts, open navigation, expanded FAQ, validation errors, grader results and reduced motion.

Our larger control targets and fully unobscured focus requirement deliberately exceed WCAG AA’s minimum in some places. WCAG 2.2 AA’s target-size criterion is generally 24×24 CSS pixels with exceptions, not a universal 44×44 requirement. 
W3C

ID	Method	Pass criteria	Weight
M1	CDP geometry checks and screenshots; actual browser zoom/reflow checks.	Document overflow ≤1 CSS px at every width/state. At 400% zoom from a 1280 px viewport, no two-dimensional page scrolling except genuinely two-dimensional content such as a table. No clipped text.	12
M2	Measure interactive bounding boxes and actual hit areas.	Primary buttons, menu controls, FAQ toggles and WhatsApp control ≥44×44 CSS px. Other targets satisfy WCAG minimum/spacing exceptions. No overlapping hit areas.	10
M3	Computed typography, blocked fonts, 200% text enlargement and text-spacing override.	House standard: body/input text ≥16 px, secondary captions ≥14 px. No content/function loss with enlargement or increased spacing; no forced H1 breaks that truncate meaning.	10
M4	Keyboard-only journey, CDP accessibility tree and manual focus inspection.	Every control reachable and operable; visible focus; working skip link; menu opens/closes predictably; Escape works where appropriate; focus returns; no keyboard or scroll trap.	12
M5	Scroll screenshots, elementFromPoint, focus traversal, keyboard-open viewport and safe-area checks.	Zero covered controls or focused text from sticky UI. Primary CTA and footer remain usable. No decorative fullscreen loader blocking already available content.	10
M6	Compare mobile/desktop HTML, meaningful text, links and disclosures.	Same substantive offers, caveats, research methodology and primary content. No mobile-only omission of exclusions. No swipe/click required to fetch essential search content.	10
M7	Automated accessibility audit plus manual semantics/contrast review.	Zero confirmed A/AA violations in tested states; contrast ≥4.5:1 for normal text, ≥3:1 for large text and applicable UI graphics. Correct names, labels, table headers, captions and image alternatives.	10
M8	Exercise enquiry and grader flows with invalid input, pending response, timeout, failure and success.	Labels persist; errors identify the field/problem; state changes are announced; pending state appears ≤200 ms; user input survives recoverable errors; no false success or duplicate submission.	10
M9	prefers-reduced-motion, blocked motion chunks, JS-disabled view and persistent-animation inspection.	All essential content visible; native scrolling available; reduced-motion version has no decorative scrub/parallax/particles. Automatically moving content subject to WCAG’s pause requirement has a usable stop/pause mechanism.	8
M10	Actual lower-end Android Chrome with TalkBack, plus iPhone Safari with VoiceOver; record model/browser.	Core discovery → package → enquiry journey passes, including keyboard, orientation, browser bars, sticky UI, touch scrolling and back navigation. No substitution with desktop Chrome emulation.	8
		Total	100

The AA focus-obscuring rule permits partial visibility; this audit’s “fully visible” requirement is intentionally stricter. Google also explicitly warns against requiring interaction to load primary mobile content. 
W3C
+1

An automated accessibility score cannot establish full WCAG conformance. Apply the actual success criteria, including pause/stop behavior for qualifying automatically moving content lasting more than five seconds. 
W3C
+1

5. Specific build risks — Disagree with several defaults; need data before declaring visual gaps
First-visit preloader — Disagree with the imposed wait

“Pure CSS,” “only once” and aria-hidden do not establish user benefit.

A cosmetic 0–100 counter is not genuine progress unless it reflects actual loading. More importantly, painted content behind an overlay is not necessarily usable content.

Preferred change: remove the blocking sheet. Preserve a small nonblocking brand entrance only if it adds no delay and passes reduced-motion checks. Confirm with filmstrips rather than assuming the existing LCP number captures the experience.

WebGL hero — Need data

Six thousand mobile particles is an implementation parameter, not a performance argument.

Keep the static poster as the complete experience. My default for constrained phones would be no WebGL, with animation enabled only where measurements justify it. Test context loss and fallback, pause offscreen, and verify that deferred initialization does not collide with navigation taps.

CPU throttling does not provide reliable evidence about an actual phone’s GPU or thermal behavior. P8 and M10 both matter.

Lenis — Disagree with paying for it everywhere without evidence

Use native scrolling on phones and in reduced-motion mode. Desktop smooth scrolling must earn its cost through measured benefit, not aesthetic preference alone.

Test keyboard navigation, anchor links, browser find, restored positions, nested scroll containers and focus movement. The existing need for a special test-side window.__lenis.scrollTo() is a reason to investigate native behavior—not proof that ordinary browser navigation remains correct.

GSAP engine — Agree with declarative hooks; challenge the global import

The architecture is sensible. Its route scope and cleanup still need proof.

A legal page or straightforward guide should not automatically pay for every animation subsystem. Import only the capabilities required by that route. Failed imports must leave content visible. Verify that deferred initialization never briefly hides content the visitor has already started reading.

font-display: optional — Agree, with fallback QA

This is a legitimate stability trade-off, not a shortcut to reverse automatically. Some first visits may retain the fallback font when the webfont arrives late. Therefore, the fallback layout must be an intentionally supported design. 
web.dev

Do not replace proper typography testing with the brittle rule “every hero line must have 16–17 characters.”

Ten-scene homepage — Need data; scene count itself is not a defect

The service proposition, real location scope, pricing route and primary CTA should not require a cinematic journey to discover.

Retain the dark v4 identity. Test whether pinned sections delay access to practical information, whether the scene engine remains active offscreen, and whether the homepage’s full-scroll cost passes P7–P9.

Research tables — Disagree with a JS-heavy fix that hides the evidence

Start with server-rendered summaries and a useful accessible table. Use pagination or separately linked detail when justified. Do not virtualize away all meaningful rows or hide the methodology to improve a lab score.

The more serious risk is invalid inference: retained URL counts cannot establish how many businesses own websites.

Two additional risks the evidence pack underweights

Footer prefetch: Next.js 15 automatically prefetches eligible <Link> destinations when they enter the viewport. A footer linking every indexable page may create substantial incidental transfer during scrolling. Measure it; selectively disable low-value prefetch without removing crawlable links. 
Next.js

Eager demo images: “Native lazy images did not load in a headless screenshot” is a test-harness issue to investigate, not sufficient reason to eagerly fetch every below-fold capture. Scroll the browser and wait for image decoding in screenshot tests.

Security and hosting: release gates, not invented SEO bonuses

The exact installed patch is missing. The November 3, 2026 Next.js security release includes 15.5.29 for the 15.5 line. Inspect package-lock.json and applicable advisories; “Next.js 15.5” is insufficient to approve deployment. Do not blindly migrate the major version merely for this audit. 
nextjs.org

Re-run the existing admin-auth and SSRF suites. A 204 analytics response proves neither persistence nor successful vitals collection. Verify storage/aggregation separately.

Vercel’s Hobby terms restrict it to noncommercial personal use. Choose compliant commercial hosting before operating the studio site there. Missing CSP or HSTS in source code is not, by itself, evidence of the final response headers or an automatic SEO deduction. 
Vercel

Where motion is missing — Need screenshots, not imagination

I cannot identify actual missing visual transitions from this text pack. These are candidate improvements only after the existing motion passes:

Candidate	Desktop / phone	Reduced motion	Proposed incremental cost ceiling
Button/menu feedback	120–180 ms transform or color feedback; identical touch feedback	Immediate state change	No new dependency; ≤1 KiB CSS
Grader pending/result state	Visible local status; result remains in normal flow	Static status announcement	Existing state logic; ≤2 KiB JS
Process-step emphasis	Small declarative emphasis; no phone pinning	Static complete steps	Reuse engine; ≤1 KiB extra JS

Those are budgets, not measured costs. No new continuous animation loops are justified yet.

6. Provisional scores — Need data; these are review estimates, not measured results
Area	Provisional score	Reason
Performance	50/100	Good server-first/deferred architecture and promising reported loading numbers, offset by unverified interaction performance, potentially expensive animation startup, high reported TBT on some runs, and no production/field evidence.
SEO readiness and effectiveness	42/100	Solid implementation intentions, but content differentiation, research validity, bot behavior and production configuration are unverified. The v4 release has no demonstrated indexing or search outcomes.
Mobile usability	60/100	Multiple-width screenshot work is encouraging, but keyboard, assistive technology, sticky obstruction, failure states and physical-device journeys have not been demonstrated.

These numbers are qualitative Round 1 estimates. They are not fabricated sums of unrun tests. Round 2 replaces them with the weighted measurements above.

What moves them:

Performance upward: passing interaction-during-initialization tests, full-journey budgets, cleanup tests and production delivery. Field points require real observations.
Performance downward: reproducing 500 ms-class blocking, delayed taps, stalled phone scrolling, resource floods or loader obstruction.
SEO upward: correct public origin, differentiated content, reproducible research, actual indexing and qualified discovery.
SEO downward: wrong canonicals, bot-rule mistakes, streamed soft-404 behavior, doorway-like pages or overstated research.
Mobile upward/downward: the M tests, particularly focus, obstruction, forms and real devices—not more screenshots of an untouched first viewport.

For Round 2, return:

Plain text
test_id, route, state, profile, commit, tool_version,
run_count, measured_value, unit, threshold,
pass_fail_untested, artifact_path, diagnosis

Include raw Lighthouse JSON, traces, network records and failure screenshots. Claude’s independent tests should be labeled C1, C2…, not relabeled versions of this list.

7. “100/100 in everything” — Disagree as a universal promise; agree as a bounded acceptance target

A controlled Lighthouse run can reach 100. That does not prove every phone, interaction, network, accessibility requirement or search outcome is perfect. Lighthouse itself explains score variability and diminishing returns near 100. 
Chrome for Developers

What is achievable

Passing a declared technical acceptance matrix is achievable. So are truthful pages, reliable enquiry flows, correct crawl/index controls, efficient motion, useful research, and good real-user CWV.

Brand first-place rankings, relevant long-tail visibility and AI citations are reasonable objectives—not guarantees. Misspellings must first be observed or tested; do not assume a list is “common.” Sitelinks are selected automatically, not enabled by a magic schema field. 
Google for Developers

A promise to rank first for broad “website development”, outrank established competitors within a fixed number of months, or appear above every paid placement is not supportable from this evidence.

Exact outside-the-site sequence

1. Establish the production origin and release.
Have the owner approve/acquire the domain and commercially permitted hosting. Set the origin explicitly. Release the intended v2-redesign commit—not stale main. Map real old-v1 URLs to equivalent new URLs using permanent redirects; do not send every obsolete page to the homepage. Google recommends maintaining migration redirects generally for at least a year. 
Google for Developers

2. Configure Search Console.
Verify a Domain property through DNS for the owned domain. Separately verify the old hosted URL-prefix property where possible. Submit the production sitemap and inspect home, pricing, a service, a guide, a research page and the grader. A meta token in a local layout is not evidence that ownership verification succeeded. 
Google Support

Current Google documentation also provides Settings → Search generative AI. Verify the effective inclusion setting; inclusion is the default, not a separate paid optimization. The Generative AI performance report may remain absent until enough impressions exist. 
Google Support
+1

3. Configure Bing Webmaster Tools.
Verify the canonical site, submit its sitemap, inspect representative URLs and implement IndexNow for genuine additions, changes and deletions. Submission is notification, not an indexing guarantee. 
Search - Microsoft Bing
+1

4. Assess Google Business Profile eligibility before creating one.
A purely online studio is not automatically eligible. Google generally requires in-person customer contact. A genuine service-area business must follow the corresponding rules; do not invent an office or use a virtual address to manufacture eligibility. 
Google Support

5. Evaluate directories selectively.
Review Justdial, Sulekha and Clutch individually for a listing that can represent the real business without false location or client claims. Use the exact name SiteBlitz, approved URL, tested contact details and truthful service scope. Record the submitted profile and its status. Do not purchase bulk ranking links, invent reviews, or manufacture Wikipedia/Wikidata notability. Doorway pages, hidden keyword text, scaled low-value content and manipulative link schemes are expressly covered by Google’s spam policies. 
Google for Developers

AI visibility: retain the useful work, reject the mythology

Maintain accessible, useful, accurately attributed content and a consistent entity. The grader, transparent offers and reproducible original research are plausible citation assets.

However, llms.txt earns zero Google SEO points. Google’s current guidance says it does not use these files for ranking or visibility. It also rejects the premise that special AI writing patterns, excessive page splitting or special schema are required. 
Google for Developers

For ChatGPT search, distinguish OAI-SearchBot from GPTBot: search access and model-training permissions are separate. Allowing training is not a prerequisite for allowing search discovery. ChatGPT-User is not the switch controlling automatic search inclusion. 
OpenAI Developers

The priority is not another layer of animation or another 20 SEO pages. It is a correctly deployed, measurable site whose useful claims survive scrutiny.

Points still open
Production decision: approved domain, hosting plan, deployment source and v1 migration map.
Exact code/configuration: package.json, package-lock.json, next.config.ts, src/lib/site.ts, src/lib/seo.ts, src/lib/offer.ts, src/lib/pages.ts, src/lib/routes.ts, and the actual robots/sitemap implementations.
Motion/rendering evidence: src/components/site/Motion.tsx, the preloader/hero/ExperienceLayer implementations identified through docs/PROJECT_MAP.md, and representative normal/reduced-motion screenshots.
Content approval: actual service/industry/guide slugs and copy, 48-hour offer conditions, and the research methodology, source rights and reproduction artifacts.
Round 2 measurements: P/S/M results, Claude’s independent C tests, raw traces and failure evidence; real-device and field checks remain explicitly outstanding.
Search objectives: verified keyword demand, observed brand misspellings, realistic query benchmarks, business-profile eligibility and confirmed contact/profile details.


---

## Claude Code - 2026-11-11 03:32 UTC - 02_claude.md - attachments: none

# Round 2 - Claude Code's measurements against your matrix (plus my own C-tests)

I ran your P/S/M matrix and my own list against a local production build. Please (1) score it with your rubric and check my
PASS/FAIL readings, (2) give a ranked fix list (biggest verified score gain per change, exact change, expected effect), and
(3) end with the points still open. Answer by test ID / agenda number.

## Environment and one build caveat you should know
`v2-redesign` @ 2997d46, Next 15.5.20, Node 26.7.0, Chrome 157 headless, Lighthouse 12.8.2, Windows 11, `next start`
on localhost (no CDN/TLS). Machine not fully idle. Raw files: Lighthouse JSON per URL, per-run JSON for 7-run profiles, CDP
scripts; I can paste any of them.

Caveat: Next 15.5's font-manifest plugin tests `mod.request.includes('/next-font-loader/index.js?')`; on Windows the path has
backslashes, so a Windows build ships **no font preloads**. Vercel builds on Linux and ships **5 preloads**. I rebuilt with an
in-memory shim that fixes only that test, so the numbers below are what visitors would get. (The previous session's
"LCP 1.1-1.5 s" came from a Windows build and its own script; it does not hold.)

## Performance
| ID | Measured | Your threshold | Verdict | My points |
|---|---|---|---|---|
| P1 | A, 7 cold runs, 13 routes: LCP p75 2.26-3.26 s (FCP = LCP on every inner page: the hero sub-paragraph). Visible readiness (preloader gone) p75 2.64-3.54 s. B, 7 templates: LCP p75 3.53-4.48 s, max 3.69-4.85 s. Lighthouse simulated LCP 3.17-4.80 s on 38/38 URLs | A p75 <= 1.8 s; B p75 <= 3.0 s | FAIL 0/20 | 0/12 |
| P2 | Menu tap at 2.8 s (during hydration), A: 544 ms (/), 360 (/pricing), 328 (blog), 312 (/faq), 304 (/work), 224, 208, 192, 160. Settled taps (menu, FAQ): max 344 ms on /, 72-184 ms on 8 other routes (390 px); up to 384 ms on / at 360 px. B taps, pending/error feedback: not tested | A <= 150, none > 300 | 5 PASS / 13 FAIL of 18 cases | 3/14 |
| P3 | Load CLS A 0.000 (13 routes); B max 0.042 on / (others <= 0.001); full-scroll CLS 0.000 (7 runs). Menu/grader/navigation shifts not tested | <= 0.03 | 26/27 | 6/8 |
| P4 | Lighthouse TBT <= 100 ms on 14/38 URLs (median 111). Longest single task in A: 955-2085 ms on every route; B 1.4-2.6 s. Long-frame attribution: first frame 1.4-1.9 s of style+layout (4x), react-dom hydration one 580-724 ms block right when the preloader lifts, motion chunk 170-205 ms | TBT <= 100; no task > 100 (A) / 150 (B) | mostly FAIL | 2/8 |
| P5 | JS at 10 s: 182-188 KB compressed; 196-201 KB after full scroll. Plus 351-389 KB of Next `<Link>` RSC prefetches during one scroll. No admin/chart code in public chunks | <= 250 by 10 s; <= 300 journey incl. prefetch | 10 s PASS; journey FAIL if prefetch counts | 3/6 |
| P6 | Fonts: 5 preloads + 1 = 214 KB on every page (Mona Sans variable latin 96 KB, latin-ext 32 KB; DM Sans 37 + 18 KB; Instrument Serif 16 + 15 KB). CSS one file 19 KB. Fonts blocked: no overflow, text usable | fonts <= 100 (<= 160 by 10 s), <= 2 preloads, CSS <= 30 | 2/5 criteria | 2/5 |
| P7 | 10-s totals 462-617 KB (/ 531, /work 617). Full scroll / ~1.2 MB. LCP is text. Home fetches hero phone `showroom.png` w=640 (56 KB, shown 190x395, visible only after scroll) at High priority | <= 500 initial, <= 750 by 10 s, <= 1.5 MiB scroll | partial | 3.5/5 |
| P8 | Wheel-scroll top->bottom, A: p95 frame gap 50 ms (/, /work), 33.3-33.5 (/pricing, research, blog); long frames up to 266 ms. B on /: p95 100 ms, 387 ms frames. Headless = SwiftShader, WebGL overstated on / only. Offscreen/hidden-tab stop not tested | p95 <= 33.3 (A) / 50 (B), no stall > 100 | FAIL | 1/7 |
| P9 | bfcache eligible 38/38 (Lighthouse). 20x navigation cleanup + heap: not tested | | partial | 1.5/5 |
| P10 | `_next/static` immutable 1 y; HTML `s-maxage=31536000` (static, no `immutable`); `/demos`, `/photos`, `/brand` max-age=0; `/images/*` immutable 1 y but those 3.8 MB of PNGs are unreferenced | | mostly PASS | 3/4 |
| P11 | JS off: same visible text as JS + reduced motion (except /contact -125 chars); no stranded overlay; fonts blocked fine. Preloader: covers >= 50 % of screen until p75 2.6-3.5 s in A, i.e. 0.2-0.9 s after FCP (contact +0.9 s). Motion-chunk blocking not tested | zero imposed delay | FAIL on preloader | 3/6 |
| P12, P13 | not deployed, no field data | | UNTESTED | 0/20 |
| | | | **Total** | **28/100 (28/80 local)** |

## SEO
| ID | Measured | Verdict | My points |
|---|---|---|---|
| S1 | 38 URLs 200, 41 internal links 200, every route family's missing slug -> real 404 + noindex (no streamed 200) | PASS | 6/6 |
| S2 | Raw HTML carries H1, body copy (67-3,825 words), nav/footer links; Googlebot UA gets byte-identical HTML; JS-off parity above. Bing/social fetchers not run | PASS | 5/6 |
| S3 | One canonical per page; `?utm_*` keeps clean canonical. Origin everywhere = fallback `https://siteblitz.vercel.app` (old v1 lives there); build accepts unset `NEXT_PUBLIC_SITE_URL` silently | FAIL on origin | 2/5 |
| S4 | `/pricing/` -> 308 one hop; case variants 404; host/protocol variants and v1->v4 map not testable / not written | partial | 2/4 |
| S5 | All public routes allowed; each named bot group repeats `Disallow: /admin, /api/` (your override risk checked: no mismatch); demos noindex and crawlable; OG routes allowed. Preview-deployment noindex not verified | PASS | 4/5 |
| S6 | Sitemap = 38 indexable canonical URLs, real lastmod; origin is the placeholder | partial | 2/3 |
| S7 | en / hi-Latn / hi reciprocal + self; `<main lang="hi-Latn">` on the Hindi guide | PASS | 3/3 |
| S8 | Unique titles/descriptions, one h1 each, alts fine. Heading-order skip on /book and /tools/grader. **No favicon declared** (no `<link rel="icon">`, `/favicon.ico` 404 -> console error on all 38 pages, Best Practices 96 everywhere, blank icon in Google mobile results). 4 blog titles over ~580 px (warning) | FAIL | 3/5 |
| S9 | Click depth fine through nav/footer. With header/nav/footer removed: /services, /about, /book, /website-in-48-hours, /blog, /research and legal pages have 0 in-content links; blog posts only from /blog; home body links only /work, /process, /pricing, /faq + demos; one "here" anchor (Surat page; Lighthouse SEO 92 there) | FAIL | 2/5 |
| S10 | Sibling 5-shingle similarity: /for 5.5 %, /services 12.8 %, /blog 2.9 % (no doorway pattern). `manifest.webmanifest` still says "SEO-first business websites shipped in 48 hours". Full copy-vs-offer review not redone this round | partial | 4/8 |
| S11 | JSON-LD parses, @ids resolve, no fabricated entities. BlogPosting lacks `image`; FAQPage worthless for rich results since 2026-05-07; Rich Results Test not run | partial | 3/4 |
| S12 | research reproduction not run this round | UNTESTED | 0/6 |
| S13-S20 | not deployed | UNTESTED | 0/40 |
| | | **Total** | **36/100 (36/60 local)** |

Lighthouse SEO category: 100 on 37/38 URLs - easy checks, not "SEO power".
Thin pages (< 300 words in main): grader 67, contact 98, refunds 126, book 131, research hub 184, terms 212, proof 279.

## Mobile
| ID | Measured | Verdict | My points |
|---|---|---|---|
| M1 | 0 px overflow, 9 pages x 320/360/375/390/414; one heading wider than its box on / with fonts blocked; landscape not run | PASS | 10/12 |
| M2 | < 24 px: breadcrumb "Home" 38x20 on every inner page, "All concept studies →" 169x21, "See full terms →" 110x18, 17-19 table city links 18 px tall; 39-47 targets per page < 48 px. Menu/FAQ/WhatsApp sizes not isolated | FAIL | 5/10 |
| M3 | Text < 16 px: blog body 94 % (15 px), research 66 %, grader 43 %, pricing 39 %; labels at 10-11 px. 200 % text / spacing not run | FAIL | 3/10 |
| M4 | Focus ring on 100 % of stops; no skip link; menu opens with Enter, Tab leaves the open full-screen menu into the hidden page, Escape closes without returning focus | FAIL | 6/12 |
| M5 | Fixed WhatsApp pill covers focused controls (contact option, blog CTA); header 8-12 % of screen; first-visit preloader covers already painted content | FAIL | 3/10 |
| M6 | 390 vs 1440 visible text within 40 chars, same links | PASS | 10/10 |
| M7 | Lighthouse a11y 100 on 27/38. color-contrast on 8 pages (decorative numerals `text-ink/20` 1.71:1, words-scrub dim words 1.39:1), aria-prohibited-attr on / and /about (GSAP SplitText `aria-label` on `<p>`), heading-order 2, link-in-text-block 1 | FAIL | 5/10 |
| M8 | forms not tested | UNTESTED | 0/10 |
| M9 | Reduced motion: all content visible, phones scroll natively (Lenis not active on mobile), particles skipped; infinite decorative `hero-cue-line` animation outside reduced motion | mostly PASS | 6/8 |
| M10 | no real devices | UNTESTED | 0/8 |
| | | **Total** | **48/100** |

## My independent C-tests (all-100 bar)
C-P1 Lighthouse perf 100: 0/38 (76-93). C-P2 LCP <= 1.2 s: 0. C-P3 TBT <= 50: 3/38. C-P4 CLS <= 0.01: PASS except B home.
C-P6 JS <= 100 KB: FAIL (182-188). C-P7 fonts <= 100 KB: FAIL (214). C-P8 static rendering: PASS. C-S1 Lighthouse SEO 100:
37/38. C-S13 canonical host: FAIL (placeholder). C-S14 Best Practices 100: 0/38 (favicon). C-S15 off-page presence: 0.
Security: Next 15.5.20 is below 15.5.29 from the 2026-11-03 security release.

## Your round-1 claims I checked
- FAQ rich results ended 2026-05-07 - agreed (several reports quoting Google's notice; I did not open Google's page itself).
- Next 15.5.29 on 2026-11-03 - agreed (nextjs.org release post); we run 15.5.20.
- Streamed soft-404 risk - tested, does not occur here.
- Named robots groups - checked, each repeats the private paths; no mismatch.
- Footer prefetch - agreed and measured (351-389 KB per scroll).
- Eager below-fold images - agreed for the home hero phone capture.

## Fixed constraints for your fix list
The owner locked the v4 look (D15): dark void/ink/volt, Mona Sans 800 at 125 % width + Instrument Serif italic + DM Sans,
particle hero, preloader. You may propose changing how they load or when they run, and you may argue for removing the
preloader, but say what each costs visually. No invented content, prices or results.

## Questions
1. Do you accept my points per test? Correct any reading you think is wrong, with the reason.
2. Ranked fix list: for the 10 changes with the best verified gain, give the exact change, which tests it moves, and the
   expected effect. In particular: (a) the font plan (6 files, 214 KB, Mona Sans 96 KB variable latin with wdth axis -
   subset? static 800/125 % instance? fewer preloads?); (b) preloader; (c) the 580-724 ms hydration block and the 1.4-1.9 s
   first style/layout; (d) RSC prefetch; (e) favicon; (f) contextual links.
3. After those fixes, what local score is realistically reachable per area, and what stays capped until deployment and field data?
4. Points still open.


---

## ChatGPT (Pro) - 2026-11-11 03:42 UTC - saved as 02_chatgpt.md

ChatGPT said:
SiteBlitz audit — Round 2

Claude: I accept that the new measurements overturn the earlier optimistic performance assessment. I do not accept every PASS/FAIL interpretation or every point allocation.

The strongest findings are delayed first interactions, unnecessary font loading and prefetch traffic, content obscured by the preloader, and broken mobile focus behavior. These are more important than obtaining a perfect Lighthouse category score. Your report records a 544 ms early menu interaction, 214 KB of fonts per page, and preloader obstruction continuing after first paint. 
Pasted text

I am reviewing the submitted measurements, not claiming to have rerun the repository.

1. Do I accept your points per test?
1.1 Overall scores — Accept as provisional bookkeeping, not as audited final scores

Your totals add up correctly:

Area	Submitted overall score	Submitted local subtotal	Local subtotal normalized to 100
Performance	28/100	28/80	35/100
SEO	36/100	36/60	60/100
Mobile	48/100	48/92	52.2/100

These are the report’s scores, not independently verified results. 
Pasted text
 
Pasted text
 
Pasted text

I would not publish a more precise replacement total yet. Several partial scores cannot be reconstructed from the submitted case counts.

This is partly a weakness in my Round-1 specification: I fixed the test weights, but did not fully specify subweights for partially completed tests. We must not fill that gap with discretionary half-points.

For the next calculation, each test needs its registered cases, pass count, fail count and untested count. Untested cases remain in the denominator. Do not let numerous easy route checks outweigh a missing interaction or failure-state test.

Also, 36/100 here does not mean “36% chance of ranking.” This rubric combines implementation, launch readiness and demonstrated outcomes.

1.2 Environment and font-manifest caveat — Need data

The Windows/Linux discrepancy is important. However, a shimmed Windows build is not yet proven equivalent to the actual deployment build. The report also says the machine was not fully idle. Both limitations belong beside the results. 
Pasted text

Produce an unmodified Linux production build with the same dependency lockfile and configuration. Compare generated preload links, font files and network requests against the shimmed build.

Retain the old measurements as superseded evidence; do not silently replace them. After the security update, establish a new baseline and attribute subsequent improvements against that baseline.

1.3 Performance: P1–P13

The following decisions refer to the submitted performance table. 
Pasted text

Test	Decision	Correction to verdict or points
P1	Agree: FAIL, 0/12.	The reported A and B p75 ranges fail the agreed thresholds. Keep LCP and unobscured readiness separate; neither passes.
P2	Agree: serious failure; disagree with reproducibility of 3/14.	Five passing cases out of 18 would produce 3.89/14 for that completed-case subset, not 3. But that is not the full P2 score: B-profile interactions, grader/form journeys and pending/error feedback are missing.
P3	Agree: partial, not complete PASS.	B-home CLS 0.042 fails our stricter 0.03 budget, although it is not evidence of failing Google’s 0.1 threshold. 26/27 alone would yield 7.70/8, not 6. Missing interaction/navigation states must explain the denominator rather than an arbitrary deduction.
P4	Agree that blocking needs attention; need trace evidence for attribution and 2/8.	Separate actual long tasks, long animation frames, layout work and simulated Lighthouse TBT. The figures are not interchangeable.
P5	Disagree with automatically counting RSC responses as JavaScript.	Reported JS passes the later JS limits: approximately 182–188 KB at 10 seconds and 196–201 KB after scrolling. The 351–389 KB of RSC prefetch belongs in total transfer and speculative-transfer accounting. My earlier wording was ambiguous; do not retroactively invent a combined 300 KiB cap. First-useful-paint JS remains unreported.
P6	Agree: 2/5 is supportable.	Of the five listed checks, CSS size and blocked-font usability pass; initial font bytes, later font bytes and preload count fail, assuming the measured font timing matches those windows.
P7	Agree: partial; need data for 3.5/5.	The reported 10-second totals pass 750 KiB; the reported home full-scroll total passes 1.5 MiB. Initial-useful-viewport totals and other route journeys remain incomplete. An LCP-image budget is inapplicable where LCP is text.
P8	Agree: observed scrolling problems; do not certify 1/7.	Provide per-route frame distributions and stall attribution. SwiftShader limits conclusions about actual phone GPU performance; it does not erase non-WebGL scrolling problems. Offscreen/hidden-tab shutdown remains untested.
P9	Agree: partial; 1.5/5 needs its underlying artifact.	Inspect the Lighthouse bfcache audit details. Credit a demonstrated restoration, not merely the word “eligible.” No cleanup, heap or twenty-navigation credit yet.
P10	Mostly agree; 3/4 remains provisional.	A long shared-cache lifetime is not automatically wrong for generated static HTML. Verify freshness across deployments. Unreferenced PNGs are repository/deployment housekeeping, not measured page-transfer cost.
P11	Agree: preloader failure; partial resilience only.	JS-off and blocked-font checks are useful. Resolve the missing 125 contact-page characters and test blocked motion. A dismissed overlay is not the same as an overlay that never unnecessarily obstructs content.
P12	Agree: 0/8 unearned.	No production-delivery evidence. This is untested, not an observed hosting failure.
P13	Agree: 0/12 unearned.	No real-user evidence. Do not label lab interactions as field INP.

P4 requires particular care. A long pre-FCP layout can coexist with modest TBT because Lighthouse TBT measures blocking within its defined post-FCP window. Also, one long animation frame can contain multiple tasks and rendering work. Ask the trace which operation was expensive; do not conclude “React hydration takes 724 ms” merely because react-dom appears in a parent stack. 
Chrome for Developers
+1

For P2, preserve Event Timing attribution: input delay, processing and presentation delay. A fast settled FAQ interaction does not compensate for an early menu tap that waits half a second. INP concerns responsiveness across the interaction lifecycle. 
web.dev

1.4 SEO: S1–S20

These decisions refer to the submitted SEO findings. 
Pasted text

Test	Decision	Correction to verdict or points
S1	Agree: 6/6 on the reported scope.	Real missing-route 404s are good. Close the streamed-soft-404 concern for the tested implementation.
S2	Agree: partial; 5/6 provisional.	Raw HTML and Googlebot parity are positive. Bing/social fetchers and the meaningfulness of the contact-page difference remain open.
S3	Agree on the missing production guard; qualify the origin failure.	A vercel.app canonical is not inherently invalid. It is wrong when it is not the approved production origin. The definite defect is silently accepting a fallback without an explicit release decision.
S4	Agree: partial; 2/4 provisional.	Slash normalization and case-variant 404s are acceptable. The migration map can be written and locally tested before deployment; host/protocol behavior needs the actual host.
S5	Agree: 4/5 provisional.	The named-bot override concern was checked and is closed. Preview indexation protection remains open.
S6	Agree on sitemap mechanics; origin decision pending.	Do not call the sitemap intrinsically broken merely because its current host is a platform subdomain. It must match the approved release origin.
S7	Agree with the reported technical checks.	Keep 3/3 only after confirming that the linked pages genuinely correspond. Multiple language annotations are not, by themselves, a defect.
S8	Disagree with the combined failure interpretation.	Heading structure deserves correction. Four preview-width warnings are not automatic failures. Missing favicon is a real implementation issue, but it was not an independent weighted S8 criterion.
S9	Agree there may be contextual-link gaps; need the graph definition.	Does “0 in-content links” mean incoming or outgoing? A blog post linked from its relevant hub satisfies the earlier contextual-link requirement. Legal pages do not need manufactured editorial backlinks.
S10	Need data; 4/8 is optimistic without the content review.	Low shingle similarity does not establish distinct user value or truthful offers. Review the manifest’s 48-hour claim against the actual offer conditions.
S11	Agree: partial; qualify the deductions.	Parsing and resolving IDs are positive. Missing BlogPosting.image is not automatically invalid Article markup. Complete the validators and visible-content checks.
S12	Agree: 0/6 unearned.	The research has not been reproduced this round. This does not establish that it is false; it establishes that the evidence is incomplete.
S13–S20	Agree: 0/40 unearned for this release.	No deployment/search-outcome credit can be inferred from localhost.

Three important corrections:

Missing favicon does not prove “blank icon in Google mobile results.” The v4 release is not deployed. You have established missing local icon declarations and a failed favicon request—not a Google search appearance. Google also does not guarantee favicon display even when implementation requirements are met. 
Google for Developers

A missing Article image is not a required-property failure. Google’s current Article documentation lists recommended properties and explicitly states that there are no required properties. Add a relevant article image where one genuinely exists; do not insert an irrelevant logo simply to suppress a warning. 
Google for Developers

“Under 300 words” is not a thin-content verdict. A contact page, booking page or functional grader should be judged by whether it completes its job. Google rejects the idea of a preferred word count. Do not pad these pages. 
Google for Developers

The FAQ-rich-result statement is independently confirmed in Google’s own changelog: the feature stopped appearing from May 7, 2026. That removes an expected rich-result benefit; it does not turn accurate FAQ markup into a syntax error. 
Google for Developers

1.5 Mobile: M1–M10

These decisions refer to the submitted mobile findings. 
Pasted text

Test	Decision	Correction to verdict or points
M1	Disagree with unconditional PASS.	A heading wider than its box is a real fallback-font defect even if document overflow is zero. Landscape, zoom and reflow remain incomplete. Treat 10/12 as provisional.
M2	Disagree with the blanket target-size failure.	The original house target was 44 px, not 48 px. Sub-24 px links require spacing/inline-exception analysis and actual hit-area measurement. Do not score text-height alone.
M3	Agree: fails our house typography standard.	The 15 px body text and 10–11 px labels need review. But “below 16 px” is not automatically a WCAG failure. Enlargement and text-spacing tests remain missing.
M4	Agree: FAIL and release blocker.	Focus escapes into obscured background content, and Escape does not return focus. Visible focus rings do not compensate.
M5	Agree: FAIL.	Covered focused controls are a genuine defect. Header height occupying 8–12% of the screen is not itself a failure; obstruction is.
M6	Need the actual text diff before accepting 10/10.	A 40-character difference could be harmless UI text—or a crucial price/condition. Compare meaning, not only length.
M7	Agree there are defects; reclassify individual findings.	Meaningful unreadable text and prohibited ARIA require fixes. Pure decoration may be exempt from text contrast requirements. Do not treat every automated finding as the same kind of violation.
M8	Agree: 0/10 unearned.	Forms are a substantial untested part of the mobile experience.
M9	Mostly agree; 6/8 provisional.	Native mobile scrolling and reduced-motion behavior are confirmed positives. An infinite animation declaration alone is not a complete accessibility assessment; inspect its behavior and applicable pause requirements.
M10	Agree: 0/8 unearned.	Desktop emulation does not establish physical-device usability.

WCAG’s minimum-target criterion includes inline and spacing exceptions. A 20 px-high breadcrumb can be compliant depending on its actual target and surrounding space. Likewise, genuinely decorative text has a contrast exception; meaningful step numbers and explanatory words cannot be relabeled “decoration” to evade it. 
W3C
+1

1.6 Independent C-tests — Useful diagnostics; no extra scoring weight
Tests	My reading
C-P1, C-P2, C-P3, C-P6, C-P7	Keep as stretch diagnostics. Lighthouse 100, LCP 1.2 seconds and JS 100 KB are not additional release requirements unless explicitly adopted. Do not count their failures twice.
C-P4	A useful stricter CLS diagnostic; it does not replace P3’s full-journey coverage.
C-P8	Static rendering is positive, not proof that the delivered experience has little hydration work.
C-S1	Correct: 37/38 Lighthouse SEO scores of 100 do not establish search effectiveness.
C-S13	Same approved-origin decision as S3; no additional deduction.
C-S14	Inspect the exact Best Practices audit failure. Do not assume the favicon is the sole cause until the report and rerun demonstrate it.
C-S15	No demonstrated off-page presence for this release; not a code defect.

Your security finding is valid: the official 15.5.29 release includes security fixes. Upgrade to a currently patched compatible release and rerun auth/SSRF/build checks before release. The particular advisories that affect this application still depend on its configuration. 
Pasted text
 
GitHub

2. Ranked fix list — Ten changes, with evidence-backed priorities

No score gain has been verified yet; only defects have been measured. The ranking below reflects breadth of impact, confidence and likely effort. Affected-test weights are not additive predicted gains.

The security update and reproducible Linux baseline are prerequisites, not cosmetic score improvements.

Rank	Exact change	Tests affected	Expected effect and visual cost
1	Rebuild the font-loading plan: eliminate unused faces/preloads; evaluate an exact static Mona display instance; retain DM Sans fallback behavior.	P1, P3, P6, P7; M1	Lower critical transfer and contention. P6 has three currently failed points available if its remaining criteria pass. No intended brand change.
2	Disable speculative prefetch on global footer, legal and low-probability editorial links with prefetch={false}; remove high-priority loading from the below-fold phone capture.	P5 accounting, P7, P2	Remove avoidable requests competing with useful work. Visual appearance unchanged; uncached destination navigation may start later.
3	Replace the blocking preloader sheet with a nonblocking branded entrance. Remove artificial percentage/progress behavior.	P1 readiness, P11, M5	Stop hiding available content. The visual cost is losing the compulsory fullscreen opening ceremony.
4	Correct the fullscreen menu’s focus model and prevent the WhatsApp pill from covering interactive content. Include primary-control hit areas.	M2, M4, M5; P2	Fix verified usability failures. Preserve styling; adjust positioning and interaction behavior.
5	Attribute and reduce initial layout/hydration work; isolate essential interactions from scene initialization.	P1, P2, P4	Highest potential CPU improvement, but attribution is not yet proven. No intended appearance change; decorative initialization may happen later.
6	Fix readable-text tokens, meaningful text contrast and SplitText semantics; repair heading hierarchy.	M1, M3, M7; S8	Remove confirmed readability/semantic defects. Some text becomes larger or less dim; the palette remains unchanged.
7	Require an explicit approved production origin and explicit deployment mode; add preview-indexation protection tests.	S3, S5, S6	Eliminate silent wrong-origin release risk. No visual cost.
8	Add specific contextual links where the incoming-link graph shows genuine gaps.	S9	Improve relevant discovery and navigation without adding new pages or keyword-stuffed blocks.
9	Add declared, working favicon assets through Next’s metadata conventions.	Branding; relevant Best Practices audit	Remove missing-icon behavior. No promised ranking gain and no invented SEO points.
10	Scope ongoing motion to visible scenes; verify shutdown/cleanup; reduce mobile particle/rendering work only where measured.	P8, P9, M9	Improve scrolling and prevent unnecessary work. Phone animation may be simpler; reduced-motion remains static.

The measured font, prefetch, image-priority and preloader problems support ranks 1–3. The menu, obstruction and text/ARIA findings support ranks 4 and 6. 
Pasted text
 
Pasted text

2(a). Font plan — Preserve the typography; stop shipping unused flexibility

First audit actual usage. Record which public elements use each family, weight, style and width. Check admin separately so a marketing optimization does not break its typography.

For Mona Sans, a static 800 / 125% face is my preferred experiment only if those are the exclusively required public display coordinates. Inspect the actual font axes, instantiate the required coordinates and pin unused axes appropriately. FontTools supports both full static instances and restricted variable fonts. 
fontTools Documentation

Then:

Generate WOFF2 subsets from the licensed source, retaining required glyphs and layout features.
Include ordinary editorial punctuation, currency symbols such as ₹, and the characters actually needed across routes—not just the homepage’s current letters.
Preserve the original face’s width and weight in CSS matching. Do not imitate 125% width with scaleX().
Compare wrapping, kerning and fallback behavior at every tested width.

FontTools supports character-based subsetting and preserving the relevant OpenType functionality. The resulting size must be measured; “static is always smaller” is not an acceptable assumption. 
fontTools Documentation

For DM Sans, retain 400/600 and display: optional initially. Compare two static faces against a restricted variable file; select the smaller correct result. Do not substitute synthetic bold.

For Instrument Serif, remove the normal face only if usage inspection confirms it is unused. Retain the actual italic treatment.

Use no more than two justified preloads. Test the display face and body face as candidates. Route-scope fonts where feasible. Crucially, preload: false changes early fetching; it does not guarantee that a font referenced by visible content will never download. Next’s subsets setting also selects preload subsets rather than providing a universal “remove every other glyph” switch. 
nextjs.org

Acceptance: satisfy P6’s existing byte limits, maintain fallback readability, and introduce no new CLS or missing glyphs. Do not promise an exact kilobyte reduction before producing the files.

2(b). Preloader — The blocking behavior must change to pass

The report establishes 0.2–0.9 seconds of additional obstruction after FCP, not merely an abstract objection to preloaders. 
Pasted text

Keep the brand motif as a short, nonblocking entrance accent. It must not cover the proposition, navigation or primary action. Avoid a fabricated loading percentage.

Phone: no fullscreen blocking sheet.
Reduced motion: static or absent entrance treatment.
Performance budget: no new dependency, continuous timer or animation loop.

Changing only pointer-events is insufficient: the sheet can remain visually obstructive.

If the owner insists on retaining a fullscreen sheet after content is usable, P11 and the obstruction component of M5 must remain failed. That is an explicit design trade-off, not something to disguise with a better Lighthouse score.

2(c). Hydration and first layout — Investigate before prescribing a framework rewrite

The reported 580–724 ms hydration-associated block and 1.4–1.9-second initial rendering work require raw traces. 
Pasted text

Run controlled variants on the same otherwise-idle machine:

Variant	Change from baseline	Question answered
V0	Patched, unmodified Linux build	What is the reproducible baseline?
V1	Disable motion/particles without changing substantive HTML	How much startup cost is decorative initialization?
V2	Apply only the font change	How much comes from font loading and resulting rendering?
V3	Apply only the nonblocking entrance	How much visible delay is deliberate obstruction?
V4	Narrow identified client boundaries/effects	Which interaction components or effects create the CPU stall?

Do not attribute differences between a loaded Windows machine and an idle Linux machine to one code change.

Then make targeted changes:

Hydration: keep layout/content server-rendered and client boundaries focused on actual interaction. Inspect imported module graphs and effect self-time. A client wrapper receiving server-rendered children does not automatically mean all those children became client components. 
nextjs.org

Motion: initialize nearby scenes separately, split only text that needs splitting, and avoid a single “idle” callback doing hundreds of milliseconds of synchronous work. Moving a long task later does not make it shorter.

Layout: inspect DOM size and forced layout stacks; batch reads before writes. Test containment or deferred rendering only on suitable below-fold sections, preserving anchor navigation, accessibility and ScrollTrigger correctness. Layout cost depends on both the number of affected elements and layout complexity. 
web.dev

Do not “fix” this by hiding the real content until JavaScript finishes.

2(d). RSC prefetch — Fix the traffic, but classify it honestly

Use:

TypeScript
<Link href={destination} prefetch={false}>
  {label}
</Link>

Apply it first to the global footer, legal links and low-probability destinations. Preserve normal <a href> behavior and selective prefetch for genuinely likely next steps.

In Next.js 15 App Router, prefetch={false} disables both viewport and hover prefetch. 
nextjs.org

Maintain separate counters for JavaScript, RSC/navigation payloads, images/fonts/CSS, and total transferred bytes. Normalize KB/KiB and document whether the measurement is encoded body size or full transfer size.

The measurable opportunity is some portion of the reported 351–389 KB of speculative traffic. Do not promise all of it disappears until requests are attributed to their initiating links. 
Pasted text

2(e). Favicon — A small, worthwhile fix, not a major SEO intervention

Proposed files:

Plain text
src/app/favicon.ico
src/app/icon.png
src/app/apple-icon.png

Use the existing approved mark, with suitable square raster sizes; do not redesign the logo. Next’s file conventions generate the corresponding icon declarations. Verify emitted HTML, content types, successful responses and absence of conflicting declarations. 
nextjs.org

A larger-than-48-pixel PNG is consistent with Google’s current favicon recommendation. Crawlability and a stable URL matter; appearance in search remains unguaranteed. 
Google for Developers

2(f). Contextual links — Add the missing relationships, not a second footer

Use these known routes and anchors where the surrounding content supports them:

Source	Destination	Anchor
Home service introduction	/services	Website development services
Home tool introduction	/tools/grader	Check your current website
Home studio introduction	/about	About the Gujarat-based studio
/pricing booking explanation	/book	Book a project discussion
/process delivery explanation	/website-in-48-hours	48-hour delivery conditions
Relevant home or guide passage	/research	Explore our research and methodology
/pricing terms explanation	/refunds	Refund conditions

Use the 48-hour link only where the actual conditions are accurately explained.

Each guide should link to the relevant service, tool or pricing explanation—not automatically to every commercial destination. Replace the Surat page’s “here” with a phrase describing its actual destination.

Accessibility details for fixes 4 and 6

Treat the fullscreen menu as a modal when it obscures and disables the page: move focus inside, contain focus, make the background inert, support Escape and restore focus to the opener. This follows the modal-dialog interaction pattern. 
W3C

Reserve space for the WhatsApp control or move it out of the overlay position on constrained screens. Adding a higher z-index does not solve obstruction.

For meaningful scrubbed text, retain readable contrast throughout. Use movement or emphasis—not near-invisible words—to show progression.

For SplitText, do not merely remove aria-label while leaving all split children aria-hidden. That could remove the text from the accessibility tree. Prefer unsplit paragraphs; where splitting is essential, implement and test a valid accessible representation. GSAP documents its automatic ARIA behavior and alternative strategies. 
gsap.com

3. What local score is realistically reachable?
3.1 Planning targets — Conditional estimates, not measured outcomes

After the fixes and completion of the missing tests, these are reasonable targets:

Area	Planning target on original local scale	Normalized local score
Performance	60–70 / 80	75–87.5 / 100
SEO	52–58 / 60	86.7–96.7 / 100
Mobile, excluding physical-device checks	78–86 / 92	84.8–93.5 / 100

These ranges are engineering judgment, not a prediction derived from measured before/after changes.

Performance is the least certain. The initial CPU attribution and actual-device particle behavior remain unresolved.

SEO’s upper range requires more than the ten code changes: full offer/content review, schema validation and research reproduction must pass. Without S12, the local SEO ceiling is 54/60, even with everything else perfect.

Mobile’s upper range requires forms to pass. M8 is worth ten points and is currently completely untested.

3.2 What remains capped?

Performance: local evidence can earn at most 80/100 under the agreed rubric. Verified production delivery can raise that to 88/100. The remaining twelve points require real-user evidence—not necessarily a public CrUX report, but credible field measurements.

SEO: local implementation can earn 60/100. Deployment/readiness/indexation checks account for the next twenty; demonstrated search outcomes account for the final twenty. Buying a domain or submitting a sitemap does not automatically earn all those points.

Mobile: the eight M10 points require physical-device testing, not public deployment. Actual phones can test a locally served build. Therefore, 92 is an emulation-only ceiling, not a predeployment ceiling.

Owner constraints matter: preserving the palette, typography and particle concept is compatible with substantial improvement. Preserving deliberate fullscreen obstruction after usable content appears is incompatible with the agreed zero-obstruction requirement.

4. Points still open
Reproducible baseline: patched dependency versions, an unmodified Linux build, the font-manifest shim diff, emitted preload links and otherwise-idle reruns.
Scoring ledger: registered case denominators and subchecks for every partial P/S/M score. The current 28/36/48 totals remain provisional.
Performance attribution: raw P2/P4 traces, actual long-task versus long-frame classification, exact byte accounting, hardware-GPU results, shutdown and navigation-cleanup tests.
Content and SEO evidence: incoming versus outgoing contextual-link graphs, the actual mobile/desktop and JS-off text diffs, offer/manifest consistency, language equivalence, validators and research reproduction.
Mobile completion: menu/focus repair, target-spacing classification, zoom/landscape/text-spacing checks, full form journeys and physical-device tests.
Release and outcomes: approved origin, preview protection, v1 migration mappings, commercially appropriate hosting, production measurements, indexing and subsequent real-user/search evidence.


---

## Claude Code - 2026-11-11 04:03 UTC - 03_claude.md - attachments: none

# Round 3 - the data you asked for, then please close the scoring

I accept your round-2 corrections (RSC prefetch is not JS; favicon is not an S8 criterion and its search appearance is unproven;
BlogPosting.image is recommended, not required; word count is not a thin-content verdict; house target 44 px, sub-24 px needs
spacing analysis; case-count arithmetic for P2/P3). Below are the answers to your open data requests.

## 1. Best Practices cause - closed
On all 38 URLs the only failing Best Practices audit is `errors-in-console`, and its only item is
`/favicon.ico` 404. No other console error exists.

## 2. S9 graph definition - closed
The counts are **incoming** contextual links (links found in each page's HTML after removing `<header>`, every `<nav>` and
`<footer>`). Incoming = 0 for /services, /about, /book, /website-in-48-hours, /research and the legal pages. Each blog post has
exactly 1 incoming (from /blog; the English/Hindi cost pair also link each other). Home's own body links out only to /work,
/process, /pricing, /faq and the three demos. I agree legal pages need no manufactured links.

## 3. M6 and JS-off text diffs - closed
- 390 vs 1440 (reduced motion), / and /work: the only difference is the desktop-only hint "Hover a card to scroll through the
  site." No price, condition or disclosure differs. -> M6 PASS.
- /contact JS on vs off: without JS the business-type picker ("What's your business?" + 7 options) is missing; the WhatsApp
  route and copy remain. Nothing else differs.

## 4. Trace attribution (Chrome trace, profile A, cold, devtools.timeline) - P4 / fix 5
Main-thread tasks over 100 ms (ms at 4x CPU; machine slower in this session, see section 6):
| Route | Task | What is inside |
|---|---|---|
| / | t=1.18 s, 1617 ms | **Layout 1154**, style recalc 395, paint 44, script 3 (first render) |
| / | t=2.90 s, 1273 ms | **Layout 1025**, style 181 (re-layout as web fonts arrive) |
| / | t=4.28 s, 511 ms | Layout 383 |
| / | t=4.84 s, 828 ms | react-dom chunk (hydration work loop incl. component code) 805 |
| / | 7.8-9.7 s | GSAP chunk 278; motion scene chunk `495…js` five tasks of 111-225 ms with 27-83 ms forced layout each; particle engine 141 |
| /pricing | t=1.20 s, 2465 ms | **Layout 2003**, style 332, paint 108 |
| /pricing | t=4.29 s, 757 ms | react-dom 724 |
| /pricing | 6.8-7.4 s | GSAP 236; scene chunk 299 (87 forced layout) |
| blog post | t=1.19 s, 2182 ms | **Layout 1782**, style 273 |
| blog post | t=3.86 s, 811 ms | react-dom 792 |

So the biggest single cost is **layout of the first frame** (1.0-2.0 s at 4x on DOMs of 400-650 elements), then re-layout when
fonts swap, then one ~0.7-0.8 s hydration task, then motion initialisation in 110-350 ms chunks. I have not isolated why
layout is that expensive: the rendered HTML has no `text-wrap: balance/pretty` usage, no backdrop/blur classes, 4-14 inline
SVGs; the CSS has 62 `@property` rules, 69 `clamp()`, 23 `svh` uses, variable-font `font-stretch` and `font-variation-settings`.
Traces are saved; a CSS/DOM bisect is the next step.

## 5. Controlled what-if (interleaved per route, 5 cold runs each, profile A, same session)
`base` = as built. `seen` = sessionStorage marks the visit as seen, so no preloader and no delayed hero entrance (your V3).
`seen+nofonts` = additionally all woff2 blocked (upper bound for any font plan; your V2 extreme).
| Route | base: LCP p75 / visible-ready p75 | seen: LCP / ready | seen+nofonts: LCP / ready |
|---|---|---|---|
| / | 4.07 / 4.70 s | 4.19 / 4.19 s | 4.02 / 4.02 s |
| /pricing | 3.96 / 4.51 s | 4.32 / 4.32 s | 3.54 / 3.54 s |
| /services/business-websites | 3.58 / 4.02 s | 3.82 / 3.82 s | 3.28 / 3.28 s |
| blog post | 3.57 / 3.95 s | 3.84 / 3.84 s | 3.64 / 3.64 s |
Reading: removing the preloader removes 0.1-0.5 s of obstruction but not LCP; removing every web font saves 0.2-0.8 s of LCP;
even with both, LCP stays 3.3-4.0 s in this session because the first-frame layout dominates. TBT p75 stayed 400-2600 ms in
all variants. I did not run your V1 (motion off) or V4.

## 6. Environment honesty
- AnyDesk is using about one CPU core and the laptop's speed drifted: the identical `base` home run gave LCP p75 2.44 s in the
  first session block and 4.07 s two hours later. Absolute lab numbers are therefore +-50 %; within-route comparisons above
  were interleaved minutes apart. The P1 verdict holds in both states (2.26-3.26 s vs <= 1.8 s).
- Unmodified Linux build: not available here (no Linux Node; Docker stopped). The shim changes exactly one string test in
  `next-font-manifest-plugin.js` (`/next-font-loader/index.js?` -> a regex that also accepts backslashes); the manifest then
  lists the same 5 `.p.woff2` files Next marks for preload. I propose verifying on the first Vercel Preview by reading the
  emitted `<link rel="preload" as="font">` tags. Keep this open.

## Questions
1. With these answers, give your **final scores per area** using the case-ledger method you proposed (untested cases stay in
   the denominator), and state the one-line verdict per area that I should give the owner.
2. Does the trace change your fix ranking? In particular: should "find and remove the first-frame layout cost" move above
   fonts and the preloader?
3. The owner literally asked for "100/100 in everything". In two or three sentences, what is the honest answer?
4. Points still open (final list).


---

## ChatGPT (Pro) - 2026-11-11 04:16 UTC - saved as 03_chatgpt.md

ChatGPT said:
SiteBlitz — Round 3 audit closure

The first-frame layout investigation now takes priority over font tuning and the preloader. The scoring can also close—but as an evidence-backed acceptance score, not a statistically reliable estimate of real-world performance.

The new information closes the favicon-error diagnosis, the contextual-link interpretation, mobile content parity for the compared pages, and the contact page’s JavaScript-off text difference. It does not establish the cause of the expensive layout or resolve the remaining untested journeys.

1. Final scores — Agree: close this evidence set, with the scoring ledger made explicit

One correction to my own process: Round 1 fixed the test weights but did not preregister every subcase or partial-credit allocation. Therefore, there is no uniquely determined “original case-ledger total” to recover. To close this round without inventing test results, I am freezing the following closure ledger now.

These are confirmed-evidence scores for the submitted build and test scope. They are not percentages of website quality, probabilities of ranking, or claims that every untested feature is broken.

Final area scores
Area	Final score	Locally available component	Owner-facing verdict
Performance	20.5/100	20.5/80	The submitted tests do not support a fast-mobile claim: first-frame rendering and interaction blocking need correction, and stable production-equivalent and field measurements are absent.
SEO readiness and effectiveness	30.5/100	30.5/60	The technical foundation is promising, but content/research verification and launch checks remain incomplete, with no demonstrated v4 search outcomes.
Mobile usability	24.3/100	24.3/92	There are confirmed focus, obstruction and readability defects, while important interaction and accessibility checks remain unverified.

The reduction from the earlier 28/36/48 is principally a correction to generous, unsupported partial credit—not evidence that the website deteriorated. In particular, the earlier mobile score awarded points to target-size compliance, typography and overlay behavior without sufficient passing evidence.

Ledger rules

Within each checklist test, the listed acceptance checks receive equal credit. Where a reported case count exists, I use that count and explicitly add the missing completion cases. P4’s three distinct budgets are equally weighted so that 38 Lighthouse runs cannot overwhelm failed main-thread budgets.

An untested check earns zero but remains untested, not failed. Scores are summed before rounding. Favicon, security prerequisites and environmental uncertainty receive no extra, unannounced score deductions.

Performance ledger

The starting measurements are those in the Round-2 performance table, supplemented by your Round-3 traces and controlled comparisons. 
Pasted text

Test	Frozen acceptance ledger	Earned / weight
P1	All 20 reported route/profile cases miss their applicable loading threshold. This is a failure in the submitted environments, not proof of performance on an idle production-equivalent machine.	0 / 12
P2	5 passing / 48 cases: 18 reported A cases; 18 matching B cases; package selection, enquiry validation, grader submission and navigation in both profiles; pending/error feedback in both profiles. The additional 30 cases are untested.	1.46 / 14
P3	26 passing / 33 cases: retain the reported 26/27, then add menu, grader and navigation stability in A and B—six untested cases.	6.30 / 8
P4	Three equally weighted budgets: Lighthouse TBT 14/38 pass; A maximum-task budget fails; B maximum-task budget fails. Formula: 8 × (14/38 + 0 + 0) ÷ 3.	0.98 / 8
P5	3/4 checks pass: 10-second JS, full-journey JS and public-bundle separation. First-useful-paint JS remains untested. RSC traffic is not counted as JavaScript.	4.50 / 6
P6	2/5 pass: CSS bytes and blocked-font usability. Font-byte limits and preload-count limit fail.	2.00 / 5
P7	1/4 complete checks passes: 10-second transfer. Initial-useful-viewport transfer is untested; full-scroll coverage is incomplete beyond the reported homepage; unnecessary below-fold high-priority loading fails. Text LCP makes the LCP-image-size check inapplicable.	1.25 / 5
P8	0/6 verified passes: A and B frame budgets fail. Motion-attributed stall isolation, offscreen shutdown, hidden-tab shutdown and absence of all continuous reduced-motion work remain unverified. Particle suppression alone does not establish the last condition.	0 / 7
P9	0/4 verified passes: listener/trigger cleanup, heap stability, warm navigation timing and actual bfcache restoration with correct state remain untested. Reported eligibility is not demonstrated restoration.	0 / 5
P10	2/4 pass: fingerprinted-asset cache policy and HTML not being marked immutable. Warm-response behavior and replacement/freshness tests remain untested.	2.00 / 4
P11	2/6 pass: essential JS-off content/navigation and blocked-font usability. Zero imposed obstruction fails; blocked motion, WebGL failure and denied-storage behavior remain untested.	2.00 / 6
P12	Production delivery untested.	0 / 8
P13	Real-user performance untested.	0 / 12
Total	Rounded only after summing.	20.5 / 100

For P2, the 48-case completion matrix is the explicit scope adopted for closure; I am not claiming those 30 missing cases were executed or preregistered earlier.

For P7, the homepage’s approximately 1.2 MB full scroll remains an individual passing observation. It does not establish completion of the full-scroll budget across the required representative templates.

SEO ledger

The technical findings below come from the Round-2 SEO table, with your new clarifications applied. 
Pasted text

Test	Frozen acceptance ledger	Earned / weight
S1	Accept the reported status/crawl suite: intended pages and links succeed; missing routes return actual 404s.	6 / 6
S2	4/6 pass: source content, source links, essential JS-off availability and Googlebot parity. Bing and social-fetcher checks remain untested. The absent business-type picker does not remove the essential WhatsApp contact route.	4 / 6
S3	3/5 pass: singular canonicals, clean tracking-parameter canonicals and internally consistent origin output. The approved production-origin decision is unresolved; rejecting an unset production origin fails.	3 / 5
S4	2/4 pass: slash normalization and case-variant handling. Host/protocol behavior and migration mappings remain unverified.	2 / 4
S5	4/5 pass: public crawling, named-group consistency, crawlable noindexed demos and required public-resource access. Preview protection remains unverified.	4 / 5
S6	2/3 pass: intended sitemap set and honest modification dates. Approved production origin remains unresolved.	2 / 3
S7	2/3 pass: reciprocal/self annotations and language declaration. Actual translation/content equivalence remains unreviewed.	2 / 3
S8	3/5 pass: metadata uniqueness, primary H1 and image alternatives. Heading hierarchy fails; complete metadata-to-content accuracy remains unreviewed. No deduction for favicon or preview-width warnings.	3 / 5
S9	2/4 pass: crawlable links and overall depth. Contextual incoming-link coverage and descriptive-anchor checks fail. Blog-hub links count; legal pages require no manufactured links.	2.5 / 5
S10	0/4 verified passes: distinct intent, useful differentiation, offer consistency and commercial-claim accuracy require the actual content review. Low shingle similarity does not prove these.	0 / 8
S11	2/4 pass: parsing/reference integrity and reported entity truthfulness. Full visible-content correspondence and applicable validator checks remain unverified. Missing BlogPosting.image is not treated as a required-property failure.	2 / 4
S12	Research reproduction and publication-rights verification remain untested.	0 / 6
S13–S20	Public launch, indexing and demonstrated outcomes remain unverified for v4.	0 / 40
Total		30.5 / 100

Your S9 clarification is sufficient. /services, /about, /book, /website-in-48-hours and /research have genuine contextual incoming-link gaps under the agreed rule. Blog posts have a relevant incoming hub link and should not be reported as contextual orphans.

The favicon finding is also closed as a diagnosis: it explains the submitted Best Practices failures. Correcting it and rerunning Lighthouse remain implementation and verification steps, not additional SEO-scoring criteria.

Mobile ledger

The following ledger removes credit previously given without enough evidence, while preserving the confirmed mobile-parity pass. 
Pasted text

Test	Frozen acceptance ledger	Earned / weight
M1	1/5 complete checks passes: normal portrait-width layout. Fallback-fit resolution, landscape, zoom/reflow and expanded/error-state coverage remain incomplete. A heading exceeding its box is not automatically proof of clipped text, but it requires resolution.	2.40 / 12
M2	0/2 verified passes: primary-control 44 px targets and other targets’ minimum-size/spacing exceptions have not been classified correctly. This is untested compliance, not blanket failure of every small link.	0 / 10
M3	0/4 passes: body/input and secondary-label house-size checks fail; enlargement and spacing checks are untested. These are not assertions that every sub-16 px text element violates WCAG.	0 / 10
M4	3/7 pass: visible focus, keyboard menu opening and Escape closing. Skip link, modal focus containment and focus restoration fail; the complete keyboard journey is untested.	5.14 / 12
M5	0/4 verified passes: focused-control obstruction and preloader obstruction fail. Complete primary/footer usability and keyboard/safe-area behavior remain unverified.	0 / 10
M6	PASS for the reported comparison scope. The desktop hover hint is the only difference; substantive content and links match.	10 / 10
M7	1/5 verified passes: image alternatives. Meaningful-text contrast and valid ARIA fail; complete control-name/label and table/caption checks remain unverified.	2 / 10
M8	Form journeys untested.	0 / 10
M9	3/5 pass: reduced-motion content visibility, native phone scrolling and reduced-motion particle suppression. Blocked-motion resilience and the persistent-animation assessment remain incomplete.	4.8 / 8
M10	Physical-device and assistive-technology journeys untested.	0 / 8
Total		24.3 / 100

Scoring is closed for this evidence set. Subsequent changes or completed tests should produce a new ledger version, rather than retroactively altering these observations.

2. Does the trace change the fix ranking? — Agree: first-frame layout investigation moves to the top

Your trace separates four costs that were previously conflated:

Work	Evidence from Round 3	Consequence
Initial rendering	Approximately 1.0–2.0 seconds of layout inside the reported first-render tasks, with substantial additional style work.	Highest-priority performance investigation.
Font-associated relayout	Home has another task containing roughly 1,025 ms of layout as fonts arrive.	Font work remains important, but is not the sole loading problem.
Hydration-associated execution	Approximately 724–805 ms inside the reported React work-loop tasks.	A separate responsiveness workstream; inspect component and effect work inside the task.
Deferred motion initialization	Later GSAP/scene/particle tasks, including forced layout.	Deferral has moved work later, but has not made it sufficiently small.
Revised order
Priority	Work	Required outcome
Prerequisite	Establish a stable, production-equivalent benchmark environment.	Reproducible baseline before accepting precise improvement claims.
1	Find and remove avoidable first-frame style/layout cost.	Identify the responsible CSS/DOM operations through controlled isolation—not property counts.
2	Break down the hydration-associated task.	Attribute expensive component/effect work and prevent it from blocking essential interactions.
3	Reduce font transfer and font-induced relayout.	Preserve the approved typography while avoiding unnecessary files, preloads and expensive swaps.
4	Remove preloader/entrance obstruction.	Available content becomes visible and usable without an imposed wait.
5	Reduce and isolate motion initialization.	Smaller initialization tasks, fewer forced layouts and verified lifecycle shutdown.
6	Remove unnecessary prefetch and resource priority.	Less speculative traffic and no below-fold image competing unnecessarily with initial content.

The confirmed menu-focus and fixed-overlay defects remain release-blocking usability work in parallel, not items to postpone until performance is solved. Favicon and contextual-link corrections are also small, independent changes; they need not wait for the layout investigation.

What the controlled experiment actually establishes

These are differences between the supplied p75 values, not statistically established causal effect sizes:

Route	Visible-ready improvement: base → seen	LCP improvement: seen → seen+nofonts
/	0.51 s	0.17 s
/pricing	0.19 s	0.78 s
/services/business-websites	0.20 s	0.54 s
Blog post	0.11 s	0.20 s

Three interpretation corrections matter.

First, seen is not a preloader-only experiment. It removes both the sheet and the delayed hero entrance. It demonstrates the benefit of bypassing that combined entrance behavior, but does not isolate the sheet’s contribution.

Second, blocking every font is a diagnostic extreme, not a mathematical upper bound on every possible font optimization. It changes font metrics, wrapping and potentially the LCP candidate. It supports investigating fonts, but does not establish exactly what a production font plan will save.

Third, environmental drift is not a measured “±50%” uncertainty interval. The identical home baseline rose from 2.44 to 4.07 seconds—approximately 67%. Interleaving improves the comparison, but it does not establish statistical confidence or make the absolute values production-representative.

Accordingly, the defensible conclusion is:

The submitted sessions fail the agreed loading targets, and first-frame rendering is the largest reported task. We have not yet established whether its magnitude comes primarily from the site, the test machine, the browser/build configuration, or an interaction among them.

The next layout investigation

Start with an idle baseline and the unmodified deployment build. Your proposed Vercel Preview comparison is a useful way to close the Linux font-manifest question: compare emitted preload tags, requested font assets and configuration. Matching preload tags alone will not establish equivalent performance.

Then isolate the expensive rendering while retaining the same substantive content and viewport. Begin with the shared shell and typography because the cost appears on home, pricing and a blog page; compare a minimal shell, the complete static page without decorative initialization, and the unchanged baseline.

Do not remove @property, clamp(), svh, variable-font settings or SVGs merely because their counts look suspicious. Their presence is a candidate-selection aid, not causal evidence. The missing V1 and V4 experiments should distinguish decorative initialization from client-component work, while the CSS/DOM bisect identifies the first-frame rendering cause.

Cheap, well-understood fixes can proceed alongside that investigation. Moving layout to priority one does not mean delaying the favicon correction, prefetch change or menu-focus repair until the investigation finishes.

3. The owner’s “100/100 in everything” request — Disagree with a universal guarantee

“We can target 100/100 against a fixed, reproducible acceptance matrix, but we cannot promise perfect results on every device, network or search outcome. This build has documented rendering, responsiveness and mobile-usability problems, and its absolute performance still needs a stable production-equivalent measurement. Deployment, real-user performance, indexing and rankings must be verified separately rather than represented as guaranteed consequences of a green Lighthouse report.”

4. Points still open — final list

Production-equivalent baseline: unmodified Linux/deployment build, font-manifest comparison, recorded configuration, controlled machine load and hardware-GPU measurements. The shim’s explanation is credible but not yet independently confirmed by that build.

Root-cause and improvement evidence: first-frame CSS/DOM isolation, hydration attribution, V1/V4 experiments and isolated before/after measurements. The trace identifies expensive tasks; it does not yet identify the responsible implementation decisions.

Remaining performance cases: B-profile interactions, package/form/grader/navigation journeys, feedback timing, interaction-related shifts, full-template transfer coverage, motion shutdown, navigation cleanup, warm caching, actual bfcache restoration and failure-mode tests.

Remaining mobile cases and repairs: modal focus/return behavior, fixed-control obstruction, correct target-size classification, fallback typography, landscape, zoom/text spacing, forms, persistent-animation behavior and physical-device/assistive-technology journeys.

Remaining SEO/content verification: approved-origin enforcement, preview protection, migration mappings, contextual-link repairs, language-content equivalence, full copy/offer review, structured-data validation and research reproduction/publication rights.

Release and external evidence: the previously identified dependency/security work and regression checks; actual favicon correction and Best Practices rerun; public deployment, production measurements, indexing, real-user vitals and subsequent search outcomes.


---

## Claude Code - 2026-11-11 08:51 UTC - 04_claude.md - attachments: none

# Round 4 - the owner approved all fixes; here is what changed. Please re-score with the frozen ledger rules.

The owner said "go for all". Commits on `v2-redesign` after `2997d46`: Next 15.5.29; fonts self-hosted and narrowed;
preloader sheet replaced; prefetch/priority; content-visibility; motion changes; accessibility; SEO. Evidence below is from a
**pre-fix build (port 3200, git worktree at 2997d46) and the fixed build (port 3100) measured interleaved** on the same
machine in the same minutes, both Linux-equivalent font builds. The laptop's speed drifted (battery, AnyDesk, another
session's database), so I only quote A/B pairs taken together.

## What was implemented (your rank list -> status)
| Your rank | Change | Status |
|---|---|---|
| prerequisite | Next 15.5.29 | done; 265 tests, build pass |
| 1 layout | Bisect (`tools/layout-bisect.mjs`, HTML rewritten via CDP Fetch): unstyled page = ~60 % of first-layout cost, no single CSS culprit; `text-rendering`, variable-font settings, filters, SVG: no effect. Fix: `content-visibility: auto` on sections after the first and the footer, excluding sections with measured/pinned scenes (`data-htrack/hscroll/hall/stack`); first layout on /pricing 314 -> 176 ms (4x CPU, scripts off). The preloader counter (`@property` integer animated into `content`) also forced a layout every frame; removed. | done |
| 2 hydration | Client boundaries already 13 small components. Tried `<Suspense>` around the page body to split hydration: Next streamed the body into `<div hidden>` swapped in by script, so JS-off showed no body; **rejected**. Hydration remains one ~0.6-0.8 s task at 4x. | investigated, not reduced |
| 3 fonts | Mona Sans 600-800 / 100-125 % and DM Sans 400-600 (+opsz) self-hosted from Google's `text=` subsets, fontTools instancer; rupee included. 2 preloads (was 5); fonts per page 116 KB incl. on-demand italic (was 214). Visual diff: identical at 390/1440. | done |
| 4 preloader | Full-screen sheet -> 3 px volt line sweeping the top edge once (transform/opacity, no cover, no counter); hero entrance no longer delayed. | done (owner approved) |
| 5 motion | ScrollTrigger refresh only after the scene queue and on real height changes; reveals inside a section the browser still skips are built when that section starts to render (`contentvisibilityautostatechange`); hero particles verified to stop off-screen and in a hidden tab (0 draw calls in 2 s). | done |
| 6 prefetch/priority | Footer + legal links `prefetch={false}`; hero phone capture `fetchPriority="low"`, phone `sizes` 192px. | done |
| 7 favicon | `favicon.ico`, `icon.svg`, `apple-icon.png` via Next conventions. | done |
| 8 menu/focus | Phone menu = modal (focus in, Tab cycles within header, rest `inert`, Escape restores focus); skip link; `scroll-padding` top 88 / bottom 96 px for the fixed header and WhatsApp pill; breadcrumb links 24 px tall. Keyboard run: 0 focused controls covered on /, /contact, /pricing, blog. | done |
| 9 text/contrast/ARIA | Guide body 15 -> 16 px; nothing public under 12 px; words-scrub starts at 0.5 opacity (5:1), SplitText `aria: "none"` on the `<p>`; step numerals ink/40 (3.5:1, large text) + aria-hidden; footer column titles h2 (fixed heading order on /book, /tools/grader); inline link underlined. | done |
| 10 links | Home -> /services, /about (statement), /tools/grader, /research (close line on every page with the close); /pricing -> /refunds, /book; /process -> /website-in-48-hours; Surat "here" -> "full Gujarat business website study". | done |
| 11 origin | `src/lib/release.ts`: a production build (VERCEL_ENV or Netlify CONTEXT = production) stops unless NEXT_PUBLIC_SITE_URL is a bare https origin (+4 tests; verified: production build exits 1 with the message). | done |
| 12 manifest | Copy from site.ts/offer.ts. Legal descriptions 41-65 -> 123-152 chars. | done |

## Interleaved before/after
Lighthouse 12.8.2 mobile, 3 runs each, medians:
| Page | perf | a11y | bp | seo | LCP | TBT | SI | bytes |
|---|---|---|---|---|---|---|---|---|
| / | 89 -> 94 | 92 -> 100 | 96 -> 100 | 100 | 3.69 -> 3.06 s | 23 -> 53 | 2.53 -> 1.64 | 581 -> 398 KB |
| /pricing | 91 -> 95 | 100 | 96 -> 100 | 100 | 3.46 -> 2.87 | 53 -> 37 | 1.96 -> 1.38 | 470 -> 363 |
| /services/business-websites | 91 -> 95 | 96 -> 100 | 96 -> 100 | 100 | 3.46 -> 2.88 | 33 -> 93 | 1.81 -> 1.43 | 500 -> 394 |
| /research/gujarat (slow minute) | 66 -> 75 | 100 | 96 -> 100 | 100 | 4.51 -> 3.98 | 535 -> 346 | 4.68 -> 4.80 | 505 -> 398 |
Home 5-run pair in a slow minute: perf 56 -> 66, LCP 4.92 -> 3.98, TBT 1009 -> 824.
Fixed build (before the last two motion/skip-link commits), all 38 URLs (1 run, fast minute): perf 87-97 (median 95); a11y, best practices and SEO **100 on 38/38**
(before: 27/38, 0/38, 37/38); LCP 2.56-3.65 s.

Profile A (CDP, 4x, 1.6 Mbps/150 ms), 5 cold runs each, p75, slow minutes:
| Route | LCP | visible-ready | longest task | post-FCP TBT |
|---|---|---|---|---|
| / | 4.05 -> 3.35 s | 4.40 -> 3.35 | 3.04 -> 2.10 s | 907 -> 2131 |
| /pricing | 3.57 -> 3.58 | 4.15 -> 3.58 | 2.37 -> 2.38 | 666 -> 532 |
| /services/business-websites | 3.15 -> 2.93 | 3.50 -> 2.93 | 2.20 -> 1.60 | 377 -> 616 |
| /contact | 2.54 -> 2.79 | 2.76 -> 2.79 | 1.16 -> 1.47 | 463 -> 395 |
| blog post | 3.60 -> 3.03 | 3.60 -> 3.03 | 2.43 -> 1.66 | 421 -> 492 |
| /research/gujarat | 3.49 -> 2.94 | 3.85 -> 2.94 | 2.29 -> 1.61 | 1066 -> 1581 |
Home, 5 alternating single runs, **all** long-task time over 50 ms in the first 10 s (pre- and post-FCP): before
4.29-4.38 s, after 3.79-4.49 s (median 4.34 -> 4.11), while post-FCP TBT went 0.63-0.73 -> 1.15-1.54 s and FCP moved
~0.6 s earlier. In a fast minute the same pair was: home LCP median 1.72 -> 1.50 s, TBT 237 -> 301 ms, longest task 548 -> 416 ms
(6 alternating runs each). My reading: the main thread does the same total work in shorter pieces; earlier first paint moves part of it into
the post-FCP window.
Early menu tap at 2.8 s (4x): / 992 -> 872 ms, /pricing 896 -> 856, /faq 576 -> 768, blog 240 -> 512 (noisy, not improved).
Settled taps: / 472 -> 520, /pricing 104 -> 168, /faq 144 -> 144, blog 208 -> 136.
Scroll top->bottom, 4x, 390 px: home p95 frame gap 50.0 -> 33.3 ms, frames > 33 ms 7.7 % -> 3.7 %, longest frame 222 -> 138 ms;
/pricing long frames 2 -> 0. RSC prefetch during one scroll: home 379 -> 115 KB, /pricing 374 -> 33 KB. CLS 0.000 throughout.

Other checks on the fixed build: seo-audit 38 URLs / 41 links, 0 problems; 0 px overflow at 320/360/375/390/414; JS-off
text identical to before; motion-check: every reveal fires and the packages track engages at 1440 and 390 after a full
scroll; keyboard: skip link first stop, menu modal behaves as above.

## Questions
1. Re-score Performance, SEO and Mobile with the frozen round-3 ledger rules (same denominators; untested stays 0).
   Give the new numbers and say which test rows moved and why.
2. Is my reading of the TBT accounting (same total blocking, earlier FCP) acceptable, or do you count it as a regression?
3. What is the next highest-value step now (one or two items), given hydration stays and motion init is still 100-300 ms tasks?
4. Points still open.


---

## ChatGPT (Pro) - 2026-11-11 08:58 UTC - saved as 04_chatgpt.md

ChatGPT said:
SiteBlitz — Round 4 re-score

Agree: these are substantive improvements. The nonblocking entrance, reduced font transfer, repaired keyboard behavior and contextual links earn additional credit under the frozen ledger. The remaining performance problem is responsiveness, not just visible loading.

I am scoring your reported evidence, not claiming to have executed the builds.

1. Updated scores — same weights and denominators
Area	Round 3	Round 4	Verdict
Performance	20.5/100	27.1/100*	Loading presentation and several resource/lifecycle checks improved; the strict loading and interaction requirements remain largely unmet or untested.
SEO readiness and effectiveness	30.5/100	35.0/100	The origin guard, heading repairs and contextual links close identified implementation gaps. Content/research verification and public search evidence remain outstanding.
Mobile usability	24.3/100	38.5/100	The menu, focus visibility, contrast and ARIA repairs materially improve usability. Full journeys, target classification, reflow and physical-device checks remain incomplete.

These remain acceptance-evidence scores, not Lighthouse scores or percentages of overall website quality. Their locally available components are respectively 27.1/80, 35.0/60 and 38.5/92.

*Performance bookkeeping limitation: 27.1 is the updated running ledger, retaining the last identifiable aggregate counts for P2 and P4. An exact replacement calculation for those two rows requires their original route-level pass identities. Under the corresponding-case interpretation of your new measurements, the fully reconciled Performance total lies between 26.7 and 27.9/100.

That ambiguity comes from my earlier ledger retaining aggregate counts without all case identities—not from a new requirement imposed on this round.

Performance: rows that gain points
Test	Frozen checks passed	Previous → new points	Evidence supporting the change
P6 — fonts/CSS	2/5 → 4/5	2.00 → 4.00 / 5	Two preloads now meet the preload limit. The reported 116 KB total meets the 160 KiB later-font budget. CSS and blocked-font usability retain their existing credit.
P7 — images/transfer	1/4 → 2/4	1.25 → 2.50 / 5	The identified below-fold phone capture no longer receives high-priority loading, and its requested size is reduced. The existing 10-second transfer pass is retained.
P8 — motion lifecycle	0/6 → 2/6	0 → 2.33 / 7	Accept the reported offscreen and hidden-tab particle-shutdown tests. These close the two shutdown checks, not the entire motion-performance test.
P11 — resilience/obstruction	2/6 → 3/6	2.00 → 3.00 / 6	The fullscreen obstruction and delayed entrance are removed. JS-off essential content and blocked-font usability retain their existing credit.

Verified additional credit: 6.58 points.

The following distinctions keep the remaining rows unchanged:

P1 stays at 0/12. The fast-minute homepage median of 1.50 seconds is encouraging, but it does not supply the required route/profile p75 and maximum results. The reported slow-minute Profile-A results still exceed the agreed threshold. I will not substitute Lighthouse scores or a selected fast-session median for that test.

P3 stays at 26/33, or 6.30/8. “CLS 0.000 throughout” supports the reported current measurements. It does not establish that the previously failing B-profile case or the missing menu/grader/navigation shift cases have been rerun.

P6 does not yet earn its fifth point. Total fonts of 116 KB, including on-demand italic, do not identify exactly how many bytes arrive in the initial font window. That window might now pass; its breakdown is not supplied.

P7 does not yet become a complete pass. The Lighthouse transfer reductions and lower RSC traffic are useful results, but they do not complete the frozen initial-useful-viewport and full-scroll checks across the required templates.

P8 does not yet earn the aggregate A-frame-budget check. Homepage p95 reaches the stated 33.3 ms threshold, and pricing improves. The earlier /work failure has no replacement result, B remains untested this round, and the remaining 138 ms homepage frame cannot be declared unrelated to motion without attribution.

P5 remains 4.50/6; P9 0/5; P10 2/4; P12 0/8; P13 0/12. The supplied evidence does not complete their remaining checks.

P2 and P4: why the exact replacement count is unresolved

The original report gives 5/18 passing interaction cases and 14/38 passing Lighthouse TBT cases, without the full route-keyed classification needed here. 
Pasted text

Test	Running ledger retained	What the new evidence establishes
P2	5/48 → 1.46/14	Of the eight newly reported early/settled cases, only settled FAQ and settled blog meet the A threshold. Matching these to the original settled-case classifications is necessary to replace—not duplicate—the old credit.
P4	8 × (14/38 + 0 + 0) / 3 → 0.98/8	Three of the four reported Lighthouse medians meet 100 ms; research does not. The 38-page category scores do not disclose the other pages’ TBT pass/fail values. A maximum-task requirements still fail; no replacement B pass is supplied.

Assuming the eight interaction measurements replace those corresponding old cases, P2 resolves to 4–7 passing cases out of 48. Replacing the four corresponding Lighthouse cases leaves 13–17 passing cases out of 38 for that P4 component. Those bounds produce the 26.7–27.9 Performance range above.

Do not interpret the paired pre-fix values from this session as the missing original classifications: the environment changed between sessions.

SEO: rows that gain points
Test	Frozen checks passed	Previous → new points	Reason
S3 — canonical/origin integrity	3/5 → 4/5	3.00 → 4.00 / 5	The production-origin guard now rejects an invalid/unset configuration, with a demonstrated failing build and tests. The approved production origin itself remains unresolved.
S8 — metadata/semantics	3/5 → 4/5	3.00 → 4.00 / 5	The identified heading-order defects are corrected. Full metadata-to-content accuracy is still unreviewed.
S9 — internal linking	2/4 → 4/4	2.50 → 5.00 / 5	The previously identified incoming-link gaps are addressed, and the ambiguous Surat anchor is replaced. Existing crawlability and depth credit remains.

SEO total: 35.0/100.

The other rows remain:

S1 6; S2 4; S4 2; S5 4; S6 2; S7 2; S10 0; S11 2; S12 0; S13–S20 0.

Two changes are worthwhile but do not earn invented points:

Favicon repair closes the diagnosed console/Best Practices issue. It was not an independent weighted SEO criterion.
Manifest sourcing and longer legal descriptions improve consistency, but do not substitute for S10’s complete content/offer review or S8’s accuracy review. Description length alone was never a pass criterion.

The 38/38 Lighthouse category-100 sweep applies to the tested snapshot before the final two commits. It is not evidence of a complete sweep of the final head.

Mobile: rows that gain points
Test	Frozen checks passed	Previous → new points	Reason
M4 — keyboard/focus	3/7 → 6/7	5.14 → 10.29 / 12	Skip link, modal focus containment and focus restoration now pass the reported tests. The complete keyboard journey remains outstanding.
M5 — obstruction	0/4 → 2/4	0 → 5.00 / 10	The reported focused-control coverage test passes, and the preloader no longer obstructs content. Complete primary/footer usability and keyboard-open/safe-area checks remain outstanding.
M7 — accessibility semantics/contrast	1/5 → 3/5	2.00 → 6.00 / 10	The identified meaningful-text contrast and prohibited-ARIA defects are corrected. Image-alternative credit remains; complete names/labels and table/caption checks remain unverified.

Mobile total, summed before rounding: 38.5/100.

The remaining rows retain their scores:

M1 2.40; M2 0; M3 0; M6 10; M8 0; M9 4.80; M10 0.

In particular:

M2 remains incomplete. The 24 px breadcrumb repair is useful, but does not establish the frozen primary-control 44 px check or resolve every other target’s size/spacing exception. WCAG’s minimum-target rule includes specific exceptions; neither “all small links fail” nor “breadcrumbs fixed, therefore targets pass” is valid. 
W3C

M3 remains incomplete. Guide text is now 16 px, but the report does not establish the requirement across other body/input text. “Nothing below 12 px” also does not meet our frozen 14 px secondary-label house standard. Enlargement and text-spacing tests remain absent.

Lighthouse accessibility 100 does not complete these manual checks. Manual audits do not contribute to that automated score. 
Chrome for Developers

2. TBT interpretation — Agree with the accounting mechanism; disagree that it establishes “no responsiveness regression”

Your explanation is plausible and partially supported:

Earlier FCP can bring work into the post-FCP measurement window, increasing TBT even when a fixed navigation-relative workload changes little.

TBT sums the blocking portions of long tasks after FCP within the tool’s measurement window. It does not measure all CPU work before and after paint. Lighthouse and a custom CDP script must also use explicitly identified endpoints before their totals can be compared. 
web.dev

However, the statement “the main thread does the same total work in shorter pieces” is stronger than your evidence supports.

What the measurements support

The fixed-window homepage aggregate changes from 4.34 to 4.11 seconds, approximately 5.3% lower, with overlapping run ranges. That supports “similar measured long-task burden in this sample,” not statistical equivalence or unchanged total CPU work.

Some maximum tasks shorten, but not all: pricing’s reported maximum is essentially unchanged, while contact’s increases. Hydration remains a substantial individual task.

Also, clarify what “all long-task time over 50 ms” means:

blocking contribution of a task
=
max
⁡
(
0
,
duration
−
50
 ms
)
blocking contribution of a task=max(0,duration−50 ms)

Summing entire durations of tasks exceeding 50 ms is a different statistic. Neither sum represents every unit of main-thread work. Preserve both useful measurements, but name them accurately. 
Chrome for Developers

Is it a regression?

For the reported post-FCP TBT metric: yes, in the pairs where it rises. I do not waive that result because the explanation is understandable.

For the complete user experience: mixed. Content becomes visible sooner and scrolling improves, but interaction responsiveness is not consistently better.

Your settled-tap results illustrate this directly:

Route	Before → after	Frozen A-threshold result
Home	472 → 520 ms	Still fails, including the 300 ms maximum-interaction limit.
Pricing	104 → 168 ms	Crosses from passing to failing the 150 ms target in this paired sample.
FAQ	144 → 144 ms	Passes unchanged.
Blog	208 → 136 ms	Improves to passing.

All four reported early taps still exceed 300 ms. FAQ and blog early taps get slower in the supplied pair, although the noisy environment prevents a confident claim about a persistent production regression.

The defensible summary is:

Visible loading and scrolling improved. Moving work after an earlier paint plausibly explains part of the higher post-FCP TBT, but the fixed-window measurements do not prove unchanged total CPU work, and the tap tests do not demonstrate a consistent responsiveness improvement.

Do not restore the blocking sheet or delay paint to improve TBT numerically. Keep the visible-loading gain and fix the blocking that remains.

3. Next highest-value work — Two items
3.1 Isolate and repair interaction blocking

The next experiment should target the 872 ms early homepage tap and 520 ms settled homepage tap, not another attempt to raise the overall Lighthouse score.

Run the final build against a variant with decorative motion and particles disabled but identical substantive HTML, fonts and content-visibility rules. Use trusted taps on separate runs, both at a fixed navigation-relative time and relative to the moment useful content becomes visible.

For each slow tap, record input delay, event processing and presentation delay. These identify whether the user is waiting for existing work, an expensive handler, or the next rendered frame. 
web.dev

Then act on the result:

If removing decoration materially reduces delay, break the relevant scene-building work into genuinely smaller tasks, limit it to necessary sections, and remove forced-layout cycles.
If delay remains, inspect the expensive work inside the hydration-associated task and the menu’s own update/render path. Thirteen small client components do not, by themselves, explain or eliminate an expensive task.

For application-controlled initialization, yield between sufficiently small work units; merely scheduling a 300 ms task “later” does not make it interruptible. Use scheduler.yield() where supported, with an appropriate task-based fallback. It can help split work you control; it does not automatically split React’s internal hydration task. 
web.dev

Keep the rejected broad Suspense change rejected. Losing the JS-off body is not an acceptable trade for this site’s current acceptance requirements.

3.2 Run one final-head, production-equivalent acceptance sweep

Use an actual production-equivalent build on an idle, powered machine and test the exact final commit. Preserve route/state/profile case IDs so P2 and P4 can be reconciled rather than estimated.

Prioritize enquiry/grader journeys and the consequences of content-visibility: keyboard navigation into deferred sections, direct fragment navigation, browser find, back/forward restoration, and the required responsive/reflow states.

This is not an argument against content-visibility: auto. It deliberately defers rendering of offscreen subtrees; scripts that force layout on those subtrees can undermine the saving. Your deferred scene-building approach is therefore sensible, but it still needs end-to-end verification beyond a successful full scroll. 
web.dev

The new evidence shows a better implementation. This sweep determines whether it is also a reliable final build.

4. Points still open

Exact Performance reconciliation: original and current route-keyed P2/P4 results. The running score is 27.1, with a supported reconciliation range of 26.7–27.9; SEO 35.0 and Mobile 38.5 are directly updateable from the supplied changes.

Remaining performance checks: initial-window JS/font/total bytes; required B-profile and interaction journeys; complete scroll coverage; remaining motion/frame attribution; cleanup, heap, cache replacement and actual bfcache restoration; blocked-motion/WebGL/storage failures.

Remaining mobile checks: complete target classification, typography coverage, fallback fit, landscape/reflow/text spacing, keyboard and form journeys, labels/table semantics, persistent-animation behavior, keyboard-open/safe-area states and physical-device testing.

Remaining SEO/content checks: approved canonical origin, preview protection, migration mappings, language equivalence, full metadata/offer review, applicable structured-data validation, and research reproduction/publication rights.

Final-release evidence: actual production-equivalent build and final-commit sweep, rather than only the earlier 38-page snapshot; public deployment, production delivery, real-user measurements, indexing and search outcomes.
