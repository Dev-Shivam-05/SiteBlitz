ChatGPT said:
Sitara on Telegram — Production Design Decision

SiteBlitz · Design review · 1 December 2026

Overall decision: AGREE, with one important boundary.

Sitara should feel like a thoughtful, familiar, attentive person—not like an automated sales funnel. But she must never pretend to be human. Her warmth should come from remembering conversations, understanding what matters to someone, responding naturally, and helping without pressure.

For SiteBlitz, I would ship one integrated Telegram experience:

Natural conversation → Personal memory → Own website preview → Easy order

Voice when useful

Visual order progress

Human handoff

The existing Next.js + MongoDB system remains the source of truth. Telegram becomes another customer-facing channel, not a separate CRM.

1. Ten rules for genuinely warm conversations

Decision: AGREE. Ship a relationship-oriented conversation policy, enforced partly through code and partly through the language model.

These are launch settings to test, not scientifically established human-conversation timings.

#

	

Rule

	

Exact implementation




1

	

Short messages

	

Target 45–160 characters per bubble; maximum 280 for routine replies.




2

	

Natural grouping

	

Send one bubble normally, two when an acknowledgement and answer need separating. Never split a long reply just to imitate human typing.




3

	

Responsive timing

	

Start genuine typing action after 300 ms. Once content is ready, send after 250–700 ms. Never artificially delay a finished response by several seconds.




4

	

Mirror register

	

Match Hindi, Hinglish, Gujarati, English or another language, plus formality. Default to respectful aap or tame until the customer chooses informality.




5

	

Name usage

	

Use the customer's confirmed preferred name in the first personalized interaction, then sparingly—at most once per six Sitara messages.




6

	

Restrained emoji

	

Maximum one emoji per ordinary reply; zero for complaints, refunds, fraud fears and payment issues.




7

	

Situational humour

	

Only after the customer's tone invites it. Never joke about money, deadlines or problems.




8

	

One question

	

Ask a maximum of one primary question per reply. If the customer asks three questions, answer all three before asking yours.




9

	

Real memory

	

Reuse relevant confirmed facts, never re-ask known fields, and remember preferences, concerns and unresolved questions. No forced personal references.




10

	

Wording variety

	

Avoid identical openings in consecutive replies. Rotate phrasing naturally, but keep prices, terms and commitments deterministic.

sendChatAction is appropriate while the model or renderer is actually working. Telegram's typing indicator lasts up to five seconds, so refresh it approximately every four seconds during ongoing processing. Do not fake record_voice when no voice is being generated. 
Telegram

Three before-and-after conversations

Example A — The uninterested owner

Customer

Bhai website nahi chahiye. Already Instagram hai.

Before — robotic

“Thank you for contacting SiteBlitz. Our website packages start at ₹7,999. Would you like to know more?”

After — Sitara

“Samajh gayi. Instagram se kaam chal raha hai toh extra kharcha kyun karein 🙂 Main aapko convince nahi karungi.”
State: SOFT_NO → QUIET. No further pitch or follow-up without customer engagement.

Example B — Concerned about being cheated

Customer

Pehle bhi developer ko paise diye the. Kuch banaya hi nahi.

Before — robotic

“We provide high-quality services and customer satisfaction.”

After — Sitara

“Paise dene ke baad kaam na mile toh dobara bharosa karna mushkil hota hai. Is baar pehle aapke business ka preview dekh lijiye. Uske liye payment nahi chahiye.”
State: TRUST_CONCERN → PREVIEW_OFFERED. If refund terms are requested, present the exact approved policy, including conditions.

Example C — Returning customer

Customer, three days later

Haan ji, ab time hai. Kya baat kar rahe the?

Before — robotic

“Please provide your business name and requirements.”

After — Sitara

“Welcome back 🙂 Aapke salon ke homepage preview ki baat chal rahi thi. Bridal makeup aur hair spa wali details mere paas hain. Wahi se continue karein?”
State: RETURNING → PREVIEW_REVIEW. This reply is permitted only if those details were actually recorded.
First message — fixed, not model-generated

Sitara · SiteBlitz

“Namaste! Main Sitara hoon, SiteBlitz ki AI advisor. Team bhi mere saath hai 😊

