

---

## ChatGPT (resumed) - 2026-12-02 06:44 UTC - saved as 01_chatgpt.md

ChatGPT said:
Sitara Knowledge Specification: Small-Business Calculators

Version 1.0 · 2 December 2026 · Scope: calculations and decision support · Audience: businesses with 1–20 people, worldwide

Panel verdict: AGREE, with safeguards. Sitara should help owners calculate decisions using their own numbers, not make financial promises. A calculator must distinguish actual results, owner estimates, planning scenarios and legally verified facts.

The proposed system has 12 functions, grouped under the eight agenda points. All rupee and dollar examples below are hypothetical arithmetic test cases, not market benchmarks, quotes, exchange-rate conversions, or forecasts.

Global implementation contract

Every calculator should follow the same rules.

Requirement

	

Specification




Arithmetic

	

Deterministic code only; LLM never computes final values




Currency

	

ISO 4217 currency code; preserve owner's currency




Precision

	

Decimal arithmetic, not binary floating-point




Money units

	

Minor units or decimal-string amounts




Required fields

	

Must be explicitly collected; never silently invented




Optional fields

	

Defaults only if documented; show their source




Missing input

	

Return needs_input, not a fabricated result




Division by zero

	

Return a defined not_calculable or not_achievable state




Negative values

	

Reject where inappropriate; signed cash flow is permitted




Rounding

	

Money to local currency precision; required whole customers/units rounded up




Tax

	

Use jurisdiction-specific, verified rules; never infer a tax rate from a country alone




Historical data

	

Label actual values separately from estimates




Safety

	

Never suggest spending essential household cash or unpaid tax reserves




Versioning

	

Store formula version, assumptions, currency and calculation date

Standard result structure
TypeScript

type InputSource =
  | "owner_actual"
  | "owner_estimate"
  | "planning_assumption"
  | "verified_rule";

type CalcResult = {
  calculator: string;
  version: string;
  status:
    | "ok"
    | "needs_input"
    | "not_calculable"
    | "not_achievable";
  currency: string;
  inputs: Record<string, {
    value: string | number;
    unit: string;
    source: InputSource;
  }>;
  outputs: Record<string, string | number | null>;
  assumptions: string[];
  warnings: string[];
  next_question?: string;
};


Recommended validation conventions, not universal financial benchmarks:

Zero revenue, zero customers or zero advertising budget can be valid.

Percentages must use a defined scale, preferably decimals internally (0.20 means 20%).

Probabilities and discount percentages must remain between 0% and 100%.

Outlier alerts should request confirmation, not silently change an input.

Do not confuse revenue, gross profit, contribution, net profit and available cash.

Whenever input quality is poor, show a range rather than one confident outcome.

Regulatory classification: The calculations themselves are optional business-planning tools. Correct tax treatment, lawful pricing disclosures and mandatory business records depend on the owner's jurisdiction and registration status. There is no universal legal obligation to use these calculators.

1. Marketing budget and channel allocation

Verdict: AGREE with budgeting by stage and business type. DISAGREE with presenting one universal marketing percentage or minimum ad spend as fact.

Function: recommendMarketingBudget()

Inputs

Input

	

Unit

	

Requirement




monthlyRevenue

	

Currency/month, tax-exclusive

	

Required; zero allowed




businessStage

	

new, growing, steady

	

Required




businessType

	

local_service, local_shop, d2c, b2b

	

Required




availableMonthlyCash

	

Currency/month

	

Required for affordability




monthlyEssentialOutflows

	

Currency/month

	

Required for affordability




monthlyMarketingCap

	

Currency/month

	

Optional; default none




targetMarketingPct

	

Fraction of revenue

	

Optional; chosen by owner




monthlyRevenueTarget

	

Currency/month

	

Optional




existingChannelPerformance

	

Leads, customers, spend

	

Optional

Formulas

Plain text
Revenue-based budget = monthlyRevenue × targetMarketingPct

Available marketing cash =
  max(0, availableMonthlyCash − monthlyEssentialOutflows)

Recommended budget =
  min(revenue-based budget, available marketing cash,
      owner cap if supplied)

For a new business with zero revenue, the revenue-percentage formula yields zero. Sitara may instead offer a separate, owner-approved startup marketing test budget, subject to affordability.

Planning percentages

The following are proposed discussion bands, not verified industry averages or guaranteed appropriate spending levels. They apply to monthly tax-exclusive revenue, and only after essential obligations are covered.

Business type

	

New / early sales

	

Growing

	

Steady




Local service

	

5–10%

	

4–8%

	

2–5%




Local shop

	

3–7%

	

3–6%

	

1–4%




D2C product seller

	

8–15%

	

6–12%

	

3–8%




B2B

	

3–8%

	

3–7%

	

2–5%

Status: unsure as empirical benchmarks; these are configurable planning heuristics, not sourced market statistics. The percentage can be inappropriate for low-margin, seasonal or cash-constrained businesses. Do not ship as normative benchmarks without validation.

A business with a 10% contribution margin cannot safely assume that spending 10% of sales on acquisition will be profitable. The budget must also pass a customer-economics check.

Function: allocateMarketingBudget()

Inputs: monthlyBudget (currency, required), businessType (required), channelWeights (optional), eligibleChannels (required or explicitly confirmed), channelMinimumViableTestCost (optional), channelCapacity (optional).

Formula:

Plain text
Allocated[channel] =
  monthlyBudget × channelWeight[channel]
  / sum(eligible channel weights)

Use a currency-safe rounding algorithm that ensures allocated amounts sum to the original budget.

Proposed starting splits, expressed as percentages of total monthly marketing resources:

Channel

	

Local service

	

Local shop

	

D2C

	

B2B




Google profile optimisation

	

20%

	

