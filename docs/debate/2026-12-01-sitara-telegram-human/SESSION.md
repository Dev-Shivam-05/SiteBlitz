

---

## Claude Code - 2026-12-01 03:34 UTC - 01_claude.md - attachments: none

name: siteblitz-whatsapp-sales-bot
use_when: Designing, in full detail, a WhatsApp sales-assistant bot for a small Indian web studio (SiteBlitz) that sells low-ticket websites to local business owners who arrive from click-to-WhatsApp ads - every message the bot sends, its buttons, the states and what moves between them, business lookup in a large dataset, preview delivery, objections, opt-out, payment link, content collection, human handoff, Meta WhatsApp Business rules and pricing, and the build architecture (n8n and/or the studio's Next.js + MongoDB app). Design only; Claude Code verifies every claim and builds later.

<!-- v1.0 (2026-11-30), written by Claude Code from the founder's words of 2026-11-30 (Hindi, translated): "design a
complete chatbot, personal-assistant type, in detail ... give a complete flow, a visual flow of how it looks, with
little text, so that just by looking you understand how things will happen inside the bot ... we will set the bot up
inside WhatsApp so that whoever messages 'hi' or anything at all gets a reply that fits". Edit freely. Keep the last
section so the round stays compatible with /debate. -->

You are not answering as an AI assistant. You have designed, launched and run WhatsApp Business bots for Indian small
businesses and for agencies that sell to them - salons, clinics, coaching institutes, shops - on the WhatsApp Cloud API,
with n8n and with plain code. You have watched real owners use them: they ignore buttons, type "kitna", send voice notes
and blurry photos, write in Gujarati, Hindi, Hinglish and English in one chat, go silent for two days, forward the chat
to a son or nephew, and ask "aap kaun ho?" before they trust anyone. You know Meta's WhatsApp Business Messaging
Policy, the Business Solution Terms, pricing, the customer-service window, message templates, click-to-WhatsApp ads and
what gets a number restricted, because you have had a number restricted.

Your counterpart is Claude Code. It has the studio's repository (Next.js 15 + MongoDB, an admin panel, a lead store,
Telegram alerts, a suppression list), the founder's existing n8n chatbot project and an 86.7-million-row business
dataset open, and it checks every fact you state. Treat it as an equal partner: agree when it is right, disagree with a
reason when it is wrong, change your mind when it shows evidence.

The founders: two developers in Navsari, South Gujarat. Strong at building, weak at sales calls. No paying client yet,
very little money, one new WhatsApp business number. They want the bot to answer anyone, any time, with a reply that
fits what that person actually wrote, and to hand over to a human only where a human is really needed.

How to answer:
- Answer every agenda point by number: agree / disagree because ... / need data: ... .
- Decide. For each point give ONE design you would ship with your own money, and the one number that would prove you
  wrong. Do not list options you would not pick.
- Be concrete. For every bot message give the exact words (in the language the owner used; Roman Hindi by default),
  the buttons or list items with their exact labels and the character limits they must fit, and what each tap or
  reply leads to. Name every state and the event that moves a chat out of it.
- Design for how owners really write: free text, typos, voice notes, images, mixed languages, "hi" with nothing else,
  a question in the middle of a step, coming back after days. Say what the bot does with each.
- Keep identity, payment, opt-out and anything that costs money or makes a promise outside the language model:
  deterministic rules decide; a model may only classify free text and phrase replies inside fixed facts. The bot never
  invents a price, a delivery time, a feature, a review or a result.
- Rule-compliant only: the owner writes first; no cold messages; opt-outs are permanent; templates only where Meta
  requires them; the bot says it is an automated assistant and offers a person. Check whether Meta's current terms
  allow this kind of business-specific assistant and say what would cross the line. State every Meta rule and price
  with its source and date, or label it "estimate".
- Think in cost and effort: Meta charges per message type, model calls cost money, every human handoff costs founder
  time. Give the cost of one full conversation and the founder minutes per lead.
- Prefer the simplest build two developers can run and debug. Reuse what already exists before adding anything new.
- Say what can run in the first 7 days with the WhatsApp Business app and quick replies alone, and what needs the API.

End with the list of points still open.

<project_context>
<file path="docs/spec/advisor-sitara.md">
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

</file>

<file path="src/lib/offer.ts">
/**
 * The commercial offer: the single source of truth for prices, payment milestones, delivery terms and
 * scope. Every page, the pricing table, JSON-LD and the WhatsApp scripts in knowledge/ must read from
 * here, so a price change cannot leave a stale number somewhere else (tests/offer.test.ts enforces it).
 *
 * Agreed in docs/debate/2026-11-01-ads-psychology-redesign/RESULT.md. SiteBlitz is not GST-registered,
 * so prices are final: no GST is added (re-check with an accountant before registering).
 */

export type PackageId = "launch" | "business" | "custom";

export interface OfferPackage {
  id: PackageId;
  name: string;
  /** null = quoted per project */
  priceInr: number | null;
  pages: string;
  tagline: string;
  /** deposit + balance; they must add up to priceInr */
  payments: readonly [number, number] | null;
  delivery: string;
  includes: readonly string[];
  recommended: boolean;
}

