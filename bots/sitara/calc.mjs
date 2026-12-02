// Sitara's calculator: every number she quotes from a person's own business figures is computed here, never by the
// language model. The model collects the figures on the memory card (card.numbers), asks for the action "calculate",
// and writes the results only as {CALC_*} tokens that the brain fills from computeAll().
// Spec: knowledge/calc-spec.md (formulas, guard ranges, wording). All figures are monthly, in the owner's own currency,
// as they gave them; results are "roughly". Missing input -> no token, never a guessed number.

/** Figures the model may put on card.numbers (all optional). website_price comes from code, never from the model. */
export const NUMBER_FIELDS = [
  "clients_per_month", "avg_ticket", "turnover_month", "costs_month", "cost_per_client", "margin_pct",
  "marketing_month", "marketing_budget", "cash", "enquiries_month", "bookings_month",
  // product sellers (calc-spec 6-8): only as the owner gives them
  "target_margin_pct", "packing_cost", "shipping_cost", "fee_pct", "cod_fee", "refusal_pct", "discount_pct",
];

const num = (v) => {
  if (v === null || v === undefined || v === "") return null;
  const n = typeof v === "number" ? v : Number(String(v).replace(/[,_\s]/g, ""));
  return Number.isFinite(n) && n >= 0 && n < 1e12 ? n : null;
};

/** Money in the person's currency: rupees in Indian grouping, other currencies as "AED 12,000". */
export function money(n, currency = "INR") {
  const r = Math.round(n);
  if (!currency || currency === "INR") return `₹${r.toLocaleString("en-IN")}`;
  return `${currency} ${r.toLocaleString("en-US")}`;
}
const count = (n) => String(Math.ceil(n - 1e-9));
const pct = (n) => `${Math.round(n)}%`;

/** Monthly sales: given turnover, or clients x ticket. */
export function revenue({ turnover_month, clients_per_month, avg_ticket }) {
  const t = num(turnover_month);
  if (t !== null) return t;
  const c = num(clients_per_month), a = num(avg_ticket);
  return c !== null && a !== null ? c * a : null;
}

/**
 * Guard ranges (calc-spec "Inputs and guard ranges"): a figure outside its range is not used until the owner confirms
 * it. Returns the names of the suspect fields.
 */
export function suspects(n = {}) {
  const v = (k) => num(n[k]);
  const out = [];
  const rev = revenue(n);
  if (v("clients_per_month") !== null && (v("clients_per_month") < 1 || v("clients_per_month") > 20000)) out.push("clients_per_month");
  if (v("avg_ticket") === 0) out.push("avg_ticket");
  if (v("avg_ticket") && v("costs_month") && v("clients_per_month") && v("avg_ticket") > 50 * (v("costs_month") / v("clients_per_month"))) out.push("avg_ticket");
  if (v("costs_month") !== null && rev && v("costs_month") > 20 * rev) out.push("costs_month");
  if (v("cost_per_client") !== null && v("avg_ticket") && v("cost_per_client") >= v("avg_ticket")) out.push("cost_per_client");
  if (v("margin_pct") !== null && (v("margin_pct") < 1 || v("margin_pct") > 95)) out.push("margin_pct");
  if (v("marketing_month") !== null && rev && v("marketing_month") > rev) out.push("marketing_month");
  if (v("bookings_month") !== null && v("enquiries_month") !== null && v("bookings_month") > v("enquiries_month")) out.push("bookings_month");
  if (v("target_margin_pct") !== null && (v("target_margin_pct") < 5 || v("target_margin_pct") > 80)) out.push("target_margin_pct");
  if (v("fee_pct") !== null && v("fee_pct") >= 60) out.push("fee_pct");
  if (v("refusal_pct") !== null && v("refusal_pct") > 90) out.push("refusal_pct");
  return [...new Set(out)];
}

/** Profit on one sale before running costs (may be zero or negative), or null when neither a cost nor a margin is known. */
export function unitMargin({ avg_ticket, cost_per_client, margin_pct }) {
  const t = num(avg_ticket);
  if (t === null) return null;
  const c = num(cost_per_client), m = num(margin_pct);
  if (c !== null) return t - c;
  if (m !== null && m <= 100) return (t * m) / 100;
  return null;
}

