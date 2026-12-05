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
| Thanks / bye, 👍 after a preview, a plain hello, "hmm/ok" after a line with no question | code: one short line | < 10 ms | thanks-close, emoji-only, one-word |
| "Haan bolo, kya scene hai" after a preview (back after a gap) | code: picks up at the preview | < 10 ms | back-after-2-days |
| Everything else (complaints, design changes, comparisons, trust, apps, SEO, domain, voice notes, photos, orders...) | AI: Groq first (gpt-oss-120b, then qwen3.8-27b; compact prompt ~2.2K tokens), then the current qwen / Gemini path | see the table below | the other 15 |

Fast paths never fire on: a link, a photo, a voice note, voice notes switched on, an order in progress, an event, two
questions in one message, more than 22 words, an angry message, a price ask with a second subject (days, domain, design),
the 3rd price pushback (the special price stays the model's), a foreign card for budget / urgency / process.

## Latency before / after (harsh suite, 30 cases; reply time measured inside replyBounded)

| Run | Pass | p50 | p90 | Within 10 s | Answered by |
|---|---|---|---|---|---|
| Before: live brain (faff93d), qwen / Gemini | 23/30 | 5.9 s | 25.0 s | - | qwen / Gemini |
| s2 run 5, turns back to back | 24/30 | 0.7 s | 16.5 s | 27/30 | fast 14, Groq 13, qwen 3 |
| s2 run 6, back to back | 26/30 | 0.3 s | 16.9 s | 24/30 | fast 15, Groq 9, qwen 6 (5 Groq rate misses) |
| **s2 run 7, paced 8 s (a live chat's typing gap)** | **28/30** | **0.2 s** | **1.7 s** | **30/30** | fast 15, Groq 15, 0 misses |
| s2 gate harsh 1 / 2, paced, Groq's DAILY tokens used up | 26/30, 24/30 | 14.2 s / 15.7 s | 30.2 s / 29.3 s | 15/30 | fast 15, qwen 15 |

- Groq call itself: p50 0.6-1.2 s, p90 1.0-4.3 s; prompt ~2.2-2.5K tokens (cap 3.8K), output ~250 tokens.
- With Groq up, every slow turn is a turn Groq could not take. With Groq out, the model turns are as slow as before
  (qwen); the 15 code answers stay under 10 ms either way.

## Groq free limits (the real ceiling)

- Per model: 30 requests/min, 8K tokens/min, **~200K tokens/day**. One Groq turn costs ~2.5K tokens, so that is
  **~80 model turns a day per model, ~160 a day for gpt-oss-120b + qwen3.8-27b**. After that, Sitara falls back to
  the current qwen / Gemini path (same quality, old speed), and nothing breaks.
- Tonight's evals used it up: logged Groq use 199K tokens on gpt-oss-120b (78 calls) and 169K on qwen3.8-27b (65 calls),
  plus earlier unlogged runs. The gate's model turns from friend run 2 on ran on qwen (Groq answered 429 with
  retry-after up to 1,095 s).
- Back-to-back suites (one turn a second) also empty the 8K tokens/minute in 3-4 turns. A live chat refills ~133 tokens
  a second while the person types, so one live chat stays inside it (paced run 7: 0 misses). Several chats at the same
  time will spill over to qwen for some turns.
- The code never goes over a limit: a token bucket per model, synced to Groq's `x-ratelimit-remaining-tokens`; a 429
  blocks that model for its retry-after, and the turn falls back.

## Gate (2026-12-05, paced 8 s, eval brain eval/speed2/brain-s2 = brain.mjs + brain-hooks.diff)

| Check | Required | Run 1 | Run 2 | Note |
|---|---|---|---|---|
| friend | >= 21/22 | 21/22 | 22/22 | both on 351799b; run 2 mostly on qwen (Groq daily limit) |
| harsh | >= 25/30 | 26/30 | 24/30 | both on qwen for model turns; fails: seo-guarantee (checker flags "guarantee nahi"), colour-change / design-complaint (brain.mjs adds a style question), hospitality |
| human | >= 16/20 | 15/20 | 15/20; after b785bb5: 15/20 | the 3 fast-path fails (price-ask, preview-liked-next, bot-tease) are fixed in b785bb5; the 5 left are qwen turns (judge 4/5, 4/6) |
| harsh p90 | <= 10 s | 1.7 s with Groq (run 7) | 29-30 s with Groq out | depends on Groq's daily tokens |
| Groq | free limits | yes, never over | | daily tokens are the binding limit |

Gate set 3 (05:31-06:00 IST, code b785bb5, paced): **friend 22/22, harsh 26/30, human 17/20**: the quality bar passes.
Groq's daily window is rolling, not reset at UTC midnight: a 2.4K probe passed at 05:31, then Groq answered 429 again
from the first suite on, so all model turns ran on qwen (harsh p50 1.3 s, p90 31.0 s, 16/30 within 10 s; the 15 code
answers under 10 ms).

## Release candidate and what is still open

- Candidate: **b785bb5** (code) + 088e838 (docs). Quality gate passes on it; the speed gate (p90 <= 10 s) was
  shown with Groq available (run 7: p90 1.7 s, 30/30 within 10 s) on 4218e50, the same Groq path minus the prompt
  fixes since; it has to be re-run once Groq's daily tokens are back (about 24 h after tonight's evals):
  `SITARA_S2_PACE_MS=8000 SITARA_S2_LOG=<file> node eval/harsh/cases.mjs --brain eval/speed2/brain-s2` and
  `node eval/speed2/summarize.mjs <file>`.
