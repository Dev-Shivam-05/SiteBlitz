ChatGPT said:
ROUND 3 — Sitara Button Intelligence & Telegram UX

The measured 73% button rate confirms a major reason why Sitara feels like a bot despite improvements to her conversational language.

A real friend does not offer a purchase option underneath every sentence.

The fundamental architecture change should be:

Project state determines which actions are available. Conversation intent determines whether those actions should be displayed.

Having a preview ready makes ordering possible. It does not make ordering relevant to every conversation.

1. Review of your draft rules (a)–(e)

Rule

	

Verdict

	

Required adjustment




(a) No keyboards during social and emotional conversations

	

AGREE

	

Classify the complete message, not individual words. “Hi, payment kaise karu?” is a payment enquiry, not just a greeting.




(b) Order button only when the user asks for the next step

	

CHANGE

	

The model's intent classification alone is insufficient. Require evidence from the customer's actual words and verified conversation context.




(c) Package card only for relevant pricing enquiries

	

CHANGE

	

A special price should trigger a card only when relevant, verified and not already presented. Never automatically repeat a card.




(d) Status button only for status, timeline or payment enquiries

	

CHANGE

	

Answer the actual question in text first. Show a button only if it provides additional useful information or a relevant action.




(e) Keep existing transaction decision points

	

CHANGE

	

Keep the preview, quotation and order controls, simplify /start, and manage expired or completed actions.

Rule (a): Social conversations must be button-free

Fully agree for messages that are exclusively social, emotional or conversation-ending.

Customer message

	

Button




Kaise ho?

	

None




Khana khaya?

	

None




Thank you

	

None




Aaj pehla order aaya!

	

None




Aaj ek bhi customer nahi aaya

	

None




Bye, baad mein baat karte hain

	

None




👍

	

None




Hi, website ka payment kaise karu?

	

Relevant payment or order action




Thanks, ab order kaise karna hai?

	

Relevant order action

Do not use a simple keyword blacklist that blocks everything containing “Hi” or “Thanks”.

Also, an emoji such as 👍 should not independently authorise a purchase or payment.

Rule (b): Ordering eligibility

There is an important difference between interest, intent and confirmation.

Customer's words

	

Classification

	

Show order button?




Website achhi lagi

	

Appreciation

	

No




Mast hai 🔥

	

Appreciation

	

No




Kitna charge hai?

	

Price enquiry

	

No — packages may be relevant




Sochke batata hoon

	

Deferred decision

	

No




Aage kya karna hai?

	

Next-step enquiry

	

Yes, if ordering is the relevant next step




Kaise shuru karein?

	

Process enquiry

	

Yes, if context is clear




Order karna hai

	

Buying intent

	

Yes




Let's do it

	

Buying intent

	

Yes, if the referenced offer is clear




Payment kaise karna hai?

	

Payment enquiry

	

Show the appropriate next action




Haan

	

Context-dependent

	

Only if responding unambiguously to a specific decision

The model must not confuse positive sentiment with buying intent.

A useful implementation would require the model to return an evidence field:

JSON
{
  "intent": "ORDER_INTENT",
  "evidence": "order karna hai",
  "requested_action": "START_ORDER",
  "confidence": "HIGH"
}

The backend then verifies whether the action is valid for the current customer, preview and offer.

Rule (c): Package cards

Agree with the main principle.

Do not show the same package card simply because the customer mentions price again.

 Wrong

Price jyada hai.

Choose your package

Launch
Business
Custom quote

 Correct

Price jyada hai.
Haan ji, samajh gayi. Budget ka dhyan rakhna bhi zaroori hai.
Pehle dekhte hain ki kaunse features aapke liye zaroori hain.
No buttons.

Show the package card again only when the customer requests it, wants to compare packages, or needs to see genuinely updated pricing or inclusions.

Rule (d): Status buttons

The customer should not have to press a button to obtain an answer Sitara already knows.

For example, assuming the verified order status is design in progress:

Wrong

Meri website ka kya hua?
Aap apna status check kar sakte hain.

See status

Correct

