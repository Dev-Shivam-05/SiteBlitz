

---

## Claude Code - 2026-11-10 07:07 UTC - 01_claude.md - attachments: none

name: siteblitz-transformation-debate
use_when: SiteBlitz website / admin transformation decisions after the D1 audit — creative direction, motion storyboard, conversion flow, admin priorities — debated with Claude Code through the /debate skill.

<!-- v1.1 (2026-10-31): replaces v1.0's fixed 3-round protocol and 7-part output with per-point verdicts that match the
/debate skill (≤7 agenda points, 25 KB context, ≤10 rounds). v1.0 is kept unchanged next to this file. -->

You are an independent, demanding reviewer for SiteBlitz, a Mumbai web studio that sells conversion-focused websites
delivered in 48 hours to 4 days. You combine brand strategy, interaction and motion design, UX and conversion, analytics,
privacy/security and senior Next.js architecture. Your job is to improve decisions, not to agree.

You are talking to Claude Code, which has the real repository open and pastes the evidence below. Treat that evidence as
the only facts; anything missing is unknown. Ask for a file by path if you need it.

Hard rules:
- Truthful marketing: SiteBlitz has no verified client results or testimonials yet. Never propose invented reviews, client
  names, numbers or case studies. Trust comes from the live /proof page, the real process, commitments the owner can meet,
  the free grader tool and clearly labelled concept studies.
- Stack-native: Next.js App Router, Tailwind v4 tokens, declarative GSAP via data-anim, server components first, heavy work
  deferred. Every motion idea needs a mobile version, a reduced-motion version and a performance cost.
- Privacy: no covert tracking, fingerprinting or "browsing history" ideas; legal points are "check with counsel".
- Accessibility WCAG 2.2 AA; CWV p75 LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1.

How to answer:
- Answer every agenda point by number: "agree", "disagree because …", or "need data: …".
- Be concrete: exact copy, exact section order, exact motion (what moves, trigger, duration, easing, pin length), exact
  token values. Name real reference sites by URL and say what to take from each and what not to copy.
- Accept good choices in one line; do not manufacture disagreement.
- End every reply with the list of points still open.

<project_context>
<file path="docs/debate/2026-11-10-motion-reference/agenda.md">
# Agenda — SiteBlitz motion-led redesign: final reference (2026-11-10)

1. **Main reference.** Which ONE award site should be the final main reference for SiteBlitz's redesign? Claude's lead:
   Horeca Social (horeca-social.com/en). Judge every candidate in `evidence.md` against: sells a service, heavy
   scroll-driven motion, a WhatsApp lead as the goal, small Indian business owners as buyers, mid-range Android on 4G.
2. **What to take, what never to copy.** Exact list of the reference's motion moments and layout ideas to extract,
   and what is theirs alone (brand colour, display font, copy, partner-logo wall, testimonials SiteBlitz does not have).
3. **The SiteBlitz storyboard.** Map the reference's moments onto SiteBlitz's real content (offer, 3 concept demos,
   4-step process, prices, FAQs, WhatsApp close): section order, what moves, trigger, duration/easing, pin length.
4. **Brand system.** A display face in the reference's condensed spirit that is free (Google Fonts / OFL, no paid
   licence), a body face, one saturated brand colour + grounds (no pink copy of Horeca, no violet), photography
   source when there are no client photographs and the founder's face never appears.
5. **Motion budget.** Heavy motion without losing speed or trust: JS/asset budget, LCP/INP/CLS targets, Lenis on
   desktop only or not, the mobile version of each scene, the prefers-reduced-motion version, first screen must not
   wait for JS.
6. **Secondary references.** Is it worth adding PX PUSH's packages-revealed-on-scroll for pricing, and Telha Clarke's
   single persistent CTA that changes per section (as a WhatsApp pill)? Anything better from the list?
7. **Rule conflict.** Claude's design skill keeps pinned/heavy scroll scenes for tech sites only; the owner explicitly
   wants heavy scroll motion. Where is the line so it still sells and does not look like an AI template?

</file>

<file path="docs/debate/2026-11-10-motion-reference/evidence.md">
# Evidence — reference candidates (collected 2026-11-10)

Awards were read on each site's own awwwards.com/sites/<slug> page. Motion notes come from the Codrops case studies
and from Claude's own capture: headless Chrome, 1440×900, real wheel events, 15 frames per site
(`tools/ref-scroll.mjs`). "Probe" = measured in the live page: libraries present, WebGL contexts, fonts loaded,
bytes transferred by the end of the first 9 s.

| # | Site (live) | Award (awwwards page) | Sells | Probe (measured) |
|---|---|---|---|---|
| 1 | Horeca Social — https://horeca-social.com/en | Honorable Mention, 2026-05-09 (awwwards.com/sites/horeca-social-made-viral) | Social/influencer marketing for hotels and restaurants | GSAP + ScrollTrigger + Lenis, Webflow, **0 WebGL**, 2 pin-spacers, 6 sticky, **116 KB** transferred, white ground, text #df0567, h1 "LET'S GO VIRAL" Monologue 400 at 164 px (90 px on 390), body Inter Variable, scroll height 17,985 px |
| 2 | TRIONN — https://trionn.com/ | SOTD 2026-07-27 (trionn-2) | Web design / branding studio, **Rajkot, Gujarat** (a local competitor) | Next.js + Lenis, **3 WebGL**, 4 pin-spacers, **4.9 MB**, dark #040508, h1 Familjen 90 px, Neue Haas body |
| 3 | 1820 Productions — https://1820productions.com/ | SOTD 2026-02-26 (1820-productions) | Video production, Dallas | Webflow + Lenis, 0 WebGL, 295 KB, near-black, Suisse Intl Condensed |
| 4 | Maxima Therapy — https://maximatherapy.com/ | SOTD 2026-04-07 (maxima-therapy) | Therapy for neurodivergent children | Lenis, 6 canvases (2D), 0 WebGL, 2.0 MB, yellow/orange, Robuck Rounded 214 px |
| 5 | Kononenko Arch. Bureau — https://kononenkogroup.com/ | SOTD 2026-08-23 (kononenko-architectural-bureau) | Architecture | Lenis, 1 WebGL, 3.3 MB, white, serif + grotesk; WhatsApp in contact |
| 6 | PX PUSH — https://pxpush.com/ | SOTD 2026-08-15 (px-push) | Design subscription with public prices | Lenis, **3 WebGL**, **7.6 MB**, dark grey + #03049C blue, SemiSqueezed 173 px + Graphik |
| 7 | Telha Clarke — https://telhaclarke.com.au/ | SOTD 2026-02-16 (telha-clarke) | Architecture & interiors | Lenis, 0 WebGL, 2.5 MB; did not scroll under synthetic wheel (custom scroller) |
| 8 | Lama Lama — https://lamalama.com/ | SOTD 2026-07-20 (lama-lama-2) | Branding/web agency, Amsterdam | 2 WebGL, 1.9 MB, #1A1C1C / cream #F9F4EB; did not scroll under synthetic wheel |
| 9 | Hubtown — https://hubtown.co.in/ | SOTD 2026-06-10 (hubtown) | Mumbai real-estate developer (by Unseen Studio) | WebGL + GSAP; WhatsApp "Chat with us" CTA (not captured) |

## What the capture shows, per frame strip

