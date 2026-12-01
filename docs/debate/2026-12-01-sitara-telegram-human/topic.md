# Topic - Sitara on Telegram: feel like a close, warm person (honestly), voice replies, easy ordering, premium status updates

The founder's words (2026-12-01, Hinglish, translated): "Build a complete, production-ready assistant on Telegram that my
friend and I can test. It must help each person in a fully personalised way so they are impressed. Confirming an order
must be as easy as possible, with regular status updates - not plain text messages, impressive things. It should also
reply in voice. The person talking should not feel they are talking to a bot or AI - it should feel like a human, or a
very close person."

## What exists (Claude Code is building it in parallel today)

Sitara is SiteBlitz's advisor. SiteBlitz builds small-business websites; Gujarat-based founders; serves any country.
Packages (source of truth `src/lib/offer.ts`, attached):
- Launch: Rs 7,999, 1 page, 2 working days after ready-to-build, paid 4,000 + 3,999.
- Business: Rs 17,999, 3 pages, 7 working days after ready-to-build, paid 9,000 + 8,999.
- Custom: quoted per project.
- Outside India: no price is quoted or converted; the team sends the price for that country in writing.

Stack: Telegram Bot API (long polling, inline keyboards, sendPhoto, sendVoice, sendChatAction "typing" /
"record_voice"). Brain: qwen3.8:27b (local server, JSON-schema output, thinking on, ~4-15 s per reply). Facts are
tokens (`{LAUNCH_PRICE}` etc.) that code fills from offer.ts; a raw number not in a token fails the check. Memory card
per person (name, business, type, area, city, country, language + script, services, wants, worry, stage, next step).
Voice out: Microsoft edge-tts neural voices (hi-IN, gu-IN, en-IN, ta-IN, mr-IN, bn-IN, ...), sent as an OGG/Opus voice
note. Voice in: faster-whisper transcription. Preview: headless Chrome renders a homepage for the customer's own
business (name, city, type, services from the chat or a photo of their visiting card) and sends it as a photo.
Order: inline-keyboard flow; the founder pushes status changes from his own Telegram (an admin command), and the bot
sends the customer the update.

## Hard constraints (not up for debate)

- Sitara says once, in her first reply, that she is SiteBlitz's AI advisor and the team is with her. When asked "are
  you a bot / AI / real person?" she answers truthfully, warmly, and offers a human from the team. She never claims
  to be human. Within that, everything else should feel as human and close as possible.
- No invented prices, timelines, results, client names or testimonials.
- No first message to anyone who did not write first. Status updates go only to people who placed an order.
- Payment: no gateway yet; the team shares payment details by hand after the order is confirmed.

## Agenda

1. Ten concrete rules that make Sitara's chat feel like a close, warm person (length, bubbles, typing delays in ms,
   register mirroring, name use, emoji, humour, one question at a time, memory, no repeated phrasing), honest about
   being AI. Give 3 before/after example exchanges in Hinglish.
2. Voice note vs text: when to send each, voice length, how to write text that sounds natural when spoken by a neural
   TTS voice.
3. Order confirmation in the fewest taps on Telegram: what to collect and in what order, the summary card, the inline
   buttons and their exact labels (Telegram button text fits ~20 characters on a phone).
4. The "wow" moments: the preview image of their own homepage, a timeline card, anything else cheap to build and honest.
5. Status updates after the order: stage names, what each update contains, rich Telegram formats (photo + caption,
   progress bar in text, buttons), frequency without spam.
6. The 5 worst mistakes that instantly make people think "this is a bot".
7. What to measure in the first 20 real chats to know the human feel works.

Be specific and implementable: exact numbers (ms, characters, seconds), exact labels, exact message texts. No generic
advice.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still
open.
