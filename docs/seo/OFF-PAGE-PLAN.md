# SiteBlitz off-page plan: profiles, citations, earned links, cross-links (draft, 2026-12-03)

Status: **plan only. Nothing below exists yet** (no Google Business Profile, no listings, no company pages, no links).
Day-1 technical steps (domain, Search Console, Bing, IndexNow, Brave) are in
[docs/SEO-LAUNCH-CHECKLIST.md](../SEO-LAUNCH-CHECKLIST.md) and are not repeated here. This plan starts where that one ends.

Tags: **[OWNER]** needs the founder's login, identity, money or decision. **[CLAUDE]** Claude Code drafts, checks or
changes code. A step marked both: Claude prepares, the owner clicks.

---

## 1. Goal and the entity rule

**Goal.** Make "SiteBlitz" one consistent, verifiable entity off the site, so search engines and AI answers connect the
brand to its eight service groups. Earn a few real links and mentions, and get referral enquiries. Nobody can guarantee a
ranking; the first realistic win is brand queries ("siteblitz", "site blitz") once the domain and profiles exist.

**Order.** Buy `siteblitz.in` and set `NEXT_PUBLIC_SITE_URL` first (checklist, "Before day 1"). Every profile then gets
the final URL on day one. A listing made on `siteblitz.vercel.app` means a second edit on every profile later.

### Canonical entity block (copy exactly; every profile uses these values)

| Field | Value | Source / rule |
|---|---|---|
| Name | `SiteBlitz` (one word, capital S and B) | `SITE.name`. Never add keywords ("SiteBlitz Web Design Surat"). |
| Alternate name | `Site Blitz` | `BRAND_ALTERNATE_NAMES` in `src/lib/seo.ts`. Use only where a field asks for it. |
| Descriptor, short (≤120 chars) | `Gujarat-based studio: websites, apps, chatbots, AI and marketing for businesses; job alerts and career help for people.` | **Proposed** [OWNER] approve. Must match the new `SITE.tagline` once the rebrand ships. |
| Location | `Gujarat-based` / region `Gujarat, India` | `SITE.region`, `SITE.locationLine`. No street, no city, no "office". Never Mumbai. |
| Phone / WhatsApp | `+91 82000 42940` (E.164 `+918200042940`) | `SITE.phone`. The same number on every profile. |
| Website | `https://siteblitz.in` (after purchase) | Until then: do not create listings. |
| Email | leave blank | `SITE.emailLive` is `false`. Public email only after a real send/receive test. |
| Hours | [OWNER] choose once, use everywhere | Not written anywhere yet. Do not guess. |
| Logo | `public/brand/logo-icon.png` (1024 x 1024) | Same file everywhere. |
| Founder | never shown | No name, no photo, no "founded by" field. Leave founder fields blank. |
| Year founded, staff count, client count | leave blank | Not in `site.ts`; never invent. |
| Advisor name | `Sitara`, "the SiteBlitz advisor" | In owner-facing text she is the advisor. |

### sameAs rule (`src/lib/seo.ts`, `organizationNode()`)
- The code comment already says it: sameAs stays out until a profile is **real and verified**.
- A profile qualifies when: it is live, it opens without login, it shows the canonical block above, and (where the
  platform offers it) it is verified. **[OWNER]** sends Claude the exact URL.
- **[CLAUDE]** adds it to `sameAs`, runs `npm test` + `npm run build`, commits as `seo: sameAs <platform>`.
- Only SiteBlitz's own profiles. A separate brand (for example the ToolDojo YouTube channel) never goes in `sameAs`.
- Never add a directory listing that SiteBlitz does not control (Justdial auto-pages, scraped profiles).

### Service groups (what every profile may list)
| # | Group | Target page | May appear on profiles? |
|---|---|---|---|
| 1 | Websites: build, redesign, maintenance | `/services/business-websites`, `/services/landing-pages`, `/services/ecommerce-and-booking`, `/services/seo-and-geo`, `/services/care-plans`, `/services/project-rescue` | Yes |
| 2 | Mobile apps (Android, iOS) | `/services/mobile-apps` | Yes, once the page is live |
| 3 | Chatbots for businesses (WhatsApp, Telegram); Sitara is the live demo | `/services/chatbots-and-ai` | Yes, once live |
| 4 | AI development, CRM systems, custom software | `/services/crm-and-custom-software`, `/services/chatbots-and-ai` | Yes, once live |
| 5 | Digital marketing for any product or service | `/services/digital-marketing` | Yes, once live |
| 6 | Career help: job alerts, resume and portfolio help | `/services/career-help`, `/jobs` | Yes, once live |
| 7 | Online presence / portfolio boost for candidates and brands | `/services/career-help`, `/services/digital-marketing` | Yes, once live |
| 8 | Investments | none | **No.** "Coming soon" on the site only. Never on a listing, post or pitch. |

