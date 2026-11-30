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
