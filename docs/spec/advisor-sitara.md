# Sitara, the SiteBlitz WhatsApp advisor - spec lock (2026-11-30, APPROVED by the founder: "ye sab theek tha")

Evidence and tools live in `docs/debate/2026-11-30-whatsapp-sales-bot-design/` (`model-lab/`, `tools/`); paths below are
relative to that folder. Additions asked for after approval (frustrated owners, voice, full memory card, policies,
preview reality) are in that folder's `sitara-memory-voice.md`, marked PROPOSED until the founder approves them.

Why v2: the founder (2026-11-30, second time) said the plan is still not personal or extraordinary enough, that the
advisor needs a proper name (stop calling it "bot" / "assistant"), that SiteBlitz serves the whole world from day one
(every language must work), and that the temporary Ollama model he provided should sit in the middle to understand each
person and guide them. Evidence for every number below: `model-lab/` (results, review notes, `index.html`).

## Evidence from the model lab (qwen3.8:27b on the temporary server, thinking off, 2026-11-30)

- 18 fictional first messages: 10 languages, 6 scripts, plus trust, trick price, STOP, off-topic, a third message with
  memory, and a visiting-card photo.
- Understanding: business type, city / country and worry were extracted correctly in 18 / 18 (the card photo included:
  name, services, area).
- Code checks (script, numbers against `offer.ts`, rupee price outside India, links, STOP, length): 18 / 18 pass.
- Claude's reading found 4 problems the code cannot see: Roman Gujarati mixed with Hindi; the Arabic reply asked for the
  city that was already given (and its question was ungrammatical); the trust reply dropped the refund condition
  ("only if cancelled before the build starts"); the card reply asked for name and city that were on the card.
- Speed: median 3.6 s per reply, card photo 5.2 s (first call after idle: 18.8 s).
- A first run without the "working days" / "use what they told you" rules said "2 din" twice and ignored the name in the
  memory case; one prompt change fixed both, which shows the facts must not depend on the prompt alone.
- Thinking on (same prompt): the three problem cases re-run (Arabic, trust, card) were all correct - no re-ask, refund
  condition kept, card details used. Cost: 15 timed replies with thinking took 8.1-48.9 s, median 12.9 s
  (`model-lab/results-think.json` holds the 3 re-runs; the 12 others are in the stopped run's log only).

## Decision table

| # | Decision | Locked value (proposed) | Why |
|---|---|---|---|
| 1 | Name | **Sitara** ("star" in Hindi, Urdu, Persian; starts with "Sit(e)"). Same sound in every lab language; writable in every script. Alternatives: Saathi, Blitz. Rejected: Vaani (Meesho and Inka already ship assistants named Vaani). | Web check 2026-11-30 found no AI assistant named Sitara; "BotSaathi" exists |
| 2 | Introduction (code-owned, translated once, reviewed) | First reply starts: "Namaste, main Sitara hoon, SiteBlitz ki AI advisor. Team bhi saath hai." in the person's language. Sitara speaks in the feminine form in gendered languages; she never assumes the customer's gender. | AI disclosure (Meta policy, honesty); one place to change the name |
| 3 | Languages | Reply in the language and script the person writes. Launch gate: the 10 lab languages (Gujarati script + Roman, Hindi Devanagari + Roman, English, Marathi, Tamil, Bengali, Arabic, Spanish, Portuguese, Indonesian). Any other language is answered, and its first 20 chats are shown to the founders. | Lab: 10 languages fluent; Roman Gujarati weakest |
| 4 | Outside India | No price is quoted or converted. Sitara says the team sends the price for their country in writing and hands over. Changes only when the founder adds country prices to `offer.ts`. | `offer.ts` has INR only; `$` prices were withdrawn (tests/offer.test.ts) |
| 5 | The moment no one else gives | The person sends business name + city, or a photo of the shop board / visiting card / Instagram page. Sitara reads it, the code builds a preview of their own homepage and sends its screenshot in the same chat. Target 10 minutes; the founders approve the first 20 previews before they go out. | Lab: card read correctly (name, services, area, hours) |
| 6 | Memory card per person | Fields: name, business name, business type, area, city, country, language + script, services, wants, worry, stage, next step, consent, source. Every reply uses at least one fact the person gave; Sitara never asks for a field already filled (code check on a new `asks_for` output). | Lab problems 2 and 4 were re-asks |
| 7 | Facts as tokens | The model writes `{LAUNCH_PRICE}`, `{LAUNCH_SPLIT}`, `{LAUNCH_DELIVERY}`, `{BUSINESS_PRICE}`, `{BUSINESS_SPLIT}`, `{BUSINESS_DELIVERY}`, `{REFUND_RULE}`, `{DEMO_LINK}`, `{REFUNDS_LINK}`; code fills each from `offer.ts` with a reviewed translation. A raw number in a reply that is not in a token fails the check. | Lab problem 3 (refund condition dropped); first-run "2 din" |
| 8 | Brain in the middle | `qwen3.8:27b` on the temporary server, **thinking on** with a 25 s cap (past the cap: the same request with thinking off, about 4 s), JSON-schema output, temperature 0.4, WhatsApp "typing" shown while it works. Behind one adapter so the model is one setting (Claude or another provider when the server goes away). | Thinking fixed all 3 re-run problems; median 12.9 s vs 3.6 s; free while it lasts |
| 9 | When the brain is down | No answer in 20 s or a failed check twice: send the reviewed fixed reply for that intent in the person's language, alert the founders on Telegram. | Server is a single workstation |
| 10 | Local truth from SiteBlitz data (phase 2) | Count line for the person's city + category from `E:\SiteBlitz-World-Business-Data`, counts only, worded as "URL retained after filtering" allows ("in our data, X of Y salons in Vadodara list a website link"). Never a business name. | Project research rule; works for any country in the dataset |
| 11 | Voice notes | Until a speech model runs on the server: "Voice note mila; ek line likh denge?" in their language. After: transcribe, understand, reply in text. | The server has no speech model (`/api/tags`: one model) |
| 12 | Founders' side | Unchanged from `assistant-plan.md` s8: Telegram lead card, reminders, daily brief, tap-to-approve for discounts, refunds, publishing. | Already planned |
| 13 | Next build after "go" | **Sitara Lab**: a local WhatsApp-style chat page (laptop + phone on the same Wi-Fi) where the founder chats as any customer, in any language, sends photos, and sees the memory card fill on the side. Uses rows 2, 6, 7, 8, 9. No WhatsApp connection yet (that needs coexistence onboarding). | The founder can feel it before anything goes live |

## Out of scope (not built in the Sitara Lab)

WhatsApp Cloud API connection, payments, real preview generation (the lab shows a placeholder card), voice, the
Telegram side, the data count line.

## Acceptance criteria for the Sitara Lab

- [ ] All 18 lab messages: correct script, 0 numbers outside tokens, 0 rupee prices outside India, STOP detected, trick price refused.
- [ ] 0 replies ask for a field already in the memory card (18-message set + 5 new multi-turn cases).
- [ ] The memory card shows every field the person gave, after each message.
- [ ] Median reply time at most 15 s, slowest at most 35 s; the fallback reply appears at most 25 s after a message when the server is stopped.
- [ ] Opens on a phone on the same Wi-Fi; screenshots at 390 and 1280 px of: first message, photo message, memory card, fallback.

## Risks (said once)

- The server is someone else's workstation: when it is off, Sitara falls back to fixed replies; real customer chats
  would pass through that machine, so it is for the lab and early tests, not a permanent home.
- Native speakers have not reviewed the non-Hindi replies; Claude's reading is not a native review.
