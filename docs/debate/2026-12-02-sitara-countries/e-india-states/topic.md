# Topic - Indian states and cities

Owner's words (Hinglish, paraphrased in English): Sitara must talk according to the person's place - not only countries, Indian states and big cities too: tone, mindset about websites, how to sell a website there. India is price-sensitive and wants it to look good at first glance and minimal (unresearched). From business + place she should infer the target audience herself and ask for it at most once. Previews must also follow the local taste. SiteBlitz itself is in Gujarat; prices are Rs 7,999 (1 page) and Rs 17,999 (3 pages).

1. Per-state profile in the exact JSON format (code = state code) for: GJ Gujarat, MH Maharashtra, DL Delhi NCR (incl. Gurugram, Noida), KA Karnataka, TN Tamil Nadu, KL Kerala, WB West Bengal, PB Punjab, UP Uttar Pradesh, RJ Rajasthan, TG Telangana, AP Andhra Pradesh. Add the key "cities": {"metro":"which cities and how they differ","tier2_3":"how tier-2/3 towns in that state differ"}.
2. Metro vs tier-2 vs tier-3 across India: tone, language mixing (Hinglish, Gujlish, Tanglish ...), price band in INR per tier, and density taste per tier. Give a short table.
3. Test the owner's example ("India = price-sensitive, wants it to look good at first glance, minimal"): true for which states / tiers / business types, false for which (e.g. Kerala, Bengaluru, Delhi premium salons, Gujarat traders)?
4. Address and respect forms per region (ji, bhai, sir/madam, anna/akka, chechi, dada, saab ...): what an AI advisor with a female persona may use safely, and what sounds fake or overfamiliar.
5. Trust and decision making: family / partner decides, referrals, "show me a site you made for someone in my city", bargaining culture by region, the role of the CA / accountant or a nephew who "knows computers".
6. Auspicious timing, festivals and taboos that change the sale (e.g. launch on a good date, Navratri, Onam, Pongal, Durga Puja, Ramzan, Diwali rush, Shraddh / Pitru Paksha, Kharmas) and colours or images to avoid in a preview.
7. Payments: UPI is universal - what else, and how do owners feel about 50% advance to a studio in another state?

OUTPUT FORMAT for agenda point 1 - one JSON object per state, in one fenced json block (an array), exactly these keys:
{"code":"state code","cities":{"metro":"","tier2_3":""},"name":"","languages":["language(s) Sitara should offer, first = most likely for a small owner"],
 "tone":"one line: warmth, directness, humour, small talk or not","formality":"low|medium|high + one line (titles, you-forms)",
 "greeting":"how to open and how to address the owner (first name? surname + title? honorific?)",
 "decision_drivers":["ranked: price / quality / trust / referrals / speed / status ... with a few words each"],
 "trust_triggers":["what makes an owner there trust a small studio they met in chat"],
 "website_must_show":["what a small-business site must show to convert local customers there"],
 "design":{"density":"minimal|balanced|dense|premium","palette_hint":"","photo_style":"","text_amount":"","cta_style":"what the main button does there: call, WhatsApp, LINE, booking, map, form"},
 "payments":["how the owner would pay a studio: local methods first, then what works for paying a foreign (Indian) studio"],
 "chat_app":"the chat app owners and their customers actually use for business",
 "price_band_local":{"currency":"ISO","low":0,"high":0,"note":"what a simple 1-5 page small-business site from a local freelancer / small studio costs; say high/medium/low confidence"},
 "audience_hint":"how local customers find and pick a small business there (Google Maps, Instagram, LINE, Facebook, word of mouth, aggregator apps)",
 "avoid":["taboos and things that lose the sale there"],
 "sample_opening":"Sitara's first reply to an owner there who said they run a salon, in the language she should use (add an English gloss in brackets if not English)",
 "myth_check":"one line: a common belief about this market that is wrong or outdated for small owners today, or 'none'"}
Keep each object under 300 words.

For states, price_band_local.currency is INR; payments, chat_app and languages should be state-specific (which Indian languages, how much English / Hinglish).

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
