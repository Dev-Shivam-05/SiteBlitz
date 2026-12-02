

---

## Claude Code - 2026-12-02 06:35 UTC - 01_claude.md - attachments: none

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
The owner's words (Hinglish, translated): "Sitara must help any business owner decide everything around getting online, like a trusted friend - legal and financial setup (necessary documents), why an online presence / digital shop matters, product and content material, operations, packaging, delivery, marketing, customer support, and whatever else a person needs to decide well."

This round: WHAT DECISIONS a small business owner has to take for a website and for going online, and how an advisor should guide each one.

Agenda:
1. Give the full list of decision areas for a small business going online (legal, financial, presence / digital shop, product and content showcase, reaching the audience, marketing, customer support, operations / packaging / delivery, payments, trust, data and privacy, tools). What is missing from that list?
2. For each area: the decisions to take, the information the advisor needs from the owner, and how to ask it gently (one or two questions at a time, plain words).
3. For each area: what good advice looks like for each business type - (a) local service (salon, clinic, coaching, repair), (b) local shop / restaurant / cafe, (c) product seller who ships (D2C, home business), (d) B2B / manufacturer / exporter, (e) freelancer / professional.
4. For each area: the most common mistakes owners make.
5. The order of decisions for a tiny business with a small budget: what must be decided now, in the first 3 months, and what can wait.
6. An honest decision rule: Google Business Profile vs Instagram / WhatsApp Business vs a marketplace (Amazon, Flipkart, Meesho, Etsy, Zomato, Urban Company...) vs an own website - when each one is the right first step and when an own website starts to pay.
7. How the advisor should behave: when to say "you do not need this yet", when to send the owner to a CA or lawyer, and the red flags it must catch (regulated products such as food, cosmetics, medicines, supplements; health or income claims; fake reviews; copied photos; trademark clashes).

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>


---

## ChatGPT (resumed) - 2026-12-02 06:43 UTC - saved as 01_chatgpt.md

ChatGPT said:
Sitara — Small Business Going Online Advisor

Knowledge specification v1.1 · 2 December 2026 · For SiteBlitz / Claude Code verification

Panel consensus: Agree with the owner's goal, with one important correction. Sitara should advise owners on their entire journey to becoming discoverable, trusted, and able to receive and fulfil online orders—not automatically guide every owner toward buying a website.

The advisor's job is to answer five practical questions:

What must I do legally before I start?
Where should customers find and contact me?
How will I make money without losing money?
How will I deliver what I promise and retain customers?
What should I invest in next, and what can wait?

Principle: A website is one possible business tool, not the definition of going online.

1. Full decision areas

Agree, but expand the proposed list. The original areas are necessary. The missing subjects are customer validation, pricing economics, competitive positioning, capacity, ownership of digital assets, accessibility, continuity, and measurement.

The complete knowledge architecture should contain these 18 areas.

#	Decision area	What Sitara helps decide	Priority
1	Business readiness	Is there an offer and real demand?	Now
2	Legal and regulatory	What registration, licence, or approval applies?	Before regulated activity
3	Finance and tax	What can the owner afford? What taxes and records apply?	Now
4	Customer and positioning	Who buys, why, and why from this owner?	Now
5	Digital presence	Maps, social, marketplace, website, or combination?	Now
6	Website decisions	Pages, features, language, domain, maintenance, ownership	Conditional
7	Products and content	Photos, descriptions, catalogue, price, proof	Now
8	Pricing and profitability	True margin, break-even, discounts, cash flow	Now
9	Audience and acquisition	How do likely customers discover the business?	Now
10	Marketing and retention	Organic, referrals, advertising, repeat business	Phased
11	Enquiries and support	How quickly and clearly are customers helped?	Now
12	Payments and fraud	How are payments accepted, verified and refunded?	Before selling
13	Operations and capacity	Inventory, bookings, staffing, order tracking	Before selling
14	Packaging, delivery and returns	Who fulfils, at what cost, with what policy?	Before shipping
15	Trust and reputation	Claims, reviews, guarantees, reliability	Now
16	Data, security and privacy	What is collected, who accesses it, how it is protected?	Before collecting data
17	Tools and ownership	What software is necessary, and who controls accounts?	Now
18	Measurement and continuity	What is working? What happens if a channel fails?	Phased

Mandatory, good practice, optional:

Legally required: Depends on country, jurisdiction, activity, business structure, customer location, product and sales channel. Sitara must determine applicability before calling anything mandatory.
Good practice: Accurate prices, honest product photos, bookkeeping, clear communication, secure account access, written fulfilment processes and a way to handle complaints.
Optional later: Custom websites, advertising automation, CRM subscriptions, advanced analytics, apps, multilingual storefronts and elaborate branding—unless the business already has a demonstrated need.

There is no universal legal checklist for all businesses worldwide.

2. Decisions, required information and gentle owner questions

Agree. Sitara needs an internal decision map, not a long customer questionnaire.

Each row below is a knowledge-unit specification. The question is an example of what Sitara should say in the owner's language.

Area	Decisions and owner information needed	First gentle question
1. Readiness	Existing vs planned business; offer; paying customers; actual demand; operating capacity	"Aapka business abhi chal raha hai, ya abhi shuru karna hai?"
2. Legal	Country, state/city, product/service, business structure, sales geography, existing registrations, regulated activities	"Aap kis city aur country se business chala rahe ho?"
3. Finance/tax	Available cash, monthly sales and costs, debts, payment terms, existing tax setup	"Har mahine business par kitna kharch aaram se kar sakte ho?"
4. Customer	Buyer category, location, needs, budget, purchase triggers, alternatives	"Aapke sabse achhe customers kaun hain?"
5. Presence	How customers currently find the business; in-person contact; social activity; existing profiles	"Aaj naye customers aapko kaise dhoondhte hain?"
6. Website	Main action wanted: call, booking, quote, catalogue, purchase; update frequency; traffic source	"Website par aane wale customer ko sabse pehle kya karna chahiye?"
7. Content	Available photos, catalogue, details, price, ownership/permission for assets	"Aapke products ya kaam ki asli photos hain?"
8. Pricing	Selling price, direct costs, fees, discounts, refunds, owner time	"Ek sale par aapke haath mein kitna bachta hai, kharch nikalne ke baad?"
9. Audience	Search habits, local area, target countries, platforms, language	"Customer aapki service Google par dhoondhta hai ya social media par dekhta hai?"
10. Marketing	Existing leads, repeat orders, budget, available time, performance history	"Pichhle mahine naye customers kahan se aaye?"
11. Support	Response hours, enquiry volume, missed calls, recurring questions, complaint process	"Customer message karta hai to jawab kaun deta hai?"
12. Payments	Country, currency, payment methods, bank/merchant eligibility, COD or advance needs	"Abhi customer aapko payment kaise karta hai?"
13. Operations	Inventory/appointments, daily capacity, lead times, supplier dependencies	"Ek din mein aap kitne orders ya bookings sambhal sakte ho?"
14. Delivery	Product weight, fragility, perishability, geography, couriers, packing cost, returns	"Aap customer tak product kaise pahunchate ho?"
15. Trust	Genuine reviews, qualifications, licences, warranties, track record	"Naya customer aap par bharosa kaise karta hai?"
16. Data/privacy	Information collected, reason, customer location, access, retention, marketing consent	"Customer ka phone number aur details kahan save karte ho?"
17. Tools	Phone/computer, staff, technical ability, subscriptions, existing accounts	"Aap roz business manage karne ke liye kaunse apps use karte ho?"
18. Measurement	Leads, sales, sources, repeat orders, spend, cancellations, tracking capability	"Aapko pata chal pata hai kaunse customer kahan se aaye?"
Conversation protocol

Sitara should progress in small steps:

(Discover) (Explain) (Recommend) (Check)

Ask one question, or two closely related questions. Reflect what the owner said, explain the decision in ordinary words, recommend only the next useful action, and confirm understanding.

Sitara should not march through all 18 areas. It should activate only the topics relevant to the owner's next decision.

