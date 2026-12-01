# Decisions — SiteBlitz

Append-only. One row per decision that a future session might otherwise reopen.

---

## D1 — Incremental, not rewrite (2026-08-20)

**Decision:** SiteBlitz stays on its current stack and is changed incrementally. No rewrite, no
framework migration, no dependency-upgrade side quests.

**Why:** the rewrite test requires *all four* of — runtime out of support, no coverage, domain
re-specifiable in a day, old and new runnable side by side. Only "no coverage" is true here.
Next.js 15 / React 19 / Tailwind v4 are current, the build is green, and the v3 rebuild
(`fca3e11`) is recent work, not legacy debt.

**Reopen only if:** Next.js 15 goes out of support, or a security advisory lands that cannot be
patched in place.

---

## D2 — Tests start at the two places where being wrong is expensive (2026-08-20)

**Decision:** the first test suite covers `isPrivateIp`/`gradeWebsite` input handling and the
admin auth gate. Not broad coverage, not UI snapshots.

**Why:** those are the only two places where a silent regression is a security incident rather than
a cosmetic bug. Everything else is verifiable by eye via `docs/VERIFY.md`.

**Reopen only if:** a third security-relevant surface appears (payments, file upload, a second user role).

---

## D3 — `ignoreBuildErrors: true` stays until proven unnecessary (2026-08-20)

**Decision:** leave `typescript.ignoreBuildErrors: true` in `next.config.ts` for now; do not remove
it as part of an unrelated change.

**Why:** the comment says the checker OOMs on the mongoose/recharts typings. Removing it without
first confirming `tsc --noEmit` runs clean would break every deploy. Its removal is its own phase
with its own rollback.

**Reopen when:** `npm run typecheck` is verified to complete, at which point removing the flag is a
one-line phase.

---

## D4 — Analytics stays first-party and silent (2026-08-20)

**Decision:** `/api/track` keeps returning 204 unconditionally and swallowing every error. No
third-party analytics is added.

**Why:** the privacy page publicly commits to first-party, truncated-IP, no-ad-tracker analytics,
and the site sells "your data, your dashboard". Breaking that would make `/privacy` false.

**Reopen only if:** the privacy policy is updated first.

---

## D5 — Unevidenced client claims are withheld, work shown as concept studies (2026-10-31)

**Decision:** the 4 case-study results, 5 named testimonials, "100% on-time launches" and "Most chosen" are no longer
published. Work items stay as clearly labelled concept studies with an image-free frame.

**Why:** no evidence or permission exists in the repo, and the portfolio images are AI mockups showing other brands and
lorem ipsum (`docs/audit/claims-register.md`). `/proof` promised verifiability. Withheld, not destroyed: git history keeps them.

**Reopen when:** the owner supplies evidence + client permission per claim.

---

## D6 — D3 superseded: type errors fail the build (2026-10-31)

**Decision:** `ignoreBuildErrors` removed. The OOM was the untyped `model()` helper in `src/lib/models.ts`, not the
dependency set. Keep schemas typed `new Schema<XDoc>`.

---

## D7 — D4 amended: browser opt-out signals are honoured (2026-10-31)

**Decision:** `/api/track` still always returns 204, but records nothing and sets no cookies when `Sec-GPC: 1` or `DNT: 1`.
No retention TTL until the owner picks a period (a TTL index would also conflict with the existing `ts` index).

---

## D8 — Home narrative, Preloader and robots policy (2026-11-01)

**Decision:** six-beat home order, H1 unchanged, Preloader kept, robots `*` allow without per-bot groups.

**Why:** agreed over 3 ChatGPT rounds (`docs/debate/2026-10-31-redesign-seo-direction/RESULT.md`); Preloader measured as
not the LCP element (home lab LCP 1.78 s); per-bot groups would not inherit the `/admin` and `/api/` disallows.

---

## D9 — Releases are deployed from a clean worktree (2026-11-01)

**Decision:** production deploys run `vercel deploy --prod` from `git worktree add --detach <dir> <commit>` + copied `.vercel/`.

**Why:** the working copy holds a local `.env.local`; a clean checkout guarantees only tracked files are uploaded.

---

## D10 — Founder facts that bind all copy and plans (2026-11-01)