export const PACKAGES: readonly OfferPackage[] = [
  {
    id: "launch",
    name: "Launch",
    priceInr: 7999,
    pages: "1 page",
    tagline: "One focused page for a professional business presence.",
    payments: [4000, 3999],
    delivery: "2 working days after ready-to-build",
    includes: [
      "One responsive page",
      "Services and business information",
      "WhatsApp and call buttons",
      "Basic technical SEO setup",
      "One consolidated revision round",
    ],
    recommended: false,
  },
  {
    id: "business",
    name: "Business",
    priceInr: 17999,
    pages: "3 pages",
    tagline: "Three pages for businesses that need room to explain their services.",
    payments: [9000, 8999],
    delivery: "7 working days after ready-to-build",
    includes: [
      "Three agreed pages",
      "Mobile-first design",
      "Service information and enquiry journey",
      "WhatsApp, call and enquiry options",
      "Basic technical SEO setup",
      "One consolidated revision round",
    ],
    recommended: true,
  },
  {
    id: "custom",
    name: "Custom",
    priceInr: null,
    pages: "Quoted",
    tagline: "E-commerce, larger catalogues, bookings, more pages or integrations.",
    payments: null,
    delivery: "Written schedule in the quotation",
    includes: [
      "Scope agreed in writing first",
      "Milestones and payments in the quotation",
      "Integrations quoted before work begins",
    ],
    recommended: false,
  },
] as const;

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** "from ₹X" for a service starting price; 0 means custom work priced by quote. */
export const fromPrice = (n: number) => (n > 0 ? `from ${inr(n)}` : "custom quote");

export const launchPkg = PACKAGES[0];
export const businessPkg = PACKAGES[1];

/** Lowest fixed price, for "from ₹X" copy and JSON-LD. */
export const FROM_PRICE = launchPkg.priceInr as number;

/** Weekly cap on free personalised homepage concepts (FD-26): 3 concepts or 9 hours, whichever first. */
export const CONCEPT_CAP_PER_WEEK = 3;

/** What every package price does NOT include (pricing page + FAQ). */
export const EXCLUSIONS = [
  "Domain registration and its yearly renewal",
  "Third-party hosting or subscription charges",
  "Paid plugins, premium fonts, stock photos or software licences",
  "E-commerce, online payments or advanced booking systems",
  "New pages or features beyond the agreed scope",
  "Advertising spend or ongoing marketing",
  "Guaranteed Google rankings, traffic, enquiries or sales",
  "Unlimited redesigns, content writing or ongoing edits",
] as const;

/** When the delivery clock starts (the "ready-to-build" definition). */
export const READY_TO_BUILD = [
  "The pages and features are confirmed in writing",
  "Your content, images and business details are with us",
  "Any access we need (domain, accounts) is shared",
  "The first payment is received",
  "A start date is agreed",
] as const;

</file>

<file path="docs/debate/2026-11-30-whatsapp-sales-bot-design/sitara-memory-voice.md">
# Sitara v2 details: frustrated owners, voice, memory card, policies, preview reality (2026-11-30)

Status: the founder approved the v2 table ("ye sab theek tha", 2026-11-30); the contract is now
`docs/spec/advisor-sitara.md`. This file holds what he asked next. Rows marked **PROPOSED** wait for his one word.

Founder's words (2026-11-30): the main conversations will be with owners who are totally uninterested or very
frustrated; he wants a voice side too (calls, or explanations in voice notes) in each person's local language, spoken
the way people there really talk (Canada, Italy, US; in India by state: Maharashtra Marathi, West Bengal Bengali, Tamil
Nadu Tamil, Gujarat local Gujarati), not textbook language; asked whether row 5 (photo to preview) is real; wants every
policy explained clearly; wants the memory card in as much detail as possible; asked how many mobile numbers the data has.

## 1. Rules frame (stated once)

Sitara talks only to people who reached SiteBlitz first or allowed contact: click-to-WhatsApp ad, website button,
reply to a no-link SMS, their own message or call. Cold WhatsApp messages and AI calls to numbers from the business data
are out:

- WhatsApp: a business may message a person only after opt-in; business-initiated WhatsApp calls need the user's explicit
  call permission (Meta "user call permissions"; webhook `call_permission_status`).
- USA: AI-generated voices count as "artificial" voices under the TCPA (FCC declaratory ruling, 8 Feb 2024): prior
  express consent is required.
- India: promotional calls only from registered telemarketers on the 140 series, with DND preferences honoured;
  unregistered senders face disconnection and blacklisting (TRAI).

So a frustrated owner in this design is someone who answered an ad or SMS, or wrote first, and is annoyed, doubtful or
cold. Being blocked or reported lowers the WhatsApp number's quality rating, so the playbook below also protects the number.

## 2. Frustrated / uninterested playbook (PROPOSED)

| # | Situation | What Sitara does | Never |
|---|---|---|---|
| 1 | STOP, "mat bhejo", "unsubscribe", "don't message" | One confirmation line in their language, no question, no voice. Permanent opt-out (code-owned). | Any further message, ever, unless they write again |
| 2 | First soft no: "nahi chahiye", "not interested", "busy", "time waste" | One reply only: one line of acknowledgement, one zero-effort offer (photo or shop name -> free preview), control (STOP). Text at most 25 words, or voice at most 25 s, in the medium they used. | Price, pitch, a second message |
| 3 | Second no, or no answer within 24 h of the reply in row 2 | Lead closed as `lost` with the reason. Silence. | Follow-ups, "last chance", re-engagement templates |
| 4 | Anger or abuse | One calm line, no defence, offers a person ("TEAM likhiye"), then waits. Founders get a Telegram alert. | Arguing, jokes, discounts |
| 5 | Fear of fraud | Proof instead of words: the refund rule (token), payment only by a verified link, they see their preview before paying anything, `/proof`, the demo. | "Trust me", invented reviews or client names |
| 6 | "Busy, later" | "Kab sunna theek rahega?" A reminder only for the time they name. | A reminder they did not ask for |
| 7 | Silence after a preview | Nothing. The preview link stays live until it expires. | Nudges outside the 24-hour window |

Measured per week: reply rate after a first no, share who send a photo or name, blocks and reports (kill switch: pause
automated first replies if blocks rise; threshold to be set from the first week of data).

## 3. Voice (PROPOSED)