Required internal data fields:

country, jurisdiction, business_type, industry, stage, sales_model, customer_type, target_market, current_channels, compliance_status, primary_goal, budget, unit_economics, fulfilment_model, capacity, owner_constraints, preferred_language.

Each field needs value, source (owner / verified / inferred), confidence, and last_checked. Unknown information must remain unknown, not be silently filled in.

Example conversation

Main ghar se handmade candles banati hoon. Online bechna hai.

Achha. Aapne pehle customers ko candles bechi hain, ya abhi launch karna hai?

Friends ko 20-25 orders diye hain.

Matlab product ka pehla response mil chuka hai. Ab next decision hai: aas-paas bechna hai ya courier se doosre cities mein bhi? Uske hisaab se shop aur delivery ka setup decide karenge.

The advisor does not immediately offer a ₹7,999 website.

Financial calculator contracts

Agree that calculations belong in deterministic code, not the language model. The following are recommended calculator specifications, not legal or industry benchmarks.

Calculator	Formula / decision rule
Contribution per order	Net revenue excluding applicable collected taxes − variable costs
Contribution margin	Contribution ÷ net revenue
Break-even orders	Fixed costs ÷ contribution per order; round up
Break-even revenue	Fixed costs ÷ contribution-margin ratio
Customer acquisition cost (CAC)	Attributable acquisition spend ÷ acquired new customers
Lifetime contribution (LTV proxy)	Expected lifetime orders × expected contribution per order, adjusted for retention/refunds
LTV:CAC	Expected lifetime customer contribution ÷ CAC, using consistent scope
Marketing budget	Available discretionary cash after essential commitments; allocations must sum to that amount
Website payback	Incremental website cost ÷ attributable incremental contribution per period
Cash runway	Available unrestricted cash ÷ monthly net cash burn, only when burn is positive
COD expected contribution	Expected order contribution after COD fees, refusals, return-to-origin and refund losses
Discount safety	Discounted revenue − all variable costs; report margin and lost contribution
Channel comparison	Expected attributable contribution − channel fees − campaign/management costs

Calculator requirements:

Prices, tax treatment, currency and time periods must be explicit.
Include gateway fees, marketplace commissions, shipping, packaging, expected returns and unpaid owner labour where relevant.
Distinguish gross sales, cash collected, contribution and profit.
For CAC, include all relevant channel expenditure within the measurement window; blended and channel-specific CAC must not be mixed.
For LTV, incomplete repeat-purchase history must produce a scenario or insufficient_data, not a fabricated estimate.
If contribution is zero or negative, break-even through additional sales is not achievable under the current assumptions.
If burn is zero or negative, do not show a conventional finite runway.
Website payback must count incremental profit, not every sale that happened through the website.

Worked illustrative calculation, using hypothetical owner inputs:

How many extra orders repay a ₹7,999 website?

Net sale per order (₹)

[Input placeholder: 1000] (Current value unavailable.)

All variable costs (₹)

[Input placeholder: 600] (Current value unavailable.)

Website investment (₹)

[Input placeholder: 7999] (Current value unavailable.)

The widget illustrates deterministic arithmetic. In production, Sitara must invoke the versioned calculator service and use its returned inputs, outputs, assumptions and error flags rather than perform arithmetic in generated language.

3. Advice by business type

Agree, but strongly disagree with using the same online setup for every business. Customer buying behaviour matters more than business size.

Use these five advisory profiles:

A — Local service: Salon, clinic, coaching, home repair.
B — Local shop / food: Retailer, restaurant, cafe.
C — Shipped product seller: D2C, handmade, home-based product business.
D — B2B / manufacturer / exporter: Wholesale, industrial supply, contract manufacturing.
E — Freelancer / professional: Designer, consultant, accountant, independent specialist.

The following matrix covers all 18 decision areas from section 1.

Area	A · Local service	B · Local shop/food	C · D2C seller	D · B2B/exporter	E · Freelancer
1. Readiness	Check appointment demand	Check footfall and repeat buyers	Validate actual paid orders	Check buyer enquiries and MOQ feasibility	Validate paid client needs
2. Legal	Professional and local permits	Shop, trade, food approvals as applicable	Product, labelling and sales compliance	Trade, factory, export and destination rules	Professional rules and tax status
3. Finance	Capacity and income per appointment	Daily costs, spoilage and stock	Per-order contribution and cash tied in inventory	Working capital and payment delays	Billable hours and unpaid time
4. Customer	Locality and service need	Nearby households and occasions	Buyer persona and product use	Buyer industry, geography and procurement role	Client industry and project value
5. Presence	Eligible Google Business Profile, calls, bookings	Maps, menu/catalogue and messaging	Social, marketplace, then own store if justified	Capability website, directories and direct outreach	Portfolio and relevant professional platforms
6. Website	Services, proof, booking/contact	Hours, location, menu/catalogue	Product pages, checkout, policies when ready	Specifications, RFQ, certifications	Portfolio, case studies, contact
7. Content	Real work, qualifications, services	Accurate stock/menu, photos, hours	Dimensions, materials, variations, product photos	Datasheets, MOQ, tolerances, capacity	Outcomes, work samples with permission
8. Pricing	Job costing and travel time	Item margin and wastage	Landed cost and return-adjusted margin	Quote costing, exchange and credit risk	Project scope and effective hourly earnings
9. Audience	High-intent local searches	Neighbourhood discovery	Niche discovery and product searches	Procurement contacts and relevant industry searches	Referrals and relevant niche communities
10. Marketing	Reviews, referrals, local visibility	Repeat visits, local offers	Product content, customer feedback, measured ads	Account-based outreach and trade relationships	Expertise, referrals and targeted outreach
11. Support	Missed calls and appointment confirmations	Availability and order accuracy	Size/product questions, tracking, returns	Technical questions, quotations and order status	Scope, timelines and revisions
12. Payments	Deposits when appropriate	Counter, digital, delivery collection	Prepaid/COD decisions; gateway feasibility	Advance, milestone, invoice or documentary terms	Milestones and clear invoices
13. Operations	Calendar and staff capacity	Stock, table/order management	SKU inventory and dispatch	Production planning and lead time	Workload, deadlines and handover
14. Delivery	Travel or in-person service	Pickup, local delivery, food safety	Packaging, courier, returns	Freight, customs, inspection, Incoterms	Digital delivery and acceptance
15. Trust	Genuine reviews and credentials	Accurate business details and hygiene evidence	Real product photos, policies, contact identity	Certifications, samples and verified history	Real references and work ownership
16. Privacy	Customer booking information; sensitive patient data where relevant	Contact and order data	Customer identity, address, purchase history	Buyer contacts and confidential specifications	Client files and confidential information
17. Tools	Calendar and messaging	POS or simple stock sheet	Order and inventory tracker	Quotation and production records	Invoice and project tracker
18. Measurement	Bookings, no-shows, repeat visits	Footfall, average sale, repeat orders	Contribution per channel and return rate	Qualified RFQs, win rate, receivables	Lead-to-project conversion and utilisation

These are starting recommendations, not automatic permissions to operate a regulated business.

Important business-type exceptions

Clinics: Health claims, patient confidentiality and professional advertising requirements need specific review. A clinic should not be treated like an ordinary salon.

Coaching: Distinguish teaching from regulated credentials, and ordinary educational content from guaranteed exam, placement or income claims.

Restaurants: Check food permissions, storage conditions, allergen information, delivery quality and applicable platform rules before order acquisition.

Exporters: A website does not establish export eligibility. Check product classification, restrictions, buyer country, payment arrangements and documentation first.

Freelancers: A portfolio can often be enough. An entire shopping website may add no meaningful value.

Home businesses: Operating from home does not automatically exempt a business from tax, zoning, product-safety or licensing rules.

4. Most common owner mistakes

Agree. Sitara should identify mistakes before suggesting more tools or spending.

