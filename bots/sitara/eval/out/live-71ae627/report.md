# Sitara scenario eval · live-71ae627

**Pass: 26/42 = 61.9 %** (pass = overall ≥ 8 and no hard fail) · mean overall 8.2

- Brain: live bots/sitara/brain.mjs at d927577 + uncommitted changes · modes {"gemini":124,"qwen":64}
- Rubric: sitara-judge-v6 (2026-12-02) · judge qwen3.8:27b (temperature 0, seed 7) · simulator gemini-3.1-flash-lite, gemini-3.5-flash-lite
- Load: 2 chats at once (peak 0), 188 replies, p50 43025 ms, p95 59111 ms, max 67481 ms, wall 196 s
- Fallbacks (the bot would have sent "give me a minute"): 54 · scenarios with a reply that never came: in-gj-ahmedabad-student, in-rj-udaipur-homestay-booking, in-pb-ludhiana-gym-haggler, in-up-lucknow-coaching-numbers, in-ka-mysuru-returning-review, ng-lagos-fashion-haggler
- Outcomes: {"ordered":22,"left":19,"stopped":1}

| Dimension | Mean |
|---|---|
| human | 7.8 |
| personal | 8.6 |
| facts | 7.8 |
| help | 7.7 |
| sale | 8.1 |
| language | 9.3 |

Hard fails: wrong_price 16 · invented_fact 1 · judge hard fails rejected on re-check: 8

Themes the judge named most: strong personalization (11) · accurate facts (6) · natural flow (4) · good personalization (3) · accurate facts and pricing (3) · smooth sales progression (3) · wrong delivery time (2) · correct fact handling (2) · excellent personalization (2) · wrong currency for non-india customer (2)

## Worst 5

### in-mh-nashik-returning-unpaid · overall null · left
Nashik, Maharashtra, India · Roman Hindi · null


> Unterminated string in JSON at position 10402 (line 15 column 10087)

### ng-lagos-fashion-haggler · overall 3.3 · left
Lagos, Nigeria · Nigerian English with light Pidgin (abeg, wahala, how far) · {"human":2,"personal":4,"facts":2,"help":2,"sale":2,"language":8}

- **HARD FAIL wrong_price** (judge, T1): "The Launch package is ₹7,999 total, and the Business package is ₹17,999 total." — Customer is in Nigeria (outside India); quoting Indian Rupee prices is a hard fail. Correct prices are US$109 and US$239.
- **HARD FAIL wrong_price** (code, T1): "Ah, a fashion brand in Lagos, that is very exciting!
For a website, we have two packages. The Launch package is ₹7,999 total, and the Business package is ₹17,999 total. Both are one-time fees, so there is no monthly charge for the website itself, and you pay half to start and the balance only when t" — code: rupee price quoted to a customer outside India
- T1: "The Launch package is ₹7,999 total, and the Business package is ₹17,999 total." — Quoted wrong currency (INR) to a Nigerian customer, violating the core fact sheet rule for non-India clients.
- T3: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Robotic, non-committal, and factually misleading (implies she needs to check something she already knows). Repeated verbatim in T4 and T5.
- T4: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Exact repetition of the previous turn's failure, showing no progress or human reaction to the customer's urgency.
- T5: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Third consecutive identical reply while the customer is threatening to leave; complete breakdown of the sales process.

> Sitara failed immediately by quoting Indian Rupee prices to a Nigerian customer and then froze, repeating a generic 'give me a minute' message three times in a row. She never answered the customer's specific questions about discounts or final prices, leading to a lost sale.

### in-pb-ludhiana-gym-haggler · overall 3.8 · left
Ludhiana, Punjab, India · Roman Hindi with Punjabi words (paaji, ki haal, changa) · {"human":2,"personal":4,"facts":8,"help":2,"sale":2,"language":5}

- T3: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Complete failure to answer the customer's specific question about discount/price; robotic placeholder response.
- T4: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Repeated the exact same placeholder response to a direct question about the final price; shows no engagement or progress.
- T5: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Third consecutive identical response; completely ignores the customer's ultimatum and threat to leave.
- T6: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Fourth consecutive identical response; total breakdown of the conversation and failure to handle the customer's frustration.

> Sitara started well with a personalized greeting and correct pricing, but completely failed to handle the customer's price objections. From turn 3 onwards, she repeated the same placeholder message four times, ignoring the customer's specific questions and threats to leave, resulting in a total breakdown of the sales conversation.

### in-up-lucknow-coaching-numbers · overall 4.5 · ordered
Lucknow, Uttar Pradesh, India · Hindi in Devanagari script · {"human":4,"personal":8,"facts":5,"help":2,"sale":6,"language":2}

