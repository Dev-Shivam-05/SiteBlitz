# HANDOFF — SiteBlitz — Phase SF1 (+ SF1b assistant design) — 2026-11-30

Previous handoff (SF0, selling-funnel research) is in git history: `git show f2c1808:docs/HANDOFF.md`.

## Done
- **SF1:** the founder answered the six plan-review points with **"sab theek"** — D20 approved (ad first touch capped at
  Rs 2,000, manual answers for 7 days, salons in Ahmedabad / Surat / Vadodara / Rajkot / Navsari, Rs 7,999 with Rs 4,000
  advance, no new template before the first paid order).
- **New business number on the site:** `+91 82000 42940` / `wa.me/918200042940` in `src/lib/site.ts` (commit `45edb83`).
  Verified on `next start`: the new number appears on `/`, `/contact`, `/pricing`, `/demo/salon`, `/llms.txt`; the old
  number appears 0 times; contact page screenshot at 375 px. **Not deployed to production.**
- **SF1b (founder request):** WhatsApp assistant designed with 3 ChatGPT rounds (new prompt
  `~/.claude-os/prompts/debate/siteblitz-whatsapp-sales-bot.md`). Mid-session the founder raised the bar ("world's best",
  more personalised than ChatGPT / Claude, also leads, reminders, tasks); round 3 answered that. Outputs in
  `docs/debate/2026-11-30-whatsapp-sales-bot-design/`: `assistant-plan.md` (detailed plan, phases 0-5 with gates),
  `bot-spec.md` (every message, state, rule, Day-1 app texts), `bot-flow.html` (low-text visual, Roman Hindi; checked at
  390 and 1280 px), `RESULT.md` (24 decisions), `claude-research-r3.md` (Claude's check of best-in-class claims).
- The founder's n8n folder (`D:\Projects\n8n workflows`, SETU / CGPE insurance bot) was read by a subagent as a
  reference only; nothing copied. It holds live secrets in its exports (its own docs say rotation is owed).

## Files changed
- `src/lib/site.ts` (number) — `45edb83`.
- `docs/debate/2026-11-30-whatsapp-sales-bot-design/*` (new), `docs/debate/2026-11-28-autonomous-selling-funnel/RESULT.md`
  (approval note), `docs/DECISIONS.md` (D20 approved, D21 proposed), `docs/PHASES.md` (SF1/SF1b done, WA0-WA5 table),
  `docs/HANDOFF.md`.
- Outside the repo: new debate prompt (above); `~/.claude-os/debate/selectors.json` (composer selector now matches the
  "Ask ChatGPT" and "Temporary chat" boxes); a note in the chatgpt-review skill about markdown in short messages.

## Decisions made
- D20 approved (above). D21 proposed: personalised words, controlled facts, verified actions; default model Claude
  Opus 5.5; app + MongoDB + one VPS worker; Telegram founders' assistant with typed commands; phases WA0-WA5.

## Known broken / deliberately skipped
- `npm test`: 333 passed, 35 skipped, **1 file failed** — `tests/outreach-db.test.ts` cannot spawn the cached
  `mongod-x64-win32-8.2.6.exe` (`spawn EFTYPE`); the binary's MD5 matches its `.md5` file, so Windows is refusing to run
  it (likely after the device reset). Not caused by this session's change. `npm run build` passed.
- Production still shows the old number until a production deploy (`docs/DEPLOY.md`). Do not deploy the new number before
  WhatsApp Business is active on it, or every WhatsApp button points to a number with no WhatsApp.
- Unverified by Claude: coexistence eligibility of the new number, Meta Business AI eligibility, the free-entry window
  (72 h vs 7 days), service-message billing after 1,000 / month, the specific vendor case-study figures in `03_chatgpt.md`.
- The first ChatGPT chat broke in round 3 (`WritingBlockInvalidConversationError`); round 3 ran in a fresh chat with
  the spec attached, so `SESSION.md` holds both chats.
- Q8 and the older "Next 3" items untouched.

## Update later on 2026-11-30 (same session): v2 direction
- Founder: stop saying "bot" / "assistant", give it a proper name; still not personal or extraordinary enough; SiteBlitz is
  for the whole world from day one (every language); use his temporary Ollama server as the model in the middle.
- Server saved for every session: Windows user env `AAZIKO_OLLAMA_URL` / `AAZIKO_OLLAMA_API_KEY` + `~/.claude-os/secrets/aaziko-ollama.env`
  (pointer in the global CLAUDE.md). One model: `qwen3.8:27b` (vision, tools, thinking).
- Model lab: `docs/debate/2026-11-30-whatsapp-sales-bot-design/tools/model-lab.mjs` (18 fictional messages, 10 languages,
  6 scripts, card photo) -> `model-lab/results.json`, review notes `model-lab/review.json`, page `model-lab/index.html`
  (`tools/lab-page.mjs`). Result: understanding 18/18, code checks 18/18, Claude's reading 14/18, median 3.6 s.
- Spec-lock proposal **waiting for the founder's one word**: `advisor-v2-proposal.md` (name Sitara, facts as tokens,
  memory card, photo-to-preview, outside-India = written quote, next build = local "Sitara Lab").

