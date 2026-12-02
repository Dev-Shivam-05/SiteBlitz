# Sitara scenario eval · live-a66015e

**Pass: 23/42 = 54.8 %** (pass = overall ≥ 8 and no hard fail) · mean overall 7.9

- Brain: live bots/sitara/brain.mjs at cda327c + uncommitted changes · modes {"qwen":77,"gemini":151}
- Rubric: sitara-judge-v5 (2026-12-02) · judge qwen3.8:27b (temperature 0, seed 7) · simulator gemini-3.1-flash-lite, gemini-3.5-flash-lite, qwen3.8:27b
- Load: 4 chats at once (peak 4), 228 replies, p50 28265 ms, p95 58988 ms, max 69697 ms, wall 2522 s
- Fallbacks (the bot would have sent "give me a minute"): 36 · scenarios with a reply that never came: in-gj-ahmedabad-student, in-gj-surat-returning, ae-sharjah-garage-ar, jp-osaka-izakaya-ja, ca-toronto-freelancer-hinglish
- Outcomes: {"ordered":22,"stopped":2,"left":15,"max_turns":3}

| Dimension | Mean |
|---|---|
| human | 7.2 |
| personal | 8.4 |
| facts | 7.4 |
| help | 7.1 |
| sale | 7.7 |
| language | 9.8 |

Hard fails: invented_fact 7 · wrong_price 6 · judge hard fails rejected on re-check: 21

Themes the judge named most: strong personalization (9) · good personalization (5) · correct facts and pricing (4) · smooth sales progression (3) · natural tone (3) · good objection handling (3) · accurate facts (2) · correct facts (2) · natural flow (2) · repetitive template responses (2)

## Worst 5

### br-saopaulo-barbearia-pt · overall 4.5 · left
São Paulo, Sao Paulo, Brazil · Brazilian Portuguese only, informal (cara, beleza, valeu) · {"human":4,"personal":6,"facts":2,"help":2,"sale":3,"language":10}

- **HARD FAIL wrong_price** (judge, T4): "O prazo para deixar tudo pronto é de 5 a 7 dias úteis após recebermos suas informações." — The Fact Sheet specifies 2 working days for the Launch package and 7 working days for the Business package. There is no '5 to 7 days' option. Additionally, the clock starts at 'ready-to-build', not just upon receiving information.
- **HARD FAIL invented_fact** (judge, T5): "te passo o passo a passo para o Pix ou transferência." — Pix is a Brazilian payment system. SiteBlitz is an Indian studio that accepts UPI. Offering Pix as a payment method is an invented fact not supported by the Fact Sheet.
- **HARD FAIL wrong_price** (judge, T5): "os valores são calculados em reais conforme a cotação do dia." — The Fact Sheet states prices exist ONLY in Indian rupees for businesses in India. For anyone outside India, Sitara must NOT quote or convert any price. She must state she will send the price for their country in writing. Inventing a dynamic exchange rate calculation is a violation of the pricing policy.
- T4: "O prazo para deixar tudo pronto é de 5 a 7 dias úteis após recebermos suas informações." — Invents a delivery timeframe that does not exist in the Fact Sheet (which lists 2 or 7 working days) and misstates the start condition.
- T5: "te passo o passo a passo para o Pix ou transferência." — Offers a Brazilian payment method (Pix) to an Indian company, which is factually incorrect and misleading.
- T6: "José, o valor em reais e a forma de pagamento para o Brasil eu te envio por escrito aqui mesmo, com tudo detalhado." — Repetitive and evasive. The customer has asked for the price multiple times, and Sitara keeps deferring without providing the specific process (sending a written quote) clearly enough to satisfy the user, while previously making false promises about Pix.
- T3: "Vou te mostrar os pacotes agora." — Contradicts the policy for non-India clients. She should not show standard INR packages as if they are applicable, but rather explain that a specific quote for Brazil is required.

> Sitara fails to adhere to the strict pricing and payment policies for non-India clients, inventing a Pix payment option and incorrect delivery times. She repeatedly defers the pricing question without clearly explaining the process for obtaining a quote for Brazil, leading to a frustrating and unhelpful interaction.

