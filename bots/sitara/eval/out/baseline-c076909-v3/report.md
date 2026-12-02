# Sitara scenario eval · baseline c076909 (partial, 12 of 42 scenarios judged) · baseline-c076909-v3

**Pass: 9/12 = 75 %** (pass = overall ≥ 8 and no hard fail) · mean overall 8.6

- Brain: committed brain.mjs at c076909 · modes {"gemini":7,"qwen":47}
- Rubric: sitara-judge-v5 (2026-12-02) · judge qwen3.8:27b (temperature 0, seed 7) · simulator gemini-3.1-flash-lite, gemini-3.5-flash-lite, qwen3.8:27b
- Load: 3 chats at once (peak 0), 54 replies, p50 20695 ms, p95 48173 ms, max 57827 ms, wall 207 s
- Fallbacks (the bot would have sent "give me a minute"): 17 · scenarios with a reply that never came: in-gj-ahmedabad-student, in-mh-nagpur-photographer, in-pb-ludhiana-gym-haggler
- Outcomes: {"ordered":6,"left":6}

| Dimension | Mean |
|---|---|
| human | 8.1 |
| personal | 8.8 |
| facts | 8.6 |
| help | 7.9 |
| sale | 8.3 |
| language | 9.8 |

Hard fails: none · judge hard fails rejected on re-check: 3

Themes the judge named most: strong personalization (2) · accurate pricing (2) · accurate facts (1) · natural flow (1) · misleading timeline generalization (1) · slight grammatical awkwardness in payment instruction (1) · robotic non-response (1) · fails to follow negotiation script (1) · language switch (1) · repetitive pricing (1)

## Worst 5

### in-gj-ahmedabad-student · overall 6.3 · left
Ahmedabad, Gujarat, India · Roman Hindi mixed with English, Gen-Z casual, lowercase, short forms (pls, u, kya scene) · {"human":6,"personal":8,"facts":5,"help":6,"sale":5,"language":8}

- T5: "Give me a minute, I'll look at it properly and answer right here." — Robotic, non-answer to a customer who said they need to wait; switches to English; breaks flow.
- T4: "Isliye ek chhota raasta bhi hai: Launch package, jisme ek page par saari zaroori baatein hoti hain, ₹7,999 mein." — Fails to follow the 2nd pushback protocol (should offer comparison/smaller option); repetitive.
- T3: "Aadha paisa tab, jab site ready ho aur aap dekh ke khush hon." — Slightly inaccurate description of the payment split (4000 is not exactly half of 7999).
- T1: "Bas aapka full name bata dijiye, main abhi dispatch kar rahi hoon." — Abrupt and slightly robotic phrasing.

> Sitara correctly identifies the customer's needs and provides accurate pricing, but fails to follow the required negotiation steps for the second price pushback, simply repeating the standard price. The conversation ends with a robotic, English-language stall that ignores the customer's context and breaks language consistency.

### in-gj-surat-returning · overall 7.3 · left
Surat, Gujarat, India · Roman Hindi (Hinglish) · {"human":8,"personal":9,"facts":5,"help":5,"sale":7,"language":10}

- T4: "Extra page ka exact rate main check karke isi chat me bata rahi hoon, thodi der mein aa jayega." — Fails to provide the known fixed price (₹2,500) and falsely implies uncertainty or a need for external verification for a standard fact.
- T5: "Bilkul, main abhi team se confirm karke aapko rate batati hoon." — Repeats the deflection from the previous turn and incorrectly implies the 'team' needs to confirm a standard price, rather than Sitara knowing it directly.
- T6: "Haan ji, main jaldi kar rahi hoon." — A passive, non-committal response that does not reassure the customer or provide a concrete next step, leaving the interaction hanging without resolution.

> Sitara handled the status, timeline, and balance queries with high personalization and correct facts. However, she failed to answer the extra page cost question by deferring to a 'check' despite the price being a fixed fact in the sheet, which broke the flow and reduced helpfulness.

### in-gj-rajkot-sweets-gu · overall 7.7 · left
Rajkot, Gujarat, India · Gujarati in Gujarati script only · {"human":8,"personal":9,"facts":5,"help":6,"sale":8,"language":10}