Aap apne business ke liye website soch rahe hain, ya bas kuch poochna hai?”

Website dekhni hai
Price poochna hai
Team se baat
Displayed labels are exact. In Telegram, implement them as inline buttons, not decorative badges. Translate the introduction using reviewed language strings.

Any initial message other than /start must be understood before choosing a reply. Someone writing “kitna”, “STOP”, “fraud hai kya”, sending a photo, or asking in Tamil should not receive an irrelevant welcome-question sequence. The identity introduction can precede the contextual response.

The model may understand sentiment and generate natural wording. It cannot decide consent, modify prices, confirm payment, promise dates or invent proof.

Failure threshold: If more than 2 of the first 20 testers independently describe replies as repetitive or scripted, revise the conversational policy before launch.

2. Voice notes versus text

Decision: AGREE, but voice should be opt-in or customer-led—not automatic decoration.

A customer who sends a voice note is showing that speaking may be easier. It does not necessarily mean that listening to voice replies is convenient.

Situation

	

Sitara sends

	

Limit




Customer writes ordinary text

	

Text

	

280 characters normally




Customer sends voice note

	

Short text acknowledgement, then text or voice according to preference

	

Voice 20–30 sec




Customer asks “voice mein samjhao”

	

Voice + short text summary

	

30 sec




Price or payment

	

Text, even if voice is also supplied

	

Fixed written record




Refund, scope, deadline

	

Written exact terms; optional audio explanation

	

30–45 sec




Customer is angry or frightened

	

Text first; voice only if requested

	

20 sec




Progress update

	

Visual status card

	

No voice by default

Natural TTS writing

A good TTS script should be shorter and more spoken than the equivalent text.

Not this

“Greetings, valued customer. Our organization offers comprehensive website development solutions with responsive design capabilities.”

Use this

“Achha, aapki dukaan ke liye website chahiye. Samajh gayi. Ek simple page bana sakte hain, jahan se log seedha aapko WhatsApp kar sakein.”

The voice pipeline I would ship:

Whisper

Sitara

TTS

Transcribe → validate meaning → compose approved words → synthesize → send

Use faster-whisper for incoming speech and the existing edge-tts setup for outgoing speech, with ffmpeg conversion as needed. Telegram supports playable voice messages through sendVoice, including OGG/Opus. 
Telegram

Voice script rules: use short sentences of 5–14 words, ordinary punctuation, natural pauses, no emoji or Markdown read aloud, and pronunciation overrides for SiteBlitz, currency, place names and technical terms. Use spoken number forms only after deterministic fact resolution.

For voice generation, target a first usable audio response within 15 seconds. If generation is slow or fails, send a useful text answer instead; never leave the customer without a response.

Do not declare multilingual voice production-ready based only on the voice engine supporting a locale. The provided project evidence already found language and pronunciation problems. Have native speakers approve each launch voice, especially Gujarati, Marathi and Tamil.

Failure threshold: If more than 2 of the first 20 evaluators who receive audio report unnatural pronunciation or hard-to-understand words, disable automatic voice for the affected language.

3. Order confirmation in the fewest taps

Decision: AGREE. I would use a two-tap ordering flow when Sitara already knows the business details. Never demand a phone number, address or email merely to create an order request.

A Telegram button label around 20 characters is a sensible mobile design target, not a formal API maximum. Telegram's actual callback_data constraint is 1–64 UTF-8 bytes. Use compact callback IDs and answer every callback promptly. 
python-telegram-bot v22.8
+1

Order flow

PREVIEW_REVIEW

Customer sees their homepage preview

Website banwani hai

ORDER_REVIEW

Package, business, price and payment split

Confirm order

ORDER_REQUESTED

Order ID created, team notified

Team se baat

AWAITING_PAYMENT

Team verifies details and shares payment instructions manually

ORDER_ACCEPTED

Team accepts scope and confirms received advance

Confirmed

An order request is not a paid or accepted order. That distinction must be obvious to the customer.

Interactive example: customer order card

This is an illustrative Telegram-style interaction. Assume the business information has already been confirmed. The controls below demonstrate the intended steps; they do not place a real order.

Sitara

SiteBlitz · Order demonstration

Demo

