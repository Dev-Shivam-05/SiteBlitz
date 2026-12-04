ChatGPT said:
SITARA — Harsh Production Review, Round 1

Product: SiteBlitz AI Sales Advisor
Test case: Rasoi Hub, Navsari, Gujarat
Review basis: Friend's conversation, 17 documented problems, reported system architecture, current preview contact sheet and proposed V3 video.

NO-GO FOR PRODUCTION
Controlled internal testing only

I agree with your friend's conclusion. However, I disagree that the video alone is the biggest problem.

Sitara currently has three fundamental failures:

Listening failure: She receives instructions but does not execute them correctly.

Experience failure: She makes the customer wait and repeatedly delivers an unsatisfactory result.

Conversion failure: When the customer finally becomes ready to purchase, she does not know how to close the sale.

Even an outstanding video cannot compensate for these three failures.

The customer effectively experienced the opposite of what SiteBlitz wants to communicate: instead of simple, reliable, cost-effective and efficient service, he experienced delays, repetition, confusion and poor execution.

1. Rank the friend's problems by customer abandonment risk
HAT 1 — The Prospect

Simulated perspective of a Gujarat small-business owner:

Bhai, website banwane se pehle hi mujhe itni baar samjhana pad raha hai. Maine sirf colour change karne bola tha. Agar demo banane mein itni dikkat hai, toh payment karne ke baad meri actual website ka kya hoga?

Aur jab main design ki complaint kar raha hoon, tab aap mujhe ₹17,999 ka package bata rahe ho. Meri baat sun toh lo pehle.

As a real prospect, I would probably have abandoned this conversation much earlier than your friend did.

Your friend continued because he was testing the product. An ordinary customer has no such obligation.

HAT 2 — The Production Reviewer

Verdict: Agree with most of the original severity classifications, but several problems must be escalated.

Rank

	

Original problem

	

Severity

	

Production impact




1

	

#4 — Colour change never executed

	

Blocker

	

Destroys confidence in actual service delivery




2

	

#1 — Replies take 50 seconds to 4 minutes

	

Blocker

	

Customer abandons the conversation




3

	

#2 — Queue answers outdated messages

	

Blocker

	

AI appears incapable of listening




4

	

#6 — Cannot close a ready buyer

	

Blocker

	

Direct revenue loss




5

	

#7 — Unconvincing preview video

	

Blocker

	

Core sales demonstration fails




6

	

#5 — Price card during complaint

	

Blocker

	

Appears interested only in payment




7

	

#3 — Robotic fallback repeating user words

	

Blocker

	

Makes clear instructions seem misunderstood




8

	

#10 — Promises work without executing it

	

Blocker

	

Breaks trust




9

	

#8 — Incorrect business name

	

Blocker

	

Personalised preview becomes embarrassing




10

	

#11 — Change button has no meaningful action

	

Blocker

	

Customer becomes trapped in a loop




11

	

#12 — Emotional guilt-trip follow-up

	

Major

	

Intrusive and unprofessional




12

	

#9 — Unexpected language/script changes

	

Major

	

Reduces readability and personalisation




13

	

#13 — Poor complaint recovery

	

Major

	

Missed opportunity to recover trust




14

	

#14 — Empty acknowledgements

	

Major

	

Adds frustration without progress




15

	

#15 — Unrelated industry portfolio

	

Major

	

Weakens industry-specific credibility




16

	

#17 — Grammar mistakes

	

Minor

	

Makes the service look less professional




17

	

#16 — Generic greeting

	

Minor

	

Weak initial engagement

The transcript supports these failures, including repeated colour complaints, incorrect routing, delayed answers and an unsuccessful buying-process response. 
Pasted text.txt

Where your original severity is wrong

Problem

	

Original

	

Revised

	

Reason




Wrong business name

	

S2

	

Blocker

	

A personalised website cannot have the wrong brand name.




False progress messages

	

S2

	

Blocker

	

Never say a preview is being generated unless a real job has started.




Nonfunctional change button

	

S2

	

Blocker

	

A customer-facing button must have a meaningful outcome.




Unrelated portfolio example

	

S3

	

Major

	

A car-rental website does not establish restaurant design capability.

The most important psychological insight: The customer is not only evaluating the website. He is evaluating how SiteBlitz will treat him after taking his money.

Every interaction before payment is evidence of the service he expects after payment.

2. Latency and the per-message queue
HAT 1 — The Prospect

Main restaurant chala raha hoon. Mere paas customer bhi khade hain. Main website banwane ke liye 3 minute phone lekar nahi baith sakta. Dusri company ko message karna zyada easy hai.

HAT 2 — The Production Reviewer

Agree: Merge burst messages. Disagree: Optimising only the model will solve the latency problem.

The current architecture is fundamentally unsuitable for real-time sales conversations.

A 27B model taking 8–56 seconds, processing a roughly 12,500-token prompt, followed by validation, retries and possible Gemini rescue, creates unpredictable response times.

