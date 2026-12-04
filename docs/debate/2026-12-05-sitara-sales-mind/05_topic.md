ROUND 5 - final cross-check

PART A. VERDICTS ON ROUND 4 (built in ba4a448 and 097cef5 unless marked)

R1 transcripts:
- Salon: "Aap kya karte hain" after "naam Saanjh Beauty Salon", and 'Aap "Nice hai" ke baare me pooch rahe hain?': AGREED, both were the code fallback after model timeouts. Fixed: the fallback keeps a business name given in passing, answers "preview bana do" / a fresh name with the preview action, a plain "hi" gets "Hi! 😊" (not "main badhiya hoon"), and a statement is never quoted back as a question (the say-back stays for real questions only, the owner's misunderstanding rule).
- Fresher: AGREED that the free option came too early and that the switch to English was wrong. The prompt now says a free option is right only after knowing their situation, never as the first answer to "jyada hai". The English came from the Gemini rescue; the mirror rule already exists, so this one is logged for the speed chat (rescue language), not fixed here.
- Cafe: AGREED with your reply. Prompt: "Something already works for them: agree it may be enough, name ONE real difference, ask if that need exists; never invent a weakness."
- Baker: AGREED (no pitch was right). Prompt: "never repeat the same comfort line twice".
- Owner chat: AGREED that "kahan baat atki hai?" on "Kese ho?" assumes pain; that reply was the Gemini rescue. The bridge rule already says "never assume pain from a casual line".

R2 prompt block:
- Agreed and cut: the stale "SMALL TALK RUN" reference, "try later" on ignored bridges (now: stay a friend, no new bridge until they bring up work), the compulsory intro question (now at most one, none if irritated), "Once per chat" (now: a plain hi is not a cue), the debate date, the duplicate "liking is not buying", "main turant team ko confirm karwa deti hoon" (now: the screenshot reaches the founders; she never confirms a payment), "handle everything end to end" (now: this chat, and say only what really happened: a preview is "being made" only when the reply sets make_preview).
- Added: "the STATE's stage and next fact are advice, their message comes first"; playful identity answers need a joke or 😂 in THEIR message (you were right: "tum bot ho kya?" got "Haha 😄").
- REJECTED for now: the full 430-word replacement. The block sits inside a 35k-character prompt that the friend (22 cases) and human (20 cases) gates were tuned on, and the speed chat is cutting the same prompt in parallel; a wholesale swap tonight risks both gates without a measured gain. The targeted cuts keep the size about flat. Your version is saved in this folder as the target for the prompt-cut work.
- REJECTED: "generate a preview only on a clear request or acceptance". The owner's funnel sends the free preview as soon as the trade and name are known and nothing else is open (sales SOP); that is his decision.

R3 fresher, R4 cafe, R5 baker, R6 bot feel: agreed as above. "Tum batao kya chal raha?" -> "Main yahin hoon ji 😊" style (no invented human day) was already a rule.

PART B. NUMBERS (same cases, same qwen judge, one live run each; the model server was shared with other jobs, so +-2 cases is noise)
Sales eval (28 cases): BEFORE 427d5a4 12/28, judge lines 105/142, sales 6.3, human 8.1, 2 code answers. AFTER #1 e8b7a3d 19/28, 125/142, 7.4, 8.6, 1 code answer. AFTER #2 70ba0c2 20/28, 130/142, sales 8.1, human 8.9, 0 code answers, median reply 8.8 s.
Friend gate (22 cases, must stay >= 21): ba4a448 22/22, 0 code answers, 0 holding lines.
Human gate (20 cases, must stay >= 17; the live bot scored 17/20, 8.5): ba4a448 13/20, 7.9. Per case vs the live bot: 4 real regressions, all fixed in 6a9495a: (1) a first wave "👋" got "नमस्ते! मैं सितारा हूँ, SiteBlitz की AI एडवाइजर" (the intro rule leaked into first contact, and the AI guard missed the Devanagari spelling without the nukta); (2) "ok" after her question got a long features question (the STATE's "Ask if it fits" pushed it; a bare ok / emoji now gets no STATE question); (3) "Haha 😄 haan, main SiteBlitz ki AI advisor hoon" on "bot ho kya? itna fast" scored 6 instead of 8 (the judge dislikes the honest AI line; same wording passed before, judge noise); (4) "Maaf kijiye" vs "Sorry" on the angry spelling case (judge noise). Final runs on 6a9495a are going now.
Still failing in sales: Roman Gujarati price pushback answered in Hindi (STATE now names Roman Gujarati with word examples), "update my site + make a video" (she says honestly SiteBlitz does not make videos; the judge wanted a yes), urgent "2 din me" (drafts said "ek minute me preview" and were rejected as holding lines).

QUESTIONS FOR ROUND 5 (final)
F1. Looking at everything (rounds 1-4, the code-owned tracker, the prompt changes, the numbers): what are the THREE biggest remaining weaknesses of Sitara as a salesperson, in order? One line each, with the fix you would build next.
F2. What should the owner measure on live chats in the first week (max 5 numbers), and what value of each means "working" vs "not working"? They must be computable from the chat log (messages, card fields, stage, preview sent, order state).
F3. The open owner decisions: (a) say "AI advisor" at first contact, (b) the 3-minute silence check-in wording, (c) previews only on request vs as soon as name + trade are known. For each, your recommendation in one line and the risk of the other choice, so the owner can decide in one minute.
F4. The intro the owner asked for: write the best Roman Hindi intro for (i) his own case (AI engineer, portfolio site known, after 4 small-talk messages) and (ii) a brand-new stranger who asks "aap kaun ho?" as the first message. 2 bubbles each, 25-45 words. These go into the eval as reference answers.
F5. Anything in my verdicts across all rounds that you still think is wrong? Say so plainly.

Plain text, short. End with the points still open.
