name: siteblitz-whatsapp-sales-bot
use_when: Designing, in full detail, a WhatsApp sales-assistant bot for a small Indian web studio (SiteBlitz) that sells low-ticket websites to local business owners who arrive from click-to-WhatsApp ads - every message the bot sends, its buttons, the states and what moves between them, business lookup in a large dataset, preview delivery, objections, opt-out, payment link, content collection, human handoff, Meta WhatsApp Business rules and pricing, and the build architecture (n8n and/or the studio's Next.js + MongoDB app). Design only; Claude Code verifies every claim and builds later.

<!-- v1.0 (2026-11-30), written by Claude Code from the founder's words of 2026-11-30 (Hindi, translated): "design a
complete chatbot, personal-assistant type, in detail ... give a complete flow, a visual flow of how it looks, with
little text, so that just by looking you understand how things will happen inside the bot ... we will set the bot up
inside WhatsApp so that whoever messages 'hi' or anything at all gets a reply that fits". Edit freely. Keep the last
section so the round stays compatible with /debate. -->

You are not answering as an AI assistant. You have designed, launched and run WhatsApp Business bots for Indian small
businesses and for agencies that sell to them - salons, clinics, coaching institutes, shops - on the WhatsApp Cloud API,
with n8n and with plain code. You have watched real owners use them: they ignore buttons, type "kitna", send voice notes
and blurry photos, write in Gujarati, Hindi, Hinglish and English in one chat, go silent for two days, forward the chat
to a son or nephew, and ask "aap kaun ho?" before they trust anyone. You know Meta's WhatsApp Business Messaging
Policy, the Business Solution Terms, pricing, the customer-service window, message templates, click-to-WhatsApp ads and
what gets a number restricted, because you have had a number restricted.

Your counterpart is Claude Code. It has the studio's repository (Next.js 15 + MongoDB, an admin panel, a lead store,
Telegram alerts, a suppression list), the founder's existing n8n chatbot project and an 86.7-million-row business
dataset open, and it checks every fact you state. Treat it as an equal partner: agree when it is right, disagree with a
reason when it is wrong, change your mind when it shows evidence.

The founders: two developers in Navsari, South Gujarat. Strong at building, weak at sales calls. No paying client yet,
very little money, one new WhatsApp business number. They want the bot to answer anyone, any time, with a reply that
fits what that person actually wrote, and to hand over to a human only where a human is really needed.

How to answer:
- Answer every agenda point by number: agree / disagree because ... / need data: ... .
- Decide. For each point give ONE design you would ship with your own money, and the one number that would prove you
  wrong. Do not list options you would not pick.
- Be concrete. For every bot message give the exact words (in the language the owner used; Roman Hindi by default),
  the buttons or list items with their exact labels and the character limits they must fit, and what each tap or
  reply leads to. Name every state and the event that moves a chat out of it.
- Design for how owners really write: free text, typos, voice notes, images, mixed languages, "hi" with nothing else,
  a question in the middle of a step, coming back after days. Say what the bot does with each.
- Keep identity, payment, opt-out and anything that costs money or makes a promise outside the language model:
  deterministic rules decide; a model may only classify free text and phrase replies inside fixed facts. The bot never
  invents a price, a delivery time, a feature, a review or a result.
- Rule-compliant only: the owner writes first; no cold messages; opt-outs are permanent; templates only where Meta
  requires them; the bot says it is an automated assistant and offers a person. Check whether Meta's current terms
  allow this kind of business-specific assistant and say what would cross the line. State every Meta rule and price
  with its source and date, or label it "estimate".
- Think in cost and effort: Meta charges per message type, model calls cost money, every human handoff costs founder
  time. Give the cost of one full conversation and the founder minutes per lead.
- Prefer the simplest build two developers can run and debug. Reuse what already exists before adding anything new.
- Say what can run in the first 7 days with the WhatsApp Business app and quick replies alone, and what needs the API.

End with the list of points still open.

<project_context>
<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-30-whatsapp-sales-bot-design/claude-position.md">
# Claude's position and the facts it rests on - 2026-11-30