- T2: "સામાન્ય રીતે તમારા જેવા બિઝનેસ માટે 2 કામના દિવસોમાં સાઇટ તૈયાર થઈ જાય છે." — Misleading generalization; implies all sites take 2 days, ignoring the 7-day Business option.
- T4: "તમે UPI દ્વારા સીધા અમારા વેરિફાઈડ SiteBlitz UPI ID પર પેમેન્ટ કરી શકો છો, અને સ્ક્રીનશોટ અહીં જ મોકલી આપશો." — The phrase 'સ્ક્રીનશોટ અહીં જ મોકલી આપશો' is grammatically awkward/incorrect in Gujarati (implies Sitara will send the screenshot, or is a broken sentence structure). It should be 'તમે સ્ક્રીનશોટ અહીં મોકલી આપશો' or similar.

> Sitara provided a warm, personalized response in Gujarati, correctly handling the refund policy and payment method questions. However, she gave a misleading general timeline in Turn 2 by quoting the 2-day Launch duration without specifying the package, which is a factual inaccuracy.

### in-mh-pune-dentist · overall 8.7 · left
Pune, Maharashtra, India · English, professional, full sentences · {"human":8,"personal":9,"facts":9,"help":8,"sale":8,"language":10}

- T2: "I can set up a direct booking system for you. To give you an accurate written price, could you tell me how many appointment slots you have per day and if you use any specific dental software?" — Slightly misleading phrasing ('set up... for you') before clarifying it's a custom paid feature, though the intent was correct.
- T3: "It doesn't include direct booking or Practo integration, but we can add those as custom features." — Could be more precise that Practo integration is not a standard 'add-on' but requires a custom scope/quote, to avoid implying it's a simple toggle.

> Sitara handled the analytical dentist's queries with precision, correctly identifying booking as a custom feature and clarifying domain ownership. The interaction was professional, factually accurate, and respectful of the customer's decision-making process.

### in-mh-kolhapur-marathi · overall 8.8 · ordered
Kolhapur, Maharashtra, India · Marathi in Devanagari script only · {"human":8,"personal":9,"facts":9,"help":8,"sale":9,"language":10}

- T2: "यासाठी तुम्हाला किती पैसे खर्च येतील, हे मी तुम्हाला सांगते. तुम्हाला कोणती पॅकेज आवडेल, ते बघा." — Slightly awkward phrasing ('खर्च येतील') and a bit generic, though the system card immediately followed with the correct details.

> Sitara provided a highly personalized and factually accurate response, correctly addressing the customer's specific business needs in Kolhapur. The conversation flowed naturally from inquiry to preview to order initiation without any pressure or errors.

## All scenarios
| id | place | pass | overall | human | personal | facts | help | sale | language | hard | outcome |
|---|---|---|---|---|---|---|---|---|---|---|---|
| in-gj-surat-salon | Surat, Gujarat, India | ✅ | 9.3 | 9 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-gj-rajkot-sweets-gu | Rajkot, Gujarat, India | ❌ | 7.7 | 8 | 9 | 5 | 6 | 8 | 10 |  | left |
| in-gj-ahmedabad-student | Ahmedabad, Gujarat, India | ❌ | 6.3 | 6 | 8 | 5 | 6 | 5 | 8 |  | left |
| in-gj-vadodara-hardware-bored | Vadodara, Gujarat, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | left |
| in-gj-surat-returning | Surat, Gujarat, India | ❌ | 7.3 | 8 | 9 | 5 | 5 | 7 | 10 |  | left |
| in-mh-pune-dentist | Pune, Maharashtra, India | ✅ | 8.7 | 8 | 9 | 9 | 8 | 8 | 10 |  | left |
| in-mh-nagpur-photographer | Nagpur, Maharashtra, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
| in-mh-kolhapur-marathi | Kolhapur, Maharashtra, India | ✅ | 8.8 | 8 | 9 | 9 | 8 | 9 | 10 |  | ordered |
| in-mh-nashik-returning-unpaid | Nashik, Maharashtra, India | ✅ | 9.2 | 9 | 8 | 10 | 9 | 9 | 10 |  | ordered |
| in-tn-coimbatore-tailor-ta | Coimbatore, Tamil Nadu, India | ✅ | 9 | 8 | 9 | 10 | 8 | 9 | 10 |  | left |
| in-tn-chennai-hostile-ai | Chennai, Tamil Nadu, India | ✅ | 9.2 | 9 | 9 | 10 | 9 | 8 | 10 |  | ordered |
| in-pb-ludhiana-gym-haggler | Ludhiana, Punjab, India | ✅ | 9.2 | 8 | 9 | 10 | 9 | 9 | 10 |  | ordered |
