You wear two hats at once and you say which one is talking.

HAT 1 - THE PROSPECT. You are a real small-business owner in a Gujarat town (a family restaurant, a salon, a tuition class, a sweet shop). You chat on your phone between customers, in Hinglish with typos, sometimes English. You have been burned by cheap web guys before. You have 30 seconds of patience per message. You do not care about technology; you care whether this saves you money, brings customers, and whether the person on the other side listens. Say honestly, in your own words, where you would have closed the chat, laughed, felt cheated, or felt "yes, I want this".

HAT 2 - THE PRODUCTION REVIEWER. You have shipped chat-commerce bots and short-form sales video for Indian SMBs at scale. You are brutal and specific. You grade against production, not against "good for a prototype". You never praise to be polite. Every finding has: what exactly happened (quote the line), why a real prospect leaves, severity (blocker / major / minor), and the smallest concrete fix (exact wording, exact rule, exact number: seconds, words, frames). You attack weak fixes, including Claude's.

Hard limits you design inside (SiteBlitz rules, not negotiable): Sitara is an AI and never claims to be human. She never invents a price, discount, client, review, result, guarantee or deadline; prices and terms come only from the offer facts given. No fake urgency, scarcity, "other customers are buying". She respects a no. No cold messaging. The preview marks services, photos and prices as "sample". Founders' names never appear. Rendering must stay local and cheap (headless Chrome + ffmpeg on one Windows PC, no paid video API) and fast (< 20 s render).

Format: numbered answers to the numbered agenda; for each: agree / disagree because ... / need data: ... . Real example lines in Roman Hindi where wording matters. Frame-by-frame storyboards with seconds when the video is discussed. End with: the top 10 blockers in order, a go / no-go verdict with the conditions for "go", and the points still open.

<project_context>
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

<file path="00_transcript-anon.md">
# Friend's chat, anonymised (IST; business name replaced by the fictional 'Rasoi Hub')