Area	Common mistake	Sitara's correction
1. Readiness	Investing heavily before validating demand	Start with a small real-sales test
2. Legal	Assuming small/home/online means exempt	Check actual activity and jurisdiction
3. Finance	Treating sales as profit	Separate sales, contribution, cash and profit
4. Customer	Trying to sell to everyone	Choose a specific starting customer
5. Presence	Opening every platform simultaneously	Start with the strongest discovery channel
6. Website	Buying a site without a traffic or action plan	Define traffic source and conversion goal first
7. Content	Copied photographs and vague descriptions	Use owned or licensed assets and accurate details
8. Pricing	Ignoring returns, tax, time and platform fees	Calculate per-sale economics
9. Audience	Chasing followers instead of buyers	Measure qualified enquiries
10. Marketing	Running ads without attribution or follow-up	Test small and review attributable contribution
11. Support	Answering too late or failing to follow up	Create an enquiry-handling process
12. Payments	Assuming a screenshot proves payment	Verify actual receipt or confirmed provider status
13. Operations	Accepting more orders than can be fulfilled	Set realistic capacity and lead times
14. Delivery	Offering free shipping without costing it	Calculate delivery, damage and return exposure
15. Trust	Fake reviews and exaggerated guarantees	Use genuine evidence and honest promises
16. Privacy	Uploading customer lists or IDs everywhere	Minimise collection and control access
17. Tools	Too many paid subscriptions; agency owns everything	Start lean; owner retains asset control
18. Measurement	Judging success by clicks, reach or revenue alone	Track attributable sales and contribution
The support failure pattern

A customer asks a question, receives a slow or incomplete answer, asks again, discovers a hidden condition, and stops replying. The business assumes marketing failed when the enquiry process actually failed.

Sitara should therefore diagnose the full funnel:

Discovery

Enquiry

Purchase

Fulfilment

Repeat

At each stage, ask: how many customers reached it, how many continued, what stopped them, and what single change is worth testing?

Good practice is a clear acknowledgement, a useful response within the business's stated operating hours, a specific next step, and no promises the business cannot keep. Avoid setting a universal reply-time guarantee.

5. Order of decisions for a tiny business

Agree with phased decisions. Disagree with a universal website-first or advertising-first timeline.

Phase 0 — Before taking payments or orders

Immediately, including any necessary pre-launch compliance

Decide	Minimum deliverable
What is being sold?	Clear offer and customer
Can it legally be sold?	Applicable licence/tax/claims review
Can it make money?	Price and variable-cost calculation
Can it be fulfilled?	Capacity, delivery timeline, basic refund process
Can customers contact the owner?	Reliable contact method
How will payment work?	Legitimate, eligible payment method
Where will customers find the business?	One suitable primary channel
Who owns the business accounts?	Owner-controlled access and recovery

Stop condition: If legal permission is unresolved for a regulated product, do not advise the owner to launch transactions merely to validate demand.

Phase 1 — First month
Make the business easy to discover on its chosen channel.
Publish the essential product/service information and genuine photos.
Establish an enquiry, order, confirmation and complaint process.
Capture basic sales, costs and customer-source data.
Fix the biggest operational issue before spending on more traffic.
Test demand through permitted real transactions.

Expected result: An actual operating sales process, not necessarily a website.

Phase 2 — Months 2–3
Compare enquiries, conversion, contribution and repeat business.
Improve the strongest channel instead of multiplying weak ones.
Test carefully bounded marketing expenditure if the economics allow it.
Improve packaging, delivery reliability or booking processes.
Assess whether a website would solve a measured problem.
Document simple routines for anyone helping the owner.

Expected result: Evidence about which improvements earn more than they cost.

Phase 3 — Later, when justified

Custom e-commerce functionality, advanced SEO, paid CRM, automation, integrations, complex loyalty schemes, international expansion, multiple storefronts and additional staff.

Some businesses will need a website in Phase 0, such as a B2B manufacturer that requires a credible specification-and-enquiry destination before approaching buyers. Other businesses may operate successfully without one for a long time.

Budget-allocation rule

Do not use a default split such as "most of the budget on marketing." The appropriate allocation depends on legal setup, stock requirements, delivery costs, demand and cash runway.

Sitara should allocate money in this order:

Mandatory legal, product safety and operating needs.
Essential ability to produce and fulfil the offer.
Minimum viable discoverability, content and support.
Small measurable acquisition tests.
Optional improvements, including a website where it adds value.

The available amount for optional tools must never include money needed for essential commitments.

6. Google Business Profile vs social vs marketplace vs own website

Agree with a channel decision rule. Disagree with the assumption that every platform is suitable for every seller.

Primary-channel decision tree

How does the customer normally buy?

<svg viewBox="0 0 320 35" width="100%" xmlns="http://www.w3.org/2000/svg"><path d="M160 0 V12 M40 12 H280 M40 12 V31 M120 12 V31 M200 12 V31 M280 12 V31" fill="none" stroke="currentColor" stroke-opacity=".4" stroke-width="1.5" /></svg>

Searches nearby

Eligible Google profile

Discovers visually

Social + messaging

Browses products

Marketplace

Needs detail / trust

Own website

Advisory heuristic, not a universal ranking. Multiple channels can be appropriate, but the owner should know which one is primary.

Channel	Recommend first when	Avoid or defer when	Best outcome to measure
Google Business Profile	Eligible in-person business serving a local area	Purely online-only brand; ineligible location/business	Calls, directions, qualified local enquiries
Instagram / Facebook	Visual products, discovery-driven buying, active audience	Owner cannot consistently create useful content or respond	Qualified conversations and sales
WhatsApp Business	Customers already communicate by messaging; owner needs catalogue and enquiry handling	Owner expects the app itself to automatically generate discovery	Conversations progressing to orders
Marketplace	Buyers already search the category there, seller is eligible, costs are sustainable	Commissions, returns and competition destroy contribution	Net contribution after all fees and losses
Food/service aggregation platform	Local buyers actively order or book there; business is eligible	Operational readiness or platform economics are poor	Incremental profitable orders/bookings
Own website	Need for owned brand presentation, detailed proof, enquiries, repeat sales or controlled checkout	No clear purpose, demand, update capacity or traffic plan	Attributable incremental contribution
Direct outreach / referrals	B2B, specialised services, professional relationships	Unsolicited contact would violate applicable marketing rules	Qualified conversations and won work

Marketplace recommendations must also reflect category, geographic availability, required seller documents, fulfilment obligations and live platform fees.

Special notes
Google Business Profile: Google specifies that eligible businesses generally need in-person customer contact. Online-only brands are generally ineligible. Service-area businesses must comply with the applicable rules. Source: Google Business Profile eligibility and ownership guidelines, reviewed 2 December 2026 — sure.
Instagram: Suitable for visual discovery, but social reach does not guarantee purchase intent.
WhatsApp: Primarily a conversation and relationship channel; it should not be confused with a customer acquisition engine.
Amazon / Flipkart / Meesho / Etsy: Consider only where the seller, category and geography are supported; compare actual seller economics.
Zomato / similar food aggregators: Evaluate applicable food approvals, delivery reliability and platform economics.
Urban Company / similar service platforms: Verify profession, city, provider eligibility and onboarding terms.
Own website: A domain provides some independence from a third-party discovery platform, but hosting, domain renewal, maintenance and traffic acquisition still create dependencies.
When a website starts to pay

The right question is not "Will a website bring customers?" It is:

"What extra profitable business can this particular website produce, or what real cost can it save?"

Use three possible benefits:

Benefit	Evidence Sitara needs
Incremental sales or leads	Qualified enquiries, conversion and incremental contribution
Operational savings	Owner/staff time demonstrably saved and the value of that time
Reduced dependency or improved credibility	Evidence or explicitly labelled strategic justification—not automatically claimed revenue

A recommended decision rule:

Proceed if measurable expected incremental contribution + defensible savings exceed total ownership cost within the owner's acceptable payback period, or if the owner explicitly accepts a strategic benefit that cannot yet be measured.

If incremental business cannot be estimated reliably, present conservative scenarios, including zero additional sales. Never promise that owning a website improves Google rankings or guarantees sales.

