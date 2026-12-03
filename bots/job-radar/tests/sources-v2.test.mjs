// node --test bots/job-radar/tests/  — the India blue-collar / design / part-time additions (2026-12-03, round 2).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fromAmazon, fromWorkingNomads, fromWeWorkRemotely, fromDribbble, readPartners, wwrLocation } from '../sources.mjs';
import { enrich, isPartTime, partTimeHours, locationClass, isFresher, dropReason, whyGood, rankByCategory, DAY_MS } from '../rules.mjs';
import { filterJobs } from '../run.mjs';
import { openStore } from '../store.mjs';
import { jobMessage } from '../whatsapp.mjs';

const NOW = Date.parse('2026-12-03T06:00:00Z');

test('amazon.jobs: India location spelled out, direct amazon.jobs link, schedule type kept', () => {
  const [j] = fromAmazon({ jobs: [{ id_icims: '10619570', title: 'Virtual Customer Service Associate', normalized_location: 'Hyderabad, Telangana, IND', country_code: 'IND', job_path: '/en/jobs/10619570/vcs', posted_date: 'December  2, 2026', job_schedule_type: 'part-time', description: '<p>Work from home</p>', job_category: 'Customer Service' }] });
  assert.equal(j.key, 'amazon:10619570');
  assert.equal(j.location, 'Hyderabad, Telangana, India');
  assert.equal(j.url, 'https://www.amazon.jobs/en/jobs/10619570/vcs');
  assert.equal(j.via, null);
  assert.equal(j.remote, true);
  assert.ok(j.postedMs > 0);
  assert.equal(enrich(j).category, 'parttime');
});

test('Working Nomads, We Work Remotely and Dribbble parsers', () => {
  const [wn] = fromWorkingNomads([{ url: 'https://www.workingnomads.com/job/go/2065530/', title: 'Graphic Designer', company_name: 'Acme', category_name: 'Design', tags: 'figma, canva', location: 'Anywhere in the world', pub_date: '2026-12-02T10:00:00Z', description: '<p>Hi</p>' }]);
  assert.equal(wn.key, 'workingnomads:2065530');
  assert.equal(wn.via, 'Working Nomads');
  assert.equal(enrich(wn).category, 'graphic');
  const rss = `<rss><channel><item><title>Pinterest: Sr. Product Designer</title><region>Anywhere in the World</region><category>Design</category><type>Full-Time</type><description>&lt;p&gt;Design things&lt;/p&gt;</description><pubDate>Wed, 02 Dec 2026 10:00:00 +0000</pubDate><link>https://weworkremotely.com/remote-jobs/pinterest-sr-product-designer</link></item></channel></rss>`;
  const [w] = fromWeWorkRemotely(rss);
  assert.equal(w.company, 'Pinterest');
  assert.equal(w.title, 'Sr. Product Designer');
  assert.equal(w.location, 'Remote · Anywhere in the World');
  assert.equal(enrich(w).category, 'uiux');
  const drib = `<rss><channel><item><title>CRAE GROUP is hiring for a position of UI &amp; Visual Designer in Remote</title><dc:creator>CRAE GROUP</dc:creator><pubDate>Tue, 01 Dec 2026 03:06:07 -0400</pubDate><link>https://dribbble.com/jobs/309878-UI-Visual-Designer?source=feed</link></item></channel></rss>`;
  const [d] = fromDribbble(drib);
  assert.equal(d.company, 'CRAE GROUP');
  assert.equal(d.title, 'UI & Visual Designer');
  assert.equal(d.url, 'https://dribbble.com/jobs/309878-UI-Visual-Designer');
  assert.equal(d.remote, true);
});

test('We Work Remotely: the "Headquarters:" line decides the place, not the "Anywhere" region', () => {
  const cls = (hq) => locationClass({ title: 'Account Executive', location: wwrLocation('Anywhere in the World', `Headquarters: ${hq}\nAbout us`), text: '' });
  assert.equal(cls('Remote - USA'), null);
  assert.equal(cls('San Francisco, CA, US; Remote, US'), null);
  assert.equal(cls('Remote - Houston, Texas'), null);
  assert.equal(cls('Remote Mexico'), null);
  assert.equal(cls('San Francisco; Seattle; Remote'), null);
  assert.equal(cls('Remote - India'), 'india');
  assert.equal(cls('India'), 'india');
  assert.equal(cls('Worldwide'), 'open');
  assert.equal(cls('Remote'), 'open');
  assert.equal(cls('Vancouver, Canada'), 'open', 'a bare company city is the HQ, the region field stands');
});