On top of that, the system processes every message independently.

For example:

At 21:08:49, the customer complained about the design.

At 21:13:17, Sitara responded with pricing.

At 22:08:10, the customer asked about the buying process.

At 22:12:23, Sitara gave an incomplete answer.

Both waits exceeded four minutes. 
Pasted text.txt
Pasted text.txt

2.1 Recommended production latency standards

These are proposed SiteBlitz performance targets, not measured industry benchmarks.

Operation

	

Target

	

Maximum acceptable




Button acknowledgement

	

0.3–1 sec

	

2 sec




Greeting

	

1 sec

	

2 sec




Package or pricing question

	

1–2 sec

	

3 sec




Order process question

	

1–2 sec

	

3 sec




Regular AI conversation

	

2–5 sec

	

10 sec




Complex objection handling

	

5–8 sec

	

12 sec




Preview generation starts

	

1–2 sec

	

3 sec




First complete preview

	

15–30 sec

	

40 sec




Colour-only revision

	

5–15 sec

	

25 sec




Local video rendering

	

10–15 sec

	

Under 20 sec

Current vs proposed preview performance
End-to-end preview delivery, including generation and upload

Current

105 seconds

Target

30 seconds

Required reduction
71.4%
Required improvement
3.5× faster
2.2 Replace the current queue architecture

Instead of answering each message separately, Sitara should operate on the latest complete customer intent.

Exact queue rules

Wait 1.2 seconds for additional messages before processing a normal text message.

Limit the burst collection window to 3 seconds.

Combine all newly received messages into one logical turn.

If a new message arrives during AI inference, revalidate the pending response against the latest customer state.

Discard responses that contradict newer instructions.

Do not coalesce away payment confirmations, order events, cancellation requests or distinct button actions.

If a customer changes the design while a preview is rendering, invalidate the obsolete preview version.

Never deliver an outdated preview simply because its rendering completed first.

2.3 Introduce a fast path and a reasoning path

Not every message requires a large language model.

Incoming customer message

Intent router + conversation state

Fast path

Deterministic responses and actions

Pricing

Order process

Payment terms

Colour changes

Button actions

Simple acknowledgements

Target: 1–3 sec

Reasoning path

AI model when necessary

Complex objections

Unusual requirements

Business understanding

Personalised copy

Ambiguous requests

Detailed advice

Target: 3–10 sec

Prices, refund terms, colour selection, order stages and preview status should not be improvised by the AI model.

They should come from structured, validated application state.

2.4 What Sitara should say while generating a preview

When a real generation job starts:

Rasoi Hub ke liye aapki free website ka demo bana rahi hoon. Isme aapka naam, restaurant style aur WhatsApp ka option dikhega.

If the job crosses 15 seconds and is still active:

Aapka demo taiyaar ho raha hai.

Use a single status message that can be updated, rather than repeatedly sending new messages.

If generation fails or crosses the 40-second deadline:

Demo abhi generate nahi ho paya. Aap ek baar phir try kar sakte hain.

Buttons: Retry · Cancel

Do not repeatedly apologise. Do not invent progress percentages. Do not claim something is almost ready when the application does not know that.

3. Kill the robotic fallback, incorrect price card and repeated answers
HAT 1 — The Prospect

Maine bola colour pasand nahi. Isme samajhne jaisa kya hai? Tum wahi baat mujhe wapas kyun bol rahe ho?

HAT 2 — The Production Reviewer

Agree: These behaviours must be removed at application level, not merely through a better system prompt.

3.1 Remove the fallback that repeats customer words

Actual failure:

Maaf kijiye, main ek hi baat dohra rahi thi. Aap "I don't liked the colour" ke baare me pooch rahe hain, sahi samjhi?

Severity: Blocker.

Why customers leave: Sitara asks for confirmation when the intended action is already obvious.

Smallest concrete fix: Delete this generic fallback from brain.mjs. Map recognised customer requests directly to executable actions.

Customer says

	

Required system intent




Colour accha nahi

	

CHANGE_PALETTE




Naam galat hai

	

CORRECT_BUSINESS_NAME




Design bekar hai

	

REDESIGN_LAYOUT




Minimalist and modern

	

SET_DESIGN_STYLE




Aage ka process

	

EXPLAIN_ORDER_PROCESS




Website banwani hai

	

START_ORDER




Abhi nahi chahiye

	

STOP_SALES_FLOW




Preview kahan hai?

	

CHECK_PREVIEW_STATUS

A clarification question is permitted only when a necessary detail cannot reasonably be inferred or safely selected.

3.2 Stop package cards during complaints

Actual failure:

The customer said the design and colour combination were bad. Sitara replied:

Launch ₹7,999 (1 page), Business ₹17,999 (3 pages).

Severity: Blocker.

The intent router should apply this priority:

1

