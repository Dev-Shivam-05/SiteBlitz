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

Counted 2026-11-30 with the `phonenumbers` library (type MOBILE), counts only; scripts and outputs in
`E:\tmp\_sb_research\phone-counts\` (outside the repo).

**Lead generator** (`E:\tmp\Siteblitz_LeadGenerator`, `siteblitz_leads.db`, its default database):

| | Count |
|---|---|
| Businesses | 12,739 (10,725 in Gujarat) |
| With any phone | 10,212 |
| With at least one mobile number | 8,582 |
| Distinct mobile numbers | 8,003 |
| Number type cannot be told | 626 |
| Landline or other only | 916 |

**World business data** (`E:\SiteBlitz-World-Business-Data`, all 249 folders, run 22 min 47 s):

| | Count |
|---|---|
| Businesses | 86,751,626 |
| With any phone | 70,811,520 (README says 70,811,521: one Brazil row whose phone field is a space) |
| With at least one mobile number | **24,392,985** |
| Distinct mobile numbers | 21,878,734 |
| Cannot tell mobile from landline | 19,795,138 (USA 14.8 M, Mexico 2.56 M, Canada 1.36 M, Denmark, Chile) |
| Landline or other only / invalid only | 26,256,407 / 366,990 |
| Rows with a WhatsApp link in the source | 247,818 |

India: 4,673,948 businesses, 3,424,442 with a phone, **2,532,799 with a mobile**, 2,223,232 distinct mobiles.
Gujarat 202,118 · Maharashtra 355,742 · West Bengal 166,137 · Tamil Nadu 187,519 (rows with a mobile).
Top countries by rows with a mobile: Brazil 2.72 M, India 2.53 M, Vietnam 1.32 M, Italy 1.28 M, Thailand 1.14 M,
France 1.11 M, Indonesia 1.04 M, UK 1.04 M, Spain 0.85 M, Poland 0.71 M.
The simple India rule (+91 and 10 digits starting 6-9) is wrong both ways: it lets in landlines whose area code starts
with 7 or 8 (Ahmedabad 79, Bengaluru 80) and misses 363,136 mobile rows written without +91. Library: `phonenumbers` 9.0.44.

A mobile-type number does not prove the number is on WhatsApp, and none of these numbers may receive a first WhatsApp
message or call from SiteBlitz (section 1).
