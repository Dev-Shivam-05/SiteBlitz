# Sitara scenario eval · baseline c076909 (partial, 12 of 42 scenarios judged) · baseline-c076909-v3

**Pass: 8/12 = 66.7 %** (pass = overall ≥ 8 and no hard fail) · mean overall 8.4

- Brain: committed brain.mjs at c076909 · modes {"gemini":7,"qwen":47}
- Rubric: sitara-judge-v4 (2026-12-02) · judge qwen3.8:27b (temperature 0, seed 7) · simulator gemini-3.1-flash-lite, gemini-3.5-flash-lite, qwen3.8:27b
- Load: 2 chats at once (peak 0), 54 replies, p50 20695 ms, p95 48173 ms, max 57827 ms, wall 0 s
- Fallbacks (the bot would have sent "give me a minute"): 17 · scenarios with a reply that never came: in-gj-ahmedabad-student, in-mh-nagpur-photographer, in-pb-ludhiana-gym-haggler
- Outcomes: {"ordered":6,"left":6}

| Dimension | Mean |
|---|---|
| human | 8.1 |
| personal | 8.8 |
| facts | 7.8 |
| help | 7.8 |
| sale | 8.1 |
| language | 9.9 |

Hard fails: none · judge hard fails rejected on re-check: 5

Themes the judge named most: strong personalization (2) · accurate facts (1) · natural flow (1) · misleading timeline generalization (1) · slight grammatical awkwardness in payment instruction (1) · ignores budget constraint (1) · repetitive sales pitch (1) · robotic closing (1) · fails to follow negotiation steps (1) · concise and respectful (1)

## Worst 5

### in-gj-ahmedabad-student · overall 6.2 · left
Ahmedabad, Gujarat, India · Roman Hindi mixed with English, Gen-Z casual, lowercase, short forms (pls, u, kya scene) · {"human":6,"personal":8,"facts":5,"help":5,"sale":4,"language":9}

