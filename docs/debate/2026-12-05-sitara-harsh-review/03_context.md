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
