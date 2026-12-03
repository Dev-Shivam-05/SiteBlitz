// node --test bots/job-radar/tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { openStore } from '../store.mjs';
import { enrich, fingerprint, DAY_MS } from '../rules.mjs';
import { jobMessage, digest, queueFile, placeText, employmentText, SAFETY, JOIN_LINE } from '../whatsapp.mjs';
import { fromGreenhouse, fromLever, fromRemoteOk, fromHimalayas, fromRemotive, workdayAgeDays } from '../sources.mjs';
import { checkLink } from '../http.mjs';

const NOW = Date.parse('2026-12-03T06:00:00Z');
const job = (over = {}) => {
  const j = enrich({
    key: 'lever:acme:1', source: 'lever', via: null, company: 'Acme', title: 'Inside Sales Executive', location: 'Ahmedabad, Gujarat, India',
    remote: false, text: '1-3 years in B2B sales.', url: 'https://jobs.lever.co/acme/1', postedMs: NOW - 2 * DAY_MS, employment: 'Full-time',
    tags: [], salary: null, ...over,
  });
  return { ...j, fp: fingerprint(j), score: 50 };
};

test('store: a queued role is never queued again (same key, same URL, or same company+title)', () => {
  const s = openStore(':memory:');
  const a = job();
  assert.equal(s.wasPosted(a), false);
  s.markPosted([a], { queueFile: 'whatsapp-2026-12-03.txt' });
  assert.equal(s.wasPosted(a), true);
  assert.equal(s.wasPosted({ ...a, key: 'remotive:77', url: 'https://other/1' }), true, 'same fingerprint from another source');
  assert.equal(s.wasPosted({ ...a, key: 'x', fp: 'other|role' }), true, 'same apply URL');
  assert.equal(s.wasPosted(job({ key: 'lever:acme:2', title: 'Graphic Designer', url: 'https://jobs.lever.co/acme/2' })), false);
  s.markPosted([a], { queueFile: 'again.txt' }); // a repeat insert is ignored, not an error
  assert.equal(s.postedCount(), 1);
  s.close();
});

test('store: feed cache round-trip', () => {
  const s = openStore(':memory:');
  assert.equal(s.feed('himalayas'), null);
  s.saveFeed('himalayas', NOW, [{ key: 'h:1' }]);
  assert.deepEqual(s.feed('himalayas'), { readAt: NOW, jobs: [{ key: 'h:1' }] });
  s.close();
});

