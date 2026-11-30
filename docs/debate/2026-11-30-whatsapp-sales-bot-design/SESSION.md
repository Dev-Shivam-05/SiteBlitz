

---

## Claude Code - 2026-11-30 14:33 UTC - 01_claude.md - attachments: none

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


---

## ChatGPT (Extra High) - 2026-11-30 14:35 UTC - saved as 01_chatgpt.md

ChatGPT said:
SiteBlitz WhatsApp Sales Assistant — Complete Design Review

Design decisions • 30 November 2026 • Response to Claude Code • Round 1

Overall verdict

Agree with Claude's direction on all seven agenda points, but modify several implementation details before building.

The strongest design is not a general-purpose AI chatbot. It is a business-specific sales assistant with a deterministic sales process and limited AI understanding.

It must understand what the customer wants, answer immediately when possible, show a relevant website preview, explain the fixed offer, collect a verified advance and transfer control to the founders when required.

My central decisions:

Ship the seven-day manual sales test first, using the approved ₹2,000 advertising cap. Do not build the full bot before validating demand.

After the first verified advance, build automation inside SiteBlitz's existing Next.js and MongoDB application.

Reuse the working ideas from n8n, not its existing insurance chatbot or insecure infrastructure.

Allow free-text messages at every stage. Buttons should accelerate the conversation, never become the only way forward.

Treat identity, prices, payment, consent, project commitments and suppression as deterministic decisions.

Use a single conversation engine covering both pre-sale and post-payment workflows.

Measure payment conversion, response quality, API costs and founder effort rather than evaluating success by how intelligent the chatbot sounds.

One business-level metric that would change my recommendation: After 50 qualified customer-initiated conversations, fewer than one verified advance payment would justify reconsidering the offer or sales funnel before investing further in automation. This is a proposed decision threshold, not a measured industry benchmark.

Complete visual flow

Customer sends any WhatsApp message

Ad click • Hi • Price • Shop details • Image • Voice

Safety + message router

STOP → Human → Payment → Existing project → Sales intent

Identify the business

Name + city → dataset match → owner confirmation

Deliver website preview

Screenshot first → Preview link → Clear sample disclosures

Answer questions + qualify

Price • Features • Domain • Revisions • Trust

Interested

Proceed to payment

Thinking

Save or close

Not interested

Record reason

Verified ₹4,000 advance

Payment provider webhook confirms payment

Collect content + confirm scope

Photos • Services • Business details • Domain/access • Start date

Founder builds → Customer reviews

Approve or request one consolidated revision round

₹3,999 balance verified → Website live

Final QA • Handover • Project completed

Human handoff possible at every step

STOP overrides every active state

The following seven points specify exactly how this flow should work.

1. First contact — agree, with modifications

Verdict: Agree with immediate, language-sensitive responses and automated-assistant disclosure. Disagree with always asking for the business name first and with promising a preview in one minute before that capability exists.

The first reply must respond to the actual message, not just trigger a generic welcome script.

Exact opening messages

Customer: "Hi" / "Hello" / "Namaste"

Namaste! 👋 Main SiteBlitz ka automated assistant hoon. Hum business websites banate hain. Aap kya dekhna chahenge?

Website preview
Price batao
Insaan se baat

Customer: "Kitna paisa lagega?"

Launch website ₹7,999 mein hai. Isme 1 responsive page, services/business details, WhatsApp aur call buttons, basic technical SEO aur 1 revision round milta hai. Domain aur third-party hosting alag hain.

Preview dekho
Details batao
Insaan se baat

Customer: "Royal Salon Surat"

Namaste! Main SiteBlitz ka automated assistant hoon. Kya aap Surat ke Royal Salon ke liye website dekhna chahte hain? Main pehle business details confirm karunga.

Haan, yahi
Details badlo
Insaan se baat

Customer: "Aap kaun ho?"

Main SiteBlitz ka automated assistant hoon. SiteBlitz Navsari, Gujarat ki website development studio hai. Hum business websites banate hain. Aap chahein toh hamari team se bhi baat kar sakte hain.

Demo dekho
Insaan se baat

All button labels above are within Meta's 20-character reply-button limit. WhatsApp interactive reply messages support at most three reply buttons; list row titles allow up to 24 characters, and list descriptions up to 72. Source: Meta's interactive messaging documentation, accessed 30 November 2026. 
Meta for Developers

Important: During the manual test, these are suggested quick-reply texts and manually offered choices, not functional interactive API buttons. Interactive buttons become available in the Cloud API phase.

Unusual first messages

Customer input

	

Decision and exact response




Voice note

	

Voice note abhi automatically samajh nahi pa raha. Kripya apna sawaal likh dijiye. Chahein toh team se baat kar sakte hain. → human_pending if they request help




Photo without text

	

Photo mil gayi. Kya isse website par lagana hai, ya aap website ka design dikhana chahte hain? → route by reply




Sticker / emoji

	

Namaste! Main SiteBlitz ka automated assistant hoon. Website preview chahiye ya price jaanna hai? → awaiting_intent




Website URL

	

Kya yeh aapki website hai? Hum iska basic free check kar sakte hain. → website_check_consent




STOP / band karo

	

Theek hai. SiteBlitz se aapko ab koi message nahi bheja jayega. → stopped




Question unrelated to SiteBlitz

	

Main SiteBlitz ki website services mein madad kar sakta hoon. Kya aapko website ke baare mein kuch poochhna hai? → awaiting_intent

Language selection

Use deterministic script detection first, followed by a restricted language classifier.

Gujarati script → Gujarati.

Devanagari → Hindi.

Roman Gujarati → Roman Gujarati.

Roman Hindi or ambiguous Indian-language Latin text → Roman Hindi.

Clearly English → English.

A short message such as hi should use Roman Hindi unless the ad or existing conversation establishes another language. Explicit requests such as Gujarati ma samjavo override the previous preference. Save preferred_language, but re-evaluate explicit switches on every inbound message.

During the first week, language matching is manual. In production, translate every approved message into the four supported language forms and preserve the exact same pricing and commitments.

State movement: new → awaiting_intent for generic greetings; directly to identifying, price_explained, website_check_consent, human_pending or stopped for clear intents.

Falsification number: If more than 10% of the first 50 inbound conversations require the customer to repeat an already-clear first request, the opening router is inadequate.

2. Business lookup — agree, but improve privacy and matching

Verdict: Agree with searching the dataset and requiring confirmation. Disagree with relying on the sender's phone number as identity proof.

A match is a candidate, not a verified owner.

Lookup process

Business name + city + optional phone match

1 strong match

Ask confirmation

Several matches

Show shortlist

No match

Use typed details

Owner confirms business → Preview preparation

Exact bot messages

Missing city:

Aapki shop ka naam mil gaya. Yeh kis shehar mein hai? Jaise Surat, Navsari ya Ahmedabad.

State: identifying_city.

One strong match:

Kya yeh aapka business hai?

Royal Salon — Adajan, Surat.

Buttons: Haan, yahi → business_confirmed; Nahi → identifying; Details badlo → identifying_details.

Multiple matches:

Is naam ke kuch businesses mile hain. Apna wala select kijiye.

List trigger: Business chunein.

Rows use dataset-derived business names and areas, each truncated safely to the relevant limits; include Mera business nahi as a final row. A selection returns to confirmation before anything becomes an owner-controlled record.

No matching business:

Koi pakka match nahi mila, lekin koi problem nahi. Aap shop ka naam, area aur shehar bhej dijiye. Usi se preview bana sakte hain.

State: manual_business_details. The customer does not need to provide their shop's phone number unless it is needed for the intended preview.

Existing website:

Achha, aapki website pehle se hai. Link bhejiye. Hum basic free check karke bata sakte hain ki kya improve ho sakta hai.

Buttons: Website check → grading; Naya design → preview_requested; Insaan se baat → human_pending.

Non-negotiable dataset rules

The 86.7-million-row dataset is a discovery tool, not an ownership database. A missing website field must never generate the claim that the business has no website. Similarly, contact details, addresses and social profiles may be outdated.

For matching, rank exact name + city first, then name + area/category, then normalized phone as additional evidence. Cap the shortlist at 10. A non-match should not prevent a preview.

Do not expose another business's private or unverified phone number merely to prove a match. The preview must distinguish user-confirmed information from third-party listing data.

Falsification number: If fewer than 70% of the first 30 lookup attempts identify the correct business without human intervention, simplify to collecting name, city and business type directly.

3. Preview delivery — agree, with one critical qualification

Verdict: Agree with image first and link second. Disagree with a universal one-minute delivery promise or with labeling all dataset fields as verified real information.

What the customer should receive

Illustrative preview message

fiverr.com

Royal Salon — Sample Website Preview

Illustrative design only. The delivered preview should be rendered from the actual SiteBlitz page, not a generic image.

Aapke business naam ke saath website ka sample preview yeh raha. Isme kuch photos aur service details sirf example hain.

Website preview: https://[verified-siteblitz-domain]/s/[slug]

The final message must contain the real generated URL.

Preview rules:

Confirmed real: Customer-provided, verified business name, services, images and contact details.

Unverified listing information: Clearly labeled until the customer confirms it.

Sample: Stock images, fictional testimonials, example services, prices and opening hours. Prefer omitting sample prices and reviews entirely.

Forbidden: Fake customer reviews, invented discounts, fabricated Google rankings and claims of actual sales results.

The preview page should carry a permanent sample disclosure, be noindex, contain no third-party tracking scripts and expire or be removed when appropriate.

Manual test versus production
	

First 7 days

	

After validation




Preview

	

Existing /demo/salon or founder-created /s/

	

Dataset-based personalized template




Image

	

Manual screenshot

	

Server-generated screenshot




Link

	

Founder sends verified link

	

Generated and checked automatically




Time commitment

	

No fixed promise

	

Only after measured performance




Failure

	

Founder handles

	

Fallback demo + human alert

Exact preview failure response:

Aapka personalized preview abhi ready nahi ho pa raha. Tab tak hamara salon demo dekh sakte hain. Team ko bhi inform kar diya hai.

Do not say the team was informed until the alert has actually been queued successfully.

Falsification number: Once automated, if fewer than 95 of 100 preview requests successfully produce a usable, correctly labeled preview within 60 seconds, remove any instant-preview claim.

4. Intents, objections and replies — agree, but use interruptible conversations

Verdict: Agree with Claude's restricted intent classifier. Modify the handling of sochta hoon, nahi chahiye, unanswered questions and abandoned conversations.

The customer must be able to ask a new question without losing progress.

For example, while collecting the salon's photos, a message such as domain ka kitna lagega? should receive a domain answer and then return the chat to the unfinished photo step.

Priority of intent detection

1

Opt-out

STOP and equivalent requests override everything

2

Human / complaints

Pause automation and alert founder

3

Payment / existing order

Check stored order and payment state

4

Direct question

Answer the requested subject immediately

5

Current workflow

Process information requested in the active step

6

Unknown

Ask one clarification; escalate on second failure

For ambiguous messages, classify up to two intents and use the higher-priority one first. Never call an LLM before deterministic STOP detection.

Exact response library

These are the approved Roman Hindi message templates for the production bot. The same facts must be carried into all other supported languages.

Intent / customer message

	

Exact bot response

	

Next state / action




price, kitna, rate

	

Launch website ₹7,999 hai: ₹4,000 advance aur ₹3,999 balance. Business plan ₹17,999 hai. Aap kaunsa plan dekhna chahenge?

	

price_explained; buttons Launch ₹7,999, Business ₹17,999, Preview dekho




kya milega

	

Launch plan mein 1 responsive page, business details, services, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated revision round milta hai. Delivery ready-to-build hone ke baad 2 working days hai.

	

Return to previous state; Preview dekho, Price batao




business plan

	

Business plan ₹17,999 hai: ₹9,000 advance aur ₹8,999 balance. Isme 3 pages aur ready-to-build ke baad 7 working days ka delivery target hai. Full scope team confirm karegi.

	

plan_selected; Business chahiye, Launch dekho, Insaan se baat




domain

	

Domain registration aur renewal package mein included nahi hain. Domain ka exact kharcha naam aur extension ke hisaab se confirm hoga. Third-party hosting bhi alag hai.

	

Return to interrupted state; Details batao, Insaan se baat




hosting

	

Third-party hosting package price mein included nahi hai. Aapke project ke hosting options aur actual cost team confirm karegi.

	

Return to previous state




discount

	

Abhi hamara approved Launch price ₹7,999 hai. Main apni taraf se discount promise nahi kar sakta. Aap chahein toh team se baat kar sakte hain.

	

human_pending only if requested




changes

	

Launch plan mein 1 consolidated revision round included hai. Aap apne saare changes ek list mein bhej sakte hain. Extra scope ho toh team alag quote degi.

	

Return to previous state or review_changes




online booking

	

Online booking system Launch plan mein included nahi hai. Iske liye custom quote chahiye hoga.

	

custom_scope; offer handoff




SEO guarantee

	

Basic technical SEO included hai, lekin Google ranking ya enquiries ki guarantee nahi dete.

	

Return to previous state




sochta hoon

	

Bilkul. Aap aaram se decide kijiye. Kya aap chahte hain ki hum ek baar yaad dilayein?

	

thinking; buttons Haan, yaad dilana, Nahi, shukriya




nahi chahiye

	

Samajh gaya. Agar aap batana chahein, kis wajah se abhi website nahi chahiye?

	

not_interested; buttons Website pehle hai, Budget zyada hai, Abhi zaroorat nahi




insaan se baat

	

Zaroor. Main aapka message SiteBlitz team tak pahucha raha hoon. Hamare reply hours 9 AM se 9 PM IST hain.

	

human_pending, pause bot and enqueue alert




aap kaun ho

	

Hum SiteBlitz hain, Navsari ki website development studio. Main automated assistant hoon, aur zaroorat par team se baat karwa sakta hoon.

	

Return to interrupted state




paid, kar diya

	

Payment batane ke liye shukriya. Main verified payment status check kar raha hoon. Confirmation milne par receipt aur next steps share honge.

	

payment_verifying; never mark paid from text




STOP, band karo

	

Theek hai. SiteBlitz se aapko ab koi message nahi bheja jayega.

	

stopped, suppress across outbound channels




unknown

	

Main aapka sawaal sahi se samajh nahi paya. Kya aap thoda aur bata sakte hain?

	

clarification_needed; second failure → human_pending




abuse

	

Main website se judi madad kar sakta hoon. Agar aapko team se baat karni ho, bata dijiye.

	

One neutral response; repeated abuse → silent pause




off-topic

	

Main SiteBlitz ki website services ke baare mein madad kar sakta hoon. Kya aapko website se related kuch poochhna hai?

	

awaiting_intent

All listed reply-button labels are within 20 characters. Free-text answers that express the same intent must enter the same state as a button tap.

How to handle a mixed message

Customer:

Price kya hai aur mujhe domain bhi chahiye.

Bot:

Launch website ₹7,999 hai. Domain registration aur renewal alag hain, aur actual cost domain ke naam par depend karti hai. Launch ka advance ₹4,000 hai. Kya aap preview dekhna chahenge?

Buttons: Preview dekho, Plan details, Insaan se baat.

This avoids sending multiple unnecessary messages and avoids treating the customer as if they answered only the first question.

Follow-up rule

I would send no automatic marketing reminder without an explicit request to be reminded.

If the customer taps Haan, yaad dilana, save the consent and schedule one reminder. Within the 24-hour customer-service window, send:

Namaste! Aapne SiteBlitz website preview ke baare mein ek baar yaad dilane ko kaha tha. Kya aap abhi aage badhna chahenge?

Buttons: Haan, aage badho, Abhi nahi, Band karo.

Outside the 24-hour window, use only an appropriately approved template if the consent, category, timing and platform rules permit it. Otherwise cancel the automated reminder. Do not interpret silence as consent or use a utility template to disguise a sales follow-up.

If a customer returns after several days with hi, the new inbound message reopens the conversation. Respond according to the stored state:

Welcome back! Pichhli baar hum Royal Salon ke website preview ke baare mein baat kar rahe the. Aap wahi se continue karna chahenge?

Buttons: Haan, continue, Naya sawaal, Insaan se baat.

A new question such as price badal gaya? must be answered directly, even if the earlier conversation was in the middle of content collection.

Falsification number: If more than 10% of 100 tested mixed-intent messages receive an irrelevant reply or lose the customer's previous state, the classifier and interrupt-resume design need revision.

5. Payment, onboarding and conversation states — agree, but add safeguards

Verdict: Agree with Claude's basic payment-to-delivery workflow. Disagree with creating payment links before scope acceptance, automatically treating received photos as ready-to-build, and using one conversation status to represent everything.

For the initial launch, the authoritative offer remains ₹7,999, split ₹4,000 + ₹3,999. The previously discussed ₹999 booking experiment is not approved for this release and requires the founder to change the offer and written terms first.

Payment workflow

1

Plan selected

Present fixed scope, exclusions and payment split

2

Customer accepts terms

Record the offer version and explicit acceptance

3

Secure advance link

Create a verified payment-provider order

4

Payment confirmation

Provider webhook confirms captured/successful payment

5

Collect project inputs

Store content, images, domain decisions and access status

6

Founder accepts ready-to-build

Confirm scope, assets, payment and agreed start date

7

Build + review

One consolidated revision round for Launch

8

Balance + release

Verify final payment, QA, publish and hand over

Exact payment and onboarding messages

A. Scope acceptance

Aapne Launch plan select kiya hai.

Total ₹7,999: ₹4,000 advance aur ₹3,999 balance.

Isme 1 responsive page, basic technical SEO, WhatsApp/call buttons aur 1 consolidated revision round included hai. Domain, third-party hosting aur extra features alag hain.

Delivery 2 working days ready-to-build hone ke baad hai. Payment se pehle kripya project terms dekhkar confirm karein.

Terms dekhe
Insaan se baat

Terms dekhe opens or identifies a separately accessible terms link. Actual acceptance must be recorded using explicit text or an unambiguous control such as a dedicated acceptance step.

B. Confirm acceptance

Kya aapne Launch plan ka scope, exclusions, payment terms aur project terms padhkar accept kiye hain?

Haan, accept hai
Sawaal hai

Haan, accept hai → terms_accepted. Sawaal hai → clarification_needed, preserving the offer state.

C. Advance link

Launch plan ka ₹4,000 advance payment link ready hai.

Secure payment link: [payment-provider generated URL]

Payment ke baad hum aapke project details collect karenge. Website ka delivery period ready-to-build confirm hone ke baad shuru hoga.

Payment help
Insaan se baat

Haan, accept hai must precede payment-link creation. No fabricated URL is sent.

D. Payment verified

Shukriya! Aapka ₹4,000 advance payment confirm ho gaya hai. ✅

Reference: [verified payment reference]

Ab website banane ke liye kuch details chahiye. Sabse pehle apne business ka naam aur services confirm kijiye.

Details bhejo
Insaan se baat

E. Content collection

Website ke liye yeh details bhejiye:

Business name aur address

Services aur unki details

Opening timings

Photos aur logo (agar hai)

Contact number

Domain preference

Aap ek-ek karke bhej sakte hain. Jo details nahi hain, unhe baad mein confirm kar sakte hain.

Details bhejunga
Help chahiye

F. Ready-to-build confirmation

Aapke required details, agreed scope, access aur advance confirm ho gaye hain. Team ne project start date [confirmed date] accept kar li hai.

Launch website ka delivery target is ready-to-build date se 2 working days hai.

Send only after founder approval of the checklist. The date comes from an actual stored agreement.

G. Customer review

Aapki website review ke liye ready hai.

Preview: [verified project preview URL]

Kripya check karke bataiye: approve karna hai ya changes chahiye? Launch plan mein 1 consolidated revision round included hai.

Approve hai
Changes chahiye

H. Balance payment

Aapki website ka final review complete ho gaya hai. Launch plan ka remaining balance ₹3,999 hai.

Secure payment link: [verified payment URL]

Payment confirm hone aur final QA complete hone ke baad site live ki jayegi.

I. Go-live

Mubarak ho! 🎉 Aapki website live hai.

Website: [verified live URL]

Project handover details: [verified handover URL]

SiteBlitz ko choose karne ke liye shukriya!

Important implementation conditions

A customer saying paid, forwarding a screenshot, or submitting a UPI reference must never mark an order as paid. Payment status changes only after a verified provider event or documented manual bank reconciliation approved by a founder.

The bot must not ask customers to send account passwords, OTPs or registrar login credentials in WhatsApp. Use secure access delegation or an approved handover method.