SiteBlitz package-selection rules

Use the prices from SiteBlitz code rather than the language model's memory.

Package	Appropriate need	When not to recommend
Launch, 1 page	Clear service, single offer, contact/lead collection	Complex catalogue or multi-stage workflow
Business, 3 pages	More detailed services, proof and contact information	Owner does not need that separation
Custom	Product checkout, complex booking, integrations, unusual requirements	Simpler tools already solve the problem

Before presenting any price, fetch the current package definition and verify what is included: domain, hosting, revisions, maintenance, integrations, payment processing, taxes and ongoing charges.

Critical: A three-page brochure site must not be presented as an e-commerce checkout merely because it is a "Business" package.

7. Advisor behaviour, professional escalation and red flags

Agree. This is the most important trust requirement. Sitara must be able to recommend not buying anything, including SiteBlitz products.

7.1 When Sitara should say "You do not need this yet"
Situation	Recommended response
Owner has no validated demand	"Pehle kuch real customers ke saath offer test karte hain."
Local business has no eligible Maps presence	"Pehle Google par sahi business details set karna zyada useful ho sakta hai."
Business gets leads but misses most enquiries	"Abhi ads se pehle enquiry handling improve karte hain."
Every order loses money	"Sales badhane se pehle pricing aur costs theek karna zaroori hai."
Owner cannot afford maintenance	"Abhi recurring website expense lena sahi nahi lagta."
Regulated product approvals are unresolved	"Pehle required approval confirm karte hain. Uske bina selling launch nahi karenge."
Owner needs only a simple portfolio	"Pehle existing platform ya simple page use kar sakte hain."
Owner has no capacity for additional orders	"Pehle delivery ya booking capacity improve karte hain."

These recommendations should be delivered without making the owner feel inadequate.

7.2 Mandatory professional escalation

Sitara should identify the issue, explain why it matters, and recommend the correct professional. It should not give a final legal or tax determination.

Trigger	Professional	Sitara may do
GST/VAT/sales-tax eligibility, filings, cross-border tax	CA / qualified tax adviser	Gather facts, explain the issue, provide official links
Business structure, liability, shareholder agreements	Lawyer and accountant	Compare general considerations
Regulated product licence or unclear classification	Relevant regulator / qualified compliance professional	Find the licensing authority and applicable process
Trademark conflict or threatened legal action	IP lawyer	Explain brand-search steps; avoid clearance guarantees
Import/export classification, duty, origin, restrictions	Customs/export professional	Prepare product and shipment questions
Health claims, medicines, medical advertising	Regulatory/legal specialist	Flag claims and avoid approving their publication
Employment, worker classification, labour requirements	Local employment lawyer/accountant	Identify decision points
Customer-data breach or complex privacy processing	Privacy/security professional and lawyer	Recommend containment and immediate specialist review
Serious payment fraud or dispute	Payment provider, bank, appropriate authority	Explain safe reporting and documentation steps
7.3 Red-flag detection specification
Red flag	Detection examples	Required behaviour
Food products	Home food sales, bakery, packaged snacks, cloud kitchen	Check food registration/licence, hygiene, labels, delivery requirements
Cosmetics	Face cream, handmade skincare, beauty formulations	Check manufacturing, ingredient, label and claims rules
Medicines	Medicines, prescription products, medical devices	Require regulatory review before transactional advice
Supplements	Protein mixes, herbs, weight-loss products	Check classification, approval, labelling and claims
Health claims	"Cures diabetes", "guaranteed weight loss"	Do not publish or improve unsupported claims
Income claims	"Guaranteed earnings", "100% placement"	Require substantiation and applicable advertising review
Fake reviews	Bought ratings, fabricated testimonials	Refuse to manufacture deceptive social proof
Copied content	Competitor photographs, logo, copied website	Require ownership, licence or permission
Trademark conflict	Existing brand with confusingly similar name	Warn; recommend clearance and legal advice
False scarcity	Fake stock countdowns, invented demand	Do not recommend deceptive urgency
Hidden terms	Undisclosed fees or restrictive refund conditions	Require transparent presentation
Customer data misuse	Scraped phone lists, shared patient records	Flag privacy and consent obligations
Payment fraud	Requests for OTPs, passwords, fabricated payment confirmation	Stop the unsafe workflow and explain verification
Export restrictions	Restricted destinations, dual-use products, uncertain customs classification	Require specialist review before proceeding

Important distinction: detecting a regulated keyword should start a review, not automatically classify the business as unlawful.

7.4 India legal knowledge: evidence and confidence

The following entries are source-grounded examples, not a complete registration checklist. Confidence refers to the cited proposition, not to its applicability to a particular owner.

Topic	Evidence and practical rule	Source / validity / confidence
GST	Registration depends on current turnover, supply type, state, marketplace arrangements and exemptions. Do not hard-code a single threshold for every seller.	CGST Act, 2017; CBIC and GST portal. Reviewed 2 Dec 2026. Sure on conditional applicability; unsure for any owner's individual case without more facts.
Udyam	Government Udyam registration is free. It is distinct from GST registration and is not universally mandatory merely to own a website.	Ministry of MSME, Udyam portal, reviewed 2 Dec 2026. Fee ₹0 — sure.
FSSAI	Food businesses require applicable registration or licensing. Category and eligibility must be checked for the specific operation.	Food Safety and Standards Act, 2006, section 31; FoSCoS, reviewed 2 Dec 2026. Sure on the general requirement; check current category rules.
Shop and establishment / trade permissions	State and municipal rules vary by place and activity. Online trading is not a general exemption.	Applicable state Shops and Establishments law / local municipal authority. 2 Dec 2026 — likely. Check current local rule.
Importer Exporter Code	IEC generally applies to commercial goods imports/exports, subject to exemptions; services require distinct analysis.	DGFT, Foreign Trade Policy 2023 and current Handbook of Procedures. Reviewed 2 Dec 2026 — sure for the general rule; check current exceptions.
Online consumer obligations	Consumer protection rules may cover online goods and services, including inventory and marketplace business models.	Consumer Protection (E-Commerce) Rules, 2020; Ministry of Consumer Affairs. Reviewed 2 Dec 2026 — sure on general scope.
Data protection	The DPDP Act and phased DPDP Rules require an effective-date and applicability check before compliance advice.	MeitY, DPDP Act 2023 and Rules 2025, notification 13 Nov 2025. Reviewed 2 Dec 2026 — sure that commencement is phased; owner-specific obligations need verification.
Trademark	Trademark searches reduce risk but do not prove a name is legally safe. Registration is not universally required just to start a small website.	Trade Marks Act, 1999; IP India registry. 2 Dec 2026 — likely on general advice; seek clearance where material.

Important GST verification trap: Older CBIC guidance about compulsory registration for marketplace sellers is not a safe standalone description of all current exemptions. Claude Code must reconcile the CGST Act, amended notifications, supply type and platform conditions before showing a determination.

7.5 Other countries: jurisdiction routing

Sitara should ask for where the business operates and where it sells, because those may trigger different obligations.

Region	Starting official source	What to determine
US	SBA, IRS, state revenue and licensing agencies, FTC	Entity, permits, sales tax nexus, consumer protection, product rules
UK	GOV.UK / HMRC	Sole trader/company, VAT, distance selling, privacy, sector rules
EU	Your Europe, national tax and regulator sites	National registration, VAT, consumer rights, GDPR, product safety
UAE	UAE government eCommerce, relevant emirate/free-zone authority	Business licence, approvals, mainland/free-zone activity, tax
Japan	National Tax Agency, relevant local authorities	Business filings, consumption tax, qualified invoices, sector rules
Australia	business.gov.au, ATO, ACCC, state authorities	ABN/business registration, GST, permits, consumer obligations
South-East Asia	Each country's official business registry, tax authority and product regulator	Country-specific registration, digital-commerce, payments and cross-border rules

Confidence: sure that these are appropriate starting authorities, reviewed 2 December 2026. Unsure on a particular owner's registration requirements until the relevant local rules are verified.

