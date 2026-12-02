# Review - International pricing for Sitara - 2026-12-02 - 1 round - prompt: autonomous-website-factory-sales-partner

One round only (50-minute deadline from the Director). Implemented in the same session on the Director's order;
the integration into brain.mjs / sitara.mjs is described in WIRING.md (not done here).

| # | Point | Proposed by | Evidence (file:line / round) | Claude's verdict | Status |
|---|---|---|---|---|---|
| 1 | Three tiers by income group; KR/AE/SA stay A | Claude draft, ChatGPT agreed (r1) | country cards price_band_local | agreed | done |
| 1b | CL, UY, PA -> A | ChatGPT r1 | World Bank high income | agreed | done |
| 1c | ID, PH, VN, LK -> B | ChatGPT r1 ("FY2027" groups) | VN, LK are lower-middle in the last classification I can check; bands ID US$49-368, LK 67-233, VN 115-577 are low; PH band 172-862 | PH -> B agreed; ID / VN / LK rejected (band and income both say C) | done |
| 2 | A 299 / 649, B 199 / 449 | Claude draft, ChatGPT agreed | bands: US 500-4000, MY 233-1395 ... | agreed | done |
| 2b | Raise C to 129 / 279 for fee headroom | ChatGPT r1 | NG and LK bands top out near US$233 | partly: raised to 109 / 239 (special 99 / 215, extra page 35), the lowest round prices that pass the parity rule; 279 would sit far above two local bands | done |
| 3 | Special floor once, from the 3rd pushback; floors judged after fees against the India price | ChatGPT r1 | INR ladder 7,999 -> 6,999 | agreed: same-rung rule, net after 10 % reserve at 85 INR/USD (`INTL_PARITY`, test) | done |
| 4 | Invoice USD, approximate local hint (2 significant figures, dated, "approximate") | both | pricing.mjs FX_PER_USD | agreed; "refresh daily" rejected (no FX feed set up; monthly hand-kept table, volatile currencies get no hint) | done |
| 5 | PayPal Business invoice first; KYC + purpose code first; verify in the dashboard, not screenshots; SiteBlitz absorbs fees (~10 % reserve) | ChatGPT r1 | PayPal India fee figures (4.4 % + 0.30 + 3 % conversion) are ChatGPT's claim, not re-checked | agreed (fee figures to verify when the account is opened) | in pricing-intl.md |
| 6 | Half rounded up; balance before handover; extra page = same-template content; default B only when the country is known | both | offer.ts splitHalves | agreed | done |
| 7 | "Label Sitara as AI", "show real founders" | ChatGPT r1 | founder constraints: no name/face; owner wants Sitara to feel human | rejected as written (founder rules); RISK flagged: some places (e.g. California) require a sales bot to say it is a bot | open for the owner |
| 8 | Cheapest test: 50 US commercial-cleaning businesses by email | ChatGPT r1 | outside this pricing task | not evaluated | open |

## Final tiers (src/lib/offer.ts)
| Tier | Launch | Business | Special L / B | Extra page |
|---|---|---|---|---|
| A | US$299 (150 + 149) | US$649 (325 + 324) | 259 / 579 | 90 |
| B (+ default) | US$199 (100 + 99) | US$449 (225 + 224) | 179 / 399 | 60 |
| C | US$109 (55 + 54) | US$239 (120 + 119) | 99 / 215 | 35 |

## Recommended next steps (not started)
- Integration chat: WIRING.md.
- Founders: open PayPal Business (KYC, bank, purpose code) before the first foreign Confirm.
- Owner decision: AI disclosure line for US / EU customers.

## Points still open
- Real local quotes per country (bands are medium confidence), actual conversion and delivery hours abroad,
  PayPal country eligibility and fees, export tax paperwork (accountant).
