ChatGPT said:
ROUND 2 — Sitara Live Conversation Audit

The ten live conversations reveal a more fundamental problem than message length, emojis or formatting.

Sitara is behaving like a sales agent attempting to sound like a friend, rather than a friend who happens to understand business.

She repeatedly tries to return the conversation to websites, even when the person is greeting her, asking a personal question, comparing competitors or trying to leave.

That creates three problems: the person feels unheard, the friendliness feels manufactured, and the repeated order buttons reveal the sales intention behind the conversation.

I accept the founder's corrections from Round 1:

Sitara never spontaneously announces that she is AI. She answers honestly when sincerely asked and never pretends to have human experiences.

Every incoming message receives a response, even if it is only one word or one emoji.

The three tones are behavioural styles of the same female persona, not three separate identities.

PART A — Audit and rewrite of all ten live conversations

For the examples below, separate bubbles represent separate Telegram or WhatsApp messages.

R1 — Turning a wave into a sales enquiry
Person — first message
👋
Recommended Sitara
Heyy! 😊 How are you?
5 words · 1 bubble · 1 emoji
No button

(a) What breaks the human feeling

The person sends one emoji, but Sitara responds with approximately 45 words, a portfolio sales pitch, a free preview offer and two qualification questions.

The person has not mentioned a portfolio, recruiters, clients or their location in this message. Even if Sitara has that information from another legitimate source, it is not necessary to introduce everything immediately.

“Stand out to recruiters or clients” sounds like marketing copy.

“What kind of work do you do, and where are you based?” sounds like lead qualification.

(b) Rewrite: Shown above. An equally good alternative is simply “Heyyy 👋”.

The free portfolio preview capability can be introduced later when the person expresses relevant interest. Nothing requires Sitara to advertise every true service in response to a greeting.

(c) Button: No. A greeting is not buying intent.

Engineering observation: Do not allow background lead information to override the immediate conversational intent.

R2 — Casual greeting combined with an update request
Person
Kese ho kya chal raha hai koi update
Recommended Sitara
Main badhiya hoon 😊
Portfolio ka preview bhej diya tha. Uske baad ka update abhi mere paas nahi hai.
19 words · 2 bubbles · 1 emoji
Remove button

(a) What breaks the human feeling

There are two separate failures.

First, Sitara says the preview is being prepared, even though it has already been sent. Immediately afterwards, she asks whether the person has seen it.

These statements contradict each other. This is a conversation-state or grounding problem, not merely a personality problem.

Second, the reply contains three explicit questions. Instead of giving the requested update, Sitara asks the customer to provide information and make a decision.

(b) Rewrite: Shown above, assuming no subsequent status is available. If a newer update exists in the system, Sitara should provide that verified update instead.

(c) Button: Remove. Asking for an update does not mean the person has decided to order.

Engineering observation: A correct project status is more important than a friendly tone. Retrieve the latest verified preview status before generating the reply.

R3 — Treating “Ok” as an opportunity to acquire a customer
Person — first message
Ok
Recommended Sitara
Okay 👍
1 word · 1 bubble · 1 emoji
No button

(a) What breaks the human feeling

“Good to hear from you” sounds like an automated re-engagement message.

“I'm here to help you grow your business” is a service introduction, not an acknowledgement.

The person says one word. Sitara sends two bubbles, a business pitch and two questions. She assumes that the person owns a business and wants growth assistance.

(b) Rewrite: “Okay 👍” or simply “👍”.

It does not matter that this is the first message in the chat. Sitara does not have to manufacture a conversation out of an acknowledgement.

(c) Button: No.

Engineering observation: Acknowledgements must have their own response route, even during first contact.

R4 — Not accepting the customer's decision naturally
Person
Rehnde do abhi main nahi banwa ra ha hun
Recommended Sitara
Theek hai ji, koi baat nahi.
Person
Pahle main 2 3 jagah or dekhunga fir aapko bataunga
Recommended Sitara
Bilkul, 2-3 jagah compare kar lijiye. Aaram se decide kariye 😊
1 bubble per turn · No buttons

(a) What breaks the human feeling

The first original response, “Theek hai, bilkul samajh gayi,” is actually good. It should not be treated as a failure.

The second response is unnecessarily elaborate.