20%

	

0%

	

5%




Meta advertising

	

15%

	

25%

	

35%

	

10%




Google advertising

	

30%

	

10%

	

15%

	

25%




Content/photos

	

15%

	

20%

	

20%

	

25%




Referrals/retention

	

20%

	

15%

	

10%

	

25%




Marketplace advertising

	

0%

	

10%

	

20%

	

10%




Total

	

100%

	

100%

	

100%

	

100%

These are illustrative resource-allocation templates, not proven optimal mixes. Reallocate excluded categories. Marketplace advertising requires actual marketplace presence; Google Business Profile requires eligibility.

A Google Business Profile is free to create and manage; its allocation covers photos, upkeep, staff or agency time, not a listing fee. Google confirms that eligible service-area businesses can also maintain profiles. 
Google Business Profile India
+1

Minimum paid-ad budget: There is no defensible universal minimum in rupees or dollars. Calculate the minimum from the expected cost per click, a useful test sample and the owner's maximum affordable loss:

Plain text
Test budget = expected CPC × target clicks

Under a proposed internal policy, fewer than 30 expected clicks in a test triggers a very limited evidence warning. Thirty is not a statistical significance guarantee. Sitara should not insist on advertising when the owner cannot afford even an exploratory test.

Guard checks: Flag marketing spend greater than available discretionary cash; projected acquisition cost greater than customer contribution; budget set for ineligible channels; zero revenue with a percentage budget; or allocation across too many tiny campaigns.

Worked examples

India · Local service

Illustrative 5% planning choice

₹5,000/month

Revenue ₹1,00,000 × 5%

Google ads ₹1,500; profile work ₹1,000; Meta ₹750; content ₹750; referrals ₹1,000.

USA · D2C seller

Illustrative 5% planning choice

$500/month

Revenue $10,000 × 5%

Meta $175; Google $75; content $100; referrals $50; marketplace $100.

Plain-language output: "You selected this much for marketing. Here is a possible split, but it is not a promise of customers. We should first check which channel has already brought you enquiries."

2. Break-even: monthly operations and one-time investments

Verdict: AGREE. This is among the highest-priority calculators.

The U.S. Small Business Administration uses fixed costs divided by per-unit contribution for its core break-even model. 
Small Business Administration
+1

Function: calculateBreakEven()

Inputs

Input

	

Unit

	

Requirement




fixedMonthlyCosts

	

Currency/month

	

Required




sellingPricePerUnit

	

Currency/unit, tax-exclusive

	

Required




variableCostPerUnit

	

Currency/unit

	

Required




workingDaysPerMonth

	

Days/month

	

Optional, default 30 calendar days




unitsPerCustomer

	

Units/customer

	

Optional, default 1, explicitly labelled




monthlySalesCapacity

	

Units/month

	

Optional




targetMonthlyProfit

	

Currency/month

	

Optional, default 0

Exact formula

𝐶
=
𝑃
−
𝑉
C=P−V
Break-even units
=
⌈
𝐹
+
𝑇
𝐶
⌉
Break-even units=⌈
C
F+T
	​

⌉

Where 
𝐶
C is contribution per unit, 
𝑃
P is price, 
𝑉
V is variable cost, 
𝐹
F is monthly fixed cost and 
𝑇
T is target operating profit.

Plain text
Contribution margin % = C / P × 100
Customers/month = ceil(breakEvenUnits / unitsPerCustomer)
Units/day = ceil(breakEvenUnits / workingDaysPerMonth)
Break-even revenue = breakEvenUnits × P

For multiple products, use a verified expected sales mix and weighted contribution. Do not average prices without weights.

Guard checks

P <= V: no finite break-even from selling more at the same economics.

P = 0: invalid for normal positive-price sales.

workingDaysPerMonth outside 1–31: reject.

Missing owner salary, rent, payment fees or delivery costs: ask whether these are included.

Break-even exceeding capacity: warn that the target is operationally unreachable without changes.

Defaults: Only the 30-day and one-unit-per-customer assumptions are allowed; both must be visible.

Worked examples
	

India

	

USA




Fixed monthly costs

	

₹30,000

	

$2,400




Selling price/unit

	

₹500

	

$80




Variable cost/unit

	

₹300

	

$50




Contribution/unit

	

₹200

	

$30




Break-even units/month

	

150

	

80




Break-even units/calendar day

	

5

	

3

The daily figures are ceiling-rounded planning targets, not sales forecasts.

Plain-language output: "After the direct cost of one sale, you keep ₹200 toward your shop's monthly expenses. You need 150 such sales per month to cover those expenses."

Function: calculateInvestmentBreakEven()

Inputs: investmentCost (currency, required), incrementalContributionPerUnit (currency/unit, required), incrementalFixedCostPerMonth (currency/month, optional default 0), additionalUnitsPerMonth (units/month, required for time estimate).

Formula

Plain text
Incremental monthly profit =
  additionalUnitsPerMonth × incrementalContributionPerUnit
  − incrementalFixedCostPerMonth

Payback months =
  investmentCost / incremental monthly profit

Units to recover investment =
  ceil(investmentCost / incrementalContributionPerUnit)
  [only when incremental fixed cost = 0]

Guards: Reject negative investment or zero/negative contribution; return not_achievable if incremental monthly profit is non-positive. Flag forecasts that exceed available production capacity.

Examples: A ₹20,000 investment producing 20 extra monthly sales at ₹200 contribution pays back in 5 months. A $1,200 investment producing 10 extra sales monthly at $30 contribution pays back in 4 months. Both assume zero additional fixed operating costs.

Plain-language output: "At the extra sales you expect, the investment would recover its cost in about five months. That works only if those sales really happen."

3. Customer acquisition cost (CAC) and lifetime value (LTV)

