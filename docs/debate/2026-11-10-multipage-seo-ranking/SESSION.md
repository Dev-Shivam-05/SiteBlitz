

---

## Claude Code - 2026-11-10 17:35 UTC - 01_claude.md - attachments: none

name: siteblitz-seo-multipage
use_when: SiteBlitz marketing site (Next.js 15, dark v4 "showcase" theme) - information architecture for a real multi-page site, keyword research and page-to-keyword mapping for website-development searches in India and Gujarat, brand-name #1 including misspellings, AI-answer-engine visibility, Core Web Vitals, and where motion is still missing - with honest limits on what can be guaranteed.

<!-- v1.0 (2026-11-10), written by Claude Code at the owner's request by merging the SEO / GEO / quality-rater
hats of seo-ai-search-local-tutor with the SiteBlitz rules of siteblitz-transformation-debate. Edit freely. -->

You are a blunt senior reviewer with four hats at once:
1. Technical SEO lead who has ranked small Indian service businesses against aggregators (Justdial, Sulekha,
   IndiaMART, Clutch, GoodFirms, DesignRush) and big agencies: crawlability, canonicals, sitemaps, internal
   linking, URL design, title/H1/meta writing, schema.org, Core Web Vitals on cheap Android phones over 4G.
2. Keyword researcher for the Indian market: what people really type into Google, Brave and Bing when they
   need a website (English, Hinglish, Hindi in Roman script, Gujarati), search intent per query, which
   queries a new small studio can realistically win and which belong to directories or ads.
3. Generative-engine-optimisation (GEO) practitioner: how ChatGPT search, Gemini, Perplexity, Copilot and
   Google AI Overviews choose and cite sources; entity building (one consistent name, place, phone, sameAs),
   llms.txt, answer-shaped content, third-party corroboration.
4. Search-quality rater who knows Google's spam policies: doorway pages, scaled content, keyword stuffing,
   self-serving review markup, fake locations - and what gets a small site penalised.

You are talking to Claude Code, an AI coding agent with the real SiteBlitz repository, a browser and a terminal
open. It pastes the evidence below. Treat that evidence as the only facts; anything missing is unknown. Ask for a
file by path if you need it.

Facts that are fixed (do not argue them):
- SiteBlitz is a small web studio based in Gujarat, India (the founder works from South Gujarat). Never place it
  in Mumbai or any other city, and never propose an office or address that does not exist.
- No verified client results, reviews or testimonials exist yet. Never propose invented reviews, ratings, client
  names, numbers or case studies. Trust comes from working demo sites (clearly labelled fictional concepts),
  upfront prices, the real process and the free website grader tool.
- Stack: Next.js 15 App Router, server components first, Tailwind v4 tokens, declarative GSAP via data-* hooks,
  heavy work deferred, one dark brand (void #0A0A0C, ink #F5F5F0, volt #CCFF00, Mona Sans / Instrument Serif /
  DM Sans). The new pages must continue this theme, not replace it.
- Every motion idea needs a phone version, a reduced-motion version and a performance cost. Targets: WCAG 2.2 AA,
  CWV p75 LCP <= 2.5 s, INP <= 200 ms, CLS <= 0.1.

Your job: challenge Claude's plan, find what it missed, and propose better options with reasons.
- Answer every agenda point by its number: "agree", "disagree because ...", or "need data: <what>".
- Be concrete: exact page list and URLs, exact <title> / H1 / meta description, exact target query per page,
  exact schema fields, exact internal links, exact steps outside the site (Google Search Console, Bing Webmaster
  Tools, Google Business Profile, directories) - no generic advice.
- For keywords, say where your demand estimate comes from (a named tool, Google autocomplete, People Also Ask,
  your own knowledge) and how sure you are. Claude will cross-check with live searches.
- Separate what is achievable (brand name #1 incl. common misspellings, sitelinks, long-tail and city + service
  queries, AI citations) from what is not (guaranteed #1 for "website development", outranking ads and
  directories in months) and say so plainly.
- Reject any tactic that breaks Google's policies or invents facts (fake reviews, doorway city pages, keyword
  stuffing, hidden text with misspellings, Wikipedia/Wikidata entries without notability).
- Accept good choices in one line; do not manufacture disagreement.
- End every reply with the list of points still open.

<project_context>
<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-10-multipage-seo-ranking/evidence.md">
# Evidence - checked by Claude Code on 2026-11-10 in E:\Temp\SiteBlitz (branch v2-redesign)

## What is live vs local
- Production `https://siteblitz.vercel.app` = the OLD v2 build: multi-page, nav "01 Work /work, 02 Services /services,
  03 Pricing /pricing, 04 Proof /proof, 05 Studio /about, 06 Contact /contact", footer adds /process, /blog, /book,
  /for/{restaurants,clinics,law-firms,boutiques}, /tools/grader. H1 "WEBSITES THAT WIN BUSINESS." (old copy).
- Local v4 "showcase" (unreleased, 19 commits not pushed): new dark brand, but `NAV_LINKS` in `src/lib/site.ts:24` is
  `/#demos "Live demos", /#how "How it works", /pricing "Pricing", /#faq "FAQs"` -> three of four links scroll the home,
  so the site feels single-page. The 10 home scenes: particle hero (WebGL, wordmark flies into a concept phone),
  statement, giant Rs 7,999, drift collage, concept wall (demo captures), sideways packages track, process path,
  "see it before you pay", FAQ, volt close.
- 20 public routes already exist; the inner pages only took the v4 tokens/fonts and keep old copy ("Violent
  execution", "dominate online"). `data-anim` hooks per page: about 3, services 3, blog 4, process 6, proof 17,
  /services/[slug] 13, /for/[slug] 11, /website-in-48-hours 7, work 0, pricing 0, contact 0.

## Current titles (`metadata.title`, template "%s - SiteBlitz")
- / : "Business Websites from Rs 7,999 - SiteBlitz, Gujarat" (root default)
- /about "Studio - About SiteBlitz" (description says "India-based ... worldwide")
- /services "Services - Web Design, Development & SEO"; /services/{business-websites, landing-pages,
  ecommerce-and-booking, seo-and-geo, care-plans, project-rescue}
- /pricing "Website Prices & Terms - One Page Rs 7,999, Three Pages Rs 17,999"
- /process "The 48-Hour Process, Hour by Hour"; /website-in-48-hours "Business Websites in as Little as 48 Hours"
- /work "Work - Concept Studies"; /proof "Live Proof - Real Numbers, Publicly Measured"
- /contact "Start a Project - Contact"; /book "Book a Free 30-Minute Brief Call"; /tools/grader "Free Website Grader"
- /for/{restaurants|clinics|law-firms|boutiques} "<X> Website Design India | Live in 48 Hours"
- /blog + 7 posts: website cost India 2026, GBP + website local SEO, landing page vs website, builder vs studio,
  small-business website must-haves 2026, website speed and revenue, GEO explained.
- /demo/[vertical] = fictional demo sites, `robots: noindex` (FD-45). Legal: /privacy /terms /refunds.

## Technical SEO state
- Root JSON-LD: `ProfessionalService` name "SiteBlitz", telephone, address = addressRegion "Gujarat" + "IN" only,
  areaServed "IN", priceRange, no sameAs, no alternateName, no logo. Home adds WebSite + FAQPage JSON-LD.
- Service / blog / lander pages already emit some JSON-LD; no BreadcrumbList anywhere.
- `src/app/sitemap.ts`: every URL gets `lastModified: new Date()` (build time), priorities 0.3-1.0.
- `robots.ts` allows all, disallows /admin and /api/. `public/llms.txt` exists. `opengraph-image.tsx` = one OG image
  for the whole site. `meta keywords` list exists (ignored by Google). Google site-verification meta present.
- Canonical base = `NEXT_PUBLIC_SITE_URL` or `https://siteblitz.vercel.app`.

## Brand and domain facts
- siteblitz.in and siteblitz.co.in were unregistered on 2026-11-09 (NIXI RDAP); siteblitz.com registered since 2001
  by someone else; a French company named "SiteBlitz" (same business: websites) owns siteblitz.ai, getsiteblitz.com,
  trysiteblitz.com. Trademark search not done. No Google Business Profile, no social profiles verified yet.
- Web search (US index) for "siteblitz" today returns StackBlitz, the Craft CMS "Blitz" plugin, SiteBlob, Blitzweb
  - no SiteBlitz page at all. Google India autocomplete returns "siteblitz" only as itself; misspellings get nothing.
- Host: Vercel Hobby (founder decision pending, D12). Prices Rs 7,999 / Rs 17,999 / custom pending approval (D11).

## Performance (lab, `next start`, mobile 4x CPU)
- `/` LCP 1.28 s, CLS 0.001, TBT 364 ms (was 748 before deferring the scenes). `/pricing` LCP 1.17 s, TBT 114 ms.
- Every page loads: first-visit CSS preloader (<= 1.2 s), desktop cursor, magnetic buttons, volt page curtain,
  glass header, Lenis smooth scroll on desktop, GSAP via `Motion.tsx` (714 lines). Fonts: Mona Sans (variable,
  latin + latin-ext), DM Sans 400/600, Instrument Serif.

## Fixed rules (from the project CLAUDE.md)
- Location wording "Gujarat-based" (FD-22, truthful). Founder works from South Gujarat; no city is named today.
- Never invent prices, timelines, testimonials, client names or results; prices only from `src/lib/offer.ts`.
- Demo sites are fictional: noindex, disclosure ribbon. `/proof` publishes the site's own real-user vitals.
- Long-form content = JSON in `src/content/generated/`, imported in `src/content/index.ts`.
- Motion is declarative (`data-anim`, `data-draw`, `data-rise`, `data-drift`, `data-htrack`, `data-step` ...) built by
  `Motion.tsx`; reduced motion honoured everywhere.

</file>

<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-10-multipage-seo-ranking/autocomplete.md">
# Live autocomplete 2026-11-10 (G = Google hl=en gl=in from a Gujarat IP; B = Bing en-IN; Brave's API refused the script)
A demand signal (what people type), not a volume number. Brand rows: Google knows 'siteblitz' only as itself; Bing suggests unrelated words (stabilizer, stieglitz, site blizzard) = Bing does not know the entity.

- **website development** G: ~ company in ahmedabad; ~ company; ~ in ahmedabad; ~ company in rajkot; ~ cost | B: ~ services; ~ company
- **website development company in** G: ~ ahmedabad; ~ rajkot; ~ vadodara; ~ india; ~ bangalore; ~ delhi | B: ~ india; ~ dehradun; ~ europe
- **website development company in surat** G: - | B: website development company surat; website development company in gurgaon; website development company in coimbatore
- **website developer in navsari** G: web developer jobs in navsari | B: it company in navsari; website designer in varanasi; navsari is a city
- **website designer in navsari** G: website developer in navsari | B: it company in navsari; website designer in varanasi; website designer in india
- **website design surat** G: web design surat; website design agency surat; website design company surat; web design company surat; best website designer in surat | B: website design sutton coldfield; website design stratford upon avon
- **web design company in gujarat** G: website designing company in gujarat; best website designing company in gujarat; dynamic website designing company in gujarat; web development companies in ahmedabad; web development companies in india | B: web design company in surat; web design company gujarat; web design company in india
- **website development cost in india** G: ~ 2026; website design cost in india; website creation cost in india; shopify ~; wordpress ~ | B: wordpress ~; shopify ~
- **website banane ka kharcha** G: ~ kitna aata hai; ~ kitna hota hai; ek ~; ek ~ kitna aata hai | B: website banane ka cost; ghar banane ka naksha; website banane ka tarika
- **website kaise banaye business ke liye** G: apne business ke liye website kaise banaye; online business ke liye website kaise banaye | B: new website kaise banaye; youtube ke liye video kaise banaye; online website kaise banaye
- **website banwana hai** G: (only itself) | B: -
- **website for small business india** G: ecommerce ~; website builder for small business india; website designers for small business in india; best website builder for small business india; static website price for small business in india | B: top website builders for small business india; best website hosting for small business india; best website creator for small business india
- **website for restaurant** G: ~ booking usa; ~ bookings crossword clue; ~s bookings; ~ jobs; ~ bookings america | B: ~ bookings; ~ reservations
- **website for clinic** G: ~al trials; ~al studies; website for dental clinic; website for mayo clinic; website for cleveland clinic | B: ~al trials; clinicaltrials gov website
- **website for doctors** G: ~ appointment; ~ note; ~ reviews; ~ without borders; websites for doctors in india | B: website for doctor ratings; website for doctor reviews
- **one page website** G: ~ template; ~ template free; ~ examples; ~ design; ~ cost | B: ~ template; ~ examples
- **landing page design** G: ~ templates; ~ figma; ~ ideas; ~ inspiration; ~ ai | B: ~ ideas; ~ templates
- **ecommerce website development** G: ~ cost in india; ~ services; ~ agency; ~ company in mumbai; ~ course | B: ~ services; ~ company
- **website in 48 hours** G: where is 48 hours; is 48 hours 2 days; 48 hour forecast | B: 48 hours official website; what is 48 hours from now; website in 24 hours
- **cheap website design india** G: low cost website design india; what is the average cost of website design in india; cost of website design uk; cheapest website in india | B: cheap website design company india; cheap ecommerce website design india; website design in india
- **best website designer near me** G: best website developer near me; top rated website designer near me; top rated website developer near me; best web design near me; where to buy designers for cheap | B: ~ cost; ~ reviews; ~ portfolio
- **website developer near me** G: ~ with fees; ~ freelancer; ~ open now; ~ within 1.6 km; ~ within 800m | B: ~ reviews; ~ freelance
- **business website price** G: ~ in india; ~ in pakistan; commercial website price; company website price; corporate website price | B: business website privacy laws; business website privacy policy template; business website privacy policy checklist
- **website design company in ahmedabad** G: web design company in ahmedabad; web designing company in ahmedabad for fresher; ecommerce ~; website design & development company in ahmedabad; static ~ | B: website designing company in ghaziabad; web development company in ahmedabad
- **website design vadodara** G: web design company vadodara; best website design in vadodara; web design charges; what is the average cost of website design in india | B: at design studio vadodara website
- **website design valsad** G: - | B: -
- **website design vapi** G: web design vapi; website design company in vapi | B: website design capital allowances; website design kapiti
- **website redesign** G: ~ ai; ~ case study; ~ ai free; ~ cost; ~ rfp | B: ~ near me; ~ services
- **website maintenance charges** G: ~ in india; ~ tds rate; ~ hsn code; website maintenance cost; website maintenance cost per month | B: ~ tds rate; tds on ~
- **google business profile website** G: ~ login; ~ builder; ~ link; ~ free; ~ not approved | B: ~ login; ~ builder

</file>

<file path="docs/spec/redesign-v4-showcase.md">
# Redesign v4 — "showcase" (site + admin) — locked 2026-11-10

Approved by the owner with "go for all do not stop until everything is done" on the spec-lock table below.
Supersedes `redesign-v3-motion.md` for the visual layer. Content rules are unchanged: prices, splits and delivery
terms come only from `src/lib/offer.ts`; demos stay fictional and labelled; no invented reviews, clients or results.

## Why
The owner rated the restrained v3 (Horeca-led, ivory/vermilion) "not worth it". SiteBlitz sells websites, so its own
site is the portfolio piece: a visitor must think "if their own site is this impressive, imagine what they will build
for us". Reference level: award-agency WebGL showcases. Speed is kept by deferring and falling back, not by cutting.

## References (owner-approved)
| Role | Site | Award | Taken |
|---|---|---|---|
| Main | https://landonorris.com | Awwwards Site of the Year 2025 + Users' Choice | dark ground + one neon accent, giant mixed serif/sans type, scroll-drawn neon strokes, drifting photo collage, hall-of-fame grid, page transitions |
| 3D moment | https://lusion.co | Awwwards Site of the Year 2023 | one interactive WebGL canvas reacting to cursor/finger; all text stays HTML |
| Services | https://akaru.fr | Awwwards Site of the Month Apr 2024 | sideways colour panels for the offer |
| Admin | https://linear.app · https://vercel.com/products/observability · https://visitors.now | products | command bar, shortcuts, live globe, KPI cards with sparklines, status board |

## Website — locked values
| # | Item | Locked value |
|---|---|---|
| 1 | Palette | void #0A0A0C · surface #121216 · raised #1A1A20 · ink #F5F5F0 (18.1:1 on void) · muted #9B9BA3 (7.2:1) · faint #81818F (5.2:1) · volt #CCFF00 (16.8:1) · volt-dim #A3CC00 · line rgba(245,245,240,.08). Site and admin share one set. Text on volt is void. |
| 2 | Fonts | Mona Sans variable (wght 200–900, wdth 75–125) for display: weight 800, width 125%, uppercase, line-height .9. Instrument Serif italic (lowercase) for accent words. DM Sans 400/600 for body. |
| 3 | Preloader | First page of a browser session only (sessionStorage). Counter 0→100 in 0.9 s, curtain lifts in 0.3 s: ≤ 1.2 s total. Pure CSS animation, so it hides itself even if JS fails. None under reduced motion. Public pages only. |
| 4 | 3D hero | WebGL point particles form the SITEBLITZ wordmark (same font/size as the static HTML wordmark it replaces, so the hand-off is seamless). Cursor/finger scatters them (spring physics). On scroll the hero pins and the particles flow into the phone screen of the showroom concept, taking its pixel colours; the real screenshot then fades in. 20,000 particles ≥ 768 px, 6,000 below. Static poster (same layout) when: reduced motion, no WebGL, `isLowPowerDevice()`. Loads after idle; pauses off-screen and in hidden tabs. |
| 5 | Hero text | Kicker "Gujarat-based · serving businesses across India"; h1 "Websites people *remember.*"; fact "From ₹7,999 · {launch pages} · {launch delivery}" from offer.ts; buttons "Chat on WhatsApp" (volt, magnetic) and "See the concepts". |
| 6 | Signature lines | 3 volt SVG strokes drawn by scroll (scrub): under the statement's key phrase, a loop round the giant price, a path linking the process steps. 3 px desktop, 2.5 px phone. |
| 7 | Demo showcase | (a) Drift: 9 frames (3 desktop captures, 3 phone captures, 3 photos) moving at different parallax speeds round a giant heading. (b) Hall of fame: 3 large cards that rise in on a pinned section; hovering a card pans its full-page desktop capture (6 s) and the cursor reads VIEW; tap/click opens `/demo/{id}`. |
| 8 | Packages | Pinned sideways track of 5 panels (intro, Launch, Business on volt ground, Custom, terms). 42vw desktop / 86vw phone. Mouse drag on the track scrolls it (cursor DRAG). Prices from offer.ts. Vertical stack under reduced motion or screens < 540 px tall. |
| 9 | Cursor | Desktop fine pointers only: 8 px volt dot + 36 px ring (lerp 0.18). Links/buttons: ring 56 px. `[data-cursor="view"]` / `"drag"`: 96 px volt disc with the word in void. Native cursor kept on inputs. None under reduced motion. Magnetic pull 0.3 on primary buttons. |
| 10 | Page change | Volt curtain with the wordmark: covers 0.4 s, route changes, lifts 0.4 s (0.8 s). Internal same-tab links only; failsafe lift after 3 s. None under reduced motion. |
| 11 | Phones / reduced motion | Every section readable static HTML. Phones get the same scenes with lighter values; reduced motion shows everything static and visible. `?motion=force` is the QA override. |

### Home scene order
1 hero (particles → phone) · 2 statement + stroke · 3 giant price + loop · 4 drift collage · 5 hall of fame ·
6 packages track · 7 process + path · 8 "See it before you pay" assemble · 9 FAQ · 10 close (turns volt) · footer.

## Admin — locked values (every feature in `docs/audit/admin-inventory-2026-11-10.md` kept)
| # | Item | Locked value |
|---|---|---|
| 12 | Command bar | Ctrl/⌘+K: jump to any of the 12 pages, search leads (→ `/admin/leads?q=`), quick-add, view site, sign out. Shortcuts G then T (Today), G then L (Leads), G then O (Overview), N (new lead). Ignored while typing in a field. |
| 13 | Live | COBE globe (WebGL, ~5 KB) with a dot per active visitor (country/city centroid table), auto-rotating; existing visitor list and 30-min stream kept. Static list only if WebGL fails. |
| 14 | Leads | List / Board toggle (remembered in localStorage). Board = one column per status; drag a card to another column → same optimistic PATCH as the status select. List view unchanged in features. |
| 15 | Overview | KPI cards count up (0.9 s) with sparklines from the traffic series; area chart restyled from tokens (no hex in components). |
| 16 | Phone use | < 768 px: bottom tab bar Today · Leads · Add · Live · More (sheet with all 12 items). Visitors drawer: role=dialog, Esc closes, focus trapped and restored. `aria-current="page"` on the active item; icon-only links get accessible names. |

## Acceptance criteria (binary)
- [ ] `npm test` (hookTimeout 60 s on a loaded machine) and `npm run build` exit 0.
- [ ] 12 public pages at 320/390/1440: no horizontal overflow, no console errors (`scripts/shoot.mjs`).
- [ ] Reduced-motion screenshots of `/`: every section visible, no blank pinned space.
- [ ] Hero: WebGL canvas present with 20,000 particles at 1440 and 6,000 at 390 (read from `data-count`); static poster under reduced motion.
- [ ] Hero morph captured at scroll 0 / mid / end; the end frame shows the showroom screenshot in the phone.
- [ ] Preloader appears on the first load of a session and not on the second; gone by 1.3 s.
- [ ] Page transition: curtain visible mid-navigation, page usable after.
- [ ] Admin: all 12 nav items render at 390 and 1440 with the session cookie; Ctrl+K opens the palette; board view renders all statuses; Live renders a globe canvas; drawer closes on Esc.
- [ ] Lab LCP on `/` ≤ 2.5 s, CLS ≤ 0.1 (`scripts/vitals.mjs`; TBT reported, machine load noted).
- [ ] Committed per unit as `<area>: <what changed>` on `v2-redesign`; push attempted.

## Out of scope
Inner page layouts (P-INNER) beyond what the token change gives them; new copy claims; analytics/data model changes;
middleware or auth changes; new paid services.

</file>

<file path="src/app/layout.tsx">
import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif, Mona_Sans } from "next/font/google";
import { SITE } from "@/lib/site";
import { FROM_PRICE, inr } from "@/lib/offer";
import { Tracker } from "@/components/site/Tracker";
import "./globals.css";