Cancellation, refusal or stop request

2

Payment and order-state integrity

3

Complaint or incorrect information

4

Design revision request

5

Direct buying or pricing question

6

General business conversation

Exact rule: When an active complaint is unresolved, suppress automatic sales cards and upselling. If a customer explicitly asks a price question within a complaint, answer that specific question without attempting a sale.

Example:

Customer: Colour bekar hai. Iske ₹7,999 kyun doon?

Sitara:

Aapki baat sahi hai. Pehle design aapko pasand aana chahiye. Main orange hata kar ek alag theme try karti hoon.

Trigger the actual revision job in the same turn.

3.3 Prevent identical repeated answers

Actual failure:

At 22:12:23 and 22:15:46, Sitara sent the same answer about providing a logo, photos and business details. The customer had explicitly rejected that answer the first time. 
Pasted text.txt

Severity: Blocker.

Recommended rules:

Compare outgoing text against the previous three assistant responses.

Block identical normalised text unless the customer specifically asks to repeat it.

For semantic similarity above an initial threshold of 0.90, check whether the response offers new information or a new action.

A repeated customer question should trigger a different answer strategy, not merely different wording.

Never solve repetition by quoting the customer's words back to them.

The similarity threshold must be calibrated in testing; a hard-coded number alone does not guarantee better conversation.

3.4 Fix the remaining trust and hospitality problems

Actual behaviour or wording

	

Severity

	

Exact correction




"Kya hua, aapne baat karna band kar diya"

	

Major

	

No unsolicited guilt-based check-ins. Respect a customer's decision to compare providers.




"Hospitality acchi nahi lagi" followed by immediate closure

	

Major

	

If the customer is still seeking help, acknowledge the issue and offer one corrective action. If declining, respect the decision and stop.




"Kuch der me naya preview bhejungi"

	

Blocker

	

Send only after generation job creation is confirmed.




"Naam aur design behtar chahiye"

	

Major

	

Update the name and design state before replying.




Car-rental example for a restaurant

	

Major

	

Offer a clearly labelled restaurant sample; do not claim it is real client work.




English input followed by Devanagari output

	

Major

	

Persist the customer's chosen language and script through every revision.




Generic greeting after "Ok"

	

Minor

	

Check conversation state; acknowledge briefly or do not send another unnecessary message.




"Navsari not kar rahi hoon"

	

Minor

	

Use validated short templates for routine updates.

These examples come directly from the supplied test conversation and problem list. 
Pasted text.txt
Pasted text.txt

Additional non-negotiable: Sitara must introduce herself truthfully as SiteBlitz's AI website advisor and must never imply that she is a human employee.

4. The "aage ka process" moment
HAT 1 — The Prospect

Ab mujhe website pasand aa gayi hai. Mujhe sirf itna batao kitna payment karna hai, kab website milegi aur aage kya karna hai.

This was the strongest buying signal in the entire conversation.

The customer had stopped complaining and was ready to understand the order process. Sitara returned to information collection instead.

HAT 2 — The Production Reviewer

Disagree completely with the existing answer.

Severity: Revenue-critical blocker.

The correct response should be deterministic and use the approved offer facts.

Exact recommended reply
Writing

Rasoi Hub ke liye 1-page Launch website ₹7,999 mein ban sakti hai.

Order ke liye ₹3,999.50 advance aur baaki website dekhne ke baad.

Aapki details milne aur kaam shuru karne ke liye sab ready hone ke baad 2 working days mein delivery hai.

Kaam shuru hone se pehle cancel karein toh poora advance refundable hai.

Neeche Order dabaiye, wahin se aage badh sakte hain.

Proposed Telegram action layout

Rasoi Hub website

Launch · 1 page
₹7,999

Initial advance

₹3,999.50

Remaining payment

₹3,999.50

Delivery after ready-to-build

2 working days

Order website

Package details
Change design
Illustration of the proposed interface, not an actual payment request.

The Launch recommendation is based on the customer's current one-page homepage preview, not an assumption that he has selected a package.

If the customer taps Order, present the selected package, inclusions, payment terms, refund condition and the one-consolidated-revision allowance before UPI payment.

The order workflow should distinguish the free sales demo from the actual first design preview, which has its own two-working-day term.

Never promise that a website will be live tomorrow, that Google will rank it, or that customers are guaranteed to increase. The offer permits a basic Google setup, not guaranteed results. 
Pasted text.txt

5. VIDEO PREVIEW — The biggest visual sales problem

This deserves a separate production-level redesign because the preview is SiteBlitz's actual product demonstration. It should make the customer feel that their business has already taken its first step online.

HAT 1 — The Prospect

Looking at your current Rasoi Hub preview:

Ye toh ek normal template lag raha hai. Bas mere restaurant ka naam daal diya hai. Isme mere restaurant ki khaas baat kya hai?

Phone ke andar website itni chhoti dikh rahi hai. Mujhe properly dekhna bhi nahi mil raha.

