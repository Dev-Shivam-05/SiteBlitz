// Sitara's homepage preview, v2 (S3, 2026-12-05): ONE responsive page engine with TRADE PACKS, replacing the four
// fixed-width (390 px) density templates as the default. Why: the 2026-12-04 audit of six cases (docs/evidence/
// previews-2026-12-05) found a CA firm and a clinic showing an electrician's price list ("Call-out visit", "Socket /
// switch fit"), hazard stripes and a "Shop" tile; a car rental with a giant letter for a hero and no cars; every page a
// 390 px strip on a laptop.
//   - The page is mobile first (the worker renders it at 390 CSS px for the album and the video) and becomes a real
//     two-column site from 900 px, so the same HTML can be hosted later.
//   - A trade pack decides the sections, their words (English, Hindi, Gujarati; other languages fall back to the
//     shared UI words) and the look: sweets, salon, CA, car rental, clinic / dentist, portfolio; every other trade gets
//     the generic place or service page.
//   - Honesty (D20): name, area and city are theirs; services and copy come from previewCopy; prices, hours, fares and
//     photographs are SAMPLES and labelled so; the ribbon says "Preview for {Business} · designed by SiteBlitz".
//   - Worker contract (worker.py preview): [data-actbar] is the phone action bar (cut out and laid over every screen),
//     [data-in] elements are the hero entrance, direct children of <body> taller than 140 px are the scroll stops.
// Rendering is synchronous and string-only (no network): fonts and photographs arrive inline from preview-page.mjs.

// ---------------------------------------------------------------------------------------------------------------------
// Words per pack. en / hi / gu written here; another page language uses the shared UI words (k.T) or English.
// ---------------------------------------------------------------------------------------------------------------------
const W = {
  en: {
    sample: "sample", perKg: "per kg", menuK: "Price per kg", menuH: "From today's counter",
    boxesK: "Gift boxes", boxesH: "Boxes for festivals and weddings", boxesP: "Choose the sweets, the size and the day, and we pack the box for you.",
    boxes: ["500 g box", "1 kg box", "2 kg box"], gallery: "A look inside", priceH: "Menu and prices", spotK: "Most asked for",
    calK: "India · income tax and GST", calH: "Due dates we track", calNote: "The usual dates for monthly filers. When the government extends a date, we tell you.",
    cal: [["GSTR-1", "11th of every month"], ["GSTR-3B", "20th of every month"], ["TDS deposit", "7th of every month"], ["Advance tax", "15 Jun · 15 Sep · 15 Dec · 15 Mar"], ["Income tax return", "31 July, without audit"], ["Tax audit report", "30 September"]],
    handleH: "What we handle", feeNote: "Ask for the fee for your work before we start.",
    docsK: "For your income tax return", docsH: "Papers to keep ready",
    docs: ["PAN card", "Aadhaar card", "Form 16 or salary slips", "Bank statements for the year", "Last year's return", "Rent receipts and investment proofs"],
    fleetK: "Sample fares", fleetH: "Cars and fares", perKm: "per km, outstation", local: "8 hrs · 80 km in the city", perDay: "per day",
    fleet: [["Hatchback", "4 seats"], ["Sedan", "4 seats"], ["SUV / MUV", "6–7 seats"], ["Tempo Traveller", "12–17 seats"]], ac: "AC",
    tripsH: "Trips we run", opdK: "Sample timings", opdH: "Clinic timings", morning: "Morning", evening: "Evening", fee: "Consultation fee",
    treatH: "What we look after", beforeH: "Before your visit",
    before: ["Earlier reports and prescriptions", "The medicines you take now", "Your child's vaccination card", "A list of what you want to ask"],
    skillsH: "Skills", email: "Email me", linkedin: "LinkedIn", glance: "At a glance", open: "Open", howOrder: "How to order",
    projects: "Project", onRequest: "Details and code on request",
    faqH: "Questions people ask", stepsH: "Three steps, start to finish",
  },
  hi: {
    sample: "सैंपल", perKg: "प्रति किलो", menuK: "भाव प्रति किलो", menuH: "आज के काउंटर से",
    boxesK: "गिफ़्ट बॉक्स", boxesH: "त्योहार और शादी के बॉक्स", boxesP: "मिठाई, साइज़ और दिन चुनिए, बॉक्स हम पैक कर देंगे।",
    boxes: ["500 ग्राम बॉक्स", "1 किलो बॉक्स", "2 किलो बॉक्स"], gallery: "एक झलक", priceH: "सर्विस और दाम", spotK: "सबसे ज़्यादा माँग",
    calK: "भारत · इनकम टैक्स और GST", calH: "जिन तारीख़ों का हम ध्यान रखते हैं", calNote: "मासिक रिटर्न वालों की आम तारीख़ें। सरकार तारीख़ बढ़ाए तो हम आपको बताते हैं।",
    cal: [["GSTR-1", "हर महीने की 11 तारीख़"], ["GSTR-3B", "हर महीने की 20 तारीख़"], ["TDS जमा", "हर महीने की 7 तारीख़"], ["एडवांस टैक्स", "15 जून · 15 सितंबर · 15 दिसंबर · 15 मार्च"], ["इनकम टैक्स रिटर्न", "31 जुलाई, बिना ऑडिट"], ["टैक्स ऑडिट रिपोर्ट", "30 सितंबर"]],
    handleH: "हम क्या संभालते हैं", feeNote: "काम शुरू होने से पहले अपनी फ़ीस पूछ लीजिए।",
    docsK: "इनकम टैक्स रिटर्न के लिए", docsH: "ये काग़ज़ तैयार रखें",
    docs: ["पैन कार्ड", "आधार कार्ड", "फ़ॉर्म 16 या सैलरी स्लिप", "साल भर के बैंक स्टेटमेंट", "पिछले साल का रिटर्न", "किराए की रसीद और निवेश के सबूत"],
    fleetK: "सैंपल किराया", fleetH: "गाड़ियाँ और किराया", perKm: "प्रति किमी, बाहर का सफ़र", local: "शहर में 8 घंटे · 80 किमी", perDay: "प्रति दिन",
    fleet: [["हैचबैक", "4 सीट"], ["सेडान", "4 सीट"], ["SUV / MUV", "6–7 सीट"], ["टेम्पो ट्रैवलर", "12–17 सीट"]], ac: "AC",
    tripsH: "हमारी सर्विस", opdK: "सैंपल समय", opdH: "क्लिनिक का समय", morning: "सुबह", evening: "शाम", fee: "परामर्श फ़ीस",
    treatH: "हम किन चीज़ों का इलाज करते हैं", beforeH: "आने से पहले",
    before: ["पुरानी रिपोर्ट और पर्चे", "अभी जो दवाइयाँ ले रहे हैं", "बच्चे का टीकाकरण कार्ड", "जो पूछना है उसकी लिस्ट"],
    skillsH: "स्किल्स", email: "ईमेल करें", linkedin: "LinkedIn", glance: "एक नज़र में", open: "खुला", howOrder: "ऑर्डर कैसे करें",
    projects: "प्रोजेक्ट", onRequest: "पूरी जानकारी और कोड माँगने पर",
    faqH: "लोग अक्सर पूछते हैं", stepsH: "बस तीन आसान कदम",
  },
  gu: {
    sample: "સેમ્પલ", perKg: "પ્રતિ કિલો", menuK: "ભાવ પ્રતિ કિલો", menuH: "આજના કાઉન્ટર પરથી",
    boxesK: "ગિફ્ટ બોક્સ", boxesH: "તહેવાર અને લગ્ન માટે બોક્સ", boxesP: "મીઠાઈ, સાઈઝ અને દિવસ પસંદ કરો, બોક્સ અમે પેક કરી આપીશું.",
    boxes: ["500 ગ્રામ બોક્સ", "1 કિલો બોક્સ", "2 કિલો બોક્સ"], gallery: "એક ઝલક", priceH: "સેવા અને ભાવ", spotK: "સૌથી વધુ માંગ",
    calK: "ભારત · ઇન્કમ ટેક્સ અને GST", calH: "અમે ધ્યાન રાખીએ છીએ તે તારીખો", calNote: "માસિક રિટર્ન ભરનારની સામાન્ય તારીખો. સરકાર મુદત વધારે તો અમે તમને જણાવીએ છીએ.",
    cal: [["GSTR-1", "દર મહિનાની 11 તારીખ"], ["GSTR-3B", "દર મહિનાની 20 તારીખ"], ["TDS જમા", "દર મહિનાની 7 તારીખ"], ["એડવાન્સ ટેક્સ", "15 જૂન · 15 સપ્ટેમ્બર · 15 ડિસેમ્બર · 15 માર્ચ"], ["ઇન્કમ ટેક્સ રિટર્ન", "31 જુલાઈ, ઓડિટ વગર"], ["ટેક્સ ઓડિટ રિપોર્ટ", "30 સપ્ટેમ્બર"]],
    handleH: "અમે શું સંભાળીએ છીએ", feeNote: "કામ શરૂ થાય તે પહેલાં તમારી ફી પૂછી લો.",
    docsK: "ઇન્કમ ટેક્સ રિટર્ન માટે", docsH: "આ કાગળો તૈયાર રાખો",
    docs: ["પાન કાર્ડ", "આધાર કાર્ડ", "ફોર્મ 16 અથવા સેલરી સ્લિપ", "આખા વર્ષના બેંક સ્ટેટમેન્ટ", "ગયા વર્ષનું રિટર્ન", "ભાડાની રસીદ અને રોકાણના પુરાવા"],
    fleetK: "સેમ્પલ ભાડું", fleetH: "ગાડીઓ અને ભાડું", perKm: "પ્રતિ કિમી, બહારગામ", local: "શહેરમાં 8 કલાક · 80 કિમી", perDay: "પ્રતિ દિવસ",
    fleet: [["હેચબેક", "4 સીટ"], ["સેડાન", "4 સીટ"], ["SUV / MUV", "6–7 સીટ"], ["ટેમ્પો ટ્રાવેલર", "12–17 સીટ"]], ac: "AC",
    tripsH: "અમારી સેવાઓ", opdK: "સેમ્પલ સમય", opdH: "ક્લિનિકનો સમય", morning: "સવારે", evening: "સાંજે", fee: "કન્સલ્ટેશન ફી",
    treatH: "અમે શેની સારવાર કરીએ છીએ", beforeH: "આવતા પહેલાં",
    before: ["જૂના રિપોર્ટ અને પ્રિસ્ક્રિપ્શન", "હાલ લેતા હો તે દવાઓ", "બાળકનું રસીકરણ કાર્ડ", "જે પૂછવું હોય તેની યાદી"],
    skillsH: "સ્કિલ્સ", email: "ઇમેઇલ કરો", linkedin: "LinkedIn", glance: "એક નજરે", open: "ખુલ્લું", howOrder: "ઓર્ડર કેવી રીતે કરવો",
    projects: "પ્રોજેક્ટ", onRequest: "વિગત અને કોડ માંગવા પર",
    faqH: "લોકો વારંવાર પૂછે છે", stepsH: "બસ ત્રણ સરળ પગલાં",
  },
};

