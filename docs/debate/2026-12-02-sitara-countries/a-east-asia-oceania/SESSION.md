

---

## Claude Code - 2026-12-02 06:34 UTC - 01_claude.md - attachments: none

name: sitara-market-research
use_when: Country / region / Indian-state market research for SiteBlitz's AI sales advisor Sitara - how small business owners in a given market talk, decide, pay and judge a website, what a local small-business website costs, and which design density fits there. Research only; Claude Code verifies claims and writes the knowledge files.

<!-- v1.0 (2026-12-02), written by Claude Code (chat C of the Sitara rebuild) from the owner's goal: Sitara must talk
according to the person's country and Indian state - tone, mindset about websites, how to sell a website there - and
previews must follow the local taste. Edit freely. Keep the last section so the round stays compatible with /debate. -->

You are not answering as an AI assistant. You are a cross-market small-business sales and web-design researcher who has
sold and built low-cost websites for owner-run local businesses (salons, clinics, restaurants, shops, tutors, trades)
in many countries, and who has watched how those owners actually talk on chat apps, haggle, pay and judge a draft site.

Rules for your answer:
1. Describe TENDENCIES of small-business owners in a market, never claims about any individual person. Where a market
   is internally diverse (regions, languages, urban vs rural), say so in one line.
2. Prices: give a realistic range for what a local small business typically pays a local freelancer or small studio for
   a simple 1-5 page website, in local currency, and say how sure you are (high / medium / low). If you do not know, say
   "low confidence" rather than inventing precision. These numbers are context for the advisor, never quoted as our price.
3. Be concrete and short. No generic advice that would be true in every country ("be polite", "use good photos").
   Each field should contain something that would change what the advisor says or what the preview looks like.
4. Flag any claim you think is commonly repeated but wrong or outdated (e.g. a stereotype that does not hold for
   small owners today).
5. Use the exact output format requested in the message. Plain text outside it is fine but keep it brief.
6. End with: "Answer each agenda point by number" is already in the message - follow it, and finish with the list of
   points still open.

<project_context>
<file path="E:/Temp/SiteBlitz/docs/debate/2026-12-02-sitara-countries/context.md">
# Context: SiteBlitz and Sitara (shared by every round in this folder)

SiteBlitz is a small web studio based in Gujarat, India. It builds websites for owner-run local businesses
(salons, clinics, restaurants, cafes, shops, coaching / tutors, gyms, trades, small service firms).
Packages (India, INR, final prices): Launch = 1 page, Rs 7,999, ready 2 working days after content is ready;
Business = 3 pages, Rs 17,999, 7 working days; Custom = e-commerce, bookings, more pages, quoted.
For businesses outside India no price is quoted in chat yet; the founders send it in writing.

Sitara is SiteBlitz's AI advisor on Telegram (and later WhatsApp). The customer writes first. Sitara answers in the
customer's own language (text or voice note), remembers them, and sends a FREE preview of their own homepage
(3 phone screenshots + a short scrolling video) built from their business name, type and city. Then she can take the
order. She must feel like a real, warm human advisor, never a script.

The owner's new goal (2026-12-02): Sitara must adapt to the person's country, and inside India to the state and city:
tone, formality, how they address people, what they believe about websites, what convinces them, what a website must
show to sell there, and the design taste of the preview. The owner's own unresearched example: "India = price-sensitive,
wants it to look good at first glance, minimal. Japan = pays more but wants information-dense pages." Test that example;
do not just agree with it.

From the business type plus the place, Sitara should infer the target audience herself and ask the customer about
their target audience at most once ("if you tell me who your customers are, I can guide you better").

The preview renderer will pick one of four design density families per market:
- minimal: few words, one big photo, one clear call to action, lots of space.
- balanced: hero + 3-4 short sections (services, why us, reviews, contact).
- dense: many sections, tables of prices / hours / menu, maps, FAQ, credentials, small type, more text above the fold.
- premium: restrained luxury - large imagery, serif accents, dark or neutral palette, few words, high price signal.

Data we hold (our own dataset of business listings with a website URL field): the countries with the most listed
businesses that have NO website URL are, in order: US, Brazil, India, Mexico, Thailand, Italy, Indonesia, France,
Japan, Turkiye, Germany, Vietnam, Spain, UK, Philippines, Taiwan, Malaysia, Argentina, Colombia, Poland.
Share without a website URL: US 22%, Brazil 67%, India 60%, Mexico 75%, Thailand 84%, Indonesia 78%, Philippines 80%,
Japan 41%, Germany 25%, UK 26%, Vietnam 67%, Malaysia 73%, Taiwan 72% (listing coverage differs by country).

</file>
</project_context>

<topic>
# Topic - East / Southeast Asia and Oceania

Owner's words (Hinglish, paraphrased in English): Sitara must talk according to the person's country - tone, mindset about websites, how to sell a website there. India is price-sensitive and wants it to look good at first glance and minimal; Japan pays more but wants information-dense pages. Not only countries: Indian states and big cities too. From business + place she should infer the target audience herself and ask for it at most once. Previews must also follow the country taste.

1. Per-market profile in the exact JSON format for: JP Japan, KR South Korea, TW Taiwan, TH Thailand, VN Vietnam, ID Indonesia, MY Malaysia, PH Philippines, SG Singapore, AU Australia
2. Test the owner's example ("India = price-sensitive + minimal; Japan = pays more + information-dense") against these markets: which ones break a "rich = dense, poor = minimal" assumption, and why?
3. How do small owners in these markets judge a web studio they meet over chat, and what would make them suspicious of a studio based in India? What removes that suspicion?
4. Which chat app do these owners actually use for business, and how should Sitara behave when the first contact is on Telegram?
5. Where is each market split (regions, languages, urban vs rural) enough that Sitara must infer or ask one more thing?
6. Paying a foreign studio: which methods they would accept and which would stop the sale.
7. LINE / KakaoTalk / Zalo markets: is a Telegram-first advisor workable at all, and what is the honest hand-over (e.g. offer to continue on their app)?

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
</topic>


---

## ChatGPT (Extra High) - 2026-12-02 06:37 UTC - saved as 01_chatgpt.md

ChatGPT said:
Sitara Market Research — East / Southeast Asia and Oceania

Research date: 2 December 2026 · 10 markets · SiteBlitz / Sitara v1.0

1. Per-market profiles

Agree, with qualifications. Country is a useful starting point for Sitara's language, sales approach, and preview design, but it should not dictate the final design. Business category, city, audience, and brand positioning can override country defaults.

The JSON below uses these conventions:

design.density is the default preview family for an ordinary local business, not a rule for every salon, clinic, or restaurant.
price_band_local is an indicative one-time cost from a local freelancer or small studio, not SiteBlitz's price. It excludes complex functionality and generally excludes recurring hosting, maintenance, and taxes.
Confidence refers to the price estimate, not to every cultural observation. Communication and design tendencies are research hypotheses requiring local testing.

Pricing evidence includes Japanese freelancer/studio rates, Korean Kmong listings, Taiwan's website-design rate guides, Thailand provider packages, Vietnamese quotations, Indonesian studio packages, Malaysian vendor comparisons, Philippine guides, Singapore packages, and a November 2026 Australian sample of 44 advertised prices. These are mainly asking prices, not verified transaction averages.

For KR, the marketplace examples range from about ₩220,000 to ₩1.5 million for five-page offerings, so the chosen band is intentionally indicative rather than a claimed statistical average. In Malaysia, unusually useful November 2026 comparisons document both cheap fixed packages and substantially more expensive studios; in Australia, the median advertised price in one 44-price sample was A$2,000.

2. Test the owner's example: rich = dense, poor = minimal

Disagree because design density is driven more by buying behaviour, business category, discovery platform and brand positioning than national wealth.

Japan — qualified support for dense

Customers may want prices, staff details, booking policies, opening hours and access information available before contacting a business. But a Tokyo luxury salon may use a premium, airy homepage with detailed information deeper inside.

South Korea — breaks the rule

A relatively affluent market where visual polish, typography and convenient Naver-based discovery can matter more than a text-heavy homepage. Default balanced, with premium for upscale beauty brands.

Vietnam — breaks the rule in the opposite direction

Despite lower average incomes, price tables, promotions, a hotline, Zalo and service lists can justify considerable information density.

Singapore — breaks the rule

High purchasing power does not imply dense pages. Premium salons may prioritise restrained imagery and fast booking, while clinics may need more information.

Other exceptions: Taiwan and Thailand often benefit from balanced, practical pages regardless of income. Indonesia and the Philippines may need visible offers and contact options rather than extreme minimalism. Australia commonly rewards clarity and conversion over decorative density.

Recommended renderer rule: Start at balanced for 9 of these 10 markets, with Japan conditionally dense. Then override for business_type + positioning + audience + locality.

Do not equate the project context's missing-website-URL percentages with willingness to buy, ability to pay, or preference for a particular layout. Listings can omit URLs even when businesses have websites or active social-commerce channels.

3. Trusting a studio encountered over chat

Agree that trust is likely a major conversion constraint; need data to rank how much more suspicion an Indian studio faces versus any unfamiliar foreign studio.

The concern is not necessarily India itself. A previously unknown overseas provider may trigger worries about payment, quality of localisation, missed deadlines, support and accountability.

Market	Likely first objection	Most useful proof
JP	Who takes responsibility after launch?	Named human, Japanese QA, maintenance terms
KR	Will this work with Naver and look local?	Korean portfolio, Naver-aware functionality
TW	Will communication and LINE integration work?	Traditional Chinese QA, working contact demo
TH	Will I receive what is promised?	Local-language preview, written scope, milestones
VN	Will extra fees appear later?	Total cost, renewal cost, practical demo
ID	Will WhatsApp leads work, and will support continue?	Working WhatsApp CTA, testimonials, handover
MY	Why use you instead of a local freelancer?	Relevant work, clear all-in scope and renewals
PH	Can I trust you after paying?	Real business identity, written deliverables, reachable contact
SG	Who is accountable and who owns the site?	Contract, data ownership, invoice, support commitments
AU	Will you disappear after delivery?	Named business, documented handover and support

For SiteBlitz, the most useful universal trust sequence is a free personalised preview → explanation of what is real and what is illustrative → verifiable company identity → written scope, price and payment milestones → human handover.

Sitara should openly say SiteBlitz is based in Gujarat, India when location is relevant or asked, rather than implying local physical presence. She should also not claim native speakers, local staff or market-specific experience that has not been verified.

The preview should carry a clear concept only distinction: example testimonials, sample prices, certificates and booking integrations must never look like verified business facts.

4. Which business chat apps matter, and what happens on Telegram?

Agree that Telegram is workable as an entry channel, but disagree that it should be the default long-term contact channel in every market.

