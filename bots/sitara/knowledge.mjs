// Sitara's knowledge: reads bots/sitara/knowledge/ and picks, per reply, only what fits this person and this message,
// so the prompt stays inside the model's budget.
//   sales-sop.md            selling style (its "core" section goes into every reply)
//   decisions.md            decision areas (legal / money papers, digital dukaan, content, operations, marketing,
//                           support, payments): one "## " section per area; only the area in play is injected
//   audience-inference.md   how to infer a business's customers ("## " sections per trade); used until card.audience is set
//   calc-spec.md            read by code only (calc.mjs weights), never injected
//   countries/<ISO2>.json   one card per country (IN.json, AE.json ...); countries/_default.json for the rest
//   countries/in-states/*.json  one card per Indian state (file stem, "code", "name", "aliases", "cities" are matched)
// Every file may be missing: the loader then uses the built-in default below. Files are re-read when they change on disk.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { isSocial } from "./sales.mjs";

export const DIR = join(dirname(fileURLToPath(import.meta.url)), "knowledge");
// Read per call so tests (and a second knowledge set) can point elsewhere without a restart.
const kdir = () => process.env.SITARA_KNOWLEDGE_DIR || DIR;
// About 2,000 tokens of English text (4 chars a token): the rest of the prompt is ~7k tokens of a 16k window.
// Round 2 speed (2026-12-03): 8000 -> 6500 chars (~400 fewer prompt tokens a reply); objections.md still gets its share.
export const BUDGET_CHARS = Number(process.env.SITARA_KNOWLEDGE_CHARS || 6500);

// ---------- cached reads (a file written by another session is picked up on its next change) ----------
const cache = new Map();
function readCached(path, parse = (s) => s) {
  let st;
  try { st = statSync(path); } catch { cache.delete(path); return null; }
  const hit = cache.get(path);
  if (hit && hit.mtimeMs === st.mtimeMs && hit.size === st.size) return hit.value;
  let value = null;
  try { value = parse(readFileSync(path, "utf8")); } catch { value = null; }
  cache.set(path, { mtimeMs: st.mtimeMs, size: st.size, value });
  return value;
}
const readJson = (path) => readCached(path, (s) => JSON.parse(s.replace(/^﻿/, "")));
const listDir = (dir) => { try { return readdirSync(dir).filter((f) => !f.startsWith(".")); } catch { return []; } };

