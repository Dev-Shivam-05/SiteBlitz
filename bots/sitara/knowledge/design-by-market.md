# Design by market: rules for the preview renderer

The free preview is a 390 px wide phone homepage (`cards.mjs`, 7 trade families). This file adds a second axis, the
**density family**, chosen per market, trade and positioning. Country and state cards carry a default
(`design.density`, `palette_hint`, `photo_style`, `text_amount`, `cta_style`; `designHint()` passes them to the preview
copy). Source: docs/debate/2026-12-02-sitara-countries (rounds 1-4). These are tested starting points, not proven
conversion rules: measure preview-to-reply by family before hardening any default.

## The owner's example, tested
"India = price-sensitive, wants it to look good at first glance, minimal; Japan = pays more, wants information-dense."
- Japan dense: half-true. Neighbourhood salons, clinics and restaurants list prices, hours, holidays, access and staff;
  premium Tokyo salons use airy, spacious pages. Default `dense`, `premium` when the positioning is upscale.
- India minimal: mostly wrong as a rule. "Looks good at first glance" is right, but Indian owners and their customers
  want the practical facts visible: services with rates, timings, location, WhatsApp and call. Default `balanced`;
  coaching, clinics and traders lean `dense`; premium salons and studios in metros lean `premium`.
- Income does not predict density. Rich markets (US, UK, SG, AU) default to balanced; Vietnam, Brazil and Mexico show
  prices, promotions and WhatsApp prominently. Density follows how customers buy, the trade and the positioning.

## Choosing the family (first match wins)
1. The owner asked for a look ("simple", "luxury", "sab details chahiye") -> that family.
2. Positioning words in their card (luxury, bridal studio, premium, signature, fine dining, boutique) -> `premium`.
3. Trade: clinic, dentist, coaching / tuition, school, CA / legal, wholesale / manufacturer, restaurant with a long
   menu -> `dense`; single-offer trades (one service, one product, portfolio) -> `minimal`.
4. The state card's density (India), else the country card's, else `balanced`.
Never more than one step away from the market default without a reason from rule 1-3.

## The four families (390 x 844 viewport)
| | minimal | balanced (default) | dense | premium |
|---|---|---|---|---|
| Sections | hero, 3 benefits, location + contact, footer | hero, services, why us, work / proof if real, location + contact, footer | compact hero, service grid, prices if given, hours, credentials if real, FAQ, map + contact, footer | immersive hero, signature services, gallery, story, booking + contact, footer |
| Words above the fold | 35 max | 55 max | 90 max | 25 max |
| Headline | 7 words max | 10 words max | 12 words max | 6 words max |
| Body text | 16 px | 16 px | 15 px | 17 px |
| Photos | 1-3; hero 4:5 | 3-5; hero 4:3, rest 1:1 | 2-4; hero 16:9, rest 1:1 | 3-6; hero 3:4, rest 4:5 |
| Palette | 1 background, 1 text, 1 accent | 2 neutrals + 1 accent (tint allowed) | 2 neutrals + 1 accent, thin section borders | 2 restrained neutrals + 1 muted accent, no gradients |
| Buttons above the fold | 1 primary + 1 text link | 1 primary + 1 secondary | up to 3, one dominant | 1, quiet label |
| Must be visible without scrolling | name, service, city, main button | name, service, area, one benefit, main button | name, service, area, main button, key prices / hours if given | name, positioning line, hero photo, booking entry |

Word limits apply after translation, counted per language (German compounds and Japanese run long): never shrink
fonts below the table to fit; cut words instead.

## Main button by market (the contact customers already use)
WhatsApp: India, Indonesia, Malaysia, Brazil, Mexico, UAE, Saudi Arabia, Nigeria, Kenya, Nepal, Bangladesh, Sri
Lanka, Singapore. LINE: Japan, Taiwan, Thailand. KakaoTalk or Naver booking: Korea. Zalo: Vietnam. Messenger: the
Philippines. Call or book: US, UK, Canada, Australia. "Termin vereinbaren" style booking: Germany, France.
The preview may show the button, but never as a live integration that has not been set up.

## Colour
Map the card's `palette_hint` to the renderer's accents (rose, amber, emerald, sky, violet, lime, orange, teal):
beauty -> rose or violet; food -> amber or orange; health -> sky or teal; education -> sky or violet; fitness -> lime
or orange; retail -> amber or teal; services -> sky or emerald. Premium uses the muted end and a dark or warm-neutral
base. There is no defensible country- or state-wide colour blacklist: keep the brand's colours unless the owner asks
(no automatic gold for Punjab or Delhi, black-and-gold for the Gulf, palaces for Rajasthan, festival art for Bengal).
Never add unasked religious images, deities as decoration, political or caste symbols, flags or disputed maps, or
"regional costume" stock photos. People photos in Gulf previews only when the owner approves them.

## India: density by the customer's decision, not by state
Wholesale traders and industrial suppliers (Rajkot, Surat, Ludhiana, Coimbatore, Howrah): dense catalogue, grades,
minimum order, dispatch, quote button. Coaching (Kota, Lucknow, Hyderabad): dense courses, batches, fees, faculty; never
invented ranks. Multi-doctor clinics: dense; single-doctor clinics: balanced. Upscale salons and studios with real
positioning (Bengaluru, Delhi NCR, Mumbai): premium, still showing location, services and booking. Neighbourhood salon,
bakery, tutor, tradesperson: balanced. One narrow offer: minimal. Dense means more useful information, never smaller
type. The chat language is not the page language: a Gujlish chat can lead to an English industrial catalogue, a
Tanglish chat to a Tamil-script page for Tamil customers.

## Language and direction
The page language follows the customers, not the owner: English by default for Indian city businesses, the local
language where customers expect it (Japanese, Thai, Vietnamese, Indonesian, Spanish, Portuguese, French, German).
Bilingual headings only when both groups are real customers (Malaysia, Quebec, Gulf expat trades).
Arabic: real right-to-left, not right-aligned English: `<html lang="ar" dir="rtl">`, logical CSS (margin-inline-start,
not left / right), direction isolation for phone numbers, emails and Latin brand names. Mirror navigation and arrows,
never photos, logos or number sequences. Arabic body text about 18 px with generous line height. No prayer-time
widgets or assumed Friday / Ramadan hours: only hours the owner confirmed.

## Never, in any family
- No fake proof: no reviews, star ratings, awards, client logos, "since 19xx", before / after results or counts.
- No pretend features: booking, payment, map or chat buttons are visibly samples until they are really set up.
- No invented business facts: prices, hours, addresses, staff names and premises photos come from the owner or are
  marked as samples. Licensed stand-in photos only (assets/CREDITS.md).