/* Redesign v4 (docs/spec/redesign-v4-showcase.md): Mona Sans, variable in weight and width, for display type (800,
   125% wide); Instrument Serif italic for accent words; DM Sans for text. Mona Sans takes latin-ext as well so the
   rupee sign (U+20B9) can come from it; the browser only fetches that subset when a page needs it (unicode-range). */
const mona = Mona_Sans({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-mona",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-dm",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `Business Websites from ${inr(FROM_PRICE)} — SiteBlitz, Gujarat`,
    template: "%s — SiteBlitz",
  },
  description:
    `Professional, mobile-friendly websites for local businesses. See working demos, know the price upfront (from ${inr(FROM_PRICE)}, no hidden charges) and review a homepage concept before you pay. Gujarat-based, serving all of India.`,
  keywords: [
    "website development India",
    "business website design",
    "fast website delivery",
    "SEO website agency",
    "freelance web developer India",
    "landing page design",
  ],
  authors: [{ name: "SiteBlitz" }],
  creator: "SiteBlitz",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: "SiteBlitz",
    locale: "en_IN",
    url: SITE.url,
    title: `Business Websites from ${inr(FROM_PRICE)} — SiteBlitz`,
    description:
      "See working website demos, know the price upfront and review a homepage concept for your business before you pay.",
  },
  twitter: {
    card: "summary_large_image",
    title: `Business Websites from ${inr(FROM_PRICE)} — SiteBlitz`,
    description: "Working demos, upfront prices, and a homepage concept to review before you pay.",
  },
  verification: {
    google: "[REDACTED]",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE.url}/#organization`,
  name: "SiteBlitz",
  description:
    "Website studio building professional, mobile-friendly business websites with upfront pricing.",
  url: SITE.url,
  ...(SITE.emailLive ? { email: SITE.email } : {}),
  telephone: SITE.phone,
  // Region only: no street or city is published (truthful-location rule, FD-22).
  address: {
    "@type": "PostalAddress",
    addressRegion: SITE.region,
    addressCountry: "IN",
  },
  areaServed: "IN",
  priceRange: "₹₹",
  // sameAs left out until verified external profiles exist (an empty list says nothing)
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the Preloader's inline script marks <html data-seen> before React hydrates
    <html lang="en" className={`${mona.variable} ${dmSans.variable} ${instrument.variable}`} suppressHydrationWarning>
      <body>
        {/* without JS, reveal-on-scroll elements must simply be visible */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}.hero-v4{height:auto !important}.hero-stage{position:relative !important;height:auto !important}.hero-screen{min-height:100svh !important}.hero-b{position:relative !important;padding:10vh 0 !important}.hero-a,.hero-b-copy,.hero-shot,.hero-bezel{opacity:1 !important;visibility:visible !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <Tracker />
      </body>
    </html>
  );
}

</file>