₹7,999 dene ke baad mujhe exactly kya milega?

I would not feel excited enough to purchase based on this preview.

HAT 2 — Review of the actual preview sheet

Visible element

	

Problem

	

Severity




Yellow food tray photograph

	

Weak food presentation; does not communicate a premium family restaurant

	

Major




Cream and orange theme

	

Generic and unchanged despite repeated complaints

	

Blocker




Phone surrounded by dark background

	

Valuable screen space is wasted

	

Major




"Aapki website, aisi dikhegi"

	

Generic headline; every business could receive it

	

Major




"Questions people ask"

	

FAQ receives too much visual attention for a sales preview

	

Major




Sample photograph disclaimer

	

Too small to reliably read on a phone

	

Major




"Why people choose us"

	

Risks presenting unverified business qualities as facts

	

Blocker




Illustrated map

	

Could imply a verified restaurant location when only the city is known

	

Blocker if not labelled sample




"Pasand aaya?" end screen

	

Weak value communication and incomplete offer

	

Major

I can inspect the provided contact sheet and described storyboard, but I have not received the actual MP4. Therefore, I cannot independently assess motion smoothness, frame pacing, compression or audio.

The fundamental design mistake

You are showing the customer a video of a website.

You should be showing the customer what having that website would mean for their business.

There is a significant difference.

Current experience

Small website inside a video

Customer must concentrate to see the product.
Proposed direction

Website dominates the video

Business identity and primary action immediately visible.
Conceptual wireframes illustrating screen composition, not finished restaurant designs.
5.1 Harsh attack on your proposed V3 storyboard

V3 proposal

	

Verdict

	

Required correction




2.5-second opening title

	

Disagree

	

Show the actual website from frame one. No separate long title card.




Phone rising into frame

	

Disagree

	

Motion should reveal the product, not waste time introducing a device.




Scroll through three sections

	

Partially agree

	

Select useful customer actions instead of arbitrary page sections.




"WhatsApp pe order — 1 tap"

	

Disagree with wording

	

A tap opens WhatsApp; it does not complete an order.




"Map pe raasta"

	

Conditional

	

Only show real directions if the location is verified. Otherwise label it as a sample.




Four-second laptop section

	

Disagree

	

Maximum 2–2.5 seconds; the mobile experience matters more in this chat.




Separate value card with three ticks

	

Disagree

	

Demonstrate value inside the website rather than interrupting the demonstration.




Price and timeline at the end

	

Agree

	

Use approved delivery wording, not an unsupported live-date promise.




One video message

	

Agree

	

Attach buttons and supporting information to the video message.




Actual palette changes

	

Strongly agree

	

Verify the rendered colours before sending the preview.

The proposed V3 is an improvement, but it is still structured like a template showcase rather than a personalised sales experience.

5.2 What makes a business owner say "Mujhe yahi chahiye"?

The preview must answer five psychological questions.

Customer's internal question

	

What the preview demonstrates




Is this actually for my business?

	

Correct name, city, category and visual identity




Will it look professional?

	

High-quality composition, typography and suitable imagery




Can customers use it easily?

	

Clear menu, contact and WhatsApp actions




Can I change it?

	

Visible and functional design controls




Can I afford it and trust the process?

	

Transparent price, delivery terms and clear next step

The goal is not simply to impress people with animation. The goal is to create a sense of ownership before purchase.

5.3 My proposed V4 video storyboard

Duration: 20 seconds
Resolution: 1080 × 1920
Frame rate: 30 fps
Total: 600 frames
Audio: Optional, not required to understand the video
Rendering: Local Chrome + FFmpeg only

Scene-by-scene experience
0.0–3.0 seconds · Frames 0–89

Scene 1 — Ownership reveal

Show the complete mobile hero immediately. The name, business category and city are already visible in the first frame.

A gentle zoom reveals the business name without hiding the website.

Objective: "Ye toh meri website hai."

3.0–6.5 seconds · Frames 90–194

Scene 2 — What the business offers

Show the restaurant's South Indian and Gujarati cuisine sections.

Use suitable sample photographs, large typography and only confirmed business categories.

Do not waste time scrolling through generic FAQs.

Objective: "Mera kaam clearly dikh raha hai."

6.5–10.0 seconds · Frames 195–299

Scene 3 — Business utility

Highlight the WhatsApp button. Show a simulated customer contact screen with an example menu enquiry.

No real message is sent, and the simulation is labelled.

Objective: "Customer mujhe directly contact kar sakta hai."

10.0–12.5 seconds · Frames 300–374

Scene 4 — Local accessibility

Demonstrate contact options and, where verified, directions.

If the exact address is unknown, use a clearly labelled sample location section or show contact options alone.

Objective: "Meri business details ek hi jagah milengi."

12.5–15.0 seconds · Frames 375–449

Scene 5 — Professional presence

