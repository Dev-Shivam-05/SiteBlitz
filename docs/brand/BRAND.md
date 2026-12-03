# SiteBlitz brand (2026-12-03)

Owner's direction (via the Director, 2026-12-03): SiteBlitz is no longer "just a website development company". It is a
brand that helps everyone grow, businesses **and** people. This file is the source for every public line that
describes what SiteBlitz is. Code that states it: `src/lib/brand.ts` (descriptor, tagline, service groups, job-alerts
links), `src/lib/seo.ts` (Organization entity), `src/lib/llms.ts` (AI answer engines).

## 1. Name and descriptor

| Item | Value | Rule |
|---|---|---|
| Brand name | **SiteBlitz** | One word, capital S and B. "Site Blitz" is the only accepted alternate spelling (stated openly in JSON-LD and /faq). |
| Old descriptor | "website design & development studio" | Retired as the whole description. Still true for the websites group. |
| New descriptor | **digital growth studio for businesses and people** | Use after the name the first time on a page: "SiteBlitz, a Gujarat-based digital growth studio for businesses and people". |
| Location wording | "Gujarat-based" / "based in Gujarat, India" | Truthful-location rule FD-22: never a city or office the business does not operate from. No street address. |
| Founder | never named, never pictured | Founder constraint. |

## 2. Positioning

**One line:** SiteBlitz helps businesses and people grow online: websites, mobile apps, chatbots and AI, custom
software and marketing for businesses, and job alerts, career help and developer job support for people.

**Tagline:** *Build it. Get found. Grow.*

**Short promise (hero lead):** Websites, apps, chatbots and marketing for businesses. Job alerts and career help for
people. One team, plain prices, everything agreed in writing.

Why this wording: it names the categories a buyer searches for (the H1/heading rule of the design skill: say what is
sold and to whom), keeps the honest-pricing habit that already defines the site, and claims nothing that cannot be
shown today.

## 3. Voice

- Plain, short sentences. Name the thing (website, Android app, WhatsApp chatbot, resume), not an abstraction
  ("solutions", "synergy", "unlock").
- Honest by default: no invented prices, timelines, clients, reviews, counts, results or guarantees. Never promise a
  job, an interview, a ranking, leads, sales or investment returns.
- Prices only from `src/lib/offer.ts`. Every service without a price there says **"custom quote"** and points to a
  WhatsApp chat or to Sitara.
- Sitara is the advisor's proper name. Public copy may call her "our AI advisor"; never "bot" in owner-facing text.
- English on the website. Conversations (WhatsApp, Sitara) follow the customer's language.
- Buttons are a verb and an object: "Chat on WhatsApp", "Join job alerts", "Talk to Sitara", "See all services".

## 4. Service architecture

Two audiences, eight groups, one "coming soon". Every group has a page; the website group keeps its six existing
deep pages.

