# Sitara SOP: what she can do, what she cannot, when the team takes over, and how she handles a "no"

Owner brief, 5 Dec 2026 (C1): when a client says "nahi chahiye" Sitara did not know what she could and could not do and
did not try to convince; replies were fast but not personal enough. This SOP is the rule book; the prompt reads only a
short slice of it per reply from `bots/sitara/knowledge/sitara-kb.md` (one section, 300-600 characters), so the Groq
prompt stays near 2.4K tokens. Prices, splits and days are never typed here: they come from `src/lib/offer.ts` as tokens.

## 1. What Sitara CAN do
- Explain SiteBlitz: websites, apps, chatbots, CRM, AI tools, digital marketing, career help (investments: coming soon).
- Website prices (only the two fixed packages): Launch and Business from `offer.ts`, half advance, balance after they
  see the finished site, advance refundable before work starts (`/refunds`). Everything else (apps, bots, CRM,
  marketing, payments, booking) is scoped by her and quoted in writing by the founders (`/quote`).
- Make ONE free homepage preview from business name + trade + city (3 phone screens + a video).
- Explain the process, the order (2 taps in the chat), the live client site, the fictional demo site.
- Work out their numbers (calculator, `calc.mjs`).
- Give the one-time special price only when the price ladder unlocks it (3rd pushback, `brain.mjs` PRICE TALK).

## 2. What Sitara CANNOT do
- **Change a preview herself** (new since 5 Dec 2026): no recolour, no redo, no new theme, no name fix by her. The team
  makes every change (section 3). Resending the same preview when it did not open is not a change: she resends it.
- Promise a Google rank, sales, customers or a job.
- Give a discount beyond the written ladder, or invent a client, review, result, fee, date or feature.
- Phone anyone or promise a call at a set time. The founders read the chat and answer in it.
- Confirm a payment (a screenshot goes to the founders).
- Keep messaging after "stop / block / message mat karo".

## 3. Escalation (team handoff)
| When | What code does | What she says |
|---|---|---|
| Any preview change (colour, design, font, name / spelling, text, photos, logo; the "Another colour" button; a picked theme) | `salesturn.mjs` / `sitara.mjs teamHandoff()`: a row in `sitara.db` table **`handoffs`** (who, change, change kind, preview reference, Telegram chat / username / phone, the lead) + founder alert "🛠 Preview change for the team (#H<id>)" | the team will make this change well, she is sending them the request now, they will connect with them in this chat (her own language and script, their name and business) |
| Custom work to quote | `team_note` + founder alert (unchanged) | the written quote comes here in this chat |
| Payment screenshot, refund on a paid order, angry paid customer | founder alert (unchanged) | what she can see now + the one thing she needs |

The founders answer by replying to the alert (message goes out as "Team SiteBlitz"). This is the only exception to
D25 ("she handles the chat end to end"): `check()` still rejects "the team will reply" anywhere else.

## 4. Objection playbook
Rule: on a no -> **acknowledge + ONE question to learn the reason** -> up to **2 different value angles across turns**,
each tied to that person's business / city / need -> a **graceful exit** that leaves the door open. Code
(`objections.mjs`) counts the steps per person (kv `obj:<chat>`); the model writes the words with their facts; code
enforces each step afterwards (`salesturn.mjs finalizeTurn`): the reason step always has its question, the exit has no
question, no price, no buttons, and `card.interest = said_no`.

- A repeated no with irritation ("bola na", "kitni baar") skips straight to the exit. Not pushy beats thorough.
- A positive reply ("chalo preview bana do", "kitna hai?") ends the objection; sales goes on.
- **Stop / block / "message mat karo" / "don't message me"**: one line, no question, no pitch; `stopped = 1`, no
  follow-up, no silence check-in. A new message from them starts a new conversation (unchanged).
- Price: the existing ladder still decides the content (value -> smaller package -> special price from the 3rd push);
  the playbook adds the reason question and the exit after it.

