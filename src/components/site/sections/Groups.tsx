import type { ReactNode } from "react";
import Link from "next/link";
import { JOB_ALERTS, SERVICE_GROUPS, groupsFor, type Audience, type ServiceGroup } from "@/lib/brand";
import { PAGES } from "@/lib/pages";
import { SERVICE_LINES, SITE } from "@/lib/site";
import { ServiceVisual, visualFor, type VisualId } from "../ServiceVisual";
import { WhatsAppIcon } from "../WhatsAppIcon";

/* The service groups of the rebrand (docs/brand/BRAND.md) in two layouts (docs/spec/services-v2-ui.md):
   - WhatWeDo: the home page's bento, every group as a card with its UI visual;
   - ServiceStack: /services, one full panel per service that pins and stacks on a tall desktop ([data-stack]).
   Server-only markup; the hover lift, volt border and photo zoom are the site's card behaviour. */

/** "Chatbots & AI" -> "chatbots & AI": lower-case ordinary words for the link, keep acronyms (AI, CRM) as they are. */
const linkName = (name: string) => name.replace(/[A-Z][a-z]+/g, (w) => w.toLowerCase());

/** SEO has its own deep page inside the websites group; the owner asked for it as a service of its own on /services. */
const SEO_PANEL: ServiceGroup = {
  id: "seo-and-geo",
  name: "SEO & GEO",
  audience: "business",
  line: SERVICE_LINES["seo-and-geo"],
  items: ["Technical SEO", "Local search basics", "Structured data", "AI search readiness", "Search Console"],
  href: "/services/seo-and-geo",
  price: "Custom quote",
};

/** Every service with a panel on /services, in the brand's order, SEO right after websites. */
const panelsFor = (a: Audience) => {
  const groups = groupsFor(a).filter((g) => !g.soon);
  return a === "business" ? [groups[0], SEO_PANEL, ...groups.slice(1)] : groups;
};

/** Where a group's main link goes and what it says. Job alerts opens the WhatsApp group itself once the owner set it. */
function mainLink(g: ServiceGroup) {
  if (g.id === "job-alerts")
    return JOB_ALERTS.whatsapp
      ? { href: JOB_ALERTS.whatsapp, label: "Join the WhatsApp group", external: true }
      : { href: PAGES.jobs.path, label: "Join job alerts", external: false };
  if (g.id === "websites") return { href: g.href, label: "See website services", external: false };
  return { href: g.href, label: `See ${linkName(g.name)}`, external: false };
}

const visualOf = (g: ServiceGroup): VisualId => visualFor(g.id) ?? "websites";

/* ------------------------------------------------------------------ home: the bento ------------------------------ */

/** Grid placement per group on the 12-column desktop grid (two rows for businesses, one for people). */
const BENTO: Record<string, string> = {
  websites: "md:col-span-2 lg:col-span-6 lg:row-span-2",
  "mobile-apps": "lg:col-span-3",
  "chatbots-and-ai": "lg:col-span-3",
  "crm-and-custom-software": "lg:col-span-3",
  "digital-marketing": "lg:col-span-3",
  "career-help": "lg:col-span-4",
  "developer-job-support": "lg:col-span-4",
  "job-alerts": "md:col-span-2 lg:col-span-4",
};

function BentoCard({ g }: { g: ServiceGroup }) {
  const big = g.id === "websites";
  const link = mainLink(g);
  const body = (
    <>
      <div className={`relative shrink-0 overflow-hidden border-b border-line ${big ? "h-64 md:h-80 lg:h-auto lg:flex-1" : "h-56"}`}>
        <ServiceVisual id={visualOf(g)} size={BENTO[g.id]?.includes("col-span-3") ? "xs" : "sm"} />
      </div>
      <div className={`flex flex-col p-6 md:p-7 ${big ? "" : "flex-1"}`}>
        <p className="kicker text-ink/70">{g.price}</p>
        <h4 className={`display mt-3 ${big ? "text-[clamp(30px,7vw,40px)] md:text-[clamp(36px,3vw,52px)]" : "text-[clamp(24px,6.4vw,30px)] md:text-[clamp(24px,1.9vw,30px)]"}`}>
          {g.name}
        </h4>
        <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-muted">{g.line}</p>
        <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-volt">
          {link.label}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </>
  );
  const cls =
    "group flex h-full flex-col overflow-clip rounded-[24px] border border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-volt/50";
  return (
    <li className={`min-w-0 ${BENTO[g.id] ?? "lg:col-span-4"}`}>
      {link.external ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer" data-track={`group_${g.id}`} className={cls}>
          {body}
        </a>
      ) : (
        <Link href={link.href} data-track={`group_${g.id}`} className={cls}>
          {body}
        </Link>
      )}
    </li>
  );
}

