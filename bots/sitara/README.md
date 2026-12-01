# Sitara on Telegram — @sitara_siteblitz_bot

SiteBlitz's AI advisor (spec: `docs/spec/advisor-sitara.md`, D22). Customers write first; Sitara answers in their language
(text or voice note), keeps her own memory card, sends a preview of **their own** homepage (3 phone screens + a 9 s
scrolling video), takes the order in 2 taps, knows the order's real amounts and dates, and pushes a status timeline at
every stage. The founders get alerts and her notes, and can step in at any time.

Since 2026-12-01 (owner: "put my model in the middle and let it manage everything"): the owner's qwen3.8:27b answers every
message and chooses **actions** (its tools): `make_preview`, `remake_preview`, `show_packages`, `show_order_buttons`,
`call_team`, `voice_on`, `voice_off`, plus a `team_note` and the card fields `facts`, `interest`, `objection`. Code still owns
every price, amount, date and link (tokens), and payment stays with the team. Gemini only steps in when qwen errors or
passes the 25 s thinking cap.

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
| Brain | `brain.mjs` | qwen3.8:27b first (thinking, 25 s cap), Gemini only on error / cap; actions; order facts (`orderFacts`: paid so far, still to pay, ready-by date in Mon-Fri working days); facts as `{TOKENS}` from `src/lib/offer.ts`; code checks (numbers, script, odd words, "I build it") + one retry; fixed fallback |
| Selling | `brain.mjs` SYSTEM | trade-specific value line, one step per reply, objection handling (price / trust / Instagram / later), one respectful zero-cost offer to a "no", then stop |
| Follow-up | `sitara.mjs` `followUps` | ONE nudge per person, 20-30 h after their last message when Sitara spoke last, 10:00-20:00 IST; never after stop / said no / an order / take-over |
| Memory | `store.mjs` | people (memory card), messages, orders + stage history |
| Preview | `cards.mjs` + `worker.py` `preview` | a real 390 px homepage in 7 families (beauty, food, education, retail, health, fitness, services) with licensed stand-in photos only where they fit (`assets/CREDITS.md`), rendered at 2x → 3 phone-screen JPGs (album) + 1080×1920 video of it scrolling inside a phone (ffmpeg); ~45-55 s incl. the copy |
| Images | `cards.mjs` | order card, status timeline — 1080×1350 PNG via headless Chrome |
| Voice out | `brain.mjs` `speakGemini` | Gemini 3.8 flash TTS, voice **Kore** (owner picked "most human", 2026-12-01), 2 tries of 12 s max; edge-tts neural voice in the worker as fallback |
| Media worker | `worker.py` | Chrome renders, preview video, edge-tts fallback, local whisper fallback; every ffmpeg call runs with `-nostdin` (it read the worker's command pipe and hung) |
| Speech-to-text | `brain.mjs` `transcribeGemini` | `gemini-3.5-transcribe` first (2-7 s); local whisper `small` if Gemini fails (loads on first use, not at start) |
| Checks | `lab.mjs` | 18 lab messages + 5 multi-turn cases through the real brain: `node bots/sitara/lab.mjs` (`SITARA_BRAIN=gemini` or `qwen` to force one) |
| Telegram e2e | `e2e_tg.py` | drives the owner's Telegram Web: `py -3 -I bots/sitara/e2e_tg.py --part chat|order|voice|admin` |

Env knobs: `SITARA_BRAIN` (qwen-first · hedge · qwen · gemini), `SITARA_THINK` (0 = no thinking pass), `SITARA_HEDGE_MS` (7000), `SITARA_THINK_CAP_MS` (25000), `SITARA_TTS_VOICE` (Kore),
`SITARA_GEMINI_MODELS`, `SITARA_WHISPER_MODEL`, `SITARA_DEMO_LINK`, `SITARA_REFUNDS_LINK`.

## Known limits
- Runs on this PC: when the PC sleeps or is off, the bot is offline (messages wait in Telegram for up to 24 h and are
  answered when it starts again). Task Scheduler entry "SiteBlitz Sitara bot" starts it at logon (2026-12-01). For 24x7, move it to a VPS.
- The temporary Ollama server is someone's workstation; Gemini covers when it is down or slow.
- Voice notes (in and out) and fallback chats go to Google (Gemini); fallback voices are Microsoft neural voices via edge-tts.
- Gemini keys are free tier: on 2026-12-01 one key hit 429 on gemini-3.5-flash and image models were 429 on both. `/privacy` must
  name these processors before real customers (SL3).
- No native speaker has reviewed Gujarati / Marathi / Tamil replies or voices.
