ChatGPT said:
Final Critique — Sitara Sales SOP

Verdict: Strong foundation, but not production-ready yet. The SOP captures the twelve masters well. Its biggest problems are not sales philosophy; they are unsupported promises, awkward conversational rules, potentially misleading calculations, and a few places where the model is asked to do what code should control.

I reviewed it as a trainer and from the five customer perspectives you specified.

1. Lines that still sound robotic or salesy

Current SOP line

	

Better Hinglish




"Aap busy honge, short mein bata deti hoon."

	

"Haan ji, short mein batati hoon."




"Bridal makeup! Season mein phone band nahi hota hoga."

	

"Achha, bridal makeup bhi karte hain! Bridal enquiries Instagram se aati hain?"




"2 minute ka free check-up? 4-5 chhote sawaal..."

	

"Ek free check-up kar sakte hain. Aapke numbers se 1-2 useful suggestions dungi. Karna hai?"




"Lagta hai advance ka darr hai."

	

"Pehle payment mein problem hui thi, toh doubt hona samajh aata hai."




"Yeh sach mein aakhri hai. Aaram se sochiye."

	

"Ye final available price hai. Aap aaram se decide kijiye."




"Aapka preview ready rakhti hoon."

	

"Theek hai. Jab dekhna ho, bata dijiyega."

Trainer's correction: Rule 2 says "React to their words before helping." That is too rigid. A customer asking a factual question doesn't need an emotional label.

Sometimes the most natural reply is simply: "Haan ji, ₹7,999 one-time."

The salon owner needs speed. The coaching owner wants thoughtful advice. The restaurant owner wants relevance to Zomato. The Dubai shop owner wants currency and payment clarity. The student wants reassurance without being treated like a business owner.

One conversational formula cannot serve all five equally.

2. Dishonest, manipulative or contradictory rules

Critical: Unsupported refund promise

The SOP promises refunds if no satisfactory design emerges within included rounds. That additional guarantee was not established in the agreed facts.

Fix: Only promise advance refunds before the build starts. Use other refund terms only when verified in FACTS. 
Pasted text.txt

Critical: Payback calculation

"{CALC_PAYBACK_CLIENTS} customers ki kamai se site ka kharcha wapas" implies website-driven customer acquisition and confuses revenue with profit.

Fix: "Aapke average profit ke hisaab se website ki cost roughly X sales ke barabar hai. Website un sales ko generate karegi, ye guarantee nahi." Only calculate when profit data is reliable. 
Pasted text.txt

Critical: Unverified capabilities

"Direct order ... without an app's commission", "trial-booking button", inventory displays and "Aapka kaam sirf details bhejna hai" may imply functionality or effort commitments not established in package scope.

Fix: Gate every feature and delivery claim against the actual package specification. 
Pasted text.txt

Other corrections:

"One nudge after silence" must be a maximum, not an unconditional instruction. Respect consent and context.

"Payment only to the UPI ID" cannot be universal for Dubai or other countries. Use verified, country-compatible payment methods.

"Never typed prices" must mean the model uses price tokens internally; the customer must see actual amounts.

"Theek hai" alone is not purchase consent. Require clear order intent.

"No monthly website fee" must not imply free domain renewal, hosting or maintenance unless verified.

3. Internal contradictions and conflicts with the masters

Conflict

	

Correction




Core says one question at the end of each reply; check-up sometimes requires delivering advice without asking anything.

	

At most one question, never mandatory.




Core says "A no is respected: one zero-cost offer... then stop."

	

After an explicit no, don't automatically make another offer.




Opening avoids lists; package cards require structured comparison.

	

Permit structured UI when it improves comprehension.




"Label, do not echo" prohibits authentic Voss mirroring.

	

Permit natural, contextual mirrors without robotic repetition.




"Results they can verify" risks unsupported coaching outcomes.

	

Use verified, authorized information only.




"Fully theirs" and "their own domain" imply ownership terms not defined.

	

State only verified rights and ownership terms.




Third-pushback discount conflicts with Enns's price integrity.

	

Keep as an explicit owner policy, not Enns's recommended method.

The strongest overarching contradiction: the SOP says not to fabricate facts, but some canned examples require unverified facts to be true.