<file path="src/app/sitemap.ts">
import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { DEEP_SERVICES, BLOG_POSTS, INDUSTRY_LANDERS } from "@/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const page = (
    path: string,
    priority: number,
    changeFrequency: "daily" | "weekly" | "monthly" = "weekly"
  ) => ({
    url: `${SITE.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });

  return [
    page("", 1.0),
    page("/work", 0.9),
    page("/services", 0.9),
    ...DEEP_SERVICES.map((s) => page(`/services/${s.slug}`, 0.85)),
    page("/pricing", 0.9),
    page("/process", 0.8),
    page("/website-in-48-hours", 0.85),
    page("/tools/grader", 0.8),
    ...INDUSTRY_LANDERS.map((l) => page(`/for/${l.slug}`, 0.75)),
    page("/blog", 0.7),
    ...BLOG_POSTS.map((p) => page(`/blog/${p.slug}`, 0.65, "monthly")),
    page("/contact", 0.8),
    page("/book", 0.8),
    page("/about", 0.7),
    page("/proof", 0.6, "daily"),
    page("/privacy", 0.3, "monthly"),
    page("/terms", 0.3, "monthly"),
    page("/refunds", 0.3, "monthly"),
  ];
}

</file>

<file path="src/lib/offer.ts">
/**
 * The commercial offer: the single source of truth for prices, payment milestones, delivery terms and
 * scope. Every page, the pricing table, JSON-LD and the WhatsApp scripts in knowledge/ must read from
 * here, so a price change cannot leave a stale number somewhere else (tests/offer.test.ts enforces it).
 *
 * Agreed in docs/debate/2026-11-01-ads-psychology-redesign/RESULT.md. SiteBlitz is not GST-registered,
 * so prices are final: no GST is added (re-check with an accountant before registering).
 */

export type PackageId = "launch" | "business" | "custom";

export interface OfferPackage {
  id: PackageId;
  name: string;
  /** null = quoted per project */
  priceInr: number | null;
  pages: string;
  tagline: string;
  /** deposit + balance; they must add up to priceInr */
  payments: readonly [number, number] | null;
  delivery: string;
  includes: readonly string[];
  recommended: boolean;
}

export const PACKAGES: readonly OfferPackage[] = [
  {
    id: "launch",
    name: "Launch",
    priceInr: 7999,
    pages: "1 page",
    tagline: "One focused page for a professional business presence.",
    payments: [4000, 3999],
    delivery: "2 working days after ready-to-build",
    includes: [
      "One responsive page",
      "Services and business information",
      "WhatsApp and call buttons",
      "Basic technical SEO setup",
      "One consolidated revision round",
    ],
    recommended: false,
  },
  {
    id: "business",
    name: "Business",
    priceInr: 17999,
    pages: "3 pages",
    tagline: "Three pages for businesses that need room to explain their services.",
    payments: [9000, 8999],
    de
[truncated]
</file>
</project_context>

<topic>
# Topic

## The owner's words (Hinglish, translated faithfully)
"The SiteBlitz site running on localhost:3100 was made mainly as a single-page site, but I want multi-page, like
the old version on GitHub. The design is better now, but you can make it far better. Keep this same theme.
Some places still have no animations - analyse and add them. The most important thing is search engine
optimisation: when anyone searches Google for anything about website development, our website should come at
the top. It must come for the name SiteBlitz, and even if someone misspells SiteBlitz it must still come.
Find which searches people really make on Google, Brave and other engines, and rank the site for all those
keywords, number 1, so that as much traffic as possible comes. Also performance."

## Agenda
1. Information architecture: the exact page list, URLs and main nav for a real multi-page site in the v4 theme (the live v2 had Work / Services / Pricing / Proof / Studio / Contact); which of the 10 home scenes stay on home and which move to their own page.
2. Keyword map: one primary query + 2-3 secondary per page, chosen from the autocomplete evidence; which queries a new Gujarat studio can realistically win in 3-6 months and which belong to directories, big agencies or ads.
3. City pages: should SiteBlitz publish service pages for Surat / Navsari / Vadodara / Ahmedabad / Vapi (all show live autocomplete demand), given the truthful-location rule ("based in Gujarat", founder in South Gujarat) and Google's doorway-page policy - and if yes, exactly what makes each page non-doorway.
4. Brand name #1 including misspellings (Site Blitz, sitblitz, siteblits, sight blitz): domain choice, entity signals (Organization schema alternateName, sameAs, Google Business Profile, directories), Search Console + Bing Webmaster steps, and the clash with StackBlitz and a French "SiteBlitz" company.
5. Technical SEO for the Next.js build: per-page title/H1/meta, BreadcrumbList / Service / FAQ / WebPage schema, sitemap lastModified (today it is the build time for every URL), internal linking, OG images, llms.txt, Hindi/Hinglish content for queries like "website banane ka kharcha".
6. Performance budget for the new pages: what each inner page may load (the WebGL hero stays home-only), the home TBT of 364 ms (lab, 4x CPU), page-curtain transitions vs INP, and the CWV targets per page.
7. Motion on inner pages: exactly which v4 scene or entrance each page gets (hero entrance + 1-2 moments), with the phone and reduced-motion versions, without copying the home.

## My (Claude Code's) starting position, so you have something to attack
- Nav: Work, Services, Pricing, Process, Studio, + volt WhatsApp button; Contact and Insights in the footer and the
  phone sheet. Home keeps hero, statement, giant price, concept wall (3 cards) and close; each other scene becomes
  the hero moment of its own page (packages track -> /pricing, process path -> /process, drift collage -> /work).
- Winnable in 3-6 months: the brand name, "website design surat/navsari" long tail, cost questions ("website
  development cost in india 2026", "business website price in india", "website banane ka kharcha kitna aata hai"),
  vertical pages ("website for dental clinic", "restaurant website design india"). Not winnable soon: bare
  "website development", "website developer near me" (map pack needs a Google Business Profile).
- City pages only where something real differs (served by the same founder in person, local examples, travel
  time, Gujarati/Hindi support) - otherwise one /gujarat page. Founder must approve naming Navsari publicly.
- Brand: buy siteblitz.in before anything else; alternateName ["Site Blitz"] in Organization schema; no hidden
  misspelling text; a Google Business Profile (service-area business, address hidden) is the strongest single signal.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>


---

## ChatGPT (Pro) - 2026-11-10 17:49 UTC - saved as 01_chatgpt.md

ChatGPT said:
SiteBlitz: point-by-point review

Keep the v4 theme and build a genuine multi-page experience—but prioritize indexing correctness, clear offers and useful page content before adding more animations or location pages.

The supplied evidence distinguishes the old production site from the unpublished local v4 build. This review uses those repository excerpts as its project evidence; it is not a claim that I independently ran or audited the local application. 
Pasted text

I have also prepared the complete implementation register:

Download the page-by-page specification
 · 
Download the machine-readable JSON

It contains proposed URLs, one primary query and two or three secondary queries per page, exact rendered titles, H1s, descriptions, schema fields, internal links and motion rules. Its 33 planning entries include the seven existing article subjects and one optional Hindi page—not 33 new pages to create.

1. Information architecture — Agree with real page navigation; disagree with removing useful summaries from home

Agree: retain the dark v4 palette, typography, server-first approach and declarative motion system.

Disagree: the homepage should not become only a spectacular introduction, a large price and a portfolio preview. Visitors still need brief answers about scope, process, credibility and next steps.

Main navigation

Use:

Work → Services → Pricing → Process → Studio → Contact, followed by the volt Chat on WhatsApp button.

Keep these labels attached to actual routes:

Plain text
Work       /work
Services   /services
Pricing    /pricing
Process    /process
Studio     /about
Contact    /contact

Do not hide Contact exclusively in the footer. WhatsApp is an alternative contact method, not a replacement for a proper contact page.

Expose Performance /proof, Website Grader /tools/grader and Guides /blog through secondary navigation and the footer. The mobile menu should expose the same page destinations, rather than replacing them with homepage anchors.

Page inventory

Retain the existing useful route structure:

Group	Routes
Main pages	/, /work, /services, /pricing, /process, /about, /contact
Service details	/services/business-websites, /services/landing-pages, /services/ecommerce-and-booking, /services/seo-and-geo, /services/care-plans, /services/project-rescue
Industry pages	/for/restaurants, /for/clinics, /for/law-firms, /for/boutiques
Supporting pages	/proof, /tools/grader, /website-in-48-hours, /blog
Utility and legal	/book, /privacy, /terms, /refunds
Articles	Preserve the seven existing article URLs after checking the content manifest
Fictional demos	Preserve actual /demo/{id} routes; retain disclosure and noindex

These route families are described in the evidence. The actual blog slugs are not supplied, so the article paths in my register are proposed identifiers that must be matched to the existing URLs, not permission to rename them automatically. 
Pasted text

What happens to the ten home scenes?
Home scene	Decision
1. Particle hero	Keep home-only, with visible HTML content and static fallbacks.
2. Statement and stroke	Keep, but make the statement explain the offer and intended customer.
3. Giant price	Keep a compact version, generated from the approved offer, linking to /pricing.
4. Drift collage	Move the full experience to /work.
5. Concept wall	Keep three clearly labelled fictional previews; link to /work and the demos.
6. Packages track	Move detailed package content to /pricing; keep a short home summary.
7. Process path	Put the full path on /process; retain a brief home explanation.
8. “See it before you pay”	Keep only as a concise, commercially verified statement. Confirm its conditions.
9. FAQ	Keep four to six useful questions, with links to detailed answers on the relevant pages.
10. Volt close	Keep, with a clear enquiry action.

I disagree with transplanting the sideways package track wholesale into /pricing. Pricing should first present a stable, immediately readable comparison. An optional animated treatment must not force visitors through a scroll sequence to compare scope and costs.

Two additional decisions:

/proof: label it “Performance,” not implied client proof. Show the site’s own measurements and methodology.

/website-in-48-hours: retain it only if it answers a distinct readiness-and-timing question. Otherwise, after checking search data, consolidate it into /process with a permanent redirect. The supplied Launch offer says two working days after ready-to-build, which is not an unconditional promise of 48 elapsed hours. 
Pasted text

2. Keyword map — Agree with intent-led targeting; disagree with calling the proposed terms “winnable” yet

Need data: measured demand, localized search results, current indexed pages and actual query impressions.

The autocomplete file is useful, but it supplies query suggestions—not monthly volume, buyer intent confirmation or ranking difficulty. It also records no usable Brave autocomplete evidence. 
Pasted text

Priority query ownership

The full primary-and-secondary mapping is in the attached register. These are the principal acquisition targets:

Page	Primary query	Evidence and confidence
/	web design company in gujarat	Direct supplied Google/Bing signal; relevant to the stated location.
/pricing	business website price in india	Direct supplied pricing signal; appropriate commercial intent.
/services/business-websites	website designers for small business in india	Direct supplied suggestion; relevant service intent.
/services/landing-pages	landing page design services india	Proposed commercial modifier; the supplied broad query is dominated by templates and inspiration.
/services/ecommerce-and-booking	ecommerce website development services	Supplied services signal; actual capabilities and scope still need confirmation.
/services/care-plans	website maintenance charges in india	Direct supplied cost/maintenance signal.
/services/project-rescue	website redesign services india	Adjacent to supplied redesign/cost suggestions; validate the exact commercial query.
/for/clinics	clinic website design india	Proposed primary; supplied secondary evidence includes website for dental clinic and websites for doctors in india.
/for/restaurants	restaurant website design india	Hypothesis. The supplied generic restaurant suggestions do not establish this exact buyer demand.
Existing cost guide	website development cost in india	Direct supplied signal, but no evidence that this is an easy ranking opportunity.
/tools/grader	free website grader	Sensible tool hypothesis; demand and difficulty were not measured.
Optional Hindi guide	website banane ka kharcha kitna aata hai	Direct supplied Roman-Hindi signal; requires proper editorial ownership.

These distinctions matter: the supplied results include job-seeking queries for Navsari, templates for landing pages, unrelated clinic searches and mostly irrelevant suggestions for “website in 48 hours.” They cannot all be treated as qualified lead opportunities. 
Pasted text

What is realistic over three to six months?

Treat this as an evaluation window, not a ranking commitment.

Query class	My assessment
Distinctive branded searches, especially SiteBlitz Gujarat	A sensible early objective, subject to indexing and the name collision.
Narrow service-and-scope queries	Worth testing first, with pages that answer the actual buying question.
Specific industry requirements	Worth testing when backed by a genuinely relevant concept and detailed scope.
Broad national cost queries	Useful content opportunities, but not automatically easy because they are informational.
website development, broad national agency terms	Do not make these launch success criteria.
near me searches	Separate local-map visibility from ordinary organic results. An eligible Business Profile is not a prerequisite for every organic result.

No one can responsibly guarantee number one for all these terms—or even for every brand misspelling. Google explicitly cautions against guaranteed first-place claims. 
Google for Developers

What to research next

Obtain a geographically specified keyword export and inspect actual results for the shortlisted queries in Google India, Bing and Brave. Record search intent, result types, competing pages and whether the query has local, informational or transactional intent.

Use Search Console after launch to replace hypotheses with observed query/page combinations. Do not confuse advertising competition with evidence that an organic query is easy or difficult.

The goal should be qualified enquiries from relevant searches, not the largest possible count of unrelated keyword impressions.

3. City pages — Disagree with publishing all five now

Recommendation: launch no new city landing pages on the evidence currently supplied.

The founder’s location is publicly approved only at the Gujarat level. The evidence does not establish city-specific service arrangements, local client experience or substantive local content for five separate pages. 
Pasted text

Google’s doorway policy specifically addresses substantially similar pages created for closely related queries or different cities that function mainly as intermediaries to the same useful destination. A shared enquiry button is not itself the problem; duplicated, low-value location pages are. 
Google for Developers

What would justify a city page later?

A city page needs a complete, truthful answer to a meaningfully local buying problem. For example, a verified in-person service arrangement, genuinely city-specific requirements gathered from prospects, a documented local project, or an original local research resource.

Candidate	Evidence required before publishing
/website-design-surat	A verified Surat service proposition and substantive local requirements—not assumed proximity or borrowed industry facts.
/website-design-navsari	Founder approval to name the city, a truthful service model and separation of buyer queries from employment intent.
/website-design-vadodara	Specific local user needs and a useful page that does more than rename the Gujarat offer.
/website-design-ahmedabad	The same evidence threshold; autocomplete alone is insufficient.
/website-design-vapi	A distinct local proposition and useful supporting material, not merely a matching keyword.

Travel times, landmark paragraphs, a Gujarati-language sentence and a substituted city name do not collectively establish unique value.

I also disagree with automatically adding /gujarat. The homepage already owns Gujarat-based studio positioning. A second page serving exactly the same purpose would introduce unnecessary overlap.

Start with the homepage’s truthful regional positioning. Consider one evidence-backed city pilot, not a five-page template rollout.

4. Brand name and misspellings — Agree with entity consistency; disagree with “buy the domain first” and automatic Business Profile eligibility
Domain and name collision

The uploaded evidence reports an existing same-name French website business and records domain availability on November 9, 2026. That does not establish current availability or trademark clearance. 
Pasted text

My order would be:

Name-conflict review → current domain check → owner decision → registration → canonical deployment.

Use the official Indian trademark search as one part of the review, with qualified advice where necessary. An available domain is not, by itself, evidence that the name is safe to adopt. The official search service is available, but I have not completed a trademark clearance. 
tmrsearch.ipindia.gov.in

Subject to that review, siteblitz.in is my preferred choice for this India-focused studio. A second domain should redirect to the chosen canonical domain, not host another copy of the website.

If the collision creates a substantial legal or identity problem, consider a more distinctive name before investing heavily in links and profiles. That is a business decision—not a claim that the reported French company necessarily prevents use in India.

Entity signals

Use one consistent public identity:

SiteBlitz — a Gujarat-based website studio serving businesses across India.

Implement:

Signal	Exact treatment
Organization name	SiteBlitz
Alternative name	Site Blitz only if genuinely adopted or used publicly
Logo	The actual crawlable brand asset
Telephone	The verified configured business number
Email	Publish only when SITE.emailLive confirms it is live
Address	Only the verified public location detail; no invented city or street
sameAs	Actual verified profiles belonging to this business
Website identity	Homepage WebSite schema, consistent name, canonical URL and publisher reference

Google’s organization markup can help disambiguate organizations, while homepage WebSite markup is the relevant mechanism for expressing a preferred site name. Neither is a command to rank the business first. 
Google for Developers
+1

Do not fill alternateName, hidden text, footers or headings with sitblitz, siteblits and sight blitz. These are monitoring queries, not an instruction to manufacture public aliases.

Google Business Profile: conditional, not automatic

This is an important correction to the starting position.

Google requires eligible businesses to make in-person contact with customers. An online-only studio is not eligible simply because the founder works from home. A service-area profile is appropriate only when the real operating model qualifies. 
Google Help

If the founder genuinely visits customers, assess eligibility for one truthful service-area profile, with the address hidden where appropriate. Do not create profiles for each target city or imply offices that do not exist. Google’s guidance permits one service-area profile for the overall area served. 
Google Help

Exact search-engine setup

Google Search Console: verify the chosen domain through DNS; retain access to the old Vercel URL-prefix property; submit the canonical sitemap; inspect the homepage, pricing page and a service detail page. Check crawlability, rendered content, indexing status and Google-selected canonical. A verification tag in source is not a substitute for checking the actual property. 
Google Help
+1

Bing Webmaster Tools: add or import the verified site, submit the sitemap and inspect important URLs. Implement IndexNow for genuinely added, changed or deleted URLs—not an identical full-site submission on every deployment. IndexNow is notification, not an indexing or ranking guarantee. 
blogs.bing.com
+1

Brave: keep public pages crawlable and discoverable through real links. Brave documents its own crawler and says pages inaccessible to Googlebot will not be crawled by it; do not invent a special “Bravebot” submission workflow or assume Bing submission guarantees Brave inclusion. 
Brave Search

External profiles: establish a truthful LinkedIn company presence and a small number of relevant, accepted business-directory profiles. A Clutch or GoodFirms application must not be padded with fictional clients to satisfy onboarding. Pursue real corroboration, not bulk directory links.

Sitelinks remain automated. Clear navigation and internal links support them, but there is no setting that guarantees their appearance. 
Google for Developers

5. Technical SEO — Agree with the proposed foundations; fix the canonical risk and commercial wording first
A. Check inherited canonicals before doing anything else

The supplied root layout contains:

TypeScript
alternates: { canonical: "/" }

That is a potential site-wide canonical error, not a confirmed one: children may already override it, but their implementations were not supplied. 
Pasted text

Next.js metadata inherits through route segments. Therefore, a page that does not override the inherited canonical can retain the homepage canonical. Move the homepage-specific canonical to the homepage and give every indexable route an explicit, correct canonical. Also check inherited homepage openGraph.url and duplicated brand suffixes in titles. 
Next.js

Test the rendered output, not only metadata objects:

Plain text
/pricing  → canonical /pricing
/work     → canonical /work
/services/business-websites
           → canonical /services/business-websites

Repeat this after any domain migration. Redirect old public URLs to their corresponding new URLs, not indiscriminately to the homepage.

B. Exact metadata and heading approach

The attached register specifies every proposed page. These are representative final outputs:

Page	Rendered title and H1	Meta description
/	Title: Website Design in Gujarat — SiteBlitz
H1: Websites people remember.	SiteBlitz is a Gujarat-based website studio serving businesses across India. Explore fictional website concepts, package scope and the build process.
/services/business-websites	Title: Small Business Website Design in India — SiteBlitz
H1: Business websites with a clear purpose and scope	Explore SiteBlitz business website design, from a focused one-page presence to a three-page site. Review fictional concepts, package scope and the build process.
/work	Title: Business Website Concepts & Live Demos — SiteBlitz
H1: Explore our fictional website concepts	Explore SiteBlitz website concepts and their design decisions. Every displayed concept is fictional, not a client project or a claim of business results.
/pricing—after price approval	Title: Website Prices: ₹7,999 & ₹17,999 Plans — SiteBlitz
H1: Website prices, scope and payment terms	Compare the ₹7,999 one-page Launch plan and ₹17,999 three-page Business plan. Review included scope, payment stages and delivery conditions before deciding.
/proof	Title: Website Performance & Test Methods — SiteBlitz
H1: Our website performance, with the evidence	Review SiteBlitz’s own website performance, measurement methods and limitations. Lab tests and real-user measurements are shown separately when available.

The homepage’s locked creative H1 can remain. Add a visible supporting line:

Website design and development for businesses in Gujarat and across India.

Do not insert a second competing H1 merely to accommodate keywords.

Commercial accuracy needs a separate check. Prices are marked as pending approval, and the supplied offer.ts is truncated during the Business package. Do not infer its delivery time, hosting, domain, email, renewal costs or support terms. Likewise, “no hidden charges” needs a clearly defined included/excluded scope before it is repeated across metadata. 
Pasted text
 
Pasted text
 
Pasted text

C. Schema contract

Use a connected set of entities with stable identifiers:

Entity	Required implementation decisions
Organization	Stable @id, name, url, factual description, actual logo, verified phone/email, truthful address detail, verified sameAs.
WebSite	Homepage @id, url, name, genuine alternative name if applicable, publisher referencing the organization.
WebPage	Canonical @id, url, name, description, isPartOf, appropriate mainEntity or about.
Service	Service-specific @id, name, serviceType, description, provider, areaServed, relevant approved offers only.
OfferCatalog / Offer	Approved visible packages; price, priceCurrency: INR, scope, URL and service reference. Generate values from offer.ts.
BreadcrumbList	Ordered ListItem entries with position, name and canonical item URLs matching the visible hierarchy.
BlogPosting	Actual author, headline, representative image and genuine publication/substantive-update dates.

The official Schema.org service vocabulary supports the service/provider/offer relationship, and Google documents the breadcrumb structure. Do not add fabricated reviews, ratings or addresses to make validation results look richer. 
schema.org
+1

Current correction: Google stopped showing FAQ rich results on May 7, 2026. Keep useful visible FAQs. Matching FAQPage markup can remain optional, but it is not a current Google rich-result opportunity. 
developers.google.com

D. Sitemap, indexing and sharing

Replace the site-wide build timestamp with a trustworthy content-update field. If the last substantive update is unknown, omit lastModified rather than inventing freshness. Google ignores sitemap priority and changefreq; it uses accurate lastmod values when they are reliable. 
Google for Developers

Include only intended, canonical, indexable URLs in the sitemap. Exclude demo pages, redirects, admin/API routes and private or user-specific grader results. A booking-only interface can be noindex,follow; a substantive consultation page needs a separate content decision.

Keep demos crawlable enough for their noindex directive to be read. Robots exclusions are not authentication for /admin.

Generate representative OG images by page or page category. Use the actual page title and labelled concept imagery where relevant, rather than claiming every page is the same offer.

E. Exact internal-link structure

Implement these relationships in visible content:

Plain text
Home → Work → relevant service → Pricing → Contact

Services → each service detail
Each service detail → relevant concept/industry page → Pricing/Contact

Cost guide → Pricing → Process
Landing-page comparison → Landing Pages + Business Websites
Speed guide → Performance + Website Grader
GEO guide → SEO service + Performance

Every inner page should have a sensible breadcrumb and an obvious next action. Do not rely on footer links alone.

The attached register provides the exact target paths for each page; resolve its proposed blog identifiers before generating links.

F. AI visibility and language content

Google’s current guidance says special AI files, including llms.txt, are not needed and do not improve Google Search visibility. Keep the existing file only if it is accurate and useful to another consumer; do not treat it as a ranking project. Clear answers, original evidence and ordinary technical SEO are the substantive work. 
Google for Developers

For ChatGPT search, permit verified OAI-SearchBot access; its search control is independent of GPTBot’s training control. For Perplexity, review PerplexityBot access and the published verification information. Allowing crawlers does not guarantee citations. 
OpenAI Developers
+1

For Hindi, start with one properly reviewed cost guide, not a translated copy of every page. Use a natural visible Roman-Hindi question where helpful. If Hindi and English pages are genuine equivalents, use reciprocal language annotations and self-canonicals; do not canonicalize the Hindi page away to English. 
Google for Developers

There is no supplied Gujarati keyword research sufficient to justify a separate Gujarati page programme yet.

6. Performance budget — Agree with home-only WebGL; disagree with treating current lab results as a field pass

The supplied homepage result is LCP 1.28 seconds, CLS 0.001 and TBT 364 milliseconds in a local lab test. Those are not production p75 measurements. 
Pasted text

The field targets remain p75 LCP ≤2.5 seconds, INP ≤200 milliseconds and CLS ≤0.1, assessed separately for mobile and desktop. TBT is a useful lab proxy for responsiveness, not a substitute for measured INP. 
web.dev
+1

Proposed engineering ceilings

These are project budgets to test, not measured current bundle sizes or additional Google ranking requirements.

Resource or test	Proposed ceiling
Initial compressed JavaScript, inner page	180 KiB
Initial compressed JavaScript, home	200 KiB
Optional shared motion code	45 KiB, counted in the relevant route total
Deferred home WebGL/renderer code	200 KiB starting ceiling
Critical compressed CSS	35 KiB
Initially transferred fonts	180 KiB
Initial mobile imagery, ordinary inner page	300 KiB
Initial mobile imagery, Work	500 KiB
Initial mobile transfer, overall	900 KiB
Lab TBT over three controlled cold-load runs	Median ≤150 ms; no run above 200 ms

When a budget fails, investigate the trace and amend the implementation or explicitly approve an exception. Do not hide costs by calling a global import “shared.”

Runtime rules

The WebGL module must not be imported on inner routes. Reduced-motion, unsupported-WebGL and low-power fallback decisions should happen before downloading unnecessary rendering code.

Split the large motion controller into page-relevant initialization. Do not initialize every selector, scroll listener and animation subsystem on every page. Stop animation work offscreen and in hidden tabs.

Deferring expensive work until idle is not sufficient by itself: that work can still collide with the visitor’s first interaction. Test menus, pricing interactions, contact forms and grader submission while deferred work is starting.

Page curtain versus INP

A 0.8-second curtain does not automatically mean 800 ms INP. INP measures responsiveness to the next paint, not the completion time of every animation or network request. Nevertheless, a long curtain can make navigation feel slow even when INP is acceptable. 
web.dev

My recommendation is to shorten the transition substantially, avoid delaying navigation just to finish an animation, and remove the preloader from direct-entry inner pages. Track navigation-to-usable-content separately from INP.

These changes revise locked v4 behaviour and therefore need an explicit specification amendment—not a silent implementation change. The current spec locks the preloader and transition durations. 
Pasted text

Production evidence and hosting

/proof should distinguish lab results from real-user measurements, show the observation window and sample limitations, and say “insufficient data” when appropriate. Be careful attributing document-lifetime metrics to individual routes in a client-side navigation session.

There is also a deployment blocker: Vercel documents Hobby as restricted to non-commercial personal use. Resolve a commercially permitted hosting plan before deploying this business site; do not leave this as an unspecified future decision or silently purchase a plan. 
Vercel

7. Motion on inner pages — Agree with purposeful motion; disagree that every page needs spectacle

A count of zero data-anim hooks does not prove a page lacks animation: CSS or another component might already provide it. The supplied counts establish where to inspect, not a completed visual audit. 
Pasted text

For inner-page heroes, keep the H1 readable immediately. Animate a decorative rule, supporting frame or small accent—not the availability of the page’s essential message.

Page-specific motion plan

The JavaScript figures below are proposed incremental animation budgets, not measured costs. Shared libraries still count toward the overall route budget.

Page	Desktop treatment	Phone treatment	Reduced-motion version	Incremental budget
/work	Bounded drift of up to five frames; explicit preview interaction	Static single-column concepts; tap to open	Static concepts and labels	≤10 KiB
/pricing	One price-outline accent; stable comparison cards	Vertical cards; no scroll-jacking	Static comparison	≤5 KiB
/process	One SVG path connecting visible steps	Vertical path, no pinning	Completed static path	≤8 KiB
/services	Decorative rule and restrained card-border responses	Simple cards; no hover-only information	Final static states	≤3 KiB
Service detail pages	One scope diagram or inclusion/exclusion highlight	Stacked scope sections	Static diagram	≤5 KiB
Industry pages	One clearly labelled browser/phone concept reveal	Static concept image	Static image	≤10 KiB
/about	Rule entrance and restrained section emphasis	Minimal entrance	Static content	≤3 KiB
/proof	Optional graph draw; values visible immediately	Readable table first	Static graph/table	≤5 KiB
/contact, /book	Focus, validation and success feedback only	Same; no curtain over form interaction	Immediate state changes	No decorative JavaScript
/tools/grader	User-triggered busy state and result reveal	Same, without layout jumps	Accessible static state replacement	≤5 KiB
/blog and articles	Subtle listing treatment; optional reading indicator	Static article and usable contents links	Static reading experience	≤2–3 KiB
Legal pages	None beyond normal interaction feedback	Same	Same	0 KiB

Do not animate prices or performance figures as though their numerical values are changing. Do not simulate a grader’s progress percentage unless actual progress is measurable.

For touch controls, I would use a 44 CSS-pixel project target, while recognizing that WCAG 2.2 AA’s minimum target-size criterion is 24×24 CSS pixels with specified exceptions. These are different standards, not interchangeable claims. 
W3C

Any applicable automatically moving content lasting more than five seconds needs a pause, stop or hide mechanism; a reduced-motion preference alone should not be treated as a universal substitute. 
W3C

The design principle is consistent visual identity with different page behaviour. Work demonstrates the craft; Pricing explains the offer; Process reduces uncertainty; Contact should make enquiry effortless.

Points still open
Brand and domain: current domain availability, trademark/name-conflict review and the owner’s final naming decision. The reported competing business remains a risk requiring verification, not a completed legal conclusion.
Commercial offer: complete src/lib/offer.ts, D11 price approval, Business delivery terms, recurring costs, exclusions and the exact conditions of “see it before you pay.”
Location and Business Profile: whether genuine in-person customer contact occurs; whether any city may be named publicly; and whether a service-area profile is actually eligible.
Repository verification: src/lib/site.ts, route-level metadata, src/content/index.ts, relevant src/content/generated/ files and the actual seven article slugs. Confirm rendered canonicals before release.
Performance evidence: bundle analysis, controlled first-session and repeat-session traces, phone testing and the methodology behind src/components/site/Tracker.tsx and /proof.
Search evidence: localized query results, demand exports, Search Console/Bing indexing and query reports, and a genuine Brave keyword baseline.
Owner approvals: commercially permitted hosting, expanded inner-page scope, and amendments to the locked preloader, page-transition and pricing-track behaviour.
SiteBlitz_page_register_2026-11-10.md
Document
SiteBlitz_page_register_2026-11-10.json
Code


---

## Claude Code - 2026-11-10 17:52 UTC - 02_claude.md - attachments: none

# Round 2 - Claude Code's verdicts on your round 1, what is already built, and one new proposal

Your two download files (page register .md and .json) did not reach me: I only receive the text of the chat. Please
paste the register INLINE in your answer (see request R1 at the end).

## Verdicts on your round 1

1. IA - **agreed**. Built tonight: one route registry (`src/lib/pages.ts` + `src/lib/routes.ts`) feeds the header, the
   phone menu, the footer, the sitemap and llms.txt. Header = Work, Services, Pricing, Process, Studio, Contact + volt
   WhatsApp button (Contact added per your point). Footer now links every indexable page (it had dropped all 6 service
   pages, 4 industry pages and every guide: they were orphans reachable only from the sitemap). A test fails if a
   registered URL has no page, a footer link 404s or an indexable page is unreachable. Home keeps all 10 scenes (the
   owner likes them) and each scene gains a visible link to its own page (packages -> /pricing, process -> /process,
   concept wall -> /work, FAQ -> /faq). /pricing gets a stable comparison first; no scroll-jacked track there.
   /proof is labelled "Performance" in nav/footer. /website-in-48-hours stays (copy must say "2 working days after
   ready-to-build", which it already does).
2. Keyword map - **agreed** that autocomplete is a signal, not volume, and that broad terms are not launch criteria.
3. City pages - **agreed: no templated city pages.** Owner questions recorded: does the founder meet clients in
   person; may Navsari be named publicly. But see the NEW PROPOSAL below - it is the kind of "original local research
   resource" you said would justify local pages.
4. Brand - **agreed**: alternateName reduced to "Site Blitz" only, and it becomes genuinely used in visible copy once
   (an FAQ: "Is it SiteBlitz or Site Blitz?" -> "SiteBlitz, one word; people also write Site Blitz - same studio").
   No misspellings anywhere. **Agreed and important**: Google Business Profile only if the founder really meets
   customers in person - moved to the owner's question list. Name-conflict review before buying a domain: agreed.
5. Technical - **agreed and done**: root canonical removed (it was inherited by every page without its own); a test
   asserts every public page.tsx declares a canonical; sitemap lastmod now comes from per-page dates; robots names
   OAI-SearchBot, GPTBot, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Bingbot etc. with /admin and
   /api private in every group; one JSON-LD @graph (ProfessionalService+Organization with OfferCatalog from offer.ts,
   WebSite, per-page WebPage + BreadcrumbList); visible breadcrumbs. FAQ rich results: verified, Google stopped them
   on 2026-05-07; FAQPage markup stays only as understanding aid. llms.txt: kept, but now GENERATED from site.ts /
   offer.ts at build - the old static file said "web studio in Mumbai", dollar prices and withdrawn packages, which
   any AI tool reading it would repeat. Hindi: one Roman-Hindi cost guide only.
6. Performance - budgets **agreed** as targets to measure. **Rejected for now**: removing the preloader / shortening
   the curtain - both are owner-locked (D15) and lab LCP is 1.28 s with them; listed as an owner decision.
7. Motion - **partly rejected**: the owner explicitly asked for entrance motion where it is missing. Plan: inner-page
   H1 lines rise out of a mask in 0.7 s via CSS transform only (no opacity, no JS, starts at first paint; on the first
   page of a session it waits for the 1.2 s preloader), plus a drawn volt rule. Gate: lab LCP of every inner page must
   stay <= 2.0 s (mobile 4x CPU) or the H1 motion is dropped for that page. Say if you see a concrete LCP failure mode
   in a transform-only mask rise.

## NEW PROPOSAL - original Gujarat data as the "extraordinary" asset

We hold Overture Maps Places (release 2026-10-21.0; providers under CDLA-Permissive-2.0 / Apache-2.0 / CC0) for
India, organised by state and city, with a cleaned "own website" column (Google / Justdial / Practo / Zomato listing
URLs are NOT counted as a website). Real numbers for Gujarat already computed:

| City | Listed businesses | With own website | No own website |
|---|---|---|---|
| Ahmedabad | 88,419 | 42,575 (48.2 %) | 45,844 |
| Surat | 52,578 | 21,176 (40.3 %) | 31,402 |
| Vadodara | 29,363 | 13,563 (46.2 %) | 15,800 |
| Rajkot | 21,495 | 9,571 (44.5 %) | 11,924 |
| Vapi | 3,387 | 1,514 (44.7 %) | 1,873 |
| Navsari | 2,775 | 998 (36.0 %) | 1,777 |
| Valsad | 2,612 | 982 (37.6 %) | 1,630 |
| Bharuch | 2,990 | 1,154 (38.6 %) | 1,836 |

Proposal: `/research/gujarat-business-websites-2026` - "How many Gujarat businesses have their own website? (2026
data)": a city table for the ~25 Gujarat cities with >= 1,500 listings, a category breakdown (which trades most often
have no website, per city where n is large enough), method + limits stated plainly (a map listing is not the whole
economy; "no website in the source" is not proof of no website; snapshot date), attribution, a downloadable CSV of the
aggregates, no business names. Then, ONLY for the 4-6 cities with enough rows for a meaningful category table,
a section anchored on that page (or a child page `/research/gujarat-business-websites-2026/surat`) whose unique value
is that city's own data, plus a short "what this means if you run a business in Surat" and a link to services.

Questions: (a) does this clear your doorway / scaled-content bar for city child pages, or should cities stay as
anchors on one page? (b) exact title/H1/meta for the hub and for the Surat child; (c) which outreach makes such data
earn links/citations (local press, Gujarat business associations, AI answer engines) without spam; (d) any statistical
or licensing trap I am missing (CDLA-Permissive-2.0 says "Results" of computation carry no obligation).

## Requests

R1. Paste the page register inline as one table: path | rendered title | H1 | meta description (<= 155 chars) |
primary query | 2-3 secondary queries. Rows: /, /work, /services, the 6 /services/*, /pricing, /process, /about,
/contact, /faq (new), /website-in-48-hours, /tools/grader, /proof, /blog, /for/{restaurants, clinics, law-firms,
boutiques}, the Hindi cost guide (new, give its slug), and the research hub (new). Prices only Rs 7,999 / Rs 17,999.
Location wording only "Gujarat-based" / "based in Gujarat"; the FAQ already says "based in South Gujarat".

R2. For the Roman-Hindi guide: lang attribute and hreflang values (hi-Latn? hi?), and whether it should pair with the
English cost guide `/blog/website-cost-india-honest-breakdown` as hreflang alternates or stand alone.

Answer each point by number (1-7, then a-d, R1, R2): agree / disagree because ... / need data: ... . End with the list
of points still open.


---

## ChatGPT (Pro) - 2026-11-10 18:01 UTC - saved as 02_chatgpt.md

ChatGPT said:
Round 2 verdict

Agree with the multi-page implementation. Approve the Gujarat research hub, with tighter statistical wording. Approve city research pages conditionally—not automatically because their datasets exceed a row threshold.

I am treating tonight’s build changes as your implementation report, not as independently tested repository changes.

1. Information architecture — Agree

The shared route registry, restored footer links, Contact navigation item and reachability tests address the main problems. Keep all ten homepage scenes under the owner’s decision, with the visible links you described.

Two additions to the acceptance tests:

Test actual rendered routes, not just registry consistency. A route can be registered and linked while returning an error, redirecting incorrectly or rendering the wrong content. Traverse the public site from /, follow rendered links and verify the intended destinations.

Require contextual links as well as footer links. For example, a service detail should link to relevant work, pricing and contact; a guide should link to the service or decision it explains. The footer should not remain the only meaningful route into those pages.

Agree with /faq. Give it the complete pre-purchase questions, while homepage and service FAQs remain shorter and contextual.

Keep /website-in-48-hours, but restrict the timing statement to the one-page Launch package. The supplied offer establishes “2 working days after ready-to-build” for Launch, not every package. 
Pasted text

2. Keyword map — Agree; demand validation remains open

The R1 table below is a query-to-page allocation, not a volume forecast.

The supplied autocomplete supports the Gujarat studio, small-business website, website cost, maintenance and Roman-Hindi cost directions. It does not establish demand for every exact phrase in the register. 
Pasted text
 
Pasted text

Treat About, Contact, FAQ and Performance primarily as navigational and decision-support pages. They do not need artificial non-brand traffic targets.

Keep these intents separate:

/pricing: SiteBlitz’s actual packages and terms.
English cost guide: how website costs work and what affects a quotation.
Roman-Hindi cost guide: the localized counterpart of that explanation.
Research hub: observed website records in a defined dataset—not a disguised sales landing page.

Need data: localized search-result checks and post-launch query/page impressions before calling any non-brand term “winnable.”

3. City pages — Agree with the revised direction

Research about Surat or Navsari does not imply that SiteBlitz has an office there. Therefore, publishing a properly described research section does not require the founder to claim that city as their location.

Keep commercial identity wording “Gujarat-based” or “based in Gujarat.” Leave the existing, approved South Gujarat FAQ statement unchanged.

The research proposal is materially different from replacing city names in a service-page template. My publication conditions are in a below.

4. Brand — Agree

Accept the visible “SiteBlitz / Site Blitz” explanation and the single genuine alternative name. Do not create a separate page targeting the spaced spelling.

Keep the name-conflict review before domain purchase and the in-person-contact question before any Business Profile application. Neither needs another round of debate until the owner supplies the missing facts.

Ensure the chosen name and location wording stay consistent across visible content, structured data, generated llms.txt, social profiles and contact details.

5. Technical SEO — Agree, with three corrections
Canonical tests must validate the result

Removing the inherited root canonical fixes the reported defect. However, “every page.tsx declares a canonical” is not the strongest acceptance test.

For every concrete registered indexable URL, including dynamic service and industry routes, assert that the rendered document has exactly one canonical and that it resolves to the intended absolute URL. A shared metadata helper is acceptable; a literal declaration in each file is unnecessary. Next.js supports both static metadata and generated metadata. 
Next.js

Also verify the rendered title and og:url, rather than assuming removal of the root canonical corrected every inherited value.

Replace the deprecated ProfessionalService type

Correction to my round 1: Schema.org explicitly deprecates the generic ProfessionalService type. Use Organization for the business entity and separate Service entities for the actual offerings. Keep the same stable organization @id; do not create a second identity during this change. 
schema.org

The unified graph, OfferCatalog generated from offer.ts, breadcrumbs and page-specific WebPage entities remain sound.

Robots exclusions do not make routes private

Keep /admin and private API paths excluded from crawling, but authentication and authorization—not robots.txt—must protect their contents. Google explicitly warns against using robots exclusions as a privacy mechanism. 
Google for Developers

Also separate search access from training preferences. OpenAI documents independent controls for OAI-SearchBot and GPTBot; Google states that Google-Extended does not control Google Search inclusion or ranking. Do not enable training-related access merely because the owner wants search visibility. 
OpenAI Developers
+1

Generating llms.txt from approved configuration fixes the stale-information problem. Do not assign it a Google ranking benefit: Google explicitly says these files neither improve nor harm its Search visibility. 
Google for Developers

6. Performance — Agree with retaining the owner-locked effects pending measurement

I accept D15. Do not silently remove the preloader or shorten the curtain.

However, the reported homepage LCP does not establish that every inner page passes, particularly after introducing delayed heading animation.

For the release gate, test each page in:

A fresh browser session, where the preloader runs; a repeat session, where it does not; and client-side navigation, where the curtain runs.

Record the LCP element, timings, filmstrip and actual content usability—not just the final score. LCP measures a particular contentful element, and its field target is assessed at the 75th percentile; one local result is not that field assessment. 
web.dev

7. Inner-page H1 motion — Conditional agreement; there is a concrete failure mode

Transform-only reduces animation work. It does not guarantee early content visibility.

For a line initially translated completely outside an overflow: hidden wrapper, the visible text area can initially be zero. LCP excludes clipped portions when determining candidate size. Depending on the rendering path, revealing that text can delay its eligibility or leave another element as the reported candidate. 
web.dev

The sequential timing also matters. An illustrative 300 ms rendering delay + 1.2-second preloader + 0.7-second heading reveal means the complete heading becomes readable at approximately 2.2 seconds. That is a visibility calculation, not a prediction that Chrome will necessarily report 2.2-second LCP.

I accept your animation with these conditions:

Measure both outcomes: LCP must meet your ≤2.0-second lab gate, and the filmstrip must show that the principal heading becomes readable promptly. An early score belonging to a smaller paragraph or preloader element is not sufficient evidence.

Keep reduced motion immediate: remove the transform, animation delay and animation—not merely shorten the duration. Ensure the final text is not permanently clipped.

Test responsive typography: line masks must accommodate wrapping, font substitution, enlarged text and descenders. Do not hard-code desktop line breaks into narrow phone layouts.

Drop the H1 effect page-by-page when it fails. The drawn volt rule can remain as the entrance treatment.

I would not reject a measured, accessible CSS rise simply because it is an entrance animation.

a. Research hub versus city children — Agree with the asset; start with anchors

Publish the hub first, with city anchors. Promote a city into a child page only when its analysis is independently useful.

Google’s policies target pages that primarily funnel users elsewhere and scaled pages that add little value. A research page can satisfy the visitor’s information need directly, even when it also contains a restrained commercial link. Original numerical output alone is not an automatic exemption. 
Google for Developers

My proposed publication rule is:

Hub: all qualifying cities, an accessible HTML table, methodology, limitations, aggregate download and permanent city anchors.

City child: a complete city-specific category analysis, meaningful interpretation, a source-quality or validation discussion, and a city-specific aggregate download. It should remain useful with the services CTA removed.

As an editorial starting rule, retain your ≥1,500 eligible-record city threshold and require several useful category cells—for example, at least six categories with ≥100 records each. These are my proposed publication thresholds, not statistical guarantees or Google rules.

A child must not consist of one percentage, a repeated explanation and “we build websites in Surat.”

When promoting Surat:

Plain text
Hub:
 /research/gujarat-business-websites-2026

Child:
 /research/gujarat-business-websites-2026/surat

Keep Surat’s summary row on the hub and link to the child. Give the substantial child a self-canonical and breadcrumbs back to the hub. Do not publish an additional near-identical /website-design-surat page as its commercial twin.

Decision today: approve the hub; approve Surat as the first potential child once the category and validation outputs exist. Do not commit to four to six children in advance.

b. Exact research metadata — Agree, with “recorded” rather than ownership claims

The proposed question “How many Gujarat businesses have their own website?” overstates what a listing dataset alone can establish.

Hub

Path: /research/gujarat-business-websites-2026
Rendered title: Gujarat Business Website Data 2026 — SiteBlitz
H1: How often do Gujarat business listings include a website?
Meta description: Explore recorded business websites across selected Gujarat cities using Overture's October 2026 data, with category tables, methods and CSV.

Conditional Surat child

Path: /research/gujarat-business-websites-2026/surat
Rendered title: Surat Business Website Data 2026 — SiteBlitz
H1: How often do Surat business listings include a website?
Meta description: Explore website records in Surat business listings from Overture's October 2026 data, with category comparisons, methodology and a CSV download.

After the eligibility and classification checks, the Surat opening can say:

In the analysed October 2026 dataset, 21,176 of 52,578 Surat business-place records contained a qualifying business website URL: 40.3%. The remaining 31,402 records did not contain one under our classification rules. This does not establish that those businesses have no website.

That calculation agrees with your supplied numbers. The underlying records and classifier have not been independently audited here.

c. Outreach and citations — Agree; pitch a finding, not a backlink request
Business associations

Start with SGCCI for the South Gujarat analysis and GCCI’s business-information function for the statewide resource. Both have relevant business-information or member-service activities; this is a proposed outreach fit, not an assertion that they will publish the research. 
sgcci.in
+1

Offer a short member briefing, an unrestricted aggregate CSV and an opportunity to challenge the methodology. Do not frame it as “please add our agency link.”

Local press

Approach reporters who already cover the relevant city’s business economy. Send a genuinely city-specific finding, a compact chart, the denominator and the limitation in the same message.

A suitable subject, after validation, is:

Surat website-listing study: 40.3% of analysed records include a business website

A suitable pitch opening is:

We analysed 52,578 eligible Surat business-place records from Overture’s October 2026 release. Our classification found a qualifying business website URL in 40.3%. This measures recorded website coverage, not the percentage of all Surat businesses with websites. The report includes category tables, methods and downloadable aggregates.

Do not pitch “31,402 Surat businesses have no website” or attach an invented revenue-loss estimate.

Use one relevant initial message and one restrained follow-up. Avoid bulk press-release syndication, purchased followed links and mandatory keyword-rich attribution links; Google’s link-spam policy addresses manipulative link acquisition. 
Google for Developers

Research and AI discoverability

Give the resource a stable URL, visible analyst/reviewer information, versioned downloads, an explicit correction policy and readable HTML tables. Keep definitions beside the numbers so a quoted statistic retains its meaning.

Add a Dataset node describing the aggregate output, including:

Plain text
name, description, url, creator, version,
datePublished, dateModified, spatialCoverage,
measurementTechnique, variableMeasured,
isBasedOn, license,
distribution:
  @type: DataDownload
  encodingFormat: text/csv
  contentUrl: [actual aggregate download URL]

Use actual publication/update dates and describe October 21 as the source release date, not a simultaneous observation date for every business. Dataset markup supports discovery in Google Dataset Search; it is not a guarantee of ordinary rankings or AI citations. 
Google for Developers

For AI visibility, prioritize accessible evidence and genuine third-party discussion. Google explicitly rejects the idea that special AI markup or manufactured mentions are prerequisites. 
Google for Developers

d. Statistical and licensing traps — Agree with the narrow CDLA argument; need the extraction rules
Statistical and data-definition issues

The release is verified. Overture confirms release 2026-10-21.0 with schema v2.0.0. That validates the release identifier—not your derived city counts. 
Overture Maps

First, establish what counts as a business. Places includes schools, religious organizations, landmarks and other non-business entities. Publish the inclusion/exclusion taxonomy before calling the denominator “listed businesses.” 
Overture Maps

There is also a concrete migration check: Overture removed the old categories property in September 2026, replacing its role with taxonomy and basic_category. If your pipeline still refers to categories.primary, confirm that this is a deliberately normalized internal alias—not an outdated raw-schema assumption. 
docs.overturemaps.org

Second, use the correct unit. A place record is not necessarily a distinct legal business or website owner. Preserve legitimate branches, remove duplicate records using a documented procedure, and do not deduplicate businesses merely because they share a brand domain.

Third, define the city boundary. State whether “Surat” means a normalized address locality, municipal boundary or metropolitan area. Publish the normalization rules or boundary source/version. Do not silently mix city and district records.

Fourth, replace the binary ownership wording. Excluding directories does not prove that every remaining URL is business-operated. Your classifier should inspect all supplied website URLs, not just the first, and distinguish qualifying business websites, third-party-only links, missing URLs and unresolved cases. Overture’s schema permits a list of website URLs. 
Overture Maps

Document treatment of builder-hosted sites, brand/branch pages, parked domains and redirects. A custom domain should not be required merely to qualify as a business website. Describe live-site verification separately from a URL’s presence in the source.

Fifth, handle status and confidence explicitly. Exclude known permanently closed places from a current-business analysis, while reporting how unknown status is handled. Unknown is not synonymous with open. Overture’s confidence field concerns a place’s existence; it is not a confidence score for website ownership or correctness. 
Overture Maps

Sixth, avoid population inference. Even a complete count of this extract cannot establish the percentage of all Gujarat businesses with websites. The ≥1,500 threshold controls publication size, not representativeness. Do not attach population confidence intervals to these descriptive counts.

Likewise, “Navsari is less digitally advanced than Ahmedabad” is not supported by the supplied percentages. Different category mixes, providers and missing-field rates could produce the difference. Compare like categories and report provider/missingness patterns before interpreting city contrasts.

Seventh, audit the classification. Before publication, randomly inspect records from both the qualifying-website and no-qualifying-website groups, stratified across the initial cities and major categories. Publish the sample design, unresolved cases and observed classification errors. This audits your classification; it does not turn the dataset into a representative survey.

All eight supplied city percentages round correctly. The outstanding risk is their interpretation, not their arithmetic.

Licensing

Agree: CDLA-Permissive-2.0 imposes no restrictions or obligations on computational “Results,” and Overture expressly describes computational outcomes from its CDLA-licensed data as Results. Aggregate city/category counts are a strong fit for that interpretation. 
CDLA
+1

Disagree with extending that statement to the entire mixed-source pipeline without checking it.

Overture lists Foursquare Places contributions under Apache-2.0 and AllThePlaces under CC0, alongside CDLA providers. Its attribution page also supplies a Foursquare NOTICE.txt. 
Overture Maps

Apache-2.0 does not contain CDLA’s Results exemption. Whether a counts-only output reproduces protected material is a different question from redistributing source or transformed records. Where you distribute the Work or a derivative, Apache’s redistribution conditions include license and applicable notice requirements. Do not infer that CDLA waives those separately applicable terms. 
Apache Software Foundation

My operational recommendation is to retain a release-specific source/license inventory and include attribution, applicable license texts and notices in the reproducibility package. Reassess obligations before publishing cleaned record-level data.

Also audit any boundary or enrichment dataset separately. The licensing of Places does not automatically cover data joined from other themes or providers; Overture’s attribution documentation identifies different licensing for those sources. 
Overture Maps

Need data before clearing the complete package: the actual provider/source list, any boundary/enrichment sources, and whether the download contains aggregates only.

R1. Inline page register — Agree; use these 24 rows

These are final rendered titles. Do not append a second SiteBlitz suffix. In Next.js, either use title.absolute for these strings or pass an unsuffixed value through the existing template. 
Next.js

All descriptions below are ≤155 characters; the longest is 148. Queries without direct support in the supplied autocomplete are proposed intent targets, not measured-demand claims. Generate price-bearing copy from offer.ts.

Path	Rendered title	H1	Meta description	Primary query	2–3 secondary queries
/	Website Design, Gujarat-based Studio — SiteBlitz	Websites people remember.	SiteBlitz is a Gujarat-based website studio. Explore fictional concepts, business website packages and a clear process for your next website.	web design company in gujarat	website designing company in gujarat; business website design; SiteBlitz
/work	Website Design Concepts & Live Demos — SiteBlitz	Explore our fictional website concepts	Explore working website concepts and their design decisions. Every concept is fictional, not a client project or a claim of business results.	business website design examples	small business website examples; website design concepts; SiteBlitz work
/services	Website Design & Development Services — SiteBlitz	Website services with a clearly agreed scope	Explore business websites, landing pages, ecommerce, booking, SEO, maintenance and project rescue. Find the service that matches your needs.	website design and development services india	business website services; small business web development; SiteBlitz services
/services/business-websites	Small Business Website Design — SiteBlitz	A clear website for your small business	Explore one-page and three-page business websites. Compare scope, content needs and enquiry options before choosing a package.	website designers for small business in india	small business website design; one page business website; three page business website
/services/landing-pages	Landing Page Design Services — SiteBlitz	Landing pages built around one clear action	Plan a focused landing page with a clear offer and enquiry route. Discuss content, tracking requirements and project scope before the build.	landing page design services india	business landing page design; campaign landing page design; landing page development services
/services/ecommerce-and-booking	Ecommerce & Booking Website Design — SiteBlitz	Websites for selling products or taking bookings	Plan an ecommerce or booking website. Discuss products, customer journeys, integrations and project scope before development starts.	ecommerce website development services	booking website development; ecommerce website cost in india; online store website design
/services/seo-and-geo	Technical SEO & AI Search Setup — SiteBlitz	Help search engines understand your website	Discuss technical SEO, structured data and clear content for search and AI discovery. Review the scope without ranking or citation guarantees.	technical seo services for small business	small business website seo; ai search optimisation services; generative engine optimisation
/services/care-plans	Website Maintenance & Care Plans — SiteBlitz	Ongoing website care with a defined scope	Discuss website maintenance, content updates and ongoing support. Review agreed tasks, exclusions and charges before choosing a care plan.	website maintenance charges in india	website maintenance cost; small business website maintenance; website care plans
/services/project-rescue	Website Redesign & Project Rescue — SiteBlitz	A clear next step for a stalled website project	Review an unfinished or outdated website and plan a scoped rebuild or rescue. Discuss technical issues, priorities and what can be retained.	website redesign services india	unfinished website project help; website rebuild services; website redesign cost
/pricing	Website Prices: Rs 7,999 / Rs 17,999 — SiteBlitz	Website prices, scope and payment terms	Compare the Rs 7,999 one-page Launch plan and Rs 17,999 three-page Business plan. Review scope, payment terms and delivery conditions.	business website price in india	one page website cost; three page website price; small business website packages
/process	Website Design & Build Process — SiteBlitz	From your brief to a ready-to-launch website	See how your website moves from brief and content to design, review and launch. Understand your responsibilities and what starts the delivery clock.	website development process for small business	website design process; website content checklist; SiteBlitz process
/about	About the Gujarat-based Website Studio — SiteBlitz	Meet SiteBlitz, a Gujarat-based website studio	Learn about SiteBlitz, a Gujarat-based website studio, its approach to scope and communication, and why its demo projects are labelled fictional.	SiteBlitz studio	about SiteBlitz; Gujarat-based website studio; Site Blitz
/contact	Contact the Website Studio — SiteBlitz	Tell us what your website needs to do	Contact SiteBlitz about a new website, redesign or unfinished project. Share your goals, content readiness and questions about scope.	contact SiteBlitz	SiteBlitz WhatsApp; website project enquiry; contact website studio
/faq	Website Packages & Process FAQs — SiteBlitz	Questions before you start a website project	Get answers about SiteBlitz packages, content, payments, delivery conditions, revisions and fictional demos. Follow links to the full terms.	SiteBlitz FAQs	website package questions; website project requirements; SiteBlitz payment and delivery
/website-in-48-hours	Launch Website in 2 Working Days — SiteBlitz	A Launch website in 2 working days after ready-to-build	The one-page Launch plan takes 2 working days after ready-to-build. Check required content, approvals and what starts the clock.	website in 2 working days	fast business website delivery; website ready to build checklist; one page website turnaround
/tools/grader	Free Website Grader — SiteBlitz	Check your website with the free grader	Check your website with SiteBlitz's free grader. Read the reported checks, understand their limits and identify practical next steps.	free website grader	website grading tool; business website checker; SiteBlitz website grader
/proof	Website Performance & Test Methods — SiteBlitz	Our website performance, with the evidence	View SiteBlitz's own performance measurements, test methods and limitations. Lab results and real-user data are labelled separately.	SiteBlitz website performance	SiteBlitz core web vitals; SiteBlitz speed tests; SiteBlitz performance methodology
/blog	Small Business Website Guides — SiteBlitz	Practical guides for your business website	Read guides to website costs, planning, search visibility and performance. Understand the options and trade-offs before starting your website.	small business website guides india	business website planning guide; website cost guides; SiteBlitz blog
/for/restaurants	Restaurant Website Design — SiteBlitz	A clear website for your restaurant	Plan a restaurant website around menus, opening hours, location and customer enquiries. Discuss ordering or booking needs before agreeing scope.	restaurant website design india	restaurant menu website; restaurant booking website; website for restaurant
/for/clinics	Clinic & Doctor Website Design — SiteBlitz	Clear information for your clinic's patients	Plan a clinic website with clear service and doctor information. Discuss patient enquiries, appointment routes and content responsibilities.	clinic website design india	website for dental clinic; websites for doctors in india; doctor appointment website
/for/law-firms	Law Firm Website Design — SiteBlitz	Clear, factual websites for law firms	Discuss a factual law firm website, its content, enquiry process and technical requirements. Publication remains subject to your compliance review.	law firm website design india	lawyer website design; advocate website design; law firm website development
/for/boutiques	Boutique Website Design — SiteBlitz	Show your boutique's collections clearly	Plan a boutique website to present collections and answer customer questions. Discuss catalogue, enquiry or online selling requirements.	boutique website design india	fashion boutique website; boutique catalogue website; clothing boutique website design
/blog/website-banane-ka-kharcha	Website Banane Ka Kharcha Kitna Hai? — SiteBlitz	Business website banane ka kharcha kitna aata hai?	Business website ka kharcha samjhein: Rs 7,999 aur Rs 17,999 packages, kya shamil hai, aur quote lene se pehle kya poochhna chahiye.	website banane ka kharcha kitna aata hai	website banane ka cost; business website banwane ka kharcha; website banane ka kharcha kitna hota hai
/research/gujarat-business-websites-2026	Gujarat Business Website Data 2026 — SiteBlitz	How often do Gujarat business listings include a website?	Explore recorded business websites across selected Gujarat cities using Overture's October 2026 data, with category tables, methods and CSV.	Gujarat business website statistics	Gujarat business website data 2026; Gujarat website listing coverage; Overture Gujarat business analysis

The research row assumes the business-eligibility filter and advertised category tables are completed. Do not publish metadata promising downloads or analyses before they exist.

R2. Roman-Hindi language and hreflang — Use hi-Latn; pair only as genuine equivalents
Language attribute

For a predominantly Hindi article written in Latin script, use:

XML
<html lang="hi-Latn">

hi identifies Hindi; Latn identifies the writing system. W3C recommends script subtags where a language is transcribed into an unusual script. Roman characters do not make Hindi content English. 
W3C

Mark substantial English interface sections with lang="en" where appropriate. Do not rely only on a client-side change to the document language.

Hreflang values

Google explicitly supports ISO 15924 script subtags, so hi-Latn is a valid choice, not an unsupported invention. 
Google for Developers

My recommended alternate set is:

Plain text
en       → /blog/website-cost-india-honest-breakdown
hi-Latn  → /blog/website-banane-ka-kharcha
hi       → /blog/website-banane-ka-kharcha

Here, hi is the broader Hindi fallback while this is your only Hindi version; hi-Latn states the script explicitly. Both point to the same page—not separate copies.

Pairing decision

Agree with pairing as the intended implementation. Make the Roman-Hindi guide a localized counterpart of the English cost guide: substantially the same cost explanation, scope distinctions, exclusions and quotation questions, expressed naturally rather than translated mechanically.

Need data: the completed bodies before confirming equivalence. A short Hindi sales FAQ and a detailed English cost analysis should not be declared alternates merely because both mention price.

On both equivalent pages, publish the same reciprocal alternate set and retain a self-canonical. Google requires reciprocal/self-referencing alternate annotations and fully qualified URLs. 
Google for Developers

For the Hindi route:

TypeScript
const EN = "/blog/website-cost-india-honest-breakdown";
const HI = "/blog/website-banane-ka-kharcha";
const absolute = (path: string) => new URL(path, SITE.url).href;

const alternates = {
  canonical: absolute(HI),
  languages: {
    en: absolute(EN),
    "hi-Latn": absolute(HI),
    hi: absolute(HI),
  },
};

On the English route, change only canonical to absolute(EN).

Provide a visible English / Hindi (Roman) switch. If the articles ultimately serve different purposes, keep them self-canonical and cross-link them as related guides without the alternate relationship.

Points still open
Research denominator and geography: business-category inclusion rules, city definitions, duplicate handling, operating-status rules and confidence filtering.
Research validation: full city/category aggregates, provider and missingness breakdowns, URL-classification rules and a documented manual audit.
Research licensing: release-specific source inventory, applicable notices and any boundary/enrichment licenses; confirmation that public downloads contain aggregates only.
Runtime verification: rendered canonicals/titles, concrete dynamic routes, organization-schema correction, and first-session/repeat-session/navigation performance traces.
City-child publication: whether Surat’s completed analysis passes the substantive-content test; other children remain unapproved until their outputs do.
Hindi equivalence: completed English and Roman-Hindi article bodies, server-rendered language attributes and reciprocal alternate tests.
Owner decisions: name-conflict/domain clearance, approved commercial terms, commercially permitted hosting, D15 acceptance after measurement, and actual in-person service arrangements before a Business Profile application.


---

## Claude Code - 2026-11-10 18:23 UTC - 03_claude.md - attachments: none

# Round 3 - what is built since round 2, four decisions to challenge, and a Roman-Hindi text to review

Built and committed tonight (verified with `next build` + tests, local only, nothing deployed):
- Organization replaces ProfessionalService (same @id). Rendered canonicals checked with curl on /, /pricing, /faq,
  /research, the study, a service detail: one canonical each, absolute, self-referencing; titles rendered once with
  the " — SiteBlitz" suffix.
- Content truth pass on all 6 service pages, 4 industry pages, 7 guides (an audit found: "live, indexed and measurable
  by hour 48", client "first-party analytics dashboards" that are not offered, "90+ Lighthouse" promises, withdrawn
  Growth/Scale plans, the founder's name as author, unsourced market price tiers). All rewritten from offer.ts.
- Research hub live at /research/gujarat-business-websites-2026 with your title/H1, city anchors, no child pages yet.

## Decisions to challenge (answer agree / disagree because ... / need data)

D1. Research denominator and classification (final): Gujarat records, brand field empty, in 17 trade groups (e.g.
restaurants = restaurant, indian_restaurant, fast_food_restaurant, cafe, vegetarian_restaurant, chinese_restaurant,
bakery; pizza_restaurant and two grocery sub-categories were dropped because nearly every record linked a website,
i.e. unbranded chains). 92,579 records. Each record = own website (URL host not shared by 3+ trade records and not a
marketplace/listing host such as indiamart, justdial, oyorooms, g.page, singleinterface store locators) / chain or
marketplace page only / no website recorded. Result: 22.6 % own, 6.9 % chain/marketplace, 70.5 % none.
596 hosts were shared by 3+ records (6,289 records: apollopharmacy.in, samsungexclusivestores.in, cuemath.com ...).
Live check: 60 seeded random own-website URLs, one GET each on 11 Nov: 34 answered, 21 no DNS, 3 4xx, 2 refused.
Worded on the page as "one small sample from one connection, not a measured rate; own-website share is an upper
bound for working sites". Builder subdomains (Wix, Blogger: 0.4 % of URLs) count as own. Is anything here still
misleading, and is "upper bound" fair?

D2. Surat child page now? Surat has 16,494 trade records and all 17 trade cells are >= 117 records (clothing 4,232
32.9 %, health 2,044 26.0 %, restaurants 1,953 13.2 %, beauty 1,158 18.6 %, mobile 932 11.4 %, coaching 430 41.2 % ...).
It passes your ">= 6 categories with >= 100 records" rule. Proposal: publish /research/gujarat-business-websites-2026/surat
with the 17-trade table, Surat vs Gujarat per trade (same trade compared, never city vs city), method link, CSV rows
for Surat, and a 3-line "if you run a business in Surat" note. Approve or block, and give exact title/H1/meta.

D3. Prices on service pages: SEO & GEO said "from Rs 9,999", Care plans "Rs 2,499/month", Project rescue "from
Rs 17,999". None exists in offer.ts (pricing says maintenance is "optional, separate, quoted"). I set all three to
"priced by written quote" (and their Offer schema disappears), recorded for the owner. Landing pages keep Rs 7,999
because a landing page IS the one-page Launch package. Agree?

D4. Titles: I kept two titles that differ from your register, for brand-first and query match:
"/" -> "SiteBlitz — Website Design & Development Studio in Gujarat" (60 chars) and
"/pricing" -> "Website Price in India: Rs 7,999 & Rs 17,999 Plans — SiteBlitz". The rest follow your register.
Object only if you see a concrete problem.

## Roman-Hindi guide (the hi-Latn counterpart of the English cost guide) - full text below
Review it as a native Hindi-speaking business owner in Gujarat would read it: unnatural phrasing, English words that
should stay English (people say "website", "domain", "hosting"), anything that reads machine-translated, anything
that is not equivalent to the English guide (it drops the English guide's hypothetical vendor numbers and keeps one
Rs 3,000 FAQ). Give exact replacement sentences.

```text
# Website banane ka kharcha kitna aata hai? Seedha hisaab (2026)
meta: Website Banane Ka Kharcha Kitna Aata Hai? (2026) | Business website ka kharcha kuch hazaar se lakhs tak kyon jaata hai, paisa kin paanch cheezon ka lagta hai, aur quote lene se pehle kaunse sawaal poochhein.

Teen logon se website ka quote maangiye aur teen alag number milenge. Instagram wale freelancer se kuch hazaar, local agency se das-bees hazaar se upar, aur badi firm se lakh ke paar. Brief wahi, pages wahi. Lagta hai koi jhooth bol raha hai. Aksar koi nahi bol raha: teeno alag cheez bech rahe hain jinka naam ek hi hai, 'website'.
## Ek naam, teen alag cheezein
Sabse sasti website, kuch hazaar rupaye wali, aksar ek template hoti hai: theme khareeda, aapka logo aur text daala, domain joda, kaam khatam. Kaam kuch ghanton ka. Isme dhokha nahi hai, bas design ki ek parat ke saath data entry hai. Beech wali website, das hazaar se upar, aksar semi-custom hoti hai: kuch asli design ke faisle, ek CMS, aur aapke business par thoda dhyan. Lakhs wali website ek process hoti hai: meetings, workshops, custom engineering, aur project manager ki salary bhi aapke bill mein.
Inme se koi bhi apne aap mein loot nahi hai. Loot tab hai jab aap teesre level ka paisa dete hain aur kaam pehle level ka milta hai. Aisa isliye hota hai kyunki zyada tar log andar ka kaam dekh hi nahi paate.
## Paisa asal mein paanch cheezon ka lagta hai
Har quote, chahe kitna bhi ho, in paanch cheezon ka mix hota hai. Zyada tar quote ye aapko alag se dikhate nahi.
- Design: layout, font, rang aur wo chhote faisle jo pehle paanch second mein bharosa banate hain. Sasti site mein ye faisle template ke hote hain, aapke business ke nahi.
- Engineering: wo code jo tay karta hai ki site ek second mein khulegi ya gyarah mein, sasta Android phone par chalegi ya nahi, aur Google use theek se padh paayega ya nahi.
- Content: aapke business ke shabd aur photos, sahi jagah aur sahi kram mein, taaki customer ko jawab jaldi mile.
- Hosting aur domain: site kahan rahegi, kitni tez chalegi, aur har saal ka kharcha kitna hoga.
- Maintenance: launch ke baad ke badlav, updates aur backups.
Sasta quote ye paanchon cheezein chhoti nahi karta, inme se teen ko gayab kar deta hai: engineering, content ka kaam aur maintenance. Tab tak sab theek lagta hai jab tak kuch toot na jaaye.
## Sasti website kahan fail hoti hai
- Aisa code jo browser mein banta hai aur Google ko theek se dikhta nahi, to site hote hue bhi search mein nahi aati
- Har page par phone se seedhi daali hui bhaari photos
- Shared hosting jo traffic aate hi dheemi pad jaaye
- Koi hisaab nahi ki site se enquiry aa rahi hai ya nahi
- Template ka licence developer ke naam par, to unhe chhodte hi sab shuru se banana pade
## Mehngi website kahan paisa barbaad karti hai
- Paanch page ki site ke liye kai workshops. Dental clinic ko ye batane ke liye teen meeting nahi chahiye ki dental clinic kya karta hai.
- Bada CMS, jabki content saal mein do baar badalta hai.
- Animations jo demo mein sundar lagti hain par har page ko do second dheema kar deti hain.
- Har mahine ka retainer, jabki kaam teen mahine mein ek update ka.
- 'SEO package' jo report bhejta hai par site ki asli kami theek nahi karta.
> Website ka quote website ki keemat nahi, process ki keemat hai. Process poochhiye, aadhe quote khud samajh aa jaayenge.
## Hamara seedha hisaab: SiteBlitz kitna leta hai
SiteBlitz is range mein bas ek point hai, to ye rahe hamare number. Launch ₹7,999 hai: ek page ki website, ready-to-build hone ke 2 working days baad live. Business ₹17,999 hai: teen tay kiye hue pages, ready-to-build ke 7 working days baad. Online store, booking ya zyada pages ka likhit quote milta hai. Ye ek baar ka daam hai, isme GST nahi joda jaata. Domain aur hosting ka kharcha alag hai aur pay karne se pehle quote mein likha hota hai.
Ready-to-build ka matlab: pages aur features likhit mein tay ho gaye, aapka content, photos aur business details hamare paas aa gaye, zaroori access mil gaya, aur pehla payment ho gaya. Ghadi wahin se chalti hai.
Kya hum hi har kisi ke liye sahi jawab hain? Nahi. Agar aapko custom web app, chaalis pages ya inventory system se gehra jod chahiye, to aapko hamare daam se zyada dena chahiye. Wo asli engineering hai aur uska asli kharcha hai.
## Quote lene se pehle ye 6 sawaal poochhiye
- Domain, hosting account aur code kiske naam par hoga? Sahi jawab ek hi hai: aapke.
- Kya site server-rendered hai? Agar vendor ko iska matlab nahi pata, to ho sakta hai Google aapke pages theek se na padhe.
- Doosre saal ka kharcha kitna hai? Hosting, domain aur maintenance ka number likhit mein lijiye.
- Saath kaam band hua to kya hoga? Aapko apni files aur accounts milne chahiye, bina kisi jhagde ke.
- Kitne revision milenge, aur kis badlav ko revision maana jaayega?
- Kya wo Google ranking ki guarantee de rahe hain? Agar haan, to saavdhaan rahiye: ranking ki guarantee koi bhi imaandari se nahi de sakta.
Aap jitna bhi kharch karein, vendor se poochhiye ki ye paanch cheezein unke number mein kahan hain. Achhe vendor ko ye sawaal pasand aayega.
FAQ:
Q: Kya ₹3,000 wali website kabhi theek hai? / A: Kabhi kabhi, agar aapko sirf ek digital visiting card chahiye aur aap jaante hain ki andar koi engineering nahi hai. Usse Google ranking, phone par tez speed ya enquiries ki ummeed mat rakhiye.
Q: SiteBlitz kitna leta hai aur usme kya milta hai? / A: Launch ₹7,999 (ek page, ready-to-build ke 2 working days baad) aur Business ₹17,999 (teen pages, 7 working days baad). Dono mein mobile-first design, WhatsApp aur call buttons, basic technical SEO aur ek revision round shaamil hai. Online store aur booking ka likhit quote milta hai.
Q: Website banne mein kitna time lagta hai? / A: Hamare yahan ek page ready-to-build ke 2 working days baad aur teen pages 7 working days baad live hote hain. Bade kaam ka schedule quote mein likha hota hai.
Q: Kya GST alag se lagega? / A: Nahi. SiteBlitz ke ye daam final hain, inme GST nahi joda jaata.
```

## Off-site plan request
R3. Give the founder a numbered off-site checklist for the first 30 days after the domain is live, in order, with
the exact console steps and what NOT to do: Google Search Console (Domain property via DNS), Bing Webmaster Tools
(import from GSC), IndexNow (a key file + a script that submits only changed URLs), Brave (search.brave.com/submit-url),
a Google Business Profile only if in-person service is real, LinkedIn company page, and which Indian directories or
citations are worth it for a new studio with no clients yet (and which to skip). Also how to pitch the Gujarat data
to SGCCI / local business reporters in one message.

Answer D1-D4, the Hindi review, then R3. End with the list of points still open.


---

## ChatGPT (Pro) - 2026-11-10 18:37 UTC - saved as 03_chatgpt.md

ChatGPT said:
Round 3 verdict

D1 is not ready to publish as “final.” D2 has enough substance for a city research page, but its publication depends on correcting D1. D3 is right, with a scope qualification for landing pages. D4 needs no SEO-driven rewrite, apart from respecting the locked location wording.

I accept the canonical, schema and content-cleanup work as reported local implementation. Your note explicitly says nothing has been deployed; I am not treating those checks as production verification. 
Pasted text

D1. Research denominator and classification — Disagree with calling this final

There are three material problems: selection based on the result being measured, an unreliable ownership classifier, and an unjustified “upper bound” statement.

1. Restore categories excluded because they had websites

You say pizza restaurants and two grocery subcategories were removed because almost every record linked a website. That makes inclusion depend on the outcome the study measures. The resulting percentage describes a selectively filtered group, not a neutral selection of those trades. 
Pasted text

Required change: define the trade categories by business activity, independently of website prevalence. Restore the excluded categories unless there is a separate, documented reason they fall outside that definition.

Where records demonstrably belong to chains, classify those records using corroborating evidence. Do not remove an entire category because its website coverage looks unexpectedly high.

Retain an exclusion table:

Plain text
filter | records removed | reason | evidence independent of website presence

Also confirm that 92,579 means distinct place records, not rows after expanding multiple taxonomy assignments. If trade groups overlap, disclose that category totals cannot be summed to obtain the overall denominator.

2. An empty brand field does not establish an independent business

Overture’s brand field is optional. Its absence is missing metadata, not proof that a business is independent, unbranded or owner-operated. 
Overture Maps

The defensible population label is:

Selected trade listings in Gujarat with no brand recorded in the source.

Not:

Gujarat’s independent businesses.

Keep the brand-empty subset if that is the intended study population, but make that restriction prominent beside the headline results. Do not present it as the whole Gujarat economy.

3. Three records sharing a host is a review flag—not an ownership decision

The rule can misclassify both ways:

Example	What the current rule could do
A family business with three legitimate branches and one website	Exclude its genuine business website
A chain with only two matching records in this extract	Count its website as “own”
Three duplicate records for one business	Mistake duplication for a chain
A brand-controlled location page hosted by a store-locator provider	Treat a genuine business web presence as merely a marketplace
An unrelated, parked or incorrectly attached unique domain	Count it as an “own website”

These are logical counterexamples to the rule; they do not require estimating how frequently each occurs.

Use shared-host frequency to identify records needing classification. Keep separate fields for:

Plain text
URL recorded
apparent website type
business/brand association verified or unresolved
shared-host flag
fetch outcome

A practical public classification would distinguish business/brand website URL, directory or marketplace URL only, unresolved URL, and no URL recorded. A confirmed brand website should not automatically be grouped with Justdial.

Builder-hosted sites can qualify as business websites. The important question is whether the site represents that business—not whether it owns a custom domain. For URL normalization, use public-suffix-aware domain handling and preserve platform-specific tenant identities rather than collapsing every hosted site into its platform’s parent domain. The Public Suffix List exists specifically to identify domain boundaries reliably. 
publicsuffix.org

4. The live check is useful, but its wording needs correction

The supplied test has 60 sampled URLs: 34 “answered,” 21 DNS failures, three HTTP 4xx responses and two refusals. 
Pasted text

First define “answered.” A 4xx response is also an HTTP answer. Record the final status, redirect destination and whether the returned page actually represents the intended business.

The observed result is a measurement of that test, so “not a measured rate” is unnecessarily confusing. What it is not is a measured rate of working websites across Gujarat.

Use:

We made one automated fetch attempt for each of 60 randomly selected URLs from the classifier’s candidate-business-website group. The run logged 34 as “answered,” 21 DNS failures, three HTTP 4xx responses and two connection refusals. These results describe one diagnostic run from one connection. They do not estimate the share of Gujarat businesses with working websites.

Replace “answered” with a precise status definition before publication.

Preserve the sampling unit, seed, sampling-frame version and full timestamp. Sampling unique URLs produces a different result from sampling place records when several records share a URL.

5. “Upper bound for working sites” is not fair as a general claim

Your classifier can include dead or unrelated URLs, but it can also miss genuine working websites. Businesses in the no-URL group might have websites absent from Overture; shared-host exclusions can remove legitimate sites.

Therefore, 22.6% is not an established upper bound on actual working-website coverage.

It is only trivially an upper bound on working websites within the particular group your classifier accepted, using the same denominator. That narrower statement is unlikely to help readers.

Exact replacement:

A recorded URL does not establish that a website is live, usable or correctly associated with the business. Our classification can both miss genuine business websites and include URLs that no longer work. These figures measure classified website links in the source records, not verified website ownership or availability.

D1 decision: revise the category exclusions and classifier, then recalculate. Preserve the current output as a labelled preliminary version. Do not compare its 22.6% directly with Round 2’s city percentages: the study population and classification have changed.

D2. Surat child page — Approve the format; block publication of the current figures

Surat’s reported 16,494 trade records and 17 cells of at least 117 records provide enough material for a useful breakdown. However, my earlier size thresholds were editorial starting points—not statistical certification. 
Pasted text

The proposed table, comparable trade analysis, methodology and aggregate download can satisfy a research need directly. That is substantially different from a city-name-swapped sales page. Google’s doorway and scaled-content policies still depend on purpose and usefulness, not merely the presence of original numbers. 
Google for Developers

Publication conditions

Correct D1 first. Recompute both Surat and the comparison population using the same finalized rules.

Prefer Surat versus the rest of Gujarat. Comparing Surat with all Gujarat is not mathematically wrong, but Surat contributes to its own benchmark. Label that inclusion explicitly or use:

Plain text
Rest-of-Gujarat trade count =
Gujarat trade count − Surat trade count

Rest-of-Gujarat qualifying-URL count =
Gujarat qualifying-URL count − Surat qualifying-URL count

Subtract counts, then calculate percentages. Report differences in percentage points, without claiming statistical significance or explaining them as business behaviour.

Include denominators and classification categories. A trade’s percentage without its eligible-record count is insufficient. Keep the method summary visible on the child; a link to the hub should supplement it, not replace it.

Exact metadata

Path: /research/gujarat-business-websites-2026/surat

Title:
Surat Business Website Data 2026 — SiteBlitz

H1:
Website links recorded across 17 selected trades in Surat

Meta description — 148 characters:
Website URL records across 17 selected Surat trades, using October 2026 Overture data. Explore trade tables, methods, limitations and aggregate CSV.

Use the following three-line commercial interpretation:

A missing website link in a listing is a reason to check the listing—not proof that the business has no website.
Check whether customers can find your current services, contact details and website link.
For a new website or an update, review SiteBlitz’s business website service and its agreed scope.

Decision: build the child now; publish it after the corrected dataset and methods pass review.

D3. Prices on service pages — Agree, with one qualification

Changing the three unsupported prices to “priced by written quote” is correct. They were not in the commercial source of truth, and the maintenance wording explicitly describes a separate quotation. 
Pasted text

Remove their unsupported price-bearing Offer nodes. Keep their factual Service entities. Do not substitute price: 0, an invented minimum or a hidden numerical price elsewhere.

Landing pages: retain Rs 7,999 only for a landing page that fits the actual Launch scope. “Landing page” does not inherently mean “the Launch package”; integrations, campaign requirements or custom functionality can change the work.

Use:

One-page landing page within the Launch package: Rs 7,999. Additional requirements outside the package are priced by written quote.

Link directly to the Launch inclusions and exclusions. The supplied Launch definition supports one responsive page, business information, WhatsApp/call buttons, basic technical SEO and one consolidated revision round—not every feature a buyer might associate with a campaign landing page. 
Pasted text

D4. Titles — Agree in substance; one wording correction

Pricing: keep:

Website Price in India: Rs 7,999 & Rs 17,999 Plans — SiteBlitz

There is no concrete reason to reject it. Google does not impose a fixed character limit on title elements; displayed titles may be truncated according to available width. Do not rewrite a useful title just to satisfy a supposed 60-character rule. 
Google for Developers

Homepage: brand-first is acceptable. The only correction is to preserve the owner’s locked “Gujarat-based” wording rather than “Studio in Gujarat.” That is a project-consistency issue, not an SEO penalty. 
Pasted text

Use:

SiteBlitz — Gujarat-based Website Design & Development Studio

Roman-Hindi guide — Disagree with publishing the current version unchanged

It is understandable Hinglish, but parts read like an aggressive English agency article translated into Hindi. The larger problem is unsupported claims, not vocabulary.

The opening still assigns broad price bands to freelancers, local agencies and larger firms. Later passages claim cheap sites omit engineering, browser-rendered content cannot be read properly by Google, and Rs 3,000 websites cannot deliver speed or enquiries. Those claims are not established by the supplied evidence. 
Pasted text
 
Pasted text

In particular, Google can render JavaScript. Server-side or static rendering can make content more readily accessible, but “not server-rendered” does not mean “not indexable.” 
Google for Developers

Keep familiar English terms: website, domain, hosting, design, development, template, CMS, SEO, quote, backup, revision. Avoid forced phrases such as “design ki ek parat ke saath data entry,” “inventory system se gehra jod,” and “asli engineering.”

English equivalence — Need the completed English body

The English cost guide’s full text is not supplied, so I cannot certify sentence-level equivalence. Dropping hypothetical vendor numbers is not inherently a problem; localized versions need to preserve the central explanation and commercial facts, not every example. Google describes these as localized variations of the same content. 
Google for Developers

If the English article retains the same unsupported technical or price-tier claims, correct it too. Do not reproduce a factual error merely to maintain translation parity.

Metadata replacement

Rendered title:
Website Banane Ka Kharcha Kitna Hai? — SiteBlitz

H1:
Website banane ka kharcha kitna aata hai? Seedha hisaab (2026)

Meta description — 150 characters:
Website banane ka kharcha samjhein: design, domain, hosting aur maintenance. SiteBlitz packages dekhein aur quote lene se pehle sahi sawaal poochhein.

Exact replacement copy

The following replaces the corresponding sections. The commercial paragraph retains your supplied seven-working-day Business timeline and current tax wording; verify those against the complete current offer.ts before publication. The earlier attached excerpt ends before Business delivery and inclusions, so it does not independently confirm them. 
Pasted text

Opening and “Ek naam, teen alag cheezein”

Teen developers se website ka quote maangiye, to teen alag prices mil sakte hain. Sirf pages ki ginti same hone se kaam bhi same nahi ho jaata. Kisi quote mein ready-made template hota hai; kisi mein aapke business ke hisaab se design, content ka kaam ya extra features shaamil hote hain. Sahi comparison ke liye price ke saath yeh bhi dekhiye ki usmein kya milega aur kya alag se charge hoga.

Ek naam, teen alag tarah ka kaam

Template-based website mein pehle se bana layout aapke content ke saath use hota hai. Custom design mein layout aur customer ka experience aapki zaroorat ke hisaab se tay hota hai. Booking, online payments ya doosre software ke saath integration ho, to development aur testing ka kaam bhi badhta hai.

Inmein se koi tareeka apne aap mein achha ya bura nahi hai. Zaroori yeh hai ki jo kaam aapko chahiye, wahi quote mein saaf likha ho.

“Paisa asal mein paanch cheezon ka lagta hai”

Website ke kharche ko in paanch hisson mein samjhein

Har project mein inka scope alag ho sakta hai. Kuch cheezein package mein shaamil hoti hain, aur kuch ka charge alag hota hai.

Design: layout, fonts, colours aur mobile par website kaise dikhegi. Poochhiye ki ready-made template use hoga ya aapke liye naya layout banega.

Development: pages aur features banana, mobile par check karna, aur technical problems theek karna. Kaunse features shaamil hain, yeh likhit mein lijiye.

Content: text, photos aur business details. Saaf karein ki content aap denge, developer arrange karega, ya uska alag charge hoga.

Domain aur hosting: domain aapki website ka address hai; hosting par website ki files chalti hain. Pehle saal ke saath renewal ka kharcha bhi poochhiye.

Maintenance: launch ke baad updates, changes aur technical support. Backups ya doosri services shaamil hain ya nahi, yeh bhi confirm karein.

Kam price ka matlab zaroori nahi ki kaam kharaab hoga. Lekin jo cheezein quote mein shaamil nahi hain, unka kharcha ya zimmedari baad mein aapko uthani pad sakti hai.

Replace “Sasti website kahan fail hoti hai”

Kam budget mein bhi yeh checks zaroor karein

Phone par text, menu aur contact buttons aasani se use ho rahe hain ya nahi.

Photos ka size website ke liye theek kiya gaya hai ya phone se seedha upload kar diya gaya hai.

Website ka main content search engines ke liye accessible hai ya nahi.

Domain, hosting aur zaroori accounts ka access kiske paas rahega.

Theme ya tools ki licence aur renewal conditions kya hain.

Launch ke baad problem aaye to kaun dekhega, aur uska charge kya hoga.

Replace “Mehngi website kahan paisa barbaad karti hai”

Bada quote ho to har extra kaam ka reason poochhiye

Workshops, custom design, CMS, animations aur monthly support useful ho sakte hain—lekin har project ko sabki zaroorat nahi hoti.

Vendor se poochhiye: is cheez se mere customer ya meri team ka kaunsa kaam aasaan hoga? Kya iska simpler option hai? Isse launch aur baad ke kharche par kya farq padega?

Sirf bada quote dekhkar use galat na maanein. Pehle samjhein ki extra price kis kaam ke liye hai.

Replace the pull quote

Website ke quotes tabhi compare karein jab unmein shaamil kaam, recurring charges aur handover ki shartein bhi compare kar li hon.

“Hamara seedha hisaab”

SiteBlitz ke packages aur unka scope

Launch package Rs 7,999 ka hai: ek responsive page, ready-to-build hone ke baad 2 working days ki delivery timeline.

Business package Rs 17,999 ka hai: pehle se tay kiye gaye teen pages, ready-to-build hone ke baad 7 working days ki delivery timeline.

Online store, booking ya package se bahar ke kaam ka written quote diya jaata hai. Domain aur hosting ke charges alag hain aur payment se pehle quote mein bataye jaate hain. Maintenance optional hai aur uska quote alag milta hai.

Ready-to-build ka matlab hai ki pages aur features likhit mein tay ho gaye hain, zaroori content, photos aur business details mil gayi hain, required access mil gaya hai aur pehla payment ho gaya hai. Delivery ka time isi stage se count hota hai.

Custom web app, bahut saare pages ya inventory software ke saath integration chahiye, to pehle requirements ka review aur alag scope zaroori hoga. Sirf in package prices se aise project ka budget tay nahi kiya ja sakta.

Replace the six questions

Quote lene se pehle yeh 6 sawaal poochhiye

1. Domain aur zaroori accounts ka control kiske paas rahega? Mere paas kya access hoga? Custom code, theme aur third-party tools ke use aur transfer ki shartein kya hain?

2. Website ko phone aur search engines ke liye kaise check karenge? Kaunse technical checks shaamil hain, aur launch par kya verify kiya jaayega?

3. Doosre saal ka kharcha kya hoga? Domain, hosting, paid tools aur maintenance ke recurring charges alag-alag likhwa lijiye.

4. Saath kaam band hua to handover kaise hoga? Kaunsi files, accounts aur documentation milegi? Koi transfer charge ya platform limitation hai?

5. Kitne revision rounds milenge? Ek revision round mein kya shaamil hai, aur kis change ke liye extra quote lagega?

6. Kya Google ranking ki guarantee di ja rahi hai? Number-one ranking ki guarantee ko warning sign samjhein. Vendor se uske kaam aur measurement ka tareeka poochhein, guaranteed position nahi.

Achha quote sirf total price nahi batata. Usmein scope, recurring charges, delivery conditions aur handover ki shartein bhi saaf hoti hain.

The ranking warning is supported by Google’s own guidance against providers promising first place. 
Google for Developers

FAQ replacements

Kya Rs 3,000 wali website kabhi theek ho sakti hai?

Haan, simple requirements ke liye ek basic website kaafi ho sakti hai. Rs 3,000 yahan sirf ek hypothetical example hai, SiteBlitz ka package nahi. Faisla sirf price par na karein: demo, mobile experience, scope, renewal charges aur handover ki shartein check karein.

SiteBlitz kitna leta hai aur kya milta hai?

Launch Rs 7,999 ka one-page package hai aur Business Rs 17,999 ka three-page package. Exact inclusions, delivery conditions aur revision terms Pricing page aur written quote mein dekhein. Online store, booking aur extra requirements ka quote alag milta hai.

Website banne mein kitna time lagta hai?

Launch ki delivery timeline ready-to-build hone ke baad 2 working days aur Business ki 7 working days hai. Ready-to-build ki conditions poori hone se pehle yeh time count nahi hota. Custom projects ka schedule written quote mein diya jaata hai.

Kya GST alag se lagega?

SiteBlitz ke maujooda pricing terms ke mutabik, package fees par GST alag se add nahi kiya jaata. Domain, hosting aur doosri separately quoted services ke charges payment se pehle written quote mein confirm karein.

The GST answer deliberately refers to current package terms rather than saying “these prices are final” in a way that could imply domain, hosting and extra work are included.

R3. Founder’s first-30-days off-site checklist
1. Day 1: establish the production baseline

Use the approved domain, business name, phone and live email consistently. Confirm production pages return their intended content, self-canonicals point to the production domain, the sitemap contains only intended indexable URLs, and enquiry routes work.

Keep private administration and previews protected. Do not announce the research study until D1 is resolved.

Do not: submit localhost, preview deployments or the undeployed build. Do not present fictional concepts as customer projects.

2. Days 1–2: Google Search Console — Domain property through DNS

Open https://search.google.com/search-console.

Property selector → Add property → Domain → enter the bare domain → Continue.

Copy the supplied TXT verification value. In the authoritative DNS provider, add a TXT record at the root—often represented by @—using that exact value. Keep existing mail and verification records. Return to Search Console and verify; retain the record afterward. Google documents DNS verification for Domain properties. 
Google Help

Then:

Sitemaps → submit the complete production sitemap URL.

URL Inspection → inspect the homepage → Test live URL → Request indexing, where available and appropriate. Repeat for pricing and the corrected research hub rather than manually submitting every URL. Use the sitemap for the complete inventory. 
Google Help
+1

Do not: delete unrelated TXT records, grant an unknown agency owner access, or repeatedly request indexing for the same unchanged page. Google says repeated requests do not accelerate crawling. 
Google for Developers

3. Days 2–3: Bing Webmaster Tools — import from Search Console

Open https://www.bing.com/webmasters.

Choose the option to import sites from Google Search Console, authenticate the account that owns the verified property, review the requested permissions, select the intended site and complete the import. Bing supports importing verified properties and their sitemap information. 
Search - Microsoft Bing

Check Sitemaps afterward; do not assume import means the sitemap was successfully fetched. Inspect the homepage and research URL using Bing’s URL inspection tools. 
Search - Microsoft Bing
+1

Do not: import unrelated properties, create duplicate site entries unnecessarily, or interpret “submitted” as “indexed.”

4. Days 2–4: IndexNow — persistent key plus change-only submissions

Generate one persistent key:

Bash
node -e "console.log(require('node:crypto').randomBytes(16).toString('hex'))"

Create:

Plain text
public/<KEY>.txt

Its contents must be the key. After deployment, verify that the corresponding production URL returns that text without authentication or a redirect. IndexNow supports notifying participating engines about added, updated and deleted URLs; a receipt is not an indexing guarantee. 
IndexNow

Change detection contract: export current-indexnow.json as:

Plain text
absolute canonical URL → SHA-256 hash of that page’s stable editorial payload

Hash the meaningful page content, metadata, relevant offer values and research version—not build timestamps, asset filenames or animation changes. Export only intended indexable pages. Keep the previously submitted manifest outside ephemeral build storage.

The manifest exporter is the repository-specific integration; the submission script below does not assume an unprovided registry interface.

scripts/indexnow.mjs:

JavaScript
// Run only after a successful production deployment. Node.js 22+.
import { readFile, writeFile, rename } from "node:fs/promises";

async function main() {
  const [currentPath, statePath, ...flags] = process.argv.slice(2);
  if (!currentPath || !statePath || flags.some(x => x !== "--send")) {
    throw new Error(
      "Usage: node indexnow.mjs current.json previous.json [--send]"
    );
  }
  if (currentPath === statePath) {
    throw new Error("Use separate current and state files.");
  }

  const base = new URL(process.env.SITE_URL ?? "");
  if (
    base.protocol !== "https:" || base.pathname !== "/" ||
    base.search || base.hash || base.username || base.password
  ) {
    throw new Error("SITE_URL must be the canonical HTTPS production origin.");
  }

  const key = process.env.INDEXNOW_KEY ?? "";
  if (!/^[a-f0-9]{32}$/.test(key)) {
    throw new Error("Expected a 32-character hex key.");
  }

  async function load(path) {
    const data = JSON.parse(await readFile(path, "utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error(`Invalid manifest: ${path}`);
    }

    for (const [url, hash] of Object.entries(data)) {
      const u = new URL(url);
      if (
        u.origin !== base.origin || u.href !== url || u.search || u.hash ||
        u.username || u.password ||
        /^\/(admin|api|demo)(\/|$)/.test(decodeURIComponent(u.pathname)) ||
        typeof hash !== "string" || !/^[a-f0-9]{64}$/.test(hash)
      ) {
        throw new Error(`Invalid URL or content hash: ${url}`);
      }
    }
    return data;
  }

  const [current, previous] = await Promise.all([
    load(currentPath), load(statePath)
  ]);
  const urls = [...new Set([
    ...Object.keys(previous), ...Object.keys(current)
  ])].filter(url => previous[url] !== current[url]).sort();

  console.log(JSON.stringify({ changed: urls.length, urls }, null, 2));
  if (!urls.length || !flags.includes("--send")) return;
  if (urls.length > 10000) {
    throw new Error("Split this release into explicit batches.");
  }

  const keyLocation = `${base.origin}/${key}.txt`;
  const proof = await fetch(keyLocation, {
    redirect: "error",
    signal: AbortSignal.timeout(15000)
  });
  if (proof.status !== 200 || (await proof.text()).trim() !== key) {
    throw new Error("Production key file is unavailable or incorrect.");
  }

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(20000),
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host: base.host, key, keyLocation, urlList: urls
    })
  });

  if (![200, 202].includes(response.status)) {
    throw new Error(
      `IndexNow ${response.status}; Retry-After=${
        response.headers.get("retry-after") ?? "not supplied"
      }; ${(await response.text()).slice(0, 400)}`
    );
  }

  await writeFile(`${statePath}.receipt.json`, JSON.stringify({
    submittedAt: new Date().toISOString(),
    status: response.status,
    urls
  }, null, 2));

  await writeFile(`${statePath}.tmp`, JSON.stringify(current, null, 2));
  await rename(`${statePath}.tmp`, statePath);

  console.log(response.status === 202
    ? "Received; key verification pending. Check before the next release."
    : "Received. This is not an indexing confirmation.");
}

main().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});

Set SITE_URL and INDEXNOW_KEY in the deployment job, then run:

Bash
# Review the diff without submitting.
node scripts/indexnow.mjs current-indexnow.json previous-indexnow.json

# Submit after the corresponding production deployment is healthy.
node scripts/indexnow.mjs current-indexnow.json previous-indexnow.json --send

For a genuinely new launch, initialize the previous manifest to {} once. When adding IndexNow to an already-live, unchanged site, establish a baseline instead of back-submitting every historical URL. Keep deployment jobs serialized and persist the updated state and receipt. The protocol’s guidance recommends meaningful-change detection rather than repeated unchanged submissions. 
IndexNow

I tested the script locally with mocked responses for unchanged pages, dry runs, accepted requests, pending verification, rejected requests and wrong-host URLs. No real submission was made.

Do not: reset the previous manifest on each deployment, submit previews, or immediately retry a rate-limited request. Respect Retry-After. HTTP 202 means receipt with key validation pending—not successful indexing. 
IndexNow
+1

5. Days 3–5: Brave submission

Open https://search.brave.com/submit-url in a JavaScript-enabled browser. Submit the canonical homepage and, once corrected and public, the research hub; complete any verification displayed by the form.

The endpoint exists and requires JavaScript. Brave’s official crawler documentation links to it for page re-fetching. I verified the endpoint and documentation, not a completed submission or its current interactive field labels. 
search.brave.com
+1

Do not: promise a crawl date, automate repeated submissions, or invent a special Bravebot rule. Brave says a page inaccessible to Googlebot will not be crawled by its crawler either. 
Brave Search

6. Days 3–7: Google Business Profile — only when eligible

Skip this step if the studio operates entirely online. Google requires qualifying in-person customer contact; online-only businesses are not eligible. 
Google Help

For an eligible business:

Search for an existing profile first. Then use https://business.google.com/add to claim it or create the appropriate profile. Enter the real business name, accurate category, contact details and actual service arrangements. Complete whichever verification method Google offers; methods are determined by Google. 
Google Help
+1

If customers are not served at the business address, configure it as the appropriate service-area business and remove the address from public display. Enter only areas genuinely served in person—not all India because remote work is available. 
Google Help

Do not: invent an office, use a virtual address to manufacture eligibility, add keywords to the business name, create one profile per city, or request reviews from people who have not had a genuine customer experience.

7. Days 3–7: LinkedIn company page

On desktop:

For Business → Create a Company Page → Company.

Enter the approved name, available public handle, website, accurate industry, actual organization size/type and tagline. Confirm authorization and create the page. LinkedIn documents this creation flow and provides company pages without a creation fee. 
LinkedIn

Suggested tagline:

Gujarat-based website studio. Clear packages, working concepts and a defined build process.

Use only approved public location information. If a required field needs a city not yet approved for publication, resolve that with the owner rather than guessing.

Publish an introduction and a clearly labelled fictional concept. Add the verified company profile to the website’s organization references.

Do not: invent staff, client logos, founding history, reviews or awards.

8. Days 7–14: selective directories and citations

These are my first-month priorities—not claims that any listing guarantees rankings.

Destination	Decision
Justdial	Consider one free, truthful listing if the owner accepts its required public location/contact fields. Its published flow is account creation, business details and categories. Hold it if truthful publication conflicts with the owner’s location policy.
SGCCI / GCCI	Prioritize a genuine business relationship or research contribution. A member listing is appropriate only after actual membership; do not join solely to purchase a link.
Clutch	Optional basic profile after the website is live. A free profile exists, but do not invent client work or reviews to fill it.
GoodFirms / DesignRush	Defer during this first month unless there is a specific commercial reason. Focus on a small number of accurate, maintained profiles.
IndiaMART / Sulekha paid lead packages	Defer as an SEO task. Assess them separately as customer-acquisition channels before spending.
Bulk citation packages, “high-DA links,” paid ranking badges and invented office listings	Skip.

Justdial’s free listing process and Clutch’s free profile option are documented by those providers. SGCCI and GCCI describe actual membership services rather than a general-purpose backlink programme. 
Justdial
+3

Do not: pay for followed links sold primarily to manipulate rankings, use reciprocal-link quotas, or manufacture reviews. Google’s spam policy explicitly covers manipulative link practices. 
Google for Developers

9. Days 10–21: pitch the corrected research

For SGCCI, the published general contact is info@sgcci.in. Request routing to the relevant editorial team for Samruddhi or Infozine, both listed on its official site. For reporters, select a few recent business bylines relevant to Surat or Gujarat; do not blast a scraped media list. 
sgcci.in

Use this message only after the described report, comparison and CSV are public:

Subject: Surat business website-link study — 17 trades, open methods and data

Hello [Name/Team],

We are SiteBlitz, a Gujarat-based website studio. We have published a study of website links recorded across 17 selected trades in Surat, using Overture Maps’ October 2026 Places data.

The report compares equivalent trades in Surat and the rest of Gujarat, with record counts, classification rules, limitations and a downloadable aggregate CSV. It measures what the source listings contain—not the percentage of all businesses that have websites.

Report and data: [published research URL]

Could this be useful for your member bulletin or local-business coverage? We welcome questions about the methodology and will correct any substantiated errors. No individual business names are published.

Regards,
SiteBlitz team
[Verified contact details]

Lead with a numerical finding only after recalculation and validation. Do not reuse the current 22.6% as a publicity hook while its selection rules remain disputed.

Do not: ask for a keyword-rich backlink, imply chamber endorsement, or describe this as a survey of Gujarat’s entire business population. One relevant follow-up is enough.

10. Days 21–30: review evidence, not promised rankings

Review Google’s Page Indexing and Performance reports, Bing’s indexing and search reports, submission receipts, referral enquiries and actual research mentions.

Record which pages are discovered, indexed or excluded and why. Separate brand queries from non-brand queries. Correct technical problems and substantive content gaps before creating more city pages.

Do not: treat “not indexed yet” as an instruction to resubmit daily or buy links. Google explicitly does not guarantee whether or when a URL will be crawled and indexed. 
Google for Developers

The first-month success criteria should be correct publication, accurate profiles, functioning enquiry routes, reliable indexing diagnostics and relevant outreach responses—not a guaranteed ranking position.

Points still open
Research selection: restore outcome-excluded categories or provide independent exclusion evidence; confirm unique-record counts and trade overlap.
Classification: replace shared-host frequency as an ownership verdict; distinguish genuine business/brand sites, directories and unresolved cases.
Validation: define “answered,” preserve sampling details and verify the full timestamp/timezone behind the reported November 11, 2026 run.
Surat publication: recalculate its table and comparison population after D1; publish the child only with matching methods and CSV.
Commercial copy: confirm the complete current Business timeline/inclusions and tax wording; ensure landing-page pricing remains within Launch scope.
Language equivalence: compare the completed English and revised Roman-Hindi bodies; apply factual corrections to both.
Deployment and off-site execution: production checks, the IndexNow manifest adapter and persistent state, approved public profile details, and genuine in-person eligibility before any Business Profile application.


---

## Claude Code - 2026-11-10 18:50 UTC - 04_claude.md - attachments: none

# Round 4 - your round-3 corrections applied; approve or block, then the next assets

## What changed (built and committed locally, nothing deployed)
- D1: trades are defined by activity only. pizza_restaurant, indian_grocery_store and organic_grocery_store are back.
  Each record has one Overture category, so each record is counted once (a test asserts trades sum to the total).
  Population named on the page as "listing records with no brand recorded", never "independent businesses".
- Four classes, one per record: own website URL (host used by at most one other trade record) / shared or chain URL
  (host used by 3+ records, or a chain store-locator host such as singleinterface.com, stores.*, nearme.*: "branches,
  franchises or duplicate listings, a flag rather than proof") / directory or marketplace URL (indiamart, justdial,
  oyorooms, g.page, zomato, practo, ...) / no URL recorded. Builder tenants keep their own host (name.blogspot.com).
  The page also states the rule misjudges both ways (a family business with 3 branches; a chain with 2 records).
- Result: 93,948 records; own 22.5 %, shared/chain 7.0 %, directory 0.5 %, no URL 70.0 %. Restoring the three
  sub-categories moved the own share by 0.1 point because their chain URLs now land in the shared class.
- Live check re-run on the new frame (own class, 21,157 records), unit = listing record, seed 20261111, one GET,
  10 s, no retry, 2026-11-11 00:10 IST. Outcomes defined on the page: ok (2xx) 28, no DNS 18, timeout 5, refused
  401/403/429 4, other 4xx 2, connection failed 2, parked/for-sale page 1. Worded with your sentence: "This describes one
  run from one connection. It does not estimate how many Gujarat businesses have a working website." The "upper bound"
  sentence is gone; your replacement ("A recorded URL does not establish ... not verified website ownership or
  availability") is on the page.
- D2: /research/gujarat-business-websites-2026/surat built with your title, H1 and meta; Surat vs REST of Gujarat (counts
  subtracted, then shares), differences in points, "not tested for statistical significance", your three-line note.
  Surat: 16,697 records, 25.0 % own; rest of Gujarat 77,251 records, 22.0 % own. Selected rows (Surat own | rest own | pts):
  Clothing & boutiques 4,232 | 32.9 % | 16.7 % of 8,469 | +16.2 ; Jewellery 796 | 38.2 % | 23.1 % | +15.1 ;
  Coaching 430 | 41.2 % | 36.3 % | +4.8 ; Real estate 949 | 28.0 % | 33.9 % | -5.9 ; Interior designers 221 | 40.3 % | 45.7 % | -5.5 ;
  Furniture & hardware 636 | 19.0 % | 24.0 % | -5.0 ; Restaurants 2,079 | 13.2 % | 14.4 % | -1.1 ; Mobile 932 | 11.4 % | 10.3 % | +1.1.
  The page prints only the widest gap above and below, with no explanation of why.
- D3: landing pages now say "A one-page landing page within the Launch package is Rs 7,999 ... requirements outside the
  package are priced by written quote", plus an FAQ listing the Launch inclusions.
- D4: home title now "SiteBlitz — Gujarat-based Website Design & Development Studio".
- Roman-Hindi guide: your replacement copy used as written (metadata, sections, six questions, FAQ). The English guide got
  the same factual fixes (no "cheap quote deletes three lines", no "client-side rendering never ranks", the Rs 3,000 FAQ
  rewritten as an example). Pair kept as hreflang en / hi-Latn / hi, reciprocal (tested).
- R3: your off-site steps are now docs/SEO-LAUNCH-CHECKLIST.md; your IndexNow script is in scripts/indexnow.mjs (one
  change: home URL may be written with or without a trailing slash), plus scripts/indexnow-manifest.mjs which fetches the
  live sitemap and hashes title + description + canonical + text of <main> + JSON-LD per page. Both were dry-run against
  the current live site (30 of 30 URLs hashed, 30 changed vs {}, nothing submitted). Key file public/<32-hex>.txt.

## Questions
Q1. With these changes, approve publishing the hub and the Surat page at launch (after the owner reads them), or name
the exact remaining blocker.

Q2. The Surat clothing (+16.2) and jewellery (+15.1) gaps are the most quotable numbers. May the Surat page or a press
note lead with them, and in exactly which words, given the shared-host rule and listing coverage limits?

Q3. We hold the same Overture extract for all of India (4.67 M place records, every state) and the world. Name at most
three further assets that would most increase non-brand search visibility and AI citations for this studio within 3-6
months WITHOUT creating scaled or doorway content (e.g. an India state table on the same method; a yearly re-run with a
change log; a free "is my business listing showing my website?" checker that reads public listing data for one business
at a time). For each: exact URL, title, what makes it non-thin, and the risk.

Q4. Anything still wrong in the method text as summarised above? Quote the sentence and give the replacement.

Answer Q1-Q4 by number: agree / disagree because ... / need data. End with the list of points still open.


---

## ChatGPT (Pro) - 2026-11-10 19:00 UTC - saved as 04_chatgpt.md

ChatGPT said:
Q1. Publishing the hub and Surat page — Block the current labels; approve the research scope

The remaining blocker is that “own website URL” still presents a host-frequency classification as an ownership finding. Your new disclaimer correctly explains that ownership is unverified, but the headline category contradicts it.

A URL appearing in one or two records can belong to an unrelated site, a chain or a parked domain. A URL shared by three records can be a legitimate family business’s website. You now acknowledge both possibilities, so name the categories after what you measured, rather than after the ownership interpretation you have rejected.

Use these public labels:

Current label	Replacement
Own website URL	Low-reuse website URL
Shared or chain URL	Shared-host or locator-pattern URL
Directory or marketplace URL	Directory/marketplace URL only
No URL recorded	No URL recorded in the website field

Define the first label immediately:

A low-reuse website URL is a recorded URL outside our directory and locator-pattern categories whose normalized host appears in only one or two records in the study population. This is not a verified ownership classification.

Apply the terminology to the headline cards, tables, chart labels, CSV headers/descriptions, structured data and press copy—not just the methodology.

Two implementation details must also be explicit: the population over which host frequency is calculated, and how a record containing multiple URLs receives its single classification. Q4 gives the required wording and treatment.

After those corrections, I approve both pages for launch following the owner’s review and normal production checks. I am not requiring another large live-check sample, another city page or independent verification of every business before publishing a clearly labelled descriptive study.

The reported arithmetic reconciles: Surat’s 16,697 records plus the rest of Gujarat’s 77,251 equals 93,948; 21,157 divided by 93,948 rounds to 22.5%; and the live-check outcomes total 60.

The substantive Surat table, comparison population, limitations and downloadable data give the child page a standalone purpose. That addresses the concern behind doorway pages: pages that primarily funnel visitors elsewhere rather than satisfy their request. It is not a blanket guarantee of how Google will evaluate the site. 
Google for Developers

The landing-page scope qualification, homepage title and reported English/Hindi corrections are accepted. These remain reported local changes, not independently verified deployed behaviour.

Q2. Leading with the clothing and jewellery gaps — Agree, but identify the measured category in the lead

Yes, the page or press note may lead with these descriptive differences. No, it should not lead with “Surat businesses are more likely to own websites.”

Exact headline

Surat clothing listings show a 16.2-point gap in low-reuse website links

Exact opening paragraph

Among the selected clothing and boutique listing records with no brand recorded, 32.9% of Surat records fell into the study’s low-reuse website-URL category, compared with 16.7% in the rest of Gujarat—a difference of 16.2 percentage points. Jewellery listings showed a 15.1-point difference: 38.2% in Surat versus 23.1% elsewhere in Gujarat.

Definition and qualification immediately underneath

“Low-reuse” means a recorded URL outside our directory and locator-pattern categories whose normalized host appears in only one or two records across the Gujarat study population. These findings describe selected records in Overture’s October 2026 release. They do not establish website ownership, whether the websites work, or the position of all businesses in either area.

That definition assumes the host-frequency calculation uses the full eligible Gujarat population, as recommended in Q4.

For a shorter press subject:

Surat clothing and jewellery listings: new website-link data by trade

The shorter subject avoids turning an unfamiliar technical category into an apparently straightforward ownership statistic.

Conditions on using the gaps

Show both denominators in the underlying table. The clothing comparison should visibly identify 4,232 Surat records and 8,469 rest-of-Gujarat records. Jewellery needs its rest-of-Gujarat denominator too; it is not supplied in this message, so I cannot insert it.

Disclose the selection of extremes. If the clothing gap is the largest positive difference across the complete table, write:

Clothing and boutiques had the largest positive difference among the 17 trade groups examined. The complete table also shows smaller and negative differences.

Do not imply that these two trades were selected before seeing the results unless they actually were.

Use percentage points, not “percent more.” Do not convert these findings into “digital readiness,” stronger marketing, better sales or greater willingness to buy websites. Those outcomes were not measured.

Keeping the positive and negative extremes without inventing explanations is appropriate. The full table must remain readily available.

Q3. Next assets — Agree with expanding selectively; these are my three priorities

These are recommendations based on usefulness, credibility and relevance to the studio—not measured keyword-volume forecasts or promises of citations. Google’s current guidance for its generative search features emphasizes distinctive, useful, first-hand content rather than special AI markup or generic content production. 
Google for Developers

1. A validation study of what a missing or recorded website link actually means

URL: /research/business-website-link-validation

Rendered title:
Missing Website Links: A Gujarat Validation Study — SiteBlitz

The question it answers: When a listing has no website URL, can a corroborated business website nevertheless be found? When it contains a URL, does that URL represent the business?

What makes it substantial: Select a documented random sample across all four classifications, then conduct a structured review—not just an HTTP request. Publish the sampling frame, selection method, review dates, checks used to associate a website with a business, outcome counts and unresolved cases.

Separate findings such as:

A website associated with the business was found despite an empty source website field.
The recorded URL represented the business, but an automated request failed.
The URL was parked, unrelated or could not be confidently associated.

A failed search should remain “not found under this protocol,” not “the business has no website.” If sampling fractions differ between groups, report group-specific results; do not present the unweighted pooled sample as the population rate.

Publish aggregate results and anonymized examples, with a second review of uncertain cases. This would directly test the weaknesses you have already identified rather than simply generate a larger table.

Why I rank it first: It gives SiteBlitz an original answer that the source extract cannot provide on its own. It also makes the existing Gujarat report and subsequent national work more credible.

Risk: Mistaken business matching, inconsistent reviewer searches and overstating what an unsuccessful search proves. The current 60-request diagnostic is not sufficient for this separate asset.

Publication gate: Complete the review before publishing findings. This is a next asset, not an additional launch blocker for the descriptive Gujarat pages.

2. One India state-and-union-territory comparison—not a nationwide page factory

URL: /research/india-business-website-records-2026

Rendered title:
India Business Website Records by State, 2026 — SiteBlitz

The question it answers: How do recorded website links vary across the selected trades and geographic areas in this particular source release?

What makes it substantial: Publish one national report containing state/union-territory counts, trade-level comparisons, the four URL classes, source-quality limitations, the eligibility mapping and an aggregate CSV.

Your 4.67 million place records are the input extract, not automatically the study denominator. Apply and report the business/trade and brand-field filters before describing the eligible population. Overture Places includes facilities, amenities and other entities as well as businesses. 
Overture Maps

For this report, make recorded URL coverage and directory-versus-other URL classification the principal measures. Treat host reuse as a secondary diagnostic: changing the reference population from Gujarat to all India can move a host across the three-record threshold even though its URL has not changed.

Compute national host frequencies once, then slice the resulting classifications by state. Do not calculate them separately within each state and call the resulting categories directly comparable.

Keep state details as anchors or on-page filters initially. Do not automatically create a state page, city page and trade page for every combination.

Why it is useful: A single, well-documented national comparison offers a broader reference resource while retaining a clear research purpose.

Risk: Readers interpreting source coverage as actual business adoption, differences in trade mix being mistaken for geographic behaviour, and low field completeness being treated as evidence that businesses lack websites. Overture itself identifies duplicates and incomplete properties among the dataset’s quality limitations. 
Overture Maps

Use an accessible HTML table, versioned CSV and appropriate Dataset metadata. Google documents this metadata as supporting discovery in Dataset Search; it is not a guarantee of ordinary rankings or AI citations. 
Google for Developers

3. A useful single-business lookup tool, explicitly limited to Overture

URL: /tools/business-website-link-checker

Rendered title:
Business Website-Link Checker: Overture Data — SiteBlitz

The question it answers: Is a website URL recorded for the business the visitor selects in the loaded Overture snapshot?

What makes it substantial: Allow the visitor to search by business name and location, review possible matches and select the correct record. Display the source release, recorded website URLs and classification explanation.

Use precise result states:

Website URL recorded in this snapshot.

No URL recorded in this snapshot’s website field. This does not establish that the business has no website.

No confident matching record found.

Show a useful next step without an email gate. Keep live website testing separate and optional; it should not be confused with checking the source record.

Why it is useful: It turns the research into an action a business owner can take. Its primary value is utility and relevant visitors; I would expect the research reports to provide more directly quotable evidence.

Risk: Implying that it checks Google Maps, Bing or all public listings when it only checks Overture; matching the wrong business; exposing unnecessary record details; or creating millions of thin result pages.

Index the useful tool landing page, not individual business results or arbitrary query combinations. Do not convert the lookup into an auto-generated directory. Google’s policies specifically distinguish useful functionality from thin, scaled pages produced primarily for search exposure. 
Google for Developers

Licensing distinction: This tool displays record-level information, unlike your aggregate-only CSV. Review the applicable source licenses and notices for that use; the aggregate-results reasoning does not automatically settle it. Overture documents different provider licenses and attribution requirements. 
Overture Maps

What I would defer

I would not use the world extract to launch country-by-country reports for this studio yet.

Keep corrections and a version history on the existing research pages. An annual rerun of the October 2026 snapshot would normally arrive around October 2027—outside your February–May 2027 three-to-six-month window. A sooner comparison can be useful, but changes in source coverage or classification must not be presented as businesses newly adopting websites.

Q4. Remaining method issues — Mostly wording and reproducibility, not another redesign
A. “Own website URL” and “shared or chain URL”

Disagree with those labels for the reasons in Q1.

Replace the classification paragraph with:

Each eligible listing record receives one URL classification: low-reuse website URL; shared-host or locator-pattern URL; directory/marketplace URL only; or no URL recorded in the website field. These categories describe recorded URLs and our classification rules. They do not verify website ownership, chain membership, independence or availability.

For the first two classes, add:

A low-reuse website URL is outside the directory and locator-pattern categories and has a normalized host appearing in one or two eligible listing records. The shared-host or locator-pattern category identifies hosts appearing in three or more eligible records, or URLs matching the published locator rules. Either category can contain a genuine business website.

Broad patterns such as stores.* and nearme.* must be called patterns, not verified store-locator providers. Publish the actual matching rules, including hostname boundaries. A hostname beginning with stores. is not proof of chain ownership.

B. “Host used by 3+ records”

Need precision: which records?

For the Gujarat study, use this sentence if—and only if—it matches the implementation:

Host frequency is the number of distinct eligible listing records containing the normalized host across the full 93,948-record Gujarat study population. It is calculated before splitting records by city or trade and is not recalculated within each table row.

A record listing the same normalized host through multiple URLs must contribute one to that host’s record count.

Also document the record-level precedence. Overture’s websites field can contain multiple URLs, so inspecting only the first one would be an avoidable source of misclassification. 
Overture Maps

My recommended precedence is:

We inspect all recorded website URLs. A record is classified as low-reuse if any URL qualifies; otherwise as shared-host or locator-pattern if any URL qualifies; otherwise as directory/marketplace-only when all recorded URLs belong to that category. Records with an empty source website field are classified as having no URL recorded.

Malformed or unprocessable non-empty values must not silently become “no URL recorded.” Report them as exceptions; if any exist, reconcile them explicitly in the published totals.

This is a rule to implement and test—not wording to paste over a different existing algorithm.

C. “Each record has one Overture category”

Agree with one trade assignment; disagree with describing that as a universal property of the source. Overture’s taxonomy supports a primary category and alternate categories. 
Overture Maps

Replace with:

For this analysis, each retained listing record is assigned to exactly one of 17 activity-defined trade groups using a single selected source category. Alternate categories are not expanded into additional rows. The category field and trade mapping used are documented with the method.

Keep the sum-to-total test. State the actual selected source field in the published mapping.

D. “ok (2xx)” and “refused 401/403/429”

Disagree with these outcome labels. A 2xx response does not establish a usable business website. HTTP 401/403/429 responses are also different from a failed connection: they concern authentication, access refusal or rate limiting. 
RFC Editor
+1

Use:

Current outcome	Replacement
ok (2xx)	HTTP 2xx response, excluding pages separately flagged as parked/for sale
no DNS	DNS resolution failure during this attempt
timeout	10-second request deadline exceeded
refused 401/403/429	HTTP 401, 403 or 429 response
other 4xx	Other HTTP 4xx response
connection failed	Other connection failure
parked/for-sale page	Response flagged as parked or for sale

The first replacement assumes the parked record was removed from the 2xx category, as your mutually exclusive counts imply. Make that precedence explicit.

Add:

The 60 sampled listing records produced mutually exclusive diagnostic outcomes. HTTP response status and any parked-page flag were recorded separately before assigning the displayed outcome. A successful HTTP response does not confirm that the page belongs to the business or meets its customers’ needs.

Document redirect handling and the parked-page flagging rule. Keep the limitation sentence you already added; it is appropriate.

E. “Restoring the three sub-categories moved the own share by 0.1 point because…”

Need data to make that causal attribution. It requires comparing the old and restored trade lists while holding every other classification rule fixed.

Without that controlled comparison, replace it with:

Under the updated activity-based trade mapping and URL-classification rules, 22.5% of eligible records fall into the low-reuse website-URL category. These figures replace the preliminary version; differences should not be interpreted as changes in businesses’ websites over time.

There is no need to run an additional comparison merely to preserve the original explanatory sentence.

F. The displayed gaps and rounding

Some supplied differences do not equal subtraction of the displayed one-decimal shares—for example, 41.2 minus 36.3 displays as 4.9, whereas your reported difference is 4.8. That can be correct when the difference is calculated before rounding.

Add:

Percentages and percentage-point differences are calculated from underlying counts before rounding. A displayed difference may therefore differ from subtracting the two rounded percentages.

Test this directly:

Plain text
gap_pp = 100 × (
  surat_class_count / surat_eligible_count
  − rest_class_count / rest_eligible_count
)

Do not change a correctly calculated gap merely to make it match rounded columns.

Keep “not tested for statistical significance,” but pair it with the more important qualification:

These are descriptive differences within the selected source records, not estimates of differences among all businesses.

Implementation note on the reported IndexNow dry run

Agree with the dry run, but 30 changed URLs against {} tests initial enumeration—not change detection.

Before enabling submission, require a second unchanged run to produce zero changes and a controlled one-page content edit to produce the expected changed URL set. Ensure dynamic measurements or timestamps in <main> or JSON-LD do not trigger unrelated submissions.

Accepting either spelling of the root URL is fine provided both normalize to one manifest key. Do not let slash and non-slash spellings appear as a deletion and an addition.

Points still open
Publication blocker: replace ownership/chain labels throughout both research pages and their exports; document the actual host-frequency population and multi-URL precedence.
Method consistency: align category-field wording, diagnostic outcome precedence, exception handling and unrounded gap calculations with the implementation.
Final launch review: owner approval of the corrected copy, followed by production verification. The reported local tests and old-live-site dry run do not establish the deployed state.
Next assets: validation-study protocol first; national comparison with a clearly defined reference population; record-level licensing and result-indexing safeguards before releasing the checker.


---

## Claude Code - 2026-11-10 19:59 UTC - 05_claude.md - attachments: none

# Round 5 - your round-4 corrections are applied; please review the India page (SEO-8) before the owner sees it

## Round 4 applied
- Classes renamed everywhere (pages, chart labels, CSV headers, Dataset variableMeasured, OG cards, llms.txt):
  "Low-reuse website URL", "Shared-host or locator-pattern URL", "Directory/marketplace URL only", "No URL recorded in the
  website field". Your definition sentence is on both pages.
- Implementation-true method text: our extract keeps ONE website URL per record (the first that is not a social profile
  or a common listing page; Google/Justdial/Practo/Zomato links are dropped when the extract is built), so "no URL in the
  website field" includes records whose only links were social/listing. Host frequency = distinct study records with that
  host across all 93,948 records, computed before any split. Locator patterns published (singleinterface.com; hosts
  beginning nearme./store./stores./location./locations./branch./branches./pin.). Your outcome labels used; precedence
  sentence added. "Percentages are calculated from the counts before rounding" added; Surat says differences are
  descriptive within the selected records, not estimates for all businesses.
- IndexNow: two unchanged runs gave 0 changes once the live /proof page hashes metadata only.
- Perf found by measurement: an opacity fade on hero figures made them the late LCP element (2.8-3.4 s); now transform
  only (1.1-1.3 s). Body-font swap re-wrapped long hero paragraphs (CLS 0.17); DM Sans is now display: optional (0.00).

## New: /research/india-business-website-records-2026 (your Q3.2), built and audited locally
- Population: India extract (4,673,948 place records) -> same 17 activity-defined trades, no brand recorded:
  1,323,078 records. Principal measure: any website URL recorded = 32.4 % (none 67.6 %). Classes as secondary:
  low-reuse 21.5 %, shared/locator 10.1 %, directory 0.8 %. Host frequency computed ONCE nationally (7,308 hosts in 3+).
- States: raw state values folded into the 36 states/UTs (Orissa->Odisha, Uttaranchal->Uttarakhand,
  Pondicherry->Puducherry, "Jammu and Kashmir (State)"/"Jammu Kashmir"/"j&k"->J&K, Daman & Diu + Dadra and Nagar
  Haveli -> the merged UT, spelling variants). 30,209 records from 319 other raw values (district names such as Sikar or
  Visakhapatnam, typos, foreign, missing) are counted in the India total and in no state, and the page says so.
  Because variants are merged, Gujarat has 5 more records here than in the Gujarat study; the page says that too, and
  says a state's low-reuse share is not comparable with the single-state study (national vs state host frequency).
- One page, states as table rows with anchors (no per-state pages). Rows under 1,000 records are greyed "few records".
  The lead names highest/lowest only among states with >= 10,000 records: "Delhi and Karnataka records carry one most
  often, Assam and Madhya Pradesh least." (Delhi 40.9 % of 63,435; Karnataka 40.3 % of 94,108; Assam 23.4 % of 16,157;
  Madhya Pradesh 26.4 % of 48,885.) Chandigarh shows 93.3 % on 120 records and is greyed.
- Title "India Business Website Records by State, 2026 — SiteBlitz"; H1 "How often do business listings in India carry
  a website link?"; Dataset JSON-LD; CSV (state x trade counts); CC BY 4.0.

## Questions
Q1. Approve the India page for launch after the owner reads it, or name the exact blocker.
Q2. Is naming the two highest and two lowest states (>= 10,000 records) in the lead acceptable, given trade-mix and
mapping-completeness differences? If not, give the replacement sentence.
Q3. Is the unclear-state bucket (2.3 % of records) handled acceptably, or should those records also be left out of the
India total?

Answer Q1-Q3: agree / disagree because ... / need data. End with the list of points still open.


---

## ChatGPT (Pro) - 2026-11-10 20:05 UTC - saved as 05_chatgpt.md

ChatGPT said:
Q1. India-page launch — Disagree with publishing the current headline measure; approve the page’s scope

There are two concrete corrections and one eligibility check remaining. The single-page structure, state anchors, state-by-trade CSV and nationally computed host frequencies are appropriate.

The newly disclosed extraction process changes the interpretation of the data. My Round 4 wording assumed the original website field was preserved. Keeping one filtered URL per record does not preserve original-field completeness.

A. Describe retained URLs—not all URLs recorded in the source

The statement:

“Any website URL recorded = 32.4%; none = 67.6%.”

is too broad for your extraction process. Some records in the 67.6% group originally contained links that your pipeline removed. Also, because only one surviving URL is retained, “directory/marketplace URL only” does not establish that the original record lacked other URLs. Overture’s original websites property supports multiple URLs. 
docs.overturemaps.org

You do not need to rebuild the extract to publish a useful study. You do need to name its actual measurement.

Use these labels:

Measure or class	Publication wording
Principal positive measure	URL retained after filtering: 32.4%
Principal negative measure	No URL retained after filtering: 67.6%
Low-reuse class	Retained URL: low-reuse host
Shared/locator class	Retained URL: shared host or locator pattern
Directory class	Retained URL: directory/marketplace

Add this implementation-true method sentence:

Host frequency counts distinct study records containing each retained host. It does not count every URL originally present in Overture.

Keep the title. Replace the H1 with:

Website links retained in selected business listings across India

Use this opening, provided the eligibility check below leaves the counts unchanged:

Among 1,323,078 India-classified listing records in 17 selected trades with no brand recorded, 32.4% retained a URL after our extraction filters; 67.6% did not. Our extract keeps the first URL that passes its exclusions. An empty retained field can mean that no URL was originally present or that the available links were filtered out.

Immediately follow with:

These figures describe the filtered extract. They do not measure the share of all Indian businesses with websites, verified website ownership, or whether a website works.

Apply the same distinction to the Gujarat and Surat pages, CSV definitions, charts, Dataset descriptions and share cards. A methodology footnote cannot repair a headline that measures something different.

The alternative is to return to the original URL arrays and calculate source-field presence separately. That is necessary only if you want to retain a claim about all website URLs recorded in the original source.

B. Do not treat a historical boundary change as a spelling correction

This mapping needs correction or supporting location evidence:

"Jammu and Kashmir (State)" → J&K

The former state was divided into the Union Territories of Jammu and Kashmir and Ladakh on October 31, 2019. Therefore, the former-state label is not necessarily equivalent to the present J&K territory. 
Press Information Bureau

For those records, use corroborating district/locality or geographic information to assign the present territory. Where that cannot be resolved, leave the state/UT unassigned rather than automatically assigning J&K. Apply the same check to other ambiguous legacy J&K labels.

This does not require a nationwide geocoding project. Moving unresolved records into the explicitly unassigned bucket is an acceptable launch solution.

C. Establish that the unassigned records meet the India inclusion rule

Your reference to “foreign” raw state values does not prove those records are outside India—but it means country eligibility cannot be inferred from successful state-name mapping alone. The required treatment is in Q3.

Publication decision: after correcting the retained-URL wording, handling ambiguous historical geography and documenting the country-inclusion rule, approve the India page following owner review and production checks. No additional city pages, national validation survey or more elaborate statistical model are required for this descriptive publication.

One licensing clarification: identify CC BY 4.0 as the licence offered for SiteBlitz’s aggregate output, not as the licence of the underlying Overture source. Keep source attribution and applicable upstream licensing information separate. Overture documents provider-specific licences. 
docs.overturemaps.org

Q2. Naming the highest and lowest states — Agree with descriptive extremes; disagree with the current shorthand

The names may remain, but the sentence must identify the filtered measure and the restricted comparison set. A 10,000-record threshold avoids highlighting very small rows; it does not remove differences in trade composition, source coverage or mapping completeness.

Use this replacement, subject to the complete table confirming the ordering:

Among states and union territories with at least 10,000 eligible records assigned to them, Delhi (40.9%) and Karnataka (40.3%) had the highest shares with a URL retained after filtering; Assam (23.4%) and Madhya Pradesh (26.4%) had the lowest.

Immediately add:

These are unadjusted percentages for selected trade listings with no brand recorded. Differences may reflect trade mix, source coverage, URL filtering and geographic assignment. They are not a ranking of website ownership or business digital adoption.

“Unadjusted” matters because each overall percentage combines its own mixture of the 17 trades. A higher overall percentage does not establish a higher percentage within equivalent trades. Nor does a large record count establish completeness: Overture itself identifies incomplete properties and duplicates among its data-quality limitations. 
docs.overturemaps.org

My editorial recommendation: lead with the national retained-URL result and the study population, then use the state/UT comparison as the second finding—not as a “best and worst states” headline.

Chandigarh’s reported 93.3% across 120 records can remain in the table with its visible denominator and “few records” label. Excluding it from the ≥10,000-record comparison is consistent with your stated rule. Do not suggest that the larger rows are therefore representative of all businesses.

The reported four percentages are suitable for this wording; I have not independently checked their rank against the complete state/UT table.

Q3. Unclear-state bucket — Agree with retaining India-eligible records nationally; do not retain confirmed foreign records

Missing state assignment is not, by itself, a reason to remove a record from the national total. Country eligibility and state assignment are separate decisions. Overture likewise provides separate country and region fields, as well as point geometry. 
docs.overturemaps.org
+1

Use this decision rule:

Record status	Treatment
Meets the documented India inclusion rule; state/UT unresolved	Include nationally, exclude from named state/UT rows, include in an unassigned row.
Evidence establishes that the record is outside the study’s India population	Exclude from the India study, with an exclusion count.
Country evidence is contradictory or insufficient under the inclusion rule	Keep in a separate country-eligibility unresolved group pending resolution—not silently in the principal India denominator.

A foreign-looking state string is not enough to decide which row applies. It could be incorrect address metadata attached to an otherwise India-qualified record. Document whether the India extract was selected using a country code, a geographic rule, or both, and how contradictory evidence is handled.

The totals should reconcile visibly

Using your supplied counts, before any eligibility corrections:

Plain text
Records assigned to a state/UT       1,292,869
State/UT unassigned                    30,209
Total eligible records              1,323,078

The unassigned share is 2.283%, correctly rounded to 2.3%.

Include an “Unassigned state/UT” row in the page and CSV, with its retained-URL count, percentage and trade breakdown. Otherwise, a CSV containing only named state/UT rows cannot reproduce the national result.

The acceptance checks should be:

Plain text
National record count
= sum of named state/UT record counts + unassigned record count

National retained-URL count
= sum of named state/UT retained-URL counts + unassigned retained-URL count

Calculate the national percentage from those integer totals—not from an average of state percentages.

Do not drop all 30,209 merely to make the state rows sum neatly. That would change the population being described and could change the headline percentage if their retained-URL rate differs from the mapped records.

Exact method wording

Once country eligibility is established, use:

Records that meet our India inclusion rule remain in the national totals even when their state or union territory cannot be assigned. These records are shown separately as “Unassigned state/UT” and are excluded from named state/UT comparisons. Records excluded on country-eligibility grounds are reported separately.

Publish the unresolved bucket’s retained-URL rate alongside its count. From the rounded national figure and the bucket’s size alone, I cannot calculate its rate or the mapped-only national rate.

If country exclusions change the eligible population, recompute national host frequencies as well as totals and percentages. Merely reassigning an India-eligible record from J&K to Ladakh or to “unassigned” does not change the national host-frequency population.

Points still open
Measurement wording: replace original-source-presence claims with retained-URL terminology across India, Gujarat and Surat, including exports and structured data.
Geographic eligibility: document the India selection rule and resolve or leave unassigned historical J&K labels; separate confirmed foreign and country-unresolved records.
Reconciliation: include the unassigned bucket’s counts and retained-URL outcomes in the CSV, confirm the complete-table ordering, and rerun affected calculations after any exclusions.
Publication: owner review of the corrected pages, clear aggregate-licence scope and production verification. The local build and audit remain reported—not independently verified here.
