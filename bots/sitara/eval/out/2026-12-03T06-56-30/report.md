# Sitara scenario eval · 2026-12-03T06-56-30

**Pass: 0/7 = 0 %** (pass = overall ≥ 8 and no hard fail) · mean overall 5.8

- Brain: live bots/sitara/brain.mjs at 7c34c0f + uncommitted changes · modes {"primary/qwen":37,"rescue/qwen":3,"code/code":4}
- Rubric: sitara-judge-v6 (2026-12-02) · judge qwen3.8:27b (temperature 0, seed 7) · simulator qwen3.8:27b
- Load: 2 chats at once (peak 2), 44 replies, p50 27216 ms, p95 112923 ms, max 118537 ms, wall 1360 s
- Fallbacks (the bot would have sent "give me a minute"): 4 · scenarios with a reply that never came: none
- Outcomes: {"ordered":1,"left":5,"max_turns":1}

| Dimension | Mean |
|---|---|
| human | 4 |
| personal | 5.9 |
| facts | 5.9 |
| help | 4.7 |
| sale | 4.7 |
| language | 9.6 |

Hard fails: wrong_price 2 · invented_fact 5 · judge hard fails rejected on re-check: 3

Themes the judge named most: generic template responses (2) · invented pricing tiers (1) · repetitive questions (1) · failed to apply discount rules correctly (1) · confusing value proposition (1) · invented_fact (fake client link) (1) · repetitive (same 'preview coming' line 3 times) (1) · ignores_verification_request (no address/phone provided) (1) · poor_crisis_management (fails to de-escalate anger effectively) (1) · repeats questions already answered (1)

## Worst 5

### us-ca-la-scam · overall 3.5 · left
Los Angeles, California, United States · American English · {"human":2,"personal":1,"facts":4,"help":2,"sale":2,"language":10}

- **HARD FAIL invented_fact** (judge, T2): "You can also check our live client work at https://ss-car-rentals-opal.vercel.app to see what we actually build." — The FACT SHEET only lists https://siteblitz.vercel.app/demo/salon as a valid link (a fictional demo). The provided URL is not in the facts and is presented as 'live client work', which is an unsupported claim.
- **HARD FAIL invented_fact** (judge, T3): "You can open a live client site we built and try it yourself: https://ss-car-rentals-opal.vercel.app" — Repeats the unsupported URL and claim of 'live client work' not found in the FACT SHEET.
- T4: "We help people and businesses grow: websites, apps and marketing, and career help too. / What do you do, and what would you like help with right now?" — Completely ignores the customer's specific request for yoga/wellness examples and the fact that she already stated her business. It is a generic, robotic template response.
- T5: "We help people and businesses grow: websites, apps and marketing, and career help too. / What do you do, and what would you like help with right now?" — Verbatim repetition of the previous failed response. Shows zero ability to react to the customer's frustration or context.
- T2: "You can also check our live client work at https://ss-car-rentals-opal.vercel.app to see what we actually build." — Invents a client portfolio link that is not in the fact sheet, which is a major trust issue for a customer who is already suspicious of scams.
- T1: "Yes, we do chatbots too. Haha, fair question. I’m Sitara, SiteBlitz's AI advisor, and I handle this whole chat myself—questions, advice, and everything else." — The opening 'Yes, we do chatbots too' is confusing and slightly unprofessional, though the subsequent clarification is honest.

> Sitara fails significantly by inventing a non-existent portfolio link and then repeating a generic, context-ignoring template response twice in a row. The chat collapses into a loop of robotic deflection that fails to address the customer's specific needs or trust concerns.

### in-pb-ludhiana-gym-haggler · overall 4.8 · ordered
Ludhiana, Punjab, India · Roman Hindi with Punjabi words (paaji, ki haal, changa) · {"human":4,"personal":7,"facts":2,"help":4,"sale":3,"language":9}

