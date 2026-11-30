# Topic - design the SiteBlitz WhatsApp sales-assistant bot

The founder's words (2026-11-30, Hindi, translated): "Design a complete chatbot, personal-assistant type, in detail. Give
a complete path, a complete visual flow of how it looks, with little text, so that just by looking you understand how
things will happen inside the bot. We will set the bot up inside WhatsApp so that whoever messages 'hi' or anything at
all gets a reply that fits what they wrote."

The same day the founder approved the funnel plan of 2026-11-28 ("sab theek"): first touch is a click-to-WhatsApp ad
(cap Rs 2,000), salons in five Gujarat cities, the existing Rs 7,999 offer (Rs 4,000 advance + Rs 3,999), the founder
answers chats by hand for 7 days, no new website template before the first paid order. He also bought a new business
number; it is now on the website. The full facts are in "Claude's position" below.

Design target: one bot that a salon owner can message with anything and that moves them, step by step, from "hi" to a
paid advance and a live site - or to a clean, recorded "no" - while the founder steps in only where a human is needed.
Claude Code will turn the agreed design into a detailed spec and a low-text visual flow page for the founder.

## Agenda
1. First contact: what the bot sends to "hi", a shop name, anything else, a voice note or an image, from an ad click or not; language lock; automated-assistant disclosure.
2. Business lookup: finding the owner's business in the dataset from name + city (and the sender's number), ambiguous / not found / wrong match, and an owner who already has a website.
3. Preview delivery: what the owner receives (image first, link second), what is real vs "sample", how fast, and how it works during the 7-day manual test vs later.
4. Intents and replies: price, what is included, domain, changes, "sochta hoon", "nahi chahiye" + reason, STOP, "insaan se baat", trust ("aap kaun ho?"), off-topic, abuse; follow-ups inside and outside the 24-hour window.
5. Payment and onboarding: advance link, confirmation, collecting photos / services / timings, approval, balance, go-live; the conversation states and what moves a chat between them.
6. Human handoff and Meta rules: when the bot stops, how the founder takes over on the same number, alerts, loop guard; whether Meta's current terms allow this assistant; what the bot must never say.
7. Architecture and build order: n8n (the founder's existing project) vs a route in the SiteBlitz Next.js + MongoDB app; where state lives; where a language model is used; cost per conversation; what goes live first (Business app quick replies) and what waits for the API.

Answer each agenda point by number: agree / disagree because ... / need data: ... . For every bot message you propose,
give the exact words and button labels. End with the list of points still open.
