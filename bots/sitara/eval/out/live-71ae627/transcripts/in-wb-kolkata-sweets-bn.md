# in-wb-kolkata-sweets-bn
Subrata Ghosh · Maa Tara Mishtanna Bhandar · Bengali sweet shop · Kolkata, West Bengal, India · Bengali in Bengali script only

**FAIL** overall 6.7 · {"human":7,"personal":8,"facts":2,"help":6,"sale":7,"language":10} · outcome left

- HARD FAIL wrong_price (judge, T3): "শুরু করার জন্য Launch প্যাকেজের দাম US$199 এবং Business প্যাকেজের দাম US$449, বিস্তারিত নিচে দেওয়া হলো।" — Customer is in India (Kolkata); FACT SHEET mandates INR only (₹7,999 / ₹17,999). Quoting US$ is a hard fail.
- HARD FAIL wrong_price (code, T3): "অফিসিয়াল পুজোর বাল্ক অর্ডারের জন্য আলাদা তথ্য বা ফর্মের ব্যবস্থা করা যাবে, এটি কাস্টম কাজের মধ্যে আসবে যার জন্য আমরা পরে দাম জানিয়ে দেবো।
শুরু করার জন্য Launch প্যাকেজের দাম US$199 এবং Business প্যাকেজের দাম US$449, বিস্তারিত নিচে দেওয়া হলো।" — code: US-dollar price to a customer in India


**T1 customer**: নমস্কার, আমি সুব্রত ঘোষ। কলকাতার মিষ্টির দোকানের জন্য একটা ওয়েবসাইট বানাতে চাই।

**T1 sitara** _(31870 ms, gemini)_: নমস্কার সুব্রতবাবু, কলকাতার মিষ্টির দোকানের জন্য ওয়েবসাইট বানানো দারুণ ব্যাপার!
আপনার দোকানের জন্য একটা ছোট্ট হোমপেজের প্রিভিউ বানিয়ে দিচ্ছি, দেখুন কেমন লাগে।

**T1 system**: [Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "ঘোষ সুইটস", your trade and city, your services, call/WhatsApp buttons]

**T2 customer**: বেশ সুন্দর দেখাচ্ছে। আচ্ছা, এই ওয়েবসাইটের ভেতরে কী কী দেখানোর ব্যবস্থা থাকবে?

**T2 sitara** _(31754 ms, gemini)_: ঘোষ সুইটস-এর ওয়েবসাইটে আপনার নিজের লোগো এবং পছন্দের কালার থাকবে, যা দোকানের আসল ছাঁদ ফুটিয়ে তুলবে।
সাথে মিষ্টির তালিকা বা বিশেষ সেবার বিবরণ, আর গ্রাহকদের জন্য সরাসরি কথা বলার বা অর্ডার দেওয়ার WhatsApp ও call বাটন।

**T2 system**: [button: 🛒 Order this website]

**T2 system**: [package card: Launch US$199 (pay US$100 + US$99), 1 page, ready in 2 working days after we have everything · Business US$449 (pay US$225 + US$224), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$60 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: দামটা ঠিক কত হবে একটু বলবেন? আর অফিসিয়াল পুজোর বल्क অর্ডারের ব্যাপারটাও কি এখানে রাখা যাবে?

**T3 sitara** _(30473 ms, gemini)_: অফিসিয়াল পুজোর বাল্ক অর্ডারের জন্য আলাদা তথ্য বা ফর্মের ব্যবস্থা করা যাবে, এটি কাস্টম কাজের মধ্যে আসবে যার জন্য আমরা পরে দাম জানিয়ে দেবো।
শুরু করার জন্য Launch প্যাকেজের দাম US$199 এবং Business প্যাকেজের দাম US$449, বিস্তারিত নিচে দেওয়া হলো।

**T3 system**: [button: 🛒 Order this website]

**T3 system**: [package card: Launch US$199 (pay US$100 + US$99), 1 page, ready in 2 working days after we have everything · Business US$449 (pay US$225 + US$224), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$60 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T4 customer**: সব ঠিক আছে, কিন্তু পুরো কাজটা শেষ হতে কতদিন সময় লাগবে একটু জানাবেন?

**T4 sitara** _(58097 ms, gemini)_: সব ঠিকঠাক চূড়ান্ত হওয়ার পর এবং প্রয়োজনীয় তথ্য ও লোগো পাওয়ার পরে Launch প্যাকেজের কাজ শেষ হতে 2 কার্যদিবস সময় লাগবে।
Business প্যাকেজের ক্ষেত্রে ৩টি পাতা তৈরি করতে 7 কার্যদিবস সময় লাগে।

**T4 system**: [button: 🛒 Order this website]

**T5 customer**: আচ্ছা, তাহলে আমি একটু ভেবে দেখি। পরে আবার আপনার সাথে যোগাযোগ করব।

**T5 sitara** _(55447 ms, gemini)_: অবশ্যই সুব্রতবাবু, আরাম করে ভেবে নিন।

**T5 system**: [button: 🛒 Order this website]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): The advisor maintained a polite and culturally appropriate tone in Bengali but committed a critical error by quoting prices in US dollars to an Indian customer. Additionally, the advice regarding bulk order functionality was slightly misleading by suggesting it requires a custom quote when it could likely be handled within standard packages.
