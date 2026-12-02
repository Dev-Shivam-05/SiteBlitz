/**
 * The commercial offer: the single source of truth for prices, payment milestones, delivery terms and
 * scope. Every page, the pricing table, JSON-LD and the WhatsApp scripts in knowledge/ must read from
 * here, so a price change cannot leave a stale number somewhere else (tests/offer.test.ts enforces it).
 *
 * Agreed in docs/debate/2026-11-01-ads-psychology-redesign/RESULT.md. SiteBlitz is not GST-registered,
 * so prices are final: no GST is added (re-check with an accountant before registering).
 */

export type PackageId = "launch" | "business" | "custom";

export interface OfferPackage {
  id: PackageId;
  name: string;
  /** null = quoted per project */
  priceInr: number | null;
  pages: string;
  tagline: string;
  /** deposit + balance; they must add up to priceInr */
  payments: readonly [number, number] | null;
  delivery: string;
  includes: readonly string[];
  recommended: boolean;
}

export const PACKAGES: readonly OfferPackage[] = [
  {
    id: "launch",
    name: "Launch",
    priceInr: 7999,
    pages: "1 page",
    tagline: "One focused page for a professional business presence.",
    payments: [4000, 3999],
    delivery: "2 working days after ready-to-build",
    includes: [
      "One responsive page",
      "Your own logo and custom colours",
      "Services and business information",
      "WhatsApp and call buttons",
      "First design preview within 2 working days after you send your details",
      "The changes you ask for after seeing it (one consolidated revision round)",
      "Tell us every problem openly, we fix it in that round",
      "Basic technical SEO setup",
    ],
    recommended: false,
  },
  {
    id: "business",
    name: "Business",
    priceInr: 17999,
    pages: "3 pages",
    tagline: "Three pages for businesses that need room to explain their services.",
    payments: [9000, 8999],
    delivery: "7 working days after ready-to-build",
    includes: [
      "Three agreed pages",
      "Your own logo and custom colours",
      "Mobile-first design",
      "Service information and enquiry journey",
      "WhatsApp, call and enquiry options",
      "The changes you ask for after seeing it (one consolidated revision round)",
      "Tell us every problem openly, we fix it in that round",
      "Basic technical SEO setup",
    ],
    recommended: true,
  },
  {
    id: "custom",
    name: "Custom",
    priceInr: null,
    pages: "Quoted",
    tagline: "E-commerce, larger catalogues, bookings, more pages or integrations.",
    payments: null,
    delivery: "Written schedule in the quotation",
    includes: [
      "Scope agreed in writing first",
      "Milestones and payments in the quotation",
      "Integrations quoted before work begins",
    ],
    recommended: false,
  },
] as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** "from ₹X" for a service starting price; 0 means custom work priced by quote. */
export const fromPrice = (n: number) => (n > 0 ? `from ${inr(n)}` : "custom quote");

export const launchPkg = PACKAGES[0];
export const businessPkg = PACKAGES[1];

/** Lowest fixed price, for "from ₹X" copy and JSON-LD. */
export const FROM_PRICE = launchPkg.priceInr as number;

/** Weekly cap on free personalised homepage concepts (FD-26): 3 concepts or 9 hours, whichever first. */
export const CONCEPT_CAP_PER_WEEK = 3;

/** What every package price does NOT include (pricing page + FAQ). */
export const EXCLUSIONS = [
  "Domain registration and its yearly renewal",
  "Third-party hosting or subscription charges",
  "Paid plugins, premium fonts, stock photos or software licences",
  "E-commerce, online payments or advanced booking systems",
  "New pages or features beyond the agreed scope",
  "Advertising spend or ongoing marketing",
  "Guaranteed Google rankings, traffic, enquiries or sales",
  "Unlimited redesigns, content writing or ongoing edits",
] as const;

/** Sitara's one-time special price in India (the floor, from the 3rd price pushback) and the flat extra-page price.
 *  Founder D25 (2026-12-01). bots/sitara/brain.mjs still keeps its own copy (SPECIAL, EXTRA_PAGE_INR); a test fails
 *  if the two drift, until brain.mjs imports these. */
export const SPECIAL_INR = { launch: 6999, business: 15999 } as const;
export const EXTRA_PAGE_INR = 2500;

/* ---------- International prices (Sitara, chat only; not shown on the website) ----------
   Owner 2026-12-02: "set it yourself for now, but keep the best suitable pricing". Reviewed in
   docs/debate/2026-12-02-sitara-international-pricing/RESULT.md. Outside India every price is in US dollars, in three
   tiers by country. Each tier sits clearly under the local freelancer-to-studio band in the country cards
   (bots/sitara/knowledge/countries/*.json, price_band_local) without looking suspiciously cheap, and tier C never goes
   below the India price. The special price is the same one-time floor as the INR ladder (about -10 to -13 %).
   Same packages, scope, delivery and half/half terms as PACKAGES; only the currency and the amounts differ. */

export type IntlTierId = "A" | "B" | "C";

export interface IntlPrice {
  /** total in USD */
  usd: number;
  /** advance + balance in USD: the advance is half rounded up, like the INR split */
  payments: readonly [number, number];
}