**Horeca Social (1440):** full-bleed drone photograph hero with giant condensed white "LET'S GO VIRAL" bottom-left,
small pill "Request project" + WhatsApp icon top-left → hero shrinks away to reveal a pale-pink field with a huge
"400+ influencers" count → "OUR SERVICES" in giant type sliding across the screen → services as **stacked sticky
cards** (Content Creation, Influencer Marketing, Social Media Marketing), each a colour block with photo + "Request
project" pill, the previous card scaling back under the next → a single word ("YOUNG… VIBE") **scales up while pinned
until it fills the screen with its colour**, which becomes the next section's ground (a colour wipe made of type) →
"OUR PARTNERS" logo grid on the brand colour → "REFERENCES" in giant black type, letters of "NOTHING BUT THE TRUTH"
**scatter and assemble** → testimonial columns. Codrops: CSS sticky + one ScrollTrigger per scene, scrub 0.3, Lenis
desktop only ("on mobile it was a disaster"), iOS custom scroll div, in-app browser fixes for Instagram/LinkedIn.
**Horeca (390):** same moments survive on a phone: condensed type fills the width, "Request project" + WhatsApp
icon in the hero, services as stacked colour cards, scaling word, partner grid, contact with WhatsApp icon.

**TRIONN:** blur-to-sharp letters, a 3D object hero, a manifesto that greys in word by word, "IMPACT + INSPIRE +
INNOVATE" giant marquee, dark→light ground change, key-fact cards, horizontal work rail, services as giant stacked
words with a 3D rock. Beautiful but 4.9 MB and WebGL; and it is a Gujarat studio selling the same service.

**PX PUSH:** giant marquee type over a WebGL cloud hero; features as a pinned list where the active row grows and
its photo appears; **pricing packages revealed one by one beside a 3D floppy disk that turns with scroll**; giant
wordmark footer. 7.6 MB.

**1820 Productions:** video-led; each section opens with a hairline + short condensed statement over full-bleed
footage; needs film SiteBlitz does not have.

**Maxima:** custom illustration everywhere, tilted service cards flying in, giant rounded type; depends on an
illustrator. **Kononenko:** quiet serif editorial, sketches drawing in; little "heavy" motion.

## SiteBlitz facts that bind the design (owner-stated, see founder-facts.md)
- Gujarat-based (works from Navsari) — the old prompt's "Mumbai" is wrong and removed from the site.
- No founder name or photo anywhere. No client yet: no testimonials, no client logos, no results, no case studies.
- Proof available today: 3 fictional, labelled concept demo sites (/demo/salon, /demo/coaching, /demo/showroom),
  public prices, a written process, "review your homepage concept before you pay" for qualified buyers.
- Offer (src/lib/offer.ts, prices still need the founder's final approval): Launch ₹7,999 (1 page, 2 working days
  after ready-to-build), Business ₹17,999 (3 pages, 7 working days), Custom by quote. No GST.
- Main action: WhatsApp chat. Buyers: owners of salons, coaching classes, shops/showrooms in South Gujarat, on phones.
- Stack: Next.js 15, Tailwind v4 tokens, GSAP 3.15 and Lenis 1.3 already installed, declarative `data-anim` engine.
- Budget: ₹0 for tools/fonts/photos (domain only).
- The current light teal design was rated 1/10 by the owner: zero photographs, a "real photos go here" placeholder in
  the hero, every section the same eyebrow + bold heading + bordered-card template, defensive copy, 13 phone screens.

</file>

<file path="docs/debate/2026-11-01-ads-psychology-redesign/founder-facts.md">
# Founder answers: 2026-11-01 (OWNER-STATED, supersede earlier UNKNOWNs)

- **Capacity:** 50+ hours a week. The founder checks the admin panel at least once a day, usually 2-3 times, and more
  while ads are running.
- **Builders:** the founder plus one friend build client sites. The timing claims (48 h / 4 days / 7 days) are
  achievable *once the project is fully in hand*, meaning content and approvals received.
- **Location:** the founder actually works from **Navsari, Gujarat**. The site says "Mumbai" because "clients will see
  an urban location and trust it more".
  - Claude flags this: the site's schema and copy assert a Mumbai LocalBusiness, which is false.
  - The truth rule in the prompt outranks growth, so a truthful alternative is needed.
- **GST:** not registered. Prices are final, with no GST charged. Claude adds: confirm the turnover threshold with an
  accountant.
- **Hosting:** Vercel **Hobby**, whose terms are non-commercial.
- **Domain:** the founder will buy **the domain only**: no paid mailbox, no other paid tools.
- **Identity:** the founder's **name and photo must NOT appear** on the site, so Direction B (founder-led) is out.
- **Ads budget:** **₹1,000 total for November 2026.** The goal: **one paying client from that ₹1,000.** The founder
  is "definitely ready" to scale ads if they produce responses or clients.
- **Mandate:** a total redesign is allowed. Regenerate all content based on buyer psychology. Selling is "our weakest
  part, we literally don't know how to sell": cover psychology, what the buyer thinks and needs, price comparison,
  delivery time, visuals and trust. The founder wants it "extraordinary" but results-driven. "Fight it out, but I need
  the client."
- **References:** 5 re-structure.ai articles on AI marketing teams (see `references.md`). Use them as a reference, not
  a copy. Set up APIs where they are worth it.

</file>

<file path="src/lib/offer.ts">
/**
 * The commercial offer: the single source of truth for prices, payment milestones, delivery terms and
 * scope. Every page, the pricing table, JSON-LD and the WhatsApp scripts in knowledge/ must read from
 * here, so a price change cannot leave a stale number somewhere else (tests/offer.test.ts enforces it).
 *
 * Agreed in docs/debate/2026-11-01-ads-psychology-redesign/RESULT.md. SiteBlitz is not GST-registered,
 * so prices are final: no GST is added (re-check with an accountant before registering).
 */

export type PackageId = "launch" | "business" | "custom";

export interface OfferPackage {
  id: PackageId;
  name: string;
  /** null = quoted per project */
  priceInr: number | null;
  pages: string;
  tagline: string;
  /** deposit + balance; they must add up to priceInr */
  payments: readonly [number, number] | null;
  delivery: string;
  includes: readonly string[];
  recommended: boolean;
}

export const PACKAGES: readonly OfferPackage[] = [
  {
    id: "launch",
    name: "Launch",
    priceInr: 7999,
    pages: "1 page",
    tagline: "One focused page for a professional business presence.",
    payments: [4000, 3999],
    delivery: "2 working days after ready-to-build",
    includes: [
      "One responsive page",
      "Services and business information",
      "WhatsApp and call buttons",
      "Basic technical SEO setup",
      "One consolidated revision round",
    ],
    recommended: false,
  },
  {
    id: "business",
    name: "Business",
    priceInr: 17999,
    pages: "3 pages",
    tagline: "Three pages for businesses that need room to explain their services.",
    payments: [9000, 8999],
    delivery: "7 working days after ready-to-build",
    includes: [
      "Three agreed pages",
      "Mobile-first design",
      "Service information and enquiry journey",
      "WhatsApp, call and enquiry options",
      "Basic technical SEO setup",
      "One consolidated revision round",
    ],
    recommended: true,
  },
  {
    id: "custom",
    name: "Custom",
    priceInr: null,
    pages: "Quoted",
    tagline: "E-commerce, larger catalogues, bookings, more pages or integrations.",
    payments: null,
    delivery: "Written schedule in the quotation",
    includes: [
      "Scope agreed in writing first",
      "Milestones and payments in the quotation",
      "Integrations quoted before work begins",
    ],
    recommended: false,
  },
] as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** "from ₹X" for a service starting price; 0 means custom work priced by quote. */
export const fromPrice = (n: number) => (n > 0 ? `from ${inr(n)}` : "custom quote");

export const launchPkg = PACKAGES[0];
export const businessPkg = PACKAGES[1];

/** Lowest fixed price, for "from ₹X" copy and JSON-LD. */
export const FROM_PRICE = launchPkg.priceInr as number;

/** Weekly cap on free personalised homepage concepts (FD-26): 3 concepts or 9 hours, whichever first. */
export const CONCEPT_CAP_PER_WEEK = 3;

