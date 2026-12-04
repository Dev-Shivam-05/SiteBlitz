# Review - Sitara harsh production review (the friend's chat + the video preview) - 2026-12-05 - 3 rounds - prompt: sitara-harsh-production-review

ChatGPT played two roles: a real Indian small-business owner (the prospect) and a brutal production reviewer.
Rounds 1-2 ran in one temporary chat. That tab's renderer froze before round 3 was sent, so round 3 ran in a new temporary chat
(`03b_claude.md` = the same message, repacked with `03_context.md`: the round 1-2 verdicts and the offer facts).
The friend's chat is anonymised in `00_transcript-anon.md` (business name = the fictional "Rasoi Hub"); the problem list is in `00_friend-problems.md`.

## Verdicts
- Round 1: **NO-GO, 30/100.** Ten blockers, in order: queue / burst merge, latency, real colour changes, honest actions, the order process answer,
  preview visuals, video, complaint routing / echo fallback, identity / language, Change menu.
- Round 2: **NO-GO.** Visual presentation went from 4/10 to 7/10. New findings: callout said WhatsApp on LINE / Book sites, sample prices
  unlabelled, low-contrast accent text, "half" instead of exact amounts, the example enquiry came too late, the colour logic was too blunt,
  and the expensive fallback render.
- Round 3: **NO-GO, 54/100** (visual presentation 80, preview generation 75, commercial accuracy 35, order conversion flow 30).
  The film v4.1 is rated 8/10 and "approaching launch quality". The strongest buying moment is the example enquiry at 3.6 s.
  ChatGPT's line: "a faster incorrect answer is still an incorrect answer". It splits the remaining effort as brain 70 %, reliability 20 %, preview 10 %.
  It upheld both of my rejections (sample prices, Directions), with conditions.

