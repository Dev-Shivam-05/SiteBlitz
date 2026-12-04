import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

/* Sitara (bots/sitara): the calculator must give the numbers she quotes, the knowledge loader must pick only what fits
   one person and stay inside its budget (and work with no files at all), and the plain-code checks must catch the
   robotic and re-asking replies. No model is called here. */

// A fixture knowledge folder; the loader reads its folder from SITARA_KNOWLEDGE_DIR at import time.
const dir = mkdtempSync(join(tmpdir(), "sitara-kn-"));
mkdirSync(join(dir, "countries", "in-states"), { recursive: true });
writeFileSync(join(dir, "countries", "IN.json"), JSON.stringify({ name: "India", currency: "INR", how_owners_decide: "family first", sources: ["x"] }));
writeFileSync(join(dir, "countries", "AE.json"), JSON.stringify({ name: "United Arab Emirates", aliases: ["Dubai"], currency: "AED", design_density: "clean, airy" }));
writeFileSync(join(dir, "countries", "in-states", "gujarat.json"), JSON.stringify({ name: "Gujarat", code: "GJ", cities: ["Surat", "Vadodara"], tone: "warm Gujarati" }));
writeFileSync(join(dir, "decisions.md"), "# Decisions\n\n## Legal and money papers\nGST: check the official portal.\n\n## Delivery and returns\nUse a courier aggregator.\n");
writeFileSync(join(dir, "sales-sop.md"), "# SOP\n\n## Core\nHelp first, sell second.\n\n## Long part\n" + "x ".repeat(5000));

// The bot is plain JS: its inferred types are too narrow for these assertions (e.g. tokens typed as {}).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let calc: any, know: any, brain: any;
beforeAll(async () => {
  process.env.SITARA_KNOWLEDGE_DIR = dir;
  calc = await import("../bots/sitara/calc.mjs");
  know = await import("../bots/sitara/knowledge.mjs");
  brain = await import("../bots/sitara/brain.mjs");
}, 60_000);

describe("calc.mjs", () => {
  it("works out sales, profit, break-even and website payback from a salon's figures", () => {
    const { tokens } = calc.computeAll({ clients_per_month: 120, avg_ticket: 800, costs_month: 60000 },
      { websitePrices: [["", 7999, "Launch"], ["_BUSINESS", 17999, "Business"]] });
    expect(tokens.CALC_REVENUE).toBe("₹96,000");
    expect(tokens.CALC_PROFIT).toBe("₹36,000");
    expect(tokens.CALC_BREAK_EVEN_CLIENTS).toBe("75");
    expect(tokens.CALC_PAYBACK_CLIENTS).toBe("10");
    expect(tokens.CALC_PAYBACK_CLIENTS_BUSINESS).toBe("23");
    expect(tokens.CALC_PAYBACK_SHARE).toBe("8%");
  });

  it("uses the margin when known, reports a loss, and the runway against the loss", () => {
    const { tokens } = calc.computeAll({ clients_per_month: 100, avg_ticket: 500, margin_pct: 40, costs_month: 30000, cash: 50000 });
    expect(tokens.CALC_UNIT_PROFIT).toBe("₹200");
    expect(tokens.CALC_LOSS).toBe("₹10,000");
    expect(tokens.CALC_PROFIT).toBeUndefined();
    expect(tokens.CALC_BREAK_EVEN_CLIENTS).toBe("150");
    expect(tokens.CALC_RUNWAY_MONTHS).toBe("5");
  });

  it("formats other currencies with their code and never in rupees", () => {
    const { tokens } = calc.computeAll({ clients_per_month: 300, avg_ticket: 25, cost_per_client: 10, costs_month: 4000 }, { currency: "AED" });
    expect(tokens.CALC_REVENUE).toBe("AED 7,500");
    expect(tokens.CALC_MARGIN_PCT).toBe("60%");
    expect(Object.values(tokens).join(" ")).not.toContain("₹");
  });

  it("splits a budget into whole amounts that add up, equally without weights", () => {
    const split = calc.marketingSplit(10000, ["Instagram", "Google", "WhatsApp"])!;
    expect(split.reduce((a: number, s: { amount: number }) => a + s.amount, 0)).toBe(10000);
    const w = calc.marketingSplit(10000, ["Instagram", "Google"], { Instagram: 3, Google: 1 })!;
    expect(w.map((s: { amount: number }) => s.amount)).toEqual([7500, 2500]);
  });

  it("follows calc-spec for product sellers: markup, minimum price, prepaid vs COD order, discount impact", () => {
    const { tokens, lines } = calc.computeAll({ avg_ticket: 1000, cost_per_client: 600, packing_cost: 30, shipping_cost: 70, fee_pct: 2,
      cod_fee: 40, refusal_pct: 20, target_margin_pct: 30, discount_pct: 10 });
    expect(tokens.CALC_MARGIN_PCT).toBe("40%");
    expect(tokens.CALC_MARKUP_PCT).toBe("67%");
    expect(tokens.CALC_MIN_PRICE).toBe("₹1,030"); // 700 / (1 - 0.30 - 0.02) = 1029.4 -> rounds up to the whole rupee
    expect(tokens.CALC_ORDER_PROFIT).toBe("₹280"); // 1000 - 600 - 30 - 70 - 20
    expect(tokens.CALC_COD_ORDER_PROFIT).toBe("₹206"); // 280 - 40 - 0.2 x (140 + 30)
    expect(tokens.CALC_DISCOUNT_EXTRA_PCT).toBe("33%"); // 0.4 / 0.3 - 1
    expect(lines.some((l: string) => l.startsWith("NOTE"))).toBe(false);
  });

  it("gives no break-even or payback when a sale makes no profit, and notes a discount above the margin", () => {
    const r = calc.computeAll({ clients_per_month: 50, avg_ticket: 500, cost_per_client: 520, costs_month: 10000, discount_pct: 50 },
      { websitePrices: [["", 7999, "Launch"]] });
    expect(r.tokens.CALC_BREAK_EVEN_CLIENTS).toBeUndefined();
    expect(r.tokens.CALC_PAYBACK_CLIENTS).toBeUndefined();
    expect(r.lines.join(" ")).toContain("no profit");
  });

  it("flags figures outside the guard ranges and skips them until confirmed", () => {
    expect(calc.suspects({ clients_per_month: 50000, margin_pct: 99, bookings_month: 9, enquiries_month: 5 }))
      .toEqual(expect.arrayContaining(["clients_per_month", "margin_pct", "bookings_month"]));
    expect(calc.computeAll({ clients_per_month: 50000, avg_ticket: 100 }, { skip: ["clients_per_month"] }).tokens.CALC_REVENUE).toBeUndefined();
  });

  it("splits by the calc-spec weights, case-insensitively, average weight for unlisted channels", () => {
    const w = { Google: 30, Instagram: 25, WhatsApp: 20, Referrals: 15, Facebook: 10 };
    const s = calc.marketingSplit(10000, ["instagram", "word of mouth", "Google Maps"], w)!;
    expect(s.map((x: { amount: number }) => x.amount)).toEqual([3333, 2666, 4001]);
    expect(calc.segmentOf({ business_type: "beauty parlour" })).toBe("service");
    expect(calc.computeAll({ turnover_month: 100000 }, { segment: "shop" }).tokens.CALC_BUDGET_HIGH).toBe("₹6,000");
  });

  it("gives the share of enquiries that book", () => {
    expect(calc.computeAll({ enquiries_month: 60, bookings_month: 35 }).tokens.CALC_CONVERSION_PCT).toBe("58%");
  });

  it("gives nothing it cannot compute and merges figures without losing old ones", () => {
    expect(calc.computeAll({ clients_per_month: 50 }).lines).toEqual([]);
    expect(calc.mergeNumbers({ clients_per_month: 50, avg_ticket: 300 }, { avg_ticket: null, costs_month: "20,000", margin_pct: 140 }))
      .toEqual({ clients_per_month: 50, avg_ticket: 300, costs_month: 20000 });
  });
});

