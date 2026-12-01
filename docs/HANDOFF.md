# HANDOFF — SiteBlitz — Phase SL-TG (Sitara on Telegram) — 2026-12-01

Previous handoff (SF1 + SF1b + SL0) is in git history: `git show 08fbd06:docs/HANDOFF.md`.

## Done
- **@sitara_siteblitz_bot is running** (https://t.me/sitara_siteblitz_bot) from `bots/sitara/` on this PC, PID in
  `bots/sitara/data/sitara.pid`; Task Scheduler "SiteBlitz Sitara bot" restarts it at logon.
- Verified on real Telegram from the owner's account (`bots/sitara/e2e_tg.py`, shots in `bots/sitara/data/e2e/`):
  /start → Hinglish business message → warm 2-bubble reply → **preview image of the customer's own homepage** (laptop + phone)
  with buttons → Order → package buttons → order card image → Confirm → status timeline image + one-tap number share →
  /status; "real insaan ho ya bot?" → honest, warm answer; /voice → **voice-note replies** (Hindi, 20 s, caption = text);
  admin /orders → alert → "➡️ Advance received" → customer gets the new timeline + a warm line.
- Brain lab (`node bots/sitara/lab.mjs`, 18 lab messages + 5 multi-turn): qwen 34/37 clean, median 12.7 s (3 empty server
  answers); Gemini 36/37, median 2.5 s. Server down: Gemini answers in 2.6 s; no Gemini: fixed fallback in < 1 s + alert.
- ChatGPT debate round on human feel: `docs/debate/2026-12-01-sitara-telegram-human/RESULT.md`; its rules are in the prompt.

## Files changed
- `bots/sitara/sitara.mjs` — Telegram loop, conversation, preview / order / status flows, admin alerts, take-over, replies.
- `bots/sitara/brain.mjs` — prompt, JSON schema, `{TOKENS}` from `src/lib/offer.ts`, checks + retry, qwen↔Gemini hedge, Gemini STT.
- `bots/sitara/store.mjs` — SQLite memory (node:sqlite): people/card, messages, orders, offset.
- `bots/sitara/cards.mjs` — HTML for the 3 images (1080×1350).
- `bots/sitara/worker.py` — edge-tts voice notes, Chrome rendering, local whisper fallback.
- `bots/sitara/lab.mjs`, `e2e_tg.py`, `start.ps1`, `README.md` — checks, Telegram e2e, start/stop, how-to.
- `.gitignore` — `bots/sitara/data/` (customer data), pycache. Secrets only in `bots/sitara/.env` (ignored).
- `docs/DECISIONS.md` D23 · `docs/PHASES.md` Now / Next 3 / SL-TG row · `CLAUDE.md` Sitara bot traps.

## Decisions made
- D23: Telegram first; qwen primary with Gemini hedge after 7 s (Gemini free tier hit 429/503, so it backs up, not leads);
  human feel = warmth + memory + speed, AI disclosure kept; payment only via the team's verified link.

## Known broken / deliberately skipped
- Voice note IN and photo IN were not driven through Telegram (Web automation cannot record or easily attach); the STT path
  (Gemini, ~2 s) and card-photo reading (lab case `vision-card`) were tested outside Telegram only.
- Not tested with a second real person yet (friend test is the next step); admin alerts for the owner's own chat are skipped
  by design (`SITARA_SELF_ALERTS=1` shows them).
- `/privacy` does not name Gemini (voice notes, fallback chats), Microsoft voices or Telegram — SL3 before real customers.
- No native-speaker review of Gujarati / Marathi / Tamil; qwen said one odd word ("turka") in Hinglish once.
- Bot runs only while this PC is on; Ollama server is a temporary workstation. `npm test` / `npm run build` not re-run
  (no `src/` change this session).

## Next session starts here
- Phase A: friend test of @sitara_siteblitz_bot, then fix every odd reply in `bots/sitara/brain.mjs`; SL3 policy pages after.
- First command: `/boot`, then `Get-Content E:\Temp\SiteBlitz\bots\sitara\data\sitara.log -Tail 40` to read what the friend's chat did.
- Watch out for: restart the bot only with `start.ps1` (one polling instance per token; a second copy steals updates).
