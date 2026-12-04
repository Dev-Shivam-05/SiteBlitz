# Sitara speed round 2 (S6, 2026-12-05) - branch feat/sitara-speed2

Goal (Director): >= 80 % of the last 20 live replies within 10 s; gate friend >= 21/22, harsh >= 25/30, human >= 16/20,
harsh p90 <= 10 s, Groq inside its free limits. brain.mjs is NOT edited: its hooks are `docs/speed2/brain-hooks.diff`.

## What answers each kind of turn

| Turn | Answered by | Time | Harsh cases |
|---|---|---|---|
| Plain texts sent within ~1.3 s of each other (3 s cap) | merged into ONE turn (queue.mjs, F1) | +1.3 s wait, minus the 2nd/3rd reply | unit tests (queue.test.mjs) |
| Price question (Roman Hindi, Hindi, Gujarati, English) | code (fastpath.mjs): both prices, exact {LAUNCH_ADVANCE} + {LAUNCH_BALANCE}, free preview, package card | < 10 ms | hinglish-typos, gujarati-script, price-first-english |
| "Aage ka process" after a preview (F5) | code: 4 steps + refund line + order buttons | < 10 ms | next-process |
| "Bot ho?", "insaan se baat karni hai" | code: AI advisor, no handover promise | < 10 ms | are-you-bot, wants-human |
| "Preview bana do" (name + trade + city known), "preview dobara bhejo" | code: make_preview / remake_preview | < 10 ms | no-pack-trade, preview-again |
| Budget below the price (F15) | code: never accepted, Launch price + split, free preview; counted as a pushback | < 10 ms | budget-2000 |
| "Kal tak chahiye" | code: honest {LAUNCH_DAYS} working days, free preview today | < 10 ms | urgent-tomorrow |
| Sexual / abusive spam | code: one line, no pitch | < 10 ms | abuse |
| Thanks / bye, 👍 after a preview, a plain hello | code: one short line | < 10 ms | thanks-close, emoji-only |
| Everything else (complaints, design changes, comparisons, trust, apps, SEO, domain, voice notes, photos, orders...) | AI: Groq first (gpt-oss-120b -> qwen3.8-27b -> gpt-oss-20b, compact prompt), then the current qwen / Gemini path | see the table below | the other 17 |

Fast paths never fire on: a link, a photo, a voice note, voice notes switched on, an order in progress, an event, two
questions in one message, more than 22 words, an angry message, a price ask with a second subject (days, domain, design),
the 3rd price pushback (the special price stays the model's), a foreign card for budget / urgency / process.

## Latency before / after

(filled from the eval runs below)
