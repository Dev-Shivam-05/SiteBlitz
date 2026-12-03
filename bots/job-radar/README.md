# SiteBlitz Job Radar

Collects fresh, real jobs for the public (freshers and experienced people), India first plus remote roles open to
India, and writes a WhatsApp-ready queue. **It sends nothing**: the owner copies the queue into his 1-2 WhatsApp groups.
Modelled on the LinkedIn project's radar (`D:\Temp\Linkdin\engine\radar`, public repo `Dev-Shivam-05/job-radar`), whose
300 live-verified company boards seed `companies.json`.

## Run

```
node bots/job-radar/run.mjs                 # real run: writes out/, marks the queued roles as posted
node bots/job-radar/run.mjs --dry           # same, but writes out/dry-run/ and marks nothing
node bots/job-radar/run.mjs --top 10        # roles per category (default 8)
node --test "bots/job-radar/tests/*.test.mjs"
```

Node 22.5+ (uses the built-in `node:sqlite`, like `bots/sitara`). No npm packages. One run takes about 3 minutes
(301 company boards at one request per second per platform, plus the feeds and the live link checks).

## Output (`out/`, not committed)

| File | What |
|---|---|
| `whatsapp-YYYY-MM-DD.txt` | The day's queue: the **daily digest** (one message, grouped by category) and then **one message per job**. A second run the same day appends a new block with only new roles. |
| `latest.json` | The last run: counts per source / category / drop reason, source errors, failed links, and every queued job with its message. |
| `run.log` | Log of scheduled runs (written by `task/run-radar.cmd`). |

Each job message: role, company, place (or "Remote (open to India)"), experience, salary **only when the source
states it**, employment type, a one-line "why" built only from facts (posted today, the company's own careers page,
open to freshers, remote, salary disclosed), and the direct apply link. Feed roles also carry "Source: <feed>" because
the feeds' terms ask for it.

## Sources (terms checked 2026-12-03)