test('WhatsApp message: role, company, place, experience, why, direct link; salary only when given', () => {
  const m = jobMessage(job(), NOW);
  assert.match(m, /^🤝 \*Inside Sales Executive\*/);
  assert.match(m, /🏢 Acme/);
  assert.match(m, /📍 Ahmedabad, Gujarat, India/);
  assert.match(m, /💼 Experience: 1-3 yrs/);
  assert.match(m, /✅ Posted 2 days ago, apply on Acme's own careers page\./);
  assert.match(m, /👉 Apply: https:\/\/jobs\.lever\.co\/acme\/1$/m);
  assert.doesNotMatch(m, /💰/);
  const paid = jobMessage(job({ salary: { min: 25000, max: 30000, currency: 'INR', period: 'month' } }), NOW);
  assert.match(paid, /💰 Salary: ₹25k-₹30k per month/);
  const feed = jobMessage(job({ source: 'remotive', via: 'Remotive', location: 'Remote · Worldwide', url: 'https://remotive.com/remote-jobs/x-1' }), NOW);
  assert.match(feed, /_Source: Remotive_$/m);
  assert.match(feed, /📍 Remote · Worldwide \(open to India\)/);
});

test('employment spelled one way', () => {
  assert.equal(employmentText('FullTime'), 'Full-time');
  assert.equal(employmentText('part_time'), 'Part-time');
  assert.equal(employmentText('Full-Time, Contract'), 'Full-time, Contract');
  assert.equal(employmentText('Freiberufler / selbstständiger'), 'Freiberufler / selbstständiger');
});

test('place text: long country lists are counted', () => {
  const countries = Array.from({ length: 40 }, (_, i) => `Country${i}`).concat('India').join(', ');
  assert.equal(placeText({ location: `Remote · ${countries}`, locClass: 'india' }), 'Remote · 41 countries incl. India');
});

test('daily digest: grouped in category order with counts and the safety line', () => {
  const jobs = [job({ title: 'Backend Engineer', key: 'a', url: 'https://x/a' }), job(), job({ title: 'Product Designer', key: 'b', url: 'https://x/b' })];
  const d = digest(jobs, NOW);
  assert.ok(d.includes(SAFETY));
  const at = (label) => d.indexOf(`*${label}* (1)`);
  assert.ok(at('IT / Software') >= 0 && at('IT / Software') < at('UI/UX Design'));
  assert.ok(at('UI/UX Design') < at('Sales / Business Development'));
  assert.match(d, /3 fresh jobs/);
  const file = queueFile(jobs, NOW);
  assert.match(file, /=== DAILY DIGEST/);
  assert.equal(file.split('👉 Apply:').length - 1, 3);
});

test('group link footer: the digest and every single message end with the join line', () => {
  assert.equal(JOIN_LINE, 'Join SiteBlitz Job Alerts: https://chat.whatsapp.com/BdmPOTa6ZPa4KxXx4svyjs');
  const jobs = [job({ title: 'Backend Engineer', key: 'a', url: 'https://x/a' }), job()];
  assert.ok(digest(jobs, NOW).endsWith(JOIN_LINE));
  for (const j of jobs) assert.ok(jobMessage(j, NOW).endsWith(JOIN_LINE));
  assert.equal(queueFile(jobs, NOW).split(JOIN_LINE).length - 1, 3);
});

test('source parsers', () => {
  const c = { name: 'Acme', ats: 'greenhouse', slug: 'acme' };
  const gh = fromGreenhouse(c, { jobs: [{ id: 5, title: 'SDE 1', location: { name: 'Pune, India' }, content: '&lt;p&gt;2+ years&lt;/p&gt;', absolute_url: 'https://boards.greenhouse.io/acme/jobs/5', first_published: '2026-12-02T10:00:00Z' }] });
  assert.equal(gh[0].key, 'greenhouse:acme:5');
  assert.equal(gh[0].text, '2+ years');
  assert.equal(gh[0].postedMs, Date.parse('2026-12-02T10:00:00Z'));
  const lv = fromLever({ ...c, ats: 'lever' }, [{ id: 'u1', text: 'Intern', hostedUrl: 'https://jobs.lever.co/acme/u1', createdAt: NOW, categories: { location: 'Gurugram', commitment: 'Internship' }, salaryRange: { min: 5000, max: 5000, currency: 'INR', interval: 'per-month-salary' } }]);
  assert.deepEqual(lv[0].salary, { min: 5000, max: 5000, currency: 'INR', period: 'month' });
  const rok = fromRemoteOk([{ legal: 'link back' }, { id: '9', company: 'Co', position: 'Dev', location: '', epoch: 1796187659, url: 'https://remoteOK.com/remote-jobs/9', salary_min: 0, salary_max: 0 }]);
  assert.equal(rok.length, 1);
  assert.equal(rok[0].via, 'Remote OK');
  assert.equal(rok[0].salary, null);
  const him = fromHimalayas({ jobs: [
    { guid: 'g1', title: 'A', companyName: 'X', locationRestrictions: [], pubDate: 1796167736 },
    { guid: 'g2', title: 'B', companyName: 'Y', locationRestrictions: ['United States'], pubDate: 1796167736 },
    { guid: 'g3', title: 'C', companyName: 'Z', locationRestrictions: ['India', 'Philippines'], pubDate: 1796167736 },
  ] });
  assert.deepEqual(him.map((j) => j.key), ['himalayas:g1', 'himalayas:g3']);
  const rem = fromRemotive({ jobs: [{ id: 3, url: 'https://remotive.com/remote-jobs/x-3', title: 'T', company_name: 'C', publication_date: '2026-11-29T18:56:57', candidate_required_location: 'Worldwide', job_type: 'part_time' }] });
  assert.equal(rem[0].postedMs, Date.parse('2026-11-29T18:56:57Z'));
  assert.equal(workdayAgeDays('Posted Today'), 0);
  assert.equal(workdayAgeDays('Posted 30+ Days Ago'), 31);
});

test('live link check: 200 passes, 404 fails, a redirect to a closed-job page fails', async () => {
  const server = createServer((req, res) => {
    if (req.url === '/ok') return res.writeHead(200, { 'content-type': 'text/html' }).end('<h1>Job</h1>');
    if (req.url === '/moved') return res.writeHead(301, { location: '/ok' }).end();
    if (req.url === '/closed') return res.writeHead(302, { location: '/board?error=true' }).end();
    if (req.url.startsWith('/board')) return res.writeHead(200).end('board');
    if (req.url === '/waf') return res.writeHead(202, { 'x-amzn-waf-action': 'challenge' }).end();
    if (req.url === '/cf') return res.writeHead(200, { 'cf-mitigated': 'challenge' }).end('Just a moment...');
    return res.writeHead(404).end('gone');
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal((await checkLink(`${base}/ok`)).ok, true);
    assert.equal((await checkLink(`${base}/moved`)).ok, true);
    assert.equal((await checkLink(`${base}/gone`)).ok, false);
    const closed = await checkLink(`${base}/closed`);
    assert.equal(closed.ok, false);
    assert.equal(closed.closed, true);
    assert.equal((await checkLink('javascript:alert(1)')).ok, false);
    const waf = await checkLink(`${base}/waf`);
    assert.equal(waf.ok, false);
    assert.equal(waf.status, 'challenge-202');
    assert.equal((await checkLink(`${base}/cf`)).ok, false);
  } finally {
    server.close();
  }
});

test('allowed sources only: no LinkedIn, Naukri, Indeed or Glassdoor anywhere in the readers', () => {
  const src = readFileSync(new URL('../sources.mjs', import.meta.url), 'utf8');
  assert.doesNotMatch(src.replace(/^\s*\/\/.*$/gm, ''), /linkedin|naukri|indeed|glassdoor|foundit|shine\.com/i);
});