/** The home page's "What we do" section: both audiences, every group, right after the statement. */
export function WhatWeDo() {
  const soon = SERVICE_GROUPS.filter((g) => g.soon);
  return (
    <section id="what-we-do" aria-labelledby="wwd-title" className="border-t border-line bg-void py-[12vh]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-end [&>*]:min-w-0">
          <div>
            <p className="kicker text-volt">What we do</p>
            <h2 id="wwd-title" className="display mt-4 max-w-[18ch] text-[clamp(36px,9vw,52px)] md:text-[clamp(52px,5vw,92px)]">
              For businesses. <span className="serif text-volt">For people.</span>
            </h2>
          </div>
          <p className="max-w-[52ch] text-base leading-relaxed text-muted md:text-lg lg:justify-self-end">
            One team for the websites, apps, chatbots, software and marketing a business needs to grow, and for the job
            alerts, career help and developer support a person needs to move up. Website prices are fixed; everything else
            is quoted in writing before any work starts.
          </p>
        </div>

        <h3 className="kicker mt-14 text-faint">For businesses</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {groupsFor("business").map((g) => (
            <BentoCard key={g.id} g={g} />
          ))}
        </ul>

        <h3 className="kicker mt-14 text-faint">For people</h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {groupsFor("people")
            .filter((g) => !g.soon)
            .map((g) => (
              <BentoCard key={g.id} g={g} />
            ))}
        </ul>
        {soon.map((g) => (
          <p key={g.id} className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-[24px] border border-dashed border-line px-6 py-5 text-base">
            <span className="display text-xl">{g.name}</span>
            <span className="text-muted">{g.line}</span>
          </p>
        ))}

        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-base font-semibold">
          <Link href="/services" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-volt">
            See all services <span aria-hidden>→</span>
          </Link>
          <Link href={PAGES.jobs.path} className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-volt">
            Job alerts for freshers and experienced people <span aria-hidden>→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- /services: the stack ---------------------------- */

function Panel({ g, i, total }: { g: ServiceGroup; i: number; total: number }) {
  const link = mainLink(g);
  const forPeople = g.audience === "people";
  const wa =
    g.id === "job-alerts"
      ? { href: PAGES.jobs.path, label: "How job alerts work", external: false }
      : {
          href: SITE.whatsapp(
            forPeople ? `Hi SiteBlitz, I'd like ${linkName(g.name)}. About me: ` : `Hi SiteBlitz, I'm interested in ${g.name}. My business is: `
          ),
          label: "Ask on WhatsApp",
          external: true,
        };
  return (
    <li
      id={`svc-${g.id}`}
      data-stack-item
      style={{ ["--i" as string]: i }}
      className="svc-panel group scroll-mt-28"
    >
      <article aria-labelledby={`svc-${g.id}-title`} className="grid h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex min-w-0 flex-col p-6 md:p-10 lg:p-12">
          <div className="flex items-center justify-between gap-4">
            <span className="display text-sm text-volt">
              {String(i + 1).padStart(2, "0")} <span className="text-faint">/ {String(total).padStart(2, "0")}</span>
            </span>
            <span className="kicker text-ink/70">{g.price}</span>
          </div>
          <h3 id={`svc-${g.id}-title`} className="display mt-6 text-[clamp(32px,8.4vw,44px)] md:text-[clamp(40px,3.8vw,64px)]">
            {g.name}
          </h3>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-muted md:text-lg">{g.line}</p>
          {g.items.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {g.items.map((t) => (
                <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-sm text-ink/80">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:mt-auto [&>*]:whitespace-nowrap">
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                data-track={`stack_main_${g.id}`}
                className="btn-volt inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-base font-semibold"
              >
                <WhatsAppIcon className="h-5 w-5" color="currentColor" /> {link.label}
              </a>
            ) : (
              <Link
                href={link.href}
                data-track={`stack_main_${g.id}`}
                className="btn-volt inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-base font-semibold"
              >
                {link.label} <span aria-hidden>→</span>
              </Link>
            )}
            {wa.external ? (
              <a
                href={wa.href}
                target="_blank"
                rel="noopener noreferrer"
                data-track={`stack_wa_${g.id}`}
                className="btn-line inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 text-base font-semibold"
              >
                {wa.label}
              </a>
            ) : (
              <Link href={wa.href} className="btn-line inline-flex h-[52px] items-center justify-center rounded-full px-7 text-base font-semibold">
                {wa.label}
              </Link>
            )}
          </div>
        </div>
        <div className="relative h-72 min-w-0 p-3 pt-0 md:h-96 lg:h-auto lg:p-4 lg:pl-0">
          <div className="relative h-full overflow-hidden rounded-[20px] border border-line">
            <ServiceVisual id={visualOf(g)} size="lg" />
          </div>
        </div>
      </article>
    </li>
  );
}

/** /services: one panel per service of an audience. On a tall desktop the panels pin and stack (globals.css .svc-panel,
 *  Motion.tsx [data-stack]); on phones and under reduced motion they are a plain list. */
export function ServiceStack({
  audience,
  title,
  kicker,
  lead,
  note,
}: {
  audience: Audience;
  title: ReactNode;
  kicker: string;
  lead?: string;
  /** small print under the panels (the "coming soon" line) */
  note?: string;
}) {
  const panels = panelsFor(audience);
  const id = `${audience}-title`;
  return (
    <section id={audience === "business" ? "for-businesses" : "for-people"} data-stack aria-labelledby={id} className="border-t border-line bg-void py-[10vh]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <p className="kicker text-volt">{kicker}</p>
        <h2 id={id} className="display mt-4 text-[clamp(32px,8vw,44px)] md:text-[clamp(44px,3.8vw,68px)]">
          {title}
        </h2>
        {lead && <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-muted">{lead}</p>}
        <ol className="svc-stack mt-10">
          {panels.map((g, i) => (
            <Panel key={g.id} g={g} i={i} total={panels.length} />
          ))}
        </ol>
        {note && <p className="mt-8 rounded-[24px] border border-dashed border-line px-6 py-5 text-base text-muted">{note}</p>}
      </div>
    </section>
  );
}

/** Jump links to every panel, under the /services hero. */
export function ServiceIndex() {
  const all = [...panelsFor("business"), ...panelsFor("people")];
  return (
    <nav aria-label="Every service" className="border-t border-line bg-void py-6">
      <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-2 px-4 md:px-8">
        {all.map((g) => (
          <li key={g.id}>
            <a href={`#svc-${g.id}`} className="pill inline-flex min-h-11 items-center px-5 text-sm font-semibold">
              {g.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
