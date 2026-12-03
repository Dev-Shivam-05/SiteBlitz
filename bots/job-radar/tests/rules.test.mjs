// node --test bots/job-radar/tests/
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DAY_MS, dropReason, enrich, scamReason, locationClass, roleFunction, primaryCategory, parseExperience,
  salaryText, experienceText, fingerprint, dedupe, rankByCategory, score, whyGood, isFresher,
} from '../rules.mjs';

const NOW = Date.parse('2026-12-03T06:00:00Z');
const job = (over = {}) => enrich({
  key: 'greenhouse:acme:1', source: 'greenhouse', via: null, company: 'Acme', title: 'Backend Engineer',
  location: 'Bengaluru, India', remote: false, text: 'We build things. 2-4 years of experience with Node.js.',
  url: 'https://boards.greenhouse.io/acme/jobs/1', postedMs: NOW - DAY_MS, employment: null, tags: [], salary: null,
  ...over,
});

test('freshness: 6 days kept, 8 days dropped, no date dropped', () => {
  assert.equal(dropReason(job({ postedMs: NOW - 6 * DAY_MS }), NOW), null);
  assert.equal(dropReason(job({ postedMs: NOW - 8 * DAY_MS }), NOW), 'old');
  assert.equal(dropReason(job({ postedMs: null }), NOW), 'no-date');
});

test('needs a real company, an http(s) apply link and a real opening', () => {
  assert.equal(dropReason(job({ company: '' }), NOW), 'no-company');
  assert.equal(dropReason(job({ company: 'Confidential' }), NOW), 'no-company');
  assert.equal(dropReason(job({ url: 'mailto:hr@acme.com' }), NOW), 'no-link');
  assert.equal(dropReason(job({ title: 'General Application - Engineering' }), NOW), 'not-an-opening');
  assert.equal(dropReason(job({ title: 'Test Jerin' }), NOW), 'not-an-opening');
});

test('executives are dropped, senior and lead roles are kept', () => {
  assert.equal(dropReason(job({ title: 'VP, Sales' }), NOW), 'executive');
  assert.equal(dropReason(job({ title: 'Director of Engineering' }), NOW), 'executive');
  assert.equal(dropReason(job({ title: 'Senior Backend Engineer' }), NOW), null);
  assert.equal(dropReason(job({ title: 'Delivery Partner' }), NOW), null); // "partner" is not an executive word here
});

test('scam signals', () => {
  const s = (text, title = 'Data Entry Executive') => scamReason({ title, company: 'X', text });
  assert.equal(s('A registration fee of Rs 499 is required before joining.'), 'fee');
  assert.equal(s('Candidates must pay Rs 2000 for the training kit.'), 'fee');
  assert.equal(s('Pay to apply: ₹199 only.'), 'pay-to-apply');
  assert.equal(s('Refundable security deposit of ₹5,000.'), 'deposit');
  assert.equal(s('Contact HR on Telegram @hr_jobs_now for the offer letter.'), 'telegram-only');
  assert.equal(s('Join here: t.me/easyjobs'), 'telegram-only');
  assert.equal(s('WhatsApp +91 98765 43210 to apply.'), 'whatsapp-only');
  assert.equal(s('Send your CV to hiring.desk@gmail.com today.'), 'personal-email');
  assert.equal(s('Join our MLM network and grow.'), 'mlm');
  assert.equal(s('Earn ₹3000 per day from home using your mobile.'), 'easy-money');
  assert.equal(s('Chat with subscribers on OnlyFans for creators.'), 'adult');
  assert.equal(s('This is an unpaid internship.'), 'unpaid');
  assert.equal(s('Commission-only role with unlimited upside.'), 'commission-only');
});

test('fraud warnings in honest posts are not scams', () => {
  const s = (text) => scamReason({ title: 'Sales Executive', company: 'Acme', text });
  assert.equal(s('Acme never charges a registration fee at any stage of hiring.'), null);
  assert.equal(s('Beware of fake offers asking you to contact us on Telegram @acme_hr.'), null);
  assert.equal(s('We do not ask candidates to pay Rs 500 or any amount.'), null);
  assert.equal(s('Benefits include paid and unpaid leave.'), null);
  assert.equal(s('Ship features for WhatsApp Business API customers.'), null);
});

