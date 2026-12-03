import Link from "next/link";
import { BellRing, Bot, Globe, Megaphone, Smartphone, TrendingUp, UserRound, Workflow, type LucideIcon } from "lucide-react";
import { JOB_ALERTS, groupsFor, type Audience, type ServiceGroup } from "@/lib/brand";

/* The service groups of the rebrand (docs/brand/BRAND.md) as one card family, shared by the home page and /services.
   Server-only markup; the hover lift and volt border are the site's existing card behaviour. */

const ICONS: Record<string, LucideIcon> = {
  websites: Globe,
  "mobile-apps": Smartphone,
  "chatbots-and-ai": Bot,
  "crm-and-custom-software": Workflow,
  "digital-marketing": Megaphone,
  "career-help": UserRound,
  "job-alerts": BellRing,
  investments: TrendingUp,
};

/** "Chatbots & AI" -> "chatbots & AI": lower-case ordinary words for the link, keep acronyms (AI, CRM) as they are. */
const linkName = (name: string) => name.replace(/[A-Z][a-z]+/g, (w) => w.toLowerCase());

function GroupCard({ g, wide = false, level }: { g: ServiceGroup; wide?: boolean; level: 3 | 4 }) {
  const Icon = ICONS[g.id] ?? Globe;
  const H = level === 4 ? "h4" : "h3";
  const body = (
    <>
      <div className="flex items-start justify-between gap-4">
        <span
          aria-hidden
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border ${
            g.soon ? "border-line text-faint" : "border-volt/40 text-volt"
          }`}
        >
          <Icon className="h-5 w-5" strokeWidth={1.75} />
        </span>
        <span className={`kicker text-right ${g.soon ? "text-faint" : "text-ink/80"}`}>{g.price}</span>
      </div>
      <H className={`display mt-6 ${wide ? "text-[clamp(28px,7vw,36px)] md:text-[clamp(32px,2.6vw,44px)]" : "text-[clamp(24px,6.4vw,30px)] md:text-[clamp(26px,2vw,32px)]"}`}>
        {g.name}
      </H>
      <p className="mt-3 max-w-[46ch] text-base leading-relaxed text-muted">{g.line}</p>
      {g.items.length > 0 && <p className="mt-4 text-sm leading-relaxed text-ink/70">{g.items.join(" · ")}</p>}
      {!g.soon && (
        <span className="mt-auto flex items-center gap-2 pt-6 text-sm font-semibold text-volt">
          {g.id === "job-alerts" ? (JOB_ALERTS.whatsapp ? "Join the WhatsApp group" : "Join job alerts") : `See ${linkName(g.name)}`}
          <span aria-hidden className="transition-transform group-hover:translate-x-1">
            →
          </span>
        </span>
      )}
    </>
  );
  const shell = `flex h-full flex-col rounded-2xl border p-6 md:p-7 ${wide ? "lg:col-span-2" : ""}`;
  if (g.soon || !g.href)
    return (
      <li className={`${shell} border-dashed border-line bg-void`}>
        {body}
      </li>
    );
  /* The job-alerts card opens the WhatsApp group itself once the owner has set the link (JOB_ALERTS); /jobs explains it. */
  const cls = `group ${shell.replace(" lg:col-span-2", "")} border-line bg-surface transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-volt/50`;
  if (g.id === "job-alerts" && JOB_ALERTS.whatsapp)
    return (
      <li className={wide ? "lg:col-span-2" : undefined}>
        <a href={JOB_ALERTS.whatsapp} target="_blank" rel="noopener noreferrer" data-track={`group_${g.id}`} className={cls}>
          {body}
        </a>
      </li>
    );
  return (
    <li className={wide ? "lg:col-span-2" : undefined}>
      <Link
        href={g.href}
        data-track={`group_${g.id}`}
        className={cls}
      >
        {body}
      </Link>
    </li>
  );
}

/** One audience's cards. Businesses: the websites card is wide, so five cards fill two rows of three. */
export function GroupGrid({ audience, level = 3 }: { audience: Audience; level?: 3 | 4 }) {
  const groups = groupsFor(audience);
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
      {groups.map((g, i) => (
        <GroupCard key={g.id} g={g} level={level} wide={audience === "business" && i === 0} />
      ))}
    </ul>
  );
}

/** The home page's "What we do" section: both audiences, every group, right after the statement. */
export function WhatWeDo() {
  return (
    <section id="what-we-do" aria-labelledby="wwd-title" className="border-t border-line bg-void py-[12vh]">
      <div className="mx-auto max-w-[1440px] px-4 md:px-8">
        <p className="kicker text-volt">What we do</p>
        <h2 id="wwd-title" className="display mt-4 max-w-[18ch] text-[clamp(36px,9vw,52px)] md:text-[clamp(52px,5vw,92px)]">
          For businesses. <span className="serif text-volt">For people.</span>
        </h2>
        <p className="mt-6 max-w-[60ch] text-base leading-relaxed text-muted md:text-lg">
          One team for the websites, apps, chatbots, software and marketing a business needs to grow, and for the job
          alerts and career help a person needs to move up. Website prices are fixed; everything else is quoted in writing
          before any work starts.
        </p>

        <h3 className="kicker mt-14 text-faint">For businesses</h3>
        <div className="mt-5">
          <GroupGrid audience="business" level={4} />
        </div>

        <h3 className="kicker mt-14 text-faint">For people</h3>
        <div className="mt-5">
          <GroupGrid audience="people" level={4} />
        </div>

        <p className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-base font-semibold">
          <Link href="/services" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-volt">
            See all services <span aria-hidden>→</span>
          </Link>
          <Link href="/jobs" className="inline-flex min-h-11 items-center gap-2 underline underline-offset-4 hover:text-volt">
            Job alerts for freshers and experienced people <span aria-hidden>→</span>
          </Link>
        </p>
      </div>
    </section>
  );
}