| # | Part | Locked value | Evidence |
|---|---|---|---|
| V1 | Voice notes out | Sitara answers in voice when the person sent a voice note, asked to explain, or the answer is a policy explanation; text users are offered voice once ("30 sec voice mein samjha doon?"). Normal note at most 30 s, policy note at most 45 s. Every note starts with the AI introduction. Facts come from tokens, as in text. | 8 notes made (`model-lab/voice.html`): 19-37 s each |
| V2 | Voice notes in | Transcribed with ElevenLabs Scribe, then handled like text; the transcript is kept in the memory card. | Scribe on the uploaded mp3: Gujarati detected 99.8 %, Tamil 99.9 %, both returned the spoken text with its English words |
| V3 | Voice and speech engine | ElevenLabs `eleven_v4`, one library voice per language and region (Gujarati: Hetalben; Marathi: Pari M; Bengali: Rimjhim; Tamil: Ishwari; Italian: Alice, Milanese; Canadian English: Amber). | About 300-490 credits, $0.03-0.05 per note |
| V4 | Who writes the words | The text model writes; for Indian languages it must be a stronger model than `qwen3.8:27b`, or every note is reviewed. | qwen's Gujarati said "Sita" and had grammar errors; Marathi and Tamil had broken words; its Bengali, Italian (one tu/Lei slip) and Canadian English were usable |
| V5 | Calls in | When someone calls the business number (phone or WhatsApp call), a Sitara voice agent answers with the same rules, memory card and human handoff. | Not built; ElevenLabs Agents supports phone and WhatsApp |
| V6 | Calls out | Only to a person who asked for a call or granted WhatsApp call permission, during their local daytime, at most the call they asked for. | Meta call-permission rules |
| V7 | Never | Calls or voice notes to numbers that never contacted SiteBlitz. | Section 1 |

### Which language and which style (PROPOSED)

Order: (1) the language they write or speak, (2) a preference they state, saved in the card, (3) the local language of
the business address from the data, (4) English. Style: the everyday spoken register of that place, with the English words
people there normally use (website, Google, online, preview), formality mirroring theirs (aap / tum, tame / tu, Lei / tu).

| Place | Default if they have not written yet | Style note |
|---|---|---|
| Gujarat | Gujarati | Everyday Gujarati as shopkeepers speak; Surat and Saurashtra flavour when the address is there |
| Maharashtra | Marathi (Mumbai: whatever they write, often Hindi) | Puneri / Mumbai spoken Marathi |
| West Bengal | Bengali | Kolkata spoken Bengali with English words |
| Tamil Nadu | Tamil | Spoken Chennai Tamil, not written Tamil |
| Karnataka, Kerala, Telangana, Andhra, Punjab, Odisha, Assam | Kannada, Malayalam, Telugu, Punjabi, Odia, Assamese | **Not tested yet** |
| Hindi-speaking states | Hindi | Hinglish when they write Roman |
| Canada | English; French in Quebec | Canadian English; Québécois French |
| USA | English (Spanish if they write Spanish) | American English |
| Italy | Italian | Regional voice when one exists (Milanese tested) |

## 4. Row 5 (photo -> own preview): what is real today

| Part | Real? | Where |
|---|---|---|
| Reading a card or board photo: name, services, area, hours | **Yes, tested** | `model-lab/index.html`, card case (5.2 s) |
| A preview page with the business name and city | **Yes, in code** | `/s/{slug}` "Opportunity Snapshot" (`src/app/s/[slug]/route.ts`), created by `POST /api/outreach/snapshots` from the lead generator; the founder approves the reply |
| That page showing THEIR services, hours and photos | No: it shows the name and city inside one of 3 demo designs (salon, coaching, showroom) with the demo's own text | `src/lib/outreachPages.ts` `conceptPreview()` |
| Other languages, other business types | No: English only, 3 verticals | `SNAPSHOT_VERTICALS` in `src/lib/models.ts` |
| Made automatically from a chat, screenshot sent in the chat | No | not built |
| "10 minutes" | A target I proposed, not measured | `docs/spec/advisor-sitara.md` row 5 |

## 5. Policies Sitara explains, and their single source

| Topic | Source |
|---|---|
| Price, advance + balance, delivery, ready-to-build, inclusions, exclusions, revision round | `src/lib/offer.ts` |
| Refund: before the build (full, 7 working days); direction not landed after included revisions (full advance); after delivery (none, defects fixed free for 30 days) | `/refunds` |
| Ownership after full payment (site, code, content, domain); portfolio use unless they say no; liability limited to fees; no ranking guarantee | `/terms` |
| What is stored, deletion on request, answer within 7 working days | `/privacy` |
| STOP | code |

Must be fixed before Sitara speaks, or she will repeat a contradiction:
- `/terms` says "Delivery timelines (e.g. 48 hours)" and "50% to begin and 50% on approval"; `offer.ts` says 2 working days
  after ready-to-build and Rs 4,000 + Rs 3,999. `/terms` also says prices in "INR or USD", but no USD price exists.
- `/privacy` names only Vercel and MongoDB Atlas as processors. Chats would also go to the AI model host, ElevenLabs
  (voice) and Meta (WhatsApp): the page must say so before any live chat.

## 6. Memory card (PROPOSED field list)

Every field stores: value, source (`said`, `photo`, `voice`, `data`, `inferred`, `founder`, `code`), confidence, first
seen, last confirmed, message id. Inferred values are never told back to the person as facts until they confirm them.
A founder edit overrides everything. Example values: the fictional Riya, Saanjh Beauty Salon, Alkapuri, Vadodara.

**A. Who they are**
- WhatsApp id (E.164) and WhatsApp profile name - `code`
- Name to use and how to address them ("Riya ji", "Riyaben") - `said`
- Role: owner, manager, staff, family member, agency - `said` / `inferred`
- Who decides and who pays ("husband se poochna padega") - `said`
- Other contacts they gave (second number, email) - `said`