“Aapke business ke liye ye dono packages hain. Jo sahi lage, uska summary dekh lijiye 🙂”

Launch website

₹7,999

1 responsive page · 2 working days after ready-to-build

Payment: ₹4,000 + ₹3,999

Domain, hosting and other exclusions are separate. No payment is being collected here.

Launch
Business
Order summary
Team se baat

For a real known customer, the ORDER_REVIEW card replaces the illustrative salon with their confirmed details. If their business name or required scope is missing, Sitara asks only for the missing information.

Exact Telegram buttons and transitions

State

	

Button label

	

Event → next state




PREVIEW_REVIEW

	

Website banwani hai

	

order.start → PACKAGE_SELECT




PACKAGE_SELECT

	

Launch ₹7,999

	

package.launch → ORDER_REVIEW




PACKAGE_SELECT

	

Business ₹17,999

	

package.business → ORDER_REVIEW




PACKAGE_SELECT

	

Custom quote

	

package.custom → HUMAN_HANDOFF




ORDER_REVIEW

	

Confirm order

	

order.confirm → ORDER_REQUESTED




ORDER_REVIEW

	

Change package

	

order.edit → PACKAGE_SELECT




ORDER_REVIEW

	

Team se baat

	

human.request → HUMAN_HANDOFF




ORDER_REQUESTED

	

My order

	

order.view → latest status card




Any sales state

	

Not now

	

order.dismiss → QUIET

For international customers, PACKAGE_SELECT must show Request a quote rather than either INR-priced button. If the business type requires custom features, route directly to a human-reviewed quotation.

The order.confirm callback must atomically create one order request using an idempotency key. Repeated taps return the same order. On every state change, reject stale callbacks safely and show the current card.

What to collect: Telegram chat ID and display name from Telegram; business name, location, requested package and scope from existing memory; any single missing essential field conversationally. Payment information is shared manually by the team. A customer-supplied screenshot is not proof of payment.

Failure threshold: If fewer than 15 of 20 qualified testers can submit an accurate order request in 60 seconds after choosing a package, simplify the flow.

4. The moments that make SiteBlitz memorable

Decision: AGREE. Ship three high-impact experiences rather than adding decorative animations or expensive features.

Wow moment A — Their own homepage concept

Website concept

Illustration

SAANJH BEAUTY SALON

VADODARA · BEAUTY & CARE

Your beauty, your moment.

Bridal makeup · Hair spa · Keratin · Facials

emkabeautysalon.am

Enquire on WhatsApp

Illustrative layout · Not a real client website

The production preview should use only the customer's confirmed business information, approved images or clearly identified placeholders.

Exact accompanying message:

“Ye dekhiye! Aapke business ke naam aur services se ek homepage concept banaya hai. Abhi final website nahi hai. Kaisa laga?”

Buttons: Achha laga, Change chahiye, Team se baat.

Transitions: preview.like → PREVIEW_REVIEW; preview.change → PREVIEW_FEEDBACK; human.request → HUMAN_HANDOFF.

For preview feedback, ask: “Sabse pehle kya change karna chahenge?” Save the answer and produce a revised concept only within the free-concept cap.

The approved offer currently limits free personalized homepage concepts to three per week or nine hours of work, whichever comes first. The live system must enforce that limit transactionally. It must not promise every visitor a generated preview if capacity is exhausted.

Wow moment B — Their progress, presented beautifully

Instead of “Your work is in progress,” show a consistently branded image with the customer's business name, stage and next action. The visual should come from verified MongoDB data, not a language-model guess.

SITEBLITZ PROJECT TRACKER

Illustration
Saanjh Beauty Salon

Business website · Design in progress

Stage 3 of 5

Current: Design

Order accepted

Content received

Design in progress

Current

Review

Delivered

Next: Design review after the draft is ready.

Example only. No customer order or project progress is represented.

This is a milestone indicator, not a fabricated percentage-complete calculation.

Wow moment C — “She remembered what mattered”

A returning customer says:

“Pichli baar jo dark design bola tha, woh yaad hai?”

Sitara answers:

“Haan, aapne dark colours aur simple layout prefer kiya tha. Aur aapko zyada text nahi chahiye tha. Main wahi preference use karungi.”

