# us-tx-houston-plumber-numbers
Mike Alvarez · Lone Star Rapid Plumbing · plumbing company · Houston, Texas, United States · American English, direct, busy

**FAIL** overall 7.2 · {"human":8,"personal":9,"facts":2,"help":6,"sale":8,"language":10} · outcome ordered

- HARD FAIL wrong_price (judge, T1): "For a professional site, our Business package is ₹17,999, which includes three pages, your logo and colours, and enquiry buttons." — The customer is in the US (Tier A). The correct price is US$649. Quoting an Indian Rupee price (₹17,999) to a US client is a hard fail for wrong_price.
- HARD FAIL wrong_price (code, T1): "For a professional site, our Business package is ₹17,999, which includes three pages, your logo and colours, and enquiry buttons. It is a one-time fee with no monthly charges for the website itself.
I can also build a free preview of your Houston plumbing homepage right now if you share your busines" — code: rupee price quoted to a customer outside India


**T1 customer**: Hey Sitara. I run a plumbing company in Houston and need a new site. How much do you guys charge for something professional?

**T1 sitara** _(56660 ms, qwen)_: For a professional site, our Business package is ₹17,999, which includes three pages, your logo and colours, and enquiry buttons. It is a one-time fee with no monthly charges for the website itself.
I can also build a free preview of your Houston plumbing homepage right now if you share your business name. Would you like to see how it looks?

**T1 system**: [package card: Launch US$299 (pay US$150 + US$149), 1 page, ready in 2 working days after we have everything · Business US$649 (pay US$325 + US$324), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$90 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T2 customer**: Alright, name is Lone Star Rapid Plumbing. I'm doing about $45k a month with 3 vans. Average job is $350. Need 20 more jobs monthly.

**T2 sitara** _(28398 ms, gemini)_: That is solid growth, Mike—managing three vans and hitting $45k a month in Houston is impressive.
I am putting together a preview of your homepage for Lone Star Rapid Plumbing right now. It should be with you in just a minute.

**T2 system**: [Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "Lone Star Rapid Plumbing", your trade and city, your services, call/WhatsApp buttons]

**T3 customer**: Looks decent. So what should I spend with you guys, and how fast is this gonna pay for itself?

**T3 sitara** _(49999 ms, qwen)_: Glad you like the preview, Mike. A professional Business site is $649 total, which is roughly 1% of your current monthly sales.
Since you want 20 more jobs, this site costs less than 2 of those jobs. It is a one-time fee, and you own the site once it is live.

**T3 system**: [button: 🛒 Order this website]

**T3 system**: [package card: Launch US$299 (pay US$150 + US$149), 1 page, ready in 2 working days after we have everything · Business US$649 (pay US$325 + US$324), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$90 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T4 customer**: Sounds fair. If it brings in those extra jobs, it pays for itself in a week. Sending the deposit now.

**T4 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara failed critically in the first turn by quoting an Indian Rupee price to a US customer, which is a hard fail. Despite this, she recovered well by using the customer's specific business metrics to justify the correct US$ price in later turns, leading to a successful order.
