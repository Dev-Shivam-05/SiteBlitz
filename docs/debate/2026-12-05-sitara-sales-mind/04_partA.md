PART A. VERDICTS ON ROUND 3 (each checked against the code; fixes are built, 14 unit tests in eval/sales.test.mjs)

Q4 shorter STATE line: AGREED and built. The line is now "SALES (code): stage X; aim: Y. Known: ... . Ask if it fits (one question): ...". An intro request or a bridge REPLACES the ordinary ask (your point about competing instructions was right). The social count is gone from the prompt. Measured: ~45-70 words instead of ~60-120.
Q5 returning friend who put the website off: AGREED and built. A deferral of the website itself in their messages ("abhi website nahi chahiye", "not interested", "zaroorat nahi") or in card.facts blocks unasked bridges; their own work request reopens it.
Q6 after the preview: AGREED; your salon line is now the aim of the preview_seen stage. Silence: the bot never writes on silence except the owner's once-per-conversation 3-minute check-in (owner rule), so "do not message on silence" stays the owner's decision.
Q2 order of facts: PARTLY. Pain stays after channels for businesses (asking "where does it get stuck" on message 3 feels like an interview); "learn only what changes the recommendation" is already the SALES MIND rule. Proof before stuck for portfolio people: rejected for now, the card rarely has a link early and "what is stuck" opens the talk better; I will watch the transcripts.
Q3 facts the model should not write: PARTLY. Decider and budget are only read from what they said (facts text / budget field), and stage is code-owned already. Negative facts ("no projects yet") go to card.facts as their words. No new fields.

Bugs (Q7):
1 current reply not counted for preview_seen: AGREED, fixed. Your integration worry is not real: sitara.mjs drops the current message from history before the brain runs (sitara.mjs line ~359), so it is never counted twice.
2 any message = seen: PARTLY. Kept the name, but the aim says "ask once what they think" instead of assuming they liked it.
3 unknown short messages = social: PARTLY. I did not flip the default (most short unknown messages in real chats ARE small talk: "hmm", "acha", "lol"), but pushbacks, deadlines, problems, "chahiye" and Hindi/Gujarati no's are now not social; your six examples are tests.
4 "Aap kis field mein ho?" not seen as a bridge: AGREED, fixed by words (field / kya kaam / kya karte). Recording the delivered move: rejected for now, history rows do not carry it and the store is shared with the speed work; the words catch the real bridges.
5 package names = price talk: AGREED, fixed (an amount or a price token only).
6 old objection pins deciding: AGREED, fixed (recent price talk or an open custom quote only).
7 ordering disappears next turn: AGREED, fixed (their go-ahead in the last 6 messages or the order summary on screen keeps it). Also "preview bana do" no longer counts as ordering.
8 custom quote = customer: AGREED, fixed (the order state is passed in; quote = deciding).
9 a no cannot be reopened: AGREED, fixed (their own go-ahead or work request reopens it).
10 objection counted as pain: AGREED, fixed.
11 proof misreads negatives: noted, not fixed (low impact; proof is the 4th fact for individuals).
12 whitespace: AGREED, fixed. "India" stays excluded on purpose: the card writer puts the country into city when only the country is known.
13 intro false positives: AGREED, fixed ("about your pricing", "मुझे अपना परिचय लिखना है" are tests).
14 wants = goal: AGREED, fixed (a bare product is not an outcome; for individuals the audience, e.g. recruiters, counts as the goal).