/** Monthly profit. With a margin: clients x unit profit - running costs; without: sales - all costs. */
export function monthlyProfit(n) {
  const costs = num(n.costs_month);
  const um = unitMargin(n);
  const clients = num(n.clients_per_month);
  if (um !== null && clients !== null) return { profit: clients * um - (costs ?? 0), basis: costs === null ? "before running costs" : "margin" };
  const rev = revenue(n);
  if (rev === null || costs === null) return null;
  return { profit: rev - costs, basis: "all costs" };
}

/** Customers a month needed to cover the running costs (none when one sale makes no profit). */
export function breakEven(n) {
  const costs = num(n.costs_month);
  if (costs === null || costs === 0) return null;
  const um = unitMargin(n);
  const per = um ?? num(n.avg_ticket);
  if (!per || per <= 0) return null;
  const clients = Math.ceil(costs / per);
  return { clients, perDay: Math.ceil(clients / 26), basis: um !== null ? "margin" : "bill", below: num(n.clients_per_month) !== null && clients > num(n.clients_per_month) };
}

/** Customers whose profit (or, without a margin, whose bills) equals a one-time website price. */
export function websitePayback(n) {
  const price = num(n.website_price);
  if (!price) return null;
  const um = unitMargin(n);
  const per = um ?? num(n.avg_ticket);
  if (!per || per <= 0) return null;
  const clients = Math.ceil(price / per);
  const monthly = num(n.clients_per_month);
  return { clients, basis: um !== null ? "margin" : "bill", share: monthly ? (clients / monthly) * 100 : null };
}

/** Margin and markup of one sale in percent (calc-spec 6). */
export function marginCheck(n) {
  const t = num(n.avg_ticket);
  const um = unitMargin(n);
  if (!t || um === null) return null;
  const cost = t - um;
  return { margin_pct: (um / t) * 100, markup_pct: cost > 0 ? (um / cost) * 100 : null };
}

/** Lowest price that keeps a target margin after product, packing, shipping and fees (calc-spec 6). */
export function minPrice(n) {
  const target = num(n.target_margin_pct);
  const product = num(n.cost_per_client);
  if (target === null || product === null || target < 5 || target > 80) return null;
  // Fees are a share of the price itself, so: price = (product + packing + shipping) / (1 - target - fee share).
  const fixed = product + (num(n.packing_cost) ?? 0) + (num(n.shipping_cost) ?? 0);
  const share = 1 - target / 100 - (num(n.fee_pct) ?? 0) / 100;
  return share > 0.05 ? fixed / share : null;
}

/** Profit on one online order, prepaid and cash-on-delivery (calc-spec 7). */
export function orderProfit(n) {
  const price = num(n.avg_ticket), product = num(n.cost_per_client);
  const packing = num(n.packing_cost), shipping = num(n.shipping_cost);
  if (price === null || product === null || (packing === null && shipping === null)) return null;
  const prepaid = price - product - (packing ?? 0) - (shipping ?? 0) - ((num(n.fee_pct) ?? 0) / 100) * price;
  const codFee = num(n.cod_fee), refusal = num(n.refusal_pct);
  // A refused COD parcel costs the shipping out and back plus the packing.
  const cod = codFee === null && refusal === null ? null
    : prepaid - (codFee ?? 0) - ((refusal ?? 0) / 100) * (2 * (shipping ?? 0) + (packing ?? 0));
  return { prepaid, cod };
}

/** Extra sales needed to keep the same profit after a discount (calc-spec 8): m / (m - d) - 1. */
export function discountImpact(n) {
  const d = num(n.discount_pct);
  const mc = marginCheck(n);
  if (d === null || !mc) return null;
  const m = mc.margin_pct / 100, dd = d / 100;
  if (dd >= m) return { losing: true };
  return { extra_pct: (m / (m - dd) - 1) * 100 };
}

/** Months the cash lasts: against the monthly loss when there is one, else against the running costs. */
export function runway(n) {
  const cash = num(n.cash);
  if (!cash) return null;
  const p = monthlyProfit(n);
  const burn = p && p.profit < 0 ? -p.profit : num(n.costs_month);
  if (!burn) return null;
  return { months: cash / burn, basis: p && p.profit < 0 ? "loss" : "costs" };
}

/** Split weight of a channel: names match case-insensitively; a channel the weights do not list gets the average. */
function weightFor(channel, weights) {
  if (!weights) return 1;
  const c = String(channel).toLowerCase();
  const key = Object.keys(weights).find((k) => k.toLowerCase() === c || c.includes(k.toLowerCase()));
  if (key) return Number(weights[key]) || 0;
  const vals = Object.values(weights).map(Number).filter((x) => x > 0);
  return vals.length ? vals.reduce((a, x) => a + x, 0) / vals.length : 1;
}