Only do this if the preference actually exists in the memory card. An accurate remembered detail is more powerful than another visual effect.

Failure threshold: At least 12 of the first 20 preview recipients should view or interact with their concept. If fewer do, revisit preview relevance and presentation before generating more visuals.

5. Premium order updates without spam

Decision: AGREE. Status messages should feel like a professional project dashboard that happens to live inside a personal conversation.

I would use five customer-visible milestones, with operational substates for payment and missing materials.

Exact stage definitions

Stage

	

Trigger, owned by code/team

	

Customer message




1. Order accepted

	

Founder accepts scope and advance is verified

	

“Good news! Aapka order confirm ho gaya hai. Ab website ki details final karte hain.”




2. Content ready

	

All required content, access and scope checks pass

	

“Aapki website ke liye zaroori details mil gayi hain. Ab design ka kaam aage badha sakte hain.”




3. Design in progress

	

Founder actually starts design work

	

“Aapki website ka design shuru ho gaya hai. Ab layout aur aapki services ko sahi tarah present karne par kaam ho raha hai.”




4. Ready for review

	

A working review link is approved by a founder

	

“Aapki website review ke liye ready hai! Dekh kar batayiyega kya change karna hai.”




5. Delivered

	

Founder verifies delivery and agreed handover

	

“Aapki website deliver ho gayi hai 🎉 Link aur handover details yahin hain. Koi issue dikhe toh team ko bata sakte hain.”

For Stage 4, include Preview dekho, Changes bhejo, and Looks good. Changes bhejo enters REVISION_FEEDBACK and collects one consolidated revision list. Looks good records design approval, not final payment.

For the Launch package, delivery is two working days after ready-to-build; for Business, seven working days after ready-to-build. Order acceptance alone must not start the delivery countdown. The five prerequisites in offer.ts remain authoritative.

Example production status card

SiteBlitz

Example

PROJECT UPDATE · SB-DEMO-024

Saanjh Beauty Salon

Design in progress

3 of 5 stages reached

Next milestone

Website review

Action needed

None right now

“Design ka kaam chal raha hai. Jab review ke liye ready hoga, link yahin milega 🙂”

My order

Ask Sitara

Design reference. Production cards must reflect actual founder-approved events.
Frequency policy

A customer receives a notification when a genuine milestone changes, not on a daily timer.

Maximum one routine progress notification per 24 hours. Combine multiple routine changes into one.

Send customer-action-required events promptly: content missing, review ready, delivery, or a verified schedule change.

If work is ongoing but there is no real milestone, do not invent activity. After three working days without an update on an active project, alert the founder internally to review whether an honest update is needed.

Do not send a daily “Good morning,” repeated encouragement, artificial countdowns or sales promotions.

An opted-out customer receives no automated notifications; the founder must handle any necessary service communication appropriately.

The bot can use sendPhoto for the milestone card and editMessageCaption or message-editing methods for a current dashboard. I would send one new card per actual major milestone, while keeping a separate pinned-like latest-status message reference in MongoDB that the bot can edit where supported. Telegram's Bot API supports photo messages, inline keyboards and message editing. 
Telegram

Each update should contain the verified stage, what changed, the next milestone, whether the customer needs to act, and a convenient way to ask a question.

Failure threshold: If more than 1 of the first 20 customers receiving project updates complains that messages are excessive or confusing, reduce routine update frequency and simplify the visuals.

6. The five mistakes that destroy the human feeling

Decision: AGREE. These are launch-blocking quality issues, not minor polish problems.

Mistake

	

Bad behaviour

	

Required correction




1. Forgetting information

	

“Aapka business name kya hai?” after the customer already shared their card

	

Update memory before generating the answer; validate that the bot does not re-ask confirmed fields




2. Ignoring the actual question

	

Customer: “Kitna?” Bot: “How can I help you?”

	

Route the actual intent first; return the exact permitted price or international quotation flow




3. Artificial friendliness

	

“Hello dear friend 😍 I'm super excited!”

	

Mirror the customer's register; friendliness must reflect the context, not a personality gimmick




4. Fake understanding

	

“I know exactly how you feel,” or pretending a site is complete when it isn't

	

Acknowledge the customer's words and use only verified project facts