| # | Point | Proposed by | Evidence | Claude's verdict | Status |
|---|---|---|---|---|---|
| 1 | Burst merge with 1.2-1.5 s debounce, 3 s cap, fast paths skip it | ChatGPT R1-R2 | sitara.mjs `enqueue()` (one model call per message) | agreed | NOT BUILT: brain/queue owned by S1; specified as F1 in BRAIN-FIXES.md |
| 2 | Latency: simple replies 3 s or less, AI replies 10 s or less | ChatGPT R1 | harsh suite p50 16.5 s -> 5.9 s, p90 37.7 s -> 25.0 s (other sessions' brain work) | agreed | partly improved (not by S5); code fast paths F5 not built |
| 3 | Colour complaints must change the page | friend #4, ChatGPT R1 | fd5b3d6, 8e9fc32; preview.test.mjs | agreed | BUILT: named / negated / dark / shades / "pehle wala" / black text / rotation without repeats |
| 4 | Three themes on the second rejection | ChatGPT R2 | a1252e1; evidence themes-chooser png | agreed | BUILT for the button path (one image, A/B/C buttons, 2 s) |
| 5 | Colour-only remake without a model call | ChatGPT R2 | 2b0d0f3 (`pvcopy:` cache) | agreed | BUILT |
| 6 | Change button = a menu, not a question | ChatGPT R1 | 2b0d0f3 | agreed | BUILT (Another colour / Name, text, services) |
| 7 | Website from frame 0, name visible, phone ~90 % width, no title card | ChatGPT R1 | d050cff, evidence frames | agreed | BUILT |
| 8 | Example customer enquiry at ~3.5 s | ChatGPT R2 | c2e80ab (2.4-4.8 s) | agreed | BUILT |
| 9 | Callout and panel follow the real button (LINE / Book / Call) | ChatGPT R2 | c2e80ab; tests JP / US / IN | agreed (real bug) | BUILT |
| 10 | Exact Rs 4,000 + Rs 3,999 split, "all details" delivery clock, hosting exclusion | ChatGPT R2 | c2e80ab, 915adbf | agreed | BUILT (end card + caption) |
| 11 | Readable accent text on dark | ChatGPT R2 | c2e80ab (`onDark`) | agreed | BUILT |
| 12 | Colour-complaint end card asks about the colour, not the sale | ChatGPT R2 | 915adbf | agreed | BUILT |
| 13 | Remove sample prices ("price on request") | ChatGPT R2 | page prints "Sample prices. Your own list goes here." (preview-page.mjs:650) | rejected: label them, keep them | labels BUILT ("photos, services, prices = sample") |
| 14 | Hide Directions without a verified address | ChatGPT R2 | the preview is a picture; the button is a span; footer says buttons are samples | rejected | - |
| 15 | No expensive fallback render | ChatGPT R2 | 92fd2e1 | agreed | BUILT (one still with the same buttons) |
| 16 | Render under 20 s under load | ChatGPT R2 | 4.5-6.7 s quiet, one 33 s run under heavy load (v4) | agreed | measured; load spike remains a risk |
| 17 | Delete the echo fallback | friend #3, ChatGPT R1 | brain.mjs ~2492 | agreed | NOT BUILT: F2 |
| 18 | Deterministic "aage ka process" answer | friend #6, ChatGPT R1-R2 | - | agreed with ChatGPT's text + refund line | NOT BUILT: F5 |
| 19 | No package card during a complaint | friend #5 | style.mjs `packagesCardOk` | agreed | NOT BUILT: F4 |
| 20 | Masculine grammar, invented status, guilt check-in, hospitality give-up, wrong-trade proof, name / script integrity | friend #9-#17 | harsh suite cases | agreed | NOT BUILT: F6-F14 |
| 21 | Never accept a budget below the price | harsh suite budget-2000 (both runs) | - | agreed | NOT BUILT: F15 |
| 22 | Two-colour brands, element roles, logo colours, OKLCH | ChatGPT R2 | - | open: not a launch blocker in my view | not built |
| 23 | Maroon and navy differ only by accent | ChatGPT R3 | themes png before/after | agreed | BUILT in v4.2 (5859520): own background tint and text colour per theme |
| 24 | 90 s film timeout | ChatGPT R3 | sitara.mjs sendPreview | agreed | BUILT in v4.2: 22 s hard deadline, still rendered alongside |
| 25 | Callout covers the headline at 1.8 s | ChatGPT R3 | strip f2 | agreed | BUILT in v4.2: 130 css px gap under the headline |
| 26 | Basic element roles (background / headline / button colour on request) are mandatory, not deferrable | ChatGPT R3 | - | agreed after the attack | NOT BUILT: needs the brain to pass roles into preview_notes plus a role-aware palette; next preview task |
| 27 | An explicit request for a theme already shown overrides "never repeat" | ChatGPT R3 | colourWish: a named colour wins over the rotation | agreed | already true for named colours; "pehle wala" restores too |
| 28 | Connected enquiry animation (button tap -> message) | ChatGPT R3 | - | agreed, not a blocker | NOT BUILT |
| 29 | Budget Rs 2,000 and "kal tak" are 10/10 blockers; abuse is 8/10 | ChatGPT R3 | harsh suite | agreed; its exact replies are recorded in 03_chatgpt.md section 4 | NOT BUILT: F15 / F11 / brain |
| 30 | 15.2 vs 15.8 s timing "inconsistency" | ChatGPT R3 | worker.py: two 0.3 s cross-fades overlap the scenes | rejected: the cross-fades explain it | - |
| 31 | Real Telegram playback check, loaded-PC render benchmark (100 renders), 20-owner pilot | ChatGPT R3 | - | agreed | NOT DONE |

## Recommended next steps (not started - waiting for the Director's go)
1. Release brain.mjs / style.mjs / the queue to one session and build F1-F5 first (queue, echo fallback, generic question, complaint
   card, process answer), then F15 and F7. Each has its harsh-suite case; target: the suite at 28/30 or better with p90 under 10 s.
2. Re-run `node bots/sitara/eval/harsh/cases.mjs` and the friend replay after each fix.
3. A short real-phone check of the film in Telegram (thumbnail in the chat list, autoplay) - nobody has looked at it on a real phone yet.

## Points still open
- Brain (owned by S1, waiting for the Director's go): F1-F15 in BRAIN-FIXES.md. ChatGPT's P01 (commercial accuracy) and P02 (queue) come first.
- Preview (S5): element-role colours (#26), connected enquiry animation (#28), real Telegram readability and playback (#31), and a render
  benchmark under load.
- Joint: the harsh suite must reach 30/30 (ChatGPT's bar; today 23/30), then a consent-based pilot.
- Debate housekeeping: round 3 ran in a new temporary chat (`03b_claude.md`) because the first tab's renderer froze. Screenshots in `shots/`
  are not committed: they show the owner's ChatGPT sidebar.
