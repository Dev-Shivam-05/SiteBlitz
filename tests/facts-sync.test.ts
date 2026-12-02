import { readFileSync } from "node:fs";
import { join } from "node:path";
import { beforeAll, describe, expect, it } from "vitest";
import {
  CUSTOM_BUILDS,
  DEFECT_FIX_DAYS,
  PACKAGES,
  REFUND_WORKING_DAYS,
  REVISION_ROUNDS,
  launchPkg,
} from "@/lib/offer";
import { CLIENT_PROJECTS, FIRST_CLIENT } from "@/lib/clientWork";
import { DEMOS } from "@/lib/demos";
import { FAQ_GROUPS, FAQS, SITE } from "@/lib/site";
import { PAGES } from "@/lib/pages";

/* docs/FACTS-SYNC.md: whatever Sitara (bots/sitara) tells a customer must match what the website shows. Most facts are
   one shared value (offer.ts, clientWork.ts) that both sides import; this file fails when either side types its own
   copy again, or when a value that cannot be shared (links, wording in the knowledge files) drifts. No model is called. */

// The bot is plain JS: its inferred types are too narrow for these assertions.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let brain: any;
beforeAll(async () => {
  brain = await import("../bots/sitara/brain.mjs");
});

const read = (...p: string[]) => readFileSync(join(process.cwd(), ...p), "utf8");
const allFaqText = () => [...FAQS, ...FAQ_GROUPS.flatMap((g) => g.items)].map((f) => `${f.q} ${f.a}`).join("\n");

describe("Sitara and the website state the same terms", () => {
  it("refund and defect days come from offer.ts on both sides", () => {
    expect(brain.TOKENS.REFUND_DAYS).toBe(String(REFUND_WORKING_DAYS));
    expect(brain.TOKENS.DEFECT_FIX_DAYS).toBe(String(DEFECT_FIX_DAYS));
    for (const page of ["refunds", "terms"]) {
      const src = read("src", "app", page, "page.tsx");
      // a hand-typed "7 working days" / "30 days" / "revision rounds" is how the two drifted before
      expect(src, `${page}/page.tsx types a day count by hand`).not.toMatch(/\b\d+\s+(working\s+)?days\b/);
      expect(src).not.toMatch(/stated revision rounds|included revision rounds\./);
    }
  });

  it("revision rounds: the package lists, Sitara and the terms agree on one round", () => {
    expect(REVISION_ROUNDS).toBe(1);
    for (const p of PACKAGES.filter((x) => x.priceInr)) {
      expect(p.includes.join(" "), p.id).toMatch(/one consolidated revision round/);
    }
    expect(brain.FACTS).toMatch(/one consolidated revision round/);
  });

  it("delivery and page counts in Sitara come from offer.ts", () => {
    const [launch, business] = PACKAGES;
    expect(brain.TOKENS.LAUNCH_DAYS).toBe(launch.delivery.match(/\d+/)![0]);
    expect(brain.TOKENS.BUSINESS_DAYS).toBe(business.delivery.match(/\d+/)![0]);
    const sitara = read("bots", "sitara", "sitara.mjs");
    // the package buttons once typed "1" and "3"; they must read PACKAGES[].pages
    expect(sitara).not.toMatch(/· [0-9]+\$\{plus\} pages?/);
    expect(sitara).toMatch(/PAGES_OF\.launch/);
    // the sales SOP says "ek page / teen pages" in words; it is right only while the packages are 1 and 3 pages
    expect(launch.pages, "update bots/sitara/knowledge/sales-sop.md (ek page / teen pages)").toBe("1 page");
    expect(business.pages, "update bots/sitara/knowledge/sales-sop.md (ek page / teen pages)").toBe("3 pages");
  });

  it("custom work: Sitara and the FAQ list the same builds from offer.ts", () => {
    for (const c of CUSTOM_BUILDS) expect(brain.FACTS).toContain(c);
    const faq = allFaqText();
    for (const c of CUSTOM_BUILDS.filter((x) => !/^e-commerce/.test(x))) expect(faq).toContain(c);
  });

  it("Sitara's default links point at real pages of this site", () => {
    const host = new URL(SITE.url).host;
    const demo = new URL(brain.TOKENS.DEMO_LINK);
    const refunds = new URL(brain.TOKENS.REFUNDS_LINK);
    // env overrides (SITARA_DEMO_LINK / SITARA_REFUNDS_LINK) are not set in tests, so these are the code defaults
    expect(demo.host).toBe(host);
    expect(refunds.host).toBe(host);
    expect(Object.keys(DEMOS)).toContain(demo.pathname.replace("/demo/", ""));
    expect(refunds.pathname).toBe(PAGES.refunds.path);
    // Sitara calls the default demo "a sample salon"
    expect(demo.pathname).toBe("/demo/salon");
    expect(brain.FACTS).toMatch(/fictional salon/);
  });
});

describe("past work: the website and Sitara show the same client project", () => {
  it("Sitara's past-work link and facts come from clientWork.ts", () => {
    expect(brain.TOKENS.CLIENT_WORK_LINK).toBe(FIRST_CLIENT.url);
    for (const c of CLIENT_PROJECTS) {
      expect(brain.FACTS).toContain(c.client);
      expect(brain.FACTS).toContain(c.summary.replace(/\.$/, ""));
    }
    expect(brain.FACTS).toContain("{CLIENT_WORK_LINK}");
    // the old "no client work" line must not come back
    expect(brain.FACTS + read("bots", "sitara", "brain.mjs")).not.toMatch(/no client reviews to show yet; say so, then offer their own preview and/);
    expect(read("bots", "sitara", "knowledge", "sales-sop.md")).toContain("{CLIENT_WORK_LINK}");
  });

  it("the website lists the same project on /work, the home page and the FAQ", () => {
    const work = read("src", "app", "work", "page.tsx");
    expect(work).toMatch(/<ClientWork \/>/);
    expect(work).toMatch(/CLIENT_PROJECTS\.map/); // JSON-LD ItemList
    expect(work).not.toMatch(/Nothing here is a client project/);
    expect(read("src", "app", "page.tsx")).toMatch(/<ClientWork \/>/);
    expect(allFaqText()).toContain(FIRST_CLIENT.client);
  });

  it("a client fact carries no result we cannot show", () => {
    for (const c of CLIENT_PROJECTS) {
      const text = [c.summary, ...c.facts.map((f) => f.value), ...c.notes].join(" ");
      expect(text).not.toMatch(/\b(leads?|enquiries|bookings? (up|grew|increased)|revenue|sales|review|rating|stars?)\b/i);
      expect(c.url).toMatch(/^https:\/\//);
      // the Sitara summary must carry no digits: her reply check rejects numbers that are not tokens
      expect(c.summary).not.toMatch(/\d/);
    }
  });

  it("the launch delivery the terms quote is the offer's", () => {
    expect(read("src", "app", "terms", "page.tsx")).not.toMatch(/48 hours/);
    expect(launchPkg.delivery).toMatch(/working days after ready-to-build/);
  });
});
