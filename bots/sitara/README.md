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

**2026-12-02 rebuild (owner: "a human friend, not AI or code"):** Sitara talks like a friend who knows small business,
mirrors language and energy, never pitches twice in a row unprompted, and helps with every decision around going online
(papers, digital dukaan, content, delivery, marketing, payments), not only the website. She reads her knowledge per reply
(`knowledge.mjs`: the person's country + Indian state card, the sales SOP core + the section for the moment, the decision
area in play, audience hints), infers their customers herself (asks at most once), offers a free **business check-up**
(customers a month, average bill, running costs, margin, channels) and works out their numbers with `calc.mjs`
(profit, break-even, website payback, margin, runway, enquiry conversion, budget split) - every result reaches the chat
only as a `{CALC_*}` token. Students / freelancers / job seekers get an honest portfolio-site path. The Launch package
now lists: own logo + custom colours, first design preview within 2 working days after their details, the changes they
ask for after seeing it (one round), every problem told openly (`src/lib/offer.ts`).

**2026-12-03 (owner: "she must feel like a real human friend who listens"):** no holding line ever ("Aapka message mil
gaya, ek minute..." is gone). `converse()` keeps Telegram's "typing..." on and calls `replyBounded()` (`brain.mjs`): qwen
first (Gemini beside it after 25 s), a Gemini **rescue** of the same reply when qwen fails, breaks a check or is still busy at
70 s, and at the **120 s outer cap** (`SITARA_OUTER_CAP_MS`) or when both failed, a code-written answer to what they asked
(`lastResort`: trust, price pushback, price, career, apps / bots / marketing, or a warm question back; facts as tokens).
Proof: `node --test bots/sitara/eval/bounded.test.mjs` (stubbed models that hang or fail). Code checks reject a holding
line and giving up on a price objection ("mat lijiye", "aapki marzi"). The brand is now "helps people and businesses
grow": websites, apps, career help (job alerts, resume / portfolio), chatbots, digital marketing, online-presence boost,
AI development, CRM; investments "coming soon". Only the website packages have fixed prices; the rest is scoped by
Sitara and quoted by the founders (`/quote`). Her card also keeps `goal`, `budget`, `timeline`. Objection / trust answers:
`knowledge/objections.md` (two matching sections per reply). Acceptance set: `node bots/sitara/eval/friend-cases.mjs`.

**2026-12-03 round 2:** the Telegram display name is never stored as their name (`dropDisplayName` in `reply()`); she asks
their real name once (`card.name_asked`, code-owned). Trust answers: the model picks the 1-2 proofs that fit the worry
(paying first -> half / half + refundable advance; scam / "are you real" -> the live client site) and code adds at most
ONE missing line. Speed: a text chat's reply no longer carries the voice script (`SCHEMA_TEXT`), the card returns only
changed fields (core details stay required), knowledge 6,500 chars: on the same 22 cases the median went 19.0 s -> 13.6 s
and the output 486 -> 303 tokens. `feminize()` also fixes qwen's Roman Hindi slips ("bana ditti hoon"). Gemini's free
keys come and go (429 most of the day); there is no smaller model on the qwen server, so the fallback stays Gemini then a
second qwen pass then the code-written answer.

**2026-12-03 round 3:** **silence check-in** (owner: "kya hua, meri kisi baat ka bura laga?"): when Sitara spoke last and
they go quiet `SITARA_SILENCE_MIN` minutes (default 3, 0 = off) mid-chat (they wrote within 45 min), she sends ONE short
model-written check-in in their language and script, with their real name if known; one per silence (resets when they
write), 2 per chat per IST day, none 21:00-09:00 IST, never after stop / take-over / "said no" / an order / a founder line /
their closing line ("bye", "baad me baat"), never while their reply is still being made; no actions or buttons. A 45 s loop
(`silenceCheckIns` in `sitara.mjs`, rules in `store.mjs` `silenceDue`, state in kv `silence:<chat>`); the 20-30 h nudge is
unchanged. Proof: `node --test bots/sitara/eval/silence.test.mjs` (injected clock). **Preview follows the person:** a
Hindi (also Roman Hindi) or Gujarati chat in India gets the whole page AND the video stage in Devanagari / Gujarati (UI
words, ribbon, hours, place names via `placeIn`, Latin only when a place word is unknown); Noto Sans / Serif Devanagari +
Gujarati are embedded by unicode-range (`assets/fonts/noto-*`). `card.style` minimal / maximal wins over market and trade
(maximal: warm palette + the state's motif band); a portfolio (`person_type` individual, recruiters as audience) has no
prices, hours, map or shop photos. Proof: `node --test bots/sitara/eval/preview-person.test.mjs`; renders:
`node bots/sitara/preview-lab.mjs --only p- --out E:/tmp/sitara-preview-check` (`SITARA_PY=<python.exe>` if `py` is not on PATH).

**2026-12-03 friend v2 (Director: "her understanding and replies are weak"):** the owner's live chat showed her answering
the nearest rule instead of the person ("👋" got an English portfolio pitch and an unasked preview; "kese ho, koi update"
got "preview taiyaar ho raha hai" after it was sent; "banau ya aap se banwau?" got "aapne website banwa li hai" and the
question was never answered; a two-part message got half an answer). Root causes and fixes (`brain.mjs`):
- **Read them first.** The reply JSON starts with `heard` (what this message means in this chat, read against her last
  message and their mood) and `their_asks` (every question in it); the bubbles come after and must answer each ask. Both
  are logged (`reply ... "heard":...`) and never shown to the person.
- **Context window.** Rules + facts + knowledge were ~10k of the 12,288 tokens, so a long chat (Devanagari voice notes
  cost 2-3x the tokens of Roman Hindi) overflowed and the server silently dropped the oldest messages. Now `fitHistory()`
  keeps the newest messages whole and their older words as excerpts ("EARLIER IN THIS CHAT"), the knowledge shrinks
  first (2,500 chars at least), and 900 tokens stay free for the answer. `knowledge.mjs` really keeps its budget now
  (`clip()` with a negative max used to return almost the whole text). `sitara.mjs` reads 24 messages.
- **Chat state from code** (`chatState()`): her last question (so "ok", "👍", a name or a link is read as the answer to
  it), preview already above / offered N times (not offered again), their name used last time, the language of a
  message with no words (from `card.lang_key`), and "investments are not offered" when they ask.
- **Checks:** a wordless message answered in another language, pretending to know them ("naam suna hai"), several asks
  answered in a few words (style). `make_preview` only when they asked, agreed, or just described their business.
  Round 2 (after the first live run): a place nobody mentioned ("Mumbai me developer ho?" — `citiesIn()` in
  `knowledge.mjs` against their words + card), a Launch / Business day count that is not the token value ("Business 2
  dino me"), a domain "aapke naam pe register" with no cost words, and a long answer to an emoji (style). Prompt: "ok" /
  "👍" is not a request for the next step; the answer to her question is stored in the card; a name ask stands alone.
- **One pass for "Google pe search karke dekho".** `research.mjs` `SEARCH_ME_RE`: an explicit search request with a name
  on the card is searched before the first model pass (it used to need two passes and hit the 117 s code answer).
- **Round 3: voice notes were read as English.** A voice note is transcribed in Devanagari, which has no Roman Hindi
  words, so `romanIndic() < 0.04` called it English: the prompt said "THEY WROTE THIS MESSAGE IN ENGLISH" and the check
  rejected every Roman Hindi draft, so the owner's voice notes fell to the code answer. `writesEnglish()` now needs Latin
  script. `tidyAddress()` cleans the final bubbles: a name question beside another question goes, and the Telegram
  display name goes when they never wrote it and the card does not have it ("Shivam ji, Om Hardware ke liye ...").
- **Round 4.** "kuch samajh nahi aa raha" (overwhelmed) and "samajh nahi aa raha ki website banau ya app" (undecided)
  tripped the annoyed / confused rule, which demands a "sahi samjhi?" restate; both drafts were rejected and every sad or
  rambling message fell to the code answer (`moodAboutHer()`). A search result is their site only when its domain or
  title names them (`namesThem()` in `research.mjs`: the first hit for "Shivam" was someone else's site and she called it
  his); a capitalised name typed before "Google pe" is the query. The answer to her "customers kahan se aate hain?" is
  stored in `card.channels` by code (`channelsAnswered()`, closed list).
- **Code answers** (`lastResort`): payment + website in one message gets both (with the real gaps of a looked-up page,
  `lookUpPoints()`); sad / stressed gets empathy and no services list; "Google पे सर्च" in a voice note is about their site.
- **Round 5 (evening).** *Voice notes from a Roman-Hindi typer:* the reply mirrored the Devanagari transcript and the code
  transliterated it letter by letter ("abhee ... sarch karake aapakee saait dekhate hain"). A STATE line now asks for Latin
  letters (`voiceScriptLine`; owner types Roman Hindi, "spoken" stays native), `roman.mjs` writes Roman Hindi the way people
  type it (common words + Hindi schwa deletion: "abhi", "aapki site", "dekhte hain"), her own search in Devanagari or
  Roman Hindi ("सर्च करके आपकी साइट देखते हैं", "Dekhte hain, ...") is a promise, and a name spoken before "Google पे" is the
  search query in Latin letters ("Shivam Badoriya", matched to shivambhadoriya.com by consonants; never a one-word name).
  *One question:* `oneQuestion()` keeps the last question and drops the others (a statement before the comma stays: "Main
  theek hoon, aap sunao?" -> "Main theek hoon."); no retry spent on it. *Fallback chain:* `qwen-ctx.mjs` sends the
  num_ctx qwen is already loaded with (`/api/ps`; probe 2026-12-03: loaded at 32k by another client, a fixed 12288 reloaded
  for 7.6 s, the adopted 32768 loaded in 1 ms; cold loads use the last size seen, max 32k; the prompt stays fitted to 12288);
  each Gemini model/key pair cools after 429 (2 min), a timeout (1 min) or 503 twice (20 s) and is skipped; the rescue waits
  for a slow qwen and retries once if it then fails. The `reply` log line has `path` (primary / rescue / code), `why` the
  primary lost, and `calls` (mode, ms, `load` when the model reloaded, `ctx`, Gemini model). Proof: `node --test
  bots/sitara/eval/fallback.test.mjs`.
Proof: `node --test bots/sitara/eval/understand.test.mjs`; live: `node bots/sitara/eval/understand-cases.mjs` (11 misreads
from the live chat and the evals, code checks + a qwen judge per case, `eval/out/understand-<time>.md`).

**2026-12-04 human feel (owner: "performs well but not worth it yet"; 3 ChatGPT rounds in
`docs/debate/2026-12-04-sitara-human-feel/RESULT.md`):** buttons were the loudest bot signal: after the preview EVERY reply
carried "Order this website" (also under "kaise ho", "thanks", "bye", sad news), after an order every reply carried "See
status". `style.mjs` now decides every keyboard (`buttonPlan`, `packagesCardOk`): none under a greeting, ok, thanks, bye,
an emoji, small talk, sad or good news, stop / not interested; the order button only when THEIR words ask for the next
step ("aage kya karna hai", "order karna hai", "payment kaise"), the package card only on a price / scope ask or a fresh
special price, status only when they ask, one keyboard per turn; `/start` shows 2 shortcuts (voice stays in `/voice`).
The log has a `buttons` line per reply. `humanize()` (after the model, in `brain.mjs`): emojis fitted to the mood (cap 2,
3 on good news, none laughing at sad news, no 🚀💰📈✨✅ / hearts), one `*bold*` span (sent as Telegram HTML, plain text if
refused; never in short / casual / sad replies), no bhabhi / didi / dear they never used, no check-in tail ("kya abhi baat
karein?"), thanks / bye / ok -> one bubble without a question or "jab man kare message kar dena", a sent preview never
"taiyaar ho raha", the one question goes last. Prompt: length by moment, WARM / PRACTICAL / BUDDY tone, emoji table,
short playful "bot ho kya" answer, friend examples. Proof: `node --test bots/sitara/eval/style.test.mjs`; live:
`node bots/sitara/eval/human-cases.mjs` (15 cases, qwen judge + 0-10 human score + button rate): before 1/15, human 6.9,
buttons 11/15; after 13/15, human 8.6, buttons 3/15 (the three price / next-step cases).

**2026-12-04 round 2 (debate round 4: men vs women, aap / tum, 6 replies judged):** emojis MIRROR theirs (none when they
sent none, except good / sad news; none on any money talk or anger; cap 1, 2 if they used 2+ or good news); a price
question gets the two prices + split + "free preview ka option bhi hai" (2 bubbles if it asked only the price), a price
pushback drops feature lists (2 bubbles); no sales question under mid-chat chit-chat, no pitch after ok / thanks (a bare
"👍" to her own question keeps one soft next step), no question after the AI answer; "tum" when they ask (a `check`
issue otherwise), same warmth for men and women, no gender guess from a name. Owner decisions: the silence check-in runs
once per conversation (a 20+ min gap starts a new one) and never after thanks / bye; button labels keep at most one emoji;
stale keyboards are cleared (the first send of a newer turn removes the chat's older inline buttons; founder alerts
excluded; kv `kb:<chat>`, log `buttons cleared`). Eval now 20 cases: final 15/20, human 7.9, emoji 10/20, buttons 5/20;
the 5 new cases went 0/5, 5.8 -> 4/5, 7.8. friend-cases 22/22; understand-cases 9/12 (the 11 of 2026-12-03: 9/11, judge
23/25, was 6/11, 22/25; five runs ranged 6-9, the shared model server is noisy). Open: the qwen judge marks the founder's
honest "SiteBlitz ki AI advisor" line and the short price answer as "company-like" (bot-tease 4, price-ask 4); offering
the preview on a business intro (ChatGPT: interest first) is the owner's call.

**2026-12-04 rounds 3-4 (owner: "relevant emojis and bold quotes"):** the round-2 emoji mirror is reverted: one relevant
emoji in most warm replies even when they sent none (`moodEmoji` in style.mjs; still none on money, anger, complaints),
one *bold* line on good news / encouragement / a key takeaway (about one reply in four). The AI answer gets a playful
follow-up question again; the short price answer ends with "pasand aaye tabhi aage badhenge, koi jaldi nahi". Round 4
fixed the checks that rejected correct drafts: domain advice about someone else's site ("bhatija bana de to domain
aapke naam pe ho, pakka kar lijiye") is not a package claim, and saying their budget back ("10-15 hazaar" = "15k", a
range gives both ends the unit) is neither an agreed price nor an invented figure. A job seeker must hear the career
help (`check` issue). The code answer (`lastResort`) has a warm nephew / DIY answer and an "offered budget" answer (not a
pushback), and stores name / city / budget / role from their own words (`factsFromText`). A code-added refund link or
name ask joins its bubble inline (a trust answer stays within 4 lines). Unit tests: `eval/checks.test.mjs`.

## Try it
- Customer: open https://t.me/sitara_siteblitz_bot, press START, write about your business (any language, or a voice
  note, or a photo of a shop board / visiting card).
- Buttons on /start: ✨ free preview · 💰 packages (voice notes on/off: `/voice`). Commands: `/status`, `/packages`, `/voice`, `/start`.

## Founder (admin) side — the chat id in `TELEGRAM_ADMIN_IDS`
Sitara talks to the customer; you only feed her facts. Alerts are FYI: new conversation, preview, special price given,
order, payment screenshot (forwarded), her notes.
- `/st SB-1001 <update, any language>` → Sitara tells the customer warmly and answers their follow-up questions from it.
- `/paylink SB-1003 <https link or bank details>` → for a foreign (US$) order: Sitara sends the payment link with the exact amount due (advance, then balance). Outside India there is no UPI; after Confirm you get "💳 PAYMENT LINK NEEDED".
- `/quote SB-1002 <amount> <scope and timeline>` → Sitara presents the custom price (half + half; US$ for a foreign order) with an Accept button;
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
| Knowledge | `knowledge.mjs` + `knowledge/` | per reply, at most ~8,000 chars: `sales-sop.md` core + the section for the moment (opening, check-up, objection, close, individuals, their trade's value story), `countries/<ISO2>.json` (+ `in-states/*.json`; `_default.json` or a built-in line when missing), the `decisions.md` area in play, `audience-inference.md` until the audience is known; price bands and design notes are never put in chat prompts (design notes feed the preview copy) |
| Calculator | `calc.mjs` | follows `knowledge/calc-spec.md`: figures on `card.numbers` -> `{CALC_*}` tokens in the person's currency (profit/loss, break-even per month and per day, website payback vs Launch/Business, margin, markup, minimum price, prepaid vs COD order profit, discount impact, runway, enquiry conversion, budget band, channel split by the spec's weights); an unusual figure (guard ranges) is asked back once before use; action `calculate` re-runs the reply with the results in view; unit tests in `tests/sitara-brain.test.ts` |
| Brain | `brain.mjs` | qwen3.8:27b first, Gemini beside it after 25 s; `replyBounded()` adds the Gemini rescue and the code-written last answer under a 120 s cap (never a holding line); actions; order facts (`orderFacts`: paid so far, still to pay, ready-by date in Mon-Fri working days); facts as `{TOKENS}` from `src/lib/offer.ts`; code checks (numbers, script, odd words, "I build it", holding line, giving up on price) + one retry |
| Selling | `brain.mjs` SYSTEM | trade-specific value line, one step per reply, objection handling (price / trust / Instagram / later), one respectful zero-cost offer to a "no", then stop |
| Sales mind (C1) | `objections.mjs`, `salesturn.mjs`, `knowledge/sitara-kb.md` | rules in `docs/sitara/SOP.md`. A "no" is classified (not interested, too expensive, has a website, Instagram enough, call later, ask partner, no trust online, bad agency, angry); per person in kv `obj:<chat>`: ask the reason once, then up to 2 different value angles (their trade / city / words), then a graceful exit with the door open; stop / block / "message mat karo" ends it at once. `salesturn.mjs` wraps `replyBounded` (prepare → model → finalize enforces the step) |
| Preview changes → team | `handoff.mjs`, `sitara.mjs` `teamHandoff` | Sitara never remakes or recolours a preview: she says the design team will do it, sends the request now, they connect in this chat. Record in table `handoffs` (who, change, kind, preview link + palette, contact) + an alert to the founders (`#H<id>`) |
| Lead record | `leads.mjs`, table `leads` | one row per person, merged every turn, never erased: name, business, category, city, need, budget, timeline, decision maker, objection(s), contact time, language, sentiment, next step |
| Groq key pool | `groq.mjs` | `GROQ_API_KEYS` comma list (+ old `GROQ_API_KEY`), round-robin, a 429 / daily limit cools that key + model until reset, then the qwen / Gemini chain; keys logged as `k1`, `k2` only. Only keys the owner legally holds (see SOP §6) |
| Follow-up | `sitara.mjs` `followUps` | ONE nudge per person, 20-30 h after their last message when Sitara spoke last, 10:00-20:00 IST; never after stop / said no / an order / take-over |
| Memory | `store.mjs` | people (memory card: also state, audience, person_type, role, numbers, channels, checkup; code-owned audience_asked, decision_area; `mergeCard` never erases), messages, orders + stage history |
| Preview | `cards.mjs` + `worker.py` `preview` (the copy from `brain.mjs` `previewCopy` also follows the place card's design notes and returns a `density` family from `knowledge/design-by-market.md`; the renderer does not use it yet) | a real 390 px homepage in 7 families (beauty, food, education, retail, health, fitness, services) with licensed stand-in photos only where they fit (`assets/CREDITS.md`), rendered at 2x → 3 phone-screen JPGs (album) + 1080×1920 video of it scrolling inside a phone (ffmpeg); ~45-55 s incl. the copy |
| Images | `cards.mjs` | order card, status timeline — 1080×1350 PNG via headless Chrome |
| Voice out | `brain.mjs` `speakGemini` | Gemini 3.8 flash TTS, voice **Kore** (owner picked "most human", 2026-12-01), 2 tries of 12 s max; edge-tts neural voice in the worker as fallback |
| Media worker | `worker.py` | Chrome renders, preview video, edge-tts fallback, local whisper fallback; every ffmpeg call runs with `-nostdin` (it read the worker's command pipe and hung) |
| Speech-to-text | `brain.mjs` `transcribeGemini` | `gemini-3.5-transcribe` first (2-7 s); local whisper `small` if Gemini fails (loads on first use, not at start) |
| Checks | `lab.mjs` | 18 lab messages + multi-turn, order, price-ladder and 7 rebuild cases (check-up, portfolio, decisions, audience, Launch inclusions, Dubai numbers, short energy) through the real brain: `node bots/sitara/lab.mjs [--only id,id]` (`SITARA_BRAIN=gemini` or `qwen` to force one); each row shows prompt tokens and time per model call |
| Telegram e2e | `e2e_tg.py` | drives the owner's Telegram Web: `py -3 -I bots/sitara/e2e_tg.py --part chat|order|voice|admin` |

Env knobs: `SITARA_BRAIN` (qwen-first · hedge · qwen · gemini), `SITARA_NUM_CTX` (12288: 16384 timed out on the temporary server, and a change forces a ~20 s model reload), `SITARA_KNOWLEDGE_DIR`, `SITARA_KNOWLEDGE_CHARS` (8000), `SITARA_THINK` (0 = no thinking pass), `SITARA_HEDGE_MS` (7000), `SITARA_THINK_CAP_MS` (25000), `SITARA_TTS_VOICE` (Kore),
`SITARA_GEMINI_MODELS`, `SITARA_WHISPER_MODEL`, `SITARA_DEMO_LINK`, `SITARA_REFUNDS_LINK`.

## Known limits
- Runs on this PC: when the PC sleeps or is off, the bot is offline (messages wait in Telegram for up to 24 h and are
  answered when it starts again). Task Scheduler entry "SiteBlitz Sitara bot" starts it at logon (2026-12-01). For 24x7, move it to a VPS.
- The temporary Ollama server is someone's workstation; Gemini covers when it is down or slow.
- Voice notes (in and out) and fallback chats go to Google (Gemini); fallback voices are Microsoft neural voices via edge-tts.
- Gemini keys are free tier: on 2026-12-01 one key hit 429 on gemini-3.5-flash and image models were 429 on both. `/privacy` must
  name these processors before real customers (SL3).
- No native speaker has reviewed Gujarati / Marathi / Tamil replies or voices.