Risk (one line): investment advice in India needs SEBI registration (Investment Advisers Regulations, 2013); check before
the site says more than "coming soon".

---

## 2. Google Business Profile (GBP)

Eligibility gate first. Google requires in-person contact with customers. A business that only works online is not
eligible, and a profile made anyway can be suspended. The checklist already says this; the steps below apply only if
step 0 is "yes".

| # | Step | Who |
|---|---|---|
| 0 | Decide: do you really meet clients in person (at their shop or office) in named places? If no, skip all of section 2 and do section 3. | [OWNER] |
| 1 | Domain live, `NEXT_PUBLIC_SITE_URL` set, Search Console verified (checklist). | [OWNER] |
| 2 | business.google.com/add, signed in with the Google account that will own the brand long term. Name: `SiteBlitz` only. | [OWNER] |
| 3 | Business type: **service-area business**. Enter the real working address for verification, then choose **"I deliver goods and services to my customers"** and clear the public address so it stays hidden. Never a virtual office or co-working address you do not use. | [OWNER] |
| 4 | Service areas: only cities you really visit, each within about 2 hours' drive of your base (Google's guideline). Up to 20 areas. Candidates to confirm or drop: Navsari, Surat, Valsad, Bharuch, Vapi. Never "All India". | [OWNER] |
| 5 | Primary category: **Website designer** (matches the checklist and the largest service group). | [OWNER] |
| 6 | Secondary categories: pick only those with a live page and real work. Candidates, confirm each exists in the category picker at setup time (Google edits the list): `Software company`, `Internet marketing service`, `Marketing agency`, `Computer consultant`, `Career guidance service`. Start with at most 4. | [OWNER] picks, [CLAUDE] re-checks against live pages |
| 7 | Phone `+91 82000 42940`, website `https://siteblitz.in/?utm_source=gbp&utm_medium=listing&utm_campaign=profile`. | [OWNER] |
| 8 | Hours: the value chosen in section 1. | [OWNER] |
| 9 | Services list (below). No price unless it is already in `src/lib/offer.ts`; copy it from there exactly. | [CLAUDE] writes text, [OWNER] pastes |
| 10 | Description (draft below, 539 characters, limit 750). | [CLAUDE] drafted, [OWNER] approves and pastes |
| 11 | Verification: Google chooses the method (often a short video showing the business is real: branded material, working tools, the business WhatsApp). Do not post or edit heavily until verified. | [OWNER] |
| 12 | Photos (rules below). | [CLAUDE] prepares files, [OWNER] uploads |
| 13 | Add the profile URL to `sameAs` once verified (section 1). | [OWNER] sends URL, [CLAUDE] edits |
| 14 | Weekly post, Q&A and reviews (below). | both, see each rule |

### Services list (GBP "Services", custom entries)
Website design and build · Website redesign · Website maintenance and care plans · Landing pages ·
E-commerce and booking websites · SEO and AI-search (GEO) setup · Website rescue for broken or abandoned sites ·
Android app development · iOS app development · WhatsApp chatbot for business · Telegram chatbot for business ·
AI development · CRM systems · Custom software · Digital marketing · Resume and portfolio help ·
Online presence for professionals and brands.
Not listed: job alerts (a free channel, not a service), investments (coming soon).
Each service description (≤300 chars) is a one-line summary of its page on the site. [CLAUDE] writes them from the
live page copy once each new page ships.

### Description draft (539 characters, uses only facts in `site.ts` plus the new service list)
> SiteBlitz is a Gujarat-based studio that helps businesses and people grow online. For businesses, we build, redesign and maintain websites, build Android and iOS apps, set up WhatsApp and Telegram chatbots, and develop AI tools, CRM systems and custom software. We also plan and run digital marketing for products and services. For people, we share job alerts and help with resumes, portfolios and online presence. Most conversations happen on WhatsApp. We meet clients within our service areas and work remotely with clients across India.