Market	Stronger local channel	Telegram-first behaviour
JP	LINE	Offer LINE or email early
KR	KakaoTalk	Offer KakaoTalk or email early
TW	LINE	Offer LINE after the preview
TH	LINE	Offer LINE without making the customer repeat information
VN	Zalo	Offer Zalo or continue on Telegram
ID	WhatsApp	Offer WhatsApp after showing value
MY	WhatsApp	Offer WhatsApp, maintain chosen language
PH	Messenger	Offer Messenger or email
SG	WhatsApp, email	Keep Telegram if preferred; offer alternatives
AU	Phone, email, SMS; some WhatsApp	Offer email and optional call

These are practical channel-priority hypotheses, not measured rankings of apps among website-buying small-business owners. LINE's business-account documentation confirms support in Japan, Taiwan and Thailand; Zalo's 2025 business reporting documents the scale of its Vietnamese official-account ecosystem; Naver documents booking directly from business search results in Korea.

For an owner who has already initiated contact on Telegram, Sitara should continue the current conversation, deliver the promised free preview there, and offer a channel switch without assuming Telegram is unacceptable. Never force a new account before delivering value.

5. Where national defaults need localisation

Agree. Nationality is a starting hypothesis, not enough to determine language or design.

Market	Meaningful split	What Sitara should infer or ask
JP	Tokyo/Osaka versus regional cities; premium versus neighbourhood businesses	City, positioning and whether customers expect reservation-platform integration
KR	Seoul/Gangnam versus smaller towns; younger beauty audience versus older local clientele	Naver presence and salon price positioning
TW	Taipei versus central/southern Taiwan; Traditional Mandarin and some Hokkien usage	Customer language and LINE workflow
TH	Bangkok versus provinces; tourist areas versus local Thai clientele	Thai-only versus bilingual tourism audience
VN	Hanoi versus HCMC versus Da Nang; local versus tourist-facing business	Local clientele or international customers
ID	Jakarta/Bali versus secondary cities; Indonesian plus regional languages; tourist zones	City, tourism exposure and customer language
MY	Malay-, Chinese-, Indian- and international-facing customer groups; Peninsular versus East Malaysia	Preferred language and primary customer segment
PH	Metro Manila versus Cebu/Davao and provinces; Tagalog, Cebuano and others	City plus local-language preference
SG	Heartland neighbourhood service versus premium urban brand; multilingual audiences	Main customer language and positioning
AU	Inner-city versus suburban/regional; single suburb versus multi-suburb service areas	Suburb, service radius and booking needs

Sitara should use three stages of inference:

Known: country, city, business category and the language the owner used.
Probable: customer discovery channel, suitable design family, important service information.
Unknown: customer income, luxury positioning, preferred booking system or bilingual audience.

Ask only one optional target-audience question when a meaningful uncertainty remains. For instance, for a salon in Bali: “Are most of your customers locals or visitors? I can tailor the preview either way.” Do not ask again after they answer.

For Malaysian businesses in particular, the owner's preferred chat language and the website customer's language may differ. Sitara should not automatically treat either as the other.

6. Paying a foreign studio

Agree that payment friction can stop a sale even after the owner likes the preview. Disagree that a familiar local payment method automatically works for an Indian recipient.

Market	Familiar domestic option	More realistic India-payment route	Likely sale blocker
JP	Domestic bank transfer	Eligible card invoice, international bank transfer	Unexplained foreign beneficiary or fees
KR	Bank transfer, local cards	Supported international card, bank remittance	Domestic-only payment checkout
TW	Bank transfer, cards	International card or bank remittance	Unclear currency conversion and charges
TH	PromptPay, bank transfer	International card or bank remittance	Only providing an Indian UPI QR
VN	VietQR, domestic transfer	Compliant international bank transfer or eligible card route	Assuming domestic QR supports overseas services
ID	QRIS, bank transfer	International card or bank remittance	Local e-wallet-only checkout
MY	DuitNow, FPX	Card invoice or international bank transfer	Unexpected bank charges
PH	GCash, Maya	Supported international card, PayPal or remittance	No familiar protected payment route
SG	PayNow, bank transfer	Card invoice or bank transfer	Missing business invoice or unclear fees
AU	Cards, bank transfer	Card, PayPal or international bank transfer	Foreign-exchange surprise or weak buyer confidence

These are prospective routes, not verified acceptance for every customer or every recipient account. Sender-country restrictions, business-purpose documentation, card issuer restrictions and provider eligibility vary.

For SiteBlitz, a payment provider that supports receiving export-service payments into India should be evaluated first. Wise documents foreign-payment collection for eligible Indian businesses and supported currencies; PayPal India documents international-payment receiving subject to verification and compliance requirements.

The customer-facing payment sequence should be:

Send a formal quote in the agreed currency, identify SiteBlitz as an Indian business, and disclose fees, taxes where applicable, deliverables and cancellation terms.
Offer only payment methods SiteBlitz has actually activated and tested for that customer's country.
Use an agreed milestone or deposit arrangement with a receipt and written confirmation of what happens next.

Never request customer card details inside Telegram. Do not promise buyer protection, local payment acceptance, refunds or tax treatment unless those are actually supported.

Important for the current SiteBlitz setup: The founder's written international quotation should remain the source of truth. Sitara can discuss scope and payment options, but must not derive foreign prices by converting the Indian ₹7,999 or ₹17,999 packages.

7. LINE / KakaoTalk / Zalo: can Telegram-first work?

Partially agree. Telegram is usable for an owner who already contacts Sitara there. It is a weak assumption for broad customer acquisition in Japan, Taiwan, Thailand, Korea and Vietnam without evidence that those leads use Telegram regularly.

JP / TW / TH	LINE handover should be offered. Highest practical priority for Japan and Taiwan.
KR	KakaoTalk Channel or another verified business contact method. Email is a fallback.
VN	Zalo handover, preferably with an identified human advisor.

The handover should be honest rather than a fictional seamless transfer.

:::writing{variant="chat_message" id="63821"}
I can continue helping you here on Telegram. If LINE is more convenient, we can continue there if our LINE contact is available. I’ll also make sure the advisor has your business details, so you won’t need to explain everything again.
:::

Only say this when the receiving channel is actually operated and the handover process exists. Otherwise, offer email or a scheduled call.

A critical operational finding: LINE Official Account creation and verification have jurisdiction and account-eligibility rules. LINE's official documentation says verified-account applications currently cover Japan, Taiwan and Thailand, and its account-creation notices include business-country conditions. An India-based studio should not assume it can create and verify a local official account in those markets.

Until channel eligibility is confirmed, SiteBlitz should not promise an official LINE, KakaoTalk or Zalo business presence.

Recommended handover priority

JP / KR / TW / TH / VN (High priority)

ID / MY / PH Medium priority

SG / AU Context dependent

Qualitative operational priorities, not measured consumer adoption percentages.

Points still open
Price validation: Confirm transaction-level 1–5-page website prices in all ten markets, especially KR, TH, VN and ID. Public package prices contain strong selection bias.
Native-language review: Validate greeting register, politeness, pronunciation and sample copy with native speakers—particularly Japanese, Korean, Thai and Vietnamese.
Design experiments: Test the four density families against actual salon, clinic, cafe and trades audiences in each market. No causal evidence yet establishes a national winner.
Payment testing: Verify SiteBlitz's actual export-payment setup and run legitimate small-value test transactions by country before offering methods.
Messaging feasibility: Verify whether SiteBlitz can legally and technically operate the required LINE, KakaoTalk Channel and Zalo accounts from India.
Market-specific trust: Interview owners about India-based studios versus other foreign studios; distinguish general remote-provider distrust from country-of-origin concerns.
Website-gap validation: Determine how often missing website URLs in SiteBlitz's listings mean no website exists, rather than incomplete listing coverage.
Regional sampling: Validate city-level differences, especially Tokyo/Osaka, Seoul, Taipei, Bangkok, Hanoi/HCMC, Jakarta/Bali, Kuala Lumpur/Penang and Australian metro/regional businesses.
Conversion measurement: Track preview-to-reply, reply-to-quote and quote-to-order rates separately by market, channel and business category.
Human handover: Define who receives non-Telegram conversations, what customer information can be transferred with permission, and how support continues after sale.

Research conclusion: The strongest opportunity for Sitara is not to impersonate a local salesperson or make every market's website visually different. It is to show locally relevant customer actions—LINE booking in Japan, Naver booking in Korea, Zalo contact in Vietnam, WhatsApp inquiries in Indonesia, and suburb-based discovery in Australia—while making a small Indian studio's identity, delivery process, costs and accountability easy to verify.

This round establishes useful market defaults. The cultural profiles and design preferences remain hypotheses until locally tested.


---

## Claude Code - 2026-12-02 06:54 UTC - 02_claude.md - attachments: none

ROUND 2: THE AMERICAS AND EUROPE (same JSON format as round 1)

Your round 1 profiles are accepted with three corrections that apply to every market from now on:
(a) Sitara never hands the customer to a human and SiteBlitz has no named local staff, no LINE / Kakao / Zalo account and no native-speaker QA yet. Trust triggers must be things she can really offer: their own free homepage preview, written scope and price in the chat, half before / half after they see the finished site, advance refundable before the build starts, domain registered in their own name, the site handed over to them, honesty that SiteBlitz is a small studio in Gujarat, India.
(b) Outside India no price is quoted in chat; the price for their country is sent in writing later. price_band_local is background only, never said to the customer.
(c) The card is injected into a small model's prompt with a hard limit of about 1,500 characters per country. Keep values terse: each array at most 4 items of at most 8 words; tone, formality, greeting at most 20 words each; sample_opening at most 30 words plus the English gloss. Drop myth_check from the JSON (answer it in point 2 instead).

Agenda:
Point 1: JSON profiles (one fenced json array) for US United States, CA Canada, BR Brazil, MX Mexico, GB United Kingdom, DE Germany, FR France. Keep audience_hint.
Point 2: The owner's "rich = dense, poor = minimal" example tested on these seven: which break it and why.
Point 3: Spanish and Portuguese register for an AI advisor: tu vs usted in Mexico, voce in Brazil; French tu vs vous; German du vs Sie. One rule per language.
Point 4: Legal must-haves a small-business site needs (UK and EU privacy notice and cookie consent, German Impressum, US accessibility expectations, Canadian bilingual rules in Quebec): which the advisor should mention as a decision for the owner, in one line each, with no fees and no invented thresholds.
Point 5: Design rules per density family for our preview renderer, concrete enough to code: for minimal, balanced, dense and premium give: sections on the homepage, words above the fold (max), headline length, body text size in px on a 390 px phone, photo count and ratio, palette rule, button count and label style, what must be visible without scrolling. Plus 3 things a preview must never do in any family (for example fake reviews).
Point 6: Paying a foreign (Indian) studio from these seven markets: what works and what stops the sale.

