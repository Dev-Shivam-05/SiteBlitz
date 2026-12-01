# Sitara on Telegram — @sitara_siteblitz_bot

SiteBlitz's AI advisor (spec: `docs/spec/advisor-sitara.md`, D22). Customers write first; Sitara answers in their language
(text or voice note), keeps her own memory card, sends a preview of **their own** homepage (3 phone screens + a 9 s
scrolling video), takes the order in 2 taps, knows the order's real amounts and dates, and pushes a status timeline at
every stage. The founders get FYI alerts and her notes; she never hands the customer over (D25).

Since 2026-12-01 (owner: "put my model in the middle and let it manage everything"): the owner's qwen3.8:27b answers every
message and chooses **actions** (its tools): `make_preview`, `remake_preview`, `show_packages`, `show_order_buttons`,
`give_special_price`, `voice_on`, `voice_off`, plus a `team_note`, `extra_pages` and the card fields `facts`, `interest`,
`objection`. Code still owns every price, amount, date and link (tokens). Gemini only steps in when qwen errors.

**D25 (2026-12-01, founder: "no team handover; she handles the client end to end, price included"):** there is no
"a teammate will reply" any more (a code check rejects it). Price talk is a ladder the code counts: pushback 1 = explain
the value, 2 = the smaller package / honest comparison, 3+ = the one-time special price (Launch 6,999, Business 15,999,
the floor; `SPECIAL` in `brain.mjs`), then she holds it. Extra pages 2,500 each. After "Confirm" she sends the UPI
details with the exact amount herself (`SITARA_UPI_ID`, `SITARA_UPI_NAME` in `.env`); the founders only confirm the
money arrived (➡️ button), send status lines (`/st`) and price custom work (`/quote`).

## Try it
- Customer: open https://t.me/sitara_siteblitz_bot, press START, write about your business (any language, or a voice
  note, or a photo of a shop board / visiting card).
- Buttons: ✨ free preview · 💰 packages · 🎙 voice notes on/off. Commands: `/status`, `/packages`, `/voice`, `/start`.

## Founder (admin) side — the chat id in `TELEGRAM_ADMIN_IDS`
Sitara talks to the customer; you only feed her facts. Alerts are FYI: new conversation, preview, special price given,
order, payment screenshot (forwarded), her notes.
- `/st SB-1001 <update, any language>` → Sitara tells the customer warmly and answers their follow-up questions from it.
- `/quote SB-1002 <amount> <scope and timeline>` → Sitara presents the custom price (half + half) with an Accept button;
  on Accept the order is confirmed and she sends the UPI details.
- Alert buttons: ⬅️ / ➡️ order stage. Tap ➡️ Advance received only after the money is in your bank; ➡️ Ready for your
  review also sends the balance UPI details. ⏸ Take over / ▶️ Resume still exist if you ever want the chat.
- Reply to an alert, or `/say <chat_id> <text>`, sends a message as "Team SiteBlitz" (optional, never needed).
- `/orders` lists open orders with their buttons. Your own chat with the bot is a customer chat; alerts about it are
  skipped (set `SITARA_SELF_ALERTS=1` to see them).

Order stages: Order confirmed → Advance received → Details received (delivery clock starts) → Design direction →
Building → Ready for your review → Balance received → Live.
Payment: UPI to `SITARA_UPI_ID` only. Without it set, the founders get an alert and the customer is told the details follow.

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