describe("knowledge.mjs", () => {
  it("maps places to countries, currencies and Indian states", () => {
    expect(know.countryCode("Dubai")).toBe("AE");
    expect(know.countryCode(null, "Surat")).toBe("IN");
    expect(know.countryCode("ae")).toBe("AE");
    expect(know.currencyOf({ city: "Dubai Marina" })).toBe("AED");
    expect(know.currencyOf({})).toBe("INR");
    expect(know.stateCard({ city: "Vadodara" })?.file).toContain("gujarat.json");
    expect(brain.isIndia("Gujarat")).toBe(true);
    expect(brain.isIndia("UAE")).toBe(false);
  });

  it("injects the country + state card, the SOP core and only the decision area in play", () => {
    const k = know.knowledgeFor({ country: "India", city: "Surat" }, { userText: "GST registration zaruri hai?" });
    expect(k.sources).toEqual(expect.arrayContaining(["sales-sop.md", "countries/IN.json", "countries/in-states/gujarat.json", "decisions.md"]));
    expect(k.text).toContain("Help first, sell second.");
    expect(k.text).toContain("official portal");
    expect(k.text).not.toContain("courier aggregator");
    expect(k.text).not.toContain("sources");
    expect(k.chars).toBeLessThanOrEqual(know.BUDGET_CHARS + 200);
  });

  it("adds the SOP sections for the moment: objections, individuals, their trade's value story", () => {
    const secs = know.sections("## Core\nc\n\n## Objection playbook\nobj\n\n## Individuals: portfolio sites\nind\n\n## Value stories per trade\n- Salon / parlour: one link\n- Gym: plans");
    const hist = [{ role: "user", text: "a" }, { role: "assistant", text: "b" }];
    expect(know.sopSections(secs, { business_type: "beauty parlour" }, "bahut mehenga hai", hist).join(" ")).toMatch(/obj.*Salon/s);
    expect(know.sopSections(secs, {}, "main student hoon, job chahiye", hist).join(" ")).toContain("ind");
    expect(know.sopSections(secs, {}, "theek hai", hist)).toEqual([]);
  });

  it("falls back when a country has no card and works with no folder at all", () => {
    expect(know.knowledgeFor({ country: "Peru" }, { userText: "hola" }).text).toContain("No research card");
    expect(know.designHint({ city: "Dubai" })).toContain("clean, airy");
    process.env.SITARA_KNOWLEDGE_DIR = join(dir, "missing");
    const k = know.knowledgeFor({ country: "India", city: "Surat", business_type: "salon" }, { userText: "GST?" });
    expect(k.sources).toEqual([]);
    expect(k.text.length).toBeLessThan(400);
    process.env.SITARA_KNOWLEDGE_DIR = dir;
  });
});