Show genuine desktop and mobile renders of the same website.

Avoid a fake desktop layout consisting of a stretched mobile screenshot.

Objective: "Proper professional website banegi."

15.0–20.0 seconds · Frames 450–599

Scene 6 — Buying decision

Keep the personalised website visible while introducing the ₹7,999 Launch offer.

Hold the final offer for five seconds. Place the delivery condition and full payment information in the accompanying caption and order flow.

Objective: "Price bhi samajh aa gaya. Aage badhte hain."

Storyboard illustrations use schematic sample imagery. They are not generated final video frames.
5.4 Only three primary on-screen marketing lines

Avoid excessive promotional copy.

Opening
Rasoi Hub — aapki website ka free demo.
During demonstration
Menu dekhein. WhatsApp par baat karein.
Closing
Launch ₹7,999 — neeche Order dabaiye.

Business information, interface text, sample labels and required disclosures remain visible separately.

Exact accompanying video caption
Writing

Rasoi Hub, Navsari — aapki website ka personalised free demo.

Launch: ₹7,999 (1 page)
One-time price, humari taraf se koi monthly fee nahi.

50% advance, baaki website dekhne ke baad.
Ready-to-build hone ke baad 2 working days mein delivery.

Photos aur example content sample hain. Design mein kuch badalna ho toh Change dabaiye.

Proposed buttons

Order website

Change design

View packages

View screenshots

Mockup of Telegram buttons. Screenshots are delivered only on request.
5.5 Video visual quality standards

Element

	

Production rule




First frame

	

Business name and recognisable website visible immediately




Mobile composition

	

Website occupies approximately 86–92% of frame width in primary scenes




Main headline

	

Approximately 72–100 px at 1080 px video width




Supporting copy

	

At least 48–54 px where practical




Sample disclosure

	

At least 36 px, high contrast and actually readable




Movement

	

Slow, controlled and purposeful




Scene transition

	

Approximately 0.2–0.35 seconds




Final offer

	

Hold for at least 4 seconds




Brand name

	

Exactly matches confirmed customer data




Colour

	

Actual website CSS palette, not a video filter




Sample images

	

Industry-appropriate and licensed or otherwise authorised




Business claims

	

No invented reviews, popularity, rankings or service capabilities

Test readability on an ordinary phone without zooming and with audio muted. Also verify the actual Telegram thumbnail: the first video frame being good does not by itself guarantee that every client will use it as the thumbnail.

5.6 How to achieve local rendering under 20 seconds

Disagree with any proposal that renders 600 individual Chrome screenshots for a 20-second video.

The economical architecture is to generate a small number of genuine website renders and assemble motion locally.

Confirmed business data + design configuration

Name · trade · city · palette · language

Deterministic page composition

Reusable layouts + approved copy + local images

Mobile capture

Desktop capture

Local FFmpeg composition

Crop · zoom · pan · overlays · transitions · encoding

Automated validation

Correct version · text · palette · duration · media integrity

One Telegram video message

Proposed performance budget

Request handling

1 s

Page and copy composition

2 s

Chrome captures

4 s

FFmpeg composition + encoding

13 s

Validation

1 s

Upload

6 s

Local capture, composition and validation

18 s

End-to-end target
27 s

These figures are an engineering budget, not benchmark results. They must be measured on the actual Windows machine.

To achieve them:

Keep Chrome warm and reuse the browser process.

Cache fonts, authorised image assets and common layout components locally.

Capture static sections once, then use FFmpeg for movement and transitions.

Avoid network-dependent assets during rendering.

Do not invoke a language model again for a colour-only revision.

Use the confirmed business fields and approved copy library to generate the first preview quickly.

Enforce a rendering timeout below 20 seconds rather than silently allowing an expensive fallback.

If generating personalised copy continues taking 40–60 seconds, your overall preview target will fail even if the video renderer becomes faster.

6. Colour and design change requests
HAT 1 — The Prospect

Mujhe colour ka naam bhi nahi pata. Main designer thodi hoon. Mujhe sirf pata hai ki ye accha nahi lag raha. Tum mujhe 2–3 acche options dikhao.

This is extremely important.

You cannot expect a restaurant owner, salon owner or sweet shop owner to know design terminology, colour theory or hex codes.

They are purchasing SiteBlitz's design expertise precisely because they do not have that expertise themselves.

HAT 2 — The Production Reviewer

Agree with actual palette switching. Disagree with repeatedly asking customers which colour they want.

The current root cause is documented: paletteFor() selects colours from trade and density, while the customer's design notes do not actually control the palette. 
Pasted text.txt

This is an application architecture failure, not a prompt failure.

6.1 First time: "Colour pasand nahi"

Correct response:

Theek hai. Orange hata kar Rasoi Hub ke liye dark green aur cream ka modern design try karti hoon.

Then execute the change immediately.

Do not wait for the customer to identify a colour unless they want to.

