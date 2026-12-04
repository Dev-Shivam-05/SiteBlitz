# Review - Sitara human feel - 2026-12-04 - 3 rounds - prompt: Director's brief (system.md)
ChatGPT (temporary chat, Pro). Round 1 (`01_*`): how two people text on WhatsApp (warm / practical / buddy).
Round 2 (`02_*`): critique of 10 real Sitara replies from the live log (`02_replies.txt`, names removed).
Round 3 (`03_*`): when a button is worth it. BEFORE eval: `eval-before.md`; AFTER: `eval-after.md`.
Code: `bots/sitara/style.mjs` (buttonPlan, packagesCardOk, humanize, toTelegramHtml), prompt in `bots/sitara/brain.mjs`
("HOW YOU TALK"), tests `bots/sitara/eval/style.test.mjs`, eval `bots/sitara/eval/human-cases.mjs`.

| # | Point | Proposed by | Evidence | Claude's verdict | Status |
|---|---|---|---|---|---|
| 1 | Ordinary replies 8-25 words, 1-2 bubbles; greeting / ok / thanks / bye 1-8 words | ChatGPT r1 §6 | BEFORE: "price jyada" got 3 bubbles, judge "disproportionate" | agreed | prompt "Length follows the moment"; code: closings -> one bubble |
| 2 | Questions in ~35-40% of replies; none after thanks / ok / bye; never auto-append "kya abhi baat karein?" | r1 §5, r2 R5/R6 | live R5, R6 | agreed | prompt + code (`humanize` drops the tail / the question) |
| 3 | Emoji by mood: ~50% none; 0 in complaints / money / technical; 0-1 😔🫂 when sad (never 😂🎉); 1-3 on good news; no 🚀💰📈✨✅ / hearts | r1 §7 | AFTER-1: emoji in 12/15 (too many) | agreed | prompt table + code (cap 2, 3 on good news; banned and party-on-sad removed) |
| 4 | Bold: max 1 phrase, 3-10 words, ~10-15% of replies, never in greetings / sad; WhatsApp `*single*` | r1 §8, r3 §5 | prompt used to ban bold | agreed | prompt + code (one span kept); Telegram gets `<b>` via parse_mode HTML, plain-text retry if refused |
| 5 | Quote their own short words back (inline), native quote blocks only 0-5% | r1 §8, r3 §5 | - | agreed (inline only) | prompt; no blockquote code |
| 6 | "Main toh AI hoon" on "khana khaya?" / AI intro on first contact | r1 §1 | founder rule: never says AI on her own | **rejected** (r2 accepted) - "Mera khane ka scene hi nahi hai 😄 aapne kha liya?" keeps both rules | prompt example |
| 7 | Send nothing to "ok" / "bye" | r1 §10 | bot always answers | **rejected** (r2 accepted) - 1-5 words instead | prompt + code |
| 8 | Answer this message, not the funnel: no website / preview / price talk on greetings, personal questions, ok, busy, bye | r2 Part D #1 | live R1, R3, R5, R6, R8 | agreed | prompt "ANSWER THIS MESSAGE, NOT THE FUNNEL" |
| 9 | Closing state: after busy / bye / "rehne do", later ok / 🙏 get 1-5 words; no repeated "jab man kare message kar dena" | r2 R8 | live R8 (4 closings, same line 4x) | agreed | prompt + code (`DOOR_RE`, one bubble) |
| 10 | A sent preview is never "taiyaar ho raha" | r2 R2 | live R2 | agreed | code (`PREVIEW_BEING_MADE` when previewSent) |
| 11 | Tone modes WARM / PRACTICAL / BUDDY picked per message; sad / complaint always WARM; "aap" unless they ask for "tum" | r2 Part C | - | agreed (prompt rule; the numeric familiarity score is not coded) | prompt "TONE" |
| 12 | No relationship words she starts (bhabhi, didi, dear) | Claude (BEFORE eval "Kavya bhabhi") | eval-before thanks case | agreed | code (`KIN_RE`, allowed only if they used it) |
| 13 | Disable the 3-minute silence check-in ("meri kisi baat ka bura laga?") | r2 R7, r3 §6 | `sitara.mjs silenceCheckIns` | **open - the owner asked for this check-in (README round 3, 2026-12-03)**; kept; it already skips closings, nights, stop / no / orders | owner's call |
| 14 | No keyboard under greeting / ok / thanks / bye / emoji / small talk / sad / good news / stop / not interested; classify the whole message ("Hi, payment kaise karu?" is a payment ask) | r3 (a) | BEFORE: 11/15 replies with buttons | agreed | code `buttonPlan` (`isSmallTalk` needs every word small and no "?") |
| 15 | Order button after the preview only when their words ask for the next step (the model's intent alone is not enough) | r3 (b) | "mast hai 🔥" = liking, not ordering | agreed | code `wantsNextStep` |
| 16 | Package card only on a price / scope ask or a just-given special price; a pushback gets words, not the card again | r3 (c) | BEFORE price-jyada sent the card again | agreed | code `packagesCardOk` |
| 17 | Status button only when they ask about status / timeline / payment; answer in text first | r3 (d) | old: on every reply after an order | agreed | code |
| 18 | /start: 2 shortcuts, voice on/off is a setting | r3 (e) | - | agreed | `sitara.mjs` hello (voice stays in `/voice`) |
| 19 | One keyboard per turn (no order keyboard when the preview / package card goes out) | r3 §7C | BEFORE preview-liked-next had 2 | agreed | code |
| 20 | 5-turn cooldown for proactive keyboards | r3 §2 | no proactive keyboard remains (all need their ask) | agreed in principle, nothing to apply | - |
| 21 | Button labels without emojis (🛒 ✏️ ⭐) | r3 §3 | labels predate this round | **open** - owner's call, not changed | - |
| 22 | Keyboard lifecycle: invalidate stale buttons (old previews, quotes) | r3 §7B | buttons are cleared on press today | **open** - separate phase | - |
| 23 | Target button rate 5-15% of a normal chat; eval measures per reply turn | r3 §2 | eval has 3/15 decision-point cases by design | agreed | eval counts turns with any keyboard / card / preview |

## Points still open
- 13 silence check-in (owner asked for it; ChatGPT twice says disable or soften) - owner decides.
- 21 emoji-free button labels - owner decides.
- 22 stale-keyboard lifecycle - separate phase.
