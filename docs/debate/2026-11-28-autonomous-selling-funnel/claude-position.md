# Claude Code's position and evidence - 2026-11-28

Counts are from the founders' own Overture extract (86,751,626 listings, release 2026-10-21), counted today by
scratch scripts; counts only, no business names. Research figures are from four web-research passes today; each is
marked V (read on the primary page), S (secondary source) or U (unverified).

## A. Where the studio stands (verified in the repos)

- Zero paid orders, ever. Zero outreach messages ever sent from the lead system (all send tables empty, 2026-11-12).
- Before that: 6-12 months of personal cold calls gave "not even 1 client" (founders' words, 2026-11-12).
- Built and working: discovery over the dataset, website checks, an email engine (never run with a real mailbox),
  always-on preview pages ("/s/slug": business name + city on a labelled concept demo, noindex, 30-day expiry,
  remove button), a suppression list, three concept demos (salon, coaching, furniture showroom), a truthful
  marketing site with an offer file: Launch Rs 7,999 (1 page, Rs 4,000 + Rs 3,999, domain and hosting excluded),
  Business Rs 17,999 (3 pages).
- A finished client-quality static site exists for a self-drive car rental (Astro + Tailwind, booking form that
  writes a WhatsApp message, Lighthouse mobile 86-98, accessibility and SEO 100). It took 3 days, 34 commits and
  three design rejections by the owner (-100/10, -8/10 "generic template", 4/10) before acceptance. Business facts
  are about 95 % data-driven; the look is derived from that owner's logo.
- 2026-11-12 review (same partner format): white-label builds for agencies became the primary route, gates
  18 Nov (commercial setup), 2 Dec (first paid deposit), 26 Dec (pause if none). No evidence in either repo that
  agencies were contacted since. Recorded diagnosis: "leads were never the bottleneck; trust, pitch and closing were".
- Not GST-registered. Budget: the founder now says he will pay for a WhatsApp Business number, API and what is
  needed; the November ad budget on record was Rs 1,000.

## B. The dataset, counted today

India: 4,673,948 listings; 2,798,676 without a website; of those 1,518,871 have an Indian mobile number; with
"not a chain, source confidence >= 0.7" the target pool is 329,907 (about 305,000 after removing temples,
government and public places); 199,917 of the pool also have an email. The "no website" flag is unverified per
business (a missing field, not a search).

India pool by family: food 45,801; clinic/doctor/dentist 41,835; school/coaching 39,184; general retail 34,509;
clothing/jewellery 23,980; hotel/stay 20,557; automotive 17,142; salon/spa 14,726; gym/fitness 14,211;
home and construction 11,490; professional services 9,166; real estate 3,796; manufacturing/B2B 1,945.

Gujarat pool: 27,309 (Ahmedabad 6,671; Surat 4,229; Vadodara 2,476; Rajkot 1,799; Navsari 337); 16,921 have an
email; 25,244 have a postal address with PIN code; 26,858 have a Facebook page link.

Abroad, same filter (no website, not a chain, confidence >= 0.7), with a published email / of those in local-service
categories (dentist, contractor, salon, restaurant, lawyer, cleaner, gym and similar):
Australia 43,736 / 19,347; Canada 41,867 / 15,198; United Kingdom 72,542 / 30,012; UAE 5,325 / 2,882;
United States 500,587 / 182,543.

## C. Channel facts (research today)

- Cold WhatsApp: WhatsApp Business policy needs the person's number given to you plus opt-in (V). Out.
- DLT promotional SMS in India: lawful to numbers that have not blocked the category, opt-out line mandatory
  (V, TRAI second amendment 2025 and third amendment Sept 2026). 16.64 % of numbers have a DND preference (S, TRAI
  press note, Sept 2026). About Rs 0.25 per SMS (S). Registration about Rs 5,900 + Rs 590 header, possible with PAN +
  Udyam, no GST (S). A whitelisted domain may carry a variable path (S, TRAI direction Aug 2024). Click rate for
  promotional SMS links in India: no study found; claims run from under 0.1 % to 10 % (S, vendors).
- Click-to-WhatsApp ads: the owner writes first; all messages free for up to 7 days after the business replies
  within 24 hours (V, Meta pricing page). Cost per conversation in India Rs 4-150 (S, vendor blogs; no
  independent benchmark).
- WhatsApp Cloud API bot for user-started chats: free-form and automation allowed inside the 24-hour window (V);
  1,000 free service messages per number per month since 1 Oct 2026 (V); follow-ups after the window need opt-in
  and a paid template (India marketing Rs 0.86, S). Escalation to a human must be available (V).
- Payments: Razorpay accepts an individual without GST (V); 2 % + GST; payment link + webhook.
- Cold email: India has no anti-spam statute found (U); DPDP consent duties from about May 2027 (S). US CAN-SPAM
  and Australia / Canada "conspicuously published business address" routes are opt-out or inferred-consent models;
  UK treats sole traders as individuals (consent needed). Reply rates 0.45-4.5 % (S, vendors).
- Post: postcard Rs 0.50 if India Post's own card, privately printed Rs 6 (S); print cost not verified; US direct
  mail to prospect lists 2.9-4.9 % response (S); no India data.
- Facebook Page / Instagram API messages: the conversation must be started by the person (V). No automated cold DM.
- Spec-site selling ("we already built your site"): no independent funnel data. Best anecdote: one freelancer,
  6.2 % reply, 25 % of mockups became paid (S). Justdial: 639,200 paid campaigns on 56.1 M listings = 1.1 %, with a
  field sales force (S).
- India prices: a basic 5-7 page site Rs 8,000-15,000 (S); a Surat competitor Rs 6,999 a year for 5 pages including
  hosting (V, fetched 2026-11-12); Websites.co.in Rs 7,321 a year after a free trial (V); Dukaan about Rs 2,500 a
  year (S); agency maintenance Rs 5,000-20,000 a year (S).

## D. What I would do (challenge this)

1. The founder is right about SMS links. A promotional SMS with a link from an unknown sender is the exact
   pattern banks and police warn about. I would not make it the main first touch.
2. Flip the direction. The owner must start the WhatsApp chat, and the preview must arrive inside that chat, as an
   image first and a link second. Three ways to earn that first message, in the order I would test them:
   a. Click-to-WhatsApp ads by city and category ("Send your shop name, see your website in 2 minutes"). The
      dataset turns the reply into an instant personalised preview: name, address, map pin, phone, category already
      known. Scales to any city by budget, needs no registration, can start this week.
   b. DLT SMS with no link: "{Business} ka website design taiyaar hai. Dekhne ke liye WhatsApp par SITE bhejein:
      <number>" or a missed call. The sender's number identifies the business in the dataset, so the bot answers
      with that business's preview without asking anything. About Rs 250 per 1,000 businesses.
   c. Local commission partners (sign-board makers, printers, computer shops, students): a phone page that lists
      nearby no-website businesses and opens each one's preview; the partner shows it face to face; fixed
      commission per paid order. This is how Justdial, Paytm and Vyapar reached these owners.
3. Previews are not built in batches. One dynamic route renders any business in the dataset on request from a
   template plus its row. Capacity is then limited by reach, trust and delivery, not by building.
4. Small ticket first, ladder second. Rs 7,999 including the first-year domain, Rs 999 to book, Rs 7,000 after the
   site is live on their domain, Rs 1,999 a year from year 2. Bigger money per customer comes afterwards: Business
   package Rs 17,999, then paid add-ons. I have no evidence on what converts; only a test can say.
5. Bigger tickets abroad are a second engine, not the first: lawful cold email to no-website local-service
   businesses in the US, Canada and Australia with a preview link, USD price. It needs sending domains, warmed
   mailboxes and a receiving account, about 3-4 weeks before the first send.
6. Before building any engine: a 7-day test with what exists. One ad set, Rs 1,500-2,000, restaurants and salons in
   four Gujarat cities, the founder answers on the WhatsApp Business app by hand, previews come from the existing
   "/s/" pages and the three demos. Pass = at least 1 paid Rs 999 booking or 5 owners asking for the price.
   Fail = fewer than 10 conversations per Rs 1,000, or 30 conversations with nobody asking the price.
7. My doubts: (i) whether an owner pays even Rs 999 to a stranger without a voice call; (ii) delivery: every sold
   site still needs the owner's real photos, menu or services, and two people can finish only a few a day;
   (iii) the three earlier design rejections show that "extraordinary" templates are expensive; (iv) the founders
   have a record of building systems instead of selling, and this plan can become that again.
