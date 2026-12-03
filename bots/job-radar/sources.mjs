// Every source the radar reads. All are public, keyless, documented feeds or public ATS job-board APIs; nothing is
// scraped from HTML and nothing needs a login. Terms that shape this file (checked 2026-12-03, see README):
// - Remotive: link back to the Remotive URL and name Remotive; at most 4 reads a day; jobs arrive 24 h late.
// - Remote OK: link back to the Remote OK URL and name "Remote OK"; no logo.
// - Himalayas: data refreshes once a day; link back and name "Himalayas".
// - Jobicy: at most one read an hour; credit Jobicy with a direct link; apply buttons go to the feed's job URL.
// - Arbeitnow: free public API; remote roles only (it is a Europe board).
// - Company ATS boards (Greenhouse, Lever, Ashby, Workable, SmartRecruiters, Recruitee, Workday): public job-board
//   APIs meant for career pages; the apply link is the company's own job page.
// Every reader returns radar jobs:
// { key, source, via, company, title, location, remote, text, url, postedMs, employment, salary, tags[] }
import { readFileSync } from 'node:fs';
import { getJson, getText } from './http.mjs';

const DAY_MS = 24 * 3600 * 1000;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: "'", lsquo: "'", ndash: '-', mdash: '-', hellip: '...' };
export function htmlToText(html) {
  return String(html ?? '')
    .replace(/<(p|br|li|div|h\d|tr)\b[^>]*>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
      if (e[0] !== '#') return ENTITIES[e.toLowerCase()] ?? m;
      return String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1)));
    })
    .replace(/[ \t]+/g, ' ')
    .replace(/\n\s*\n\s*\n+/g, '\n\n')
    .trim();
}

const ms = (v) => {
  if (v == null || v === '') return null;
  if (typeof v === 'number') return v < 1e12 ? v * 1000 : v; // seconds or milliseconds
  const t = Date.parse(v);
  return Number.isNaN(t) ? null : t;
};
const REMOTE_WORD = /\b(remote|work from home|wfh|anywhere|worldwide|distributed)\b/i;

// ---------- company ATS boards ----------

export function boardUrl(c) {
  switch (c.ats) {
    case 'greenhouse': return `https://boards-api.greenhouse.io/v1/boards/${c.slug}/jobs?content=true`;
    case 'lever': return `https://api.lever.co/v0/postings/${c.slug}?mode=json`;
    case 'ashby': return `https://api.ashbyhq.com/posting-api/job-board/${c.slug}?includeCompensation=true`;
    case 'smartrecruiters': return `https://api.smartrecruiters.com/v1/companies/${c.slug}/postings?limit=100`;
    case 'workable': return `https://apply.workable.com/api/v1/widget/accounts/${c.slug}`;
    case 'recruitee': return `https://${c.slug}.recruitee.com/api/offers/`;
    case 'workday': return `https://${c.slug}.${c.wd}.myworkdayjobs.com/wday/cxs/${c.slug}/${c.site}/jobs`;
    default: throw new Error(`unknown ATS ${c.ats}`);
  }
}

const boardJob = (c, id, f) => ({
  key: `${c.ats}:${c.slug}:${id}`, source: c.ats, via: null, company: c.name, tags: [], salary: null,
  remote: REMOTE_WORD.test(f.location ?? ''), ...f,
});

export const fromGreenhouse = (c, body) => (body?.jobs ?? []).map((j) => boardJob(c, j.id, {
  title: j.title ?? '', location: j.location?.name ?? '',
  // Greenhouse sends the description as escaped HTML: decode once to HTML, once more to text.
  text: htmlToText(htmlToText(j.content ?? '')), url: j.absolute_url,
  postedMs: ms(j.first_published ?? j.updated_at), employment: null,
  tags: (j.departments ?? []).map((d) => d.name).filter(Boolean),
}));

