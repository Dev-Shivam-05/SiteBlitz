import { CUSTOM_BUILDS, EXCLUSIONS, FROM_PRICE, READY_TO_BUILD, businessPkg, inr, launchPkg } from "./offer";
import { FIRST_CLIENT } from "./clientWork";

export const SITE = {
  name: "SiteBlitz",
  /* Brand line since the rebrand (docs/brand/BRAND.md, 2026-12-03); also the Organization slogan in JSON-LD. */
  tagline: "Build it. Get found. Grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://siteblitz.vercel.app",
  /* The siteblitz.in domain is not registered yet (DNS NXDOMAIN, 2026-11-01), so mail to it bounces.
     Every UI that shows the address checks emailLive; flip it only after a real send/receive test. */
  email: "hello@siteblitz.in",
  emailLive: false,
  /* SiteBlitz business number (WhatsApp Business), set by the founder on 2026-11-30 for the selling funnel:
     the same number runs the ads, this site's buttons and the chats. */
  phone: "+91 82000 42940",
  phoneRaw: "918200042940",
  whatsapp: (text: string) =>
    `https://wa.me/918200042940?text=${encodeURIComponent(text)}`,
  /* Truthful location (FD-22): the studio works from South Gujarat. Never state a city or office the
     business does not operate from; an earlier out-of-state city claim was removed for that reason. */
  region: "Gujarat",
  country: "India",
  locationLine: "Gujarat-based · serving businesses and people across India",
  replyHours: "9 AM – 9 PM IST",
  founded: 2024,
} as const;

/* Navigation lives in src/lib/pages.ts (MAIN_NAV) since SEO-1: real pages instead of home-page anchors. */

/** The four-step buying process (FD-27): demo first, concept before payment, scope in writing. */
export const PROCESS_STEPS = [
  {
    n: "01",
    title: "Tell us what you need",
    time: "One WhatsApp chat",
    text: "Your business, what customers should be able to do on your website, and when you want to launch. No technical brief needed.",
  },
  {
    n: "02",
    title: "See the design direction",
    time: "Before any payment",
    text: "Explore a working demo for your type of business. For suitable projects we prepare one homepage concept with your name and approved images, free to review, no obligation to buy.",
  },
  {
    n: "03",
    title: "Approve scope and price",
    time: "In writing",
    text: "Pages, features, content, timeline, ownership and any future costs are agreed in writing. You approve before the first payment.",
  },
  {
    n: "04",
    title: "Build, review, launch",
    time: `${launchPkg.delivery.split(" after")[0]} / ${businessPkg.delivery.split(" after")[0]}`,
    text: "We build the agreed site, share a staging link, complete the included revision round, then take the final payment and hand over.",
  },
] as const;

/** Buyer questions, answered honestly (objection map in docs/debate/2026-11-01-ads-psychology-redesign). */
export const FAQS = [
  {
    q: "Is the personalised homepage concept really free?",
    a: "For qualified projects, yes. You can review one homepage concept for your business without paying or agreeing to buy. It is a design preview, not a finished website, and depends on available slots each week.",
  },
  {
    q: "What if I don't like the concept?",
    a: "Then you simply don't go ahead. Nothing is owed for the free concept. Once a paid project starts, revisions and cancellation follow the written agreement you approve before paying.",
  },
  {
    q: "I already have Instagram. Why a website?",
    a: "Keep Instagram. A website complements it: your services, prices, location and an enquiry button in one place that you own, which people can open from Google, WhatsApp or your Instagram bio. It doesn't create traffic by itself.",
  },
  {
    q: "Will my website bring more customers?",
    a: "A website makes it easier for interested people to understand you and get in touch. How many customers you get depends on demand, promotion and competition, so we don't promise a number of leads or sales.",
  },
  {
    q: "Will my website show up on Google?",
    a: "We set up the technical SEO basics and submit the site to Google Search Console. Google alone decides if and when a page is indexed or ranked, so nobody can honestly guarantee rankings or indexing.",
  },
  {
    q: "Are there monthly charges or hidden costs?",
    a: `The website build is a one-time fee: ${inr(FROM_PRICE)} for one page, ${inr(businessPkg.priceInr as number)} for three. Domain renewal and hosting are separate and are written in your quotation before you pay. Nothing outside the agreed scope is charged without your approval.`,
  },
  {
    q: "Who owns the website and the domain?",
    a: "We recommend registering the domain in your own name and account. The agreement lists what is handed over to you: the live site, access and content.",
  },
  {
    q: "How fast can you deliver?",
    a: `Launch (one page): ${launchPkg.delivery}. Business (three pages): ${businessPkg.delivery}. Ready-to-build means your content, approvals and first payment are in.`,
  },
  {
    q: "Where is SiteBlitz based?",
    a: "We are a website studio based in South Gujarat and work with businesses remotely across India. Most conversations happen on WhatsApp.",
  },
  {
    q: "Do you have client reviews?",
    a: `Not yet. We are building our client portfolio: the first client website, ${FIRST_CLIENT.client} (${FIRST_CLIENT.trade.toLowerCase()}), is live and linked on our Work page. We will not show reviews or results we can't prove. You can open that site and our working demos, review a concept for your own business and get the full scope in writing before you pay.`,
  },
] as const;

