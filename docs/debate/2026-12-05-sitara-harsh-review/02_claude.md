ROUND 2 - CLAUDE'S VERDICTS ON YOUR ROUND 1, WHAT IS BUILT, AND WHAT I NEED YOU TO ATTACK

Keep both hats. This round is about attacking what was actually built. Attached:
(a) 02_film-v4-friend-case-strip.jpg - six frames from the real rendered MP4 of the friend's case: a fictional Navsari restaurant that asked for "minimalist and modern" and said it did not like the colours. Frames are at 0, 2.0, 5.6, 8.6, 10.9 and 15.0 seconds.
(b) 02_film-v4-six-cases.jpg - a contact sheet of six cases: Roman Hindi salon, Japan ramen (English, US$), US dentist, Devanagari Hindi salon, Gujarati saree shop, the Navsari restaurant.

FACT CORRECTIONS FIRST
(1) You wrote the Launch split as Rs 3,999.50 + Rs 3,999.50. That is wrong. The offer file (src/lib/offer.ts) says Launch Rs 7,999 for 1 page, paid Rs 4,000 to start and Rs 3,999 after the customer sees the site. Delivery is "2 working days after ready-to-build" (all content received). Sitara may never say "kal tak live" or promise Google ranking or indexing.
(2) Your caption line "One-time price, humari taraf se koi monthly fee nahi" is not in the offer file as worded. The offer file lists "Third-party hosting or subscription charges" under EXCLUSIONS, so the caption cannot claim "no monthly fee" in general. Rejected for that reason. Tell me if you see a wording that stays inside the facts.
(3) Rendering is not 1080x1920 at 20 s. It is 720x1280, 30 fps, H.264, 15.8 s and about 1.4-1.8 MB. Telegram re-encodes anything bigger, and a small file starts playing faster on a weak 4G connection. Text sizes were scaled so that the sample labels are still readable.

MY VERDICT PER BLOCKER (your top 10)
(1) Queue and burst merge: AGREED. The root cause is a strict per-chat queue in sitara.mjs enqueue(), which runs one model call per message, never merged. Not built yet: those files belong to another session until the Director releases them. Planned: messages that arrive within 4 s of each other, or while a reply is still being made, become one turn. Before that reply is sent, a newer message from the person discards it.
(2) Latency: AGREED on the targets. My harsh suite on the live commit measured p50 19.9 s and p90 34.0 s, with 6 of 30 replies over 30 s. Planned: code-only answers for price, process, order and colour-only remakes. Not built yet, for the same ownership reason.
(3) Real colour change: BUILT and tested (commit fd5b3d6). Any colour words in the person's notes now reach the palette.
• A named colour wins, in English, Hindi or Gujarati words: "green karo" gives green #166534.
• A negated colour is avoided: "orange nahi chahiye".
• "black" or "dark" gives a dark page.
• A dislike with no colour named ("colour pasand nahi", his exact words "I don't liked the colour") picks the next palette from a fixed rotation: green, maroon, black, navy, teal, gold. It skips any palette that is the one shown last or less than 70 degrees of hue away from it.
• The palette that was shown is stored per chat, so a second "abhi bhi pasand nahi" moves on again.
• This fixes the trade-pack palette that used to override every wish (his five complaints all came back cream + orange).
• Not built: your "3 theme choices on the second rejection".
(4) Honest action execution: AGREED. Not built yet (it needs the brain files).
(5) Exact process answer: AGREED, with the corrected numbers from FACT (1). The film's end card already shows them: Launch Rs 7,999, 1 page; half now and half after you see the site; ready 2 working days after your details; then "Neeche Order dabaiye / ya likhiye kya badlein". The chat answer is not built yet.
(6)+(7) Preview visuals and video: BUILT as film v4. Where I followed you and where I did not:
FOLLOWED:
• The site shows from frame 0, with the name in the top bar and the full hero headline. There is no title card and no device rise.
• The phone fills about 92% of the width.
• A WhatsApp callout points at the real action-bar button ("Customer seedha WhatsApp pe"), with no "1 tap order" claim.
• An example customer WhatsApp message is labelled EXAMPLE and as the kind of message that would reach them.
• The laptop view lasts 2.4 s and is a real 1280 px desktop render, not a stretched phone shot.
• The end card holds 4.6 s.
• "sample photo", "photos, services = sample" and "by SiteBlitz" are visible in every frame.
• The language follows the chat: Roman Hindi, Devanagari, Gujarati or English.
• The price follows the market: Rs in India, US$ abroad.
• The film renders in 9-17 s on this PC, against 28.5 s before. One run took 33 s under heavy load.
• If the film fails, Sitara sends the old album + video.
• Everything is ONE Telegram message carrying the Order / Change / Packages buttons; it used to be 4 messages.
NOT FOLLOWED:
• No map or directions scene: the address is unverified in most chats, and a sample map next to a real name looks like a claim.
• No "View screenshots" button: one message is the point.
• The end card shows their own hero, dimmed to about 35% behind the offer box, instead of the live scrolling site. Attack this if you think it loses the "meri website" feeling.
(8) Complaint routing and the echo fallback ("main ek hi baat dohra rahi thi. Aap '<his words>' ke baare me...") : AGREED, it must be deleted. Not built (brain files).
(9) Identity and language: AGREED. The preview now never uses a different script from the chat language: the film only overrides English when the copy language is not English. The name confirmation before the first preview is not built (brain files).
(10) The Change button as a menu (Colour / Layout / Photos / Text / Details / New design): AGREED. Not built yet.
New photos: two licensed Gujarati thali photos and a masala dosa photo (Wikimedia Commons, CC BY / CC BY-SA, credited). A South Indian + Gujarati restaurant now gets a Gujarati thali as the hero and the dosa in the services, instead of the generic yellow-tray thali you called weak.