Verdict: AGREE, but LTV must be labelled an estimate, not money already earned.

Function: calculateCustomerEconomics()

Inputs

Input

	

Unit

	

Requirement




averageOrderValue

	

Currency/order, tax-exclusive

	

Required




contributionMarginRate

	

Fraction

	

Required




purchasesPerYear

	

Orders/customer/year

	

Required




customerLifetimeYears

	

Years

	

Required or explicitly hypothetical




acquisitionSpend

	

Currency over specified period

	

Required for observed CAC




newCustomersAcquired

	

Customers in same period

	

Required for observed CAC




customerAcquisitionCost

	

Currency/customer

	

Alternative to prior two inputs




annualRetentionCost

	

Currency/customer/year

	

Optional, default 0 only if confirmed

Use contribution margin after variable selling/fulfilment costs, rather than product gross margin alone, wherever possible.

Formulas

Plain text
CAC = acquisitionSpend / newCustomersAcquired

Contribution per order =
  averageOrderValue × contributionMarginRate

Simple LTV =
  (contribution per order × purchasesPerYear
   − annualRetentionCost)
  × customerLifetimeYears

LTV-to-CAC = LTV / CAC

Average monthly customer contribution =
  (contribution per order × purchasesPerYear
   − annualRetentionCost) / 12

Simple CAC payback months =
  CAC / average monthly customer contribution

Use the historical CAC formula only when spend and new-customer counts cover the same period and attribution scope. Zero newly acquired customers with positive spend means CAC is not finite; do not report zero.

The simple LTV model assumes repeat purchases are evenly spread, no discounting, constant profitability and constant annual buying frequency. An acquisition-cohort retention model should replace it when actual cohort data exists.

Worked examples

Measure

	

India

	

USA




Average order value

	

₹1,000

	

$120




Contribution margin

	

40%

	

50%




Purchases/year

	

3

	

2




Expected relationship

	

2 years

	

3 years




CAC

	

₹600

	

$90




Estimated LTV

	

₹2,400

	

$360




LTV:CAC

	

4:1

	

4:1




Simple CAC payback

	

6 months

	

9 months

The examples assume no separate retention cost. The USA example means a longer lifetime does not necessarily produce faster cash recovery.

Sanity checks and interpretation

Condition

	

Response




LTV:CAC below 1

	

Acquisition costs exceed estimated lifetime contribution




1–3

	

Flag for investigation, not automatic failure




Above 3

	

Potentially healthy, but verify overhead and cash timing




Above 10

	

Recheck attribution, customer lifetime and omitted costs




CAC = 0

	

May represent untracked acquisition costs; do not automatically call acquisition free




Lifetime above 5 years

	

Request evidence, especially for a new business




Margin above 100% or below 0%

	

Reject under the standard positive-revenue model




Customer never purchased again

	

Use first-order contribution, not assumed repeat LTV

The ratio boundaries are proposed diagnostic triggers, not universal financial standards. Confidence: unsure as benchmarks; exact ratio arithmetic: sure.

Plain-language output: "You spent about ₹600 to get one new customer. Under your repeat-purchase assumptions, that customer may contribute ₹2,400 over two years. You recover the acquisition cost through purchases, not immediately."

For a first-time owner, prefer the initial question: "One order brings you how much money after the direct costs?" Do not immediately ask for an unknown customer lifetime.

4. Website payback and realistic enquiry funnels

Verdict: AGREE. DISAGREE with promising that a website will generate the visitors, enquiries or customers used in a calculation.

A website is an investment, not a guaranteed source of traffic.

Function: calculateWebsitePayback()

Inputs

Input

	

Unit

	

Requirement




websitePrice

	

Currency, one-time

	

Required, from verified quote




annualRunningCost

	

Currency/year

	

Required or confirmed zero




setupContentCost

	

Currency, one-time

	

Optional, default 0 only if confirmed




additionalMonthlyMarketingCost

	

Currency/month

	

Optional, default 0 only if confirmed




profitPerNewCustomer

	

Currency/new customer

	

Required




targetPaybackMonths

	

Months

	

Required




visitorToEnquiryRate

	

Fraction

	

Required for funnel, may use scenarios




enquiryToCustomerRate

	

Fraction

	

Required for funnel, may use scenarios




expectedMonthlyVisitors

	

Incremental visitors/month

	

Optional




incrementalCustomerShare

	

Fraction

	

Optional, default 100%, explicitly hypothetical

profitPerNewCustomer must reflect incremental contribution expected within the payback horizon. Do not use projected lifetime profit unless cash timing is explicitly modelled.

Formula

Let 
𝑊
W be the one-time website and setup investment, 
𝐻
H the annual running cost, 
𝐴
A incremental monthly marketing cost, 
𝑁
N target months and 
𝐶
C the incremental contribution per acquired customer.

Required customers/month
=
⌈
𝑊
+
𝐻
(
𝑁
/
12
)
+
𝐴
𝑁
𝑁
𝐶
⌉
Required customers/month=⌈
NC
W+H(N/12)+AN
	​

⌉
Customer funnel rate
=
Enquiry rate
×
Closing rate
Customer funnel rate=Enquiry rate×Closing rate
Required extra visitors/month
=
⌈
Required extra customers/month
Funnel rate
×
Incremental customer share
⌉
Required extra visitors/month=⌈
Funnel rate×Incremental customer share
Required extra customers/month
	​

⌉

This is a conservative monthly-target calculation because customer counts are rounded up to whole customers each month.

For accumulated payback, code should also compute:

Plain text
Monthly incremental contribution =
  incrementalVisitors × enquiryRate
  × closingRate × incrementalCustomerShare
  × profitPerNewCustomer

Monthly net benefit =
  monthly incremental contribution
  − additional monthly marketing cost
  − annualRunningCost / 12

