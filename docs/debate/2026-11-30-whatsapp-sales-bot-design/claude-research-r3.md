# Claude's own research for round 3 - best-in-class conversational agents (2026-11-30)

Web searches run by Claude on 2026-11-30 to check ChatGPT's round 3 claims. Vendor figures are labelled as vendor
claims. Nothing here was measured by SiteBlitz.

| Agent | Mechanisms worth copying | Published result | Evidence quality |
|---|---|---|---|
| Sierra (Bret Taylor) | "Supervisors" audit every response and action in real time and can intercept on sensitive topics; "monitors" for quality review; a persistent memory / context layer across conversations; several task-tuned models under one supervisor; human escalation tooling (Live Assist) | Customer list incl. WeightWatchers, SiriusXM, Sonos; ARR estimates by Sacra | Mechanisms from Sierra's own blog (sierra.ai/blog/enterprise-grade-agents); traction from third parties (Atlan, Sacra, Contrary) |
| Intercom Fin | Answers grounded in the company's own knowledge base; outcome pricing ($0.99 per resolution) | 76 % average resolution (vendor, "conversations where Fin was involved"); 51 % out of the box at the Fin 2 launch; WorkOS write-up: 50-70 % common | Vendor figure plus one independent write-up (workos.com/blog/intercom-skeptics-to-believers-ai) |
| Decagon | "Agent Operating Procedures": plain-language procedures written by support staff, with code-level control for the parts that must be exact | Chime and Hertz 70 %+ resolution vs 40 % / 10 % baselines | Vendor / press release (Futurum); eesel.ai (a competitor) warns these are well-resourced enterprises |
| Klarna assistant | Volume automation of routine chats | Feb 2024: 2.3 M conversations, two-thirds of chat volume, "work of 700 agents", satisfaction on par. May 2025: CEO said a cost focus lowered quality and Klarna is hiring humans again so a person is always available | Company statements via Bloomberg / Entrepreneur / TechSpot - the lesson is the reversal |
| Meta Business AI (WhatsApp Business app, India) | Inside the WhatsApp Business app, no code; learns from the business profile, catalogue and uploaded documents; answers 24/7 in Indian languages, captures leads, books appointments; owner can take over a chat or switch it off | Launched in India 7 May 2026 (about.fb.com); "Meta Business Agent" rollout 7 Jul 2026; eligibility "certain criteria", not published; pricing via WhatsApp Business Premium tiers (TechCrunch, 3 Jun 2026) | Meta newsroom + Indian press; eligibility rules not public |

Takeaways Claude draws (to be argued in RESULT.md):
1. The best agents are not "free chat with a big model". They are a big model inside written procedures (Decagon's
   AOPs), grounded in the company's own facts (Fin), with a second check on every reply (Sierra's supervisors) and
   memory across conversations (Sierra). That is the grounded composer proposed in round 3.
2. Klarna is the warning: optimising for cost cut quality; a human must stay one tap away.
3. Meta's own Business AI may give SiteBlitz a no-code Day-1 assistant in the Business app if the new number is
   eligible - worth checking in the app before building anything. It cannot do the dataset lookup, local-market facts
   or the operator side, which is where SiteBlitz's own build adds value.