Meri website ka kya hua?
Haan ji, abhi website ka design chal raha hai.

View project details

Optional, only if additional details exist.

If the person asks about payment, provide verified payment information rather than automatically displaying a generic status button.

Rule (e): Review all eight button locations

Location

	

Decision

	

Recommendation




(1) /start

	

Change

	

Maximum two main actions; move voice settings elsewhere.




(2) Preview video

	

Keep

	

Order, request changes and packages are relevant to the preview.




(3) Package card

	

Keep conditionally

	

Show only when relevant to a package decision.




(4) Model detects buying intent

	

Restrict

	

Verify intent and display the correct next action, not every available action.




(5) Post-preview replies

	

Remove automatic trigger

	

Require fresh, contextual buying or next-step intent.




(6) Post-order replies

	

Remove automatic trigger

	

Show only for relevant project enquiries.




(7) Custom quote

	

Keep

	

Acceptance is a genuine decision point; validate quote version and validity.




(8) Order confirmation

	

Keep

	

Explicit confirmation and necessary contact collection are appropriate.

Is /start too much for a first impression?

Yes, slightly. Three buttons are not inherently excessive, but they communicate three different priorities before establishing a relationship.

Especially Voice notes on/off. That is a preference setting, not the primary reason someone has started chatting.

Telegram's own bot guidelines distinguish first-contact introductions, settings, natural conversation and message-specific actions. Settings can be accessible through /settings or the command menu rather than occupying the first conversational message. 
Telegram
+1

Current first impression
Welcome to SiteBlitz!

Free preview

Packages

Voice notes on/off

Feels like entering an application.
Recommended first impression
Heyy! Main Sitara, SiteBlitz se 😊
Website, app ya kisi digital help ke baare mein baat karni ho toh bataiye.

Free website preview

View packages

Feels like starting a conversation, with optional shortcuts.

If someone enters through a link specifically advertising the free preview, showing only the free preview button may be even better.

For ordinary “Hi” messages after /start, show no buttons.

2. Target button rate and hard frequency limits
Current measured button rate
73.3%
11 out of 15 replies
Recommended normal conversation target
5–15%
Approximately 1 button-bearing reply in every 7–20 turns.
Recommended targets by conversation type

Conversation type

	

Target button rate




Casual conversation

	

0%




Emotional conversation

	

0%




General business discussion

	

0–10%




Product exploration

	

10–25%




Active checkout

	

As required




Normal mixed conversation overall

	

5–15%

These are recommended product-design targets, not measured WhatsApp or Telegram industry averages.

Hard frequency rules

I recommend a five-reply cooldown for unsolicited or proactively suggested keyboards.

After displaying an optional keyboard, allow four ordinary response turns before displaying another optional keyboard.

Exceptions are explicit customer requests, actual transaction steps, newly requested previews, package selections, custom quotes and confirmations.

The customer should never be prevented from completing an order because of an artificial frequency limit.

Button frequency evaluator
Total assistant response turns

15

Turns containing a keyboard

11

Button rate
73.3%
Evaluation

Too frequent for normal chat

Reset to current baseline

For your 15-case human-feel evaluation, if only one or two cases represent genuine decision points, the new score should be 1/15 or 2/15.

Do not force buttons into the remaining cases to meet a target.

How to measure correctly

Count an assistant response turn, not individual bubbles.

If Sitara sends three bubbles, three screenshots and a video in response to one customer request, and only the video has a keyboard, count that as one button-bearing turn.

Track these additional metrics:

Metric

	

Target




Irrelevant keyboards

	

0%




Keyboards during social-only messages

	

0%




Duplicate keyboards within one turn

	

0%




Buttons pointing to expired actions

	

0%




Legitimate requested actions blocked

	

0%

Button relevance is more important than button frequency.

3. Button labels: friendly words or plain actions?

Use friendly words in the conversation and clear actions on the buttons.

The message is Sitara's personality. The button is functionality.

A button should tell the person exactly what will happen when they press it.

Avoid

	

Recommended




Haan, aage badhte hain 😊

	

Choose package




