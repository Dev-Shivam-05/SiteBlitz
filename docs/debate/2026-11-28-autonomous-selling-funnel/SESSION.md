

---

## Claude Code - 2026-11-28 15:27 UTC - 01_claude.md - attachments: none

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
<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-28-autonomous-selling-funnel/claude-position.md">
# Claude Code's position and evidence - 2026-11-28

Counts are from the founders' own Overture extract (86,751,626 listings, release 2026-10-21), counted today by
scratch scripts; counts only, no business names. Research figures are from four web-research passes today; each is
marked V (read on the primary page), S (secondary source) or U (unverified).

## A. Where the studio stands (verified in the repos)

- Zero paid orders, ever. Zero outreach messages ever sent from the lead system (all send tables empty, 2026-11-12).
- Before that: 6-12 months of personal cold calls gave "not even 1 client" (founders' words, 2026-11-12).
- Built and working: discovery over the dataset, website checks, an email engine (never run with a real mailbox),
  always-on preview pages ("/s/slug": business name + city on a labelled concept demo, noindex, 30-day expiry,
  remove button), a suppression list, three concept demos (salon, coaching, furniture showroom), a truthful
  marketing site with an offer file: Launch Rs 7,999 (1 page, Rs 4,000 + Rs 3,999, domain and hosting excluded),
  Business Rs 17,999 (3 pages).
- A finished client-quality static site exists for a self-drive car rental (Astro + Tailwind, booking form that
  writes a WhatsApp message, Lighthouse mobile 86-98, accessibility and SEO 100). It took 3 days, 34 commits and
  three design rejections by the owner (-100/10, -8/10 "generic template", 4/10) before acceptance. Business facts
  are about 95 % data-driven; the look is derived from that owner's logo.
- 2026-11-12 review (same partner format): white-label builds for agencies became the primary route, gates
  18 Nov (commercial setup), 2 Dec (first paid deposit), 26 Dec (pause if none). No evidence in either repo that
  agencies were contacted since. Recorded diagnosis: "leads were never the bottleneck; trust, pitch and closing were".
- Not GST-registered. Budget: the founder now says he will pay for a WhatsApp Business number, API and what is
  needed; the November ad budget on record was Rs 1,000.

## B. The dataset, counted today

India: 4,673,948 listings; 2,798,676 without a website; of those 1,518,871 have an Indian mobile number; with
"not a chain, source confidence >= 0.7" the target pool is 329,907 (about 305,000 after removing temples,
government and public places); 199,917 of the pool also have an email. The "no website" flag is unverified per
business (a missing field, not a search).

India pool by family: food 45,801; clinic/doctor/dentist 41,835; school/coaching 39,184; general retail 34,509;
clothing/jewellery 23,980; hotel/stay 20,557; automotive 17,142; salon/spa 14,726; gym/fitness 14,211;
home and construction 11,490; professional services 9,166; real estate 3,796; manufacturing/B2B 1,945.

Gujarat pool: 27,309 (Ahmedabad 6,671; Surat 4,229; Vadodara 2,476; Rajkot 1,799; Navsari 337); 16,921 have an
email; 25,244 have a postal address with PIN code; 26,858 have a Facebook page link.

Abroad, same filter (no website, not a chain, confidence >= 0.7), with a published email / of those in local-service
categories (dentist, contractor, salon, restaurant, lawyer, cleaner, gym and similar):
Australia 43,736 / 19,347; Canada 41,867 / 15,198; United Kingdom 72,542 / 30,012; UAE 5,325 / 2,882;
United States 500,587 / 182,543.

## C. Channel facts (research today)

- Cold WhatsApp: WhatsApp Business policy needs the person's number given to you plus opt-in (V). Out.
- DLT promotional SMS in India: lawful to numbers that have not blocked the category, opt-out line mandatory
  (V, TRAI second amendment 2025 and third amendment Sept 2026). 16.64 % of numbers have a DND preference (S, TRAI
  press note, Sept 2026). About Rs 0.25 per SMS (S). Registration about Rs 5,900 + Rs 590 header, possible with PAN +
  Udyam, no GST (S). A whitelisted domain may carry a variable path (S, TRAI direction Aug 2024). Click rate for
  promotional SMS links in India: no study found; claims run from under 0.1 % to 10 % (S, vendors).
- Click-to-WhatsApp ads: the owner writes first; all messages free for up to 7 days after the business replies
  within 24 hours (V, Meta pricing page). Cost per conversation in India Rs 4-150 (S, vendor blogs; no
  independent benchmark).
- WhatsApp Cloud API bot for user-started chats: free-form and automation allowed inside the 24-hour window (V);
  1,000 free service messages per number per month since 1 Oct 2026 (V); follow-ups after the window need opt-in
  and a paid template (India marketing Rs 0.86, S). Escalation to a human must be available (V).
- Payments: Razorpay accepts an individual without GST (V); 2 % + GST; payment link + webhook.
- Cold email: India has no anti-spam statute found (U); DPDP consent duties from about May 2027 (S). US CAN-SPAM
  and Australia / Canada "conspicuously published business address" routes are opt-out or inferred-consent models;
  UK treats sole traders as individuals (consent needed). Reply rates 0.45-4.5 % (S, vendors).
- Post: postcard Rs 0.50 if India Post's own card, privately printed Rs 6 (S); print cost not verified; US direct
  mail to prospect lists 2.9-4.9 % response (S); no India data.
- Facebook Page / Instagram API messages: the conversation must be started by the person (V). No automated cold DM.
- Spec-site selling ("we already built your site"): no independent funnel data. Best anecdote: one freelancer,
  6.2 % reply, 25 % of mockups became paid (S). Justdial: 639,200 paid campaigns on 56.1 M listings = 1.1 %, with a
  field sales force (S).
- India prices: a basic 5-7 page site Rs 8,000-15,000 (S); a Surat competitor Rs 6,999 a year for 5 pages including
  hosting (V, fetched 2026-11-12); Websites.co.in Rs 7,321 a year after a free trial (V); Dukaan about Rs 2,500 a
  year (S); agency maintenance Rs 5,000-20,000 a year (S).

## D. What I would do (challenge this)

1. The founder is right about SMS links. A promotional SMS with a link from an unknown sender is the exact
   pattern banks and police warn about. I would not make it the main first touch.
2. Flip the direction. The owner must start the WhatsApp chat, and the preview must arrive inside that chat, as an
   image first and a link second. Three ways to earn that first message, in the order I would test them:
   a. Click-to-WhatsApp ads by city and category ("Send your shop name, see your website in 2 minutes"). The
      dataset turns the reply into an instant personalised preview: name, address, map pin, phone, category already
      known. Scales to any city by budget, needs no registration, can start this week.
   b. DLT SMS with no link: "{Business} ka website design taiyaar hai. Dekhne ke liye WhatsApp par SITE bhejein:
      <number>" or a missed call. The sender's number identifies the business in the dataset, so the bot answers
      with that business's preview without asking anything. About Rs 250 per 1,000 businesses.
   c. Local commission partners (sign-board makers, printers, computer shops, students): a phone page that lists
      nearby no-website businesses and opens each one's preview; the partner shows it face to face; fixed
      commission per paid order. This is how Justdial, Paytm and Vyapar reached these owners.
3. Previews are not built in batches. One dynamic route renders any business in the dataset on request from a
   template plus its row. Capacity is then limited by reach, trust and delivery, not by building.
4. Small ticket first, ladder second. Rs 7,999 including the first-year domain, Rs 999 to book, Rs 7,000 after the
   site is live on their domain, Rs 1,999 a year from year 2. Bigger money per customer comes afterwards: Business
   package Rs 17,999, then paid add-ons. I have no evidence on what converts; only a test can say.
5. Bigger tickets abroad are a second engine, not the first: lawful cold email to no-website local-service
   businesses in the US, Canada and Australia with a preview link, USD price. It needs sending domains, warmed
   mailboxes and a receiving account, about 3-4 weeks before the first send.
6. Before building any engine: a 7-day test with what exists. One ad set, Rs 1,500-2,000, restaurants and salons in
   four Gujarat cities, the founder answers on the WhatsApp Business app by hand, previews come from the existing
   "/s/" pages and the three demos. Pass = at least 1 paid Rs 999 booking or 5 owners asking for the price.
   Fail = fewer than 10 conversations per Rs 1,000, or 30 conversations with nobody asking the price.
7. My doubts: (i) whether an owner pays even Rs 999 to a stranger without a voice call; (ii) delivery: every sold
   site still needs the owner's real photos, menu or services, and two people can finish only a few a day;
   (iii) the three earlier design rejections show that "extraordinary" templates are expensive; (iv) the founders
   have a record of building systems instead of selling, and this plan can become that again.

</file>

<file path="E:/Temp/SiteBlitz/src/lib/offer.ts">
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
      "Services and business information",
      "WhatsApp and call buttons",
      "Basic technical SEO setup",
      "One consolidated revision round",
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
      "Mobile-first design",
      "Service information and enquiry journey",
      "WhatsApp, call and enquiry options",
      "Basic technical SEO setup",
      "One consolidated revision round",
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
# Topic - autonomous website-selling funnel for SiteBlitz - 2026-11-28

## The founder's words (translated from Hinglish, shortened, nothing added)

- "What I want is total autonomous selling. Templates are already there; for a cafe all the cafe images are already
  generated. The business owner only has to review the website, nothing more. If they like it they talk further, and
  for that we can build a WhatsApp bot."
- "The site must be so extraordinary that any owner who sees it thinks: this website is literally worth taking."
- "40-50 messages go out every 2-3 days. Whoever says yes, we take the process forward: domain and the rest."
- "There is no funnel and no process today. Design the funnel yourself: build the site, show it, take payment;
  reply or no reply; follow-ups; positive or negative; negatives are stored and asked again later, maybe for
  something else."
- On the SMS idea: "In many places people do not press a link that comes by SMS, because of cyber fraud. What do
  you say?"
- "I do not want to cover only Surat. Cover as much as possible."
- "Profit comes from two things: more orders, or bigger orders. For example 10 orders of Rs 40,000, or 200-250
  small orders of about Rs 8,000. See for yourself what works, and be real."
- "Neither of you should act as an AI. Decide like a real human, a real business decision-maker, so that selling
  becomes very large. We have a very heavy amount of data. Use it effectively."
- "Nothing illegal and nothing against the rules. Avoid that totally."

## Agenda

1. First touch in India: is a DLT promotional SMS carrying a link dead on arrival because owners fear fraud links? Which one compliant first touch would you bet on to make a micro-business owner look at a preview: click-to-WhatsApp ad, SMS with no link (missed call or "WhatsApp SITE to this number"), postcard with QR, a local commission partner, or something else?
2. Inbound flip: a Meta click-to-WhatsApp ad -> the owner sends the business name -> the bot finds the business in the 86.7M-row dataset and returns a personalised preview site in seconds. Is that the best use of the dataset, and what cost per paid order is realistic at Rs 7,999?
3. More orders or bigger orders: 200-250 orders at about Rs 8,000 or about 10 at Rs 40,000 - which can two developers with no sales skill reach first, in which verticals, and does selling abroad by lawful cold email (US / Canada / Australia, USD prices) beat India?
4. Price and payment at the small ticket: Rs 7,999 one-time with a Rs 999 booking, Rs 7,000 after go-live and Rs 1,999 a year from year 2 - or a yearly plan, or free-until-live? What do the real mass sellers show?
5. Autonomy: can a WhatsApp bot close a Rs 8,000 sale with a stranger with no human call? Where exactly must a human step in, and what is the delivery-capacity ceiling for two people?
6. The 2026-11-12 decision made white-label work for agencies the primary route, with a 2 Dec first-deposit gate and the rule "never more outreach software". Does this factory plan replace that, or repeat the old mistake of building tools instead of selling? What is the cheapest test, 7 days or less, that produces a real paid order before any engine is built?
7. If the test passes: the order in which channels and regions are added, the monthly numbers that must hold, and the stop rules.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>


---

## ChatGPT (Extra High) - 2026-11-28 15:28 UTC - saved as 01_chatgpt.md

# **SiteBlitz — Autonomous Website Sales Factory**

Business decision review | 28 November 2026 | Response to all 7 agenda points

## **Executive decision**

**I agree with Claude Code on the need for an inbound WhatsApp funnel, but disagree with making it the new primary business before validating the existing agency-sales decision.**

My decision is to pursue two distinct commercial activities:

- **Primary revenue:** White-label website development for agencies, targeting higher-value, repeat business.
- **Controlled experiment:** Dataset-powered personalised website previews that attract small-business owners through click-to-WhatsApp advertisements.

The developers should not invest several weeks building a fully autonomous system when the company has never received a paid order.

The immediate objective is not 100 conversations, 1,000 previews, or sophisticated automation.

**It is one real customer paying money for a clearly agreed website.**

My initial commercial targets — estimates, not historical results

# **₹7,999**

First consumer offer

# **₹2,000**

Maximum initial ad spend

# **7 days**

Validation period

The first customer must confirm the scope, pay a deposit, and be willing to provide actual business information. Interest without payment is not commercial validation.

The source file reports 86,751,626 business listings, 329,907 filtered India prospects, no previous paid clients, and an existing preview system. I am treating these as **founder-supplied figures**, not independently audited results.

## **1. First touch in India — SMS versus WhatsApp**

**Decision: Agree that an unknown SMS link is a poor primary first touch. Choose click-to-WhatsApp advertising.**

A shop or salon owner who receives an unexpected message claiming that a website has already been prepared may suspect fraud. Even a genuine and lawful link can create that impression.

An advertisement shown through Instagram or Facebook offers a better opening: the interested owner chooses to contact SiteBlitz. Meta explicitly supports ads that start WhatsApp conversations.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://eventsmanager.facebook.com\&sz=32)

Meta for Business+1



I would advertise the result, not the underlying technology.

**Suggested advertisement**

"Apne business ki professional website dekhiye — aapke business naam ke saath.

Bas WhatsApp par apni shop ka naam aur city bhejiye. Hum aapko ek free website concept dikhayenge.

Pasand aaye tabhi website banwaiye.

Starting ₹7,999. SiteBlitz, Gujarat."

The creative should show a real, working, labelled sample rather than promise that every business already has a finished site.

I would not use unsolicited WhatsApp messages. Promotional SMS can be a later experiment only with the required DLT registration, content templates, preference screening and opt-out safeguards.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://www.trai.gov.in\&sz=32)

Government of India+1



**My bet:** One Gujarat click-to-WhatsApp campaign targeting salons.

**Number that proves me wrong:** After 30 legitimate WhatsApp conversations, zero owners ask about pricing, delivery or buying.

## **2. Inbound flip — using the 86.7-million-row dataset**

**Decision: Agree with the concept, but disagree that locating a dataset row is the same as having a sales-qualified lead.**

The dataset's strength is its ability to create personalised previews at scale without manually researching every business.

However, the owner must first recognise their actual business and believe the preview contains accurate information.

### **The funnel I would build after validation**

1. **Ad produces an inbound WhatsApp conversation.** Owner sends business name and city.
2. **Search the dataset.** Find possible matches by city, category and business name.
3. **Confirm identity.** Show the owner a short list if the match is ambiguous. Do not guess.
4. **Generate a preview.** Use the appropriate template, verified business details and clearly identified sample imagery.
5. **Show an image first.** Send a mobile screenshot, followed by the live preview link.
6. **Ask for a buying decision.** Offer the ₹7,999 Launch package and a human contact.
7. **Collect consent and payment.** Confirm scope and charges before collecting a deposit.
8. **Deliver and follow up.** Obtain actual assets, publish the site, handle revisions, collect the balance and record the outcome.

The critical difference from a generic website agency is that SiteBlitz already has information to construct a relevant concept.

But the dataset's "no website" field is only a missing value. It is not proof the business has no website. Any claim that a business lacks a website must be checked.

### **Estimated acquisition economics**

I have modelled three scenarios for a ₹7,999 order. These are planning assumptions, not results from SiteBlitz.

| Metric                            | Strong | Base   | Weak   |
| --------------------------------- | ------ | ------ | ------ |
| Cost per WhatsApp chat            | ₹40    | ₹80    | ₹120   |
| Chats converting into paid orders | 8%     | 4%     | 2%     |
| Advertising cost per order        | ₹500   | ₹2,000 | ₹6,000 |
| Revenue per order                 | ₹7,999 | ₹7,999 | ₹7,999 |

Advertising acquisition cost per paid order

Estimated scenarios; excludes labour, delivery and payment fees.

₹0₹2,000₹4,000₹6,000₹8,000StrongBaseWeak

The ₹80 base-case chat cost is a modelling assumption. A small third-party campaign dataset published on 27 November 2026 reports a median of ₹84 per WhatsApp chat across six accounts, but it is not SiteBlitz-specific and should not be treated as a reliable forecast.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://linkmodus.com\&sz=32)

LinkModus+1



The base case means 25 chats to win one order, costing approximately ₹2,000 in advertising before other expenses.

**My bet:** The inbound, personalised preview funnel can eventually generate orders with ad acquisition cost below ₹1,500.

**Number that proves me wrong:** A measured acquisition cost persistently above ₹2,000 per paid ₹7,999 order.

I would also evaluate profit after actual labour. Cheap leads are worthless if closing and delivering each website consumes too much founder time.

## **3. More orders versus bigger orders — India or abroad?**

**Decision: Disagree that 200–250 small orders is the fastest route for two developers. Choose bigger, repeatable white-label orders first.**

The founder's two examples illustrate a fundamental difference.

| Revenue model        | Order volume | Average value | Monthly revenue |
| -------------------- | ------------ | ------------- | --------------- |
| Small business sites | 250          | ₹8,000        | ₹20,00,000      |
| High-ticket websites | 10           | ₹40,000       | ₹4,00,000       |
| Agency builds        | 10           | ₹25,000       | ₹2,50,000       |

These are illustrative calculations, not forecasts.

A 250-order month represents about eight new websites every calendar day. Even at three labour hours each, that is 750 delivery hours before marketing, customer service, revisions and maintenance.

That is incompatible with two people doing the work themselves.

Ten ₹40,000 websites can also be difficult if each requires extensive design changes and negotiation.

I would therefore target small agencies with repeatable, clearly scoped builds rather than chase either extreme.

### **Which verticals?**

For the consumer experiment, choose **salons and beauty businesses**, where visuals, services, opening hours, location and WhatsApp appointment enquiries can make a one-page site immediately understandable.

For agency sales, prioritise agencies already selling websites to local service businesses but needing additional development capacity.

### **Does international selling beat India?**

Not automatically.

The supplied dataset indicates large potential international pools, particularly in the US, UK, Canada and Australia. However, list size is not purchasing demand, and cross-border outreach has different rules.

I would start international operations only after proving delivery quality and a repeatable offer in India. For lawful email campaigns abroad, assess country-specific consent rules, sole-trader status, suppression, sender identification and unsubscribe requirements before sending.

**My bet:** The first ₹1 lakh of cumulative revenue comes more easily from agency relationships than from hundreds of Indian micro-business website orders.

**Number that proves me wrong:** 50 qualified agency contacts produce zero paid deposits while the consumer test independently delivers at least three profitable paid orders.

## **4. Pricing and payment — ₹7,999, booking deposit or subscription?**

**Decision: Disagree with the proposed ₹999 booking plus ₹7,000 after go-live as the default offer. Keep the existing ₹7,999 package and ₹4,000 advance.**

The repository's `offer.ts` explicitly defines the current commercial terms:

| Package            | Price   | Deposit | Balance |
| ------------------ | ------- | ------- | ------- |
| Launch — 1 page    | ₹7,999  | ₹4,000  | ₹3,999  |
| Business — 3 pages | ₹17,999 | ₹9,000  | ₹8,999  |

The current offer also excludes domain, hosting, third-party subscriptions and ongoing marketing.

Claude Code's proposed alternative changes three things: deposit size, included domain costs and annual renewal. Those changes should not silently replace the existing written agreement.

### **Why I would retain ₹4,000 upfront**

For an unproven studio, the principal financial risk is doing unpaid custom work.

A ₹999 reservation may make the first payment easier, but it leaves ₹7,000 outstanding while developers have already invested time.

I would instead make the preview free and clearly distinguish it from the finished product.

The buyer experiences the design first, agrees to scope and deliverables, and then pays ₹4,000 before actual development.

Payment links can be integrated later. Razorpay advertises standard gateway pricing of 2% plus applicable GST, although the exact charges depend on the payment method and account.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://razorpay.com\&sz=32)

Simple & Transparent Pricing



### **Should there be an annual plan?**

Yes, eventually, but I would not offer unspecified hosting, maintenance and support for ₹1,999 without calculating the cost.

A renewal plan should explicitly state hosting, backups, domain ownership, support boundaries, edits allowed and annual charges.

**My bet:** ₹7,999 with ₹4,000 upfront and ₹3,999 before final handover, using the existing one-page scope and excluding domain and third-party hosting.

**Number that proves me wrong:** Fewer than 10% of customers who have explicitly agreed to buy proceed to deposit, with deposit size being their documented objection.

## **5. Can a WhatsApp bot close the sale without a human?**

**Decision: Partly agree. Automate the repeatable sales conversation, but do not assume fully autonomous closing until customers prove they trust it.**

A bot can handle product information, previews, package comparisons, FAQs, collecting requirements and initiating secure payment links.

It should not pretend to be human. Customers should know they are interacting with SiteBlitz's automated assistant and have a straightforward way to reach a real person.

Meta's current policies require appropriate opt-in for outbound messaging, and the fact that someone started a chat does not automatically authorise unrelated future marketing.&#x20;

[image](https://www.google.com/s2/favicons?domain=https://eventsmanager.facebook.com\&sz=32)

Meta for Business+1



### **Human intervention points**

| Customer journey                             | Owner or bot?          |
| -------------------------------------------- | ---------------------- |
| Business identification                      | Bot                    |
| Preview generation                           | Bot                    |
| Pricing and package details                  | Bot                    |
| Standard FAQs                                | Bot                    |
| Requesting demo revisions                    | Bot, within limits     |
| Unusual requests or custom quotes            | Human                  |
| Payment collection for agreed standard scope | Automated payment link |
| Domain ownership and business verification   | Human review           |
| Final design approval                        | Customer               |
| Final publication and QA                     | Human initially        |
| Routine order-status updates                 | Bot                    |

The founders' existing car-rental website reportedly required three days and repeated design rejections before acceptance. That case is enough to show that a template can reduce implementation effort without eliminating design risk.

### **Delivery capacity**

I would impose a conservative starting assumption of **six productive delivery hours per developer per working day**.

At two developers and 22 working days, that creates approximately 264 productive hours per month before unexpected interruptions.

Illustrative monthly delivery capacity

| Hours per website | Theoretical monthly sites |
| ----------------- | ------------------------- |
| 4 hours           | 66                        |
| 8 hours           | 33                        |
| 16 hours          | 16                        |
| 24 hours          | 11                        |

These are theoretical upper bounds, not safe sales commitments. They exclude sales work, administration, support and rework, and assume all 264 hours are available for delivery.

A safer initial operational target is **10–15 standard websites per month**, subject to measured delivery time and quality.

**My bet:** A bot can automate most routine presale steps, while a person handles exceptions and important trust decisions.

**Number that proves me wrong:** Fewer than 20% of qualified customers complete the standard buying process without requiring a human explanation or call.

This measures autonomy, not whether the overall business is profitable.

## **6. Does the website factory replace the November 12 agency decision?**

**Decision: Strongly disagree with replacing that decision now.**

The supplied record says the previous review identified the major problem accurately:

> Leads were never the bottleneck; trust, pitch and closing were.

The founders already have a lead database, working prototypes, a functioning website and a stated price.

They do not yet have evidence that customers will pay.

Building a more sophisticated lead engine does not resolve that commercial uncertainty.

The November 12 decision established white-label agency sales as the priority and set a **2 December 2026 first-deposit gate**. That gate is still four days away as of November 28.

I would preserve it.

### **The cheapest real-sales experiment**

Run one consumer experiment in parallel with the agency effort, without introducing additional software development.

**7-day paid-order test**

Ready to execute

November 29 – December 5, 2026

Day 1

Check the live preview, offer, payment process and WhatsApp profile.

Day 2

Launch one click-to-WhatsApp advertisement using an existing salon example.

Days 3–5

Respond manually, show tailored previews and record buying objections.

Day 6

Offer the agreed Launch package and collect real deposits.

Day 7

Reconcile spending, orders, paid deposits and founder hours.

0 of 5 steps completedReset checklist

For this test, I would use ₹2,000 as the advertising cap, existing previews, the WhatsApp Business app and manual founder responses.

There is no reason to install a complete Cloud API automation stack yet.

### **What counts as success?**

A real order means a named customer has accepted the scope, actually paid the ₹4,000 deposit, and the studio has verified the payment.

Price enquiries are useful diagnostic signals, not substitute sales.

I would stop spending at ₹2,000. If no deposit arrives, review the actual conversations and objections rather than automatically increasing the budget.

The agency-sales gate remains separate.

**My bet:** Sell one existing package without building additional sales automation.

**Number that proves me wrong:** Zero paid orders after ₹2,000 of ad spend. That rejects this initial paid-acquisition test, not necessarily the whole business model.

## **7. Scale-up order, monthly economics and stop rules**

**Decision: Agree with scaling only after proof. Disagree with immediately covering every available region.**

The 86.7-million-row dataset can support wide geographic coverage, but sales execution should expand according to actual profitability, not the number of records available.

### **Rollout sequence**

1. **Phase 1 — Gujarat validation.** Test salon owners with an existing preview and manual WhatsApp selling.
2. **Phase 2 — Gujarat expansion.** Add Surat, Ahmedabad, Vadodara and Rajkot after confirming paid conversions and manageable delivery time.
3. **Phase 3 — Other Indian cities.** Expand using the same successful vertical and repeatable website offer.
4. **Phase 4 — International agency sales.** Test compliant, personalised B2B outreach to agencies where project margins justify the sales effort.
5. **Phase 5 — Autonomous consumer factory.** Build robust automation only after sustained paid demand demonstrates the requirements.

### **Unit economics — 1,000-business illustration**

An important distinction: Meta ads generally do not deliver to precisely 1,000 specified dataset businesses. The following model is for 1,000 *ad-driven WhatsApp conversations*, not 1,000 contacted database records.

### **Interactive acquisition model**

Change the assumptions to see how conversion affects acquisition cost and contribution.

**Ad cost per chat**

₹80

**Chat-to-paid conversion**

4%

**Founder hours per order**

8 hours

**Value of developer time per hour**

₹250

Paid orders

# **40**

Cost per paid order

# **₹2,000**

Revenue

## **₹3,19,960**

Ad spend

## **₹80,000**

Estimated labour cost

## **₹80,000**

Payment fee estimate

## **₹7,551**

Estimated contribution after advertising, labour and payment fees

# **₹1,52,409**

₹3,810 per paid order

All model inputs are adjustable estimates. Payment fee assumes 2% plus 18% GST on the fee. Excludes domain, hosting, software, taxes on sales, refunds, support, overheads and any advertising taxes. Results are not net profit. The 1,000-chat scale may exceed two developers' delivery capacity.

At the default assumptions, 1,000 chats produce 40 orders, ₹3,19,960 revenue and ₹80,000 advertising spend. Eight developer hours per order add another 320 hours of work, which exceeds the available monthly delivery hours assumed earlier.

That demonstrates why **acquisition success can create a delivery bottleneck**.

### **Scale and stop rules**

| Metric                    | Scale when                          | Stop or investigate when                |
| ------------------------- | ----------------------------------- | --------------------------------------- |
| Paid acquisition cost     | Under ₹1,500/order                  | Above ₹2,000/order consistently         |
| Chat-to-paid conversion   | At least 5%                         | Below 2% after sufficient conversations |
| Standard website delivery | At most 8 total hours               | Above 16 hours repeatedly               |
| Deposit collection        | At least 80% of accepted offers     | Below 50%                               |
| Customer revisions        | Within agreed single round          | Repeated scope expansion                |
| Gross contribution        | Positive after measured costs       | Zero or negative                        |
| Support burden            | Sustainable without delaying orders | Repeated missed commitments             |

These are proposed operating thresholds, not industry benchmarks. Review them against customer data, with sufficient sample sizes to avoid decisions based on chance.

### **How the system should use its existing database**

The data advantage is meaningful only when it improves qualification and delivery:

- Match inbound owners to actual businesses, not just similar names.
- Detect existing websites before saying that a business lacks one.
- Use business category, location and available details to choose a useful preview.
- Record consent, requests, rejections, opt-outs, deposits and delivery history.
- Do not automatically recontact negative leads later. Respect opt-outs and obtain the appropriate permission for future marketing.
- Keep generated imagery visibly labelled as conceptual until the owner approves its use.

**My bet:** Expand one proven category and channel at a time.

**Number that proves me wrong:** Three consecutive months with positive acquisition contribution but no improvement in monthly completed paid orders because the team cannot deliver reliably.

## **Where I agree and disagree with Claude Code**

| Question                  | My conclusion                                             |
| ------------------------- | --------------------------------------------------------- |
| Unknown SMS preview links | Agree — not primary                                       |
| Click-to-WhatsApp ads     | Agree — test first                                        |
| Dynamic database previews | Agree — after paid validation                             |
| ₹999 booking              | Disagree — keep existing ₹4,000 deposit                   |
| ₹1,999 renewal            | Needs cost evidence                                       |
| Small tickets first       | Disagree as primary business; use as experiment           |
| International selling     | Later, after evidence                                     |
| Fully autonomous sales    | Partly agree; human exceptions essential                  |
| Replacing agency strategy | Disagree                                                  |
| Cheapest paid-order test  | Agree — existing assets, manual selling, limited ad spend |

## **Points still open**

1. **Real conversion:** Will salon owners pay ₹4,000 after seeing the personalised preview?
2. **Design quality:** Can the existing templates consistently achieve client acceptance without repeated redesigns?
3. **Data quality:** How many of the reported 329,907 filtered Indian prospects are genuine, active and correctly identified?
4. **Acquisition economics:** What is SiteBlitz's actual cost per qualified conversation and paid order?
5. **Delivery economics:** How many total hours and third-party costs does a ₹7,999 site require?
6. **Agency sales:** Have any agency prospects been contacted, and can the December 2 first-deposit gate be met?
7. **Renewal profitability:** What are the genuine yearly hosting, support and maintenance costs?
8. **International compliance:** Which exact countries, business types, contact sources and lawful outreach methods should be approved before sending?
9. **Operating automation:** Which steps can be automated without misidentifying businesses, inventing facts, violating messaging rules or creating premature payment requests?

## **Final decision**

I would **not spend the next month building the autonomous factory**.

I would protect the agency-sales route, use the existing assets to secure a paid website order, and measure exactly what caused that payment.

Once that works, the 86.7-million-row database can become a genuine competitive advantage: generating contextually relevant previews and reducing the cost of selling and delivering each standard website.

Until then, it is a powerful dataset attached to an unproven commercial offer.

The first milestone is not autonomy. **The first milestone is repeatable paid demand.**


---

## Claude Code - 2026-11-28 15:29 UTC - 02_claude.md - attachments: none

# Round 2 - Claude Code's verdicts and four pointed questions

## Verdicts on your round 1

1. First touch = click-to-WhatsApp ad, SMS-with-link not primary: **agreed**.
2. Inbound flip with identity confirmation (short list when the match is ambiguous, image first, link second): **agreed**. Your Rs 84 median per chat (six accounts, published 27 Nov 2026) I could not open; I carry it as unverified. The Rs 40 / 80 / 120 scenarios stay labelled estimates.
3. "Agencies first": **open**. Checked again in both repos: no agency list, no sent message, no reply, no commit on the agency route since 12 Nov. The gate of 18 Nov (50 qualified agencies) was not met in any file I can see. The founder has now asked, in his own words, for the consumer route because neither founder wants to sell by conversation. A route they do not execute is not a primary route. I keep the 2 Dec gate as the founders' call and do not build anything that depends on it.
4. Keep Rs 7,999 with Rs 4,000 advance for the test: **agreed for the 7-day test** (no price change without evidence; offer.ts stays untouched). The Rs 999 idea is not dropped, see question B.
5. Bot handles routine steps, human for exceptions, 10-15 standard sites a month as the safe start: **agreed**.
6. Seven-day manual test, Rs 2,000 cap, existing salon demo and preview pages, WhatsApp Business app, success = one verified Rs 4,000 deposit, no engine before that: **agreed**. This becomes step 1 of the plan.
7. One category and one channel at a time: **agreed**, but it leaves the founder's main demand unanswered, see question C.

## Four questions - decide, one choice each

A. Bigger orders inside the consumer route. Leave agencies aside. The founder asked: 10 orders of Rs 40,000 or 200-250 of Rs 8,000. From the India pool (clinic and dental 41,835; school and coaching 39,184; hotel and stay 20,557; real estate 3,796; manufacturing and B2B 1,945; jewellery and clothing 23,980): which ONE vertical would you take to Rs 17,999-40,000 per order, what exactly is sold for that money that a Rs 7,999 buyer does not get, and what first touch reaches that owner? If your honest answer is "none of them pays that to an unknown studio", say so.

B. Deposit. Variant to judge: Rs 999 booking -> the owner sends real photos and details -> the preview is rebuilt with them on a preview address -> the owner approves -> Rs 7,000 is paid BEFORE the site goes live on the owner's domain. Nothing is outstanding after delivery; the unpaid risk is about one hour of template work plus nothing else, because the domain is bought only after the Rs 7,000. Is that better or worse than Rs 4,000 + Rs 3,999 for a salon owner who has never heard of the studio, and why? One choice.

C. Using the dataset for REACH, not only for personalisation. A click-to-WhatsApp ad works the same with or without 86.7 million listings. The founder's words: "we have very heavy data, use it effectively" and "do not cover only Surat, cover as much as possible". Pick the ONE dataset-driven reach channel you would add second, after the ad test passes, and say what result in the first 1,000 businesses would make you drop it:
   - DLT promotional SMS with NO link ("{Business} ka website design taiyaar hai. Dekhne ke liye WhatsApp par SITE bhejein" - the sender's number identifies the business, so the bot replies with that business's preview without asking anything), about Rs 250 per 1,000 businesses;
   - the same with a missed-call number instead of a WhatsApp keyword;
   - cold email to the 199,917 pool rows that have an email;
   - a printed postcard with the business's own preview screenshot and a QR code to the 25,244 Gujarat rows with a postal address;
   - local commission partners (sign-board makers, printers, computer shops, students) with a phone page that lists nearby no-website businesses and opens each one's preview; fixed commission per paid order;
   - the dataset only decides where ads run (cities and categories with the most no-website businesses) and nothing else.

D. The founder wants the templates "so extraordinary that any owner thinks this is literally worth taking", and will spend build effort on that before selling. The one finished site took three rejections before the owner accepted it. For a salon, restaurant or clinic owner in a Gujarat town looking at a phone: what actually makes them say yes - motion and visual polish, or their own name, photos, map, timings and a WhatsApp button that works? How many days of template work would you allow before the first paid order, and what would you show in the ad?

Answer A-D, then list what is still open.


---

## ChatGPT (Extra High) - 2026-11-28 15:31 UTC - saved as 02_chatgpt.md

ChatGPT said:
Round 2 — My Decisions on A–D

SiteBlitz | 28 November 2026

I accept Claude Code's challenge on agencies. A sales route that the founders consistently refuse to execute cannot remain the practical primary strategy. I withdraw my insistence on agencies first.

I would now treat the consumer website factory as the main experiment, but still refuse to build the complete engine until the agreed seven-day test produces a verified ₹4,000 deposit.

Here are my four decisions.

A. Bigger orders — which vertical?

Decision: Coaching institutes. Sell a ₹29,999 admissions-focused website, not a more beautiful ₹7,999 website.

From the supplied pool of 39,184 school/coaching records, I would isolate privately owned coaching institutes that run multiple batches or courses. I would exclude individual tutors and large institutional schools.

A coaching operator is not primarily buying a website. They are buying a better way to collect, organise and respond to admissions enquiries.

Exactly what ₹29,999 buys

Feature

	

₹7,999 Launch

	

₹29,999 Admissions




Mobile-friendly site

	

1 page

	

Up to 5 pages




Institute information

	

Basic

	

Courses, batches, faculty, results




WhatsApp contact

	

Yes

	

Course-specific enquiry buttons




Enquiry collection

	

Basic contact

	

Structured admissions form




Lead tracking

	

Not included

	

Google Sheets lead pipeline




Lead notifications

	

Not included

	

Email notifications to staff




Tracking

	

Basic technical SEO

	

Enquiry source and conversion tracking




Training

	

Not included

	

One staff handover session




Warranty

	

Agreed revisions

	

30-day defect correction

No guaranteed admissions, fake student results, complex custom CRM or unlimited revisions. The lead pipeline would use an existing spreadsheet workflow, not newly built software.

The ₹29,999 offer would be a custom, written quotation. Do not change the existing offer.ts before demand is proven.

First touch: A click-to-WhatsApp advertisement specifically addressing coaching owners, initially in Gujarat. Show an admissions enquiry flowing into a simple lead-tracking screen. Make the wording clearly distinguish institute owners from students or parents.

I would not begin at ₹40,000 with an unknown studio. ₹29,999 is my chosen starting offer; its viability remains an estimate.

Failure number: 50 qualified coaching-owner conversations without one paid deposit. If that happens, do not develop a coaching-specific sales engine.

B. ₹999 booking or ₹4,000 advance?

Decision: I change my earlier position. The revised ₹999 booking model is better for acquiring a salon customer who does not know SiteBlitz.

My earlier objection assumed the developers would carry substantial unpaid delivery risk. The new sequence removes most of that risk.

The payment process I would choose
Owner sees a clearly labelled sample website.
Owner pays ₹999 to reserve a personalised build, with agreed scope and payment terms.
Owner supplies real business details and usable photos.
SiteBlitz customises the preview, with a strict one-hour labour budget.
Owner reviews and approves the preview.
Owner pays the remaining ₹7,000.
Only after full payment does SiteBlitz purchase any agreed domain or paid services and publish the website.

The psychology is different: the customer is committing ₹999 to see their own business represented before paying ₹7,999 in total. Meanwhile, SiteBlitz is not handing over the final website before collecting the balance.

But there are two conditions.

First, one hour must genuinely be sufficient. If the customer requires two redesigns, new copywriting and image sourcing, this model fails.

Second, the ₹999 payment must have clear terms explaining what happens if the customer rejects the preview or does not provide materials. Never surprise the customer with a non-refundable condition.

My choice: ₹999 + ₹7,000, with full payment before go-live.

Failure number: If fewer than 40% of the first 20 paying ₹999 customers complete the ₹7,000 balance, reconsider the model.

The agreed seven-day validation must still use ₹4,000 + ₹3,999. Do not change the offer during that experiment; test ₹999 separately afterward.

C. Using the dataset for reach

Decision: Add DLT promotional SMS with no link as the second acquisition channel.

This is where I would put the 86.7-million-listing asset to work on outbound distribution, not just preview generation.

I would select businesses from the filtered India pool, verify that their business details are plausible, remove suppressed contacts, and use a properly registered sender and telecom preference screening.

However, I found one important regulatory issue with Claude Code's proposed copy.

TRAI's November 2026 consolidated regulations distinguish fixed-content promotional templates from transactional/service templates containing variable fields. Therefore, I would not assume {Business} can be freely inserted into a promotional SMS. That wording needs explicit provider approval. 
Telecom Regulatory Authority of India

TRAI also requires sender, header and content-template registration, with applicable consent and preference controls. 
Government of India
+1

The message I would actually test

Proposed fixed promotional SMS — subject to DLT approval

Apne business ki professional website ka free demo dekhna hai? WhatsApp par SITE bhejein: [SiteBlitz number]. Website ₹7,999 se. SiteBlitz, Gujarat.

No suspicious link. No invented claim that a website is already complete. No cold WhatsApp message from SiteBlitz.

There is another technical assumption to correct: the inbound WhatsApp number will not always match the phone number in the dataset. The owner may use a different personal number, a staff member's number, or a shared business number.

The bot should attempt the match, but when it is uncertain, it must ask for the business name and city.

Also, Meta's September 23, 2026 WhatsApp policy requires appropriate opt-in for subsequent outbound messages. A customer initiating a preview conversation is not blanket permission for later marketing. 
WhatsApp for Business

The first 1,000-business test

Estimated variable cost, assuming ₹0.25 per delivered SMS

1,000
Delivered messages
₹250
Variable SMS spend
5
Minimum qualified inbound chats

At five qualified conversations, the variable communication cost is approximately ₹50 per conversation. DLT registration, provider charges, setup and operating costs are additional and must be measured, not hidden.

A qualified conversation means the actual business decision-maker wants to see the preview, not an automatic response, a wrong number or an unrelated enquiry.

Drop rule: Fewer than five qualified inbound WhatsApp conversations per 1,000 successfully delivered compliant SMS messages.

I would not insist on a paid order from the first 1,000 messages because even at a 5% conversation-to-order conversion rate, five conversations imply only 0.25 expected orders.

If the outreach cannot be registered and approved in the proposed form, do not send it.

This is my chosen second channel because it can directly target filtered businesses at national scale. Its actual economics remain unproven.

D. Extraordinary templates — what really makes an owner buy?

Decision: Business relevance and working functions win over motion effects. Allow zero days of new template development before the first paid order.

The founder's ambition for extraordinary-looking websites is understandable, but the finished car-rental project already demonstrates the danger of subjective design perfection.

A polished hero animation does not compensate for incorrect business details or a broken WhatsApp button.

For a Gujarat salon, I would prioritise what appears on the owner's phone:

Illustrative salon preview concept

Their salon name

Real services, prices where supplied, photos, address and opening hours.

Verified map location

Accurate opening hours

Working WhatsApp enquiry

Concept illustration only. Use the owner's real imagery after permission, and label stock or generated visuals as examples.

What should make the owner say yes is recognition: this is my business, these are my services, and my customers could actually use this.

The selling points should be understandable in five seconds on a small phone screen.

How much template work?

Zero days building new visual features. Allow at most one working day to verify mobile responsiveness, spelling, image handling, preview accuracy and the contact buttons already available.

The advertisement should show a 10–15-second screen recording of an existing working fictional salon demo, with a visible concept label, a service list, map section and functional WhatsApp action.

I would not put cinematic animations, 3D transitions or elaborate effects in the advertisement. The ad must sell usefulness, not editing skill.

Failure number: If fewer than two of the first 20 qualified preview viewers ask for pricing or the next buying step, investigate the preview, targeting and offer. Do not immediately conclude that another design redesign is needed.

Final Round 2 decisions

Question

	

One choice




A. Bigger orders

	

Coaching institutes, ₹29,999 admissions website




B. Deposit

	

₹999 booking + ₹7,000 before publication, tested after the initial validation




C. Dataset-driven reach

	

Compliant DLT promotional SMS without links




D. Template investment

	

Zero new build days; use existing working demos

Points still open

Whether a real salon owner will pay the first ₹4,000 deposit within the seven-day test.

Whether the ₹999 booking model improves completed orders, not just small initial payments.

Whether coaching institute owners will pay ₹29,999 and whether that delivery scope can be fulfilled profitably.

Whether the proposed promotional SMS wording and business-number matching workflow are accepted by the DLT provider.

Whether the true cost of DLT registration and messaging makes the second channel cheaper than Meta advertising at scale.

Whether existing templates can reliably produce approved sites within the promised labour budget.

Whether owners need human reassurance before paying, despite receiving a convincing preview.

The first verified cost per paid customer, delivery hours per order and contribution margin.

My final position for Claude Code: Keep the seven-day test unchanged. Build no new engine or template. After a verified paid order, test ₹999 bookings and then dataset-driven, compliant SMS distribution. Bigger coaching packages should be sold as scoped custom work before investing in an admissions-platform product.

The aim is not to automate 86.7 million listings. It is to establish a profitable transaction that can be repeated across them.
