// WhatsApp-ready text. WhatsApp formatting: *bold*, _italic_. The owner copies these into his groups himself;
// nothing here sends anything.
import { CATEGORIES, CATEGORY, experienceText, salaryText, whyGood } from './rules.mjs';

export const BRAND = 'SiteBlitz Job Radar';
export const SAFETY = 'Free alerts. Never pay anyone to apply for a job.';
// The public WhatsApp group (src/lib/brand.ts JOB_ALERTS.whatsapp, owner 2026-12-03). The digest and every single
// message end with it, so a forwarded message brings the reader into the group.
export const GROUP_LINK = 'https://chat.whatsapp.com/BdmPOTa6ZPa4KxXx4svyjs';
export const JOIN_LINE = `Join SiteBlitz Job Alerts: ${GROUP_LINK}`;

const IST = 'Asia/Kolkata';
export const istDate = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: IST, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ms);
const istLong = (ms) => new Intl.DateTimeFormat('en-GB', { timeZone: IST, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }).format(ms);
const istTime = (ms) => new Intl.DateTimeFormat('en-GB', { timeZone: IST, hour: '2-digit', minute: '2-digit', hour12: false }).format(ms);

// "Bengaluru, Karnataka, India · Mumbai, India · Remote" → at most 3 places, 70 characters.
export function placeText(job) {
  const parts = [...new Set(String(job.location ?? '').split(/\s*[·|;]\s*/).map((p) => p.trim()).filter(Boolean))]
    // Feeds list every allowed country ("Albania, Algeria, Angola, ..."): say how many, and that India is one.
    .map((p) => (p.split(',').length > 5 ? `${p.split(',').length} countries${/india/i.test(p) ? ' incl. India' : ''}` : p));
  let text = parts.slice(0, 3).join(' · ') + (parts.length > 3 ? ` +${parts.length - 3} more` : '');
  if (job.locClass === 'open' && !/india/i.test(text)) text = `${text} (open to India)`;
  return text.length > 70 ? `${text.slice(0, 67)}...` : text;
}

const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').replace(/[*_~`]/g, '').trim();

// Sources spell it FullTime, full_time, Full-Time, "full-time": one spelling in the message.
const EMPLOYMENT = { fulltime: 'Full-time', parttime: 'Part-time', intern: 'Internship', internship: 'Internship', contract: 'Contract', contractor: 'Contract', temporary: 'Temporary', freelance: 'Freelance' };
export function employmentText(value) {
  return String(value ?? '').split(/\s*,\s*/).map((v) => EMPLOYMENT[v.toLowerCase().replace(/[^a-z]/g, '')] ?? clean(v).replace(/_/g, ' '))
    .filter((v, i, all) => v && all.indexOf(v) === i).join(', ');
}

export function jobMessage(job, nowMs) {
  const cat = CATEGORY[job.category];
  const lines = [
    `${cat.emoji} *${clean(job.title)}*`,
    `🏢 ${clean(job.company)}`,
    `📍 ${clean(placeText(job))}`,
    `💼 Experience: ${experienceText(job)}`,
  ];
  const pay = salaryText(job);
  if (pay) lines.push(`💰 Salary: ${clean(pay)}`);
  if (job.employment) lines.push(`🕘 ${employmentText(job.employment)}`);
  lines.push(`✅ ${whyGood(job, nowMs)}`);
  if (job.says) lines.push(`ℹ️ ${clean(job.says)}`);
  lines.push(`👉 Apply: ${job.url}`);
  if (job.via) lines.push(`_Source: ${job.via}_`);
  lines.push(JOIN_LINE);
  return lines.join('\n');
}

// One message for the whole day, grouped by category in the owner's order.
export function digest(jobs, nowMs) {
  const head = [`*${BRAND} · ${istLong(nowMs)}*`, `${jobs.length} fresh jobs · direct apply links`, `_${SAFETY}_`];
  const blocks = [];
  for (const c of CATEGORIES) {
    const list = jobs.filter((j) => j.category === c.id);
    if (!list.length) continue;
    const rows = list.map((j, i) => {
      const bits = [clean(placeText(j)), experienceText(j)];
      const pay = salaryText(j);
      if (pay) bits.push(clean(pay));
      return `${i + 1}. *${clean(j.title)}* · ${clean(j.company)}\n   ${bits.join(' · ')}\n   ${j.url}${j.via ? ` _(via ${j.via})_` : ''}`;
    });
    blocks.push(`${c.emoji} *${c.label}* (${list.length})\n${rows.join('\n')}`);
  }
  return [head.join('\n'), ...blocks, JOIN_LINE].join('\n\n');
}

// The file the owner opens: the digest first, then every single message, separated so each is easy to copy.
export function queueFile(jobs, nowMs, { runLabel } = {}) {
  const sep = '\n\n----------\n\n';
  return [
    `##### ${BRAND} · run ${runLabel ?? istTime(nowMs)} IST · ${jobs.length} jobs`,
    '',
    '=== DAILY DIGEST (one message, grouped by category) ===',
    '',
    digest(jobs, nowMs),
    '',
    '=== SINGLE MESSAGES (one job each) ===',
    '',
    jobs.map((j) => jobMessage(j, nowMs)).join(sep),
    '',
  ].join('\n');
}

export { istTime };
