# HANDOFF — SiteBlitz — Phase SF0 (selling-funnel research and plan) — 2026-11-28

Previous handoff (Phase Q harsh-audit fixes, Q8 still open) is in git history: `git show cbd4381:docs/HANDOFF.md`.

## Done
- Research and plan only. **Nothing was built, sent to a business, bought or deployed.** No source file changed.
- The founder's "website factory" idea was researched (six research passes, dataset counts, `E:\Temp\SSCarRentals` read in
  full) and reviewed with ChatGPT in 2 rounds. Result: `docs/debate/2026-11-28-autonomous-selling-funnel/RESULT.md`
  (18 decisions, each with evidence and status).
- A one-page visual explainer of the funnel in simple Roman Hindi exists and was screenshot-checked at 390 and 1280 px:
  `docs/debate/2026-11-28-autonomous-selling-funnel/siteblitz-selling-funnel.html`.
- The founder's reaction (2026-11-28): **"plan achha hai, bas ispe thoda kaam karna padega"**. The plan is liked, **not
  approved**. He did not reply `go` to any numbered decision.

## Files changed
- `docs/debate/2026-11-28-autonomous-selling-funnel/*` — agenda, topic, Claude's position with all counts, both rounds,
  RESULT.md, the explainer HTML (commit `cbd4381`, pushed).
- `docs/HANDOFF.md`, `docs/DECISIONS.md` (D20), `docs/PHASES.md` (Now, Next 3, new SF table), `CLAUDE.md` (two traps).
- Outside the repo: new ChatGPT prompt `~/.claude-os/prompts/debate/autonomous-website-factory-sales-partner.md`;
  scratch scripts in `E:\tmp\_sb_research\` (category, India, Gujarat and overseas counts; safe to delete).

## Decisions made
- D20 (proposed, awaiting the founder's go): first touch is a click-to-WhatsApp ad, never a cold WhatsApp and never an SMS
  with a link; step 1 is a 7-day manual test before anything is built. Full list in D20 and RESULT.md.
- The founder's standing instructions from this session: nothing illegal or against a platform's rules; stop repeating
  warnings once given; hosting provider is his choice; do not call the preview "unofficial"; cover more than Surat; decide
  like a business owner, not like an AI; explain plans in simple Roman Hindi with a real-world example.

## Known broken / deliberately skipped
- **No paid order has ever been received and no outreach has ever been sent**; every conversion number in the plan is an
  estimate until the 7-day test runs.
- Two ChatGPT claims were not opened by Claude: "median Rs 84 per WhatsApp chat (six accounts, 27 Nov 2026)" and "TRAI
  November 2026 rules do not allow a variable business name in a promotional SMS". The SMS text is fixed for that reason.
- `offer.ts` is untouched. The Rs 999 booking idea (RESULT row 6) would change it and needs the founder's approval.
- `/refunds` wording has not been checked against a Rs 999 booking.
- The dataset's "no website" flag is a missing field, not a verified fact.
- A stray empty-ish folder `E:\e\tmp\_sb_research\shots` (2 PNG copies) was created by a screenshot command; a safety
  check blocked its removal. The founder can delete `E:\e`.
- Phase Q8 (taps during load) and the older "Next 3" items are still open and were not touched.
- The 2026-11-12 agency route (lead-generator repo) has no recorded activity; its 2 Dec gate is the founders' call.

## Next session starts here
- Phase SF1: **review the plan with the founder before anything else.** Do not build. In this order:
  1. Open the explainer for him and walk through it in simple Roman Hindi, one step at a time, with the salon example:
     ad -> owner writes on WhatsApp -> business found in the dataset -> preview in the chat -> questions -> payment -> live.
  2. Ask for feedback with a short numbered list, not open questions. The points most likely to need his answer:
     (a) is a paid Meta ad (cap Rs 2,000) acceptable as the first touch; (b) will he answer chats by hand for 7 days;
     (c) salons first, or another category; (d) test price Rs 7,999 with Rs 4,000 advance, as in `offer.ts`;
     (e) the "no new template before the first paid order" point, which goes against his wish for extraordinary templates
     first; (f) anything in the page he did not understand.
  3. Rework the plan from his answers, update RESULT.md / the explainer, then put the next steps into a spec-lock table
     and wait for `go`.
- What Claude intends after his go (nothing here is approved yet):
  1. **7-day test preparation** (one session): check `/demo/salon` and the `/s/` preview flow on a real phone; record a
     10-15 s screen capture of the salon demo for the ad; write the ad text and the WhatsApp reply scripts (price,
     changes, "sochta hoon", "nahi chahiye", STOP); a sheet to log every chat, objection and payment. The founder creates
     the ad and answers chats. Pass = one verified paid deposit. Cap Rs 2,000.
  2. **After a first paid order:** deliver that site by hand and measure the hours; then the engine (one dynamic preview
     route = template + a dataset row), templates one family at a time (references first, founder rates 8/10 before
     use), the Rs 999 booking test.
  3. **Then:** WhatsApp Cloud API bot for routine steps + Razorpay link; DLT registration and the no-link SMS test on
     1,000 businesses (drop under 5 chats per 1,000).
  4. **Then:** coaching institutes at Rs 29,999 by written quote; more cities; abroad by lawful cold email last.
- First command: `start "" "E:\Temp\SiteBlitz\docs\debate\2026-11-28-autonomous-selling-funnel\siteblitz-selling-funnel.html"`
  (opens the explainer in the browser), then read `docs/debate/2026-11-28-autonomous-selling-funnel/RESULT.md`.
- Watch out for: **building before a paid order.** Both repos show months of tooling and zero sales; the reviewed plan
  says no engine, bot or template until one owner has paid. If the founder asks to build first, say so once in one line
  and follow his decision.