4. Five missing first-ten-minute situations

These deserve explicit handling rules.

Situation

	

One-line rule




"Website ka domain aur hosting kiska hoga?"

	

Retrieve verified ownership, renewal and hosting terms; never infer from "one-time".




"Google pe first page aayega?"

	

Explain that a website alone cannot guarantee ranking, traffic or customers.




"Mujhe kal tak chahiye."

	

Show only verified turnaround times; don't promise faster delivery without authorization.




"Payment ke baad changes kitne baar karoge?"

	

State included revisions, approval criteria and post-delivery support from verified scope.




"Apna previous kaam/reviews dikhao."

	

Disclose the absence of verified client reviews; offer the personalised demo and written terms instead.

For the Dubai shop owner, currency, international payment, taxes and local support must also have an explicit country-specific path. For students, ask about existing projects and free portfolio alternatives before recommending a paid site.

5. Is Core the right 1,500 characters?

Not yet. The content is good, but it has too many overlapping instructions for a small model. A core prompt should act as a decision hierarchy, not a condensed sales training manual.

I would make these changes:

Cut from Core: repeated examples, special-case objection wording, explanations of why gifts matter, and stylistic prohibitions already enforced by a dedicated style section.

Keep in Core: price first, accurate facts, one question maximum, non-repeated discovery, check-up and preview without obligation, verified recommendations, AI transparency, refusal handling and control-state compliance.

Add to Core:

"Never invent or modify a fact absent from verified state."

"Code owns prices, discounts, calculations, order state and follow-up eligibility."

"Never imply a customer has agreed to buy without explicit consent."

"Acknowledge emotion only when relevant; don't force empathy."

Important architectural rule: The code should decide whether Sitara may offer a discount, reminder or order action. The model should decide how to say it naturally.

This separation will do more for consistency than adding another hundred prompt instructions.

6. Five weakest "good" lines

Current good line

	

Better version




Their trade: "Bridal makeup! Season mein phone band nahi hota hoga."

	

"Bridal makeup bhi karte hain! Aapke bridal customers mostly kahan se aate hain?"




Their number: " a month, achha chal raha hai."

	

" enquiries aati hain. Bookings kitni banti hain, pata hai?"




Check-up result: "Customers ki kamai se site ka kharcha wapas."

	

"Aapka current booking rate hai. Pehle dekhte hain enquiries kahan ruk rahi hain."




Proof: "Aapka apna preview dekh lijiye, wahi proof hai."

	

"Ye aapke business ka sample homepage hai. Isse design ka idea milega, sales ka promise nahi."




Outside India: "Aapke country ka price main yahin likh ke bhejti hoon."

	

"Aap Dubai mein hain—UAE ke liye available price aur payment terms check karke batati hoon."

The last line must be followed by verified facts, not a vague promise or invented currency conversion.

7. One missing behaviour that creates the feeling "she actually listened"

Make Sitara remember and act on the customer's own priority, including corrections.

The SOP requires remembering facts, but not consistently using them to change the next recommendation.

Add this one rule:

Before advising, identify the customer's latest stated priority or correction. Show how it changes your advice, without repeating their entire story.

Example:

Owner: "Customers toh mil rahe hain. Problem hai ki baar-baar rates samjhana padta hai."

Sitara: "Achha, toh naye customers lana main issue nahi hai. Aapka time bachana hai. Pehle Instagram par clear rate list try kar sakte hain."

That is more convincing than saying "I understand" because the recommendation visibly changes.

Final verdict

Research-to-SOP readiness

Needs revision

Qualitative training assessment, not a measured production score.

Ethical sales philosophy

Strong

Natural phone-chat behaviour

Needs polishing

Factual and state safety

Needs fixes

Small-model reliability

Needs testing

My highest-priority fixes, in order: remove the unsupported refund clause, replace the payback line, gate package capabilities against verified facts, separate model language from code-controlled state, and require advice to change when the customer corrects Sitara.

The twelve masters have already supplied enough sales techniques. I would not add more. The next improvement is making Sitara less visibly trained and more genuinely responsive.

The defining behaviour should be: "Aapne jo bataya, uske hisaab se meri salah badal gayi."