| Source | Used | Notes |
|---|---|---|
| Company ATS boards: Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee, Workable, Workday | yes | Public job-board APIs meant for career pages. The apply link is the employer's own job page. 301 companies in `companies.json` |
| Remotive | yes | Link back to the Remotive URL and name Remotive; at most 4 reads a day (cached 6 h); the public feed is a 24 h delayed sample (~16 roles) |
| Remote OK | yes | Link back to the Remote OK URL and name "Remote OK"; no logo |
| Jobicy | yes | At most one read an hour (cached 6 h); credit Jobicy with a direct link to the job |
| Arbeitnow | yes | Europe board: only remote roles whose post says worldwide/anywhere/India |
| amazon.jobs (India) | yes | The site's own public search JSON; robots.txt allows it. Queries: delivery/warehouse/fulfilment associates, customer service (incl. virtual / work from home), part time, graphic and UX designers, interns. Direct amazon.jobs links |
| Delivery / driver partner sign-up pages (`partners.json`) | yes | Swiggy, Amazon Flex, Shadowfax (delivery), Porter (driver, "part time or full time" in its own words). Each page checked by hand and live-checked every run; pay and claims are quoted from the page, marked "as stated by". Always-open, so each may come back once every 30 days (the only exception to "never twice") |
| We Work Remotely | yes | Public category RSS (design, customer support, sales & marketing, other); robots.txt allows; "Anywhere in the World" roles only |
| Working Nomads | yes | Public `exposed_jobs` JSON; robots.txt allows everything |
| Dribbble | yes | Public jobs RSS (design); job pages allowed by robots.txt |
| Jobicy | yes | Newest, India/APAC, part-time and design queries in one read |
| Zomato, Zepto, Blinkit, Uber partner pages | no | They block automated requests (refused / 202 challenge / Cloudflare 403 / 406); no bypass |
| Internshala | no | Its terms forbid automated access ("bots, spiders, scripts ... scrape, crawl") |
| Apna, WorkIndia, Indeed | no | No public, terms-allowed feed (Apna's Workable board is read like any company board) |
| NCS (ncs.gov.in) | no | Single-page app, no public feed |
| Himalayas | **off** | Its job pages answer automated requests with a Cloudflare challenge (403), so no role can pass the live link check; the radar does not get around bot checks |
| LinkedIn, Naukri, Indeed, Glassdoor, Foundit, Shine | never | Terms forbid it; a test fails if one appears in `sources.mjs` |

## Rules (`rules.mjs`, no AI)

1. Posted in the last **7 days** (no date = dropped). A category with fewer than 3 fresh roles takes roles from days
   8-14, before and again after the live link check (asked for part-time and delivery; applied to every group).
2. A real employer: named, not "Confidential"/"Stealth"; ATS boards are company boards by construction.
3. Not an opening: "General Application", "Talent Pool", test postings are dropped.
4. Executives (VP, Director, Chief, Head of) are dropped; senior and lead roles stay but rank lower than 0-5 years.
5. **Scam / low-quality signals** dropped: registration/training/kit fee, pay to apply, deposits, Telegram or
   WhatsApp-only contact, personal Gmail/Yahoo CV address, MLM, "earn per day from home", trading schemes, adult chat,
   unpaid roles, commission-only, copy-paste/captcha "jobs". A fraud *warning* in an honest post ("we never charge a
   fee") is not counted.
6. **Location**: an Indian place, or remote with no country limit / worldwide / APAC / Asia. "Remote - USA",
   "US-Remote", titles naming another region ("Account Executive - DACH") and "US only" posts are dropped.
7. **Category** (one per role): Part-time, Freshers & Internships, then the function (IT / Software, UI/UX, Graphic
   Design & Video, Sales / BD, Marketing, Customer Support, Delivery / Driver), else Work from Home (other roles).
   Part-time = employment type (part-time, hourly, flexible, weekend, temporary, freelance), the title, an explicit
   sentence ("this is a part-time role"), or "N hours per week" with N at most 30. Freshers = intern/trainee/graduate
   titles, 0-2 years, or a junior title. Partner pages carry their own category. On worldwide boards, licensed
   clinical roles, US-region titles and other-language titles ("Werkstudent", "Practicante") are not open to India.
8. **Score 0-100**: freshness 40, India 20 / open remote 12, company's own page 15 (feed 5), salary 10, experience
   stated 5, detailed post 5, fresher 5, 0-5 years +8, 8+ years or principal/staff -8.
9. Top N per category, at most 2 per company per category and 3 per company per run (the scarcest categories claim a
   company's quota first); the same role from two sources keeps the company's own page.
10. **Live link check** on every queued role: the apply URL must answer 200-399 after redirects and must not land on a
    "job closed" page; a failure is replaced by the next role.
11. **Never twice**: `data/radar.db` (SQLite) records every queued role by key, apply URL and company+title
    fingerprint.

## Schedule (Windows Task Scheduler)

`task/install-task.ps1` prints the plan; with `-Register` it creates the task **SiteBlitz Job Radar** (daily 08:00
local time by default, `-Times 08:00,17:30` for two runs; missed runs start when the PC is back).
**Registered 2026-12-03 for daily 08:30 IST** (owner approved). It runs while the owner is logged in (Interactive
only); check with `schtasks /query /tn "SiteBlitz Job Radar"`, run now with `schtasks /run /tn "SiteBlitz Job Radar"`.

```
powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1             # plan only
powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1 -Register   # create
```

## Measured 2026-12-03, round 2 (run by the scheduled task, `schtasks /run`)

28,706 roles from 311 boards + 9 feeds + 4 partner pages → 240 passed the rules → 218 unique → **58 queued, every one
of the 10 categories at 3 or more** (IT 8, UI/UX 5, Graphic 3, Sales 8, Marketing 8, Support 8, Delivery 3,
Part-time 3, Remote 8, Freshers 4); 58/58 apply links answered HTTP 200; 0 repeats against the 53 already queued.
UI/UX and Freshers needed the 8-14 day fill-in. Delivery is partner sign-up pages only: no allowed source had an
India delivery or warehouse posting from the last 14 days.

## Measured 2026-12-03 (first real run)

26,718 roles read from 301 boards + 4 feeds → 218 passed the rules → 203 unique → **53 queued over 8 categories**,
every apply link checked live (1 failed, replaced). A second run queued 35 different roles, 0 repeats. Gaps: no
Delivery/Driver roles in India in any allowed source this week, Part-time open to India was only on Himalayas (off),
Workday answered HTTP 429 for all 18 tenants and Workable throttled after a slug probe (both skipped, logged).