GBP does not allow URLs or promotional claims in the description. Re-check every sentence against the live site before
pasting; if a service page has not shipped, drop that clause.

### Photos rule
- Logo: `public/brand/logo-icon.png`. Cover: a real screenshot of the live home page from `next start` (dev mode stamps
  the "N" indicator).
- Allowed: real client work shown on `/work` **with that client's consent**, screen recordings or screenshots of
  Sitara using the owner's own test chat (no customer names, numbers or messages), real screenshots of the free grader.
- Never: stock photos presented as SiteBlitz's office or team, the founder's face, demo sites from `/demo/*` (they are
  fictional), AI-generated "office" images, someone else's work.

### Posts cadence
- One update per week (calendar in section 6). Each post links to one page with a UTM (`utm_medium=post`).
- Offers only if they are in `offer.ts`. No "guaranteed", "No. 1", "top-rated", result numbers or client counts.
- [CLAUDE] drafts the week's post with the LinkedIn post; [OWNER] publishes (GBP is not automated).

### Q&A
- If the profile still shows a Q&A section (Google has been replacing it with AI answers in Maps), the owner may post
  2-4 real questions customers ask, answered from `site.ts` FAQ text. Never fake questions from other accounts.
- Either way, the same answers live in the site FAQ and in the description and services, which is where AI answers read.

### Reviews rule
- Ask **only real clients** after delivery, using GBP's "Ask for reviews" link, in the WhatsApp chat you already have
  with that client (an existing conversation, not a cold message).
- Ask every finished client the same way. No review gating (asking only happy clients), no discount, gift, free month or
  anything else in return, no reviews from friends, family or staff, never write a review for someone.
- Reply to every review, good or bad, with facts only. Never quote a review on the site unless the reviewer agrees and it
  is linked to its source (the `/proof` rule: every claim verifiable).

---

## 3. Directories and citations

Rules for every row: canonical block from section 1, no founder name, no invented client, staff, year or review, no paid
placement ("featured", "sponsored", "top agency" badges). If a listing makes a public street address or GST mandatory,
skip it: no address is published and SiteBlitz is not GST-registered. Status of every row today: **not started**.

NAP column: N = `SiteBlitz`, P = `+91 82000 42940`, W = `https://siteblitz.in` + UTM `utm_source=<source>&utm_medium=listing&utm_campaign=profile`,
L = "Gujarat, India" or the service-area field, address hidden.

