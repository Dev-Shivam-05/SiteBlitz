# Review - autonomous website-selling funnel - 2026-11-28 - 2 rounds - prompt: autonomous-website-factory-sales-partner

Prompt: `~/.claude-os/prompts/debate/autonomous-website-factory-sales-partner.md` (new, written from the founder's words of
2026-11-28 and saved to the library). Context sent in round 1: `topic.md`, `claude-position.md`, `src/lib/offer.ts`
(20,035 bytes, nothing truncated). Not sent: `CLAUDE.md`, `README.md`, `docs/PHASES.md` (developer rules, not relevant to a
sales decision; the relevant state is summarised in `claude-position.md`). No secrets, no business names, emails or phone
numbers. Stop reason: after round 2 every point is agreed or has a stated reason; what remains open needs a real test.

Nothing was sent to any business, bought, deployed or changed outside this folder.

**Update 2026-11-30:** the founder approved the SF1 review points with "sab theek" (ad first touch capped at Rs 2,000,
manual answers for 7 days, salons in Ahmedabad / Surat / Vadodara / Rajkot / Navsari, Rs 7,999 with Rs 4,000 advance, no
new template before the first paid order) - D20 approved. Row 2's "free entry window up to 7 days" conflicts with vendor
docs that say 72 hours; budget at 72 h until a Meta invoice settles it (see
`docs/debate/2026-11-30-whatsapp-sales-bot-design/RESULT.md` row 23). The WhatsApp bot of step 3 is now designed in that
folder.

## Decision table

