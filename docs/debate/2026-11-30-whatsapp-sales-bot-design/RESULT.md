# Review - SiteBlitz WhatsApp sales assistant - 2026-11-30 - 3 rounds - prompt: siteblitz-whatsapp-sales-bot

Prompt: `~/.claude-os/prompts/debate/siteblitz-whatsapp-sales-bot.md` (new, written from the founder's words of
2026-11-30 and saved to the library). Round 1 context: `topic.md`, `claude-position.md` (facts from `src/lib/offer.ts`,
`src/lib/leadops.ts`, `src/lib/models.ts`, `/refunds`, and the founder's n8n project read by a subagent) and the
2026-11-28 funnel `RESULT.md`; 17,175 bytes, nothing truncated. Not sent: `CLAUDE.md`, `docs/PHASES.md` (developer
rules; the relevant state is in `claude-position.md`), `offer.ts` itself (its facts are in the position file).
Round 3 ran in a new temporary chat because the first chat broke (ChatGPT error `WritingBlockInvalidConversationError`);
it carried the prompt, the round-3 questions and `bot-spec.md` (16,822 bytes, not truncated). No secrets, no dataset
business names, no phone numbers were sent. Stop reason: every point is agreed or decided with a reason; what remains
needs a real test, an account check or a founder decision.

The founder raised the bar mid-review (2026-11-30): "world's best", more personalised than ChatGPT or Claude, and it
must also run leads, reminders and tasks. Round 3 answers that.

Outputs: `assistant-plan.md` (the detailed plan), `bot-spec.md` (every message, state and rule), `bot-flow.html` (the
visual for the founder, Roman Hindi), `claude-research-r3.md` (Claude's own check of the best-in-class claims).
Nothing was built, sent, bought or deployed by this review. The only code change of the session is the new business
number on the website (`src/lib/site.ts`, commit 45edb83), made on the founder's direct request.

## Decision table

| # | Point | Proposed by | Evidence (file / round) | Claude's verdict | Status |
|---|---|---|---|---|---|
| 1 | Business-specific sales assistant only; owner writes first; general AI requests declined | Claude R1, ChatGPT R1-R3 | Meta to TechCrunch 18 Oct 2025 (15 Jan 2026 terms target AI providers, not business bots); `03_chatgpt.md` Q11 | agreed | closed |
| 2 | First reply answers what was actually written; disclosure "automated assistant"; no speed promise; Roman Hindi default; site's own location words ("South Gujarat"), not a town | ChatGPT R1, Claude R2 | `src/lib/site.ts` FAQ; `01_chatgpt.md` s1; `02_chatgpt.md` | agreed | closed |
| 3 | Dataset match is a candidate, never ownership; ranked match, shortlist max 10, miss never blocks a preview; never "aapki website nahi hai" | Claude R1, ChatGPT R1 | `claude-position.md` A (missing field) | agreed | closed |
| 4 | Preview: screenshot first, link second, no sample prices or reviews, noindex, 30 days | Claude R1, ChatGPT R1 | `/s/{slug}` pages exist | agreed | closed |
| 5 | Interrupt-and-resume; STOP before any model call; whole-phrase STOP ("website band hai" is not an opt-out); reminders only after explicit consent | ChatGPT R1-R2 | `01_chatgpt.md` s4; `02_chatgpt.md` Q8 | agreed | closed |
| 6 | First price answer is Launch only (₹7,999), Business on a "3 page plan" button | Claude R2 | ad says "starting ₹7,999"; ChatGPT accepted R2 | agreed | closed |
| 7 | One-tap acceptance message with the acceptance sentence; full acceptance record; zero paid orders without it | Claude R2, ChatGPT R2 | `02_chatgpt.md` s5 | agreed | closed |
| 8 | Paid only from a verified provider event; separate chat / payment / project / human-control states; founder taps ready-to-build; no photo minimum; STOP keeps a paid project | ChatGPT R1 | `01_chatgpt.md` s5 | agreed | closed |
| 9 | Human takeover silences the bot until the founder resumes; 24 h only raises an internal alert; short Telegram alert with `SB-XXXX` ref | ChatGPT R1, Claude R2 | `src/lib/ref.ts` | agreed | closed |
| 10 | Webhook in the SiteBlitz app with signature check and durable write before 200; MongoDB queue + outbox; one small VPS worker (about ₹550-750 a month, estimate); n8n reference only | Claude R1, ChatGPT R1-R2 | n8n project analysis (no signature check, no STOP suppression); DigitalOcean price page per ChatGPT | agreed; Claude adds: the webhook may live on the VPS until the founder picks a commercial host | closed |
| 11 | v1 cut line if the founder says "build now": rules + intent classifier for steps 1 and 4; no lookup, previews, payments, model-written replies | ChatGPT R2 | `02_chatgpt.md` Q8 | agreed | closed - needs founder go |
| 12 | Day-1 Business app greeting, away message, business hours, quick replies (exact texts in `bot-spec.md`) | ChatGPT R2, Claude | WhatsApp Help Center per ChatGPT (greeting fires for new or 14-day-inactive customers) | agreed | closed - founder sets up |
| 13 | The ₹2,000 ad test never waits for any bot; if coexistence fails the test runs on the app | ChatGPT R1-R3 | D20 | agreed | closed |
| 14 | Grounded composer: model writes the wording around code-inserted facts; strict output schema; validator (semantic as well as regex) with template fallback; deterministic list for money, consent, STOP, refund, handoff, publish | Claude R3, modified by ChatGPT R3 | `03_chatgpt.md` Q14 | agreed | closed |
| 15 | Personal memory with provenance; never infer sensitive traits; local statistics only from a precomputed aggregation with its denominator | ChatGPT R3 | `03_chatgpt.md` Q12; site research rule in CLAUDE.md | agreed | closed |
| 16 | About 40 curated, versioned knowledge entries in MongoDB (no vector DB) with review intervals; out-of-scope requests declined | ChatGPT R3 | `03_chatgpt.md` Q13 | agreed | closed |
| 17 | Model: ChatGPT proposed a small cheap model capped at ₹0.50 per reply | ChatGPT R3 | `03_chatgpt.md` Q14 E | **modified** - default Claude Opus 5.5 for quality (founder's bar), about ₹1.5-2 per reply (estimate); cheaper models replace it only if they tie on the 200-message benchmark | closed - Claude's call, founder can overrule |
| 18 | Evaluation: 200-message set, two founders blind-score, rubric 100, gates 85 / +8 / 60 %, shadow mode, 10 % template holdout | ChatGPT R3 | `03_chatgpt.md` Q14 F | agreed; Claude adds a "better than a general assistant" blind test (at least 70 % preference on 50 real messages) | closed |
| 19 | Founders' assistant in the app with Telegram commands mapped to typed operations; automatic vs never-without-tap lists; tasks and reminders; owner reminders only with consent | Claude R3, ChatGPT R3 | `03_chatgpt.md` Q15; existing lead board, alerts, 08:00 brief | agreed | closed |
| 20 | Roadmap phases 0-5 with gates (`assistant-plan.md` s9) | ChatGPT R3 | `03_chatgpt.md` Q16 | agreed | closed - needs founder go |
| 21 | Meta Business AI in the WhatsApp Business app (India, 7 May 2026) as a no-code Day-0 option if the number is eligible, tested on 30 of our own chats first | Claude (own research) | about.fb.com 2026-05; TechCrunch 3 Jun 2026; eligibility criteria not published | Claude's addition, not reviewed by ChatGPT | open - eligibility check in the app |
| 22 | India pricing: marketing ₹0.8631, utility ₹0.115, service free for 1,000 a month then ₹0.115 (from 1 Oct 2026) | ChatGPT R1, R3 | secondary rate-card readings; Claude's search found the same figures | kept as reported, not seen on a bill | open - first invoice |
| 23 | Click-to-WhatsApp free entry window: 72 hours or up to 7 days | ChatGPT R1, Claude | vendor docs (Twilio 2026, Braze) say 72 h; the 2026-11-28 reading said up to 7 days | budget at 72 h | open |
| 24 | Coexistence (app + API on the new number): India supported per provider docs, eligibility per number; new low-activity accounts may not qualify at once | ChatGPT R1-R2, Claude | 8x8 docs; vendor guides | agreed | open - onboarding check |

## Recommended next steps (not started - waiting for your go)

1. **Phase 0 now (founder, no code):** set up the Business app with the texts in `bot-spec.md`; check Business AI and
   coexistence eligibility in the app; then SF2 test preparation and the ₹2,000 ad test.
2. **Phase 1 in parallel (Claude, one session per unit):** Cloud API foundation with the v1 cut line, only if the number
   passes coexistence onboarding; the ad test does not wait for it.
3. **Phase 2-3:** personalisation in shadow mode and the founders' Telegram assistant, each behind its gate.
4. **Phase 4 after a first paid order:** lookup, previews, payments, delivery workflow.

## Points still open

Coexistence and Business AI eligibility of the new number; free-entry window and service-message billing; payment
provider; retention periods; dataset licence and statistic method; native Gujarati / Hindi review; commercial host for
the public app; which founder approves money, publishing and external sends; whether any owner pays the ₹4,000 advance.