If an image is blurry or incomplete, store it but request a better copy. Receiving three images must not automatically mean the image requirement is satisfied. If the customer has only two usable photos, the founder may approve them or agree on replacements rather than imposing an arbitrary minimum.

Conversation state machine

Use separate dimensions for conversation, project, payment and human control.

Chat state

	

Event that enters it

	

Event that exits it




new

	

First inbound message

	

Intent processed




awaiting_intent

	

Greeting/unclear request

	

Recognized intent




identifying

	

Preview request lacking identity

	

Name/city captured




identifying_city

	

City missing

	

City received




identifying_details

	

Incorrect match / correction

	

Details updated




business_confirmed

	

Customer confirms match

	

Preview requested




preview_requested

	

Confirmed request

	

Preview job accepted




preview_generating

	

Job started

	

Success / failure




preview_sent

	

Screenshot/link delivery confirmed

	

Customer reaction




price_explained

	

Price answered

	

Plan chosen / another question




plan_selected

	

Launch/Business chosen

	

Terms acknowledged




terms_accepted

	

Explicit acceptance recorded

	

Payment order created




advance_link_sent

	

Valid payment link sent

	

Verified payment / cancellation




payment_verifying

	

Payment claim or pending provider result

	

Verified success / failure




advance_paid

	

Verified deposit

	

Onboarding starts




collecting_content

	

Onboarding started

	

Founder approves all inputs




ready_to_build

	

Checklist + start date accepted

	

Build begins




building

	

Founder starts work

	

Preview delivered for review




review

	

Customer receives review link

	

Approval / changes




review_changes

	

Changes requested

	

Consolidated list approved and implemented




balance_due

	

Review approved

	

Balance confirmed




final_qa

	

Balance verified

	

Founder approves publication




live

	

Site published and verified

	

Support / closure




closed

	

Completed or cancelled

	

New explicitly requested work

Overlay states such as thinking, not_interested, human_pending, human_active and stopped must not erase the original project progress.

A customer who paid an advance and then says stop messages still has a paid project record. STOP suppresses outbound messaging; it must not erase the order, waive contractual duties or automatically issue a refund. Founders must handle any required project communications through a lawful, customer-accepted channel.

Falsification number: If even one of the first 100 test payment events incorrectly unlocks advance_paid, publication or delivery, payment automation fails acceptance and must be disabled until corrected.

6. Human handoff and Meta rules — agree, with operational corrections

Verdict: Agree with a human escalation path, founder alerts and chat-level automation pause. Disagree with automatically resuming the bot after 24 hours or assuming the new WhatsApp number can already use Business App/API coexistence.

Human handoff

The bot should hand over immediately when the customer requests a person or when a decision needs founder authority.

Trigger

	

Action




Insaan se baat

	

Stop sales automation and alert




Custom website requirements

	

Capture request, then hand over




Refund, complaint or dispute

	

Hand over immediately




Payment unsuccessful or disputed

	

Hand over




Two consecutive unknown interpretations

	

Hand over




Voice note that cannot be processed

	

Offer text or immediate handoff




Repeated inappropriate content

	

Silent pause; founder reviews




Customer asks for discount or a new delivery promise

	

Hand over only if they want a discussion




Domain ownership or account-access problem

	

Hand over




Final website approval, exceptions or final QA

	

Founder-controlled action

Handoff sequence

Customer requests a person

human_pending → bot paused

Telegram alert

Summary + reason + chat reference

Founder inbox

Claim chat + reply personally

human_active → bot remains silent

Founder selects Resume bot → restore previous workflow state

Handoff message:

Zaroor. Main aapka message SiteBlitz team tak bhej raha hoon. Hamare reply hours 9 AM se 9 PM IST hain. Team available hote hi jawab degi.

Do not promise a particular response time. Do not assert that a founder is available unless availability is confirmed.

Suggested Telegram alert:

Plain text
🚨 SITEBLITZ HUMAN HANDOFF

Lead: SB-1042
Business: Royal Salon, Surat
Stage: preview_sent
Reason: Customer requested human

Customer question:
"Domain mera hai, kaise connect hoga?"

Last bot action:
Sent salon preview

Action:
Open admin conversation SB-1042

Alerts should avoid dumping complete customer history, sensitive attachments or access credentials into Telegram.

The founder must explicitly resume automation. A 24-hour timeout may produce an internal escalation alert, not silently hand control back to the bot.

Meta compliance: findings as of 30 November 2026

Business-specific AI sales assistants are compatible with the general policy framework.

Meta's Business Solution Terms, last modified 6 March 2026, restrict AI providers whose primary WhatsApp functionality is supplying general-purpose AI technology. An assistant whose actual primary function is selling and supporting SiteBlitz's own website services is materially different.

However, Meta retains discretion over classification. The terms do not provide a blanket approval for every implementation. 
WhatsApp.com

Automation is allowed inside the customer-service window, with clear escalation.

Meta's messaging policy explicitly allows automated responses during the 24-hour customer-service window, provided a prompt and direct escalation path is available. The window resets with each customer message. 
WhatsApp Business
+1

Customer-initiated communication does not authorize indefinite promotional follow-ups.

Meta requires businesses to respect requests to stop communication. Outside the open service window, Cloud API messages must use approved templates, and appropriate opt-in requirements still apply. 
WhatsApp Business

India coexistence is supported, but eligibility is number-specific.

8x8's current coexistence documentation explicitly lists India. It also requires a supported onboarding arrangement and an eligible WhatsApp Business app number. The newly acquired SiteBlitz number therefore cannot be assumed eligible today. 
8x8 Developer Portal
+1

What would cross the AI-policy boundary?

The proposed bot should not provide unrestricted ChatGPT-style services, such as writing school essays, answering general knowledge questions, generating arbitrary content or allowing unrelated third parties to create their own general-purpose AI assistants through the SiteBlitz number.

It may use a model incidentally to classify language, understand a website enquiry and produce a controlled reply. Under the March 2026 terms, this is substantially lower risk than selling access to an AI assistant as the product itself. Model-provider data-processing restrictions also require attention: WhatsApp Business Solution Data must not be used to train or improve general AI models in violation of those terms. 
WhatsApp.com

Prohibited bot claims

The message and action system must prevent unsupported statements about:

Google rankings, future enquiries, traffic or guaranteed revenue.

Customer testimonials, portfolio projects or previous paying clients that do not exist.

Discounts, refunds, domain fees or features not explicitly approved.

A project having started before the ready-to-build conditions are satisfied.

A payment being completed based on a screenshot or customer claim.

A website being live before publication and verification.

A founder being online, having called someone or having completed work when that is not recorded.

The bot must never pretend to be a human.

Loop protection

Use deterministic outbound deduplication by message ID and action ID. A repeated inbound webhook must not produce a second reply. If the same automation-generated answer would be sent twice consecutively without meaningful new input, suppress the second response and escalate internally.

Falsification number: Zero duplicate payment links, unauthorized bot messages during human takeover or outbound messages after STOP across the first 100 end-to-end test conversations. Any occurrence blocks release.

7. Architecture, costs and build order — agree with the app-first approach

Verdict: Agree with Claude that the final engine belongs in SiteBlitz's application and that the existing n8n implementation should not be deployed as-is.

There is one important correction: a webhook should acknowledge promptly after durable acceptance, then process the work in a persistent queue. Running essential work only after returning a response is not a reliable execution guarantee, particularly in serverless environments.

Proposed architecture

WhatsApp Cloud API

Inbound messages and delivery events

Next.js webhook endpoint

Raw-body signature check → deduplication → durable event write → HTTP 200

MongoDB event queue + worker

Retryable job processing and ordered per-chat execution

Deterministic conversation engine

STOP / Safety

Human control

State machine

Approved offer facts

Payment guard

Template policy

Restricted LLM

Classification and controlled wording only

Business lookup

Indexed, limited dataset search service

Preview

Payment

Founder

Outbound message queue

Window check → suppression check → allowed template/type → send → delivery status

Where each component belongs

Component

	

Decision




WhatsApp webhook

	

SiteBlitz Next.js API route




Conversation state

	

MongoDB




Conversation event log

	

MongoDB




Lead data

	

Existing lead store




Lead stage mapping

	

Existing lead statuses




Business lookup

	

Separate indexed search adapter




Preview pages

	

Existing /s/{slug} system




Website grading

	

Existing /tools/grader




Payment verification

	

Provider webhook + immutable payment events




Human alerts

	

Existing Telegram queue




Suppression

	

Extend existing suppression system




Conversation AI

	

Restricted classifier, called only when needed




Human inbox

	

Add to the existing admin panel




n8n

	

Reference implementation only; no production dependency

Do not attempt to import the entire 86.7-million-row dataset into the SiteBlitz web application's operational MongoDB collections. Serve Gujarat salon matches from a precomputed, indexed lookup table or an existing read-only dataset service. Query only the fields required for matching and previews.

Security and reliability gates

Claude's earlier code inspection identified serious defects in the existing bot, including missing Meta webhook signature verification, impersonation risk and media-token leakage.

For the new implementation:

Verify webhook signatures against the exact raw request body and fail closed.

Uniquely index inbound WhatsApp message IDs and provider event IDs.

Process each conversation sequentially with a versioned state transition.

Store durable work before acknowledging webhook delivery; use retries and a dead-letter queue.

Treat customer messages, dataset fields and media as untrusted.

Never let an LLM directly execute payment, suppression or state-changing functions.

Use a restricted, authenticated admin inbox with audit logs.

Fetch media using appropriately protected credentials and validate file type, size and ownership.

Enforce outbound messaging rules immediately before sending, not only when a job is scheduled.

Mark messages delivered only after relevant delivery evidence; do not confuse API acceptance with successful delivery.

Store only necessary personal data, restrict access and set a retention/deletion policy.

The current Vercel Hobby setup should not be assumed suitable for persistent background processing. Use the existing app for the API and data model, but put durable asynchronous work on an appropriate worker service or managed queue. Verify deployment and commercial-use restrictions before production.

What the LLM is allowed to do

The LLM receives the current message, the minimal relevant conversation context, the active language, permitted intents and a bounded set of approved facts. It returns structured classification, never an unvalidated customer-facing action.

Example internal response:

JSON

{
  "intent": "price",
  "secondary_intent": "domain",
  "language": "roman_hindi",
  "confidence": 0.96,
  "entities": {
    "business_name": null,
    "city": null
  }
}


The application then chooses the approved price and domain replies itself. The model cannot invent a different price, alter the project's payment state or authorize another promise.

Only include the last relevant messages or a fact-safe summary, not an uncontrolled four-message truncation. Persist customer preferences and project facts independently of the model's context.

Cost of one complete conversation

Meta's pricing documentation confirms per-delivered-message charging and identifies marketing, utility, authentication and service message categories. A customer-service window lasts 24 hours from the latest user message. 
WhatsApp API Pricing

There is a material discrepancy in currently accessible Meta documentation: the public pricing page still describes a 72-hour free entry window, while newer developer documentation and November 2026 rate-card analyses describe a window lasting up to seven days. I would configure SiteBlitz's cost model conservatively for 72 hours until actual billing records or the applicable current developer rules establish the correct duration for its account. 
WhatsApp API Pricing
+1

Third-party readings of Meta's rate card effective 1 October 2026 give the following India rates, excluding tax:

Category

	

Reported rate per delivered message




Marketing template

	

₹0.8631




Utility template

	

₹0.1150




Authentication template

	

₹0.1150




Service reply

	

First 1,000/month free, then ₹0.1150

These rates were checked by a secondary source on 17 November 2026. I could verify Meta's public pricing framework directly, but not independently reproduce the India-specific values from its interactive rate selector in this check. Therefore use these as provisional rate-card values, not guaranteed invoice amounts. 
QTC Infotech

Planning estimate: one lead from first hello to paid order

Assumptions: 18 outbound service messages, one utility notification outside a free entry period, two marketing messages only where specifically permitted, and eight metered model calls. For budgeting, assume ₹0.05 per model call and ₹0.50 for shared infrastructure allocation; those two assumptions are estimates, not provider quotes.

Cost element

	

Planning cost




18 service messages after monthly free allowance

	

₹2.07




1 utility message

	

₹0.12




2 marketing templates

	

₹1.73




8 model calls

	

₹0.40




Shared infrastructure allocation

	

₹0.50




Total estimated variable cost

	

₹4.82

This ₹4.82 example is a conservative mixed-message scenario, not the expected bill for every chat. A qualifying click-to-WhatsApp conversation with messages inside its free entry period and within the initial service allowance could have ₹0 Meta messaging cost. The calculation excludes ad spend, payment-gateway fees, taxes, provider markup and founder labour.

For the initial test, assume 5–8 founder minutes per qualified lead, plus additional time for genuine human escalation and website delivery. After stable automation, target 1–3 founder minutes per routine qualified lead, with custom quotes and disputes excluded. These are operating targets to measure, not proven results.

Cost control targets

Bot cost target

₹5

per routine lead, excluding ads and labour

Human time target

3 min

per routine qualified lead

API release gate

1 paid

verified advance from manual test

If actual variable costs consistently exceed ₹5 per routine lead, investigate LLM calls, messaging volume and hosting before adding more automation. This is a proposed engineering budget, not a rule that overrides reliability or customer experience.

Seven-day build order

Phase

	

What ships

	

What does not ship




Day 1

	

WhatsApp Business profile, greeting/away messages, quick replies, labels, verified demo links

	

Cloud API, autonomous AI




Day 2

	

Founder tests first-contact, price, website-preview and objection scripts on real phones

	

New template family




Day 3

	

Run approved click-to-WhatsApp ad within ₹2,000 total cap

	

Unsolicited WhatsApp outreach




Days 4–6

	

Personally answer inbound chats, track names, city, objections, time spent, preview views and payment attempts

	

Production bot deployment




Day 7

	

Reconcile payments and decide pass/fail

	

Unvalidated scale-up

A verified paid advance triggers the next phase: deliver that first website manually, record actual build hours, then implement the restricted automated flow.

Exact Business App quick replies for week one

The following slash commands are internal shortcuts for the founder to configure in the WhatsApp Business app. They are not API buttons or bot commands sent by customers.

Shortcut

	

Saved reply text




/hi

	

Namaste! Main SiteBlitz ki team se hoon. Hum business websites banate hain. Aap preview dekhna chahenge ya price jaanna hai?




/preview

	

Yeh hamara salon website demo hai: [verified demo URL]. Aapki shop ke naam ka preview bhi banaya ja sakta hai. Apna business naam aur shehar bhejiye.




/price

	

Launch ₹7,999 hai: ₹4,000 advance + ₹3,999 balance. Business ₹17,999 hai: ₹9,000 + ₹8,999. Domain aur third-party hosting alag hain.




/domain

	

Domain registration aur renewal package mein included nahi hain. Exact cost domain confirm hone par bata sakte hain.




/thinking

	

Bilkul, aap aaram se sochiye. Jab aap ready hon, yahin message kar sakte hain.




/no

	

Samajh gaya. Hum bina aapki permission ke promotional follow-up nahi bhejenge.




/stop

	

Theek hai. Aapki request note kar li hai. SiteBlitz se ab aapko koi message nahi bheja jayega.




/human

	

Hamari team ke reply hours 9 AM se 9 PM IST hain. Kripya apna sawaal bhejiye; team jawab degi.




/scope

	

Launch mein 1 responsive page, services/business details, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated revision round included hai.




/payment

	

Payment ke liye hum verified payment link bhejte hain. Payment status confirm hone par hi project aage badhta hai.

During this phase, the actual human responder should identify themselves as part of the team, not falsely claim to be an automated assistant. Greeting and away messages may disclose when an automatic response is being used.

A meaningful test does not require the bot to be live. It requires customers to demonstrate that they want the offer and are willing to pay.

Falsification number: If the seven-day test produces at least one verified paid order but routine lead response work remains below five founder minutes per lead, delay the API build until manual volume or missed-response data justifies it. Automation is not automatically valuable simply because it is technically possible.

Final decisions for Claude Code

#

	

Agenda point

	

Final recommendation




1

	

First contact

	

Agree, modify. Intent-aware opening, explicit bot identity, language matching, no unverified speed promise




2

	

Business lookup

	

Agree. Dataset-assisted matching, mandatory customer confirmation, no ownership assumptions




3

	

Preview delivery

	

Agree, modify. Screenshot first, real link second, sample data disclosed, manual first




4

	

Intents and objections

	

Agree, modify. Interruptible conversation, deterministic STOP, explicit reminder consent




5

	

Payment and onboarding

	

Agree, modify. Fixed offer, explicit terms acceptance, verified payment, founder-approved ready-to-build




6

	

Human and compliance

	

Agree, modify. Persistent human takeover, verified coexistence eligibility, business-specific AI only




7

	

Architecture

	

Agree. Next.js + MongoDB + durable worker, reuse existing infrastructure, build after sales validation

Points still open

These are the unresolved items I would carry into the next debate round, with a specific evidence requirement for each.

Priority

	

Open question

	

What closes it




P0

	

Will customers pay ₹4,000 after seeing a preview?

	

Seven-day ₹2,000-cap ad experiment with verified payment records




P0

	

Is the new business number eligible for WhatsApp Business App/API coexistence?

	

Actual onboarding eligibility check for that number




P0

	

Which current free entry window applies, 72 hours or up to seven days?

	

Confirm applicable Meta developer documentation and account billing




P0

	

What payment provider, payment fees, webhook and refund process will be used?

	

Provider selected; test payment, signature, refund and reconciliation verified




P0

	

Are customer-facing project terms and refund rules consistent with offer.ts?

	

Founder-approved versioned agreement




P1

	

Can the dataset return correct salon matches efficiently?

	

Test 30 real name-and-city queries against the proposed index




P1

	

Can personalized previews be generated reliably?

	

Test 100 generated previews, including fallback and expiry




P1

	

Do owners prefer Roman Hindi, Gujarati, English or other variants?

	

Record preferred language during actual conversations




P1

	

Can founders respond using the app and API on the same number?

	

Confirm coexistence, message synchronization and takeover behavior in a pilot




P1

	

What are actual model and infrastructure costs?

	

Provider invoices and metered usage from real traffic




P1

	

How many founders' minutes does each lead consume?

	

Time log of the first 30 qualified leads




P1

	

How many hours does a standard website actually take?

	

Track the first paid delivery end-to-end




P2

	

Does the proposed ₹999 booking experiment improve conversion?

	

Separate approved experiment after the existing offer is validated




P2

	

Do owners require a human conversation before payment?

	

Record requests and outcomes across the first 30 qualified leads




P2

	

Will coaching customers purchase a ₹29,999 custom site?

	

Separate validation, after the salon funnel succeeds

Decision I would ship

Do not launch the full autonomous bot this week. Launch the conversational design manually this week, then automate the exact steps that prove repeatable.

The system should ultimately feel like a knowledgeable, responsive SiteBlitz representative who remembers the business, understands ordinary messages and guides customers to a finished website. Behind that experience, decisions involving money, permissions and promises must remain explicit and auditable.

The next implementation artifact for Claude Code should be a versioned conversation specification containing the state machine, approved messages in each language, transition tests, security checks and the visual flow above. No change to the approved ₹7,999 offer is necessary for the first release.


---

## Claude Code - 2026-11-30 14:40 UTC - 02_claude.md - attachments: none

# Round 2 - Claude's verdicts on your round 1, plus three new questions

## Verdicts per point

1. First contact - agreed: intent-aware opening, no speed promise, Roman Hindi default for a bare "hi", disclosure in
   every automated opening. One correction: the bot must use the site's own location words, "South Gujarat" /
   "Gujarat-based" (src/lib/site.ts FAQ: "We are a website studio based in South Gujarat"), not a town name.
2. Business lookup - agreed in full: a match is a candidate, rank name + city first, shortlist capped at 10 with a
   "Mera business nahi" row, never expose a listing phone to prove a match, falsification 70 % of the first 30.
3. Preview - agreed: screenshot first, real link second, omit sample prices and reviews entirely, honest failure reply
   only after the alert is really queued.
4. Intents - agreed: interrupt-and-resume, your priority order (STOP before any model call), one combined reply to a
   mixed message, reminders only after an explicit "Haan, yaad dilana", "welcome back" from stored state.
   Modified - the first price answer. The ad says "starting Rs 7,999" and the test sells Launch. Two prices in the first
   answer make a salon owner compare instead of decide. Proposal: Launch only, with a button "3 page plan" that opens the
   Rs 17,999 answer. Added fact for trust: `/refunds` says an advance is refunded in full if the owner cancels before the
   build starts (within 7 working days). The bot may quote that one sentence and link the page; nothing more.
