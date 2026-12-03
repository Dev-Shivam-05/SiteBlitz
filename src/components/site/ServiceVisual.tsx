import type { ComponentType } from "react";
import Image from "next/image";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FIRST_CLIENT } from "@/lib/clientWork";
import { inr, launchPkg } from "@/lib/offer";

/**
 * One small, live-looking UI fragment per service (docs/spec/services-v2-ui.md): what the service makes, drawn in the
 * v4 tokens. Decorative only (aria-hidden, no caption), server HTML, no client JS. Rules that keep it honest:
 * - the websites frame shows the one real client site (clientWork.ts), never a demo passed off as client work;
 * - the chatbot quotes only offer.ts facts; nothing shows a count, a result, a review or a client name we do not have;
 * - every loop is CSS, cycles in about 3 s and stops under reduced motion (globals.css, "service visuals").
 */

export type VisualId =
  | "websites"
  | "seo"
  | "apps"
  | "chat"
  | "crm"
  | "marketing"
  | "career"
  | "devsupport"
  | "alerts"
  | "care";

/** Service slug or group id -> its visual. */
const BY_KEY: Record<string, VisualId> = {
  websites: "websites",
  "business-websites": "websites",
  "landing-pages": "websites",
  "ecommerce-and-booking": "apps",
  "seo-and-geo": "seo",
  seo: "seo",
  "care-plans": "care",
  "project-rescue": "care",
  "mobile-apps": "apps",
  "chatbots-and-ai": "chat",
  "crm-and-custom-software": "crm",
  "digital-marketing": "marketing",
  "career-help": "career",
  "developer-job-support": "devsupport",
  "job-alerts": "alerts",
};

export const visualFor = (key: string): VisualId | null => BY_KEY[key] ?? null;

const host = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

/** Skeleton text line. */
function Bar({ w, tone = "bg-ink/12" }: { w: string; tone?: string }) {
  return <span className={`block h-2 rounded-full ${tone}`} style={{ width: w }} />;
}

function Websites() {
  const c = FIRST_CLIENT;
  return (
    <div className="sv-float absolute inset-x-[7%] top-[12%] overflow-hidden rounded-xl border border-ink/10 bg-void shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center gap-1.5 border-b border-ink/10 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span className="h-2 w-2 rounded-full bg-ink/25" />
        <span className="h-2 w-2 rounded-full bg-volt" />
        <span className="ml-3 truncate rounded-full bg-raised px-3 py-0.5 text-[10px] text-muted">{host(c.url)}</span>
      </div>
      <Image src={c.shots.desktop} alt="" width={1440} height={900} sizes="(min-width: 1024px) 40vw, 90vw" className="sv-zoom block h-auto w-full" />
    </div>
  );
}

function Seo() {
  return (
    <div className="absolute inset-[9%] flex flex-col gap-3">
      <div className="flex items-center gap-2 rounded-full border border-ink/10 bg-void px-4 py-2.5">
        <span className="h-3 w-3 rounded-full border-2 border-muted" />
        <span className="text-xs text-ink/80">website designer near me</span>
        <span className="sv-caret ml-0.5 h-3.5 w-px bg-volt" />
      </div>
      <div className="rounded-xl border border-volt/30 bg-void p-4">
        <p className="text-[10px] text-muted">yourbusiness.in › services</p>
        <p className="mt-1 text-sm font-semibold text-ink">Your Business · What you do, where you are</p>
        <div className="mt-2 space-y-1.5">
          <Bar w="92%" />
          <Bar w="70%" />
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {["Services", "Prices", "Opening hours", "Contact"].map((t) => (
            <span key={t} className="rounded-full border border-ink/10 px-2.5 py-0.5 text-[10px] text-ink/70">
              {t}
            </span>
          ))}
        </div>
      </div>
      <pre className="sv-code overflow-hidden rounded-xl border border-ink/10 bg-void p-3 text-[10px] leading-relaxed text-muted">
        <span className="text-ink/50">{"{"}</span>
        {"\n  "}
        <span className="text-ink">&quot;@type&quot;</span>: <span className="text-volt">&quot;LocalBusiness&quot;</span>,
        {"\n  "}
        <span className="text-ink">&quot;areaServed&quot;</span>: <span className="text-volt">&quot;Gujarat&quot;</span>
        {"\n"}
        <span className="text-ink/50">{"}"}</span>
      </pre>
    </div>
  );
}