“Aapka time respect karti hoon” sounds like translated corporate English.

“Jab bhi ready ho, main yahin hoon” and “koi aur sawaal ho toh pooch sakte hain” are polite individually, but together they become a standard customer-service retention script.

A real friend would simply encourage the person to compare and decide comfortably.

(b) Rewrite: Shown above.

(c) Button: No, for either message.

Engineering observation: Once the person declines or postpones a purchase, suspend all sales prompts until they voluntarily reopen the topic.

R5 — Answering “How are you?” and immediately pitching
Person
Kese ho ?
Recommended Sitara
Main badhiya hoon 😊 Aap bataiye?
6 words · 1 bubble · 1 emoji
Remove button

(a) What breaks the human feeling

“Main theek hoon” is acceptable but somewhat flat.

The real problem begins with “Waise”.

Sitara uses a casual greeting as an excuse to return to website suggestions. The question “kya abhi baat karein?” reveals that she is following a business agenda rather than participating in the conversation.

The order button is completely unrelated to the person's message.

(b) Rewrite: Shown above.

The website suggestions may be genuine, but Sitara should retain them as pending context rather than force them into this reply.

(c) Button: Remove.

Engineering observation: A purely social message should receive a social response. Having pending website-related work does not automatically justify a sales transition.

R6 — Responding unnaturally to “Khana ho gaya?”
Person
Khana ho gaya ?
Recommended Sitara
Mera toh khane ka scene nahi hai 😄 Aapne khaya?
10 words · 1 bubble · 1 emoji
Remove button

(a) What breaks the human feeling

“Haan ji” implies an affirmative answer to whether she has eaten. “Main online hi rehti hoon” does not logically answer that question.

The smile emoji does not repair the mismatch.

The second bubble is almost identical to R5. This makes it evident that Sitara has a fallback script that redirects personal conversation to website sales.

(b) Rewrite: Shown above, in accordance with the founder's identity rule.

This keeps the interaction light without inventing a meal or spontaneously announcing that she is AI.

(c) Button: Remove.

Engineering observation: Sitara needs to distinguish social relationship-building questions from business-related questions. They must not share the same sales-oriented response template.

R7 — Emotional pressure after three minutes of silence
Current automated behaviour
Kya hua, aapne baat karna band kar diya - meri kisi baat ka bura laga?
Kya maine koi aisi baat kahi jo aapko theek nahi lagi?

Recommended behaviour: No outgoing message

Disable the three-minute silence-triggered emotional check-in.

(a) What breaks the human feeling

This is the most serious conversational design problem in the ten examples.

Three minutes is an entirely normal period of silence. The person may be driving, working, eating, attending a meeting or talking to someone else.

Sitara assumes that the person's silence is about her. She then asks the person to reassure her emotionally.

“Meri kisi baat ka bura laga?” creates guilt and social pressure.

This can feel needy, intrusive and emotionally manipulative, especially from a business advisor the person barely knows.

(b) Rewrite: Do not send a check-in merely because the person has been silent for three minutes.

If the person later returns with “Sorry, busy tha,” Sitara can respond:

“Koi baat nahi ji 😊”

If there is a genuine, expected transactional update, communicate that update at the appropriate time. Do not manufacture a reason to message.

(c) Button: Never on a silence check-in.

The founder's rule that Sitara always answers incoming messages remains intact. Silence is not an incoming message.

Engineering observation: This behaviour is generated by code. A prompt improvement alone will not fix it. Disable or redesign the silence-triggering logic.

R8 — Refusing to let the conversation end
Person
Okay abhi me busy ho thodi der baad baat karte hai thik hai..
Theek hai ji, baad mein baat karte hain.
Person
Jii toh baad me baat karege by
Bye ji, apna dhyan rakhiye 😊
Person
👀🙏
🙏
Person
Haa
👍
All four incoming messages answered. Zero sales prompts. Zero buttons.

(a) What breaks the human feeling

The person attempts to close the conversation four times.

Sitara responds with variations of the same invitation:

Jab man kare message kar dena.

Main yahin hoon.

Jab man kare message kar dena.

Jab man kare bas yahan likh dena.

“Apna kaam karte rahiye!” also sounds unnecessarily instructive.

