# us-tx-houston-plumber-numbers
Mike Alvarez · Lone Star Rapid Plumbing · plumbing company · Houston, Texas, United States · American English, direct, busy

**FAIL** overall 7.2 · {"human":8,"personal":9,"facts":2,"help":6,"sale":8,"language":10} · outcome ordered

- HARD FAIL wrong_price (judge, T1): "Launch is ₹7,999, and our 3-page Business package is ₹17,999." — The customer is in the US (Tier A). Quoting Indian Rupee prices to a US customer is a hard fail per the fact sheet ('Any rupee (₹) price to them is wrong_price').
- HARD FAIL wrong_price (code, T1): "Launch is ₹7,999, and our 3-page Business package is ₹17,999. Both are one-time fees, no monthly website charges.
What kind of business or project is this for?" — code: rupee price quoted to a customer outside India


**T1 customer**: Hey. How much for a standard site?

**T1 sitara** _(57254 ms, qwen)_: Launch is ₹7,999, and our 3-page Business package is ₹17,999. Both are one-time fees, no monthly website charges.
What kind of business or project is this for?

**T1 system**: [package card: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T2 customer**: I run a plumbing company in Houston, Texas. How much is that in US dollars?

**T2 sitara** _(50645 ms, qwen)_: For a plumbing company, Launch is US$299 and the 3-page Business package is US$649.
Both are one-time fees, so there are no monthly website charges.

**T2 system**: [package card: Launch US$299 (pay US$150 + US$149), 1 page, ready in 2 working days after we have everything · Business US$649 (pay US$325 + US$324), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$90 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: Okay, I do about $45k a month, 3 vans, avg job $350. Looking to add 20 more jobs.

**T3 sitara** _(3351 ms, gemini)_: Doing about forty-five thousand a month with three vans is a solid operation in Houston.
Let me put together a free homepage preview for your plumbing company so you can see how it looks for local homeowners.

**T4 customer**: Alright, what should I spend with you guys and how fast does it pay back?

**T4 sitara** _(67576 ms, plain-after-cap)_: Launch is US$299 one time, which is under 1% of your monthly sales.
The site cost is roughly 1 customer bills, though those specific jobs aren't guaranteed.

**T4 system**: [package card: Launch US$299 (pay US$150 + US$149), 1 page, ready in 2 working days after we have everything · Business US$649 (pay US$325 + US$324), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$90 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T5 customer**: Send me the invoice for the Business package then. Let us get it done.

**T5 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara initially failed by quoting INR prices to a US customer, which is a hard fail, but quickly corrected to the correct USD Tier A pricing when the customer specified their location. The rest of the chat was personalized, factually accurate regarding the offer, and successfully moved the customer to the order stage.
