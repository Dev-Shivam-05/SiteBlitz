// Sitara's calculator: every number she quotes from a person's own business figures is computed here, never by the
// language model. The model collects the figures on the memory card (card.numbers), asks for the action "calculate",
// and writes the results only as {CALC_*} tokens that the brain fills from computeAll().
//
// Inputs (all monthly, in the person's own currency; any may be missing):
//   clients_per_month  customers / sales / admissions in a month
//   avg_ticket         what one customer pays on average (one bill, one order, one admission)
//   turnover_month     monthly sales, when they give that instead of clients x ticket
//   costs_month        running costs per month (rent, salaries, bills). Without a margin it is treated as ALL costs.
//   cost_per_client    material / product cost of one sale (variable cost)
//   margin_pct         share of one sale that is profit before running costs, 0-100
//   marketing_month    what they spend on marketing / listings today
//   enquiries_month    enquiries (calls, DMs, walk-ins asking) in a month; bookings_month: how many of them book
//   marketing_budget   a budget they want to split across channels
//   cash               money in hand / savings, for the runway
//   website_price      what a website costs them (filled by the brain from the package price for India)
// Formulas follow knowledge/calc-spec.md where it defines them; until then the plain definitions below.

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
const count = (n) => String(Math.round(n));
const pct = (n) => `${Math.round(n)}%`;

/** Profit on one sale before running costs, or null when neither a unit cost nor a margin is known. */
export function unitMargin({ avg_ticket, cost_per_client, margin_pct }) {
  const t = num(avg_ticket);
  if (t === null) return null;
  const c = num(cost_per_client), m = num(margin_pct);
  if (c !== null && c <= t) return t - c;
  if (m !== null && m <= 100) return (t * m) / 100;
  return null;
}

/** Monthly sales: given turnover, or clients x ticket. */
export function revenue({ turnover_month, clients_per_month, avg_ticket }) {
  const t = num(turnover_month);
  if (t !== null) return t;
  const c = num(clients_per_month), a = num(avg_ticket);
  return c !== null && a !== null ? c * a : null;
}

/** Monthly profit. With a margin: clients x margin - running costs; without: sales - all costs. */
export function monthlyProfit(n) {
  const costs = num(n.costs_month);
  const um = unitMargin(n);
  const clients = num(n.clients_per_month);
  if (um !== null && clients !== null) return { profit: clients * um - (costs ?? 0), basis: costs === null ? "before running costs" : "margin" };
  const rev = revenue(n);
  if (rev === null || costs === null) return null;
  return { profit: rev - costs, basis: "all costs" };
}

/** Customers a month needed to cover the running costs. */
export function breakEven(n) {
  const costs = num(n.costs_month);
  if (costs === null || costs === 0) return null;
  const um = unitMargin(n);
  const per = um ?? num(n.avg_ticket);
  if (!per) return null;
  return { clients: Math.ceil(costs / per), basis: um !== null ? "margin" : "bill" };
}

/** Customers whose profit (or, without a margin, whose bills) pays back a one-time website price. */
export function websitePayback(n) {
  const price = num(n.website_price);
  if (!price) return null;
  const um = unitMargin(n);
  const per = um ?? num(n.avg_ticket);
  if (!per) return null;
  const clients = Math.ceil(price / per);
  const monthly = num(n.clients_per_month);
  return { clients, basis: um !== null ? "margin" : "bill", share: monthly ? (clients / monthly) * 100 : null };
}