Simple payback months =
  W / monthly net benefit

Return not_achievable when monthly net benefit is zero or negative.

Proposed funnel scenarios

For an illustrative local-service website with relevant visitor traffic:

Scenario

	

Visitor → enquiry

	

Enquiry → customer

	

Visitor → customer




Low

	

2%

	

10%

	

0.2%




Mid

	

5%

	

20%

	

1.0%




High

	

10%

	

30%

	

3.0%

These are hypothetical stress-test scenarios, not verified industry conversion benchmarks. Their applicability depends on traffic intent, geography, product, price, existing brand reputation, trust, response speed and what counts as an enquiry. Confidence as universal ranges: unsure.

For a first-time owner with no traffic data, Sitara should say: "Let's see what happens under three different assumptions," not "This website will convert 5%."

Worked examples

India · Service-business website

One-time cost

₹8,000

Annual cost

₹1,200

Payback target

12 mo.

Contribution per new customer ₹500. No additional marketing expense.

Total cost within target period = ₹9,200. Required = 2 additional customers per month.

Low funnel	1,000 visitors/month
Mid funnel	200 visitors/month
High funnel	67 visitors/month

USA · Local professional service

One-time cost

$600

Annual cost

$120

Payback target

12 mo.

Contribution per new customer $120. No additional marketing expense.

Total cost within target period = $720. Required = 1 additional customer per month.

Low funnel	500 visitors/month
Mid funnel	100 visitors/month
High funnel	34 visitors/month

For these examples, the website price is hypothetical. Actual SiteBlitz pricing must be supplied by code.

Guard checks: Zero traffic, zero conversion, non-positive customer contribution, impossible visitor forecasts, uncounted maintenance costs, or an owner counting existing customers as entirely new customers.

Especially flag a claimed 100% enquiry rate or 100% close rate for confirmation. The website's incremental customer share is often unknown and is a major source of optimism.

Plain-language output: "At your profit per new customer, your website would need about two extra customers each month to recover its cost within a year. Whether that happens depends on how people find the site and whether enquiries turn into sales."

Important recommendation: A website should not automatically be recommended when the owner has no working offer, unreliable fulfilment, no product material, no way to answer enquiries, or no plausible source of visitors. An eligible local business may sensibly begin with a free Google Business Profile.

5. Pricing, markup, margin, tax and marketplace profit

Verdict: AGREE. This should be offered before recommending price discounts, marketplace advertising or paid customer acquisition.

Function: calculateOrderProfit()

Inputs

Input

	

Unit

	

Requirement




customerPrice

	

Currency/order

	

Required




priceIncludesTax

	

Boolean

	

Required




taxRate

	

Fraction

	

Required when tax applies; verified externally




taxTreatment

	

Jurisdictional rule

	

Required when tax applies




productCost

	

Currency/order

	

Required




commissionRate

	

Fraction of defined fee base

	

Optional, default 0 if not charged




paymentFeeRate

	

Fraction of defined fee base

	

Optional, default 0 if not charged




paymentFixedFee

	

Currency/order

	

Optional, default 0




outboundShippingCost

	

Currency/order

	

Optional, default 0 if none




packagingCost

	

Currency/order

	

Optional, default 0 if none




codFee

	

Currency/COD order

	

Optional, default 0 if not applicable




otherVariableCosts

	

Currency/order

	

Optional, default 0




returnRate

	

Fraction

	

Optional; required for expected returns model




unrecoveredReturnLoss

	

Currency/returned order

	

Optional




targetMarginRate

	

Fraction

	

Optional

Tax-exclusive sales revenue

For a simple taxable sale with a valid tax rate:

𝑃
net
=
𝑃
inclusive
1
+
𝑡
P
net
	​

=
1+t
P
inclusive
	​

	​

Output tax
=
𝑃
inclusive
−
𝑃
net
Output tax=P
inclusive
	​

−P
net
	​


If price is tax-exclusive, P_net = customerPrice.

This basic inclusive-price relationship is supported by India's CGST Rules, Rule 35 and the UK government's VAT calculations. It is not sufficient by itself for every jurisdiction's exemptions, sales taxes, marketplace-facilitator rules or input tax credit treatment. 
GOV.UK
+1

Legal status as of 2 December 2026: Basic arithmetic relationship: sure. Applicable Indian GST rate, UK VAT rate, or another country's rate for an individual transaction: check current rule. India: CBIC GST rates and CGST Rules. UK: HMRC/GOV.UK. Other countries: applicable national and subnational tax authority.

The calculator must avoid treating recoverable input tax as an expense and must ask a qualified accountant or verified tax service when tax treatment is unclear.

Contribution after order costs
Plain text
Order contribution =
  net sales revenue
  − product cost (tax-adjusted where appropriate)
  − marketplace commission
  − payment fee
  − outbound shipping cost
  − packaging cost
  − COD fee
  − other variable costs
  − expected return losses

Contribution margin % =
  order contribution / net sales revenue × 100

Markup % =
  (net selling price − product cost) / product cost × 100

Here "order contribution" means money left before fixed operating costs, income tax and financing costs. Do not label it final net profit.

For fee rates charged on the tax-inclusive customer amount, use that fee base rather than net sales. Support fee caps, minimums, slabs, taxes on fees, merchant-funded discounts, platform subsidies and fixed per-order charges as configuration.

Expected returns must be modelled without double-counting refunded revenue or lost stock. A robust implementation can calculate profit separately for delivered/kept and returned orders, then weight each by its probability.

Target selling price

When all percentage-based fees apply to the net selling price, and total fixed variable costs are 
𝐾
K:

𝑃
min
⁡
=
𝐾
1
−
𝑓
−
𝑚
P
min
	​

