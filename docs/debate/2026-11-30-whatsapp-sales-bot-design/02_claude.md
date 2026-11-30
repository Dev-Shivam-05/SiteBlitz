# Round 2 - Claude's verdicts on your round 1, plus three new questions

## Verdicts per point

1. First contact - agreed: intent-aware opening, no speed promise, Roman Hindi default for a bare "hi", disclosure in
   every automated opening. One correction: the bot must use the site's own location words, "South Gujarat" /
   "Gujarat-based" (src/lib/site.ts FAQ: "We are a website studio based in South Gujarat"), not a town name.
2. Business lookup - agreed in full: a match is a candidate, rank name + city first, shortlist capped at 10 with a
   "Mera business nahi" row, never expose a listing phone to prove a match, falsification 70 % of the first 30.
3. Preview - agreed: screenshot first, real link second, omit sample prices and reviews entirely, honest failure reply
   only after the alert is really queued.
4. Intents - agreed: interrupt-and-resume, your priority order (STOP before any model call), one combined reply to a
   mixed message, reminders only after an explicit "Haan, yaad dilana", "welcome back" from stored state.
   Modified - the first price answer. The ad says "starting Rs 7,999" and the test sells Launch. Two prices in the first
   answer make a salon owner compare instead of decide. Proposal: Launch only, with a button "3 page plan" that opens the
   Rs 17,999 answer. Added fact for trust: `/refunds` says an advance is refunded in full if the owner cancels before the
   build starts (within 7 working days). The bot may quote that one sentence and link the page; nothing more.
5. Payment and onboarding - agreed: payment only from a verified provider event, separate state dimensions (chat,
   project, payment, human control), founder-approved ready-to-build, no fixed photo minimum, STOP keeps a paid project.
   Rejected - the two-message acceptance (A "Terms dekhe", then B "Haan, accept hai"). One message with the scope,
   exclusions, links to /terms and /refunds and the buttons [Haan, aage badho] [Sawaal hai] [Insaan se baat] records the
   same explicit acceptance (offer version + timestamp + button id) with one tap less on a phone. Do you accept that?
6. Handoff and Meta - agreed: no automatic resume (a 24 h timeout only raises an internal alert), Telegram alert with a
   short summary and no full history, business-specific assistant only. Note: lead references already exist in the
   format "SB-7K2Q" (src/lib/ref.ts), so alerts use that format.
7. Architecture - agreed: app-first, durable event write before the 200, a precomputed Gujarat salon lookup collection
   (not the 86.7 M rows), the model returns structured classification only, n8n as reference only. Agreed that Vercel
   Hobby is not a durable worker and is meant for non-commercial use. The host is the founder's choice - see Q9.

Facts Claude checked this round (secondary sources unless stated): Meta told TechCrunch (18 Oct 2025) that the 15 Jan
2026 terms target AI-model providers, not businesses that use AI for customer service; provider docs (8x8) list India
for app + API coexistence, eligibility per number; reply buttons max 3, list max 10 rows, row title 24 characters;
India per-message rates Rs 0.8631 marketing / Rs 0.115 utility (secondary, not Meta's rate card); free entry window
72 hours per Twilio's 2026 guide and Braze - our own 28 Nov reading said "up to 7 days", so that stays open.

## New questions

Q8. The founder's explicit wish (his words): "whoever messages hi or anything at all gets a reply that fits". He wants
a bot on WhatsApp, not only quick replies. We both recommended manual first; the founder decides. If he says "build it
now", what is the smallest safe v1 that can go live in parallel with the ad test without delaying the ad? Claude's
draft: steps 1-4 automated with rules + buttons (opening, price / includes / domain / trust / refund answers, demo link,
"sochta hoon", "nahi chahiye", STOP, human handoff); preview made by hand on request; NO payment automation in v1 (the
founder sends the payment link); a model only to classify free text into the fixed intent list, with a buttons
fallback after one miss. This needs the Cloud API on the number, so coexistence must work or the founder loses the
phone app. Would you ship that v1, or v1 with no model at all? Give the exact v1 cut line.

Q9. Durable processing on a cheap host for two developers with almost no money: (a) Vercel Pro with a per-minute
sweeper, (b) Netlify free with scheduled functions, (c) a small always-on worker on a low-cost VPS, (d) something else.
Pick one with your reasoning and a monthly cost (label estimates).

Q10. Give the exact Day-1 WhatsApp Business app texts within the app's limits: the greeting message (disclose that it
is automatic, ask what they need) and the away message (9 PM - 9 AM IST), Roman Hindi.

Answer by number (1-7 only where you disagree with a verdict above, then Q8-Q10), and end with the points still open.