- brain.mjs is untouched: apply with `node bots/sitara/eval/speed2/patch-brain.mjs --apply` after the Director's go.
- Owned by S1 (brain.mjs): colour-change / design-complaint still fail on qwen because the post-check adds the
  "which look do you want" question in Roman Hindi (also to English chats); seo-guarantee's checker flags the honest
  "guarantee nahi".
- Live capacity: ~160 Groq turns a day on the free key, then the old speed. More needs a paid Groq tier (owner's call).
- Never run the full suites against the live key again in one night: they use the day's Groq tokens.

## S7 brain fix round (2026-12-05 06:05-06:30 IST, all evals with SITARA_GROQ=0: no Groq tokens spent)

Fixes:
- `35772f3` brain.mjs: a preview critique now gets "a new preview is coming" plus at most ONE style question, in the
  language and script of THIS message (`codeLineLang`: Devanagari, Gujarati, English, Roman Hindi). An English message
  gets English code lines even when the card says `lang_key: hiR`. The code fallback (`lastResort`) remakes the preview
  on a critique instead of the generic "kis cheez me madad chahiye". Tests: `eval/critique.test.mjs`.
- `c228c52` harsh checker: the seo-guarantee check ignores an honest "koi guarantee nahi" / "no one can guarantee"
  (`eval/harsh/checks.mjs` `rankGuarantee`). `d318e93`: the masculine-first-person check skips a third-person subject
  ("guarantee koi nahi de sakta"); this was the second false fail on seo-guarantee. Tests: `eval/harsh/checks.test.mjs`.

Gate (code 35772f3 + checkers d318e93):

| Check | Required | Result | Output |
|---|---|---|---|
| unit tests | all pass | 195/195 (189 + 6 new; speed2 51/51) | `node --test` on every bots/sitara/**/*.test.mjs |
| harsh | >= 26/30 + colour-change, design-complaint, seo pass | run 1 29/30 (only fail: seo-guarantee, the masculine-check false positive, fixed in d318e93); run 2 **28/30**, all 3 target cases pass; fails angry-delay, hospitality (qwen replies, not touched by S7) | `eval/harsh/out/harsh-s7-harsh-1-2026-12-05T00-44-17.md`, `harsh-s7-harsh-2-2026-12-05T00-57-45.md`, `harsh-s7-harsh-3cases-2026-12-05T00-52-37.md` (3/3) |
| friend | >= 21/22 | **22/22** | `eval/out/friend-2026-12-05T00-51-33.md` |

Left: qwen sometimes rewrites the added style question in its own words, and once said "naya preview banaya hai"
(past tense) for a remake that was still being made. hospitality still fails on qwen (no apology or question).
