/** Deep service pages — the gig-anatomy data (10turtle's converting skeleton,
 *  populated with truth). One entry renders one /services/[slug] page. */

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface DeepService {
  slug: string;
  name: string;
  /** Who it is for (docs/brand/BRAND.md). Absent = a business service. */
  audience?: "business" | "people";
  /** SEO title override (the layout template appends the brand). */
  metaTitle?: string;
  eyebrow: string;
  headline: string; // may contain one *italic* span marked with asterisks
  promise: string;
  /** 0 = custom work, priced by quote (see src/lib/offer.ts). USD pricing was withdrawn. */
  startingPriceINR: number;
  timeline: string;
  included: { title: string; text: string }[];
  process: { step: string; time: string; text: string }[];
  stack: string[];
  faqs: ServiceFAQ[];
  relatedWorkSlugs: string[];
  cta: string;
}