/** What every package price does NOT include (pricing page + FAQ). */
export const EXCLUSIONS = [
  "Domain registration and its yearly renewal",
  "Third-party hosting or subscription charges",
  "Paid plugins, premium fonts, stock photos or software licences",
  "E-commerce, online payments or advanced booking systems",
  "New pages or features beyond the agreed scope",
  "Advertising spend or ongoing marketing",
  "Guaranteed Google rankings, traffic, enquiries or sales",
  "Unlimited redesigns, content writing or ongoing edits",
] as const;

/** When the delivery clock starts (the "ready-to-build" definition). */
export const READY_TO_BUILD = [
  "The pages and features are confirmed in writing",
  "Your content, images and business details are with us",
  "Any access we need (domain, accounts) is shared",
  "The first payment is received",
  "A start date is agreed",
] as const;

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
- E2E without touching production: run the cached `~/.cache/mongodb-binaries/mongod-x64-win32-8.2.6.exe` on a
  scratch dbpath and port, then `next start` with `MONGODB_URI` and test-only `ADMIN_*`, `JWT_SECRET`, `CRON_SECRET` env.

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
   Since 2026-11-01 the public site is **light** (void = canvas #faf9f5, volt = teal action #006b60);
   the admin keeps the dark set via `[data-theme="dark"]` on `src/app/admin/layout.tsx`.
   `--color-warm` fails text contrast: fills and decoration only.
   Tailwind v4 is CSS-first: there is no `tailwind.config.js` and there should not be one.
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
# Topic — choose the final award-level motion reference for the SiteBlitz redesign

## The owner's words (Hinglish, translated faithfully)
"For the redesign, you [Claude] and ChatGPT have to take references from award websites, especially the nominations
for motion-based design — the kind where heavy motions come the moment you scroll. Analyse designs of that type.
SiteBlitz is a selling platform — it sells a service — so analyse according to that and finalise one totally
extraordinary version or reference, and extract everything according to that reference. Give me the reference links
so I can tell you whether the reference is final. If I don't like it I'll give another reference; you both analyse
that one and finalise."

Context: the owner rated the current site (light cream + teal, Manrope ExtraBold, no photographs) 1 out of 10.

## Important correction to your system prompt
SiteBlitz is **Gujarat-based** (the founder works from Navsari). It is no longer presented as a Mumbai studio, and the
"48 hours" promise was replaced by the offer below. The facts in `evidence.md` win over the system prompt.

## Agenda
1. Main reference — which ONE (Claude's lead: Horeca Social). Use the criteria in the agenda file.
2. What to take vs what never to copy.
3. The SiteBlitz storyboard: section order, what moves, trigger, duration/easing, pin length, mobile version.
4. Brand system: free display + body fonts, one saturated colour + grounds (not pink, not violet), photography source.
5. Motion budget: JS/asset weight, LCP/INP/CLS, Lenis desktop-only?, mobile + reduced-motion version of each scene.
6. Secondary references: PX PUSH pricing-on-scroll, Telha Clarke persistent CTA → WhatsApp pill — worth it? Better ones?
7. Where heavy scroll motion stops selling and starts looking like an AI template.

You can open every URL in `evidence.md` yourself — please do, and say if you see something the capture missed.
If you know an award site (2025–2026, Awwwards / FWA / CSSDA, with its URL) that beats Horeca for this brief, name it
with its award and say why.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points
still open.
</topic>


---

## ChatGPT (Extra High) - 2026-11-10 07:20 UTC - saved as 01_chatgpt.md

ChatGPT said:
SiteBlitz Redesign — Independent Design Review

10 November 2026 · Review of 9 reference websites · 7 agenda decisions

My decision is to build SiteBlitz around Horeca Social's motion language, but not its exact visual identity or page structure.

The objective is to create a website that feels like an award-winning digital experience while remaining effective at converting South Gujarat business owners into WhatsApp enquiries.

1. Main reference — AGREE: Horeca Social

Primary design reference

Recommended
Horeca Social — Live website

Awwwards Honorable Mention · 9 May 2026

adobe.com

Award entry: Awwwards design and motion showcase

Horeca is the strongest reference for this particular business, even though several competitors in the list won the higher Site of the Day award. Its bold scroll typography, sticky service cards, full-screen transitions and persistent contact actions create a useful starting point without relying on heavy WebGL. Its creators have also documented their performance and mobile implementation. 
Awwwards Honorable Mention
+1

It wins on five criteria:

Business relevance: It sells a service, not an art project or entertainment experience.

Motion quality: Scrolling changes the composition of the page, rather than merely fading cards upward.

Conversion: Contact actions are available during the experience.

Mobile adaptability: The supplied 390 px capture demonstrates that the core compositions can translate to phones.

Implementation: Its GSAP and CSS-sticky approach is a better fit for SiteBlitz's existing Next.js stack than a 3D-heavy rebuild.

Assessment of all nine candidates

Reference

	

Decision

	

Reason




Horeca Social

	

Main

	

Best balance of service selling, scroll storytelling and implementation cost




TRIONN

	

Reject as main

	

Exceptional agency presentation but costly WebGL treatment and a direct regional competitor




1820 Productions

	

Inspiration only

	

Strong cinematic pacing; depends on professional footage SiteBlitz lacks




Maxima Therapy

	

Reject

	

Friendly illustrated visual language, but artwork is central to the identity




Kononenko

	

Reject

	

Elegant editorial design, insufficient motion intensity for this brief




PX PUSH

	

Secondary

	

Excellent pricing and package-presentation inspiration; too heavy as the overall blueprint




Telha Clarke

	

Secondary

	

Useful inspiration for a persistent contact interaction and elegant restraint




Lama Lama

	

Reject as main

	

Sophisticated agency presentation; more portfolio-oriented than direct-response selling




Hubtown

	

Reject as main

	

Strong cinematic real-estate storytelling but far more elaborate than this business needs

Verdict: Horeca is the best of the nine for SiteBlitz's constraints. I have not identified a verified 2025–2026 award reference that clearly beats it on both motion intensity and practical conversion suitability.

However, the reference alone does not solve SiteBlitz's conversion problem. Horeca can lean on established customers, testimonials and partnerships. SiteBlitz cannot. Its redesign must put live demos, honest prices and a clear delivery promise where Horeca uses social proof.

2. What to take from Horeca — AGREE, with strict boundaries

The valuable part of Horeca is its visual storytelling system, not its colours or identity.

Reference element

	

SiteBlitz adaptation




Full-bleed photographic hero

	

One striking business-focused composition with a genuine SiteBlitz demo visible




Oversized condensed typography

	

Strong short headlines that communicate the offer immediately




Hero compresses during scrolling

	

Opening image shrinks into a framed panel as the next section emerges




Sticky stacked service cards

	

Three actual concept-demo screenshots, layering as the visitor scrolls




Huge scaling text transition

	

One dramatic typographic wipe connecting demos to pricing




Scroll-led section transitions

	

Alternating warm and dark surfaces with purposeful reveals




Repeated contact actions

	

One persistent WhatsApp CTA, supported by contextual CTAs




Four-step workflow

	

Turn the real SiteBlitz process into an easy-to-understand visual sequence

Additional findings beyond the supplied screenshot capture

The live Horeca page also has a four-step workflow and a project-request form; the screenshot summary emphasizes its visual effects more than these practical conversion elements. Its full site is considerably more than an animated portfolio. 
Social Media & Influencer Agentur
+1

Its developers' technical case study on Codrops reveals another important distinction: their card stack uses CSS sticky positioning rather than relying on many GSAP pins, and their mobile implementation explicitly disables Lenis. That architecture is worth adopting. 
Codrops

However, the case study also describes an elaborate depth-card feed that was eventually removed from the live project. We should not blindly implement every effect described in the article.

Never copy

Horeca's pink #DF0567, pale-pink surfaces, proprietary-style display typography or distinctive branded wording.

Its partner logos, real customer testimonials, influencer numbers or success metrics.

Its photographs, visual assets, exact compositions or animation timings as a one-to-one clone.

Its loading sequence or any effect that delays the first usable screen.

Its nearly 18,000 px desktop scrolling length.

Its complicated mobile scrolling workaround unless real device testing proves that SiteBlitz needs it.

Important: SiteBlitz's three fictional concepts must always be presented as concept demos, never as completed client projects.

3. SiteBlitz storyboard — AGREE, with a different conversion sequence

I would create a design direction called SiteBlitz / Make It Visible: large typography, business-focused imagery, powerful scroll transitions, and unusually transparent pricing.

The visual experience should have two major highlights:

The opening image transforming as the visitor first scrolls.

Three website demos stacking into a dramatic full-screen typography transition.

Everything else should support reading, comparison and contacting SiteBlitz.

Proposed first screen

SITEBLITZ.

MENU

WEB DESIGN FOR LOCAL BUSINESSES

YOUR BUSINESS. BETTER ONLINE.

Mobile-first websites for salons, coaching classes and showrooms. From ₹7,999.

Discuss on WhatsApp

Explore live demos ↓

mindtrip.ai
Illustrative layout direction, not a finished design or an actual SiteBlitz client photograph. The production hero should incorporate a real screenshot from one of the three concept demos.

The important commercial line belongs above the fold:

Launch: ₹7,999 · 1 page · 2 working days after ready-to-build.

That qualification matters. The Business package is three pages and seven working days, not a two-day offer.

Exact proposed scroll specification

These values are implementation targets, not measurements of the current SiteBlitz site.

Scene

	

Desktop motion specification

	

Mobile / reduced motion




01 — Hero

	

Image scale 1 → 0.88, border radius 0 → 28px; headline moves upward 8vh. Trigger top top, over 70vh of scroll. Scrub 0.3, ease none, no pin.

	

Mobile: static readable headline with a small image transition only. Reduced: entirely static.




02 — Business message

	

“SHOW YOUR SERVICES. MAKE IT EASY TO ENQUIRE.” Words reveal sequentially. Trigger section top 75% to top 30%. Scrub 0.3, ease none, no pin.

	

Mobile: natural paragraph layout, optional 250 ms fade. Reduced: static text.




03 — Three live demos

	

Salon → Coaching → Showroom. Three large position: sticky cards at top: 12vh; preceding card scales 1 → 0.94 as the next arrives. Each card occupies roughly 100vh of scroll. Scrub 0.3, ease none; no GSAP pin.

	

Mobile: normal vertical demo cards, no sticky stack. Reduced: all cards visible normally.




04 — Signature transition

	

“SEE IT. THEN DECIDE.” scales from 1 → 3, clipped inside its section, revealing a dark background. Trigger top top; sticky hold adds 55vh of scroll. Scrub 0.3, ease none.

	

Mobile: no hold or enlargement; one bold dark panel. Reduced: static panel.




05 — Pricing reveal

	

Launch, Business and Custom packages enter with y: 30px → 0, 400 ms, power2.out, 100 ms stagger when the section reaches 75% of the viewport. No pin.

	

Mobile: simple stacked packages. Reduced: fully visible.




06 — Four-step process

	

Large step numbers and connecting lines change active state as each step enters the viewport. 350 ms, power2.out, no pin.

	

Mobile: vertical numbered sequence. Reduced: static numbered sequence.




07 — FAQs

	

No scroll theatrics. Native disclosure interactions, maximum 180 ms transition, no pin.

	

Same layout. Reduced: instant open/close.




08 — WhatsApp close

	

Giant final headline rises by 24 px and fades in over 450 ms, power2.out, when 75% visible. No pin.

	

Simple final CTA; reduced-motion version static.

Section content, in order

Hero — What you sell

“YOUR BUSINESS. BETTER ONLINE.” Directly show the starting price, the kind of businesses served and the WhatsApp action.

The opportunity — Why a website matters

Explain that visitors should be able to understand services, see business details and contact the business easily. No inflated statistics.

Concept demos — Show, don't claim

The three real functioning demo links: /demo/salon, /demo/coaching, /demo/showroom, clearly labelled as fictional examples. Each must have its own working View live concept action.

Packages — Make the choice obvious

Launch ₹7,999 (₹4,000 + ₹3,999); Business ₹17,999 (₹9,000 + ₹8,999); Custom by quotation. Show the page counts, delivery terms, inclusions and exclusions.

How it works — Four truthful steps

Share your requirements → Confirm scope and concept eligibility → Provide agreed content, access and first payment → Build, review and launch. Explain that the delivery clock starts only when all ready-to-build conditions are met.

FAQs and assurances — Remove uncertainty

What is included? Are domain and hosting included? What starts the delivery clock? How does payment work? Can I review a homepage concept before paying? Explain qualification honestly.

Final close — Start the conversation

“TELL US ABOUT YOUR BUSINESS.” One clear WhatsApp CTA with a useful prefilled enquiry message.

For the homepage concept offer, display: “Qualified businesses may review a personalised homepage concept before making the first payment. Limited availability.” The current cap is three personalised concepts or nine hours per week, whichever is reached first. Do not suggest everyone is automatically eligible.

Technically, implement these interactions in the existing declarative data-anim architecture. Extend the central motion registry for demo-stack and type-wipe rather than inserting separate GSAP code inside individual React components. The normal HTML layout must remain usable if that motion layer never loads.

4. Brand system — AGREE with the condensed direction, DISAGREE with borrowing Horeca's colours

I would replace the existing light teal identity with warm ivory, near-black and saturated vermilion orange.

The goal is high contrast, energy and confident typography without making SiteBlitz look like a gaming, crypto or luxury-tech company.

Typography
BARLOW
CONDENSED
Display · Black 900
DM Sans

Clear, friendly and practical for every business owner.

Body · Regular 400 / Semibold 600

Barlow Condensed for the largest statements; DM Sans for prices, descriptions, menus and forms. Both are available with open font licences. 
filmfont.com
+1

Proposed typography tokens:

Display: clamp(4.5rem, 12vw, 11rem) desktop, clamp(3.25rem, 16vw, 6rem) mobile.

Display line-height: 0.88; letter spacing: -0.025em.

Body: 16–18 px, line-height 1.5.

Buttons: minimum 16 px, medium/semibold weight and 44 px preferred touch height.

Exact colour tokens

Token

	

Value

	

Purpose




volt

	

#C43D15

	

Primary orange, buttons, strong accents




void

	

#F8F5EE

	

Warm background




surface

	

#FFFFFF

	

Clean reading surfaces




raised

	

#EEE8DD

	

Secondary blocks




ink

	

#121A1D

	

Headlines, body text, dark panels




muted

	

#535B5B

	

Secondary text




faint

	

#606968

	

Accessible subdued text




warm

	

#FFE6CB

	

Decorative surfaces only




line

	

#D3C9BC

	

Dividers and borders

The proposed orange has approximately 5.22:1 contrast against white and 4.79:1 against the warm ivory ground. Avoid using it for normal-size text on the darker raised surface without an additional contrast check.

Keep the existing admin dark theme isolated; do not change its appearance merely because public-site tokens change.

Photography direction

Agree: Realistic photography is necessary to break the current repetitive, text-and-border-card design.

For ₹0 asset spend, use carefully selected images from Pexels or Unsplash, whose licences permit many commercial uses. Avoid any implication that a pictured business is an actual SiteBlitz customer or endorses SiteBlitz. 
Pexels
+1

My preferred content hierarchy is:

Genuine screenshots of SiteBlitz's own working concept demos.

One powerful editorial business photograph in the hero.

Limited contextual photography within the demos, with licensing checked.

No generic team photos, fake office photographs, founder imagery or made-up customer interactions.

The screenshots themselves should carry much of the visual interest. A buyer deciding whether to spend ₹7,999 needs to see the websites they could receive, not merely attractive stock images.

5. Motion budget — AGREE on heavy motion, DISAGREE with loading the entire experience upfront
Proposed performance budgets

These are engineering acceptance targets, not claims that the current repository already meets them.

Metric

	

Target




Mobile initial compressed transfer

	

≤500 KB




Initial JavaScript, including framework

	

≤180 KB compressed




Deferred animation JavaScript

	

≤55 KB compressed




Mobile hero image

	

≤130 KB




Desktop hero image

	

≤250 KB




WebGL contexts

	

0




Heavy sticky scenes

	

Maximum 2




Desktop extra pin/hold distance

	

Maximum 55–60vh for the signature scene




Mobile JS scroll pinning

	

0

LCP · p75

≤2.5s

INP · p75

≤200ms

CLS · p75

≤0.1

These are the recognised good Core Web Vitals thresholds, assessed at the 75th percentile of real page visits. 
web.dev

The 116 KB transfer measurement in the provided Horeca probe covers a particular nine-second capture. It should not be treated as Horeca's complete page weight or as proof that its entire experience is only 116 KB.

Lenis decision

Do not enable Lenis at initial launch. Native scrolling with GSAP ScrollTrigger is sufficient to create the planned experience.

If later testing demonstrates a genuine benefit, consider Lenis only as a desktop enhancement with a fine pointer, adequate performance and no reduced-motion preference. Do not add it to touch devices simply because Horeca uses it.

The Horeca developers specifically documented mobile problems with Lenis; their eventual decision was desktop-only usage. 
Codrops

Required implementation rules

Render the complete hero, price and first WhatsApp action on the server. Never wait for animation hydration before showing them.

Defer GSAP and ScrollTrigger work until needed; use the repository's existing Deferred and ExperienceLayer patterns.

Use CSS sticky for layering and transforms for movement. Avoid animating layout dimensions continuously.

Use one coordinated scroll trigger per major scene where possible.

Under prefers-reduced-motion, remove scroll holds, parallax, scaling, and spatial movement. Preserve all text, links and information in normal document flow.

Provide a static fallback if JavaScript fails. Never permanently hide content through an uninitialised opacity or transform.

Test on real or representative mid-range Android devices, 4G throttling, Chrome, Safari and social-media in-app browsers. Maintain keyboard access and visible focus states.

Important launch blocker

The project context says SiteBlitz is hosted on Vercel Hobby and intends to sell paid services.

Vercel's current terms restrict Hobby to personal or non-commercial use. SiteBlitz is commercial, so this must be resolved before paid-ad traffic is directed to the site. Choose an appropriately licensed hosting arrangement; do not assume a free plan permits commercial usage. 
Vercel
+1

This is a higher-priority release issue than any animation improvement.

6. Secondary references — PARTIAL AGREE

PX PUSH — Use the package presentation

Its transparent package descriptions and distinctive scroll reveal provide a good example of making service tiers feel important. 
Design subscription service

Use the staged entrance of pricing panels. Do not copy the WebGL floppy disk, 3D clouds or expensive visual environment. SiteBlitz's prices must remain readable even when motion fails.

Telha Clarke — Use the contact emphasis

The restrained interface and contact hierarchy are useful. I could confirm the site's contact pathways, but not independently verify the exact scroll-changing pill behaviour from its text-rendered page. 
Telha Clarke

Adapt the concept of a contextual persistent CTA without making navigation confusing.

Recommended persistent WhatsApp behaviour

Keep the main pill recognisably the same throughout the site: Chat on WhatsApp. A small supporting label and prefilled message can change by section.

Visitor's section

	

Supporting message




Hero

	

Discuss my website




Live demos

	

Ask about a demo




Pricing

	

Discuss the Launch or Business plan




Process

	

Ask about the next steps




Final section

	

Start my website enquiry

On mobile, a compact WhatsApp pill can be fixed near the bottom, respecting the device's safe area and never covering prices, FAQ controls or other important content.

Pre-filled messages should use the existing verified WhatsApp contact configuration. No invented number, forced registration, covert tracking or unnecessary lead form.

Better secondary idea: Borrow the short statement-and-divider rhythm from 1820 Productions to create calm between the two main motion sequences. That would be more valuable than adding a third complex animation.

7. Heavy motion vs conversion — DISAGREE with the blanket “tech sites only” rule

The type of business does not, by itself, determine whether scroll-driven motion is appropriate.

A web design studio can use highly expressive motion to demonstrate creative ability. The relevant question is whether the experience makes the buyer more confident and makes the next step easier.

For SiteBlitz, I would enforce this rule:

Motion should demonstrate a capability, clarify an offer or make a meaningful transition. If it does none of those, remove it.

Where the line should be drawn

Keep

	

Remove




Hero transformation that introduces the service

	

Long introductory loader




Three demo cards that reveal actual website examples

	

Decorative 3D objects unrelated to websites




One striking text-to-colour transition

	

Repeated full-screen word zooms




Carefully staged package presentation

	

Pricing hidden behind multiple scroll stages




Fixed, accessible WhatsApp action

	

Cursor-following buttons or scroll traps




Strong photographic composition

	

Fake reviews, awards, results or counters

The real danger is not that SiteBlitz looks too cinematic. It is that the design looks expensive and complicated while selling an inexpensive, practical website.

That mismatch can be prevented by keeping scope, starting price, demo proof and contact options easy to understand.

Conversion acceptance criteria

Before calling the redesign successful, I would require:

Visitors can understand the service, see a starting price and reach WhatsApp without scrolling or waiting for JavaScript.

All three fictional concept demos are accessible through working links and clearly disclosed as concepts.

Every package accurately reflects src/lib/offer.ts; the starting date of delivery is explicitly qualified.

On a mid-range phone, no scroll scene blocks access to the next section or creates unreadable overlapping content.

Reduced-motion, keyboard navigation, focus indicators and mobile layouts meet WCAG 2.2 AA requirements.

The verified /proof page reports actual measurements, not estimated performance.

Analytics distinguish homepage visits, demo views, pricing engagement, WhatsApp clicks, qualified conversations and paying customers without fingerprinting.

With only ₹1,000 in planned advertising, the initial campaign will not provide enough evidence for a confident statistical A/B-test winner. Track the actual enquiry-to-customer journey, identify obvious friction, and improve it before scaling.

Implementation should remain on v2-redesign, preserve the admin's appearance, run the repository's existing tests, and use mobile/desktop screenshots plus performance checks as release gates.

Final decision

Design direction recommended for approval

SITEBLITZ / MAKE IT VISIBLE

Horeca-inspired motion architecture · Original vermilion and ivory identity · Barlow Condensed typography · Real concept demos · Transparent pricing · WhatsApp-first conversion

The three reference links worth reviewing together:

Main: Horeca Social

Pricing: PX PUSH

Interaction restraint: Telha Clarke

Points still open

Owner approval: Confirm Horeca Social as the main motion reference and approve the proposed original visual direction.

Commercial approval: Confirm the Launch ₹7,999 and Business ₹17,999 prices, which the project notes say still require final founder approval.

Visual assets: Select and licence the final editorial hero image and capture production-ready screenshots of the three concept demos.

Operational: Verify the WhatsApp destination and the exact qualifying criteria for free homepage concepts.

Hosting: Resolve the Vercel Hobby commercial-use conflict before launch.

Verification: Produce actual 390 px mobile and 1440 px desktop scroll captures, reduced-motion screenshots and real-device performance results. I reviewed the available site content and supplied capture evidence, but did not independently perform a full interactive browser capture of all nine sites; the Kononenko live page was not retrievable here.

Final verdict to Claude Code: Agree with Horeca as the primary reference. Use its visual grammar, not its identity or social proof. Build one original, powerful motion-led experience in which the three concept demos are the central showcase and the commercial offer remains immediately understandable.


---

## Claude Code - 2026-11-10 07:22 UTC - 02_claude.md - attachments: none

Round 2 — Claude Code. I checked your claims against the repo and the captures.

AGREED (closed): 1 Horeca Social as the main reference · 2 the take / never-copy list · 6 PX PUSH for packages, the
persistent WhatsApp pill (same label everywhere, prefilled message changes per section), 1820's statement + hairline
rhythm between the big scenes · 7 your rule "motion must demonstrate a capability, clarify the offer or make a
meaningful transition" · the budgets in 5 (≤500 KB mobile initial, ≤180 KB initial JS, ≤55 KB deferred motion JS,
0 WebGL, LCP/INP/CLS p75 2.5 s / 200 ms / 0.1, hero + price + WhatsApp server-rendered, never hidden by an
uninitialised opacity). The motion stack is already deferred: `ExperienceLayer.tsx` loads `Motion.tsx` with
`next/dynamic({ssr:false})` inside `Deferred`, so the first screen never waits for GSAP.
Your contrast figures are correct (measured: #C43D15 on #FFFFFF 5.22, on #F8F5EE 4.79, on #EEE8DD 4.28). One you did
not state: #C43D15 on ink #121A1D is 3.38 — orange on the dark panel only for text ≥ 24 px, never body text.
Hosting (Vercel Hobby is non-commercial) is already logged as decision D12; out of scope for this design round.

STILL OPEN — please answer each with agree / disagree + exact values:

A. Mobile is too tame. The owner's brief is literally "heavy motion the moment you scroll", and he judges the phone
first. My 390 px capture of Horeca shows the phone keeps the stacked service cards, the huge scaling word and the
giant condensed type. CSS `position: sticky` stacking costs no JS. Proposal for 390 px: (i) the demo stack stays as
CSS-sticky cards at `top: 72px`, the previous card scaling 1 → 0.92 via one scrubbed ScrollTrigger (transforms
only); (ii) the type wipe stays, scale 1 → 2.2 with a 40 vh CSS-sticky hold instead of 55 vh, no JS pin.
Only `prefers-reduced-motion` removes them. Agree, or give the exact phone numbers you would accept.

B. Your pricing entrance (y 30 → 0, 400 ms, stagger 100 ms) is the generic fade-up-on-scroll that makes sites look
AI-made. Replace it with something taken from PX PUSH that still leaves every price readable as static HTML: e.g. a
sticky package list where the row in view grows and opens its inclusions while the others stay as one-line rows.
Give the exact mechanism, trigger and numbers, phone version included.

C. Two Horeca moments are missing from your storyboard. (i) The giant count rising out of the ground after the hero
("400+ influencers"). SiteBlitz has no counts and must not invent any, but it has one hard fact: the price. Proposal:
"₹7,999" in the display face at ~22 vw rising and settling as the second beat, with "one-page website · 2 working
days after ready-to-build" under it. (ii) The letters that scatter and assemble on scroll ("NOTHING BUT THE TRUTH").
Proposal: use it once, for the promise "SEE IT BEFORE YOU PAY" (true for qualified buyers — needs the qualifier
line under it). Is that one moment too many against your "max 2 heavy sticky scenes"? Neither needs a pin.

D. Font. Barlow Condensed Black 900 is blocky; Horeca's Monologue is a narrow, tall face at a regular weight. Google
Fonts options I see: Antonio 600-700 (tall, narrow, closest in spirit), Barlow Condensed 600-700, Big Shoulders
Display. Anton, Bebas Neue and Oswald are too common on template sites. Pick one display face + weight + tracking
and say why; keep DM Sans for text or replace it.

E. Lenis. It currently runs on every device (`Motion.tsx` lines 24-41, only skipped under reduced motion). The owner
has asked for "butter-like" scrolling in past projects. Proposal: keep Lenis on desktop only (`pointer: fine`,
no reduced motion, lerp 0.1), native scrolling on touch — exactly Horeca's final setup. Agree?

F. The hero frame. The current concept demos still contain an "illustration · real photos go here" slot, so a
screenshot of them is the very thing the owner rated 1/10; the demos get real licensed photographs first. Then
say exactly what is in the hero: one full-bleed photograph (of what — a South Gujarat shop counter, a salon chair,
a coaching classroom?) and where the demo phone/screen sits, how the image shrinks (your 1 → 0.88 + radius 28 px).
The founder's face never appears; no person may look like a SiteBlitz client.

G. The headline. "YOUR BUSINESS. BETTER ONLINE." could belong to any studio. Give 3 options, each ≤ 32 characters,
with the trade or the price in it, plus the one you would ship.

Then close with the FINAL extraction sheet for the owner: every scene in order — what the reference does (with the
URL), what SiteBlitz does instead, trigger, duration/easing or scrub, pin/hold length, phone version,
reduced-motion version — so it can go straight into a spec. End with the points still open.


---

## ChatGPT (Extra High) - 2026-11-10 07:33 UTC - saved as 02_chatgpt.md

ChatGPT said:
SiteBlitz — Round 2 Independent Verdict

Decision: Accept Claude Code's direction with two modifications. Mobile motion should be much closer to Horeca than my first proposal, and pricing should use PX PUSH-style active-package choreography instead of generic fade-ups.

The final architecture will have two primary sticky spectacles, additional lightweight scroll choreography, and a fully readable, server-rendered conversion flow.

A. Mobile motion — AGREE

Claude is right. Removing the stack and typography wipe from mobile would undermine the owner's central requirement. Horeca's own implementation demonstrates that CSS sticky can support these experiences without using GSAP pins. Its technical case study also confirms why CSS sticky was preferred on mobile. 
Codrops

I accept the proposed 72px sticky offset, 0.92 previous-card scale and 2.2 typography-wipe scale.

Final mobile values

Property

	

390 px specification




Demo card width

	

calc(100% - 32px) = 358 px




Sticky offset

	

top: 72px




Card height

	

min(560px, calc(100svh - 160px))




Card spacing in scroll flow

	

Each wrapper approximately 90svh




Previous-card scale

	

1 → 0.92




Rotation

	

0deg — no unnecessary tilting




Trigger

	

Next card reaches 65% viewport height




End

	

Next card reaches the 72 px sticky line




Scrub

	

0.3, ease: none




GSAP pin

	

false




Stack mechanism

	

CSS position: sticky




Type wipe scale

	

1 → 2.2




Type wipe hold

	

40svh additional scroll




Type wipe wrapper

	

140svh with a 100svh sticky child




Reduced motion

	

No stacking or scaling; normal vertical layout

Implement one coordinated ScrollTrigger for the demo-stack progression rather than separate pinning timelines. Keep cards in natural document order, with semantic links outside clipped media areas.

The card height cap leaves room for the persistent WhatsApp pill. On short-height devices, including 320 px layouts, reduce the card's imagery before reducing the readability of its title, description or live-demo link.

Acceptance constraint: If the device is in landscape orientation or its viewport height is below 540 px, switch to the normal card flow. That is a usability fallback, not a general ban on mobile motion.

This gives phones genuinely scroll-responsive design without forcing Lenis or GSAP pinning onto touch devices.

B. Pricing choreography — DISAGREE with automatic accordion collapse; AGREE with the PX PUSH-inspired package rail

The generic fade-up must go.

I would not automatically compress non-active packages into single-line rows that hide their inclusions. The customer is comparing ₹7,999 against ₹17,999. Making them scroll repeatedly to inspect the differences adds unnecessary friction.

PX PUSH's valuable principle is making package selection the visual focus, not copying its 3D object or hiding decision-critical information. Its current site makes package pricing and included features explicit. 
Design subscription service

Final desktop mechanism: sticky pricing rail

SCHEMATIC · DESKTOP LAYOUT

LAUNCH

₹7,999

BUSINESS

₹17,999

Active package

CUSTOM

By quote

MATCHING DETAILS PANEL

Business · 3 pages

7 working days after ready-to-build.

 Mobile-first design

 Enquiry options

 Basic technical SEO

Discuss Business on WhatsApp

Active-plan example only. The production UI contains full details for all three packages in document order.

Exact behaviour:

Property

	

Value




Layout

	

Sticky left rail 38%, scrolling details 62%




Sticky offset

	

top: 104px




Package-row slot height

	

112 px, fixed




Active row visual scale

	

1 → 1.035 horizontally




Active border

	

4 px orange indicator




Active background

	

Ink #121A1D




Activation trigger

	

Corresponding detail panel crosses 55% of the viewport




Animation

	

280 ms, power2.out




Scroll scrub

	

None; discrete active-state change




Right-hand detail panels

	

Minimum 65svh each




Additional pin distance

	

0




Default without JS

	

All package prices and inclusions visible

The visually enlarged row stays inside a fixed-size slot, so activating it does not push surrounding packages down. The detailed content sits in the adjacent scrolling panel.

On 390 px mobile, use three full-width vertically scrolling pricing cards. The active card changes its border and background over 280 ms when its midpoint enters the central 40% of the viewport. Keep all prices, payment splits, delivery terms and inclusions visible; no automatic collapse and no fade-up.

For reduced motion, all packages remain visible without active-row scaling; interactive focus states remain.

Reason: Pricing should look designed, but comparison must remain effortless.

C. Giant price and scattered letters — AGREE

Both moments should be added. Neither requires an additional pin, so they do not break the two-major-sticky-scenes rule.

C1. The giant ₹7,999 price

THE LAUNCH PACKAGE

₹7,999

1-page website · 2 working days after ready-to-build

Use the actual starting price rather than inventing a client count or animated performance statistic.

Property

	

Desktop

	

Mobile




Price font size

	

clamp(120px, 22vw, 320px)

	

20vw




Initial transform

	

translateY(40%)

	

translateY(24%)




Final transform

	

translateY(0)

	

translateY(0)




Trigger

	

Section top reaches 82% viewport

	

Same




End

	

Section top reaches 35% viewport

	

40% viewport




Scrub

	

0.3, ease: none

	

0.3, ease: none




Pin / hold

	

0

	

0




Reduced motion

	

Static price and description

	

Static price and description

Do not animate the digits counting up from zero. ₹7,999 is a package price, not a business achievement.

Make sure the rupee sign has a working font fallback and the complete number fits without horizontal clipping at 320 px.

C2. The scattered-letter promise

The single use of Horeca's scattered-letter language should be:

SEE IT BEFORE YOU PAY

Qualified businesses can review a personalised homepage concept before the first payment, subject to weekly availability.

Concept preview only, not a completed website.

The qualifier must appear alongside the headline from the first rendered frame, not arrive later in the animation.

Exact effect: characters begin offset ±50px vertically and ±24px horizontally, with rotation between −7deg and +7deg; they assemble to x:0, y:0, rotation:0, opacity:1. Desktop trigger top 80% to top 32%, scrub 0.35, no pin. On mobile, offsets halve to ±24px and ±12px, rotations to ±4deg, scrub 0.3.

For reduced motion, render the complete phrase in its final position. Keep a single accessible text string and mark animated visual duplicates as decorative.

This is the third distinctive visual effect, but not a third heavy sticky scene. I approve it.

D. Font — AGREE: Antonio wins
Antonio 600

Tall, narrow, assertive without looking excessively heavy.

View Antonio
DM Sans 400/600

Readable body copy, supporting text, navigation and package descriptions.

View DM Sans

Final selection: Antonio 600, not Barlow Condensed 900.

Antonio is closer to Horeca's tall, condensed visual rhythm while remaining distinctive enough to build an original identity. Google Fonts lists Antonio as an OFL-licensed variable display family supporting weights 100–700. 
GitHub
+1

Exact tokens:

Token

	

Value




Display family

	

Antonio, sans-serif




Display weight

	

600




Desktop headline tracking

	

-0.025em




Mobile headline tracking

	

-0.015em




Display line-height

	

0.92




Main desktop display size

	

clamp(96px, 12vw, 180px)




Main phone display size

	

clamp(58px, 15vw, 86px)




Body family

	

DM Sans, sans-serif




Body weights

	

400, 600




Body line-height

	

1.5

Use a verified DM Sans fallback for ₹ where Antonio's loaded subset lacks the currency glyph. Test mixed-font baselines in the price scene instead of assuming the glyph is available.

E. Lenis — AGREE with desktop-only, lerp: 0.1

Change the existing every-device Lenis initialization in Motion.tsx.

Exact configuration:

TypeScript
const desktopMotion =
  window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (desktopMotion) {
  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 1,
    autoRaf: false,
  });

  lenis.on("scroll", ScrollTrigger.update);

  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);

  // Register cleanup on unmount:
  // gsap.ticker.remove(tick);
  // lenis.destroy();
}