| # | Listing | Purpose | Fits service groups | NAP fields | Who | Priority |
|---|---|---|---|---|---|---|
| 1 | Google Business Profile | Local pack, Maps, brand panel | 1-7 | N, P, W, L (hidden address, service areas) | [OWNER] (section 2) | P1, only if eligible |
| 2 | WhatsApp Business app profile (the business number) | The profile every enquirer sees | 1-7 | N, W, descriptor, category, hours; no address | [OWNER] | P1 |
| 3 | LinkedIn Company Page | Entity + B2B audience + posting channel | 1-7 | N, W, tagline (short descriptor), industry, "Gujarat, India", company size = the true range ([OWNER] picks) | [OWNER] creates by hand, [CLAUDE] drafts copy | P1 |
| 4 | Bing Places for Business | Bing, Copilot, ChatGPT search local data | 1-7 | Import from GBP; check the address stays hidden after import | [OWNER] | P1 (after GBP) / P2 without GBP |
| 5 | Facebook Page (Meta) | Entity, reviews, and a prerequisite for most Meta business tools | 1-7 | N, P, W, descriptor, category, "Gujarat, India", no address | [OWNER] | P2 |
| 6 | Instagram professional account | Visual work, short Sitara clips, job-alert promos | 1, 3, 5, 6, 7 | N, W in bio, P via contact button | [OWNER] | P2 |
| 7 | Clutch (free profile) | B2B agency discovery; reviews come from verified client interviews | 1-5 | N, W, P, "Gujarat, India", services, min. project size only if in `offer.ts` | [OWNER] | P2 |
| 8 | GoodFirms (free profile) | Agency discovery, India-heavy buyers | 1-5 | Same as Clutch | [OWNER] | P2 |
| 9 | Crunchbase (organization profile) | Entity data many tools and AI models read | 1-7 | N, W, short descriptor, location "Gujarat, India"; founder fields blank | [OWNER] | P2 |
| 10 | Apple Business Connect | Apple Maps / Siri place card | 1-7 | Only if it accepts a service-area business without a public address; otherwise skip | [OWNER] | P3 |
| 11 | Justdial (free listing) | Indian local search; phone-led leads | 1, 2, 5 | Only if you accept its public location and contact fields (checklist rule) | [OWNER] decides | P3 |
| 12 | Sulekha (free profile) | Indian service-lead marketplace | 1, 2, 5, 6 | N, P, W; lead packages are paid: judge as a lead channel, not SEO | [OWNER] decides | P3 |
| 13 | IndiaMART (free seller listing) | B2B buyers searching for software and IT services | 1, 2, 4 | N, P, W; skip if GST is mandatory | [OWNER] decides | P3 |
| 14 | DesignRush (free agency listing) | Agency discovery, global | 1, 2, 5 | N, W, services; never buy a "top agency" placement | [OWNER] | P3 |
| 15 | GitHub organization | Developer credibility for apps, AI and custom software | 2, 3, 4 | Org name `siteblitz` if free (record the real handle here), W, descriptor; only with a real public repo | [OWNER] creates, [CLAUDE] prepares a repo if one is approved | P3 |
| 16 | Product Hunt (product page for `/tools/grader`) | Launch traffic and a profile link for the free tool | 1 | Product name, W with UTM; **a launch shows the maker's personal profile**: owner decides, or skip | [OWNER] decides | P3 |
| 17 | Behance (profile named SiteBlitz) | Portfolio for design-led buyers | 1, 2, 7 | N, W; only real `/work` projects with client consent, never `/demo/*` | [OWNER] | P3 |
| 18 | Job-alerts channel (WhatsApp Channel and/or Telegram channel), proposed name "SiteBlitz Job Alerts" | Owned channel for group 6; the link the outreach in section 4 promotes | 6, 7 | N in the channel name, W = `/jobs` with UTM, descriptor; link to be filled by the owner: `{JOBS_CHANNEL_URL}` | [OWNER] creates, [CLAUDE] puts the link on `/jobs` | P1 for group 6 |

Not on this list, on purpose: bulk "submit to 500 directories" services, paid citation packages, any site that sells
"high-DA" profile links, SGCCI or GCCI paid membership (a real membership is fine, but it is a paid decision for the
owner, not an SEO task: see the checklist).

[CLAUDE] keeps this table current: when the owner reports a listing live, Claude updates its row with the live URL and
date (status column added then), checks the public page against the canonical block, and proposes `sameAs` only for rows
1-9 and 15 once verified.

---

## 4. Backlinks: earned only

