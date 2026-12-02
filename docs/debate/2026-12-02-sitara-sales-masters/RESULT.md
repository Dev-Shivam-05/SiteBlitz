# Review - Sitara sales masters - 2026-12-02 - 8 rounds - prompt: sales-masters-research

Transport: one temporary chat for all rounds (rounds/00-names: 01 = name list, 02-07 = two people per round,
08 = critique of the draft SOP), to keep the PC's RAM low. Output: bots/sitara/knowledge/sales-sop.md (2,493 words).
People: names.md; one digest + verdicts per person: 01-konrath.md ... 12-ziglar.md.

## Critique round (08) - verdicts
| # | ChatGPT's point | Claude's verdict | Evidence |
|---|---|---|---|
| 1 | Core rule "react before helping" too rigid; a factual question needs a plain answer | agreed, core rule 1-2 rewritten | 08_chatgpt.md point 1 |
| 2 | "Unsupported refund promise" (design-direction refund) | rejected: the published policy has it | src/app/refunds/page.tsx:19-23 |
| 3 | Payback line implies the website brings those customers and mixes revenue with profit | agreed, reworded "cost = profit of N customers; no guarantee" | calc.mjs websitePayback uses margin when known |
| 4 | Unverified features ("direct order without commission", "trial booking", "stock") | agreed, value lines limited to FACTS features | brain.mjs FACTS; Custom covers e-commerce |
| 5 | UPI-only payment line wrong outside India | agreed, "in India" added | brain.mjs HARD RULES (no price outside India) |
| 6 | "theek hai" alone is not purchase consent | agreed | SOP Respectful close |
| 7 | After a no, no automatic extra offer | rejected: founder rule = one zero-cost offer if not yet had, then stop | brain.mjs SELLING "Not interested" |
| 8 | "Fully theirs / own domain" not verified | rejected: FACTS says domain in their name, site and access handed over | brain.mjs FACTS "Owning it" |
| 9 | Add to core: never invent a fact; code owns prices, discounts, calcs, orders, follow-ups; never assume consent | agreed, core rules 7-8 | - |
| 10 | Five missing first-ten-minute questions (domain/hosting, Google first page, "kal tak", revisions, show past work) | agreed, new section "First questions owners ask" | - |
| 11 | Advice must visibly change when the owner corrects Sitara | agreed, core rule 2 + a good/bad pair | - |
| 12 | Package card vs "no lists" contradiction | agreed as wording: the rule is about chat text; cards are code | - |

## What ChatGPT got wrong across the rounds
- Rs 7,999 split into two halves of Rs 3,999.50 (round 3). Real split from offer.ts:33 = Rs 4,000 + Rs 3,999.
- "After the build starts there is no refund promise" (round 6) and "unsupported refund promise" (critique): the
  published refund policy also refunds the advance if no design direction the customer likes comes out of the included
  rounds (src/app/refunds/page.tsx:19-23).
- Proposed two follow-ups (day 2-3 and day 7-10) in rounds 1-3 although the bot sends one nudge (fixed after I said so).
- Suggested "what is your budget?" as the reply to "too expensive" (Voss, round 2); conflicts with the code-counted
  price ladder.
- No-oriented questions rendered in Hinglish ("preview dekhna bad idea hoga?") read unnatural.
- Unverifiable details it offered: "Obviously Awesome revised edition 2026", Burg's book "explicitly describes
  feel-felt-found" - not used.
- My own error it caught: "bowling-alley" is not a documented Sandler technique (round 4).

## Open points for the founders (not started)
1. Special price after a third pushback: ChatGPT (Enns round) says a predictable discount can teach bargaining; it
   suggests measuring how often the special stage is reached, realised price and refunds. Policy D25 stays until you decide.
2. The brain should tell a price objection from a neutral price question before it advances the ladder counter.
3. Post-delivery referral line needs a trigger in code (stage Live + happy reply).
4. Brain FACTS mention only the before-build refund; the website's policy also has the design-direction refund. Align
   the two (one source of truth).