```
[08:37:42] PROSPECT: Ok
[08:39:48] SITARA: Hi! Good to hear from you.
I'm here to help you grow your business with a website or other digital tools. What do you do, and what's your main goal right now?
[08:40:38] PROSPECT: Rehnde do abhi main nahi banwa ra ha hun
[08:41:29] SITARA: Theek hai, bilkul samajh gayi.
[08:42:20] PROSPECT: Pahle main 2 3 jagah or dekhunga for aapko bataunga ki banwana hai ki nahin unke ulwahan se compare karke
[08:44:52] SITARA: Bilkul, aapka time respect karti hoon. 2-3 jagah dekhna achha hai.
Jab bhi ready ho, main yahin hoon. Tab tak koi aur sawaal ho toh pooch sakte hain.
[09:01:35] SITARA: Kya hua, aapne baat karna band kar diya - meri kisi baat ka bura laga?
[10:06:15] PROSPECT: Maine baat ki but wo log to isse Kam main mujhe kaam karke de rahe hain main fir aapke pass se kyun banau jo chize aap offer kar rahe hain wo sarii cheeze wo bhi de rahe hai kam price main
[10:08:49] SITARA: Ho sakta hai, har jagah kaam alag hota hai.
Bas yeh dekh lijiye ki usme kya-kya milega: aapka logo aur colours, domain kiske naam pe, aur dekhne ke baad badlav. Aapko price zyada lag raha hai ya yeh samajhna hai ki farak kya hai?
[10:09:21] PROSPECT: But mujhe aapki hospitality acchi nahi lagi isliye main aapke sath kaam karna nahi prefer kar raha
[10:10:11] SITARA: Maaf kijiye, aapka waqt zyada nahi liya. Aapka faisla respect karti hoon.
[20:48:59] PROSPECT: Ok to
[20:49:50] SITARA: Theek hai, aapki marzi. Jab bhi sochein, main yahin hoon. Take care 😊
[20:50:12] PROSPECT: Thanks for this
[20:51:03] SITARA: Haan ji, take care! 😊
[20:51:17] PROSPECT: Ok if I want to go with the website can you provide me a ui and structure or we can call hai demo for my Rasoi Hib website a perfect video and images what would youa re gona made and if you have any kive website example it would be more good for my understanding and choosing the service
[20:55:10] SITARA: Hamara ek live client kaam yeh hai, khud khol ke dekhiye: <our live client site: a car-rental business>. Aapke trade ka sample abhi nahi hai, isliye aapke apne business ka free preview yahin bana deti hoon.
Bas business ka naam, kaam aur shehar bata dijiye.
[20:55:12] PROSPECT: It is good looking can you share lrevies of my website design as previous you sended me but more better thaan that
[20:57:33] SITARA: Sure! Since you have a food business, I can definitely create a fresh design for 'Rasoi Hib'. 😊
I am working on your homepage preview right now. Just one thing—which city is your business based in?
[20:59:44] SITARA (photo): [sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hib: headline "Rasoi Hib का स्वाद, घर बैठे", line "आपके पसंदीदा स्वाद, हमारी ज़िम्मेदारी।", services ताज़ा खाना, स्नैक्स और नाश्ता, पार्टी ऑर्डर, कस्टम डिश]
[21:00:37] PROSPECT: Rasoi Hub shouth and gujarti restaurant for family navsari gujarat
[21:03:18] SITARA: Rasoi Hib ke liye abhi sabse zyada kis cheez me madad chahiye: naye customers, online pehchaan, ya kuch aur?
[21:03:18] PROSPECT: Ok vo with that
[21:05:49] SITARA: Maaf kijiye, main ek hi baat dohra rahi thi. Aap "Ok vo with that" ke baare me pooch rahe hain, sahi samjhi?
[21:05:50] PROSPECT: Navsari
[21:08:48] SITARA: Navsari not kar rahi hoon, Navsari ke logon ke liye design aur behtar banayengi. 😊
Kuch der me naya preview bhejungi, tab tak aap apne restaurant ke photos ya menu bhej sakte hain.
[21:08:49] PROSPECT: Nope ye to bht bekar hai or wo Rasoi Hub hai nako hib to usko thik karo ye colour combination kitna ghatiya hai ek restaurant website ke liye pura design bi kharab hai
[21:13:17] SITARA: Launch ₹7,999 (1 page), Business ₹17,999 (3 pages).
Aadha advance, baaki site dekhne ke baad. Pehle free preview dekh lijiye, pasand aaye tabhi aage badhenge, koi jaldi nahi.
[21:14:09] PROSPECT: ??
[21:18:22] SITARA: Maaf kijiye, maine design ki baat ke beech price bhej diya. 😊
Aapki baat samajh gayi: 'Rasoi Hub' naam, aur design aur colours bilkul alag chahiye.
[21:18:22] PROSPECT: ...
[21:19:13] SITARA: Samajh gayi, 'Rasoi Hub' naam aur design behtar chahiye. 🙏
[21:19:13] PROSPECT: Nope ye to bht bekar hai or wo Rasoi Hub hai nako hib to usko thik karo ye colour combination kitna ghatiya hai ek restaurant website ke liye pura design bi kharab hai
[21:22:36] SITARA: Maaf kijiye, galti meri hai. 'Rasoi Hub' naam ke saath naya aur behtar design abhi bana rahi hoon.
Aapko kis tarah ke rang ya style pasand hain? Bataiye, waisa hi preview taiyaar karti hoon.
[21:24:37] SITARA (photo): [sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hub: headline "Navsari ki swadisht South aur Gujarati khana", line "Navsari ki baat, Rasoi Hub ka swad.", services South Indian Thali, Gujarati Special, Home Style Tiffin, Party Orders]
[21:24:39] PROSPECT: What about the preview
[21:27:37] SITARA: Rasoi Hub ke liye abhi sabse zyada kis cheez me madad chahiye: naye customers, online pehchaan, ya kuch aur?
[21:27:37] PROSPECT: Arre jo bol raha hun wo to Karo ye jo apne preview diya hai mujhe wo kitna bekar hai usme kuch bhi nahi hai design ke naam pe bht bura dikh raha hai uska update Karo uske bare main batao
[21:30:24] SITARA: Maaf kijiye, main ek hi baat dohra rahi thi. Aap "Arre jo bol raha hun wo to Karo ye jo" ke baare me pooch rahe hain, sahi samjhi?
[21:31:15] PROSPECT: Mimalist and modern
[21:34:32] SITARA: Samajh gayi, minimalist aur modern design hi best rahega Rasoi Hub ke liye. 😊
Abhi naya preview bana rahi hoon, thodi der me check kijiye!
[21:37:08] SITARA (photo): [sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hub: headline "नवसारी का अपना पसंदीदा रसोई हब रेस्टोरेंट", line "घर जैसा स्वाद, अब आपके पास", services साउथ इंडियन व्यंजन, गुजराती थाली, पार्टी ऑर्डर, होम डिलीवरी]
[21:38:00] PROSPECT: Mujhe ye color pasand nahi aa raha hai
[21:40:33] SITARA: Theek hai, kaunse rang rakhne hain bataiye — jaise warm orange, fresh green ya kuch aur? Main us hisaab se color badal kar naya preview abhi bhej rahi hoon. 😊
[21:42:18] SITARA (photo): [sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hub: headline "Navsari ka apna Rasoi Hub", line "Navsari ke logon ka bharosa.", services Ghar Jaisa Khana, South Indian, Gujarati Specials, Home Delivery]
[21:44:01] PROSPECT: (tapped: change something in the preview)
[21:45:44] SITARA: Achha, kya badalna chahenge preview me? 😊
[21:46:35] PROSPECT: (tapped: change something in the preview)
[21:48:16] SITARA: Achha, kya badalna chahenge preview me? 😊
[21:48:16] PROSPECT: I don't liked the colour
[21:52:13] SITARA: Maaf kijiye, main ek hi baat dohra rahi thi. Aap "I don't liked the colour" ke baare me pooch rahe hain, sahi samjhi?
[21:52:13] PROSPECT: Bhene to colour change marna option de kitna frustrate karti hai tu
[21:54:26] SITARA: Maaf kijiye, main samajh sakti hoon ki baar-baar ek hi baat se frustration ho rahi hai. Main abhi turant colors badal kar naya preview bhej rahi hoon, bas aap bata dijiye ki aapko kaise rang pasand aayenge?
[21:57:04] SITARA (photo): [sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hub: headline "Navsari ka authentic South and Gujarati khana", line "Aaj ka khana, ghar jaisa swaad.", services South Indian Thali, Gujarati Specials, Quick Lunch, Dinner Menu]
[21:57:56] PROSPECT: ....
[22:00:28] SITARA: Maaf kijiye, lagta hai abhi tak aapke mann se nahi baanta. 🙏
[22:01:18] PROSPECT: Colour change karne bol raha hun main aapko mujhe jo aapne preview diya hai uska color pasand nahi aya
[22:04:41] SITARA: Maaf kijiye, main samajh gayi. Aapko abhi ke colors bilkul pasand nahi aaye, isliye aap frustrated hain. 😊
Main abhi turant colors badal kar naya preview bhej rahi hoon, bas ek baar bata dijiye ki aapko kaise rang (jaise light, dark, ya koi specific theme) pasand aayenge?
[22:07:17] SITARA (photo): [sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hub: headline "Navsari ka swad, Rasoi Hub par", line "Aapka swad, hamari zimmedari.", services Gujarati Thali, South Indian, Snacks & Chaat, Desserts]
[22:08:10] PROSPECT: Sahi hia aage ka kya process hai
[22:12:23] SITARA: Achha, aage ka process yeh hai: pehle aap apna logo, photos aur business details bhej dijiye. 😊
Phir hum aapke liye ek professional website design karenge, aur aapko final version dekh kar approve karne ko denge.
[22:12:23] PROSPECT: Nahi ab main aage ka.lrocesa puch raha hun
[22:15:46] SITARA: Achha, aage ka process yeh hai: pehle aap apna logo, photos aur business details bhej dijiye. 😊
Phir hum aapke liye ek professional website design karenge, aur aapko final version dekh kar approve karne ko denge.
```