5. Repetitive selling

	

Every response ends with “Would you like to book now?”

	

One relevant next step when appropriate; respect refusals and silence

The worst additional trust violation is pretending Sitara is human. The locked first-message disclosure is correct.

If asked “Are you real?”, the exact response should be:

“Main Sitara hoon, SiteBlitz ki AI advisor. Insaan nahi hoon 🙂 Lekin aapki baat samajhkar help kar sakti hoon. Aur jab zaroorat ho, hamari team se direct baat kara dungi.”

Button: Team se baat.

For frustration, stop selling. Example:

Customer: “Bas karo, time waste mat karo.”

Sitara: “Samajh gayi. Main aur message nahi bhejungi.”

State: QUIET, and if this is an explicit stop or opt-out instruction, OPTED_OUT. The opt-out check must happen before any model call, button action, voice generation or queued outbound message.

Failure threshold: Zero invented commercial facts, zero ignored explicit STOP requests, and zero claims of being human across the first 20 tests. A single occurrence blocks launch.

7. What to measure in the first 20 real chats

Decision: AGREE. With only 20 conversations, I would prioritize annotated qualitative testing over pretending that conversion percentages are statistically reliable.

Use a simple founder review form for every conversation, with timestamps and outcome codes pulled from MongoDB.

First 20 chats: scorecard

Editable review tracker · illustrative targets

Reset

Context accuracy

0 / 20 · target 18

Sitara understands the actual question and previously supplied facts.

Natural tone

0 / 20 · target 16

Reviewer rates the language, warmth and pacing at least 4/5.

No repetition

0 / 20 · target 18

No repeated questions or obvious template loops.

Relevant next step

0 / 20 · target 17

Suggested action makes sense for the customer's expressed intent.

Useful preview

0 / 20 · target 12

Recipient opens or meaningfully interacts with their concept.

Voice clarity

0 / 20 · target 18

Among voice-evaluated conversations, the audio is intelligible.

Targets met

0 / 6
Copy scorecard
Tap a segment to record a count. For voice and preview results, also record the eligible denominator; do not treat customers who never received them as failures.

I would additionally record four operational metrics for every chat:

Metric

	

Initial target




Time to first useful response

	

p90 under 20 seconds




Human interventions

	

Median no more than 2 minutes per unconverted lead




Order-request errors

	

Zero wrong package, scope or price records




Safety/trust failures

	

Zero invented prices, false confirmations or ignored opt-outs

The first review should deliberately include uninterested owners, mixed-language messages, voice notes, photos, pricing questions, returning conversations, angry messages and customers outside India. Twenty friendly “hi” messages would not provide a useful launch test.

The founders should independently review a sample of transcripts, classify failures and resolve disagreements. Ask actual participants one simple question:

“Sitara se baat karke kaisa laga? Useful thi, ya answers thode scripted lage?”

Do not ask whether they believed she was human. That would reward concealment rather than genuine service quality.

Failure threshold: If fewer than 16 of 20 testers rate conversation quality at least 4/5, revise Sitara before opening the bot to broader traffic.

Production implementation I would approve

Decision: use the existing codebase and Telegram Bot API long polling for the controlled launch. Do not add n8n, a separate CRM or a new agent framework to this implementation.

Telegram Bot API

Messages · Voice · Photos · Inline buttons

Sitara Orchestrator

Auth · Consent · State machine · Deterministic business rules

Qwen adapter

Intent and natural wording

Memory

MongoDB customer card

Media pipeline

Whisper, TTS, Chrome

Order service

Offers and payment status

Founder Telegram Admin

Approve · Accept order · Mark payment · Change status · Handoff

The state contract

The Telegram implementation should use the following explicit transitions rather than allowing the language model to change business state freely.

State

	

Exit event




NEW

	

First inbound message → DISCOVERY or the detected intent state




DISCOVERY

	

Enough facts captured → QUALIFIED; customer asks for price → PRICING




PRICING

	

Package selected → ORDER_REVIEW; preview requested → PREVIEW_QUEUED




PREVIEW_QUEUED

	

Capacity available and concept generated → PREVIEW_REVIEW; otherwise offer a later human-reviewed option without promising a date




