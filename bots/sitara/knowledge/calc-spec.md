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
  Guards are confirmation prompts, not hard limits; zero activity, zero budget and loss-making sales are valid.
- Per-sale profit here means contribution: price minus EVERY variable cost of that sale (material, packing, delivery,
  payment or marketplace fee). The model calls it "ek sale se bachta hai, rent / staff se pehle", never "profit".
- Not everything is monthly: cash is an amount in hand, prices are per sale. Bookings and enquiries must be the same
  month and the same people before a conversion is shown.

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
Formula: clients x unit profit - costs_month. The fallback revenue - costs_month is valid only when the owner said
the cost figure is ALL their costs (material included); otherwise ask for the margin first (check round: running
costs must not silently become total costs). Label which basis.
Wording: "Rent aur staff ke baad roughly {CALC_PROFIT} bachta hai." A loss is said plainly and kindly, with one cause.

## 4. breakEven -> {CALC_BREAK_EVEN_CLIENTS}
Formula: ceil(costs_month / unit profit). Per working day (optional): ceil(result / 26).
Guard: unit profit <= 0 -> no token. Result above clients_per_month -> the model says they are below break-even now.
Wording: "Kharcha nikalne ke liye mahine me {CALC_BREAK_EVEN_CLIENTS} customers chahiye."

## 5. websitePayback -> {CALC_PAYBACK_CLIENTS}, {CALC_PAYBACK_SHARE} (and _BUSINESS)
Formula: ceil((website_price + renewals in the period) / unit profit); share = that / clients_per_month. It is a
count of completed sales whose contribution equals the cost, not a time and not a forecast. Without a margin: no
token (the full bill is not contribution); ask "roughly how much of a sale is left after material?" first.
Wording: "Website ki cost roughly {CALC_PAYBACK_CLIENTS} customers ke profit ke barabar hai, yaani ek normal mahine ke
{CALC_PAYBACK_SHARE} customers." Never: "the website will bring these customers" or "recover lost enquiries".

## 6. marginCheck and minimum price -> {CALC_MARGIN_PCT}, {CALC_MARKUP_PCT}, {CALC_MIN_PRICE}
Formula: margin = (price - cost) / price; markup = (price - cost) / cost (cost > 0). Minimum price for a target
margin t, with C = costs per sale that do not depend on price (product, packing, shipping) and f = fees charged as a
share of price (gateway, marketplace commission): C / (1 - t - f), only when 1 - t - f > 0. Prices that include GST or
VAT: work on the price before tax, consistently.
Guard: t between 5 and 80 percent.
Wording: "Is product par aapka margin {CALC_MARGIN_PCT} hai (cost par {CALC_MARKUP_PCT} markup)."

## 7. orderProfit, COD vs prepaid -> {CALC_ORDER_PROFIT}, {CALC_COD_ORDER_PROFIT}
Formula (one delivered order): u_delivered = price - product cost - packing - shipping - fee% x price (COD: minus the
COD fee). A refused or failed order earns no sale: u_failed = -(shipping out + shipping back + packing + damage) +
anything recovered. Expected per order = (1 - r) x u_delivered + r x u_failed, with r = their own refusal / return
rate; model prepaid returns the same way with their prepaid return rate.
Inputs beyond the card: packing, shipping, fee %, cod_fee, refusal rate (only as the owner gives them).
Wording: "Prepaid order par roughly {CALC_ORDER_PROFIT}, COD par {CALC_COD_ORDER_PROFIT} bachta hai."

## 8. discountImpact -> {CALC_DISCOUNT_EXTRA_PCT}
Formula: with contribution margin m and discount d (both as shares of price, unit costs unchanged), extra units
needed to keep the same contribution = m / (m - d) - 1. d = m: each discounted sale contributes nothing; d > m: each
loses money (no token; say it). The result is extra units, not extra revenue.
Wording: "{CALC_DISCOUNT_EXTRA_PCT} zyada sale chahiye tab jaake profit utna hi rahega."

## 9. runway -> {CALC_RUNWAY_MONTHS}
Formula: cash they can freely use / net monthly cash burn (money out minus money in) when it is negative; else
cash / costs_month, labelled "covers running costs" (a different measure).
Guard: no burn and no costs -> no token. Under 3 months -> the model suggests reviewing costs and spend before any new
spend (a review, not an automatic cut).
Wording: "Is cash se roughly {CALC_RUNWAY_MONTHS} mahine chal sakta hai."

## 10. marketingBudget and split -> {CALC_MARKETING_SHARE}, {CALC_SPLIT_<CHANNEL>}
Today's share: marketing_month / revenue. A new budget is the owner's choice; as a starting point only, planning bands
of monthly sales: local service 3-8 percent, local shop or restaurant 2-6 percent, online product seller 6-12 percent,
B2B 2-6 percent (higher for a new business, only from money not needed for rent, stock or tax).
These bands and the default weights have no universal evidence behind them (check round): configurable, and always
second to what the owner's own records show. Never above the cash left after essential costs. Split: the budget across
their RELEVANT channels by the weights in the first line, whole amounts summing to the budget. A paid test needs a goal
and a stop rule set before spending; a tiny budget spread over many channels teaches nothing.
Wording: "{CALC_MARKETING_SHARE} of sales goes to marketing now. Split: Google {CALC_SPLIT_GOOGLE}, ..." (tokens
only), always "a starting split; we move money to what brings enquiries".

## Order for a first conversation
unitMargin -> monthlyProfit -> breakEven -> websitePayback (only if they ask about a website's worth) -> marketing
share; marginCheck / orderProfit / discountImpact for product sellers; runway only when money is tight.
