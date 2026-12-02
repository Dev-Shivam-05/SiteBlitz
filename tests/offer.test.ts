import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  PACKAGES,
  INTL_TIERS,
  INTL_COUNTRY_TIER,
  INTL_DEFAULT_TIER,
  INTL_PARITY,
  SPECIAL_INR,
  EXTRA_PAGE_INR,
  launchPkg,
  businessPkg,
  intlTierFor,
  splitHalves,
  type IntlPrice,
  type IntlTier,
} from "@/lib/offer";
import { SITE } from "@/lib/site";

/* src/lib/offer.ts is the single source of truth for the offer. These checks fail the build-time test
   run if a payment split stops adding up, or if a withdrawn price, currency or false claim reappears
   anywhere a visitor can read it. */

function files(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) files(p, out);
    else if (/\.(tsx?|json)$/.test(name)) out.push(p);
  }
  return out;
}

const PUBLIC_SOURCES = files("src").filter(
  (f) => !f.includes(join("src", "app", "admin")) && !f.includes(join("api", "admin"))
);

describe("offer config", () => {
  it("payment stages add up to the package price", () => {
    for (const p of PACKAGES) {
      if (p.priceInr === null) {
        expect(p.payments).toBeNull();
        continue;
      }
      expect(p.payments, p.id).not.toBeNull();
      expect(p.payments![0] + p.payments![1], p.id).toBe(p.priceInr);
    }
  });

  it("has exactly one recommended package", () => {
    expect(PACKAGES.filter((p) => p.recommended)).toHaveLength(1);
  });
});

describe("public copy stays truthful", () => {
  const withdrawn: [RegExp, string][] = [
    [/\$\s?(99|189|329)\b/, "withdrawn USD price"],
    [/14,999|24,999/, "withdrawn Growth/Scale price"],
    [/indexing (and [a-z ]+ )?(are|is) guaranteed/i, "indexing guarantee (Google guarantees nothing)"],
    [/24\/7/, "24/7 support claim"],
    [/Most chosen|100% on-time/i, "unsupported popularity/delivery claim"],
  ];

  it.each(withdrawn)("no %s in public sources", (pattern, label) => {
    const hits = PUBLIC_SOURCES.filter((f) => pattern.test(readFileSync(f, "utf8")));
    expect(hits, label).toEqual([]);
  });

  it("never claims a Mumbai location outside comments", () => {
    const hits = PUBLIC_SOURCES.filter((f) =>
      readFileSync(f, "utf8")
        .split("\n")
        .some((line) => /Mumbai/.test(line) && !/^\s*(\/\/|\*|\/\*)/.test(line))
    );
    expect(hits).toEqual([]);
  });

  it("does not publish the email address until the mailbox is live", () => {
    expect(SITE.emailLive).toBe(false);
    const unguarded = PUBLIC_SOURCES.filter((f) => {
      const src = readFileSync(f, "utf8");
      return /SITE\.email\b/.test(src) && !/SITE\.emailLive/.test(src) && !f.endsWith("site.ts");
    });
    expect(unguarded).toEqual([]);
  });
});