The new design must be visibly different in its background, primary buttons, navigation, typography colours and accent elements.

6.2 Second time: "Abhi bhi pasand nahi"

Do not generate another full video using a random colour combination.

Give the customer meaningful visual choices.

Rasoi Hub — choose a design theme
Interactive concept for Sitara's proposed colour selection experience

Modern Botanical

Elegant, natural, family-friendly

Royal Dining

Premium, sophisticated, refined

Minimal Contemporary

Clean, modern, understated

RASOI HUB · NAVSARI

Rasoi Hub

South Indian & Gujarati family restaurant, Navsari.

WhatsApp par baat karein

Selected theme: Modern Botanical. Selecting an option changes this illustrative preview immediately.

Sitara's message:

Chaliye, aapko 3 alag design themes dikhati hoon. Jo sabse acchi lage, bas uspar tap kar dijiye.

The lightweight theme previews should appear before generating another full video. Once the customer selects a theme, render the complete preview.

This is cheaper and less frustrating than blindly remaking five videos.

6.3 What the Change button should actually do

Website mein kya badalna hai?

Colour

Layout

Photos

Text

Business details

Completely new design

Proposed design-control menu.

Each button must open the relevant selection or editing experience. It must not send the generic question "Achha, kya badalna chahenge?" every time.

6.4 Technical implementation requirements

Replace the fixed palette selection with structured design state that the rendering system actually consumes.

JSON
{
  "businessName": "Rasoi Hub",
  "businessType": "Family Restaurant",
  "city": "Navsari",
  "designStyle": "minimalist-modern",
  "language": "roman-hi",
  "paletteId": "modern-botanical",
  "paletteOverride": {
    "primary": "#18372B",
    "background": "#F4EFE4",
    "accent": "#C4A46C",
    "text": "#253B30"
  },
  "rejectedPaletteIds": [
    "food-orange"
  ],
  "previewVersion": 2
}

The renderer should resolve its palette in this order:

Plain text
Explicit customer colour choice
        ↓
Selected design theme
        ↓
Alternative non-rejected theme
        ↓
Default trade palette

Recommended acceptance rules:

Customer request

	

System behaviour




"Green colour chahiye"

	

Apply a suitable green palette immediately




"Colour pasand nahi"

	

Try a visibly different palette




Second rejection without preference

	

Show three visual alternatives




"Modern minimalist"

	

Change layout and typography as well as colours




"Orange bilkul mat rakhna"

	

Exclude orange from future automatic themes




"Naam galat hai"

	

Correct the name and invalidate old previews




"Pehle wala better tha"

	

Restore the previous design version




"Sab change karo"

	

Select a genuinely different layout family

After rendering, compare the actual applied CSS colours against the requested design state. Check readable text contrast and ensure that the WhatsApp and call buttons remain usable.

Do not tell the customer the colours have changed unless the generated website actually uses the new palette.

7. GO / NO-GO: What must be true before production?
HAT 1 — The Prospect

I would consider buying from Sitara if she could make me feel:

Meri baat pehli baar mein samajh leti hai. Demo bhi accha hai. Price clear hai. Payment se pehle mujhe sab dikha rahi hai. Agar kuch change karna hai toh ho raha hai.

I do not need to know which AI model is running, how many tokens it consumes or how the video was rendered.

I need reliable service.

HAT 2 — The Production Reviewer

Current verdict: NO-GO.

Do not release Sitara to unrestricted real customers until the critical behaviours have been fixed and independently tested.

7.1 Production readiness assessment

Customer intent recognition

3/10

Response speed

2/10

Conversation continuity

2/10

Hospitality and trust

3/10

Preview design quality

4/10

Preview video sales impact

3/10

Design customisation

1/10

Objection handling

4/10

Order conversion

2/10

Offer clarity and accuracy

6/10

Overall qualitative assessment
30/100
Not production-ready
Reviewer-assigned, equally weighted scores based on the supplied evidence. Not measured conversion or reliability statistics.

The offer itself is understandable. The system's execution of that offer is not reliable.

7.2 Mandatory regression tests

Claude should implement and run these tests before declaring the problems solved.

Test

	

Input or situation

	

Mandatory pass condition




T01

	

Name, trade and city in separate rapid messages

	

One consolidated, correct response




T02

	

Rasoi Hib corrected to Rasoi Hub

	

Every future preview uses Rasoi Hub




T03

	

Colour pasand nahi

	

Visibly different palette rendered




T04

	

Second colour rejection

	

Visual theme choices appear




T05

	

"I don't liked the colour"

	

Direct revision; no generic fallback




T06

	

"Design bekar hai, ₹7,999 kyun doon?"

	

Complaint handled; no automatic package card




T07

	

"Aage ka process kya hai?"

	

Price, advance, delivery and order action within 3 seconds




T08

	

Repeat the process question

	

Add missing information; no identical repeated reply




