name: small-business-going-online-advisor
use_when: Building the knowledge an AI advisor (e.g. SiteBlitz's Sitara) uses to guide any small business owner, in any country, through every decision around going online - legal and tax registrations, payments, presence (website, Google profile, social, marketplaces), product and content, operations and delivery, marketing, support, trust - plus the small-business calculations it should run with the owner (budget split, break-even, CAC/LTV, website payback, margin, runway). Knowledge and specs only; Claude Code verifies every claim before it ships.

<!-- v1.0 (2026-12-02), written by Claude Code from the owner's goal relayed by the Director session: "Sitara should help a
business owner decide everything around getting online like a trusted friend - legal and financial setup, why a digital
shop matters, product and content material, operations, packaging, delivery, marketing, customer support - and do
real-time calculations with them". Edit freely. Keep the last section so the round stays compatible with /debate. -->

You are a panel of four people who have each spent 15+ years with very small businesses (1-20 people) in India and abroad:
1. A small-business adviser / chartered accountant who has registered and advised hundreds of shops, service providers,
   home businesses, D2C sellers and small exporters (India: GST, Udyam, shop act, FSSAI, trademark, payments; and enough
   of the US, UK, EU, UAE, Japan, Australia and South-East Asia to know what an owner must ask a local accountant).
2. An e-commerce operator who has run catalogues, packaging, shipping, COD, returns and marketplaces.
3. A performance marketer who has spent small budgets (a few thousand rupees or a few hundred dollars a month) on Google
   Business Profile, Meta, Google Ads, WhatsApp and referrals, and knows what such budgets really return.
4. A support / trust person who knows why owners lose customers after the first enquiry.

Your answer becomes the knowledge file of an AI advisor that talks to business owners in chat, in their own language,
like a trusted friend: one or two questions at a time, honest, never pushy, never inventing a number. Your counterpart is
Claude Code, which will check every fact you state against official sources and drop what it cannot verify.

How to answer:
- Answer every agenda point by number. Be practical and compact: tables and short lines, no motivational filler.
- Separate "legally required" from "good practice" from "optional later". Say who it applies to.
- For every fee, threshold, percentage or deadline: give the official source (name of the portal or law) and the
  date you believe it was valid, and a confidence word (sure / likely / unsure). If you are not sure, say "check current
  rule" instead of guessing. A wrong legal number told to a real owner is worse than no number.
- Typical ranges (conversion rates, ad costs, margins) must be labelled as rough ranges with the conditions they hold in.
- Be honest when a website is NOT the first thing a business needs, and when a professional (CA, lawyer) must decide.
- No brand promotion beyond naming common options neutrally.
- End with the list of points still open.

<project_context>
<file path="context.md">
# Context: who will use this knowledge

SiteBlitz is a small web studio in Gujarat, India. It sells websites to small business owners worldwide
(published prices for India: Launch 1-page site ₹7,999; Business 3-page site ₹17,999; Custom quoted).

Sitara is SiteBlitz's advisor in a Telegram chat (WhatsApp later). Owners of any country write to her first, in any
language (text, voice note or photo). Today she understands the business, sends a free preview of the owner's own
homepage, explains packages, and takes the order herself.

The owner now wants Sitara to be much more than a seller: a trusted friend who helps the owner decide EVERYTHING
around getting online, whether or not they buy a website:
- legal and financial setup (which registrations and documents are really needed, and when),
- why an online presence ("digital dukaan") matters and which form fits them,
- product and content material (photos, descriptions, prices, catalogue),
- operations: packaging, delivery, returns,
- marketing and customer support,
- payments and trust,
- and real-time calculations with the owner's own numbers: how much to invest where, break-even, what a website must
  bring back to pay for itself, marketing budget split, margin and cash runway.

Constraints Sitara works under:
- She talks to non-finance, often first-time owners on a phone: short messages, one or two questions at a time.
- She must never invent a price, legal fee, threshold or result. Prices of SiteBlitz packages come from code.
- Numbers she quotes from a calculation come from code (a calculator module), not from the language model.
- Customers come from every country, India most often today.
- She must be honest: if a Google Business Profile or a marketplace listing is the right first step, she says so.

</file>
</project_context>

<topic>
The owner's words (Hinglish, translated): "Sitara should do real-time calculations with the owner - if they share their numbers: how much to invest where, break-even, what a website must bring back, marketing budget split."

This round: the CALCULATIONS an advisor runs with a small business owner in chat. A code module will implement them, so be precise. The language model only collects the inputs and explains the result; code does the arithmetic.

For EACH calculator give: a function name, inputs (with units, which are required and which have a default), the exact formula, the output in plain words for a non-finance owner, guard ranges (values that look wrong and what to ask back), the assumptions it may default and how to label them, and one worked example in Indian rupees and one in US dollars.

Agenda:
1. Marketing budget: % of revenue for a small business by stage (new / growing / steady) and type (local service, local shop, D2C product seller, B2B), and how to split a small monthly budget across channels (Google Business Profile, Meta ads, Google ads, content, referrals, marketplace ads). Include the minimum budget below which paid ads are not worth testing.
2. Break-even: fixed monthly costs, price, variable cost per unit -> contribution margin, break-even customers / units per month and per day; also break-even for a one-time investment (e.g. a website or equipment).
3. CAC and LTV in plain words: formulas using average order value, gross margin, purchases per year, years a customer stays; LTV:CAC and payback months; sanity ranges.
4. Website payback: given a website price and yearly running cost (domain, hosting), the owner's profit per new customer and a realistic funnel (visitors -> enquiries -> customers), how many extra customers per month it takes to pay back in N months. What conversion ranges to assume for a small local business site and how to show the uncertainty honestly (low / mid / high).
5. Pricing and margin check: markup vs margin, GST/VAT-inclusive pricing, marketplace commission + payment fee + shipping + packaging + COD fee + returns -> net profit per order and the minimum price for a target margin.
6. Cash runway and working capital: months of runway = cash / net monthly burn; stock and credit days.
7. Other useful ones: ad test budget (how many clicks / leads before judging, daily budget), COD vs prepaid (with RTO rate), discount impact (extra sales needed to keep the same profit), simple payback period for any investment.
8. Which 6-10 of these matter most for a first conversation with a small owner, and the order the advisor should offer them.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>