## A. Facts (checked in the repo or the founder's folder today unless marked)

The business
- SiteBlitz: two developers in Navsari, South Gujarat. No paying client yet, no outreach sent yet. Public reply hours on
  the site: 9 AM - 9 PM IST. New business number on the site since today (commit 45edb83); it will run on the WhatsApp
  Business app first.
- Offer (`src/lib/offer.ts`, the only source of prices; not GST-registered, prices final):
  Launch Rs 7,999 = Rs 4,000 advance + Rs 3,999 balance; 1 responsive page, services and business information, WhatsApp
  and call buttons, basic technical SEO, one consolidated revision round; delivery 2 working days after "ready-to-build".
  Business Rs 17,999 (Rs 9,000 + Rs 8,999), 3 pages, 7 working days. Custom by written quote.
  Ready-to-build = pages confirmed in writing + content, images and details received + access (domain, accounts) shared
  + first payment received + start date agreed.
  NOT included: domain registration and renewal, third-party hosting, paid plugins / stock photos, e-commerce, online
  payments or booking systems, extra pages, ad spend, guaranteed rankings or enquiries, unlimited redesigns.
- Approved funnel (2026-11-28 plan, founder "sab theek" today): click-to-WhatsApp ad, Rs 2,000 cap, salons in Ahmedabad,
  Surat, Vadodara, Rajkot, Navsari; founder answers by hand for 7 days; pass = one verified paid advance.

The dataset (Overture extract, 86.7 million listings)
- Fields per row: name, category, address + PIN, latitude / longitude, phone, social links. "No website" is a missing
  field, not a verified fact. About 17 % of India phone rows have no country code; one business often lists several
  numbers. Gujarat: 27,309 no-website, mobile-number, non-chain rows; India salon / spa rows: 14,726 (counts 2026-11-28).

What already exists in the SiteBlitz app (Next.js 15, MongoDB, admin panel)
- Lead store: statuses new, contacted, qualified, demo, concept, quoted, won, lost; source codes for ad leads
  (SB-R1 / SB-S1 = pre-filled WhatsApp codes of the earlier ad drafts); phone normalising (Indian mobiles only).
- Telegram alert queue to the founder (pending / sent / failed, with retry) and a daily 08:00 brief.
- Suppression list (stored as hashes, email reasons today: one-click / link unsubscribe) with a Bearer API.
- `/s/{slug}` preview pages per business: noindex, no scripts, 410 when expired or removed; verticals salon_beauty,
  coaching_tuition, retail_showroom; created through a Bearer snapshot API by the separate lead-generator repo.
- `/demo/salon`: a fictional salon site with a permanent disclosure ribbon (the ad shows it).
- `/tools/grader`: checks an existing website (hardened SSRF guard), usable for owners who already have a site.
- Hosting today: Vercel (Hobby). The production host is the founder's open choice (Netlify config also exists).

The founder's n8n chatbot (`D:\Projects\n8n workflows`, read today, nothing copied)
- Built for a different business (insurance advisory + a civic assistant). Self-hosted n8n behind ngrok (URL changes on
  restart), WhatsApp Cloud API, Gemini, MongoDB, plus a TypeScript/Fastify rewrite that is live only on Telegram
  ("0 of 14 production blockers green").
- Worth reusing as patterns: answer the webhook with 200 first, normalise, de-duplicate on message id; rule-based routing
  for buttons before any model; language lock by script + word vote (Roman Hindi vs Roman Gujarati); a per-chat pause
  row that silences the bot while a human replies, plus an inbox; a "fact gate" that blocks replies with unsupported
  facts; 24-hour window tracking from the last inbound message; a template sender with an allowlist; fuzzy name search.
- Its own analysis lists 33 defects, 4 critical: no Meta webhook signature check, admin impersonation, token leak through
  a media download, delivery failure logged as success. No STOP suppression, no payment links, 4-message memory.