/** Markdown -> [{ title, body }] split on "## " headings (text before the first heading is the "intro" section). */
export function sections(md) {
  if (!md) return [];
  const out = [];
  let cur = { title: "intro", body: [] };
  for (const line of String(md).split(/\r?\n/)) {
    const h = line.match(/^#{2,3}\s+(.*)$/);
    if (h && line.startsWith("## ")) { if (cur.body.join("").trim()) out.push({ ...cur, body: cur.body.join("\n").trim() }); cur = { title: h[1].trim(), body: [] }; }
    else cur.body.push(line);
  }
  if (cur.body.join("").trim()) out.push({ ...cur, body: cur.body.join("\n").trim() });
  return out;
}

/** Cut text to `max` chars at a line (or sentence) boundary. */
export function clip(text, max) {
  const s = String(text || "").trim();
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const at = Math.max(cut.lastIndexOf("\n"), cut.lastIndexOf(". "));
  return (at > max * 0.5 ? cut.slice(0, at + 1) : cut).trim() + " …";
}

/** A JSON card as compact "key: value" lines (nested objects one level deep; long arrays shortened). */
// Not injected into chat replies: sources, the code, the preview design (designHint() feeds the preview) and the market
// price band (research context, never quoted: a number in the prompt would also pass the invented-number check).
export function cardText(obj, skip = /^(code|sources?|links?|urls?|evidence|_.*|last_reviewed|reviewed|version|design|density.*|price_band.*|market_price.*)$/i) {
  if (!obj || typeof obj !== "object") return "";
  const val = (v) => Array.isArray(v) ? v.slice(0, 8).map((x) => (typeof x === "object" ? Object.values(x).join(" - ") : x)).join("; ")
    : v && typeof v === "object" ? Object.entries(v).filter(([k]) => !skip.test(k)).map(([k, x]) => `${k}: ${typeof x === "object" ? JSON.stringify(x) : x}`).join("; ")
      : String(v);
  return Object.entries(obj).filter(([k, v]) => !skip.test(k) && v !== null && v !== "" && !(Array.isArray(v) && !v.length))
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${val(v)}`).join("\n");
}

// ---------- countries ----------
// Names, cities and codes people (and the model) write for a country -> ISO2. Country cards may add "name"/"aliases".
const COUNTRY_NAMES = {
  // Native-script names too (eval in-wb-kolkata-sweets-bn 2026-12-02: a Bengali card country fell to the USD default).
  IN: ["india", "bharat", "hindustan", "भारत", "ભારત", "ভারত", "இந்தியா", "భారత", "భారతదేశం", "ಭಾರತ", "ഇന്ത്യ", "ਭਾਰਤ", "بھارت", "ہندوستان", "ind"],
  AE: ["uae", "u.a.e", "united arab emirates", "emirates", "dubai", "abu dhabi", "sharjah", "ajman", "دبي", "الإمارات"],
  // Big cities / states as well: the model often stores only the city (eval us-ny-jobseeker, ph-quezon-bakery-taglish).
  US: ["usa", "u.s.a", "us", "united states", "america", "united states of america", "new york", "nyc", "brooklyn", "los angeles", "houston", "chicago", "san francisco", "texas", "california", "florida", "miami", "seattle", "boston", "dallas", "atlanta", "new jersey"],
  GB: ["uk", "u.k", "united kingdom", "england", "britain", "great britain", "scotland", "wales", "london", "manchester", "birmingham", "liverpool", "leeds", "glasgow", "edinburgh"],
  CA: ["canada", "toronto", "vancouver", "montreal", "calgary"], AU: ["australia", "sydney", "melbourne", "brisbane", "perth", "adelaide"], NZ: ["new zealand", "auckland"],
  NP: ["nepal", "kathmandu"], BD: ["bangladesh", "dhaka", "বাংলাদেশ"], LK: ["sri lanka", "colombo"], PK: ["pakistan", "karachi", "lahore"],
  SA: ["saudi arabia", "ksa", "saudi", "riyadh", "jeddah", "السعودية"], QA: ["qatar", "doha"], OM: ["oman", "muscat"],
  KW: ["kuwait"], BH: ["bahrain"], SG: ["singapore"], MY: ["malaysia", "kuala lumpur"], ID: ["indonesia", "jakarta", "bali"],
  PH: ["philippines", "manila", "quezon", "quezon city", "cebu", "davao", "makati"], TH: ["thailand", "bangkok"], VN: ["vietnam", "viet nam"], JP: ["japan", "tokyo", "osaka", "kyoto", "日本", "大阪", "東京"],
  KE: ["kenya", "nairobi", "mombasa"], NG: ["nigeria", "lagos", "abuja"], ZA: ["south africa", "johannesburg", "cape town"], EG: ["egypt", "cairo"],
  DE: ["germany", "deutschland", "berlin"], FR: ["france", "paris"], ES: ["spain", "españa", "madrid"], IT: ["italy", "italia"],
  NL: ["netherlands", "holland", "amsterdam"], IE: ["ireland", "dublin"], BR: ["brazil", "brasil", "são paulo", "sao paulo"],
  MX: ["mexico", "méxico", "guadalajara", "monterrey", "cancun", "cancún", "ciudad de méxico"], AR: ["argentina"], CO: ["colombia"], PT: ["portugal", "lisbon"], TR: ["turkey", "türkiye", "istanbul"],
};
// Currency per country when its card does not say (code fills calc amounts in this currency).
const CURRENCY = { IN: "INR", AE: "AED", US: "USD", GB: "GBP", CA: "CAD", AU: "AUD", NZ: "NZD", NP: "NPR", BD: "BDT", LK: "LKR",
  PK: "PKR", SA: "SAR", QA: "QAR", OM: "OMR", KW: "KWD", BH: "BHD", SG: "SGD", MY: "MYR", ID: "IDR", PH: "PHP", TH: "THB",
  VN: "VND", JP: "JPY", KE: "KES", NG: "NGN", ZA: "ZAR", EG: "EGP", DE: "EUR", FR: "EUR", ES: "EUR", IT: "EUR", NL: "EUR",
  IE: "EUR", PT: "EUR", BR: "BRL", MX: "MXN", AR: "ARS", CO: "COP", TR: "TRY" };

// Indian states / UTs and big cities -> state code (also lets isIndia() accept "Gujarat" as a country the model wrote).
const IN_STATES = {
  GJ: ["gujarat", "gujrat", "ગુજરાત", "રાજકોટ", "સુરત", "અમદાવાદ", "વડોદરા", "surat", "vadodara", "baroda", "ahmedabad", "rajkot", "navsari", "bharuch", "valsad", "vapi", "anand", "bhavnagar", "jamnagar", "gandhinagar", "junagadh", "mehsana", "nadiad", "morbi"],
  MH: ["maharashtra", "महाराष्ट्र", "mumbai", "pune", "nagpur", "nashik", "thane", "aurangabad", "kolhapur", "navi mumbai"],
  RJ: ["rajasthan", "jaipur", "udaipur", "jodhpur", "kota", "ajmer"], MP: ["madhya pradesh", "indore", "bhopal", "gwalior", "jabalpur"],
  DL: ["delhi", "new delhi", "दिल्ली", "ncr"], UP: ["uttar pradesh", "lucknow", "kanpur", "noida", "ghaziabad", "agra", "varanasi", "prayagraj", "meerut"],
  KA: ["karnataka", "bengaluru", "bangalore", "mysuru", "mysore", "mangaluru", "hubli"], TN: ["tamil nadu", "தமிழ்நாடு", "chennai", "coimbatore", "madurai", "trichy", "salem"],
  KL: ["kerala", "kochi", "cochin", "thiruvananthapuram", "trivandrum", "kozhikode", "thrissur"], TG: ["telangana", "hyderabad", "warangal"],
  AP: ["andhra pradesh", "visakhapatnam", "vizag", "vijayawada", "guntur", "tirupati"], WB: ["west bengal", "kolkata", "calcutta", "howrah", "siliguri", "কলকাতা", "পশ্চিমবঙ্গ"],
  PB: ["punjab", "ludhiana", "amritsar", "jalandhar", "mohali"], HR: ["haryana", "gurugram", "gurgaon", "faridabad", "panipat"],
  BR: ["bihar", "patna", "gaya"], OD: ["odisha", "orissa", "bhubaneswar", "cuttack"], AS: ["assam", "guwahati"], JH: ["jharkhand", "ranchi", "jamshedpur"],
  CG: ["chhattisgarh", "raipur", "bilaspur"], UK: ["uttarakhand", "dehradun", "haridwar", "rishikesh"], HP: ["himachal", "himachal pradesh", "shimla"],
  GA: ["goa", "panaji", "margao"], JK: ["jammu", "kashmir", "srinagar"], CH: ["chandigarh"],
};
// City names a reply may mention, for the "a place nobody mentioned" check in brain.mjs (friend v2, 2026-12-03:
// "Mumbai me developer kaam kar rahe ho, sahi?" and "aap Surat me hi ho?" with no city anywhere in the chat). State
// names and names that are everyday words ("gaya" = went, "anand") are left out; a few native names map to Latin.
const STATE_WORDS = new Set(["gujarat", "gujrat", "ગુજરાત", "maharashtra", "महाराष्ट्र", "rajasthan", "madhya pradesh", "uttar pradesh", "karnataka", "tamil nadu", "தமிழ்நாடு",
  "kerala", "telangana", "andhra pradesh", "west bengal", "পশ্চিমবঙ্গ", "punjab", "haryana", "bihar", "odisha", "orissa", "assam", "jharkhand", "chhattisgarh",
  "uttarakhand", "himachal", "himachal pradesh", "jammu", "kashmir", "ncr", "goa"]);
const NOT_PLACES = new Set(["gaya", "anand", "kota", "salem"]);
const SAME_PLACE = { "સુરત": "surat", "અમદાવાદ": "ahmedabad", "વડોદરા": "vadodara", "રાજકોટ": "rajkot", "दिल्ली": "delhi", "কলকাতা": "kolkata", baroda: "vadodara",
  bangalore: "bengaluru", mysore: "mysuru", cochin: "kochi", trivandrum: "thiruvananthapuram", calcutta: "kolkata", gurgaon: "gurugram", vizag: "visakhapatnam", "new delhi": "delhi" };
/** Indian city names in a text, normalised ("Baroda" -> "vadodara"). */
export function citiesIn(text) {
  const hay = norm(text);
  if (!hay) return [];
  const out = new Set();
  for (const names of Object.values(IN_STATES)) for (const n of names) {
    if (STATE_WORDS.has(n) || NOT_PLACES.has(n)) continue;
    if (hasWord(hay, n)) out.add(SAME_PLACE[n] || n);
  }
  return [...out];
}
// Vowel signs (\p{M}) stay: without them "ভারত" became "ভরত" and never matched.
const norm = (s) => String(s || "").toLowerCase().normalize("NFKC").replace(/[^\p{L}\p{M}\p{N} .'-]+/gu, " ").replace(/\s+/g, " ").trim();
// Non-Latin names match inside words: Indic and CJK attach suffixes / particles ("কলকাতার" = of Kolkata, "大阪の").
const hasWord = (hay, w) => /[^\u0000-ɏ]/.test(w) ? hay.includes(w) : new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}])`, "u").test(hay);

/** Cards on disk: { ISO2: card } plus each card's own name / aliases. */
function countryCards() {
  const dir = join(kdir(), "countries");
  const cards = {};
  for (const f of listDir(dir)) {
    if (!f.endsWith(".json")) continue;
    const code = basename(f, ".json");
    const c = readJson(join(dir, f));
    if (c) cards[code === "_default" ? "_default" : code.toUpperCase()] = c;
  }
  return cards;
}

/** "Dubai", "UAE", "ae", "India", "Gujarat" -> ISO2 (null when unknown). */
export function countryCode(country, city) {
  const s = norm(country);
  const cards = countryCards();
  if (/^[a-z]{2}$/.test(s) && (CURRENCY[s.toUpperCase()] || cards[s.toUpperCase()])) return s.toUpperCase();
  for (const hay of [s, norm(city)].filter(Boolean)) {
    for (const [code, c] of Object.entries(cards)) {
      const names = [c.name, c.country, ...(c.aliases || [])].filter(Boolean).map(norm);
      if (code !== "_default" && names.some((n) => n && (hay === n || hasWord(hay, n)))) return code;
    }
    for (const [code, names] of Object.entries(COUNTRY_NAMES)) if (names.some((n) => hay === n || (n.length > 3 && hasWord(hay, n)))) return code;
    if (Object.values(IN_STATES).some((names) => names.some((n) => hay === n || (n.length > 3 && hasWord(hay, n))))) return "IN";
  }
  return null;
}

/** Currency code for a card: the country card's own "currency" wins, then the built-in table, then INR for India/unknown. */
export function currencyOf(card = {}) {
  const code = countryCode(card.country, card.city);
  const c = code ? countryCards()[code] : null;
  const fromCard = typeof c?.currency === "string" ? c.currency : c?.currency?.code || c?.price_band_local?.currency;
  if (fromCard && /^[A-Z]{3}$/.test(fromCard)) return fromCard;
  // A named foreign country the table does not know works in US dollars, never rupees.
  const foreign = card.country && !/^\s*(in|ind)\s*$|india|bharat|hindustan|भारत|ભારત|unknown|not (specified|given)/i.test(card.country) && !isIndianPlace(card.country);
  return code ? CURRENCY[code] || "USD" : foreign ? "USD" : "INR";
}

/** True when the place names an Indian state or city (the model has stored "Gujarat" as a country). */
export const isIndianPlace = (s) => {
  const h = norm(s);
  return !!h && Object.values(IN_STATES).some((names) => names.some((n) => h === n || (n.length > 3 && hasWord(h, n))));
};

/** State card for an Indian card: matched on state, then city, then area. */
export function stateCard(card = {}) {
  const dir = join(kdir(), "countries", "in-states");
  const files = listDir(dir).filter((f) => f.endsWith(".json"));
  const hays = [card.state, card.city, card.area].map(norm).filter(Boolean);
  if (!hays.length) return null;
  let code = null;
  for (const h of hays) {
    code = Object.entries(IN_STATES).find(([, names]) => names.some((n) => h === n || (n.length > 3 && hasWord(h, n))))?.[0];
    if (code) break;
  }
  for (const f of files) {
    const c = readJson(join(dir, f));
    if (!c) continue;
    const stem = norm(basename(f, ".json")).replace(/[-_]/g, " ");
    const names = [stem, c.code, c.name, c.state, ...(c.aliases || []), ...(c.cities || c.major_cities || [])].filter(Boolean).map((x) => norm(typeof x === "object" ? x.name : x));
    if ((code && names.some((n) => n === code.toLowerCase())) || hays.some((h) => names.some((n) => n && (h === n || (n.length > 3 && hasWord(h, n)))))) {
      return { file: `countries/in-states/${f}`, card: c };
    }
  }
  return null;
}

// Built-in default place card while countries/_default.json does not exist (no facts, only how to behave).
const DEFAULT_PLACE = "No research card for this place yet. Do not assume local habits, prices, laws or platforms; ask nothing about it either. Use only what they told you, keep advice general and honest, and never quote a local price or legal rule.";

// ---------- decision areas ----------
// Keywords per area, matched on the person's message and on section headings of decisions.md (any language seen so far).
export const AREAS = {
  legal_finance: /\b(gst|registration|register|regist|licen[cs]e|udyam|msme|shop ?act|gumasta|fssai|trade ?mark|pan card|company|llp|proprietor|partnership|legal|documents?|kaagaz|kagaz|kagzat|papers?|invoice|bill book|tax|itr|compliance|loan|mudra|bank account|current account|ca\b|accountant)|जीएसटी|रजिस्ट्रेशन|लाइसेंस|कागज|ટેક્સ|જીએસટી|ગુમાસ્તા|લાઇસન્સ|રજિસ્ટ્રેશન/i,
  digital_dukaan: /\b(online|dukaan|dukan|amazon|flipkart|meesho|marketplace|google business|google (maps|listing|profile)|gbp|whatsapp business|instagram shop|swiggy|zomato|justdial|indiamart|etsy|shopify|digital)\b|ऑनलाइन|दुकान|ઓનલાઇન|દુકાન/i,
  content: /\b(photos?|pictures?|content|description|caption|logo|reels?|videos?|menu|price ?list|catalog(ue)?|product details|copy)\b|फोटो|ફોટો/i,
  operations: /\b(delivery|deliver|courier|shipping|ship|packaging|packing|returns?|cod|cash on delivery|shiprocket|delhivery|inventory|stock|staff|dispatch)\b|डिलीवरी|पैकिंग|ડિલિવરી|પેકિંગ/i,
  marketing: /\b(marketing|ads?|advertis\w*|promot\w*|instagram|facebook|meta ads|google ads|seo|reviews?|followers|leads?|pamphlet|banner|grahak|customers? (kaise|kahan|laaye|badhaye)|more customers|offers?)\b|मार्केटिंग|ग्राहक|માર્કેટિંગ|ગ્રાહક/i,
  support: /\b(support|customer care|complaints?|follow ?up|reply to (customers|reviews)|helpline|after sales)\b|शिकायत|ફરિયાદ/i,
  payments: /\b(upi|payment gateway|razorpay|paytm|phonepe|gpay|qr code|card payment|stripe|paypal|online payment|cash ?free)\b|पेमेंट|પેમેન્ટ/i,
};
// Heading words that map a decisions.md section to an area when the heading does not name the area id itself.
const AREA_HEADINGS = {
  legal_finance: /legal|financ|money|paper|document|registration|tax|compliance/i,
  digital_dukaan: /digital|dukaan|online presence|marketplace|channel|google business/i,
  content: /content|photo|catalog|product/i,
  operations: /operation|delivery|packag|return|logistic|fulfil/i,
  marketing: /marketing|promotion|growth|ads/i,
  support: /support|service|complaint/i,
  payments: /payment|trust/i,
};

/** Decision areas in play: from this message first, then the area the conversation was last in (card.decision_area). */
export function areasFor(userText, card = {}) {
  const hits = Object.entries(AREAS).filter(([, re]) => re.test(String(userText || ""))).map(([a]) => a);
  if (!hits.length && card.decision_area && AREAS[card.decision_area]) hits.push(card.decision_area);
  return hits.slice(0, 2);
}

function pickSections(md, re, max) {
  const secs = sections(md).filter((s) => re.test(s.title));
  return secs.length ? clip(secs.map((s) => `${s.title}\n${s.body}`).join("\n\n"), max) : "";
}

/**
 * The one "## " section for their trade: most whole-word hits of the card's trade words in the heading wins ("home
 * bakery" -> "Bakery, cake shop, home baker", not "Home services"). Individuals match the portfolio section.
 */
// Words too generic to decide a trade on their own ("home bakery" is a bakery, not a home service).
const WEAK = new Set(["home", "shop", "store", "small", "local", "online", "business", "service", "services", "centre", "center", "studio", "class", "classes", "house"]);
export function bestTradeSection(secs, card = {}, min = 0.5) {
  const words = norm(`${card.business_type || ""} ${card.role || ""} ${(card.services || []).join(" ")} ${card.person_type === "individual" ? "portfolio" : ""}`)
    .split(" ").filter((w) => w.length > 2);
  if (!words.length) return null;
  let best = null, score = 0;
  for (const s of secs) {
    const title = norm(s.title);
    const hits = words.reduce((a, w) => a + (hasWord(title, w) || hasWord(title, w.replace(/s$/, "")) ? (WEAK.has(w) ? 0.5 : 1) : 0), 0);
    if (hits > score) { best = s; score = hits; }
  }
  return score >= min ? best : null;
}

// ---------- which SOP sections fit this moment ----------
// Situations are read from the card, this message and the last replies; each maps to SOP section titles. Value stories
// are cut to the line for their trade.
const SOP_MOMENTS = [
  // Sales mind (2026-12-05): small talk gets the bridge examples; a work request / package choice gets the buying signals.
  { title: /small talk to business/i, when: ({ text, history }) => history.length >= 2 && isSocial(text) },
  { title: /buying signals/i, when: ({ text }) => /\b(kar\s*do|bana\s*do|banwa|update|redesign|add\s+(ho|kar)|change\s+kar|kaunsa\s+(package|sahi)|which\s+package|payment\s+kaise|order\s+kar|make\s+(it|me|one)|build\s+(it|me))\b/i.test(text) },
  { title: /opening/i, when: ({ history, text }) => history.length < 2 || /^\s*(hi+|hello|hey|namaste|namaskar|kem cho|salaam|hola)\b/i.test(text) },
  { title: /check-?up/i, when: ({ card, text }) => ["offered", "accepted"].includes(card.checkup) || /fayda|faida|worth|benefit|kya milega|customers? (kaise|badh)|grahak|kamai|profit|munafa|kharcha|business check|check-?up|marketing/i.test(text) },
  { title: /objection/i, when: ({ text, card }) => !!card.objection || /meh?e?ng|mahang|jyada|zyada|costly|expensive|dhoka|cheat|fraud|bharosa|trust|instagram|baad me|later|nephew|bhatija|bhanja|friend bana|details bhej|send details|google (listing|profile)|time nahi|no time|nahi chahiye|not interested/i.test(text) },
  { title: /first questions/i, when: ({ text }) => /domain|hosting|google|rank|kal tak|tomorrow|kitne din|how long|change|badlaav|review|pehle ka kaam|portfolio dikha|samples?|guarantee/i.test(text) },
  { title: /close/i, when: ({ text, card }) => card.interest === "hot" || /order|start kar|shuru kar|kaise shuru|pay kaise|payment kaise|book kar|go ahead|let'?s do|karte hai/i.test(text) },
  { title: /individual|portfolio/i, when: ({ card, text }) => card.person_type === "individual" || /student|college|fresher|job|resume|cv\b|freelanc|portfolio|interview|naukri/i.test(text) },
  { title: /follow-?up|respectful close/i, when: ({ text }) => /\(no reply for|follow-up:/i.test(text) },
];

export function sopSections(secs, card = {}, userText = "", history = []) {
  const ctx = { card, text: String(userText || ""), history: history || [] };
  const out = [];
  for (const m of SOP_MOMENTS) {
    if (!m.when(ctx)) continue;
    const s = secs.find((x) => m.title.test(x.title));
    if (s && !out.some((o) => o.startsWith(s.title))) out.push(`${s.title}\n${s.body}`);
  }
  // Value story: only the line for their trade (matched on business type / services words).
  const vs = secs.find((x) => /value stor/i.test(x.title));
  if (vs) {
    // Each story line starts with its trades before the colon ("- Salon / parlour: ..."); scored like the audience sections.
    const lines = vs.body.split("\n").filter((l) => /^\s*-/.test(l)).map((l) => ({ title: l.replace(/^\s*-\s*/, "").split(":")[0], body: l.replace(/^\s*-\s*/, "") }));
    const hit = bestTradeSection(lines, { ...card, person_type: null }, 1);
    if (hit) out.push(`Value story for their trade: ${hit.body}`);
  }
  return out.slice(0, 4);
}

// ---------- the per-reply block ----------
/**
 * Knowledge for one reply: { text, sources, chars }. `card` is the memory card before this reply, `userText` this
 * message. Shares of the budget: SOP core 25 %, place (country + state) 35 %, decision area 25 %, audience 15 %;
 * a share a part does not use is left for the others.
 */
export function knowledgeFor(card = {}, { userText = "", history = [], budget = BUDGET_CHARS } = {}) {
  const parts = [];
  const sources = [];
  let left = budget;
  const add = (title, body, max, src) => {
    // Budget used up: nothing more (friend v2: clip() with a negative max used to keep almost the whole text, so a small
    // budget still gave ~6,300 chars and squeezed the conversation out of the window).
    if (left - title.length < 120) return;
    const t = clip(body, Math.min(max, left - title.length - 2));
    if (!t) return;
    parts.push(`${title}\n${t}`);
    left -= t.length + title.length + 2;
    if (src) sources.push(src);
  };

  // 1. Selling style: the SOP core in every reply, plus the sections for the moment in play (see sopSections()).
  const sop = readCached(join(kdir(), "sales-sop.md"));
  if (sop) {
    const secs = sections(sop);
    const core = secs.filter((x) => /core|always|principle|golden|in short/i.test(x.title)).map((x) => x.body).join("\n") || clip(sop, budget * 0.2);
    const extra = sopSections(secs, card, userText, history);
    // The moment's sections come first with their own share (2026-12-05: joined after the 3.3k-char core inside one 35 %
    // share, they were always clipped off, so the opening / objection / close sections never reached the model).
    if (extra.length) add("SELLING STYLE FOR THIS MOMENT (SiteBlitz SOP)", extra.join("\n\n"), budget * 0.2, "sales-sop.md");
    add("SELLING STYLE (SiteBlitz SOP, the source of truth: follow it)", core, budget * 0.3, "sales-sop.md");
  }

  // 1b. Objection and trust answers (objections.md, 2026-12-03: ChatGPT research round, judged): the at most two
  // "## " sections whose "keys:" line matches this message. Each section: keys, what is behind it, the human answer, never.
  const obj = readCached(join(kdir(), "objections.md"));
  if (obj) {
    const hits = sections(obj).filter((s) => s.title !== "intro").map((s) => {
      const k = s.body.match(/^keys:\s*(.+)$/m);
      let re = null;
      try { re = k ? new RegExp(k[1].trim(), "iu") : null; } catch { re = null; }
      return re && re.test(String(userText || "")) ? `${s.title}\n${s.body.replace(/^keys:.*\n?/m, "").trim()}` : null;
    }).filter(Boolean).slice(0, 2);
    if (hits.length) add("OBJECTION / TRUST ANSWERS (real objections and the best human answers; use the idea in your own words, facts only from FACTS)", hits.join("\n\n"), budget * 0.2, "objections.md");
  }

  // 2. The place: country card (+ Indian state card).
  const code = countryCode(card.country, card.city);
  const cards = countryCards();
  const cc = code ? cards[code] : null;
  if (cc) add(`PLACE: ${cc.name || code} (research on how owners there decide and buy; tendencies, not facts about this person)`, cardText(cc), budget * 0.2, `countries/${code}.json`);
  else if (card.country || card.city) {
    if (cards._default) add("PLACE (no card for this country yet: general guidance)", cardText(cards._default), budget * 0.2, "countries/_default.json");
    else add("PLACE", DEFAULT_PLACE, 400, null);
  }
  if (code === "IN" || (!code && isIndianPlace(card.state || card.city))) {
    const st = stateCard(card);
    if (st) add(`STATE: ${st.card.name || st.card.state || basename(st.file, ".json")} (tendencies, not facts about this person)`, cardText(st.card), budget * 0.15, st.file);
  }

  // 3. The decision area in play.
  const areas = areasFor(userText, card);
  const decisions = readCached(join(kdir(), "decisions.md"));
  if (decisions && areas.length) {
    const secs = sections(decisions).filter((s) => areas.some((a) => s.title.toLowerCase().includes(a.replace("_", " ")) || s.title.toLowerCase().includes(a) || AREA_HEADINGS[a].test(s.title)));
    if (secs.length) add(`DECISION GUIDE (${areas.join(", ")}): use it for THEIR case; numbers in it may be quoted as written`, secs.map((s) => `${s.title}\n${s.body}`).join("\n\n"), budget * 0.25, "decisions.md");
  }

  // 4. Audience inference, only while the card has no audience yet.
  if (!card.audience) {
    const aud = readCached(join(kdir(), "audience-inference.md"));
    if (aud) {
      const secs = sections(aud);
      const trade = bestTradeSection(secs.filter((s) => s.title !== "intro"), card);
      const general = secs.filter((s) => /intro|how|general|rule|method/i.test(s.title)).slice(0, 1);
      const body = [...general, ...(trade ? [trade] : [])].map((s) => `${s.title}\n${s.body}`).join("\n\n");
      if (body) add("AUDIENCE INFERENCE (infer their customers yourself; ask at most once)", body, budget * 0.15, "audience-inference.md");
    }
  }

  // 5. Understanding checklist (debate 2026-12-03) while the card is still thin: the person or business file,
  // Rules + Tier 0 come first in the file, so the 0.2 share keeps them and cuts the deep tiers.
  if (!card.goal || !card.audience) {
    const file = card.person_type === "individual" ? "understand-person.md" : "understand-business.md";
    const u = readCached(join(kdir(), file));
    if (u) add("UNDERSTAND FIRST (one question per message; never re-ask; no sensitive data)", u, budget * 0.2, file);
  }

  const text = parts.join("\n\n");
  return { text, sources, chars: text.length, areas, country: code };
}

/** Marketing split weights from calc-spec.md, when it has a line like "split: Google 40, Instagram 30, WhatsApp 30". */
export function calcWeights() {
  const spec = readCached(join(kdir(), "calc-spec.md"));
  if (!spec) return null;
  const m = spec.match(/split[^:\n]*:\s*([^\n]+)/i);
  if (!m) return null;
  const w = {};
  for (const part of m[1].split(/[,;]/)) {
    const p = part.match(/([\p{L} ]+?)\s*[:=]?\s*(\d+(?:\.\d+)?)\s*%?/u);
    if (p) w[p[1].trim()] = Number(p[2]);
  }
  return Object.keys(w).length ? w : null;
}

export const knowledgeReady = () => existsSync(kdir());

/** What is on disk, for the start-up log line: files, country cards, Indian state cards. */
export function knowledgeSummary() {
  const dir = kdir();
  return {
    files: listDir(dir).filter((f) => f.endsWith(".md")),
    countries: listDir(join(dir, "countries")).filter((f) => f.endsWith(".json")).length,
    states: listDir(join(dir, "countries", "in-states")).filter((f) => f.endsWith(".json")).length,
  };
}

/** Local design taste for the preview (fields of the place cards about design / density / colours), or "". */
export function designHint(card = {}) {
  const code = countryCode(card.country, card.city) || (card.city || card.country ? null : "IN");
  const pick = (c) => c && Object.entries(c).filter(([k]) => /design|density|taste|visual|colou?r|preview|layout/i.test(k))
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${typeof v === "object" ? JSON.stringify(v) : v}`).join("\n");
  const parts = [pick(code ? countryCards()[code] : null)];
  if (code === "IN") parts.push(pick(stateCard(card)?.card));
  return clip(parts.filter(Boolean).join("\n"), 900);
}