test('partner sign-up pages: forced category, India, honest "always open" line, page quote shown', () => {
  const partners = readPartners(NOW).map(enrich);
  assert.ok(partners.length >= 4);
  for (const p of partners) {
    assert.equal(p.locClass, 'india');
    assert.equal(dropReason(p, NOW), null, p.company);
    assert.match(p.url, /^https:\/\//);
  }
  const swiggy = partners.find((p) => p.company === 'Swiggy');
  assert.equal(swiggy.category, 'delivery');
  assert.equal(whyGood(swiggy, NOW), "Always open: official sign-up on Swiggy's own site, flexible hours.");
  const sf = jobMessage(partners.find((p) => p.company === 'Shadowfax'), NOW);
  assert.match(sf, /💰 Salary: Up to ₹45,000\/month \(as stated by Shadowfax\)/);
  assert.match(sf, /ℹ️ Shadowfax says:/);
  assert.equal(partners.find((p) => p.company === 'Porter').category, 'parttime');
});

test('part-time detection: employment, title, explicit sentence, hours cap at 30', () => {
  assert.equal(isPartTime({ employment: 'PartTime' }), true);
  assert.equal(isPartTime({ employment: 'Flexible hours' }), true);
  assert.equal(isPartTime({ title: 'Weekend Store Associate' }), true);
  assert.equal(isPartTime({ title: 'Tutor', text: 'This is a part-time role with evening classes.' }), true);
  assert.equal(isPartTime({ title: 'Writer', text: 'Expect 15-20 hours per week.' }), true);
  assert.equal(partTimeHours('Work 10-40 hours per week, you choose.'), false);
  assert.equal(isPartTime({ title: 'Engineer', text: 'We offer flexible hours and a gym.' }), false);
});

test('worldwide boards: US-licensed clinical roles and US-region titles are not open to India', () => {
  const l = (title) => locationClass({ title, location: 'Remote · Anywhere in the World', text: '' });
  assert.equal(l('Licensed Psychologist- Remote'), null);
  assert.equal(l('Virtual IOP Clinician – Florida or Texas'), null);
  assert.equal(l('Customer Success Engineer, Northeast'), null);
  assert.equal(l('Licensed Mental Health Practitioner - Remote'), null);
  assert.equal(locationClass({ title: 'Senior Startups Growth Account Executive (NYC)', location: 'Distributed', text: '' }), null);
  assert.equal(locationClass({ title: 'Senior Named Account Executive, Austin/San Antonio', location: 'Distributed', text: '' }), null);
  assert.equal(locationClass({ title: 'Associate, Content Compliance (US Hours)', location: 'Mumbai, India' }), 'india');
  assert.equal(l('Legal Intern (Practicante / Becario de Derecho)'), null);
  assert.equal(l('Product Designer'), 'open');
  assert.equal(locationClass({ title: 'Staff Nurse', location: 'Pune, India' }), 'india');
});

test('fresher: 0-2 years or a junior title counts, a junior manager does not', () => {
  assert.equal(isFresher({ title: 'Graphic Designer', experience: { min: 0, max: 2 } }), true);
  assert.equal(isFresher({ title: 'Junior Graphic Designer', experience: null }), true);
  assert.equal(isFresher({ title: 'Junior Account Manager', experience: null }), false);
  assert.equal(isFresher({ title: 'Graphic Designer', experience: { min: 2, max: 4 } }), false);
  assert.equal(isFresher({ title: 'Senior Business Analyst', employment: 'Intern' }), false);
  assert.equal(isFresher({ title: 'Senior Intern - Design' }), true);
});

test('scarce categories claim the per-company quota first', () => {
  const mk = (i, title, cat) => ({ key: `k${i}`, company: 'Amazon', title, category: cat, score: 100 - i, postedMs: NOW });
  const jobs = [mk(1, 'SDE', 'it'), mk(2, 'SDE II', 'it'), mk(3, 'BDE', 'sales'), mk(4, 'BDM', 'sales'), mk(5, 'Visual Designer', 'graphic')];
  const g = rankByCategory(jobs, { top: 8 });
  assert.deepEqual(g.graphic.map((j) => j.key), ['k5']);
});

test('8-14 day fill-in only for a category with fewer than 3 fresh roles; partners repeat after 30 days only', () => {
  const store = openStore(':memory:');
  const base = { source: 'lever', via: null, company: 'Acme', location: 'Pune, India', remote: false, text: '', employment: null, tags: [], salary: null };
  const raw = [
    { ...base, key: 'a', title: 'Delivery Executive', url: 'https://x/a', postedMs: NOW - 2 * DAY_MS },
    { ...base, key: 'b', title: 'Delivery Associate', url: 'https://x/b', postedMs: NOW - 10 * DAY_MS },
    { ...base, key: 'c', title: 'Backend Engineer', url: 'https://x/c', postedMs: NOW - 10 * DAY_MS },
    { ...base, key: 'd', title: 'Rider - Last Mile', url: 'https://x/d', postedMs: NOW - 20 * DAY_MS },
    // IT has 3 fresh roles, so its 10-day-old role "c" must stay out.
    ...['Frontend Engineer', 'QA Engineer', 'Data Engineer'].map((title, i) => ({ ...base, key: `it${i}`, title, url: `https://x/it${i}`, postedMs: NOW - DAY_MS })),
  ];
  const { kept, widened, late } = filterJobs(raw, store, NOW);
  assert.deepEqual(kept.map((j) => j.key).sort(), ['a', 'b', 'it0', 'it1', 'it2']);
  assert.equal(widened.it, undefined);
  assert.deepEqual(late.map((j) => j.key), ['c'], 'kept aside for the after-link-check pass; 20-day "d" never');
  assert.equal(widened.delivery, 1);
  assert.equal(kept.find((j) => j.key === 'b').widened, true);
  const [partner] = readPartners(NOW).map(enrich);
  store.markPosted([{ ...partner, fp: 'p', category: 'delivery' }], { queuedAt: new Date(NOW - 10 * DAY_MS).toISOString(), queueFile: 'x' });
  assert.equal(store.postedWithin(partner, 30, NOW), true);
  assert.equal(store.postedWithin(partner, 30, NOW + 25 * DAY_MS), false);
  store.close();
});