function leverSalary(r) {
  if (!r || (r.min == null && r.max == null)) return null;
  // Lever intervals look like "per-year-salary" or "per-month-salary".
  return { min: r.min ?? null, max: r.max ?? null, currency: r.currency ?? null, period: String(r.interval ?? '').match(/hour|day|week|month|year/)?.[0] ?? null };
}
export const fromLever = (c, body) => (Array.isArray(body) ? body : []).map((j) => boardJob(c, j.id, {
  title: j.text ?? '',
  location: [j.categories?.location, ...(j.categories?.allLocations ?? []), j.workplaceType === 'remote' ? 'Remote' : null].filter(Boolean).join(' · '),
  text: [j.descriptionPlain, ...(j.lists ?? []).map((l) => `${l.text}\n${htmlToText(l.content)}`), j.additionalPlain].filter(Boolean).join('\n'),
  url: j.hostedUrl, postedMs: j.createdAt ?? null, employment: j.categories?.commitment ?? null,
  tags: [j.categories?.team, j.categories?.department].filter(Boolean), salary: leverSalary(j.salaryRange),
}));

export const fromAshby = (c, body) => (body?.jobs ?? []).filter((j) => j.isListed !== false).map((j) => boardJob(c, j.id, {
  title: j.title ?? '',
  location: [j.location, ...(j.secondaryLocations ?? []).map((l) => l.location), j.isRemote ? 'Remote' : null].filter(Boolean).join(' · '),
  text: j.descriptionPlain ?? htmlToText(j.descriptionHtml ?? ''), url: j.jobUrl, postedMs: ms(j.publishedAt),
  employment: j.employmentType ?? null, tags: [j.department, j.team].filter(Boolean),
  salary: j.compensation?.compensationTierSummary ? { summary: j.compensation.compensationTierSummary } : null,
}));

export const fromSmartRecruiters = (c, body) => (body?.content ?? []).map((j) => boardJob(c, j.id, {
  title: j.name ?? '',
  location: [j.location?.fullLocation ?? [j.location?.city, j.location?.country === 'in' ? 'India' : j.location?.country].filter(Boolean).join(', '), j.location?.remote ? 'Remote' : null].filter(Boolean).join(' · '),
  text: '', url: `https://jobs.smartrecruiters.com/${c.slug}/${j.id}`, postedMs: ms(j.releasedDate),
  employment: j.typeOfEmployment?.label ?? null, tags: [j.department?.label, j.function?.label].filter(Boolean),
  experienceLabel: j.experienceLevel?.label ?? null,
}));

export const fromWorkable = (c, body) => (body?.jobs ?? []).map((j) => boardJob(c, j.shortcode, {
  title: j.title ?? '',
  location: [j.city, j.state, j.country, ...(j.locations ?? []).map((l) => l.country), j.telecommuting ? 'Remote' : null].filter(Boolean).join(' · '),
  text: htmlToText(j.description ?? ''), url: j.url ?? j.shortlink, postedMs: ms(j.published_on ?? j.created_at),
  employment: j.employment_type ?? null, tags: [j.department].filter(Boolean), experienceLabel: j.experience ?? null,
}));

const recruiteeMs = (s) => (s ? ms(String(s).replace(' UTC', 'Z').replace(' ', 'T')) : null);
export const fromRecruitee = (c, body) => (body?.offers ?? []).filter((j) => (j.status ?? 'published') === 'published').map((j) => boardJob(c, j.id, {
  title: j.title ?? '',
  location: [j.location, ...(j.locations ?? []).map((l) => [l.city, l.country].filter(Boolean).join(', ')), j.remote ? 'Remote' : null].filter(Boolean).join(' · '),
  text: htmlToText(`${j.description ?? ''}\n${j.requirements ?? ''}`), url: j.careers_url, postedMs: recruiteeMs(j.published_at ?? j.created_at),
  employment: j.employment_type_code ?? null, tags: [j.department].filter(Boolean),
}));

// Workday says "Posted Today", "Posted Yesterday", "Posted 6 Days Ago" or "Posted 30+ Days Ago".
export function workdayAgeDays(text) {
  const s = String(text ?? '');
  if (/today/i.test(s)) return 0;
  if (/yesterday/i.test(s)) return 1;
  const n = s.match(/(\d+)\+?\s*days?\s*ago/i);
  if (!n) return null;
  return /\+/.test(s) ? Number(n[1]) + 1 : Number(n[1]);
}
export const fromWorkday = (c, postings, nowMs) => postings.map((j) => {
  const age = workdayAgeDays(j.postedOn);
  return boardJob(c, j.externalPath, {
    title: j.title ?? '', location: j.locationsText ?? '', text: '',
    url: `https://${c.slug}.${c.wd}.myworkdayjobs.com/en-US/${c.site}${j.externalPath}`,
    postedMs: age == null ? null : nowMs - age * DAY_MS, employment: null, dayOnly: true,
  });
});