</file>
</project_context>

<topic>
# Topic - Sitara harsh production review (round 1)

## The owner's words (Hinglish, translated)
"My friend tested Sitara and says she is NOT AT ALL ready for production - people will be confused rather than
impressed. Analyse his chat, give it to ChatGPT, make a HARSH debate, and test according to it. His main point: the
VIDEO PREVIEW is the weakest part. Make it so the person she talks to gets CURIOUS - 'I'll take this, build it for
me' - cost-effective, reliable, efficient."

## What Sitara is
SiteBlitz is a small Gujarat-based web studio. Sitara is its AI chat advisor on Telegram (WhatsApp later). A local
business owner tells her the business name, trade and city; she answers questions, makes a FREE preview of their own
homepage within the chat, handles objections and takes the order (2 taps, half advance by UPI). Models: a 27B open model
(qwen) on a remote server, Gemini as rescue, plain code answers as last resort; one model call is 8-56 s today.

## Offer facts (the only prices / terms she may use)
- Launch: Rs 7,999, 1 page. Business: Rs 17,999, 3 pages. One-time, no monthly fee from us. Half advance, half after
  they see the finished site. Advance refundable in full if cancelled before the build starts.
- Launch delivery: 2 working days after "ready-to-build" (they have sent their details); first design preview within
  2 working days. Business: 7 working days. Included: their logo and colours, WhatsApp and call buttons, basic Google
  setup, one consolidated revision round. NOT allowed: any promise of Google ranking or indexing, any "live by
  tomorrow" unless it is the written term.

