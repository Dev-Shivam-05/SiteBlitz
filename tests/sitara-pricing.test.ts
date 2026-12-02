import { beforeAll, describe, expect, it } from "vitest";
import { INTL_TIERS, SPECIAL_INR, EXTRA_PAGE_INR, PACKAGES } from "@/lib/offer";

/* bots/sitara/pricing.mjs: the price Sitara may say to one person, by country. India keeps the INR packages; every
   other country gets its USD tier from src/lib/offer.ts. priceTokens() must fill every price token brain.mjs uses,
   so the foreign path can say a price with the same {TOKENS}. No model is called here. */

// The bot is plain JS: its inferred types are too narrow for these assertions.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pricing: any, brain: any;
beforeAll(async () => {
  pricing = await import("../bots/sitara/pricing.mjs");
  brain = await import("../bots/sitara/brain.mjs");
}, 60_000);

describe("priceFor", () => {
  it("India (or no country yet) gets the INR packages, the INR special floor and the INR extra page", () => {
    for (const code of ["IN", "in", "", undefined]) {
      const p = pricing.priceFor(code);
      expect(p.currency).toBe("INR");
      expect([p.launch, p.business]).toEqual([PACKAGES[0].priceInr, PACKAGES[1].priceInr]);
      expect(p.splits.launch).toEqual([...PACKAGES[0].payments!]);
      expect([p.special.launch, p.special.business]).toEqual([SPECIAL_INR.launch, SPECIAL_INR.business]);
      expect(p.extraPage).toBe(EXTRA_PAGE_INR);
      expect(p.localHint).toBeNull();
    }
  });

  it("the UAE pays tier A in USD with an approximate dirham hint", () => {
    const p = pricing.priceFor("AE");
    expect(p).toMatchObject({ country: "AE", tier: "A", currency: "USD", launch: INTL_TIERS.A.launch.usd, business: INTL_TIERS.A.business.usd });
    expect(p.splits.launch).toEqual([...INTL_TIERS.A.launch.payments]);
    expect(p.localHint.currency).toBe("AED");
    expect(p.localHint.launch).toMatch(/^about AED [\d,]+$/);
  });

  it("tiers per market, any case; an unknown code gets the default tier and no hint", () => {
    expect(pricing.priceFor("us").tier).toBe("A");
    expect(pricing.priceFor("MY").tier).toBe("B");
    expect(pricing.priceFor("NG").tier).toBe("C");
    const zz = pricing.priceFor("ZZ");
    expect(zz.tier).toBe("B");
    expect(zz.localHint).toBeNull();
    expect(pricing.priceFor("US").localHint).toBeNull(); // already dollars
  });
});

describe("local hint rounding", () => {
  it("keeps two significant figures", () => {
    expect(pricing.roundHint(1097.33)).toBe(1100);
    expect(pricing.roundHint(44850)).toBe(45000);
    expect(pricing.roundHint(257.14)).toBe(260);
    expect(pricing.roundHint(85)).toBe(85);
    expect(pricing.roundHint(0)).toBe(0);
  });
  it("names the currency and says it is approximate", () => {
    expect(pricing.localHint("JP", 299)).toBe("about JPY 45,000");
    expect(pricing.localHint("DE", 100)).toBe("about EUR 86");
    expect(pricing.localHint("ZZ", 100)).toBeNull();
  });
});

describe("termsForCountry", () => {
  it("adds extra pages at the tier's page price and splits the total half rounded up", () => {
    const t = pricing.termsForCountry("GB", "launch", { extra_pages: 1 });
    expect(t.total).toBe(INTL_TIERS.A.launch.usd + INTL_TIERS.A.extraPageUsd);
    expect(t.advance + t.balance).toBe(t.total);
    expect(t.advance).toBe(Math.ceil(t.total / 2));
    expect(t.currency).toBe("USD");
  });
  it("uses the special floor once it was given; custom work has no fixed terms", () => {
    expect(pricing.termsForCountry("KE", "business", { special: true }).total).toBe(INTL_TIERS.C.specialBusiness.usd);
    expect(pricing.termsForCountry("KE", "custom")).toBeNull();
  });
  it("matches brain.mjs termsFor() for India", () => {
    const nego = { special: true, extra_pages: 2 };
    for (const id of ["launch", "business"]) {
      const mine = pricing.termsForCountry("IN", id, nego);
      const theirs = brain.termsFor(id, nego);
      expect([mine.total, mine.advance, mine.balance]).toEqual([theirs.total, theirs.advance, theirs.balance]);
    }
  });
});

describe("priceTokens", () => {
  // Every token brain.mjs fills with a rupee amount must exist for a foreign country, in dollars, with no rupee sign.
  it("covers every rupee price token of brain.mjs with a dollar value outside India", () => {
    const rupeeKeys = Object.entries({ ...brain.TOKENS, ...brain.personTokens({}) })
      .filter(([, v]) => String(v).includes("₹"))
      .map(([k]) => k);
    expect(rupeeKeys.length).toBeGreaterThan(10);
    const t = pricing.priceTokens("SG", {});
    for (const k of rupeeKeys) {
      expect(t[k], k).toMatch(/^US\$/);
      expect(t[k], k).not.toContain("₹");
    }
    expect(t.LAUNCH_LOCAL).toMatch(/^about SGD /);
  });

  it("gives India exactly brain.mjs's own rupee values", () => {
    const t = pricing.priceTokens("IN", { extra_pages: 1 });
    const theirs = { ...brain.TOKENS, ...brain.personTokens({ extra_pages: 1 }) };
    for (const [k, v] of Object.entries(theirs)) if (String(v).includes("₹")) expect(t[k], k).toBe(v);
    expect(t.LAUNCH_LOCAL).toBe("");
  });

  it("brain.mjs's own INR floor and extra page still equal offer.ts (until brain.mjs imports them)", () => {
    expect(brain.SPECIAL).toEqual(SPECIAL_INR);
    expect(brain.EXTRA_PAGE_INR).toBe(EXTRA_PAGE_INR);
  });
});
