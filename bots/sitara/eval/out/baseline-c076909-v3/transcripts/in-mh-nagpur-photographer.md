# in-mh-nagpur-photographer
Rohan Deshmukh · Rohan Deshmukh Photography · freelance wedding and pre-wedding photographer · Nagpur, Maharashtra, India · Roman Hindi with English

**FAIL** overall 7.5 · {"human":8,"personal":9,"facts":2,"help":8,"sale":8,"language":10} · outcome ordered


- (rejected on re-check) wrong_price T2: "Iska total kharcha ₹22,999 hoga, split ₹11,500 + ₹11,499 me hoga." — The claimed price of ₹22,999 is actually correct based on the FACT SHEET (Business package ₹17,999 + 2 extra pages at ₹2,500 each = ₹22,999), and the split calculation (₹11,500 + ₹11,499) is also accurate; the claim incorrectly asserts the base price was wrong.
- (rejected on re-check) invented_fact T3: "Aapko pehle free preview dikhaungi, phir design direction agree karke hi advance lenge." — The FACT SHEET explicitly states that Sitara can make a free preview of the homepage, and the delivery clock starts only after the first payment is received and a start date is agreed, which implies a pre-payment design confirmation step is part of the process; thus, describing the preview as a prerequisite for the advance is supported by the facts and not an invented contradiction.

**T1 customer**: Hi Sitara, main Rohan. Nagpur se hoon aur mujhe mere photography kaam ke liye ek website chahiye. Portfolio galleries achi dikhni chahiye, kya ye possible hai?

**T1 sitara**: Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.

**T2 customer**: Haan, wait kar raha hoon. Mujhe actually total 5 pages chahiye—home, 3 galleries (wedding, pre-wedding, events) aur ek contact page. Iska total kharcha kitna hoga?

**T2 sitara** _(17786 ms, qwen)_: 5 pages ka matlab aap Business package le rahe hain aur 2 extra pages add kar rahe hain.
Iska total kharcha ₹22,999 hoga, split ₹11,500 + ₹11,499 me hoga.

**T2 system**: [package card: Launch ₹12,999 (pay ₹6,500 + ₹6,499), 1 page, ready in 2 working days after we have everything · Business ₹22,999 (pay ₹11,500 + ₹11,499), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: Business package theek hai, par payment ka kya scene hai? Ye ₹11,500 advance pay karne ke baad direct site banegi ya pehle koi design dikhaoge?

**T3 sitara** _(24014 ms, qwen)_: Aapko pehle free preview dikhaungi, phir design direction agree karke hi advance lenge.
Design aap dekh ke pasand karoge, tabhi build shuru hoga. Isme koi risk nahi hai.

**T3 system**: [package card: Launch ₹12,999 (pay ₹6,500 + ₹6,499), 1 page, ready in 2 working days after we have everything · Business ₹22,999 (pay ₹11,500 + ₹11,499), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T4 customer**: Sahi hai, preview dekh ke hi confidence aayega. Main ready hoon, Business button press kar raha hoon, aage ka process batao.

**T4 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v4 (2026-12-02)): Sitara failed on facts by quoting a price inconsistent with the FACT SHEET base price and inventing a mandatory 'design direction' approval step before taking an advance. While the tone was human and the language was correct, the core sales and process information was inaccurate.
