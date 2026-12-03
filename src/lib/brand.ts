import { businessPkg, inr, launchPkg } from "./offer";

/**
 * What SiteBlitz is (docs/brand/BRAND.md, 2026-12-03): a digital growth studio for businesses and people. The hub
 * (/services), the home page, the footer, JSON-LD and llms.txt read the groups below, so the brand is described the
 * same way everywhere. Prices exist only for websites (offer.ts); every other group is a custom quote until the owner
 * sets a price in offer.ts.
 */

export const BRAND = {
  descriptor: "digital growth studio for businesses and people",
  tagline: "Build it. Get found. Grow.",
  oneLine:
    "SiteBlitz helps businesses and people grow online: websites, mobile apps, chatbots and AI, custom software and marketing for businesses, and job alerts, career help and developer job support for people.",
} as const;

/** Job-alerts feed (bots/job-radar builds a daily queue the owner posts to his WhatsApp groups).
 *  The OWNER fills these links; Telegram stays empty until a Telegram group exists. An empty
 *  link falls back to a WhatsApp chat asking to be added, so the /jobs button always does something real. */
export const JOB_ALERTS = {
  /** WhatsApp group invite "SiteBlitz Job Alerts" (owner, 2026-12-03). bots/job-radar/whatsapp.mjs repeats it. */
  whatsapp: "https://chat.whatsapp.com/BdmPOTa6ZPa4KxXx4svyjs",
  /** Telegram channel or group, e.g. https://t.me/... */
  telegram: "",
} as const;

/** Sitara, the AI advisor, live on Telegram (bots/sitara/README.md). The chatbot service's real demo. */
export const SITARA_TELEGRAM = "https://t.me/sitara_siteblitz_bot";

export type Audience = "business" | "people";

export interface ServiceGroup {
  id: string;
  name: string;
  audience: Audience;
  /** One plain sentence: what it is, for whom. */
  line: string;
  /** What is in the group, as short nouns. */
  items: readonly string[];
  href: string;
  /** From offer.ts only; anything else is a quote. */
  price: string;
  soon?: boolean;
}

const QUOTE = "Custom quote";

export const SERVICE_GROUPS: readonly ServiceGroup[] = [
  {
    id: "websites",
    name: "Websites",
    audience: "business",
    line: "New websites, redesigns, maintenance and any web work, built for phones first.",
    items: ["Business websites", "Landing pages", "Online stores and booking", "Redesign and repair", "Maintenance", "SEO"],
    href: "/services#websites",
    price: `${inr(launchPkg.priceInr as number)} · ${inr(businessPkg.priceInr as number)} · quote`,
  },
  {
    id: "mobile-apps",
    name: "Mobile apps",
    audience: "business",
    line: "Android and iOS apps for customers or your own team, with the admin panel behind them.",
    items: ["Android", "iOS", "Cross-platform", "Admin panel", "Play Store and App Store release"],
    href: "/services/mobile-apps",
    price: QUOTE,
  },
  {
    id: "chatbots-and-ai",
    name: "Chatbots & AI",
    audience: "business",
    line: "WhatsApp and Telegram chatbots that answer customers, and AI features inside your software.",
    items: ["WhatsApp chatbots", "Telegram chatbots", "AI assistants", "AI automation", "Voice notes", "Any language"],
    href: "/services/chatbots-and-ai",
    price: QUOTE,
  },
  {
    id: "crm-and-custom-software",
    name: "CRM & custom software",
    audience: "business",
    line: "A CRM, automation for orders, bookings and reminders, and web apps built around how you work.",
    items: ["CRM systems", "Business automation", "Web apps", "Dashboards and reports", "Integrations"],
    href: "/services/crm-and-custom-software",
    price: QUOTE,
  },
  {
    id: "digital-marketing",
    name: "Digital marketing",
    audience: "business",
    line: "Marketing for any product or service: Google profile, social media, ads and content.",
    items: ["Google Business Profile", "Social media", "Ads management", "Content", "Online presence for brands"],
    href: "/services/digital-marketing",
    price: QUOTE,
  },
  {
    id: "career-help",
    name: "Career help",
    audience: "people",
    line: "Resume, LinkedIn profile and a portfolio website for freshers and experienced people.",
    items: ["Resume", "LinkedIn profile", "Portfolio website", "Online presence"],
    href: "/services/career-help",
    price: QUOTE,
  },
  {
    id: "developer-job-support",
    name: "Developer job support",
    audience: "people",
    line: "One-to-one help for working developers: pairing, debugging, code review and interview practice.",
    items: ["Live pairing", "Debugging", "Code review", "A new stack", "Mock interviews"],
    href: "/services/developer-job-support",
    price: QUOTE,
  },
  {
    id: "job-alerts",
    name: "Job alerts",
    audience: "people",
    line: "Job openings for freshers and experienced people, shared in a WhatsApp group you can join.",
    items: ["Freshers", "Experienced", "Direct apply links", "WhatsApp"],
    href: "/jobs",
    price: "Join the feed",
  },
  {
    id: "investments",
    name: "Investments",
    audience: "people",
    line: "Coming soon. Nothing is offered yet.",
    items: [],
    href: "",
    price: "Coming soon",
    soon: true,
  },
] as const;

export const groupsFor = (a: Audience) => SERVICE_GROUPS.filter((g) => g.audience === a);

/** True once the owner has put at least one real group link in JOB_ALERTS. */
export const jobAlertsLive = () => Boolean(JOB_ALERTS.whatsapp || JOB_ALERTS.telegram);

export const JOB_ALERTS_WA_TEXT = "Hi SiteBlitz, please add me to your job alerts. My field: ___ · Experience: ___ · City: ___";
