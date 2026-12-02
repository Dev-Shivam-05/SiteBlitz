// Sitara's price lookup per country. India pays the INR packages; every other country pays the USD tier from
// src/lib/offer.ts (INTL_TIERS / INTL_COUNTRY_TIER). The rule set in plain words: knowledge/pricing-intl.md.
// Pure functions, no I/O: brain.mjs / sitara.mjs turn the result into {TOKENS} and payment alerts.
import { PACKAGES, INTL_TIERS, intlTierFor, splitHalves, SPECIAL_INR, EXTRA_PAGE_INR } from "../../src/lib/offer.ts";

/** "US$299": "$" alone is ambiguous (CAD, AUD, SGD, TWD, MXN all write "$"). */
export const usd = (n) => `US$${n.toLocaleString("en-US")}`;
export const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

// Approximate local units per 1 USD, ONLY for the "about AED 1,100" hint next to the USD price. Never an invoice amount.
// Hand-maintained; refresh monthly or when a currency moves more than ~5 %. A currency missing here gets no hint.
// Very volatile currencies (ARS, TRY, EGP...) are left out on purpose: a stale hint there would mislead.
export const FX_AS_OF = "2026-12 (approximate)";
export const FX_PER_USD = {
  AED: 3.67, SAR: 3.75, QAR: 3.64, KWD: 0.307, BHD: 0.376, OMR: 0.385,
  GBP: 0.75, EUR: 0.86, CHF: 0.8, CAD: 1.38, AUD: 1.53, NZD: 1.7,
  JPY: 150, KRW: 1400, TWD: 31, SGD: 1.3, HKD: 7.8,
  MYR: 4.25, THB: 33, BRL: 5.4, MXN: 18.5, CNY: 7.15, ZAR: 17.8,
  PHP: 58, IDR: 16500, VND: 26000, NPR: 141, BDT: 122, LKR: 300, PKR: 282, NGN: 1500, KES: 129,
};

// The country's own currency, for the hint. Countries with a card in knowledge/countries carry it in price_band_local;
// this table keeps pricing.mjs free of file reads.
const CURRENCY_OF = {
  US: "USD", CA: "CAD", GB: "GBP", AU: "AUD", NZ: "NZD", SG: "SGD", HK: "HKD", JP: "JPY", KR: "KRW", TW: "TWD",
  AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR", CH: "CHF",
  DE: "EUR", FR: "EUR", NL: "EUR", BE: "EUR", LU: "EUR", AT: "EUR", IE: "EUR", IT: "EUR", ES: "EUR", PT: "EUR",
  GR: "EUR", FI: "EUR", EE: "EUR", LV: "EUR", LT: "EUR", SK: "EUR", SI: "EUR", HR: "EUR", CY: "EUR", MT: "EUR",
  MY: "MYR", TH: "THB", BR: "BRL", MX: "MXN", CN: "CNY", ZA: "ZAR",
  PH: "PHP", ID: "IDR", VN: "VND", NP: "NPR", BD: "BDT", LK: "LKR", PK: "PKR", NG: "NGN", KE: "KES",
};

/** Two significant figures: 1,097 -> 1,100; 44,850 -> 45,000; 275 -> 280. */
export function roundHint(x) {
  if (!(x > 0)) return 0;
  const step = 10 ** Math.max(0, Math.floor(Math.log10(x)) - 1);
  return Math.round(x / step) * step;
}

/** "about AED 1,100" for a USD amount, or null when the country has no hint currency (or pays in USD anyway). */
export function localHint(iso2, amountUsd) {
  const cur = CURRENCY_OF[String(iso2 || "").toUpperCase()];
  const rate = cur && FX_PER_USD[cur];
  if (!rate || cur === "USD") return null;
  return `about ${cur} ${roundHint(amountUsd * rate).toLocaleString("en-US")}`;
}

const isIndiaCode = (iso2) => /^\s*(in|ind)?\s*$/i.test(String(iso2 ?? ""));

/**
 * Prices for one country (ISO2). India (or no code) -> the INR packages; anywhere else -> the USD tier.
 * { country, tier, currency, launch, business, splits: {launch, business}, special: {launch, business, splits},
 *   extraPage, localHint: {currency, launch, business, specialLaunch, specialBusiness} | null }
 */