| # | Tactic | Target page | How | Who |
|---|---|---|---|---|
| 1 | Pitch the research | `/research/gujarat-business-websites-2026`, `/research/gujarat-business-websites-2026/surat`, `/research/india-business-website-records-2026` | One-to-one emails to Gujarat business reporters, chamber newsletters (SGCCI template already in the checklist), Indian small-business, data and tech bloggers. Lead with the method and the CSV (`/data.csv` on each study), never with a headline number. Every figure is a "URL retained after filtering", never "has a website". One follow-up at most. | [CLAUDE] drafts one email per recipient, [OWNER] sends from his own mailbox |
| 2 | Use the CC BY 4.0 licence | same | The study pages already license the aggregate counts and CSV under CC BY 4.0. When someone reuses a chart or count, ask (once) for the attribution link the licence expects. | [CLAUDE] finds reuses monthly (search the study title), [OWNER] emails |
| 3 | Free tool | `/tools/grader` | Submit to curated "free website checker" roundups and resource pages that accept suggestions; one Product Hunt launch only if the owner accepts the maker-profile point. | [CLAUDE] lists candidate pages, [OWNER] submits |
| 4 | Guest posts | the matching `/services/*` or `/blog/*` page | Useful articles (no sales copy) on small-business, marketing, career and developer blogs that accept contributions without payment. Byline "SiteBlitz team" where the site allows a brand byline; skip sites that require a named person unless the owner decides otherwise. Paid placement = never. | [CLAUDE] drafts, [OWNER] pitches and submits |
| 5 | Expert-source platforms | research and service pages | Qwoted, Featured.com, Help a B2B Writer, SourceBottle: answer only queries about websites, small-business tech, AI tools for SMEs, job search. Most outlets quote a named person: answer as "the SiteBlitz team" where allowed, otherwise skip (founder anonymity). | [OWNER] signs up, [CLAUDE] drafts answers |
| 6 | Client credit | `/` or that client's `/work` case study | "Website by SiteBlitz" in a client footer **only with the client's written consent** (a saved WhatsApp message is enough). Anchor is the brand name only. Never keyword anchors ("best website designer Surat"): Google lists widely distributed keyword footer links as link spam. | [OWNER] asks, [CLAUDE] adds the credit in the build |
| 7 | Job-alerts partnerships | `/jobs`, `/services/career-help` | Email college placement cells and training institutes at the addresses they publish on their own sites: what the channel is, that it links only to official employer postings, and a request to list it on their student resources page if they find it useful. Email only, one follow-up, never cold WhatsApp, never SMS with a link. | [CLAUDE] builds the list from public college pages and drafts emails, [OWNER] sends |
| 8 | Unlinked mentions | the page mentioned | Monthly search for "SiteBlitz" / "Site Blitz" outside our domain; where a page mentions the brand without a link, ask once for one. | [CLAUDE] finds, [OWNER] emails |
| 9 | Community answers | the one page that answers the question | Answer real questions in communities whose rules allow a relevant link (Indie Hackers, Stack Overflow, relevant subreddits): the answer must stand alone without the link. One brand account per platform, no other accounts. | [OWNER] |
| 10 | Open-source a small tool (proposal) | GitHub org, README links home | Only if something genuinely reusable exists (for example the IndexNow diff scripts). Needs an owner yes and a PHASES row. | [CLAUDE] proposes, [OWNER] approves |

Job-alerts trust rules (they protect the brand and every link it earns): post only jobs that link to the employer's
official page or an official job board; never charge anyone to see or apply to a listed job; never promise a placement,
interview or salary; collect no personal data from followers.

Outreach email rules: one recipient per email, real sender, why this is relevant to them, one follow-up, an opt-out line
("Reply 'no' and I will not write again"), no bought or scraped lists. **No UTM on links meant to be cited** (pitches,
guest-post bylines, CSV credits): journalists paste the link as-is and the UTM ends up in a permanent article.

### Never do
- Buy links, "high-DA backlinks", link insertions, paid guest posts, or "sponsored" posts without `rel="sponsored"`.
- Private blog networks (PBNs), expired-domain redirects, link farms, link exchanges or "link to me and I link to you" schemes.
- Bulk directory or citation submissions, paid badges, "top agency" awards that charge a fee.
- Fake, bought, swapped or incentivised reviews; review gating; reviews from the owner's own or friends' accounts.
- More than one GBP, a virtual-office address, keywords in the business name.
- Cold WhatsApp (app or API), SMS carrying a link, multiple accounts or sockpuppets, auto-posting on LinkedIn.
- Comment or forum spam, AI-generated mass guest posts, scraping emails for bulk mail.
- Claims of rankings, guaranteed results, client counts, "No. 1", or any number not in `site.ts`, `offer.ts` or the studies.
- Showing a `/demo/*` site as client work, or the founder's name or face anywhere.
- Anything about investments beyond "coming soon".

---

## 5. LinkedIn and YouTube cross-links with AI Pulse (proposal: owner approves before any of it starts)

Facts used: the AI Pulse project (`E:\YOUTUBE\AI-PULSE`) publishes to the YouTube channel named **ToolDojo**, handle
`tooldojo` (from its `config.json` `channel_name` / `channel_handle`; [OWNER] confirm). The LinkedIn engine
(`D:\Temp\Linkdin`) is the founder's personal brand and never acts on linkedin.com; everything on LinkedIn is by hand.

### LinkedIn Company Page (founder-less brand posting)
- [OWNER] creates the page by hand: name `SiteBlitz`, URL slug `siteblitz` if free, website with
  `?utm_source=linkedin&utm_medium=listing&utm_campaign=profile`, tagline = short descriptor (section 1), logo, a cover
  made from a real site screenshot. This replaces the older tagline in the checklist ("Gujarat-based website studio ...").