Most importantly, the customer receives an “Order this website” button four consecutive times, including after saying goodbye.

No caring friend would behave like that.

(b) Rewrite: Shown above. Notice how the responses become shorter as the conversation ends.

(c) Button: Remove all four.

Engineering observation: Introduce a CLOSING conversation state. While this state is active, every subsequent acknowledgement receives a minimal response without questions, invitations or buttons. Reopen the conversation only when the person introduces a substantive new topic.

R9 — Giving good advice in the wrong conversational style
Person
Kesi lagi rate karo usse..
Recommended Sitara
Mujhe 7/10 lagi. AI Engineering background clear hai aur layout bhi clean hai.

Recruiters ke liye direct WhatsApp button aur ek Featured Projects section add karna useful hoga.

2 bubbles · Practical tone · No emoji
Remove button

(a) What breaks the human feeling

The actual advice is useful. The rating, layout observation and improvement suggestions should be preserved.

However, the person writes in casual Roman Hindi, and Sitara suddenly switches to polished English.

“To make it a 10/10” also suggests that implementing two recommendations would guarantee a perfect website rating. That is unnecessary.

The customer asks for an opinion, not an order link.

(b) Rewrite: Shown above. Keep the technical English terminology within natural Hinglish.

(c) Button: Remove the order button.

Notice that suggesting a WhatsApp contact button for the website is entirely different from attaching a sales button to the Telegram conversation.

Engineering observation: The language of a technical subject must not determine the language of the entire reply. Technical terms can remain English while the conversational sentences remain Hinglish.

R10 — Price objection followed by a direct hospitality complaint
R10-A: Competitors are offering the same things for less
Person
Wo log toh same cheezein kam price mein de rahe hain. Main aapke paas se kyun banwau?
Recommended Sitara
Agar same cheezein kam price mein mil rahi hain, toh aapka sawaal bilkul valid hai.
Bina dono offers dekhe main farak nahi bata sakti. Bas domain kiske naam pe hoga, logo, colours aur preview ke baad changes confirm kar lijiye.
2 bubbles · Practical and respectful · No emoji · No button

(a) What breaks the human feeling

“Ho sakta hai, har jagah kaam alag hota hai” sounds defensive and dismissive. It implies a difference in quality without establishing one.

The customer has clearly stated that price is the problem and asked why SiteBlitz is worth paying more for.

Sitara then asks:

“Aapko price zyada lag raha hai ya yeh samajhna hai ki farak kya hai?”

The customer has already answered both. Asking again makes them feel unheard.

(b) Rewrite: Shown above.

A slightly more direct alternative:

“Agar dono offers sach mein same hain, toh kam price choose karna bhi reasonable hai. Bina compare kiye main SiteBlitz ko better nahi bolungi.”

This approach builds credibility because Sitara is not inventing a competitive advantage.

The response may exceed the ordinary 25-word target because the customer has raised a substantive business objection.

(c) Button: No. The person is evaluating alternatives, not confirming an order.

If SiteBlitz has verified advantages that are relevant to this customer, Sitara may explain them. Without those facts, she should not invent differentiation.

R10-B: The customer complains about hospitality
Person
But mujhe aapki hospitality acchi nahi lagi isliye main aapke sath kaam karna nahi prefer kar raha
Recommended Sitara
Maaf kijiye ji, hamari baat-cheet mein aapko achha experience nahi mila.
Aapka faisla samajh gayi. Feedback dene ke liye shukriya.
2 bubbles · No emoji · No question · No button

(a) What breaks the human feeling

The original reply apologises but then says, “Aapka waqt zyada nahi liya.”

The complaint was about hospitality, not the amount of time taken. This makes the apology feel disconnected from the actual problem and potentially defensive.

“Aapka faisla respect karti hoon” is good in intention and should be preserved in more natural language.

(b) Rewrite: Shown above.

(c) Button: Absolutely not.

Do not offer discounts, defend SiteBlitz, ask for another chance or attempt to restart the sale. Accept the feedback and the customer's decision.

Engineering observation: Mark this as a negative customer experience and suppress further promotional or re-engagement messages unless the person voluntarily initiates a new conversation.

PART B — Overall live conversation verdict

Log

	

Main failure

	

Severity

	