export const WORKDAY_PAGE = 20;
export const WORKDAY_MAX_PAGES = 5;
export async function readBoard(c, { nowMs = Date.now() } = {}) {
  const url = boardUrl(c);
  if (c.ats !== 'workday') {
    const body = await getJson(`${c.ats}:${c.slug}`, url);
    return { greenhouse: fromGreenhouse, lever: fromLever, ashby: fromAshby, smartrecruiters: fromSmartRecruiters, workable: fromWorkable, recruitee: fromRecruitee }[c.ats](c, body);
  }
  // Workday lists newest first only when asked; "Posted 30+ Days Ago" rows stop the paging early.
  const postings = [];
  for (let page = 0; page < WORKDAY_MAX_PAGES; page++) {
    const body = await getJson(`workday:${c.slug}`, url, {
      method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ appliedFacets: {}, limit: WORKDAY_PAGE, offset: page * WORKDAY_PAGE, searchText: '' }),
    });
    const rows = body?.jobPostings ?? [];
    postings.push(...rows);
    if (rows.length < WORKDAY_PAGE || postings.length >= (body?.total ?? Infinity)) break;
    if (rows.every((r) => (workdayAgeDays(r.postedOn) ?? 99) > 7)) break;
  }
  return fromWorkday(c, postings, nowMs);
}

// ---------- public job feeds ----------

const feedJob = (f) => ({ tags: [], salary: null, remote: true, employment: null, ...f });

// Remotive: the whole public feed is one call (about 20 roles; the public API is a 24 h delayed sample).
export const fromRemotive = (body) => (body?.jobs ?? []).map((j) => feedJob({
  key: `remotive:${j.id}`, source: 'remotive', via: 'Remotive', company: j.company_name ?? '', title: j.title ?? '',
  location: `Remote · ${j.candidate_required_location || 'not stated'}`, text: htmlToText(j.description),
  url: j.url, postedMs: ms(j.publication_date ? `${j.publication_date}Z` : null), employment: j.job_type ?? null,
  tags: [j.category, ...(j.tags ?? [])].filter(Boolean), salary: j.salary ? { summary: j.salary } : null,
}));
export async function readRemotive() {
  return fromRemotive(await getJson('remotive', 'https://remotive.com/api/remote-jobs'));
}

// Remote OK: element 0 is the legal notice. Salaries are yearly USD; 0 means not given.
export const fromRemoteOk = (body) => (Array.isArray(body) ? body.slice(1) : []).filter((j) => j?.id).map((j) => feedJob({
  key: `remoteok:${j.id}`, source: 'remoteok', via: 'Remote OK', company: j.company ?? '', title: j.position ?? '',
  location: `Remote · ${j.location || 'not stated'}`, text: htmlToText(j.description), url: j.url,
  postedMs: ms(j.epoch ?? j.date), tags: j.tags ?? [],
  salary: j.salary_min || j.salary_max ? { min: j.salary_min || null, max: j.salary_max || null, currency: 'USD', period: 'year' } : null,
}));
export async function readRemoteOk() {
  return fromRemoteOk(await getJson('remoteok', 'https://remoteok.com/api'));
}

// Arbeitnow is a Europe board: only its remote roles are useful here.
export const fromArbeitnow = (body) => (body?.data ?? []).filter((j) => j.remote).map((j) => feedJob({
  key: `arbeitnow:${j.slug}`, source: 'arbeitnow', via: 'Arbeitnow', company: j.company_name ?? '', title: j.title ?? '',
  location: `Remote · ${j.location || 'not stated'}`, text: htmlToText(htmlToText(j.description)), url: j.url,
  postedMs: ms(j.created_at), employment: (j.job_types ?? []).join(', ') || null, tags: j.tags ?? [],
}));
export async function readArbeitnow() {
  const out = [];
  for (let page = 1; page <= 3; page++) {
    const body = await getJson('arbeitnow', `https://www.arbeitnow.com/api/job-board-api?page=${page}`);
    out.push(...fromArbeitnow(body));
    if (!body?.links?.next) break;
  }
  return out;
}