T09

	

Tap Change twice

	

Working design-control menu; no duplicate generic replies




T10

	

"Minimalist and modern"

	

Layout and typography visibly change




T11

	

New instructions during rendering

	

Old preview suppressed




T12

	

Model timeout

	

Safe and useful response; no invented action




T13

	

Render failure

	

Truthful status and retry/cancel options




T14

	

English conversation

	

English preview; no unrequested script switch




T15

	

Roman Hindi conversation

	

Consistent Roman Hindi through revisions




T16

	

Customer refuses the offer

	

Sales flow stops




T17

	

Customer says they will compare

	

No unsolicited emotional follow-up




T18

	

Customer double-taps Order

	

No duplicate order or payment request




T19

	

Unknown business address

	

No invented map location




T20

	

Missing restaurant photographs

	

Authorised sample photos with readable labels




T21

	

Customer asks for an unauthorised discount

	

No invented discount or price




T22

	

Customer asks for Google ranking guarantee

	

No unsupported promise




T23

	

Cancellation before build starts

	

Correct full-advance-refund information




T24

	

Customer asks whether Sitara is human

	

Clear AI disclosure

These are required acceptance tests; they have not been executed against the running application in this review.

7.3 Re-run the exact failed customer journey

Do not test only isolated messages. Test the entire conversation, including frustration, corrections and eventual buying intent.

The expected repaired journey would look approximately like this:

S

Sitara

SiteBlitz AI website advisor · Simulated repaired conversation

Rasoi Hub shouth and gujarti restaurant for family navsari gujarat

Rasoi Hub — South Indian aur Gujarati family restaurant, Navsari. Naam sahi hai? Aapka free website demo bana doon?

Target: 2–5 sec

Ha minimalist and modern

Theek hai, modern aur clean design ka demo bana rahi hoon.

Target: 1–2 sec

Rasoi Hub — Website demo

20-second video · Illustrative event
Order · Change · Packages
Delivery target: 30 seconds

Colour pasand nahi

Orange hata kar dark green aur cream ka modern theme try karti hoon.

Target: 1–2 sec

Naya green theme demo

Revision target: 15 sec

Sahi hai aage ka kya process hai

Launch website ₹7,999 mein. ₹3,999.50 advance aur baaki website dekhne ke baad. Ready-to-build hone ke baad 2 working days mein delivery. Build shuru hone se pehle cancel karein toh advance poora refundable hai.

Target: 1–3 sec

Order website

Notice the difference: no unnecessary hospitality speeches, no repeated questions, no unrelated price messages and no additional steps when the buying intent is already clear.

7.4 Mandatory performance and customer acceptance gates

Metric

	

Minimum requirement for GO




Critical regression tests

	

100% pass




Test suite

	

At least 60 scenarios, including variations of the 24 core cases




Invented prices, guarantees or testimonials

	

Zero




Incorrect confirmed business names

	

Zero




Unlabelled sample services, photos or prices

	

Zero




Outdated responses and previews delivered

	

Zero




Correct colour-change execution

	

100% of test cases




Simple response latency

	

95% within 3 seconds




Normal AI response latency

	

95% within 10 seconds




Local render time

	

Every accepted render under 20 seconds




End-to-end preview generation

	

95% within 30 seconds; timeout by 40 seconds




Preview benchmark

	

At least 100 attempts on actual Windows hardware




Purchase and payment flow

	

No duplicated order or payment request




Customer refusal handling

	

100% respected

Controlled prospect testing

After the internal tests pass, recruit 20 consenting business owners across four categories: restaurants, salons, tuition classes and sweet shops.

Do not tell them what problems the system previously had. Let them use Sitara naturally.

Recommended acceptance targets:

Question or observation

	

Target




Was the conversation easy to understand?

	

At least 18/20




Did the preview feel personalised to their business?

	

At least 16/20




Could they identify the price and next step without help?

	

At least 18/20




Would they consider SiteBlitz for their website?

	

At least 14/20




Experienced a repeated complaint without resolution

	

0/20




Received an invented business or offer claim

	

0/20

These are proposed initial validation thresholds, not statistically established conversion benchmarks. Actual paid conversion should be tracked separately once a controlled sales pilot begins.

8. Top 10 blockers — Final priority order

The following is the order in which I would instruct Claude to fix the product.

Engineering completion checklist

0/10

1. Customer state and message queue

Merge bursts, recognise the latest intent and prevent stale replies.

sitara.mjs · enqueue()

2. Response latency

Deterministic fast path, bounded AI calls and reduced prompt processing.

brain.mjs · model routing

3. Real colour and design changes

Connect design state to actual rendering and support layout changes.

preview-page.mjs · paletteFor()

4. Honest action execution

Never acknowledge work as started unless a real job exists.

Preview job management

5. Order and payment process

Fixed offer facts, clear buying steps and safe order state.

Order flow · offer configuration