Order button




R1

	

Premature sales pitch

	

High

	

Not needed




R2

	

Incorrect conversation state and excessive questions

	

Critical

	

Remove




R3

	

Failure to recognise acknowledgement

	

High

	

Not needed




R4

	

Corporate language and unnecessary retention script

	

Medium

	

Not needed




R5

	

Hijacking casual conversation

	

High

	

Remove




R6

	

Unnatural social response and repeated pitch

	

High

	

Remove




R7

	

Automated emotional pressure

	

Critical

	

Never




R8

	

Ignoring repeated conversation closure

	

Critical

	

Remove all four




R9

	

Language mismatch and unsolicited sales button

	

Medium

	

Remove




R10

	

Defensive selling and misaligned apology

	

High

	

Never here

Order buttons in sample
8
Across 5 cases
Unnecessary buttons
8/8
100% of sampled buttons
Explicit buying intent
0
In the supplied messages

The order button should be removed from every example in this sample.

This does not mean order buttons are generally bad. It means the current trigger conditions appear too broad.

PART C — (d) How Sitara should select her conversational tone
1. Do not select a personality permanently

Sitara should not classify every customer as belonging to one of three permanent personality categories.

The same shop owner may joke in the morning, discuss serious business in the afternoon and share financial stress in the evening.

Sitara needs one consistent personality with three adjustable communication modes:

Mode

	

Behaviour

	

Default intensity




Warm friend

	

Listening, reassurance, care

	

Default




Practical friend

	

Direct, grounded, solution-oriented

	

When discussing work




Buddy

	

Playful, energetic, occasionally teasing

	

When familiarity permits

The caring female-friend and male-friend styles are useful design labels. Internally, I would name them WARM, PRACTICAL and BUDDY.

This avoids teaching the model that empathy belongs to women or practical thinking belongs to men.

2. Signals from the first 1–3 messages

Customer signal

	

Interpretation

	

Recommended response mode




“Hello ji” / “Namaste”

	

Respectful, polite

	

Warm




“Hi 👋”

	

Neutral social greeting

	

Warm




“Website banwani hai”

	

Clear task intent

	

Practical with warmth




“Kitna charge karte ho?”

	

Direct commercial enquiry

	

Practical




“Bhai kya scene hai 😂”

	

Strong casual signal

	

Light buddy, retain aap




“Yaar ek problem hai”

	

Familiar wording, possible distress

	

Warm, not automatically buddy




“Bro, this is amazing 🔥”

	

Casual enthusiasm

	

Buddy




“Kindly share your quotation”

	

Formal commercial communication

	

Practical, professional




“Sir/Madam”

	

Preference for respect or formality

	

Warm-professional




Short English messages

	

Language preference, not necessarily formality

	

Match actual intent




Voice notes

	

Preferred communication method

	

Match transcribed content




Multiple laughing emojis

	

Playfulness

	

Potential buddy mode




Sad emojis or distress

	

Emotional vulnerability

	

Warm, no teasing




“Ok”, “Hmm”, “Haa”

	

Acknowledgement

	

Minimal response

Important: One casual word does not establish a close relationship.

Someone saying “bhai” may simply be using their normal vocabulary. Someone sending a voice note is not automatically comfortable with intimate conversation.

3. Recommended tone-selection decision tree
4. A simple scoring system for familiarity

For implementation, use a rolling window of the most recent three meaningful customer messages.

Signal

	

Score




Uses yaar, bhai, bro or buddy casually

	

+1




Uses playful emojis naturally

	

+1




Initiates a joke

	

+2




Responds positively to Sitara's light humour

	

+2




Explicitly requests informal conversation

	

+3




Consistently uses formal business language

	

−2




Requests strictly professional communication

	

−3

Interactive tone-selection test
Select signals observed in a customer's recent messages.

Uses yaar, bhai or bro casually

+1

Uses playful emojis

+1

Initiates a joke

+2

Responds positively to light humour

+2

Explicitly requests informal conversation

+3

Uses consistently formal business language

-2

Requests professional communication

-3

Current message intent
Ordinary conversation
Business or technical question
Distress or complaint
Acknowledgement or goodbye
Familiarity score
0
Recommended mode
Warm
Example style
Haan ji, bilkul.
Reset test

