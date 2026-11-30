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