describe("brain checks", () => {
  const base = { intents: ["other"], actions: [], asks_for: null, spoken: "" };
  const ctx = { userText: "hmm theek hai", userScript: "latin", card: {}, india: true, historyText: "", tokens: {}, sitaraSaid: "", specialAllowed: false };

  it("flags software / call-centre phrases, lists and two questions as style issues", () => {
    const issues = brain.check({ ...base, bubbles: ["Thank you for reaching out! How can I help you today?", "- point one\n- point two?"] }, ctx);
    expect(issues.some((i: string) => i.includes("software or a call centre"))).toBe(true);
    expect(issues.some((i: string) => i.includes("list, bullet"))).toBe(true);
    // Since 2026-12-03 two questions are not a check issue: reply() keeps only the last one (oneQuestion).
    expect(brain.oneQuestion(["Kaise ho?", "Website chahiye?"]).dropped).toBe(1);
  });

  it("never asks the audience twice or a business figure already on the card", () => {
    const card = { audience_asked: true, numbers: { clients_per_month: 120 } };
    expect(brain.check({ ...base, bubbles: ["Aapke customers kaun hain?"], asks_for: "audience" }, { ...ctx, card }).some((i: string) => i.includes("audience again"))).toBe(true);
    expect(brain.check({ ...base, bubbles: ["Mahine me kitne clients?"], asks_for: "clients_per_month" }, { ...ctx, card }).some((i: string) => i.includes("already has it"))).toBe(true);
  });

  it("lets calculator results through only as known numbers", () => {
    const tokens = { CALC_PROFIT: "₹36,000" };
    const typed = { ...base, intents: ["business_numbers"], bubbles: ["Aapka profit roughly ₹36,000 mahina hai."] };
    expect(brain.check(typed, { ...ctx, userText: "batao", tokens, historyText: "₹36,000" }).some((i: string) => i.includes("number outside tokens"))).toBe(false);
    expect(brain.check(typed, { ...ctx, userText: "batao" }).some((i: string) => i.includes("number outside tokens"))).toBe(true);
  });

  it("states the Launch inclusions the owner asked for", () => {
    expect(brain.TOKENS.LAUNCH_PREVIEW_DAYS).toBe("2");
  });

  it("catches invented thresholds and rates, allows the ones they or the knowledge gave", () => {
    const gst = { ...base, intents: ["advice_request"], bubbles: ["GST sirf jab turnover 12 lakh se upar ho, rate 18% hai."] };
    const hit = brain.check(gst, { ...ctx, userText: "GST zaruri hai?" }).find((i: string) => i.includes("figure nobody gave you"));
    expect(hit).toContain("12 lakh");
    expect(hit).toContain("18%");
    expect(brain.check(gst, { ...ctx, userText: "GST zaruri hai?", historyText: "threshold 12 lakh; rate 18 %" })
      .some((i: string) => i.includes("figure nobody gave you"))).toBe(false);
  });

  it("accepts the balance said as 'abhi X baaki hai' but not an advance typed as the balance", () => {
    const tokens = { ORDER_ADVANCE: "₹9,000", ORDER_BALANCE: "₹8,999" };
    const c2 = { ...ctx, userText: "kitna baaki?", tokens, historyText: "₹9,000 ₹8,999", hasOrder: true };
    const ok = { ...base, bubbles: ["Total ₹17,999 hai, isliye abhi ₹8,999 baaki hai jo site ready hone ke baad dena hai."] };
    const bad = { ...base, bubbles: ["Advance ₹8,999 dena hai."] };
    expect(brain.check(ok, c2).some((i: string) => i.includes("typed an advance/balance"))).toBe(false);
    expect(brain.check(bad, c2).some((i: string) => i.includes("typed an advance/balance"))).toBe(true);
  });

  it("flags an assumed gender but not a feminine noun", () => {
    const g = (t: string) => brain.check({ ...base, bubbles: [t] }, ctx).some((i: string) => i.includes("assumed the customer"));
    expect(g("Achha, toh aap abhi soch rahi hain.")).toBe(true);
    expect(g("Achha, toh aap abhi soch rahe hain.")).toBe(false);
    expect(g("Aapki website ready ho gayi hai.")).toBe(false);
  });

  it("answers a woman who speaks of herself in the feminine without a gender flag", () => {
    const out = { ...base, bubbles: ["FSSAI zaroori hai kyunki aap khana bech rahi hain."] };
    expect(brain.check(out, { ...ctx, userFem: true }).some((i: string) => i.includes("assumed the customer"))).toBe(false);
  });

  it("spots a preview promise, and a second one or a remake with nothing to change after it was sent", () => {
    expect(brain.promisesPreview("Ek free homepage preview bana rahi hoon, ek minute.")).toBe(true);
    expect(brain.promisesPreview("તમારું પાર્લરનું નામ શું છે? એક મિનિટમાં ફ્રી પ્રિવ્યૂ બનાવી દેશ.")).toBe(true);
    expect(brain.promisesPreview("Preview pasand aaya?")).toBe(false);
    const say = { ...base, bubbles: ["Ek free homepage preview bana rahi hoon, ek minute."] };
    expect(brain.check(say, ctx).some((i: string) => i.includes("preview"))).toBe(false);
    expect(brain.check(say, { ...ctx, previewSent: true }).some((i: string) => i.includes("already sent"))).toBe(true);
    expect(brain.check({ ...base, bubbles: ["Theek hai."], actions: ["remake_preview"], card: {} }, { ...ctx, previewSent: true })
      .some((i: string) => i.includes("without a change"))).toBe(true);
  });

  it("catches a Roman Hindi answer to an English message, not the other way round", () => {
    const en = { ...ctx, userText: "Hi, saw your ad. I run a dental clinic in Pune. Can you do it in 2 days?" };
    const lang = (t: string, c = en) => brain.check({ ...base, bubbles: [t] }, c).some((i: string) => i.includes("answer in English"));
    expect(lang("Do din me poori site ready hona mushkil hai, kyunki hum design aur details aaram se theek karte hain.")).toBe(true);
    expect(lang("A one-page site is ready in 2 working days once we have everything; send me the details and I will start.")).toBe(false);
    expect(lang("Haan ji, ho jayega.", { ...ctx, userText: "kitne din me ban jayegi website?" })).toBe(false);
  });

  it("records the special price when it is offered as a typed amount", () => {
    expect(brain.offersSpecial({ bubbles: ["Aapke liye ek baar ka special price: Launch ₹6,999, yaani ₹3,500 + ₹3,499."], actions: [] })).toBe(true);
    expect(brain.offersSpecial({ bubbles: ["Launch {SPECIAL_LAUNCH_PRICE}"], actions: [] })).toBe(true);
    expect(brain.offersSpecial({ bubbles: ["Launch ₹7,999 hai."], actions: [] })).toBe(false);
  });

  it("fills tokens safely when called through .map (index as second argument)", () => {
    expect(["a {CALC_COSTS} b"].map(brain.fillTokens)).toEqual(["a {CALC_COSTS} b"]);
  });

  it("does not double the currency a token already carries", () => {
    expect(brain.fillTokens("profit roughly AED {CALC_PROFIT}", { CALC_PROFIT: "AED 7,200" })).toBe("profit roughly AED 7,200");
    expect(brain.fillTokens("Rs. {X} only", { X: "₹7,999" })).toBe("₹7,999 only");
  });
});

