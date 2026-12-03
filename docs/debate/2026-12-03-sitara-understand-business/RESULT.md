# Review - understand ANY existing business - 2026-12-03 - 2 rounds - prompt: Director's brief (system.md)
ChatGPT ran (temporary chat, Pro). Files: `system.md` + `topic.md` -> `01_claude.md` (prompt, with
`audience-inference.md` as context) -> `01_chatgpt.md` (answer) -> `02_claude.md` (challenge) -> `02_chatgpt.md`.
Distilled into `bots/sitara/knowledge/understand-business.md` (3495 chars).

Incident: at 19:17 a wait loop timed out and I started the challenge send before round 1 had finished; I stopped it
within a minute. It had only pasted into the composer (not sent). The real send after round 1 went through cleanly.

| # | Point | Proposed by | Evidence | Claude's verdict | Status |
|---|---|---|---|---|---|
| 1 | Things to understand, not questions to ask; one owner message often answers four points | ChatGPT r1 | 01 intro | agreed (matches audience-inference "infer first") | in file: Rules |
| 2 | "Will the answer change my advice?" before every question | ChatGPT r1+r2 | 01 order, 02 (c) | agreed | Rules |
| 3 | Tier 0 = main work, area + fulfilment, customer type, goal now, enquiry-to-order path | ChatGPT r2 (d) | 02 (d) | agreed; my draft had "who they are in it" in Tier 0, moved to Tier 1 "who approves" | Tier 0 |
| 4 | "Last new customer kaise pahuncha?" as the one acquisition question | ChatGPT r1 | 01 Tier 0.5 | agreed, but Tier 1 (r2 moved it down: a preview does not need it) | Tier 1 |
| 5 | Retail/wholesale (buyer) and walk-in/delivery (fulfilment) are separate axes | ChatGPT r2 (a) | 02 (a) | agreed | Tier 0 rows 2-3 |
| 6 | Appending "sahi hai?" to every guess is an interrogation in disguise; state the guess and invite a correction | ChatGPT r2 (c) | 02 (c) | agreed - this was in my own draft; fixed in both files | Rules |
| 7 | Son chats, father decides: ask "Final version kisi aur ko bhi dikhana hai?", never "asli owner kaun hai?" | ChatGPT r2 (a) | 02 (a) | agreed | Tier 1 |
| 8 | Maps listing found != claimed != this person can edit it | ChatGPT r2 (a) | 02 (a) | agreed | Tier 1 "online now + control" |
| 9 | Customer language and SCRIPT differ from the chat language | ChatGPT r1 1.7, r2 | 02 (a) | agreed (also in audience-inference) | Tier 1 |
| 10 | A found profile is theirs only if several signals match (name + area / phone) | ChatGPT r1 step 1 | 01 | agreed | Rules |
| 11 | Presence is not proof (Instagram page != Instagram brings customers) | ChatGPT r1 | 01 step 3 | agreed | Rules |
| 12 | Advice that fits ten businesses = not understood | ChatGPT r1 signs | 01 | agreed | Rules |
| 13 | Never ask turnover, profit, loans, EMIs, salaries, tax, disputes, GST status in a first chat; acknowledge a volunteered worry without probing | ChatGPT r2 (b) | 02 (b) | agreed | Rules |
| 14 | Never ask passwords / OTPs / Business Profile codes | ChatGPT r1 1.9, r2 (b) | 02 (b) | agreed | last line |
| 15 | Creepy: quoting bad reviews, mentioning relatives' profiles, "no posts in 3 months - business slow?", country code = market | ChatGPT r2 (b) | 02 (b) table | agreed | Rules (short form) |
| 16 | Ask a comfortable budget range ("kis range tak comfortable ho?") | ChatGPT r1 1.10 | 01 | rejected - SiteBlitz prices are fixed in `src/lib/offer.ts`; sales-sop: "never ask a number first", price talk is Sitara's, read their reaction | not in file |
| 17 | Tier 2 metrics: average order value, enquiry-to-sale ratio, repeat rate, sales cycle | ChatGPT r1 2.2-2.6 | 01 | rejected for chat - r2 itself moved them to optional diagnostics; a website preview never needs them | not in file |
| 18 | Competitors | both | 01 2.9, 02 (b) | agreed as optional: only if the owner names them | Tier 2 |
| 19 | Seasons (wedding, exams, Diwali, monsoon) as a hypothesis from the trade, confirmed only if it matters | ChatGPT r2 (a) | 02 (a) | agreed | Tier 2 + Date row |

## Recommended next steps (not started)
- Chat A loads the file in `knowledge.mjs` (line in the final report of chat D).
- Run the Sitara eval subset after loading to see whether re-asks drop.

## Points still open
- None from the debate. Whether 3.5 KB fits the 6500-char knowledge budget is chat A's call (suggested: inject only
  while the card is thin).