| # | Group | Audience | Page | What is in it | Price source |
|---|---|---|---|---|---|
| 1 | Websites | Businesses | `/services` (website rows) + `/services/business-websites`, `/landing-pages`, `/ecommerce-and-booking`, `/seo-and-geo`, `/care-plans` (maintenance), `/project-rescue` (redesign / repair) | New sites, redesigns, maintenance, any web work | `offer.ts` PACKAGES (Launch ₹7,999, Business ₹17,999, Custom by quote) |
| 2 | Mobile apps | Businesses | `/services/mobile-apps` | Android and iOS apps, cross-platform, app + admin panel | custom quote (`CUSTOM_BUILDS`) |
| 3 | Chatbots & AI | Businesses | `/services/chatbots-and-ai` | WhatsApp / Telegram chatbots, AI assistants, AI features in existing software; Sitara is the live demo | custom quote |
| 4 | CRM & custom software | Businesses | `/services/crm-and-custom-software` | CRM systems, business automation, web apps, internal tools | custom quote |
| 5 | Digital marketing & online presence | Businesses and brands | `/services/digital-marketing` | Marketing plans, social media, Google Business Profile, ads management, content; online presence for brands | custom quote; ad spend is never part of a package (`EXCLUSIONS`) |
| 6 | Career help & online presence | People | `/services/career-help` | Resume and LinkedIn profile help, personal portfolio websites, interview-ready online presence for freshers and experienced people | custom quote |
| 6b | Developer job support (added 2026-12-03, owner's list via the Director) | People (working developers) | `/services/developer-job-support` | One-to-one screen-share help for developers who already have a job: pairing, debugging, code review, a new stack on real tasks, task planning, mock interviews. Never proxy work: no interviews, meetings, logins or commits in the client's name | custom quote |
| 7 | Job alerts | People | `/jobs` | A WhatsApp job-alerts feed (`bots/job-radar` builds the daily queue with direct employer apply links; the owner posts it to his WhatsApp groups; Telegram later) | no price stated; the links live in `JOB_ALERTS` in `src/lib/brand.ts`, filled by the owner |
| - | Investments | People | none (a "coming soon" card only) | Nothing is offered yet | none |

Group order on the site: businesses first (websites, apps, chatbots & AI, CRM & software, marketing), then people
(career help, developer job support, job alerts), then the coming-soon card.

## 5. Rules that protect the brand

1. **Investments stay "coming soon" with no page, no form and no promise.** Investment advice in India needs SEBI
   registration (investment adviser or research analyst). Before anything beyond the card ships, the owner confirms the
   registration route. Never show returns, tips or "guaranteed" language.
2. **Developer job support is mentoring, never proxy work.** "Proxy support" in the impersonation sense (someone attends an
   interview or a meeting, logs in or commits as the client) is not offered and the page says so in its FAQ: it deceives
   the employer and can cost the client the job. Stacks named on the page are only the ones this studio builds with
   (JavaScript/TypeScript, React/Next.js, Node.js, MongoDB, Python).
3. **Career help never promises a job, an interview or a salary.** Job alerts repeat openings published by employers;
   SiteBlitz is not the employer and does not charge candidates for a job. Each alert should link to the employer's own
   posting (job-radar's job).
4. **Job-alert links are owner-filled.** Until `JOB_ALERTS.whatsapp` / `JOB_ALERTS.telegram` are set, the /jobs button
   opens a WhatsApp chat asking to be added; the page says so plainly.
5. **Website prices and terms are untouched.** offer.ts keeps every existing export and value (Sitara reads them).
6. **Demo sites stay fictional** and labelled; Sitara is the only "live demo" of the chatbot service and is real.
7. **No sameAs** in the Organization entity until a profile (Google Business Profile, LinkedIn, YouTube) is real and
   verified (`docs/seo/OFF-PAGE-PLAN.md`).

## 6. Where the new meaning shows

| Surface | Change |
|---|---|
| Home hero | Kicker lists the groups; H1 "Built to help you grow."; website price stays as the one hard fact. |
| Home | New "What we do" section with the two audiences and every group, right after the hero statement. |
| /services | Hub for all groups: businesses, people, coming soon; the website rows stay. |
| New pages | `/services/mobile-apps`, `/services/chatbots-and-ai`, `/services/crm-and-custom-software`, `/services/digital-marketing`, `/services/career-help`, `/services/developer-job-support`, `/jobs`. |
| Navigation | Header: Services, Work, Pricing, Jobs, Studio, Contact. Footer: services split by audience, Jobs added. |
| Metadata | Root title/description, home title/description, OG card text, Organization description and `knowsAbout`, llms.txt. |

## 7. Open items for the owner

- Job-alerts group links (WhatsApp channel and/or Telegram) for `JOB_ALERTS` in `src/lib/brand.ts`.
- Any price for apps, chatbots, software, marketing, career help or developer job support (until then: custom quote).
- Developer job support: confirm the stacks listed and the session hours the team can really cover.
- Investments: SEBI route decision before anything beyond "coming soon".
- Whether Sitara should also answer the new service groups (her knowledge lives in `bots/sitara`, another chat owns it).