describe("international pricing in the brain (offer.ts INTL_TIERS via pricing.mjs)", () => {
  const base = { intents: ["price"], actions: [], asks_for: null, spoken: "" };
  const ctxFor = (code: string) => {
    const tokens = brain.personTokens({}, code);
    return { userText: "How much is it?", userScript: "latin", card: {}, india: code === "IN", tokens, sitaraSaid: "",
      historyText: Object.values(tokens).join(" "), specialAllowed: false, code, currency: code === "IN" ? "INR" : "USD" };
  };

  it("keeps India exactly as before", () => {
    const t = brain.personTokens({}, "IN");
    expect([t.LAUNCH_PRICE, t.LAUNCH_SPLIT, t.BUSINESS_PRICE, t.SPECIAL_LAUNCH_PRICE, t.EXTRA_PAGE_PRICE])
      .toEqual(["₹7,999", "₹4,000 + ₹3,999", "₹17,999", "₹6,999", "₹2,500"]);
    expect(brain.codeOf({ country: "India", city: "Surat" })).toBe("IN");
    expect(brain.codeOf({})).toBe("IN");
    expect(brain.specialNumbers("IN")).toEqual([6999, 15999, 3499]);
  });

  it.each([["AE", "A", "United Arab Emirates", "US$299", /^about AED/], ["MY", "B", "Malaysia", "US$199", /^about MYR/], ["NG", "C", "Nigeria", "US$109", /^about NGN/]])(
    "%s pays tier %s in US dollars with a local hint", (code, tier, country, launch, hint) => {
      expect(brain.codeOf({ country })).toBe(code);
      const t = brain.personTokens({}, code);
      expect(t.LAUNCH_PRICE).toBe(launch);
      expect(t.LAUNCH_LOCAL).toMatch(hint);
      const terms = brain.termsFor("launch", { special: true, extra_pages: 1 }, code);
      expect(terms).toMatchObject({ currency: "USD", tier });
      expect(terms.advance + terms.balance).toBe(terms.total);
    });

  it("a foreign country the code cannot map pays the default USD tier, never rupees", () => {
    expect(brain.codeOf({ country: "Peru" })).toBe("ZZ");
    expect(brain.personTokens({}, "ZZ").LAUNCH_PRICE).toMatch(/^US\$/);
  });

  it("price tokens pass for a foreigner; rupees, a typed USD advance and an early special do not", () => {
    const c = ctxFor("AE");
    expect(brain.check({ ...base, bubbles: ["For Crumb & Co it is {LAUNCH_PRICE} ({LAUNCH_LOCAL}), one time, no monthly fee."] }, c)).toEqual([]);
    expect(brain.check({ ...base, bubbles: ["It is ₹7,999 one time."] }, c).some((i: string) => i.includes("Indian price"))).toBe(true);
    expect(brain.check({ ...base, bubbles: ["Advance US$149 now, the rest later."] }, c).some((i: string) => i.includes("typed an advance"))).toBe(true);
    expect(brain.check({ ...base, bubbles: ["Special for you: US$259."] }, c).some((i: string) => i.includes("before it was unlocked"))).toBe(true);
    expect(brain.check({ ...base, bubbles: ["Special for you: US$99."] }, ctxFor("NG")).some((i: string) => i.includes("before it was unlocked"))).toBe(true);
  });

  it("counts English pushbacks from foreign customers", () => {
    const out = { intents: ["price_pushback"] };
    for (const t of ["I really can't pay that, please reduce it", "Too pricey for us", "Can we negotiate?", "That is out of my budget"]) {
      expect(brain.isPushback(out, t), t).toBe(true);
    }
  });

  it("order facts keep the order's currency", () => {
    const o = brain.orderFacts({ id: "SB-1003", state: "confirmed", package: "launch", stage: 0, history: [], terms: { total: 299, advance: 150, balance: 149, currency: "USD", tier: "A" } });
    expect([o.tokens.ORDER_TOTAL, o.tokens.ORDER_ADVANCE, o.tokens.STILL_TO_PAY]).toEqual(["US$299", "US$150", "US$299"]);
    expect(o.text).toMatch(/payment link/i);
    expect(o.text).not.toMatch(/UPI ID/);
  });
});