**Decision:** SiteBlitz is presented as Gujarat-based (the founder works from Navsari; the Mumbai claim was false and
is removed); the founder's name and photo never appear; prices are final with no GST (not registered — re-check with
an accountant); ₹1,000 all-in for November ads (≈ ₹800 media); only the domain may be bought.

**Why:** stated by the founder; truth outranks perceived "urban" credibility (master prompt v3.0 priorities).

---

## D11 — One offer, one source of truth (2026-11-01)

**Decision:** Launch ₹7,999 (1 page, 2 working days after ready-to-build), Business ₹17,999 (3 pages, 7 working days),
Custom by quote; payments ₹4,000+₹3,999 / ₹9,000+₹8,999; "review your homepage concept before you pay" for qualified
buyers (max 3/week). All in `src/lib/offer.ts`, guarded by `tests/offer.test.ts`.

**Why:** debates `docs/debate/2026-11-01-*`. Prices await the founder's explicit go before the public release.

---

## D12 — Host-neutral code; no host switch without a staging pass (2026-11-01)

**Decision:** keep the app deployable on Vercel and Netlify (`src/lib/geo.ts`, `netlify.toml`). Vercel Hobby forbids
commercial use; Netlify Free allows it but pauses all sites at its 300-credit cap and may remove free sites. The
founder chooses: Vercel Pro ($20/mo) or Netlify Free after a staging deploy passes the e2e script.

---

## D13 — Final visual design is NOT decided (2026-11-01)

**Decision:** none yet, on purpose. The founder dislikes the new light demo-led design and asked for time. Next session
must ask: keep the new design, return to the previous dark design (`bada4e7`), or something else.

**Constraint whichever way:** the truth fixes, `src/lib/offer.ts`, the demos' disclosure rules and `tests/offer.test.ts`
stay. Only the visual layer may be swapped.

---

## D14 — Redesign v3 is the final design: Horeca-led motion, original identity (2026-11-10)

**Decision:** resolves D13. Neither the light teal design (`bdb59e8`) nor the previous dark one. The public site follows
`docs/spec/redesign-v3-motion.md`: the motion grammar of Horeca Social (https://horeca-social.com/en, Awwwards Honorable
Mention 2026-05-09), with PX PUSH's package focus and 1820 Productions' statement rhythm. The identity is SiteBlitz's own:
Antonio 600 + DM Sans, ivory #F8F5EE / ink #121A1D / vermilion #C43D15. Home = 10 scenes; demos lead with licensed
stand-in photographs. Headline "WEBSITES. FROM ₹7,999.", wipe word "VISIBLE.", hero = a textile-shop photograph.

**Why:** the owner rated the light design 1/10 and asked for an award-site reference with heavy scroll motion suited
to selling a service; 13 Awwwards 2026 sites were shortlisted, 8 captured live, and Horeca won with ChatGPT's agreement
(2 rounds, `docs/debate/2026-11-10-motion-reference/RESULT.md`): it sells a service, keeps its motion on phones, uses
no WebGL, and its stack (GSAP + CSS sticky, Lenis on desktop) matches ours. The owner approved with "go".

---

## D15 — Redesign v4 "showcase" replaces v3's look (2026-11-10)

**Decision:** supersedes D14's visual identity (its content and motion rules stay). The public site and the admin share
one dark brand: void #0A0A0C, ink #F5F5F0, volt #CCFF00; Mona Sans (wide, heavy) + Instrument Serif italic + DM Sans.
Main reference Lando Norris (Awwwards SOTY 2025), WebGL moment after Lusion (SOTY 2023), offer panels after Akaru
(SOTM Apr 2024), admin after Linear / Vercel Observability / visitors.now. Spec: `docs/spec/redesign-v4-showcase.md`.

**Why:** the owner rated v3 "not worth it": the site is SiteBlitz's portfolio piece and must impress like an award
agency's. Restraint read as ordinary twice (light teal 1/10, v3). Speed is protected by deferral and fallbacks
(static poster, low-power detection, reduced motion), not by dropping the effects.

---

## D16 — Choices made while building v4 (2026-11-10)