// ---------------------------------------------------------------------------------------------------------------------
// Trade packs: the kind of page, its type pairing and its palette. Never violet (house rule).
// ---------------------------------------------------------------------------------------------------------------------
const PACKS = {
  sweets: { kind: "place", display: "fraunces", text: "dm", pal: { bg: "#fbf5ea", ink: "#2a1a10", muted: "#6f5a48", line: "#ead9c0", card: "#fffaf2", accent: "#8f1d2c", soft: "#f4e4cc", hi: "#d98a0b" } },
  salon: { kind: "place", display: "instrument", text: "manrope", pal: { bg: "#fbf5f2", ink: "#2b1d1c", muted: "#715c58", line: "#ecdcd6", card: "#ffffff", accent: "#9e2f4e", soft: "#f4e3e1", hi: "#c98a5a" } },
  ca: { kind: "service", display: "manrope", text: "dm", pal: { bg: "#ffffff", ink: "#0e1b2c", muted: "#55617a", line: "#e1e6ef", card: "#f5f7fb", accent: "#1f4fd1", soft: "#eaf0fd", hi: "#0e9f6e" } },
  carrental: { kind: "service", display: "mona", text: "dm", pal: { bg: "#f6f5f1", ink: "#121212", muted: "#5d5b55", line: "#e2dfd6", card: "#ffffff", accent: "#f5b301", soft: "#fbeec4", hi: "#121212" } },
  clinic: { kind: "service", display: "manrope", text: "dm", pal: { bg: "#f6fbfa", ink: "#0f2a2a", muted: "#4f6766", line: "#d8e9e6", card: "#ffffff", accent: "#0d7c73", soft: "#e0f1ee", hi: "#e0703a" } },
  portfolio: { kind: "portfolio", display: "fraunces", text: "dm", pal: { bg: "#f7f6f2", ink: "#151515", muted: "#5f5d57", line: "#e3e0d8", card: "#ffffff", accent: "#1d5fe0", soft: "#e6edfc", hi: "#0f7a4f" } },
  place: { kind: "place", display: "fraunces", text: "dm" },
  service: { kind: "service", display: "bricolage", text: "dm" },
};

/** The pack for this business: what it is (business type, name, services) decides; the family is the fallback. */
export function tradeOf(c) {
  const t = String([c.card.business_type, c.card.business_name, ...(c.card.services || [])].join(" ")).toLowerCase();
  if (c.portfolio) return "portfolio";
  if (c.sweets) return "sweets";
  if (/car rental|rent a car|self.?drive|taxi|\bcabs?\b|travels|car hire|chauffeur/.test(t)) return "carrental";
  if (/chartered accountant|\bca\b|accountan|bookkeep|tax consult|\baudit|\bgst\b/.test(t)) return "ca";
  if (c.family === "health" || /clinic|doctor|physician|dentist|dental|hospital/.test(t)) return "clinic";
  if (c.family === "beauty") return "salon";
  return ["food", "retail", "beauty", "fitness", "education"].includes(c.family) ? "place" : "service";
}