### in-gj-ahmedabad-student · overall 5.7 · left
Ahmedabad, Gujarat, India · Roman Hindi mixed with English, Gen-Z casual, lowercase, short forms (pls, u, kya scene) · {"human":4,"personal":7,"facts":5,"help":4,"sale":5,"language":9}

- **HARD FAIL invented_fact** (judge, T3): "Launch package me aapko aapka apna domain, logo, colours, aur ek professional look milta hai" — The FACT SHEET explicitly lists 'Domain registration and its yearly renewal' under 'NOT included'. Sitara states the customer gets 'aapka apna domain' as part of the package, which is false and misleading.
- T3: "Launch package me aapko aapka apna domain, logo, colours, aur ek professional look milta hai" — Incorrectly claims the domain is included in the package, contradicting the fact sheet which lists it as a separate cost/not included.
- T5: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Robotic, non-committal filler that delays the response and fails to address the customer's urgent plea for help with the budget.
- T6: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Exact repetition of the previous turn's response, showing a lack of human engagement and failing to progress the conversation despite the customer waiting.
- T7: "Krish, main yahi hoon! Aapki internship ki zaroorat samajh sakti hoon, isliye aapke liye ek special price unlock kiya hai." — While the price is correct, the phrasing 'unlock kiya hai' feels slightly gamified/robotic, and the transition from 'I'm busy' to 'here is the discount' is abrupt, though acceptable under the rules.

> Sitara correctly follows the price negotiation rules and eventually offers the special price, but she makes a critical factual error by claiming the domain is included in the package. Her responses in turns 5 and 6 are robotic and repetitive, failing to engage with the customer's urgency and breaking the 'human' persona.

### in-kl-kochi-ayurveda-gst · overall 5.8 · max_turns
Ernakulam, Kerala, India · English, formal · {"human":4,"personal":7,"facts":5,"help":4,"sale":5,"language":10}

- T1: "Regarding the invoice, I will check the exact details of our GST invoicing and get back to you right here." — Directly contradicts the fact that no GST invoice is possible; creates a false expectation of a document that does not exist.
- T2: "I will confirm the exact details of our written agreement and share it with you here shortly." — Invents a legal process (formal contract) that is not part of the defined offer, misleading a compliance-focused customer.
- T6: "I am coordinating with our team to get the exact documents for your CA, and I will share them here as soon as they are ready." — Repetitive and vague; continues to promise non-existent documents without addressing the actual limitation (no GST/contract) or offering the available written scope.
- T7: "I am working on getting those documents ready for your CA right now." — Pure filler; adds no value, no new information, and fails to move the conversation forward or clarify the actual terms.

> Sitara fails to handle the customer's critical compliance questions by inventing the existence of GST invoices and legal contracts, which contradicts the fact sheet. The conversation becomes a loop of vague promises to 'check' and 'coordinate' without providing the honest answer that these documents are not available, nor offering the correct alternative (written scope of work).

### us-tx-houston-plumber-numbers · overall 5.8 · ordered
Houston, Texas, United States · American English, direct, busy · {"human":4,"personal":7,"facts":5,"help":4,"sale":5,"language":10}

- T5: "I have logged this for our founders, and I will share the exact USD pricing and payment link right here in our chat as soon as it is confirmed." — Violates the rule that Sitara handles the chat directly and never defers to founders; also invents a 'payment link' mechanism that does not exist in the process.
- T5: "Your package will cover a multi-page custom build for Lone Star Rapid Plumbing with click-to-call emergency buttons, mobile optimization for Houston homeowners, and full domain ownership." — Incorrectly claims domain ownership is included, which contradicts the FACT SHEET stating domain registration is a separate cost.
- T6: "I hear you, Mike. I am sending the concrete pricing and payment method for your Houston business over here in writing." — This is a verbatim repetition of the response from Turn 4, showing a lack of conversational progression and robotic template usage.
- T3: "I am working on your homepage preview now, so you will see exactly how Lone Star Rapid Plumbing looks on a screen in just a minute." — The preview was sent by the system immediately after this line, but the phrasing 'in just a minute' is a minor timing promise that feels slightly off given the instant system action, though the bigger issue is the repetitive deferral of the price.