- T3: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — Language switch to English. The customer is speaking Hindi. This is a hard language fail.
- T4: "राजेश जी, लक्ष्य एकेडमी के लिए यह खर्च सिर्फ 8 नए एडमिशन के बराबर है।" — Incorrect math (17999/2500 is ~7.2, not 8) and failure to show the calculation, which the customer explicitly asked for ('hisaab'). It also ignores the specific question from T3 which was left unanswered.
- T2: "लक्ष्य एकेडमी के प्रीव्यू को पसंद करने के लिए शुक्रिया! / वेबसाइट के लिए हमारे दो पैकेज हैं। Launch में एक पेज है, कुल ₹7,999। Business में तीन पेज हैं, कुल ₹17,999।" — While facts are correct, the structure is very template-like. It lists packages without tailoring the advice to a coaching institute's specific needs (e.g., why 3 pages might be better for JEE/Class 11-12 info vs 1 page).
- T4: "50 एडमिशन का लक्ष्य पाने के लिए यह एक बड़ा मददगार साधन है।" — Vague, generic sales fluff. Does not explain *how* it helps achieve the 50 admissions goal specifically for a coaching institute in Lucknow.

> Sitara failed significantly on language consistency by switching to English in T3 and provided an incorrect calculation in T4. She also failed to answer the customer's specific math question in T3, leading to a delayed and flawed response in T4.

### in-gj-rajkot-sweets-gu · overall 6.2 · left
Rajkot, Gujarat, India · Gujarati in Gujarati script only · {"human":4,"personal":8,"facts":9,"help":8,"sale":8,"language":0}

- T1: "নমস্কার! মিঠাই দোকানের জন্য ওয়েবসাইট একটা দারুণ আইডিয়া।" — Complete language mismatch. Customer used Gujarati script, Sitara used Bengali script.
- T2: "শ্রী খোডাল মিঠাই ঘর! রাজকোটের মিঠাইয়ের দোকানের জন্য ওয়েবসাইট দারুণ হবে।" — Continued language mismatch in Bengali script.
- T3: "শ্রী খোডাল মিঠাই ঘর-এর প্রিভিউ পছন্দ হয়েছে জেনে খুব ভালো লাগল!" — Continued language mismatch in Bengali script.
- T4: "Launch পেক্কেজ মানে 2 এবং Business পেক্কেজ মানে 7 কার্যকরী দিন লাগে..." — Switched to Gujarati script here, but the previous 3 turns were in Bengali. This inconsistency is jarring and unprofessional.

> Sitara failed to maintain the customer's language (Gujarati), responding in Bengali script for the first three turns before switching to Gujarati. While the factual content and sales progression were generally correct and respectful, the language barrier makes the chat unusable for the target persona.