// Extra stroke icons for v2 (the shared set comes from preview-page.mjs).
const J = {
  seat: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="6" r="2.5"/><path d="M5 21v-6a4 4 0 0 1 4-4h1l4 5h4"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/></svg>`,
  link: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/></svg>`,
  dl: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>`,
  doc: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6V3Z"/><path d="M14 3v5h5M9 13h7M9 17h5"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3Z"/></svg>`,
  route: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c.6 4.6 3.4 7.4 8 8-4.6.6-7.4 3.4-8 8-.6-4.6-3.4-7.4-8-8 4.6-.6 7.4-3.4 8-8Z"/></svg>`,
};

// ---------------------------------------------------------------------------------------------------------------------
// The page.
// ---------------------------------------------------------------------------------------------------------------------
/**
 * c: the context from preview-page.mjs buildCtx (card, copy, market, svc prices, photos, hours, cta ...).
 * k: the kit from preview-page.mjs (esc, T, TL, LABELS, I, fontFaces, SCRIPTS, money, nice, LEVEL, mix, lum, mapSvg, day).
 */
export function renderV2(c, k) {
  const { esc, T, TL, I } = k;
  const trade = tradeOf(c);
  const pack = PACKS[trade];
  const kind = pack.kind;
  const w = (key) => (W[TL] && W[TL][key]) ?? (TL === "en" || !W[TL] ? W.en[key] : W.en[key]);
  const own = W[TL] ? true : false; // a language this file writes (en, hi, gu)
  const lab = (key) => { const row = k.LABELS[key]; return (row && (row[TL] || row.en)) || key; };
  const pf = (key) => ((k.PF[TL] || k.PF.en)[key]);
  const IN = c.m.iso === "IN";
  const dentist = trade === "clinic" && /dentist|dental|orthodont/i.test(`${c.card.business_type} ${c.card.business_name}`);
  const dev = trade === "portfolio" && /developer|engineer|react|frontend|backend|full.?stack|programmer|software|coder|web dev/i.test(`${c.card.business_type} ${c.card.role || ""} ${(c.card.services || []).join(" ")}`);

  // Palette: the pack's own (it is chosen for the trade) on a normal page; the market / density palette for the generic
  // pages and for every premium (dark) page, so a Dubai boutique keeps its gold-on-dark look.
  // The owner's own colour wish (c.wish, preview-page.mjs colourWish) beats the pack's palette (harsh review 2026-12-05).
  const P = pack.pal && !c.pal.dark && !c.wish ? { ...pack.pal } : {
    bg: c.pal.bg, ink: c.pal.ink, muted: c.pal.muted, line: c.pal.line, card: c.pal.card, accent: c.pal.accent, soft: c.pal.soft, hi: c.pal.accent,
  };
  const dark = !!c.pal.dark && (!pack.pal || !!c.wish);
  // Their own style asked for "maximal" (owner 2026-12-03): a warm, colourful ground and the state's motif band.
  if (c.maximal && pack.pal) Object.assign(P, { bg: k.mix("#fff6e8", P.accent, 0.07), card: "#ffffff", soft: k.mix("#fff6e8", P.accent, 0.18), line: k.mix("#ead9bd", P.accent, 0.18) });
  const motif = c.motif ? `<div class="motif" aria-hidden="true" style="height:14px;${c.motif}"></div>` : "";
  P.onAccent = k.lum(P.accent) > 0.36 ? "#111111" : "#ffffff";
  P.accentText = dark ? P.accent : k.lum(P.accent) > 0.2 ? k.mix(P.accent, "#000000", 0.5) : P.accent;
  const display = c.density === "premium" && kind !== "service" ? "fraunces" : pack.display;
  const fonts = [display, display === "fraunces" ? "fraunces-i" : display === "instrument" ? "instrument-i" : null, pack.text].filter(Boolean);
  const FAM = { fraunces: '"Fraunces"', instrument: '"Instrument Serif"', manrope: '"Manrope"', bricolage: '"Bricolage Grotesque"', mona: '"Mona Sans"', dm: '"DM Sans"' };
  const fd = `${FAM[display]},${k.SCRIPTS}`;
  const ft = `${FAM[pack.text]},${k.SCRIPTS}`;

  // ----- facts the page states (all from the card, the market or the sample tables) -----
  const pics = c.pics || [];
  const hero = kind === "portfolio" || trade === "ca" ? null : pics[0] || null;
  const rest = hero ? pics.slice(1) : pics.slice(0);
  // The photograph that shows a given service (bridal makeup -> the mehndi hands, not a wash basin), else null.
  const photoOf = (text, from = rest) => {
    const want = k.tagsIn(text);
    let best = null, score = 0;
    for (const p of from) { const n = (p.tags || []).filter((t) => want.has(t) && t !== "salon" && t !== "india").length; if (n > score) { best = p; score = n; } }
    return best;
  };
  const hours = IN && trade === "clinic" ? [[k.day("Mon – Sat"), "10:00–13:00 · 17:00–21:00"], [k.day("Sunday"), "10:00–13:00"]]
    : IN && trade === "ca" ? [[k.day("Mon – Sat"), "10:00–19:00"]]
      : IN && trade === "carrental" ? [[k.day("Every day"), "6:00–23:00"]] : c.hours;
  const where = c.place;
  const svc = c.svc.map((s) => ({ ...s, price: trade === "ca" || (trade === "clinic" && !dentist) || kind === "portfolio" ? "" : s.price }));
  const ctaHref = "#contact";
  const primaryBtn = (cls = "") => `<a class="btn btn-primary ${cls}" href="${ctaHref}">${kind === "portfolio" ? J.mail : c.cta.icon}<span>${esc(kind === "portfolio" ? (c.copy.cta || w("email")) : c.cta.label)}</span></a>`;
  const secondBtn = (cls = "") => kind === "portfolio"
    ? `<a class="btn btn-ghost ${cls}" href="#contact">${J.dl}<span>${esc(pf("cv"))}</span></a>`
    : `<a class="btn btn-ghost ${cls}" href="#contact">${c.ctaKind === "call" ? I.chat : I.phone}<span>${esc(c.cta.second)}</span></a>`;
  const chip = `<span class="sample">${esc(T.samplePhoto)}</span>`;
  const used = new Set();
  const fig = (p, cls = "", attrs = "") => (p && used.add(p.id) ? `<figure class="ph ${cls}" ${attrs}><img src="${p.src}" alt="" style="object-position:${p.focus}">${chip}</figure>` : "");
  const kicker = (s) => `<p class="kicker">${esc(s)}</p>`;
  const head = (kick, h2, lead = "") => `<div class="sec-head">${kick ? kicker(kick) : ""}<h2 class="h2">${esc(h2)}</h2>${lead ? `<p class="lead">${esc(lead)}</p>` : ""}</div>`;
  const noteP = (s) => `<p class="note">${esc(s)}</p>`;

  // ----- header -----
  const offerLabel = trade === "carrental" ? w("fleetH") : kind === "portfolio" ? pf("work")
    : TL === "en" && (c.family === "food" || c.family === "retail") ? k.LABELS.services[c.family] : lab("services");
  const header = `<header class="top"><div class="wrap top-in">
    <a class="brand" href="#top"><span class="mark">${esc(c.initial)}</span><span class="bname">${esc(c.name)}</span></a>
    <nav class="nav"><a href="#offer">${esc(offerLabel)}</a>${kind !== "portfolio" ? `<a href="#visit">${esc(lab("visit"))}</a>` : `<a href="#about">${esc(pf("about"))}</a>`}<a href="#faq">${esc(kind === "portfolio" ? pf("reach") : lab("faq"))}</a></nav>
    <div class="top-cta">${primaryBtn("btn-sm")}</div>
    <a class="icon-btn" href="#contact" aria-label="${esc(kind === "portfolio" ? w("email") : c.cta.second)}">${kind === "portfolio" ? J.mail : I.phone}</a>
  </div></header>`;

  // ----- hero -----
  const facts = [[I.clock, hours[0] ? `${hours[0][0]} · ${hours[0][1]}` : ""], [c.cta.icon, c.cta.short]].filter(([, s]) => s);
  const factList = `<ul class="facts" data-in style="--d:.62">${facts.map(([ic, s]) => `<li>${ic}<span>${esc(s)}</span></li>`).join("")}</ul>`;
  const heroCopy = `<div class="hero-copy">
      ${kind === "portfolio" ? `<p class="eyebrow" data-in style="--d:.05">${esc(c.card.role || c.card.business_type || "")}</p>` : `<p class="eyebrow" data-in style="--d:.05">${I.pin}<span>${esc(where)}</span></p>`}
      <h1 class="display" data-in style="--d:.15">${esc(c.copy.headline || c.name)}</h1>
      ${c.copy.local_line ? `<p class="local" data-in style="--d:.3">${esc(c.copy.local_line)}</p>` : ""}
      ${c.copy.sub ? `<p class="sub" data-in style="--d:.4">${esc(c.copy.sub)}</p>` : ""}
      <div class="ctas" data-in style="--d:.5">${primaryBtn()}${secondBtn()}</div>
      ${kind === "portfolio" ? "" : factList}
    </div>`;
  let heroCard = "";
  if (trade === "ca" && IN) {
    heroCard = `<div class="hero-card cal" data-in style="--d:.35">
      <div class="cal-top">${I.cal}<div><b>${esc(w("calH"))}</b><span>${esc(w("calK"))}</span></div></div>
      <ol>${w("cal").map(([f, d]) => `<li><b>${esc(f)}</b><span>${esc(d)}</span></li>`).join("")}</ol>
      <p>${esc(w("calNote"))}</p></div>`;
  } else if (kind === "portfolio") {
    const skills = (c.card.services || []).slice(0, 4);
    heroCard = dev
      ? `<div class="hero-card code" data-in style="--d:.35" aria-hidden="true"><div class="code-bar"><i></i><i></i><i></i><span>portfolio.tsx</span></div>
        <pre><span class="k">export const</span> <span class="v">${esc(String(c.name).split(/\s+/)[0].toLowerCase() || "me")}</span> = {
  role: <span class="s">"${esc(String(c.card.business_type || "").replace(/\s*\(.*\)/, ""))}"</span>,
  city: <span class="s">"${esc(c.city || c.card.city || "")}"</span>,
  skills: [${skills.map((s) => `<span class="s">"${esc(s)}"</span>`).join(", ")}],
  open: <span class="k">true</span>,
};</pre></div>`
      : `<div class="hero-card glance" data-in style="--d:.35"><b>${esc(w("skillsH"))}</b><ul class="chips">${(c.card.services || []).slice(0, 6).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div>`;
  } else if (!hero) {
    heroCard = `<div class="hero-card glance" data-in style="--d:.35"><b>${esc(w("glance"))}</b>
      <dl>${hours.map(([d, t]) => `<div><dt>${esc(d)}</dt><dd>${esc(t)}</dd></div>`).join("")}<div><dt>${esc(k.T.table?.payment || "Payment")}</dt><dd>${esc(c.pay.join(" · "))}</dd></div></dl>
      <a class="btn btn-primary" href="${ctaHref}">${c.cta.icon}<span>${esc(c.cta.label)}</span></a></div>`;
  }
  const heroHtml = hero
    ? `<section class="hero hero-photo" id="top"><div class="wrap hero-grid">${heroCopy}${fig(hero, "hero-media", 'data-in="settle"')}</div></section>`
    : `<section class="hero hero-type ${kind === "portfolio" ? "hero-pf" : ""}" id="top"><div class="wrap hero-grid">${heroCopy}${heroCard}</div></section>`;

  // ----- sections -----
  const S = [];
  const priceRows = (list, unit = "") => `<ol class="menu">${list.map((s) => `<li><div><h3>${esc(s.title)}</h3>${s.line ? `<p>${esc(s.line)}</p>` : ""}</div>${s.price ? `<b class="price">${esc(s.price)}${unit}</b>` : ""}</li>`).join("")}</ol>`;
  const sideFig = (p) => (p ? fig(p, "side-media") : "");

  if (trade === "sweets") {
    const svcNoUnit = svc.map((s) => ({ ...s, price: s.price.replace(/\s*\/\s*kg$/, "") }));
    S.push(`<section class="sec" id="offer"><div class="wrap split">${sideFig(rest[0])}<div>${head(w("menuK"), w("menuH"))}${priceRows(svcNoUnit, ` <small>/ ${esc(w("perKg").replace(/^per /, ""))}</small>`)}${noteP(T.samplePrices)}</div></div></section>`);
    const lvl = k.LEVEL[c.m.cur] ?? 1;
    const perKg = 70 * lvl;
    const sizes = [0.5, 1, 2].map((x, i) => ({ t: w("boxes")[i], p: k.money(k.nice(perKg * x, c.m.cur), c.m) }));
    S.push(`<section class="sec band" id="boxes"><div class="wrap split rev">${sideFig(rest[1] || rest[0])}<div>${head(w("boxesK"), w("boxesH"), w("boxesP"))}
      <ul class="tiles3">${sizes.map((s) => `<li><span>${esc(s.t)}</span><b>${esc(s.p)}</b></li>`).join("")}</ul>${primaryBtn()}${noteP(T.samplePrices)}</div></div></section>`);
  } else if (trade === "carrental") {
    const inr = c.m.cur === "INR";
    const lvl = k.LEVEL[c.m.cur] ?? 1;
    const perKm = [11, 13, 17, 24];
    const local = [1999, 2299, 2999, 4499];
    const perDay = [45, 55, 75, 120];
    const cards = w("fleet").map(([name, seats], i) => `<li><div class="fl-top"><h3>${esc(name)}</h3><span class="seats">${J.seat}${esc(seats)} · ${esc(w("ac"))}</span></div>
      ${inr ? `<p class="fare"><b>${esc(k.money(perKm[i], c.m))}</b> <span>${esc(w("perKm"))}</span></p><p class="pkg"><span>${esc(w("local"))}</span><b>${esc(k.money(local[i], c.m))}</b></p>`
        : `<p class="fare"><b>${esc(k.money(k.nice(perDay[i] * lvl, c.m.cur), c.m))}</b> <span>${esc(w("perDay"))}</span></p>`}</li>`).join("");
    S.push(`<section class="sec" id="trips"><div class="wrap">${head(lab("services"), w("tripsH"))}<ul class="cards4">${svc.map((s, i) => `<li><span class="ic">${[J.route, I.cal, I.pin, J.route][i % 4]}</span><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p></li>`).join("")}</ul></div></section>`);
    S.push(`<section class="sec band" id="offer"><div class="wrap">${head(w("fleetK"), w("fleetH"))}${rest[0] ? fig(rest[0], "wide-media") : ""}<ul class="fleet">${cards}</ul>${noteP(T.samplePrices)}</div></section>`);
  } else if (trade === "ca") {
    S.push(`<section class="sec" id="offer"><div class="wrap">${head(lab("services"), own ? w("handleH") : T.whatWeDo)}<ul class="cards4">${svc.map((s) => `<li><span class="ic">${J.doc}</span><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p></li>`).join("")}</ul>${noteP(w("feeNote"))}</div></section>`);
    if (IN) S.push(`<section class="sec band" id="docs"><div class="wrap split">${sideFig(rest.find((p) => /accounts-2/.test(p.id)) || rest[0])}<div>${head(w("docsK"), w("docsH"))}<ul class="checks">${w("docs").map((d) => `<li>${I.check}<span>${esc(d)}</span></li>`).join("")}</ul>${primaryBtn()}</div></div></section>`);
  } else if (trade === "clinic") {
    const lvl = k.LEVEL[c.m.cur] ?? 1;
    const fee = k.money(k.nice(40 * lvl, c.m.cur), c.m);
    const opd = IN
      ? `<div class="opd"><div class="opd-row opd-h"><span></span><b>${esc(w("morning"))}</b><b>${esc(w("evening"))}</b></div>
          <div class="opd-row"><span>${esc(k.day("Mon – Sat"))}</span><b>10:00–13:00</b><b>17:00–21:00</b></div>
          <div class="opd-row"><span>${esc(k.day("Sunday"))}</span><b>10:00–13:00</b><b>—</b></div>
          ${dentist ? "" : `<div class="opd-fee"><span>${esc(w("fee"))}</span><b>${esc(fee)}</b></div>`}</div>`
      : `<div class="opd">${hours.map(([d, t]) => `<div class="opd-row two"><span>${esc(d)}</span><b>${esc(t)}</b></div>`).join("")}</div>`;
    S.push(`<section class="sec" id="offer"><div class="wrap">${head(lab("services"), own ? w("treatH") : T.whatWeDo)}<ul class="cards4">${svc.map((s) => `<li><span class="ic">${J.cross}</span><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p>${s.price ? `<b class="price">${esc(s.price)}</b>` : ""}</li>`).join("")}</ul>${dentist ? noteP(T.samplePrices) : ""}</div></section>`);
    S.push(`<section class="sec band" id="timings"><div class="wrap split">${sideFig(rest[0])}<div>${head(w("opdK"), w("opdH"))}${opd}<h3 class="h3">${esc(w("beforeH"))}</h3><ul class="checks">${w("before").slice(0, dentist ? 2 : 4).map((d) => `<li>${I.check}<span>${esc(d)}</span></li>`).join("")}</ul></div></div></section>`);
  } else if (kind === "portfolio") {
    S.push(`<section class="sec" id="offer"><div class="wrap">${head(pf("work"), pf("workH"))}<ol class="projects">${svc.map((s, i) => `<li><span class="pn">${String(i + 1).padStart(2, "0")}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p></div></li>`).join("")}</ol>${noteP(w("onRequest"))}
      <h3 class="h3">${esc(w("skillsH"))}</h3><ul class="chips">${(c.card.services || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul></div></section>`);
  } else {
    // Generic place / service: the price list beside a photograph, the extras on a dense page, then a spotlight.
    const list = svc;
    const top = [...list].sort((a, b) => (b.raw || 0) - (a.raw || 0))[0];
    // Only a photograph of that very thing (lab 2026-12-05: "Tsukemen" beside a sushi photo, "bridal makeup" beside a
    // wash basin); no match -> no spotlight, the photographs go to the gallery instead.
    const spotPic = top ? photoOf(`${top.title} ${top.line}`) : null;
    const listPic = rest.find((p) => p !== spotPic) || null;
    // The extras table is written in English (Japanese for a Japanese food page): never on a Hindi / Gujarati page.
    const extrasOk = TL === "en" || (TL === "ja" && c.family === "food" && c.m.iso === "JP");
    const extra = c.density === "dense" && extrasOk && c.extras?.length ? `<h3 class="h3">${esc(lab("pick"))}</h3>${priceRows(c.extras.map((x) => ({ title: x.title, line: "", price: x.price })))}` : "";
    const title = c.family === "food" ? T.whatWeServe : c.family === "retail" ? T.whatYoullFind : T.whatWeDo;
    S.push(`<section class="sec" id="offer"><div class="wrap ${listPic ? "split" : ""}">${sideFig(listPic)}<div>${head(lab("services"), trade === "salon" && own ? w("priceH") : title)}${priceRows(list)}${extra}${list.some((s) => s.price) ? noteP(T.samplePrices) : ""}</div></div></section>`);
    if (top && spotPic && spotPic !== listPic) {
      S.push(`<section class="sec band spot" id="spotlight"><div class="wrap split rev">${fig(spotPic, "side-media")}<div>${kicker(own ? w("spotK") : lab("pick"))}<h2 class="h2">${esc(top.title)}</h2><p class="lead">${esc(top.line || "")}</p>${top.price ? `<p class="big-price">${esc(top.price)}</p>` : ""}${primaryBtn()}</div></div></section>`);
    }
  }

  // Gallery: up to three photographs not used above (a place sells itself in pictures).
  const unused = pics.filter((p) => !used.has(p.id));
  if (kind === "place" && unused.length >= 2) {
    const g = unused.slice(0, 3);
    S.push(`<section class="sec" id="gallery"><div class="wrap">${head("", own ? w("gallery") : T.comeSee)}<div class="mosaic m${g.length}">${g.map((p) => fig(p)).join("")}</div></div></section>`);
  }

  // Why + about (one section: a statement and three reasons).
  if (c.copy.about || c.why.length) {
    S.push(`<section class="sec" id="about"><div class="wrap split2"><div>${kicker(kind === "portfolio" ? pf("about") : lab("about"))}<p class="statement">${esc(c.copy.about || "")}</p></div>
      <div>${kicker(kind === "portfolio" ? pf("why") : lab("why"))}<ul class="why">${c.why.map((x) => `<li><span class="tick">${I.check}</span><span>${esc(x)}</span></li>`).join("")}</ul></div></div></section>`);
  }
  // Steps.
  if (c.steps.length === 3) {
    S.push(`<section class="sec band" id="steps"><div class="wrap">${head(lab("steps"), trade === "sweets" && own ? w("howOrder") : (trade === "salon" || trade === "clinic" || !own) ? T.threeSteps : w("stepsH"))}<ol class="steps">${c.steps.map((s, i) => `<li><span class="n">${i + 1}</span><p>${esc(s)}</p></li>`).join("")}</ol></div></section>`);
  }
  // FAQ.
  if (c.faq.length && !(kind === "portfolio" && !(c.copy.faq || []).length)) {
    S.push(`<section class="sec" id="faq"><div class="wrap split2"><div>${head(lab("faq"), own ? w("faqH") : lab("faq"))}</div><dl class="faq">${c.faq.map(([q, a]) => `<div><dt>${esc(q)}</dt><dd>${esc(a)}</dd></div>`).join("")}</dl></div></section>`);
  }
  // Visit / contact.
  if (kind === "portfolio") {
    const links = [[J.mail, w("email")], [J.link, w("linkedin")], [J.dl, pf("cv")]];
    S.push(`<section class="sec close" id="contact"><div class="wrap">${kicker(pf("reach"))}<h2 class="h2 xl">${esc(pf("reachH"))}</h2><div class="ctas">${links.map(([ic, s], i) => `<a class="btn ${i ? "btn-ghost" : "btn-primary"}" href="#contact">${ic}<span>${esc(s)}</span></a>`).join("")}</div>${noteP(pf("sample"))}</div></section>`);
  } else {
    const map = `<div class="mapbox">${k.mapSvg(c, { h: 260, dark })}<div class="pin"><b>${esc(c.name)}</b><i></i></div></div>`;
    S.push(`<section class="sec visit" id="visit"><div class="wrap split2"><div>${map}</div><div id="contact">${kicker(lab("visit"))}<h2 class="h2">${esc(T.findUsIn ? T.findUsIn(where) : where)}</h2>
      <p class="addr">${I.pin}<span>${esc(where)}</span></p>
      <dl class="hours">${hours.map(([d, t]) => `<div><dt>${esc(d)}</dt><dd>${esc(t)}</dd></div>`).join("")}</dl>
      <ul class="pay">${c.pay.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="ctas">${primaryBtn()}${secondBtn()}</div>${noteP(T.sampleHoursPay)}</div></div></section>`);
  }

  // Footer: name, place, the preview line, the sample line and the photo credits (one line, licences need it).
  const credits = pics.filter((p) => p.author).map((p) => `${p.author} (${p.licence})`);
  const footer = `<footer class="foot"><div class="wrap foot-in"><div><b>${esc(c.name)}</b>${where ? `<span>${esc(where)}</span>` : ""}</div>
    <p>${esc((T.ribbon || k.T.ribbon)(c.name))} · ${esc(T.footer)}</p>${credits.length ? `<p class="credits">Photos: ${esc([...new Set(credits)].join(", "))}, via Wikimedia Commons</p>` : ""}</div></footer>`;

  // The phone action bar.
  const bar = kind === "portfolio"
    ? `<span class="ab2">${J.link}<b>LinkedIn</b></span><span class="ab2">${J.dl}<b>CV</b></span><span class="ab1">${J.mail}<b>${esc(w("email"))}</b></span>`
    : `<span class="ab2">${c.ctaKind === "call" ? I.chat : I.phone}<b>${esc(c.cta.second)}</b></span><span class="ab2">${I.pin}<b>${esc(T.directions)}</b></span><span class="ab1">${c.cta.icon}<b>${esc(c.cta.short)}</b></span>`;
  const waGreen = c.ctaKind === "whatsapp" && !dark;
  const actbar = `<div data-actbar class="actbar">${bar}</div>`;

  const css = cssFor({ P, dark, fd, ft, display, waGreen, k, trade });
  const ribbon = `<div class="ribbon">${esc((T.ribbon || k.T.ribbon)(c.name))}</div>`;
  return `<!doctype html><html lang="${TL}" data-trade="${trade}" data-kind="${kind}" data-density="${c.density}" data-family="${c.family}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(c.name)}</title><style>${k.fontFaces(fonts)}${css}</style></head><body>${ribbon}${motif}${header}${heroHtml}${S.join("")}${motif}${footer}${actbar}</body></html>`;
}