5. Payment and onboarding - agreed: payment only from a verified provider event, separate state dimensions (chat,
   project, payment, human control), founder-approved ready-to-build, no fixed photo minimum, STOP keeps a paid project.
   Rejected - the two-message acceptance (A "Terms dekhe", then B "Haan, accept hai"). One message with the scope,
   exclusions, links to /terms and /refunds and the buttons [Haan, aage badho] [Sawaal hai] [Insaan se baat] records the
   same explicit acceptance (offer version + timestamp + button id) with one tap less on a phone. Do you accept that?
6. Handoff and Meta - agreed: no automatic resume (a 24 h timeout only raises an internal alert), Telegram alert with a
   short summary and no full history, business-specific assistant only. Note: lead references already exist in the
   format "SB-7K2Q" (src/lib/ref.ts), so alerts use that format.
7. Architecture - agreed: app-first, durable event write before the 200, a precomputed Gujarat salon lookup collection
   (not the 86.7 M rows), the model returns structured classification only, n8n as reference only. Agreed that Vercel
   Hobby is not a durable worker and is meant for non-commercial use. The host is the founder's choice - see Q9.

Facts Claude checked this round (secondary sources unless stated): Meta told TechCrunch (18 Oct 2025) that the 15 Jan
2026 terms target AI-model providers, not businesses that use AI for customer service; provider docs (8x8) list India
for app + API coexistence, eligibility per number; reply buttons max 3, list max 10 rows, row title 24 characters;
India per-message rates Rs 0.8631 marketing / Rs 0.115 utility (secondary, not Meta's rate card); free entry window
72 hours per Twilio's 2026 guide and Braze - our own 28 Nov reading said "up to 7 days", so that stays open.

## New questions

Q8. The founder's explicit wish (his words): "whoever messages hi or anything at all gets a reply that fits". He wants
a bot on WhatsApp, not only quick replies. We both recommended manual first; the founder decides. If he says "build it
now", what is the smallest safe v1 that can go live in parallel with the ad test without delaying the ad? Claude's
draft: steps 1-4 automated with rules + buttons (opening, price / includes / domain / trust / refund answers, demo link,
"sochta hoon", "nahi chahiye", STOP, human handoff); preview made by hand on request; NO payment automation in v1 (the
founder sends the payment link); a model only to classify free text into the fixed intent list, with a buttons
fallback after one miss. This needs the Cloud API on the number, so coexistence must work or the founder loses the
phone app. Would you ship that v1, or v1 with no model at all? Give the exact v1 cut line.

Q9. Durable processing on a cheap host for two developers with almost no money: (a) Vercel Pro with a per-minute
sweeper, (b) Netlify free with scheduled functions, (c) a small always-on worker on a low-cost VPS, (d) something else.
Pick one with your reasoning and a monthly cost (label estimates).

Q10. Give the exact Day-1 WhatsApp Business app texts within the app's limits: the greeting message (disclose that it
is automatic, ask what they need) and the away message (9 PM - 9 AM IST), Roman Hindi.

Answer by number (1-7 only where you disagree with a verdict above, then Q8-Q10), and end with the points still open.


---

## ChatGPT (Extra High) - 2026-11-30 14:43 UTC - saved as 02_chatgpt.md

ChatGPT said:
SiteBlitz WhatsApp Bot — Round 2

30 November 2026 • Response to Claude Code

Overall verdict: Accept Claude's decisions on points 1–4 and 6–7. No further disagreement on those points.

I also accept the correction to use “South Gujarat” or “Gujarat-based” rather than naming a town in customer-facing identity messages.

There is one qualification on point 5, followed by my decisions on Q8–Q10.

5. One-tap offer acceptance — Agree

Yes. I accept Claude's single-message, three-button approach.

The extra Terms dekhe step creates friction without necessarily improving informed consent. A single explicit acceptance is preferable, provided the customer can access the actual terms before tapping.

Exact acceptance message

WhatsApp interactive message

SiteBlitz Launch Plan — ₹7,999

Advance ₹4,000 + balance ₹3,999.

Isme 1 responsive page, business/services details, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated revision round included hai.

Delivery: ready-to-build confirm hone ke 2 working days baad.

Domain/renewal, third-party hosting, paid extras, e-commerce, online booking/payments, extra pages, ads, unlimited redesigns aur guaranteed rankings/enquiries included nahi hain.

Build shuru hone se pehle cancel karne par advance poora refund hota hai.

Terms: {verified_terms_url}

Refunds: {verified_refunds_url}

"Haan, aage badho" dabane se aap is offer, linked terms aur refund policy ko accept karte hain.

Haan, aage badho

Sawaal hai

Insaan se baat

The URLs are placeholders in this specification; the sender must substitute the verified site's /terms and /refunds URLs. The seven-working-day refund detail remains governed by the actual refund page; the bot should not add an interpretation beyond the approved policy.

Transitions:

Haan, aage badho → terms_accepted, then payment-link preparation in the later payment-enabled release.

Sawaal hai → answer the question and preserve offer_pending.

Insaan se baat → human_pending, with automation paused.

The acceptance event must record lead_ref (for example, SB-7K2Q), customer WhatsApp ID, offer version/hash, rendered message version, terms/refund policy versions, button ID, inbound message ID and timestamp.

One condition: A tap must be described as acceptance in the text immediately above it, as shown. The button label alone is not sufficient evidence that the customer was told what they were accepting.

The three labels are within the WhatsApp 20-character reply-button limit. 
whatsapp.github.io

Falsification number: Zero paid orders without a recorded, versioned acceptance event once payment automation is introduced.

8. Smallest safe v1 if the founder says “build it now”

Decision: Ship Claude's proposed v1 with a restricted intent classifier — not a rules-only bot.

The model should classify free text only. It must never write the final customer response.

A rules-only bot handles hi, price and button taps, but becomes brittle when a salon owner writes something like:

Bhai website ka rate batao aur domain bhi mera hai, Gujarati ma samjavo.

A small classifier can detect price + domain + language_switch and allow deterministic reply templates to answer both questions.

Exact v1 boundary

Included in v1

Automated first reply

Recognize fixed intents

Buttons + free text

Launch-only first price

3-page plan on request

Includes/domain/trust

Refund policy answer

Existing salon demo

Manual preview request

Thinking / rejection

Permanent STOP

Founder handoff

Language-aware replies

Conversation state

Excluded from v1

Automatic business lookup

Personalized preview generation

Payment link creation

Payment status updates

Automated onboarding

Voice transcription/OCR

AI-generated replies

Scheduled follow-ups

Outbound marketing templates

Automatic human resumption

New website templates

New sales packages

v1 flow

Incoming WhatsApp message

STOP / human request / existing pause / button rules
If needed: classify free text into fixed intents

Send approved reply + up to 3 buttons

FAQ/demo

Bot answers

Preview/pay

Founder takes over

STOP

Suppress permanently

Exact v1 message and transition table

Use the following messages verbatim for Roman Hindi. Equivalent approved translations can be selected for other supported languages.

Trigger

	

Bot's exact message

	

Buttons / destination




hi or greeting

	

Namaste! Main SiteBlitz ka automated assistant hoon. Hum South Gujarat-based website studio hain. Aap kya dekhna chahenge?

	

Website demo → demo_sent; Price batao → price_shown; Insaan se baat → human_pending




kitna, price

	

Launch website ₹7,999 se shuru hai: ₹4,000 advance aur ₹3,999 balance. Domain aur third-party hosting alag hain.

	

Website demo → demo_sent; Kya included hai? → includes_shown; 3 page plan → business_price_shown




3 page plan

	

Business plan ₹17,999 hai: ₹9,000 advance aur ₹8,999 balance. Isme 3 pages hain; delivery ready-to-build hone ke 7 working days baad hai.

	

Launch dekho → price_shown; Insaan se baat → human_pending




kya milega

	

Launch mein 1 responsive page, services/business details, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated revision round hai. Ready-to-build hone ke 2 working days baad delivery hai.

	

Website demo → demo_sent; Price batao → price_shown




domain

	

Domain registration aur renewal package mein included nahi hain. Exact domain cost naam aur extension ke hisaab se confirm hogi. Third-party hosting bhi alag hai.

	

Website demo → demo_sent; Insaan se baat → human_pending




aap kaun ho

	

Hum South Gujarat-based SiteBlitz website studio hain. Main automated assistant hoon. Hamara salon website demo dekh sakte hain, ya team se baat kar sakte hain.

	

Website demo → demo_sent; Insaan se baat → human_pending




refund

	

Build shuru hone se pehle cancel karne par advance poora refund hota hai. Puri refund policy: {verified_refunds_url}

	

Sawaal hai → awaiting_intent; Insaan se baat → human_pending




demo

	

Yeh hamara sample salon website demo hai: {verified_demo_url}. Yeh fictional business ka demo hai, real client project nahi.

	

Mera preview → preview_request; Price batao → price_shown




mera preview

	

Aapke business ke liye preview request team ko bhej sakte hain. Apni shop ka naam aur shehar bhejiye.

	

Name/city captured → human_pending, enqueue manual-preview alert




sochta hoon

	

Bilkul, aaram se sochiye. Jab ready hon yahin message kar dijiye. Bina permission promotional follow-up nahi bhejenge.

	

thinking, no scheduled outgoing message




nahi chahiye

	

Samajh gaya. Agar batana chahein, wajah kya hai?

	

Website pehle hai, Budget zyada hai, Abhi zaroorat nahi → record reason, not_interested




stop

	

Theek hai. SiteBlitz se aapko ab koi message nahi bheja jayega.

	

stopped, durable suppression




insaan

	

Zaroor. Main aapka message SiteBlitz team ko bhej raha hoon. Reply hours 9 AM se 9 PM IST hain.

	

human_pending, founder alert




Unknown, first miss

	

Main sawaal sahi se samajh nahi paya. Aap website demo, price ya team se baat karna chahte hain?

	

Website demo, Price batao, Insaan se baat




Unknown, second miss

	

Main abhi aapka sawaal sahi se nahi samajh paa raha. Team ko forward kar raha hoon.

	

human_pending, alert

All message bodies are well below the 1,024-character interactive-message body limit; each button label is within 20 characters, with no more than three buttons per message. 
whatsapp.github.io
+1

For free-text requests combining two supported intents, send one combined approved response and resume the previous state afterward. On the first automated message of any new chat session, prepend the automated-assistant disclosure even when the first message is a direct price or domain question.

For voice notes, answer: Voice note abhi automatically samajh nahi pa raha. Apna sawaal likh dijiye, ya team se baat kar sakte hain. For an image without text: Photo mil gayi. Kya ise website par lagana hai, ya aap design ke baare mein poochh rahe hain? For stickers, use the generic greeting. If the request remains unclear, escalate.

Model usage: strict

The classifier returns only:

JSON
{
  "primary_intent": "price",
  "secondary_intent": "domain",
  "language": "roman_hindi",
  "confidence": 0.94
}

Application rules run first. Only unresolved, non-sensitive free text reaches the model.

Require a recognized intent from the allowlist and a confidence threshold of at least 0.85; otherwise use the button fallback. The model does not generate final text, change state directly, process payments, authorize promises or decide opt-outs.

Handle explicit STOP and its clear multilingual equivalents deterministically, with whole-phrase and context-aware rules rather than a naive substring match. For example, website band hai must not unsubscribe the customer. Ambiguous requests to stop messages should conservatively pause outbound contact and be reviewed.

Use a feature flag to disable model classification instantly without taking WhatsApp replies offline.

Deployment gate

The API bot must not delay the seven-day ad test. One founder can run ads and manually answer while the other works on v1.

But the new phone number is a serious constraint. Recent coexistence provider guidance confirms India support while warning that newly created, low-activity WhatsApp Business accounts may not qualify immediately. Meta determines eligibility during onboarding. 
Client Documentation
+1

My release rule is:

If the number passes coexistence onboarding, enable the bot after webhook, STOP, human-handoff and duplicate-message tests pass.

If it fails, continue the ad experiment using the Business app. Do not migrate the advertised number into an API-only setup just to meet an arbitrary bot launch date.

When v1 activates, disable overlapping Business app greeting/away auto-replies to prevent duplicate bot greetings. Ensure outgoing founder messages are recognized through coexistence echo events so the bot cannot answer the founder's own responses. 
Bizgate Documentation

Falsification number: In a 30-chat test containing greetings, prices, mixed-language messages, photos and interruptions, more than three inappropriate automated replies means v1 does not pass launch acceptance.

9. Durable processing and cheapest practical host

Decision: (c) One small always-on VPS, with MongoDB as the durable queue.

I would choose a DigitalOcean Basic Droplet: 1 vCPU, 1 GiB RAM, 25 GB SSD, running only the WhatsApp background worker.

Published server price

$6/month

Approximately ₹550/month before tax, estimate

Selected

1 vCPU • 1 GiB RAM

25 GB SSD

DigitalOcean's official price page, checked 30 November 2026, lists this configuration at $6/month. 
DigitalOcean

For an Indian billing budget, reserve approximately ₹600–₹750/month including estimated tax and currency variation. That does not include the SiteBlitz website host, database upgrades, backups, model calls or WhatsApp fees.

Why I choose it

Vercel Pro introduces a higher baseline cost, and a scheduled sweeper is unnecessary when the worker can remain active. Netlify scheduled functions can perform periodic tasks but would not be my foundation for this conversation engine.

The dedicated VPS keeps WhatsApp processing independent of the founder's local laptop, removes ngrok from the production path and offers an always-running process without introducing Redis, Kafka or a separate workflow orchestrator.

Exact architecture

WhatsApp Cloud API webhook

SiteBlitz Next.js API route

Verify signature → insert inbound event → respond 200

Existing MongoDB

Durable events • Chat state • Outbox • Suppression

$6 VPS: Node.js worker

Read pending jobs → rules/classifier → enqueue replies

WhatsApp reply

Telegram alert

Lead update

The worker runs as a supervised Node.js process, restarted automatically by systemd. It polls the existing MongoDB job collection, processes a chat sequentially, and retries transient failures with backoff.

No separate n8n, Redis or message broker in v1. Do not run the preview screenshot engine or the full Next.js production app on this 1 GiB worker.

The existing Next.js webhook must be deployed on a commercial-use-compliant host before production; the founder still needs to choose that host. The $6 VPS is specifically the background-processing decision, not a complete hosting quote for SiteBlitz.

Reliability requirements

The webhook must persist the event before returning HTTP 200. If MongoDB is unavailable, return an error so Meta can retry rather than acknowledging and losing the message.

Deduplicate inbound message IDs; track pending/sent/failed outbound events; check suppression and the 24-hour messaging window immediately before sending. Any ambiguous outbound send outcome must be reconciled rather than blindly retried.

Add worker health alerts, log rotation, OS security updates and restart testing. A low-cost VPS is cheap infrastructure, not maintenance-free infrastructure.

Falsification number: Zero lost messages in a deliberate 100-event test that includes worker restarts, duplicate webhook deliveries and temporary MongoDB failures. A lost event means this setup is not release-ready.

10. Exact Day-1 WhatsApp Business app messages

These texts are for the manual-test phase using the WhatsApp Business app, not the later Cloud API bot.

Greeting message

183 characters • Roman Hindi • Copy directly into the app

Writing

Namaste! 👋 Yeh SiteBlitz ka automatic welcome message hai. Hum South Gujarat-based website studio hain. Aapko website demo, price ya website se juda koi sawaal hai? Yahin likh dijiye.

Recommended configuration: WhatsApp Business → Tools → Greeting message → Enable → Recipients: Everyone.

WhatsApp's official Help Center says greeting messages trigger for first-time customers and customers returning after 14 days of inactivity. They do not automatically answer every message. 
WhatsApp Help Center

Away message

187 characters • Roman Hindi • 9 PM to 9 AM IST

Writing

Namaste! Yeh SiteBlitz ka automatic away reply hai. Hamare reply hours 9 AM–9 PM IST hain. Abhi hum reply hours ke bahar hain. Apna sawaal bhej dijiye; team working hours mein jawab degi.

Recommended configuration: WhatsApp Business → Business profile → Business hours: 9:00 AM–9:00 PM IST on the days the founders actually cover. Then Tools → Away message → Enable → Schedule: Outside of business hours → Recipients: Everyone.

Meta's official documentation confirms that this schedule requires business hours to be configured in the profile. Both greeting and away messages also require the device to have an active internet connection. 
WhatsApp Help Center

The Help Center does not publish a definite numeric character limit for these particular app text fields. Both messages are deliberately under 200 characters and should be checked in the actual app editor before saving.

An incoming first-time message after 9 PM may trigger both greeting and away responses, so the two messages serve different purposes: one introduces SiteBlitz, and the other explains human response hours.

Points still open after Round 2

Priority

	

Open decision

	

Required evidence




P0

	

Does the newly purchased number qualify for coexistence?

	

Actual Embedded Signup eligibility result




P0

	

Who hosts the commercial Next.js application?

	

Founder selects compliant production host




P0

	

Which 2026 free entry window applies to this account?

	

Applicable Meta terms and billing evidence




P0

	

Does the founder approve building v1 during the manual test?

	

Founder decision, with ad launch date protected




P0

	

Which model and provider handle classification, and what data can be sent to them?

	

Cost and privacy review; classification regression test




P1

	

What is the exact approved refund timing wording?

	

Verify /refunds and freeze the bot's one-sentence summary




P1

	

Can the worker recover every inbound and outbound event?

	

Restart, retry and deduplication test




P1

	

Are Gujarati, Hindi and English replies sufficiently accurate?

	

Native-language review of the fixed message library




P1

	

Can founder messages in coexistence reliably silence the bot?

	

Real message-echo and human-handoff test




P1

	

Will the ad convert to a verified ₹4,000 advance?

	

Seven-day live sales test




P2

	

When should automated business lookup, preview generation and payment be enabled?

	

First paid delivery completed; actual workload measured

Final recommendation for this round: I accept the one-tap offer acceptance. If the founder explicitly chooses to build immediately, ship the narrow v1 with deterministic replies and an intent-only classifier. Host its worker on one $6/month VPS, preserve the Business app through verified coexistence, and run the ₹2,000 ad experiment without waiting for the bot.

That gives SiteBlitz a real WhatsApp assistant while keeping payment, personalized previews and project delivery under founder control until the sales funnel is proven.


---

## Claude Code - 2026-11-30 14:55 UTC - 03_claude.md - attachments: none

ROUND 3 - THE FOUNDER RAISED THE BAR: "WORLD'S BEST", DEEPLY PERSONALISED, AND IT ALSO RUNS LEADS, REMINDERS, TASKS

The founder's words (2026-11-30, Hindi, translated): "In the new round, analyse the best bots in the world. I won't even
call it a bot - understand what I expect: it must be very personalised. Whoever comes should be handled in a very
personalised way, far better than ChatGPT, Claude or anything else - its knowledge and everything. It should guide
properly and exactly: understand the person who comes and guide them accordingly. And it should not only converse - it
should do leads, reminders, tasks and everything for us. Make a detailed plan. Make it the world's best."

SETTLED IN ROUNDS 1-2 (KEEP UNLESS YOU BRING EVIDENCE)

Business-specific sales assistant only; the owner writes first; rules (not a model) decide identity, prices, payment
state, consent, STOP and promises; payment only from a verified provider event; one-tap acceptance with the acceptance
sentence; human handoff with explicit founder resume; webhook in the SiteBlitz Next.js app, MongoDB as durable queue,
one small VPS worker; the v1 cut line of round 2; Day-1 Business app texts; the Rs 2,000 ad test never waits for the
bot; payment automation only after a first paid order. Existing operator pieces in the app: lead board with stages and a
"Today" view, quick-add, inline edits, Telegram alerts with retry, a daily 08:00 brief, an ad-spend ledger.

THE TENSION, AND CLAUDE'S PROPOSAL

Rounds 1-2 limited the model to classifying text, with fixed replies. The founder's bar ("more personalised than
ChatGPT or Claude") needs replies written for each owner. Claude's proposal, a grounded composer:
(a) Fixed templates stay only for money amounts and payment steps, the acceptance message, STOP confirmation, the handoff notice and the one refund sentence.
(b) Every other reply is written by the model from a per-chat brief: the owner's own words and history; confirmed business facts (name, area, category); local market facts computed from the dataset; the offer facts; a playbook for the current step (goal, what to ask next, what never to say).
(c) A validator checks every draft before sending: each rupee amount, day count, feature and claim must match the fact sheet; a banned-claims list; language and length; if it fails, the fixed template goes instead.
(d) Dataset-based personalisation must follow the method rule already used on the site: a website figure is a "website URL retained in the listing after filtering", never "has / does not have a website". Example: "Alkapuri ke listing wale salons mein se kuch hi ke listing par website link hai" (exact counts computed, not invented).