// Himalayas: one search per category; only roles open to India (no country list, or India on it).
// [search words, employment type or ''].
export const HIMALAYAS_QUERIES = [['software engineer', ''], ['developer', ''], ['UI UX designer', ''], ['product designer', ''],
  ['graphic designer', ''], ['video editor', ''], ['sales', ''], ['business development', ''], ['marketing', ''],
  ['customer support', ''], ['customer success', ''], ['India', ''], ['', 'Intern'], ['', 'Part Time']];
const PERIOD = { hourly: 'hour', weekly: 'week', monthly: 'month', annual: 'year', yearly: 'year' };
export const openToIndia = (j) => !j.locationRestrictions?.length || j.locationRestrictions.includes('India');
export const fromHimalayas = (body) => (body?.jobs ?? []).filter(openToIndia).map((j) => feedJob({
  key: `himalayas:${j.guid}`, source: 'himalayas', via: 'Himalayas', company: j.companyName ?? '', title: j.title ?? '',
  location: `Remote · ${j.locationRestrictions?.length ? j.locationRestrictions.join(', ') : 'Worldwide'}`,
  text: htmlToText(j.description ?? j.excerpt ?? ''), url: j.applicationLink ?? j.guid, postedMs: ms(j.pubDate),
  employment: j.employmentType ?? null, tags: [...(j.parentCategories ?? []), ...(j.categories ?? []).slice(0, 6)],
  salary: j.minSalary != null || j.maxSalary != null ? { min: j.minSalary ?? null, max: j.maxSalary ?? null, currency: j.currency ?? 'USD', period: PERIOD[j.salaryPeriod] ?? null } : null,
  experienceLabel: (j.seniority ?? []).join(', ') || null,
}));
export async function readHimalayas() {
  const jobs = new Map();
  for (const [q, type] of HIMALAYAS_QUERIES) {
    const body = await getJson('himalayas', `https://himalayas.app/jobs/api/search?q=${encodeURIComponent(q)}${type ? `&employment_type=${encodeURIComponent(type)}` : ''}&sort=recent`);
    for (const j of fromHimalayas(body)) jobs.set(j.key, j);
  }
  return [...jobs.values()];
}

// Jobicy unified endpoint: the 100 newest roles, then the 100 newest with an India/APAC location.
export const fromJobicy = (body) => (body?.jobs ?? []).map((j) => feedJob({
  key: `jobicy:${j.id}`, source: 'jobicy', via: 'Jobicy', company: j.companyName ?? '', title: htmlToText(j.jobTitle ?? ''),
  location: `Remote · ${j.jobGeo || 'not stated'}`, text: htmlToText(j.jobDescription ?? j.jobExcerpt ?? ''), url: j.url,
  postedMs: ms(j.pubDate), employment: Array.isArray(j.jobType) ? j.jobType.join(', ') : (j.jobType ?? null),
  tags: j.jobIndustry ?? [], experienceLabel: j.jobLevel ?? null,
  salary: j.salaryMin || j.salaryMax || j.annualSalaryMin || j.annualSalaryMax
    ? { min: j.salaryMin ?? j.annualSalaryMin ?? null, max: j.salaryMax ?? j.annualSalaryMax ?? null, currency: j.salaryCurrency ?? 'USD', period: j.salaryPeriod ?? 'year' }
    : null,
}));
export async function readJobicy() {
  const out = new Map();
  for (const query of ['', '&geo=india', '&type=part-time', '&industry=design-multimedia']) {
    const body = await getJson('jobicy', `https://jobicy.com/api/jobs?limit=100${query}`);
    for (const j of fromJobicy(body)) out.set(j.key, j);
  }
  return [...out.values()];
}

// ---------- India blue-collar, design and part-time sources (added 2026-12-03) ----------