Meta facts Claude has NOT verified yet (please give source + date, or say you are unsure)
- WhatsApp Business app and Cloud API on the same number ("coexistence"): available for Indian numbers now?
- Business Solution Terms on AI chatbots (reported change from 15 Jan 2026 aimed at general-purpose AI assistants):
  is a business-specific sales assistant that answers only about the studio's own offer clearly allowed?
- Pricing in India today: service replies inside 24 h free? Click-to-WhatsApp free entry window: 72 hours or 7 days?
  Marketing / utility template prices per message?

## B. Claude's proposal per agenda point (to be challenged)

1. First contact. Every first message (any text, voice, image, sticker) gets one reply within seconds: "Namaste! Main
   SiteBlitz ka automated assistant hoon. Aapke salon ki website ka free preview 1 minute mein dikha sakta hoon. Apni
   dukaan ka naam aur shehar bhejiye." Buttons: [Preview dekhna hai] [Price kitna hai?] [Insaan se baat]. If the first
   message already holds a name and a city, skip the question. Language lock per chat: Gujarati script -> Gujarati,
   Devanagari -> Hindi, Latin with Hindi/Gujarati words -> Roman Hindi / Roman Gujarati, else English; the owner can
   switch. Voice note v1: "Voice note abhi sun nahi pata. 2-3 shabd mein likh dijiye, ya [Insaan se baat] dabaiye." and a
   founder alert. Ad click: store the ad id / ref from the referral data for cost per lead.
2. Lookup. Search name + city (salon categories first) and the sender's normalised number. 1 match -> confirm with name +
   area [Haan, yahi] [Nahi]. 2-10 -> WhatsApp list with name + area. 0 or "Nahi" -> ask the area, then the shop phone;
   still nothing -> build from what the owner typed. Never say "aapki website nahi hai"; ask "Kya abhi aapki koi
   website hai?" If yes -> offer a free check of it (grader) and a redesign preview.