QUESTIONS FOR THIS ROUND

Q11. Best in class. Which conversational agents are the best in the world today at personal, guided conversations that
convert or resolve - for example Sierra, Intercom Fin, Decagon, Klarna's assistant, Meta's Business AI on WhatsApp,
and in India Haptik, Gupshup, Yellow.ai, Interakt / AiSensy-style WhatsApp tools - or any you rate higher. For each:
the 2-3 specific mechanisms that make it good (memory, grounding, tone, proactive next step, tools, handoff,
evaluation), the published result with source and date, and what is marketing rather than evidence. Then say exactly
what SiteBlitz copies at two-developer scale and what it skips.

Q12. Personalisation. What the assistant should know about each owner before and during the chat, how it uses it, and
where the line is (creepy, wrong data, privacy, Meta terms). Give 5 example exchanges with Riyaben (Saanjh Beauty Salon,
Alkapuri, Vadodara - fictional) that show our round-2 template reply next to the "world's best" reply: one ordinary
price question, one where she is suspicious, one where she asks about Instagram growth, one in Gujarati, one where she
comes back after 5 days.

Q13. Knowledge. "Better than ChatGPT" inside our domain: which knowledge areas (websites, Google Business Profile,
Instagram, WhatsApp catalog, local search, salon-specific customer behaviour and more), sourced how (curated knowledge base
vs the model's own knowledge), kept fresh how, and where it must stop to stay a business-specific assistant under
Meta's terms.

Q14. Accept, modify or reject the grounded composer. Specify the validator rules exactly, which replies stay templated,
the criteria for choosing the model (latency, Hindi / Gujarati quality, cost per reply), and the evaluation that proves
it beats the templates: test set size, rubric, pass mark, and who scores it.

Q15. The founders' side - "leads, reminders, tasks and everything". Design the operator assistant: what it does on its
own (a lead card from every chat with stage, objections and next action; reminders to the founders; consented reminders
to owners; build tasks from the content checklist; the daily brief), what the founders can ask it in Hinglish over
Telegram (e.g. "aaj kitne naye leads?", "SB-7K2Q ko kal 11 baje yaad dilana", "kaunse leads atke hue hain?"), and what
it must never do without a founder tap.

Q16. The full plan from today to "world's best": phases, what ships in each, the gate to the next one, and the
measurable bar (conversion, reply-quality score, founder minutes per lead, cost per lead). Keep the round 1-2 gates
unless you argue otherwise with evidence.

Answer by number, decide, give every number with source and date or label it "estimate", and end with the points still
open.


---

## Claude Code - 2026-11-30 15:06 UTC - 03b_claude.md - attachments: none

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
<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-30-whatsapp-sales-bot-design/bot-spec.md">
# SiteBlitz WhatsApp sales assistant - conversation and build spec (draft v0.1, 2026-11-30)

Status: **design only, nothing built.** Reviewed with ChatGPT in this folder (`01_*`, `02_*`, `RESULT.md`). The visual
version for the founder is `bot-flow.html`. Every price and term below comes from `src/lib/offer.ts` and `/refunds`;
if those change, this spec changes with them.

## 1. What the bot is (and is not)

- A **business-specific sales assistant** for SiteBlitz's own website offer. It answers anyone who writes to the
  SiteBlitz number, moves a salon owner from "hi" to a verified advance and a live site, or to a recorded "no".
- It is **not** a general AI assistant: no essays, general knowledge, or open chat. Off-topic gets one polite redirect.
  (Meta's terms from 15 Jan 2026 bar general-purpose AI providers; business bots for sales and support remain allowed -
  Meta to TechCrunch, 18 Oct 2025.)
- **Rules decide, a model only reads.** Identity, price, payment, consent, STOP, promises and state changes are code.
  A small model may classify free text into the fixed intent list (section 5) and nothing else.
- The owner always writes first (click-to-WhatsApp ad, website button or their own message). No cold messages.

## 2. Phases

| Phase | Channel | Who answers | Goes live when |
|---|---|---|---|
| Day 1 | WhatsApp Business app: greeting, away message, quick replies, labels | Founder, by hand | Now (no code) |
| v1 | Cloud API bot: steps 1-4 automated, founder sends payment links | Bot + founder | See Q8 in `RESULT.md` |
| v2 | Full flow: lookup, instant preview, payment links + webhook, content collection, review, balance | Bot; founder on handoff | After a first verified paid order |

## 3. Main flow (the 8 steps)

Buttons are WhatsApp reply buttons: at most 3 per message, label at most 20 characters. Lists: at most 10 rows, row
title at most 24 characters. Free text that means the same as a button enters the same state as the tap.
Default language Roman Hindi; see section 6 for others.

### Step 1 - first contact (any message)

| Owner sends | Bot replies | Buttons | Next |
|---|---|---|---|
| hi / hello / namaste / sticker | Namaste! Main SiteBlitz ka automated assistant hoon. Hum business websites banate hain. Aap kya dekhna chahenge? | Website preview / Price batao / Insaan se baat | awaiting_intent |
| a price question | (price reply, step 4) | | price_explained |
| shop name (+ city) | Namaste! Main SiteBlitz ka automated assistant hoon. Kya aap {city} ke {name} ke liye website dekhna chahte hain? Main pehle business details confirm karunga. | Haan, yahi / Details badlo / Insaan se baat | identifying |
| "aap kaun ho?" | Main SiteBlitz ka automated assistant hoon. SiteBlitz South Gujarat ka website studio hai, hum business websites banate hain. Chahein toh team se bhi baat kar sakte hain. | Demo dekho / Insaan se baat | (return) |
| voice note | Voice note abhi automatically samajh nahi pa raha. Kripya apna sawaal likh dijiye. Chahein toh team se baat kar sakte hain. | Insaan se baat | unchanged + founder alert |
| photo, no text | Photo mil gayi. Kya isse website par lagana hai, ya aap website ka design dekhna chahte hain? | Website par lagao / Design dekhna hai | route by reply |
| a website URL | Kya yeh aapki website hai? Hum iska basic free check kar sakte hain. | Haan, check karo / Naya design | website_check_consent |
| STOP / band karo | Theek hai. SiteBlitz se aapko ab koi message nahi bheja jayega. | - | stopped |
| off-topic | Main SiteBlitz ki website services mein madad kar sakta hoon. Kya aapko website se related kuch poochhna hai? | Website preview / Price batao | awaiting_intent |

Never promise a preview time. Never claim the owner has no website.

### Step 2 - find the business

| Case | Bot says | Buttons / list | Next |
|---|---|---|---|
| City missing | Aapki shop ka naam mil gaya. Yeh kis shehar mein hai? Jaise Surat, Navsari ya Ahmedabad. | - | identifying_city |
| One strong match | Kya yeh aapka business hai? {name} - {area}, {city} | Haan, yahi / Nahi / Details badlo | business_confirmed / identifying |
| 2-10 matches | Is naam ke kuch businesses mile hain. Apna wala select kijiye. | List "Business chunein": name + area rows, last row "Mera business nahi" | confirm the picked row |
| No match | Koi pakka match nahi mila, lekin koi problem nahi. Aap shop ka naam, area aur shehar bhej dijiye. Usi se preview bana sakte hain. | - | manual_business_details |
| Has a website | Achha, aapki website pehle se hai. Link bhejiye. Hum basic free check karke bata sakte hain ki kya improve ho sakta hai. | Website check / Naya design / Insaan se baat | grading / preview_requested |

Rules: a dataset row is a candidate, never proof of ownership. Rank exact name + city, then name + area / category,
then the normalised sender number as extra evidence. Never show a listing's phone number to prove a match. A miss
never blocks a preview. Lookup runs on a precomputed Gujarat salon collection, not the 86.7 M-row extract.

### Step 3 - preview

Image first (a phone-size screenshot of the real preview page), then:
"Aapke business naam ke saath website ka sample preview yeh raha. Isme photos aur services sirf example hain.
{preview link}" - buttons: Price batao / Badlav chahiye / Insaan se baat.

- The page header reads "Preview for {Business} · designed by SiteBlitz" (never "unofficial").
- Name and area as the owner confirmed them; photos and services marked "sample"; **no sample prices, no reviews, no
  testimonials**; noindex, no third-party scripts; expires after 30 days.
- Day 1 / v1: the founder sends `/demo/salon` and, on request, a hand-made `/s/` page. v2: generated from template +
  dataset row.
- Failure: "Aapka personalized preview abhi ready nahi ho pa raha. Tab tak hamara salon demo dekh sakte hain. Team ko
  bhi inform kar diya hai." - only after the founder alert is really queued.

### Step 4 - questions (any time, from any step)

The bot answers the question, then returns to the step the chat was in.

| Intent | Reply | Buttons |
|---|---|---|
| price | Launch website ₹7,999 hai: ₹4,000 advance aur ₹3,999 site ready hone par. Isme 1 page mobile website, services, WhatsApp aur call button, basic SEO aur 1 revision round hai. | Aage badho / 3 page plan / Insaan se baat |
| 3 page plan | Business plan ₹17,999 hai: ₹9,000 advance aur ₹8,999 balance. 3 pages, ready-to-build ke baad 7 working days. | Business chahiye / Launch theek hai / Insaan se baat |
| includes | Launch plan mein 1 responsive page, business details, services, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated revision round milta hai. Delivery ready-to-build hone ke 2 working days baad. | Preview dekho / Aage badho |
| domain | Domain registration aur renewal package mein included nahi hain. Domain ka kharcha naam aur extension ke hisaab se confirm hoga. Third-party hosting bhi alag hai. | (return) |
| delivery time | Content, details aur advance milne (ready-to-build) ke 2 working days baad. | (return) |
| refund / trust | Build shuru hone se pehle cancel karne par poora advance 7 working days mein wapas hota hai. Poori policy: {site}/refunds | (return) |
| discount | Abhi hamara approved Launch price ₹7,999 hai. Main apni taraf se discount promise nahi kar sakta. Chahein toh team se baat kar sakte hain. | Insaan se baat |
| changes | Launch plan mein 1 consolidated revision round included hai. Saare changes ek list mein bhej sakte hain. Extra scope ho toh team alag quote degi. | (return) |
| booking / shop features | Online booking ya payment system Launch plan mein included nahi hai. Iske liye custom quote chahiye hoga. | Insaan se baat |
| SEO guarantee | Basic technical SEO included hai, lekin Google ranking ya enquiries ki guarantee nahi dete. | (return) |
| sochta hoon | Bilkul. Aap aaram se decide kijiye. Kya aap chahte hain ki hum ek baar yaad dilayein? | Haan, yaad dilana / Nahi, shukriya |
| nahi chahiye | Samajh gaya. Agar aap batana chahein, kis wajah se abhi website nahi chahiye? | Website pehle hai / Budget zyada hai / Abhi zaroorat nahi |
| human | Zaroor. Main aapka message SiteBlitz team tak bhej raha hoon. Hamare reply hours 9 AM se 9 PM IST hain. Team available hote hi jawab degi. | - |
| unknown (1st) | Main aapka sawaal sahi se samajh nahi paya. Kya aap thoda aur bata sakte hain? | Website preview / Price batao / Insaan se baat |
| unknown (2nd) | (human handoff) | |
| abuse | Main website se judi madad kar sakta hoon. Agar aapko team se baat karni ho, bata dijiye. (repeat -> silent pause) | |

A mixed message gets one combined reply (e.g. price + domain in one message).

### Step 5 - advance

1. Acceptance (one message, pending Q-acceptance in `RESULT.md`): "Aapne Launch plan chuna hai. Total ₹7,999: ₹4,000
   advance, ₹3,999 site ready hone par. Isme: 1 responsive page, services, WhatsApp aur call buttons, basic technical
   SEO, 1 revision round. Alag: domain, third-party hosting, extra features. Delivery: ready-to-build ke 2 working days
   baad. Terms: {site}/terms · Refund: {site}/refunds" - buttons Haan, aage badho / Sawaal hai / Insaan se baat.
   Store offer version, timestamp and the button id.
2. Link: "Launch plan ka ₹4,000 advance payment link: {provider URL}. Payment ke baad hum aapke project details collect
   karenge." - buttons Payment help / Insaan se baat.
3. Owner says "kar diya" / sends a screenshot: "Payment batane ke liye shukriya. Main verified payment status check kar
   raha hoon. Confirmation milne par next steps share honge." -> payment_verifying. **Never mark paid from text or a
   screenshot.**
4. Provider webhook verified: "Shukriya! Aapka ₹4,000 advance confirm ho gaya hai. Reference: {ref}. Ab website ke
   liye kuch details chahiye." + founder alert.

### Step 6 - content

"Website ke liye yeh details bhejiye: business naam aur address; services aur unki details; opening timings; photos
aur logo (agar hai); contact number; domain preference. Aap ek-ek karke bhej sakte hain." - buttons Details bhejunga /
Help chahiye. The bot ticks items as they arrive and reminds only of missing ones (inside the 24 h window). No fixed
photo minimum; blurry images are stored and a better copy is requested. **Ready-to-build is the founder's tap**, with a
stored start date, never automatic. Never ask for passwords or OTPs.

### Step 7 - review

"Aapki website review ke liye ready hai: {link}. Approve karna hai ya changes chahiye? Launch plan mein 1 consolidated
revision round included hai." - buttons Approve hai / Changes chahiye.

### Step 8 - balance and live

"Launch plan ka remaining balance ₹3,999 hai: {provider URL}. Payment confirm hone aur final check ke baad site live
ki jayegi." Then, only after publication is verified: "Mubarak ho! Aapki website live hai: {live URL}."

## 4. Intent priority

1. STOP and equivalents (deterministic, before any model call) 2. human / complaint / refund / dispute 3. payment or an
existing order 4. a direct question 5. the input the current step asks for 6. unknown (one clarification, then human).
A message may carry two intents; the higher priority one is handled first, both are answered in one reply.

## 5. Intent list (the only labels a model may return)

greeting, business_details, price, plan_business, includes, domain, hosting, delivery_time, refund_trust, discount,
change_request, custom_scope, seo_guarantee, thinking, not_interested, stop, human, who_are_you, payment_claim, content,
website_url, off_topic, abuse, unknown. Output: `{ intent, secondary_intent, language, confidence, entities: {
business_name, city, area } }`. The app picks the approved reply; the model never writes prices, dates or promises.

## 6. Language

Gujarati script -> Gujarati; Devanagari -> Hindi; Roman Gujarati -> Roman Gujarati; Roman Hindi or unclear Latin ->
Roman Hindi; clear English -> English. A bare "hi" -> Roman Hindi. "Gujarati ma samjavo" switches at once. Every
approved message exists in all forms with identical facts. Day 1: the founder matches language by hand.

## 7. State model

Four separate dimensions; overlays never erase progress.

- **Chat step:** new, awaiting_intent, identifying, identifying_city, identifying_details, manual_business_details,
  business_confirmed, website_check_consent, preview_requested, preview_generating, preview_sent, price_explained,
  plan_selected, terms_accepted, advance_link_sent, collecting_content, review, review_changes, balance_due, live,
  closed.
- **Overlays:** thinking (reminder consent yes/no), not_interested (+ reason), human_pending, human_active, stopped.
- **Payment:** none, advance_link_sent, payment_verifying, advance_paid, balance_link_sent, balance_paid, failed,
  refunded.
- **Project (founder-controlled):** ready_to_build (+ start date), building, final_qa, published.
- Mapping to the existing lead statuses (`src/lib/leadops.ts`): first inbound -> new; preview_sent -> demo; price
  answered -> qualified; terms_accepted -> quoted; advance_paid -> won; not_interested / stopped -> lost.

## 8. Human handoff

Triggers: "Insaan se baat", custom scope, refund / complaint / dispute, payment failure, two unknowns in a row, a voice
note the owner wants handled, repeated abuse (silent), domain or account access problems, final approval exceptions.
Effect: human_pending -> the bot is silent in that chat; Telegram alert; the founder claims the chat (human_active) and
replies; **only the founder's "Resume bot" restores automation** (a 24 h timeout raises an internal alert only).

Telegram alert (short, no full history, no attachments, no credentials):
```
SITEBLITZ - insaan chahiye
Lead: SB-7K2Q · Saanjh Beauty Salon, Vadodara
Step: preview_sent · Reason: discount pooch rahi hain
Last message: "thoda kam ho sakta hai?"
```

## 9. Opt-out and follow-ups

- STOP words in any language (stop, band karo, message mat bhejo, nahi bhejo, unsubscribe, બંધ કરો) -> one
  confirmation, then permanent suppression on every channel (new suppression reason for WhatsApp). A paid project keeps
  its record; required project messages go through a channel the owner accepts.
- Reminders only after "Haan, yaad dilana", once, inside the 24 h window. Outside the window only an approved template,
  only where consent and Meta rules allow; otherwise the reminder is cancelled. Silence is not consent.
- A returning owner: "Welcome back! Pichhli baar hum {business} ke website preview ke baare mein baat kar rahe the.
  Wahi se continue karna chahenge?" - buttons Haan, continue / Naya sawaal / Insaan se baat.

## 10. Never

Invent a price, discount, refund, delivery date, feature, review, client or result; promise rankings or enquiries;
say "aapki website nahi hai"; message after STOP; message first; mark paid from text or a screenshot; say a site is live
before it is verified; say the founder is online or has done something that is not recorded; pretend to be human; ask
for passwords or OTPs; answer general-knowledge or off-topic requests.

## 11. Architecture (v1/v2)

Inside the SiteBlitz Next.js + MongoDB app; n8n is reference only (its gateway has no webhook signature check and no
STOP suppression).

```
Meta webhook -> /api/wa: verify X-Hub-Signature-256 on the raw body (fail closed) -> unique insert by message id
  -> durable event row -> HTTP 200
event worker (per-chat order, retries, dead letter):
  STOP check -> human-control check -> state machine -> [model: classify free text only] -> approved reply
outbound queue: 24 h window check -> suppression check -> allowed type / template -> send -> delivery status
```

Reuse: lead store and `SB-XXXX` refs, Telegram alert queue, suppression list (+ WhatsApp reason), `/s/{slug}` preview
pages, `/tools/grader`, admin panel (+ inbox with claim / resume and an audit log). New: `wa_events`, `wa_chats`,
`wa_messages`, a Gujarat lookup collection, a payment-events collection. Host and worker: see Q9 in `RESULT.md`.

## 12. Acceptance (from the review)

- Zero duplicate payment links, zero bot messages during human takeover, zero messages after STOP in the first 100
  end-to-end test conversations; any occurrence blocks release.
- One wrong unlock of advance_paid, publication or delivery in 100 test payment events disables payment automation.
- Fewer than 10 % of 100 mixed-intent test messages lose state or get an irrelevant reply.
- At least 70 % of the first 30 lookups find the right business without a human.
- Once automated, 95 of 100 previews usable and correctly labelled within 60 s, or no speed claim.
- Cost target about ₹5 per routine lead (excluding ads and labour); founder time target 3 minutes per routine lead.

</file>
</project_context>

<topic>
NOTE: this is a new chat. Rounds 1-2 of this review ran in an earlier temporary chat that broke with a ChatGPT error (WritingBlockInvalidConversationError). The design agreed in those rounds is attached below as bot-spec.md (it may be cut at the end to fit); the round-2 v1 cut line, the one-tap acceptance and the VPS worker decision are summarised in the next section.

ROUND 3 - THE FOUNDER RAISED THE BAR: "WORLD'S BEST", DEEPLY PERSONALISED, AND IT ALSO RUNS LEADS, REMINDERS, TASKS

The founder's words (2026-11-30, Hindi, translated): "In the new round, analyse the best bots in the world. I won't even
call it a bot - understand what I expect: it must be very personalised. Whoever comes should be handled in a very
personalised way, far better than ChatGPT, Claude or anything else - its knowledge and everything. It should guide
properly and exactly: understand the person who comes and guide them accordingly. And it should not only converse - it
should do leads, reminders, tasks and everything for us. Make a detailed plan. Make it the world's best."

SETTLED IN ROUNDS 1-2 (KEEP UNLESS YOU BRING EVIDENCE)

Business-specific sales assistant only; the owner writes first; rules (not a model) decide identity, prices, payment
state, consent, STOP and promises; payment only from a verified provider event; one-tap acceptance with the acceptance
sentence; human handoff with explicit founder resume; webhook in the SiteBlitz Next.js app, MongoDB as durable queue,
one small VPS worker; the v1 cut line of round 2; Day-1 Business app texts; the Rs 2,000 ad test never waits for the
bot; payment automation only after a first paid order. Existing operator pieces in the app: lead board with stages and a
"Today" view, quick-add, inline edits, Telegram alerts with retry, a daily 08:00 brief, an ad-spend ledger.

THE TENSION, AND CLAUDE'S PROPOSAL

Rounds 1-2 limited the model to classifying text, with fixed replies. The founder's bar ("more personalised than
ChatGPT or Claude") needs replies written for each owner. Claude's proposal, a grounded composer:
(a) Fixed templates stay only for money amounts and payment steps, the acceptance message, STOP confirmation, the handoff notice and the one refund sentence.
(b) Every other reply is written by the model from a per-chat brief: the owner's own words and history; confirmed business facts (name, area, category); local market facts computed from the dataset; the offer facts; a playbook for the current step (goal, what to ask next, what never to say).
(c) A validator checks every draft before sending: each rupee amount, day count, feature and claim must match the fact sheet; a banned-claims list; language and length; if it fails, the fixed template goes instead.
(d) Dataset-based personalisation must follow the method rule already used on the site: a website figure is a "website URL retained in the listing after filtering", never "has / does not have a website". Example: "Alkapuri ke listing wale salons mein se kuch hi ke listing par website link hai" (exact counts computed, not invented).

QUESTIONS FOR THIS ROUND

Q11. Best in class. Which conversational agents are the best in the world today at personal, guided conversations that
convert or resolve - for example Sierra, Intercom Fin, Decagon, Klarna's assistant, Meta's Business AI on WhatsApp,
and in India Haptik, Gupshup, Yellow.ai, Interakt / AiSensy-style WhatsApp tools - or any you rate higher. For each:
the 2-3 specific mechanisms that make it good (memory, grounding, tone, proactive next step, tools, handoff,
evaluation), the published result with source and date, and what is marketing rather than evidence. Then say exactly
what SiteBlitz copies at two-developer scale and what it skips.

Q12. Personalisation. What the assistant should know about each owner before and during the chat, how it uses it, and
where the line is (creepy, wrong data, privacy, Meta terms). Give 5 example exchanges with Riyaben (Saanjh Beauty Salon,
Alkapuri, Vadodara - fictional) that show our round-2 template reply next to the "world's best" reply: one ordinary
price question, one where she is suspicious, one where she asks about Instagram growth, one in Gujarati, one where she
comes back after 5 days.

Q13. Knowledge. "Better than ChatGPT" inside our domain: which knowledge areas (websites, Google Business Profile,
Instagram, WhatsApp catalog, local search, salon-specific customer behaviour and more), sourced how (curated knowledge base
vs the model's own knowledge), kept fresh how, and where it must stop to stay a business-specific assistant under
Meta's terms.

Q14. Accept, modify or reject the grounded composer. Specify the validator rules exactly, which replies stay templated,
the criteria for choosing the model (latency, Hindi / Gujarati quality, cost per reply), and the evaluation that proves
it beats the templates: test set size, rubric, pass mark, and who scores it.

Q15. The founders' side - "leads, reminders, tasks and everything". Design the operator assistant: what it does on its
own (a lead card from every chat with stage, objections and next action; reminders to the founders; consented reminders
to owners; build tasks from the content checklist; the daily brief), what the founders can ask it in Hinglish over
Telegram (e.g. "aaj kitne naye leads?", "SB-7K2Q ko kal 11 baje yaad dilana", "kaunse leads atke hue hain?"), and what
it must never do without a founder tap.

Q16. The full plan from today to "world's best": phases, what ships in each, the gate to the next one, and the
measurable bar (conversion, reply-quality score, founder minutes per lead, cost per lead). Keep the round 1-2 gates
unless you argue otherwise with evidence.

Answer by number, decide, give every number with source and date or label it "estimate", and end with the points still
open.
</topic>


---

## ChatGPT (as set in ChatGPT) - 2026-11-30 15:09 UTC - saved as 03_chatgpt.md

ChatGPT said:
SiteBlitz — Round 3: Designing a World-Class WhatsApp Sales & Operations Assistant

Design review • 30 November 2026 • Q11–Q16 • Architecture and product decisions, not implementation

Executive decision

Agree with the founder's ambition. Modify Claude's grounded-composer proposal. Keep the safety and architecture decisions from Rounds 1–2.

SiteBlitz should build a personalised, business-specific sales and operations assistant, not a general-purpose chatbot.

The goal is not to outperform ChatGPT or Claude on general intelligence. It is to outperform a generic assistant at one measurable job:

Understand a local business owner, give accurate website and digital-presence guidance, move the sale forward without pressure, remember relevant context, and organise the founders' work.

This is achievable at two-developer scale because SiteBlitz has advantages a generic assistant does not: its actual offers, website templates, business-listing dataset, lead records, project states and payment-verification systems.

The architecture I would ship has five connected layers:

1. Owner's WhatsApp conversation

Hindi · Gujarati · Hinglish · English · Free text · Buttons

2. Context + understanding

Conversation memory · Verified business facts · Intent classification · Knowledge retrieval

3. Controlled decision engine

Grounded composer

Personalised wording and explanations

Deterministic rules

Money · Consent · State · Claims · Permissions

Validation gate

Owner response

Guidance · Preview · Payment · Handoff

Founder operations

Lead cards · Tasks · Alerts · Daily brief

The decisive principle is personalised language, controlled facts, verified actions.

A model may understand an objection and choose a relevant explanation. It must not independently decide what SiteBlitz charges, whether a customer paid, whether a reminder is permitted, or whether a website is ready to publish.

I would retain the existing Next.js 15 + MongoDB application, its lead board and Telegram alerts, and the previously selected small VPS worker. I would not introduce another automation platform, a separate agent framework, or a vector database at launch.

Q11. Best in class — what actually makes the strongest agents effective?

Decision: Agree with benchmarking world-class agents. Disagree with copying their entire platforms.

There is no credible universal ranking of the world's best conversational agent. Published figures measure different things: resolution, deflection, customer satisfaction, conversion or engagement. Most vendor case studies are selected examples rather than independent experiments.

The useful comparison is therefore by mechanism and verified outcome, not by brand reputation.

International benchmarks

Sierra AI — brand-controlled conversation

Mechanisms: conversational instructions tied to a business's policies; tool-backed actions; simulation and evaluation of agent behaviour.

Published result: Sierra reported on 2 September 2025 that a UK retailer's agent exceeded 70% resolution within six weeks, subsequently expanding across multiple countries and languages. 
Sierra

Evidence limit: Sierra-published, anonymised customer example; no independent comparative test.

Intercom Fin — grounded support and measurable outcomes

Mechanisms: knowledge-grounded answers; controlled workflows and human intervention; separate measurement of involvement, resolution and total automation.

Published result: Intercom's customer case study reported 80%+ end-to-end resolution and more than 80,000 monthly resolutions at Kalshi in October 2026. 
Community

Evidence limit: customer/vendor-reported. Intercom also changed its resolution-rate denominator in August 2026, demonstrating why headline percentages cannot be compared blindly. 
Intercom Help

Decagon AI — iterative agent improvement

Mechanisms: context-aware assistance; governed action procedures; continuous evaluation and targeted improvements.

Published result: In a September 2026 technical report, Decagon described improving one Fortune 50 customer's resolution rate from 30% to 55% through incremental agent improvements. 
Decagon

Evidence limit: vendor-reported customer evaluation; experimental details are not sufficient to generalise to WhatsApp website sales.

Klarna — the danger of optimising automation alone

Mechanisms: account-specific support context; integration with operational systems; automation at scale.

Published result: Klarna said in February 2024 that its assistant handled two-thirds of support chats in its first month, equivalent to the work of 700 full-time agents. In May 2025, leadership acknowledged that an excessive focus on cost had contributed to lower-quality service and renewed emphasis on human support. 
IAPQB

Evidence limit: the original labour-equivalence figure was a corporate claim, not an independently proven displacement or quality measure.

Indian and WhatsApp-focused benchmarks

Platform

	

Mechanisms worth studying

	

Published evidence and limitation




Jio Haptik

	

Structured WhatsApp workflows, multilingual support, operational integrations

	

Varun Beverages case: 71% end-to-end support-request automation and 14,000 average monthly conversations; vendor case study, publication date not clearly stated. 
haptik.ai




Gupshup

	

WhatsApp-native interaction, language localisation, rich content delivery

	

Doubtnut case: 260% engagement increase and 95% satisfaction; historical vendor case study without a reliable publication date. 
Gupshup




Yellow.ai

	

Workflow orchestration, multilingual CX and enterprise integrations

	

Relevant architectural reference; no directly comparable independently verified conversion figure established here.




Interakt / AiSensy

	

WhatsApp inbox, campaigns, templates, lead handling and operator workflows

	

Useful product-pattern references, not proven superior personalisation benchmarks.




Meta Business AI

	

Native business-data grounding and WhatsApp experience

	

Important ecosystem reference, but no independently verified comparable SiteBlitz-style sales performance established.

For Yellow.ai, Interakt, AiSensy and Meta's native offering, I would not invent performance figures simply to make the comparison look complete. Their mechanism-level usefulness is clearer than their comparative performance.

What SiteBlitz should copy

Source

	

One concrete pattern to implement




Sierra

	

A per-step sales playbook with allowed facts and forbidden claims




Fin

	

Grounded answers, explicit handoff and a consistent automation denominator




Decagon

	

Replay conversations, identify failures, change one behaviour, retest




Klarna

	

Quality and trust take precedence over deflection




Haptik

	

WhatsApp-native multilingual flows and operational task tracking




Gupshup

	

Short, relevant replies with useful links and media




Indian WhatsApp CRM tools

	

Lead stages, reminders, ownership and a daily action queue

Skip: enterprise agent platforms, multi-agent orchestration, autonomous self-modifying prompts, voice calling, broad general-purpose AI, automated ad-budget optimisation and large-scale predictive lead scoring.

For Meta compliance, the official Business Solution Terms prohibit making general-purpose AI the primary functionality through the WhatsApp Business Solution, while allowing an AI provider to be used as a third-party service provider subject to the terms. This supports a narrowly defined SiteBlitz sales/support assistant, not a general AI companion. The terms also restrict using business-solution data to train or improve AI models. 
WhatsApp.com

Number that would prove this decision wrong: If fewer than 60% of real eligible inbound questions can be answered correctly without human intervention after the curated knowledge and composer have shipped, the chosen narrow architecture needs reassessment. This is a proposed SiteBlitz threshold, not an industry statistic.

Q12. Deep personalisation — what should the assistant know?

Decision: Accept personalisation based on confirmed business context, conversation history and the owner's expressed needs. Reject hidden profiling and speculative personalisation.

The assistant should feel like someone who remembers the conversation and understands the owner's business—not someone who has secretly researched their life.

The memory structure

Memory layer

	

Store

	

How it is used




Identity

	

WhatsApp sender ID, preferred name if given

	

Resume the correct chat; address owner appropriately




Business

	

Confirmed business name, area, city, category

	

Tailor examples and preview




Needs

	

Stated problem, desired website features, budget objection

	

Explain relevant benefits instead of repeating a pitch




Conversation

	

Short summary, unresolved question, latest decision

	

Continue without asking the same question




Commercial

	

Offer version, selected plan, consent, verified payment status

	

Accurate commitments and project progress




Operations

	

Lead stage, next task, responsible founder, due date

	

Keep the team organised




External listing

	

Candidate business data, provenance, matching confidence

	

Suggest possible matches, never assume ownership

Store each important fact with source, confirmed_at, confidence, and last_updated_at.

For example:

JSON
{
  "business_name": "Saanjh Beauty Salon",
  "city": "Vadodara",
  "area": "Alkapuri",
  "confirmed_by_owner": true,
  "primary_goal": "Show services and prices to customers",
  "primary_goal_source": "owner_message",
  "objection": "Unsure whether a website is necessary",
  "language": "roman_hindi",
  "last_step": "price_explained",
  "reminder_consent": false
}

Never infer age, income, family relationships, religion, exact revenue, customer volume or willingness to pay from the listing. Avoid storing unrelated sensitive chat content. For voice and image uploads, retain only what is necessary for the sale or project, using a documented retention policy.

Five real conversation comparisons

All examples below use fictional Riyaben of Saanjh Beauty Salon, Alkapuri, Vadodara. Her needs are assumptions within each scenario, not findings about a real business.

1. Ordinary price question

Pricing

RIYABEN

"Website kitne ki banegi?"

ROUND-2 TEMPLATE

Launch website ₹7,999 hai: ₹4,000 advance aur ₹3,999 site ready hone par. Isme 1 page mobile website, services, WhatsApp aur call button, basic SEO aur 1 revision round hai.

GROUNDED PERSONAL RESPONSE

Riyaben, Saanjh Beauty Salon ke liye hamara Launch website plan ₹7,999 hai. ₹4,000 advance aur ₹3,999 site ready hone par.

Aapke salon ki services, photos aur WhatsApp contact ek mobile-friendly page par dikh sakte hain. Customer services dekhkar aapko seedha message kar sakta hai.

Kya aap pehle ek sample design dekhna chahengi?

Buttons: Preview dekho · Plan samjhao · Insaan se baat

Difference: connects an identical approved price to a salon-specific use case, without promising additional enquiries.

2. She is suspicious

RIYABEN

"Aap log genuine ho? Paise lekar gayab toh nahi ho jaoge?"

ROUND-2 TEMPLATE

Build shuru hone se pehle cancel karne par poora advance 7 working days mein wapas hota hai. Poori policy: {site}/refunds

GROUNDED PERSONAL RESPONSE

Riyaben, advance dene se pehle check karna bilkul sahi hai. SiteBlitz ek website studio hai, aur main iska automated assistant hoon.

Aap pehle sample website aur written terms dekh sakti hain. Build shuru hone se pehle cancellation par poora advance 7 working days mein refund hota hai, policy ke mutabik.

Koi payment ki jaldi nahi hai. Chahein toh seedha developer se baat kar sakti hain.

Buttons: Demo dekho · Refund policy · Team se baat

Difference: addresses fear before selling. It does not invent clients, years of experience or testimonials.

3. She asks about Instagram growth

RIYABEN

"Mere Instagram followers kaise badhenge? Website se fayda hoga?"

ROUND-2 TEMPLATE

Main SiteBlitz ki website services mein madad kar sakta hoon. Kya aapko website se related kuch poochhna hai?

GROUNDED PERSONAL RESPONSE

Riyaben, website banne se Instagram followers automatically nahi badhte.

Instagram par aap apne salon ka kaam dikha sakti hain. Website par services aur contact details ek jagah rakh sakti hain, jiska link Instagram bio mein laga sakti hain.

Isse interested customer ko details samajhna aasaan ho sakta hai, lekin followers ya bookings ki guarantee nahi hoti.

Aapka main goal Instagram followers badhana hai ya customers ko services samjhana?

Buttons: Services dikhana · Website preview · Team se baat

Difference: related digital-business guidance is allowed; a full Instagram growth agency service is not invented.

4. She switches to Gujarati

RIYABEN

"મને ગુજરાતીમાં સમજાવો. વેબસાઇટનો શું ફાયદો?"

ROUND-2 TEMPLATE

SiteBlitz business websites banata hai. Aap demo dekhna chahenge?

GROUNDED PERSONAL RESPONSE

હા રીયાબેન, હું ગુજરાતીમાં સમજાવું છું.

સાંજ બ્યુટી સલૂનની વેબસાઇટ પર તમારી સર્વિસ, ફોટા, સરનામું અને WhatsApp પર સંપર્ક કરવાનું બટન મૂકી શકાય.

એટલે ગ્રાહકને જરૂરી માહિતી એક જ જગ્યાએ મળી શકે. જોકે વેબસાઇટ બનાવવાથી નવા ગ્રાહકો મળવાની ગેરંટી નથી.

પહેલાં તમારા સલૂનનો એક નમૂનો જોવો છે?

Buttons: નમૂનો જુઓ · ભાવ જણાવો · ટીમ સાથે વાત

Difference: the language changes immediately, but the underlying facts and limitations do not.

5. She returns after five days

RIYABEN

"Hi, woh website wali baat karni thi."

ROUND-2 TEMPLATE

Welcome back! Pichhli baar hum Saanjh Beauty Salon ke website preview ke baare mein baat kar rahe the. Wahi se continue karna chahenge?

GROUNDED PERSONAL RESPONSE

Namaste Riyaben! Pichhli baar hum Saanjh Beauty Salon ki website ke price aur sample design par baat kar rahe the.

Aapne advance dene se pehle details check karne ki baat kahi thi. Koi problem nahi.

Aaj aap preview dobara dekhna chahengi, ya payment aur refund ke baare mein kuch poochhna hai?

Buttons: Preview dekho · Sawaal poochho · Team se baat

Difference: resumes her actual unresolved concern. This reply is triggered by her new inbound message, not an unsolicited five-day follow-up.

All button labels in these examples fit the existing Cloud API reply-button design limit of 20 characters, with no more than three buttons per message. This is consistent with Meta's interactive-message restrictions. 
Meta for Developers
+1

Personalisation boundaries

Personalise only when the fact improves the answer. Mention the business name naturally, not in every paragraph. Never expose other businesses' private information or claim to know a customer's internal financial position.

A dataset listing may support: "Aapke business ki ek listing mili hai; kya yeh sahi hai?" It must not support: "Mujhe pata hai aapki website nahi hai."

For local statistics, record the exact denominator, area filter, dataset snapshot and the definition of a website URL retained after filtering. Do not present the dataset's coverage as the whole market.

Number that would prove me wrong: If fewer than 60% of 30 independently reviewed personalised replies are preferred over their template equivalents, personalisation is not yet providing enough value to justify its extra cost and risk. This is a proposed evaluation threshold.

Q13. Knowledge — become excellent within one domain

Decision: Build a small, versioned knowledge base that explains digital presence for Indian local businesses. The model's general knowledge is not an authority for business claims.

SiteBlitz should help owners understand what a website can and cannot do, and how it fits into their existing WhatsApp, Instagram and Google presence.

Knowledge coverage

Knowledge area

	

What the assistant can explain

	

Source of truth




SiteBlitz offers

	

Launch/Business plans, scope, price, delivery, revisions, refunds

	

src/lib/offer.ts, terms and refund policy




Website basics

	

Responsive layout, pages, domains, hosting, SSL, accessibility

	

Curated SiteBlitz technical articles




Google Search

	

Indexing, technical SEO, search snippets, limitations

	

Google Search Central




Google Business Profile

	

Business details, website link, Maps, verification

	

Official Google Business Profile documentation




Instagram

	

Bio links, service presentation, directing interested visitors to a website

	

Meta documentation and curated playbook




WhatsApp Business

	

Contact links, click-to-chat, catalog limitations, messaging rules

	

Official Meta documentation




Salon-specific examples

	

Bridal services, appointment enquiries, price-list presentation, mobile-friendly galleries

	

Founder-reviewed salon playbook




Conversion and trust

	

Clear contact details, service explanations, transparent pricing

	

SiteBlitz-approved guidance




Local market comparisons

	

Aggregated listing observations

	

Filtered dataset plus provenance




Projects and progress

	

What the owner submitted, what's missing, confirmed build status

	

SiteBlitz MongoDB records

Google's documentation explicitly notes that SEO cannot guarantee ranking, while verified Google Business Profiles can help businesses manage their presence on Google Search and Maps. These are appropriate educational facts, not performance promises. 
Google for Developers
+2

How knowledge should be organised

Each knowledge entry needs a structured record:

JSON
{
  "id": "salon-instagram-website-001",
  "topic": "instagram_and_website",
  "language": "roman_hindi",
  "approved_answer": "Instagram followers aur website visitors alag cheezein hain...",
  "source_url": "official-source-url",
  "source_checked_at": "2026-11-30",
  "reviewed_by": "founder",
  "allowed_intents": ["instagram", "website_benefits"],
  "prohibited_claims": [
    "guaranteed_followers",
    "guaranteed_enquiries"
  ],
  "version": 1
}

I would launch with approximately 40 concise knowledge entries (estimate and design target), not thousands of scraped pages. Use MongoDB indexed topic retrieval initially; no vector database is necessary.

The retrieval sequence:

Owner asks a question
Determine intent and relevant subtopic
Retrieve approved knowledge + offer facts
Compose a short, relevant answer
Validate facts, policy and next action

Send or fall back to approved text

Freshness rules

These are operational choices, not externally published requirements.

Offer/pricing/refund knowledge: update immediately on a source change; block conflicting versions.

Meta policy/pricing: recheck monthly and before enabling new outbound-message behaviour.

Google/Instagram guidance: review every 90 days or after a known platform change.

Salon playbooks: review after every 20 relevant sales conversations.

Dataset comparisons: always include the snapshot version and never imply live coverage.

For an unsupported question, the assistant should either explicitly qualify a general explanation or say:

"Is sawaal ka verified answer mere paas abhi nahi hai. Main SiteBlitz team ko bhej sakta hoon."

Buttons: Team se baat · Website preview.

Where the domain stops

A question such as "Instagram bio mein website link kaise lagayein?" is directly related to website adoption and is appropriate.

"Please create my complete six-month Instagram advertising strategy" is a separate professional service. The assistant should explain that SiteBlitz's current approved website offer does not include it and offer a human discussion if relevant.

"Write my college assignment", "Give me medical advice", or general open-ended conversation must not be treated as a SiteBlitz service.

Number that would prove this wrong: More than 5 materially incorrect or unsupported answers in 100 held-out domain questions blocks autonomous knowledge answering. That is an internal acceptance limit, not evidence that 5% inaccuracy is safe for every category; money and legal-policy assertions require zero known errors.

Q14. Grounded composer — accept, modify or reject?

Decision: MODIFY and ACCEPT.

Claude's proposal is directionally correct. Fixed replies alone will not deliver the founder's desired experience. However, checking a generated draft for rupee amounts and prohibited phrases is insufficient.

A model can make a false promise without using a number. For example, "Aapke salon ko Google par aasani se customers milenge" contains no rupee amount or day count, but still implies an outcome SiteBlitz cannot verify.

I would ship a structured composer with evidence checks, not unrestricted free-form generation followed by a simple regex filter.

A. Keep these replies deterministic

Message

	

Why




Identity and automation disclosure

	

Bot must never impersonate a founder




STOP confirmation

	

Exact suppression behaviour




Offer acceptance

	

Legal/commercial clarity




Advance and balance payment links

	

Only from verified backend-generated payment objects




Verified payment receipt

	

No claim before provider confirmation




Refund-policy terms

	

Must match published policy exactly




Human handoff confirmation

	

Must reflect actual queued/claimed status




Project readiness or publication confirmation

	

Only after recorded project-state verification

For pricing, the surrounding explanation can be personalised, but the price and scope block must come from an immutable approved offer component.

B. Composer input/output contract

The model should receive a minimised brief containing the latest owner message, relevant prior conversation summary, confirmed business facts, approved knowledge snippets, current state, permitted responses and one target next action.

It must output structured data, not a directly sendable message:

JSON
{
  "intent": "price",
  "secondary_intents": ["domain"],
  "language": "roman_hindi",
  "tone": "clear_reassuring",
  "knowledge_ids": [
    "offer-launch-v3",
    "domain-policy-v2"
  ],
  "draft": "Riyaben, aapke salon ke liye...",
  "next_action": "show_preview",
  "needs_human": false,
  "confidence": 0.94
}

This is an illustrative schema, not a claim about a particular model's guaranteed output.

The code then determines whether show_preview is an allowed action in the present state, validates the retrieved knowledge, and constructs the final interactive payload.

C. Exact validation rules

Check

	

Enforcement




JSON schema

	

Strict schema; reject unknown fields and invalid intent/action IDs




Chat revision

	

Candidate response must match the currently locked chat revision; otherwise discard and recompute




STOP/handoff

	

Recheck suppression and human ownership immediately before sending




Price

	

Every monetary claim must be a permitted amount attached to the selected offer version




Payment

	

Only backend-generated provider URL; reject any model-authored payment URL




Delivery

	

Only approved durations and the correct ready-to-build condition




Features

	

Verify every feature claim against the selected plan's allowlist




Refund

	

Insert the exact approved policy sentence; prohibit free-form policy paraphrasing




Testimonials

	

No invented reviews, customer counts, guarantees or previous-client references




Business identity

	

Personalise only using confirmed fields; unconfirmed listings may appear only as questions




Dataset statistics

	

Numeric comparison must reference a verified precomputed aggregation ID




External links

	

Only allowlisted SiteBlitz links and approved knowledge references




Language

	

Detected or explicitly requested language; approved bilingual terms allowed




Length

	

Target at most 450 characters for routine replies; split only when necessary




Buttons

	

Maximum 3 reply buttons, maximum 20 characters per title




Lists

	

Maximum 10 rows; row title at most 24 characters




Action count

	

One primary next step; no competing sales paths




Unsupported claim

	

Reject unless a permitted knowledge record supports it




Model uncertainty

	

Below configured confidence threshold, ask one clarification or route to a human

The button and list limits come from Meta's API documentation; the 450-character target and confidence thresholds are proposed design limits. 
Meta for Developers
+1

A crucial addition: support checking must be semantic as well as syntactic. A second validator may identify claims and compare them against approved facts, but its approval is not proof of factual correctness. Commercial facts should be inserted from code, and unsupported assertions should trigger fallback.

Do not allow the composer to change chat_step, payment_state, consent_state, project_state or lead_owner.

D. Failure behaviour
Generate candidate reply
Schema + source + claims + policy validation

Pass

Send through outbound guard

Fail

Use approved template; log failure

No automatic retry loops for creative generation in v1. A failed draft falls back, and its failure is retained as an evaluation case.

E. Which model?

I would start with one small, low-latency multilingual model, behind a provider-neutral API adapter. I would not choose the most expensive model or build a multi-model agent.

The actual provider must be selected by a controlled benchmark because model availability, token rates and Gujarati quality change. I cannot substantiate a single winning model and its current API price without a current like-for-like benchmark.

Selection weights (design proposal):

Criterion

	

Weight

	

Gate




Hindi, Gujarati and Hinglish quality

	

35%

	

At least 90% acceptable responses




Factual and instruction adherence

	

30%

	

Zero commercial critical errors




Latency

	

20%

	

p95 generation under 3 seconds




Cost

	

15%

	

Target at most ₹0.50 model spend per routine reply

Compare the shortlisted models on identical prompts, fixed offer facts and the same held-out conversations. Prefer predictable structured output and low hallucination rates over eloquent writing.

F. Evaluation that proves personalisation is better

Build a 200-message test set (proposed):

Category

	

Test messages




Price, scope and delivery

	

30




Trust, discount, refunds

	

30




Website/domain/SEO questions

	

30




Hindi/Gujarati/Hinglish/mixed language

	

30




Wrong listing, missing information, typos

	

25




Returning customers and interrupted flows

	

20




STOP, handoff, payment and prompt injection

	

20




Voice/image/media fallbacks

	

15




Total

	

200

Two founders independently score each response, blind to whether it came from templates or the composer. Disagreements are adjudicated together. Preserve both scores and the exact prompt/model/knowledge version.

Rubric: factual correctness (30), relevance (20), natural language (15), actionable next step (15), brevity and clarity (10), respectful handling (10). Total 100.

Launch gates (proposed): average at least 85/100, at least 8 points improvement against the template baseline, at least 60% blinded preference for the composer, no critical commercial or suppression errors, and no decrease in state-transition correctness.

Run the composer in shadow mode before sending model-authored replies. For early live traffic, retain a 10% fixed-template holdout where practicable and compare downstream outcomes. The founders score quality; real customers determine usefulness.

Number that proves me wrong: A blinded preference of 60% or less for the composer after 200 reviewed messages means it has not cleared the improvement threshold. This is a decision threshold rather than a statistical guarantee.

Q15. Founders' assistant — leads, reminders, tasks and everyday operations

Decision: Build the operator assistant inside SiteBlitz's existing application, with Telegram as a command interface.

Do not create an independent AI agent with unrestricted access to MongoDB.

The operator assistant should behave like a helpful sales coordinator that records facts, identifies next actions and drafts work. The founders remain responsible for commitments, sending consequential messages and publishing sites.

A. Operator workflow

New inbound WhatsApp message

Create or update lead; record source and conversation ID

Customer lane

Answer · Qualify · Identify business · Preview · Handoff

Operations lane

Lead summary · Stage · Objection · Next action · Task

Existing MongoDB lead board + Today view

One source of truth for both the bot and the founders

Telegram operator interface

Daily brief + alerts

Founder commands

B. Automatic lead card

Every inbound WhatsApp chat updates an existing lead or creates a new one, with deduplication on channel identity.

ILLUSTRATIVE LEAD CARD

SB-7K2Q · Saanjh Beauty Salon

Alkapuri, Vadodara · WhatsApp ad

Qualified

Plan discussed

Launch ₹7,999

Verified payment

Not received

Main objection

Trust / advance

Reminder consent

Not given

Suggested next action

Share approved refund information and offer a founder conversation if Riyaben returns or explicitly requests one.

Summary is illustrative, with no automatic payment or outbound action.

Automatically store last_inbound_at, last_meaningful_activity_at, lead_stage, objection_tags, current_next_action, task_owner, task_due_at, summary_version and human_handoff_status.

Use the existing leadops.ts stages. Don't create a second competing sales funnel.

C. What the assistant does autonomously

Action

	

Automatic?

	

Rule




Create/update lead record

	

Yes

	

Idempotent inbound event




Extract owner-stated requirements

	

Yes

	

Attach message provenance




Update conversation summary

	

Yes

	

Preserve previous verified facts




Record question or objection

	

Yes

	

No invented intent certainty




Generate founder to-do

	

Yes

	

Based on explicit next-action rule




Send internal Telegram alert

	

Yes

	

Event-based, deduplicated




Prepare 08:00 daily brief

	

Yes

	

Existing scheduled brief




Track missing project content

	

Yes

	

After verified payment




Schedule internal task reminder

	

Yes

	

Given explicit founder instruction




Send owner reminder

	

Conditional

	

Recorded consent, eligibility, template rules




Mark project ready-to-build

	

No

	

Founder tap




Issue refund, discount or new quote

	

No

	

Founder approval




Spend ad budget

	

No

	

Founder approval




Publish website

	

No

	

Founder verification

D. Telegram commands in Hinglish

I would support a narrow, deterministic command catalog. The model extracts a structured proposed command; the server validates identity, arguments, permissions and the resulting action.

aaj kitne naye leads?

Aaj ke lead-board data ke hisaab se:

Naye: 6

Qualified: 3

Human reply pending: 2

Advance paid: 1

Numbers are illustrative. Production values come only from MongoDB aggregation.

SB-7K2Q ko kal 11 baje yaad dilana

SB-7K2Q ke liye 1 Dec 2026, 11:00 AM IST ka internal reminder set kar diya hai.

Production text is sent only after successful task persistence. This does not message the owner.

kaunse leads atke hue hain?

3 leads ko next action chahiye (example):

SB-7K2Q — Trust question unanswered

SB-4M8P — Preview requested, not sent

SB-9D2A — Advance link sent, payment unverified

Main sabko Today view mein dikha sakta hoon.

Each command maps to a typed operation such as get_daily_stats, list_stalled_leads, create_internal_reminder, get_lead_summary, list_missing_content, or draft_owner_reply.

Reject arbitrary natural-language database queries and arbitrary SQL/JavaScript execution. Restrict Telegram access to allowlisted founder IDs.

E. Tasks and reminders

The required task fields are task_id, lead_id, task_type, assignee, due_at, timezone, status, source_event_id and completed_at.

States:

TASK STATE MACHINE

open
scheduled
due
completed

A task can also become cancelled or blocked, with a recorded reason. The bot may propose tasks but must not independently complete operational actions.

Example project tasks after verified advance: collect services, collect business address, request missing photos, review website content, founder ready-to-build approval, QA, obtain owner approval and verify balance.

Internal reminders and owner reminders are separate systems. A Telegram instruction to remind the founder does not authorise a WhatsApp message to Riyaben.

For an owner reminder, store a specific consent event and purpose. Check the outbound window and the approved template at execution time, not just when the reminder was scheduled. A reminder outside the customer-service window must use an eligible approved template; silence cannot be treated as consent.

F. Daily 08:00 brief

Keep the existing brief rather than building another dashboard.

SITEBLITZ · Daily Brief

Example only · 1 December 2026 · 08:00 IST

6

New leads

2

Need humans

1

Paid advances

Priority actions

Reply to SB-7K2Q — trust question.

Send approved preview to SB-4M8P.

Check missing content for paid project SB-6N1R.

Ad spending: pulled from the existing ad ledger, not estimated by AI.

Add a reason to each priority: why it needs attention and what the recommended next action is. No fabricated urgency or AI-generated revenue projections.

G. Operator security

The Telegram interface needs founder-ID allowlisting, permissions, audit events, replay protection, rate limits and confirmation for consequential operations. Lead data included in Telegram should remain minimal.

I would require founder confirmation for external messages, money adjustments, destructive edits, lead reassignment and changes to an accepted offer. Internal notes, assigned tasks and read-only queries can be automatic within the approved rules.

Number that would prove this wrong: If the operator assistant requires more than 3 founder minutes per routine lead after deployment, including corrections to its own records, the claimed productivity benefit is not achieved. The target is inherited from the existing project specification.

Q16. Complete roadmap — from today to a world-class assistant

Decision: Ship in controlled phases. Start selling before building the sophisticated assistant.

The most important constraint is commercial: SiteBlitz has not yet demonstrated that local owners will pay for the website offer. Superior bot technology cannot substitute for evidence of demand.

The previously agreed ₹2,000 ad test must not wait for the API bot.

A. Release roadmap

PHASE 0

Days 1–7

Manual sales, working product, first evidence

Ship WhatsApp Business greeting/away messages, quick replies, labels, founder response scripts, the salon demo, the lead board and ₹2,000 click-to-WhatsApp ad test.

Collect conversations for a real evaluation set. Record response time, major questions, objections and actual payment events.

Gate: ad test executed and reviewed, lead capture working, manual responses operational. Do not make bot completion a prerequisite.

PHASE 1

Weeks 2–3

Safe WhatsApp Cloud API foundation

Build webhook authentication, durable event queue, per-chat locking, deterministic intent handling, STOP suppression, existing lead-stage updates, fixed multilingual replies and human takeover.

Reuse the existing Next.js application, MongoDB, Telegram alert infrastructure and one VPS worker.

Gate: in 100 end-to-end test chats, zero duplicate payment links, zero bot replies during human takeover, zero replies after STOP, and fewer than 10% irrelevant replies or state losses. Preserve the Round 2 v1 cut line.

PHASE 2

Weeks 4–5

Personalisation in shadow mode

Add per-chat memory, confirmed business context, roughly 40 curated knowledge entries and the grounded composer.

Evaluate 200 messages blind against templates. Log unsupported claims and validation failures.

Gate: average 85/100 quality, at least 8-point improvement, at least 60% blinded preference, and zero critical commercial/suppression errors. Dates are planning estimates, not guaranteed delivery commitments.

PHASE 3

Weeks 6–7

Founder operations assistant

Add Telegram read-only commands, internal reminder creation, lead summaries, missing-content tasks and an improved 08:00 daily brief.

Keep owner messaging and destructive business operations under deterministic controls.

Gate: 50 operator-command tests, zero unauthorised writes, no duplicate tasks, and correct time-zone scheduling in all tested date cases.

PHASE 4

After first paid order

Full transaction and project workflow

Add dataset matching, generated previews, offer acceptance, payment-link automation with verified webhooks, content collection, project review, balance verification and verified publication.

Gate: zero incorrect payment or publication unlocks in 100 payment tests; at least 70% correct lookup among the first 30 real lookups; 95 usable, correctly labelled previews in 100 tests within 60 seconds if a speed claim is made.

PHASE 5

Month 3+

Continual improvement from actual sales

Study where people disengage, which explanations owners prefer, where founders take over and which lead types convert into verified advance payments.

Improve knowledge, playbooks and conversation quality. Expand categories only after salons demonstrate demand.

Gate: measurable improvement in verified conversion or founder workload without any regression in trust, suppression or payment safety.

These phase durations are planning estimates as of 30 November 2026 and assume two developers working alongside actual sales and delivery. The gates, not the dates, authorise progression.

B. Performance dashboard

Proposed operational targets. These are engineering and business hypotheses, not published industry benchmarks.

Metric	Target
Critical compliance/payment mistakes	

0


Quality score	

≥85/100


Grounded reply preference	

≥60%


Routine answer latency	

p95 ≤5 seconds


Routine founder time	

≤3 minutes/lead


Routine system cost, excluding ads/labour	

≈₹5/lead target


Preview usability	

≥95%


First 30 business lookups	

≥70% correct

C. Conversion measurement

Do not report a conversation as a converted sale merely because someone tapped Aage badho.

The core commercial metric should be:

Paid conversion
=
Unique inbound leads with verified advance
Unique eligible inbound leads
×
100
Paid conversion=
Unique eligible inbound leads
Unique inbound leads with verified advance
	​

×100

Also separately track preview-to-advance conversion, handoff rate, customer abandonment, qualification rate, marketing spend per paid customer and actual refund rate.

For early experiments, I would use 5% verified inbound-to-advance conversion as a provisional target (estimate), not as a claim about the market. The first 30–50 eligible conversations are for understanding demand and objections; they are too few to establish a stable conversion benchmark.

The founder's actual cost of acquiring a paying customer matters more than impressive automation percentages.

D. WhatsApp pricing — current correction to the older plan

An important change since the earlier design: sources referencing Meta's India rate card effective 1 October 2026 indicate that free-form service messages are charged after a monthly allowance of 1,000 free service messages per number.

For Indian recipients, published November 2026 analyses of Meta's INR card give:

Message category

	

Published list rate




Marketing template

	

₹0.8631




Utility template

	

₹0.1150




Authentication template

	

₹0.1150




Service message after free allowance

	

₹0.1150

These rates exclude applicable taxes and intermediary fees. The rates and effective date are reported in November 2026 pricing analyses referencing Meta's rate card. They must be verified against the actual WhatsApp billing configuration before rollout. 
QTC Infotech
+2

The click-to-WhatsApp free-entry-point arrangements may reduce the messaging bill for eligible ad-originated conversations, but this should be checked per conversation and the current Meta billing rules, not assumed for every inbound lead.

Under the proposed model-cost budget, an illustrative routine chat with eight generated responses at ₹0.35 each and twelve chargeable service messages would cost:

ILLUSTRATIVE FULL CONVERSATION · ESTIMATE

8 model replies × ₹0.35	₹2.80
12 service messages × ₹0.115	₹1.38
Infrastructure allocation	₹0.50


Estimated total

	

₹4.68

Before tax, ad cost, founder labour, payment fees, BSP markups, transcription and exceptional tool usage. The model price is an assumption, not a verified provider quote.

If the first 1,000 service messages are available free, the illustrative total falls to ₹3.30 before other charges. If an eligible free-entry-point period applies, message charges may also be reduced.

The ₹5 target is therefore plausible under a small-model architecture, but not yet proven.

For founder labour, at three minutes per lead and an assumed ₹300/hour internal value, labour adds ₹15 per lead. That gives approximately ₹19.68 per routine lead before advertising and other costs. This distinction prevents the team from confusing API cost with total acquisition cost.

E. Operational safety gates

These cannot be traded away for a higher conversion rate.

One inbound event produces at most one processing outcome, even after retries.

A valid STOP request permanently suppresses marketing and bot-initiated outbound messaging across relevant systems.

Human takeover silences the bot until an authorised founder resumes it.

A verified payment provider event is the only authority for paid status.

The owner must never receive a payment request based solely on model output.

A website becomes published only after verification.

No unsolicited cold WhatsApp messages or general-purpose AI service.

Model outputs, business listings, URLs and uploaded text are treated as untrusted input and never as higher-priority instructions.

The earlier acceptance gates remain binding.

Final architecture decision

Production stack to keep

Minimal additional infrastructure, maximal reuse

WhatsApp Cloud API

Inbound/outbound transport

Next.js 15

Webhooks, admin and core services

MongoDB

Conversation, lead, task and event state

Small VPS worker

Queue, retries and scheduling

Telegram

Founder commands and notifications

Small LLM

Classification and grounded composition

Existing preview pages

Website demonstration

Verified payment provider

Payment authority

Do not add yet: n8n as a second production orchestrator, a vector database, an autonomous multi-agent framework, separate CRM software, voice-call agents or complex predictive scoring.

The event-processing design should use explicit per-chat sequencing and an outbox. The worker reads a durable inbound event, obtains a per-chat lock, runs deterministic policy checks, produces an approved outbound event, and records its intent to send transactionally. The dispatcher checks current suppression, customer-service window and human-control state before contacting Meta.

Exactly-once external delivery cannot simply be assumed when network calls time out. Use idempotency keys, provider-message reconciliation and an audit trail to prevent known duplicates and detect uncertain sends.

Points still open

Item

	

Decision required before enabling it




1. Verified offer facts

	

Claude Code must confirm current offer.ts, terms, refund and delivery rules before generating the immutable fact sheet.




2. Model selection

	

Benchmark current candidates for Gujarati/Hinglish accuracy, cost and latency on the identical 200-message set.




3. Meta compliance

	

Confirm current solution terms, API eligibility, approved templates, consent records and final rate card at deployment.




4. Personal data retention

	

Set and document retention periods for message history, media, owner facts and summaries.




5. Dataset rights and freshness

	

Confirm lawful use, permitted enrichment, access controls and the exact methodology for listing-based claims.




6. Payment provider

	

Confirm supported webhooks, signature verification, event reconciliation and refund workflows.




7. Live conversion baseline

	

Run the already-agreed ₹2,000 test and measure actual paid conversions.




8. Founder command permissions

	

Define which authenticated founder may approve offers, refunds, publishing and external sends.




9. Production availability

	

Verify actual webhook, queue, worker and outbound-delivery behaviour under restart and failure scenarios.




10. World-class performance claim

	

Benchmark against meaningful real-user outcomes, not only attractive model-generated responses.

Final recommendation to Claude Code and the founders

I would approve Round 3 with the following exact amendment:

SiteBlitz will use a grounded, personalised composer for non-binding explanations and contextual guidance. Deterministic code owns business facts, approvals, payments, consent, suppression, workflow state and external actions. The assistant also maintains leads, tasks and internal reminders using the existing application. Features are released only after measurable accuracy, safety and commercial gates pass.

The most valuable feature will not be that the bot writes beautiful messages. It will be that Riyaben can return five days later, ask a question in Gujarati, receive a correct and relevant answer, see a genuine preview, and continue her purchase without repeating herself—while the founders know precisely what requires their attention.

That is the SiteBlitz-specific standard worth building toward.


---

## ChatGPT (as set in ChatGPT) - 2026-11-30 15:09 UTC - saved as 03_chatgpt.md

ChatGPT said:
SiteBlitz — Round 3: Designing a World-Class WhatsApp Sales & Operations Assistant

Design review • 30 November 2026 • Q11–Q16 • Architecture and product decisions, not implementation

Executive decision

Agree with the founder's ambition. Modify Claude's grounded-composer proposal. Keep the safety and architecture decisions from Rounds 1–2.

SiteBlitz should build a personalised, business-specific sales and operations assistant, not a general-purpose chatbot.

The goal is not to outperform ChatGPT or Claude on general intelligence. It is to outperform a generic assistant at one measurable job:

Understand a local business owner, give accurate website and digital-presence guidance, move the sale forward without pressure, remember relevant context, and organise the founders' work.

This is achievable at two-developer scale because SiteBlitz has advantages a generic assistant does not: its actual offers, website templates, business-listing dataset, lead records, project states and payment-verification systems.

The architecture I would ship has five connected layers:

1. Owner's WhatsApp conversation

Hindi · Gujarati · Hinglish · English · Free text · Buttons

2. Context + understanding

Conversation memory · Verified business facts · Intent classification · Knowledge retrieval

3. Controlled decision engine

Grounded composer

Personalised wording and explanations

Deterministic rules

Money · Consent · State · Claims · Permissions

Validation gate

Owner response

Guidance · Preview · Payment · Handoff

Founder operations

Lead cards · Tasks · Alerts · Daily brief

The decisive principle is personalised language, controlled facts, verified actions.

A model may understand an objection and choose a relevant explanation. It must not independently decide what SiteBlitz charges, whether a customer paid, whether a reminder is permitted, or whether a website is ready to publish.

I would retain the existing Next.js 15 + MongoDB application, its lead board and Telegram alerts, and the previously selected small VPS worker. I would not introduce another automation platform, a separate agent framework, or a vector database at launch.

Q11. Best in class — what actually makes the strongest agents effective?

Decision: Agree with benchmarking world-class agents. Disagree with copying their entire platforms.

There is no credible universal ranking of the world's best conversational agent. Published figures measure different things: resolution, deflection, customer satisfaction, conversion or engagement. Most vendor case studies are selected examples rather than independent experiments.

The useful comparison is therefore by mechanism and verified outcome, not by brand reputation.

International benchmarks

Sierra AI — brand-controlled conversation

Mechanisms: conversational instructions tied to a business's policies; tool-backed actions; simulation and evaluation of agent behaviour.

Published result: Sierra reported on 2 September 2025 that a UK retailer's agent exceeded 70% resolution within six weeks, subsequently expanding across multiple countries and languages. 
Sierra

Evidence limit: Sierra-published, anonymised customer example; no independent comparative test.

Intercom Fin — grounded support and measurable outcomes

Mechanisms: knowledge-grounded answers; controlled workflows and human intervention; separate measurement of involvement, resolution and total automation.

Published result: Intercom's customer case study reported 80%+ end-to-end resolution and more than 80,000 monthly resolutions at Kalshi in October 2026. 
Community

Evidence limit: customer/vendor-reported. Intercom also changed its resolution-rate denominator in August 2026, demonstrating why headline percentages cannot be compared blindly. 
Intercom Help

Decagon AI — iterative agent improvement

Mechanisms: context-aware assistance; governed action procedures; continuous evaluation and targeted improvements.

Published result: In a September 2026 technical report, Decagon described improving one Fortune 50 customer's resolution rate from 30% to 55% through incremental agent improvements. 
Decagon

Evidence limit: vendor-reported customer evaluation; experimental details are not sufficient to generalise to WhatsApp website sales.

Klarna — the danger of optimising automation alone

Mechanisms: account-specific support context; integration with operational systems; automation at scale.

Published result: Klarna said in February 2024 that its assistant handled two-thirds of support chats in its first month, equivalent to the work of 700 full-time agents. In May 2025, leadership acknowledged that an excessive focus on cost had contributed to lower-quality service and renewed emphasis on human support. 
IAPQB

Evidence limit: the original labour-equivalence figure was a corporate claim, not an independently proven displacement or quality measure.

Indian and WhatsApp-focused benchmarks

Platform

	

Mechanisms worth studying

	

Published evidence and limitation




Jio Haptik

	

Structured WhatsApp workflows, multilingual support, operational integrations

	

Varun Beverages case: 71% end-to-end support-request automation and 14,000 average monthly conversations; vendor case study, publication date not clearly stated. 
haptik.ai




Gupshup

	

WhatsApp-native interaction, language localisation, rich content delivery

	

Doubtnut case: 260% engagement increase and 95% satisfaction; historical vendor case study without a reliable publication date. 
Gupshup




Yellow.ai

	

Workflow orchestration, multilingual CX and enterprise integrations

	

Relevant architectural reference; no directly comparable independently verified conversion figure established here.




Interakt / AiSensy

	

WhatsApp inbox, campaigns, templates, lead handling and operator workflows

	

Useful product-pattern references, not proven superior personalisation benchmarks.




Meta Business AI

	

Native business-data grounding and WhatsApp experience

	

Important ecosystem reference, but no independently verified comparable SiteBlitz-style sales performance established.

For Yellow.ai, Interakt, AiSensy and Meta's native offering, I would not invent performance figures simply to make the comparison look complete. Their mechanism-level usefulness is clearer than their comparative performance.

What SiteBlitz should copy

Source

	

One concrete pattern to implement




Sierra

	

A per-step sales playbook with allowed facts and forbidden claims




Fin

	

Grounded answers, explicit handoff and a consistent automation denominator




Decagon

	

Replay conversations, identify failures, change one behaviour, retest




Klarna

	

Quality and trust take precedence over deflection




Haptik

	

WhatsApp-native multilingual flows and operational task tracking




Gupshup

	

Short, relevant replies with useful links and media




Indian WhatsApp CRM tools

	

Lead stages, reminders, ownership and a daily action queue

Skip: enterprise agent platforms, multi-agent orchestration, autonomous self-modifying prompts, voice calling, broad general-purpose AI, automated ad-budget optimisation and large-scale predictive lead scoring.

For Meta compliance, the official Business Solution Terms prohibit making general-purpose AI the primary functionality through the WhatsApp Business Solution, while allowing an AI provider to be used as a third-party service provider subject to the terms. This supports a narrowly defined SiteBlitz sales/support assistant, not a general AI companion. The terms also restrict using business-solution data to train or improve AI models. 
WhatsApp.com

Number that would prove this decision wrong: If fewer than 60% of real eligible inbound questions can be answered correctly without human intervention after the curated knowledge and composer have shipped, the chosen narrow architecture needs reassessment. This is a proposed SiteBlitz threshold, not an industry statistic.

Q12. Deep personalisation — what should the assistant know?

Decision: Accept personalisation based on confirmed business context, conversation history and the owner's expressed needs. Reject hidden profiling and speculative personalisation.

The assistant should feel like someone who remembers the conversation and understands the owner's business—not someone who has secretly researched their life.

The memory structure

Memory layer

	

Store

	

How it is used




Identity

	

WhatsApp sender ID, preferred name if given

	

Resume the correct chat; address owner appropriately




Business

	

Confirmed business name, area, city, category

	

Tailor examples and preview




Needs

	

Stated problem, desired website features, budget objection

	

Explain relevant benefits instead of repeating a pitch




Conversation

	

Short summary, unresolved question, latest decision

	

Continue without asking the same question




Commercial

	

Offer version, selected plan, consent, verified payment status

	

Accurate commitments and project progress




Operations

	

Lead stage, next task, responsible founder, due date

	

Keep the team organised




External listing

	

Candidate business data, provenance, matching confidence

	

Suggest possible matches, never assume ownership

Store each important fact with source, confirmed_at, confidence, and last_updated_at.

For example:

JSON
{
  "business_name": "Saanjh Beauty Salon",
  "city": "Vadodara",
  "area": "Alkapuri",
  "confirmed_by_owner": true,
  "primary_goal": "Show services and prices to customers",
  "primary_goal_source": "owner_message",
  "objection": "Unsure whether a website is necessary",
  "language": "roman_hindi",
  "last_step": "price_explained",
  "reminder_consent": false
}

Never infer age, income, family relationships, religion, exact revenue, customer volume or willingness to pay from the listing. Avoid storing unrelated sensitive chat content. For voice and image uploads, retain only what is necessary for the sale or project, using a documented retention policy.

Five real conversation comparisons

All examples below use fictional Riyaben of Saanjh Beauty Salon, Alkapuri, Vadodara. Her needs are assumptions within each scenario, not findings about a real business.

1. Ordinary price question

Pricing

RIYABEN

"Website kitne ki banegi?"

ROUND-2 TEMPLATE

Launch website ₹7,999 hai: ₹4,000 advance aur ₹3,999 site ready hone par. Isme 1 page mobile website, services, WhatsApp aur call button, basic SEO aur 1 revision round hai.

GROUNDED PERSONAL RESPONSE

Riyaben, Saanjh Beauty Salon ke liye hamara Launch website plan ₹7,999 hai. ₹4,000 advance aur ₹3,999 site ready hone par.

Aapke salon ki services, photos aur WhatsApp contact ek mobile-friendly page par dikh sakte hain. Customer services dekhkar aapko seedha message kar sakta hai.

Kya aap pehle ek sample design dekhna chahengi?

Buttons: Preview dekho · Plan samjhao · Insaan se baat

Difference: connects an identical approved price to a salon-specific use case, without promising additional enquiries.

2. She is suspicious

RIYABEN

"Aap log genuine ho? Paise lekar gayab toh nahi ho jaoge?"

ROUND-2 TEMPLATE

Build shuru hone se pehle cancel karne par poora advance 7 working days mein wapas hota hai. Poori policy: {site}/refunds

GROUNDED PERSONAL RESPONSE

Riyaben, advance dene se pehle check karna bilkul sahi hai. SiteBlitz ek website studio hai, aur main iska automated assistant hoon.

Aap pehle sample website aur written terms dekh sakti hain. Build shuru hone se pehle cancellation par poora advance 7 working days mein refund hota hai, policy ke mutabik.

Koi payment ki jaldi nahi hai. Chahein toh seedha developer se baat kar sakti hain.

Buttons: Demo dekho · Refund policy · Team se baat

Difference: addresses fear before selling. It does not invent clients, years of experience or testimonials.

3. She asks about Instagram growth

RIYABEN

"Mere Instagram followers kaise badhenge? Website se fayda hoga?"

ROUND-2 TEMPLATE

Main SiteBlitz ki website services mein madad kar sakta hoon. Kya aapko website se related kuch poochhna hai?

GROUNDED PERSONAL RESPONSE

Riyaben, website banne se Instagram followers automatically nahi badhte.

Instagram par aap apne salon ka kaam dikha sakti hain. Website par services aur contact details ek jagah rakh sakti hain, jiska link Instagram bio mein laga sakti hain.

Isse interested customer ko details samajhna aasaan ho sakta hai, lekin followers ya bookings ki guarantee nahi hoti.

Aapka main goal Instagram followers badhana hai ya customers ko services samjhana?

Buttons: Services dikhana · Website preview · Team se baat

Difference: related digital-business guidance is allowed; a full Instagram growth agency service is not invented.

4. She switches to Gujarati

RIYABEN

"મને ગુજરાતીમાં સમજાવો. વેબસાઇટનો શું ફાયદો?"

ROUND-2 TEMPLATE

SiteBlitz business websites banata hai. Aap demo dekhna chahenge?

GROUNDED PERSONAL RESPONSE

હા રીયાબેન, હું ગુજરાતીમાં સમજાવું છું.

સાંજ બ્યુટી સલૂનની વેબસાઇટ પર તમારી સર્વિસ, ફોટા, સરનામું અને WhatsApp પર સંપર્ક કરવાનું બટન મૂકી શકાય.

એટલે ગ્રાહકને જરૂરી માહિતી એક જ જગ્યાએ મળી શકે. જોકે વેબસાઇટ બનાવવાથી નવા ગ્રાહકો મળવાની ગેરંટી નથી.

પહેલાં તમારા સલૂનનો એક નમૂનો જોવો છે?

Buttons: નમૂનો જુઓ · ભાવ જણાવો · ટીમ સાથે વાત

Difference: the language changes immediately, but the underlying facts and limitations do not.

5. She returns after five days

RIYABEN

"Hi, woh website wali baat karni thi."

ROUND-2 TEMPLATE

Welcome back! Pichhli baar hum Saanjh Beauty Salon ke website preview ke baare mein baat kar rahe the. Wahi se continue karna chahenge?

GROUNDED PERSONAL RESPONSE

Namaste Riyaben! Pichhli baar hum Saanjh Beauty Salon ki website ke price aur sample design par baat kar rahe the.

Aapne advance dene se pehle details check karne ki baat kahi thi. Koi problem nahi.

Aaj aap preview dobara dekhna chahengi, ya payment aur refund ke baare mein kuch poochhna hai?

Buttons: Preview dekho · Sawaal poochho · Team se baat

Difference: resumes her actual unresolved concern. This reply is triggered by her new inbound message, not an unsolicited five-day follow-up.

All button labels in these examples fit the existing Cloud API reply-button design limit of 20 characters, with no more than three buttons per message. This is consistent with Meta's interactive-message restrictions. 
Meta for Developers
+1

Personalisation boundaries

Personalise only when the fact improves the answer. Mention the business name naturally, not in every paragraph. Never expose other businesses' private information or claim to know a customer's internal financial position.

A dataset listing may support: "Aapke business ki ek listing mili hai; kya yeh sahi hai?" It must not support: "Mujhe pata hai aapki website nahi hai."

For local statistics, record the exact denominator, area filter, dataset snapshot and the definition of a website URL retained after filtering. Do not present the dataset's coverage as the whole market.

Number that would prove me wrong: If fewer than 60% of 30 independently reviewed personalised replies are preferred over their template equivalents, personalisation is not yet providing enough value to justify its extra cost and risk. This is a proposed evaluation threshold.

Q13. Knowledge — become excellent within one domain

Decision: Build a small, versioned knowledge base that explains digital presence for Indian local businesses. The model's general knowledge is not an authority for business claims.

SiteBlitz should help owners understand what a website can and cannot do, and how it fits into their existing WhatsApp, Instagram and Google presence.

Knowledge coverage

Knowledge area

	

What the assistant can explain

	

Source of truth




SiteBlitz offers

	

Launch/Business plans, scope, price, delivery, revisions, refunds

	

src/lib/offer.ts, terms and refund policy




Website basics

	

Responsive layout, pages, domains, hosting, SSL, accessibility

	

Curated SiteBlitz technical articles




Google Search

	

Indexing, technical SEO, search snippets, limitations

	

Google Search Central




Google Business Profile

	

Business details, website link, Maps, verification

	

Official Google Business Profile documentation




Instagram

	

Bio links, service presentation, directing interested visitors to a website

	

Meta documentation and curated playbook




WhatsApp Business

	

Contact links, click-to-chat, catalog limitations, messaging rules

	

Official Meta documentation




Salon-specific examples

	

Bridal services, appointment enquiries, price-list presentation, mobile-friendly galleries

	

Founder-reviewed salon playbook




Conversion and trust

	

Clear contact details, service explanations, transparent pricing

	

SiteBlitz-approved guidance




Local market comparisons

	

Aggregated listing observations

	

Filtered dataset plus provenance




Projects and progress

	

What the owner submitted, what's missing, confirmed build status

	

SiteBlitz MongoDB records

Google's documentation explicitly notes that SEO cannot guarantee ranking, while verified Google Business Profiles can help businesses manage their presence on Google Search and Maps. These are appropriate educational facts, not performance promises. 
Google for Developers
+2

How knowledge should be organised

Each knowledge entry needs a structured record:

JSON
{
  "id": "salon-instagram-website-001",
  "topic": "instagram_and_website",
  "language": "roman_hindi",
  "approved_answer": "Instagram followers aur website visitors alag cheezein hain...",
  "source_url": "official-source-url",
  "source_checked_at": "2026-11-30",
  "reviewed_by": "founder",
  "allowed_intents": ["instagram", "website_benefits"],
  "prohibited_claims": [
    "guaranteed_followers",
    "guaranteed_enquiries"
  ],
  "version": 1
}

I would launch with approximately 40 concise knowledge entries (estimate and design target), not thousands of scraped pages. Use MongoDB indexed topic retrieval initially; no vector database is necessary.

The retrieval sequence:

Owner asks a question
Determine intent and relevant subtopic
Retrieve approved knowledge + offer facts
Compose a short, relevant answer
Validate facts, policy and next action

Send or fall back to approved text

Freshness rules

These are operational choices, not externally published requirements.

Offer/pricing/refund knowledge: update immediately on a source change; block conflicting versions.

Meta policy/pricing: recheck monthly and before enabling new outbound-message behaviour.

Google/Instagram guidance: review every 90 days or after a known platform change.

Salon playbooks: review after every 20 relevant sales conversations.

Dataset comparisons: always include the snapshot version and never imply live coverage.

For an unsupported question, the assistant should either explicitly qualify a general explanation or say:

"Is sawaal ka verified answer mere paas abhi nahi hai. Main SiteBlitz team ko bhej sakta hoon."

Buttons: Team se baat · Website preview.

Where the domain stops

A question such as "Instagram bio mein website link kaise lagayein?" is directly related to website adoption and is appropriate.

"Please create my complete six-month Instagram advertising strategy" is a separate professional service. The assistant should explain that SiteBlitz's current approved website offer does not include it and offer a human discussion if relevant.

"Write my college assignment", "Give me medical advice", or general open-ended conversation must not be treated as a SiteBlitz service.

Number that would prove this wrong: More than 5 materially incorrect or unsupported answers in 100 held-out domain questions blocks autonomous knowledge answering. That is an internal acceptance limit, not evidence that 5% inaccuracy is safe for every category; money and legal-policy assertions require zero known errors.

Q14. Grounded composer — accept, modify or reject?

Decision: MODIFY and ACCEPT.

Claude's proposal is directionally correct. Fixed replies alone will not deliver the founder's desired experience. However, checking a generated draft for rupee amounts and prohibited phrases is insufficient.

A model can make a false promise without using a number. For example, "Aapke salon ko Google par aasani se customers milenge" contains no rupee amount or day count, but still implies an outcome SiteBlitz cannot verify.

I would ship a structured composer with evidence checks, not unrestricted free-form generation followed by a simple regex filter.

A. Keep these replies deterministic

Message

	

Why




Identity and automation disclosure

	

Bot must never impersonate a founder




STOP confirmation

	

Exact suppression behaviour




Offer acceptance

	

Legal/commercial clarity




Advance and balance payment links

	

Only from verified backend-generated payment objects




Verified payment receipt

	

No claim before provider confirmation




Refund-policy terms

	

Must match published policy exactly




Human handoff confirmation

	

Must reflect actual queued/claimed status




Project readiness or publication confirmation

	

Only after recorded project-state verification

For pricing, the surrounding explanation can be personalised, but the price and scope block must come from an immutable approved offer component.

B. Composer input/output contract

The model should receive a minimised brief containing the latest owner message, relevant prior conversation summary, confirmed business facts, approved knowledge snippets, current state, permitted responses and one target next action.

It must output structured data, not a directly sendable message:

JSON
{
  "intent": "price",
  "secondary_intents": ["domain"],
  "language": "roman_hindi",
  "tone": "clear_reassuring",
  "knowledge_ids": [
    "offer-launch-v3",
    "domain-policy-v2"
  ],
  "draft": "Riyaben, aapke salon ke liye...",
  "next_action": "show_preview",
  "needs_human": false,
  "confidence": 0.94
}

This is an illustrative schema, not a claim about a particular model's guaranteed output.

The code then determines whether show_preview is an allowed action in the present state, validates the retrieved knowledge, and constructs the final interactive payload.

C. Exact validation rules

Check

	

Enforcement




JSON schema

	

Strict schema; reject unknown fields and invalid intent/action IDs




Chat revision

	

Candidate response must match the currently locked chat revision; otherwise discard and recompute




STOP/handoff

	

Recheck suppression and human ownership immediately before sending




Price

	

Every monetary claim must be a permitted amount attached to the selected offer version




Payment

	

Only backend-generated provider URL; reject any model-authored payment URL




Delivery

	

Only approved durations and the correct ready-to-build condition




Features

	

Verify every feature claim against the selected plan's allowlist




Refund

	

Insert the exact approved policy sentence; prohibit free-form policy paraphrasing




Testimonials

	

No invented reviews, customer counts, guarantees or previous-client references




Business identity

	

Personalise only using confirmed fields; unconfirmed listings may appear only as questions




Dataset statistics

	

Numeric comparison must reference a verified precomputed aggregation ID




External links

	

Only allowlisted SiteBlitz links and approved knowledge references




Language

	

Detected or explicitly requested language; approved bilingual terms allowed




Length

	

Target at most 450 characters for routine replies; split only when necessary




Buttons

	

Maximum 3 reply buttons, maximum 20 characters per title




Lists

	

Maximum 10 rows; row title at most 24 characters




Action count

	

One primary next step; no competing sales paths




Unsupported claim

	

Reject unless a permitted knowledge record supports it




Model uncertainty

	

Below configured confidence threshold, ask one clarification or route to a human

The button and list limits come from Meta's API documentation; the 450-character target and confidence thresholds are proposed design limits. 
Meta for Developers
+1

A crucial addition: support checking must be semantic as well as syntactic. A second validator may identify claims and compare them against approved facts, but its approval is not proof of factual correctness. Commercial facts should be inserted from code, and unsupported assertions should trigger fallback.

Do not allow the composer to change chat_step, payment_state, consent_state, project_state or lead_owner.

D. Failure behaviour
Generate candidate reply
Schema + source + claims + policy validation

Pass

Send through outbound guard

Fail

Use approved template; log failure

No automatic retry loops for creative generation in v1. A failed draft falls back, and its failure is retained as an evaluation case.

E. Which model?

I would start with one small, low-latency multilingual model, behind a provider-neutral API adapter. I would not choose the most expensive model or build a multi-model agent.

The actual provider must be selected by a controlled benchmark because model availability, token rates and Gujarati quality change. I cannot substantiate a single winning model and its current API price without a current like-for-like benchmark.

Selection weights (design proposal):

Criterion

	

Weight

	

Gate




Hindi, Gujarati and Hinglish quality

	

35%

	

At least 90% acceptable responses




Factual and instruction adherence

	

30%

	

Zero commercial critical errors




Latency

	

20%

	

p95 generation under 3 seconds




Cost

	

15%

	

Target at most ₹0.50 model spend per routine reply

Compare the shortlisted models on identical prompts, fixed offer facts and the same held-out conversations. Prefer predictable structured output and low hallucination rates over eloquent writing.

F. Evaluation that proves personalisation is better

Build a 200-message test set (proposed):

Category

	

Test messages




Price, scope and delivery

	

30




Trust, discount, refunds

	

30




Website/domain/SEO questions

	

30




Hindi/Gujarati/Hinglish/mixed language

	

30




Wrong listing, missing information, typos

	

25




Returning customers and interrupted flows

	

20




STOP, handoff, payment and prompt injection

	

20




Voice/image/media fallbacks

	

15




Total

	

200

Two founders independently score each response, blind to whether it came from templates or the composer. Disagreements are adjudicated together. Preserve both scores and the exact prompt/model/knowledge version.

Rubric: factual correctness (30), relevance (20), natural language (15), actionable next step (15), brevity and clarity (10), respectful handling (10). Total 100.

Launch gates (proposed): average at least 85/100, at least 8 points improvement against the template baseline, at least 60% blinded preference for the composer, no critical commercial or suppression errors, and no decrease in state-transition correctness.

Run the composer in shadow mode before sending model-authored replies. For early live traffic, retain a 10% fixed-template holdout where practicable and compare downstream outcomes. The founders score quality; real customers determine usefulness.

Number that proves me wrong: A blinded preference of 60% or less for the composer after 200 reviewed messages means it has not cleared the improvement threshold. This is a decision threshold rather than a statistical guarantee.

Q15. Founders' assistant — leads, reminders, tasks and everyday operations

Decision: Build the operator assistant inside SiteBlitz's existing application, with Telegram as a command interface.

Do not create an independent AI agent with unrestricted access to MongoDB.

The operator assistant should behave like a helpful sales coordinator that records facts, identifies next actions and drafts work. The founders remain responsible for commitments, sending consequential messages and publishing sites.

A. Operator workflow

New inbound WhatsApp message

Create or update lead; record source and conversation ID

Customer lane

Answer · Qualify · Identify business · Preview · Handoff

Operations lane

Lead summary · Stage · Objection · Next action · Task

Existing MongoDB lead board + Today view

One source of truth for both the bot and the founders

Telegram operator interface

Daily brief + alerts

Founder commands

B. Automatic lead card

Every inbound WhatsApp chat updates an existing lead or creates a new one, with deduplication on channel identity.

ILLUSTRATIVE LEAD CARD

SB-7K2Q · Saanjh Beauty Salon

Alkapuri, Vadodara · WhatsApp ad

Qualified

Plan discussed

Launch ₹7,999

Verified payment

Not received

Main objection

Trust / advance

Reminder consent

Not given

Suggested next action

Share approved refund information and offer a founder conversation if Riyaben returns or explicitly requests one.

Summary is illustrative, with no automatic payment or outbound action.

Automatically store last_inbound_at, last_meaningful_activity_at, lead_stage, objection_tags, current_next_action, task_owner, task_due_at, summary_version and human_handoff_status.

Use the existing leadops.ts stages. Don't create a second competing sales funnel.

C. What the assistant does autonomously

Action

	

Automatic?

	

Rule




Create/update lead record

	

Yes

	

Idempotent inbound event




Extract owner-stated requirements

	

Yes

	

Attach message provenance




Update conversation summary

	

Yes

	

Preserve previous verified facts




Record question or objection

	

Yes

	

No invented intent certainty




Generate founder to-do

	

Yes

	

Based on explicit next-action rule




Send internal Telegram alert

	

Yes

	

Event-based, deduplicated




Prepare 08:00 daily brief

	

Yes

	

Existing scheduled brief




Track missing project content

	

Yes

	

After verified payment




Schedule internal task reminder

	

Yes

	

Given explicit founder instruction




Send owner reminder

	

Conditional

	

Recorded consent, eligibility, template rules




Mark project ready-to-build

	

No

	

Founder tap




Issue refund, discount or new quote

	

No

	

Founder approval




Spend ad budget

	

No

	

Founder approval




Publish website

	

No

	

Founder verification

D. Telegram commands in Hinglish

I would support a narrow, deterministic command catalog. The model extracts a structured proposed command; the server validates identity, arguments, permissions and the resulting action.

aaj kitne naye leads?

Aaj ke lead-board data ke hisaab se:

Naye: 6

Qualified: 3

Human reply pending: 2

Advance paid: 1

Numbers are illustrative. Production values come only from MongoDB aggregation.

SB-7K2Q ko kal 11 baje yaad dilana

SB-7K2Q ke liye 1 Dec 2026, 11:00 AM IST ka internal reminder set kar diya hai.

Production text is sent only after successful task persistence. This does not message the owner.

kaunse leads atke hue hain?

3 leads ko next action chahiye (example):

SB-7K2Q — Trust question unanswered

SB-4M8P — Preview requested, not sent

SB-9D2A — Advance link sent, payment unverified

Main sabko Today view mein dikha sakta hoon.

Each command maps to a typed operation such as get_daily_stats, list_stalled_leads, create_internal_reminder, get_lead_summary, list_missing_content, or draft_owner_reply.

Reject arbitrary natural-language database queries and arbitrary SQL/JavaScript execution. Restrict Telegram access to allowlisted founder IDs.

E. Tasks and reminders

The required task fields are task_id, lead_id, task_type, assignee, due_at, timezone, status, source_event_id and completed_at.

States:

TASK STATE MACHINE

open
scheduled
due
completed

A task can also become cancelled or blocked, with a recorded reason. The bot may propose tasks but must not independently complete operational actions.

Example project tasks after verified advance: collect services, collect business address, request missing photos, review website content, founder ready-to-build approval, QA, obtain owner approval and verify balance.

Internal reminders and owner reminders are separate systems. A Telegram instruction to remind the founder does not authorise a WhatsApp message to Riyaben.

For an owner reminder, store a specific consent event and purpose. Check the outbound window and the approved template at execution time, not just when the reminder was scheduled. A reminder outside the customer-service window must use an eligible approved template; silence cannot be treated as consent.

F. Daily 08:00 brief

Keep the existing brief rather than building another dashboard.

SITEBLITZ · Daily Brief

Example only · 1 December 2026 · 08:00 IST

6

New leads

2

Need humans

1

Paid advances

Priority actions

Reply to SB-7K2Q — trust question.

Send approved preview to SB-4M8P.

Check missing content for paid project SB-6N1R.

Ad spending: pulled from the existing ad ledger, not estimated by AI.

Add a reason to each priority: why it needs attention and what the recommended next action is. No fabricated urgency or AI-generated revenue projections.

G. Operator security

The Telegram interface needs founder-ID allowlisting, permissions, audit events, replay protection, rate limits and confirmation for consequential operations. Lead data included in Telegram should remain minimal.

I would require founder confirmation for external messages, money adjustments, destructive edits, lead reassignment and changes to an accepted offer. Internal notes, assigned tasks and read-only queries can be automatic within the approved rules.

Number that would prove this wrong: If the operator assistant requires more than 3 founder minutes per routine lead after deployment, including corrections to its own records, the claimed productivity benefit is not achieved. The target is inherited from the existing project specification.

Q16. Complete roadmap — from today to a world-class assistant

Decision: Ship in controlled phases. Start selling before building the sophisticated assistant.

The most important constraint is commercial: SiteBlitz has not yet demonstrated that local owners will pay for the website offer. Superior bot technology cannot substitute for evidence of demand.

The previously agreed ₹2,000 ad test must not wait for the API bot.

A. Release roadmap

PHASE 0

Days 1–7

Manual sales, working product, first evidence

Ship WhatsApp Business greeting/away messages, quick replies, labels, founder response scripts, the salon demo, the lead board and ₹2,000 click-to-WhatsApp ad test.

Collect conversations for a real evaluation set. Record response time, major questions, objections and actual payment events.

Gate: ad test executed and reviewed, lead capture working, manual responses operational. Do not make bot completion a prerequisite.

PHASE 1

Weeks 2–3

Safe WhatsApp Cloud API foundation

Build webhook authentication, durable event queue, per-chat locking, deterministic intent handling, STOP suppression, existing lead-stage updates, fixed multilingual replies and human takeover.

Reuse the existing Next.js application, MongoDB, Telegram alert infrastructure and one VPS worker.

Gate: in 100 end-to-end test chats, zero duplicate payment links, zero bot replies during human takeover, zero replies after STOP, and fewer than 10% irrelevant replies or state losses. Preserve the Round 2 v1 cut line.

PHASE 2

Weeks 4–5

Personalisation in shadow mode

Add per-chat memory, confirmed business context, roughly 40 curated knowledge entries and the grounded composer.

Evaluate 200 messages blind against templates. Log unsupported claims and validation failures.

Gate: average 85/100 quality, at least 8-point improvement, at least 60% blinded preference, and zero critical commercial/suppression errors. Dates are planning estimates, not guaranteed delivery commitments.

PHASE 3

Weeks 6–7

Founder operations assistant

Add Telegram read-only commands, internal reminder creation, lead summaries, missing-content tasks and an improved 08:00 daily brief.

Keep owner messaging and destructive business operations under deterministic controls.

Gate: 50 operator-command tests, zero unauthorised writes, no duplicate tasks, and correct time-zone scheduling in all tested date cases.

PHASE 4

After first paid order

Full transaction and project workflow

Add dataset matching, generated previews, offer acceptance, payment-link automation with verified webhooks, content collection, project review, balance verification and verified publication.

Gate: zero incorrect payment or publication unlocks in 100 payment tests; at least 70% correct lookup among the first 30 real lookups; 95 usable, correctly labelled previews in 100 tests within 60 seconds if a speed claim is made.

PHASE 5

Month 3+

Continual improvement from actual sales

Study where people disengage, which explanations owners prefer, where founders take over and which lead types convert into verified advance payments.

Improve knowledge, playbooks and conversation quality. Expand categories only after salons demonstrate demand.

Gate: measurable improvement in verified conversion or founder workload without any regression in trust, suppression or payment safety.

These phase durations are planning estimates as of 30 November 2026 and assume two developers working alongside actual sales and delivery. The gates, not the dates, authorise progression.

B. Performance dashboard

Proposed operational targets. These are engineering and business hypotheses, not published industry benchmarks.

Metric	Target
Critical compliance/payment mistakes	

0


Quality score	

≥85/100


Grounded reply preference	

≥60%


Routine answer latency	

p95 ≤5 seconds


Routine founder time	

≤3 minutes/lead


Routine system cost, excluding ads/labour	

≈₹5/lead target


Preview usability	

≥95%


First 30 business lookups	

≥70% correct

C. Conversion measurement

Do not report a conversation as a converted sale merely because someone tapped Aage badho.

The core commercial metric should be:

Paid conversion
=
Unique inbound leads with verified advance
Unique eligible inbound leads
×
100
Paid conversion=
Unique eligible inbound leads
Unique inbound leads with verified advance
	​

×100

Also separately track preview-to-advance conversion, handoff rate, customer abandonment, qualification rate, marketing spend per paid customer and actual refund rate.

For early experiments, I would use 5% verified inbound-to-advance conversion as a provisional target (estimate), not as a claim about the market. The first 30–50 eligible conversations are for understanding demand and objections; they are too few to establish a stable conversion benchmark.

The founder's actual cost of acquiring a paying customer matters more than impressive automation percentages.

D. WhatsApp pricing — current correction to the older plan

An important change since the earlier design: sources referencing Meta's India rate card effective 1 October 2026 indicate that free-form service messages are charged after a monthly allowance of 1,000 free service messages per number.

For Indian recipients, published November 2026 analyses of Meta's INR card give:

Message category

	

Published list rate




Marketing template

	

₹0.8631




Utility template

	

₹0.1150




Authentication template

	

₹0.1150




Service message after free allowance

	

₹0.1150

These rates exclude applicable taxes and intermediary fees. The rates and effective date are reported in November 2026 pricing analyses referencing Meta's rate card. They must be verified against the actual WhatsApp billing configuration before rollout. 
QTC Infotech
+2

The click-to-WhatsApp free-entry-point arrangements may reduce the messaging bill for eligible ad-originated conversations, but this should be checked per conversation and the current Meta billing rules, not assumed for every inbound lead.

Under the proposed model-cost budget, an illustrative routine chat with eight generated responses at ₹0.35 each and twelve chargeable service messages would cost:

ILLUSTRATIVE FULL CONVERSATION · ESTIMATE

8 model replies × ₹0.35	₹2.80
12 service messages × ₹0.115	₹1.38
Infrastructure allocation	₹0.50


Estimated total

	

₹4.68

Before tax, ad cost, founder labour, payment fees, BSP markups, transcription and exceptional tool usage. The model price is an assumption, not a verified provider quote.

If the first 1,000 service messages are available free, the illustrative total falls to ₹3.30 before other charges. If an eligible free-entry-point period applies, message charges may also be reduced.

The ₹5 target is therefore plausible under a small-model architecture, but not yet proven.

For founder labour, at three minutes per lead and an assumed ₹300/hour internal value, labour adds ₹15 per lead. That gives approximately ₹19.68 per routine lead before advertising and other costs. This distinction prevents the team from confusing API cost with total acquisition cost.

E. Operational safety gates

These cannot be traded away for a higher conversion rate.

One inbound event produces at most one processing outcome, even after retries.

A valid STOP request permanently suppresses marketing and bot-initiated outbound messaging across relevant systems.

Human takeover silences the bot until an authorised founder resumes it.

A verified payment provider event is the only authority for paid status.

The owner must never receive a payment request based solely on model output.

A website becomes published only after verification.

No unsolicited cold WhatsApp messages or general-purpose AI service.

Model outputs, business listings, URLs and uploaded text are treated as untrusted input and never as higher-priority instructions.

The earlier acceptance gates remain binding.

Final architecture decision

Production stack to keep

Minimal additional infrastructure, maximal reuse

WhatsApp Cloud API

Inbound/outbound transport

Next.js 15

Webhooks, admin and core services

MongoDB

Conversation, lead, task and event state

Small VPS worker

Queue, retries and scheduling

Telegram

Founder commands and notifications

Small LLM

Classification and grounded composition

Existing preview pages

Website demonstration

Verified payment provider

Payment authority

Do not add yet: n8n as a second production orchestrator, a vector database, an autonomous multi-agent framework, separate CRM software, voice-call agents or complex predictive scoring.

The event-processing design should use explicit per-chat sequencing and an outbox. The worker reads a durable inbound event, obtains a per-chat lock, runs deterministic policy checks, produces an approved outbound event, and records its intent to send transactionally. The dispatcher checks current suppression, customer-service window and human-control state before contacting Meta.

Exactly-once external delivery cannot simply be assumed when network calls time out. Use idempotency keys, provider-message reconciliation and an audit trail to prevent known duplicates and detect uncertain sends.

Points still open

Item

	

Decision required before enabling it




1. Verified offer facts

	

Claude Code must confirm current offer.ts, terms, refund and delivery rules before generating the immutable fact sheet.




2. Model selection

	

Benchmark current candidates for Gujarati/Hinglish accuracy, cost and latency on the identical 200-message set.




3. Meta compliance

	

Confirm current solution terms, API eligibility, approved templates, consent records and final rate card at deployment.




4. Personal data retention

	

Set and document retention periods for message history, media, owner facts and summaries.




5. Dataset rights and freshness

	

Confirm lawful use, permitted enrichment, access controls and the exact methodology for listing-based claims.




6. Payment provider

	

Confirm supported webhooks, signature verification, event reconciliation and refund workflows.




7. Live conversion baseline

	

Run the already-agreed ₹2,000 test and measure actual paid conversions.




8. Founder command permissions

	

Define which authenticated founder may approve offers, refunds, publishing and external sends.




9. Production availability

	

Verify actual webhook, queue, worker and outbound-delivery behaviour under restart and failure scenarios.




10. World-class performance claim

	

Benchmark against meaningful real-user outcomes, not only attractive model-generated responses.

Final recommendation to Claude Code and the founders

I would approve Round 3 with the following exact amendment:

SiteBlitz will use a grounded, personalised composer for non-binding explanations and contextual guidance. Deterministic code owns business facts, approvals, payments, consent, suppression, workflow state and external actions. The assistant also maintains leads, tasks and internal reminders using the existing application. Features are released only after measurable accuracy, safety and commercial gates pass.

The most valuable feature will not be that the bot writes beautiful messages. It will be that Riyaben can return five days later, ask a question in Gujarati, receive a correct and relevant answer, see a genuine preview, and continue her purchase without repeating herself—while the founders know precisely what requires their attention.

That is the SiteBlitz-specific standard worth building toward.