Chalo shuru karte hain 🚀

	

Start order




Mujhe ye pasand hai!

	

Order this website




Kuch aur dekhna hai

	

View packages




Thoda change karna hai

	

Request changes




Haan ji, mera order dikhao

	

View order status




Bilkul, main ready hoon

	

Accept quote




Yes, let's go! 🔥

	

Confirm order




Mera number le lo

	

Share phone number

The exact label should match what the action really does. If “Order this website” only opens a package selection screen, “Choose package” is more accurate.

Recommended label specifications

Parameter

	

Recommendation




Words

	

1–4




Ideal character count

	

8–20




Design maximum

	

25 characters




Side-by-side buttons

	

Prefer 10–16 characters each




Emojis

	

Zero by default




Capitalisation

	

Sentence case




Exclamation marks

	

Avoid




Buttons per keyboard

	

1–3




Primary actions

	

Maximum one

The character limit above is a UX recommendation, not a Telegram API label limit.

Localise labels if appropriate. For example, “Order karein”, “Changes batayein” and “Packages dekhein” are acceptable in Hinglish. Do not randomly alternate the label language throughout one conversation.

Recommended final labels for Sitara
After website preview

Order this website

Request changes

Packages

Package selection

Launch

Business

Custom quote

Order confirmation

Confirm order

Change package

Contact collection
Order ke coordination ke liye aapka phone number chahiye.

Share phone number

These are illustrative layouts, not live controls.

Do not use flashing urgency, promotional emojis, artificial countdowns or bright success styling to pressure the person into buying.

4. What should text do when there is no button?

The conversation must remain fully functional without buttons.

However, do not replace every removed button with a verbal call to action. That would reproduce the same sales-pressure problem in another form.

When the user has a clear decision to make

Situation

	

Natural text




Selecting a package

	

Aap Launch ya Business mein se jo package chahte hain, uska naam bata dijiye.




Approving the preview design

	

Design theek lag raha hai toh bata dijiye.




Requesting changes

	

Jo bhi change chahiye, yahin likh dijiye.




Starting an order

	

Agar order shuru karna hai toh bata dijiye.




Requesting custom quotation

	

Aap apni requirements bata dijiye.




Checking an order

	

Aapko kis cheez ka update chahiye?




Delaying a decision

	

Haan ji, aaram se decide kariye.




Comparing competitors

	

Bilkul, compare karna achha hai.

When not to use “bas haan likh dijiye”

“Bas haan likh dijiye” is useful only when the meaning of “haan” is completely unambiguous.

For example:

“Aapko blue colour wala design pasand hai? Agar haan, toh bata dijiye.”

That can be appropriate for a reversible design preference.

But for an actual order confirmation, a generic “haan” should not be interpreted as agreement to a price, payment terms or delivery commitment unless those specific terms have been clearly presented and the response unambiguously confirms them.

Use a proper confirmation step for consequential actions.

Three decision-point examples
Case A — Appreciation, no buying intent
Website mast bani hai 😍
Areyy waah! Achha laga ki aapko pasand aayi 😊
No question. No button. No verbal sales CTA.
Case B — Wants a design change
Thoda change karna hai
Haan ji, bilkul. Kya change chahiye bataiye.
No button required — natural text is sufficient.
Case C — Explicit next step
Achha, ab order kaise karna hai?
Bilkul ji 😊 Pehle aap apna package select kar lijiye.

Choose package

Button appropriate if it opens the available package choices.

The rule: Never replace an unnecessary button with an equally unnecessary question.

5. Bold and native Telegram quotes
Bold — agree with the existing rule

Keep the Round 1 settings:

Parameter

	

Recommended value




Frequency

	

10–15% of ordinary replies




Maximum bold phrases

	

1




Words per phrase

	

3–10




Greetings and acknowledgements

	

Never




Important advice

	

When helpful




Confirmed price or deadline

	

When helpful

For implementation, Telegram supports bold and block quotations through its formatting entities, MarkdownV2 and HTML formatting. Ensure your rendering layer escapes text correctly rather than passing arbitrary model-generated Markdown directly into the API. 
Telegram
+1

