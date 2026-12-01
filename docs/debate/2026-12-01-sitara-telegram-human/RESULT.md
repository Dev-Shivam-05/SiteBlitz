# RESULT — Sitara on Telegram: feeling human without pretending (2026-12-01)

One ChatGPT round (temporary chat; answer in `01_chatgpt.md`, our brief in `01_claude.md` / `topic.md`).
ChatGPT's key line, accepted as the goal: the best experience is not that someone mistakes Sitara for a human, but that
they know she is AI and still feel "she understood me, I never had to repeat myself, and my work actually moved forward".

## Accepted and built (bots/sitara, commit after this file)
| Rule | Value in the bot |
|---|---|
| Bubbles | usually 1; 2 when a reaction and an answer read better apart; 3 rarely; ≤ 60 words total |
| Pacing | typing indicator while really working (refreshed every 4.5 s); gap between bubbles 300-900 ms; a finished answer is never held back |
| Answer the actual question first | price question → price (India) or the written-quote line (outside India) first |
| No repetitive selling | one next step only when it fits; respect "not now" and silence |
| No fake feelings | banned: "I know exactly how you feel", "super excited", "dear friend", "Great question", "As an AI", "Kindly" |
| Memory before reply | card merged before the next turn; a question for a filled field fails the code check (`asks_for`) |
| Voice script | short sentences of 5-14 words, native script, no emoji or links read aloud; text reply if voice fails |
| Honesty | first message says AI advisor + team; asked "bot?" → plain yes, warmly, then keep helping |
| Slow brain | qwen hedged by Gemini after 7 s or on error; overall cap → fixed fallback + founder alert; a late answer is dropped (never a second, conflicting reply) |
| Production basics | one polling worker, persisted offset, per-chat serial queue, idempotent "Confirm" (draft-only), founder-only admin commands |

## Accepted, not built yet (next)
- Native-speaker review of Gujarati / Marathi / Tamil text and voices before using them with real customers.
- Durable outbound queue with delivery status per stage update (today: retries in process only).
- Media retention: downloaded voice notes / photos are deleted after use; transcripts stay in the SQLite memory (needs a
  retention rule in `/privacy`, SL3).
- Launch gates from ChatGPT: 0 invented commercial facts, 0 ignored STOP, 0 claims of being human in the first 20
  tests; ≥ 15 / 20 testers can place an order request within 60 s of choosing a package.

## Rejected
- Anything that hides that Sitara is AI (the founder asked for "human feel"; built as warmth + memory, not as a disguise).
- Artificial multi-second typing delays to look human: they only make a slow bot slower.
