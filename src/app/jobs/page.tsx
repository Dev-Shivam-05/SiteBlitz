import Link from "next/link";
import { BellRing, Briefcase, GraduationCap, Send } from "lucide-react";
import { Shell } from "@/components/site/Shell";
import { PageHero } from "@/components/site/PageHero";
import { JsonLd } from "@/components/site/JsonLd";
import { Magnetic } from "@/components/site/Magnetic";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import { Close } from "@/components/site/sections/Home";
import { SITE } from "@/lib/site";
import { PAGES } from "@/lib/pages";
import { JOB_ALERTS, JOB_ALERTS_WA_TEXT, jobAlertsLive } from "@/lib/brand";
import { breadcrumbNode, faqNode, graph, pageMeta, webPageNode, type Crumb } from "@/lib/seo";

const PATH = PAGES.jobs.path;
const TITLE = "Job Alerts for Freshers & Experienced People";
const DESCRIPTION =
  "Join SiteBlitz job alerts on WhatsApp: new openings for freshers and experienced people with a direct link to apply, plus help with your resume and portfolio.";
const CRUMBS: Crumb[] = [{ name: "Jobs", path: PATH }];

export const metadata = pageMeta({ title: TITLE, description: DESCRIPTION, path: PATH });

/* Real answers only: what the feed is, what SiteBlitz is not (the employer), how to leave. No job counts, no placement
   claims, no fee claims beyond the anti-scam rule in docs/brand/BRAND.md. */
const FAQS = [
  {
    q: "Who are the job alerts for?",
    a: "Freshers looking for a first job and experienced people looking for a better one. Join once and new openings come to your phone.",
  },
  {
    q: "Does SiteBlitz hire for these jobs?",
    a: "No. The alerts share openings from employers; you apply to the employer directly. SiteBlitz does not decide who is hired and cannot promise a job or an interview.",
  },
  {
    q: "Will anyone ask me for money to get a job?",
    a: "Not from SiteBlitz. We never ask for money to apply for a job or to get one. If someone does in our name, do not pay, and tell us on WhatsApp.",
  },
  {
    q: "How do I stop the alerts?",
    a: "Leave the WhatsApp group at any time. Nothing else is needed.",
  },
  {
    q: "Can you help with my resume or portfolio too?",
    a: "Yes. Career help covers your resume, your LinkedIn profile and a portfolio website, quoted before any work starts.",
  },
] as const;

const ld = graph(
  webPageNode({ path: PATH, name: TITLE, description: DESCRIPTION, crumbs: CRUMBS, dateModified: PAGES.jobs.updated }),
  breadcrumbNode(CRUMBS),
  faqNode(PATH, FAQS)
);

const STEPS = [
  { icon: Send, title: "Join the feed", text: "Join the WhatsApp group once. Leave it any time." },
  { icon: BellRing, title: "Get new openings", text: "New jobs arrive on your phone with the role, the company and the link to apply." },
  { icon: Briefcase, title: "Apply directly", text: "You apply to the employer yourself. Nobody in between, nothing to pay." },
] as const;

/** /jobs: the job-alerts feed (bots/job-radar). The join links are owner-filled in JOB_ALERTS (src/lib/brand.ts); the
 *  WhatsApp group link is set, so the button opens the group directly. With no link it falls back to a WhatsApp chat
 *  asking to be added, and the page says so. */