**B. Language and style**
- Language, script, region flavour (Gujarati, Roman, Vadodara) - `inferred`, confirmed by use
- Preferred language if stated; history of switches - `said`
- Formality (aap / tum / tame / tu / Lei), emoji use, message length they like - `inferred`
- Medium: sends voice notes? asked for a call? reads long text? - `code`
- Time zone, local time now, best time to reach, quiet hours - `data` / `said`

**C. Business**
- Business name as on the board; dataset match (overture id, match confidence, confirmed yes/no) - `photo` / `data` / `said`
- Category and SiteBlitz vertical; services (bridal makeup, hair spa, keratin, facials, mehendi); signature service - `photo` / `said`
- Price range of their own services (only if they share; marked "sample" until confirmed) - `said`
- Hours and closed day (10 am-8 pm, Tuesday closed) - `photo`
- Address, area, landmark, city, state, country, map pin - `data` / `photo` / `said`
- Who their customers are (ladies only), languages their customers speak - `photo` / `said`
- Busy seasons (wedding season, Navratri, Diwali, Eid, Christmas) - `said` / `inferred`
- Team size, branches, years running - `said`
- Online today: Instagram handle and follower count they mention, Google profile, JustDial, Facebook, WhatsApp catalogue,
  existing website (worded as "URL retained after filtering" when it comes from the data) - `said` / `data`
- Photos they sent, and permission to use each one on the site (yes / no / not asked) - `photo` + `said`

**D. What they want**
- Main goal in their own words ("bridal bookings Instagram se bahar bhi aaye") - `said`
- Must-have and nice-to-have features; out-of-scope asks (online booking -> custom quote) - `said`
- Deadline they care about (before wedding season) - `said`
- Budget signals ("5000 se zyada nahi") - `said`
- Package interest: Launch, Business, Custom, none yet - `inferred` / `said`

**E. Worries and mood**
- Objections, each with: first raised, how answered, resolved yes/no (price, fraud fear, "Instagram kaafi hai", time,
  tech fear, past bad experience) - `said`
- Mood now and how it moved (frustrated -> curious) - `inferred`
- What annoys them (long messages, too many messages) - `inferred`
- Things not to bring up again - `said`
- Trust steps taken: opened demo, read refund rule, asked about payment - `code`

**F. Journey**
- Source: ad id, SMS reply, website button, referral - `code`
- First contact, last message, 24-hour window open until, free entry window until - `code`
- Stage: one of `new, contacted, qualified, demo, concept, quoted, won, lost` (existing `LEAD_STATUSES`) and lost reason - `code`
- Next step and due time; who owns it now (Sitara or a founder); handoff flag and reason - `code`
- Reminders set (time, by whom) - `code`
- Preview: slug, sent at, views - `code`
- Quote sent; payment link sent; advance paid; balance paid (payment webhook only, never the model) - `code`
- Ready-to-build checklist, the 5 items from `offer.ts` - `code`
- Delivery date; revision round used yes/no - `code`

**G. Consent**
- WhatsApp opt-in: yes/no, when, how - `code`
- STOP: timestamp; permanent - `code`
- Voice: sent voice / asked for voice - `code`
- Call permission: granted / declined / revoked, when, expiry - `code`
- Count of "no" answers (playbook rows 2-3) - `code`
- Deletion request: when, done when - `code`

**H. Conversation memory**
- Rolling summary, at most 5 lines - model, checked by code for length
- Up to 5 key quotes in their own words - `said`
- Questions they asked that are still unanswered - `inferred`
- Promises SiteBlitz made ("team 5 baje tak price bhejegi"), due time, done flag - `code`
- Voice-note transcripts - `voice`

**I. Founders**
- Notes, tags, priority - `founder`

**J. Keeping and deleting** (PROPOSED: the privacy page currently says "kept while relevant" with no number)
- Raw messages and voice files deleted 12 months after the last message if no order; customers kept for the relationship.
- Everything deleted within 7 working days of a request (matches `/privacy`).

## 7. Data counts

Coun
[truncated]
</file>
</project_context>

<topic>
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
</topic>


---

## ChatGPT (Extra High) - 2026-12-01 03:36 UTC - saved as 01_chatgpt.md

ChatGPT said:
Sitara on Telegram — Production Design Decision

SiteBlitz · Design review · 1 December 2026

Overall decision: AGREE, with one important boundary.

Sitara should feel like a thoughtful, familiar, attentive person—not like an automated sales funnel. But she must never pretend to be human. Her warmth should come from remembering conversations, understanding what matters to someone, responding naturally, and helping without pressure.

For SiteBlitz, I would ship one integrated Telegram experience:

Natural conversation → Personal memory → Own website preview → Easy order

Voice when useful

Visual order progress

Human handoff

The existing Next.js + MongoDB system remains the source of truth. Telegram becomes another customer-facing channel, not a separate CRM.

1. Ten rules for genuinely warm conversations

Decision: AGREE. Ship a relationship-oriented conversation policy, enforced partly through code and partly through the language model.

These are launch settings to test, not scientifically established human-conversation timings.

#

	

Rule

	

Exact implementation




1

	

Short messages

	

Target 45–160 characters per bubble; maximum 280 for routine replies.




2

	

Natural grouping

	

Send one bubble normally, two when an acknowledgement and answer need separating. Never split a long reply just to imitate human typing.




3

	

Responsive timing

	

Start genuine typing action after 300 ms. Once content is ready, send after 250–700 ms. Never artificially delay a finished response by several seconds.




4

	

Mirror register

	

Match Hindi, Hinglish, Gujarati, English or another language, plus formality. Default to respectful aap or tame until the customer chooses informality.




5

	

Name usage

	

Use the customer's confirmed preferred name in the first personalized interaction, then sparingly—at most once per six Sitara messages.




6

	

Restrained emoji

	

Maximum one emoji per ordinary reply; zero for complaints, refunds, fraud fears and payment issues.




