# HANDOFF — SiteBlitz — Phase SF1 + SF1b + SL0 (Sitara design) — 2026-11-30

Previous handoff (SF0) is in git history: `git show f2c1808:docs/HANDOFF.md`. The founder said he will **question these
results tomorrow (2026-12-01)**: the next session is a Q&A first, not a build.

## Done
- **SF1:** founder approved the selling-funnel plan with "sab theek" (D20).
- **New business number on the site:** `+91 82000 42940` in `src/lib/site.ts` (`45edb83`); verified on `next start` on 5 pages.
  Pushed to the Preview only, **not production**.
- **SF1b:** WhatsApp assistant designed with 3 ChatGPT rounds (D21 plan, `assistant-plan.md`, `bot-spec.md`, `bot-flow.html`).
- **SL0, Sitara v2:** founder asked for a proper name, world-first languages, a temporary model in the middle.
  - Approved spec (D22): `docs/spec/advisor-sitara.md`. Name **Sitara**, AI disclosure, facts as tokens, memory card, photo-to-preview.
  - Text lab `model-lab/index.html`: 18 fictional messages, 10 languages, 6 scripts, card photo. Understanding 18/18, code
    checks 18/18, Claude's reading 14/18; thinking on fixed the 3 re-run problems (median 12.9 s vs 3.6 s off).
  - Voice lab `model-lab/voice.html`: 8 ElevenLabs `eleven_v4` voice notes to frustrated owners (Gujarati x2, Marathi,
    Bengali, Tamil, Italian, Canadian English) + a 37 s Gujarati policy note; all 8 load in Chrome; independent Scribe check:
    Gujarati 99.8 %, Tamil 99.9 %, same words.
  - `sitara-memory-voice.md` (PROPOSED): rules frame, frustrated-owner playbook, voice V1-V7, language-by-place table,
    row-5 reality check, policy sources, full memory card (groups A-J), data counts.
- **Data counts** (counts only, `E:\tmp\_sb_research\phone-counts\`): lead generator 12,739 businesses, **8,582 with a
  mobile**; world data 86.75 M businesses, **24,392,985 with a mobile** (India 2,532,799).
- The temporary Ollama server is saved for every session: user env `AAZIKO_OLLAMA_URL` / `AAZIKO_OLLAMA_API_KEY` +
  `~/.claude-os/secrets/aaziko-ollama.env`, pointer in the global CLAUDE.md.

## Files changed
- `src/lib/site.ts` — new business number (`45edb83`).
- `docs/spec/advisor-sitara.md` — approved Sitara spec (moved from the design folder).
- `docs/debate/2026-11-30-whatsapp-sales-bot-design/` — assistant plan, spec, visual, RESULT (SF1b); `sitara-memory-voice.md`;
  `tools/model-lab.mjs`, `tools/lab-page.mjs`, `tools/voice-scripts.mjs`, `tools/voice-page.mjs`; `model-lab/` (results,
  review notes, think timings, `index.html`, `voice.html`, `voice/*.mp3` + manifests, `card.png`).
- `docs/DECISIONS.md` — D20 approved, D21 proposed, D22 approved (Sitara).
- `docs/PHASES.md` — Now, Next 3, WA0-WA5 and SL0-SL3 rows.
- `docs/spec/GLOSSARY.md` — Sitara, Memory card. `CLAUDE.md` — Sitara rules and lab traps.
- Outside the repo: global CLAUDE.md pointer, memory `temporary-ollama-model-server.md`, secrets file, ChatGPT selectors,
  chatgpt-review skill notes, ElevenLabs flow "Sitara voice lab" on the founder's account.

## Decisions made
- D20 approved: ad-first funnel test, Rs 2,000 cap, manual answers for 7 days.
- D22 approved: name Sitara, global from day one, `qwen3.8:27b` (thinking on, 25 s cap) in the middle behind one adapter,
  facts as tokens; replaces D21's default model for now.
- Not decided (PROPOSED): playbook, voice V1-V7, memory card fields and 12-month retention, policy fixes.

## Known broken / deliberately skipped
- `npm test`: `tests/outreach-db.test.ts` fails with `spawn EFTYPE` on the cached mongod (binary MD5 matches; Windows refuses
  to run it, likely since the device reset); 333 other tests pass; build passed. Not fixed.
- Production still shows the old number — deploy only after WhatsApp Business is active on the new one.
- `/terms` contradicts `offer.ts` (48 h, 50/50, "INR or USD") and `/privacy` names no AI / voice / WhatsApp processors —
  must be fixed (SL3) before any live chat.
- No native speaker has heard the voice notes; qwen's Gujarati / Marathi / Tamil were weak, so those notes are Claude-written.
- No ElevenLabs call agent was created (account has 0 agents) — that is SL2, after the founder's go.
- "10 minutes" for photo-to-preview is a target, not measured; the `/s/` page shows demo text, English only, 3 verticals.

## Next session starts here
- Phase: founder Q&A on Sitara (playbook, voice, memory card, counts), then his one word on the PROPOSED rows; build SL1 + SL3 only after `go`.
- First command: `/boot`, then open `start "" "E:\Temp\SiteBlitz\docs\debate\2026-11-30-whatsapp-sales-bot-design\model-lab\voice.html"` and `...\model-lab\index.html` with `sitara-memory-voice.md`.
- Watch out for: do not treat the founder's questions as a "go" — and never design anything that sends a first WhatsApp
  message or call to numbers from the data (say it once, then stay inside the rules).