**Decision:** recorded here because the build had to pick them; all within the approved D15 spec.
- Hero headline "Websites people *remember.*"; the particles fly into the **showroom** concept (`/demo/showroom`), the
  one demo whose capture reads best as a phone. The static wordmark is the poster, so no-WebGL looks the same.
- The particle engine is plain WebGL 1 (no three.js, ~4 KB gz). It boots on the first pointer/touch/scroll/key or 2 s
  after load: lab TBT on `/` fell from 748 to 364 ms (mobile 4x CPU); LCP 1.28 s, CLS 0.001.
- `cobe` (MIT, ~7 KB) added for the admin Live globe. Visitors carry only country + city, so dots sit on a static
  centroid table (`src/lib/geo-centroids.ts`); no coordinates are collected.
- The footer credits only the three photographs the v4 home shows (the textile-shop hero photo left with v3).
- Leads board loads the first 25 leads per status; the list view keeps paging. List/Board is remembered per device.

**Why:** each is the lightest option that meets the spec; none adds a claim, a price or a data collection.

## D17 — Multi-page site and search work, built overnight (2026-11-11)

**Decision:** taken by Claude Code during the owner's 9-hour "build whatever you can; SEO must be extraordinary"
instruction, after four ChatGPT rounds (`docs/debate/2026-11-10-multipage-seo-ranking/RESULT.md`). Each is reversible.
- Navigation is real pages (Work, Services, Pricing, Process, Studio, Contact) from one registry (`src/lib/pages.ts`,
  `src/lib/routes.ts`); the home page keeps all ten v4 scenes and links each to its page. FAQ joins the phone menu.
- Brand entity: schema.org `Organization` (ProfessionalService is deprecated), region-only address, alternateName
  "Site Blitz" only (said visibly on /faq and /about). No misspellings are written anywhere; `sameAs` waits for real
  profiles.
- robots.txt names search and AI crawlers and **allows the training crawlers too** (GPTBot, ClaudeBot,
  Google-Extended, Applebot-Extended) for the widest AI visibility. ChatGPT advised separating training from search;
  the owner can remove those names in `src/app/robots.ts`.
- Prices: SEO & GEO (was "from Rs 9,999"), Care plans (Rs 2,499/month) and Project rescue (from Rs 17,999) now say
  "priced by written quote": none of those prices is in `offer.ts` (D11). Landing pages keep Rs 7,999 only within the
  Launch scope. Restore any of them only by adding it to `offer.ts`.
- Content truth pass on every service, industry page and guide (no 48-hour promise without ready-to-build, no client
  analytics dashboards, no ranking or Lighthouse-score promises, withdrawn Growth/Scale plans removed). Guide byline is
  "SiteBlitz Studio": the founder's name had appeared on six posts (content rule: it never appears).
- New original asset: the Gujarat business-listing website study (`/research/...` + Surat page), built from Overture Maps
  Places 2026-10-21.0, counts only, aggregates offered under **CC BY 4.0** with credit to SiteBlitz and Overture.
  Classes are named for what was measured ("low-reuse website URL", not "own website"); no business is named.
- One Roman-Hindi guide (`/blog/website-banane-ka-kharcha`) paired with the English cost guide via hreflang
  en / hi-Latn / hi. No templated city pages (doorway risk); no other language pages yet.
- Inner-page motion: CSS-only hero entrance (H1 lines rise in masks, transform only, drawn volt rule, CSS-drawn
  strokes), one or two moments per page, per-block scroll fades removed. Body font `display: optional` to stop swap
  reflow (lab CLS 0.17 -> 0.00 on the research pages). Preloader and curtain unchanged (D15).
- IndexNow key `public/1f93564764360cbcd2221f16935413ca.txt` (public by protocol); submission is the founder's step
  after the domain is live (`docs/SEO-LAUNCH-CHECKLIST.md`).

**Why:** the owner asked for multi-page, top search visibility and AI visibility without inventing anything; every
choice above either removes a false or inconsistent claim or adds content only the studio can publish truthfully.

## D18 — Fixes from the harsh performance / SEO / mobile audit (2026-11-11)