/** Split a budget across channels into whole amounts that add up; equal without weights. */
export function marketingSplit(budget, channels = [], weights = null) {
  const b = num(budget);
  const list = [...new Set((channels || []).map((c) => String(c).trim()).filter(Boolean))].slice(0, 5);
  if (!b || !list.length) return null;
  const w = list.map((c) => Math.max(0, weightFor(c, weights)));
  const sum = w.reduce((a, x) => a + x, 0);
  const parts = w.map((x) => Math.floor(sum ? (b * x) / sum : b / list.length));
  parts[w.indexOf(Math.max(...w))] += b - parts.reduce((a, x) => a + x, 0);
  return list.map((c, i) => ({ channel: c, amount: parts[i] }));
}

// Planning bands for a new marketing budget, as a share of monthly sales (calc-spec 10): a starting point only.
const BANDS = { service: [3, 8, "local service"], shop: [2, 6, "local shop or restaurant"], online: [6, 12, "online product seller"], b2b: [2, 6, "B2B business"] };

/** Trade -> budget band segment (calc-spec 10), from the card's business type and services. */
export function segmentOf(card = {}) {
  const t = `${card.business_type || ""} ${(card.services || []).join(" ")}`.toLowerCase();
  if (!t.trim()) return null;
  if (/export|wholesal|manufactur|b2b|trader|distribut|supplier|industr/.test(t)) return "b2b";
  if (/online|e-?commerce|instagram (shop|store)|meesho|amazon|flipkart|d2c|reseller/.test(t)) return "online";
  if (/shop|store|boutique|restaurant|cafe|bakery|sweet|kirana|retail|jewel|garment|dhaba|hotel/.test(t)) return "shop";
  return "service";
}

/** Token name for a channel: "Google Ads" -> CALC_SPLIT_GOOGLE_ADS. */
const chanKey = (c) => String(c).toUpperCase().normalize("NFKD").replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 24) || "OTHER";

/**
 * Every calculation the figures allow. Returns { tokens, lines, suspects }: tokens are {CALC_*} -> display value; lines
 * describe each result (and each NOTE) for the model's STATE block. Options: currency, channels, weights, websitePrices
 * ([suffix, price, label]), segment (service | shop | online | b2b: the budget band), skip (fields to leave out, e.g.
 * figures outside their guard range that the owner has not confirmed yet).
 */
