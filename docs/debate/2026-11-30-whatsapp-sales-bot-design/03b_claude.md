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