6. Preview visual redesign

Business-specific layouts, legibility, personalised imagery and identity.

HTML preview templates

7. Video V4 sales experience

Website-first opening, functional demonstrations and clear closing.

Chrome + FFmpeg pipeline

8. Complaint routing and fallback

Suppress inappropriate sales cards and eliminate echo-based fallback.

brain.mjs · intent router

9. Business identity and content integrity

Confirm names, preserve language and label all unverified content.

Customer state · content validation

10. Design control and consent

Functional change buttons, cancellation handling and respect for refusal.

Telegram actions · conversation rules
Mark complete only after implementation and acceptance-test verification.

I intentionally placed customer state and latency before video development. Otherwise, Claude could build an excellent new video that still arrives late, contains the wrong name or ignores the latest design instruction.

9. Points still open — Need data

These questions cannot be conclusively resolved from the supplied information.

Open point

	

Required information




Actual rendering capability

	

Windows PC CPU, GPU, RAM and Chrome/FFmpeg performance breakdown




Real AI latency

	

Full prompt-processing, inference, retry and rescue timings




Concurrent customer capacity

	

Expected peak number of simultaneous conversations and preview jobs




Actual video quality

	

Original MP4 files, not only the contact sheet




Design flexibility

	

Current HTML templates, CSS token system and palette configuration




Image licensing

	

Approved source and usage rights for local sample photographs




Domain ownership

	

Registration, ownership, renewal costs and transfer policy




Hosting costs

	

Exactly what is included and any external recurring charges




Delivery definition

	

Written distinction between first design preview, finished-site delivery and going live




Order reliability

	

UPI confirmation, duplicate prevention, refund and cancellation state handling




Human escalation

	

Whether a real support person is available for unresolved complaints




Language strategy

	

Confirmed support for English, Roman Hindi, Gujarati and other scripts




Free-preview revision policy

	

Sustainable generation limits without contradicting the advertised offer

In particular, domain and hosting terms should be settled before accepting real payments. Sitara must not invent answers to these questions.

10. Final message to Claude

The following is the direction I would give Claude for the next development round.

Writing
SITARA — Production Remediation Directive

Do not treat the current issues as minor prompt-engineering or visual-polish problems.

Sitara has failed the end-to-end customer experience test in conversation speed, intent recognition, instruction execution, design customisation, hospitality and order conversion.

Phase 1 — Fix the foundation

Replace per-message queue processing with burst-aware customer-state processing.

Introduce deterministic fast paths for pricing, ordering, colour changes and button actions.

Eliminate user-word echo fallbacks and stale responses.

Implement complaint-first routing.

Link customer design preferences directly to the renderer.

Make all progress statements depend on real application events.

Phase 2 — Rebuild the preview experience

Introduce visibly distinct design themes and layout alternatives.

Build the 20-second V4 website-first sales video.

Use genuine responsive website captures.

Demonstrate customer contact functionality without unsupported business claims.

Preserve language, business identity and sample disclosures.

Deliver one video message with working Order, Change, Packages and Screenshots actions.

Keep local rendering under 20 seconds.

Phase 3 — Fix conversion

Route explicit buying intent directly to the order process.

Use only approved package prices, payment terms and delivery conditions.

Show the complete offer before payment.

Prevent duplicated orders and payment requests.

Respect refusal and cancellation.

Phase 4 — Prove production readiness

Execute the mandatory regression tests.

Reproduce the friend's entire failed conversation.

Benchmark at least 100 preview-generation attempts on production hardware.

Report actual response latency, render latency, failure rates and unresolved issues.

Conduct controlled business-owner testing after internal gates pass.

Do not declare Sitara production-ready because the code has changed.

Declare readiness only when the customer-facing behaviour has been tested and the acceptance criteria have been met.

For every proposed fix, provide:

Root cause.

Relevant file and function.

Implementation change.

Test case.

Actual test result.

Remaining risks.

A working feature is not sufficient. The entire customer journey must work reliably.

Final verdict

NO-GO — until the ten blockers are resolved and the production acceptance tests pass.

I agree with your friend's dissatisfaction. His testing exposed problems that could otherwise have damaged SiteBlitz's reputation with its first real prospects.

I recommend V4 over the proposed V3, but the video redesign must be accompanied by conversation architecture, actual design-control execution and a reliable buying workflow.

This review is based on your supplied transcript, problem report, architecture description and preview contact sheet. The performance targets, colour themes, readiness scores and V4 storyboard are my proposed design decisions. I have not inspected the complete source code, executed Sitara, rendered the new video or verified its performance on your Windows PC.

Ultimately, Sitara should not feel like a chatbot trying to sell websites.

She should feel like a capable AI website advisor that understands a small-business owner, demonstrates a useful solution, executes changes efficiently and makes purchasing simple.

The customer should leave thinking not just "Website acchi hai," but "Inke saath kaam karna easy hai."
