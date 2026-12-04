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
