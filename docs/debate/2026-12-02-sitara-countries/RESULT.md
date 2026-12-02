# Review - Sitara countries and Indian states - 2026-12-02 - 4 rounds - prompt: sitara-market-research

Transport: one temporary chat (a-east-asia-oceania/, rounds 01-04) to keep RAM low; b-americas, c-europe, d-south-asia-mea
and e-india-states hold the earlier session's unsent packs (superseded). The JSON blocks were not captured by the
driver's copy; they were read from the page DOM into NN_chatgpt_json.txt (read-only script, E:/tmp/_sitara_kb).
Output: bots/sitara/knowledge/countries/<ISO2>.json (25 + _default), countries/in-states/<code>.json (11),
knowledge/audience-inference.md, knowledge/design-by-market.md. Cards built by build_cards.py (schema order, arrays
capped at 4, my corrections), sizes checked through the loader's own cardText().

| Round | Markets / topic | Kept | Claude's changes |
|---|---|---|---|
| 01 | JP KR TW TH VN ID MY PH SG AU; density test; Telegram vs LINE/Kakao/Zalo; paying an Indian studio | all 10 cards | removed "named human contact / support" triggers (D25: no handover, no named staff); SG / AU greeting "thanks for reaching out" is a banned phrase |
| 02 | US CA BR MX GB DE FR; register (usted, voce, vous, Sie); legal must-haves; renderer spec per density | all 7 cards, renderer table -> design-by-market.md | none needed (corrections from round 1 were applied by ChatGPT) |
| 03 | IN NP BD LK AE SA NG KE; owner's India / Japan example; RTL, Ramadan, Friday, politics; 15 audience examples; one-time question | all 8 cards, 15 examples -> audience-inference.md | IN: languages and sample opening moved to Roman Hinglish (owners type Roman script; ChatGPT's own avoid-list says "Hindi imposed nationally") |
| 04 | GJ MH DL KA TN KL WB PB UP RJ TG; tiers; address forms; family decisions; festivals; India = minimal? | all 11 cards (terse), density-by-decision -> design-by-market.md | added per-state greeting rules (kinship terms only after the owner uses them), seasons "may matter (confirm)" and density_note per trade; GJ sample fixed ("salon mate"); `cities` object renamed `city_notes` (the loader iterates `cities` as a list and crashed on the object) |

## The owner's example ("India = price-sensitive + minimal; Japan = pays more + dense")
Verdict: half-true as a sales hypothesis, wrong as a design rule. India: "looks good at first glance" yes, "minimal" no:
owners and customers want services, rates, timings, location and WhatsApp visible -> default balanced; coaching,
clinics, traders lean dense; positioning (not postcode) earns premium. Japan: neighbourhood businesses list a lot (dense
default), premium Tokyo salons are airy. Income does not predict density (US / UK / SG / AU balanced; VN / BR / MX show
prices and promotions). Details: design-by-market.md.

## What ChatGPT got wrong
- Round 4 (right, against me): I had written colour taboos (white = mourning, black-and-white for celebrations) into
  design-by-market.md; ChatGPT said there is no defensible state-wide colour blacklist. Replaced.
- Round 4: all eleven states came back `balanced` with near-identical trust lines; the useful state differences were
  in points 3-6, which I folded into the cards.
- Round 1: "named human contact", "human handover" to LINE / Zalo as trust builders: SiteBlitz has no named staff and
  Sitara never hands over (D25). Removed.
- Round 3: India card in Devanagari Hindi with "Hindi, English" as the languages, against its own "do not impose Hindi".
- Round 3: "the Business package's two payment amounts still need a rule": wrong, offer.ts:53 has [9000, 8999].
- Round 3 cited usage statistics (IAMAI / Kantar 57 % prefer Indic content; Meta / Kantar 91 % chat with businesses
  weekly) that I could not verify: not used in any file.
- Prices bands are asking prices from package pages (ChatGPT says so itself): background only, never quoted; placed last
  in each card so they are the first thing the loader clips.

## Open points (not started)
1. Native-speaker review of every non-English sample opening (Japanese, Korean, Thai, Vietnamese, Arabic, Sinhala,
   Nepali, Bangla, Gujarati) - none exists yet.
2. Payment routes for foreign customers are candidates, not tested; Sitara only says "price and payment in writing".
3. Density defaults are hypotheses: log preview-to-reply by density family before hardening them.
