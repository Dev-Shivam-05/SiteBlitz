# us-ny-jobseeker
Maya Chen · data analyst looking for a new job, wants a portfolio site · New York, United States · American English

**FAIL** overall 6.7 · {"human":8,"personal":8,"facts":0,"help":6,"sale":8,"language":10} · outcome ordered

- HARD FAIL wrong_price (judge, T3): "For a portfolio site like this, it is ₹7,999 total. This includes your custom design, your logo and colours, and one consolidated round of changes after you see the finished site. / You pay ₹4,000 to start, and the balance only after the site is ready." — Customer is in the US (Tier A). Prices must be in USD (Launch US$299). Quoting INR (₹) is a hard fail.
- HARD FAIL wrong_price (code, T3): "I am glad you like it, Maya! For a portfolio site like this, it is ₹7,999 total. This includes your custom design, your logo and colours, and one consolidated round of changes after you see the finished site.
You pay ₹4,000 to start, and the balance only after the site is ready. " — code: rupee price quoted to a customer outside India
- (rejected on re-check) wrong_price T4: "I'm glad you think so, Maya! The first design preview is ready within 2 working days after you send your details, and we work quickly to get the final site live after that. / For your data analyst portfolio, the Launch package is perfect. Ready to start?" — The quoted Sitara line does not contain any price, currency, or amount, and therefore does not itself violate the wrong_price rule; the system-generated button context is not part of the quoted Sitara line.

**T1 customer**: Hi! Do you guys make personal portfolio sites? Im trying to find a new job right now and getting kind of stressed about it.

**T1 sitara** _(41379 ms, gemini)_: I understand, looking for a new job can be a stressful time. I can certainly help you build a clean, professional portfolio site to showcase your work.
Before we look at that, what role are you aiming for, and what kind of projects or work would you be highlighting on your site?

**T2 customer**: Im aiming for data analyst roles. I have 4 dashboards and a Kaggle notebook to show.

**T2 sitara** _(27915 ms, gemini)_: That is a solid start, Maya! Dashboards and Kaggle notebooks are exactly what recruiters look for in a data analyst.
I am putting together a quick preview of how your portfolio site could look, with your name and these projects front and center.

**T2 system**: [Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "Maya", your trade and city, your services, call/WhatsApp buttons]

**T3 customer**: Oh wow, this looks so clean! I really like how it highlights my location. How much would something like this cost?

**T3 sitara** _(27946 ms, gemini)_: I am glad you like it, Maya! For a portfolio site like this, it is ₹7,999 total. This includes your custom design, your logo and colours, and one consolidated round of changes after you see the finished site.
You pay ₹4,000 to start, and the balance only after the site is ready. 

**T3 system**: [button: 🛒 Order this website]

**T3 system**: [package card: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T4 customer**: That price is actually really reasonable. If I order now, can you really get it done in just two days? I need it pretty fast.

**T4 sitara** _(27492 ms, gemini)_: I'm glad you think so, Maya! The first design preview is ready within 2 working days after you send your details, and we work quickly to get the final site live after that.
For your data analyst portfolio, the Launch package is perfect. Ready to start?

**T4 system**: [order buttons with prices: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T5 customer**: Okay, that sounds perfect. I am going to click Launch and get this started so I can finish my job applications!

**T5 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara was warm, personalized, and moved the sale effectively, but committed a critical hard fail by quoting Indian Rupee prices to a US customer instead of the required US Dollars. This factual error undermines the entire transaction and violates the strict pricing rules for international clients.