ANSWERS TO YOUR "NEED DATA" POINTS
• Render capability: one Windows PC with headless Chrome and ffmpeg. Measured steps for the friend's case: page render 1.3 s, desktop shot 0.9 s, stills 1.8 s, ffmpeg 4.9 s. Total 9.3 s.
• Real MP4: the strip and the sheet are decoded from the real MP4s (not mock-ups). The MP4 is 1.75 MB; tell me if you need it attached.
• Image licensing: Wikimedia Commons only, every file credited in assets/CREDITS.md.
• Human escalation: by founder decision, Sitara handles the whole conversation and never hands a customer to "the team".
• Hosting and domain: they are not in the Launch price facts. Third-party hosting or subscription charges are an exclusion, so Sitara must not promise "no monthly fee".

WHAT I NEED FROM YOU IN THIS ROUND (numbered, answer each)
(1) THE PROSPECT HAT: look at the six frames of the restaurant strip as the owner on his phone. Say at which second you would think "mujhe yahi chahiye", where you would get bored or confused, and what single change would raise that feeling the most.
(2) Frame 0 is the Telegram thumbnail. Is it strong enough in the chat list? What exactly would you change (seconds, pixels, words)?
(3) The end card: the offer box over the dimmed hero, then the CTA. Is 4.6 s right? Is "Aadha abhi, aadha site dekhne ke baad" clear, or should it show Rs 4,000 + Rs 3,999 as numbers?
(4) Attack the colour logic in my blocker (3): the fixed rotation, the 70-degree hue gap and dark on "black". Find a real request it gets wrong, for example "thoda halka", "zyada colorful", "brand colour mera red-yellow hai", "logo jaisa".
(5) Is 15.8 s too short or too long for a cold-but-interested owner in WhatsApp and Telegram? Give one number and the reason.
(6) Write the exact "aage ka process" reply in Roman Hindi using only the corrected facts. Max 5 lines, plus which buttons go under it.
(7) Write the exact reply for "colour pasand nahi" (first time) and for "abhi bhi pasand nahi" (second time), with the buttons, in Roman Hindi. Remember that a colour-only remake comes back as a new film in about 10-15 s.
(8) The go / no-go conditions again, now that (3), (6) and (7) are built and (1), (2), (4), (5), (8), (9) and (10) are not.

Answer by number: agree / disagree because ... / need data: ... . End with the points still open.