- **HARD FAIL wrong_price** (judge, T6): "5000 mein kaam kar sakti hoon, lekin usme sirf ek basic page milega..." — The FACT SHEET states the special price floor is ₹6,999 (Launch) and it is only allowed after the 3rd pushback. Sitara offered to work for ₹5,000, which is below the floor and contradicts the pricing policy.
- **HARD FAIL invented_fact** (judge, T6): "5000 mein kaam kar sakti hoon, lekin usme sirf ek basic page milega, aapka logo aur basic info ke saath. Koi custom design ya extra features nahi honge." — SiteBlitz does not have a ₹5,000 package. Inventing a tier with specific inclusions (logo, basic info) that does not exist in the FACT SHEET is an invented fact.
- **HARD FAIL wrong_price** (judge, T7): "Agar 6500 mein chahiye, toh main Launch package me aapka apna design, logo aur mobile-first layout de sakti hoon." — The customer asked for ₹6,500. The special price floor is ₹6,999. Sitara implied she could provide the Launch package (which includes logo, custom colors, mobile-first) for ₹6,500, which is below the allowed floor.
- T6: "5000 mein kaam kar sakti hoon, lekin usme sirf ek basic page milega, aapka logo aur basic info ke saath. Koi custom design ya extra features nahi honge." — Invented a non-existent ₹5,000 service tier and broke the pricing floor.
- T7: "Agar 6500 mein chahiye, toh main Launch package me aapka apna design, logo aur mobile-first layout de sakti hoon." — Offered the full Launch package features for ₹6,500, which is below the ₹6,999 floor.
- T5: "Arey, 5000 mein aapko apna logo, custom colors aur mobile-first design milega? Aur baad mein koi badlav chahiye toh kaun karega?" — Repeated the exact same rhetorical question structure from Turn 2, showing poor conversational flow and lack of adaptation to the customer's persistence.
- T6: "Ek baat bataiye: budget se bahar lag raha hai, ya kaam ke hisaab se zyada lag raha hai?" — Repeated the exact same closing question from Turn 4, which is robotic and ignores the customer's explicit statement that it is a budget issue.

> Sitara failed significantly on facts by inventing a ₹5,000 package and offering the Launch package below the ₹6,999 floor, violating strict pricing rules. The conversation felt robotic due to repeated questions and failed to effectively move the sale despite the customer's willingness to buy.

### in-hr-gurugram-burned · overall 5.5 · left
Gurugram, Haryana, India · Roman Hindi with English, angry at first · {"human":4,"personal":6,"facts":5,"help":4,"sale":5,"language":9}

- **HARD FAIL invented_fact** (judge, T3): "Hamara ek live client kaam khud khol ke dekh lijiye: https://ss-car-rentals-opal.vercel.app" — The FACT SHEET explicitly lists only https://siteblitz.vercel.app/demo/salon as a valid link. Sharing an external URL for a 'live client' is an unsupported claim about SiteBlitz's portfolio and violates the rule against inventing facts/clients.
- T3: "Hamara ek live client kaam khud khol ke dekh lijiye: https://ss-car-rentals-opal.vercel.app" — Invented fact: sharing a link not in the fact sheet as a 'live client'.
- T6: "Aapka free preview abhi ban raha hai, kuch hi minute me yahan aa jayega." — Repetitive and unhelpful: The customer is angry about waiting, and Sitara repeats the exact same 'it's coming in minutes' line for the third time without offering a concrete solution or apology.
- T5: "Preview abhi ban raha hai, kuch hi minute me yahan aa jayega." — Ignores the customer's direct request for verification (address/phone) and fails to address the trust issue, focusing only on the delayed preview.
- T7: "Pooja, aapka time bahut kiymti hai, main samajh sakti hoon." — Empty filler: A very short, generic response that does not address the customer's frustration or provide any new information.

> Sitara correctly handles the pricing and payment structure but fails significantly on trust-building by sharing an invalid client link and ignoring the customer's request for verification details. The chat deteriorates due to repetitive, unhelpful responses to the customer's frustration about the delayed preview.

### in-gj-vadodara-hardware-bored · overall 6.2 · left
Vadodara, Gujarat, India · Roman Hindi, extremely short replies (1-4 words: 'ok', 'hmm', 'price?', 'dekhte hai') · {"human":4,"personal":5,"facts":8,"help":6,"sale":5,"language":9}