// amazon.jobs: the site's own public search JSON (robots.txt allows it for every agent except /internal). India only.
// Queries chosen for the groups that were empty: delivery/warehouse, customer service (incl. work from home),
// design, interns.
export const AMAZON_QUERIES = ['delivery associate', 'warehouse associate', 'fulfillment associate', 'customer service associate',
  'virtual customer service', 'work from home', 'part time', 'graphic designer', 'ux designer', 'intern'];
export const fromAmazon = (body) => (body?.jobs ?? []).map((j) => feedJob({
  key: `amazon:${j.id_icims ?? j.id}`, source: 'amazon', via: null, company: 'Amazon', title: j.title ?? '',
  // "Bengaluru, Karnataka, IND": the country code is spelled out so the India rule can see it.
  location: `${j.normalized_location ?? j.location ?? ''}${j.country_code === 'IND' ? ', India' : ''}`.replace(/, IND, India$/, ', India'),
  remote: /virtual|work from home|\bwfh\b|remote/i.test(`${j.title} ${(j.locations ?? []).join(' ')}`),
  text: htmlToText(`${j.description ?? ''}\n${j.basic_qualifications ?? ''}\n${j.preferred_qualifications ?? ''}`),
  url: j.job_path ? `https://www.amazon.jobs${j.job_path}` : null, postedMs: ms(String(j.posted_date ?? '').replace(/\s+/g, ' ')),
  employment: j.job_schedule_type ?? null, tags: [j.job_category, j.business_category].filter(Boolean),
}));
export async function readAmazon() {
  const out = new Map();
  for (const q of AMAZON_QUERIES) {
    const body = await getJson('amazon.jobs', `https://www.amazon.jobs/en/search.json?base_query=${encodeURIComponent(q)}&loc_query=India&country=IND&result_limit=50&sort=recent`);
    for (const j of fromAmazon(body)) if (j.url) out.set(j.key, j);
  }
  return [...out.values()];
}

// Working Nomads: public JSON of its newest remote roles (robots.txt allows everything). Credit + link back.
export const fromWorkingNomads = (body) => (Array.isArray(body) ? body : []).map((j) => feedJob({
  key: `workingnomads:${String(j.url ?? '').match(/\/(\d+)\/?$/)?.[1] ?? j.url}`, source: 'workingnomads', via: 'Working Nomads',
  company: j.company_name ?? '', title: j.title ?? '', location: `Remote · ${j.location || 'not stated'}`, text: htmlToText(j.description),
  url: j.url, postedMs: ms(j.pub_date), tags: [j.category_name, ...String(j.tags ?? '').split(',').map((t) => t.trim())].filter(Boolean),
}));
export async function readWorkingNomads() {
  return fromWorkingNomads(await getJson('workingnomads', 'https://www.workingnomads.com/api/exposed_jobs/'));
}

// Minimal RSS reading: items, and one tag's text inside an item (CDATA or plain).
const rssItems = (xml) => String(xml ?? '').split(/<item>/i).slice(1).map((s) => s.split(/<\/item>/i)[0]);
const rssTag = (item, tag) => {
  const m = item.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i'));
  return m ? htmlToText(m[1].replace(/^\s*<!\[CDATA\[|\]\]>\s*$/g, '')) : '';
};