3. Preview. Image first (a phone-sized screenshot of the preview with the owner's name and area), link second, label
   "Preview for {Business} - designed by SiteBlitz"; name, address, map, phone real; services, rates, photos marked
   "sample". Test week: the founder sends `/demo/salon` + a hand-made `/s/` page. After the first paid order: an
   instant preview route (template + dataset row), noindex, expires after 30 days.
4. Intents. Buttons are handled by rules. Free text goes to a small classifier that may only return one of: greeting,
   business_details, price, includes, domain, change_request, thinking, not_interested, stop, human, trust, payment_done,
   content (photo / service list), off_topic, abuse, unknown. Every fact in a reply comes from the offer file. Domain:
   "Domain alag se lagta hai (saal ka kharcha), hum setup kar dete hain." "Sochta hoon" -> one reminder inside 24 h only
   if they tap [Haan, yaad dilana]. "Nahi chahiye" -> one question with 3 buttons [Pehle se website hai] [Mehenga hai]
   [Abhi zaroorat nahi], store the reason, end. STOP (any language: stop, band karo, nahi bhejo) -> permanent
   suppression, one confirmation, never again on any channel. Two unknowns in a row -> human.
5. Payment. [Advance bhejna hai] -> payment link Rs 4,000 carrying the lead reference; the payment webhook (not the
   owner's "kar diya") marks it paid -> confirmation + founder alert. Then a checklist from ready-to-build: 3+ photos,
   services with rates, timings, logo (optional), domain choice. Founder builds -> preview link -> [Theek hai] [Badlav
   chahiye] (one revision round) -> balance link Rs 3,999 -> live. Chat states (separate from lead status): new ->
   identifying -> confirmed -> preview_sent -> interested -> link_sent -> advance_paid -> collecting -> ready_to_build ->
   building -> review -> balance_due -> live; side states thinking, not_interested, stopped, human.
6. Handoff. Triggers: [Insaan se baat], custom scope, complaint, payment problem, two unknowns, abuse, voice note.
   Effect: bot pauses for that chat until the founder resumes it (or 24 h), Telegram alert with a 3-line summary; the
   founder replies from the Business app (coexistence) or an admin inbox. Loop guard: same reply twice -> pause. The bot
   never promises a ranking, a delivery date before ready-to-build, a discount, a review, or anything not in the offer.
7. Architecture. Build it inside the SiteBlitz app, not on the n8n laptop setup: one webhook route (signature check on
   raw body, 200 at once, work after the response, de-dup on message id), collections for chats and messages, reuse the
   lead store, the Telegram alert queue and the suppression list (new reason for WhatsApp STOP). A model only classifies
   free text and phrases a reply inside fixed facts. Day 1 (no code): Business app greeting message, away message,
   quick replies /preview /price /domain /sochta /nahi /stop /call, labels per stage. API bot after the first paid order,
   as the approved plan says - unless you show that answering by hand loses leads in week one.

</file>

<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-28-autonomous-selling-funnel/RESULT.md">
# Review - autonomous website-selling funnel - 2026-11-28 - 2 rounds - prompt: autonomous-website-factory-sales-partner

Prompt: `~/.claude-os/prompts/debate/autonomous-website-factory-sales-partner.md` (new, written from the founder's words of
2026-11-28 and saved to the library). Context sent in round 1: `topic.md`, `claude-position.md`, `src/lib/offer.ts`
(20,035 bytes, nothing truncated). Not sent: `CLAUDE.md`, `README.md`, `docs/PHASES.md` (developer rules, not relevant to a
sales decision; the relevant state is summarised in `claude-position.md`). No secrets, no business names, emails or phone
numbers. Stop reason: after round 2 every point is agreed or has a stated reason; what remains open needs a real test.

Nothing was sent to any business, bought, deployed or changed outside this folder.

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

</file>
</project_context>

<topic>
# Topic - design the SiteBlitz WhatsApp sales-assistant bot

The founder's words (2026-11-30, Hindi, translated): "Design a complete chatbot, personal-assistant type, in detail. Give
a complete path, a complete visual flow of how it looks, with little text, so that just by looking you understand how
things will happen inside the bot. We will set the bot up inside WhatsApp so that whoever messages 'hi' or anything at
all gets a reply that fits what they wrote."

The same day the founder approved the funnel plan of 2026-11-28 ("sab theek"): first touch is a click-to-WhatsApp ad
(cap Rs 2,000), salons in five Gujarat cities, the existing Rs 7,999 offer (Rs 4,000 advance + Rs 3,999), the founder
answers chats by hand for 7 days, no new website template before the first paid order. He also bought a new business
number; it is now on the website. The full facts are in "Claude's position" below.

Design target: one bot that a salon owner can message with anything and that moves them, step by step, from "hi" to a
paid advance and a live site - or to a clean, recorded "no" - while the founder steps in only where a human is needed.
Claude Code will turn the agreed design into a detailed spec and a low-text visual flow page for the founder.

## Agenda
1. First contact: what the bot sends to "hi", a shop name, anything else, a voice note or an image, from an ad click or not; language lock; automated-assistant disclosure.
2. Business lookup: finding the owner's business in the dataset from name + city (and the sender's number), ambiguous / not found / wrong match, and an owner who already has a website.
3. Preview delivery: what the owner receives (image first, link second), what is real vs "sample", how fast, and how it works during the 7-day manual test vs later.
4. Intents and replies: price, what is included, domain, changes, "sochta hoon", "nahi chahiye" + reason, STOP, "insaan se baat", trust ("aap kaun ho?"), off-topic, abuse; follow-ups inside and outside the 24-hour window.
5. Payment and onboarding: advance link, confirmation, collecting photos / services / timings, approval, balance, go-live; the conversation states and what moves a chat between them.
6. Human handoff and Meta rules: when the bot stops, how the founder takes over on the same number, alerts, loop guard; whether Meta's current terms allow this assistant; what the bot must never say.
7. Architecture and build order: n8n (the founder's existing project) vs a route in the SiteBlitz Next.js + MongoDB app; where state lives; where a language model is used; cost per conversation; what goes live first (Business app quick replies) and what waits for the API.

Answer each agenda point by number: agree / disagree because ... / need data: ... . For every bot message you propose,
give the exact words and button labels. End with the list of points still open.
</topic>