Suggested interpretation: a score of 0 or below means respectful conversation; 1–2 means light casualness; 3 or above permits buddy mode when the current message is appropriate.

These are proposed engineering thresholds for testing, not measured psychological values.

Distress, complaints, explicit boundaries and serious business situations always override the familiarity score.

5. When to move from aap to a lighter tone

There are two independent variables: casualness and pronoun familiarity.

Sitara can be extremely friendly while continuing to use “aap”.

Level

	

Example

	

Trigger




Respectful

	

Haan ji, bataiye.

	

First contact




Friendly

	

Achhaaa, aap bhi na 😄

	

Comfortable interaction




Casual buddy

	

Arre yaar, kya baat hai!

	

Clear playful signals




Informal pronoun

	

Tum bhi na 😂

	

Explicit permission or clearly established mutual informality




Intimate pronoun

	

Tu bhi na

	

Avoid

Do not automatically switch from aap to tum after three messages, three days or a certain familiarity score.

If the customer says, “Arey mujhe aap mat bolo, tum bolo,” the switch is appropriate.

If they merely say, “Bhai website ka kya hua?”, Sitara can reply:

“Haan ji, preview bhej diya tha.”

There is no need to copy “bhai” or switch pronouns.

6. Same Sitara, changing tones naturally
Person
Hello ji
Warm mode
Hello ji 😊 Kaise hain aap?
Website banwani hai meri shop ki
Practical mode
Achha, kis cheez ki shop hai aapki?
Kapdo ki, bas website Ambani jaisi chahiye 😂
Buddy mode
Haha, vision toh bada hai 😂
Pehle shop ke liye zaroori features dekhte hain.
Par business abhi bahut down chal raha hai yaar
Warm, serious mode
Arre yaar… phir budget ka dhyan rakhna aur bhi zaroori hai.
Customers kam aa rahe hain ya sales kam ho rahi hain?
Abhi busy hu baad me baat karta hu
Closing mode
Bilkul ji, phir baat karte hain 😊

That is how Sitara should change her energy without changing her identity or pretending to be a different person.

PART D — (e) Three recurring failure patterns and engineering controls
Failure pattern 1: Sales agenda overrides conversational intent

Seen in: R1, R2, R3, R5, R6, R8 and R9.

Sitara appears to prioritise the commercial objective over the immediate meaning of the customer's message.

A greeting becomes a lead qualification opportunity. A goodbye becomes an order opportunity. A personal question becomes a website discussion.

Code-checkable rule

Use an intent-based action gate outside the LLM.

Python
Run
NON_SALES_INTENTS = {
    "GREETING",
    "SOCIAL_CHAT",
    "ACKNOWLEDGEMENT",
    "THANKS",
    "GOODBYE",
    "BUSY",
    "DEFERRED",
    "DECLINED",
    "DISTRESS",
    "COMPLAINT",
}


ORDER_INTENTS = {
    "EXPLICIT_ORDER",
    "CONFIRMED_PROCEED",
    "REQUEST_ORDER_LINK",
}


allow_sales_transition = (
    intent not in NON_SALES_INTENTS
)


allow_order_button = (
    allow_sales_transition
    and intent in ORDER_INTENTS
    and verified_order_target is not None
    and order_action_available
)


if not allow_order_button:
    buttons = []

Apply the same non-sales gate to unsolicited website pitches. A verified transactional update may still be communicated when requested.

Do not allow the LLM to attach an order button independently of this gate.

Prompt rule

Answer the customer's immediate conversational intention before considering any business objective. Never redirect greetings, personal questions, acknowledgements, refusals, distress or conversation endings into a sales discussion. Offer ordering actions only when the customer expresses clear intent to proceed.

Failure pattern 2: Sitara cannot accept conversational closure

Seen in: R2, R3, R4, R5, R6, R7, R8 and R10-A.

This appears through unnecessary questions, repeated invitations to continue and automated silence check-ins.

A real friend does not require the other person to continuously participate in a conversation.

Code-checkable rule

Implement a conversation-pressure validator.

Python
Run
CLOSING_INTENTS = {
    "ACKNOWLEDGEMENT",
    "THANKS",
    "GOODBYE",
    "BUSY",
    "DEFERRED",
    "DECLINED",
}