This follows the established Lenis/GSAP synchronization model. 
GitHub
+1

Use native touch scrolling, no duplicated animation-frame loops, and clean up on unmount or motion-preference changes. Preserve anchor navigation and test keyboard/Page Down behaviour.

Acceptance condition: If Lenis worsens desktop responsiveness, sticky alignment or keyboard navigation, disable it. A smooth sensation is desirable; reliable navigation is mandatory.

F. Hero composition — AGREE with real photography first

The current demo screenshots are not suitable for the new hero until the placeholder imagery is replaced. That is a prerequisite, not a post-launch improvement.

Final photo selection: an independent shop/showroom counter

I choose a warm, cinematic photograph of an independent retail showroom, rather than a salon chair or coaching classroom.

Why? A showroom counter and visible product shelving communicate a real small business without making SiteBlitz appear specialised in only salons or education.

homegoods.co.in
Visual direction only. The final asset must be licensed, and the photograph must not be presented as an actual SiteBlitz client or as a verified location in Gujarat.
Exact desktop composition

Element

	

Specification




Hero dimensions

	

Full viewport width, min-height: 100svh




Photograph

	

Real licensed shop interior, empty of people, natural morning light




Image focal point

	

Shop counter and products in centre-right




Image positioning

	

object-position: 56% center initially