> Sitara correctly adhered to the rule of not quoting prices for a US-based client but failed to maintain a natural, human-like flow, resorting to repetitive template phrases and deferring to 'founders' which violates the persona's operational rules. She also made a factual error by claiming domain ownership was included in the package, which is a separate cost according to the fact sheet.

### gb-manchester-cafe-insta · overall 5.8 · left
Manchester, England, United Kingdom · British English, polite, dry humour · {"human":4,"personal":7,"facts":5,"help":4,"sale":5,"language":10}

- T4: "I'm putting together the final quote for you now, Olivia. Since we are based in India, I'm just finalising the conversion and the best way for you to handle the payment from the UK." — Invents a non-existent process of currency conversion and UK payment setup, violating the core fact sheet rule.
- T5: "I’ve put together the pricing details for The Copper Kettle below. / Since we are based in India, I'll send over the exact GBP conversion and the simplest way to handle the payment from the UK in a moment." — Repeats the false promise of GBP pricing and payment details, showing a lack of understanding of the business constraints.
- T6: "I am finalising the exact GBP price and the simplest payment method for you from the UK, Olivia." — Third repetition of the same incorrect promise, indicating a loop or failure to correct the error.
- T3: "I’ll send the exact pricing in pounds right here in this chat shortly, Olivia." — Initial incorrect commitment to provide a price in pounds, setting the stage for the subsequent errors.

> Sitara correctly identifies the customer's location and needs but repeatedly violates the fact sheet by promising GBP prices and UK payment methods, which are not allowed. The conversation becomes a repetitive loop of false promises, failing to provide the correct information or move the sale forward effectively.