Native Telegram quote blocks

There are three distinct ways to quote someone. They should not be treated as interchangeable.

Option 1 — Natural inline quotation
Aapne bola “enquiry nahi aati”. Toh pehle ye samajhte hain ki website par visitors aa rahe hain ya nahi.

Best for ordinary conversation.

Option 2 — Native block quotation

Domain mere naam pe hona chahiye.

Haan ji, is requirement ko quotation mein clearly mention karna zaroori hai.

Useful for precise business requirements.

Option 3 — Native reply to an earlier message

Customer

Contact form bhi add karna hai.
Haan ji, ye requirement bhi note kar lete hain.

Useful when responding to an earlier message among several topics.

When native quotes help

Situation

	

Native quote?




Person sends five requirements in one message

	

Yes, selectively




Clarifying an earlier specification

	

Yes




Discussing a quotation condition

	

Yes




Responding to one of several older messages

	

Yes




Correcting a misunderstanding

	

Sometimes




Kaise ho?

	

No




Thank you

	

No




Sad or emotional disclosure

	

Generally no




Casual jokes

	

Generally no




Angry complaint

	

Usually no; it may feel like arguing against their words

My recommendation is to use native quote blocks in approximately 0–5% of normal conversation turns. Use short inline quotations more often when they naturally demonstrate understanding.

Telegram supports quoting an exact portion of an original message through reply parameters, separately from displaying a formatted blockquote. Use a native reply when the purpose is referencing an earlier message, rather than manually duplicating its text. 
Telegram
+1

Never invent quotation text or quote something merely to make a short message look more sophisticated.

6. Revisiting the ten real replies from Round 2

Knowing that the buttons were being attached by code changes the root-cause analysis substantially.

Sitara may generate an acceptable conversational response, but the application can destroy its tone afterwards by attaching an irrelevant commercial action.

Log

	

Effect of the button information




R1 — 👋

	

Still a prompt and intent failure. No button was needed, but the reply itself was a sales pitch.




R2 — Update request

	

Both a state-grounding failure and an action-relevance failure. Order button makes the reply feel like a forced purchase transition.




R3 — Ok

	

Primarily an intent-classification failure.




R4 — Not buying now

	

The first reply was acceptable. Any later order CTA would undermine the customer's decision.




R5 — Kaise ho

	

The button reveals the commercial intention behind the casual greeting.




R6 — Khana ho gaya

	

Particularly unnatural: a personal question followed by a purchase button.




R7 — Silence check-in

	

Separate backend automation failure. Fix the timer, not just the buttons.




R8 — Goodbye sequence

	

The clearest example of backend behaviour overriding conversation intent. Four consecutive order keyboards despite four closing messages.




R9 — Rate my website

	

The actual advice is useful, but the sales button makes the feedback appear commercially motivated.




R10 — Hospitality complaint

	

Removing buttons alone is insufficient. Sitara must also acknowledge the actual complaint and respect the refusal.

R8 becomes especially important

Before

Abhi busy hoon

Theek hai ji.

Order this website

Baad mein baat karege, bye

Jab man kare message kar dena.

Order this website

👀🙏

Haan, bilkul 😊

Order this website

Haa

Achha, theek hai.

Order this website

After

Abhi busy hoon

Theek hai ji, baad mein baat karte hain.

Baad mein baat karege, bye

Bye ji 😊

👀🙏

🙏

Haa

👍

Conversation naturally winds down. Every incoming message is answered.

The most revealing thing is that all four original replies had a button, regardless of their meaning.

That tells us the final rendering layer needs conversational awareness, not just the LLM.

7. Additional technical rules I would add
A. Separate available actions from displayed actions

The old logic appears to operate like this:

Python
Run
if preview_sent:
    show_order_button()


if order_confirmed:
    show_status_button()

Replace that with:

Python
Run
available_actions = get_valid_actions(project_state)


requested_action = detect_requested_action(
    latest_user_message,
    conversation_context
)


displayed_actions = []


