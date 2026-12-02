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
    expect(issues.some((i: string) => i.includes("more than one question"))).toBe(true);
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

  it("fills tokens safely when called through .map (index as second argument)", () => {
    expect(["a {CALC_COSTS} b"].map(brain.fillTokens)).toEqual(["a {CALC_COSTS} b"]);
  });

  it("does not double the currency a token already carries", () => {
    expect(brain.fillTokens("profit roughly AED {CALC_PROFIT}", { CALC_PROFIT: "AED 7,200" })).toBe("profit roughly AED 7,200");
    expect(brain.fillTokens("Rs. {X} only", { X: "₹7,999" })).toBe("₹7,999 only");
  });
});
