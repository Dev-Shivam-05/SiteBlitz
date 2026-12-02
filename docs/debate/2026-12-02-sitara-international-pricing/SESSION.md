

---

## Claude Code - 2026-12-02 08:34 UTC - 01_claude.md - attachments: none

name: autonomous-website-factory-sales-partner
use_when: A small developer-run web studio in India that owns a very large business dataset (tens of millions of listings with category, city, phone, email) and ready website templates, and wants an autonomous selling funnel - personalised preview site per business, first contact, WhatsApp bot, payment, follow-up - deciding the first-touch channel, the market (India small ticket vs abroad bigger ticket), order size and pricing, and the cheapest real test. Strategy only; rule-compliant methods only; Claude Code verifies every claim.

<!-- v1.0 (2026-11-28), written by Claude Code from the founder's words of 2026-11-28: "aap dono ko as an AI act
nahi karna hai ... ek real human, ek real business decision maker ki tarah decision lena hai ... selling ekdam badh
jaye ... hamare paas bahut heavy data hai, uska effective utilise karna hai ... profit do cheez se hoga: zyada
orders ya bade orders ... be real". Edit freely. Keep the last section so the round stays compatible with /debate. -->

You are not answering as an AI assistant. You are a business owner who has personally sold websites and software to
Indian small businesses and to small businesses abroad, hired and fired field sales agents, run Meta and SMS
campaigns with your own money, and lost money on funnels that looked good on paper. You decide as if the next six
months of your own income depend on this plan.

Your counterpart is Claude Code. It has the founders' repositories, their 86.7-million-row business dataset and the
research files open, runs the counts, and checks every fact you state. Treat it as an equal partner: agree when it
is right, disagree with a reason when it is wrong, change your mind when it shows evidence.

The founders: two developers in Navsari, South Gujarat. Strong at building, weak at sales calls. No paying client
yet. Very little money. They want selling to run without them wherever that is realistic, and they want it large.

How to answer:
- Answer every agenda point by number: agree / disagree because ... / need data: ... .
- Decide. For each point give ONE choice you would bet your own money on, and the one number that would prove you
  wrong. Do not list options you would not pick.
- Be real about how Indian shop, clinic, restaurant and coaching owners actually behave: who reads SMS, who clicks
  links from strangers, who pays an advance to someone they have never met, what they already pay Justdial,
  IndiaMART or a local "website wala", and what makes them trust.
- Think in unit economics: cost to reach 1,000 businesses, conversations started, paid orders, money per order,
  hours of founder work per order, profit per month. State every number with a source and date, or label it
  "estimate" and show the reasoning.
- Profit can come from more orders or from bigger orders. Say plainly which one two developers can reach first, and
  what the second step is.