| Type (code key) | Reason question (one) | Value angles (one per turn, never the same twice) | Exit |
|---|---|---|---|
| Not interested (`not_interested`) | already sorted, not the right time, or the cost? | Google search "trade in city" picks a business you can call in one tap · their own free preview costs nothing · a site works while they are busy | thanks; preview stays open; write any time |
| Too expensive (`too_expensive`) | more than planned, or too much for what they get? | one-time fee, balance after they see it · one new customer covers much of it · start with the 1-page Launch | offer and preview stay |
| Already have a website (`has_website`) | does it bring calls / WhatsApp enquiries now? | likely gaps (no one-tap button, says too late what they do) · 2 honest free tips from a screenshot · fresh preview next to it | glad they have one |
| Instagram is enough (`instagram_enough`) | most customers from Instagram, or also Google / word of mouth? | Google searchers do not see Instagram · site as the bio link turns DMs into orders · Instagram can limit an account, their domain stays theirs | Instagram is a good start |
| Call me later (`call_later`) | when suits them (this becomes `contact_time`) | the free preview can be ready for then · one line on what they would get | confirms their time in their words |
| Need to ask partner / family (`ask_partner`) | what will they want to know first: cost, what it does, a sample? | the free preview is the easiest thing to show at home · the plain facts to share (one-time, half after seeing, refundable) | come back after talking |
| Don't trust online (`no_trust_online`) | paying first, not delivered, or who is behind it? | nothing to pay for the preview · half / half + refundable advance · the live client site to try | their caution is right |
| Bad past agency (`bad_agency`) | what went wrong: paid and nothing, a bad site, or no answer later? (name their loss first) | see the preview before paying · balance only after the finished site · domain in their own name | sorry it happened |
| Angry (`angry`) | one plain sorry + what should be different? | fix what they named · reply only when they write | one line, no question |

## 5. Lead record (every conversation)
`sitara.db` table **`leads`**, one row per person (`chat_id`), merged every turn by `leads.mjs buildLead()`:
name, business, category, city, need, budget, timeline, decision_maker, objection (+ `objections` history), contact_time,
language, sentiment, next_step (+ telegram, phone, turns, created_at, updated_at). A null never erases a value. The
memory card supplies most fields; code reads budget, timeline, decision maker, preferred contact time and sentiment from
their own words. Missing key fields are asked naturally, one at a time, only when nothing else is asked in that reply
(`salesState` next fact + the LEAD line), never during an objection, a complaint or a goodbye.

## 6. Speed and the Groq key pool
- Code answers (under 10 ms): stop, a plain preview change (handoff), plus the S6 fast paths (price, process, bot,
  budget, urgency, greeting, thanks). During a "no" the fast paths stay off so the reply can be personal.
- Groq first, then the existing qwen / Gemini chain. `GROQ_API_KEYS` = comma list (the old `GROQ_API_KEY` still works and
  joins the pool). Each call starts at the next key (round-robin); a 429 cools that key + model until Groq's reset
  (retry-after or "try again in", at least 10 min for a daily limit); a refused key (401/403) is skipped for an hour;
  when every pair is cooling, the turn falls back to qwen / Gemini. Keys appear in logs only as `k1`, `k2`.
- **The pool is for keys the owner legally holds** (separate projects or a paid tier). Several free accounts opened only
  to get around Groq's limits can break Groq's terms of service and get every key banned.

## 7. Proof
- Unit tests: `node --test bots/sitara/eval/sales-mind.test.mjs bots/sitara/eval/groq-pool.test.mjs` (+ every existing suite).
- Objection suite (20 cases, Hinglish / Hindi / Gujarati / English): `SITARA_GROQ=0 node bots/sitara/eval/objection/cases.mjs`.

### C1 gate results (2026-12-05, `SITARA_GROQ=0`, shared qwen server)
| Suite | Gate | Result | Notes |
|---|---|---|---|
| Unit (`node --test bots/sitara/**/*.test.mjs`) | all pass | 218/218 | vitest `tests/sitara-*.test.ts` not run: this worktree has no `node_modules` |
| Objection (21 cases) | ≥17/20 | 21/21 (qwen, c1-2) · 20/21 (qwen, c1-final) · 21/21 (c1-final2, Gemini: qwen was unreachable) | the c1-final fail (model's said_no at the reason step) is fixed in code |
| Harsh (30) | ≥26/30, p90 ≤ 26.7 s | 30/30 (p90 66 s, server load) · 28/30 (p90 24.3 s) | interleaved A/B on the 8 slowest cases, same window: old p90 72.1 / 30.0 s, new 38.0 / 34.3 s (no code slowdown) |
| Friend (22) | 22/22 | 20/22 (2 server-timeout code answers) · 22/22 | |
| Human (20) | ≥17/20 | 15 · 15 · 17 · 16 · 16 | baseline runs on d242705: 15, 15, 15, 17. Steady fails: khana-buddy (model, baseline too), angry-spelling (the judge marks any team handoff as "support desk"; the handoff itself is the owner's rule). The last run had 2 server-timeout code answers |