export interface IntlTier {
  id: IntlTierId;
  label: string;
  launch: IntlPrice;
  business: IntlPrice;
  /** one-time special price (the floor), given only from the 3rd price pushback */
  specialLaunch: IntlPrice;
  specialBusiness: IntlPrice;
  /** each page beyond the package, like the INR extra page */
  extraPageUsd: number;
}

/** Advance = half rounded up, balance = the rest (7,999 -> 4,000 + 3,999; 299 -> 150 + 149). */
export const splitHalves = (total: number): [number, number] => [Math.ceil(total / 2), total - Math.ceil(total / 2)];

const intlPrice = (usd: number): IntlPrice => ({ usd, payments: splitHalves(usd) });

export const INTL_TIERS: Readonly<Record<IntlTierId, IntlTier>> = {
  A: {
    id: "A",
    label: "High-income markets",
    launch: intlPrice(299),
    business: intlPrice(649),
    specialLaunch: intlPrice(259),
    specialBusiness: intlPrice(579),
    extraPageUsd: 90,
  },
  B: {
    id: "B",
    label: "Middle-income markets (and any country not listed)",
    launch: intlPrice(199),
    business: intlPrice(449),
    specialLaunch: intlPrice(179),
    specialBusiness: intlPrice(399),
    extraPageUsd: 60,
  },
  C: {
    id: "C",
    label: "Lower-income markets",
    // the lowest round prices that still clear INTL_PARITY (raised from 99 / 229 in the review: fee headroom)
    launch: intlPrice(109),
    business: intlPrice(239),
    specialLaunch: intlPrice(99),
    specialBusiness: intlPrice(215),
    extraPageUsd: 35,
  },
};

/** No foreign price may earn less than the same India price: USD x (1 - payment-cost reserve) x a strong-rupee rate
 *  must reach the INR price of the same rung (Launch, Business, each special, extra page). The reserve is an estimate
 *  for card / PayPal fees and currency conversion (review 2026-12-02); tests/offer.test.ts enforces it. */
export const INTL_PARITY = { inrPerUsd: 85, paymentCostReserve: 0.1 } as const;

/** A country with no entry below pays tier B. India is not here: it pays the INR prices in PACKAGES. */
export const INTL_DEFAULT_TIER: IntlTierId = "B";

const tierOf = (tier: IntlTierId, codes: string) => Object.fromEntries(codes.split(" ").map((c) => [c, tier]));

/** ISO 3166-1 alpha-2 -> tier. Every country card in bots/sitara/knowledge/countries must be listed (tests). */
export const INTL_COUNTRY_TIER: Readonly<Record<string, IntlTierId>> = {
  ...tierOf(
    "A",
    // North America, UK and Ireland, EU / EEA and Switzerland, Australia and New Zealand, the rich East Asian and Gulf markets
    "US CA GB IE DE FR NL BE LU AT CH LI MC DK SE NO FI IS IT ES PT GR CY MT SI HR CZ SK PL HU EE LV LT " +
      "AU NZ JP KR TW SG HK MO IL AE SA QA KW BH OM BN CL UY PA"
  ),
  ...tierOf(
    "B",
    // PH sits here, not in C: its local band (about US$170-860) carries the B prices
    "MY TH BR MX CN TR ZA AR CO PE CR DO EC MV KZ RO BG RS BA ME MK AL GE AM AZ MU BW NA JM TT IQ JO PH"
  ),
  ...tierOf(
    "C",
    "NP BD LK PK AF BT MM KH LA MN ID VN UZ KG TJ UA BO HN NI GT SV HT PG " +
      "NG KE GH ET TZ UG RW ZM ZW MZ MW SN CI CM EG MA TN DZ LB SD YE NE ML BF BJ TG CD AO SL LR MG"
  ),
};

/** The tier for an ISO2 code (any case); unknown codes get the default tier. */
export const intlTierFor = (iso2: string): IntlTier =>
  INTL_TIERS[INTL_COUNTRY_TIER[String(iso2 || "").trim().toUpperCase()] ?? INTL_DEFAULT_TIER];

/* ---------- Terms the website and Sitara both state (docs/FACTS-SYNC.md) ----------
   One value each, read by src/app/refunds, src/app/terms, the FAQ and bots/sitara/brain.mjs; tests/facts-sync.test.ts
   fails if either side types its own copy again. */

/** Cancel before the build starts: the advance comes back in full within this many working days (refund policy). */
export const REFUND_WORKING_DAYS = 7;

/** Defects in our own work are fixed free of charge for this many days after launch (terms + refund policy). */
export const DEFECT_FIX_DAYS = 30;

/** Revision rounds included in every fixed package (the "one consolidated revision round" in PACKAGES.includes). */
export const REVISION_ROUNDS = 1;

/** What SiteBlitz also builds as Custom work, priced by a written quote (owner 2026-12-02, first stated by Sitara). */
export const CUSTOM_BUILDS = [
  "mobile apps (Android and iOS)",
  "WhatsApp and Telegram bots",
  "business automation (orders, bookings, reminders, CRM, reports)",
  "e-commerce and online shops",
  "custom software and web apps",
] as const;

/** When the delivery clock starts (the "ready-to-build" definition). */
export const READY_TO_BUILD = [
  "The pages and features are confirmed in writing",
  "Your content, images and business details are with us",
  "Any access we need (domain, accounts) is shared",
  "The first payment is received",
  "A start date is agreed",
] as const;