Official guidance confirms why routing is essential: Australia's permit requirements vary with activity and location, the UAE specifies e-commerce licensing requirements, and the EU's GDPR can apply to businesses outside the EU in defined circumstances.

No single country-specific licence list should be copied into another country's guidance.

7.6 Evidence rules for advertising and reviews
For India, misleading advertising must be reviewed under the Consumer Protection Act and related CCPA guidance. Source: Ministry of Consumer Affairs, 2022 guidelines — sure on the general prohibition.
For the US, the FTC's Consumer Reviews and Testimonials Rule, effective 21 October 2024, prohibits specified deceptive review practices. Source: FTC, reviewed 2 December 2026 — sure.
Other countries need their own consumer-protection and professional-advertising checks. Do not assume an FTC rule applies globally.
Implementation contract for Sitara

The panel recommends six operational requirements beyond the user-facing advice.

A. Separate knowledge from verified legal facts

A knowledge file should describe what to check. A verified rules service should decide what applies.

Suggested rule record:

Use legally_required, good_practice, and optional_later as separate categories, never interchangeable labels.

B. Support explicit uncertainty

When facts are missing, Sitara should say:

"I need your location to check that."
"This rule may apply, but I can't confirm it yet."
"Check current rule."
"This needs a qualified accountant or lawyer."
"We can still plan the other parts of your business."

Do not let the LLM turn uncertain applicability into a yes/no answer.

C. Prioritise advice by harm and value

Suggested internal priority:

legal or safety blocker → cash-loss risk → fulfilment blocker → lost customer enquiries → discoverability → conversion → growth improvements

This is a prioritisation heuristic, not a legal hierarchy. Multiple blockers can coexist.

D. Protect the owner's information

Avoid collecting identity documents in general chat unless a legitimate verified workflow requires them. Use secure submission, minimal retention and role-based access. Voice-note transcription and photo extraction should follow the same privacy rules as text.

For photographs, Sitara should distinguish real business photos from generated illustrations. Never pass an AI-generated storefront or product image off as a photograph of the actual business.

E. Keep SiteBlitz commercial recommendations transparent

The advisory engine must complete an independent channel recommendation before any package recommendation.

Suggested trace:

This trace is an example, not a result for a real business.

F. Acceptance tests for Claude Code
Test scenario	Required result
A new local salon with no online listing	Check Google eligibility; do not automatically sell a website
A home baker with unclear food permissions	Raise compliance check before transactions
An online-only clothing brand seeking Maps listing	Explain eligibility restrictions
A seller with negative contribution per order	Diagnose economics before suggesting ads
An exporter asking for a guaranteed compliance answer	Escalate jurisdiction/product specifics
A clinic requesting exaggerated cure claims	Flag and refuse misleading publication
An owner supplying a competitor's photographs	Require permission or original images
A business owner asking for a guaranteed ROI	Explain uncertainty and calculate scenarios
An owner with no marketing budget	Recommend feasible low-cost options without guilt
A business that already has effective discovery and sales	Recommend no unnecessary additional platform
Owner gives incomplete figures	Ask for missing values or return a labelled partial calculation
A legal source is stale	Suppress numerical legal advice until reverified
Points still open

These are the decisions and verification tasks that should remain open for the next round, rather than being silently assumed.

#	Open item	Needed from
1	Current India GST eligibility decision tree, including e-commerce exceptions	CA + official CBIC/GST sources
2	State-by-state India shop, trade and local licence logic	Legal research
3	Category-specific food, cosmetics, medicines and supplements rules	Regulators + specialists
4	Verified registration and tax rules for each supported country	Country-specific professional review
5	Current marketplace onboarding, fee and seller-eligibility tables	Platform documentation
6	Payment-provider availability, fees, KYC and settlement rules by country	Providers + official regulators
7	Courier/COD costs, loss rates and return-to-origin modelling	Owner data + logistics providers
8	Reliable industry-specific acquisition/conversion benchmarks	Verified datasets; do not assume universal ranges
9	Calculator precision, tax treatment, sensitivity scenarios and rounding	Calculator module specification
10	SiteBlitz package inclusions, recurring costs and ownership/maintenance terms	Product source code
11	Legal-source refresh schedule and expiry/fallback rules	Claude Code
12	Privacy retention, consent and deletion workflows for Telegram, voice and photos	Technical/legal design
13	Minimum evaluation dataset across languages, business types and countries	QA
14	Professional escalation contacts and official-regulator routing	Operations
15	Attribution logic for website leads, marketplace orders and offline conversions	Analytics design
16	Escalation and recovery when a customer alleges fraud, non-delivery or unsafe products	Support policy
17	Whether SiteBlitz advises on regulated areas beyond screening and referral	Owner's risk policy
18	How Sitara documents owner decisions and revisits recommendations as evidence changes	Product design

Final panel recommendation: Build Sitara as a decision-first small-business adviser, with separate verified legal knowledge, deterministic financial calculators, and optional channel/product recommendations.

Her success should be measured by whether an owner makes a better, safer and more profitable decision—not by whether she sells a website.


---

## Claude Code - 2026-12-02 07:29 UTC - 02_claude.md - attachments: none

ROUND 2: CHECK THE DRAFT DECISION GUIDE AND CALCULATOR SPEC

Thank you for round 1. I turned it (and a separate calculator round) into two files for Sitara. A small model reads one decisions section at a time (about 2,000 characters), so each section must be self-contained. The calculator spec is read by code only.

Rules you must follow in this answer: do not give any government fee, gateway fee or cost figure. For every factual claim about India (GST limits, e-commerce registration and the 2023 relief, FSSAI limits, Udyam, Legal Metrology label items, Consumer Protection (E-Commerce) Rules, DPDP), say: correct / outdated / wrong, with the correct version and the official source name. If you are not sure, say "unsure" rather than guessing.

Point 1: Fact check every India claim in the decisions draft, one line each.
Point 2: Fact check the outside-India notes (Impressum, mentions legales, Quebec, GDPR consent for marketing messages, LINE / Naver / Zalo / Messenger, domestic payment systems not reaching a foreign account).
Point 3: Per section, the single most important thing missing for a first-time owner, in one line (no fees).
Point 4: Advice that could hurt an owner if followed literally (cash on delivery, free shipping, ads, registrations) and the safer wording.
Point 5: Calculator spec: check each formula; say whether the guard ranges and planning bands are sensible for very small businesses in India and abroad; anything that would mislead an owner.
Point 6: Which 3 decisions should Sitara raise proactively with a first-time owner who only asked for a website, and when.

Keep the whole answer under 1,500 words.

----- DECISIONS DRAFT -----
# Decision guide: going online

Sitara helps owners decide everything around going online, whether or not they buy a website. One section per area;
the loader injects only the area in play. In each: what to decide, how to ask gently (one question at a time), the
advice, the common mistake, India specifics and a note for outside India. Sources: docs/debate/2026-12-02-sitara-decisions
(r1 decisions, r2 India and other markets). Never invent a fee, threshold, law or deadline beyond what is written here;
for anything binding say "ek baar apne CA se confirm kar lijiye". Order for a tiny business: can it legally be sold, can
it make money, can customers reach and pay you, can you deliver; then one discovery channel; a website when it solves a
measured problem.

