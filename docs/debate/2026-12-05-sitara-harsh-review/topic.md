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
