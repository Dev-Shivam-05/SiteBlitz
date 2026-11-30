NOTE: this is a new chat. Rounds 1-2 of this review ran in an earlier temporary chat that broke with a ChatGPT error (WritingBlockInvalidConversationError). The design agreed in those rounds is attached below as bot-spec.md (it may be cut at the end to fit); the round-2 v1 cut line, the one-tap acceptance and the VPS worker decision are summarised in the next section.

ROUND 3 - THE FOUNDER RAISED THE BAR: "WORLD'S BEST", DEEPLY PERSONALISED, AND IT ALSO RUNS LEADS, REMINDERS, TASKS

The founder's words (2026-11-30, Hindi, translated): "In the new round, analyse the best bots in the world. I won't even
call it a bot - understand what I expect: it must be very personalised. Whoever comes should be handled in a very
personalised way, far better than ChatGPT, Claude or anything else - its knowledge and everything. It should guide
properly and exactly: understand the person who comes and guide them accordingly. And it should not only converse - it
should do leads, reminders, tasks and everything for us. Make a detailed plan. Make it the world's best."

SETTLED IN ROUNDS 1-2 (KEEP UNLESS YOU BRING EVIDENCE)

Business-specific sales assistant only; the owner writes first; rules (not a model) decide identity, prices, payment
state, consent, STOP and promises; payment only from a verified provider event; one-tap acceptance with the acceptance
sentence; human handoff with explicit founder resume; webhook in the SiteBlitz Next.js app, MongoDB as durable queue,
one small VPS worker; the v1 cut line of round 2; Day-1 Business app texts; the Rs 2,000 ad test never waits for the
bot; payment automation only after a first paid order. Existing operator pieces in the app: lead board with stages and a
"Today" view, quick-add, inline edits, Telegram alerts with retry, a daily 08:00 brief, an ad-spend ledger.

THE TENSION, AND CLAUDE'S PROPOSAL

Rounds 1-2 limited the model to classifying text, with fixed replies. The founder's bar ("more personalised than
ChatGPT or Claude") needs replies written for each owner. Claude's proposal, a grounded composer:
(a) Fixed templates stay only for money amounts and payment steps, the acceptance message, STOP confirmation, the handoff notice and the one refund sentence.
(b) Every other reply is written by the model from a per-chat brief: the owner's own words and history; confirmed business facts (name, area, category); local market facts computed from the dataset; the offer facts; a playbook for the current step (goal, what to ask next, what never to say).
(c) A validator checks every draft before sending: each rupee amount, day count, feature and claim must match the fact sheet; a banned-claims list; language and length; if it fails, the fixed template goes instead.
(d) Dataset-based personalisation must follow the method rule already used on the site: a website figure is a "website URL retained in the listing after filtering", never "has / does not have a website". Example: "Alkapuri ke listing wale salons mein se kuch hi ke listing par website link hai" (exact counts computed, not invented).

QUESTIONS FOR THIS ROUND

Q11. Best in class. Which conversational agents are the best in the world today at personal, guided conversations that
convert or resolve - for example Sierra, Intercom Fin, Decagon, Klarna's assistant, Meta's Business AI on WhatsApp,
and in India Haptik, Gupshup, Yellow.ai, Interakt / AiSensy-style WhatsApp tools - or any you rate higher. For each:
the 2-3 specific mechanisms that make it good (memory, grounding, tone, proactive next step, tools, handoff,
evaluation), the published result with source and date, and what is marketing rather than evidence. Then say exactly
what SiteBlitz copies at two-developer scale and what it skips.

Q12. Personalisation. What the assistant should know about each owner before and during the chat, how it uses it, and
where the line is (creepy, wrong data, privacy, Meta terms). Give 5 example exchanges with Riyaben (Saanjh Beauty Salon,
Alkapuri, Vadodara - fictional) that show our round-2 template reply next to the "world's best" reply: one ordinary
price question, one where she is suspicious, one where she asks about Instagram growth, one in Gujarati, one where she
comes back after 5 days.

Q13. Knowledge. "Better than ChatGPT" inside our domain: which knowledge areas (websites, Google Business Profile,
Instagram, WhatsApp catalog, local search, salon-specific customer behaviour and more), sourced how (curated knowledge base
vs the model's own knowledge), kept fresh how, and where it must stop to stay a business-specific assistant under
Meta's terms.

Q14. Accept, modify or reject the grounded composer. Specify the validator rules exactly, which replies stay templated,
the criteria for choosing the model (latency, Hindi / Gujarati quality, cost per reply), and the evaluation that proves
it beats the templates: test set size, rubric, pass mark, and who scores it.

Q15. The founders' side - "leads, reminders, tasks and everything". Design the operator assistant: what it does on its
own (a lead card from every chat with stage, objections and next action; reminders to the founders; consented reminders
to owners; build tasks from the content checklist; the daily brief), what the founders can ask it in Hinglish over
Telegram (e.g. "aaj kitne naye leads?", "SB-7K2Q ko kal 11 baje yaad dilana", "kaunse leads atke hue hain?"), and what
it must never do without a founder tap.

Q16. The full plan from today to "world's best": phases, what ships in each, the gate to the next one, and the
measurable bar (conversion, reply-quality score, founder minutes per lead, cost per lead). Keep the round 1-2 gates
unless you argue otherwise with evidence.

Answer by number, decide, give every number with source and date or label it "estimate", and end with the points still
open.
