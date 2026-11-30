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
