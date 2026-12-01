# HANDOFF — SiteBlitz — Phase SL-TG3 (Sitara handles the client end to end) — 2026-12-01

Previous handoff (SL-TG2, Sitara v2) is in git history: `git show 601161d:docs/HANDOFF.md`.

## Done
- Founder, after a friend's test: "not worth it, it hands over to team members; it must handle the client end to end,
  price included, and explain everything in detail." Spec table approved ("ok") → D25.
- The friend's chat showed the cause: 4 price messages answered with "a teammate will reply" 3 times, no explanation,
  one line repeated 3 times.
- Built (D25): no handover (code check rejects it; a failed reply is retried by Sitara after 20 s); price explained from
  offer.ts facts; pushback ladder counted by code (value → smaller package / honest comparison → one-time special price
  Launch ₹6,999 / Business ₹15,999, then held); extra pages ₹2,500; UPI payment details sent by Sitara after Confirm and
  at "Ready for your review"; payment screenshots forwarded to the founders; `/st SB-x <text>` status lines and
  `/quote SB-x <amount> <scope>` custom prices that Sitara presents (Accept button).
- Guards added after live tests: advance/balance amounts only via tokens (live: "advance ₹3,999" for Launch), quote
  amounts only the founders' exact quote (live: a made-up "₹15,999 quote"), `/quote` only on custom orders waiting for a
  price, one `isIndia()` (model stored country "in"), prompt examples use `<their business name>` (an example name was
  copied into another chat), per-message script reminder (Hindi/Marathi/Bengali went Roman).
- Verified: lab `bots/sitara/data/lab/run-2026-12-01-d25-final2.log` 53/56 clean, median 10.9 s (live e2e ran at the same
  time); negotiation cases 12/12 and script cases clean after fixes. Live Telegram (`py -3 -I bots/sitara/e2e_tg.py
  --part d25` and `--part quote`, shots `bots/sitara/data/e2e/d25-*.png`, `quote-*.png`): the friend's 7 messages →
  special price exactly at pushback 3, no "team" anywhere, order at ₹6,999 (₹3,500 + ₹3,499), `/st` relayed and the
  follow-up answered from it; custom quote ₹35,000 presented, discount refused, Accept → confirmed SB-1006.

## Files changed
- `bots/sitara/brain.mjs` — `SPECIAL`, `EXTRA_PAGE_INR`, `termsFor`, `personTokens`, `isIndia`, PRICE TALK prompt,
  order facts from `orders.terms` + founders' notes, checks (handover, special too early, typed halves, quote amounts,
  repeats, price-in-words, mixed script), third clean try on copied replies.
- `bots/sitara/sitara.mjs` — personal prices on buttons/cards, `sendPayment` (UPI), screenshot forwarding, `/st`,
  `/quote`, `qa` accept, self-retry, hello / description without the team, tap log.
- `bots/sitara/store.mjs` (orders.terms column, `nego:<chat>` kv), `cards.mjs` (order card with terms, UPI line),
  `lab.mjs` (negotiation cases), `e2e_tg.py` (parts d25, quote, accept), `README.md`.
- `docs/DECISIONS.md` D25 · `docs/PHASES.md` SL-TG3 · `CLAUDE.md` (heredoc trap, D25 traps).

## Decisions made
- D25 (above). The special price shows only inside a chat after the 3rd pushback; public prices are unchanged.

## Known broken / deliberately skipped
- UPI set 2026-12-01 from the founder's PhonePe screenshots (`.env`: `SITARA_UPI_ID`, `SITARA_UPI_NAME`,
  `SITARA_UPI_QR` = cropped QR in `data/upi-qr.png`); live test `--part pay` sent QR + ID + ₹4,000 and Sitara repeated
  them when asked. PhonePe showed "Max amount: ₹2,000" for this payee: an advance of ₹3,500+ may be refused; untested
  with real money. Owner's and friend's chats reset for their review test (backup `sitara-backup-2026-12-01-before-review-test.db`).
- Reply time: brain median ~8-9 s alone; replies that need a retry take 12-25 s (3 of 11 live replies were over 10 s).
- First Accept tap in the live quote test did nothing (it was made while another reply was running); the second tap
  worked. Cause not found; a `tap` log line now records every button press.
- Outside India: still no price; the founders get an alert and answer with `/say` (not covered by the D25 table).
- Lab misses kept: "memory" case says "bride" not "bridal"; "ord-balance" answered when, without the amount.
- `npm test`: 17/18 files pass; `tests/outreach-db.test.ts` fails with `spawn EFTYPE` (mongod blocked by Windows
  Application Control, unrelated). `npm run build` not run: no `src/` change.
- Owner's test chat was reset 5 times (backups `bots/sitara/data/sitara-backup-2026-12-01-before-d25-e2e*.db`; old
  orders are detached with `chat_id = -id`, not deleted).

## Next session starts here
- Founder: put the UPI ID in `bots/sitara/.env` (`SITARA_UPI_ID=...`, `SITARA_UPI_NAME=...`), restart with start.ps1,
  then run one order to see the UPI message. Then the friend tests again.
- First command: `/boot`, then `Get-Content E:\Temp\SiteBlitz\bots\sitara\data\sitara.log -Tail 40`.
- Watch out for: restart only with `start.ps1`; patch regex/backslash code only with the Edit tool.