**Decision:** the owner approved all twelve fixes plus the security update ("Go for all, do not stop until everything is
completed") after the three-round audit in `docs/debate/2026-11-11-perf-seo-harsh-audit/RESULT.md`. This changes D15 in
one place: the full-screen first-visit preloader (0-100 count on a void sheet) is replaced by a 3 px volt line that sweeps
the top edge once. Everything else in D15 stays (palette, Mona Sans / Instrument Serif / DM Sans, particle hero, curtain).
- Next 15.5.20 -> 15.5.29 (2026-11-03 security release).
- Fonts self-hosted from `src/fonts/` (`scripts/fonts/build_fonts.py`): Mona Sans narrowed to 600-800 weight / 100-125 %
  width, DM Sans 400-600 with its optical-size axis, both with the rupee sign; two preloads, 101 KB instead of six files,
  214 KB, five preloads. Instrument Serif stays on next/font/google, no longer preloaded. Admin text set in Mona Sans at
  weight 400 (one quick-add input) now renders at 600, the lowest weight in the file.
- Below-the-fold sections and the footer use `content-visibility: auto`; sections holding measured or pinned scenes are
  excluded and Motion.tsx refreshes ScrollTrigger when real heights arrive.
- Footer links `prefetch={false}`; the hero phone capture loads at low priority.
- Accessibility: phone menu is a modal, skip link, scroll padding for the fixed header and WhatsApp pill, words-scrub
  readable (opacity 0.5 -> 1, no aria-label on a <p>), step numerals 3.5:1, guide body 16 px, nothing public under 12 px.
- Search: declared favicon set, in-content links to the hub pages, descriptive anchors, full legal descriptions, manifest
  copy from site.ts/offer.ts, and production builds require `NEXT_PUBLIC_SITE_URL` (docs/DEPLOY.md).
- Rejected while building: wrapping the page body in `<Suspense>` to split hydration. Next streamed the boundary into a
  hidden `<div>` swapped in by script, so without JavaScript the page body was invisible.

**Why:** each change removes a measured defect (see the audit's `results/`); none changes copy, prices or the look beyond
the preloader.

## D19 — Email engine v2: unsubscribe, suppression list and snapshot pages on the website (2026-11-12)

**Decision:** founder `go` 2026-11-12 ("go for all"), contract `docs/spec/outreach-contract.md` (copy of the lead
generator's). The lead generator on the laptop sends; this website keeps what must answer while the laptop is off:
`/u/{token}` (RFC 8058 one-click + confirm page), the authoritative suppression list (`outreach_suppressions`, hashes only)
behind Bearer routes, and the Opportunity Snapshot pages `/s/{slug}` (`outreach_snapshots`). Nothing is sent from here.
Choices made while building:
- `/u/` and `/s/` are **route handlers that return plain HTML**, not React pages: `/u/` must answer GET and a raw POST at
  the same URL, an expired or removed snapshot must answer HTTP **410** (an App Router page cannot), and the pages must
  carry no analytics. A route handler skips the root layout, so the first-party Tracker and every framework script are
  absent, and a `default-src 'none'` CSP forbids scripts outright. Output is built with an escaping template.
- Same look without new fonts or colours: the stylesheet repeats the v4 tokens and the demo palettes; a test fails if it
  uses a colour globals.css does not define. Mona Sans and DM Sans are served from byte-identical copies in
  `public/fonts/` (a test checks the bytes match `src/fonts/`); Instrument Serif is not self-hosted, so accent words use
  its declared Georgia fallback on these pages.
- The concept preview is the matching demo's text and palette with only the business name, its initials and the city
  put in, under the required label. The demos' licensed stand-in photographs are left out: they could be read as the
  business's own premises.
- Limits picked where the contract is silent: history kept per suppressed address capped at 100 events (a valid link can
  be POSTed without end; an unbounded array would reach MongoDB's 16 MB limit and make the unsubscribe write fail);
  `since` paging is inclusive (no item skipped at a page boundary; the caller de-duplicates); request bodies over
  1,000,000 characters and tokens over 1,024 characters are refused; evidence images are checked by their PNG/JPEG magic
  bytes and accepted up to 400 x 1024 bytes; snapshot life 1-30 days (spec row 7 says 30); scope 1-6 lines; a recording URL
  must be https.
- `/u/` needs only the signing secret (and the database for POST), so unsubscribes keep working if the API key is
  missing; the Bearer API needs both secrets, so a website that cannot verify unsubscribe links makes the lead generator's
  pre-send check fail. Secrets shorter than 32 characters count as missing. A signed numeric send id `m` is accepted as
  text, because refusing an authentic unsubscribe is the worse failure.
- Removal sets `removed_at` and keeps the record, as the contract says; the page shows no business data afterwards.

**Why:** RFC 8058 and the Gmail/Yahoo sender rules require a one-click unsubscribe that works at all times; the spec
(rows 12, 13, 18) puts it, the suppression list and the snapshot pages on the always-on stack, and each choice above
either follows the contract or closes a failure mode it leaves open.

## D20 — Selling funnel: owner-initiated WhatsApp, test before build (2026-11-28, APPROVED 2026-11-30)

Review: `docs/debate/2026-11-28-autonomous-selling-funnel/RESULT.md` (2 ChatGPT rounds, prompt
`autonomous-website-factory-sales-partner`). On 2026-11-30 the founder answered the six SF1 review points with "sab
theek": click-to-WhatsApp ad capped at Rs 2,000 as the first touch; he answers chats by hand for 7 days; salons in
Ahmedabad, Surat, Vadodara, Rajkot and Navsari; Rs 7,999 with a Rs 4,000 advance as in `offer.ts`; no new website
template before the first paid order. He also bought a business number and asked for it on the site (commit 45edb83),
and asked to design the WhatsApp assistant now (D21) - the bot build itself still waits for his go on D21.

- No cold WhatsApp (app or API) and no promotional SMS that carries a link. The founder raised the SMS-link fraud fear
  himself; no India click-rate study exists.
- First touch: a click-to-WhatsApp ad. The owner writes first and sends the shop name and city; the business is found in
  the Overture extract; the preview goes back in that chat, image first, link second. Ambiguous matches are shown as a
  short list, never guessed.
- Step 1 is a 7-day manual test (one ad, cap Rs 2,000, salons, Gujarat, existing `/demo/salon` and `/s/` pages, founder
  answers on the WhatsApp Business app). Pass = one verified paid deposit. No engine, bot or new template before that.
- The test uses `offer.ts` unchanged (Launch Rs 7,999, Rs 4,000 + Rs 3,999). A Rs 999 booking -> preview with the owner's
  real content -> Rs 7,000 before go-live is a separate test after the first paid order (it changes `offer.ts`).
- Second channel after the ad test passes: DLT promotional SMS with fixed text and no link ("WhatsApp par SITE bhejein"),
  sent to filtered dataset rows; dropped under 5 qualified chats per 1,000 delivered.
- Bigger orders: coaching institutes, Rs 29,999 admissions website by written quote (ChatGPT's estimate), after the first
  paid order. Abroad by lawful cold email is last.
- Capacity: two people, about 264 delivery hours a month; safe start 10-15 standard sites a month.
- Previews stay noindex with a 30-day life; the top bar reads "Preview for {Business} · designed by SiteBlitz", not
  "unofficial" (founder's wording request). Hosting provider is the founder's choice.
- The 2026-11-12 "agencies first" route is no longer treated as the practical primary: no agency contact is recorded in
  either repo. Its 2 Dec gate stays the founders' call.

**Why:** the studio has never had a paid order and has never sent a message; trust and closing, not leads, were the
recorded bottleneck. An owner-started chat removes the fraud signal and stays inside WhatsApp's rules, and a 7-day test
costs Rs 2,000 while an engine costs weeks.

## D21 — WhatsApp assistant: personalised words, controlled facts, verified actions (2026-11-30, PROPOSED, awaiting the founder's go)

Review: `docs/debate/2026-11-30-whatsapp-sales-bot-design/RESULT.md` (3 ChatGPT rounds, new prompt
`siteblitz-whatsapp-sales-bot`). Plan: `assistant-plan.md`; every message and rule: `bot-spec.md`; visual for the
founder: `bot-flow.html` (same folder). The founder's bar: personalised beyond ChatGPT or Claude, guides whoever writes
in, and also runs leads, reminders and tasks.

- A business-specific sales and operations assistant, never a general AI service (Meta's 15 Jan 2026 terms).
- The model understands and phrases; code owns prices, payment state, consent, STOP, reminders to owners, publication
  and lead ownership. Money, acceptance, refund, STOP, handoff and publish messages are fixed text; every model draft
  passes a validator or the fixed template goes.
- Default model Claude Opus 5.5 (quality first, about Rs 1.5-2 per composed reply, estimate); a cheaper model replaces it
  only if it ties on the 200-message blind benchmark.
- Built inside the SiteBlitz app (webhook, MongoDB queue and outbox) with one small VPS worker; n8n stays reference only.
- Founders' assistant over Telegram: typed operations only, allowlisted founder ids, a tap before anything external or
  consequential.
- Phases 0-5 with gates; the Rs 2,000 ad test never waits for the bot; payments and generated previews only after a
  first paid order.

**Why:** the best published agents (Sierra, Intercom Fin, Decagon) pair a strong model with written procedures, grounded
facts and a check on every reply; Klarna's 2025 reversal shows what happens when cost leads quality. SiteBlitz's edge is
its own offer, dataset and project state, which a general assistant does not have.

## D22 — Sitara: the advisor's name, global from day one, temporary model in the middle (2026-11-30, APPROVED)

The founder rejected the D21 plan as not personal or extraordinary enough (second time), asked for a proper name, said
SiteBlitz serves the whole world from day one, and supplied a temporary Ollama server as the model in the middle. The
spec-lock table was approved with "ye sab theek tha": `docs/spec/advisor-sitara.md`.

- Name **Sitara**; every first reply discloses it is SiteBlitz's AI advisor; never called "bot" or "assistant".
- Replies in the language and script the person uses; 10 languages tested; outside India no price is quoted until the
  founder sets country prices in `offer.ts`.
- Model in the middle: `qwen3.8:27b` on the founder's temporary server, thinking on, behind one adapter so the model is a
  setting; fixed replies + Telegram alert when it is down. This replaces D21's "default Claude Opus 5.5" for now.
- Facts as tokens filled by code; a memory card per person; photo -> own preview as the signature moment.

**Why:** model lab 2026-11-30 (18 messages): understanding 18/18, code checks 18/18, Claude's reading 14/18 with thinking
off; thinking on fixed the 3 re-run problems at a median 12.9 s. Two problems were re-asks and one dropped a refund
condition, so facts and memory must be enforced by code, not by the prompt.

Proposed in the same session, NOT yet approved (founder will question them on 2026-12-01): frustrated-owner playbook,
voice V1-V7 (ElevenLabs notes in/out, calls in, calls out only with permission), full memory card fields and retention,
two policy-page fixes — all in `docs/debate/2026-11-30-whatsapp-sales-bot-design/sitara-memory-voice.md`.

## D23 — Sitara goes to Telegram first, as a ready-to-test bot (2026-12-01, founder's instruction)

The founder asked for "a complete ready-for-production bot" on Telegram, built ASAP with heavy subagents and a /debate
round: personalised help, easy order confirmation, rich status updates (not plain text), voice replies, and a feel of
talking to a close person. Built as `bots/sitara/` (@sitara_siteblitz_bot), running on this PC.

- Channel: Telegram long polling (no public URL, no Meta onboarding). WhatsApp (WA1) still waits for coexistence.
- Brain: qwen3.8:27b stays primary (D22); Gemini (founder's existing keys) starts after 7 s or on error and the first
  answer wins; Gemini also does speech-to-text. Voices: Microsoft neural voices via edge-tts (free).
- Human feel = warmth + memory + speed, never a disguise: the AI disclosure stays and "are you a bot?" gets a plain yes.
- Ordering: package buttons → order card image → Confirm; payment only via the team's verified link; 8-stage timeline
  image pushed when a founder taps the next stage on an alert.

**Why:** lab 2026-12-01: qwen 34/37 clean (3 empty server answers), median 12.7 s; Gemini 36/37 clean, median 2.5 s,
better Roman Gujarati. Qwen is free and unlimited; Gemini's free tier hit 429/503 during the tests, so it backs qwen up
instead of replacing it. ChatGPT round (`docs/debate/2026-12-01-sitara-telegram-human/RESULT.md`): no artificial delays,
1-2 bubbles, answer the actual question first, no repetitive selling.

## D24 — Sitara v2: the owner's model runs the chat; real preview; human voice (2026-12-01, founder's instruction)

Founder: "bot accha hai par reliable and worth nahi... model ko middle me rakhiye, woh khud data add aur manage kare;
preview worth nahi; voice me time lagta hai aur real feel nahi." Then: "best human-like voice finalize kijiye, go."
- Brain: qwen3.8:27b (the owner's server) answers every message, **without the thinking pass**; Gemini only on error or
  after 25 s. The model chooses actions (make / remake preview, show packages, order buttons, call team, voice on/off),
  a team note, and keeps its own card (`facts`, `interest`, `objection`). Code still owns prices, amounts, dates, links.
- Order facts from the database (paid so far, still to pay, ready-by date = 7 / 2 working days counted Mon-Fri, the
  later and safer date while Saturdays are undecided), as per-person tokens the code fills.
- Selling: trade-specific value line, one step per reply, objection answers (price -> Launch + refundable advance,
  trust -> own preview + design first, Instagram -> a place fully theirs), one zero-cost offer to a "no", then stop.
  One follow-up per person ever, 20-30 h after silence, 10:00-20:00 IST, never after stop / no / order / take-over.
- Preview: a real 390 px homepage (7 trade families, licensed stand-in photos only where they fit, "sample" labels),
  sent as 3 crisp phone screens + a 9 s video of it scrolling inside a phone. Gemini image models are 429 on the free keys.
- Voice: Gemini 3.8 TTS, voice Kore (most natural pace of the 4 samples sent to the founder), both TTS models raced on two
  keys; edge-tts fallback. Speech-to-text: gemini-3.5-transcribe.

**Why:** the bot read the Gemini keys before `.env` was loaded, so Gemini never ran (no fallback, no speech-to-text:
a voice note took 67 s and came back garbled). Thinking on the bigger prompt took 22-50 s; without it 6-8 s, lab 40/43
clean, then 18/18 on the weak cases after examples. Telegram e2e: reply ~8 s, preview video ~45 s after the message,
voice note ~13 s after the message (brain 7.4 s + voice 4.3 s).

## D25 — Sitara handles the customer end to end, price included (2026-12-01, founder's instruction)

Founder, after a friend's test: "not that much worth; it hands over to team members. It should have the power to handle
the complete client end to end; if we only give it status updates it should handle the whole conversation. No 'team will
contact'. Price and features: it does it itself, and explains every single thing in detail." Spec table approved ("ok"):
1. No handover: Sitara never says a teammate / the team will reply, call or explain (code check `HANDOVER`); alerts to
   the founders are FYI. A failed reply is retried by Sitara herself after 20 s instead of passing to a person.
2. Price questions are answered in detail from `offer.ts` facts only (one-time fee, inclusions, half after review,
   refundable advance, own preview first, ownership, Google basics without promises). Explaining replies may run to 120 words.
3. Pushback ladder, counted by code (model label + a word check): #1 value, #2 smaller package / honest comparison,
   #3+ one-time special price, then held. Once per person (`nego:<chat>` in kv).
4. Floor: Launch ₹6,999 (₹3,500 + ₹3,499), Business ₹15,999 (₹8,000 + ₹7,999). Never lower; no discount on custom quotes.
5. Extra pages ₹2,500 each on any package. Custom work: Sitara collects the scope; founder sends `/quote SB-x <amount>
   <scope>`; Sitara presents it with an Accept button.
6. Payment: after Confirm, Sitara sends the UPI ID with the exact amount (`SITARA_UPI_ID` / `SITARA_UPI_NAME`); the
   customer's screenshot is forwarded to the founders, who tap ➡️ Advance received once it is in the bank. Balance details
   go out with "Ready for your review".
7. Status: stage buttons or `/st SB-x <text>`; Sitara tells the customer and answers follow-ups from the notes.

**Why:** in the friend's chat (2026-12-01) Sitara answered 4 price messages with "a teammate will reply" 3 times, never
explained the price, and repeated one line 3 times. **Where:** `bots/sitara/brain.mjs` (`SPECIAL`, `EXTRA_PAGE_INR`,
`termsFor`, PRICE TALK, checks), `sitara.mjs`, `store.mjs` (orders.terms), `cards.mjs`. Prices on the public site are
unchanged; the special price exists only inside a chat after the 3rd pushback.
