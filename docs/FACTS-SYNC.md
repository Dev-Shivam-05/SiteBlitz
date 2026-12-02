# FACTS-SYNC — what Sitara says vs what the website shows

Goal (owner, 2026-12-02): every fact Sitara (`bots/sitara`) tells a customer must equal what the website UI shows, and the
other way round. Rule: one shared value that both sides import wherever the code allows (`src/lib/offer.ts`,
`src/lib/clientWork.ts`); where it cannot be shared, `tests/facts-sync.test.ts` fails when the two drift.

Why Sitara can import `offer.ts` / `clientWork.ts` but not `site.ts`: Sitara runs on plain Node (type stripping), which
needs explicit file extensions. `site.ts` imports `./offer` without one, so Sitara cannot load it. `clientWork.ts` has no
imports on purpose.

Status key: **shared** = both read one value · **fixed** = was typed twice or differed, now shared/equal · **guarded** =
cannot be shared, the test catches drift · **equal** = same meaning, typed on both sides, not worth a constant · **open** =
the two differ and the owner must decide which is true.

Line numbers are as of branch `feat/sscar-facts`.

| # | Fact | Sitara says | UI says | Source (file:line) | Status |
|---|---|---|---|---|---|
| 1 | Launch price | {LAUNCH_PRICE} ₹7,999 | ₹7,999 (home, pricing, FAQ, JSON-LD) | offer.ts:30 → brain.mjs:56 | shared |
| 2 | Business price | {BUSINESS_PRICE} ₹17,999 | ₹17,999 | offer.ts:50 | shared |
| 3 | Advance + balance | ₹4,000 + ₹3,999 / ₹9,000 + ₹8,999 | same | offer.ts:33, 53 | shared |
| 4 | Delivery | 2 / 7 working days after ready-to-build | same | offer.ts:34, 54 | shared |
| 5 | First design preview (Launch) | within 2 working days after their details | same (Launch includes) | offer.ts:40 | shared |
| 6 | Page counts | buttons "1 page" / "3 pages" were typed in sitara.mjs | "1 page" / "3 pages" | offer.ts:31, 51 → sitara.mjs:402 (`PAGES_OF`) | **fixed** (sales-sop.md "ek page / teen pages" is guarded) |
| 7 | Revision rounds | one consolidated revision round | refunds said "revision rounds", terms "the stated revision rounds" | offer.ts:226 `REVISION_ROUNDS` → refunds/page.tsx:23, terms/page.tsx:38 | **fixed** |
| 8 | Refund before the build starts | advance back in full within {REFUND_DAYS}, typed "7" in brain.mjs | "within 7 working days", typed in refunds page | offer.ts:220 `REFUND_WORKING_DAYS` → brain.mjs:68, refunds/page.tsx:18, 34 | **fixed** |
| 9 | Defects fixed free after launch | not known (would have said "I'll check") | 30 days (refunds, terms), typed | offer.ts:223 `DEFECT_FIX_DAYS` → brain.mjs:69, 222; refunds/page.tsx:29; terms/page.tsx:43 | **fixed** |
| 10 | Custom work list | apps, WhatsApp/Telegram bots, automation, shops, custom software (typed) | not mentioned anywhere | offer.ts:229 `CUSTOM_BUILDS` → brain.mjs:219, site.ts:159 (FAQ "Do you build online stores…") | **fixed** |
| 11 | Past work | "no client reviews to show yet; offer the demo" | /work: "nothing here is a client project" | clientWork.ts → brain.mjs:71 `{CLIENT_WORK_LINK}`, :221 FACTS, :305 rule; sales-sop.md:91; /work, home `ClientWork`, ItemList, FAQ site.ts:96, 155; llms.txt | **fixed** (SS Rentals on both) |
| 12 | Terms example timeline | 2 working days (Launch) | terms: "(e.g. 48 hours)" | terms/page.tsx:22 reads `launchPkg.delivery` | **fixed** |
| 13 | Demo link | {DEMO_LINK} = siteblitz.vercel.app/demo/salon, "a sample salon" | /demo/salon is the fictional "Rose & Comb" salon | brain.mjs:72; demos.ts:55 | guarded (host = SITE.url, slug exists, "fictional salon") |
| 14 | Refund policy link | {REFUNDS_LINK} = siteblitz.vercel.app/refunds | /refunds | brain.mjs:73; pages.ts `refunds` | guarded |
| 15 | Special price / extra page | ₹6,999 / ₹15,999 floor (3rd pushback); ₹2,500 per extra page | not shown (chat only, by design) | offer.ts:113-114 | shared |
| 16 | Prices outside India | US$ tiers A/B/C | not shown; terms say "INR or USD"; lead form has US$ budget bands | offer.ts:150; terms/page.tsx:27; LeadForm.tsx:25 | equal (chat only by design) |
| 17 | Not included | the 8 exclusions | same list (pricing, home shows 5, FAQ 6) | offer.ts:99 | shared |
| 18 | Ready-to-build | the 5 conditions | same | offer.ts:238 | shared |
| 19 | Location | "small website studio based in Gujarat, India" | "Gujarat-based · serving businesses across India" | brain.mjs:205; site.ts:22 | equal |
| 20 | GST | not GST-registered, no GST added, no GST invoice | "no GST added" | brain.mjs:224; Home.tsx, pricing, FAQ (typed ~10 places) | equal |
| 21 | Google | basics set up + Search Console; no ranking promise | same | brain.mjs:226; site.ts:76-77 | equal |
| 22 | Ownership / monthly fee | one-time fee; domain + hosting separate, in writing | same | brain.mjs:218; site.ts:80-85 | equal |
| 23 | Payment method, India | UPI only (chat + order card) | not stated on the site | brain.mjs:217; cards.mjs:171 (`safeLine`) | equal (site silent, no conflict) |
| 24 | Free preview | instant preview of their homepage in the chat, no weekly cap | free homepage concept, 3 a week | brain.mjs (FACTS "Free preview"); offer.ts:96 | equal (two different things; both true) |
| 25 | Contact | Sitara lives in the chat; gives no phone | WhatsApp +91 82000 42940 | site.ts:14 | equal (n/a) |
| 26 | Refund if no design direction is liked | not stated; rule says never promise "only if you are satisfied" | refunds: "If we can't land a direction you like after the included revision round, you may cancel and receive a full refund of the advance" | refunds/page.tsx:21-24; brain.mjs (rules) | **open: owner decides** whether this refund clause stays on the site (then Sitara states it) or goes |
| 27 | When the advance is paid | the advance starts the work; the designers' "Design direction" stage comes after it (order stages) | pricing: "₹4,000 after you approve the design direction, scope and agreement" | pricing/page.tsx:178; cards.mjs:168-177 | **open: owner decides** the wording (true only if "design direction" means the free preview/concept before payment) |
| 28 | International payment method | chat text: "secure payment link / PayPal invoice (card or PayPal)"; order card: was "Pay only by UPI" on US$ orders too, now names no method ("Pay only through the payment details SiteBlitz sends in this chat") | not stated (terms only say prices are "in INR or USD") | brain.mjs:216; sitara.mjs:492, 537-539; cards.mjs:171 (`safeLine`); terms/page.tsx:27 | **card fixed**; method itself: **not stated - owner to decide** (then the site states it and Sitara's chat text matches) |

**Summary:** 28 facts checked. 10 differed or were typed on both sides (rows 6-12, 26-28): **8 fixed** (row 28: the order
card), **3 open** for the owner (rows 26, 27: money policy; row 28: which international payment method to state). 2
links that cannot be shared (rows 13-14) are now guarded by the test.

## Not Sitara vs website, noticed on the way (left as they are)
- (Fixed 2026-12-02, row 28) `bots/sitara/cards.mjs`: the order card said "Pay only by UPI" on US$ orders too; now only
  rupee orders name UPI. Test: `tests/sitara-brain.test.ts` "order card payment line".
- `/website-in-48-hours` treats "48 hours" and "2 working days" as the same thing (SEO landing page; wording only).
- "No GST added" is typed in about 10 UI places; a constant would be tidier but they all agree today.

## How the test guards it
`tests/facts-sync.test.ts` (9 tests): Sitara's refund/defect/day tokens equal the offer.ts values; the refunds and terms
pages type no day count by hand; every fixed package and Sitara say one revision round; Sitara's package buttons read
`PAGES_OF` and the SOP's "ek page / teen pages" is still right; every `CUSTOM_BUILDS` item is in Sitara's FACTS and the FAQ;
the demo and refund links hit this site's real pages; Sitara's past-work link, client name and summary come from
`clientWork.ts`, the old "no client work" line cannot come back, and /work, home and the FAQ show the same project; a
client fact carries no result (leads, bookings, revenue, reviews) and the summary Sitara quotes has no digits (her reply
check rejects numbers that are not tokens).

## Verification run (2026-12-02)
- `npm run build`: exit 0. `npm run typecheck`: clean.
- vitest: facts-sync 9/9, offer 15/15, seo 83/83, sitara-brain 59/59 (incl. the order-card payment line), sitara-pricing 11/11. Full suite: 20 files pass
  (418 tests, 35 skipped), 1 fails to start (`tests/outreach-db.test.ts`: `spawn EFTYPE`, Windows Application Control blocks the cached mongod;
  unrelated, as noted in CLAUDE.md).
- Rendered (`next start -p 3100`): /work JSON-LD ItemList position 1 = SS Rentals; llms.txt work line lists it; sitemap
  /work lastmod 2026-12-02; refunds shows "7 working days" / "30 days" / "revision round"; terms shows "2 working days
  for Launch". `shoot.mjs` on /, /work, /refunds, /terms, /faq at 390 + 1440: no horizontal overflow, no console errors.
- Sitara (offline lab, same `reply()` as the bot, qwen, no Telegram): "aapne pehle kya kaam kiya hai?" and "show me your
  past work" both answer with SS Rentals and its live link, 0 check issues.
