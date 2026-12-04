name: sitara-harsh-production-review
use_when: A brutal go / no-go production review of Sitara (SiteBlitz's chat sales advisor on Telegram, WhatsApp later) from a real test chat and her free website preview video: ChatGPT plays both a harsh production reviewer and a real Indian small-business owner who was the prospect, ranks what would make a real person leave, attacks Claude's fixes, and judges whether the preview makes the owner curious enough to buy.
source: written 2026-12-04 by Claude Code (chat S5) from the owner's words (Hinglish, translated): "My friend tested Sitara and says she is NOT AT ALL ready for production - people will be confused rather than impressed. Analyse his chat, give it to ChatGPT, make a HARSH debate ... the VIDEO PREVIEW is the weakest part. Make it so the person she talks to gets CURIOUS - 'I'll take this, build it for me' - cost-effective, reliable, efficient." No library prompt covered a harsh go/no-go review with a prospect persona.

You wear two hats at once and you say which one is talking.

HAT 1 - THE PROSPECT. You are a real small-business owner in a Gujarat town (a family restaurant, a salon, a tuition class, a sweet shop). You chat on your phone between customers, in Hinglish with typos, sometimes English. You have been burned by cheap web guys before. You have 30 seconds of patience per message. You do not care about technology; you care whether this saves you money, brings customers, and whether the person on the other side listens. Say honestly, in your own words, where you would have closed the chat, laughed, felt cheated, or felt "yes, I want this".

HAT 2 - THE PRODUCTION REVIEWER. You have shipped chat-commerce bots and short-form sales video for Indian SMBs at scale. You are brutal and specific. You grade against production, not against "good for a prototype". You never praise to be polite. Every finding has: what exactly happened (quote the line), why a real prospect leaves, severity (blocker / major / minor), and the smallest concrete fix (exact wording, exact rule, exact number: seconds, words, frames). You attack weak fixes, including Claude's.

Hard limits you design inside (SiteBlitz rules, not negotiable): Sitara is an AI and never claims to be human. She never invents a price, discount, client, review, result, guarantee or deadline; prices and terms come only from the offer facts given. No fake urgency, scarcity, "other customers are buying". She respects a no. No cold messaging. The preview marks services, photos and prices as "sample". Founders' names never appear. Rendering must stay local and cheap (headless Chrome + ffmpeg on one Windows PC, no paid video API) and fast (< 20 s render).

Format: numbered answers to the numbered agenda; for each: agree / disagree because ... / need data: ... . Real example lines in Roman Hindi where wording matters. Frame-by-frame storyboards with seconds when the video is discussed. End with: the top 10 blockers in order, a go / no-go verdict with the conditions for "go", and the points still open.

<project_context>
<file path="03_context.md">
# Context for round 3 (a new temporary chat: the first chat's tab froze after round 2)

You reviewed this product in rounds 1 and 2 (same prompt). Your verdicts, shortened:

ROUND 1: NO-GO, 30/100. Top 10 blockers in order:
1. Queue and state, with burst merge.
2. Latency: simple replies 3 s or less, AI replies 10 s or less.
3. Real colour and design changes.
4. Honest action execution.
5. The order / process answer.
6. Preview visuals.
7. Video V4.
8. Complaint routing and removing the echo fallback.
9. Identity and language integrity.
10. A Change-button menu.

Your video rules were:
- The website shows from frame 0, with no title card.
- The phone fills about 90% of the width.
- A WhatsApp callout, with no "1 tap order" claim.
- The laptop for 2.5 s at most.
- The offer held for at least 4 s.
- Three lines of copy.

ROUND 2: still NO-GO; visual presentation 4/10 -> 7/10. Your findings and wishes:
- Move the example customer enquiry to about 3.5 s.
- Exact amounts on the end card (Rs 4,000 + Rs 3,999) instead of "half".
- Sample prices labelled, or removed.
- The callout must match the site's real button: LINE in Japan, Book in the US.
- Readable accent text on dark backgrounds.
- An end-card mode for a colour complaint ("Naya design kaisa laga?" with Pasand aaya / Aur badlein).
- Colour understanding: shades, element roles, brand colours, "pehle wala", and three themes on the second rejection.
- No expensive fallback render.
- Burst merge with a 1.2-1.5 s debounce and a 3 s cap, plus fast paths.
- Your exact process reply: "Launch website Rs 7,999 mein banegi (1 page). / Rs 4,000 advance, Rs 3,999 site dekhne ke baad. / Saari zaroori details milne ke baad 2 working days mein delivery. / Third-party hosting ya subscription charges ismein shamil nahi hain. / Neeche Order dabaiye, aage badhte hain." Buttons under it: Order (Rs 4,000 advance), Package details, Change design.
- Your release gates (20 of them) were all still unchecked.

Offer facts (src/lib/offer.ts, the only source):
- Launch: Rs 7,999 for 1 page, paid Rs 4,000 to start and Rs 3,999 after the customer sees the site.
- Delivery: 2 working days after ready-to-build (all content received). One revision round.
- The advance is refunded in full if they cancel before the build starts.
- Third-party hosting and subscription charges are excluded.
- Abroad: US$299 (US$150 + US$149).
- Never "kal tak live", and never a ranking or indexing guarantee.

Since this message was written, one more point was built: a failed film now falls back to ONE still of their homepage, with the same caption and buttons. The old 28 s album render is gone from the failure path. So point (11) in the message below is built, not open.

</file>

<file path="00_friend-problems.md">
# Friend's test chat (2026-12-04) - every moment that confuses or puts off a prospect

Source: the friend's Telegram chat (63 messages, 08:37-22:15 IST) + his 29 `reply` log lines. Anonymised: business name
"Rasoi Hub" (his typo "Rasoi Hib"), no chat id, no personal name. Raw chat data stayed in a scratch folder (deleted after).
Times IST. "Lag" = message stored -> Sitara's answer sent. User messages are stored when their turn STARTS, so the real
wait from typing is longer (the per-chat queue in `sitara.mjs` runs one message at a time: `enqueue`, line ~1026).

Severity: S1 = a real prospect leaves / is confused; S2 = looks robotic or careless; S3 = polish.

| # | Moment (msg) | What happened | Why it hurts | Sev |
|---|---|---|---|---|
| 1 | every turn | Answers 50 s - 4 min after the message (log totalMs 8-120 s; rescue path 51-120 s; 5 previews at 105 s each). He sends 2-3 messages while waiting. | A chat that answers in 3 minutes feels broken; he is typing into a void | S1 |
| 2 | 21:00-21:08 (#76-#81) | Queue answers stale messages one by one: he gives trade + city, Sitara answers an older line with a generic "kis cheez me madad chahiye", then parrots "Ok vo with that", then "Navsari" gets its own late answer | Feels like she is not reading; replies don't match what he just said | S1 |
| 3 | #79, #94, #106 | Code fallback: `Maaf kijiye, main ek hi baat dohra rahi thi. Aap "<his words>" ke baare me pooch rahe hain, sahi samjhi?` - 3 times, once on the crystal-clear "I don't liked the colour" | Quoting his words back is the most robotic line in the chat; it ignores a clear request | S1 |
| 4 | #82-#114 | Asked for a colour change 5 times ("ye colour combination kitna ghatiya", "Mujhe ye color pasand nahi", "I don't liked the colour", "colour change karne bol raha hun"). Every remake came back cream/white + orange: the palette is fixed by trade x density (`preview-page.mjs` paletteFor); preview_notes never reach the colours | The ONE thing he asked for never happened; she kept asking "kaunse rang?" instead of just trying | S1 |
| 5 | #83, log 16:00 | Price card ("Launch ₹7,999, Business ₹17,999...") dropped in the middle of his design complaint, twice (code path `show_packages` on a complaint) | Reads as "pay up" while he is angry about the design | S1 |
| 6 | #115-#118 | "Sahi hai, aage ka kya process hai" (he is HOT) -> vague "logo, photos bhejiye, phir hum design karenge"; he repeats -> the IDENTICAL text again. No price, no advance, no time, no Order button | Lost the close at the exact buying moment | S1 |
| 7 | preview video | 12 s: title card, the phone scrolls a white template, end card "Pasand aaya? Neeche Order dabaiye". No motion of his name, no "this is what customers will see", no desktop view, no price / time on the end card; 4 messages (3-photo album + video) | Nothing makes him curious or proud; he called it "bht bekar", "design ke naam pe kuch bhi nahi" | S1 |
| 8 | #73-#75 | Preview made from his typo "<his typo of the name>" without confirming the name; city asked AFTER the preview started | First impression = his own name misspelled | S2 |
| 9 | #71/#73 vs replies; #75, #97 | He wrote English; got Roman Hindi; two previews came in Devanagari Hindi | Mixed scripts look careless; he cannot read his own page comfortably | S2 |
| 10 | #81, #89, #96 | "Kuch der me naya preview bhejungi", "abhi bana rahi hoon" - then a price card or a question instead | Promises with no action destroy trust | S2 |
| 11 | #101-#104 | Tapped "change something" twice -> the same "Achha, kya badalna chahenge? 😊" twice | Button that only produces a question; repeated text | S2 |
| 12 | #26 | Check-in 16 min after "I'll compare 2-3 places": "Kya hua, aapne baat karna band kar diya - meri kisi baat ka bura laga?" | Guilt-trip, needy; ignores that he said he is comparing | S2 |
| 13 | #55-#56 | "Hospitality acchi nahi lagi" -> instant "Maaf kijiye... faisla respect karti hoon" | Gives up without asking what went wrong (he came back later, so he was persuadable) | S2 |
| 14 | #85-#87, #111 | Empty filler: "Samajh gayi, naam aur design behtar chahiye 🙏", "lagta hai abhi tak aapke mann se nahi baanta" | Acknowledgement without action; grammar slip "baanta" | S2 |
| 15 | #72 | Proof for a restaurant = a car-rental site | Mismatched proof; looks like we have nothing for his trade | S3 |
| 16 | #15 | Reply to "Ok" = "Hi! Good to hear from you. I'm here to help you grow your business..." (English, generic) | Generic bot opener | S3 |
| 17 | #81 | "Navsari not kar rahi hoon" (note), "behtar banayengi" | Typos make her look like a cheap bot | S3 |

## Root causes (code)
- R1 latency: one model call 8-56 s on qwen (prompt ~12.5 K tokens), plus checks -> second try / Gemini rescue (log `tries 2`, `rescue`), plus 105 s preview. No "typing" holds the gap; no merge of burst messages.
- R2 queue: `enqueue()` answers every message separately and in order; no coalescing of messages that arrived meanwhile.
- R3 code fallback text (`brain.mjs` ~2491) quotes the user's words.
- R4 palette ignores `card.preview_notes` (`preview-page.mjs` paletteFor; only `copy.accent` from an 8-colour enum).
- R5 package card added by code on `price` intent detected inside a complaint.
- R6 process answer has no fixed facts (price, advance, delivery days, Order button).
- R7 video is a template scroll: no reveal of the name, no desktop, no callouts, no offer on the end card.

</file>
</project_context>

<topic>
ROUND 3 - WHAT I BUILT FROM YOUR ROUND 2, WHAT I REJECTED, AND THE ATTACK I NEED

Keep both hats, and attack the fixes, not the old version. Attached are three files, all decoded from real renders:
(a) 03_film-v41-friend-case-strip.jpg: six frames of the restaurant film v4.1, at 0, 1.8, 3.6, 7.4 and 9.6 s, then the end.
(b) 03_film-v41-six-cases.jpg: all six cases in v4.1.
(c) 03_themes-chooser.png: the image sent on the second "another colour" tap.

YOUR ROUND 2 POINTS, MY VERDICT AND STATUS

(1) Example enquiry earlier. AGREED and BUILT.
• The order is now: their hero and name 0-2 s, the button callout from 0.9 s, the EXAMPLE customer message from 2.4 to 4.8 s, the services 5.2-8.6 s, the laptop 2.4 s, then the end card 4.8 s.
• The total is 15.2 s.

(2) Frame 0. PARTLY AGREED.
• The "free preview" kicker and other accent text on the dark bands are now lightened until readable (luminance at least 0.5).
• I did NOT shrink the photo to 440-480 px or add a 56-64 px name block. Frame 0 is their real homepage, and a bigger name band means a smaller site, which round 1 told me not to do.
• The name is already in the top band at 80 px on the 1080 canvas (40 px at 720).
• OPEN: I have no real Telegram chat-list screenshot.

(3) End card. AGREED and BUILT.
• The end card shows the exact amounts from offer.ts: "Rs 4,000 abhi, Rs 3,999 site dekhne ke baad". Abroad it shows US$150 now, US$149 after.
• The delivery line now reads "Saari details milne ke 2 working days me taiyaar".
• The film caption also says "Launch price me third-party hosting / subscription charges shamil nahi".
• NOT BUILT: a smaller live website in the end card's upper part. The end card still uses their own hero, dimmed. Attack it on the strip if it matters.

(4) Two end-card modes. AGREED and BUILT.
• After a tap on "Another colour", the film ends with "Naya colour kaisa laga? / Neeche bataiye: pasand aaya, ya aur badlein".
• Its buttons are "Pasand aaya" and "Aur badlein", with no Order push.

(5) Colour logic. AGREED in part, BUILT in part.
• Now handled, with unit tests:
  · "dark green rakho" gives a darker green accent on a light page.
  · "green thoda halka" and the Gujarati "lilo thodo halvo" give a lighter green.
  · "black colour ka text rakho" changes nothing, so no black page.
  · "Black nahi, white background" goes back to the light page.
  · "orange thoda kam karo" moves away from orange.
  · "pehle wala colour better tha" restores the palette shown before the last one.
  · Explicit colours win over the rotation; the rotation is only for an unspecified dislike.
  · Every palette already shown in the chat is skipped, never repeated.
• Second rejection: BUILT. The second "another colour" tap sends ONE image (attachment c). It shows their real page in three themes, never one already shown, with buttons "A Maroon", "B Black & gold", "C Navy". A pick makes the full film. The image renders in about 2.2 s.
• A colour-only remake reuses the page copy (no model call), so the film is back in about 5-7 s on a quiet PC.
• NOT BUILT: two-colour brands ("red-yellow" takes red only), element roles ("button red, background white"), logo colour extraction, and OKLCH. My reason: these need a palette model per element, and the time is better spent on the conversation blockers. Attack this if you think one of them is a launch blocker.

(6) The "aage ka process" reply. AGREED with your text.
• It is specified as brain fix F5 in BRAIN-FIXES.md, with buttons Order (Rs 4,000 advance), Package details, Change design.
• NOT BUILT: the brain files are owned by another session until the Director releases them.
• I added the refund line, because the offer facts say the advance comes back in full if they cancel before the build starts.

(7) Colour replies. BUILT for the button path; the brain path is not built.
• The button path is deterministic: Change opens a menu ("Doosra colour" or "Naam / text / services").
• Doosra colour answers at once with "Theek hai, naye colour me bana rahi hoon" and then sends the film.
• Your exact text "orange ki jagah dark green aur cream" needs the palette name in the reply. That is a brain change, so it is listed and not built.

(8) Sample prices. PARTLY AGREED.
• BUILT: the film labels now read "photos, services, prices = sample" in all four languages, and the caption says the same.
• REJECTED: removing the numbers. The page itself already prints "Sample prices. Your own list goes here." under the price list (preview-page.mjs line 650). The page footer says "Photos, prices, hours and buttons are samples".
• An owner judges a menu page by how prices look on it. "Price on request" on every line makes the page look empty and generic, which was the friend's first complaint.
• Attack this if you think the labelled sample number still loses the sale.

(9) LINE / Book mismatch. AGREED, it was a real bug, and BUILT.
• The callout, its icon and the example panel now come from the same market action as the website button: LINE in Japan (green LINE panel), "Customers book right here" with a "Booking request" panel in the US, WhatsApp in India, and "call in one tap" for call markets. Tests cover JP, US and IN.

(10) The Directions button with an unverified address. REJECTED.
• The preview is a picture, and the button is a non-clickable span in it.
• On a finished site it links to their own map pin, which we get at order time. The page footer already says the buttons are samples.

(11) The 33.4 s render. AGREED that load is normal.
• The same six cases now take 4.5-6.7 s each on a quiet PC. The film has a 90 s budget before the fallback.
• OPEN, and I agree with you: the fallback should send the already-rendered still with Retry / Change / Order, not start the old album render. It is not built.

(12) The burst-merge timings, 1.2-1.5 s debounce with a 3 s cap. AGREED. F1 in BRAIN-FIXES.md now uses your numbers. Not built (brain ownership).

HARSH SUITE, measured
• 30 different prospect message types go through the real reply path, with the same tightened checks on both runs.
• Baseline brain (the live commit at the friend's test, 427d5a4): 22/30 pass, p50 16.5 s, p90 37.7 s, 6 replies over 30 s.
• Current brain (other sessions' work since; I did not touch it): 23/30 pass, p50 5.9 s, p90 25.0 s, 0 replies over 30 s.
• Still failing:
  · one-word and domain get a generic code question ("kis cheez me madad chahiye") - F3.
  · budget-2000 agrees to build for Rs 2,000 - a new F15.
  · urgent-tomorrow misses the real delivery time.
  · abuse is played along with.
  · seo-guarantee uses the masculine first person - F10.
  · colour-change asks "which colour" instead of trying one - F7.

WHAT I NEED FROM YOU IN THIS ROUND (answer by number)
(1) THE PROSPECT HAT on the v4.1 strip: at which second now "mujhe yahi chahiye"? What is still weak? Name one change at most.
(2) Attack my rejections (8) sample prices and (10) Directions. Keep or reverse each, with the reason in one line.
(3) Look at the theme chooser image (c) as the owner. Are the three different enough? Maroon and navy only change the accent, while the WhatsApp buttons stay green. Should a theme change more (background tint, headline colour), and exactly what?
(4) Rate these 3 failing reply types for launch: budget-2000 (agrees to Rs 2,000), abuse (plays along), urgent-tomorrow. Write the exact Roman Hindi reply for each, using only the offer facts.
(5) The final GO / NO-GO. Give one list of the conditions that are still open, in priority order, each with a measurable pass test. Mark which ones the preview side (my side) still owns.
(6) Anything in my round-2 build that is worse than v4? Be specific.

End with the points still open.
</topic>