export default function JobsPage() {
  const live = jobAlertsLive();
  const waAsk = SITE.whatsapp(JOB_ALERTS_WA_TEXT);
  return (
    <Shell>
      <JsonLd data={ld} />
      <PageHero
        crumbs={CRUMBS}
        kicker="Job alerts"
        lines={["Better jobs,", <span key="s" className="serif text-volt">sent to you.</span>]}
        lead={
          <p>
            A job-alerts feed for freshers and experienced people on WhatsApp. Join once and new openings come to your
            phone, each with a direct link to apply.{" "}
            {live ? "Join the WhatsApp group below." : "The feed is opening soon: ask to join on WhatsApp now and we add you when it starts."}
          </p>
        }
        actions={
          <>
            {live && JOB_ALERTS.whatsapp && (
              <Magnetic strength={0.3}>
                <a
                  href={JOB_ALERTS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="jobs_join_whatsapp"
                  className="btn-volt inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-base font-semibold"
                >
                  <WhatsAppIcon className="h-5 w-5" color="currentColor" /> Join the WhatsApp group
                </a>
              </Magnetic>
            )}
            {live && JOB_ALERTS.telegram && (
              <a
                href={JOB_ALERTS.telegram}
                target="_blank"
                rel="noopener noreferrer"
                data-track="jobs_join_telegram"
                className="btn-line inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-base font-semibold"
              >
                <Send aria-hidden className="h-5 w-5" strokeWidth={1.75} /> Join on Telegram
              </a>
            )}
            {!live && (
              <Magnetic strength={0.3}>
                <a
                  href={waAsk}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="jobs_ask_whatsapp"
                  className="btn-volt inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-base font-semibold"
                >
                  <WhatsAppIcon className="h-5 w-5" color="currentColor" /> Ask to join on WhatsApp
                </a>
              </Magnetic>
            )}
            <Link
              href="/services/career-help"
              className="btn-line inline-flex h-[52px] items-center rounded-full px-7 text-base font-semibold"
            >
              Get career help
            </Link>
          </>
        }
        aside={
          <ul className="grid gap-4">
            {[
              { icon: GraduationCap, title: "Freshers", text: "Your first job after college or a course." },
              { icon: Briefcase, title: "Experienced", text: "A better role, a better company, a new city." },
            ].map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5">
                <span aria-hidden className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-volt/40 text-volt">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <span>
                  <span className="block text-lg font-semibold">{title}</span>
                  <span className="mt-1 block text-base text-muted">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        }
      />

      <section aria-labelledby="how-jobs-title" className="border-t border-line bg-void py-[12vh]">
        <div className="mx-auto max-w-[1440px] px-4 md:px-8">
          <p className="kicker text-volt">How it works</p>
          <h2 id="how-jobs-title" className="display mt-4 text-[clamp(32px,8vw,44px)] md:text-[clamp(44px,3.8vw,68px)]">
            Three steps, <span className="serif text-volt">no middleman.</span>
          </h2>
          <ol className="mt-12 grid gap-4 md:grid-cols-3 [&>*]:min-w-0">
            {STEPS.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="rounded-2xl border border-line bg-surface p-7">
                <div className="flex items-center justify-between">
                  <span aria-hidden className="flex h-12 w-12 items-center justify-center rounded-full border border-volt/40 text-volt">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <span aria-hidden className="display text-sm text-volt">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="more-title" className="border-t border-line bg-void py-[12vh]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-4 md:grid-cols-[5fr_7fr] md:gap-16 md:px-8 [&>*]:min-w-0">
          <div>
            <p className="kicker text-volt">More than alerts</p>
            <h2 id="more-title" className="display mt-4 text-[clamp(32px,8vw,44px)] md:text-[clamp(44px,3.8vw,68px)]">
              Look ready <span className="serif text-volt">when they check.</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-base leading-relaxed text-muted">
              A recruiter reads your resume, opens your LinkedIn profile and searches your name. Career help makes all three
              say the same clear thing.
            </p>
            <Link
              href="/services/career-help"
              className="btn-line mt-8 inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-base font-semibold"
            >
              See career help <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="border-t border-ink/15">
            {FAQS.map((f) => (
              <details key={f.q} name="faq" className="faq-item group border-b border-ink/15">
                <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-lg font-semibold">
                  <h3 className="font-semibold">{f.q}</h3>
                  <span
                    aria-hidden
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line text-xl text-volt transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-base leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Close />
    </Shell>
  );
}
