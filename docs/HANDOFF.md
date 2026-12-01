# HANDOFF — SiteBlitz — Phase SL-TG2 (Sitara v2) — 2026-12-01

Previous handoff (SL-TG, Sitara on Telegram) is in git history: `git show 3e7daef:docs/HANDOFF.md`.

## Done
- Founder's ask: "not reliable / worth it yet; put my model in the middle and let it manage the data; preview not worth
  it; voice slow and not real". All three reworked and running on @sitara_siteblitz_bot (PID in `bots/sitara/data/sitara.pid`).
- Root bug: `brain.mjs` read the Gemini keys at import, before `sitara.mjs` loaded `.env` → Gemini never ran (no
  fallback, no speech-to-text: a voice note took 67 s and came back garbled). Fixed (keys read per call).
- Brain: the owner's qwen3.8:27b answers every message, no thinking pass (6-8 s instead of 22-50 s); it picks actions
  (make / remake preview, packages, order buttons, call team, voice on/off), writes team notes, keeps `facts` /
  `interest` / `objection` on the card. Real order facts (paid so far, still to pay, ready-by date) as tokens. Selling
  playbook with examples; checks for odd words ("turka") and "I build it". One follow-up per person after 20-30 h silence.
- Preview: a real phone homepage in 7 trade families → album of 3 crisp screens + 9 s video scrolling inside a phone.
- Voice: Gemini 3.8 TTS voice **Kore** (owner: "best human-like, you finalize"), two models raced on two keys (4-6 s);
  speech-to-text gemini-3.5-transcribe; worker starts in ~3 s (was 48-238 s; whisper loads only if needed).
- Verified: lab (`bots/sitara/data/lab/run-2026-12-01-nothink.log`) 40/43 clean, median 7.3 s; weak cases re-run 18/18,
  median 6 s. Real Telegram (`py -3 -I bots/sitara/e2e_tg.py --part v2`, shots `bots/sitara/data/e2e/v2-*.png`): reply
  ~8 s, preview video 45 s after the message, order facts correct (₹9,000 advance, ₹8,999 balance, "if everything
  comes today, ready by Thu 10 Dec"), voice note ~13 s after the message.

## Files changed
- `bots/sitara/brain.mjs` — lazy Gemini keys, qwen-first without thinking, actions + card fields, order facts, selling
  playbook + examples, odd-word / self-build / token checks, richer preview copy, Gemini TTS race, STT model list.
- `bots/sitara/sitara.mjs` — actions wired, order state to the brain, album + video preview, Gemini voice + edge
  fallback, team notes, one follow-up timer.
- `bots/sitara/cards.mjs` — preview page / stage / bezel templates, photo picking (`photosFor`).
- `bots/sitara/worker.py` — `preview` op (slices + ffmpeg scroll video), full-page/transparent render, `-nostdin`, warm = browser only.
- `bots/sitara/lab.mjs`, `e2e_tg.py` (part v2), `README.md`, `assets/` (2 licensed photos + CREDITS.md).
- `docs/DECISIONS.md` D24 · `docs/PHASES.md` SL-TG2 + Next 3 · `CLAUDE.md` Sitara traps.

## Decisions made
- D24 (above). Working days for the ready-by date are counted Mon-Fri (later, safer date) until the founder says
  whether Saturday counts. Follow-up timing 20-30 h / 10:00-20:00 IST / once — set by me, not by the founder.

## Known broken / deliberately skipped
- Not tested: a real voice note IN and a photo IN through Telegram (Telegram Web cannot record); STT tested on a file.
- Preview photos exist only for beauty, food (thali), coaching, textile and furniture; other trades get a designed hero
  without a photo (no wrong photo). Gemini image generation is 429 on the free keys.
- Packages card and some fixed lines are English for Hinglish customers (unchanged from SL-TG).
- Free-tier Gemini keys: one hit 429 on gemini-3.5-flash today; voice and STT depend on them (edge-tts / whisper fallback).
- `npm test` / `npm run build` not run: no `src/` change. The owner's test chat was reset; its old data is in
  `bots/sitara/data/sitara-backup-2026-12-01-before-v2-e2e.db`.

## Next session starts here
- Phase A: friend test of Sitara v2 (one real voice note, one photo of a shop board), fix odd replies, then SL3 policy pages.
- First command: `/boot`, then `Get-Content E:\Temp\SiteBlitz\bots\sitara\data\sitara.log -Tail 40`.
- Watch out for: restart only with `start.ps1`; `SITARA_THINK=1` brings back 22-50 s replies.
