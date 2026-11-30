# SiteBlitz WhatsApp assistant - the detailed plan to "world's best" (v1.0, 2026-11-30)

Status: **plan only, nothing built.** Founder's brief (2026-11-30, translated): very personalised - better than ChatGPT or
Claude at guiding whoever writes in; understands the person and guides them; and also runs leads, reminders and tasks
for the founders. Reviewed with ChatGPT in 3 rounds (`01_*`..`03_*`), checked by Claude (`claude-research-r3.md`).
Conversation details: `bot-spec.md`. Visual for the founder: `bot-flow.html`. Decisions: `RESULT.md`.

## 1. What "world's best" means here (the bar we will measure)

Not "more general intelligence than ChatGPT". It is: **one job done better than any general assistant could** -
understand a local business owner, give correct website / online-presence guidance in their language, remember them,
move the sale forward without pressure, and keep the founders organised. SiteBlitz can win that job because it has what
a general assistant does not: its own offer, demos and preview pages, an 86.7-million-row business dataset, the lead
board, and verified payment and project states.

Measured bar (all proposals from the review; every number is a target, not a result):

| Measure | Bar |
|---|---|
| Critical errors (money, consent, STOP, payment, publish) | 0 |
| Reply quality, blind-scored by both founders on the 200-message set | at least 85 / 100 |
| Blind preference: personalised reply over template reply | at least 60 % |
| "Better than a general assistant": blind preference over a plain general-assistant reply on the same 50 real owner messages | at least 70 % (Claude's addition) |
| Routine reply time | p95 at most 5 s |
| Founder time per routine lead | at most 3 minutes |
| First 30 business lookups correct | at least 70 % |
| Answerable questions handled without a human (after the knowledge base ships) | at least 60 % |
| Paid conversion (unique leads with a verified advance / unique eligible leads) | 5 % provisional target; the first 30-50 chats only teach |

## 2. What the best agents do, and what SiteBlitz copies

| Agent | What makes it good | What SiteBlitz copies |
|---|---|---|
| Sierra | written policies per step; a "supervisor" checks every reply and action, can intercept; memory across conversations | a per-step playbook with allowed facts and forbidden claims; a validator on every reply; per-owner memory |
| Intercom Fin | answers only from the company's own knowledge; clear handoff; honest metric definitions | the curated knowledge base; one fixed definition of "resolved" and "converted" |
| Decagon | procedures in plain language plus code for the exact parts; replay failures, change one thing, retest | playbooks in plain language; exact parts (money, consent) in code; the weekly replay loop |
| Klarna | automated two-thirds of chats in 2024, then said in 2025 that a cost focus lowered quality and brought humans back | quality before deflection; a human always one tap away |
| Meta Business AI (WhatsApp Business app, India, launched 7 May 2026) | no-code AI replies in Indian languages from the business profile, catalogue and documents; lead capture; owner can take over | a Day-0 option to try if the number is eligible (section 8, Phase 0) |
| Haptik, Gupshup, Interakt / AiSensy | WhatsApp-native multilingual flows, short replies with links and media, lead stages, reminders, a daily action queue | the operator side: lead card, reminders, daily queue |

Skipped: enterprise agent platforms, multi-agent orchestration, self-modifying prompts, voice calling, general-purpose
AI, automated ad-budget changes, predictive lead scoring, a vector database, a second CRM, n8n in production.
Evidence quality: the published results are vendor-reported (Sierra, Fin, Decagon, Haptik) or company statements
(Klarna); none is an independent comparison. Sources and dates in `03_chatgpt.md` and `claude-research-r3.md`.

## 3. The design in one picture

```
Owner on WhatsApp (Hindi · Gujarati · Hinglish · English · text, buttons, voice, photos)
  -> webhook: signature check, de-duplicate, durable event, 200
  -> worker (per-chat order): STOP? -> human in control? -> state machine
       -> understand: language + intents (+ entities)            [model, structured output]
       -> context: owner memory + confirmed business facts + knowledge + offer facts + step playbook
       -> compose: personalised draft                           [model, structured output]
       -> validate: schema, state, claims, money, links, language, length, buttons
       -> pass: send through the outbound guard / fail: approved template + log as an eval case
  -> operations lane: lead card, objections, next action, tasks, reminders, Telegram alerts, daily brief
```

Principle: **personalised language, controlled facts, verified actions.** The model may understand and phrase; it never
decides a price, a payment state, a consent, a reminder to the owner, a publication or a lead owner.

## 4. Personalisation (what the assistant knows and how it uses it)

Memory per owner, each fact stored with `source`, `confirmed_at`, `confidence`, `last_updated_at`:

| Layer | Stored | Used for |
|---|---|---|
| Identity | WhatsApp id; name only if the owner gives it | resume the right chat; address them naturally |
| Business | confirmed name, area, city, category | examples, preview, wording |
| Needs | stated goal, features wanted, objections | answer the real concern instead of repeating a pitch |
| Conversation | short summary, open question, last decision | continue without asking again |
| Commercial | offer version, plan, consents, verified payment state | correct commitments and progress |
| Operations | lead stage, next task, owner founder, due date | the founders' queue |
| External listing | candidate rows, provenance, match confidence | suggest a match as a question, never assume ownership |

Never inferred or stored: age, income, family, religion, revenue, customer volume, willingness to pay, unrelated
sensitive chat content. Media kept only as long as the sale or project needs (retention period: open, founder decides).
Local-market figures only from a precomputed aggregation with its snapshot, area filter and denominator, phrased as
"website URL retained in the listing after filtering"; never "aapki website nahi hai".

The difference, with Riyaben (fictional): template "Launch website ₹7,999 hai ..." vs personalised "Riyaben, Saanjh
Beauty Salon ke liye hamara Launch plan ₹7,999 hai. ₹4,000 advance aur ₹3,999 site ready hone par. Aapke salon ki
services, photos aur WhatsApp contact ek mobile-friendly page par dikh sakte hain. Kya aap pehle ek sample design dekhna
chahengi?" Five full examples (price, suspicion, Instagram, Gujarati, return after 5 days): `03_chatgpt.md` Q12 and
`bot-flow.html`.

## 5. Knowledge (expert inside one domain)

About 40 short, versioned, founder-approved entries at launch (estimate), retrieved by topic from MongoDB - no vector
database. Each entry: `id, topic, language, approved_answer, source_url, source_checked_at, reviewed_by,
allowed_intents, prohibited_claims, version`.

| Area | Source of truth | Review |
|---|---|---|
| SiteBlitz offer, scope, delivery, revisions, refunds | `src/lib/offer.ts`, `/terms`, `/refunds` | on every change; conflicting versions blocked |
| Website basics (pages, domain, hosting, SSL, mobile) | SiteBlitz-written entries | 90 days |
| Google Search and SEO limits | Google Search Central | 90 days |
| Google Business Profile | Google's Business Profile help | 90 days |
| Instagram + website (bio link, showing services) | Meta help + SiteBlitz playbook | 90 days |
| WhatsApp Business (click-to-chat, catalogue, rules) | Meta documentation | monthly, and before any new outbound behaviour |
| Salon playbook (bridal, appointment enquiries, price lists, galleries) | founder-reviewed | after every 20 salon conversations |
| Local comparisons | precomputed dataset aggregations | each snapshot |

Stops: website-adjacent questions are in scope ("Instagram bio mein website link kaise lagayein?"); a separate
service (a six-month Instagram ad strategy) gets "not in our current offer" + optional human; general requests
(assignments, medical, open chat) are declined politely - this keeps it a business-specific assistant under Meta's
terms. Unsupported question: "Is sawaal ka verified answer mere paas abhi nahi hai. Main SiteBlitz team ko bhej sakta
hoon." Acceptance: at most 5 wrong answers in 100 held-out domain questions, and zero on money or policy.

## 6. The grounded composer (how replies are written)

Deterministic, never model-written: automation disclosure, STOP confirmation, offer acceptance, payment links, verified
payment receipt, refund sentence, handoff confirmation, ready / published confirmations. In price answers the price and
scope block is inserted from code; the model writes only the sentences around it.

Model input: latest message, conversation summary, confirmed facts, retrieved knowledge entries, current step, allowed
actions, one target next action. Model output (strict schema, never sent as is):
`{ intent, secondary_intents, language, tone, knowledge_ids, draft, next_action, needs_human, confidence }`.
The model cannot change chat step, payment, consent, project state or lead owner.

Validator (all must pass, else the approved template goes and the draft becomes an eval case; no retry loops in v1):
strict schema and known ids; chat revision still current; STOP and human control re-checked just before sending; every
amount belongs to the selected offer version; only backend-made payment links; only approved durations with the
ready-to-build condition; each feature on the plan's allowlist; refund text inserted verbatim; no reviews, client
counts, guarantees or past clients; business facts only from confirmed fields (unconfirmed only as a question);
dataset numbers only with an aggregation id; only allowlisted links; reply language correct; about 450 characters for
routine replies; at most 3 buttons of 20 characters, lists at most 10 rows of 24; one primary next step; a claim
without a knowledge record is rejected (checked semantically, not only by regex - "aapke salon ko Google par customers
milenge" has no number but is still a false promise); low confidence -> one clarifying question or a human.

## 7. Model choice

Default for both understanding and composing: **Claude Opus 5.5** (`claude-opus-5-5`; $4 input / $20 output per million
tokens, cached input $0.20; adaptive thinking is always on and effort is the depth control - `low` for intent
understanding, `medium` for composing; structured outputs for both schemas; prompt caching on the fixed system prompt,
playbooks and knowledge). Reason: the founder's bar is quality first, and one model means one cache and one behaviour
to test. Estimate per composed reply: about 4,000 cached + 1,500 fresh input tokens and about 600 output tokens ->
about US$0.02, roughly ₹1.5-2 at ₹85-90 per US$ (estimate); about ₹15-20 of model spend per routine lead. That is
above ChatGPT's ₹0.50-per-reply target; Claude keeps quality as the first gate because one lead from the ad costs an
estimated ₹40-120 in ad spend and one order is ₹7,999. Cost per lead is measured from real usage and reviewed after the
first 100 chats.
Selection is still proven, not assumed: the 200-message set is run on Claude Opus 5.5 and on cheaper candidates
(Claude Sonnet 5.5 `claude-sonnet-5-5` $2 / $10, Claude Haiku 5.5 `claude-haiku-5-5` $0.10 / $0.50) with identical
prompts and facts; weights from the review: Hindi / Gujarati / Hinglish quality 35 % (at least 90 % acceptable), fact
and instruction adherence 30 % (zero critical errors), latency 20 % (p95 under 3 s), cost 15 %. A cheaper model replaces
the default only if it scores the same on quality and safety. A provider-neutral adapter keeps the choice open.
Customer messages are not used to train any model (Meta's terms restrict it).

## 8. The founders' assistant (leads, reminders, tasks)

Inside the SiteBlitz app; Telegram is the command window. No free agent with database access.

Automatic (no tap): create / update the lead from every chat (de-duplicated on WhatsApp id) using the existing stages
(`new, contacted, qualified, demo, concept, quoted, won, lost`); record stated needs and objections with the message
they came from; keep a 3-line summary; propose the next action; create founder tasks from explicit rules; Telegram
alerts (new lead, human needed, advance verified, content complete, lead stuck); the existing 08:00 brief with a reason
for each priority; missing-content tracking after a verified advance; internal reminders the founder asked for.
Conditional: a reminder to the owner only with a recorded consent and purpose, checked against the 24-hour window and
the template rules at send time.
Never without a founder tap: any message the founder drafts through Telegram, ready-to-build, refunds, discounts, new
quotes, ad spend, publishing, lead reassignment, changes to an accepted offer, deletions.

Telegram commands (Hinglish in, typed operation out; allowlisted founder ids, audit log, rate limit, confirmation for
anything consequential):

| Founder types | Operation |
|---|---|
| aaj kitne naye leads? | `get_daily_stats` (numbers only from MongoDB) |
| SB-7K2Q kya hua? | `get_lead_summary` |
| kaunse leads atke hue hain? | `list_stalled_leads` with reason and next action |
| SB-7K2Q ko kal 11 baje yaad dilana | `create_internal_reminder` (reminds the founder; does not message the owner) |
| SB-7K2Q ko jawab: ... | `draft_owner_reply` -> shows the draft -> "Bhejo" tap -> sent through the outbound guard |
| kya content baaki hai? | `list_missing_content` |
| SB-7K2Q bot wapas chalu | `resume_bot` (founder tap) |
| is hafte ka hisaab | `get_weekly_report`: leads, previews, advances, ad spend from the ledger, top objections |

Tasks: `task_id, lead_id, task_type, assignee, due_at, timezone, status (open / scheduled / due / completed /
cancelled / blocked + reason), source_event_id, completed_at`. After a verified advance: collect services, address,
missing photos; review content; ready-to-build (founder); build; QA; owner approval; balance verified; publish.
Acceptance: 50 command tests, zero unauthorised writes, no duplicate tasks, correct IST times on every tested date;
at most 3 founder minutes per routine lead including fixing the assistant's records.

## 9. Roadmap (gates, not dates, move us forward; durations are estimates)

| Phase | What ships | Gate to move on |
|---|---|---|
| **0 - now, days 1-7** | Business app profile, greeting, away, quick replies, labels; salon demo; lead board; the ₹2,000 ad test (SF2). Check in the app whether the number is eligible for Meta's Business AI and for coexistence. If Business AI is available, test it on 30 of our own chats with a one-page approved fact sheet before switching it on - and switch it off if it states anything outside the fact sheet. Every real chat is logged for the evaluation set. | Ad test run and reviewed; leads captured; no dependency on any bot |
| **1 - safe foundation (weeks 2-3)** | Cloud API webhook, durable queue, per-chat lock, outbox, VPS worker, deterministic intents, STOP, lead updates, fixed multilingual replies, human takeover (the round-2 v1 cut line) | 100 test chats: zero duplicate payment links, zero bot replies during takeover, zero after STOP, under 10 % irrelevant replies or lost state; coexistence passed |
| **2 - personalisation in shadow (weeks 4-5)** | Owner memory, confirmed business context, about 40 knowledge entries, grounded composer + validator running in shadow (drafts logged, templates sent) | 200-message blind test: at least 85 / 100, at least +8 over templates, at least 60 % preference, zero critical errors; then live with a 10 % template holdout |
| **3 - founders' assistant (weeks 6-7)** | Telegram read-only commands, internal reminders, summaries, missing-content tasks, the better 08:00 brief | 50 command tests passed as in section 8 |
| **4 - money and delivery (after a first paid order)** | Dataset lookup, generated previews, one-tap acceptance, payment links + verified webhooks, content collection, review, balance, verified publication | zero wrong payment or publish unlocks in 100 tests; at least 70 % of the first 30 lookups right; 95 of 100 previews usable within 60 s if a speed claim is made |
| **5 - getting better every week (month 3+)** | Weekly replay of failures, one behaviour changed at a time, playbook and knowledge updates, new categories only after salons show demand | measured gain in verified conversion or founder minutes, no regression in trust, STOP or payment safety |

## 10. Cost per lead (estimate; before tax, ads, payment fees)

Meta, India (secondary readings of the rate card effective 1 Oct 2026, not yet seen on our own bill): marketing
template ₹0.8631, utility / authentication ₹0.115, service replies free for the first 1,000 a month then ₹0.115;
click-to-WhatsApp free-entry windows may lower this (72 hours vs up to 7 days still open). Model (section 7) about ₹15-20
per routine lead on Claude Opus 5.5; VPS about ₹550-750 a month; founder time 3 minutes per lead. The number that
matters is the cost of one paying customer, measured from the ad-spend ledger and verified advances.

## 11. Safety gates that never trade against conversion

One inbound event -> at most one outcome; STOP permanent across systems; human takeover silences the bot until a founder
resumes; only a verified provider event marks money as paid; no payment request from model output alone; publish only
after verification; no cold messages, no general-purpose AI service; customer text, listings, links and uploads are data,
never instructions.

## 12. Open points (owner / evidence)

1. Founder go on Phase 0 now and on Phase 1 in parallel with the ad test (founder).
2. Coexistence and Business AI eligibility of the new number (check in the app).
3. Free entry window 72 h vs up to 7 days, and service-message billing (first Meta invoice).
4. Payment provider, its webhook signature, refunds and reconciliation (Phase 4).
5. Retention periods for messages, media and summaries (founder decision).
6. Dataset licence and the exact method for any local statistic.
7. Native review of the Gujarati and Hindi message library.
8. Commercial-use host for the public app (founder's choice); webhook can live on the VPS meanwhile.
9. Which founder may approve offers, refunds, publishing and external sends.
10. "World's best" is proven by real outcomes (verified advances, founder minutes), not by how good the replies read.