| # | Point | Proposed by | Evidence (file / round) | Claude's verdict | Status |
|---|---|---|---|---|---|
| 1 | A promotional SMS with a link is not the first touch (owners treat unknown SMS links as fraud) | Founder, Claude R1, ChatGPT R1 | `topic.md`; `01_chatgpt.md` s1; no India click-rate study exists (research pass 4) | agreed | closed |
| 2 | First touch = click-to-WhatsApp ad: the owner writes first, sends shop name and city, gets a preview image first and the link second | Claude R1, ChatGPT R1 | Meta pricing page: free entry window up to 7 days (read 2026-11-28) | agreed | closed |
| 3 | The dataset's job in the chat: find the business, confirm identity with a short list when the match is ambiguous, never guess; "no website" must be checked before it is said | ChatGPT R1 | `claude-position.md` s B (the flag is a missing field) | agreed | closed |
| 4 | Step 1 is a 7-day manual test, not a build: one ad, cap Rs 2,000, salons in Gujarat, existing `/demo/salon` and `/s/` preview pages, founder answers on the WhatsApp Business app; pass = one verified paid deposit; no engine, bot or new template before that | Claude R1, ChatGPT R1-R2 | `/demo/salon`, `/demo/coaching`, `/pricing` return 200 on production (curl, 2026-11-28) | agreed | closed - founder go needed |
| 5 | The test uses the existing offer unchanged: Launch Rs 7,999, Rs 4,000 + Rs 3,999 | ChatGPT R1 | `src/lib/offer.ts:27-34` | agreed | closed |
| 6 | After a first paid order, test Rs 999 booking -> owner's real photos and details -> preview rebuilt (1 hour budget) -> owner approves -> Rs 7,000 before go-live; domain bought only after full payment; written terms for the Rs 999 | Claude R2, ChatGPT R2 (changed position) | `02_chatgpt.md` B; drop rule: under 40 % of the first 20 bookings pay the balance | agreed | closed - changes `offer.ts`, founder approval needed |
| 7 | Agencies-first is withdrawn as the practical primary route: no agency list, message or reply exists in either repo since 2026-11-12 | Claude R2, ChatGPT R2 | repo check 2026-11-28 | agreed | closed (the 2 Dec gate stays the founders' call) |
| 8 | Second channel, only after the ad test passes: DLT promotional SMS with NO link and fixed text ("... WhatsApp par SITE bhejein: number"), sent to filtered dataset rows; drop if under 5 qualified chats per 1,000 delivered | Claude R2, ChatGPT R2 | TRAI second amendment 2025 cl. (au) (read 2026-11-28); about Rs 0.25 per SMS (secondary) | agreed | closed |
| 9 | The SMS must not assume the business name can be a variable in a promotional template; fixed text is the default, a name variable only if the DLT provider approves | ChatGPT R2 | ChatGPT cites "TRAI November 2026 consolidated regulations" - **not opened by Claude** | agreed as the safe default; the claim itself is unverified | open: confirmed at DLT template registration |
| 10 | The sender's WhatsApp number often differs from the number in the dataset: the bot tries the match and asks name + city when unsure | ChatGPT R2 | 17 % of India phone rows have no country code; one business often lists several numbers (lead-generator audit) | agreed | closed |
| 11 | Bigger orders inside the consumer route: coaching institutes (multi-batch, privately owned), Rs 29,999 "admissions website" - up to 5 pages, courses / batches / faculty, course-wise enquiry buttons, admissions form, enquiries into a Google Sheet, staff email alerts, one handover session; sold as a written custom quote, not a new package; drop after 50 qualified owner chats with no deposit | ChatGPT R2 | pool: 39,184 school / coaching rows in India, 2,623 in Gujarat (count 2026-11-28); price is ChatGPT's estimate | agreed as the second experiment, not before the first paid order | closed |
| 12 | Templates: zero new template days before the first paid order; at most one day checking the existing demo on phones. What sells is the owner's own name, services, map, timings and a working WhatsApp button | ChatGPT R2 | the car-rental site needed three rejections (`E:\Temp\SSCarRentals\docs\DECISIONS.md`) | agreed for the test. The founder's "extraordinary" templates move to step 2 with his 8/10 gate; they are not dropped | closed |
| 13 | Bot scope after validation: routine steps automated (find business, preview, price, FAQ, collect details, payment link, status); human for custom quotes, domain ownership, final QA; the bot says it is automated and offers a person | ChatGPT R1 | Meta policy: escalation path required (read 2026-11-28) | agreed | closed |
| 14 | Capacity: 2 people x 6 h x 22 days = 264 delivery hours a month; safe start 10-15 standard sites a month; 250 orders a month is not reachable by two people | ChatGPT R1 | arithmetic; hours per site unmeasured | agreed | closed |
| 15 | Negative replies are stored with a reason; no automatic re-contact on WhatsApp without opt-in; opt-outs are permanent | ChatGPT R1, Claude | WhatsApp Business policy 2026-09-23 | agreed | closed |
| 16 | Scale order: Gujarat salons -> more Gujarat cities -> other Indian cities in the same vertical -> second vertical -> abroad last; scale under Rs 1,500 ad cost per paid order, investigate above Rs 2,000 | ChatGPT R1 | thresholds are proposals, not benchmarks | agreed | closed |
| 17 | Abroad by lawful cold email (US 182,543 / UK 30,012 / AU 19,347 / CA 15,198 no-website local-service rows with an email): later, after a repeatable paid offer in India | Claude R1, ChatGPT R1 | counts 2026-11-28 | agreed | closed |
| 18 | Cost per chat Rs 40 / 80 / 120 and 2-8 % chat-to-paid are planning scenarios | ChatGPT R1 | "median Rs 84 per chat, six accounts, 27 Nov 2026" - **not opened by Claude** | kept as estimates only | open: the test measures it |

## Recommended next steps (not started - waiting for your go)

1. **7-day test (founder + one session):** check `/demo/salon` and the `/s/` preview flow on a real phone; record a 10-15 second
   screen capture of the salon demo; write the ad text and the WhatsApp reply scripts; founder creates the ad (cap Rs 2,000,
   salons, Gujarat cities) and answers chats by hand; log every chat, objection and payment in one sheet.
2. **If a deposit is paid:** deliver that site by hand, measure the hours, then start the engine (dynamic preview from a
   dataset row + templates) and the Rs 999 booking test.
3. **Then:** WhatsApp bot (Cloud API) for the routine steps; DLT registration and the no-link SMS test on 1,000 businesses.
4. **Then:** coaching institutes at Rs 29,999 as a written quote; more cities; abroad last.
5. **Templates at "extraordinary" level:** start in step 2, one family at a time, references first, ship at the founder's 8/10.

## Points still open

- Will a salon owner pay a deposit after seeing the preview (the test answers this).
- Hours and third-party cost per Rs 7,999 site (measured on the first delivery).
- Whether the DLT provider accepts the SMS wording, and the real all-in SMS cost.
- Whether Rs 999 bookings turn into Rs 7,000 balances.
- Whether coaching owners pay Rs 29,999.
- Refund wording for the Rs 999 booking against the existing `/refunds` page.
- Whether owners need a human voice before paying.
