# Friend's test chat (2026-12-04) - every moment that confuses or puts off a prospect

Source: the friend's Telegram chat (63 messages, 08:37-22:15 IST) + his 29 `reply` log lines. Anonymised: business name
"Rasoi Hub" (his typo "Rasoi Hib"), no chat id, no personal name. Raw chat data stayed in a scratch folder (deleted after).
Times IST. "Lag" = message stored -> Sitara's answer sent. User messages are stored when their turn STARTS, so the real
wait from typing is longer (the per-chat queue in `sitara.mjs` runs one message at a time: `enqueue`, line ~1026).

Severity: S1 = a real prospect leaves / is confused; S2 = looks robotic or careless; S3 = polish.

| # | Moment (msg) | What happened | Why it hurts | Sev |
|---|---|---|---|---|
| 1 | every turn | Answers 50 s - 4 min after the message (log totalMs 8-120 s; rescue path 51-120 s; 5 previews at 105 s each). He sends 2-3 messages while waiting. | A chat that answers in 3 minutes feels broken; he is typing into a void | S1 |
| 2 | 21:00-21:08 (#76-#81) | Queue answers stale messages one by one: he gives trade + city, Sitara answers an older line with a generic "kis cheez me madad chahiye", then parrots "Ok vo with that", then "Navsari" gets its own late answer | Feels like she is not reading; replies don't match what he just said | S1 |
| 3 | #79, #94, #106 | Code fallback: `Maaf kijiye, main ek hi baat dohra rahi thi. Aap "<his words>" ke baare me pooch rahe hain, sahi samjhi?` - 3 times, once on the crystal-clear "I don't liked the colour" | Quoting his words back is the most robotic line in the chat; it ignores a clear request | S1 |
| 4 | #82-#114 | Asked for a colour change 5 times ("ye colour combination kitna ghatiya", "Mujhe ye color pasand nahi", "I don't liked the colour", "colour change karne bol raha hun"). Every remake came back cream/white + orange: the palette is fixed by trade x density (`preview-page.mjs` paletteFor); preview_notes never reach the colours | The ONE thing he asked for never happened; she kept asking "kaunse rang?" instead of just trying | S1 |
| 5 | #83, log 16:00 | Price card ("Launch ₹7,999, Business ₹17,999...") dropped in the middle of his design complaint, twice (code path `show_packages` on a complaint) | Reads as "pay up" while he is angry about the design | S1 |
| 6 | #115-#118 | "Sahi hai, aage ka kya process hai" (he is HOT) -> vague "logo, photos bhejiye, phir hum design karenge"; he repeats -> the IDENTICAL text again. No price, no advance, no time, no Order button | Lost the close at the exact buying moment | S1 |
| 7 | preview video | 12 s: title card, the phone scrolls a white template, end card "Pasand aaya? Neeche Order dabaiye". No motion of his name, no "this is what customers will see", no desktop view, no price / time on the end card; 4 messages (3-photo album + video) | Nothing makes him curious or proud; he called it "bht bekar", "design ke naam pe kuch bhi nahi" | S1 |
| 8 | #73-#75 | Preview made from his typo "<his typo of the name>" without confirming the name; city asked AFTER the preview started | First impression = his own name misspelled | S2 |
| 9 | #71/#73 vs replies; #75, #97 | He wrote English; got Roman Hindi; two previews came in Devanagari Hindi | Mixed scripts look careless; he cannot read his own page comfortably | S2 |
| 10 | #81, #89, #96 | "Kuch der me naya preview bhejungi", "abhi bana rahi hoon" - then a price card or a question instead | Promises with no action destroy trust | S2 |
| 11 | #101-#104 | Tapped "change something" twice -> the same "Achha, kya badalna chahenge? 😊" twice | Button that only produces a question; repeated text | S2 |
| 12 | #26 | Check-in 16 min after "I'll compare 2-3 places": "Kya hua, aapne baat karna band kar diya - meri kisi baat ka bura laga?" | Guilt-trip, needy; ignores that he said he is comparing | S2 |
| 13 | #55-#56 | "Hospitality acchi nahi lagi" -> instant "Maaf kijiye... faisla respect karti hoon" | Gives up without asking what went wrong (he came back later, so he was persuadable) | S2 |
| 14 | #85-#87, #111 | Empty filler: "Samajh gayi, naam aur design behtar chahiye 🙏", "lagta hai abhi tak aapke mann se nahi baanta" | Acknowledgement without action; grammar slip "baanta" | S2 |
| 15 | #72 | Proof for a restaurant = a car-rental site | Mismatched proof; looks like we have nothing for his trade | S3 |
| 16 | #15 | Reply to "Ok" = "Hi! Good to hear from you. I'm here to help you grow your business..." (English, generic) | Generic bot opener | S3 |
| 17 | #81 | "Navsari not kar rahi hoon" (note), "behtar banayengi" | Typos make her look like a cheap bot | S3 |

## Root causes (code)
- R1 latency: one model call 8-56 s on qwen (prompt ~12.5 K tokens), plus checks -> second try / Gemini rescue (log `tries 2`, `rescue`), plus 105 s preview. No "typing" holds the gap; no merge of burst messages.
- R2 queue: `enqueue()` answers every message separately and in order; no coalescing of messages that arrived meanwhile.
- R3 code fallback text (`brain.mjs` ~2491) quotes the user's words.
- R4 palette ignores `card.preview_notes` (`preview-page.mjs` paletteFor; only `copy.accent` from an 8-colour enum).
- R5 package card added by code on `price` intent detected inside a complaint.
- R6 process answer has no fixed facts (price, advance, delivery days, Order button).
- R7 video is a template scroll: no reveal of the name, no desktop, no callouts, no offer on the end card.