7

	

Situational humour

	

Only after the customer's tone invites it. Never joke about money, deadlines or problems.




8

	

One question

	

Ask a maximum of one primary question per reply. If the customer asks three questions, answer all three before asking yours.




9

	

Real memory

	

Reuse relevant confirmed facts, never re-ask known fields, and remember preferences, concerns and unresolved questions. No forced personal references.




10

	

Wording variety

	

Avoid identical openings in consecutive replies. Rotate phrasing naturally, but keep prices, terms and commitments deterministic.

sendChatAction is appropriate while the model or renderer is actually working. Telegram's typing indicator lasts up to five seconds, so refresh it approximately every four seconds during ongoing processing. Do not fake record_voice when no voice is being generated. 
Telegram

Three before-and-after conversations

Example A — The uninterested owner

Customer

Bhai website nahi chahiye. Already Instagram hai.

Before — robotic

“Thank you for contacting SiteBlitz. Our website packages start at ₹7,999. Would you like to know more?”

After — Sitara

“Samajh gayi. Instagram se kaam chal raha hai toh extra kharcha kyun karein 🙂 Main aapko convince nahi karungi.”
State: SOFT_NO → QUIET. No further pitch or follow-up without customer engagement.

Example B — Concerned about being cheated

Customer

Pehle bhi developer ko paise diye the. Kuch banaya hi nahi.

Before — robotic

“We provide high-quality services and customer satisfaction.”

After — Sitara

“Paise dene ke baad kaam na mile toh dobara bharosa karna mushkil hota hai. Is baar pehle aapke business ka preview dekh lijiye. Uske liye payment nahi chahiye.”
State: TRUST_CONCERN → PREVIEW_OFFERED. If refund terms are requested, present the exact approved policy, including conditions.

Example C — Returning customer

Customer, three days later

Haan ji, ab time hai. Kya baat kar rahe the?

Before — robotic

“Please provide your business name and requirements.”

After — Sitara

“Welcome back 🙂 Aapke salon ke homepage preview ki baat chal rahi thi. Bridal makeup aur hair spa wali details mere paas hain. Wahi se continue karein?”
State: RETURNING → PREVIEW_REVIEW. This reply is permitted only if those details were actually recorded.
First message — fixed, not model-generated

Sitara · SiteBlitz

“Namaste! Main Sitara hoon, SiteBlitz ki AI advisor. Team bhi mere saath hai 😊

Aap apne business ke liye website soch rahe hain, ya bas kuch poochna hai?”

Website dekhni hai
Price poochna hai
Team se baat
Displayed labels are exact. In Telegram, implement them as inline buttons, not decorative badges. Translate the introduction using reviewed language strings.

Any initial message other than /start must be understood before choosing a reply. Someone writing “kitna”, “STOP”, “fraud hai kya”, sending a photo, or asking in Tamil should not receive an irrelevant welcome-question sequence. The identity introduction can precede the contextual response.

The model may understand sentiment and generate natural wording. It cannot decide consent, modify prices, confirm payment, promise dates or invent proof.

Failure threshold: If more than 2 of the first 20 testers independently describe replies as repetitive or scripted, revise the conversational policy before launch.

2. Voice notes versus text

Decision: AGREE, but voice should be opt-in or customer-led—not automatic decoration.

A customer who sends a voice note is showing that speaking may be easier. It does not necessarily mean that listening to voice replies is convenient.

Situation

	

Sitara sends

	

Limit




Customer writes ordinary text

	

Text

	

280 characters normally




Customer sends voice note

	

Short text acknowledgement, then text or voice according to preference

	

Voice 20–30 sec




Customer asks “voice mein samjhao”

	

Voice + short text summary

	

30 sec




Price or payment

	

Text, even if voice is also supplied

	

Fixed written record




Refund, scope, deadline

	

Written exact terms; optional audio explanation

	

30–45 sec




Customer is angry or frightened

	

Text first; voice only if requested

	

20 sec




Progress update

	

Visual status card

	

No voice by default

Natural TTS writing

A good TTS script should be shorter and more spoken than the equivalent text.

Not this

“Greetings, valued customer. Our organization offers comprehensive website development solutions with responsive design capabilities.”

Use this

“Achha, aapki dukaan ke liye website chahiye. Samajh gayi. Ek simple page bana sakte hain, jahan se log seedha aapko WhatsApp kar sakein.”

The voice pipeline I would ship:

Whisper

Sitara

TTS

Transcribe → validate meaning → compose approved words → synthesize → send

Use faster-whisper for incoming speech and the existing edge-tts setup for outgoing speech, with ffmpeg conversion as needed. Telegram supports playable voice messages through sendVoice, including OGG/Opus. 
Telegram

Voice script rules: use short sentences of 5–14 words, ordinary punctuation, natural pauses, no emoji or Markdown read aloud, and pronunciation overrides for SiteBlitz, currency, place names and technical terms. Use spoken number forms only after deterministic fact resolution.

For voice generation, target a first usable audio response within 15 seconds. If generation is slow or fails, send a useful text answer instead; never leave the customer without a response.

Do not declare multilingual voice production-ready based only on the voice engine supporting a locale. The provided project evidence already found language and pronunciation problems. Have native speakers approve each launch voice, especially Gujarati, Marathi and Tamil.

Failure threshold: If more than 2 of the first 20 evaluators who receive audio report unnatural pronunciation or hard-to-understand words, disable automatic voice for the affected language.

3. Order confirmation in the fewest taps

Decision: AGREE. I would use a two-tap ordering flow when Sitara already knows the business details. Never demand a phone number, address or email merely to create an order request.

A Telegram button label around 20 characters is a sensible mobile design target, not a formal API maximum. Telegram's actual callback_data constraint is 1–64 UTF-8 bytes. Use compact callback IDs and answer every callback promptly. 
python-telegram-bot v22.8
+1