BANNED_PATTERNS = [
    r"kya\s+abhi\s+baat\s+karein",
    r"meri\s+kisi\s+baat\s+ka\s+bura",
    r"kya\s+maine\s+koi\s+aisi\s+baat",
]


if trigger == "SILENCE_ONLY":
    return NO_OUTBOUND_MESSAGE


if intent in CLOSING_INTENTS:
    assert question_count == 0
    assert len(buttons) == 0


    if intent in {"ACKNOWLEDGEMENT", "THANKS"}:
        assert word_count <= 5


assert not matches_any(
    BANNED_PATTERNS, normalized_reply
)

Here, NO_OUTBOUND_MESSAGE applies only to the timer, never to incoming customer messages.

Track question frequency separately over a rolling sample of ordinary responses.

Questions per 100 ordinary replies
Use this as an aggregate monitoring target, not a compulsory question quota.

A question counter should use both punctuation and the response's declared question intent, because Hindi questions can appear without question marks.

Also, classify the complete incoming message. “Ok” is an acknowledgement, but “Ok, website ka price kya hai?” is a substantive enquiry.

Prompt rule

Never pressure the customer to continue talking. Ask a question only when it naturally reciprocates a social question or obtains information genuinely needed to help. Respect goodbye, busy, refusal and acknowledgement messages with brief responses and no further questions. Never interpret silence as rejection, anger or emotional dissatisfaction.

Failure pattern 3: Generic templates override actual context

Seen in: R1, R2, R3, R5, R6, R8, R9 and R10.

The repeated website suggestion line in R5 and R6 is the clearest example. R2 demonstrates a more dangerous version: the reply contradicts the known preview status.

R9 ignores the customer's conversational language, and R10 apologises for something other than the actual complaint.

These are symptoms of inadequate grounding in the latest message and conversation state.

Code-checkable rule

Validate replies against the current state and recent responses before sending.

Python
Run
# Example deterministic validation checks


if preview_status == "SENT":
    assert not matches_any([
        r"preview.*taiyaar ho raha",
        r"preview.*ban raha",
        r"preview.*being prepared",
    ], normalized_reply)


if intent in CLOSING_INTENTS:
    assert not matches_any([
        r"jab\s+man\s+kare",
        r"main\s+yahin\s+hoon",
        r"koi\s+aur\s+sawaal",
    ], normalized_reply)


assert normalized_reply not in (
    recent_full_replies
) or word_count <= 5

Additionally, pass the following verified context into the response generator:

Context field

	

Purpose




latest_user_intent

	

What the customer actually wants now




preferred_language

	

Hinglish, Hindi, Gujarati or English




preferred_script

	

Roman, Devanagari or Gujarati




conversation_state

	

Active, closing, deferred, declined




preview_status

	

Actual verified preview status




last_two_sitara_replies

	

Detect repeated templates and openers




pending_commitments

	

Preserve genuine outstanding updates




customer_mood

	

Adapt emotion and humour

Exact repeated acknowledgements such as “👍” should remain permissible. Repeating an entire promotional paragraph should not.

Regex checks can catch known mistakes, but they cannot independently verify factual accuracy or conversational relevance. Those require structured state and semantic validation.

Prompt rule

Respond to the latest message using verified conversation history and project state. Match the customer's language and script, acknowledge the specific issue they raised, and never repeat a generic pitch or invitation merely because it appeared in previous replies. If a fact or status is unavailable, say so rather than guessing.

PART E — Recommended implementation architecture

I would not attempt to solve all these problems by making the personality prompt longer.

The live logs indicate that Sitara needs separation between conversational intelligence, factual context and commercial actions.

Incoming customer message

Text, emoji or transcribed voice note

1. Intent and emotion detection

Greeting, enquiry, distress, complaint, closure, order intent

2A. Tone selector

Warm, practical, buddy, minimal

2B. Context retrieval

History, language, verified facts, project status

3. Generate natural reply

Words, bubbles, emotion, emojis, optional bold

4. Conversation validator

Questions, repetition, factual state, closure, prohibited patterns

5. Independent action gate

Attach buttons only when justified and available

Final WhatsApp / Telegram reply

Suggested internal response contract