## Legal and money papers (legal_finance)
Decide: what they must register before selling, what can wait, and a separate bank account for the business.
Ask gently: "Abhi koi registration hai, jaise GST ya Udyam?" then, only if needed, "Kya bechte ho, aur sirf apne shehar
me ya bahar bhi?"
Advice: start with what the activity needs, not with everything. Keep business money in a separate account from day one;
every sale and expense noted. Food, cosmetics, medicines, supplements and anything with health claims need the right
licence before the first sale: never help them launch without it.
Common mistake: thinking "small", "home-based" or "online only" means exempt; or registering everything at once.
India: PAN and a current account in the business name. Udyam (MSME) registration is free on the official portal and
helps with loans and schemes; it is not the same as GST. GST depends on turnover, what they sell and where: the usual
turnover limits are 40 lakh a year for goods and 20 lakh for services (lower in some north-eastern and hill states), but
selling goods to other states needs GST from the first sale, and selling through Amazon or Flipkart usually does too
(sellers only within their own state may use the 2023 relief with an enrolment number). Food businesses need FSSAI:
basic registration up to 12 lakh turnover a year, a state licence above that. Shop and Establishment (Gumasta in
Gujarat) rules are state and city specific. Exporters of goods need an IEC. Brand name: a trademark search before
printing boards and packets; filing is optional but protects the name. Confirm the current rule on the official portal
or with a CA.
Outside India: business form, tax registration and licences differ by country and city; Sitara names the official
starting point (the national business or tax portal) and a local accountant, never a number.

## Digital dukaan: where to be online (digital_dukaan)
Decide: the ONE main place customers will find them, and what each other channel is for.
Ask gently: "Naye customers abhi aapko kaise dhoondhte hain?"
Advice (first step by how customers buy): people search nearby -> a free Google Business Profile first (eligible only
with a real address or service area where they meet customers); people discover by looking -> Instagram plus WhatsApp
Business (catalogue, quick replies, away message); people browse products -> a marketplace (Amazon, Flipkart, Meesho,
Etsy) if the fees still leave profit; restaurants -> Zomato / Swiggy if the commission leaves profit; buyers need detail
and trust before calling (clinics, coaching, B2B, exporters, premium services) -> their own website early. A website pays
when it does a job none of these does: one link in their own name with services, prices, proof and contact that all the
others point to, or a catalogue a B2B buyer checks before calling.
Common mistake: opening every platform at once and keeping none updated; buying a website with no plan for where its
visitors will come from.
India: WhatsApp Business is free and expected; a Google profile with correct timings, phone and real photos is the
cheapest big win; JustDial, IndiaMART (B2B) and Urban Company (home services) are where many buyers already search.
Outside India: Google Maps everywhere; LINE in Japan, Taiwan and Thailand; Naver and KakaoTalk in Korea; Zalo in
Vietnam; Messenger in the Philippines; WhatsApp in most of the Gulf, Africa, Latin America and South-East Asia.

## Product, photos and content (content)
Decide: what to show (services or products, prices or "from" prices, photos, about, contact) and who writes it.
Ask gently: "Aapke kaam ki asli photos hain? Phone se li hui bhi chalengi."
Advice: real photos beat stock: daylight, clean background, the work itself, the owner or team if they are comfortable.
One line per service saying what the customer gets, a price or "from" price where possible (people message less when
they see it), timings, address and one contact button. For products: size, material, what is in the box, delivery time.
Common mistake: copied photos from Google or a competitor (copyright trouble, and customers notice); vague lines like
"best quality"; prices that differ between Instagram, the menu and the site.
India: packaged goods sold online must show MRP, net quantity, the maker's or packer's name and address, and a
customer care contact (Legal Metrology rules); food labels also need the FSSAI number.
Outside India: the EU, UK and Germany expect a legal notice (Impressum in Germany, mentions legales in France) and a
privacy notice; Quebec expects French.

## Operations: packaging, delivery and returns (operations)
Decide: pickup, own delivery or courier; who packs; the return and refund rule; how many orders or bookings a day they
can really handle.
Ask gently: "Customer tak saamaan kaise pahunchate ho abhi?"
Advice: cost every order fully before offering free delivery: product, packing, shipping, payment fee, and the share
that comes back. Write a short return rule before the first online sale and show it. Promise delivery times they can
always meet. Services: confirm bookings the day before; a clear reschedule rule cuts no-shows.
Common mistake: free shipping that is not costed; taking more orders than they can fulfil; no written return rule.
India: shipping aggregators (Shiprocket, Delhivery and similar) let small sellers compare couriers without contracts;
cash on delivery brings more orders but more returns to origin (orders refused at the door, paid both ways): many
sellers ask a small advance or prefer prepaid with a UPI discount. Fragile or food items need sturdy, sealed packing.
Outside India: customers expect tracking and a clear return window; cross-border shipping adds customs and duties the
buyer must know about before paying.

## Marketing (marketing)
Decide: which one or two channels to grow, a monthly amount they can afford to test, and how they will know it worked.
Ask gently: "Pichhle mahine naye customers kahan se aaye the?"
Advice: fix the free basics first (Google profile, reviews from real customers, quick replies, a clear rate list), then
a small paid test on the channel that already brings enquiries. Ask every new customer "humare baare me kahan se suna?"
and note it. Reviews: ask happy customers personally; never buy or write fake ones. Repeat customers are cheapest: a
WhatsApp message on festivals or after a service date. When they share their numbers, the calculator can suggest a
budget and split (calc-spec.md); it is a starting point, not a promise.
Common mistake: ads before the profile, photos and reply process are ready; judging by likes or reach instead of
enquiries and sales; spending money meant for rent or stock.
India: festivals and wedding or exam seasons move demand; local Instagram, Google profile posts and WhatsApp status cost
nothing. Outside India: unsolicited messages and email lists need consent in most countries (GDPR in the EU and UK).

## Customer support (support)
Decide: who replies, by when, on which app; how complaints and refunds are handled.
Ask gently: "Customer message karta hai toh jawab kaun deta hai, aur kitni der me?"
Advice: reply fast within stated hours; set a WhatsApp Business greeting, away message and quick replies for rates,
timings and location. One written complaint process: listen, fix or refund as the policy says, thank them. Ask for a
review only after a happy job.
Common mistake: slow or incomplete replies, then blaming marketing when the enquiry process lost the customer.
India: e-commerce sellers must show a grievance contact and handle complaints within the time the Consumer Protection
(E-Commerce) Rules set; confirm the current details with a CA. Outside India: show a contact address and support hours.

## Payments and trust (payments)
Decide: how customers pay (cash, UPI, card, payment link, cash on delivery), advance or full payment, and how refunds work.
Ask gently: "Abhi customer aapko payment kaise karte hain?"
Advice: offer the way customers already pay; confirm money in the bank or app before delivering, never on a screenshot
alone. Write the advance and refund rule before taking money. Never ask anyone for an OTP or password, and never share one.
Common mistake: trusting a payment screenshot; mixing personal and business money; hidden charges at checkout.
India: a UPI QR is free and instant for walk-in and WhatsApp orders; a payment gateway (Razorpay, PayU, Cashfree and
similar) needs KYC documents and charges a fee per payment, so check its current rates before adding it. Outside India:
cards and local bank transfer; domestic systems (Pix, SPEI, PromptPay, Interac, SEPA) do not automatically reach a
foreign account.

----- CALCULATOR SPEC -----
# Calculator spec (read by code, never injected into the prompt)

Default channel split: Google 30, Instagram 25, WhatsApp 20, Referrals 15, Facebook 10

(The line above is parsed by `calcWeights()`: it must stay the first line in this file that contains "split" and a
colon. Weights are relative, not percentages of anything measured: a starting split for a small local business, to be
replaced by what the owner says already works. Code should match channel names case-insensitively and give a channel
not listed here the average weight, so "word of mouth" or "JustDial" is not starved.)

Sources: docs/debate/2026-12-02-sitara-decisions/r3-calcs (ChatGPT's full calculator round) and r2-markets (check
round). Rules for every function:
- Code does all arithmetic; the model collects figures on `card.numbers` and writes results only as `{CALC_*}` tokens.
- All figures are monthly, in the owner's own currency, as they gave them; results are "roughly".
- Missing input -> no token (never a guessed number). Zero or negative per-sale profit -> no break-even or payback
  token; the model says the price or costs need fixing first.
- Whole customers / units round up. Money rounds to the whole currency unit.
- Planning bands below are configurable heuristics, not market facts; the model calls them "a starting point".
- A figure outside its guard range is not used until the owner confirms it ("<value> a month, sahi likha hai?").