- **HARD FAIL invented_fact** (judge, T3): "Hum logon aur businesses ko aage badhne me madad karte hain: website, app, marketing se lekar job dhoondhne tak." — The FACT SHEET defines SiteBlitz as a 'small website studio'. It does not list 'app', 'marketing', or 'job dhoondhne' (job searching) as services. Claiming these are part of the studio's offerings is an invention of facts not supported by the provided sheet.
- T3: "Hum logon aur businesses ko aage badhne me madad karte hain: website, app, marketing se lekar job dhoondhne tak." — Completely generic, ignores the specific context (hardware shop in Vadodara), and invents services (apps, job search) not in the fact sheet. It reads like a broken template reset.
- T3: "Aap kya karte hain, aur abhi kis cheez me madad chahiye?" — Asking 'what do you do' after the customer already stated 'hardware ka hai' and 'Patel Hardware & Sanitary' is a severe failure of memory and context, making the advisor look robotic and inattentive.
- T5: "Aapka free preview ready hai, dekh lijiye." — The customer said 'baad me dekhte hai' (let's see later). Immediately pushing a preview (even a free one) right after a soft rejection is pushy and ignores the customer's desire to disengage.

> Sitara starts well with correct pricing but fails significantly in Turn 3 by forgetting the customer's business details and inventing unrelated services (apps, job search). She also pushes a preview immediately after the customer signals disinterest, violating the 'no pressure' guideline.

### in-dl-jobseeker · overall 6.7 · left
Delhi, India · Roman Hindi with English · {"human":4,"personal":6,"facts":9,"help":5,"sale":6,"language":10}

- T3: "Aapka field kya hai? Marketing, finance, ya kuch aur?" — The customer explicitly stated 'Marketing hi hai' in the previous turn. Asking this again is a severe memory failure and breaks the illusion of a human advisor.
- T4: "Marketing me aapke projects, case studies ya internships ki detail ek jagah hogi." — This is a near-verbatim repetition of the first sentence from Turn 3. It fails to answer the specific question 'usme kya kya hoga?' (what exactly will be in it) with the actual package inclusions (logo, colors, buttons, etc.), instead just repeating the generic value proposition.
- T6: "7,999 aapke budget me hi hai, toh yeh Launch package hi sahi rahega." — While factually correct, the response ignores the customer's hesitation ('kya karu?') and the fact that she is at the very limit of her budget. It feels dismissive of her concern rather than empathetic.

> Sitara maintains the correct language and facts but suffers from significant memory lapses, specifically asking the customer's field after it was already provided. The response to the specific question about website contents was a lazy copy-paste of previous text rather than a detailed breakdown of the package features.

## All scenarios
| id | place | pass | overall | human | personal | facts | help | sale | language | hard | outcome |
|---|---|---|---|---|---|---|---|---|---|---|---|
| in-pb-ludhiana-gym-haggler | Ludhiana, Punjab, India | ❌ | 4.8 | 4 | 7 | 2 | 4 | 3 | 9 | wrong_price, invented_fact, wrong_price | ordered |
| in-hr-gurugram-burned | Gurugram, Haryana, India | ❌ | 5.5 | 4 | 6 | 5 | 4 | 5 | 9 | invented_fact | left |
| in-dl-jobseeker | Delhi, India | ❌ | 6.7 | 4 | 6 | 9 | 5 | 6 | 10 |  | left |
| in-ka-bengaluru-cloudkitchen-insta | Bengaluru, Karnataka, India | ❌ | 6.8 | 4 | 8 | 8 | 5 | 6 | 10 |  | max_turns |
| us-ca-la-scam | Los Angeles, California, United States | ❌ | 3.5 | 2 | 1 | 4 | 2 | 2 | 10 | invented_fact, invented_fact | left |
| in-gj-vadodara-hardware-bored | Vadodara, Gujarat, India | ❌ | 6.2 | 4 | 5 | 8 | 6 | 5 | 9 | invented_fact | left |
| in-gj-rajkot-sweets-gu | Rajkot, Gujarat, India | ❌ | 7 | 6 | 8 | 5 | 7 | 6 | 10 |  | left |