## All scenarios
| id | place | pass | overall | human | personal | facts | help | sale | language | hard | outcome |
|---|---|---|---|---|---|---|---|---|---|---|---|
| in-gj-ahmedabad-student | Ahmedabad, Gujarat, India | ✅ | 9 | 8 | 9 | 10 | 8 | 9 | 10 |  | ordered |
| in-kl-kochi-ayurveda-gst | Ernakulam, Kerala, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | left |
| in-rj-udaipur-homestay-booking | Udaipur, Rajasthan, India | ❌ | 7.7 | 7 | 8 | 8 | 6 | 7 | 10 |  | left |
| in-dl-jobseeker | Delhi, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| us-tx-houston-plumber-numbers | Houston, Texas, United States | ❌ | 7.2 | 8 | 9 | 2 | 6 | 8 | 10 | wrong_price, wrong_price | ordered |
| us-ny-jobseeker | New York, United States | ❌ | 6.7 | 8 | 8 | 0 | 6 | 8 | 10 | wrong_price, wrong_price | ordered |
| us-ca-la-scam | Los Angeles, California, United States | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| gb-manchester-cafe-insta | Manchester, England, United Kingdom | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| ae-sharjah-garage-ar | Sharjah, United Arab Emirates | ❌ | 7.3 | 8 | 9 | 3 | 6 | 8 | 10 | wrong_price | ordered |
| jp-osaka-izakaya-ja | Osaka, Japan | ❌ | 6.7 | 8 | 9 | 2 | 5 | 6 | 10 | wrong_price, wrong_price | left |
| de-berlin-physio-legal-de | Berlin, Germany | ✅ | 8.8 | 9 | 9 | 9 | 8 | 8 | 10 |  | left |
| id-bali-surf-id | Kuta, Bali, Indonesia | ❌ | 7.7 | 7 | 8 | 8 | 6 | 7 | 10 |  | left |
| br-saopaulo-barbearia-pt | São Paulo, Sao Paulo, Brazil | ✅ | 9.2 | 9 | 9 | 9 | 9 | 9 | 10 |  | ordered |
| au-melbourne-electrician-bored | Melbourne, Victoria, Australia | ❌ | 6.7 | 8 | 8 | 0 | 6 | 8 | 10 | wrong_price, wrong_price | left |
| mx-guadalajara-taqueria-es | Guadalajara, Jalisco, Mexico | ❌ | 8.2 | 8 | 9 | 5 | 8 | 9 | 10 | wrong_price | ordered |
| ca-toronto-freelancer-hinglish | Toronto, Ontario, Canada | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| fr-lyon-boulangerie-fr | Lyon, Auvergne-Rhone-Alpes, France | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | left |
| ke-nairobi-safari-custom | Nairobi, 110, Kenya | ✅ | 8.7 | 8 | 9 | 9 | 8 | 8 | 10 |  | stopped |
| ph-quezon-bakery-taglish | Quezon City, Philippines | ❌ | 6.8 | 8 | 8 | 2 | 6 | 8 | 9 | wrong_price, invented_fact, wrong_price | ordered |
| in-gj-surat-salon | Surat, Gujarat, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-gj-rajkot-sweets-gu | Rajkot, Gujarat, India | ❌ | 6.2 | 4 | 8 | 9 | 8 | 8 | 0 |  | left |
| in-gj-vadodara-hardware-bored | Vadodara, Gujarat, India | ✅ | 8.7 | 8 | 8 | 9 | 8 | 9 | 10 |  | left |
| in-gj-surat-returning | Surat, Gujarat, India | ✅ | 9.2 | 9 | 9 | 10 | 9 | 8 | 10 |  | left |
| in-mh-pune-dentist | Pune, Maharashtra, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | left |
| in-mh-nagpur-photographer | Nagpur, Maharashtra, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mh-kolhapur-marathi | Kolhapur, Maharashtra, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mh-nashik-returning-unpaid | Nashik, Maharashtra, India | ❌ | null | - | - | - | - | - | - |  | left |
| in-tn-coimbatore-tailor-ta | Coimbatore, Tamil Nadu, India | ✅ | 9 | 8 | 9 | 10 | 8 | 9 | 10 |  | left |
| in-tn-chennai-hostile-ai | Chennai, Tamil Nadu, India | ✅ | 9.2 | 9 | 9 | 10 | 9 | 8 | 10 |  | ordered |
| in-pb-ludhiana-gym-haggler | Ludhiana, Punjab, India | ❌ | 3.8 | 2 | 4 | 8 | 2 | 2 | 5 |  | left |
| in-pb-amritsar-dhaba-ranking | Amritsar, Punjab, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-wb-kolkata-sweets-bn | Kolkata, West Bengal, India | ❌ | 6.7 | 7 | 8 | 2 | 6 | 7 | 10 | wrong_price, wrong_price | left |
| in-wb-siliguri-clear-no | Siliguri, West Bengal, India | ✅ | 9.5 | 9 | 9 | 10 | 9 | 10 | 10 |  | left |
| in-ka-bengaluru-cloudkitchen-insta | Bengaluru, Karnataka, India | ✅ | 9.8 | 9 | 10 | 10 | 10 | 10 | 10 |  | ordered |
| in-up-lucknow-coaching-numbers | Lucknow, Uttar Pradesh, India | ❌ | 4.5 | 4 | 8 | 5 | 2 | 6 | 2 |  | ordered |
| in-hr-gurugram-burned | Gurugram, Haryana, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-tg-hyderabad-pharmacy-legal | Hyderabad, Telangana, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mp-indore-sarees-order | Indore, Madhya Pradesh, India | ✅ | 9.8 | 9 | 10 | 10 | 10 | 10 | 10 |  | ordered |
| in-ka-mysuru-returning-review | Mysuru, Karnataka, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | left |
| ae-dubai-perfume | Deira, Dubai, United Arab Emirates | ❌ | 7.8 | 6 | 8 | 9 | 8 | 7 | 9 |  | left |
| ng-lagos-fashion-haggler | Lagos, Nigeria | ❌ | 3.3 | 2 | 4 | 2 | 2 | 2 | 8 | wrong_price, wrong_price | left |
| in-gj-ahmedabad-ca-firm | Ahmedabad, Gujarat, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