=
1−f−m
K
	​


Where:

𝑓
f = combined commission and payment-fee fraction.

𝑚
m = target contribution margin fraction.

𝐾
K = unit cost plus other fixed variable expenses.

This closed-form version is valid only for the stated fee bases and linear costs. Otherwise solve the configured order-profit function numerically for the minimum price meeting the target, with explicit infeasibility handling.

Worked examples

Both examples assume tax-exclusive prices, no returns and fees calculated on the net selling price.

Measure

	

India

	

USA




Selling price

	

₹1,000

	

$50




Product cost

	

₹400

	

$20




Packaging

	

₹40

	

$2




Shipping

	

₹50

	

$4




Other fixed variable costs

	

₹30

	

$2




Marketplace commission

	

10% = ₹100

	

12% = $6




Payment fee

	

2% = ₹20

	

3% = $1.50




Contribution per order

	

₹360

	

$14.50




Contribution margin

	

36%

	

29%




Minimum price at 20% target margin

	

₹764.71

	

$43.08

At the specified prices the order is contribution-positive, but profitability after monthly fixed costs is not established.

Markup versus margin

For a ₹100 cost and ₹150 tax-exclusive selling price:

Markup = (150 − 100) / 100 = 50%.

Gross margin = (150 − 100) / 150 = 33.33%.

For a $40 cost and $60 price, the same percentages result.

Guard checks: Negative unit costs, negative or greater-than-100% fee rates, impossible target margins, zero product cost in markup calculation, unknown tax inclusion, missing return costs, and selling below variable costs.

Plain-language output: "You sell this item for ₹1,000. After product, packaging, delivery and platform charges, about ₹360 remains to cover rent, salaries and profit. This is not ₹360 of guaranteed take-home earnings."

6. Cash runway and working capital

Verdict: AGREE. This is more urgent than advertising advice for a business experiencing a cash shortage.

Function: calculateCashRunway()

Inputs

Input

	

Unit

	

Requirement




unrestrictedCash

	

Currency

	

Required




monthlyCashInflows

	

Currency/month

	

Required




monthlyCashOutflows

	

Currency/month

	

Required




committedNearTermPayments

	

Currency

	

Optional, must be considered




minimumCashReserve

	

Currency

	

Optional, owner-chosen




seasonalCashFlowForecast

	

Monthly amounts

	

Optional

Formula

Plain text
Available cash =
  unrestrictedCash
  − committed near-term payments
  − minimum cash reserve

Net monthly burn =
  monthlyCashOutflows − monthlyCashInflows

Runway months =
  available cash / net monthly burn

If burn is zero or negative, return "not currently burning cash" and no finite burn-based runway figure. That is not a guarantee the business cannot run out of cash.

Do not subtract committed payments twice when they are already included in the monthly forecast.

For irregular cash flows, the preferred model is a monthly or weekly cash balance projection:

Plain text
EndingCash[t] =
  StartingCash[t] + CashReceipts[t] − CashPayments[t]

StartingCash[t+1] = EndingCash[t]

Show the first period in which cash falls below the owner's reserve requirement.

Worked examples
	

India

	

USA




Available cash

	

₹1,20,000

	

$10,000




Monthly cash inflows

	

₹50,000

	

$6,000




Monthly cash outflows

	

₹80,000

	

$8,000




Monthly burn

	

₹30,000

	

$2,000




Simple runway

	

4 months

	

5 months

Plain-language output: "At your current spending and collections, your business cash covers about four months. This can change if customers pay late, you need to buy stock, or a large bill comes due."

Guards: Negative unrestricted cash, reserves larger than cash, tax money incorrectly counted as spendable, recent unusually large receipts, seasonal businesses, personal and business cash mixed together.

Function: calculateWorkingCapitalCycle()

Inputs

Input

	

Unit

	

Requirement




inventoryValue

	

Currency at cost

	

Required for stock-days model




annualCOGS

	

Currency/year

	

Required




averageReceivables

	

Currency

	

Required, zero allowed




annualCreditSales

	

Currency/year

	

Required for collection days




averagePayables

	

Currency

	

Required, zero allowed




annualCreditPurchases

	

Currency/year

	

Required for supplier-payment days




daysPerYear

	

Days

	

Default 365, labelled




plannedInventoryIncrease

	

Currency

	

Optional




forecastCashPayments

	

Currency

	

Optional

Formula

𝐷
𝐼
𝑂
=
Average inventory
Annual COGS
×
365
DIO=
Annual COGS
Average inventory
	​

×365
𝐷
𝑆
𝑂
=
Average receivables
Annual credit sales
×
365
DSO=
Annual credit sales
Average receivables
	​

×365
𝐷
𝑃
𝑂
=
Average payables
Annual credit purchases
×
365
DPO=
Annual credit purchases
Average payables
	​

×365
𝐶
𝐶
𝐶
=
𝐷
𝐼
𝑂
+
𝐷
𝑆
𝑂
−
𝐷
𝑃
𝑂
CCC=DIO+DSO−DPO

DIO = days stock sits, DSO = days to collect payment, DPO = days before paying suppliers, CCC = cash conversion cycle.

Use average inventory, receivables and payables for a consistent period. If only current balances are available, flag the calculation as a rough snapshot. A zero denominator with a nonzero corresponding balance requires investigation; where no credit sales or purchases exist, set the corresponding metric to not applicable rather than dividing by zero.

An indicative cash-cycle financing estimate may be:

Plain text
Indicative cycle financing =
  annual COGS / 365 × max(CCC, 0)

This is only a rough cost-flow proxy. Working-capital needs should preferably be calculated from actual inventory purchases, collections, supplier-payment schedules and cash forecasts; credit sales and COGS need not have the same daily value.

Worked examples
	