describe("international offer (Sitara, USD tiers)", () => {
  const tiers = Object.values(INTL_TIERS);
  const prices = (t: IntlTier): IntlPrice[] => [t.launch, t.business, t.specialLaunch, t.specialBusiness];

  it("every USD payment split adds up and takes the advance as half rounded up, like the INR split", () => {
    for (const t of tiers) {
      for (const p of prices(t)) {
        expect(p.payments[0] + p.payments[1], `${t.id} ${p.usd}`).toBe(p.usd);
        expect(p.payments[0], `${t.id} ${p.usd}`).toBe(Math.ceil(p.usd / 2));
      }
    }
    // the INR packages follow the same rule, so one splitHalves() serves both
    for (const p of PACKAGES) if (p.payments) expect(splitHalves(p.priceInr as number)).toEqual([...p.payments]);
  });

  it("maps every country card to a tier (India pays INR, so it has none)", () => {
    const dir = join("bots", "sitara", "knowledge", "countries");
    const codes = readdirSync(dir)
      .filter((f) => /^[A-Z]{2}\.json$/.test(f))
      .map((f) => f.slice(0, 2));
    expect(codes.length).toBeGreaterThan(20);
    for (const code of codes) {
      if (code === "IN") expect(INTL_COUNTRY_TIER.IN, "India must stay on INR").toBeUndefined();
      else expect(INTL_COUNTRY_TIER[code], `${code}.json has no tier`).toMatch(/^[ABC]$/);
    }
    for (const code of Object.keys(INTL_COUNTRY_TIER)) expect(code).toMatch(/^[A-Z]{2}$/);
  });

  it("tiers are monotonic: A > B > C for every price, and Business > Launch in each tier", () => {
    const [a, b, c] = (["A", "B", "C"] as const).map((id) => INTL_TIERS[id]);
    for (const [hi, lo] of [[a, b], [b, c]] as const) {
      prices(hi).forEach((p, i) => expect(p.usd, `${hi.id} vs ${lo.id}`).toBeGreaterThan(prices(lo)[i].usd));
      expect(hi.extraPageUsd).toBeGreaterThan(lo.extraPageUsd);
    }
    for (const t of tiers) {
      expect(t.business.usd).toBeGreaterThan(t.launch.usd);
      expect(t.specialBusiness.usd).toBeGreaterThan(t.specialLaunch.usd);
      // an extra page never makes Launch + 2 pages cost as much as Business (same shape as INR 7,999 + 2 x 2,500 < 17,999)
      expect(t.launch.usd + 2 * t.extraPageUsd).toBeLessThan(t.business.usd);
    }
  });

  it("the special price is a real but modest floor, about the INR ladder's -11 to -12.5 %", () => {
    const inrCut = [1 - SPECIAL_INR.launch / launchPkg.priceInr!, 1 - SPECIAL_INR.business / businessPkg.priceInr!];
    for (const cut of inrCut) expect(cut).toBeGreaterThan(0.08);
    for (const t of tiers) {
      for (const [full, special] of [[t.launch, t.specialLaunch], [t.business, t.specialBusiness]]) {
        const cut = 1 - special.usd / full.usd;
        expect(cut, `${t.id} ${full.usd} -> ${special.usd}`).toBeGreaterThanOrEqual(0.08);
        expect(cut, `${t.id} ${full.usd} -> ${special.usd}`).toBeLessThanOrEqual(0.15);
      }
    }
  });

  it("no foreign price earns less than the same India price after payment costs, at a strong rupee", () => {
    const net = (usd: number) => usd * (1 - INTL_PARITY.paymentCostReserve) * INTL_PARITY.inrPerUsd;
    for (const t of tiers) {
      expect(net(t.launch.usd), `${t.id} launch`).toBeGreaterThanOrEqual(launchPkg.priceInr!);
      expect(net(t.business.usd), `${t.id} business`).toBeGreaterThanOrEqual(businessPkg.priceInr!);
      expect(net(t.specialLaunch.usd), `${t.id} special launch`).toBeGreaterThanOrEqual(SPECIAL_INR.launch);
      expect(net(t.specialBusiness.usd), `${t.id} special business`).toBeGreaterThanOrEqual(SPECIAL_INR.business);
      expect(net(t.extraPageUsd), `${t.id} extra page`).toBeGreaterThanOrEqual(EXTRA_PAGE_INR);
    }
  });

  it("an unknown or empty code gets the default tier", () => {
    expect(intlTierFor("ZZ").id).toBe(INTL_DEFAULT_TIER);
    expect(intlTierFor("").id).toBe(INTL_DEFAULT_TIER);
    expect(intlTierFor(" ae ").id).toBe("A");
  });
});