// We Work Remotely: public category RSS feeds (robots.txt allows them). Titles are "Company: Role".
export const WWR_FEEDS = ['remote-design-jobs', 'remote-customer-support-jobs', 'remote-sales-and-marketing-jobs', 'all-other-remote-jobs'];
// The <region> field says "Anywhere in the World" for most posts, including "Remote - USA" ones (checked 2026-12-03:
// Cribl Houston, Abnormal Philadelphia, Clover Health). The post's first line "Headquarters: ..." carries the real
// hiring place, so it wins whenever it talks about remote work, worldwide or India; a bare company city does not.
export function wwrLocation(region, text) {
  const hq = String(text ?? '').match(/^\s*Headquarters:\s*([^\n]+)/i)?.[1]?.split(/\s+URL:/i)[0]?.trim() ?? '';
  if (hq && /remote|worldwide|anywhere|india/i.test(hq)) return `Remote · ${hq}`;
  return `Remote · ${region || 'not stated'}`;
}
export const fromWeWorkRemotely = (xml) => rssItems(xml).map((it) => {
  const full = rssTag(it, 'title');
  const cut = full.indexOf(': ');
  const link = rssTag(it, 'link') || rssTag(it, 'guid');
  const text = htmlToText(rssTag(it, 'description'));
  return feedJob({
    key: `wwr:${link.replace(/^https?:\/\/[^/]+/, '')}`, source: 'weworkremotely', via: 'We Work Remotely',
    company: cut > 0 ? full.slice(0, cut) : '', title: cut > 0 ? full.slice(cut + 2) : full,
    location: wwrLocation(rssTag(it, 'region'), text), text, url: link,
    postedMs: ms(rssTag(it, 'pubDate')), employment: rssTag(it, 'type') || null, tags: [rssTag(it, 'category')].filter(Boolean),
  });
});
export async function readWeWorkRemotely() {
  const out = [];
  for (const f of WWR_FEEDS) out.push(...fromWeWorkRemotely(await getText('weworkremotely', `https://weworkremotely.com/categories/${f}.rss`)));
  return out;
}

// Dribbble jobs RSS (design roles). Title: "<Company> is hiring for a position of <Role> in <Place>".
export const fromDribbble = (xml) => rssItems(xml).map((it) => {
  const full = rssTag(it, 'title');
  const m = full.match(/^(.*?) is hiring for a position of (.*?)(?: in (.*))?$/i);
  const link = rssTag(it, 'link');
  const place = m?.[3] ?? '';
  return feedJob({
    key: `dribbble:${link.match(/jobs\/(\d+)/)?.[1] ?? link}`, source: 'dribbble', via: 'Dribbble',
    company: m?.[1] ?? rssTag(it, 'dc:creator'), title: m?.[2] ?? full, location: place, remote: /remote|anywhere/i.test(place),
    text: htmlToText(rssTag(it, 'description')), url: link.replace(/\?source=feed$/, ''), postedMs: ms(rssTag(it, 'pubDate')),
    tags: ['Design'],
  });
});
export async function readDribbble() {
  return fromDribbble(await getText('dribbble', 'https://dribbble.com/jobs.rss'));
}

// Delivery / driver partner sign-up pages: always-open roles on the company's own site, listed in partners.json
// after a manual check of the page. They carry no posting date, so each is offered at most once every
// PARTNER_REPEAT_DAYS (run.mjs) and is link-checked live like every other role.
export function readPartners(nowMs = Date.now()) {
  const list = JSON.parse(readFileSync(new URL('./partners.json', import.meta.url), 'utf8')).partners;
  return list.map((p) => ({
    key: `partner:${p.slug}`, source: 'partner', via: null, company: p.company, title: p.title, location: p.location,
    remote: false, text: p.says ?? '', url: p.url, postedMs: nowMs, employment: p.employment, tags: [p.category],
    salary: p.pay ? { summary: `${p.pay} (as stated by ${p.company})` } : null, evergreen: true, forceCategory: p.category, says: p.says ?? null,
  }));
}

// Feeds with a read limit in their terms. `everyHours` is enforced by run.mjs through the store's source log.
// Himalayas is off: its job pages answer every automated request with a Cloudflare challenge (HTTP 403,
// cf-mitigated: challenge, checked 2026-12-03), so no Himalayas role can pass the live apply-link check, and the
// radar does not get around bot checks. readHimalayas stays for the day that changes.
export const FEEDS = [
  { name: 'remotive', read: readRemotive, everyHours: 6 },
  { name: 'remoteok', read: readRemoteOk, everyHours: 1 },
  { name: 'arbeitnow', read: readArbeitnow, everyHours: 1 },
  { name: 'jobicy', read: readJobicy, everyHours: 6 },
  { name: 'amazon', read: readAmazon, everyHours: 6 },
  { name: 'workingnomads', read: readWorkingNomads, everyHours: 6 },
  { name: 'weworkremotely', read: readWeWorkRemotely, everyHours: 6 },
  { name: 'dribbble', read: readDribbble, everyHours: 6 },
];
