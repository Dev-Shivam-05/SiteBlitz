# Review - Sitara decisions and calculators - 2026-12-02 - 3 rounds - prompt: small-business-going-online-advisor

Rounds: r1-decisions/01 (decision areas, 5,500 words) and r3-calcs/01 (calculators, 5,900 words) were sent by the
earlier, stopped session; their finished replies were saved from the still-open tabs. r1-decisions/02 = fact check of
my drafts (same chat). r2-markets was never sent (its India questions went into the fact check instead).
Output: bots/sitara/knowledge/decisions.md (1,700 words, 7 area sections, each injects whole) and calc-spec.md
(10 functions, read by code; its first "split:" line feeds calcWeights()).

## Fact-check verdicts (r1-decisions/02_chatgpt.md)
| Claim in my draft | ChatGPT | Claude's verdict |
|---|---|---|
| FSSAI basic registration up to 12 lakh | outdated: 1.5 crore, state licence to 50 crore, from 1 Apr 2026 | agreed, verified on fssai.gov.in (order of 13 Mar 2026, press release) - my error |
| GST 40 lakh goods / 20 lakh services | correct conditionally (goods-only suppliers; PAN-wide turnover) | agreed, wording made exact |
| Interstate goods need GST from the first sale | wrong as absolute (handicraft exceptions) | agreed, "generally" + example |
| 2023 marketplace relief | correct with conditions | agreed, conditions added |
| PAN and current account for every business | wrong as universal | agreed, reworded |
| Trademark filing protects the name | filing does not grant registration | agreed (TM while pending, (R) after) |
| Legal Metrology label list | incomplete | agreed, full list from the rules |
| "Ask happy customers for reviews" | Google forbids selective solicitation | agreed, now "invite every customer neutrally" |
| Grievance handling "in the time the rules set" | 48 h acknowledge, one month resolve | agreed, numbers added |
| Couriers "without contracts" | online terms are contracts | agreed, "without a negotiated contract" |
| UPI "free and instant" | not guaranteed per transaction | agreed, "check the status in the app" |
| Quebec "expects French" | French is required for covered sites | agreed |
| GDPR for marketing consent | it is ePrivacy / PECR, with existing-customer exceptions | agreed |
| Google profile "everywhere" | not every country | agreed, "most countries" |
| SEPA / PromptPay grouped as domestic-only | SEPA is cross-border in Europe; PromptPay has links | agreed, reworded to "do not by themselves pay an account in another country" |
| Calculators: payback from the full bill, "all costs" fallback, COD formula, runway on accounting loss, 30-click rule | fix or drop | agreed; calc-spec.md updated (see below) |

## What ChatGPT got wrong or could not support
- Nothing material in the fact check; it marked several of its own round-1 ideas "unsure" (seasonal demand, repeat
  buyers cheapest, directory value) - those lines were softened, not stated as facts.
- Round 1 calculator bands (marketing % by stage, default channel weights) are its own heuristics with no source; kept
  only as configurable starting points, labelled so.

## For the brain / calc.mjs owner (chat E) - not changed by me
1. calc.mjs breakEven / websitePayback fall back to the full bill when no margin is known; the spec now says no token
   in that case (the bill is not contribution).
2. calc.mjs monthlyProfit treats costs_month as ALL costs when no margin is known; the spec allows that only when the
   owner said so.
3. marketingSplit matches channel names exactly; a channel the weights do not name gets weight 1 against 10-30. Match
   case-insensitively and give unknown channels the average weight.
4. Brain FACTS mention only the before-build refund; the published refund page also refunds the advance if no design
   direction is agreed. One source of truth needed.