test('location: India first, remote only when open to India', () => {
  const l = (location, extra = {}) => locationClass({ location, title: 'Backend Engineer', text: '', ...extra });
  assert.equal(l('Bengaluru, Karnataka, India'), 'india');
  assert.equal(l('Remote - India'), 'india');
  assert.equal(l('Hybrid in Pune'), 'india');
  assert.equal(l('Remote'), 'open');
  assert.equal(l('Remote · Worldwide'), 'open');
  assert.equal(l('Remote - APAC / Oceania'), 'open');
  assert.equal(l('Remote - USA'), null);
  assert.equal(l('US-Remote or San Francisco'), null);
  assert.equal(l('AR-Argentina-Remote · Remote'), null);
  assert.equal(l('Remote Canada'), null);
  assert.equal(l('San Francisco, CA'), null);
  assert.equal(l('Remote', { title: 'Account Executive - DACH' }), null);
  assert.equal(l('Remote', { title: 'Engineering Manager EU/UK' }), null);
  assert.equal(l('Remote', { text: 'This role is open to US only candidates.' }), null);
  assert.equal(l('Remote · Remote job', { source: 'arbeitnow', text: 'Join our Berlin team.' }), null);
  assert.equal(l('Remote · Remote job', { source: 'arbeitnow', text: 'Work from anywhere in the world.' }), 'open');
});

test('classifier: the function of the role', () => {
  const f = (title, tags = []) => roleFunction({ title, tags });
  assert.equal(f('Backend Engineer'), 'it');
  assert.equal(f('Data Analyst'), 'it');
  assert.equal(f('SDE3, GRC'), 'it');
  assert.equal(f('SDE2, IT Security'), 'it');
  assert.equal(f('Specialist, IT Service Management'), 'it');
  assert.equal(f('Device Driver Engineer'), 'it');
  assert.equal(f('Staff Software Engineer, Frontend (Marketing and Privacy)'), 'it');
  assert.equal(f('UI/UX Designer'), 'uiux');
  assert.equal(f('Senior Product Designer'), 'uiux');
  assert.equal(f('Graphic Designer'), 'graphic');
  assert.equal(f('Video Editor (Remote IN)'), 'graphic');
  assert.equal(f('Senior Animation Engineer'), 'it');
  assert.equal(f('Business Development Executive'), 'sales');
  assert.equal(f('Sales Development Representative'), 'sales');
  assert.equal(f('Solutions Engineer, India'), 'sales');
  assert.equal(f('Digital Marketing Executive'), 'marketing');
  assert.equal(f('SEO Specialist'), 'marketing');
  assert.equal(f('Customer Support Associate I'), 'support');
  assert.equal(f('Technical Support Engineer 2'), 'support');
  assert.equal(f('Delivery Executive'), 'delivery');
  assert.equal(f('Bike Rider - Last Mile'), 'delivery');
  assert.equal(f('Cluster Head - Last Mile'), null);
  assert.equal(f('Civil Engineer'), null);
  assert.equal(f('Senior Product Manager', ['Product & Design']), null);
  assert.equal(f('Associate', ['Customer Service']), 'support');
});

test('primary category: fresher and part-time first, then function, then remote-other', () => {
  const c = (over) => primaryCategory(job(over));
  assert.equal(c({ title: 'Software Engineering Intern' }), 'fresher');
  assert.equal(c({ title: 'Graduate Trainee - Sales' }), 'fresher');
  assert.equal(c({ title: 'Customer Support Associate', employment: 'Part-time' }), 'parttime');
  assert.equal(c({ title: 'Content Writer', employment: 'part_time' }), 'parttime');
  assert.equal(c({ title: 'Internet Assessor - Hindi speakers', employment: 'Part Time', experienceLabel: 'Entry-level' }), 'parttime');
  assert.equal(c({ title: 'Backend Engineer' }), 'it');
  assert.equal(c({ title: 'Legal Counsel', location: 'Remote' }), 'remote');
  assert.equal(c({ title: 'Accountant', location: 'Mumbai, India' }), null);
  // A source's "Entry level" label on a manager title is not a fresher role.
  assert.equal(isFresher({ title: 'Area Sales Manager', experienceLabel: 'Entry Level' }), false);
  assert.equal(isFresher({ title: 'Sales Associate', experienceLabel: 'Entry Level' }), true);
});