function Apps() {
  const rows = [
    { t: "Delivery", s: "New", on: true },
    { t: "Booking", s: "Confirmed", on: false },
    { t: "Pickup", s: "Packed", on: false },
  ];
  return (
    <>
      <div className="absolute right-[6%] top-[16%] hidden w-[46%] rounded-xl border border-ink/10 bg-void p-3 sm:block">
        <p className="kicker text-[9px] text-faint">Admin panel</p>
        <div className="mt-3 space-y-2">
          {[86, 64, 74, 52].map((w, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className={`h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-volt" : "bg-ink/20"}`} />
              <Bar w={`${w}%`} />
            </div>
          ))}
        </div>
      </div>
      <div className="sv-float absolute bottom-[-6%] left-[10%] w-[48%] min-w-[168px] max-w-[230px] rounded-[26px] border-[5px] border-raised bg-void p-3 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] sm:left-[12%]">
        <div className="mx-auto h-1.5 w-10 rounded-full bg-raised" />
        <p className="mt-3 text-sm font-semibold">Orders</p>
        <div className="mt-3 space-y-2">
          {rows.map((r) => (
            <div key={r.t} className="flex items-center justify-between gap-2 rounded-lg bg-surface px-2.5 py-2">
              <span className="truncate text-[11px] text-ink/85">{r.t}</span>
              <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${r.on ? "sv-pulse bg-volt text-void" : "bg-raised text-muted"}`}>
                {r.s}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-around border-t border-ink/10 pt-2.5">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={`h-1.5 w-5 rounded-full ${i === 0 ? "bg-volt" : "bg-ink/15"}`} />
          ))}
        </div>
      </div>
    </>
  );
}

function Chat() {
  const price = inr(launchPkg.priceInr as number);
  return (
    <div className="absolute inset-[8%] flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-void">
      <div className="flex items-center gap-2.5 border-b border-ink/10 px-3.5 py-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-volt text-[11px] font-bold text-void">S</span>
        <div className="leading-tight">
          <p className="text-xs font-semibold">Sitara</p>
          <p className="text-[10px] text-volt">AI advisor · online</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 p-3.5 text-[11px] leading-snug">
        <p className="max-w-[78%] self-end rounded-2xl rounded-br-sm bg-raised px-3 py-2 text-ink/90">Website ka price kya hai?</p>
        <p className="max-w-[82%] self-start rounded-2xl rounded-bl-sm bg-volt px-3 py-2 font-medium text-void">
          One page is {price}, live {launchPkg.delivery}.
        </p>
        <p className="max-w-[70%] self-end rounded-2xl rounded-br-sm bg-raised px-3 py-2 text-ink/90">Gujarati ma vaat kari shakay?</p>
        <span className="flex w-fit items-center gap-1 self-start rounded-2xl rounded-bl-sm bg-surface px-3 py-2.5">
          <span className="sv-dot h-1.5 w-1.5 rounded-full bg-volt" />
          <span className="sv-dot h-1.5 w-1.5 rounded-full bg-volt [animation-delay:0.2s]" />
          <span className="sv-dot h-1.5 w-1.5 rounded-full bg-volt [animation-delay:0.4s]" />
        </span>
      </div>
    </div>
  );
}

function Crm() {
  const cols = [
    { h: "New", cards: ["Wedding order", "Bulk enquiry", "Walk-in call"] },
    { h: "Quoted", cards: ["Office lunch", "Catering quote"] },
    { h: "Won", cards: ["Repeat customer", "Monthly order"] },
  ];
  return (
    <div className="absolute inset-[8%] flex flex-col gap-3">
      <div className="grid flex-1 grid-cols-3 gap-2">
        {cols.map((c, ci) => (
          <div key={c.h} className="flex flex-col gap-2 rounded-xl border border-ink/10 bg-void p-2">
            <p className="kicker px-1 text-[9px] text-faint">{c.h}</p>
            {c.cards.map((t, i) => (
              <div key={t} className={`rounded-lg px-2 py-2 ${ci === 2 ? "border border-volt/40 bg-volt/10" : "bg-surface"}`}>
                <p className="truncate text-[10px] font-semibold text-ink/90">{t}</p>
                <span className="mt-1.5 block h-1.5 rounded-full bg-ink/10" style={{ width: `${60 + i * 15}%` }} />
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="sv-float flex items-center gap-2.5 self-end rounded-xl border border-ink/10 bg-raised px-3 py-2">
        <span className="sv-pulse h-2 w-2 rounded-full bg-volt" />
        <span className="text-[11px] text-ink/85">Follow-up reminder sent</span>
      </div>
    </div>
  );
}

function Marketing() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const posts: Record<number, string> = { 0: "Reel", 2: "Offer post", 4: "Profile update", 5: "Story" };
  return (
    <div className="absolute inset-[8%] flex flex-col gap-3">
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((d, i) => (
          <div key={d} className="flex min-h-[86px] flex-col gap-1.5 rounded-lg border border-ink/10 bg-void p-1.5">
            <span className="text-[9px] text-faint">{d}</span>
            {posts[i] && (
              <span className={`rounded-md px-1 py-1 text-center text-[8.5px] font-semibold leading-tight ${i === 2 ? "bg-volt text-void" : "bg-raised text-ink/85"}`}>
                {posts[i]}
              </span>
            )}
          </div>
        ))}
      </div>
      <div className="sv-float rounded-xl border border-ink/10 bg-void p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-semibold">Your Business</p>
          <span className="rounded-full bg-volt/15 px-2 py-0.5 text-[9px] font-semibold text-volt">Open now</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <Bar w="80%" />
          <Bar w="56%" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-1.5">
          {["Call", "Directions", "Website"].map((t) => (
            <span key={t} className="rounded-full border border-ink/10 py-1 text-center text-[9.5px] text-ink/80">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function Career() {
  return (
    <>
      <div className="sv-float absolute left-[9%] top-[10%] w-[58%] rounded-xl border border-ink/10 bg-ink p-4 text-void shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2.5">
          <span className="h-8 w-8 shrink-0 rounded-full bg-void/15" />
          <div className="flex-1 space-y-1.5">
            <Bar w="70%" tone="bg-void/70" />
            <Bar w="45%" tone="bg-void/25" />
          </div>
        </div>
        <p className="mt-4 text-[9px] font-bold uppercase tracking-widest text-void/60">Experience</p>
        <div className="mt-2 space-y-1.5">
          <Bar w="94%" tone="bg-void/20" />
          <Bar w="82%" tone="bg-void/20" />
          <Bar w="64%" tone="bg-void/20" />
        </div>
        <p className="mt-4 text-[9px] font-bold uppercase tracking-widest text-void/60">Skills</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {["Projects", "Internship", "Tools"].map((t) => (
            <span key={t} className="rounded-full bg-void/10 px-2 py-0.5 text-[9px] font-semibold">
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute bottom-[10%] right-[7%] w-[46%] rounded-xl border border-volt/30 bg-void p-3.5">
        <p className="kicker text-[9px] text-volt">Profile headline</p>
        <div className="mt-2.5 space-y-1.5">
          <Bar w="90%" />
          <Bar w="66%" />
        </div>
        <span className="mt-3 inline-flex rounded-full bg-volt px-2.5 py-1 text-[9.5px] font-semibold text-void">Portfolio link</span>
      </div>
    </>
  );
}

const CODE: { k?: "+" | "-"; t: string }[] = [
  { t: "type Item = { price: number; qty: number };" },
  { t: "" },
  { t: "export function total(items: Item[]) {" },
  { k: "-", t: "  return items.reduce((a, b) => a + b.price);" },
  { k: "+", t: "  return items.reduce((s, i) => s + i.price * i.qty, 0);" },
  { t: "}" },
  { t: "" },
  { k: "+", t: 'test("an empty cart totals 0", () => {' },
  { k: "+", t: "  expect(total([])).toBe(0);" },
  { k: "+", t: "});" },
];

function DevSupport() {
  return (
    <div className="absolute inset-[7%] flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-void font-mono text-[10.5px] leading-relaxed">
      <div className="flex items-center justify-between gap-2 border-b border-ink/10 px-3 py-2">
        <span className="truncate text-muted">src/api/cart.ts</span>
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-volt/15 px-2 py-0.5 font-sans text-[9.5px] font-semibold text-volt">
          <span className="sv-pulse h-1.5 w-1.5 rounded-full bg-volt" /> Pairing
        </span>
      </div>
      <ol className="flex-1 overflow-hidden py-2">
        {CODE.map((l, n) => (
          <li
            key={n}
            className={`flex gap-3 truncate px-3 ${
              l.k === "-" ? "bg-ink/5 text-muted" : l.k === "+" ? "bg-volt/10 text-volt" : "text-ink/50"
            }`}
          >
            <span className="w-4 shrink-0 select-none text-right text-ink/25">{n + 1}</span>
            <span className={`truncate ${l.k === "-" ? "line-through decoration-ink/40" : ""}`}>
              {l.k ? `${l.k} ` : "  "}
              {l.t}
            </span>
          </li>
        ))}
      </ol>
      <div className="sv-float mx-3 mb-3 rounded-lg border border-ink/10 bg-raised p-2.5 font-sans">
        <p className="text-[10.5px] leading-snug text-ink/90">Start the reduce at 0, or an empty cart throws. Then add a test for it.</p>
      </div>
    </div>
  );
}

function Alerts() {
  return (
    <div className="absolute inset-[8%] flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-void">
      <div className="flex items-center gap-2.5 border-b border-ink/10 px-3.5 py-2.5">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-volt/15 text-volt">
          <WhatsAppIcon className="h-3.5 w-3.5" color="currentColor" />
        </span>
        <div className="leading-tight">
          <p className="text-xs font-semibold">SiteBlitz Job Alerts</p>
          <p className="text-[10px] text-muted">WhatsApp group</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-end gap-2 p-3.5">
        {[0, 1].map((i) => (
          <div key={i} className={`rounded-2xl rounded-bl-sm bg-surface p-3 ${i === 1 ? "sv-float" : ""}`}>
            <div className="space-y-1.5">
              <Bar w={i ? "62%" : "74%"} tone="bg-ink/25" />
              <Bar w={i ? "84%" : "90%"} />
            </div>
            <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-volt px-2.5 py-1 text-[9.5px] font-semibold text-void">
              Apply on the employer&apos;s site ↗
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Care() {
  const rows = ["Backups", "Updates kept current", "Uptime and SSL", "Speed re-check", "Monthly note"];
  return (
    <div className="absolute inset-[9%] flex flex-col justify-center gap-2">
      {rows.map((r, i) => (
        <div key={r} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-void px-3.5 py-2.5">
          <span
            className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
              i < 3 ? "bg-volt text-void" : i === 3 ? "sv-pulse border border-volt text-volt" : "border border-ink/20 text-transparent"
            }`}
          >
            ✓
          </span>
          <span className="text-xs text-ink/85">{r}</span>
        </div>
      ))}
    </div>
  );
}

const ART: Record<VisualId, ComponentType> = {
  websites: Websites,
  seo: Seo,
  apps: Apps,
  chat: Chat,
  crm: Crm,
  marketing: Marketing,
  career: Career,
  devsupport: DevSupport,
  alerts: Alerts,
  care: Care,
};

/** Fragment scale on wide screens: "lg" (panels, page heroes) draws it 1.3x so a big frame shows bigger UI instead of
 *  more empty ground; "xs" (quarter-width bento cards) draws it 0.78x so nothing is cut. */
const SCALE = { xs: "lg:[zoom:0.78]", sm: "", lg: "lg:[zoom:1.3]" } as const;

/** The framed visual. Fills its parent; give the parent a height or an aspect ratio. */
export function ServiceVisual({ id, size = "sm", className = "" }: { id: VisualId; size?: keyof typeof SCALE; className?: string }) {
  const Art = ART[id];
  return (
    <div aria-hidden className={`sv relative h-full w-full overflow-hidden ${className}`}>
      <div className={`absolute inset-0 ${SCALE[size]}`}>
        <Art />
      </div>
    </div>
  );
}
