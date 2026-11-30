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
