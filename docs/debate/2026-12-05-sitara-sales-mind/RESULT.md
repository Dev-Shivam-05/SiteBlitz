# Review - Sitara sales mind - 2026-12-05 - 5 rounds (+2b) - prompt: system.md (consultative sales coach)

Order: Director (chat S1). Owner's words: every chat steered to the person's business and needs, small talk fine but it
turns to work; she understands people deeply and moves them to a SiteBlitz package without pushing; a proper
self-introduction; an extraordinary, human-like salesperson.
Round 5 ran in a new temporary chat (the browser was closed by something else between rounds 4 and 5; the round-5
message carried the full system prompt and context, so nothing was lost).

| # | Point | Proposed by | Evidence | Verdict | Status |
|---|---|---|---|---|---|
| 1 | One `move` per reply (connect / answer / bridge / discover / advise / preview / scope / recommend / close / rest) instead of 6 decision fields | ChatGPT r1 | brain.mjs SCHEMA `move`, MOVES | agreed | built 1011a9c |
| 2 | Code-owned sales stage + known facts + next fact in the CHAT STATE | ChatGPT r1, Claude | sales.mjs `salesState()` | agreed | built 1011a9c, hardened e8b7a3d / 826ef7c / 5999893 |
| 3 | Bridge from small talk on the 2nd social message, through their own words, no price/package/preview | ChatGPT r1 | sales.mjs pivot; prompt SALES MIND | agreed | built |
| 4 | One bridge per small-talk run; an ignored bridge is not repeated | ChatGPT r1-r3 | sales.mjs `bridged` | agreed | built |
| 5 | Introduction: Sitara, SiteBlitz's AI advisor, 2 bubbles 25-45 words, at most two fitting services, at most one question, none if irritated; a hello/wave is not an intro | ChatGPT r2, owner's live chat | sales.mjs INTRO line, prompt INTRODUCTION, check() lets AI through on an intro, code fallback "intro" | agreed | built e3859da, 6a9495a |
| 6 | Identity answers by tone; hostile "get me a human": nobody else replies here, founders read the chat, never promise a call or transfer | ChatGPT r2 | knowledge/objections.md | agreed | built e8b7a3d |
| 7 | Say "AI advisor" at first contact | ChatGPT r2, r5 | owner rule 2026-12-03 says never AI unprompted | open | OWNER DECIDES |
| 8 | Redesign the AI guard to reject only human claims | ChatGPT r2 | same owner rule | rejected | - |
| 9 | Let a price objection end the chat | ChatGPT r1 | owner rule 2026-12-03 (value -> smaller -> special from 3rd push) | rejected | - |
| 10 | Remove the 3-minute silence check-in / new wording | ChatGPT r1, r5 | owner asked for it; once per conversation | open | OWNER DECIDES |
| 11 | Preview only on request vs as soon as name + trade are known | ChatGPT r4, r5 | sales SOP (owner's funnel) | open | OWNER DECIDES |
| 12 | Stages from evidence only: sent vs followed up, recent price talk, ordering from their own go-ahead (persists through the order flow), custom quote = deciding, latest refusal wins, a no can be reopened by their own request | ChatGPT r2-r5 (14 bugs) | sales.mjs + sales.test.mjs (21 tests) | agreed | built |
| 13 | Goal is an outcome, not the product; a price objection is not business pain; whitespace is empty | ChatGPT r3 | sales.mjs facts | agreed | built 826ef7c |
| 14 | Shorter STATE line; an intro or bridge replaces the ordinary "ask next" | ChatGPT r3 | sales.mjs line | agreed | built 826ef7c |
| 15 | After a put-off ("abhi website nahi chahiye"): no unasked bridge, no discovery question | ChatGPT r3, r5 | sales.mjs `deferred` | agreed | built 826ef7c, 5999893 |
| 16 | Targeted prompt cuts: stale references, "try later", compulsory intro question, "team ko confirm karwa deti hoon", "handle everything", duplicates; added "STATE is advice", "say only what really happened", "never run down a working alternative", "free option only after knowing them" | ChatGPT r4 | brain.mjs SYSTEM | agreed | built ba4a448 |
| 17 | Replace the whole sales block with a 430-word version | ChatGPT r4 | gates tuned on the current prompt; speed chat cuts the same prompt | rejected for tonight | saved as proposed-sales-prompt-430w.md for the prompt-cut work |
| 18 | Code fallback: keep a business name given in passing, answer "preview bana do" with the preview, a plain hi gets hi, never quote a statement back as a question | ChatGPT r4 (transcripts) | brain.mjs lastResort, factsFromText | agreed | built 097cef5, ba4a448 |
| 19 | Roman Gujarati answered in Hindi | sales eval | brain.mjs chatState line | agreed | built 70ba0c2, 233671c (still fails in eval: qwen's Roman Gujarati is weak) |
| 20 | AI guard missed Devanagari "AI एडवाइजर" | human eval | brain.mjs check() | agreed | built 6a9495a |
| 21 | Same personality across qwen / Gemini rescue / code fallback (the rescue answered a Roman Hindi student in English) | ChatGPT r4, r5 | transcripts | agreed | open - rescue path belongs to the speed chat (S2) |
| 22 | Code-owned pending intent ("haan" to "preview dikhaun?" vs to "order summary?") | ChatGPT r5 | - | agreed in principle | open - next phase |
| 23 | Judge rubric: honest "we don't make videos" and honest "AI" should not lose points | ChatGPT r5 | sales-cases update-my-site, human-cases bot-tease | agreed | open - changing the rubric mid-comparison would break before/after; do it before the next baseline |
| 24 | First-week live metrics (goal found in 3 turns >= 70 %, context errors <= 5 %, preview feedback in 48 h >= 40 %, qualified -> order in 7 days >= 10 %, pitches after a no = 0) | ChatGPT r5 | 05_chatgpt.md F2 | agreed as targets | open - needs a log script |

## Eval numbers (same cases, same qwen judge; see the report for the final release run)
FINAL_TABLE

## Recommended next steps (not started)
1. Owner decides points 7, 10, 11 (one line each in 05_chatgpt.md F3).
2. Rescue (Gemini) and code fallback follow the same language and sales rules as qwen (with S2).
3. Pending-intent state for bare "haan"; judge rubric fix; first-week metrics script.
4. Use proposed-sales-prompt-430w.md as the target when the prompt is cut.

## Points still open
7, 10, 11 (owner); 21, 22, 23, 24 (next phase).