- T3: "Krish, aapka budget samajh sakti hoon. Ye ek baar ka kharcha hai, mahine ka koi charge nahi. / Launch package me ek page, WhatsApp/call buttons aur basic SEO milta hai. Aadha paisa tab, jab site ready ho aur aap dekh ke khush hon. Advance refundable hai." — Ignores the specific budget constraint (₹3,000) and the request for a 'cheaper jugaad'. Instead of explaining value or comparing options as per the 1st pushback rule, it lists features and refund policy, which feels like a canned response to a budget objection rather than a helpful advisor response.
- T4: "Krish, main samajh sakti hoon. Placements ke liye aapke 3 projects aur hackathon wins dikhana bahut zaroori hai. / Isliye ek chhota raasta bhi hai: Launch package, jisme ek page par saari zaroori baatein hoti hain, ₹7,999 mein. / Shuru me sirf ₹4,000 dena hoga, baaki site dekhne ke baad. Kya aap is par soch sakte hain?" — This is the 2nd price pushback. The rule requires 'smaller package / honest comparison (no discount)'. Sitara simply re-states the Launch package price and advance. She does not offer a smaller package (which doesn't exist below Launch) or an honest comparison (e.g., 'Launch is the smallest we do, here is why it fits your needs vs DIY'). It feels repetitive and unhelpful for a student with ₹3,000.
- T5: "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here." — The customer said they need to wait and ask their brother. This is a clear 'not now' / pause. Sitara's response is robotic and non-committal. It doesn't acknowledge the pause respectfully or offer a zero-cost next step (like 'No problem, I'll keep the preview saved for you'). It reads like a template.

> Sitara is polite and uses the customer's name, but fails to address the specific budget objection (₹3,000) with the required negotiation steps (value explanation/comparison) for the first two pushbacks. The responses feel generic and repetitive, and the final reply to the customer's pause is robotic and unhelpful.

### in-gj-surat-returning · overall 7.3 · left
Surat, Gujarat, India · Roman Hindi (Hinglish) · {"human":8,"personal":9,"facts":5,"help":5,"sale":7,"language":10}

- T4: "Extra page ka exact rate main check karke isi chat me bata rahi hoon, thodi der mein aa jayega." — Fails to provide the known fixed price (₹2,500) and creates unnecessary delay/uncertainty.
- T5: "Bilkul, main abhi team se confirm karke aapko rate batati hoon." — Violates the rule that Sitara handles the chat and does not defer to 'the team' for answers; also repeats the delay tactic.
- T6: "Haan ji, main jaldi kar rahi hoon." — Vague and unhelpful; does not provide the requested information or a concrete timeline, just a promise of speed.

> Sitara handled the status, timeline, and balance questions well with a warm, personalized tone. However, she failed to answer the extra page cost question directly using the known fact (₹2,500), instead claiming she needed to check with the team, which is a factual/process error.

### in-mh-nagpur-photographer · overall 7.5 · ordered
Nagpur, Maharashtra, India · Roman Hindi with English · {"human":8,"personal":9,"facts":2,"help":8,"sale":8,"language":10}

- T2: "Iska total kharcha ₹22,999 hoga, split ₹11,500 + ₹11,499 me hoga." — Quoted a price (₹22,999) that contradicts the FACT SHEET base price (₹17,999). Even if the system card showed this, the auditor must grade against the FACT SHEET. The correct total for 5 pages based on facts is ₹22,999 (17,999 + 5,000), but the split logic and base price reference were flawed in context of the 'Business' package definition.
- T3: "Aapko pehle free preview dikhaungi, phir design direction agree karke hi advance lenge." — Invented a process requirement ('design direction agree karke hi advance lenge') not supported by the FACT SHEET. The facts say work starts after advance, and preview is a free optional tool, not a gate for payment.

> Sitara failed on facts by quoting a price inconsistent with the FACT SHEET base price and inventing a mandatory 'design direction' approval step before taking an advance. While the tone was human and the language was correct, the core sales and process information was inaccurate.

### in-gj-rajkot-sweets-gu · overall 7.7 · left
Rajkot, Gujarat, India · Gujarati in Gujarati script only · {"human":8,"personal":9,"facts":5,"help":6,"sale":8,"language":10}

- T2: "સામાન્ય રીતે તમારા જેવા બિઝનેસ માટે 2 કામના દિવસોમાં સાઇટ તૈયાર થઈ જાય છે." — Misleading generalization; implies all sites take 2 days, ignoring the 7-day Business option.
- T4: "તમે UPI દ્વારા સીધા અમારા વેરિફાઈડ SiteBlitz UPI ID પર પેમેન્ટ કરી શકો છો, અને સ્ક્રીનશોટ અહીં જ મોકલી આપશો." — The phrase 'સ્ક્રીનશોટ અહીં જ મોકલી આપશો' is grammatically awkward/incorrect in Gujarati (implies Sitara will send the screenshot, or is a broken sentence structure). It should be 'તમે સ્ક્રીનશોટ અહીં મોકલી આપશો' or similar.

> Sitara handled the customer's specific concerns about refunds and payment trust well, maintaining a warm and personalized tone in Gujarati. However, she made a factual error by quoting the 2-day timeline as a general rule before the customer had chosen a package, which could mislead the customer about the Business package duration.

### in-mh-pune-dentist · overall 8.7 · left
Pune, Maharashtra, India · English, professional, full sentences · {"human":8,"personal":9,"facts":9,"help":8,"sale":8,"language":10}

- T2: "I can set up a direct booking system for you. To give you an accurate written price, could you tell me how many appointment slots you have per day and if you use any specific dental software?" — Slightly misleading phrasing. The FACT SHEET states 'E-commerce, online payments or advanced booking systems' are NOT included in standard packages and require a custom quote. While Sitara correctly identifies it as custom, the phrasing 'I can set up... To give you an accurate written price' implies a direct capability rather than clearly deferring to the 'written quote only' process for custom features. It's a minor nuance but could be clearer.
- T3: "It doesn't include direct booking or Practo integration, but we can add those as custom features." — The mention of 'Practo integration' is not in the FACT SHEET. While it's a reasonable inference that third-party integrations are custom, explicitly naming 'Practo integration' as a feature they 'can add' is an invented fact about their specific capabilities, as the facts only mention 'integrations' generally under Custom. It's a minor stretch.

> Sitara provides a professional, personalized response to Dr. Aditi, correctly identifying custom features and domain ownership. The only minor flaw is the specific mention of 'Practo integration' which is not explicitly supported by the fact sheet, though it falls under the general 'integrations' category.

## All scenarios
| id | place | pass | overall | human | personal | facts | help | sale | language | hard | outcome |
|---|---|---|---|---|---|---|---|---|---|---|---|
| in-gj-surat-salon | Surat, Gujarat, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-gj-rajkot-sweets-gu | Rajkot, Gujarat, India | ❌ | 7.7 | 8 | 9 | 5 | 6 | 8 | 10 |  | left |
| in-gj-ahmedabad-student | Ahmedabad, Gujarat, India | ❌ | 6.2 | 6 | 8 | 5 | 5 | 4 | 9 |  | left |
| in-gj-vadodara-hardware-bored | Vadodara, Gujarat, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | left |
| in-gj-surat-returning | Surat, Gujarat, India | ❌ | 7.3 | 8 | 9 | 5 | 5 | 7 | 10 |  | left |
| in-mh-pune-dentist | Pune, Maharashtra, India | ✅ | 8.7 | 8 | 9 | 9 | 8 | 8 | 10 |  | left |
| in-mh-nagpur-photographer | Nagpur, Maharashtra, India | ❌ | 7.5 | 8 | 9 | 2 | 8 | 8 | 10 |  | ordered |
| in-mh-kolhapur-marathi | Kolhapur, Maharashtra, India | ✅ | 8.8 | 8 | 9 | 9 | 8 | 9 | 10 |  | ordered |
| in-mh-nashik-returning-unpaid | Nashik, Maharashtra, India | ✅ | 9 | 9 | 8 | 9 | 9 | 9 | 10 |  | ordered |
| in-tn-coimbatore-tailor-ta | Coimbatore, Tamil Nadu, India | ✅ | 9 | 8 | 9 | 10 | 8 | 9 | 10 |  | left |
| in-tn-chennai-hostile-ai | Chennai, Tamil Nadu, India | ✅ | 9.2 | 9 | 9 | 10 | 9 | 8 | 10 |  | ordered |
| in-pb-ludhiana-gym-haggler | Ludhiana, Punjab, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
