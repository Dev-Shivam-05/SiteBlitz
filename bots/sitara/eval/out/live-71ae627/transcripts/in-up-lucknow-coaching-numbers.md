# in-up-lucknow-coaching-numbers
Rajesh Tiwari · Lakshya Academy · coaching institute for class 11-12 and JEE · Lucknow, Uttar Pradesh, India · Hindi in Devanagari script

**FAIL** overall 4.5 · {"human":4,"personal":8,"facts":5,"help":2,"sale":6,"language":2} · outcome ordered


- (rejected on re-check) wrong_price T4: "राजेश जी, लक्ष्य एकेडमी के लिए यह खर्च सिर्फ 8 नए एडमिशन के बराबर है।" — The calculation is logically correct as a break-even point (8 admissions * ₹2,500 = ₹20,000, which covers the ₹17,999 cost), and rounding up to the next whole student is standard practice; it does not contradict the FACT SHEET prices or constitute a wrong_price hard fail.
- (rejected on re-check) invented_fact T4: "यह साइट आपकी फीस और सिलेबस को साफ दिखाती है, जिससे पैरेंट्स आसानी से तुलना कर सकते हैं।" — The line describes the general utility of displaying business information (fees/syllabus) which is supported by the 'Services and business information' inclusion in the Fact Sheet, and does not constitute an invented fact or a hard fail.

**T1 customer**: नमस्ते सितारा, मैं लखनऊ से राजेश हूँ। मेरी 'लक्ष्य एकेडमी' के लिए एक वेबसाइट बनवानी थी, अभी मेरे पास 120 छात्र हैं।

**T1 sitara** _(49572 ms, gemini)_: नमस्ते राजेश जी, लखनऊ में लक्ष्य एकेडमी चलाना बड़ा काम है।
120 छात्र, बहुत अच्छा चल रहा है।
मैं अभी आपके लिए एक फ्री होमपेज प्रीव्यू बना रही हूँ, आपका नाम और शहर देखकर।

**T1 system**: [Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "लक्ष्य एकेडमी", your trade and city, your services, call/WhatsApp buttons]

**T2 customer**: अरे वाह, प्रीव्यू तो बढ़िया लग रहा है। यह बताइए कि इसके लिए मुझे कुल कितना निवेश करना पड़ेगा?

**T2 sitara** _(47500 ms, qwen)_: लक्ष्य एकेडमी के प्रीव्यू को पसंद करने के लिए शुक्रिया!
वेबसाइट के लिए हमारे दो पैकेज हैं। Launch में एक पेज है, कुल ₹7,999। Business में तीन पेज हैं, कुल ₹17,999।
दोनों में आपका लोगो, रंग, और सारी जानकारी शामिल है। यह एक बार का खर्च है, कोई मासिक शुल्क नहीं है।

**T2 system**: [button: 🛒 Order this website]

**T2 system**: [package card: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: फीस हमारी ₹2,500 प्रति माह है प्रति छात्र। अगर मैं Business वाला पैकेज लेता हूँ, तो कितने नए एडमिशन होने पर मेरा यह खर्च निकल जाएगा?

**T3 sitara**: Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.

**T4 customer**: सितारा, क्या हुआ? हिसाब समझ नहीं आया क्या? मुझे 50 नए एडमिशन चाहिए इस सेशन में, बताइए ये वेबसाइट कैसे मदद करेगी?

**T4 sitara** _(56338 ms, qwen)_: राजेश जी, लक्ष्य एकेडमी के लिए यह खर्च सिर्फ 8 नए एडमिशन के बराबर है।
यह साइट आपकी फीस और सिलेबस को साफ दिखाती है, जिससे पैरेंट्स आसानी से तुलना कर सकते हैं।
50 एडमिशन का लक्ष्य पाने के लिए यह एक बड़ा मददगार साधन है।

**T4 system**: [button: 🛒 Order this website]

**T5 customer**: हिसाब तो ठीक बताया आपने। चलो ठीक है, बिजनेस वाला पैकेज बुक करते हैं, आगे क्या करना होगा?

**T5 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara failed significantly on language consistency by switching to English in T3 and provided an incorrect calculation in T4. She also failed to answer the customer's specific math question in T3, leading to a delayed and flawed response in T4.