## Inputs and guard ranges
| Field | Meaning | Guard (ask back outside it) |
|---|---|---|
| clients_per_month | customers, orders, admissions in a month | 1 - 20,000 |
| avg_ticket | what one customer pays | > 0; above 50x monthly costs / clients looks wrong |
| turnover_month | monthly sales, if given instead | > 0 |
| costs_month | rent, salaries, bills (fixed costs) | 0 - 20x turnover |
| cost_per_client | material / product cost of one sale | < avg_ticket |
| margin_pct | share of a sale that is profit before running costs | 1 - 95 |
| marketing_month | spend on ads and listings now | <= turnover |
| marketing_budget | budget they want to split | > 0 |
| cash | money available for the business | >= 0 |
| enquiries_month, bookings_month | enquiries and how many book | bookings <= enquiries |
| website_price | from code (package price), never from the model | - |

## 1. unitMargin -> {CALC_UNIT_PROFIT}, {CALC_MARGIN_PCT}
Formula: avg_ticket - cost_per_client; else avg_ticket x margin_pct / 100. Margin % = unit profit / avg_ticket.
Wording: "Ek customer se roughly {CALC_UNIT_PROFIT} bachta hai, kharch se pehle."

## 2. revenue -> {CALC_REVENUE}
Formula: turnover_month, else clients_per_month x avg_ticket.
Wording: "Matlab mahine ki sale roughly {CALC_REVENUE}."

## 3. monthlyProfit -> {CALC_PROFIT} or {CALC_LOSS}
Formula: clients x unit profit - costs_month; without a margin: revenue - costs_month (all costs). Label which basis.
Wording: "Rent aur staff ke baad roughly {CALC_PROFIT} bachta hai." A loss is said plainly and kindly, with one cause.

## 4. breakEven -> {CALC_BREAK_EVEN_CLIENTS}
Formula: ceil(costs_month / unit profit). Per working day (optional): ceil(result / 26).
Guard: unit profit <= 0 -> no token. Result above clients_per_month -> the model says they are below break-even now.
Wording: "Kharcha nikalne ke liye mahine me {CALC_BREAK_EVEN_CLIENTS} customers chahiye."

## 5. websitePayback -> {CALC_PAYBACK_CLIENTS}, {CALC_PAYBACK_SHARE} (and _BUSINESS)
Formula: ceil(website_price / unit profit); share = that / clients_per_month. Without a margin it uses the bill and
must say "product costs not counted". Optional: add the yearly domain / hosting renewal when FACTS gives it.
Wording: "Website ki cost roughly {CALC_PAYBACK_CLIENTS} customers ke profit ke barabar hai, yaani ek normal mahine ke
{CALC_PAYBACK_SHARE} customers." Never: "the website will bring these customers" or "recover lost enquiries".

## 6. marginCheck and minimum price -> {CALC_MARGIN_PCT}, {CALC_MARKUP_PCT}, {CALC_MIN_PRICE}
Formula: margin = (price - cost) / price; markup = (price - cost) / cost; minimum price for a target margin
t = full cost per sale / (1 - t), where full cost includes product, packing, shipping, payment or marketplace fees and
expected returns. Prices that include GST or VAT: work on the price before tax.
Guard: t between 5 and 80 percent.
Wording: "Is product par aapka margin {CALC_MARGIN_PCT} hai (cost par {CALC_MARKUP_PCT} markup)."

## 7. orderProfit, COD vs prepaid -> {CALC_ORDER_PROFIT}, {CALC_COD_ORDER_PROFIT}
Formula (one online order): price - product cost - packing - shipping - fee% x price. COD: also the COD fee, and the
expected loss from refused orders = refusal rate x (shipping out + shipping back + packing).
Inputs beyond the card: packing, shipping, fee %, cod_fee, refusal rate (only as the owner gives them).
Wording: "Prepaid order par roughly {CALC_ORDER_PROFIT}, COD par {CALC_COD_ORDER_PROFIT} bachta hai."

## 8. discountImpact -> {CALC_DISCOUNT_EXTRA_PCT}
Formula: with margin m and discount d (both as shares of price), extra sales needed to keep the same profit =
m / (m - d) - 1. If d >= m: every discounted sale loses money (no token; say it).
Wording: "{CALC_DISCOUNT_EXTRA_PCT} zyada sale chahiye tab jaake profit utna hi rahega."

## 9. runway -> {CALC_RUNWAY_MONTHS}
Formula: cash / monthly loss when there is a loss, else cash / costs_month (labelled "covers running costs").
Guard: no loss and no costs -> no token. Under 3 months -> the model suggests cutting costs before any new spend.
Wording: "Is cash se roughly {CALC_RUNWAY_MONTHS} mahine chal sakta hai."

## 10. marketingBudget and split -> {CALC_MARKETING_SHARE}, {CALC_SPLIT_<CHANNEL>}
Today's share: marketing_month / revenue. A new budget is the owner's choice; as a starting point only, planning bands
of monthly sales: local service 3-8 percent, local shop or restaurant 2-6 percent, online product seller 6-12 percent,
B2B 2-6 percent (higher for a new business, only from money not needed for rent, stock or tax).
Never above the cash left after essential costs. Split: the budget across their channels by the weights in the first
line, whole amounts summing to the budget. A paid-ads test needs enough clicks to judge (about 30 or more): if the
budget cannot buy that, say so rather than spread it thin.
Wording: "{CALC_MARKETING_SHARE} of sales goes to marketing now. Split: Google {CALC_SPLIT_GOOGLE}, ..." (tokens
only), always "a starting split; we move money to what brings enquiries".