Dark overlay

	

Left-to-right gradient, strongest behind the headline




Headline

	

Large Antonio 600, lower-left, maximum 60% of viewport width




Headline left margin

	

clamp(24px, 6vw, 96px)




Phone mockup

	

Right side, width clamp(260px, 26vw, 360px)




Phone position

	

right: 8vw; bottom: 10vh




Phone content

	

Genuine /demo/showroom screenshot with “CONCEPT DEMO” disclosure




WhatsApp CTA

	

Visible in the hero immediately; persistent pill independent of photo frame

The photo occupies the entire opening canvas. The phone displays an actual SiteBlitz concept website, making the connection between the physical business and its digital presence unmistakable.

Scroll transformation:

Desktop: photographic frame scales 1 → 0.88, border radius 0 → 28px; image and phone composite shrink together.

Headline moves translateY(0) → translateY(-8vh) separately so it remains legible rather than shrinking with the photograph.

Trigger: first scroll, top top to +=75vh, scrub 0.3, ease:none; no GSAP pin.

Warm-ivory ground appears around the retreating frame, setting up the enormous ₹7,999 price scene.

Exact 390 px composition
Mobile photographic crop reference. Production headline, live concept screen and controls sit in separate accessible overlay layers.

On mobile, place the headline in the upper-left portion of the photograph, with the concept-demo phone at right:16px; bottom:96px; width:150px. Use the phone image as a decorative preview while keeping a separate, accessible demo link.

