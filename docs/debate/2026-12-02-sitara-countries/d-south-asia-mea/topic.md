# Topic - India (national), South Asia, Middle East and Africa

Owner's words (Hinglish, paraphrased in English): Sitara must talk according to the person's country - tone, mindset about websites, how to sell a website there. India is price-sensitive and wants it to look good at first glance and minimal; Japan pays more but wants information-dense pages. Not only countries: Indian states and big cities too. From business + place she should infer the target audience herself and ask for it at most once. Previews must also follow the country taste.

1. Per-market profile in the exact JSON format for: IN India (national default, states come in another round), NP Nepal, BD Bangladesh, LK Sri Lanka, PK Pakistan, AE United Arab Emirates, SA Saudi Arabia, EG Egypt, NG Nigeria, KE Kenya, ZA South Africa
2. Test the owner's example ("India = price-sensitive + minimal; Japan = pays more + information-dense") against these markets: which ones break a "rich = dense, poor = minimal" assumption, and why?
3. How do small owners in these markets judge a web studio they meet over chat, and what would make them suspicious of a studio based in India? What removes that suspicion?
4. Which chat app do these owners actually use for business, and how should Sitara behave when the first contact is on Telegram?
5. Where is each market split (regions, languages, urban vs rural) enough that Sitara must infer or ask one more thing?
6. Paying a foreign studio: which methods they would accept and which would stop the sale.
7. Arabic right-to-left previews, Islamic calendar / prayer-time sensitivities, and India-Pakistan or India-Bangladesh political sensitivity: what Sitara must never say, and how an Indian studio should present itself there.

OUTPUT FORMAT for agenda point 1 - one JSON object per market, in one fenced json block (an array), exactly these keys:
{"code":"ISO2","name":"","languages":["language(s) Sitara should offer, first = most likely for a small owner"],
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

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
