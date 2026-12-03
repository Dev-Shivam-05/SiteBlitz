#!/usr/bin/env node
// SiteBlitz Job Radar: one run = read every source, keep fresh real roles with a working direct apply link, pick the
// top N per category, and write the WhatsApp queue. It never sends anything; the owner posts the queue himself.
//
//   node bots/job-radar/run.mjs [--top 8] [--dry] [--no-check] [--boards-only] [--feeds-only] [--max-companies N]
//
// --dry       write out/dry-run/ instead of out/ and do not mark roles as posted (the next run can pick them again)
// --no-check  skip the live apply-link check (tests and quick looks only; a real queue always checks)
import { readFileSync, writeFileSync, existsSync, appendFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { checkLink } from './http.mjs';
import { CATEGORIES, MAX_AGE_DAYS, WIDE_AGE_DAYS, dedupe, dropReason, enrich, fingerprint, rankByCategory, score, salaryText, experienceText, whyGood } from './rules.mjs';
import { FEEDS, readBoard, readPartners } from './sources.mjs';
import { openStore } from './store.mjs';
import { istDate, istTime, jobMessage, queueFile } from './whatsapp.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const OUT_DIR = join(HERE, 'out');
export const DB_FILE = join(HERE, 'data', 'radar.db');

function args(argv) {
  const a = { top: 8, dry: false, check: true, boards: true, feeds: true, maxCompanies: Infinity };
  for (let i = 0; i < argv.length; i++) {
    const k = argv[i];
    if (k === '--top') a.top = Math.max(1, Number(argv[++i]) || 8);
    else if (k === '--dry') a.dry = true;
    else if (k === '--no-check') a.check = false;
    else if (k === '--boards-only') a.feeds = false;
    else if (k === '--feeds-only') a.boards = false;
    else if (k === '--max-companies') a.maxCompanies = Number(argv[++i]) || Infinity;
  }
  return a;
}

const log = (...m) => console.log(`[${new Date().toISOString().slice(11, 19)}]`, ...m);

async function readAll(opt, store, nowMs) {
  const perSource = {};
  const errors = [];
  const jobs = [];
  const tasks = [];
  if (opt.boards) {
    const { companies } = JSON.parse(readFileSync(join(HERE, 'companies.json'), 'utf8'));
    for (const c of companies.slice(0, opt.maxCompanies)) {
      tasks.push(readBoard(c, { nowMs }).then((list) => {
        perSource[c.ats] = (perSource[c.ats] ?? 0) + list.length;
        jobs.push(...list);
      }, (err) => errors.push(`${c.ats}:${c.slug} ${err.message}`)));
    }
  }
  if (opt.feeds) {
    for (const f of FEEDS) {
      tasks.push((async () => {
        // A feed whose terms limit how often it is read is reused from the last read inside that window.
        const cached = store.feed(f.name);
        if (cached && nowMs - cached.readAt < f.everyHours * 3600 * 1000) {
          perSource[f.name] = cached.jobs.length;
          jobs.push(...cached.jobs);
          return;
        }
        try {
          const list = await f.read();
          store.saveFeed(f.name, nowMs, list);
          perSource[f.name] = list.length;
          jobs.push(...list);
        } catch (err) {
          errors.push(`${f.name} ${err.message}`);
          if (cached) jobs.push(...cached.jobs); // stale is better than nothing; the 7-day rule still applies
        }
      })());
    }
  }
  await Promise.all(tasks);
  if (opt.feeds) {
    const partners = readPartners(nowMs);
    perSource.partner = partners.length;
    jobs.push(...partners);
  }
  return { jobs, perSource, errors };
}

export const PARTNER_REPEAT_DAYS = 30;
export const WIDEN_IF_FEWER_THAN = 3;
// Asked for part-time and delivery; applied to every category so no group the owner named goes out with fewer than 3
// roles when 8-14 day old ones exist. A category with 3+ fresh roles never gets older ones.
const WIDEN_CATEGORIES = CATEGORIES.map((c) => c.id);

// Rules for one role: null = keep, else the drop reason. Already-posted is part of it so every path agrees.
function judge(j, store, nowMs, maxAgeDays) {
  const why = dropReason(j, nowMs, { maxAgeDays });
  if (why) return why;
  if (j.evergreen ? store.postedWithin(j, PARTNER_REPEAT_DAYS, nowMs) : store.wasPosted(j)) return 'already-posted';
  return null;
}

export function filterJobs(raw, store, nowMs) {
  const drops = {};
  const kept = [];
  const lateCandidates = [];
  for (const r of raw) {
    const j = enrich(r);
    j.fp = fingerprint(j);
    const why = judge(j, store, nowMs, MAX_AGE_DAYS);
    if (why) {
      drops[why.replace(/:.*/, '')] = (drops[why.replace(/:.*/, '')] ?? 0) + 1;
      if (why.startsWith('scam:')) drops[why] = (drops[why] ?? 0) + 1;
      if (why === 'old' && WIDEN_CATEGORIES.includes(j.category)) lateCandidates.push(j);
      continue;
    }
    j.score = score(j, nowMs);
    kept.push(j);
  }
  // Rare groups (part-time, delivery, ...): with fewer than 3 from the last 7 days, roles from days 8-14 fill in.
  // `late` keeps the rest of them for run()'s second pass, used when live link checks leave a group under 3.
  const widened = {};
  const late = lateCandidates.filter((j) => !judge(j, store, nowMs, WIDE_AGE_DAYS));
  for (const j of late) {
    j.score = score(j, nowMs);
    j.widened = true;
  }
  for (const cat of WIDEN_CATEGORIES) {
    if (new Set(kept.filter((j) => j.category === cat).map((j) => j.fp)).size >= WIDEN_IF_FEWER_THAN) continue;
    const extra = late.filter((j) => j.category === cat);
    kept.push(...extra);
    if (extra.length) widened[cat] = extra.length;
  }
  return { kept, drops, widened, late: late.filter((j) => !kept.includes(j)) };
}

// Checks candidates best-first until each category has `want(cat)` roles with a live apply link.
// `picked` may already hold roles (second pass); their count is kept.
async function pickWithLiveLinks(groups, want, check, picked = {}, linkFails = []) {
  await Promise.all(Object.entries(groups).map(async ([cat, list]) => {
    picked[cat] ??= [];
    const target = typeof want === 'function' ? want(cat) : want;
    let i = 0;
    while (picked[cat].length < target && i < list.length) {
      const batch = list.slice(i, i + (target - picked[cat].length) + 2);
      i += batch.length;
      const results = check ? await Promise.all(batch.map((j) => checkLink(j.url))) : batch.map(() => ({ ok: true, status: 'not-checked' }));
      batch.forEach((j, k) => {
        const r = results[k];
        if (r.ok && picked[cat].length < target) picked[cat].push({ ...j, link: { status: r.status, checkedAt: new Date().toISOString() } });
        else if (!r.ok) linkFails.push(`${r.status}${r.closed ? ' (closed)' : ''} ${j.url}`);
      });
    }
  }));
  return { picked, linkFails };
}

export async function run(argv = process.argv.slice(2)) {
  const opt = args(argv);
  const nowMs = Date.now();
  const store = openStore(DB_FILE);
  log(`reading sources (boards: ${opt.boards}, feeds: ${opt.feeds})`);
  const { jobs: raw, perSource, errors } = await readAll(opt, store, nowMs);
  log(`read ${raw.length} roles from ${Object.keys(perSource).length} source types, ${errors.length} source errors`);

  const { kept, drops, widened, late } = filterJobs(raw, store, nowMs);
  const unique = dedupe(kept);
  log(`kept ${kept.length} after rules, ${unique.length} after de-duplication; 8-14 day fill-ins: ${JSON.stringify(widened)}`);

  const groups = rankByCategory(unique, { top: opt.top });
  const { picked, linkFails } = await pickWithLiveLinks(groups, opt.top, opt.check);
  // Second pass: a group that the live link check left under 3 takes 8-14 day roles until it has 3.
  const short = CATEGORIES.map((c) => c.id).filter((c) => (picked[c] ?? []).length < WIDEN_IF_FEWER_THAN);
  if (short.length) {
    const used = new Set(Object.values(picked).flat().map((j) => j.fp));
    const extra = dedupe(late.filter((j) => short.includes(j.category) && !used.has(j.fp)));
    const g2 = rankByCategory(extra, { top: WIDEN_IF_FEWER_THAN });
    const only = Object.fromEntries(short.map((c) => [c, g2[c] ?? []]));
    await pickWithLiveLinks(only, WIDEN_IF_FEWER_THAN, opt.check, picked, linkFails);
    for (const c of short) {
      const added = picked[c].filter((j) => j.widened).length;
      if (added) widened[`${c}:after-link-check`] = added;
    }
  }
  const queue = CATEGORIES.flatMap((c) => picked[c.id] ?? []);
  log(`queued ${queue.length} roles; ${linkFails.length} candidates failed the live link check`);

  // A dry run writes beside the real queue, never into it: the owner's whatsapp-<date>.txt only holds roles that
  // were marked as posted.
  const outDir = opt.dry ? join(OUT_DIR, 'dry-run') : OUT_DIR;
  mkdirSync(outDir, { recursive: true });
  const day = istDate(nowMs);
  const txtName = `whatsapp-${day}.txt`;
  const txtPath = join(outDir, txtName);
  if (queue.length) {
    const block = queueFile(queue, nowMs);
    if (existsSync(txtPath)) appendFileSync(txtPath, `\n\n${block}`);
    else writeFileSync(txtPath, block);
  }
  const perCategory = Object.fromEntries(CATEGORIES.map((c) => [c.id, (picked[c.id] ?? []).length]));
  const latest = {
    runAt: new Date(nowMs).toISOString(),
    runIst: `${day} ${istTime(nowMs)}`,
    dry: opt.dry,
    linkCheck: opt.check,
    counts: { read: raw.length, keptAfterRules: kept.length, unique: unique.length, queued: queue.length, perCategory, perSource, drops, widened },
    sourceErrors: errors,
    linkFails,
    queueFile: queue.length ? txtName : null,
    jobs: queue.map((j) => ({
      key: j.key, category: j.category, title: j.title, company: j.company, location: j.location, remote: j.locClass === 'open' || j.remote,
      experience: experienceText(j), salary: salaryText(j), employment: j.employment ?? null, postedAt: new Date(j.postedMs).toISOString(),
      score: j.score, why: whyGood(j, nowMs), url: j.url, source: j.source, via: j.via, link: j.link, evergreen: Boolean(j.evergreen),
      widened: Boolean(j.widened), message: jobMessage(j, nowMs),
    })),
  };
  writeFileSync(join(outDir, 'latest.json'), `${JSON.stringify(latest, null, 1)}\n`);
  if (!opt.dry && queue.length) store.markPosted(queue, { queuedAt: new Date(nowMs).toISOString(), queueFile: txtName });
  const shown = opt.dry ? 'out/dry-run' : 'out';
  log(`per category: ${CATEGORIES.map((c) => `${c.id}=${perCategory[c.id]}`).join(' ')}`);
  log(`wrote ${shown}/latest.json${queue.length ? ` and ${shown}/${txtName}` : ''}; posted store now ${store.postedCount()} roles${opt.dry ? ' (dry run: nothing marked)' : ''}`);
  store.close();
  return latest;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  run().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
