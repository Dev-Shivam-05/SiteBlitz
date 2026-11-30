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
| v1 | Cloud API bot: steps 1 and 4 automated (rules + intent classifier), founder makes previews and sends payment links | Bot + founder | Founder's go **and** the number passes coexistence onboarding **and** the v1 launch tests pass |
| v2 | Full flow: lookup, instant preview, payment links + webhook, content collection, review, balance | Bot; founder on handoff | After a first verified paid order |

The Rs 2,000 ad test never waits for v1. If the number fails coexistence onboarding, the test runs on the Business app
and the advertised number is not moved to an API-only setup.

### Day 1 texts (WhatsApp Business app)

- Greeting (Tools > Greeting message > Everyone; fires for first-time customers and after 14 days of inactivity, not on
  every message): "Namaste! 👋 Yeh SiteBlitz ka automatic welcome message hai. Hum South Gujarat-based website studio
  hain. Aapko website demo, price ya website se juda koi sawaal hai? Yahin likh dijiye."
- Business hours in the profile: 9:00 AM - 9:00 PM IST on the days the founders cover.
- Away (Tools > Away message > Outside of business hours > Everyone): "Namaste! Yeh SiteBlitz ka automatic away reply
  hai. Hamare reply hours 9 AM–9 PM IST hain. Abhi hum reply hours ke bahar hain. Apna sawaal bhej dijiye; team working
  hours mein jawab degi."
- Quick replies (the founder types `/` + shortcut; the founder answers as "SiteBlitz team", not as a bot):

| Shortcut | Text |
|---|---|
| /hi | Namaste! Main SiteBlitz ki team se hoon. Hum business websites banate hain. Aap preview dekhna chahenge ya price jaanna hai? |
| /preview | Yeh hamara salon website demo hai: {demo link}. Yeh fictional business ka demo hai. Aapki shop ke naam ka preview bhi banaya ja sakta hai. Apna business naam aur shehar bhejiye. |
| /price | Launch website ₹7,999 hai: ₹4,000 advance + ₹3,999 site ready hone par. Domain aur third-party hosting alag hain. |
| /3page | 3 page wala Business plan ₹17,999 hai: ₹9,000 advance + ₹8,999 balance. Delivery ready-to-build ke 7 working days baad. |
| /scope | Launch mein 1 responsive page, services/business details, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated revision round included hai. |
| /domain | Domain registration aur renewal package mein included nahi hain. Exact cost domain confirm hone par bata sakte hain. |
| /refund | Build shuru hone se pehle cancel karne par advance poora refund hota hai. Poori policy: {site}/refunds |
| /payment | Payment ke liye hum verified payment link bhejte hain. Payment status confirm hone par hi project aage badhta hai. |
| /thinking | Bilkul, aap aaram se sochiye. Jab aap ready hon, yahin message kar sakte hain. |
| /no | Samajh gaya. Hum bina aapki permission ke promotional follow-up nahi bhejenge. |
| /stop | Theek hai. Aapki request note kar li hai. SiteBlitz se ab aapko koi message nahi bheja jayega. |
| /human | Hamari team ke reply hours 9 AM se 9 PM IST hain. Kripya apna sawaal bhejiye; team jawab degi. |

When v1 goes live, the app's greeting and away messages are switched off (no double greeting), and the founder's own
replies from the app (coexistence echo events) must silence the bot in that chat.

### v1 cut line (if the founder says "build it now")

In: automated first reply with disclosure, the fixed intent list, buttons + free text, Launch-first price, "3 page plan"
on request, includes / domain / trust / refund answers, the salon demo link ("fictional business ka demo hai, real
client project nahi"), "mera preview" -> name + city -> founder alert, sochta hoon / nahi chahiye, permanent STOP,
founder handoff, language-aware replies, conversation state.
Out: automatic business lookup, generated previews, payment links and status, automated onboarding, voice
transcription / OCR, model-written replies, scheduled follow-ups, marketing templates, automatic resume, new templates
or packages.
Classifier: only unresolved, non-sensitive free text reaches it; allowlisted intents only; confidence at least 0.85 or
the buttons fallback; a feature flag turns it off without taking replies offline. STOP is matched as a whole phrase in
context ("website band hai" is not an opt-out); an unclear stop request pauses outbound messages for founder review.
Launch test: a 30-chat test (greetings, prices, mixed languages, photos, interruptions) with more than three wrong
automated replies fails the launch.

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

1. Acceptance (one message, agreed in round 2): "SiteBlitz Launch Plan — ₹7,999. Advance ₹4,000 + balance ₹3,999.
   Isme 1 responsive page, business/services details, WhatsApp aur call buttons, basic technical SEO aur 1 consolidated
   revision round included hai. Delivery: ready-to-build confirm hone ke 2 working days baad. Domain/renewal,
   third-party hosting, paid extras, e-commerce, online booking/payments, extra pages, ads, unlimited redesigns aur
   guaranteed rankings/enquiries included nahi hain. Build shuru hone se pehle cancel karne par advance poora refund hota
   hai. Terms: {site}/terms · Refunds: {site}/refunds. "Haan, aage badho" dabane se aap is offer, linked terms aur refund
   policy ko accept karte hain." - buttons Haan, aage badho / Sawaal hai / Insaan se baat.
   Store: lead ref, WhatsApp id, offer version / hash, rendered message version, terms and refund policy versions,
   button id, inbound message id, timestamp. Zero paid orders without this record.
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
`wa_messages`, a Gujarat lookup collection, a payment-events collection.

Worker host (round 2): one small always-on VPS (1 vCPU, 1 GiB; DigitalOcean lists it at $6/month, about ₹550-750/month
with tax - estimate) running only the Node.js worker under systemd; MongoDB is the queue; no n8n, Redis or broker. The
webhook returns 200 only after the event row is written (a Mongo failure returns an error so Meta retries). The
public Next.js app still needs a commercial-use host - the founder's choice; until then the webhook can also live on the
same VPS. Acceptance: zero lost messages in a 100-event test with worker restarts, duplicate deliveries and a
temporary Mongo outage.

## 12. Acceptance (from the review)

- Zero duplicate payment links, zero bot messages during human takeover, zero messages after STOP in the first 100
  end-to-end test conversations; any occurrence blocks release.
- One wrong unlock of advance_paid, publication or delivery in 100 test payment events disables payment automation.
- Fewer than 10 % of 100 mixed-intent test messages lose state or get an irrelevant reply.
- At least 70 % of the first 30 lookups find the right business without a human.
- Once automated, 95 of 100 previews usable and correctly labelled within 60 s, or no speed claim.
- Cost target about ₹5 per routine lead (excluding ads and labour); founder time target 3 minutes per routine lead.
