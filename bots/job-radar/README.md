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
| Himalayas | **off** | Its job pages answer automated requests with a Cloudflare challenge (403), so no role can pass the live link check; the radar does not get around bot checks |
| LinkedIn, Naukri, Indeed, Glassdoor, Foundit, Shine | never | Terms forbid it; a test fails if one appears in `sources.mjs` |
| Government job RSS (NCS etc.) | not yet | No public feed with direct apply links found |

## Rules (`rules.mjs`, no AI)

1. Posted in the last **7 days** (no date = dropped).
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
8. **Score 0-100**: freshness 40, India 20 / open remote 12, company's own page 15 (feed 5), salary 10, experience
   stated 5, detailed post 5, fresher 5, 0-5 years +8, 8+ years or principal/staff -8.
9. Top N per category, at most 2 per company per category and 3 per company per run; the same role from two sources
   keeps the company's own page.
10. **Live link check** on every queued role: the apply URL must answer 200-399 after redirects and must not land on a
    "job closed" page; a failure is replaced by the next role.
11. **Never twice**: `data/radar.db` (SQLite) records every queued role by key, apply URL and company+title
    fingerprint.

## Schedule (Windows Task Scheduler)

`task/install-task.ps1` prints the plan; with `-Register` it creates the task **SiteBlitz Job Radar** (daily 08:00
local time by default, `-Times 08:00,17:30` for two runs; missed runs start when the PC is back). It is **not
registered** yet: the owner decides.

```
powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1             # plan only
powershell -NoProfile -ExecutionPolicy Bypass -File bots\job-radar\task\install-task.ps1 -Register   # create
```

## Measured 2026-12-03 (first real run)

26,718 roles read from 301 boards + 4 feeds → 218 passed the rules → 203 unique → **53 queued over 8 categories**,
every apply link checked live (1 failed, replaced). A second run queued 35 different roles, 0 repeats. Gaps: no
Delivery/Driver roles in India in any allowed source this week, Part-time open to India was only on Himalayas (off),
Workday answered HTTP 429 for all 18 tenants and Workable throttled after a slug probe (both skipped, logged).