describe("eval fixes 2026-12-02 (in-gj-ahmedabad-student, lab memory)", () => {
  const base = { intents: ["other"], actions: [], asks_for: null, spoken: "" };
  const ctx = { userText: "kya aap portfolio sites banate ho?", userScript: "latin", card: {}, india: true, historyText: "", tokens: {}, sitaraSaid: "", specialAllowed: false };
  const has = (bubbles: string[], what: string, c = ctx, extra = {}) => brain.check({ ...base, ...extra, bubbles }, c).some((i: string) => i.includes(what));

  it("never says a domain is included", () => {
    expect(has(["Launch package me aapko aapka apna domain, logo aur colours milta hai."], "domain is included")).toBe(true);
    expect(has(["Domain aapke apne naam pe hoga, uska saal ka kharcha alag hai."], "domain is included")).toBe(false);
  });

  it("no internal words, no 'bhai' they did not use", () => {
    expect(has(["Aapke liye ek special price unlock kiya hai."], "internal word")).toBe(true);
    expect(has(["Haan bhai, portfolio site banti hai."], "called them")).toBe(true);
    expect(has(["Haan bhai, portfolio site banti hai."], "called them", { ...ctx, userText: "bhai portfolio banate ho?" })).toBe(false);
  });

  it("answers a doubt by name and with a word of their business", () => {
    const card = { name: "Riya", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", services: ["bridal makeup"] };
    const generic = ["Instagram pe aapka kaam dikhta hai, woh badi baat hai.", "Website ek aisi jagah hai jahan aapka naam hota hai, aur Instagram ya Google wahan point karte hain."];
    const c = { ...ctx, card, userText: "accha par mere customers to instagram se hi aate hai. website kyu banau?" };
    expect(has(generic, "by name", c, { intents: ["value_question"] })).toBe(true);
    expect(has(generic, "THEIR business", c, { intents: ["value_question"] })).toBe(true);
    const good = ["Riya ji, Instagram pe aapka bridal kaam dikhta hai, woh badi baat hai.", "Website woh ek jagah hai jo Saanjh Beauty Salon ke naam pe ho, aur Instagram wahan point kare."];
    expect(has(good, "by name", c, { intents: ["value_question"] }) || has(good, "THEIR business", c, { intents: ["value_question"] })).toBe(false);
  });
});

describe("eval fix loop 2026-12-02 (13 failing scenarios on a66015e)", () => {
  const base = { intents: ["other"], actions: [], asks_for: null, spoken: "" };
  const tokensIN = () => brain.personTokens({}, "IN");
  const ctx = { userText: "price?", userScript: "latin", card: {}, india: true, historyText: "", tokens: {}, sitaraSaid: "", specialAllowed: false };
  const has = (bubbles: string[], what: string, c: object = ctx) => brain.check({ ...base, bubbles }, c).some((i: string) => i.includes(what));

  it("domain claims in the eval wording (in-dl-jobseeker, us-ny-jobseeker)", () => {
    expect(has(["Isme aapka apna domain, WhatsApp aur call buttons, aur basic SEO bhi set-up hota hai."], "domain is included")).toBe(true);
    expect(has(["It is a one-time fee, which includes your own name as the domain and your custom colours."], "domain is included")).toBe(true);
  });

  it("a wrong amount next to a package name (in-dl-jobseeker: Launch ₹8,000)", () => {
    const t = tokensIN();
    const c = { ...ctx, tokens: t, historyText: "8000 " + Object.values(t).join(" ") };
    expect(has(["Aapke liye Launch package (₹8,000) hi perfect hai."], "wrong amount for Launch", c)).toBe(true);
    expect(has(["Launch package ₹7,999 ka hai, shuru me ₹4,000."], "wrong amount", c)).toBe(false);
  });

  it("online booking, email and team hand-offs (ae-sharjah-garage-ar, au-melbourne, id-bali, us-tx-houston)", () => {
    expect(has(["الموقع بيساعد أصحاب السيارات في الشارقة يعرفوا تخصصكم ويحجزوا موعد بضغطة زر."], "online booking", { ...ctx, userScript: "arabic" })).toBe(true);
    expect(has(["I've sent the details for our packages to your email, Dave."], "by email")).toBe(true);
    expect(has(["Saya akan segera diskusikan dengan tim dan kirimkan rincian harganya di sini ya."], "handed over")).toBe(true);
    expect(has(["I have logged this for our founders and will share the price here."], "handed over")).toBe(true);
  });

  it("a second 'working on your price' promise is flagged (in-rj-udaipur-homestay-booking)", () => {
    const said = "I am working on the exact scope and price for this right now, and I will send it to you here in writing as soon as it is ready.";
    expect(has(["I am finalizing the exact price and launch timeline for your booking system right now."], "already promised", { ...ctx, sitaraSaid: said })).toBe(true);
  });

  it("monthly sales alone give the price as a share of a month's sales (us-tx-houston-plumber-numbers)", () => {
    const { tokens } = calc.computeAll({ turnover_month: 45000 }, { currency: "USD", websitePrices: [["", 299, "Launch"], ["_BUSINESS", 649, "Business"]] });
    expect(tokens.CALC_PRICE_SHARE_OF_SALES).toBe("under 1%");
    expect(tokens.CALC_PRICE_SHARE_OF_SALES_BUSINESS).toBe("1%");
  });
});

describe("live e2e 2026-12-02: first message from abroad", () => {
  it("rupees are caught when only the reply's own card names the foreign country", () => {
    const out = { intents: ["price"], actions: [], asks_for: null, spoken: "", card: { country: "UAE", city: "Dubai Marina" },
      bubbles: ["For Crumb & Co, our Launch package is ₹7,999, and Business is ₹17,999."] };
    const ctx = { userText: "Hi, I run a bakery called Crumb & Co in Dubai Marina. How much would a website cost?", userScript: "latin", card: {},
      india: undefined, historyText: "₹7,999 ₹17,999", tokens: brain.personTokens({}, "IN"), sitaraSaid: "", specialAllowed: false };
    expect(brain.check(out, ctx).some((i: string) => i.includes("Indian price"))).toBe(true);
    expect(brain.codeOf({ country: "UAE", city: "Dubai Marina" })).toBe("AE");
  });
});

describe("owner review 2026-12-02: no AI self-label, hint on its own amount, price-first reply", () => {
  const base = { intents: ["price"], actions: [], asks_for: null, spoken: "" };
  const ctxFor = (code: string, userText: string) => {
    const tokens = brain.personTokens({}, code);
    return { userText, userScript: "latin", card: {}, india: code === "IN", tokens, sitaraSaid: "", historyText: Object.values(tokens).join(" "),
      specialAllowed: false, code, currency: code === "IN" ? "INR" : "USD" };
  };

  it("the hint value equals the converted adjacent amount", async () => {
    const pricing = await import("../bots/sitara/pricing.mjs");
    const t = brain.personTokens({}, "AE");
    expect(t.LAUNCH_PRICE_WITH_LOCAL).toBe(`US$299 (${pricing.localHint("AE", 299)})`);
    expect(t.BUSINESS_PRICE_WITH_LOCAL).toBe(`US$649 (${pricing.localHint("AE", 649)})`);
    expect(t.LAUNCH_PRICE_WITH_LOCAL).toMatch(/^US\$299 \(about AED [\d,]+\)$/);
    expect(brain.personTokens({}, "IN").LAUNCH_PRICE_WITH_LOCAL).toBe("₹7,999");
    const c = ctxFor("AE", "How much would a website cost?");
    const wrong = brain.check({ ...base, bubbles: ["Our Launch package is US$299 total, and Business is US$649 (about AED 1,100)."] }, c);
    expect(wrong.some((i: string) => i.includes("is not US$649"))).toBe(true);
    const right = brain.check({ ...base, bubbles: ["Launch is {LAUNCH_PRICE_WITH_LOCAL} and Business is {BUSINESS_PRICE_WITH_LOCAL}, one time."] }, c);
    expect(right.some((i: string) => i.includes("local amount"))).toBe(false);
  });

  it("one marker only on a hint", () => {
    expect(brain.fillTokens("Business is US$649 (about ≈ AED 2,400).")).toBe("Business is US$649 (about AED 2,400).");
    expect(brain.fillTokens("roughly about AED 1,100")).toBe("about AED 1,100");
    expect(brain.fillTokens("that is ≈ AED 1,100")).toBe("that is about AED 1,100");
    expect(brain.fillTokens("Launch is {X}", { X: "US$299 (about AED 1,100)" })).toBe("Launch is US$299 (about AED 1,100)");
  });

  it("no proactive AI / bot label; the sincere question still gets the honest answer", () => {
    const c = ctxFor("IN", "Mera salon hai Surat me");
    expect(brain.check({ ...base, intents: ["greeting"], bubbles: ["Main Sitara, SiteBlitz ki AI advisor, aapki madad karungi."] }, c)
      .some((i: string) => i.includes("called yourself an AI"))).toBe(true);
    const asked = ctxFor("IN", "kya aap real insaan ho ya bot?");
    expect(brain.check({ ...base, intents: ["ai_question"], bubbles: ["Main Sitara hoon, SiteBlitz ki AI advisor. Yeh poori chat main khud sambhalti hoon."] }, asked)
      .some((i: string) => i.includes("called yourself an AI"))).toBe(false);
  });

  it("flags a filler question after a price", () => {
    const c = ctxFor("AE", "How much would a website cost?");
    expect(brain.check({ ...base, bubbles: ["Launch is {LAUNCH_PRICE_WITH_LOCAL}. I'm putting together a preview now. What do you think of that?"] }, c)
      .some((i: string) => i.includes("software or a call centre"))).toBe(true);
  });
});

describe("reply() set-up runs without errors (no model call)", () => {
  // Live 2026-12-02: a variable used before its definition in reply()'s set-up made every live reply fall back. The
  // set-up runs here up to the model call, which is stopped on purpose (forced Gemini, no keys).
  it.each([
    [{}, "Hi, I run a bakery called Crumb & Co in Dubai Marina. How much would a website cost?"],
    [{ country: "India", city: "Surat", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour" }, "price kya hai?"],
  ])("card %j", async (card, userText) => {
    const prev = { brain: process.env.SITARA_BRAIN, keys: process.env.GEMINI_API_KEYS };
    process.env.SITARA_BRAIN = "gemini"; process.env.GEMINI_API_KEYS = "";
    try {
      await expect(brain.reply({ userText, card, history: [] })).rejects.toThrow("forced");
    } finally {
      // Assigning undefined to process.env stores the string "undefined": delete instead.
      for (const [k, v] of [["SITARA_BRAIN", prev.brain], ["GEMINI_API_KEYS", prev.keys]] as const) {
        if (v === undefined) delete process.env[k]; else process.env[k] = v;
      }
    }
  });
});

describe("eval 71ae627 fixes: place from the city or a native script, day counts", () => {
  it("prices by the city when the card has no country, and India for a native-script place", () => {
    expect(brain.codeOf({ city: "New York" })).toBe("US");
    expect(brain.codeOf({ city: "Quezon City" })).toBe("PH");
    expect(brain.codeOf({ city: "Houston" })).toBe("US");
    expect(brain.codeOf({ country: "ভারত", city: "কলকাতা" })).toBe("IN");
    expect(brain.codeOf({ country: "পশ্চিমবঙ্গ" })).toBe("IN");
    expect(brain.codeOf({ city: "Surat" })).toBe("IN");
    expect(brain.codeOf({})).toBe("IN");
  });

  it("flags a day count that is not in the offer, in several languages", () => {
    const base = { intents: ["timeline"], actions: [], asks_for: null, spoken: "" };
    const ctx = { userText: "how long?", userScript: "latin", card: {}, india: false, historyText: "", tokens: {}, sitaraSaid: "", specialAllowed: false };
    const bad = (t: string, c = ctx) => brain.check({ ...base, bubbles: [t] }, c).some((i: string) => i.includes("day count that is not in the offer"));
    expect(bad("نجهز الموقع بالكامل خلال 5 أيام عمل بعد استلام كل التفاصيل.", { ...ctx, userScript: "arabic" })).toBe(true);
    expect(bad("La página estaría lista en 5 días hábiles después de tener tu información.")).toBe(true);
    expect(bad("必要な素材が揃ってから、通常10営業日ほどで完成します。", { ...ctx, userScript: "other" })).toBe(true);
    expect(bad("Launch is ready in 2 working days and Business in 7 working days after we have everything.")).toBe(false);
    expect(bad("You said 14 days works for you, fine.", { ...ctx, userText: "can it be done in 14 days?" })).toBe(false);
  });
});

describe("live feedback 2026-12-02 (Nargis 7561050966, Shivam 5589536490)", () => {
  const base = { intents: ["other"], actions: [], asks_for: null, spoken: "" };
  const ctx = (userText: string) => {
    const tokens = brain.personTokens({}, "IN");
    return { userText, userScript: "latin", card: {}, india: true, tokens, sitaraSaid: "", historyText: Object.values(tokens).join(" "), specialAllowed: false, code: "IN", currency: "INR" };
  };
  const has = (bubbles: string[], what: string, c: object) => brain.check({ ...base, bubbles }, c).some((i: string) => i.includes(what));

  it("never says SiteBlitz does not build apps / bots / automation", () => {
    const c = ctx("Mera website banane ka business hai mere pass web hai par app nhi hai mil jayegi ??");
    expect(has(["Hum log mobile apps nahi banate, sirf fast websites build karte hain."], "does not build apps", c)).toBe(true);
    expect(has(["We don't build bots, only websites."], "does not build apps", ctx("can you make a whatsapp bot?"))).toBe(true);
    expect(has(["Haan, mobile app bhi banate hain, yeh custom kaam hai. App Android ke liye chahiye ya iPhone bhi?"], "does not build apps", c)).toBe(false);
  });

  it("an amount they name maps to that package", () => {
    const c = ctx("Okkk but kya mujhe ab thoda sa or detail main bata sakte hain ki kya kya chize include hongi 7999 price range main");
    expect(has(["Business package me aapko milte hain teen pages, jaise Home, Menu aur Contact."], "named the Launch price", c)).toBe(true);
    expect(has(["Launch me ek page milta hai, aapka logo aur colours, WhatsApp aur call buttons."], "named the Launch price", c)).toBe(false);
    expect(has(["Business package me teen pages milte hain."], "named the Launch price", ctx("8k wale me kya milega?"))).toBe(true);
  });

  it("the advance starts the work; only the balance waits", () => {
    const c = ctx("Mujhe kaise bharosa hoga ki aap mujhe website banwa ke denge main paise dal dunga to ???");
    expect(has(["Aapko pehle free preview milta hai, aur advance sirf tab dena hai jab aap design se khush ho jayein."], "advance is paid only after", c)).toBe(true);
    expect(has(["Aadha advance kaam shuru karne ke liye, aur balance tab jab aap poori site dekh lein."], "advance is paid only after", c)).toBe(false);
  });
});

describe("final eval d927577: no currency before the place is known; preview days from the person only", () => {
  const base = { intents: ["price"], actions: [], asks_for: null, spoken: "" };
  it("a price with no known place is rejected; asking where is fine", () => {
    const tokens = brain.personTokens({}, "IN");
    const c = { userText: "Hey. How much for a standard site?", userScript: "latin", card: {}, india: undefined, tokens, sitaraSaid: "",
      historyText: Object.values(tokens).join(" "), specialAllowed: false, code: "IN", currency: "INR", placeUnknown: true };
    expect(brain.check({ ...base, bubbles: ["Launch is {LAUNCH_PRICE}, and Business is {BUSINESS_PRICE}."] }, c)
      .some((i: string) => i.includes("before knowing where their business is"))).toBe(true);
    expect(brain.check({ ...base, bubbles: ["Happy to help! Which city or country is your business in? Prices depend on it."] }, c)
      .some((i: string) => i.includes("before knowing where"))).toBe(false);
  });
  it("Sitara's own '3ページ' does not make '3営業日' acceptable", () => {
    const c = { userText: "写真を送ったら、何日くらいで完成しますか？", userScript: "other", card: {}, india: false, tokens: {}, sitaraSaid: "",
      historyText: "3ページの「Business」プラン", convText: "大阪で小さな居酒屋をやっています。", specialAllowed: false };
    expect(brain.check({ ...base, intents: ["timeline"], bubbles: ["最初のデザイン案は、詳細をいただいてから3営業日以内にお見せしますね。"] }, c)
      .some((i: string) => i.includes("day count that is not in the offer"))).toBe(true);
  });
  it("reply() set-up runs for a no-place English price question", async () => {
    const prev = { brain: process.env.SITARA_BRAIN, keys: process.env.GEMINI_API_KEYS };
    process.env.SITARA_BRAIN = "gemini"; process.env.GEMINI_API_KEYS = "";
    try { await expect(brain.reply({ userText: "Hey. How much for a standard site?", card: {}, history: [] })).rejects.toThrow("forced"); }
    finally { for (const [k, v] of [["SITARA_BRAIN", prev.brain], ["GEMINI_API_KEYS", prev.keys]] as const) { if (v === undefined) delete process.env[k]; else process.env[k] = v; } }
  });
});

describe("order card payment line (FACTS-SYNC: the website states no international payment method)", () => {
  it("a rupee order card says UPI; a US$ order card names no UPI and no other method", async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cards: any = await import("../bots/sitara/cards.mjs"); // plain JS: inferred params are too strict
    const { PACKAGES } = await import("../src/lib/offer");
    const card = { business_name: "Test Bakery" };
    const inrTerms = brain.termsFor("launch", {}, "IN");
    expect(inrTerms.currency).toBe("INR");
    const inr = cards.orderHtml({ orderId: "SB-1001", card, pkg: PACKAGES[0], terms: inrTerms });
    expect(inr).toContain("Pay only by UPI to the SiteBlitz UPI ID");
    // no terms at all (the lab's call) is a rupee card too
    expect(cards.orderHtml({ orderId: "SB-1002", card, pkg: PACKAGES[1] })).toContain("Pay only by UPI");

    const usdTerms = brain.termsFor("launch", {}, "US");
    expect(usdTerms.currency).toBe("USD");
    const usd = cards.orderHtml({ orderId: "SB-1003", card, pkg: PACKAGES[0], terms: usdTerms });
    expect(usd).toContain("US$");
    expect(usd).not.toMatch(/UPI/);
    expect(usd).not.toMatch(/paypal|credit card|bank transfer/i); // the site states none, so the card names none
    expect(usd).toContain("Pay only through the payment details SiteBlitz sends in this chat");
    expect(usd).toContain("the advance comes back in full");
  });
});
