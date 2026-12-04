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