- Page posts appear as SiteBlitz. Page admins are not shown publicly; no face, no name, no "Founder" field.
- Decision for [OWNER]: listing SiteBlitz as an employer on a personal profile publicly links the founder's name to the
  brand. Recommendation: do not, until you decide to be visible.
- The personal-brand engine in `D:\Temp\Linkdin` does not post SiteBlitz content, so the two identities stay separate.
- Cadence: one post a week (section 6). Formats: a document/carousel built from a blog or research page, a short Sitara
  screen recording (owner's test chat only), a job-alerts digest pointing to `/jobs`.
- [CLAUDE] drafts each post and its UTM link; [OWNER] posts it by hand.

### ToolDojo videos linking to SiteBlitz
| Where | What | Rule |
|---|---|---|
| Description | One line on **relevant** videos only (AI tools for business, chatbots, automation, AI for job seekers): "Want this built for your business? SiteBlitz builds chatbots and AI tools: https://siteblitz.in/services/chatbots-and-ai?utm_source=youtube&utm_medium=video&utm_campaign=tooldojo_desc". Job-seeker videos point to `/jobs` instead. | AI Pulse writes descriptions in code, so this needs a spec row and an owner "yes" **in the AI-PULSE project**; nothing changes there from this plan. |
| Pinned comment | The same link with `utm_content=pinned`, posted from the channel account on matching videos. | By hand or by the AI-PULSE pipeline after its own approval. |
| End screens | Link to another ToolDojo video or playlist. An end-screen link to an outside website needs YouTube Partner Program membership and an associated, verified website. | Only after both are true. |
| Channel links (About) | "SiteBlitz" -> `https://siteblitz.in/?utm_source=youtube&utm_medium=channel_link&utm_campaign=tooldojo` | [OWNER] in YouTube Studio. |

Notes: YouTube links are nofollow; the value is referral visits and brand association, not link equity. ToolDojo is a
separate brand: it does not go in SiteBlitz's `sameAs`. Same owner promoting his own brand is not a paid promotion, so no
paid-promotion label is needed; say it plainly if asked.

### SiteBlitz linking back (future phase, not built)
- Option A (recommended): embed one relevant ToolDojo video in a matching blog post or service page, with a click-to-load
  facade (thumbnail first, the player only after a tap), so first paint and `/proof` vitals are untouched (Convention 4).
- Option B: a `/videos` page listing relevant ToolDojo videos, registered in `src/lib/pages.ts`, with `VideoObject`
  data built through `src/lib/seo.ts` node builders (never hand-written JSON-LD).
- Either option is a new phase: [CLAUDE] adds a row to `docs/PHASES.md` only after the owner approves.

---

## 6. 12-week content calendar

Week 1 = the Monday after `siteblitz.in` is live and Search Console is verified. A topic whose page has not shipped
moves to the next free week. Every link gets a UTM (section 7) except pitch and guest-post links. "CLAUDE / OWNER" = Claude
drafts, the owner publishes or sends. No topic promises a ranking, a job, revenue or any other result.

| Week | Channel | Topic | Target page | Who |
|---|---|---|---|---|
| 1 | LinkedIn page | What SiteBlitz does now: the service groups in one carousel | `/services` | CLAUDE / OWNER |
| 1 | GBP (if eligible) | First update: services overview | `/services` | CLAUDE / OWNER |
| 2 | Email outreach | Gujarat study pitch: SGCCI + a few Gujarat business reporters (checklist template) | `/research/gujarat-business-websites-2026` | CLAUDE / OWNER |
| 2 | Job-alerts channel | Channel launch post; first placement-cell emails (batch 1) | `/jobs` | CLAUDE / OWNER |
| 3 | LinkedIn page | Landing page or full website: how to decide (from the existing post) | `/blog/landing-page-vs-website-what-your-business-needs` -> `/services/landing-pages` | CLAUDE / OWNER |
| 3 | GBP | Website build, redesign or care plan: what each covers | `/services/business-websites`, `/services/care-plans` | CLAUDE / OWNER |
| 4 | LinkedIn page | Sitara, the SiteBlitz advisor: a short screen recording of a multilingual enquiry (owner's test chat) | `/services/chatbots-and-ai` | CLAUDE / OWNER |
| 4 | ToolDojo (if approved) | Description line + pinned comment on matching AI-tool videos | `/services/chatbots-and-ai` | OWNER approves, AI-PULSE change |
| 5 | Blog + LinkedIn | WhatsApp or Telegram for a business chat advisor: what each platform allows | `/services/chatbots-and-ai` | CLAUDE / OWNER |
| 5 | Resource pages | Free website check: submit to curated tool lists | `/tools/grader` | CLAUDE / OWNER |
| 6 | Blog + LinkedIn | Android, iOS or both: questions to answer before building an app | `/services/mobile-apps` | CLAUDE / OWNER |
| 6 | Email outreach | India records study to data and tech bloggers | `/research/india-business-website-records-2026` | CLAUDE / OWNER |
| 7 | LinkedIn page | From spreadsheet to CRM: signs a business has outgrown its sheet | `/services/crm-and-custom-software` | CLAUDE / OWNER |
| 7 | Job-alerts channel | Weekly digest; placement-cell emails (batch 2) | `/jobs` | CLAUDE / OWNER |
| 8 | Blog + LinkedIn | A digital marketing plan for one product: what to measure first | `/services/digital-marketing` | CLAUDE / OWNER |
| 8 | GBP | Digital marketing for products and services: how a plan starts | `/services/digital-marketing` | CLAUDE / OWNER |
| 9 | LinkedIn page | Resume and portfolio checklist for freshers | `/services/career-help` | CLAUDE / OWNER |
| 9 | Guest post pitch | Career article for a student or careers blog (brand byline) | `/services/career-help` | CLAUDE / OWNER |
| 10 | LinkedIn page | What a professional's portfolio page should contain | `/services/career-help` | CLAUDE / OWNER |
| 10 | ToolDojo (if approved) | Pinned comment on an AI-for-job-seekers video | `/jobs` | OWNER approves, AI-PULSE change |
| 11 | LinkedIn page | How AI search engines read a business site (from the existing GEO post) | `/blog/generative-engine-optimization-geo-explained` -> `/services/seo-and-geo` | CLAUDE / OWNER |
| 11 | GBP | When an old website breaks: what to check first | `/services/project-rescue` | CLAUDE / OWNER |
| 11 | Expert-source platforms | Answer two relevant journalist queries as "the SiteBlitz team" | research or service page | CLAUDE / OWNER |
| 12 | Blog + LinkedIn | Online shop or booking site: what to decide first | `/services/ecommerce-and-booking` | CLAUDE / OWNER |
| 12 | Review | 12-week review with the monthly checklist (section 7); plan the next quarter | none | CLAUDE / OWNER |

---

## 7. Measurement

| Tool | What to read | Setup |
|---|---|---|
| Google Search Console (Domain property) | Performance split brand vs non-brand (query regex `(?i)site\s?blitz`); impressions per `/services/*` page; Page indexing; **Links -> Top linking sites** (the free backlink record) | Checklist, days 1-2 |
| Bing Webmaster Tools | Search performance, **Backlinks** report, IndexNow submissions, sitemap "Success" | Checklist, days 2-3 |
| GBP Performance (if a profile exists) | Searches and views, calls, website clicks, chat/messages, reviews and replies | Section 2 |
| SiteBlitz admin (`/admin/campaigns`) | Sessions by `utm_source` / `utm_medium` / `utm_campaign`; leads per source | Already built: the tracker stores all five UTM fields |

### UTM convention
Lowercase, underscores, no spaces (matches the `/admin/campaigns` example `utm_source=instagram&utm_campaign=july_offer`).
Never on internal links. Never on links meant to be cited (pitches, guest-post bylines, CSV credits).

| Parameter | Allowed values |
|---|---|
| `utm_source` | `gbp`, `bing_places`, `whatsapp_profile`, `linkedin`, `facebook`, `instagram`, `youtube`, `telegram`, `whatsapp_channel`, `clutch`, `goodfirms`, `crunchbase`, `justdial`, `sulekha`, `indiamart`, `designrush`, `github`, `producthunt`, `behance`, `email` |
| `utm_medium` | `listing` (profile website field), `post` (GBP / LinkedIn / Instagram post), `video` (YouTube description), `channel_link` (YouTube About), `channel` (job-alerts channel post), `email` (outreach where the link is not meant to be cited) |
| `utm_campaign` | `profile` (evergreen profile link), `services_launch`, `svc_<page_slug>` (e.g. `svc_mobile_apps`), `jobs`, `sitara_demo`, `grader`, `research_gujarat_2026`, `research_india_2026`, `blog_<short_slug>`, `tooldojo_desc`, `tooldojo` |
| `utm_content` (optional) | `w01`-`w12` (calendar week), `pinned`, `carousel`, `digest` |

Example: `https://siteblitz.in/services/mobile-apps?utm_source=linkedin&utm_medium=post&utm_campaign=svc_mobile_apps&utm_content=w06`

### Monthly review (first Monday of the month, about 45 minutes)
- [ ] GSC: last 28 days vs the 28 before; brand vs non-brand clicks and impressions; new pages with first impressions. [CLAUDE] reads exports or screenshots, [OWNER] opens GSC.
- [ ] GSC + Bing: new referring domains since last month; any unknown or spammy domain noted (no disavow unless there is a manual action).
- [ ] GSC Page indexing: any `/services/*`, `/jobs` or `/research/*` page not indexed, and why.
- [ ] GBP Performance and reviews: every review replied to. [OWNER]
- [ ] `/admin/campaigns`: sessions and leads per source; drop the channels that brought nothing for two months running.
- [ ] NAP audit: open every live listing; name, phone, website, descriptor and hidden address still match section 1. [CLAUDE]
- [ ] `sameAs`: any newly verified profile added to `src/lib/seo.ts`. [CLAUDE]
- [ ] Outreach log: sent, replied, linked; follow-ups due (one each, then stop).
- [ ] Job-alerts channel: follower count from the app [OWNER]; `/jobs` sessions with `utm_campaign=jobs`.
- [ ] Unlinked mentions and CC BY reuses found this month (section 4, rows 2 and 8).
- [ ] Calendar: done or skipped per week; next month's topics confirmed against shipped pages.

---

## 8. Owner tasks (priority order)

1. [ ] **Domain first.** Trademark name check, buy `siteblitz.in`, set `NEXT_PUBLIC_SITE_URL`, verify Search Console and Bing (checklist "Before day 1" and days 1-3).
2. [ ] **Approve the entity block** (section 1): the short descriptor wording and the business hours. Public email stays blank.
3. [ ] **GBP eligibility decision**: do you meet clients in person? If yes, list the real service-area cities (within about 2 hours' drive).
4. [ ] **Create and verify GBP** (only if step 3 is yes): service-area business, hidden address, `Website designer` primary, up to 4 confirmed secondary categories, services, description, photos.
5. [ ] **WhatsApp Business app profile**: descriptor, website with UTM, category, hours on the business number.
6. [ ] **LinkedIn Company Page** by hand, and decide whether your personal profile ever links to it (recommended: no for now).
7. [ ] **Create the job-alerts channel(s)** and send Claude the link (`{JOBS_CHANNEL_URL}`).
8. [ ] **Bing Places** (import from GBP, or create without GBP), address hidden.
9. [ ] **Send each verified profile URL to Claude** for `sameAs`.
10. [ ] **Send the Gujarat research pitch emails** (week 2) and the India study emails (week 6) from Claude's drafts.
11. [ ] **Send the placement-cell emails** (weeks 2 and 7) from Claude's drafts.
12. [ ] **Facebook Page and Instagram professional account**, canonical block only.
13. [ ] **Clutch, GoodFirms, Crunchbase** free profiles; founder fields blank, no paid placements.
14. [ ] **Approve or reject the ToolDojo cross-link proposal** (section 5) and confirm the channel name and handle.
15. [ ] **Founder-visibility decisions**: Product Hunt maker profile, expert-source platforms that need a named person, guest-post bylines.
16. [ ] **Ask each real client for a review** after delivery, the same way every time, with no incentive; reply to every review.
17. [ ] **Ask clients for footer-credit consent** (brand-name anchor only).
18. [ ] **Decide on Justdial, Sulekha, IndiaMART, DesignRush, Apple Business Connect, Behance, GitHub org** (P3; skip any that needs a public address or GST).
19. [ ] **Post each week's calendar item** (LinkedIn, GBP, channel) from Claude's drafts.
20. [ ] **Monthly review**: open GSC, Bing, GBP and `/admin/campaigns` for the section 7 checklist.