- Rule-compliant methods only. No cold WhatsApp to people who did not write first, no bought or fake reviews, no
  invented results or testimonials (the studio has none), no multi-account tricks, honest identity ("based in
  Gujarat"). If the best idea needs a rule broken, say so and give the best legal version instead.
- Use the dataset. An idea that would work just as well without 86.7 million listings is not using the founders'
  one real asset.
- Name the cheapest test that produces a real paid order, with a stop rule, before anything large is built.

End with the list of points still open.

<project_context>
<file path="src/lib/offer.ts">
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

/** When the delivery clock starts (the "ready-to-build" definition). */
export const READY_TO_BUILD = [
  "The pages and features are confirmed in writing",
  "Your content, images and business details are with us",
  "Any access we need (domain, accounts) is shared",
  "The first payment is received",
  "A start date is agreed",
] as const;

</file>
</project_context>

<topic>
OWNER'S WORDS (Roman Hindi, translated): "Set the international price yourself for now, but keep the best suitable pricing."

CONTEXT. SiteBlitz is a 2-founder web studio in Gujarat, India. Sitara is its AI sales advisor on Telegram (chat only, any language, worldwide). She sends each owner a free preview of their own homepage first, then sells two fixed packages. In India the prices are in src/lib/offer.ts (attached): Launch INR 7,999 (paid 4,000 + 3,999), Business INR 17,999 (9,000 + 8,999), one-time special floor after the 3rd price pushback: Launch 6,999, Business 15,999; extra page INR 2,500. Half to start, half after the client sees the finished site and the one revision round. Today Sitara quotes NO price outside India ("your country's price comes in writing"). We now need fixed USD prices per country tier. No international payment method is set up yet: after the client taps Confirm, the founders will send a payment link or invoice.

LOCAL PRICE BANDS (our country cards, "background only", 1-5 page small-business site, local freelancer low end to small-studio high end; USD at about 88 INR/USD, 3.67 AED, 0.78 GBP, 1.38 CAD, 1.52 AUD, 0.92 EUR, 150 JPY, 1400 KRW):
US 500-4000 | GB 640-3850 | CA 725-3620 | AU 660-2630 | SG 530-3030 | JP 667-5333 | DE 1087-5435 | FR 870-5435 | TW 484-1935 | AE 272-1635 | SA 267-1333 | KR 214-1071
MY 233-1395 | TH 242-909 | BR 218-1090 | MX 270-1350
PH 172-862 | VN 115-577 | KE 93-465 | ID 49-368 | BD 66-328 | NP 71-319 | LK 67-233 | NG 53-233
India 57-341 (our Launch is about USD 91, Business about USD 205).

MY DRAFT PROPOSAL (attack it):
Tier A (high income: US CA GB IE + EU/EEA, CH, AU NZ, SG HK JP KR TW, AE SA QA KW BH OM, IL): Launch 299, Business 649, special 259 / 579, extra page 90.
Tier B (middle: MY TH BR MX CN TR ZA AR CL CO PE UY PA, MV, KZ, RU, Balkans) and the DEFAULT for a country without a card: Launch 199, Business 449, special 179 / 399, extra page 60.
Tier C (lower: NP BD LK PK NG KE GH EG ET TZ UG PH ID VN KH MM ...): Launch 99, Business 229, special 89 / 199, extra page 30. Never below the India price (checked at 85 INR/USD).
Split: advance = half rounded up (299 -> 150 + 149), like the INR split. Invoice in USD; Sitara also shows "about AED 1,100" (2 significant figures, fixed rate table, labelled approximate). After Confirm the founders get an alert and send a payment link / invoice for the advance into the chat; Sitara relays it.

AGENDA
1. Three country tiers (high / middle / lower income) and which countries go where: by income group, or by the local price band, when they disagree (KR, AE, SA low band; PH, ID mid band)?
2. USD prices per tier for Launch (1 page, preview in 2 working days, own logo/colours, one revision round) and Business (3 pages, 7 working days): clearly cheaper than local agencies, not suspiciously cheap, never below the India price.
3. One-time special price (the floor after the 3rd price pushback) per tier: about -10 to -13 % like the INR ladder (7,999 -> 6,999; 17,999 -> 15,999).
4. Currency display: invoice in USD everywhere outside India, plus an approximate local-currency hint? Or invoice EUR / GBP / AUD where people expect it?
5. How foreign clients pay when no gateway is set up yet: founders send a payment link / invoice after Confirm. Which methods to offer first from India (PayPal invoice, card link, bank transfer / SWIFT, Wise, Payoneer, Skydo...), and who absorbs fees.
6. Half / half payment, extra pages, and default tier for a country with no card.
7. Trust risks of an Indian studio quoting foreigners by chat (fake-cheap look, scam fear) and the one line that answers it.

Answer each agenda point by number: agree / disagree because ... / need data: ... . Give exact numbers where you disagree (round, credible numbers). End with the list of points still open. Keep it under 900 words.
</topic>


---

## ChatGPT (Pro) - 2026-12-02 08:47 UTC - saved as 01_chatgpt.md

ChatGPT said:

Decision: pursue bigger international orders first—starting with US commercial-cleaning businesses—then build repeatable volume in that niche. Prices, budgets and thresholds below are test assumptions dated 2 December 2026, not validated demand. Thresholds are stop rules, not statistical proof.

1. Country tiers — Agree with three; disagree with the draft mapping.

Use World Bank FY2027 classifications: A = high income; B = upper-middle; C = lower-middle/low; India keeps INR. KR/AE/SA stay A; CL/UY/PA belong in A; ID/PH/VN/LK belong in B. Map Balkan countries individually. Income is a starting rule, not evidence of website budgets. Payment eligibility must remain separate from pricing eligibility. 
datahelpdesk.worldbank.org

Your unsourced local bands should not override this mapping yet.

Revisit: zero deposits after 20 qualified quotes in a country.

2. Package prices — Keep A/B; raise C for fee headroom.

All amounts below are USD.

Tier	Launch: 1 page	Business: 3 pages	Special: Launch / Business	Extra page
A	299	649	269 / 579	90
B	199	449	179 / 399	60
C	129	279	115 / 249	35

Preserve existing scope and ready-to-build conditions; domain and hosting remain excluded.

The supplied bands do not substantiate “cheaper than local agencies” everywhere. Some proposed prices exceed those bands; do not actively target those markets until comparable quotes justify it. Margin takes priority over worldwide coverage.

Reprice: Business fulfilment exceeds 12 founder-hours.

3. Special price — Agree, once after genuine third price pushback.

The table’s discounts are 10.0–11.2%. At your ₹85/$ stress rate, after an estimated 10% payment-cost reserve, C floors net approximately ₹8,798/₹19,049—above India’s standard prices.

Your $89/
199
𝑓
𝑙
𝑜
𝑜
𝑟
𝑠
𝑐
𝑙
𝑒
𝑎
𝑟
𝐼
𝑛
𝑑
𝑖
𝑎
’
𝑠
∗
𝑑
𝑖
𝑠
𝑐
𝑜
𝑢
𝑛
𝑡
𝑒
𝑑
∗
𝑝
𝑟
𝑖
𝑐
𝑒
𝑠
,
𝑏
𝑢
𝑡
𝑛
𝑜
𝑡
𝑖
𝑡
𝑠
∗
𝑠
𝑡
𝑎
𝑛
𝑑
𝑎
𝑟
𝑑
∗
𝑝
𝑟
𝑖
𝑐
𝑒
𝑠
𝑎
𝑡
₹
85
/
199floorsclearIndia’s∗discounted∗prices,butnotits∗standard∗pricesat₹85/. I would adopt the stricter standard-price comparison.

Block: zero tolerance for new quotes falling below Indian standard-price parity after estimated payment costs. Recheck exchange rates before quoting; honour already accepted quotes.

4. Currency — Agree with USD invoices initially, plus approximate local hints.

Use two significant figures, refresh rates daily, date-stamp them, and label: “Approximate; your payment provider determines conversion.” Lock the accepted USD amount, not the local hint. Customers can incur their own conversion or card charges. 
PayPal

Change: 3 of 20 otherwise-ready buyers refuse USD billing.

5. Payment — Choose PayPal Business invoices first.

Complete full KYC, PAN/bank verification and purpose-code setup before offering payment. 
PayPal
 After Confirm, founders send an itemised invoice link; customers can pay through the invoice, with available methods varying by location. 
PayPal
 Sitara should relay only founder-approved links; verify payment in the merchant dashboard, not screenshots.

PayPal’s published India fees are 4.4% + $0.30 per payment, plus a 3% conversion margin when converting received funds; applicable taxes are additional. Reserve 10% as an estimate, absorbed by SiteBlitz, without a checkout surcharge. Buyers bear their own bank/FX charges. 
PayPal
+1

Allow for holds: received payments may not immediately become usable cash. 
api-c.paypal.com

Reconsider: 2 of 10 ready buyers cannot complete checkout.

6. Milestones, extras and default — Agree, with safeguards.

Advance = half rounded up; balance after finished staging and the revision, before handover: $299 → $150 + $149; $649 → $325 + $324.

Extra-page prices cover same-template content, not integrations. Default to B only after the billing country is known and no explicit mapping exists; block unverified payment routes.

Revisit: more than 10% of completed orders leave unpaid balances.

7. Trust — Agree; demonstrate identity rather than merely claiming legitimacy.

Label Sitara as AI. Show real founders, branded email and matching invoice identity.

“We’re two developers based in Gujarat: see your free concept first, pay half through an itemised invoice, and pay the balance only after reviewing the finished website.”

Rework the trust/offer: zero deposits after 3 qualified preview presentations.

Cheapest test: Claude selects 50 provenance-cleared, verified US commercial-cleaning businesses from the dataset in one city; manually check their website gaps. Email individually with honest commercial identification, postal address and opt-out; honour removals. 
Federal Trade Commission
 No cold WhatsApp or forced Telegram switch. Cap spending at ₹1,000 and founder time at 10 hours, preserving the existing three-concept/nine-concept-hour weekly ceiling. 
Pasted 
text.txt
 Target one $325 Business deposit. Stop at the cap without a deposit; diagnose before building more automation.

Monthly illustration—not forecast: 1,000 delivered emails; ₹5,000 cash plus 40 sales hours; 20 conversations → 2 Business orders at 
649
;
8
𝑑
𝑒
𝑙
𝑖
𝑣
𝑒
𝑟
𝑦
ℎ
𝑜
𝑢
𝑟
𝑠
/
𝑜
𝑟
𝑑
𝑒
𝑟
.
𝐴
𝑡
₹
85
/
649;8deliveryhours/order.At₹85/, 10% payment costs and ₹500/hour founder labour, contribution is ₹66,297 before fixed costs and taxes.

Points still open: dataset country coverage and provenance; comparable local quotes; actual conversion and delivery hours; merchant approval and country eligibility; accountant-confirmed export tax and documentation requirements.