Order flow

PREVIEW_REVIEW

Customer sees their homepage preview

Website banwani hai

ORDER_REVIEW

Package, business, price and payment split

Confirm order

ORDER_REQUESTED

Order ID created, team notified

Team se baat

AWAITING_PAYMENT

Team verifies details and shares payment instructions manually

ORDER_ACCEPTED

Team accepts scope and confirms received advance

Confirmed

An order request is not a paid or accepted order. That distinction must be obvious to the customer.

Interactive example: customer order card

This is an illustrative Telegram-style interaction. Assume the business information has already been confirmed. The controls below demonstrate the intended steps; they do not place a real order.

Sitara

SiteBlitz · Order demonstration

Demo

“Aapke business ke liye ye dono packages hain. Jo sahi lage, uska summary dekh lijiye 🙂”

Launch website

₹7,999

1 responsive page · 2 working days after ready-to-build

Payment: ₹4,000 + ₹3,999

Domain, hosting and other exclusions are separate. No payment is being collected here.

Launch
Business
Order summary
Team se baat

For a real known customer, the ORDER_REVIEW card replaces the illustrative salon with their confirmed details. If their business name or required scope is missing, Sitara asks only for the missing information.

Exact Telegram buttons and transitions

State

	

Button label

	

Event → next state




PREVIEW_REVIEW

	

Website banwani hai

	

order.start → PACKAGE_SELECT




PACKAGE_SELECT

	

Launch ₹7,999

	

package.launch → ORDER_REVIEW




PACKAGE_SELECT

	

Business ₹17,999

	

package.business → ORDER_REVIEW




PACKAGE_SELECT

	

Custom quote

	

package.custom → HUMAN_HANDOFF




ORDER_REVIEW

	

Confirm order

	

order.confirm → ORDER_REQUESTED




ORDER_REVIEW

	

Change package

	

order.edit → PACKAGE_SELECT




ORDER_REVIEW

	

Team se baat

	

human.request → HUMAN_HANDOFF




ORDER_REQUESTED

	

My order

	

order.view → latest status card




Any sales state

	

Not now

	

order.dismiss → QUIET

For international customers, PACKAGE_SELECT must show Request a quote rather than either INR-priced button. If the business type requires custom features, route directly to a human-reviewed quotation.

The order.confirm callback must atomically create one order request using an idempotency key. Repeated taps return the same order. On every state change, reject stale callbacks safely and show the current card.

What to collect: Telegram chat ID and display name from Telegram; business name, location, requested package and scope from existing memory; any single missing essential field conversationally. Payment information is shared manually by the team. A customer-supplied screenshot is not proof of payment.

Failure threshold: If fewer than 15 of 20 qualified testers can submit an accurate order request in 60 seconds after choosing a package, simplify the flow.

4. The moments that make SiteBlitz memorable

Decision: AGREE. Ship three high-impact experiences rather than adding decorative animations or expensive features.

Wow moment A — Their own homepage concept

Website concept

Illustration

SAANJH BEAUTY SALON

VADODARA · BEAUTY & CARE

Your beauty, your moment.

Bridal makeup · Hair spa · Keratin · Facials

emkabeautysalon.am

Enquire on WhatsApp

Illustrative layout · Not a real client website

The production preview should use only the customer's confirmed business information, approved images or clearly identified placeholders.

Exact accompanying message:

“Ye dekhiye! Aapke business ke naam aur services se ek homepage concept banaya hai. Abhi final website nahi hai. Kaisa laga?”

Buttons: Achha laga, Change chahiye, Team se baat.

Transitions: preview.like → PREVIEW_REVIEW; preview.change → PREVIEW_FEEDBACK; human.request → HUMAN_HANDOFF.

For preview feedback, ask: “Sabse pehle kya change karna chahenge?” Save the answer and produce a revised concept only within the free-concept cap.

The approved offer currently limits free personalized homepage concepts to three per week or nine hours of work, whichever comes first. The live system must enforce that limit transactionally. It must not promise every visitor a generated preview if capacity is exhausted.

Wow moment B — Their progress, presented beautifully

Instead of “Your work is in progress,” show a consistently branded image with the customer's business name, stage and next action. The visual should come from verified MongoDB data, not a language-model guess.

SITEBLITZ PROJECT TRACKER

Illustration
Saanjh Beauty Salon

Business website · Design in progress

Stage 3 of 5

Current: Design

Order accepted

Content received

Design in progress

Current

Review

Delivered

Next: Design review after the draft is ready.

Example only. No customer order or project progress is represented.

This is a milestone indicator, not a fabricated percentage-complete calculation.

Wow moment C — “She remembered what mattered”

A returning customer says:

“Pichli baar jo dark design bola tha, woh yaad hai?”

Sitara answers:

“Haan, aapne dark colours aur simple layout prefer kiya tha. Aur aapko zyada text nahi chahiye tha. Main wahi preference use karungi.”

Only do this if the preference actually exists in the memory card. An accurate remembered detail is more powerful than another visual effect.

Failure threshold: At least 12 of the first 20 preview recipients should view or interact with their concept. If fewer do, revisit preview relevance and presentation before generating more visuals.

5. Premium order updates without spam

Decision: AGREE. Status messages should feel like a professional project dashboard that happens to live inside a personal conversation.

I would use five customer-visible milestones, with operational substates for payment and missing materials.

Exact stage definitions

Stage

	

Trigger, owned by code/team

	

Customer message




1. Order accepted

	

Founder accepts scope and advance is verified

	

“Good news! Aapka order confirm ho gaya hai. Ab website ki details final karte hain.”




2. Content ready

	

All required content, access and scope checks pass

	

“Aapki website ke liye zaroori details mil gayi hain. Ab design ka kaam aage badha sakte hain.”




