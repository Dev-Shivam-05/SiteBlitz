/**
 * Real client projects: the one list both the website (/work, the home page, JSON-LD, llms.txt) and Sitara
 * (bots/sitara/brain.mjs) read, so "what have you built?" gets the same answer everywhere.
 *
 * No imports on purpose: Sitara loads this file straight from Node (type stripping), which cannot resolve the
 * extension-less "@/lib/..." imports the Next.js code uses. Keep the syntax erasable (no enums, no namespaces).
 *
 * Every value comes from the client project's own repo or was measured by us; never add a result (leads, bookings,
 * revenue), a review or a number that is not written in that repo. Added by the owner's request on 2026-12-02.
 */

export interface ClientProject {
  slug: string;
  /** Business name as shown on the client's site */
  client: string;
  /** The trade, in a few words */
  trade: string;
  /** The live website */
  url: string;
  /** Month the first version went live, for "Built ..." lines */
  built: string;
  /** One-sentence summary for cards and Sitara */
  summary: string;
  /** Short facts, each one checkable on the live site or in the project's repo */
  facts: readonly { label: string; value: string }[];
  /** Tags in the same style as the concept-study chips */
  stack: readonly string[];
  /** Honest notes a visitor should know (shown in small print) */
  notes: readonly string[];
  /** Screenshots of the live site in public/work/ (taken with headless Chrome on 2026-12-02) */
  shots: { desktop: string; mobile: string };
}

/* Source: E:\Temp\SSCarRentals (docs/spec/website-v1.md, docs/HANDOFF.md, src/data/site.json, src/data/cars.json).
   Facts are as LIVE on 2026-12-02 (the vans "with driver" are on an unmerged branch there, so they are not listed).
   Speed: Lighthouse 12.8.2 mobile, run by us against the live URL on 2026-12-02, median of 3 (LCP 2.4 / 2.1 / 2.1 s,
   CLS 0, a11y / best practices / SEO 100 each run). The performance score itself (72-81) moved with machine load, so it
   is not quoted. Re-measure before changing the figure. */
export const CLIENT_PROJECTS: readonly ClientProject[] = [
  {
    slug: "ss-rentals",
    client: "SS Rentals",
    trade: "Self-drive car rental",
    url: "https://ss-car-rentals-opal.vercel.app",
    built: "November 2026",
    summary:
      "A website for a self-drive car rental: the full fleet with filters, and every car books on WhatsApp in one tap with the car name already in the message.",
    facts: [
      { label: "Pages", value: "Home, Cars, About and terms, Contact" },
      { label: "Fleet", value: "14 self-drive cars, filtered by type and seats" },
      { label: "Booking", value: "One tap to WhatsApp with the car prefilled, or pick dates in a form that shows the exact message" },
      { label: "Built with", value: "Static Astro site on Vercel, no login or payment to maintain" },
      { label: "Speed", value: "Lighthouse mobile: 2.1 s LCP, 0 layout shift; accessibility, best practices and SEO 100" },
    ],
    stack: ["Client project", "Fleet page", "WhatsApp booking", "Static site"],
    notes: ["Car photos are studio stand-ins until the owner's own photos arrive."],
    shots: { desktop: "/work/ss-rentals-desktop.webp", mobile: "/work/ss-rentals-mobile.webp" },
  },
];

/** The first (and so far only) client project: the one Sitara links when someone asks about past work. */
export const FIRST_CLIENT = CLIENT_PROJECTS[0];
