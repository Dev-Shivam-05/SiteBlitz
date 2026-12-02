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
The owner's words (Hinglish, translated): "Sitara must help any business owner decide everything around getting online, like a trusted friend - legal and financial setup (necessary documents), payments, delivery..." Owners come from every country; India most often today.

This round: the PRACTICAL legal, tax, payment and logistics setup for going online - India in detail, then other big markets at the level an advisor needs to point the owner the right way. For every number give the official source and the date you believe it held, plus sure / likely / unsure. If unsure, write "check current rule".

Agenda:
1. India registrations - for each: who needs it, when it becomes mandatory, documents, official portal, rough cost: PAN / current account; GST (turnover thresholds for goods and services, special-category states, cases where registration is mandatory regardless of turnover - inter-state supply of goods, selling through an e-commerce operator, and the 2023 relief for small sellers on e-commerce if you know it); composition scheme and who cannot use it online; Udyam (MSME); Shop and Establishment registration (state-wise); FSSAI (basic registration vs state vs central licence); trademark (who should file, classes, rough fee, TM symbol vs R symbol); professional tax; IEC for exporters; Legal Metrology packaged-commodity labelling (MRP, net quantity, manufacturer details, customer care); BIS / drug / cosmetic licences as red flags.
2. India rules for selling online: Consumer Protection (E-Commerce) Rules 2020 (what a seller's website must show: grievance officer, return / refund policy, seller details, country of origin), DPDP Act 2023 (what a small business must do with customer data now), privacy policy / terms / refund policy pages, GST invoice rules.
3. India payments and logistics: UPI (static QR vs payment gateway), payment gateway KYC documents for individuals / proprietors without GST, fees in rough ranges, settlement times; COD economics (COD fee, RTO / return-to-origin rate ranges, how to reduce RTO); shipping aggregators vs direct couriers vs India Post; packaging basics; marketplaces vs own site.
4. Other markets - US, UK, EU, UAE, Japan, Australia, South-East Asia (Singapore, Malaysia, Indonesia, Philippines, Thailand, Vietnam): typical business form for a one-person business, sales tax / VAT / GST basics and registration thresholds (with sources), privacy law (GDPR, CCPA and US state laws, UK GDPR, PDPA, APPI, Australian Privacy Act), consumer law for online sales (cooling-off / returns), common local payment methods, shipping norms, trust signals customers expect.
5. Selling abroad from India: export of services (freelancers, agencies) and goods - LUT for zero-rated exports, IEC, receiving foreign payments (PayPal, Stripe, Wise, bank remittance, FIRC / FIRA), marketplaces like Amazon Global Selling / Etsy.
6. The boundary rule for an advisor: what it can say universally, what it should give as "ask your CA / local accountant", and the top mistakes owners make in India vs abroad.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>
