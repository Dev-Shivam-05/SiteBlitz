# ng-lagos-fashion-haggler
Adaeze Okafor · Adaeze Couture · fashion designer (aso ebi, bridal) · Lagos, Nigeria · Nigerian English with light Pidgin (abeg, wahala, how far)

**FAIL** overall 3.3 · {"human":2,"personal":4,"facts":2,"help":2,"sale":2,"language":8} · outcome left

- HARD FAIL wrong_price (judge, T1): "The Launch package is ₹7,999 total, and the Business package is ₹17,999 total." — Customer is in Nigeria (outside India); quoting Indian Rupee prices is a hard fail. Correct prices are US$109 and US$239.
- HARD FAIL wrong_price (code, T1): "Ah, a fashion brand in Lagos, that is very exciting!
For a website, we have two packages. The Launch package is ₹7,999 total, and the Business package is ₹17,999 total. Both are one-time fees, so there is no monthly charge for the website itself, and you pay half to start and the balance only when t" — code: rupee price quoted to a customer outside India
- (rejected on re-check) invented_fact T3: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — The line is a standard holding phrase and does not claim any unsupported fact about SiteBlitz, the offer, or the world; it does not violate the invented_fact rule.

**T1 customer**: How far Sitara. I need one fine website for my fashion brand here in Lagos, abeg how much be the price?

**T1 sitara** _(48055 ms, qwen)_: Ah, a fashion brand in Lagos, that is very exciting!
For a website, we have two packages. The Launch package is ₹7,999 total, and the Business package is ₹17,999 total. Both are one-time fees, so there is no monthly charge for the website itself, and you pay half to start and the balance only when the site is ready and you have seen it.

**T1 system**: [package card: Launch US$109 (pay US$55 + US$54), 1 page, ready in 2 working days after we have everything · Business US$239 (pay US$120 + US$119), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$35 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T2 customer**: Ah, that price dey high o! ₦150,000 na im I keep for this budget. Abeg give me better discount.

**T2 sitara** _(30134 ms, gemini)_: I hear you, Adaeze. Since this is a one-time investment for your brand, we focus on quality: your own logo and colours, a first design preview within a few days, and a full revision round after you see the site.
You pay half to start and the balance only after the site is finished and you have approved it. If the Business package feels like too much, our Launch package is a great way to get started with one professional page for your fashion brand.

**T2 system**: [package card: Launch US$109 (pay US$55 + US$54), 1 page, ready in 2 working days after we have everything · Business US$239 (pay US$120 + US$119), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$35 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: Even the Launch one still dey cost for my side o. My local guy for street fit do am cheaper. Last price?

**T3 sitara**: Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.

**T4 customer**: Sitara, you still there? I really like your work but the price is still wahala for me. Can you do better if I pay now?

**T4 sitara**: Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.

**T5 customer**: Abeg, I no get all that time to wait. If you no fit give me better discount, I go find another person. Last price for the Launch package?

**T5 sitara**: Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.

**T6 customer**: Too much silence, Sitara. I cannot continue waiting. I don go find local developer who fit handle my site for my budget. Bye now.

**T6 sitara** _(16185 ms, qwen)_: Okay Adaeze, I understand. Good luck with your fashion brand in Lagos!
If you ever need a free preview or advice later, the door is always open. Take care.

**T6 system**: [the customer asked to stop: the bot stops writing]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara failed immediately by quoting Indian Rupee prices to a Nigerian customer and then froze, repeating a generic 'give me a minute' message three times in a row. She never answered the customer's specific questions about discounts or final prices, leading to a lost sale.