3. Design in progress

	

Founder actually starts design work

	

“Aapki website ka design shuru ho gaya hai. Ab layout aur aapki services ko sahi tarah present karne par kaam ho raha hai.”




4. Ready for review

	

A working review link is approved by a founder

	

“Aapki website review ke liye ready hai! Dekh kar batayiyega kya change karna hai.”




5. Delivered

	

Founder verifies delivery and agreed handover

	

“Aapki website deliver ho gayi hai 🎉 Link aur handover details yahin hain. Koi issue dikhe toh team ko bata sakte hain.”

For Stage 4, include Preview dekho, Changes bhejo, and Looks good. Changes bhejo enters REVISION_FEEDBACK and collects one consolidated revision list. Looks good records design approval, not final payment.

For the Launch package, delivery is two working days after ready-to-build; for Business, seven working days after ready-to-build. Order acceptance alone must not start the delivery countdown. The five prerequisites in offer.ts remain authoritative.

Example production status card

SiteBlitz

Example

PROJECT UPDATE · SB-DEMO-024

Saanjh Beauty Salon

Design in progress

3 of 5 stages reached

Next milestone

Website review

Action needed

None right now

“Design ka kaam chal raha hai. Jab review ke liye ready hoga, link yahin milega 🙂”

My order

Ask Sitara

Design reference. Production cards must reflect actual founder-approved events.
Frequency policy

A customer receives a notification when a genuine milestone changes, not on a daily timer.

Maximum one routine progress notification per 24 hours. Combine multiple routine changes into one.

Send customer-action-required events promptly: content missing, review ready, delivery, or a verified schedule change.

If work is ongoing but there is no real milestone, do not invent activity. After three working days without an update on an active project, alert the founder internally to review whether an honest update is needed.

Do not send a daily “Good morning,” repeated encouragement, artificial countdowns or sales promotions.

An opted-out customer receives no automated notifications; the founder must handle any necessary service communication appropriately.

The bot can use sendPhoto for the milestone card and editMessageCaption or message-editing methods for a current dashboard. I would send one new card per actual major milestone, while keeping a separate pinned-like latest-status message reference in MongoDB that the bot can edit where supported. Telegram's Bot API supports photo messages, inline keyboards and message editing. 
Telegram

Each update should contain the verified stage, what changed, the next milestone, whether the customer needs to act, and a convenient way to ask a question.

Failure threshold: If more than 1 of the first 20 customers receiving project updates complains that messages are excessive or confusing, reduce routine update frequency and simplify the visuals.

6. The five mistakes that destroy the human feeling

Decision: AGREE. These are launch-blocking quality issues, not minor polish problems.

Mistake

	

Bad behaviour

	

Required correction




1. Forgetting information

	

“Aapka business name kya hai?” after the customer already shared their card

	

Update memory before generating the answer; validate that the bot does not re-ask confirmed fields




2. Ignoring the actual question

	

Customer: “Kitna?” Bot: “How can I help you?”

	

Route the actual intent first; return the exact permitted price or international quotation flow




3. Artificial friendliness

	

“Hello dear friend 😍 I'm super excited!”

	

Mirror the customer's register; friendliness must reflect the context, not a personality gimmick




4. Fake understanding

	

“I know exactly how you feel,” or pretending a site is complete when it isn't

	

Acknowledge the customer's words and use only verified project facts




5. Repetitive selling

	

Every response ends with “Would you like to book now?”

	

One relevant next step when appropriate; respect refusals and silence

The worst additional trust violation is pretending Sitara is human. The locked first-message disclosure is correct.

If asked “Are you real?”, the exact response should be:

“Main Sitara hoon, SiteBlitz ki AI advisor. Insaan nahi hoon 🙂 Lekin aapki baat samajhkar help kar sakti hoon. Aur jab zaroorat ho, hamari team se direct baat kara dungi.”

Button: Team se baat.

For frustration, stop selling. Example:

Customer: “Bas karo, time waste mat karo.”

Sitara: “Samajh gayi. Main aur message nahi bhejungi.”

State: QUIET, and if this is an explicit stop or opt-out instruction, OPTED_OUT. The opt-out check must happen before any model call, button action, voice generation or queued outbound message.

Failure threshold: Zero invented commercial facts, zero ignored explicit STOP requests, and zero claims of being human across the first 20 tests. A single occurrence blocks launch.

7. What to measure in the first 20 real chats

Decision: AGREE. With only 20 conversations, I would prioritize annotated qualitative testing over pretending that conversion percentages are statistically reliable.

Use a simple founder review form for every conversation, with timestamps and outcome codes pulled from MongoDB.

First 20 chats: scorecard

Editable review tracker · illustrative targets

Reset

Context accuracy

0 / 20 · target 18

Sitara understands the actual question and previously supplied facts.

Natural tone

0 / 20 · target 16

Reviewer rates the language, warmth and pacing at least 4/5.

No repetition

0 / 20 · target 18

No repeated questions or obvious template loops.

Relevant next step

0 / 20 · target 17

Suggested action makes sense for the customer's expressed intent.

Useful preview

0 / 20 · target 12

Recipient opens or meaningfully interacts with their concept.

Voice clarity

0 / 20 · target 18

Among voice-evaluated conversations, the audio is intelligible.

Targets met

0 / 6
Copy scorecard
Tap a segment to record a count. For voice and preview results, also record the eligible denominator; do not treat customers who never received them as failures.

I would additionally record four operational metrics for every chat:

Metric

	

Initial target




Time to first useful response

	

p90 under 20 seconds




Human interventions

	

Median no more than 2 minutes per unconverted lead




Order-request errors

	

Zero wrong package, scope or price records




Safety/trust failures

	

Zero invented prices, false confirmations or ignored opt-outs