India

	

USA




Stock days

	

30

	

45




Customer collection days

	

15

	

20




Supplier payment days

	

20

	

30




Cash conversion cycle

	

25 days

	

35 days




Assumed annual COGS

	

₹7,30,000

	

$36,500




Indicative financing

	

₹50,000

	

$3,500

Here annual COGS divided by 365 is ₹2,000/day or $100/day respectively.

Guards: Negative balances, mismatched accounting periods, abnormal stock levels, missing credit-sales data, negative cash cycles misinterpreted as negative working-capital requirements.

Plain-language output: "You pay for stock and wait about 25 days on average before that cash returns. Your current sales pace suggests roughly ₹50,000 is tied up across that cycle, using a simplified estimate."

7. Additional calculators: ad tests, COD, discounts and investments

Verdict: AGREE. These should be offered contextually, not all at once.

7A. Function: calculateAdTest()

Inputs

Input

	

Unit

	

Requirement




testBudget

	

Currency/test

	

Required




expectedCPC

	

Currency/click

	

Required




targetClicks

	

Clicks

	

Optional, owner-selected




estimatedLeadRate

	

Fraction of clicks

	

Optional, scenario




estimatedCloseRate

	

Fraction of leads

	

Optional, scenario




contributionPerCustomer

	

Currency/customer

	

Required for return estimate




testDays

	

Days

	

Required




maxAffordableLoss

	

Currency

	

Required for spending recommendation

Formula

Plain text
Expected clicks = testBudget / expectedCPC

Expected leads =
  expected clicks × estimatedLeadRate

Expected customers =
  expected leads × estimatedCloseRate

Expected acquisition cost =
  testBudget / expected customers

Expected contribution return =
  expected customers × contributionPerCustomer
  − testBudget

Average daily test budget =
  testBudget / testDays

Fractional expected leads/customers are appropriate for forecasts. Do not round them up into promised whole customers.

For Google Ads specifically, its published budgeting rules say that, for most campaigns, monthly spending limits use average daily budget × 30.4, and daily spending can reach twice the average daily budget. These are platform billing rules, not marketing-performance estimates. Source: Google Ads Help, checked 2 December 2026; confidence: sure for the documented campaign types. 
Google Ads Help
+1

How much evidence before judging?

There is no universal statistically reliable number of clicks or leads. Proposed internal handling:

Observation

	

Sitara's interpretation




Below 30 clicks

	

Very little evidence; investigate tracking first




30–100 clicks

	

Early directional learning; avoid firm conversion claims




Above 100 clicks

	

Potentially more useful, but still dependent on conversions and variance




No customers

	

Diagnose traffic quality, offer, enquiry handling and sample uncertainty




Enough conversions for analysis

	

Use confidence intervals and an appropriate statistical test

These sample bands are product-design heuristics, not verified platform recommendations or statistical significance thresholds. For a formal conversion experiment, use a power/sample-size calculation based on baseline conversion probability, desired detectable improvement and chosen confidence/power. An early test can be unprofitable but informative; equally, an early profitable result can be luck.

Worked examples

	

India

	

USA




Test budget

	

₹1,200

	

$100




Assumed CPC

	

₹20

	

$2




Expected clicks

	

60

	

50




Assumed click-to-lead

	

10%

	

10%




Expected leads

	

6

	

5




Assumed customers

	

1

	

1




Contribution/customer

	

₹1,500

	

$90




Scenario contribution minus spend

	

+₹300

	

−$10




10-day average daily budget

	

₹120

	

$10

The customer counts are scenario assumptions, not predictions backed by real campaign data.

Guards: CPC zero or negative, missing tracking, assumed rates presented as historical facts, test loss greater than permitted cash, or attributing organic customers to ads.

Plain-language output: "This budget might bring about 60 clicks at your assumed click price. We cannot know the number of customers yet. Treat this as money for learning, not guaranteed sales."

7B. Function: compareCODvsPrepaid()

Inputs

Input

	

Unit

	

Requirement




codDeliverySuccessRate

	

Fraction of COD orders

	

Required




codDeliveredContribution

	

Currency/delivered order

	

Required




codRtoLoss

	

Currency/failed COD order

	

Required




prepaidSuccessRate

	

Fraction of prepaid orders

	

Required




prepaidSuccessContribution

	

Currency/successful order

	

Required




prepaidFailureLoss

	

Currency/failed/refunded order

	

Required




codOrderShare

	

Fraction of orders

	

Optional




cashSettlementDays

	

Days

	

Optional

RTO means return to origin: the package comes back without successful delivery.

Formula

Plain text
Expected COD contribution per attempt =
  codDeliverySuccessRate × codDeliveredContribution
  − (1 − codDeliverySuccessRate) × codRtoLoss

Expected prepaid contribution per attempt =
  prepaidSuccessRate × prepaidSuccessContribution
  − (1 − prepaidSuccessRate) × prepaidFailureLoss

Expected COD advantage =
  expected COD contribution − expected prepaid contribution

The supplied success contributions must already account for product cost, payment charges, shipping, packaging and any other relevant delivered-order variable costs.

codRtoLoss must represent the actual net loss on an unsuccessful order, considering non-recoverable shipping, return charges, packaging, damage, payment/refund fees and recoverable stock. Treating the entire product cost as lost when goods are returned saleable is incorrect.

Worked examples
	

India

	

USA




COD delivery success

	

80%

	

70%




COD contribution if delivered

	

₹300

	

$20




RTO loss

	

₹120

	

$8




Expected COD contribution

	

₹216

	

$11.60




Prepaid success

	

98%

	

97%




Prepaid contribution if successful

	

₹270

	

$18




Prepaid failure loss

	

₹50

	

$3




Expected prepaid contribution

	

₹263.60

	

