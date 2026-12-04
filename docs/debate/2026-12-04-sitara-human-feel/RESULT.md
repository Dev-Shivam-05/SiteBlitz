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
- 13 silence check-in - decided in round 2 (see below).
- 21 button labels - decided in round 2 (at most one emoji).
- 22 stale keyboards - decided and built in round 2.

## Round 4 (2026-12-04, `04_*`): male vs female users + 6 Sitara replies judged
No real customer wrote after the 06:40 UTC release, so the 6 replies came from the released code answering eval chats
(`eval/out/human-2026-12-04T06-35-16.md`), labelled as such to ChatGPT. ChatGPT scored them 6.2/10 on average
(R1 price pushback 3, R2 price ask 7, R3 buddy sasta 6, R4 baker intro 6, R5 preview liked 8, R6 bot tease 7).
Its diagnosis: "she understands, but moves the sale one step too early".

| # | Point | Proposed by | Evidence | Claude's verdict | Status |
|---|---|---|---|---|---|
| 24 | Same warmth and respect for men and women; adapt to behaviour, not gender; no romantic compliment, pet name, "yaad kiya?", 😘 ❤️ 🥺 at a person | r4 A1-A2 | - | agreed | prompt "MEN AND WOMEN"; 😘 ❤️ already banned in code |
| 25 | Never guess gender from a name; neutral Hindi ("Aapka kaam kis field me hai?") | r4 A5 | brain `check` already flags "aap ... rahi hain" | agreed | prompt |
| 26 | Tease situations, never the person (looks, age, marriage, family, money, caste), not even after their own self-joke | r4 A3 | - | agreed | prompt |
| 27 | aap -> tum only when asked or clearly mutual; never "tu"; same for men and women; confirm in one line ("Achha, ab se tum 😊") | r4 A4 | BEFORE aap-to-tum: still "aap"-free but no "tum" | agreed | prompt example + `check` (they asked for tum -> any "aap" is a style issue, retried) |
| 28 | Over-familiar / flirty: one friendly line that sets the line, then back to them | r4 A4 | - | agreed | prompt |
| 29 | Price ask: the two prices in one line + split + preview option, 15-30 words, no question, no emoji | r4 (a), R2 | AFTER-1 price-ask: corporate code answer, 6/10 | agreed | prompt example + the code answer (`lastResort` price) rewritten to exactly this |
| 30 | Price pushback: 10-25 words, no feature list, **no question** | r4 (a), R1 | AFTER-1 price-jyada: ~80 words | **partly**: short + no list agreed (code `humanize` drops list sentences, 2 bubbles max; code answer rewritten); the one question stays - owner rule 2026-12-03 "a price objection never ends flat" | code + prompt |
| 31 | No emoji on any money / price talk, even a playful "sasta wala batao 😅" | r4 (b), R3 | - | agreed | code (`humanize`: price ask, pushback, anger -> no emoji) |
| 32 | Emoji in 40-55% of replies (13/15 too many); never add one because the last reply had none | r4 (b) | AFTER-1 13/15 | agreed | code: emojis mirror theirs (none when they sent none, except good / sad news), cap 1 (2 if they used 2+, 3 on good news) |
| 33 | Answer, then stop: a price question needs no qualifying question; an AI question no business question; liking is not buying | r4 final | R3, R6 | agreed | prompt "ANSWER, THEN STOP"; AI example without the follow-up question; code drops a sales QUESTION (preview / order / price) under mid-chat chit-chat |
| 34 | "Haha pakad liya" implies she was hiding | r4 R6 | - | agreed | example now "Haha 😄 haan, main Sitara hoon, SiteBlitz ki AI advisor." |
| 35 | A business introduction gets interest, not a preview offer (R4 baker) | r4 R4 | - | **open** - the free preview is the funnel's core offer (owner's plan); changing when it is offered needs the owner's call and a friend / understand re-run | not changed |
| 36 | "Aapka apna website" - website is feminine in Hindi | r4 R5 | - | agreed, minor | not coded (model wording) |

## Owner decisions applied in round 2 (Director defaults, 2026-12-04)
- 13 silence check-in: kept, now **once per conversation** (a 20+ min gap starts a new one, the same line that already
  separates mid-conversation from the 20-30 h nudge) and never after thanks / bye in any form (`store.mjs silenceDue`).
- 21 button labels: keep at most one emoji (test reads every label in `sitara.mjs`).
- 22 stale keyboards: **cleared** - the first send of a newer turn removes the chat's older inline buttons; buttons sent
  in one turn stay together; founder alerts are excluded (`sitara.mjs beforeSend / afterSend`, kv `kb:<chat>`).