const pay = (p: typeof launchPkg) =>
  p.payments ? `${inr(p.payments[0])} to start and ${inr(p.payments[1])} on completion` : "as set out in the quotation";

const faq = (q: string) => {
  const f = FAQS.find((x) => x.q === q);
  if (!f) throw new Error(`FAQ missing: ${q}`);
  return f;
};

/**
 * The /faq page (SEO-2): every buyer question in one place, grouped, phrased the way people search. Answers are built
 * from offer.ts and the FAQS above, so a price or term can only change in one file. The home page keeps the short list.
 */
export interface QA {
  q: string;
  a: string;
}

export const FAQ_GROUPS: readonly { id: string; title: string; items: readonly QA[] }[] = [
  {
    id: "price",
    title: "Price and payment",
    items: [
      {
        q: "How much does a business website cost with SiteBlitz?",
        a: `${launchPkg.name}, a one-page website, is ${inr(launchPkg.priceInr as number)}. ${businessPkg.name}, a three-page website, is ${inr(
          businessPkg.priceInr as number
        )}. Larger sites, online stores and booking systems are priced by a written quote. These are one-time build prices with no GST added.`,
      },
      faq("Are there monthly charges or hidden costs?"),
      {
        q: "Do I pay the full amount upfront?",
        a: `No. ${launchPkg.name}: ${pay(launchPkg)}. ${businessPkg.name}: ${pay(businessPkg)}. Custom projects follow the milestones in their quotation.`,
      },
      {
        q: "What is not included in the price?",
        a: `${EXCLUSIONS.slice(0, 6).join("; ")}. Each of these is written in your quotation if you need it.`,
      },
      faq("Is the personalised homepage concept really free?"),
    ],
  },
  {
    id: "process",
    title: "Time and process",
    items: [
      faq("How fast can you deliver?"),
      {
        q: "What do you need from me to start?",
        a: `The delivery clock starts when the project is ready to build: ${READY_TO_BUILD.map((r) => r.charAt(0).toLowerCase() + r.slice(1)).join(
          "; "
        )}.`,
      },
      faq("What if I don't like the concept?"),
      {
        q: "Can I see examples before I pay?",
        a: `Yes. Open the live client website we built for ${FIRST_CLIENT.client}, a ${FIRST_CLIENT.trade.toLowerCase()}, and the working demo websites for a salon, a coaching class and a showroom. The demos are fictional businesses built to show what you get, and they are labelled as such. For suitable projects you can also review one homepage concept for your own business before paying.`,
      },
      {
        q: "Do you build online stores or booking systems?",
        a: `Yes, as a custom project. E-commerce, larger catalogues, bookings, more pages and integrations are scoped in writing and priced by quote before any work begins. The same goes for ${CUSTOM_BUILDS.filter((c) => !/^e-commerce/.test(c)).join(", ")}.`,
      },
    ],
  },
  {
    id: "google",
    title: "Google and visibility",
    items: [
      faq("Will my website show up on Google?"),
      {
        q: "Is SEO included?",
        a: "Every package includes the basic technical SEO setup, and we submit the finished site to Google Search Console. Rankings depend on Google and on your competition, so they are never promised.",
      },
      faq("I already have Instagram. Why a website?"),
      faq("Will my website bring more customers?"),
    ],
  },
  {
    id: "studio",
    title: "About SiteBlitz",
    items: [
      faq("Where is SiteBlitz based?"),
      {
        q: "Is it SiteBlitz or Site Blitz?",
        a: "SiteBlitz, written as one word. People also write it Site Blitz; it is the same studio, and the WhatsApp number on this site is the one to use.",
      },
      faq("Who owns the website and the domain?"),
      faq("Do you have client reviews?"),
    ],
  },
];