/** Margin of one sale in percent, and the markup on its cost. */
export function marginCheck(n) {
  const t = num(n.avg_ticket);
  const um = unitMargin(n);
  if (!t || um === null) return null;
  const cost = t - um;
  return { margin_pct: (um / t) * 100, markup_pct: cost > 0 ? (um / cost) * 100 : null };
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

/**
 * Split a budget across channels. `weights` maps channel -> share; without weights the budget is split equally
 * (no invented percentages: the spec or the person decides the shares).
 */
export function marketingSplit(budget, channels = [], weights = null) {
  const b = num(budget);
  const list = [...new Set((channels || []).map((c) => String(c).trim()).filter(Boolean))].slice(0, 5);
  if (!b || !list.length) return null;
  const w = list.map((c) => Math.max(0, Number(weights?.[c] ?? 1)) || 0);
  const sum = w.reduce((a, x) => a + x, 0) || list.length;
  // Whole amounts that still add up to the budget: the remainder goes to the largest share.
  const parts = w.map((x) => Math.floor((b * x) / sum));
  parts[w.indexOf(Math.max(...w))] += b - parts.reduce((a, x) => a + x, 0);
  return list.map((c, i) => ({ channel: c, amount: parts[i] }));
}

/** Token name for a channel: "Google Ads" -> CALC_SPLIT_GOOGLE_ADS. */
const chanKey = (c) => String(c).toUpperCase().normalize("NFKD").replace(/[^A-Z0-9]+/g, "_").replace(/^_|_$/g, "").slice(0, 24) || "OTHER";

/**
 * Every calculation the figures allow. Returns { tokens, lines }: tokens are {CALC_*} -> display value; lines describe
 * each result for the model's STATE block (with the token, the value and how it was worked out).
 */
export function computeAll(numbers = {}, { currency = "INR", channels = [], weights = null, websitePrices = null } = {}) {
  const n = { ...numbers };
  const m = (v) => money(v, currency);
  const tokens = {};
  const lines = [];
  const put = (key, value, line) => { tokens[key] = value; lines.push(`{${key}} = ${value}: ${line}`); };

  const rev = revenue(n);
  if (rev !== null && num(n.turnover_month) === null) put("CALC_REVENUE", m(rev), `monthly sales (${count(num(n.clients_per_month))} customers x ${m(num(n.avg_ticket))})`);
  const um = unitMargin(n);
  if (um !== null) put("CALC_UNIT_PROFIT", m(um), "profit on one customer before running costs");
  const mc = marginCheck(n);
  if (mc) put("CALC_MARGIN_PCT", pct(mc.margin_pct), "margin on one sale");
  const p = monthlyProfit(n);
  if (p) {
    put(p.profit >= 0 ? "CALC_PROFIT" : "CALC_LOSS", m(Math.abs(p.profit)),
      p.basis === "margin" ? "monthly profit after running costs" : p.basis === "all costs" ? "monthly profit (sales minus all monthly costs they gave)" : "monthly profit before running costs (running costs not known yet)");
  }
  const be = breakEven(n);
  if (be) put("CALC_BREAK_EVEN_CLIENTS", count(be.clients), be.basis === "margin" ? "customers a month needed to cover the running costs" : "customers a month whose bills cover the running costs (product costs not counted)");
  // Payback against one website price (n.website_price) or several ([suffix, price, label]: "" = Launch, "_BUSINESS").
  const prices = websitePrices?.length ? websitePrices : num(n.website_price) ? [["", num(n.website_price), "the website"]] : [];
  for (const [suffix, price, label] of prices) {
    const wp = websitePayback({ ...n, website_price: price });
    if (!wp) continue;
    put(`CALC_PAYBACK_CLIENTS${suffix}`, count(wp.clients), wp.basis === "margin"
      ? `customers whose profit pays back ${label} (${m(price)} one time)`
      : `customers whose bills add up to ${label} (${m(price)} one time; product costs not counted)`);
    if (wp.share !== null) put(`CALC_PAYBACK_SHARE${suffix}`, pct(wp.share), `those customers for ${label} as a share of one normal month's customers`);
  }
  const rw = runway(n);
  if (rw) put("CALC_RUNWAY_MONTHS", rw.months >= 10 ? count(rw.months) : (Math.floor(rw.months * 10) / 10).toString(), rw.basis === "loss" ? "months the cash lasts at the current monthly loss" : "months the cash covers the running costs");
  const split = marketingSplit(n.marketing_budget, channels, weights);
  if (split) for (const s of split) put(`CALC_SPLIT_${chanKey(s.channel)}`, m(s.amount), `share of the ${m(num(n.marketing_budget))} marketing budget for ${s.channel}${weights ? "" : " (equal split)"}`);
  // Share of enquiries that book (SOP: "<n> bookings, matlab aadhe se zyada enquiries ban rahi hain").
  const enq = num(n.enquiries_month), book = num(n.bookings_month);
  if (enq && book !== null && book <= enq) put("CALC_CONVERSION_PCT", pct((book / enq) * 100), "share of their enquiries that turn into bookings");
  if (num(n.marketing_month) !== null && rev) put("CALC_MARKETING_SHARE", pct((num(n.marketing_month) / rev) * 100), "today's marketing spend as a share of monthly sales");
  return { tokens, lines };
}

/** Clean, merged figures: a new valid number wins, an old one stays, junk is dropped. */
export const NUMBER_FIELDS = ["clients_per_month", "avg_ticket", "turnover_month", "costs_month", "cost_per_client", "margin_pct",
  "marketing_month", "marketing_budget", "cash", "enquiries_month", "bookings_month"];
export function mergeNumbers(old = {}, next = {}) {
  const out = {};
  for (const f of NUMBER_FIELDS) {
    const v = num(next?.[f]) ?? num(old?.[f]);
    if (v !== null && !(f === "margin_pct" && v > 100)) out[f] = v;
  }
  return out;
}