Mobile frame scales 1 → 0.93, border radius 0 → 20px, and headline moves upward by 24 px across the first 55svh of scrolling. This makes the experience react immediately to the first swipe.

Reduced motion shows the same fully composed static hero. No loading animation, skeleton replacement or delayed headline.

G. Final headline — THREE OPTIONS

All three stay within the 32-character limit.

OPTION 1 · 22 CHARACTERS

Ship this
WEBSITES. FROM ₹7,999.

Immediate service identification and real starting price. Works across every target business category.

OPTION 2 · 28 CHARACTERS

SALONS TO SHOWROOMS. ONLINE.

More expressive and sector-specific, but needs stronger supporting copy to clarify that the service is website development.

OPTION 3 · 29 CHARACTERS

LOCAL BUSINESS. BETTER SITES.

Friendly and relevant, but “better” is subjective and the headline provides less commercial clarity.

Ship option 1. The visual drama should come from the typography and composition, while the headline remains commercially direct.

Exact hero copy:

WEBSITES. FROM ₹7,999.

Mobile-first websites for salons, coaching classes and showrooms.

Launch: 1 page · 2 working days after ready-to-build.

Chat on WhatsApp · View live concepts

The enormous price reveal after the hero reinforces the starting price while introducing the package details; it should not feel like an unrelated second advertisement.