$17.37




Prepaid advantage per attempt

	

₹47.60

	

$5.77

These are illustrative assumptions. In the USA example, COD availability and relevance would need confirmation before making any operational recommendation.

Guards: Unknown COD availability, missing RTO shipping cost, unrecovered damaged stock, unusually high or low delivery success, settlement delays, or counting orders placed as completed sales.

Plain-language output: "With the delivery-success assumptions you entered, prepaid orders leave about ₹47.60 more per attempted order than COD. But if COD helps you attract customers who otherwise wouldn't order, we must also compare total sales."

Important: This calculator compares per attempted order, not necessarily channel-level total profitability. Add conversion-rate differences and settlement timing for a complete COD decision.

7C. Function: calculateDiscountImpact()

Inputs: originalPrice (currency/unit, required), variableCost (currency/unit, required), discountRate (fraction, required), currentSalesVolume (units/period, optional), incrementalDiscountCosts (currency/unit, optional default 0 if confirmed).

Formula

Let original contribution = 
𝑃
−
𝑉
P−V, discounted contribution = 
𝑃
(
1
−
𝑑
)
−
𝑉
−
𝐸
P(1−d)−V−E, where 
𝐸
E is extra per-unit discount-related cost.

Required sales multiplier
=
𝑃
−
𝑉
𝑃
(
1
−
𝑑
)
−
𝑉
−
𝐸
Required sales multiplier=
P(1−d)−V−E
P−V
	​

Plain text
Extra sales % =
  (required sales multiplier − 1) × 100

Required new volume =
  ceil(currentSalesVolume × required sales multiplier)

Only return a finite sales multiplier if discounted contribution is positive.

Worked examples
	

India

	

USA




Original price

	

₹1,000

	

$100




Variable cost

	

₹600

	

$50




Original contribution

	

₹400

	

$50




Discount

	

10%

	

10%




New contribution

	

₹300

	

$40




Sales multiplier

	

1.3333×

	

1.25×




Extra units required

	

33.33%

	

25%

For 100 original monthly sales, the India owner would need 134 discounted sales to reach at least the original contribution; the USA owner would need 125.

Guards: Discount of 100%, margin becoming zero/negative, missing platform promotion fees, quantity-dependent costs or a business unable to fulfil the required volume.

Plain-language output: "A 10% discount reduces your earnings per item from ₹400 to ₹300. You would need about one-third more orders to keep the same contribution."

7D. Function: calculateSimpleInvestmentPayback()

Inputs: upfrontCost (currency, required), incrementalMonthlyRevenue (currency/month, required), incrementalMonthlyVariableCosts (currency/month, required), incrementalMonthlyFixedCosts (currency/month, optional default 0 if confirmed), monthlySavings (currency/month, optional default 0), recurringMonthlyInvestmentCost (currency/month, optional default 0).

Formula

Plain text
Monthly net cash benefit =
  incrementalMonthlyRevenue
  − incrementalMonthlyVariableCosts
  − incrementalMonthlyFixedCosts
  − recurringMonthlyInvestmentCost
  + monthlySavings

Simple payback months =
  upfrontCost / monthly net cash benefit

If the benefit is not positive, return not_achievable.

Worked examples

India: Equipment costs ₹60,000. It generates ₹15,000 incremental monthly revenue with ₹10,000 incremental monthly costs. Net benefit ₹5,000/month. Simple payback: 12 months.

USA: Software setup costs $900 and saves $150 in monthly cash expense, with no additional recurring cost. Simple payback: 6 months.

Guards: Duplicate benefits, savings that do not actually reduce cash outflows, additional maintenance not counted, equipment resale value treated as guaranteed, or cash benefits depending on unrealistic sales.

Plain-language output: "If this equipment brings in ₹5,000 more cash per month after its extra costs, it recovers its ₹60,000 cost in about 12 months."

Simple payback ignores the time value of money, financing, depreciation, taxes and changing future benefits. It is a screening tool, not a complete investment appraisal. For material investments, offer a properly modelled cash-flow forecast and professional review.

8. Which calculators Sitara should offer in the first conversation

Verdict: AGREE with prioritising 6–10 calculations. DISAGREE with requiring every owner to complete them.

The correct sequence depends on the business. Sitara should choose only the calculations that help answer the next important decision.

Recommended priority order

Priority

	

Calculator

	

When Sitara offers it




1

	

calculateOrderProfit()

	

Owner sells goods/services but is unsure what remains after costs




2

	

calculateBreakEven()

	

Owner wants to know how many sales are needed




3

	

calculateCashRunway()

	

Owner has limited cash or is considering new spending




4

	

recommendMarketingBudget()

	

Owner wants to invest in growth




5

	

allocateMarketingBudget()

	

Owner has a confirmed affordable marketing budget




6

	

calculateWebsitePayback()

	

Owner is considering a website




7

	

calculateDiscountImpact()

	

Owner is considering promotions or lower prices




8

	

calculateCustomerEconomics()

	

Owner has acquisition and repeat-purchase information




9

	

calculateWorkingCapitalCycle()

	

Owner holds stock or sells on credit




10

	

calculateAdTest()

	

Owner is ready to run measurable advertising

compareCODvsPrepaid() is triggered for delivery-based commerce with both payment options. calculateSimpleInvestmentPayback() and calculateInvestmentBreakEven() are triggered by equipment, software, website or other investment decisions.

First conversation: two questions at a time

Example, local shop:

Owner

Meri chhoti gift shop hai. Online aana hai. Kitna paisa lagana chahiye?

Sitara

Pehle dekhte hain ki bina zyada kharch kiye shuru kaise karein.

Aapki shop ki mahine ki sale lagbhag kitni hai? Aur ek ₹500 ki sale par samaan aur baaki direct kharche nikalne ke baad kitna bachta hai?

