ROUND 4 - critique of the new prompt section and 5 live sample transcripts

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

PART B. NUMBERS SO FAR (29-case sales eval, same cases and qwen judge; one live run each, the model server was shared with other jobs so some replies were slow)
BEFORE (427d5a4, the live bot): 12/28 pass, judge lines 105/142, sales 6.3/10, human 8.1/10, 2 code answers.
AFTER #1 (e8b7a3d, before the round-3 fixes): 19/28 pass, judge lines 125/142, sales 7.4/10, human 8.6/10, 1 code answer.
Fixed by it: the owner's intro failure (sales 2 -> 8), intro in English, bot-playful, kya-kar-rahi-ho, bore-ho-raha, kaise-ho-returning, just-looking, competitor-cheaper.
Still failing: hi-twice (asked "kaam ya relax?" instead of what they do; now the STATE says "ask plainly what they do"), smalltalk-en (asked "did you eat?" to a freelancer whose clients drive her crazy; now a passing mention of work gets "one curious question about that work"), Gujarati price pushback answered in Hindi, urgent "2 din me website" (both drafts said "ek minute me preview" and were rejected as holding lines), how-to-start ("tap the buttons" without restating the package; aim now restates it), student-placement (a tip but no question).

PART C. THE PROMPT SECTION (attached above as prompt-sales-block.txt: the AI identity line, INTRODUCTION, SALES MIND, ANSWER THEN DECIDE). The whole system prompt is ~35k characters; this block is ~840 words. The CHAT STATE line from sales.mjs comes on top of it per reply.

PART D. FIVE LIVE TRANSCRIPTS (attached above; brain 1ea13a9; the person's lines are scripted, her replies are live qwen, "rescue" = Gemini, "code" = the code-written fallback after the models failed or timed out).
Note: the salon transcript's three code answers were timeouts under load plus a weak fallback; the fallback is fixed since (097cef5): it now keeps "naam Saanjh Beauty Salon" and answers "preview bana do" with the preview instead of "main ek hi baat dohra rahi thi".

QUESTIONS FOR ROUND 4
R1. Read each transcript as the sales coach. For each: the single worst reply (quote it), why, and the reply a great salesperson would have sent there (Roman Hindi, real length). Then the single best reply and why.
R2. The prompt block: which sentences are dead weight (the model does it anyway or the code enforces it), which are missing, which contradict each other or the STATE line? Give the exact cut and the exact additions, with a word count. Target: the block gets shorter.
R3. The fresher: price first, "bahut jyada hai", "main student hu", "placement ke liye chahiye tha", "sochta hu". She suggested free GitHub Pages / LinkedIn first. Is recommending a free option right for the business here (owner rule: recommend what fits, even when it is not a website or is the smaller package), or did she give up on the sale too early? What should the 3rd and 4th replies have been?
R4. The hostile-then-cafe chat: after "Instagram pe hi orders aate hai, website ki kya zaroorat?" she asked a diagnostic question instead of answering. Right move or dodge?
R5. The returning baker who put the website off: she stayed a friend for 5 turns with zero business. Is that the right behaviour, or should there be ONE soft mention (e.g. Diwali orders) and when?
R6. Anything in these transcripts that would make a real Indian shop owner feel "this is a bot" or "this is a pushy salesman"? Quote it.

Answer each by number. Plain text, no tables, no code blocks over 10 lines. End with the points still open.