if (
    requested_action in available_actions
    and action_is_relevant
    and not conversation_is_closing
    and not keyboard_already_sent_this_turn
):
    displayed_actions = [requested_action]

Dedicated preview, package, quotation and checkout cards can have their own approved sets of actions.

The model proposes. The backend validates. The renderer displays.

B. Give every keyboard a lifecycle

An important Telegram-specific issue: removing buttons from future replies does not necessarily remove buttons from older messages.

Telegram allows inline keyboard markup to be edited using editMessageReplyMarkup. Custom reply keyboards can also be removed explicitly. 
Telegram
+1

Event

	

Required behaviour




Preview replaced

	

Invalidate obsolete preview order controls




Package price changed

	

Invalidate old price confirmation controls




Custom quote expired

	

Remove acceptance button




Quote accepted

	

Prevent duplicate acceptance




Order confirmed

	

Remove previous confirmation button




Order cancelled

	

Invalidate related transactional actions




Number collected

	

Remove contact-sharing keyboard




User abandons checkout

	

Hide unnecessary reply keyboard




User presses old button

	

Revalidate action before processing

Bind transactional callbacks to the relevant customer, preview, quote or order identifier. Do not allow repeated taps to create duplicate orders.

For the phone number collection step, Telegram's contact-sharing button uses a custom reply keyboard. Set one_time_keyboard appropriately and explicitly remove the keyboard after collection or cancellation. Explain why the number is needed, and avoid asking again if a verified number is already available. 
blogfork.telegram.org
+1

C. One keyboard owner per turn

Every response turn should have a single component responsible for deciding whether to attach a keyboard.

Customer message

Intent + current conversation state

What does the person actually want?

Reply generator

Natural text

Action eligibility

Valid and relevant controls

Central keyboard controller

Intent gate · Deduplication · Cooldown · Action validation

Ordinary chat

Text only

Real decision point

Text + relevant keyboard

Neither the preview system, order system nor LLM should independently attach a second keyboard after the controller has already made its decision.

Round 3 final acceptance targets

Metric

	

Before

	

Target




Overall button rate

	

73.3%

	

5–15% in normal conversation




Automatic post-preview order button

	

Every reply

	

Disabled




Automatic post-order status button

	

Every reply

	

Disabled




Social conversation buttons

	

Present

	

0%




Emotional conversation buttons

	

Present

	

0%




Duplicate keyboards

	

Possible

	

0%




Buttons at genuine decision points

	

Available

	

Preserve




Natural text alternatives

	

—

	

Always available




Unsolicited emotional check-ins

	

Previously present

	

0

The target ranges, cooldown and label-length recommendations are my proposed defaults for testing. I have not inspected the newly changed code or run the 15-case evaluation after your changes, so improvement has not yet been verified.

Final button rules — developer-ready

SITARA BUTTON POLICY V3

Copy

Default to no keyboard; show buttons only for a relevant user-requested action or a genuine transactional decision point.

Never attach keyboards to purely social, emotional, acknowledgement, refusal, complaint, busy, goodbye or emoji-only messages; classify the complete message and honour explicit stop requests.

Preview sent and order confirmed are eligibility states, never automatic button triggers; validate current customer intent and action availability independently of the LLM.

Allow at most one keyboard per assistant response turn; apply a five-turn cooldown to proactive keyboards, exempting explicit requests and necessary transaction steps.

Keep button labels action-specific, 1–4 words, preferably under 25 characters, with no promotional emojis and no more than three choices.

Answer questions directly in text and support natural-language alternatives; never replace an unnecessary button with an unnecessary sales CTA.

Bind every transactional action to a valid customer, object and version; invalidate stale controls, prevent duplicate execution, and remove contact-sharing keyboards after use or cancellation.

Monitor a 5–15% button rate in normal conversations, zero irrelevant keyboards, and zero blocked legitimate actions; do not force a numerical quota.

The design philosophy for Sitara should be:

Conversation first. Convenience second. Conversion third.

Buttons should make it easier for customers to do something they already want to do, not repeatedly remind them of what SiteBlitz wants them to do.