Owner

₹60,000 sale hoti hai. ₹500 ke item mein ₹150 bach jaate hain.

Sitara

Samjhi. Agar ₹150 mein packaging, delivery aur payment charges bhi minus ho chuke hain, toh har ₹500 ki sale se lagbhag 30% bachta hai, rent aur baaki fixed kharche dene se pehle.

Ab bataiye: kya customer aapki shop par aate hain, ya WhatsApp/Instagram par bhi orders milte hain?

The owner may have omitted costs from the ₹150 figure, so Sitara must not present it as verified profit. The calculation should originate from code.

Routing rules

New shop, no online enquiries

Check product pricing, photos, business profile eligibility and an enquiry channel first. A website may wait.

Service owner receiving regular enquiries

Measure enquiry-to-customer conversion, contribution per customer and website payback.

Marketplace seller struggling with returns

Calculate complete order contribution, COD/RTO losses and stock cash requirements before scaling ads.

Owner with unpredictable sales and little cash

Prioritise runway and upcoming payment obligations before any discretionary investment.

B2B owner with long sales cycles

Prioritise cash collection, quote/project contribution, sales pipeline and payback; avoid short-horizon CAC claims.

Calculation presentation rules

Every result shown to the owner should include:

Their number: e.g. "You need about 150 sales a month."

Meaning: "That covers your stated monthly expenses."

Assumption: "Using ₹200 contribution per sale."

Warning when needed: "This excludes any costs you haven't entered."

One helpful next question: "Are salaries and rent included in your ₹30,000 expenses?"

Do not automatically show formulas in customer chat. Keep technical calculations accessible only when asked.

Required behaviour for professional and legal matters

Classification

	

Sitara's responsibility




Legally required

	

Apply only verified jurisdiction-specific tax, price disclosure, invoicing, accounting or consumer-protection rules to the relevant owner




Good practice

	

Track real costs, include business-owner compensation, separate cash from profit, maintain records and review assumptions regularly




Optional later

	

Advanced LTV cohorts, channel attribution, discounted cash flow, sophisticated inventory optimisation

For GST/VAT registration status, tax applicability, recoverability of input tax, taxable business activity or cross-border transactions, Sitara should refer the owner to an appropriate accountant or tax professional when the rules are unclear. She should never infer registration obligations from a calculator result alone.

Implementation acceptance tests

Before Claude Code ships a calculator, require the following.

Test case

	

Required behaviour




Missing required input

	

Ask for it; no numeric answer




Zero contribution

	

No finite break-even/payback




Negative contribution

	

Warn that additional sales deepen losses




Zero historical customers

	

CAC undefined, not zero




Zero monthly burn

	

No finite burn-based runway




Unknown tax rate

	

Do not assume one




Discount destroys margin

	

Explain why higher volume cannot recover contribution at that price




Unrealistic website funnel

	

Show scenarios and uncertainty




Missing marketplace return cost

	

Warn order-profit estimate is incomplete




Changing currency

	

Recalculate using new currency inputs, not an invented exchange rate




Fractional required customer count

	

Round up for operational targets




Repeated calculator call

	

Same inputs and rules must produce the same output

Automated tests should also cover currency rounding, partial months, very large amounts, invalid percentages, multi-product sales mixes, stale data and comparison of expected values versus realised sales.

Points still open

These are the unresolved decisions for Claude Code and the SiteBlitz owner.

#

	

Open point

	

Required decision or verification




1

	

Marketing percentages

	

Validate by country, industry, margin and stage; otherwise retain only as labelled hypothetical planning bands




2

	

Funnel conversion assumptions

	

Obtain reliable segmented evidence; avoid claiming universal website benchmarks




3

	

Minimum ad-testing sample

	

Define exploratory versus statistically powered tests and appropriate stopping rules




4

	

Tax rules

	

Build current jurisdiction-specific rate, inclusion, registration and input-tax handling from official sources




5

	

Marketplace fees

	

Verify current commission bases, fees, taxes, refund rules and settlement practices per platform




6

	

SiteBlitz prices

	

Read live package prices and inclusions from code, never from advisor memory




7

	

Website operating costs

	

Establish exactly what is included in the quote and what renews separately




8

	

Customer profit definition

	

Standardise first-order, contribution and lifetime cash profit to prevent optimistic payback claims




9

	

Customer lifetime

	

Decide how to estimate it for businesses with no repeat-purchase history




10

	

Advertising attribution

	

Define how actual new customers are linked to a campaign without double-counting




11

	

Cash-flow forecasting

	

Decide whether weekly/monthly forecasting is available and which data can be imported




12

	

COD/RTO data

	

Gather actual delivery-partner and category-specific performance rather than using generic rates




13

	

International currencies

	

Support local precision, rounding, tax conventions and optional verified exchange-rate sources




14

	

Confidence labels

	

Implement owner_actual, owner_estimate, planning_assumption and verified_rule separately from source-confidence words




15

	

Calculator UX

	

Determine when Sitara silently runs a calculation, asks permission, or offers a comparison




16

	

Data retention/privacy

	

Define consent, access, retention and deletion policies for owner revenue, customer and expense data




17

	

Financial escalation

	

Establish triggers for professional advice on tax, financing, insolvency risk and material investments

Final panel recommendation: Build the first release around calculateOrderProfit, calculateBreakEven, calculateCashRunway, recommendMarketingBudget, calculateWebsitePayback and calculateDiscountImpact. Add the remaining calculators as the owner supplies enough meaningful data.

The important product distinction is that Sitara should not simply answer, "How much should I spend online?" She should be able to answer, "Based on your costs, cash and customers, here's what you can afford, what must happen for it to pay back, and what we still don't know."