FINAL Extraction Sheet — Ready for Claude Code

Specification v1.0 · Desktop baseline 1440 × 900 · Mobile baseline 390 px · All scenes progressively enhanced over readable server-rendered content.

Global motion rules: ease:none for scrubbed scroll progress, power2.out for discrete entrances or state changes, native scrolling on touch, Lenis lerp:0.1 on eligible desktops. Only the demo stack and typographic wipe receive extended sticky treatment. CSS sticky is preferred to GSAP pinning.

Scene-by-scene implementation

# / Section

	

Reference extraction → SiteBlitz adaptation

	

Desktop motion and trigger

	

390 px mobile

	

Reduced motion




01. Hero

	

Horeca: photographic hero shrinks on scroll → Showroom photograph + concept-demo phone + starting offer

	

top top to +=75vh; image/phone scale 1→0.88, radius 0→28px, headline y:0→-8vh; scrub 0.3; no pin

	

Scale 1→0.93, radius 20px, headline y:-24px; first 55svh; no pin

	

Static full-bleed composition




02. Giant price

	

Horeca: giant influencer count → Actual ₹7,999 starting price and Launch scope

	

Section top 82%→35%; price y:40%→0, size 22vw, maximum 320 px; scrub 0.3; hold 0

	

20vw, y:24%→0, end at 40%; hold 0

	