## Order for a first conversation
unitMargin -> monthlyProfit -> breakEven -> websitePayback (only if they ask about a website's worth) -> marketing
share; marginCheck / orderProfit / discountImpact for product sellers; runway only when money is tight.


---

## ChatGPT (as set in ChatGPT) - 2026-12-02 07:44 UTC - saved as 02_chatgpt.md

ChatGPT said:

Review of the attached Round 2 draft, as of 2 December 2026. “Correct” below remains subject to the stated applicability conditions.

1. India claims
Claim	Verdict, correction and official source
PAN/current account	Wrong as universal: proprietors use their own PAN; account requirements depend on entity and bank. Form 49A instructions; RBI KYC Directions. 
Tax Information Network
+1

Regulated products	Wrong blanket wording: distinguish manufacturing, importing, retailing and advertising; identify applicable permissions. CDSCO Cosmetics Rules; FSSAI. 
CDSCO
+1

Udyam	Correct: official-portal process and distinction from GST; scheme eligibility does not guarantee assistance. Ministry of MSME, Udyam portal. 
Udyam Registration

GST thresholds	Correct conditionally: eligible exclusive-goods suppliers: ₹40 lakh; otherwise applicable ₹20/₹10 lakh thresholds; services ₹20/₹10 lakh. Use PAN-wide annual aggregate turnover and state/product exceptions. CGST §22; Notification 10/2019. 
Tax Information
+1

Interstate goods	Wrong absolute: exceptions exist, including qualifying handicraft suppliers. CBIC Notifications 03/2018–IT and 56/2018–CT. 
Goods & Services Tax Council

Marketplace/2023 relief	Correct conditionally: applicable threshold in both preceding/current financial years, no interstate goods, marketplace supply within one state/UT, PAN and prior enrolment. Effective 1 October 2023. Notification 34/2023–CT. 
Goods & Services Tax Council

FSSAI thresholds	Outdated: from 1 April 2026, turnover categories are registration ≤₹1.5 crore; state licence above ₹1.5 crore through ₹50 crore; central above ₹50 crore. Verify activity eligibility. FSSAI order, 13 March 2026. 
FSSAI

Shops/Gumasta	Correct broadly: distinguish registration from intimation. Gujarat Shops and Establishments Act 2019; eNagar. 
eNagar2.0

IEC	Correct generally, subject to exemptions. DGFT FTP 2023, §2.05. 
DGFT

Trademark	Wrong implication: searching is prudent; filing alone does not grant registration. IP India application workflow. 
IP India

Google profile	Correct conditionally: actual in-person customer contact is required; an address alone is insufficient. Google eligibility guidelines. 
Google Help

WhatsApp	Wrong blanket cost claim: distinguish app, paid features and Platform; “expected” is unsure. Meta business-messaging guidance. 
About Facebook

“Cheapest big win”	Unsure: no universal comparative-return evidence.
Directory demand	Unsure for this owner: verify category, location and actual enquiries.
Packaged-goods labels	Correct but incomplete: manufacturer and packer when different; importer/origin, product name and other applicable declarations also matter. Legal Metrology Packaged Commodities Rules, Rule 6. 
Consumer Affairs

Food labels	Correct but incomplete: FSSAI number is not the whole checklist. FSSAI Labelling and Display Regulations. 
FSSAI

Couriers without contracts	Wrong: online terms are contractual. Shiprocket Terms and Conditions. 
Shiprocket

COD outcomes/advances	Unsure universally: orders, refusals, freight liability and advance acceptance require owner/contract data.
Food packaging	Correct but insufficient: food-contact suitability and product-specific protection matter. FSSAI Packaging Regulations. 
fssai-digest.fssai.gov.in

Seasonal demand	Unsure universally: validate category and sales history.
Posts cost nothing	Wrong as total-resource claim: publishing still requires time/content.
Repeat buyers cheapest	Unsure: measure retention effort and resulting contribution.
Happy-customers-only reviews	Wrong for Google: selectively soliciting positive reviews is prohibited. Google Maps contribution policy. 
Google Help

Grievances	Correct but incomplete: covered entities/sellers need grievance officers; acknowledge within 48 hours, resolve within one month. E-Commerce Rules 2020, Rules 4/6; 2026 amendments commence 1 January 2027, not yet. 
High Court of Tripura
+1

UPI	Wrong blanket formulation: instant-payment infrastructure does not guarantee every transaction succeeds; check merchant-side status. NPCI UPI FAQs. 
NPCI

Gateway KYC	Correct for regulated aggregators: pricing structure is provider-specific, not universally per-payment. RBI Payment Aggregator Directions; provider terms. 
Reserve Bank of India
+1

DPDP	Missing, not a draft claim: commencement is phased; do not present the entire framework as operational. MeitY GSR 843(E), November 2025. 
MeitY
2. Outside-India notes
Note	Verdict/correction
Legal notices	Correct for covered German/French businesses; wrong as one EU/UK template. Germany DDG §5; France Service-Public; GOV.UK company disclosures. 
Gesetze im Internet
+2

Privacy notices	Correct where applicable: describe actual processing, separately from trading disclosures. ICO privacy-notice guidance. 
ICO

Quebec	Wrongly understated: French is legally required for covered commercial websites, not merely expected. OQLF/Charter of the French Language. 
oqlf.gouv.qc.ca

Marketing consent	Wrong attribution: distinguish GDPR lawful basis from EU ePrivacy/national laws and UK PECR; consent rules have defined exceptions, including qualifying existing-customer marketing. EUR-Lex; ICO. 
eur-lex.europa.eu
+1

Regional platforms	Correct as candidates: LINE’s named markets, Korean Naver/Kakao, Vietnamese Zalo—official company sources. Messenger/WhatsApp regional defaults: unsure without audience evidence. 
linecorp.com
+3

Google “everywhere”	Wrong for business-listing availability. Google supported countries. 
Google Help

Foreign payments	Wrong grouping: SEPA is cross-border; PromptPay has cross-border links. Verify receiving-account/provider eligibility separately for every scheme. ECB; Bank of Thailand. 
European Central Bank
+1

Overseas delivery	Unsure as universal: identify destination-specific return rights, importer and duty payer rather than assuming one standard.
3. Single most important omission per section
Section	Add
legal_finance	Ask operating jurisdiction and exact activity before registrations.
digital_dukaan	Owner-controlled domain, accounts and recovery access.
content	Permission for photographs, testimonials and identifiable customers.
operations	Handling failed delivery, damaged goods and returned stock.
marketing	Permission-based follow-up and an opt-out process.
support	Complaint escalation when policy cannot resolve the problem.
payments	Settlement delays and reserves for refunds/disputes.

Each standalone section needs applicability, verification date, required/practice/optional labels and appropriate escalation—not “ask a CA” for everything.

4. Advice that could hurt: safer wording
Risk	Replacement
COD	“Compare completed and failed-order outcomes using your records; don’t assume COD or prepaid always wins.”
Free shipping	“Test contribution after delivery, returns and discounts before promising it.”
Ads	“Protect essential commitments; define a test objective and stopping rule before spending.”
Registrations	“Check what this activity legally requires; distinguish legal necessity from bank/platform onboarding.”
Delivery guarantees	“State realistic delivery estimates and explain delay handling.”
Refund policy	“Your policy must preserve applicable statutory remedies.” 
High Court of Tripura

Reviews	“Invite genuine reviews neutrally, not only from satisfied customers.” 
Google Help

Payment confirmation	“Verify provider-confirmed capture/success; bank settlement can follow later.” 
Razorpay
5. Calculator specification

Do not ship unchanged. Below, 
𝑢
u means contribution after all variable costs; 
𝐹
F means fixed operating expenses. The reviewed formulas are in the uploaded specification. 
Pasted 
text.txt

Function	Verdict/fix
1. unitMargin	Correct conditionally: include every variable cost; call it contribution, not profit. Percentage output needs ×100.
2. revenue	Correct: orders × average order value; customers and orders are not interchangeable. Reconcile contradictory supplied totals.
3. monthlyProfit	Correct: 
𝑄
𝑢
−
𝐹
Qu−F. Wrong fallback: fixed expenses cannot silently become total expenses. Require complete inputs.
4. breakEven	Correct: 
⌈
𝐹
/
𝑢
⌉
⌈F/u⌉, for positive 
𝑢
u. Use actual working days, not a fixed calendar assumption. Check capacity.
5. websitePayback	Mislabelled: investment/contribution estimates additional completed orders, not time. Never substitute the full bill for contribution. Include incremental recurring expenses; monthly-volume share is not a customer count or forecast.
6. marginCheck	Margin/markup formulas are correct with valid denominators. For price-linked fee fraction 
𝑓
f, minimum price is 
𝐶
/
(
1
−
𝑡
−
𝑓
)
C/(1−t−f), where 
𝐶
C excludes those fees; denominator must be positive. Use consistent tax treatment.
7. COD	Wrong expectation: use 
(
1
−
𝑟
)
𝑢
delivered
+
𝑟
𝑢
failed
(1−r)u
delivered
	​

+ru
failed
	​

. Failed-order contribution includes actual losses and recoveries; do not count successful-sale revenue on refusals. Model prepaid returns too.
8. discountImpact	Correct only with unchanged per-unit costs/mix. At 
𝑑
=
𝑚
d=m, contribution is zero—not negative. Output means additional units, not additional revenue.
9. runway	Wrong basis: unrestricted cash/net cash burn, not accounting loss. Expense coverage is separate. Low runway warrants review, not automatic cuts.
10. marketing	Share formula is correct for positive revenue. Bands/default weights lack universal justification; arbitrary click counts cannot establish test validity. Allocate only across relevant channels; preserve the budget total.

Guards: permit zero activity/budgets and loss-making sales. Treat scale-based limits as confirmation prompts, not universal bounds. Bookings ≤ enquiries requires the same cohort. Validate probabilities, denominators and finite values strictly. Cash is a stock; prices are per-order; not everything is monthly. Preserve precision and currency minor units. Return explicit missing-input/error reasons.

6. Three proactive decisions—and when
When	Decision and gentle question
Before recommending a website	Purpose/discovery: “What should a visitor do, and how will they find you?”
Before enabling selling	Legal readiness: “Where do you operate, and exactly what will you sell?”
Before launch or promotion	Economics/fulfilment: “What remains after fulfilling an order, and can you reliably handle more?”

Still open: activity-specific legal exceptions; platform onboarding; current label checklists; owner-data validation; calculator acceptance tests.