PREVIEW_REVIEW

	

Positive feedback, change request, order tap or dismissal




ORDER_REVIEW

	

Valid confirmation → ORDER_REQUESTED




ORDER_REQUESTED

	

Founder review → AWAITING_PAYMENT or NEEDS_CLARIFICATION




AWAITING_PAYMENT

	

Verified payment and accepted scope → ORDER_ACCEPTED




ORDER_ACCEPTED

	

All five ready-to-build checks satisfied → READY_TO_BUILD




READY_TO_BUILD

	

Actual design work starts → DESIGNING




DESIGNING

	

Founder approves review link → REVIEW_READY




REVIEW_READY

	

Customer requests revision → REVISION; approved and final handover complete → DELIVERED




REVISION

	

Founder completes agreed revision → REVIEW_READY




HUMAN_HANDOFF

	

Founder explicitly returns control → appropriate previous state




QUIET

	

New user message → relevant state




OPTED_OUT

	

No automated outbound activity; explicit new customer contact requires controlled re-entry

Each state needs separate fields for who owns the next action, which event triggered the transition, timestamp, and whether a notification was successfully delivered.

For the brain, preserve the proposed Qwen adapter, JSON-schema response and fixed commercial tokens. But I would change one part of the earlier design: do not retry a slow thinking-on request with another expensive inference call before giving the customer a useful response. At 15 seconds, show an approved intent-specific fallback or handoff response if no valid result exists. Late model output must not send a second, conflicting answer.

Also require a single long-polling worker for the bot token, persistent update deduplication, per-chat serialized processing, idempotent callbacks, a durable outbound queue, media retention controls and authorized founder-only admin commands. All of these are more important for production readiness than adding another personality feature.

Resource budget

Resource

	

Launch budget




Text model

	

Existing temporary Qwen server; variable infrastructure cost, not permanently free




Incoming voice

	

Existing faster-whisper service




Outgoing voice

	

Existing edge-tts service; validate latency and usage suitability




Preview generation

	

Existing Chrome renderer, with a strict weekly cap




Founder time

	

Target 2 minutes per unconverted lead; manual time for accepted projects is additional




Outbound updates

	

Genuine milestone events only

Telegram Bot API messages do not use WhatsApp's per-template messaging billing model. That does not make the overall service free: hosting, model inference, media processing and developer work remain costs. A credible per-conversation monetary cost needs measured workstation electricity or hosting costs, actual model calls and media durations. The supplied material does not establish those production measurements.

Points still open

These are the decisions or validations I would require before calling the system production-ready.

Priority

	

Open point

	

Recommendation




Critical

	

Telegram bot hosting and uptime

	

Use a controlled always-on worker; the borrowed Qwen workstation is unsuitable as the sole production dependency




Critical

	

Privacy and data processing

	

Update /privacy for Telegram, model hosting, transcription, voice generation and media retention




Critical

	

Payment verification

	

Founder-only manual verification until an actual payment integration exists




Critical

	

Terms contradiction

	

Reconcile /terms with offer.ts, especially payment split, working-day delivery and international pricing




Critical

	

Order scope acceptance

	

Define when a founder can reject or revise an order request before it becomes accepted




High

	

Native-language evaluation

	

Review Gujarati, Hindi, Tamil, Marathi and other launch-language text and speech




High

	

Preview accuracy

	

Ensure customer-specific services, photographs and text are real or explicitly placeholders




High

	

Bot recovery

	

Test worker restart, duplicate Telegram updates, stale button taps, unavailable model and failed audio generation




High

	

International customers

	

Written country-specific quotation and human approval before confirming price




Medium

	

Branding

	

Approve one consistent Sitara avatar and one reusable status-card design

Final verdict

I would ship Sitara as a warm, memory-aware sales advisor with personalized previews, two-tap order requests, optional voice and verified visual project updates.

I would not ship fake typing delays, manufactured affection, automated payment confirmation, invented project progress or an unreviewed multilingual voice system.

The strongest customer experience is not when someone mistakes Sitara for a human. It is when they know she is AI but still feel:

“Maine jo kaha, Sitara ne samjha. Mujhe baar-baar repeat nahi karna pada. Aur mere business ka kaam sach mein aage badha.”