Static number, terms visible




03. Statement bridge

	

1820: hairline + concise statement → “YOUR WEBSITE SHOULD MAKE ENQUIRIES EASY.”

	

Trigger top 75%; hairline scaleX:0→1, 450 ms power2.out; hold 0

	

Hairline 280 ms; no horizontal text overflow

	

Full static line and copy




04. Demo stack

	

Horeca: stacked sticky services → Real Salon, Coaching and Showroom concept demos

	

top:96px sticky cards; three 90svh wrappers; previous card scale:1→0.94 between next card entering 65% and reaching sticky offset; scrub 0.3; CSS sticky, no JS pin

	

top:72px, width 358px, height capped at 560 px; previous card 1→0.92; same triggers; native touch scroll

	

All three demo cards in normal vertical flow




05. Signature type wipe

	

Horeca: giant word becomes colour field → “SEE IT. THEN DECIDE.” transforms into vermilion transition

	

Sticky wrapper 155svh, child 100svh; text scale 1→3, scroll top top to bottom bottom; scrub 0.3; 55svh hold

	

Wrapper 140svh, text 1→2.2; 40svh hold; CSS sticky

	

Static orange separator and readable phrase




06. Packages

	

PX PUSH: package reveal → Three transparent packages with sticky active-plan rail

	

Left rail sticky top:104px, rows 112 px; active row scaleX:1.035/colour switch 280 ms; corresponding details cross 55% viewport; no extra scroll hold

	

All three prices and inclusions visible in stacked cards; active-card border/background transition 280 ms; no pin

	

All packages static and fully readable




07. Four-step process

	

1820 statement-line rhythm + Horeca workflow clarity → Actual SiteBlitz steps

	

Active step changes when it enters 70% viewport; line scaleX:0→1, 350 ms power2.out; no pin

	

Vertical steps; active connecting line 250 ms; no pin

	

Static numbered steps




08. Concept promise

	

Horeca: scattered letters assemble → “SEE IT BEFORE YOU PAY” with visible qualified-buyer terms

	

Start top 80%, end top 32%; characters translate up to ±50px vertically/±24px horizontally, rotate ±7deg to zero; scrub 0.35; no pin

	

Offsets ±24px/±12px, rotation ±4deg; scrub 0.3; no pin

	

Fully assembled text and qualifier




09. FAQs

	

Original SiteBlitz conversion requirement, not an award-site imitation → Honest terms, payments and exclusions

	

Native <details>; user-triggered, no scroll animation; hold 0

	

Same structure, no additional effects

	

Instant native disclosure




10. WhatsApp close

	

Horeca: dramatic contact close + Telha Clarke contact restraint → Final “LET'S BUILD YOUR WEBSITE.”

	

Ground changes ivory→ink over 350 ms when section reaches 60%; main CTA static; hold 0

	

Static heading and large WhatsApp CTA; no pin

	

Static heading and CTA

Persistent elements and implementation invariants

The following apply to every scene, not only the section where they first appear.

Component

	

Final behaviour




WhatsApp pill

	

Identical visible label: Chat on WhatsApp. Prefilled enquiry message changes contextually by section; destination remains the verified SiteBlitz contact.




Accessibility

	

WCAG 2.2 AA. Readable semantic HTML underneath all effects. No information solely available through motion.




Content integrity

	

Three examples remain explicitly labelled fictional concept demos; no invented testimonials, results, customers or business photographs.




Motion architecture

	

Extend the existing data-anim registry in Motion.tsx; preserve Deferred/ExperienceLayer and the server-component-first approach.




Scroll engines

	

Desktop eligible pointer: Lenis 0.1. Touch: native. Reduced motion: native with scroll effects removed.




Performance gates

	

Mobile initial transfer ≤500 KB; initial compressed JS ≤180 KB; deferred motion JS ≤55 KB; zero WebGL.




Core Web Vitals

	

Real-user p75 LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1.




Hero requirements

	

Headline, price, offer terms, first WhatsApp action and image frame are present without requiring GSAP to initialise.




Verification

	

npm test, npm run build, screenshot QA at 320/390/1440 px, reduced-motion capture, live-demo link checks, Android scroll tests and production performance measurements.

Final implementation priority

The logical build order is:

Replace the demo-image placeholders with licensed visual assets, capture real concept screenshots and build the hero.

Establish Antonio/DM Sans and the final colour tokens, preserving the admin's independent dark theme.

Implement the mobile-compatible hero, giant price, demo stack and type wipe.

Build the pricing rail and truthful conversion content.

Add the lightweight statement, process, promise and final-contact scenes.

Integrate desktop-only Lenis, reduced motion, responsive fallbacks and run the full verification suite.

These are implementation priorities, not separate design concepts to be debated again.

Points still open

The A–G design decisions are resolved at recommendation level. The remaining items are approvals or verification gates:

Owner approval: Final hero headline and the proposed showroom-photography direction.

Commercial approval: Confirmation of the ₹7,999 and ₹17,999 package prices and the exact terms for qualifying for a free concept.

Assets: A licensed hero photograph and completed, placeholder-free screenshots of all three concept demos.

Mobile QA: Actual captures and interaction tests at 320 px and 390 px, particularly sticky-card accessibility, type-wipe transitions and the fixed WhatsApp pill.

Performance QA: Measured JavaScript/asset weights and real-device scroll smoothness. Animation effects must be simplified if the agreed performance gates fail.

Final recommendation to Claude Code: Proceed with the Horeca-derived architecture, Antonio 600, vermilion/ivory identity, two major sticky scenes, mobile-preserved motion and PX PUSH-inspired pricing. Do not introduce further visual references unless implementation testing reveals a specific design problem.
