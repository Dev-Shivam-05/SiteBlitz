# Sitara on Telegram — @sitara_siteblitz_bot

SiteBlitz's AI advisor (spec: `docs/spec/advisor-sitara.md`, D22). Customers write first; Sitara answers in their language
(text or voice note), fills a memory card, sends a preview image of **their own** homepage, takes the order in 2 taps and
pushes a status timeline at every stage. The founders get alerts and can step in at any time.

## Try it
- Customer: open https://t.me/sitara_siteblitz_bot, press START, write about your business (any language, or a voice
  note, or a photo of a shop board / visiting card).
- Buttons: ✨ free preview · 💰 packages · 🎙 voice notes on/off. Commands: `/status`, `/packages`, `/voice`, `/start`.

## Founder (admin) side — the chat id in `TELEGRAM_ADMIN_IDS`
- Every new conversation, preview, order, "needs a teammate" moment and fallback arrives as an alert with the memory card.
- **Reply to an alert** → your message goes to that customer as "Team SiteBlitz".
- Alert buttons: ⏸ Take over (Sitara goes quiet in that chat, their messages come to you) / ▶️ Resume ·
  ⬅️ / ➡️ order stage (the customer instantly gets the new timeline image + a warm line in their language).
- `/orders` lists open orders with their buttons · `/say <chat_id> <text>`.
- Your own chat with the bot is a customer chat; alerts about it are skipped (set `SITARA_SELF_ALERTS=1` to see them).

Order stages: Order confirmed → Advance received → Details received (delivery clock starts) → Design direction →
Building → Ready for your review → Balance received → Live.
Payment is never taken by the bot: after "Confirm" the team sends the verified payment link in the chat (reply to the alert).

## Run
```powershell
# start / restart (hidden window, replaces the previous run)
Start-Process powershell -ArgumentList '-NoProfile','-ExecutionPolicy','Bypass','-File','E:\Temp\SiteBlitz\bots\sitara\start.ps1' -WindowStyle Hidden
# stop
powershell -NoProfile -ExecutionPolicy Bypass -File E:\Temp\SiteBlitz\bots\sitara\start.ps1 -Stop
```
Logs: `bots/sitara/data/sitara.log`. Memory: `bots/sitara/data/sitara.db` (SQLite, gitignored — customer data).
Secrets live only in `bots/sitara/.env` (gitignored): `TELEGRAM_BOT_TOKEN`, `TELEGRAM_ADMIN_IDS`, `GEMINI_API_KEYS`.
The Ollama server comes from `AAZIKO_OLLAMA_URL` / `AAZIKO_OLLAMA_API_KEY` (user env or `~/.claude-os/secrets`).

## How it works
| Part | File | Notes |
|---|---|---|
| Telegram loop, flows, admin | `sitara.mjs` | long polling (no public URL), per-chat queue, typing indicator, 1-3 bubbles with pauses |
| Brain | `brain.mjs` | qwen3.8:27b (thinking, 25 s cap) hedged with Gemini after 7 s or on error; JSON shape; facts as `{TOKENS}` filled from `src/lib/offer.ts`; code checks + one retry; fixed fallback |
| Memory | `store.mjs` | people (memory card), messages, orders + stage history |
| Images | `cards.mjs` | preview homepage (laptop + phone), order card, status timeline — 1080×1350 PNG via headless Chrome |
| Media worker | `worker.py` | edge-tts neural voices → OGG voice notes; Chrome renders; local whisper (fallback speech-to-text) |
| Speech-to-text | `brain.mjs` `transcribeGemini` | Gemini first (~2 s); local whisper `small` if Gemini fails (~15 s; PyAV is blocked by Windows Application Control, so ffmpeg decodes) |
| Checks | `lab.mjs` | 18 lab messages + 5 multi-turn cases through the real brain: `node bots/sitara/lab.mjs` (`SITARA_BRAIN=gemini` or `qwen` to force one) |
| Telegram e2e | `e2e_tg.py` | drives the owner's Telegram Web: `py -3 -I bots/sitara/e2e_tg.py --part chat|order|voice|admin` |

Env knobs: `SITARA_BRAIN` (hedge · qwen · gemini), `SITARA_HEDGE_MS` (7000), `SITARA_THINK_CAP_MS` (25000),
`SITARA_GEMINI_MODELS`, `SITARA_WHISPER_MODEL`, `SITARA_DEMO_LINK`, `SITARA_REFUNDS_LINK`.

## Known limits
- Runs on this PC: when the PC sleeps or is off, the bot is offline (messages wait in Telegram for up to 24 h and are
  answered when it starts again). Task Scheduler entry "SiteBlitz Sitara bot" starts it at logon (2026-12-01). For 24x7, move it to a VPS.
- The temporary Ollama server is someone's workstation; Gemini covers when it is down or slow.
- Voice notes and fallback chats go to Google (Gemini); voices are Microsoft neural voices via edge-tts. `/privacy` must
  name these processors before real customers (SL3).
- No native speaker has reviewed Gujarati / Marathi / Tamil replies or voices.