test('experience is read from the post, company age is ignored', () => {
  assert.deepEqual(parseExperience('2-4 years of experience'), { min: 2, max: 4 });
  assert.deepEqual(parseExperience('You have 3+ years building APIs'), { min: 3, max: null });
  assert.deepEqual(parseExperience('Minimum 5 years in B2B sales'), { min: 5, max: null });
  assert.deepEqual(parseExperience('Freshers welcome to apply'), { min: 0, max: 1 });
  assert.deepEqual(parseExperience('', 'Marketing Intern'), { min: 0, max: 1 });
  assert.equal(parseExperience('A company with 20+ years in business'), null);
  assert.equal(parseExperience('Great team, good snacks'), null);
  assert.equal(experienceText({ experience: { min: 0, max: 1 } }), 'Freshers welcome (0-1 yr)');
  assert.equal(experienceText({ experience: { min: 2, max: 4 } }), '2-4 yrs');
  assert.equal(experienceText({ experience: null, experienceLabel: 'Not Applicable' }), 'Not stated');
});

test('salary only when the source states it', () => {
  assert.equal(salaryText({ salary: { min: 5000, max: 5000, currency: 'INR', period: 'month' } }), '₹5k per month');
  assert.equal(salaryText({ salary: { min: 1200000, max: 1800000, currency: 'INR', period: 'year' } }), '₹12 L-₹18 L per year');
  assert.equal(salaryText({ salary: { summary: '₹60L – ₹80L' } }), '₹60L – ₹80L');
  assert.equal(salaryText({ salary: null, text: 'CTC: 4 - 6 LPA plus incentives' }), '₹4-6 LPA');
  assert.equal(salaryText({ salary: null, text: 'Competitive pay' }), null);
});

test('dedupe: same role from a feed and the company board keeps the board', () => {
  const board = { ...job(), score: 50 };
  const feed = { ...job({ key: 'remotive:9', source: 'remotive', via: 'Remotive', url: 'https://remotive.com/x' }), score: 70 };
  const out = dedupe([feed, board]);
  assert.equal(out.length, 1);
  assert.equal(out[0].via, null);
  assert.equal(fingerprint({ company: 'Mercor', title: '3D Artist - MacBook Expert' }), fingerprint({ company: 'Mercor', title: '3D Artist - MacBook Expert - AI Trainer' }));
  assert.notEqual(fingerprint({ company: 'Acme', title: 'Software Engineer, Backend' }), fingerprint({ company: 'Acme', title: 'Software Engineer, Frontend' }));
});

test('ranking: best first, at most 2 per company per category, 3 per company overall', () => {
  const mk = (i, company, title, cat = 'it') => ({ ...job({ key: `k${i}`, company, title }), category: cat, score: 100 - i });
  const jobs = [mk(1, 'A', 'Backend Engineer'), mk(2, 'A', 'Frontend Engineer'), mk(3, 'A', 'QA Engineer'), mk(4, 'B', 'SRE'),
    mk(5, 'A', 'Sales Executive', 'sales'), mk(6, 'A', 'Account Executive', 'sales'), mk(7, 'C', 'Inside Sales', 'sales')];
  const g = rankByCategory(jobs, { top: 8 });
  assert.deepEqual(g.it.map((j) => j.key), ['k1', 'k2', 'k4']);
  assert.deepEqual(g.sales.map((j) => j.key), ['k5', 'k7']);
});

test('score and why-good line use only stated facts', () => {
  const j = job({ salary: { min: 600000, max: 900000, currency: 'INR', period: 'year' } });
  const s = score(j, NOW);
  assert.ok(s > 60 && s <= 100, `score ${s}`);
  assert.ok(score(job({ postedMs: NOW - 6 * DAY_MS }), NOW) < score(job(), NOW));
  assert.equal(whyGood(j, NOW), "Posted yesterday, apply on Acme's own careers page, salary disclosed.");
  const remote = job({ location: 'Remote · Worldwide', via: 'Remotive', postedMs: NOW - 1000 });
  assert.equal(whyGood(remote, NOW), 'Posted today, remote, open to India.');
});