## Update 2 on 2026-11-30: spec approved, voice, frustrated owners, memory card
- Founder: "ye sab theek tha" -> v2 table approved, now `docs/spec/advisor-sitara.md` (+ GLOSSARY: Sitara, Memory card).
- He then asked: main conversations will be with uninterested / frustrated owners; a voice side (calls or voice notes) in
  each place's everyday local language; is row 5 real; explain all policies; memory card in full detail; how many mobile
  numbers the scraped data has.
- Done: `sitara-memory-voice.md` (rules frame said once: no cold WhatsApp or AI calls; frustrated-owner playbook;
  voice V1-V7; language-by-place table; row 5 reality = card reading real, `/s/` page real but generic demo text, English,
  3 verticals, not automatic; policy sources + 2 page fixes owed; memory card groups A-J; data counts).
- Voice lab: `model-lab/voice.html`, 8 ElevenLabs `eleven_v4` notes (Gujarati x2 + policy, Marathi, Bengali, Tamil,
  Italian, Canadian English), about $0.03-0.05 each; independent Scribe check on Gujarati (99.8 %) and Tamil (99.9 %).
  qwen wrote weak Gujarati / Marathi / Tamil (name "Sita", broken words) -> Claude-written versions voiced; noted on page.
- ElevenLabs flow "Sitara voice lab" on the founder's account; no ElevenLabs agent created (account has 0 agents).
- Lead generator counts: 12,739 businesses, 10,212 with phone, 8,582 with a mobile, 8,003 distinct mobiles. World data:
  24,392,985 businesses with a mobile (India 2,532,799); details in `sitara-memory-voice.md` s7, raw in
  `E:\tmp\_sb_research\phone-counts\`.
- Board: SL0 done, SL1 Sitara Lab next, SL2 call agent, SL3 policy page fixes.

## Next session starts here
- Ask the founder (simple Roman Hindi, with the visual open: `start "" "E:\Temp\SiteBlitz\docs\debate\2026-11-30-whatsapp-sales-bot-design\bot-flow.html"`):
  1. Go on **WA0** now (he sets up the Business app with the texts in `bot-spec.md` "Day 1 texts", and checks in the app
     whether "Business AI" and coexistence are offered for the number)?
  2. Go on **WA1** in parallel with the ad test, or after it?
  3. Is Claude Opus 5.5 (about Rs 15-20 model cost per lead, estimate) acceptable as the default?
- If yes to SF2: phone check of `/demo/salon` and `/s/`, ad screen capture from `next start`, ad text, chat-log sheet.
- Watch out for: building WA1 before the number passes coexistence onboarding — if it fails, the ad test runs on the app
  and the number is not moved to API-only.