export function computeAll(numbers = {}, { currency = "INR", channels = [], weights = null, websitePrices = null, segment = null, skip = [] } = {}) {
  const n = { ...numbers };
  for (const k of skip || []) delete n[k];
  const m = (v) => money(v, currency);
  const tokens = {};
  const lines = [];
  const put = (key, value, line) => { tokens[key] = value; lines.push(`{${key}} = ${value}: ${line}`); };
  const note = (line) => lines.push(`NOTE: ${line}`);

  const rev = revenue(n);
  if (rev !== null && num(n.turnover_month) === null) put("CALC_REVENUE", m(rev), `monthly sales (${count(num(n.clients_per_month))} customers x ${m(num(n.avg_ticket))})`);
  const um = unitMargin(n);
  if (um !== null && um > 0) put("CALC_UNIT_PROFIT", m(um), "profit on one customer before running costs");
  if (um !== null && um <= 0) note("one sale makes no profit (its cost is at or above the price): the price or the costs need fixing first; there is no break-even or payback");
  const mc = marginCheck(n);
  if (mc && um > 0) {
    put("CALC_MARGIN_PCT", pct(mc.margin_pct), "margin on one sale");
    if (mc.markup_pct !== null && num(n.cost_per_client) !== null) put("CALC_MARKUP_PCT", pct(mc.markup_pct), "markup on the cost of one sale");
  }
  const mp = minPrice(n);
  if (mp) put("CALC_MIN_PRICE", m(Math.ceil(mp)), `lowest price that keeps a ${num(n.target_margin_pct)}% margin after product, packing, shipping and fees`);
  const p = monthlyProfit(n);
  if (p) {
    put(p.profit >= 0 ? "CALC_PROFIT" : "CALC_LOSS", m(Math.abs(p.profit)),
      p.basis === "margin" ? "monthly profit after running costs" : p.basis === "all costs" ? "monthly profit (sales minus all monthly costs they gave)" : "monthly profit before running costs (running costs not known yet)");
    if (p.profit < 0) note("they make a loss each month: say it plainly and kindly, with one cause");
  }
  const be = breakEven(n);
  if (be) {
    put("CALC_BREAK_EVEN_CLIENTS", count(be.clients), be.basis === "margin" ? "customers a month needed to cover the running costs" : "customers a month whose bills cover the running costs (product costs not counted)");
    put("CALC_BREAK_EVEN_PER_DAY", count(be.perDay), "the same per working day (26 a month)");
    if (be.below) note("they are below break-even now (fewer customers than needed)");
  }
  // Payback against one website price (n.website_price) or several ([suffix, price, label]: "" = Launch, "_BUSINESS").
  const prices = websitePrices?.length ? websitePrices : num(n.website_price) ? [["", num(n.website_price), "the website"]] : [];
  for (const [suffix, price, label] of prices) {
    // With only their monthly sales (us-tx-houston-plumber-numbers: "$45k a month, is it worth it?") the honest number is
    // the one-time price as a share of one month's sales.
    if (rev) put(`CALC_PRICE_SHARE_OF_SALES${suffix}`, rev * 0.01 > price ? "under 1%" : pct((price / rev) * 100), `${label} (${m(price)} one time) as a share of one month's sales`);
    const wp = websitePayback({ ...n, website_price: price });
    if (!wp) continue;
    put(`CALC_PAYBACK_CLIENTS${suffix}`, count(wp.clients), wp.basis === "margin"
      ? `customers whose profit equals ${label} (${m(price)} one time); not customers the site will bring`
      : `customers whose bills add up to ${label} (${m(price)} one time; product costs not counted); not customers the site will bring`);
    if (wp.share !== null) put(`CALC_PAYBACK_SHARE${suffix}`, pct(wp.share), `those customers for ${label} as a share of one normal month's customers`);
  }
  const op = orderProfit(n);
  if (op) {
    put("CALC_ORDER_PROFIT", m(op.prepaid), "profit on one prepaid online order after product, packing, shipping and fees");
    if (op.cod !== null) put("CALC_COD_ORDER_PROFIT", m(op.cod), "profit on one cash-on-delivery order, counting the COD fee and refused orders");
  }
  const di = discountImpact(n);
  if (di?.losing) note(`a ${num(n.discount_pct)}% discount is at or above their margin: every discounted sale loses money`);
  else if (di) put("CALC_DISCOUNT_EXTRA_PCT", pct(di.extra_pct), `extra sales needed after a ${num(n.discount_pct)}% discount to keep the same profit`);
  const rw = runway(n);
  if (rw) {
    put("CALC_RUNWAY_MONTHS", rw.months >= 10 ? String(Math.floor(rw.months)) : (Math.floor(rw.months * 10) / 10).toString(), rw.basis === "loss" ? "months the cash lasts at the current monthly loss" : "months the cash covers the running costs");
    if (rw.months < 3) note("under 3 months of cash: suggest cutting costs before any new spend");
  }
  const enq = num(n.enquiries_month), book = num(n.bookings_month);
  if (enq && book !== null && book <= enq) put("CALC_CONVERSION_PCT", pct((book / enq) * 100), "share of their enquiries that turn into bookings");
  if (num(n.marketing_month) !== null && rev) put("CALC_MARKETING_SHARE", pct((num(n.marketing_month) / rev) * 100), "today's marketing spend as a share of monthly sales");
  const band = BANDS[segment];
  if (band && rev) {
    put("CALC_BUDGET_LOW", m(Math.round((rev * band[0]) / 100)), `a starting-point monthly marketing budget for a ${band[2]} (${band[0]}% of sales), only from money not needed for rent, stock or tax`);
    put("CALC_BUDGET_HIGH", m(Math.round((rev * band[1]) / 100)), `the top of that starting band (${band[1]}% of sales)`);
  }
  const split = marketingSplit(n.marketing_budget, channels, weights);
  if (split) for (const s of split) put(`CALC_SPLIT_${chanKey(s.channel)}`, m(s.amount), `share of the ${m(num(n.marketing_budget))} budget for ${s.channel} (a starting split; move money to what brings enquiries)`);
  return { tokens, lines, suspects: suspects(numbers) };
}

/** Clean, merged figures: a new valid number wins, an old one stays, junk is dropped. */
export function mergeNumbers(old = {}, next = {}) {
  const out = {};
  for (const f of NUMBER_FIELDS) {
    const v = num(next?.[f]) ?? num(old?.[f]);
    if (v !== null && !(/_pct$/.test(f) && v > 100)) out[f] = v;
  }
  return out;
}
