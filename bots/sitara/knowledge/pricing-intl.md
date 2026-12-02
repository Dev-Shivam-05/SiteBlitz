# International pricing — the rule set (2026-12-02)

Owner, 2026-12-02: "set it yourself for now, but keep the best suitable pricing". Reviewed with ChatGPT in
`docs/debate/2026-12-02-sitara-international-pricing/RESULT.md`. The numbers live in `src/lib/offer.ts`
(`INTL_TIERS`, `INTL_COUNTRY_TIER`); `bots/sitara/pricing.mjs` turns them into the price for one person.
Never copy a number from this file into a reply: Sitara says prices only through `{TOKENS}`.

## 1. Who pays what
- **India** (or no country known yet): the INR packages, unchanged (Launch ₹7,999, Business ₹17,999, UPI).
- **Every other country**: US dollars, by tier. Same packages, same scope, same delivery days, same half/half terms.

| Tier | Who | Launch (1 page) | Business (3 pages) | Special floor | Extra page |
|---|---|---|---|---|---|
| A | high-income: US, Canada, UK, Ireland, EU/EEA, Switzerland, Australia, New Zealand, Japan, Korea, Taiwan, Singapore, Hong Kong, Israel, UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Brunei, Chile, Uruguay, Panama | US$299 (150 + 149) | US$649 (325 + 324) | US$259 / US$579 | US$90 |
| B | middle-income: Malaysia, Thailand, Philippines, Brazil, Mexico, China, Turkey, South Africa, Colombia, Peru, the Balkans, Caucasus, Maldives, Kazakhstan, Romania, Bulgaria, Jordan, Iraq ... **and any country not listed** | US$199 (100 + 99) | US$449 (225 + 224) | US$179 / US$399 | US$60 |
| C | lower-income: Nepal, Bangladesh, Sri Lanka, Pakistan, Indonesia, Vietnam, Cambodia, Myanmar, Nigeria, Kenya, Ghana, Egypt, East / West Africa, Central Asia, Central America ... | US$109 (55 + 54) | US$239 (120 + 119) | US$99 / US$215 | US$35 |

Why these numbers:
- **Cheaper than local, not suspiciously cheap.** Each price sits under the low end of the local freelancer-to-studio
  band in the country cards (`countries/*.json`, `price_band_local`) or in its lower part, never at the bottom of the
  market. Example: US band US$500-4,000 → Launch US$299; Germany €1,000-5,000 → Business US$649 (about €560);
  Malaysia MYR 1,000-6,000 → Launch US$199 (about MYR 850); Nigeria NGN 80,000-350,000 → Launch US$109 (about NGN 160,000); Business US$239 sits at the top of
  the Nigerian and Sri Lankan bands: it cannot go lower without breaking the India rule below.
- **Never below India.** Every foreign price, minus a 10 % reserve for card / PayPal fees and conversion, at a strong
  rupee (85 per dollar), must still earn at least the same India price (Launch vs ₹7,999, special vs ₹6,999 ...).
  `INTL_PARITY` in `offer.ts`; the test fails otherwise. Tier C is the lowest round price that passes.
- **Business ≈ 2.2 × Launch**, like ₹17,999 / ₹7,999.
- **The special price** is the same one-time floor as in India, about 10-13 % off (₹7,999 → ₹6,999), given only from
  the 3rd price pushback, once, then held.
- **Round, credible numbers** ending in 9; the split is half rounded up, like the INR split (299 → 150 + 149).

## 2. How the price is shown
- Always in US dollars, written `US$299` ("$" alone is Canadian, Australian, Singapore... dollars too).
- Next to it, once, the approximate local amount when the country has a hint currency: "US$299 (about AED 1,100)".
  Two significant figures, always "about", from the hand-kept, dated table in `pricing.mjs` (`FX_PER_USD`, refresh
  monthly). If asked: "approximate; your card or PayPal sets the final conversion".
  The invoice / payment link is always the USD amount; the local figure is never promised.
- No local hint for volatile currencies (Argentina, Turkey, Egypt ...) or for countries paying in USD anyway.

## 3. How foreign clients pay (nothing is set up yet)
- Half to start, half after they see the finished site and their one revision round — the same promise as India.
- After "Confirm", Sitara does NOT send UPI details. She says the secure payment link for the advance comes here in
  this chat, and the founders get an alert with the exact USD amount and the order id.
- First method: a PayPal Business invoice (itemised, in USD; the client can pay by card through it where PayPal allows).
  Before the first foreign order the founders finish PayPal KYC, bank link and the export purpose code. Bank / SWIFT
  transfer is the second option. The founders create the invoice for exactly that amount and give it to Sitara (`/paylink <order> <url>`); Sitara sends it
  with the amount and the order id. The balance works the same way at "Ready for your review".
- SiteBlitz absorbs the payment fees; the client pays the round price. A client asking for another method (Wise,
  bank transfer) is fine if the founders can receive it; Sitara never names a method that is not set up.
- Never ask for card numbers, passwords or OTPs in chat. "Advance received" only after the money shows in the PayPal
  / bank dashboard: a screenshot alone is not proof.
- Some countries cannot pay an Indian business through the usual channels (sanctions or blocked cards). Sitara does
  not promise a method; the founders decide.

## 4. What does not change
Scope, delivery ("working days after ready-to-build"), the free preview first, the refundable advance before the
build starts, one consolidated revision round, the exclusions in `offer.ts` (domain, hosting, paid plugins ...).
Extra pages are more pages of the same design with their content, not integrations. Custom work outside India is quoted by the founders in USD (`/quote`), half + half, like India.
