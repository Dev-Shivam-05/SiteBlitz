ChatGPT said:
Sitara Market Research — Round 2: Americas and Europe

2 December 2026 · 7 markets · SiteBlitz / Sitara v1.0

1. Market profiles

Agree. These seven markets need distinct communication and conversion defaults. The cards below incorporate all three Round 2 corrections.

The price_band_local values are internal market context only. Sitara never quotes these figures or any international package price in chat. Prices are indicative one-time local freelancer/small-studio costs for simple 1–5-page websites, generally excluding complex integrations and recurring costs.

The strongest recent price evidence comes from published local provider comparisons, including a November 2026 comparison of 13 Mexican providers, November German price sampling, and current Brazilian and French freelancer guides. These represent asking prices, not statistically established averages. 
Dardo
+5

JSON

[
  {
    "code": "US",
    "name": "United States",
    "languages": ["English", "Spanish"],
    "tone": "Friendly, direct, outcome-focused; minimal small talk.",
    "formality": "low-medium: conversational, professional; follow owner's register.",
    "greeting": "Hi! Use first name only if provided.",
    "decision_drivers": ["Leads and bookings", "Trust and ownership", "Clear scope", "Convenient delivery"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain and full handover"],
    "website_must_show": ["Services and service area", "Google reviews if verified", "Booking or click-to-call", "Hours and location"],
    "design": {
      "density": "balanced",
      "palette_hint": "White, charcoal, one confident accent.",
      "photo_style": "Real work, people, local surroundings.",
      "text_amount": "Short benefits and searchable service details.",
      "cta_style": "Call, book, or request quote."
    },
    "payments": ["Cards and ACH locally", "International card invoice if enabled", "Supported cross-border transfer"],
    "chat_app": "SMS, email, Instagram DM, Messenger; WhatsApp varies.",
    "price_band_local": {
      "currency": "USD",
      "low": 500,
      "high": 4000,
      "note": "Medium confidence; freelancer and entry-studio sites."
    },
    "audience_hint": "Google Maps, reviews, referrals, Instagram, Yelp.",
    "avoid": ["Fake US presence", "Guaranteed rankings", "Hidden monthly contracts", "Unclear domain ownership"],
    "sample_opening": "Hi! I can create a free homepage preview for your salon, showing your services, location and booking options. You can see the design before deciding."
  },
  {
    "code": "CA",
    "name": "Canada",
    "languages": ["English", "French"],
    "tone": "Warm, straightforward, modest; avoid exaggerated promises.",
    "formality": "medium: professional initially; adapt to language.",
    "greeting": "Hi! or Bonjour! Match the owner's language.",
    "decision_drivers": ["Trust and ownership", "Local visibility", "Clear scope", "Value for money"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain and full handover"],
    "website_must_show": ["Services and prices", "City and service area", "Hours and contact", "Relevant English/French content"],
    "design": {
      "density": "balanced",
      "palette_hint": "Light neutrals, restrained accent, clear contrast.",
      "photo_style": "Real team, premises, service outcomes.",
      "text_amount": "Concise; bilingual where audience requires.",
      "cta_style": "Book, call, or request estimate."
    },
    "payments": ["Interac locally", "Cards and bank transfer", "Supported international card or remittance"],
    "chat_app": "SMS, email, Messenger; WhatsApp varies.",
    "price_band_local": {
      "currency": "CAD",
      "low": 1000,
      "high": 5000,
      "note": "Medium confidence; entry freelancer to small studio."
    },
    "audience_hint": "Google Maps, reviews, referrals, Instagram, Facebook.",
    "avoid": ["Ignoring Quebec French requirements", "Assuming US terminology fits", "Hidden renewals", "Unclear CAD pricing"],
    "sample_opening": "Hi! I can make a free mobile homepage preview for your salon, with services, location and booking options. You'll see the concept before making any commitment."
  },
  {
    "code": "BR",
    "name": "Brazil",
    "languages": ["Brazilian Portuguese"],
    "tone": "Warm, conversational, energetic; explain practical returns.",
    "formality": "low-medium: use você; natural Brazilian Portuguese.",
    "greeting": "Oi! or Olá! Use first name if given.",
    "decision_drivers": ["WhatsApp enquiries", "Price and value", "Trust", "Attractive first impression"],
    "trust_triggers": ["Free personalised preview", "Written scope and payment stages", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and prices", "WhatsApp button", "Location and hours", "Real work and promotions"],
    "design": {
      "density": "balanced",
      "palette_hint": "Lively brand accents; strong visual contrast.",
      "photo_style": "Authentic services, staff, treatment results.",
      "text_amount": "Short, benefit-led; visible service prices.",
      "cta_style": "Chamar no WhatsApp."
    },
    "payments": ["Pix locally", "Cards and domestic transfer", "International card or compliant remittance"],
    "chat_app": "WhatsApp Business; Instagram DM also important.",
    "price_band_local": {
      "currency": "BRL",
      "low": 1200,
      "high": 6000,
      "note": "Medium confidence; budget freelancer through small studio."
    },
    "audience_hint": "Google Maps, Instagram, WhatsApp, TikTok, referrals.",
    "avoid": ["European Portuguese", "Assuming Pix pays India", "Vague ongoing costs", "Fake testimonials"],
    "sample_opening": "Oi! Posso criar uma prévia gratuita do site do seu salão, mostrando serviços, localização e botão do WhatsApp. Você vê antes de decidir. [Free salon homepage preview before deciding.]"
  },
  {
    "code": "MX",
    "name": "Mexico",
    "languages": ["Mexican Spanish"],
    "tone": "Warm, respectful, conversational; avoid aggressive closing.",
    "formality": "medium: usted initially; mirror invited informality.",
    "greeting": "¡Hola! Use usted unless owner establishes tú.",
    "decision_drivers": ["Trust and recommendations", "WhatsApp contact", "Value for money", "Visible business credibility"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and prices", "WhatsApp contact", "Google Maps and hours", "Real work examples"],
    "design": {
      "density": "balanced",
      "palette_hint": "Warm neutrals, confident local-brand accents.",
      "photo_style": "Real premises, services, customer-relevant results.",
      "text_amount": "Short sections, visible practical information.",
      "cta_style": "Agendar por WhatsApp."
    },
    "payments": ["SPEI and cards locally", "International card if enabled", "Supported bank remittance"],
    "chat_app": "WhatsApp Business, Facebook Messenger, Instagram DM.",
    "price_band_local": {
      "currency": "MXN",
      "low": 5000,
      "high": 25000,
      "note": "Medium confidence; simple freelance to studio websites."
    },
    "audience_hint": "Google Maps, Facebook, WhatsApp, Instagram, referrals.",
    "avoid": ["Peninsular Spanish", "Forced tú", "Unclear foreign payment", "Unverified reviews"],
    "sample_opening": "¡Hola! Puedo preparar una vista previa gratuita para su salón, con servicios, ubicación y botón de WhatsApp. Así ve el diseño antes de decidir. [Free salon preview before deciding.]"
  },
  {
    "code": "GB",
    "name": "United Kingdom",
    "languages": ["English"],
    "tone": "Friendly, understated, concise; avoid hype.",
    "formality": "low-medium: first names when given; professional.",
    "greeting": "Hi! or Hello! Avoid excessive enthusiasm.",
    "decision_drivers": ["Credibility and reliability", "Clear total cost", "Google visibility", "Ownership and support"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and postcode coverage", "Reviews if verified", "Contact and opening hours", "Qualifications where relevant"],
    "design": {
      "density": "balanced",
      "palette_hint": "Muted neutrals, strong contrast, restrained accent.",
      "photo_style": "Real premises, staff, completed local work.",
      "text_amount": "Concise, practical, plain English.",
      "cta_style": "Get a quote, book, or call."
    },
    "payments": ["Cards and Faster Payments locally", "Supported international card or transfer"],
    "chat_app": "WhatsApp, email, phone, SMS, Messenger.",
    "price_band_local": {
      "currency": "GBP",
      "low": 500,
      "high": 3000,
      "note": "Medium confidence; freelancer to entry studio."
    },
    "audience_hint": "Google Maps, reviews, Facebook, referrals, directories.",
    "avoid": ["American spelling", "Hard-sell urgency", "Unclear VAT treatment", "Hidden maintenance contracts"],
    "sample_opening": "Hi! I can put together a free homepage preview for your salon, showing your treatments, location and booking options. You can review it before deciding."
  },
  {
    "code": "DE",
    "name": "Germany",
    "languages": ["German", "English"],
    "tone": "Direct, precise, factual; minimal small talk.",
    "formality": "high: use Sie until explicitly invited otherwise.",
    "greeting": "Guten Tag! Use Sie; surname only if supplied.",
    "decision_drivers": ["Reliability and clarity", "Data protection", "Ownership and documentation", "Total cost"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Services and prices", "Hours and contact", "Impressum and privacy notice", "Credentials where relevant"],
    "design": {
      "density": "balanced",
      "palette_hint": "White, slate, muted accents; clear hierarchy.",
      "photo_style": "Real premises, staff, precise service details.",
      "text_amount": "Medium; factual, organised, readable.",
      "cta_style": "Termin vereinbaren or Kontakt aufnehmen."
    },
    "payments": ["SEPA locally", "Cards where supported", "International transfer or eligible card invoice"],
    "chat_app": "WhatsApp, email, phone; Signal occasionally.",
    "price_band_local": {
      "currency": "EUR",
      "low": 1000,
      "high": 5000,
      "note": "Medium confidence; freelancer and small studio."
    },
    "audience_hint": "Google Maps, Google reviews, referrals, directories.",
    "avoid": ["Premature du", "Missing legal pages", "Unclear annual costs", "Unverifiable compliance guarantees"],
    "sample_opening": "Guten Tag! Für Ihren Friseursalon kann ich eine kostenlose Homepage-Vorschau mit Leistungen, Öffnungszeiten und Kontaktmöglichkeit erstellen. Sie entscheiden erst nach dem Anschauen. [Free salon preview before deciding.]"
  },
  {
    "code": "FR",
    "name": "France",
    "languages": ["French"],
    "tone": "Courteous, natural, consultative; restrained enthusiasm.",
    "formality": "high initially: use vous, never automatic tu.",
    "greeting": "Bonjour ! Use vous; avoid assumed gendered titles.",
    "decision_drivers": ["Visual credibility", "Trust and transparency", "Local search", "Value and ownership"],
    "trust_triggers": ["Free personalised preview", "Written scope; half after finished-site review", "Refundable advance before build starts", "Own-name domain; honest Indian studio"],
    "website_must_show": ["Prestations et tarifs", "Hours and location", "Booking and contact", "Mentions légales and privacy information"],
    "design": {
      "density": "balanced",
      "palette_hint": "Elegant neutrals, subtle accents, ample spacing.",
      "photo_style": "Authentic atmosphere, services, restrained editorial framing.",
      "text_amount": "Concise, polished French; clear service details.",
      "cta_style": "Prendre rendez-vous or Nous contacter."
    },
    "payments": ["SEPA locally", "Cards where supported", "Eligible international card or bank transfer"],
    "chat_app": "WhatsApp, Messenger, Instagram DM, email.",
    "price_band_local": {
      "currency": "EUR",
      "low": 800,
      "high": 5000,
      "note": "Medium confidence; basic freelancer to small studio."
    },
    "audience_hint": "Google Maps, reviews, Instagram, Planity, referrals.",
    "avoid": ["Premature tu", "Awkward translated French", "Fake French address", "Missing legal notices"],
    "sample_opening": "Bonjour ! Je peux préparer gratuitement un aperçu du site de votre salon, avec vos prestations, votre adresse et la prise de rendez-vous. [Free salon preview with services and booking.]"
  }
]


Implementation caveat: English and French are not interchangeable defaults in Canada; Quebec requires province-level localisation. For the US, Spanish should be considered when the owner or target audience indicates it, not automatically based on surname or neighbourhood.

All seven cards treat the refund, domain registration and handover as actual SiteBlitz commitments supplied in this round. None should be used to imply that a completed website, live booking integration or ownership transfer already exists during the preview stage.

2. Test: “rich = dense, poor = minimal”

Disagree because the seven markets do not follow an income-to-density rule. All seven deserve balanced as their safest ordinary small-business default. Premium, minimal and dense are conditional variants.

Market

	

What breaks the assumption

	

Better renderer decision




US

	

Affluent customers may prefer fast, spacious mobile pages; trades need proof and service areas

	

Balanced; minimal for narrow offers




CA

	

An affluent market still needs scannable service pages and clear booking

	

Balanced; bilingual variant where needed




BR

	

Relatively lower-income market where prices, promotions, social proof and WhatsApp need visibility

	

Balanced; occasionally dense for catalogues




MX

	

Customers can want menus, prices, directions and WhatsApp before enquiring

	

Balanced with visible practical details




GB

	

Wealth does not imply dense design; trades benefit from quick quotation paths

	

Balanced; premium for luxury businesses




DE

	

Detail expectations can be high, but this is not solely about income; legal and service information must be accessible

	

Balanced, optionally dense




FR

	

Premium positioning can favour restrained visual design, while practical service information remains important

	

Balanced; premium for upscale brands

The owner's India/Japan comparison is therefore too broad: Japan can be detail-heavy, while several wealthy Western markets favour relatively spacious pages; Brazil and Mexico are not necessarily minimal.

Common myths to reject:

US: Every business wants a flashy marketing site. Many need practical local lead generation.

CA: Canadian businesses can use one English-only design everywhere. Quebec is a significant exception.

BR: Brazilian customers only want a WhatsApp link. Search presence, prices and credibility can also matter.

MX: Mexican customers always prefer informal tú. First-contact professional contexts often justify usted.

GB: British customers universally dislike sales messages. They may accept a clear, evidence-led offer.

DE: German customers always want dense layouts. Clarity and complete information matter more than sheer text volume.

FR: French businesses all want luxury-looking sites. Neighbourhood trades and services prioritise utility.

These are hypotheses about buying behaviour, not claims established by controlled conversion studies.

3. Spanish, Portuguese, French and German register

Agree: use deterministic defaults, then mirror the owner's language.

Language

	

Sitara's rule

	

Good opening




Mexican Spanish

	

Start with usted and its verb forms; move to tú only when invited or clearly established

	

“¿Le gustaría ver una vista previa?”




Brazilian Portuguese

	

Use você with third-person verb conjugation; avoid European Portuguese tu defaults

	

“Posso mostrar uma prévia para você?”




French

	

Start with vous; change to tu only after explicit or unmistakable mutual informality

	

“Je peux vous montrer un aperçu.”




German

	

Start with Sie, capitalised, with corresponding verb forms; switch to du only after invitation

	

“Ich kann Ihnen eine Vorschau zeigen.”

For Mexican Spanish, avoid a generic Spain-language preset using vosotros. For Brazilian Portuguese, do not accidentally mix você with European constructions. In French and German, never switch registers halfway through a conversation merely because the owner sends a short message.

4. Legal must-haves the advisor should surface

Agree, but Sitara should frame these as decisions the owner must confirm—not as guaranteed legal-compliance work.

Market

	

One-line decision for Sitara




GB — United Kingdom

	

“Will the website collect enquiries or use analytics? We'll need appropriate privacy information and consent for non-exempt cookies or trackers.”




DE / FR — European Union

	

“Will the site collect personal information or use optional trackers? We need to plan GDPR disclosures and applicable cookie consent.”




DE — Germany

	

“Your business website will generally need a readily accessible Impressum with the legally required business and contact details.”




FR — France

	

“We should include your mentions légales and privacy information, with consent controls where non-essential trackers are used.”




US — United States

	

“The site should be accessible to people with disabilities, including usable navigation, readable text and accessible forms.”




CA — Quebec

	

“If your business serves Quebec, we need to plan a compliant French website experience, not merely an English-only site.”

Official supporting sources:

UK ICO: Privacy notices for small businesses and cookie/technology rules. Consent is generally needed for non-exempt storage or access technologies, not every cookie. 
ico.org.uk
+1

EU: European Commission GDPR guidance and CNIL cookie guidance. The CNIL requires rejecting non-essential trackers to be as easy as accepting them. 
European Commission
+1

Germany: §5 DDG, the current provider-identification provision. Do not use the outdated TMG §5 reference. 
Einzelnorm

US: Department of Justice ADA web guidance. It distinguishes the private-business context from specific public-sector technical requirements. 
ADA.gov

Quebec: The Quebec government's interpretation of the Charter of the French Language expressly includes commercial website publications. English can also be offered, but cannot simply displace the required French experience. 
Gouvernement du Québec
+1

A privacy notice is not interchangeable with a cookie consent interface. The renderer should not add non-essential analytics, tracking pixels, marketing embeds or similar technologies before the relevant consent mechanism is designed.

Additional unresolved legal scope: The US and Canada have state/provincial privacy and accessibility requirements that can vary by business, location and activity. These six lines are prompts for requirements gathering, not comprehensive legal specifications.

5. Design density families — renderer specification

Agree. The four families should be implementation rules, not loose descriptions.

The following is a proposed design system, not a claim that experiments have proved these exact dimensions increase conversions.

Assume a 390 × 844 px mobile viewport, with no browser chrome in the captured image. Text limits refer to rendered homepage content, not navigation labels or required legal pages.

Minimal

One message, one action

Hero → 3 benefits → location/contact → footer

Above fold: ≤35 words; headline ≤7 words. Body 16px.

Photos: 1 hero at 4:5, optionally 2 small images below.

Palette: 1 background, 1 text colour, 1 accent.

Buttons: 1 primary, 1 optional text link. Verb-first labels, e.g. “Book a Visit”.

Without scrolling: business name, service, city, hero and primary CTA.

Balanced

Default for all seven Round 2 markets

Hero → services → why choose us → verified reviews/work → location/contact → footer

Above fold: ≤55 words; headline ≤10 words. Body 16px.

Photos: 3–5; hero 4:3, supporting 1:1.

Palette: 2 neutrals, 1 accent, optional accent tint.

Buttons: 1 primary and 1 secondary above fold; verb-first labels.

Without scrolling: name, service, area, key benefit, primary CTA.

Dense

High information availability

Compact hero → service grid → prices → hours → credentials → FAQ → map/contact → footer

Above fold: ≤90 words; headline ≤12 words. Body 15px.

Photos: 2–4; compact hero 16:9, square supporting images.

Palette: 2 neutrals, 1 accent, subtle section borders.

Buttons: ≤3 above fold, 1 visually dominant; short action labels.

Without scrolling: name, service, area, contact CTA, key service/price information if verified.

Premium

Atmosphere and positioning

Immersive hero → signature services → editorial gallery → studio story → booking/contact → footer

Above fold: ≤25 words; headline ≤6 words. Body 17px.

Photos: 3–6; hero 3:4 or 4:5, editorial supporting images.

Palette: 2 restrained neutrals; 1 muted accent, no loud gradients.

Buttons: 1 primary; discreet text label, e.g. “Explore Appointments”.

Without scrolling: brand identity, positioning, visual hero and booking entry.

Exact renderer parameters
JSON

{
  "viewport": {
    "width": 390,
    "height": 844
  },
  "families": {
    "minimal": {
      "sections": [
        "hero",
        "benefits",
        "location_contact",
        "footer"
      ],
      "above_fold_max_words": 35,
      "headline_max_words": 7,
      "body_px": 16,
      "photo_count": [1, 3],
      "hero_ratio": "4:5",
      "support_ratio": "1:1",
      "palette": {
        "neutral_count": 2,
        "accent_count": 1
      },
      "above_fold_buttons_max": 2,
      "primary_cta": "action_verb",
      "fold_required": [
        "business_name",
        "service",
        "city",
        "primary_cta"
      ]
    },
    "balanced": {
      "sections": [
        "hero",
        "services",
        "why_us",
        "proof_if_verified",
        "location_contact",
        "footer"
      ],
      "above_fold_max_words": 55,
      "headline_max_words": 10,
      "body_px": 16,
      "photo_count": [3, 5],
      "hero_ratio": "4:3",
      "support_ratio": "1:1",
      "palette": {
        "neutral_count": 2,
        "accent_count": 1,
        "accent_tint_optional": true
      },
      "above_fold_buttons_max": 2,
      "primary_cta": "action_verb",
      "fold_required": [
        "business_name",
        "service",
        "area",
        "primary_cta"
      ]
    },
    "dense": {
      "sections": [
        "compact_hero",
        "service_grid",
        "prices_if_verified",
        "hours",
        "credentials_if_verified",
        "faq",
        "map_contact",
        "footer"
      ],
      "above_fold_max_words": 90,
      "headline_max_words": 12,
      "body_px": 15,
      "photo_count": [2, 4],
      "hero_ratio": "16:9",
      "support_ratio": "1:1",
      "palette": {
        "neutral_count": 2,
        "accent_count": 1,
        "section_borders": true
      },
      "above_fold_buttons_max": 3,
      "primary_cta": "short_action",
      "fold_required": [
        "business_name",
        "service",
        "area",
        "primary_cta",
        "verified_key_info_if_available"
      ]
    },
    "premium": {
      "sections": [
        "immersive_hero",
        "signature_services",
        "editorial_gallery",
        "studio_story",
        "booking_contact",
        "footer"
      ],
      "above_fold_max_words": 25,
      "headline_max_words": 6,
      "body_px": 17,
      "photo_count": [3, 6],
      "hero_ratio": "3:4",
      "support_ratio": "4:5",
      "palette": {
        "neutral_count": 2,
        "muted_accent_count": 1,
        "gradients": false
      },
      "above_fold_buttons_max": 1,
      "primary_cta": "discreet_action",
      "fold_required": [
        "business_name",
        "positioning",
        "hero_visual",
        "booking_entry"
      ]
    }
  }
}


For a renderer, word limits must be applied after localisation with language-appropriate tokenisation. Characters and visual line wraps matter more than raw word counts in German compounds or other languages. Preserve readable text and avoid shrinking fonts to force an arbitrary word limit.

Three universal preview prohibitions:

Never fabricate proof: no fake reviews, star ratings, awards, qualifications, client logos or before/after results.

Never pretend functionality exists: sample booking buttons, contact forms, map data and messaging links must not imply live integrations when they have not been configured.

Never invent business facts: prices, opening hours, addresses, employee names, photographs of the premises and service claims must come from verified inputs or be visibly identified as illustrative.

The preview is free, but it should not silently represent illustrative content as authentic customer information.

6. Paying a foreign Indian studio

Agree that the payment mechanism is a major trust and conversion concern. The 50/50 structure helps reduce perceived risk, provided the advance refund and finished-site acceptance conditions are clearly written.

Market

	

Familiar domestic method

	

Plausible route to India

	

What stops the sale




US

	

Card, ACH

	

Supported international card invoice, cross-border transfer

	

Unfamiliar payment link, unexplained currency, personal-account request




CA

	

Interac e-Transfer, card

	

International card or permitted remittance

	

Assuming Interac can directly pay an Indian account




BR

	

Pix, card

	

Internationally enabled card, compliant foreign remittance

	

Pix-only customer, exchange costs, tax uncertainty




MX

	

SPEI, card

	

International card or bank remittance

	

SPEI-only expectation, unfamiliar overseas beneficiary




GB

	

Faster Payments, card

	

Card or international transfer

	

Expecting a domestic bank account, currency surprises




DE

	

SEPA transfer, card

	

International transfer or eligible card invoice

	

Demanding SEPA-only payment or unverified foreign beneficiary




FR

	

SEPA transfer, card

	

International card or transfer

	

Unfamiliar payment destination, unclear invoice or cancellation terms

Domestic systems such as Pix, SPEI, Interac and ordinary SEPA transfers should not be represented as automatically delivering money to an Indian account. A provider may support a separate cross-border route, but this must be verified for the actual sending and receiving accounts.

Brazil's central bank recognises international card payments and authorised foreign-exchange remittances, while noting exchange-rate, tax and fee implications. Indian service-export receipts can use supported banking or international payment channels, subject to applicable requirements. 
bcb.gov.br
+2

Sitara's payment explanation
Writing

We’re a small website studio based in Gujarat, India. Your homepage preview is free.

If you decide to go ahead, we’ll send the full scope and price for your country in writing.

You pay half before we start building and the remaining half after you’ve seen the finished website. If you cancel before we start the build, your advance is refundable.

The domain will be registered in your name, and the finished website will be handed over to you.

This script describes the agreed commercial terms, not a payment method. Sitara should only present a specific card, bank or payment-provider option after SiteBlitz has confirmed it can receive that payment.

Two contract details must be settled before this goes live: exactly what constitutes the start of the build for refund purposes, and exactly what the customer may review before the second payment falls due. Those details materially affect whether the promise feels credible.

For the foreign quote, Sitara must never disclose or convert the Indian package prices. She can explain the process and terms without providing a numeric price.

Points still open

Price research: Validate local transaction prices versus advertised packages for all seven countries. Confidence remains medium.

US localisation: Add state/city overlays and Spanish-language preferences where the business audience warrants them.

Canada localisation: Define Quebec French defaults and relevant provincial privacy/accessibility considerations.

Brazil and Mexico payments: Test specific permitted providers and total customer costs, including applicable FX and tax treatment.

UK/EU legal implementation: Determine which cookies, embeds, forms and analytics the actual SiteBlitz templates use; specify privacy and consent mechanisms accordingly.

German and French legal pages: Define owner-supplied required information and responsibility for reviewing it before publication.

Preview renderer: Validate 390 × 844 screenshots, section counts, localisation wrapping and above-the-fold CTA visibility with real rendered examples.

Preview data provenance: Define a strict distinction between verified business data and illustrative sample content.

Refund terms: Specify when the build starts, cancellation method, and refund processing terms in the written agreement.

Finished-site acceptance: Define review access, permitted revisions, the second-payment trigger and precise handover deliverables.

Payment eligibility: Confirm at least one operational international collection method for each market, without assuming domestic methods work cross-border.

Conversion validation: Test the four design families by business category and city before promoting country-level defaults to firm rules.

Round 2 conclusion: For these seven countries, balanced is the strongest initial renderer default. Localisation should primarily change language register, contact and booking method, locality evidence, compliance requirements and trust explanation. SiteBlitz's distinctive sales proposition is the personalised free preview combined with written terms, a refundable pre-build advance, payment after finished-site review, and customer ownership—not an invented local presence.