export function priceFor(iso2) {
  if (isIndiaCode(iso2)) {
    const [l, b] = PACKAGES;
    return {
      country: "IN", tier: "IN", currency: "INR",
      launch: l.priceInr, business: b.priceInr,
      splits: { launch: [...l.payments], business: [...b.payments] },
      special: { launch: SPECIAL_INR.launch, business: SPECIAL_INR.business, splits: { launch: splitHalves(SPECIAL_INR.launch), business: splitHalves(SPECIAL_INR.business) } },
      extraPage: EXTRA_PAGE_INR,
      localHint: null,
    };
  }
  const code = String(iso2).trim().toUpperCase();
  const t = intlTierFor(code);
  const hint = (n) => localHint(code, n);
  return {
    country: code, tier: t.id, currency: "USD",
    launch: t.launch.usd, business: t.business.usd,
    splits: { launch: [...t.launch.payments], business: [...t.business.payments] },
    special: {
      launch: t.specialLaunch.usd, business: t.specialBusiness.usd,
      splits: { launch: [...t.specialLaunch.payments], business: [...t.specialBusiness.payments] },
    },
    extraPage: t.extraPageUsd,
    localHint: hint(t.launch.usd)
      ? { currency: CURRENCY_OF[code], launch: hint(t.launch.usd), business: hint(t.business.usd), specialLaunch: hint(t.specialLaunch.usd), specialBusiness: hint(t.specialBusiness.usd) }
      : null,
  };
}

/** Same shape as brain.mjs termsFor(): what this person pays for a package (special price, extra pages). null for custom. */
export function termsForCountry(iso2, pkgId, nego = {}) {
  if (pkgId !== "launch" && pkgId !== "business") return null;
  const p = priceFor(iso2);
  const base = nego.special ? p.special[pkgId] : p[pkgId];
  const extra = Math.max(0, Math.min(20, Number(nego.extra_pages) || 0));
  const total = base + extra * p.extraPage;
  const [advance, balance] = splitHalves(total);
  return { package: pkgId, currency: p.currency, tier: p.tier, base, special: !!nego.special, extra_pages: extra, total, advance, balance };
}

/**
 * Every price token brain.mjs uses (TOKENS + personTokens), filled for this country, so the foreign path can say the
 * price with the same {TOKENS}. Plus {LAUNCH_LOCAL} / {BUSINESS_LOCAL} / {SPECIAL_*_LOCAL} hints ("" when none).
 */
export function priceTokens(iso2, nego = {}) {
  const p = priceFor(iso2);
  const fmt = p.currency === "INR" ? inr : usd;
  const pair = ([a, b]) => `${fmt(a)} + ${fmt(b)}`;
  const t = {
    PRICE_CURRENCY: p.currency,
    LAUNCH_PRICE: fmt(p.launch), LAUNCH_SPLIT: pair(p.splits.launch),
    LAUNCH_ADVANCE: fmt(p.splits.launch[0]), LAUNCH_BALANCE: fmt(p.splits.launch[1]),
    BUSINESS_PRICE: fmt(p.business), BUSINESS_SPLIT: pair(p.splits.business),
    BUSINESS_ADVANCE: fmt(p.splits.business[0]), BUSINESS_BALANCE: fmt(p.splits.business[1]),
    SPECIAL_LAUNCH_PRICE: fmt(p.special.launch), SPECIAL_LAUNCH_SPLIT: pair(p.special.splits.launch),
    SPECIAL_BUSINESS_PRICE: fmt(p.special.business), SPECIAL_BUSINESS_SPLIT: pair(p.special.splits.business),
    EXTRA_PAGE_PRICE: fmt(p.extraPage),
    LAUNCH_LOCAL: p.localHint?.launch || "", BUSINESS_LOCAL: p.localHint?.business || "",
    SPECIAL_LAUNCH_LOCAL: p.localHint?.specialLaunch || "", SPECIAL_BUSINESS_LOCAL: p.localHint?.specialBusiness || "",
  };
  for (const id of ["launch", "business"]) {
    const up = id.toUpperCase();
    const mine = termsForCountry(iso2, id, nego);
    t[`MY_${up}_TOTAL`] = fmt(mine.total);
    t[`MY_${up}_SPLIT`] = `${fmt(mine.advance)} + ${fmt(mine.balance)}`;
  }
  t.MY_EXTRA_PAGES = String(Math.max(0, Number(nego.extra_pages) || 0));
  // The hint travels with its own amount: "US$299 (about AED 1,100)" (owner review 2026-12-02: a model put the Launch
  // hint on the Business price). India / no hint: the plain price.
  for (const id of ["LAUNCH", "BUSINESS", "SPECIAL_LAUNCH", "SPECIAL_BUSINESS"]) {
    const hint = t[`${id}_LOCAL`];
    t[`${id}_PRICE_WITH_LOCAL`] = hint ? `${t[`${id}_PRICE`]} (${hint})` : t[`${id}_PRICE`];
  }
  return t;
}

/** Every tier, for the founders' /prices view or a doc table. */
export const tiers = () => Object.values(INTL_TIERS).map((t) => ({ tier: t.id, label: t.label, launch: t.launch.usd, business: t.business.usd, specialLaunch: t.specialLaunch.usd, specialBusiness: t.specialBusiness.usd, extraPage: t.extraPageUsd }));