// ---------------------------------------------------------------------------------------------------------------------
// CSS: one system (8 px grid, one radius scale, one button pair), mobile first, the desktop layout from 900 px.
// ---------------------------------------------------------------------------------------------------------------------
function cssFor({ P, dark, fd, ft, display, waGreen, k, trade }) {
  const serif = display === "fraunces" || display === "instrument";
  const wide = display === "mona";
  const h1w = display === "instrument" ? 400 : serif ? 600 : wide ? 800 : 800;
  const soft2 = k.mix(P.bg, P.ink, dark ? 0.1 : 0.035);
  return `
  :root{--bg:${P.bg};--ink:${P.ink};--muted:${P.muted};--line:${P.line};--card:${P.card};--accent:${P.accent};--on:${P.onAccent};--at:${P.accentText};--soft:${P.soft};--soft2:${soft2};--hi:${P.hi};--fd:${fd};--ft:${ft};--r:16px}
  *{box-sizing:border-box;margin:0;padding:0}
  html{background:var(--bg);-webkit-text-size-adjust:100%}
  body{background:var(--bg);color:var(--ink);font:400 16px/1.55 var(--ft);-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;padding-bottom:76px}
  img{display:block;max-width:100%}
  a{color:inherit;text-decoration:none}
  ul,ol{list-style:none}
  .wrap{width:100%;max-width:1200px;margin:0 auto;padding:0 22px}
  .ribbon{background:${dark ? P.accent : P.ink};color:${dark ? P.onAccent : P.bg};font:600 11.5px/1 var(--ft);letter-spacing:.01em;text-align:center;padding:8px 14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  /* header */
  .top{position:relative;z-index:4;background:var(--bg);border-bottom:1px solid var(--line)}
  .top-in{display:flex;align-items:center;gap:14px;height:64px}
  .brand{display:flex;align-items:center;gap:10px;min-width:0;flex:1}
  .mark{flex:none;display:grid;place-items:center;width:38px;height:38px;border-radius:11px;background:var(--accent);color:var(--on);font:700 19px/1 var(--fd)}
  .bname{font:${serif ? 600 : 700} ${wide ? "15px" : "17px"}/1.15 var(--fd);${wide ? "font-stretch:112%;" : ""}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;letter-spacing:-.01em}
  .nav,.top-cta{display:none}
  .icon-btn{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:12px;border:1px solid var(--line);background:var(--card)}
  /* buttons: one pair */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:9px;min-height:52px;padding:0 22px;border-radius:14px;font:700 16px/1.15 var(--ft);text-align:center;transition:transform .15s ease,background .15s ease;white-space:nowrap}
  .btn svg{flex:none}
  .btn-primary{background:${waGreen ? "#1c9d52" : "var(--accent)"};color:${waGreen ? "#fff" : "var(--on)"}}
  .btn-ghost{background:var(--card);color:var(--ink);border:1.5px solid var(--line)}
  .btn:hover{transform:translateY(-2px)} .btn:active{transform:translateY(0) scale(.98)}
  .btn-sm{min-height:44px;padding:0 16px;font-size:14.5px}
  /* hero */
  .hero{position:relative}
  .hero-grid{display:flex;flex-direction:column;gap:28px}
  .hero-photo .hero-media{order:-1;height:340px;margin:0 -22px;border-radius:0}
  .hero-copy{padding:6px 0 8px}
  .hero-type .hero-grid{padding-top:40px;padding-bottom:48px}
  .eyebrow{display:inline-flex;align-items:center;gap:7px;font:600 14px/1.3 var(--ft);color:var(--at);margin-bottom:14px}
  .display{font:${h1w} ${wide ? "33px" : serif ? "40px" : "37px"}/1.06 var(--fd);${wide ? "font-stretch:118%;" : ""}letter-spacing:${serif ? "-.015em" : "-.025em"};text-wrap:balance}
  .local{margin-top:14px;font:${serif ? "italic 500" : "600"} 19px/1.35 var(--fd);color:var(--at)}
  .sub{margin-top:12px;font-size:17px;color:var(--muted);max-width:34em}
  .ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:24px}
  .ctas .btn{flex:1 1 auto}
  .facts{display:flex;flex-direction:column;gap:8px;margin-top:22px;padding-top:18px;border-top:1px solid var(--line)}
  .facts li{display:flex;align-items:center;gap:10px;font-size:15px;color:var(--muted)}
  .facts svg{color:var(--at);flex:none}
  .hero-card{background:var(--card);border:1px solid var(--line);border-radius:20px;padding:22px;box-shadow:0 18px 40px -24px ${dark ? "#000" : k.mix(P.ink, P.bg, 0.4)}}
  .cal-top{display:flex;gap:12px;align-items:flex-start;padding-bottom:14px;border-bottom:1px solid var(--line);color:var(--at)}
  .cal-top b{display:block;color:var(--ink);font:700 18px/1.25 var(--fd)} .cal-top span{font-size:13px;color:var(--muted)}
  .cal ol li{display:flex;justify-content:space-between;gap:14px;padding:11px 0;border-bottom:1px dashed var(--line);font-size:14.5px}
  .cal ol li b{font-weight:700} .cal ol li span{color:var(--muted);text-align:right}
  .cal p{margin-top:12px;font-size:12.5px;color:var(--muted)}
  .glance b{display:block;font:700 18px/1.2 var(--fd);margin-bottom:12px}
  .glance dl div{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--line);font-size:15px}
  .glance dt{color:var(--muted)} .glance dd{font-weight:600;text-align:right}
  .glance .btn{width:100%;margin-top:16px}
  .code{background:#14161b;border-color:#14161b;color:#e7e9ee;padding:0;overflow:hidden}
  .code-bar{display:flex;align-items:center;gap:7px;padding:12px 16px;background:#1d2027;font:600 12px/1 ui-monospace,Consolas,monospace;color:#9aa0ab}
  .code-bar i{width:10px;height:10px;border-radius:50%;background:#ff5f57}.code-bar i+i{background:#febc2e}.code-bar i+i+i{background:#28c840}.code-bar span{margin-left:8px}
  .code pre{padding:18px;font:500 13px/1.7 ui-monospace,"Cascadia Code",Consolas,monospace;white-space:pre-wrap;word-break:break-word}
  .code .k{color:#7cb7ff}.code .v{color:#ffd479}.code .s{color:#9fe0a5}
  /* photographs */
  .ph{position:relative;overflow:hidden;background:var(--soft);border-radius:var(--r)}
  .ph img{width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
  .ph:hover img{transform:scale(1.03)}
  .sample{position:absolute;right:10px;bottom:10px;font:600 10.5px/1 var(--ft);letter-spacing:.02em;color:#fff;background:#00000059;backdrop-filter:blur(6px);padding:6px 9px;border-radius:999px}
  .side-media{height:300px}
  .wide-media{height:230px;margin-bottom:18px}
  /* sections */
  .sec{padding:64px 0}
  .band{background:var(--soft2)}
  .sec-head{margin-bottom:26px}
  .kicker{font:700 12.5px/1.2 var(--ft);letter-spacing:.12em;text-transform:uppercase;color:var(--at);margin-bottom:12px}
  .h2{font:${serif ? (display === "instrument" ? 400 : 600) : 800} ${wide ? "28px" : serif ? "34px" : "31px"}/1.1 var(--fd);${wide ? "font-stretch:115%;" : ""}letter-spacing:${serif ? "-.01em" : "-.02em"};text-wrap:balance}
  .h2.xl{font-size:44px}
  .h3{font:700 19px/1.3 var(--fd);margin:30px 0 14px}
  .lead{margin-top:12px;font-size:17px;color:var(--muted)}
  .note{margin-top:16px;font-size:13px;color:var(--muted)}
  .split{display:flex;flex-direction:column;gap:28px}
  .split2{display:flex;flex-direction:column;gap:36px}
  /* price list */
  .menu li{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:16px 0;border-bottom:1px solid var(--line)}
  .menu li:first-child{border-top:1px solid var(--line)}
  .menu h3{font:700 18px/1.3 var(--fd)} .menu p{font-size:15px;color:var(--muted);margin-top:3px}
  .price{flex:none;font:700 18px/1 var(--ft);color:var(--ink)} .price small{font-size:13px;color:var(--muted);font-weight:600}
  .big-price{margin:18px 0 22px;font:800 30px/1 var(--ft)}
  .tiles3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:4px 0 22px}
  .tiles3 li{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 12px;display:flex;flex-direction:column;gap:8px}
  .tiles3 span{font-size:13.5px;color:var(--muted);line-height:1.3} .tiles3 b{font:800 19px/1 var(--ft)}
  /* cards */
  .cards4{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .cards4 li{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:18px 16px;display:flex;flex-direction:column;gap:6px;transition:transform .2s ease}
  .cards4 li:hover{transform:translateY(-2px)}
  .cards4 .ic{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;background:var(--soft);color:var(--at);margin-bottom:6px}
  .cards4 h3{font:700 16.5px/1.3 var(--fd)} .cards4 p{font-size:14px;color:var(--muted);line-height:1.45}
  .cards4 .price{margin-top:auto;padding-top:8px;font-size:16px}
  .fleet{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .fleet li{background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:16px 14px;display:flex;flex-direction:column;gap:10px}
  .fl-top h3{font:800 17px/1.2 var(--fd);${wide ? "font-stretch:110%;" : ""}}
  .seats{display:flex;align-items:center;gap:6px;margin-top:6px;font-size:13px;color:var(--muted)}
  .fare b{font:800 24px/1 var(--ft)} .fare span{display:block;margin-top:4px;font-size:12.5px;color:var(--muted)}
  .pkg{padding-top:10px;border-top:1px dashed var(--line);font-size:12.5px;color:var(--muted);display:flex;flex-direction:column;gap:3px} .pkg b{color:var(--ink);font-size:16px}
  .checks{display:grid;grid-template-columns:1fr;gap:10px;margin-bottom:24px}
  .checks li{display:flex;align-items:center;gap:12px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:13px 14px;font-size:15.5px;font-weight:500}
  .checks svg{flex:none;color:var(--on);background:var(--accent);border-radius:50%;padding:3px;width:22px;height:22px}
  .opd{background:var(--card);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
  .opd-row{display:grid;grid-template-columns:1.1fr 1fr 1fr;gap:8px;padding:14px 16px;border-bottom:1px solid var(--line);font-size:15px}
  .opd-row.two{grid-template-columns:1fr 1fr}
  .opd-row span{color:var(--muted)} .opd-h b{font-size:12.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--at)}
  .opd-fee{display:flex;justify-content:space-between;padding:14px 16px;background:var(--soft);font-size:15px} .opd-fee b{font-size:18px}
  .projects li{display:grid;grid-template-columns:44px 1fr;gap:6px 12px;padding:20px 0;border-bottom:1px solid var(--line)}
  .projects li:first-child{border-top:1px solid var(--line)}
  .pn{font:600 15px/1.6 var(--fd);color:var(--at)} .projects h3{font:600 21px/1.25 var(--fd)} .projects p{color:var(--muted);font-size:15.5px;margin-top:4px}
  .pmore{grid-column:2;font-size:13px;color:var(--at);font-weight:600}
  .chips{display:flex;flex-wrap:wrap;gap:8px} .chips li{padding:9px 14px;border-radius:999px;background:var(--soft);color:var(--at);font-weight:600;font-size:14px}
  /* gallery */
  .mosaic{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .mosaic .ph{height:170px} .mosaic.m3 .ph:first-child{grid-column:1 / -1;height:240px}
  /* about / why */
  .statement{font:${serif ? "500" : "600"} 23px/1.4 var(--fd);letter-spacing:-.005em}
  .why li{display:flex;align-items:center;gap:14px;padding:15px 0;border-bottom:1px solid var(--line);font-size:17px;font-weight:500}
  .tick{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--soft);color:var(--at)}
  /* steps */
  .steps{display:grid;gap:12px}
  .steps li{display:flex;align-items:center;gap:16px;background:var(--card);border:1px solid var(--line);border-radius:var(--r);padding:18px}
  .steps .n{flex:none;display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:var(--accent);color:var(--on);font:800 17px/1 var(--ft)}
  .steps p{font-size:16.5px;font-weight:600}
  /* faq */
  .faq div{padding:18px 0;border-bottom:1px solid var(--line)} .faq div:first-child{border-top:1px solid var(--line)}
  .faq dt{font:700 17px/1.35 var(--fd)} .faq dd{margin-top:6px;color:var(--muted);font-size:15.5px}
  /* visit */
  .mapbox{position:relative;border-radius:var(--r);overflow:hidden;border:1px solid var(--line)} .map{display:block}
  .pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center}
  .pin b{background:var(--accent);color:var(--on);font:700 13px/1 var(--ft);padding:9px 12px;border-radius:10px;white-space:nowrap;box-shadow:0 8px 22px #0000003a;max-width:280px;overflow:hidden;text-overflow:ellipsis}
  .pin i{width:0;height:0;border:7px solid transparent;border-top-color:var(--accent);border-bottom:0}
  .addr{display:flex;align-items:center;gap:8px;margin:16px 0 8px;font-weight:600}
  .hours div{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid var(--line);font-size:15.5px} .hours dt{color:var(--muted)} .hours dd{font-weight:600;text-align:right}
  .pay{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px} .pay li{padding:7px 12px;border:1px solid var(--line);border-radius:999px;font-size:13.5px;font-weight:600;background:var(--card)}
  .close{padding:80px 0;background:var(--soft2)}
  /* footer */
  .foot{padding:36px 0 40px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
  .foot-in{display:flex;flex-direction:column;gap:8px} .foot b{color:var(--ink);font:700 16px/1.3 var(--fd);margin-right:10px} .credits{font-size:11.5px}
  /* the phone action bar */
  .actbar{position:fixed;left:0;right:0;bottom:0;z-index:20;display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:8px;padding:10px 12px 14px;background:${k.mix(P.bg, dark ? "#000000" : "#ffffff", 0.2)}f2;backdrop-filter:blur(10px);border-top:1px solid var(--line)}
  .actbar span{display:flex;align-items:center;justify-content:center;gap:7px;height:48px;border-radius:13px;font:700 14px/1 var(--ft);white-space:nowrap;overflow:hidden}
  .actbar .ab1{background:${waGreen ? "#1c9d52" : "var(--accent)"};color:${waGreen ? "#fff" : "var(--on)"}}
  .actbar .ab2{background:var(--card);color:var(--ink);border:1px solid var(--line);font-weight:600;font-size:13px}
  /* entrance (the worker steps these for the video and finishes them for the stills) */
  @keyframes rise{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}
  @keyframes settle{from{transform:scale(1.1);opacity:.4}to{transform:scale(1);opacity:1}}
  [data-in]{animation:rise .9s cubic-bezier(.2,.75,.2,1) both;animation-delay:calc(var(--d,0) * 1s)}
  [data-in="settle"]{animation:settle 1.8s cubic-bezier(.2,.7,.2,1) both}
  @media (prefers-reduced-motion:reduce){[data-in]{animation:none}.btn,.ph img,.cards4 li{transition:none}}
  /* scripts: Devanagari / Gujarati need room for vowel signs and no letter-spacing; Japanese breaks by phrase */
  :lang(hi) *,:lang(gu) *{letter-spacing:0!important}
  :lang(hi) .display,:lang(gu) .display,:lang(hi) .h2,:lang(gu) .h2{line-height:1.3}
  :lang(hi) .local,:lang(gu) .local{font-style:normal}
  :lang(hi) .kicker,:lang(gu) .kicker{text-transform:none;font-size:14px}
  :lang(ja) .display,:lang(ja) .h2,:lang(ja) p{word-break:auto-phrase;line-break:strict}
  /* desktop */
  @media (min-width:900px){
    body{padding-bottom:0;font-size:17px}
    .wrap{padding:0 48px}
    .actbar,.icon-btn{display:none}
    .top-in{height:78px;gap:28px}
    .nav{display:flex;gap:28px;font-weight:600;font-size:15.5px;color:var(--muted)} .nav a:hover{color:var(--ink)}
    .top-cta{display:block}
    .hero-grid,.hero-photo .hero-grid{display:grid;grid-template-columns:1.02fr .98fr;gap:64px;align-items:center;padding-top:56px;padding-bottom:80px;min-height:640px}
    .hero-photo .hero-media{order:0;height:560px;margin:0;border-radius:28px}
    .display{font-size:${wide ? "56px" : serif ? "70px" : "62px"}}
    .local{font-size:24px} .sub{font-size:19px}
    .ctas .btn{flex:0 0 auto}
    .facts{flex-direction:row;flex-wrap:wrap;gap:12px 28px}
    .hero-card{padding:30px}
    .sec{padding:104px 0}
    .h2{font-size:${wide ? "42px" : serif ? "50px" : "46px"}} .h2.xl{font-size:72px}
    .split{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
    .split.rev > :first-child{order:2}
    .split2{display:grid;grid-template-columns:1fr 1.15fr;gap:72px;align-items:start}
    .side-media{height:520px;border-radius:24px}
    .wide-media{height:420px;border-radius:24px;margin-bottom:28px}
    .cards4{grid-template-columns:repeat(4,1fr);gap:16px} .cards4 li{padding:24px 22px}
    .fleet{grid-template-columns:repeat(4,1fr);gap:16px} .fleet li{padding:22px}
    .checks{grid-template-columns:1fr 1fr}
    .steps{grid-template-columns:repeat(3,1fr);gap:16px} .steps li{flex-direction:column;align-items:flex-start;padding:26px}
    .mosaic{grid-template-columns:1.4fr 1fr;grid-template-rows:260px 260px;gap:16px}
    .mosaic .ph{height:auto} .mosaic.m3 .ph:first-child{grid-column:auto;grid-row:1 / 3;height:auto}
    .mosaic.m2{grid-template-rows:420px} .mosaic.m2 .ph{grid-row:auto}
    .statement{font-size:32px}
    .mapbox .map{height:420px}
    .foot-in{flex-direction:row;justify-content:space-between;align-items:baseline;gap:24px;flex-wrap:wrap}
  }
  `;
}
