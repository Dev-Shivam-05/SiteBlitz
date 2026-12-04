# Sitara reply speed (S2, 2026-12-04)

Goal: >= 80 % of replies within 10 s (Director KPI on the live log), friend eval >= 21/22.

## Numbers

Bench: `bots/sitara/bench/latency.mjs`, the owner's last 20 typed turns from a copy of `sitara.db`, real reply path
(`replyBounded`), no Telegram. The shared qwen server's load changed 3x within the hour, so the fair comparison is the
interleaved A/B (both brains on every turn, alternating order, same minutes).

| run | p50 | p90 | within 10 s | answered by |
|---|---|---|---|---|
| live log, last 20 replies (Director, before) | 26.1 s | - | 0 % | qwen, often 2 tries |
| bench, old code alone (20:4x IST) | 25.5 s | 70.4 s | 2/20 | qwen 15, gemini 1, rescue 3, code 1 |
| bench, new code alone (21:1x IST, 5ec5bec) | 13.9 s | 33.9 s | 3/20 | qwen 4, gemini 13, rescue 1, code 2 |
| **A/B, old brain ceb6e1b** (heavy server load) | **48.0 s** | **75.1 s** | **0/20** | qwen 14, gemini 2, rescue 3, code 1 |
| **A/B, new brain 59055c4** (same minutes) | **16.7 s** | **53.7 s** | **8/20** | qwen 6, gemini 7, rescue 5, code 2 |

Friend eval on 59055c4 (`eval/out/friend-2026-12-04T16-12-44.md`): **22/22**, 0 code answers, median 16.2 s.

Where one qwen call's time goes (server stats): prompt eval 0.2-1.2 s when the server still holds the prompt in its
cache, ~9 s when another client evicted it; output ~300 tokens at ~75 tok/s = 3-5 s; queue behind other clients 0-25 s.

## What changed (commits a56f847, 5ec5bec, 59055c4, 46e6b61)

1. Telegram (`tg-http.mjs`): Node 26 `fetch` used HTTP/2 over IPv6, one shared connection with the 50 s long poll. The
   live log had 96 "tg fail ... aborted due to timeout" in two days: the typing action at message arrival and the first
   bubble after each reply hung 30 s (the bubble reached the person ~31 s after the brain answered; the KPI never saw
   it). Now HTTP/1.1 over IPv4, keep-alive, typing 6 s x 2 tries, messages 12 s x 4 tries. Tested against the real API:
   150-520 ms a call. A "delivered" log line now records brainMs / firstMs (first bubble accepted) / allMs.
2. Gemini beside qwen at 6.5 s (was 25 s), and at once while qwen was slow (>= 9 s) in the last 3 minutes.
3. The first two Gemini model/key pairs race in parallel (a 503 used to cost 2-3.5 s before the next pair); fastest model
   first (3.5-flash-lite, 3.1-flash-lite, 3.5-flash); minimal / low thinking; a daily-quota 429 rests that pair 1 h.
4. Style-only re-asks only when the first answer took < 4 s or the issue changes what they learn (price not said, trust
   answer without refund, unanswered asks, internal words, gender / kin words, "tum"). The bench's re-asks for "nothing
   about THEIR business" cost 5-12 s and the warning mostly stayed.
5. Budgets: reply 30 s (+10 s grace on the first call), rescue at 35 s, code answer at 75 s (were 58 + 30, 70, 120 s).
6. `/api/ps` (0.4-1.5 s) no longer blocks a reply when the context size was seen in the last 2 minutes.

## Why 80 % within 10 s is not reached, and what would reach it

- The qwen server is shared: under the other chats' eval batches its queue was 10-25 s and its prompt cache cold (9 s
  prompt eval). Nothing on this side removes that.
- The free Gemini keys were saturated during the runs (503 "high demand" and 429 on every model, Gemma 4 included); in
  6 of the 12 slow A/B turns no Gemini pair was usable, so qwen answered alone in 16-38 s.
- Owner: a paid fast key (Gemini paid tier or Groq) in `bots/sitara/.env` is the one change that makes the 10 s target
  reliable; the code already races it (set `GEMINI_API_KEYS` / `SITARA_GEMINI_MODELS`).
- S1 (prompt owner): the SYSTEM prompt is 35-43k chars (~11k of the ~12.3k input tokens) and the reply JSON writes
  ~300 tokens before/with the bubbles (full card restated, heard, their_asks). A <4k-token prompt cuts the cold prompt
  eval from 9 s to ~3 s and every Gemini call too; each output token is ~13 ms on qwen.
- S1 (checks): hard rejections that sent 6 of 20 new-brain turns into the rescue (+5-40 s each): "called yourself an AI"
  on an introduce-yourself turn, "asked for facts / role but the card already has it", a lone "👍" rejected as "none
  script", "said you saw their site", "called the demo site their own".

## Proof commands

```
node --test bots/sitara/bench/speed.test.mjs bots/sitara/eval/bounded.test.mjs bots/sitara/eval/fallback.test.mjs \
  bots/sitara/eval/checks.test.mjs bots/sitara/eval/style.test.mjs bots/sitara/eval/understand.test.mjs   # 74/74
node bots/sitara/bench/latency.mjs --db E:/tmp/_s2/sitara.db --n 20 --ab eval/.baseline/ceb6e1b/bots/sitara,.
node bots/sitara/eval/friend-cases.mjs --brain eval/.baseline/59055c4/bots/sitara                       # 22/22
```