/**
 * Concept studies — how SiteBlitz would build for a sector. NOT client projects. Real client work lives in
 * src/lib/clientWork.ts (since 2026-12-02: SS Rentals), which Sitara reads too; publish one there only with the
 * client's permission and facts that can be shown (docs/audit/claims-register.md).
 */
export const WORK_ITEMS = [
  {
    slug: "restaurant",
    title: "Restaurant one-pager",
    category: "Concept study · Restaurants",
    goal: "From a hungry phone visitor to a booked table in three taps.",
    stack: ["One-page", "Reservations", "Local SEO"],
    story:
      "Menu, hours, map and a booking button in the first scroll — on a phone, on patchy 4G. Everything on the page pushes towards one action: reserving a table. Local search markup tells Google exactly what you serve and where.",
  },
  {
    slug: "clinic",
    title: "Clinic multi-page site",
    category: "Concept study · Healthcare",
    goal: "One page per treatment, so patients find the exact answer they searched for.",
    stack: ["Multi-page", "Appointments", "Content SEO"],
    story:
      "Patients search for a treatment and an area, not a clinic name. A calm, trust-first build with a page per service, structured data and appointment capture answers that search directly — without the competitor's ads in between.",
  },
  {
    slug: "fashion",
    title: "Boutique storefront",
    category: "Concept study · Fashion & retail",
    goal: "Editorial photography that still loads fast on a mid-range Android phone.",
    stack: ["E-commerce", "Lookbook", "Performance"],
    story:
      "Beautiful catalogues fail when they take ten seconds to load. Responsive, compressed imagery, a lookbook that streams in as you scroll, and an enquiry or checkout path that is never more than one tap away.",
  },
  {
    slug: "law",
    title: "Law firm authority site",
    category: "Concept study · Legal",
    goal: "Every practice-area page leads to one discreet consultation request.",
    stack: ["Authority site", "Lead capture", "Speed"],
    story:
      "In law, credibility is the product. Clear practice-area pages that answer real questions, a quiet and fast design, and a consultation path that respects how sensitive the first contact is.",
  },
] as const;

/** One plain line per service for the /services index (SEO-3). Prices and times come from the service JSON, which
 *  reads offer.ts values; nothing here may promise rankings, results or times the offer does not state. */
export const SERVICE_LINES: Record<string, string> = {
  "business-websites": "One or three pages that say what you do, what it costs and how to reach you, built for phones first.",
  "landing-pages": "One page for one offer or one ad, arranged around one action: a WhatsApp message or an enquiry.",
  "ecommerce-and-booking": "Product catalogues, online orders and appointment or table booking, scoped and quoted in writing.",
  "seo-and-geo": "Technical SEO, structured data and answer-first pages so Google and AI tools can read your site.",
  "care-plans": "Optional maintenance after launch: edits, updates, backups and checks, with the scope written down.",
  "project-rescue": "A stalled, broken or outdated site reviewed, then repaired or rebuilt to a written quote.",
};

/** "Which one do I need?" on /services: a situation a buyer recognises, mapped to one service page. */
export const SERVICE_FIT = [
  { when: "You have no website yet", slug: "business-websites" },
  { when: "You run ads or posts for one offer", slug: "landing-pages" },
  { when: "You want to sell or take bookings online", slug: "ecommerce-and-booking" },
  { when: "Your site exists but nobody finds it", slug: "seo-and-geo" },
  { when: "Your site is broken, half-built or dated", slug: "project-rescue" },
  { when: "Your site needs changes every month", slug: "care-plans" },
  { when: "You want an app for customers or staff", slug: "mobile-apps" },
  { when: "Customers ask the same questions all day", slug: "chatbots-and-ai" },
  { when: "Your work runs on notebooks and spreadsheets", slug: "crm-and-custom-software" },
  { when: "People don't know your product exists", slug: "digital-marketing" },
  { when: "You are looking for a better job", slug: "career-help" },
  { when: "You are a developer stuck on a task at work", slug: "developer-job-support" },
] as const;
