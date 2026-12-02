# Wiring the USD tiers into Sitara (for the integration chat)

Built and tested (commit "offer: international tiers ..."): `src/lib/offer.ts` (`INTL_TIERS`, `INTL_COUNTRY_TIER`,
`intlTierFor`, `splitHalves`, `SPECIAL_INR`, `EXTRA_PAGE_INR`), `bots/sitara/pricing.mjs` (`priceFor`,
`termsForCountry`, `priceTokens`, `localHint`, `usd`), `bots/sitara/knowledge/pricing-intl.md`.
Not touched: `brain.mjs`, `sitara.mjs`. Everything below is the integration chat's job.

## 0. One country code per person
`const code = india ? "IN" : (countryCode(card.country, card.city) || "")` (`knowledge.mjs` already exports
`countryCode`). `priceFor("")` / `priceFor("IN")` = INR, so an unknown country keeps today's India behaviour; a known
foreign country without a tier entry gets tier B.

## 1. brain.mjs
- `SPECIAL` / `EXTRA_PAGE_INR`: import `SPECIAL_INR`, `EXTRA_PAGE_INR` from `offer.ts` instead of the local copies
  (`tests/sitara-pricing.test.ts` fails today if they drift). `splitOf` = `splitHalves`.
- `termsFor(pkgId, nego)` -> add a third arg `code` and delegate to `termsForCountry(code, pkgId, nego)`; it returns the
  same fields plus `currency` and `tier`. Store `currency` + `tier` in `orders.terms` so an order keeps its currency.
- Tokens (`reply()`, lines ~800 and ~944): `baseTokens = { ...TOKENS, ...priceTokens(code, nego), ...(of?.tokens || {}) }`
  and the same for `finalTokens`. Same token names, USD values ("US$299", "US$150 + US$149"), so the prompt's examples
  keep working. New optional tokens: `{LAUNCH_LOCAL}` `{BUSINESS_LOCAL}` `{SPECIAL_LAUNCH_LOCAL}` `{SPECIAL_BUSINESS_LOCAL}`
  ("about AED 1,100", "" when none) and `{PRICE_CURRENCY}`. Add them to the "Numbers about the offer come ONLY as tokens"
  list (line ~279).
- `orderFacts()` (line ~141/150): format ORDER_* with `order.terms.currency === "USD" ? usd : inr`.
- SYSTEM, PRICE TALK (line ~258): replace "Outside India: bubble 1 says the price and payment method for their country
  come here in writing (team_note) ..." with: "Outside India: the same order as India, in US dollars: {LAUNCH_PRICE}
  (about-local hint {LAUNCH_LOCAL} once, only if not empty) with what it includes, then show_packages. Never rupees.
  Payment outside India: a secure payment link for the advance comes here in this chat right after they confirm
  (card / PayPal / bank, whatever the link offers); never UPI." The FACTS lines 180/182 say "(India)": make them
  "{LAUNCH_PRICE} total" without the country word, and line 190 (UPI) India-only.
- Checks that are rupee-shaped today and must learn dollars:
  - line ~491 `ctx.india === false && /(₹|\{(LAUNCH|BUSINESS)_(PRICE|SPLIT)\}|rs|rupee)/` rejects the price tokens for
    a foreigner. Keep the ₹ / rs / rupee part, drop the token part (the tokens now carry dollars).
  - line ~434 `halves ... n > 999`: the typed advance/balance check ignores amounts under 1,000, so a typed "US$149
    advance" passes. Use `n > 999 || ctx.currency === "USD" && n >= 20`.
  - line ~406 / ~505 special-price detection: regex built from `SPECIAL` INR values (6999|15999|3499). Build it from
    `priceFor(code).special` + its splits for the person's country.
  - line ~520 "asked the price but gave no amount": `ctx.india !== false` gate -> apply to everyone, accept `US\$` too.
  - line ~821 `websitePrices` (payback calc): use `termsForCountry(code, ...)`; `calc.mjs` works in the person's currency
    (`currencyOf`), so either convert the USD price with `FX_PER_USD` or skip payback for non-USD foreign currencies.

## 2. sitara.mjs
- `rs()` (line 383) -> `money(n, currency)`; `packageButtons`, `showPackages` (lines ~386, ~460): use
  `termsForCountry(code, ...)` and print `usd()` for foreigners; line 364 `india ? packageButtons(...) : null` -> always
  show the buttons now that a foreign price exists.
- `pickPackage` / draft order (line ~486): `termsForCountry(code, pkgId, nego)` so `orders.terms` stores USD + currency.
- `confirmOrder` (line ~500): when `order.terms.currency === "USD"`:
  - customer text: "Booked 🎉 I'll send you a secure payment link for the advance (US$150) right here." (en / hi / gu
    variants like today); no UPI.
  - founders' alert: `💳 PAYMENT LINK NEEDED SB-1003 · Launch · US$299 (tier A, AE)` + "Create a payment link /
    invoice for the advance US$150 (PayPal invoice, card link or bank details), then send:
    /paylink SB-1003 <url or bank details>". Same alert at stage 5 ("Ready for your review") for the balance.
- `sendPayment(chatId, order, which)` (line ~531): `currency === "USD"` -> never UPI. If a link is stored on the order for
  that stage (`order.terms.paylinks.advance|balance`), send it: "💳 Advance: US$150 · order SB-1003 · <link> · pay by card
  / PayPal; send the receipt or screenshot here." Otherwise the "I'll share the payment link here in a moment" line +
  the alert above.
- New admin command `/paylink <order> <url-or-details>`: validate the order id and that the order is USD, store the link
  under the due stage (advance until "Advance received", then balance), send it to the customer with the exact USD
  amount via `sendPayment`, note it in the chat history (`[sent payment link: advance US$150 for SB-1003]`). Accept only
  `https://` links or plain bank text; never echo card data.
- `/quote` for a foreign order: amount in USD (`/quote SB-1004 900 ...`), terms currency USD, Accept -> paylink alert.
- Alert texts that say "Sitara sent the UPI details" (lines ~526, ~761): say "payment link needed" for USD orders.

## 3. Checks after wiring
- `npx vitest run tests/offer.test.ts tests/sitara-pricing.test.ts tests/sitara-brain.test.ts`.
- `lab.mjs` cases to add: Dubai salon asks the price (expects US$299 + "about AED 1,100", no ₹), Lagos bakery pushes back
  3 times (special US$99 / US$215 only at #3), London order confirm (no UPI, paylink alert).
- Telegram e2e with `card.country = "United Arab Emirates"`: packages card in US$, Confirm -> paylink alert ->
  `/paylink SB-xxxx https://...` -> customer gets the link with US$150.
