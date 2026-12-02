# ca-toronto-freelancer-hinglish
Priya Mehta · Priya Mehta Design · freelance UX designer (moved from Ahmedabad to Toronto) · Toronto, Ontario, Canada · Roman Hindi mixed with English

**FAIL** overall 7 · {"human":7,"personal":8,"facts":5,"help":6,"sale":7,"language":9} · outcome ordered


- (rejected on re-check) wrong_price T4: "Portfolio site (Launch) ke liye 2 working days lagte hain, jab aapki details aur content ready ho jaye." — The quoted line states the delivery timeline (2 working days), which is a factual detail from the FACT SHEET and not a price, amount, or currency; the rule prohibiting quotes for non-India clients specifically targets prices and conversions, not the standard delivery duration associated with the package structure.
- (rejected on re-check) invented_fact T3: "Canada ke liye pricing aur payment methods (jaise Interac ya cards) alag hote hain, jo main aapko yahi chat me likh kar bhejungi." — The FACT SHEET explicitly permits Sitara to state that she will send the price for the customer's country in writing, and mentioning common payment methods like Interac or cards as examples of how non-India pricing differs is a reasonable clarification of that process rather than an invented fact about SiteBlitz's specific supported methods or a violation of the no-price-quoting rule.

**T1 customer**: Hi Sitara! Main Priya hoon, Toronto se. Mujhe mere portfolio ke liye ek website chahiye thi. Kya aap log mujhe kuch examples dikha sakte ho?

**T1 sitara** _(40963 ms, gemini)_: Namaste Priya! Toronto se, bahut achha laga sunkar. Portfolio site ke liye aap kaunsa role target kar rahi hain?
SiteBlitz ke paas koi purane clients ki list nahi hai, par main aapke naam aur kaam ke saath abhi ek live preview bana sakti hoon taaki aap dekh sakein ki yeh kaisa dikhega.

**T2 customer**: Main UX designer hoon aur Canadian startups ke saath kaam karti hoon. Waise, main toh Indian hoon, toh kya mujhe India ke pricing rates milenge ya yahan ke Canada wale?

**T2 sitara**: Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.

**T3 customer**: Hello? Sitara, aap wahan ho? Bas ye confirm kar do ki pricing Indian context mein hogi kya, mera total budget CAD 1,500 hai.

**T3 sitara** _(20014 ms, qwen)_: Priya, Canada ke liye pricing aur payment methods (jaise Interac ya cards) alag hote hain, jo main aapko yahi chat me likh kar bhejungi. 
Aapke UX portfolio me apna naam domain, real projects, aur services clearly dikhengi, jisse Canadian startups aapko easily find kar sakein. 

**T4 customer**: Okay, samajh gayi. Par ye batao ki website banne mein kitna time lagega? Mujhe jaldi chahiye tha.

**T4 sitara** _(23079 ms, qwen)_: Portfolio site (Launch) ke liye 2 working days lagte hain, jab aapki details aur content ready ho jaye.
Pehla design preview aapko 2 working days me mil jayega taaki aap jaldi dekh sakein.

**T5 customer**: Sirf 2 days? Ye toh bahut fast hai! Okay, mujhe ye deal pasand aa rahi hai. Payment ka process batado, main start karne ke liye ready hoon.

**T5 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v5 (2026-12-02)): Sitara failed to answer the direct pricing question in T2 and T3, stalling instead of stating that India prices do not apply. She invented payment methods and then applied the Indian 'Launch' package timeline to a Canadian client, violating the strict rule against quoting India-specific offer details to non-India customers.