## The preview today (attached image = contact sheet of today's render for the friend's case, fictional name)
- Code: the page is HTML from a template with 4 density families x 7 trade families; a model writes the copy (headline,
  services, FAQ...). Headless Chrome renders it; ffmpeg films a 1080x1920 video.
- Sent as: a 3-photo album (phone screens) + a 12 s video (title card with the name -> phone scrolling the page -> end
  card "Pasand aaya? Neeche Order dabaiye") with buttons Order / Change / Packages. 4 Telegram messages in a row.
- Time: about 105 s from his "yes" to the video in chat (copy model ~40-60 s + render 28 s + upload).
- Colours: fixed by trade x density (food = cream/white + orange). His "colour pasand nahi" changed nothing.

## My proposed new video (v3) - attack it
1080x1920, 18-22 s, 30 fps, captions in their chat language, rendered locally in < 20 s:
1. 0.0-2.5 s TITLE (also the Telegram thumbnail, so frame 1 already shows it): their business name very large, city +
   trade under it, a small "Free preview - SiteBlitz" tag, a soft photo of their trade behind.
2. 2.5-9 s PHONE: the phone rises in; hero lands; slow eased scroll through 3 sections; two animated callout pins
   pointing at real parts of the page: "WhatsApp pe order - 1 tap" (the green button), "Map pe raasta" (the map).
3. 9-13 s DESKTOP: a laptop frame slides in with the same site at desktop width, phone stays in front
   ("phone aur computer dono pe").
4. 13-16 s VALUE line: "Customers aapko dhoondhein, aap tak pahunchein" with 3 ticks (WhatsApp button, Google ka basic
   setup, aapka logo + colours).
5. 16-21 s END CARD: "Yeh aapki website ho sakti hai" / "Launch Rs 7,999 - details milne ke 2 working days me live" /
   "Neeche 'Order' dabaiye ya likhiye kya badlein". Buttons stay under the video.
6. One message only (video + caption + buttons); the album goes away (or one "screenshots" button).
7. A colour request changes the palette for real (named colour -> that colour; "pasand nahi" without a colour -> a
   clearly different palette than the last one, and say which one was tried).

## Agenda
1. Rank the friend's problems (file 00_friend-problems.md) by "a real prospect leaves here". Which are blockers for
   production, and is my severity wrong anywhere?
2. Latency and the per-message queue: what is the acceptable wait per reply and for the preview on chat, and what must
   she say/show while waiting? Is merging burst messages into one turn right?
3. The code fallback line that quotes their words, the price card during a complaint, the identical repeated answer:
   exact rules to kill each.
4. The "aage ka process" moment: write the exact best reply (Roman Hindi), using only the offer facts.
5. The preview video: tear my v3 storyboard apart as the prospect and as the reviewer. What makes an owner think "mujhe
   yahi chahiye"? Give your own second-by-second storyboard (max 22 s) and the 3 lines of on-screen copy.
6. Colour / change requests: what should a "colour pasand nahi" do the first time and the second time?
7. Go / no-go: what must be true before a real stranger is sent to her?
</topic>