The first review should deliberately include uninterested owners, mixed-language messages, voice notes, photos, pricing questions, returning conversations, angry messages and customers outside India. Twenty friendly “hi” messages would not provide a useful launch test.

The founders should independently review a sample of transcripts, classify failures and resolve disagreements. Ask actual participants one simple question:

“Sitara se baat karke kaisa laga? Useful thi, ya answers thode scripted lage?”

Do not ask whether they believed she was human. That would reward concealment rather than genuine service quality.

Failure threshold: If fewer than 16 of 20 testers rate conversation quality at least 4/5, revise Sitara before opening the bot to broader traffic.

Production implementation I would approve

Decision: use the existing codebase and Telegram Bot API long polling for the controlled launch. Do not add n8n, a separate CRM or a new agent framework to this implementation.

Telegram Bot API

Messages · Voice · Photos · Inline buttons

Sitara Orchestrator

Auth · Consent · State machine · Deterministic business rules

Qwen adapter

Intent and natural wording

Memory

MongoDB customer card

Media pipeline

Whisper, TTS, Chrome

Order service

Offers and payment status

Founder Telegram Admin

Approve · Accept order · Mark payment · Change status · Handoff

The state contract

The Telegram implementation should use the following explicit transitions rather than allowing the language model to change business state freely.

State

	

Exit event




NEW

	

First inbound message → DISCOVERY or the detected intent state




DISCOVERY

	

Enough facts captured → QUALIFIED; customer asks for price → PRICING




PRICING

	

Package selected → ORDER_REVIEW; preview requested → PREVIEW_QUEUED




PREVIEW_QUEUED

	

Capacity available and concept generated → PREVIEW_REVIEW; otherwise offer a later human-reviewed option without promising a date




PREVIEW_REVIEW

	

Positive feedback, change request, order tap or dismissal




ORDER_REVIEW

	

Valid confirmation → ORDER_REQUESTED




ORDER_REQUESTED

	

Founder review → AWAITING_PAYMENT or NEEDS_CLARIFICATION




AWAITING_PAYMENT

	

Verified payment and accepted scope → ORDER_ACCEPTED




ORDER_ACCEPTED

	

All five ready-to-build checks satisfied → READY_TO_BUILD




READY_TO_BUILD

	

Actual design work starts → DESIGNING




DESIGNING

	

Founder approves review link → REVIEW_READY




REVIEW_READY

	

Customer requests revision → REVISION; approved and final handover complete → DELIVERED




REVISION

	

Founder completes agreed revision → REVIEW_READY




HUMAN_HANDOFF

	

Founder explicitly returns control → appropriate previous state




QUIET

	

New user message → relevant state




OPTED_OUT

	

No automated outbound activity; explicit new customer contact requires controlled re-entry

Each state needs separate fields for who owns the next action, which event triggered the transition, timestamp, and whether a notification was successfully delivered.

For the brain, preserve the proposed Qwen adapter, JSON-schema response and fixed commercial tokens. But I would change one part of the earlier design: do not retry a slow thinking-on request with another expensive inference call before giving the customer a useful response. At 15 seconds, show an approved intent-specific fallback or handoff response if no valid result exists. Late model output must not send a second, conflicting answer.

Also require a single long-polling worker for the bot token, persistent update deduplication, per-chat serialized processing, idempotent callbacks, a durable outbound queue, media retention controls and authorized founder-only admin commands. All of these are more important for production readiness than adding another personality feature.

Resource budget

Resource

	

Launch budget




Text model

	

Existing temporary Qwen server; variable infrastructure cost, not permanently free




Incoming voice

	

Existing faster-whisper service




Outgoing voice

	

Existing edge-tts service; validate latency and usage suitability




Preview generation

	

Existing Chrome renderer, with a strict weekly cap




Founder time

	

Target 2 minutes per unconverted lead; manual time for accepted projects is additional




Outbound updates

	

Genuine milestone events only

Telegram Bot API messages do not use WhatsApp's per-template messaging billing model. That does not make the overall service free: hosting, model inference, media processing and developer work remain costs. A credible per-conversation monetary cost needs measured workstation electricity or hosting costs, actual model calls and media durations. The supplied material does not establish those production measurements.

Points still open

These are the decisions or validations I would require before calling the system production-ready.

Priority

	

Open point

	

Recommendation




Critical

	

Telegram bot hosting and uptime

	

Use a controlled always-on worker; the borrowed Qwen workstation is unsuitable as the sole production dependency




Critical

	

Privacy and data processing

	

Update /privacy for Telegram, model hosting, transcription, voice generation and media retention




Critical

	

Payment verification

	

Founder-only manual verification until an actual payment integration exists




Critical

	

Terms contradiction

	

Reconcile /terms with offer.ts, especially payment split, working-day delivery and international pricing




Critical

	

Order scope acceptance

	

Define when a founder can reject or revise an order request before it becomes accepted




High

	

Native-language evaluation

	

Review Gujarati, Hindi, Tamil, Marathi and other launch-language text and speech




High

	

Preview accuracy

	

Ensure customer-specific services, photographs and text are real or explicitly placeholders




High

	

Bot recovery

	

Test worker restart, duplicate Telegram updates, stale button taps, unavailable model and failed audio generation




High

	

International customers

	

Written country-specific quotation and human approval before confirming price




Medium

	

Branding

	

Approve one consistent Sitara avatar and one reusable status-card design

Final verdict

I would ship Sitara as a warm, memory-aware sales advisor with personalized previews, two-tap order requests, optional voice and verified visual project updates.

I would not ship fake typing delays, manufactured affection, automated payment confirmation, invented project progress or an unreviewed multilingual voice system.

The strongest customer experience is not when someone mistakes Sitara for a human. It is when they know she is AI but still feel:

“Maine jo kaha, Sitara ne samjha. Mujhe baar-baar repeat nahi karna pada. Aur mere business ka kaam sach mein aage badha.”