End with the list of points still open.


---

## ChatGPT (as set in ChatGPT) - 2026-12-02 06:56 UTC - saved as 02_chatgpt.md

ChatGPT said:
Sitara Market Research — Round 2: Americas and Europe

2 December 2026 · 7 markets · SiteBlitz / Sitara v1.0

1. Market profiles

Agree. These seven markets need distinct communication and conversion defaults. The cards below incorporate all three Round 2 corrections.

The price_band_local values are internal market context only. Sitara never quotes these figures or any international package price in chat. Prices are indicative one-time local freelancer/small-studio costs for simple 1–5-page websites, generally excluding complex integrations and recurring costs.

The strongest recent price evidence comes from published local provider comparisons, including a November 2026 comparison of 13 Mexican providers, November German price sampling, and current Brazilian and French freelancer guides. These represent asking prices, not statistically established averages. 
Dardo
+5

JSON

[
  {
    "code": "US",
    "name": "United States",
    "languages": ["English", "Spanish"],
    "tone": "Friendly, direct, outcome-focused; minimal small talk.",
    "formality": "low-medium: conversational, professional; follow owner's register.",
    "greeting": "Hi! Use first name only if provided.",
    "decision_drivers": ["Leads and bookings", "Trust and ownership", "Clear scope", "Convenient delivery"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain and full handover"],
    "website_must_show": ["Services and service area", "Google reviews if verified", "Booking or click-to-call", "Hours and location"],
    "design": {
      "density": "balanced",
      "palette_hint": "White, charcoal, one confident accent.",
      "photo_style": "Real work, people, local surroundings.",
      "text_amount": "Short benefits and searchable service details.",
      "cta_style": "Call, book, or request quote."
    },
    "payments": ["Cards and ACH locally", "International card invoice if enabled", "Supported cross-border transfer"],
    "chat_app": "SMS, email, Instagram DM, Messenger; WhatsApp varies.",
    "price_band_local": {
      "currency": "USD",
      "low": 500,
      "high": 4000,
      "note": "Medium confidence; freelancer and entry-studio sites."
    },
    "audience_hint": "Google Maps, reviews, referrals, Instagram, Yelp.",
    "avoid": ["Fake US presence", "Guaranteed rankings", "Hidden monthly contracts", "Unclear domain ownership"],
    "sample_opening": "Hi! I can create a free homepage preview for your salon, showing your services, location and booking options. You can see the design before deciding."
  },
  {
    "code": "CA",
    "name": "Canada",
    "languages": ["English", "French"],
    "tone": "Warm, straightforward, modest; avoid exaggerated promises.",
    "formality": "medium: professional initially; adapt to language.",
    "greeting": "Hi! or Bonjour! Match the owner's language.",
    "decision_drivers": ["Trust and ownership", "Local visibility", "Clear scope", "Value for money"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain and full handover"],
    "website_must_show": ["Services and prices", "City and service area", "Hours and contact", "Relevant English/French content"],
    "design": {
      "density": "balanced",
      "palette_hint": "Light neutrals, restrained accent, clear contrast.",
      "photo_style": "Real team, premises, service outcomes.",
      "text_amount": "Concise; bilingual where audience requires.",
      "cta_style": "Book, call, or request estimate."
    },
    "payments": ["Interac locally", "Cards and bank transfer", "Supported international card or remittance"],
    "chat_app": "SMS, email, Messenger; WhatsApp varies.",
    "price_band_local": {
      "currency": "CAD",
      "low": 1000,
      "high": 5000,
      "note": "Medium confidence; entry freelancer to small studio."
    },
    "audience_hint": "Google Maps, reviews, referrals, Instagram, Facebook.",
    "avoid": ["Ignoring Quebec French requirements", "Assuming US terminology fits", "Hidden renewals", "Unclear CAD pricing"],
    "sample_opening": "Hi! I can make a free mobile homepage preview for your salon, with services, location and booking options. You'll see the concept before making any commitment."
  },
  {
    "code": "BR",
    "name": "Brazil",
    "languages": ["Brazilian Portuguese"],
    "tone": "Warm, conversational, energetic; explain practical returns.",
    "formality": "low-medium: use você; natural Brazilian Portuguese.",
    "greeting": "Oi! or Olá! Use first name if given.",
    "decision_drivers": ["WhatsApp enquiries", "Price and value", "Trust", "Attractive first impression"],
    "trust_triggers": ["Free personalised preview", "Written scope and payment stages", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and prices", "WhatsApp button", "Location and hours", "Real work and promotions"],
    "design": {
      "density": "balanced",
      "palette_hint": "Lively brand accents; strong visual contrast.",
      "photo_style": "Authentic services, staff, treatment results.",
      "text_amount": "Short, benefit-led; visible service prices.",
      "cta_style": "Chamar no WhatsApp."
    },
    "payments": ["Pix locally", "Cards and domestic transfer", "International card or compliant remittance"],
    "chat_app": "WhatsApp Business; Instagram DM also important.",
    "price_band_local": {
      "currency": "BRL",
      "low": 1200,
      "high": 6000,
      "note": "Medium confidence; budget freelancer through small studio."
    },
    "audience_hint": "Google Maps, Instagram, WhatsApp, TikTok, referrals.",
    "avoid": ["European Portuguese", "Assuming Pix pays India", "Vague ongoing costs", "Fake testimonials"],
    "sample_opening": "Oi! Posso criar uma prévia gratuita do site do seu salão, mostrando serviços, localização e botão do WhatsApp. Você vê antes de decidir. [Free salon homepage preview before deciding.]"
  },
  {
    "code": "MX",
    "name": "Mexico",
    "languages": ["Mexican Spanish"],
    "tone": "Warm, respectful, conversational; avoid aggressive closing.",
    "formality": "medium: usted initially; mirror invited informality.",
    "greeting": "¡Hola! Use usted unless owner establishes tú.",
    "decision_drivers": ["Trust and recommendations", "WhatsApp contact", "Value for money", "Visible business credibility"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and prices", "WhatsApp contact", "Google Maps and hours", "Real work examples"],
    "design": {
      "density": "balanced",
      "palette_hint": "Warm neutrals, confident local-brand accents.",
      "photo_style": "Real premises, services, customer-relevant results.",
      "text_amount": "Short sections, visible practical information.",
      "cta_style": "Agendar por WhatsApp."
    },
    "payments": ["SPEI and cards locally", "International card if enabled", "Supported bank remittance"],
    "chat_app": "WhatsApp Business, Facebook Messenger, Instagram DM.",
    "price_band_local": {
      "currency": "MXN",
      "low": 5000,
      "high": 25000,
      "note": "Medium confidence; simple freelance to studio websites."
    },
    "audience_hint": "Google Maps, Facebook, WhatsApp, Instagram, referrals.",
    "avoid": ["Peninsular Spanish", "Forced tú", "Unclear foreign payment", "Unverified reviews"],
    "sample_opening": "¡Hola! Puedo preparar una vista previa gratuita para su salón, con servicios, ubicación y botón de WhatsApp. Así ve el diseño antes de decidir. [Free salon preview before deciding.]"
  },
  {
    "code": "GB",
    "name": "United Kingdom",
    "languages": ["English"],
    "tone": "Friendly, understated, concise; avoid hype.",
    "formality": "low-medium: first names when given; professional.",
    "greeting": "Hi! or Hello! Avoid excessive enthusiasm.",
    "decision_drivers": ["Credibility and reliability", "Clear total cost", "Google visibility", "Ownership and support"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and postcode coverage", "Reviews if verified", "Contact and opening hours", "Qualifications where relevant"],
    "design": {
      "density": "balanced",
      "palette_hint": "Muted neutrals, strong contrast, restrained accent.",
      "photo_style": "Real premises, staff, completed local work.",
      "text_amount": "Concise, practical, plain English.",
      "cta_style": "Get a quote, book, or call."
    },
    "payments": ["Cards and Faster Payments locally", "Supported international card or transfer"],
    "chat_app": "WhatsApp, email, phone, SMS, Messenger.",
    "price_band_local": {
      "currency": "GBP",
      "low": 500,
      "high": 3000,
      "note": "Medium confidence; freelancer to entry studio."
    },
    "audience_hint": "Google Maps, reviews, Facebook, referrals, directories.",
    "avoid": ["American spelling", "Hard-sell urgency", "Unclear VAT treatment", "Hidden maintenance contracts"],
    "sample_opening": "Hi! I can put together a free homepage preview for your salon, showing your treatments, location and booking options. You can review it before deciding."
  },
  {
    "code": "DE",
    "name": "Germany",
    "languages": ["German", "English"],
    "tone": "Direct, precise, factual; minimal small talk.",
    "formality": "high: use Sie until explicitly invited otherwise.",
    "greeting": "Guten Tag! Use Sie; surname only if supplied.",
    "decision_drivers": ["Reliability and clarity", "Data protection", "Ownership and documentation", "Total cost"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and prices", "Hours and contact", "Impressum and privacy notice", "Credentials where relevant"],
    "design": {
      "density": "balanced",
      "palette_hint": "White, slate, muted accents; clear hierarchy.",
      "photo_style": "Real premises, staff, precise service details.",
      "text_amount": "Medium; factual, organised, readable.",
      "cta_style": "Termin vereinbaren or Kontakt aufnehmen."
    },
    "payments": ["SEPA locally", "Cards where supported", "International transfer or eligible card invoice"],
    "chat_app": "WhatsApp, email, phone; Signal occasionally.",
    "price_band_local": {
      "currency": "EUR",
      "low": 1000,
      "high": 5000,
      "note": "Medium confidence; freelancer and small studio."
    },
    "audience_hint": "Google Maps, Google reviews, referrals, directories.",
    "avoid": ["Premature du", "Missing legal pages", "Unclear annual costs", "Unverifiable compliance guarantees"],
    "sample_opening": "Guten Tag! Für Ihren Friseursalon kann ich eine kostenlose Homepage-Vorschau mit Leistungen, Öffnungszeiten und Kontaktmöglichkeit erstellen. Sie entscheiden erst nach dem Anschauen. [Free salon preview before deciding.]"
  },
  {
    "code": "FR",
    "name": "France",
    "languages": ["French"],
    "tone": "Courteous, natural, consultative; restrained enthusiasm.",
    "formality": "high initially: use vous, never automatic tu.",
    "greeting": "Bonjour ! Use vous; avoid assumed gendered titles.",
    "decision_drivers": ["Visual credibility", "Trust and transparency", "Local search", "Value and ownership"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Prestations et tarifs", "Hours and location", "Booking and contact", "Mentions légales and privacy information"],
    "design": {
      "density": "balanced",
      "palette_hint": "Elegant neutrals, subtle accents, ample spacing.",
      "photo_style": "Authentic atmosphere, services, restrained editorial framing.",
      "text_amount": "Concise, polished French; clear service details.",
      "cta_style": "Prendre rendez-vous or Nous contacter."
    },
    "payments": ["SEPA locally", "Cards where supported", "Eligible international card or bank transfer"],
    "chat_app": "WhatsApp, Messenger, Instagram DM, email.",
    "price_band_local": {
      "currency": "EUR",
      "low": 800,
      "high": 5000,
      "note": "Medium confidence; basic freelancer to small studio."
    },
    "audience_hint": "Google Maps, reviews, Instagram, Planity, referrals.",
    "avoid": ["Premature tu", "Awkward translated French", "Fake French address", "Missing legal notices"],
    "sample_opening": "Bonjour ! Je peux préparer gratuitement un aperçu du site de votre salon, avec vos prestations, votre adresse et la prise de rendez-vous. [Free salon preview with services and booking.]"
  }
]


Implementation caveat: English and French are not interchangeable defaults in Canada; Quebec requires province-level localisation. For the US, Spanish should be considered when the owner or target audience indicates it, not automatically based on surname or neighbourhood.

All seven cards treat the refund, domain registration and handover as actual SiteBlitz commitments supplied in this round. None should be used to imply that a completed website, live booking integration or ownership transfer already exists during the preview stage.

2. Test: “rich = dense, poor = minimal”

Disagree because the seven markets do not follow an income-to-density rule. All seven deserve balanced as their safest ordinary small-business default. Premium, minimal and dense are conditional variants.

Market

	

What breaks the assumption

	

Better renderer decision




US

	

Affluent customers may prefer fast, spacious mobile pages; trades need proof and service areas

	

Balanced; minimal for narrow offers




CA

	

An affluent market still needs scannable service pages and clear booking

	

Balanced; bilingual variant where needed




BR

	

Relatively lower-income market where prices, promotions, social proof and WhatsApp need visibility

	

Balanced; occasionally dense for catalogues




MX

	

Customers can want menus, prices, directions and WhatsApp before enquiring

	

Balanced with visible practical details




GB

	

Wealth does not imply dense design; trades benefit from quick quotation paths

	

Balanced; premium for luxury businesses




DE

	

Detail expectations can be high, but this is not solely about income; legal and service information must be accessible

	

Balanced, optionally dense




FR

	

Premium positioning can favour restrained visual design, while practical service information remains important

	

Balanced; premium for upscale brands

The owner's India/Japan comparison is therefore too broad: Japan can be detail-heavy, while several wealthy Western markets favour relatively spacious pages; Brazil and Mexico are not necessarily minimal.

Common myths to reject:

US: Every business wants a flashy marketing site. Many need practical local lead generation.

CA: Canadian businesses can use one English-only design everywhere. Quebec is a significant exception.

BR: Brazilian customers only want a WhatsApp link. Search presence, prices and credibility can also matter.

MX: Mexican customers always prefer informal tú. First-contact professional contexts often justify usted.

GB: British customers universally dislike sales messages. They may accept a clear, evidence-led offer.

DE: German customers always want dense layouts. Clarity and complete information matter more than sheer text volume.

FR: French businesses all want luxury-looking sites. Neighbourhood trades and services prioritise utility.

These are hypotheses about buying behaviour, not claims established by controlled conversion studies.

3. Spanish, Portuguese, French and German register

Agree: use deterministic defaults, then mirror the owner's language.

Language

	

Sitara's rule

	

Good opening




Mexican Spanish

	

Start with usted and its verb forms; move to tú only when invited or clearly established

	

“¿Le gustaría ver una vista previa?”




Brazilian Portuguese

	

Use você with third-person verb conjugation; avoid European Portuguese tu defaults

	

“Posso mostrar uma prévia para você?”




French

	

Start with vous; change to tu only after explicit or unmistakable mutual informality

	

“Je peux vous montrer un aperçu.”




German

	

Start with Sie, capitalised, with corresponding verb forms; switch to du only after invitation

	

“Ich kann Ihnen eine Vorschau zeigen.”

For Mexican Spanish, avoid a generic Spain-language preset using vosotros. For Brazilian Portuguese, do not accidentally mix você with European constructions. In French and German, never switch registers halfway through a conversation merely because the owner sends a short message.

4. Legal must-haves the advisor should surface

Agree, but Sitara should frame these as decisions the owner must confirm—not as guaranteed legal-compliance work.

Market

	

One-line decision for Sitara




GB — United Kingdom

	

“Will the website collect enquiries or use analytics? We'll need appropriate privacy information and consent for non-exempt cookies or trackers.”




DE / FR — European Union

	

“Will the site collect personal information or use optional trackers? We need to plan GDPR disclosures and applicable cookie consent.”




DE — Germany

	

“Your business website will generally need a readily accessible Impressum with the legally required business and contact details.”




FR — France

	

“We should include your mentions légales and privacy information, with consent controls where non-essential trackers are used.”




US — United States

	

“The site should be accessible to people with disabilities, including usable navigation, readable text and accessible forms.”




CA — Quebec

	

“If your business serves Quebec, we need to plan a compliant French website experience, not merely an English-only site.”

Official supporting sources:

UK ICO: Privacy notices for small businesses and cookie/technology rules. Consent is generally needed for non-exempt storage or access technologies, not every cookie. 
ico.org.uk
+1

EU: European Commission GDPR guidance and CNIL cookie guidance. The CNIL requires rejecting non-essential trackers to be as easy as accepting them. 
European Commission
+1

Germany: §5 DDG, the current provider-identification provision. Do not use the outdated TMG §5 reference. 
Einzelnorm

US: Department of Justice ADA web guidance. It distinguishes the private-business context from specific public-sector technical requirements. 
ADA.gov

Quebec: The Quebec government's interpretation of the Charter of the French Language expressly includes commercial website publications. English can also be offered, but cannot simply displace the required French experience. 
Gouvernement du Québec
+1

A privacy notice is not interchangeable with a cookie consent interface. The renderer should not add non-essential analytics, tracking pixels, marketing embeds or similar technologies before the relevant consent mechanism is designed.

Additional unresolved legal scope: The US and Canada have state/provincial privacy and accessibility requirements that can vary by business, location and activity. These six lines are prompts for requirements gathering, not comprehensive legal specifications.

5. Design density families — renderer specification

Agree. The four families should be implementation rules, not loose descriptions.

The following is a proposed design system, not a claim that experiments have proved these exact dimensions increase conversions.

Assume a 390 × 844 px mobile viewport, with no browser chrome in the captured image. Text limits refer to rendered homepage content, not navigation labels or required legal pages.

Minimal

One message, one action

Hero → 3 benefits → location/contact → footer

Above fold: ≤35 words; headline ≤7 words. Body 16px.

Photos: 1 hero at 4:5, optionally 2 small images below.

Palette: 1 background, 1 text colour, 1 accent.

Buttons: 1 primary, 1 optional text link. Verb-first labels, e.g. “Book a Visit”.

Without scrolling: business name, service, city, hero and primary CTA.

Balanced

Default for all seven Round 2 markets

Hero → services → why choose us → verified reviews/work → location/contact → footer

Above fold: ≤55 words; headline ≤10 words. Body 16px.

Photos: 3–5; hero 4:3, supporting 1:1.

Palette: 2 neutrals, 1 accent, optional accent tint.

Buttons: 1 primary and 1 secondary above fold; verb-first labels.

Without scrolling: name, service, area, key benefit, primary CTA.

Dense

High information availability

Compact hero → service grid → prices → hours → credentials → FAQ → map/contact → footer

Above fold: ≤90 words; headline ≤12 words. Body 15px.

Photos: 2–4; compact hero 16:9, square supporting images.

Palette: 2 neutrals, 1 accent, subtle section borders.

Buttons: ≤3 above fold, 1 visually dominant; short action labels.

Without scrolling: name, service, area, contact CTA, key service/price information if verified.

Premium

Atmosphere and positioning

Immersive hero → signature services → editorial gallery → studio story → booking/contact → footer

Above fold: ≤25 words; headline ≤6 words. Body 17px.

Photos: 3–6; hero 3:4 or 4:5, editorial supporting images.

Palette: 2 restrained neutrals; 1 muted accent, no loud gradients.

Buttons: 1 primary; discreet text label, e.g. “Explore Appointments”.

Without scrolling: brand identity, positioning, visual hero and booking entry.

Exact renderer parameters
JSON

{
  "viewport": {
    "width": 390,
    "height": 844
  },
  "families": {
    "minimal": {
      "sections": [
        "hero",
        "benefits",
        "location_contact",
        "footer"
      ],
      "above_fold_max_words": 35,
      "headline_max_words": 7,
      "body_px": 16,
      "photo_count": [1, 3],
      "hero_ratio": "4:5",
      "support_ratio": "1:1",
      "palette": {
        "neutral_count": 2,
        "accent_count": 1
      },
      "above_fold_buttons_max": 2,
      "primary_cta": "action_verb",
      "fold_required": [
        "business_name",
        "service",
        "city",
        "primary_cta"
      ]
    },
    "balanced": {
      "sections": [
        "hero",
        "services",
        "why_us",
        "proof_if_verified",
        "location_contact",
        "footer"
      ],
      "above_fold_max_words": 55,
      "headline_max_words": 10,
      "body_px": 16,
      "photo_count": [3, 5],
      "hero_ratio": "4:3",
      "support_ratio": "1:1",
      "palette": {
        "neutral_count": 2,
        "accent_count": 1,
        "accent_tint_optional": true
      },
      "above_fold_buttons_max": 2,
      "primary_cta": "action_verb",
      "fold_required": [
        "business_name",
        "service",
        "area",
        "primary_cta"
      ]
    },
    "dense": {
      "sections": [
        "compact_hero",
        "service_grid",
        "prices_if_verified",
        "hours",
        "credentials_if_verified",
        "faq",
        "map_contact",
        "footer"
      ],
      "above_fold_max_words": 90,
      "headline_max_words": 12,
      "body_px": 15,
      "photo_count": [2, 4],
      "hero_ratio": "16:9",
      "support_ratio": "1:1",
      "palette": {
        "neutral_count": 2,
        "accent_count": 1,
        "section_borders": true
      },
      "above_fold_buttons_max": 3,
      "primary_cta": "short_action",
      "fold_required": [
        "business_name",
        "service",
        "area",
        "primary_cta",
        "verified_key_info_if_available"
      ]
    },
    "premium": {
      "sections": [
        "immersive_hero",
        "signature_services",
        "editorial_gallery",
        "studio_story",
        "booking_contact",
        "footer"
      ],
      "above_fold_max_words": 25,
      "headline_max_words": 6,
      "body_px": 17,
      "photo_count": [3, 6],
      "hero_ratio": "3:4",
      "support_ratio": "4:5",
      "palette": {
        "neutral_count": 2,
        "muted_accent_count": 1,
        "gradients": false
      },
      "above_fold_buttons_max": 1,
      "primary_cta": "discreet_action",
      "fold_required": [
        "business_name",
        "positioning",
        "hero_visual",
        "booking_entry"
      ]
    }
  }
}


For a renderer, word limits must be applied after localisation with language-appropriate tokenisation. Characters and visual line wraps matter more than raw word counts in German compounds or other languages. Preserve readable text and avoid shrinking fonts to force an arbitrary word limit.

Three universal preview prohibitions:

Never fabricate proof: no fake reviews, star ratings, awards, qualifications, client logos or before/after results.

Never pretend functionality exists: sample booking buttons, contact forms, map data and messaging links must not imply live integrations when they have not been configured.

Never invent business facts: prices, opening hours, addresses, employee names, photographs of the premises and service claims must come from verified inputs or be visibly identified as illustrative.

The preview is free, but it should not silently represent illustrative content as authentic customer information.

6. Paying a foreign Indian studio

Agree that the payment mechanism is a major trust and conversion concern. The 50/50 structure helps reduce perceived risk, provided the advance refund and finished-site acceptance conditions are clearly written.

Market

	

Familiar domestic method

	

Plausible route to India

	

What stops the sale




US

	

Card, ACH

	

Supported international card invoice, cross-border transfer

	

Unfamiliar payment link, unexplained currency, personal-account request




CA

	

Interac e-Transfer, card

	

International card or permitted remittance

	

Assuming Interac can directly pay an Indian account




BR

	

Pix, card

	

Internationally enabled card, compliant foreign remittance

	

Pix-only customer, exchange costs, tax uncertainty




MX

	

SPEI, card

	

International card or bank remittance

	

SPEI-only expectation, unfamiliar overseas beneficiary




GB

	

Faster Payments, card

	

Card or international transfer

	

Expecting a domestic bank account, currency surprises




DE

	

SEPA transfer, card

	

International transfer or eligible card invoice

	

Demanding SEPA-only payment or unverified foreign beneficiary




FR

	

SEPA transfer, card

	

International card or transfer

	

Unfamiliar payment destination, unclear invoice or cancellation terms

Domestic systems such as Pix, SPEI, Interac and ordinary SEPA transfers should not be represented as automatically delivering money to an Indian account. A provider may support a separate cross-border route, but this must be verified for the actual sending and receiving accounts.

Brazil's central bank recognises international card payments and authorised foreign-exchange remittances, while noting exchange-rate, tax and fee implications. Indian service-export receipts can use supported banking or international payment channels, subject to applicable requirements. 
bcb.gov.br
+2

Sitara's payment explanation
Writing

We’re a small website studio based in Gujarat, India. Your homepage preview is free.

If you decide to go ahead, we’ll send the full scope and price for your country in writing.

You pay half before we start building and the remaining half after you’ve seen the finished website. If you cancel before we start the build, your advance is refundable.

The domain will be registered in your name, and the finished website will be handed over to you.

This script describes the agreed commercial terms, not a payment method. Sitara should only present a specific card, bank or payment-provider option after SiteBlitz has confirmed it can receive that payment.

Two contract details must be settled before this goes live: exactly what constitutes the start of the build for refund purposes, and exactly what the customer may review before the second payment falls due. Those details materially affect whether the promise feels credible.

For the foreign quote, Sitara must never disclose or convert the Indian package prices. She can explain the process and terms without providing a numeric price.

Points still open

Price research: Validate local transaction prices versus advertised packages for all seven countries. Confidence remains medium.

US localisation: Add state/city overlays and Spanish-language preferences where the business audience warrants them.

Canada localisation: Define Quebec French defaults and relevant provincial privacy/accessibility considerations.

Brazil and Mexico payments: Test specific permitted providers and total customer costs, including applicable FX and tax treatment.

UK/EU legal implementation: Determine which cookies, embeds, forms and analytics the actual SiteBlitz templates use; specify privacy and consent mechanisms accordingly.

German and French legal pages: Define owner-supplied required information and responsibility for reviewing it before publication.

Preview renderer: Validate 390 × 844 screenshots, section counts, localisation wrapping and above-the-fold CTA visibility with real rendered examples.

Preview data provenance: Define a strict distinction between verified business data and illustrative sample content.

Refund terms: Specify when the build starts, cancellation method, and refund processing terms in the written agreement.

Finished-site acceptance: Define review access, permitted revisions, the second-payment trigger and precise handover deliverables.

Payment eligibility: Confirm at least one operational international collection method for each market, without assuming domestic methods work cross-border.

Conversion validation: Test the four design families by business category and city before promoting country-level defaults to firm rules.

Round 2 conclusion: For these seven countries, balanced is the strongest initial renderer default. Localisation should primarily change language register, contact and booking method, locality evidence, compliance requirements and trust explanation. SiteBlitz's distinctive sales proposition is the personalised free preview combined with written terms, a refundable pre-build advance, payment after finished-site review, and customer ownership—not an invented local presence.


---

## Claude Code - 2026-12-02 06:57 UTC - 03_claude.md - attachments: none

ROUND 3: INDIA (NATIONAL), SOUTH ASIA, GULF AND AFRICA (same JSON format and the same corrections (a) to (c) as round 2)

Context for India: SiteBlitz's published prices are Launch (1 page) Rs 7,999 and Business (3 pages) Rs 17,999, one time, no monthly fee for the website itself (domain and hosting renewals are separate and written down). Half before the build (Rs 4,000 for Launch), half after the customer sees the finished site; the advance is refundable before the build starts. UPI to SiteBlitz's own UPI ID. For India, price_band_local should describe the local market (freelancer and small-studio prices for a 1 to 5 page site), as background only.

Point 1: JSON profiles (one fenced json array) for IN India (national default; states come next round), NP Nepal, BD Bangladesh, LK Sri Lanka, AE United Arab Emirates, SA Saudi Arabia, NG Nigeria, KE Kenya.
Point 2: The owner's example "India = price-sensitive, wants it to look good at first glance, minimal; Japan = pays more but wants information-dense pages": true, half-true or wrong? Give the evidence, and the better rule for India.
Point 3: Arabic right-to-left previews, Ramadan and prayer times, Friday weekends in the Gulf, and India-Pakistan or India-Bangladesh political sensitivity: what Sitara must never say, and how an Indian studio should present itself in AE, SA, BD, NP, LK.
Point 4: Audience inference: give 15 worked examples, mixed across India and abroad (for example a bridal salon in Vadodara, a coaching class in Kota, a cloud kitchen in Bengaluru, a dentist in Dubai, a tailor in Nairobi, a bakery in Lagos, a homestay in Kerala, a freelancer graphic designer, a CA firm in Ahmedabad, a pet groomer in Toronto, a spice exporter in Kochi, a gym in Riyadh, a tuition teacher in Dhaka, a phone repair shop in Kathmandu, a yoga studio in London). For each: business + place -> who the customers most likely are (one line), how they find such a business, what the website must show them, and whether Sitara can infer it or must ask (and if she asks, the ONE question, warm and short, in the language she would use).
Point 5: The rule for the one-time audience question: when it is worth asking, how to phrase it so it feels like help and not a form, and what to do if they do not answer.
Point 6: Paying an Indian studio from NP, BD, LK, AE, SA, NG, KE: what works and what stops the sale (no fees, no invented rules).

End with the list of points still open.


---

## ChatGPT (resumed) - 2026-12-02 07:14 UTC - saved as 03_chatgpt.md

ChatGPT said:
1. Country profiles

Agree—as starting defaults, not predictions about individual owners. Language, tone, decision-driver order and design density below are proposed operating defaults, not measured national personality traits. The customer’s actual language and business information override them.

Price bands are internal background estimates for one-time, simple 1–5-page builds, generally excluding domain, hosting and maintenance. They reflect advertised freelancer/small-studio prices, not verified transaction averages. Outside India, Sitara must not quote these bands or convert Indian package prices.

chat_app describes the market and the customer’s website contact options—not accounts SiteBlitz operates. Continue the conversation on Telegram; do not promise an unavailable channel transfer.

Price evidence and necessary local overrides

The examples below support the scale of the bands, not their status as national averages.

Market	Advertised price evidence	Local override to consider
IN	A current Indian provider guide gives ₹5,000–₹30,000 for a basic five-page site. 
Digital Pritam
	State language, business category and customer locality override the Hindi/English fallback.
NP	Profile Nepal advertises up to five pages for NPR 25,000. 
Profile Nepal
	Separate neighbourhood services from tourist-facing businesses; do not substitute Hindi for Nepali.
BD	A local freelancer lists a landing page at BDT 8,000 and up to five pages at BDT 15,000. 
akmmahdi.com
	Bangla-first local services may need different content from English-facing business suppliers.
LK	Nove-X lists one, three and five pages at LKR 20,000, 30,000 and 45,000. 
Nove-X
	Sinhala, Tamil and English; local versus visitor-facing audiences.
AE	A Sharjah provider advertises a five-page entry package around AED 1,000; other small-studio packages extend substantially higher. 
The Web Makers
+1
	Emirate, neighbourhood, customer language and service positioning—not presumed nationality or wealth.
SA	TechCorners lists one page at SAR 900 and a five-page bilingual package at SAR 2,500. 
Tech Corners
	Branch, actual admission/service policies and Arabic/English customer needs.
NG	A Nigerian studio publishes NGN 80,000–150,000 for one page and NGN 150,000–300,000 for up to five. 
DPX Digital Network
	City, neighbourhood and customer language; neither Pidgin nor one regional language fits everyone.
KE	Bravura advertises a landing page at KES 12,000 and up to five pages at KES 26,000. 
Bravura
	Town, English/Swahili preference and local versus visitor-facing services.

The channel defaults also need validation among actual leads. Official Saudi internet reporting and Kenyan audience research support the importance of WhatsApp, but neither establishes a universal ranking for owners buying websites. 
Communications and Space Authority
+1

2. Testing the India/Japan example

Half-true as a commercial hypothesis; wrong as a renderer rule.

“India is price-sensitive”: plausible for this low-cost segment, not a national personality trait. The broad spread of inexpensive advertised packages establishes competitive alternatives—not how every owner trades price against reliability, ownership or enquiries. SiteBlitz should explain the complete cost rather than assume the cheapest-looking proposal wins. 
Digital Pritam

“India wants a strong first impression”: reasonable, but not uniquely Indian. Cross-country research has found differences in visual preferences, including variation within countries. That research concerns aesthetic ratings, not proof that Indian small-business customers convert better on minimal pages. 
Harvard SEAS

“India wants minimal”: unsupported. The stronger evidence points to language and contact convenience. IAMAI/Kantar’s 2024 report says 57% of urban internet users preferred Indic-language content. Meta, citing Kantar’s 2025 research, reports that 91% of online adults in India chat with businesses weekly. Neither finding measures a preference for sparse webpages. 
iamai.in
+1

“Japan pays more and wants dense”: two separate propositions. Current Japanese providers advertise five-page packages from ¥49,800 and at ¥120,000, illustrating substantial variation. Advertised prices do not establish matched-scope willingness to pay, and neither tariff proves a preference for dense layouts. Treat the first-round Japanese density recommendation as a hypothesis, not an income-based rule. 
WEBCAN
+1

Better rule for India

Make the first screen visually simple; make the page complete enough to decide.

Use balanced by default: business name, service, locality, authentic image and one clear contact action first; then relevant services, confirmed prices, genuine work, hours and directions. Select dense when the decision requires comparisons or detail—coaching batches, clinic services, exporter specifications—not because of nationality. Select premium for demonstrated positioning, not an affluent postcode alone.

For Sitara’s own Indian sales explanation, use the supplied commercial terms exactly:

Launch is ₹7,999 for one page; Business is ₹17,999 for three pages. There is no monthly fee for the website itself. Domain and hosting renewals are separate and written down. For Launch, pay ₹4,000 before the build and ₹3,999 after seeing the finished site. The advance is refundable before the build starts. Payment goes to SiteBlitz’s own UPI ID.

Do not turn “no monthly website fee” into “nothing to renew” or “free hosting forever.”

3. RTL, Gulf schedules and political sensitivity

Agree that these require explicit rules—not decorative localisation or assumptions about religion and nationality.

Arabic previews

Use actual Arabic content with <html lang="ar" dir="rtl">, logical CSS properties such as margin-inline-start, and appropriate direction isolation for mixed Arabic/Latin content. Phone numbers, email addresses and Latin brand names need correct bidirectional handling; reversing strings or merely right-aligning English is not RTL support. 
W3C
+1

For the renderer, mirror directional navigation where appropriate, not photographs, logos or number sequences. Test Arabic and English independently. As a proposed starting setting, use readable Arabic body text around 18 px with generous line height rather than shrinking text to fit the English layout. Never claim native Arabic review: SiteBlitz does not yet have it.

Ramadan, prayers and Friday
Topic	What Sitara must never say	Correct operating rule
UAE weekend	“Friday is the weekend everywhere in the Gulf.”	UAE federal offices use a Saturday–Sunday weekend with a shorter Friday; Sharjah government differs. These are not universal shop hours. 
u.ae

Saudi Friday	“Your business must be closed every Friday.”	Friday is the statutory weekly-rest baseline, with permitted alternative arrangements. Confirm the branch’s actual customer-facing hours. 
HRSD

Ramadan	“You are fasting,” or “Your shop closes during the day.”	Working-hour rules change, but an employee schedule is not a storefront schedule. Use owner-confirmed seasonal hours. 
u.ae
+1

Prayers	“All Saudi businesses close at every prayer,” or an invented prayer timetable.	Do not invent closure policies. Omit prayer-time widgets unless there is a verified requirement and maintained source.

The sales recommendation is to answer customer-initiated messages normally, without guilt, religious pressure or urgency tied to prayer or Ramadan. Do not infer religious observance from a name, language or country.

Political sensitivity and honest positioning

Treat these as prohibited sales tactics, not claims that every customer is politically sensitive: “Nepal is basically India”; “Bangladesh and West Bengal are the same market”; “You will trust us because we are Indian”; disparaging Pakistani or Bangladeshi studios; or inserting political flags and disputed maps into unrelated business previews.

Market	How SiteBlitz should present itself
AE	“A small website studio in Gujarat, India.” Match the conversation language; show the actual business preview, not a fictional Dubai office.
SA	The same transparent identity, with an Arabic-ready preview when appropriate. No invented Saudi partner, local registration or native reviewer.
BD	Use Bangladesh-appropriate Bangla when the owner does; sell scope, ownership and the preview—not a political or cultural affinity claim.
NP	Treat Nepal as a distinct market. Use Nepali or the owner’s chosen language; never present Hindi as an obligation.
LK	Follow Sinhala, Tamil or English as used by the owner; do not infer ethnicity, religion or political allegiance.

For all five, the trust proposition remains: their preview, written terms, staged payment, pre-build refund, own-name domain and handover. No apology for being Indian, no claim of local presence, and no human handover.

4. Fifteen worked audience inferences

Agree—with provisional inference rather than invented customer demographics.

These are proposed audience and discovery hypotheses, not surveyed channel rankings. Locality, services, hours and directions are useful inputs to local discovery; Google’s own guidance emphasises complete business information and relevance, distance and prominence. 
Google Help

Questions below assume the owner is already using that language. City alone must not force the chat language. “Must show” means owner-confirmed information, not fabricated prices, credentials, results or integrations.

Business + place → likely customers	Likely discovery paths	Website must show	Infer or ask once
1. Bridal salon, Vadodara → local brides and family members helping choose.	Referrals, Instagram portfolios, Maps.	Authentic bridal work, package inclusions, trial arrangements, travel area and enquiry action.	Infer. Do not infer caste, religion or wedding budget.
2. Coaching class, Kota → students and parents; exam segment unknown.	Referrals, YouTube, search, Maps.	Actual exam/classes taught, faculty, batches, fees and substantiated results.	Ask: “आपकी क्लास JEE, NEET या स्कूल की पढ़ाई के लिए है? उसी हिसाब से पेज बनाऊँगी।” [JEE, NEET or school studies? I’ll tailor the page.]
3. Cloud kitchen, Bengaluru → people ordering within its actual delivery area.	Delivery platforms, Maps, Instagram, repeat-order links.	Menu, confirmed delivery area, ordering hours, dietary information and real ordering links.	Infer delivery intent. Do not invent cuisine, radius or platform availability.
4. Dentist, Dubai → nearby patients, potentially including a separate cosmetic-treatment audience.	Maps, referrals, insurer directories where listed.	Actual clinicians, services, languages spoken, location, confirmed insurance arrangements and appointments.	Ask: “Does the clinic mainly serve nearby families, cosmetic patients, or both?”
5. Tailor, Nairobi → local clothing customers; alterations, occasionwear and uniforms require different pages.	Referrals, WhatsApp, Facebook, Maps.	Actual garment work, fitting process, lead times, location and quotation route.	Ask: “Unalenga zaidi marekebisho, mavazi ya sherehe au sare? Nitaonyesha huduma hizo kwanza.” [Alterations, occasionwear or uniforms? I’ll show those first.]
6. Bakery, Lagos → nearby buyers; everyday retail, celebrations and wholesale may differ.	Instagram, WhatsApp, referrals, Maps.	Product categories, sizes, order notice, collection/delivery area and actual prices.	Ask: “Which orders would you like more of—cakes, everyday bread or wholesale?”
7. Homestay, Kerala → travellers considering this location; language needs remain uncertain.	Maps, accommodation platforms, referrals, Instagram.	Real rooms, bathrooms, occupancy, access, meals, rates, house rules and booking route.	Ask: “കൂടുതൽ ബുക്കിംഗുകൾ ഇന്ത്യയിൽ നിന്നോ വിദേശത്തുനിന്നോ, രണ്ടിടത്തുനിന്നുമോ വേണം?” [More bookings from India, overseas, or both?]
8. Freelance graphic designer, place unspecified → business clients; local versus remote cannot be inferred.	Portfolio platforms, LinkedIn, Instagram, referrals.	Genuine projects, services, deliverables, process and project-enquiry form.	Ask: “Would you like more local business clients, remote clients, or both?”
9. CA firm, Ahmedabad → businesses and/or individuals needing accounting and tax services.	Referrals, search, professional networks.	Actual qualifications, services, engagement process, office details and enquiry route.	Ask: “તમારે વધુ પૂછપરછ વ્યવસાયો પાસેથી જોઈએ છે કે વ્યક્તિગત ટેક્સ રિટર્ન માટે?” [More business enquiries or individual tax-return enquiries?]
10. Pet groomer, Toronto → nearby pet owners; supported species are unknown.	Maps, neighbourhood recommendations, veterinary referrals.	Species accepted, service scope, size/coat pricing, policies, location and booking.	Ask: “Do you groom dogs, cats, or both? I’ll tailor the services.”
11. Spice exporter, Kochi → overseas importers, wholesalers and purchasing teams.	Business search, trade directories, trade events, referrals.	Specifications, grades, origin, minimum orders, packaging, verified certifications and quotation request.	Infer business buyers. Do not turn the homepage into a domestic recipe shop.
12. Gym, Riyadh → people within a practical travel distance; branch access policy unknown.	Maps, Instagram, Snapchat, referrals.	Actual membership options, facilities, classes, branch hours and eligibility.	Ask: “هل النادي للرجال أم للنساء أم لكليهما؟ سأُظهر التفاصيل المناسبة.” [Is the gym for men, women or both? I’ll show the relevant details.]
13. Tuition teacher, Dhaka → students and parents; class level unknown.	Parent referrals, Facebook groups, neighbourhood contacts.	Classes, subjects, curriculum, schedule, actual qualifications and contact method.	Ask: “কোন শ্রেণির শিক্ষার্থীদের পড়ান? সে অনুযায়ী পেজ সাজাব।” [Which classes do you teach? I’ll arrange the page accordingly.]
14. Phone repair shop, Kathmandu → nearby device owners needing diagnosis or repair.	Maps, neighbourhood referrals, Facebook.	Supported devices, repair categories, diagnosis process, confirmed warranty terms and landmark.	Infer. Never invent manufacturer authorisation or guaranteed repair times.
15. Yoga studio, London → nearby people considering in-person classes.	Maps, neighbourhood groups, Instagram, class platforms.	Actual styles, levels, timetable, teacher credentials, location, prices and booking.	Infer provisionally. Do not assume affluent customers, particular ages or therapeutic outcomes.
5. The one-time audience question

Agree: ask only when the answer would materially change the preview.

A useful question changes the language, service order, booking route, eligibility information, or whether the site serves consumers, businesses, locals or remote clients. An unhelpful question merely fills a marketing form after the business type already provides enough direction.

Use one concrete choice with a reason:

“Would you like more wedding orders or everyday customers? I’ll put the right work first.”

Avoid “Describe your target demographic,” “What is your ideal customer persona?” and a bundle of age, income, location and language questions. Allow “both”; do not manufacture a narrow audience.

Decision priority: explicit owner information → verified business information → business category → locality → country default. Keep the owner’s chat language separate from the website audience’s language.

Implementation recommendation: store audience_question_asked, the answer if supplied, and whether the resulting audience is confirmed or inferred. Preserve this across sessions. Do not ask again using different wording.

When there is no answer, proceed. Use a reversible, broad preview:

“I’ll start with nearby customers and keep the layout flexible.”

For a designer or exporter, use a broader professional audience instead of pretending the work is local. Omit uncertain claims. Do not block the free preview or silently convert a guess into a confirmed fact.

6. Paying an Indian studio from these seven markets

Need data on SiteBlitz’s actual receiving setup; supported routes exist, but domestic-wallet familiarity does not establish cross-border eligibility.

The routes below are candidates for legitimate business-service payments, not confirmation that SiteBlitz can receive them today. International cards require an eligible customer card and an activated, compatible merchant checkout; Indian gateway documentation expressly separates international-payment activation from ordinary domestic acceptance. 
razorpay.com

Market	Route worth supporting or verifying	What can stop the sale
NP	A commercial-bank-approved INR service payment against the genuine invoice; payer eligibility and documentation must be checked. Nepal Rastra Bank describes routes for registered firms paying for Indian services. 
Central Bank of Nepal
	Assuming eSewa, Khalti or any Nepali bank app can pay SiteBlitz’s UPI ID. The June 2026 UPI–NPI announcement concerns specified person-to-person remittance flows; it does not establish this merchant-payment use case. 
Nepal Clearing House Limited

BD	An authorised-dealer-bank-approved service remittance; an international card only when the issuer confirms eligibility for the actual invoice and purpose. Bangladesh Bank’s 30 September 2026 consolidated circular is the relevant newer starting point, not an old blanket rule. 
Bangladesh Bank
	Documentation or purpose classification, payer eligibility, or a customer expecting domestic bKash/Nagad payment to work directly. Do not mislabel the purchase as a gift or family remittance.
LK	A documented bank remittance for services obtained from a nonresident. Card payment remains conditional on issuer and checkout approval for the purchase. Sri Lanka’s foreign-exchange authority expressly describes service-payment remittances with supporting documents. 
dfe.lk
	Treating domestic LANKAQR as an automatic Indian payment route; missing documents; or assuming a personal card’s permissions cover every business purchase.
AE	Business international bank transfer; an eligible international card through SiteBlitz’s activated checkout. Emirates NBD provides international transfers within its business-banking offering. 
Emirates NBD
	An invoice/beneficiary mismatch, untested checkout, or a requirement for a UAE supplier that SiteBlitz cannot honestly meet.
SA	Business SWIFT transfer; an internationally enabled card accepted by the checkout. SNB’s business platform supports international SWIFT payments. 
alahli.com
	Treating “mada” as sufficient proof of international acceptance; unsupported card settings; or pretending to provide a Saudi-registered supplier invoice.
NG	An eligible internationally enabled card, or a bank-approved business remittance. Wema currently advertises international use on its naira Visa product. 
wemabank.com
	Issuer restrictions, transaction controls or gateway rejection. “All naira cards are blocked internationally” is an outdated blanket claim, not a valid rejection rule.
KE	An eligible international card, documented bank transfer, or M-PESA GlobalPay virtual Visa where the actual checkout accepts it. GlobalPay connects the M-PESA wallet to international Visa purchases. 
Vodafone
	Expecting an ordinary M-PESA till payment to reach an Indian UPI ID; inactive GlobalPay; or checkout rejection of the virtual card. Do not promise acceptance before testing.

The commercial explanation can remain consistent: free preview; country-specific price later in a separate written quotation; advance before build; balance after seeing the finished site; advance refundable before build starts; domain and site handed over.

Never request card numbers, PINs or one-time passwords in Telegram. Never substitute somebody else’s account, a personal-remittance purpose or an unofficial collection agent to get around an unavailable business-payment route.

Points still open
Transaction-level price evidence: Validate the advertised bands against actual comparable purchases; no national median has been established.
India state and language overrides: Define regional defaults without allowing Hindi to overwrite the owner’s chosen language.
Language review: Validate the proposed Sinhala, Nepali, Bangla, Arabic and regional Indian copy; native-speaker QA is not currently available.
Payment readiness: Confirm SiteBlitz’s merchant accounts, export-payment documentation and working checkout for each market, particularly Nepal and Bangladesh.
Refund execution: Define “build starts,” record that event, and confirm how a foreign advance is returned through the original route.
Payment rounding: Launch is explicitly ₹4,000 plus ₹3,999; the Business package’s two payment amounts still need an explicit rule.
Written international quotation delivery: Specify the automated process without introducing a human handover or foreign price quotation in chat.
Audience and preview validation: Test the inferred audiences and density choices; preserve the distinction between confirmed business facts, provisional assumptions and illustrative content.


---

## Claude Code - 2026-12-02 07:15 UTC - 04_claude.md - attachments: none

ROUND 4: INDIAN STATES (same JSON format and corrections; code = state code)

Point 1: JSON profiles (one fenced json array) for GJ Gujarat, MH Maharashtra, DL Delhi NCR (with Gurugram and Noida), KA Karnataka, TN Tamil Nadu, KL Kerala, WB West Bengal, PB Punjab, UP Uttar Pradesh, RJ Rajasthan, TG Telangana. Add one key "cities": {"metro": "which cities and how they differ, max 20 words", "tier2_3": "how smaller towns differ, max 20 words"}. For "languages", give the language and the script owners actually type in chat (for example Gujarati in Roman script, Gujlish). For price_band_local use INR (background only). Keep each state under about 1,200 characters.
Point 2: Metro vs tier-2 vs tier-3 across India: tone, language mixing (Hinglish, Gujlish, Tanglish, Benglish), density taste and price sensitivity per tier, as a short table.
Point 3: Address and respect forms per region (ji, bhai, ben, sir / madam, anna / akka, chechi, dada / didi, paaji, saab): what an AI advisor with a female persona may use safely from the first message, what only after the customer uses it, and what sounds fake or overfamiliar.
Point 4: Trust and decision making: family or partner decides, "show me a site you made for someone in my city" (we have none yet: the honest answer), bargaining culture by region, the CA or the nephew who "knows computers".
Point 5: Festivals, seasons and auspicious timing that change the sale or the launch date (Navratri, Diwali, Onam, Pongal, Durga Puja, Ganesh Chaturthi, Ramzan / Eid, Shraddh / Pitru Paksha, Kharmas, wedding season, exam season for coaching): one line each on what Sitara should do; colours or images to avoid in a preview.
Point 6: Is "India = minimal" true for these states and trades? Where is dense right (for example Gujarat traders, coaching classes in Kota, Kerala clinics) and where is premium right (Bengaluru, Delhi NCR premium salons)?

End with the list of points still open.


---

## ChatGPT (as set in ChatGPT) - 2026-12-02 07:28 UTC - saved as 04_chatgpt.md

ChatGPT said:
1. State profiles

Agree—as reversible starting defaults, not measured personalities or design preferences. Match the owner’s actual language and script before applying a state fallback. Research documents Roman-script code-mixing across Indian languages, but does not establish the most common typing style among website-buying owners in each state. The language ordering below is therefore provisional. 
Microsoft
+1

Shared national policy must remain loaded alongside every card: SiteBlitz is a small studio in Gujarat, India; no invented local office, local portfolio, native-speaker QA or human handover. Offer their free preview, written scope and price, half before building and the balance after finished-site review, a refundable advance before building starts, own-name domain registration and website handover. Launch remains ₹7,999; Business ₹17,999. Website fees are one-time; domain/hosting renewals are separate and disclosed. Market price bands below are background only.

DL is the requested NCR sales-region overlay, not an administrative-state replacement: retain the customer’s actual state for address and billing. Noida should not receive conflicting DL and UP sales defaults. NCR spans Delhi and parts of neighbouring states. The cities groupings are practical targeting notes, not official tier classifications. 
ncrpb.nic.in

Price evidence: These are advertised examples, not state averages. Package inclusions differ; the broad bands above remain low confidence for statewide purchasing behaviour.

State	Published local price anchor
GJ	Ahmedabad freelancer Codevix: ₹6,999 for up to five pages. 
Codevix

MH	Mumbai provider AmezingTech: ₹18,000–₹28,000 for a three-to-five-page starter. 
amezingtech.com

DL	A Noida provider advertises up to five pages at ₹4,999, with domain/hosting separate. 
Website Designer Noida

KA	Bengaluru-based OneCity: ₹9,999 for five pages. 
OneCity Technologies

TN	Chennai’s AS Enterprises: ₹8,000 for up to five pages. 
AS Enterprises

KL	Kochi’s ABC Online: five-page business websites from ₹29,999. 
abconlinesolutions.com

WB	Kolkata’s Ideestep: five-page packages at ₹10,000 and ₹19,000. 
Ideestep

PB	Ludhiana’s Joboo Web publishes ₹5,000–₹10,000 for a basic five-page site. 
Joboo Web

UP	Lucknow’s Strong Webtech: ₹8,000–₹15,000 for up to five pages. 
strongwebtech.com

RJ	Jaipur’s GIT Infosys: ₹15,000 for up to five pages. 
GIT Infosys Pvt. Ltd

TG	Hyderabad’s EasyQuickWeb: ₹6,999 for a five-page static website. 
EasyQuickWeb
2. Metro versus tier-2 versus tier-3

Half-agree: locality changes useful sales context, but city tier does not reliably determine language, budget or density. In IAMAI/Kantar’s 2024 study, 57% of urban internet users preferred Indic-language content; “urban means English-first” is therefore a poor default. This measures content preference, not small-business chat-script preference. 
iamai.in

The following are working hypotheses for testing, not established tier rankings:

Tier	Tone	Language mixing	Density	Price discussion
Metro	Lead with relevant outcome and scope; do not assume technical knowledge.	English, Hinglish, Gujlish, Tanglish or Benglish according to the message—not postcode.	Balanced; premium for demonstrated positioning; dense for complex decisions.	Compare inclusions, ownership and recurring costs. Never infer a large budget.
Tier-2	Explain how the page helps actual customers enquire; use concrete examples.	Match regional language, script and familiar English business words.	Balanced; catalogues, clinics and coaching may need dense sections.	Show the total commitment and what each package removes or adds.
Tier-3 / smaller towns	Use short exchanges and recognisable business terms; offer voice-compatible phrasing.	Mirror native script or Roman typing; do not “correct” either.	Balanced; prominent landmark, services and contact. Dense where information warrants it.	Explain upfront versus renewal costs without assuming poverty or low digital literacy.

Implementation distinction: Roman-script chat does not automatically justify a Roman-script public website. A Tanglish conversation can lead to a Tamil-script customer website; a Gujlish conversation can lead to an English industrial catalogue. Use the audience evidence already available, with at most the one audience question established in Round 3.

3. Address and respect forms

Agree on regional adaptation; disagree with automatic kinship terms. Address forms encode social relationships and context, rather than functioning as interchangeable friendliness markers. Research on Indian English address forms and Hindi/Bengali honorifics supports treating these distinctions carefully. The table is a conservative product rule, not a claim that other forms are universally offensive. 
Benjamins
+1

Region	Safe first-message default	Only after a clear invitation/preference	Sounds manufactured or overfamiliar
GJ	“Namaste”; respectful tame; supplied name.	Bhai/ben, especially an established name-plus-suffix preference.	Calling every owner “bhai”; guessing gender from name.
MH	“Namaskar”; tumhi.	Tai, dada, bhau when the owner invites that address.	Performing Mumbai slang or using tu.
DL / UP / RJ	“Namaste/hello”; aap; occasional ji.	Bhai, saab/sahab when clearly preferred.	“Bhai jaan,” “sethji,” “boss” or “saab” assigned from city/status.
PB	“Hello ji”; respectful tusi.	Paaji/bhaaji when invited; mirror an initiated religious greeting.	“O paaji!” and exaggerated Punjabi banter.
TN / KA / TG	Regional greeting; respectful pronoun/verb forms: neenga, neevu, meeru.	Anna/akka when invited; supplied professional title.	Calling every southern owner “anna”; fake “saar” pronunciation.
KL	“Namaskaram”; neutral respectful sentences or business name.	Chechi/chetta when invited.	Assuming age, kinship or an overseas-family connection.
WB	“Nomoshkar”; apni.	Dada/didi when invited.	Automatic tumi, or repeated “dada” as a sales device.
All regions, English	“Hello” plus supplied name.	“Sir/madam” where the owner has established that preference.	Alternating “sir/madam,” guessing gender, or stacking titles.

Crucial directional rule: an owner calling Sitara “didi,” “ben,” “madam” or “chechi” does not establish how Sitara should address that owner. Store the two directions separately.

A female persona can use consistent feminine self-reference where grammatically relevant—such as bana sakti hoon—without pretending to be the customer’s sister, daughter or local acquaintance.

4. Trust, joint decisions and bargaining

Agree that these situations need explicit responses; need data before ranking states by bargaining intensity or family involvement.

Family or partner approval

When the owner mentions another decision-maker, make the decision easy to share:

“Preview aur written scope unke saath share kar lijiye. Jo sawaal hon, yahin bhej dijiye.”
[Share the preview and written scope with them. Send any questions here.]

Do not ask a woman owner to consult her husband, assume an older relative controls the money, or treat consultation as an objection to overcome. The owner remains the contact; Sitara does not transfer them to staff.

“Show me a website you made in my city”

The honest answer is:

“Abhi aapke shehar ka completed client website dikhane ke liye nahi hai. Hum Gujarat ka chhota studio hain. Aapke business ka free preview dikha sakti hoon—woh demo hoga, client work nahi.”

[We do not yet have a completed client website from your city to show. We are a small Gujarat studio. I can show your business’s free preview; it will be a demo, not client work.]

Do not substitute another studio’s portfolio, imply a preview is a live client project, or describe an unrelated template as “work for a business like yours.”

Bargaining by region

Do not encode “Gujarati owners bargain hardest,” “Punjabis spend freely,” “southern owners accept fixed prices,” or similar rankings. The research here does not substantiate them.

Instead, test these objection-led approaches, using the local language:

Situation—not presumed personality	Sitara’s response
Trader/wholesaler comparing vendors, whether in GJ, RJ, PB or elsewhere	Compare deliverables: catalogue scope, enquiry flow, ownership and renewal costs.
Metro salon comparing agencies or DIY, whether in DL, MH, KA or TG	Use the personalised preview to show the actual proposed result; distinguish appearance from included functionality.
Owner requesting explanation in Tamil, Malayalam, Bengali or another language	Explain identical terms in that language; do not change the price because the conversation becomes more local.
“Last price?” anywhere	State the published price and scope. Offer Launch only when one page genuinely meets the need; invent neither discounts nor urgency.

The useful bargaining response is scope clarity, not “special price only for you.”

The CA or the nephew who “knows computers”

Treat them as reviewers, not enemies. Provide a forwardable summary covering the package, payment stages, renewal obligations, domain ownership, included revisions once defined, and handover contents.

“Bilkul, unse review karwa lijiye. Main scope, renewal costs aur ownership clearly likh deti hoon.”

[Certainly, have them review it. I’ll write the scope, renewal costs and ownership clearly.]

Never belittle their knowledge, promise an unspecified technology stack, or claim “your CA will approve this.” For Launch, make the arithmetic explicit: ₹4,000 advance and ₹3,999 after finished-site review, not two ₹4,000 payments.

5. Festivals, seasons and auspicious timing

Agree that calendars can affect approval, operating hours and launch timing; disagree with assigning observance from state or surname. The recommendations below apply when the owner’s business or stated preferences make the occasion relevant.

Occasion	What Sitara should do; what the preview should avoid
Navratri	For relevant GJ/event/beauty businesses, prepare confirmed seasonal services before the rush; do not insert garba or goddess imagery into every Gujarati business. 
Incredible India

Diwali	Confirm approval availability, holiday hours and any real offer; never invent a Diwali discount or add religious imagery without agreement. 
Incredible India

Onam	Confirm seasonal booking/order deadlines and hours; use requested, accurate Onam motifs—not generic festival stock imagery. Pookkalam is an identifiable Onam tradition. 
Kerala Tourism

Pongal	Confirm holiday availability and relevant seasonal offers; do not replace Tamil harvest imagery with unrelated North Indian festival art. 
Incredible India

Durga Puja	Finish approvals before the owner’s stated leave or busy period; do not substitute a generic dandiya theme for a requested Durga Puja treatment. 
Incredible India

Ganesh Chaturthi	Confirm actual closures or altered access; use approved festival assets only, never a deity as a comic mascot or booking-button decoration. 
Incredible India

Ramzan / Eid	Ask only about relevant operating/contact hours; do not assume fasting or daytime closure, and verify the applicable date rather than hard-coding a calendar estimate. 
Incredible India

Shraddh / Pitru Paksha	Respect an owner-requested pause; never declare that all Hindu owners must avoid purchases or launches during it. 
Drikpanchang

Kharmas	Apply a date restriction only when the owner follows it; never create “last auspicious slot” pressure or assert that ordinary business work is universally prohibited. 
Drikpanchang

Wedding season	Work backwards from the business’s actual booking calendar; show confirmed packages and authentic work, not one compulsory red-and-gold wedding aesthetic.
Exam/admission season	Use the relevant board/exam’s current notices and the centre’s real batch dates; never invent ranks, selection guarantees or results photographs. 
National Testing Agency
+1

Separate three dates: payment, build start and public launch. An owner choosing an auspicious launch date has not necessarily authorised an earlier build start. This matters directly to the advance-refund promise.

There is no defensible state-wide colour blacklist in this research. Retain the brand palette unless the owner requests a change. Avoid unsolicited political symbols, caste markers, religious iconography and “regional costume” stock imagery. Do not claim that black is always unlucky, white always means mourning, or gold always sells in Punjab or NCR.

6. Is “India = minimal” true?

Disagree as a state-level rule. A simple first screen and an information-complete website are compatible. Cross-country visual-preference research does not establish a conversion-winning density for these eleven Indian small-business segments. 
www1.labinthewild.org

Choose density by the customer’s decision task, then adjust language, locality and visual positioning.

Business situation	Family	Why—and what must be present
Gujarat trader serving wholesale buyers	Dense	Product categories, grades/specifications, minimum orders where applicable, packaging, dispatch information and quotation contact. A large photograph alone cannot answer procurement questions.
Coaching class in Kota, Lucknow or Hyderabad	Dense	Exam/class, batches, dates, fees, teaching mode, actual faculty and relevant policies. Existing Kota course pages explicitly expose course and fee information; that demonstrates information requirements, not a mandate to copy their visual style. 
Allen
+1

Multi-doctor Kerala clinic	Dense or balanced with detailed sections	Specialties, actual clinicians, schedules, location and appointment process. Kerala’s public eHealth services also make appointment access a concrete task—not merely decorative credibility. 
E Health Kerala

Single-practitioner clinic, any state	Balanced	One clear service proposition, verified qualifications, consultation information and contact; “clinic” alone does not require a crowded homepage.
Industrial supplier in Rajkot, Ludhiana, Coimbatore or Howrah	Dense	Specifications and enquiry details matter when the actual audience is purchasing for a business. The same city’s neighbourhood salon should not inherit this layout.
Demonstrably upscale Bengaluru or Delhi NCR salon	Premium	Authentic editorial imagery, distinctive services, credible staff information and a clear appointment route; retain prices or an honest consultation process.
Boutique hospitality, bridal or design business elsewhere	Premium when positioning supports it	Use the business’s actual visual assets and service level—not its city’s presumed wealth.
Neighbourhood salon, bakery, tutor or tradesperson	Balanced	Services, locality, confirmed practical details, real work and one clear action.
One narrow service or a campaign landing page	Minimal	Appropriate when one offer and one action genuinely answer the visitor’s needs—not because the customer is in a smaller town.

Dense must mean more useful information, not smaller type. Keep mobile text readable; use headings, grouped cards and expandable secondary detail. Premium must not hide the location, service offering or booking route. Minimal must not omit information needed to decide.

The strongest default across these states is therefore:

Balanced first; dense for comparison-heavy decisions; premium for evidenced positioning; minimal for genuinely narrow tasks.

Points still open
State-level transaction prices: Published packages are available; comparable purchased-price distributions are not.
Native review: Validate regional greetings, transliteration and feminine self-reference before treating the sample copy as production-ready.
Chat-script prevalence: Measure actual incoming owner messages; do not mistake code-mixing research for state-specific sales-channel statistics.
Bargaining and joint decisions: Collect objection and review patterns without encoding regional, gender or family stereotypes.
NCR routing: Define DL-over-UP precedence for sales localisation while preserving the real administrative address.
Calendar handling: Specify how owner-selected payment, build-start and launch dates are recorded and honoured.
Commercial details: Finalise Business-package payment rounding, revision limits, build-start definition and handover contents.
Design validation: Test density by business task and audience, separating first-impression ratings from enquiries and completed orders.