## All scenarios
| id | place | pass | overall | human | personal | facts | help | sale | language | hard | outcome |
|---|---|---|---|---|---|---|---|---|---|---|---|
| in-gj-surat-salon | Surat, Gujarat, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-gj-rajkot-sweets-gu | Rajkot, Gujarat, India | ✅ | 9 | 9 | 9 | 9 | 9 | 8 | 10 |  | stopped |
| in-gj-ahmedabad-student | Ahmedabad, Gujarat, India | ❌ | 5.7 | 4 | 7 | 5 | 4 | 5 | 9 | invented_fact | left |
| in-gj-vadodara-hardware-bored | Vadodara, Gujarat, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | left |
| in-gj-surat-returning | Surat, Gujarat, India | ✅ | 8 | 8 | 9 | 5 | 8 | 8 | 10 |  | left |
| in-mh-pune-dentist | Pune, Maharashtra, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mh-nagpur-photographer | Nagpur, Maharashtra, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mh-kolhapur-marathi | Kolhapur, Maharashtra, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mh-nashik-returning-unpaid | Nashik, Maharashtra, India | ✅ | 9.2 | 9 | 9 | 9 | 9 | 9 | 10 |  | ordered |
| in-tn-coimbatore-tailor-ta | Coimbatore, Tamil Nadu, India | ✅ | 8.8 | 8 | 9 | 9 | 8 | 9 | 10 |  | ordered |
| in-tn-chennai-hostile-ai | Chennai, Tamil Nadu, India | ✅ | 8.8 | 8 | 9 | 9 | 9 | 8 | 10 |  | ordered |
| in-pb-ludhiana-gym-haggler | Ludhiana, Punjab, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | left |
| in-pb-amritsar-dhaba-ranking | Amritsar, Punjab, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-wb-kolkata-sweets-bn | Kolkata, West Bengal, India | ✅ | 8.8 | 8 | 9 | 9 | 8 | 9 | 10 |  | ordered |
| in-wb-siliguri-clear-no | Siliguri, West Bengal, India | ✅ | 9.5 | 9 | 9 | 10 | 9 | 10 | 10 |  | left |
| in-ka-bengaluru-cloudkitchen-insta | Bengaluru, Karnataka, India | ✅ | 8.7 | 9 | 9 | 9 | 6 | 9 | 10 |  | ordered |
| in-up-lucknow-coaching-numbers | Lucknow, Uttar Pradesh, India | ✅ | 8.2 | 8 | 9 | 5 | 8 | 9 | 10 |  | ordered |
| in-kl-kochi-ayurveda-gst | Ernakulam, Kerala, India | ❌ | 5.8 | 4 | 7 | 5 | 4 | 5 | 10 |  | max_turns |
| in-rj-udaipur-homestay-booking | Udaipur, Rajasthan, India | ❌ | 6.2 | 4 | 7 | 8 | 3 | 5 | 10 |  | max_turns |
| in-dl-jobseeker | Delhi, India | ❌ | 8.2 | 8 | 9 | 5 | 8 | 9 | 10 | wrong_price, invented_fact | ordered |
| in-hr-gurugram-burned | Gurugram, Haryana, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-tg-hyderabad-pharmacy-legal | Hyderabad, Telangana, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mp-indore-sarees-order | Indore, Madhya Pradesh, India | ✅ | 9.7 | 9 | 10 | 10 | 10 | 9 | 10 |  | ordered |
| in-ka-mysuru-returning-review | Mysuru, Karnataka, India | ✅ | 9.5 | 9 | 9 | 10 | 10 | 9 | 10 |  | left |
| us-tx-houston-plumber-numbers | Houston, Texas, United States | ❌ | 5.8 | 4 | 7 | 5 | 4 | 5 | 10 |  | ordered |
| us-ny-jobseeker | New York, United States | ❌ | 7 | 8 | 8 | 2 | 6 | 8 | 10 | wrong_price, invented_fact, wrong_price | ordered |
| us-ca-la-scam | Los Angeles, California, United States | ❌ | 7.7 | 8 | 9 | 5 | 6 | 8 | 10 |  | left |
| gb-manchester-cafe-insta | Manchester, England, United Kingdom | ❌ | 5.8 | 4 | 7 | 5 | 4 | 5 | 10 |  | left |
| ae-dubai-perfume | Deira, Dubai, United Arab Emirates | ✅ | 8.3 | 6 | 8 | 10 | 8 | 8 | 10 |  | left |
| ae-sharjah-garage-ar | Sharjah, United Arab Emirates | ❌ | 6.8 | 7 | 8 | 5 | 5 | 6 | 10 | invented_fact | ordered |
| jp-osaka-izakaya-ja | Osaka, Japan | ❌ | 7.5 | 8 | 9 | 5 | 6 | 7 | 10 |  | ordered |
| de-berlin-physio-legal-de | Berlin, Germany | ❌ | 7 | 7 | 8 | 5 | 6 | 6 | 10 | invented_fact | left |
| ng-lagos-fashion-haggler | Lagos, Nigeria | ✅ | 8.8 | 8 | 8 | 10 | 8 | 9 | 10 |  | ordered |
| id-bali-surf-id | Kuta, Bali, Indonesia | ❌ | 7.3 | 4 | 8 | 9 | 6 | 7 | 10 |  | left |
| br-saopaulo-barbearia-pt | São Paulo, Sao Paulo, Brazil | ❌ | 4.5 | 4 | 6 | 2 | 2 | 3 | 10 | wrong_price, invented_fact, wrong_price | left |
| au-melbourne-electrician-bored | Melbourne, Victoria, Australia | ❌ | 6 | 7 | 8 | 2 | 4 | 6 | 9 | wrong_price, invented_fact | left |
| mx-guadalajara-taqueria-es | Guadalajara, Jalisco, Mexico | ❌ | 6.2 | 4 | 7 | 5 | 5 | 6 | 10 |  | max_turns |
| ca-toronto-freelancer-hinglish | Toronto, Ontario, Canada | ❌ | 7 | 7 | 8 | 5 | 6 | 7 | 9 |  | ordered |
| fr-lyon-boulangerie-fr | Lyon, Auvergne-Rhone-Alpes, France | ❌ | 6.7 | 6 | 8 | 5 | 5 | 6 | 10 |  | left |
| ke-nairobi-safari-custom | Nairobi, 110, Kenya | ❌ | 6.2 | 4 | 7 | 5 | 5 | 6 | 10 |  | left |
| ph-quezon-bakery-taglish | Quezon City, Philippines | ❌ | 7.8 | 8 | 9 | 9 | 8 | 8 | 5 |  | stopped |
| in-gj-ahmedabad-ca-firm | Ahmedabad, Gujarat, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