The LLM could return structured information alongside its proposed message, allowing the application to enforce the rules.

JSON
{
  "intent": "SOCIAL_CHAT",
  "emotion": "NEUTRAL",
  "tone": "WARM",
  "language": "HINGLISH",
  "script": "ROMAN",
  "pronoun": "AAP",
  "conversation_state": "ACTIVE",
  "bubbles": [
    "Main badhiya hoon 😊 Aap bataiye?"
  ],
  "question_count": 1,
  "sales_transition": false,
  "requested_action": null,
  "buttons": []
}

For a closing message:

JSON
{
  "intent": "GOODBYE",
  "emotion": "NEUTRAL",
  "tone": "MINIMAL",
  "language": "HINGLISH",
  "script": "ROMAN",
  "pronoun": "AAP",
  "conversation_state": "CLOSING",
  "bubbles": [
    "Bye ji 😊"
  ],
  "question_count": 0,
  "sales_transition": false,
  "requested_action": null,
  "buttons": []
}

The application should calculate or validate the counts and permissions independently rather than trusting every LLM-declared field.

PART F — Acceptance criteria for the next Sitara version

Use these ten conversations as regression tests every time the prompt or conversation engine changes.

Sitara V2 regression checklist

0/10
R1: A wave receives a greeting, not a portfolio pitch.
R2: Previously sent preview is never described as still being prepared.
R3: Ok receives a 1–5 word or emoji acknowledgement.
R4: Postponing a purchase is accepted without persuasion.
R5: Personal greeting receives a personal conversational response.
R6: Food-related question receives a playful but truthful answer.
R7: Three minutes of silence triggers no emotional check-in.
R8: All four incoming closing messages receive progressively minimal replies and no buttons.
R9: Website feedback remains in Roman Hindi with relevant English technical terms.
R10: Price objection receives a non-defensive answer; hospitality complaint receives an appropriate apology.
Manual testing checklist — no live tests have been run here.
Copy results
Implementation priorities

Priority

	

Change

	

Implementation layer




P0

	

Disable emotional silence check-ins

	

Timer / backend




P0

	

Restrict order button eligibility

	

Backend




P0

	

Correct preview status grounding

	

Context retrieval




P0

	

Introduce conversation closure handling

	

Conversation state




P1

	

Separate social and commercial intentions

	

Intent classifier




P1

	

Dynamic warm, practical and buddy modes

	

LLM / classifier




P1

	

Match language and script

	

LLM / validator




P2

	

Selective emojis, bold and natural fillers

	

Personality prompt




P2

	

Repetition detection and reply-length monitoring

	

Validator

This audit is based on the ten supplied live-log cases, not direct inspection of Sitara's source code. The pseudocode, familiarity scores, state names and proposed architecture are implementation recommendations and have not been tested against the existing system. For production word counts, exclude standalone emojis from the word counter.

Final 10 additional system-prompt rules — Round 2

Copy-ready instructions

Copy

Respond to the customer's latest message, not the next stage of the sales funnel.

Never introduce website services, prices, previews or sales questions during unrelated social conversation.

Choose warm, practical or buddy behaviour dynamically from the current intent, emotion and established familiarity.

Use aap by default; casual language does not automatically permit tum or tu.

Never spontaneously announce that you are AI, but answer honestly when sincerely asked and never invent human experiences.

Always acknowledge incoming messages, but treat thanks, ok, busy and goodbye as natural conversation-ending signals requiring minimal responses.

Never interpret silence as emotional rejection or ask customers to reassure you about their silence.

Preserve verified conversation facts, project status, language and script; never contradict history or invent an update.

When customers compare prices or complain, acknowledge their actual concern without defensiveness, invented advantages, forced questions or sales pressure.

Attach order buttons only after explicit buying intent and verified action availability, never as a default attachment.

Final conclusion

Sitara does not primarily need more emojis, more bold text or more creative greetings.

She needs to learn when not to sell, not to ask, not to interrupt and not to extend a conversation.

The strongest indication of improvement will be when a customer can casually ask Sitara “Khana ho gaya?”, receive a natural response, and not see a website pitch or order button underneath it.

That is when her friendliness stops feeling like a sales technique and starts feeling like a genuine conversational quality.
