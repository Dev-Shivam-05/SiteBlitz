// Sitara's homepage preview: the person's own small-business homepage at phone width (390 CSS px), in one of four
// density families chosen by their market (country / Indian state), dressed by their trade family.
//   minimal   calm, one big photograph, few words, a serif display face (India-type taste)
//   balanced  clear sections, cards, a trust strip and booking steps (US / UK / Germany-type taste)
//   dense     information-first: quick tiles, a full menu with prices, an info table, bilingual labels (Japan-type taste)
//   premium   dark, gold, large serif, generous space, full-bleed photographs (Gulf boutique-type taste)
// The market comes from bots/sitara/knowledge/countries/<ISO2>.json -> design {density, palette_hint, cta_style, ...}
// (and countries/in-states/*.json for Indian states) when those files exist; the FALLBACK table below otherwise.
// Honesty (D20): the business name, area and city are theirs; services come from the model; prices, hours, payment methods
// and photographs are SAMPLES and are labelled so on the page; the ribbon says "Preview for {Business} · designed by SiteBlitz".
// Every person-given value is HTML-escaped.

import { readFileSync, existsSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { stateCard } from "./knowledge.mjs";
import { renderV2 } from "./preview-v2.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const KDIR = process.env.SITARA_KNOWLEDGE_DIR || join(here, "knowledge");

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export const DENSITIES = ["minimal", "balanced", "dense", "premium"];
export const FAMILIES = ["beauty", "food", "education", "retail", "health", "fitness", "services"];

// ---------------------------------------------------------------------------------------------------------------------
// Market: country / state -> density, palette hint, CTA kind, currency, label language, desktop habit.
// ---------------------------------------------------------------------------------------------------------------------
// Fallback until the research cards land. density: how much a local customer expects to read on a small-business page.
// cta: what the main button does there. lang: the language of the small secondary labels. desk: buyers judge on desktop.
const FALLBACK = {
  // India: design-by-market.md says balanced by default (the owner's "India = minimal" was tested and found mostly wrong).
  IN: { density: "balanced", cta: "whatsapp", cur: "INR", loc: "en-IN" },
  JP: { density: "dense", cta: "line", cur: "JPY", loc: "ja-JP", lang: "ja" },
  KR: { density: "dense", cta: "call", cur: "KRW", loc: "ko-KR" },
  CN: { density: "dense", cta: "call", cur: "CNY", loc: "zh-CN" },
  TW: { density: "dense", cta: "line", cur: "TWD", loc: "zh-TW" },
  HK: { density: "dense", cta: "whatsapp", cur: "HKD", loc: "en-HK" },
  TH: { density: "dense", cta: "line", cur: "THB", loc: "th-TH" },
  US: { density: "balanced", cta: "book", cur: "USD", loc: "en-US", h12: true, desk: true },
  CA: { density: "balanced", cta: "book", cur: "CAD", loc: "en-CA", h12: true, desk: true },
  GB: { density: "balanced", cta: "call", cur: "GBP", loc: "en-GB", desk: true },
  IE: { density: "balanced", cta: "call", cur: "EUR", loc: "en-IE", desk: true },
  AU: { density: "balanced", cta: "book", cur: "AUD", loc: "en-AU", desk: true },
  NZ: { density: "balanced", cta: "book", cur: "NZD", loc: "en-NZ", desk: true },
  DE: { density: "balanced", cta: "call", cur: "EUR", loc: "de-DE", lang: "de", desk: true },
  AT: { density: "balanced", cta: "call", cur: "EUR", loc: "de-AT", lang: "de", desk: true },
  CH: { density: "balanced", cta: "call", cur: "CHF", loc: "de-CH", lang: "de", desk: true },
  FR: { density: "balanced", cta: "call", cur: "EUR", loc: "fr-FR", lang: "fr", desk: true },
  ES: { density: "balanced", cta: "whatsapp", cur: "EUR", loc: "es-ES", lang: "es" },
  IT: { density: "balanced", cta: "whatsapp", cur: "EUR", loc: "it-IT" },
  NL: { density: "minimal", cta: "book", cur: "EUR", loc: "nl-NL", desk: true },
  SE: { density: "minimal", cta: "book", cur: "SEK", loc: "sv-SE", desk: true },
  NO: { density: "minimal", cta: "book", cur: "NOK", loc: "nb-NO", desk: true },
  DK: { density: "minimal", cta: "book", cur: "DKK", loc: "da-DK", desk: true },
  AE: { density: "premium", cta: "whatsapp", cur: "AED", loc: "en-AE", lang: "ar" },
  SA: { density: "premium", cta: "whatsapp", cur: "SAR", loc: "en-SA", lang: "ar" },
  QA: { density: "premium", cta: "whatsapp", cur: "QAR", loc: "en-QA", lang: "ar" },
  KW: { density: "premium", cta: "whatsapp", cur: "KWD", loc: "en-KW", lang: "ar" },
  BH: { density: "premium", cta: "whatsapp", cur: "BHD", loc: "en-BH", lang: "ar" },
  OM: { density: "premium", cta: "whatsapp", cur: "OMR", loc: "en-OM", lang: "ar" },
  NG: { density: "balanced", cta: "whatsapp", cur: "NGN", loc: "en-NG", vivid: true },
  GH: { density: "balanced", cta: "whatsapp", cur: "GHS", loc: "en-GH", vivid: true },
  KE: { density: "balanced", cta: "whatsapp", cur: "KES", loc: "en-KE", vivid: true },
  ZA: { density: "balanced", cta: "whatsapp", cur: "ZAR", loc: "en-ZA" },
  BR: { density: "balanced", cta: "whatsapp", cur: "BRL", loc: "pt-BR", lang: "pt", vivid: true },
  MX: { density: "balanced", cta: "whatsapp", cur: "MXN", loc: "es-MX", lang: "es", vivid: true },
  ID: { density: "balanced", cta: "whatsapp", cur: "IDR", loc: "id-ID" },
  PK: { density: "minimal", cta: "whatsapp", cur: "PKR", loc: "en-PK" },
  BD: { density: "minimal", cta: "whatsapp", cur: "BDT", loc: "en-BD" },
  NP: { density: "minimal", cta: "whatsapp", cur: "NPR", loc: "en-NP" },
  LK: { density: "minimal", cta: "whatsapp", cur: "LKR", loc: "en-LK" },
  SG: { density: "balanced", cta: "whatsapp", cur: "SGD", loc: "en-SG", desk: true },
  MY: { density: "balanced", cta: "whatsapp", cur: "MYR", loc: "en-MY" },
};
const DEFAULT_MARKET = { density: "balanced", cta: "whatsapp", cur: "USD", loc: "en-US" };

const NAMES = {
  IN: ["india", "bharat", "hindustan", "भारत", "ભારત"], JP: ["japan", "nippon", "日本"], KR: ["korea", "south korea"], CN: ["china"],
  TW: ["taiwan"], HK: ["hong kong"], TH: ["thailand"], US: ["usa", "united states", "america", "us", "u.s."], CA: ["canada"],
  GB: ["uk", "united kingdom", "england", "scotland", "wales", "britain"], IE: ["ireland"], AU: ["australia"], NZ: ["new zealand"],
  DE: ["germany", "deutschland"], AT: ["austria", "österreich"], CH: ["switzerland", "schweiz"], FR: ["france"], ES: ["spain", "españa"],
  IT: ["italy", "italia"], NL: ["netherlands", "holland"], SE: ["sweden"], NO: ["norway"], DK: ["denmark"],
  AE: ["uae", "united arab emirates", "emirates", "dubai", "abu dhabi", "sharjah", "ajman"], SA: ["saudi", "saudi arabia", "ksa", "riyadh", "jeddah"],
  QA: ["qatar", "doha"], KW: ["kuwait"], BH: ["bahrain"], OM: ["oman", "muscat"], NG: ["nigeria", "lagos", "abuja"], GH: ["ghana", "accra"],
  KE: ["kenya", "nairobi"], ZA: ["south africa"], BR: ["brazil", "brasil"], MX: ["mexico", "méxico"], ID: ["indonesia"], PK: ["pakistan"],
  BD: ["bangladesh"], NP: ["nepal"], LK: ["sri lanka"], SG: ["singapore"], MY: ["malaysia"],
};
const IN_PLACES = /gujarat|ahmedabad|surat|vadodara|baroda|rajkot|navsari|bhavnagar|jamnagar|anand|maharashtra|mumbai|pune|nagpur|nashik|delhi|noida|gurgaon|gurugram|karnataka|bengaluru|bangalore|mysuru|tamil|chennai|coimbatore|madurai|kerala|kochi|telangana|hyderabad|andhra|vizag|rajasthan|jaipur|udaipur|jodhpur|punjab|ludhiana|amritsar|haryana|uttar pradesh|lucknow|kanpur|varanasi|bihar|patna|west bengal|kolkata|odisha|bhubaneswar|madhya pradesh|indore|bhopal|goa|assam|guwahati|chandigarh|kashmir|jharkhand|ranchi|uttarakhand|dehradun/i;

const norm = (s) => String(s ?? "").toLowerCase().normalize("NFKC").replace(/\s+/g, " ").trim();
const readJson = (p) => { try { return JSON.parse(readFileSync(p, "utf8").replace(/^﻿/, "")); } catch { return null; } };

/** "India", "in", "Dubai", "Gujarat" -> ISO2 (null when unknown). */
export function isoOf(country, city) {
  const hay = [norm(country), norm(city)].filter(Boolean);
  for (const h of hay) {
    if (/^[a-z]{2}$/.test(h) && (FALLBACK[h.toUpperCase()] || existsSync(join(KDIR, "countries", `${h.toUpperCase()}.json`)))) return h.toUpperCase();
    for (const [iso, names] of Object.entries(NAMES)) {
      if (names.some((n) => h === n || (n.length > 3 && new RegExp(`(^|[^\\p{L}])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}($|[^\\p{L}])`, "u").test(h)))) return iso;
    }
    if (IN_PLACES.test(h)) return "IN";
  }
  return null;
}

// Indian state cards (knowledge/countries/in-states/*.json) matched on state, city, area.
function stateDesign(card) {
  const dir = join(KDIR, "countries", "in-states");
  if (!existsSync(dir)) return null;
  const hays = [card.state, card.city, card.area].map(norm).filter(Boolean);
  let files = [];
  try { files = readdirSyncSafe(dir); } catch { return null; }
  for (const f of files) {
    const c = readJson(join(dir, f));
    if (!c?.design) continue;
    const names = [f.replace(/\.json$/, "").replace(/[-_]/g, " "), c.code, c.name, c.state, ...(c.aliases || []), ...(c.cities || c.major_cities || [])]
      .filter(Boolean).map((x) => norm(typeof x === "object" ? x.name : x));
    if (hays.some((h) => names.some((n) => n && n.length > 2 && (h === n || h.includes(n))))) return { ...c.design, _src: `in-states/${f}`, _name: c.name };
  }
  return null;
}
const readdirSyncSafe = (d) => readdirSync(d).filter((f) => f.endsWith(".json"));

// cta_style is free text in the card ("Chamar no WhatsApp", "Termin vereinbaren", "Add LINE, call or open map"): first match wins.
const CTA_WORDS = [["line", /\bline\b/i], ["whatsapp", /whats ?app/i], ["kakao", /kakao|naver/i], ["zalo", /zalo/i], ["messenger", /messenger/i],
  ["book", /book|reserv|appointment|online|termin|rendez|agend|cita/i], ["call", /\bcall|phone|telephone|hotline|anruf/i], ["form", /form|e-?mail|enquiry|inquiry|kontakt|contact|quote/i]];

// design-by-market.md, "Choosing the family (first match wins)": 1 the owner asked for a look, 2 positioning words,
// 3 the trade, 4 the state card, else the country card, else balanced.
// "Mimalist and modern" (the friend's typo, harsh review 2026-12-05) matched nothing: minimal* / mimal* / modern count.
const ASK_LOOK = [["minimal", /\b(simple|minimal\w*|mimal\w*|minimel\w*|modern|clean|saaf|sada|halka)\b/i], ["premium", /\b(luxury|luxurious|premium|classy|royal|rich look|elegant)\b/i],
  ["dense", /\b(details|detail|information|info|sab kuch|everything|full menu|all prices)\b/i]];
// ---------------------------------------------------------------------------------------------------------------------
// Colour wishes (harsh review 2026-12-05): the friend asked five times for other colours and every remake came back
// cream + orange, because the palette was fixed by trade x density and card.preview_notes never reached it.
// colourWish(card, current) reads the notes: a named colour gives that colour (light ground unless they say dark / black);
// a dislike without a colour ("colour pasand nahi", "I don't like the colour") gives a CLEARLY different palette from the
// one they saw last (card._last_palette, set by sitara.mjs from the previous preview), never the same twice in a row.
// Returns null when the notes say nothing about colour. Both page engines (v1 buildCtx, v2 renderV2) apply it last.
// ---------------------------------------------------------------------------------------------------------------------
const NEG_BEFORE = String.raw`(?:no|not|without|bina|avoid|except)`;
const NEG_AFTER = String.raw`(?:nahi|nahin|nai|mat|not|no|hatao|hata do|nathi|kam|less)`;
const COLOUR_WORDS = [
  ["red", /\b(red|laal|lal|crimson)\b|लाल|લાલ/i], ["green", /\b(green|hara|hari|haraa|leelo|lilo)\b|हरा|हरी|લીલો|લીલા|લીલું/i],
  ["blue", /\b(blue|neela|nila|neeli|nili)\b|नीला|नीली|વાદળી/i], ["navy", /\bnavy\b/i], ["teal", /\b(teal|turquoise|firozi)\b/i],
  ["black", /\b(black|kala|kaala|kali)\b|काला|કાળો|કાળા/i], ["gold", /\b(gold|golden|sunehra|sunehri)\b|सुनहरा/i],
  ["maroon", /\b(maroon|mehroon|marun|wine|burgundy)\b/i], ["pink", /\b(pink|gulabi)\b|गुलाबी|ગુલાબી/i],
  ["purple", /\b(purple|jamuni|baingani|plum)\b|बैंगनी/i], ["yellow", /\b(yellow|peela|pila|peeli|pili)\b|पीला|પીળો/i],
  ["orange", /\b(orange|narangi|kesari|saffron)\b|नारंगी|કેસરી/i], ["brown", /\b(brown|chocolate|coffee)\b/i],
];
const DARK_WISH = /\b(dark|black|kala|kaala|night|andhera)\b|काला|ડાર્ક|કાળો/i;
const LIGHT_WISH = /\b(light|white|safed|halka|bright|ujla)\b|सफेद|સફેદ/i;
const COLOUR_TOPIC = /colou?r|kalar|rang\b|रंग|રંગ|palette|theme/i;
const DISLIKE = /pasand nahi|nahi pasand|accha nahi|achha nahi|ghatiya|bekar|bakwas|kharab|ugly|boring|change|badal|alag|different|other|don'?t (?:like|liked)|didn'?t like|not like|hate|pasand nai|nathi gamyo|nathi gamtu|ગમ્યો નથી|ગમતો નથી|पसंद नहीं/i;
// Ready palettes: a light ground with one strong accent, or a dark ground with a warm accent. Never violet (#7c3aed-ish).
const WISH_PAL = {
  red: { accent: "#b91c1c", bg: "#fdf7f4" }, green: { accent: "#166534", bg: "#edf3ea", ink: "#14321f" }, blue: { accent: "#1d4ed8", bg: "#f6f8fd" },
  navy: { accent: "#203a63", bg: "#eaf0f8", ink: "#142b49" }, teal: { accent: "#0f766e", bg: "#e6f2f0", ink: "#0f3b37" }, black: { accent: "#e0a43a", dark: true },
  gold: { accent: "#b8862f", bg: "#fbf7ee" }, maroon: { accent: "#7c2438", bg: "#f7ebdd", ink: "#57202b" }, pink: { accent: "#be185d", bg: "#fdf6f8" },
  purple: { accent: "#6b2152", bg: "#faf5f8" }, yellow: { accent: "#ca8a04", bg: "#fffbeb" }, orange: { accent: "#c2410c", bg: "#fff8f1" },
  brown: { accent: "#7c4a21", bg: "#f9f5ef" },
};
// Rotation for "not this colour" with no colour named: far apart on the wheel, one dark option in the middle.
const ROTATION = ["green", "maroon", "black", "navy", "teal", "gold"];
const hueOf = (hex) => {
  const n = parseInt(String(hex).slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};
const hueGap = (a, b) => { const d = Math.abs(hueOf(a) - hueOf(b)); return Math.min(d, 360 - d); };
// Harsh review round 2: "dark green rakho" made the whole page dark, "halka green" gave the same dark green, "black text"
// made a black page, and "pehle wala colour better tha" moved on to yet another colour.
const PREV_WISH = /pehle? ?wala|pehla wala|pichla|pichhla|previous|earlier one|old one|purana wala|પહેલા વાળો|पहले वाला/i;
const BLACK_TEXT = /\b(?:black|kala|kaala)\s+(?:colou?r\s+)?(?:ka\s+|ke\s+|ki\s+)?(?:text|font|letters?|akshar)|\b(?:text|font|letters?)\s+(?:\w+\s+)?(?:black|kala|kaala)/i;
const SHADE_BEFORE = { dark: /(?:dark|gehr[aie]|deep|ghat[aio])\s+(?:sa\s+|si\s+)?$/i, light: /(?:light|halk[aie]|soft|pastel|fik[aie])\s+(?:sa\s+|si\s+)?$/i };
const SHADE_AFTER = { dark: /^\s+(?:thod[aio]\s+|zara\s+|થોડો\s+|थोड़ा\s+)?(?:dark|gehr[aie]|ઘાટ)/i, light: /^\s+(?:thod[aio]\s+|zara\s+|થોડો\s+|थोड़ा\s+)?(?:light|halk[aie]|soft|હળવ|हल्क)/i };
/** "dark green" / "green thoda halka": the shade said next to a colour ("dark" | "light" | null). */
function shadeOf(notes, name) {
  const re = (COLOUR_WORDS.find(([n]) => n === name) || [])[1];
  const m = re && notes.match(re);
  if (!m) return null;
  const i = notes.indexOf(m[0]);
  const before = notes.slice(Math.max(0, i - 24), i), after = notes.slice(i + m[0].length, i + m[0].length + 24);
  for (const s of ["light", "dark"]) if (SHADE_BEFORE[s].test(before) || SHADE_AFTER[s].test(after)) return s;
  return null;
}
const mixHex = (a, b, t) => {
  const p = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const [x, y] = [p(a), p(b)];
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
};

/** Which colour the owner asked for, from card.preview_notes: { name, palette } or null. `current` = the accent the page would use. */
export function colourWish(card = {}, current = "#c2410c") {
  const notes = String(card.preview_notes || "").toLowerCase();
  // card._force: they picked a theme from the 3-option image (sitara.mjs sendThemes).
  if (card._force && WISH_PAL[card._force]) return { name: card._force, palette: { ...WISH_PAL[card._force] } };
  // card._rotate: they tapped "Another colour" under the preview (sitara.mjs): rotate, whatever the notes say.
  if (!notes.trim() && !card._rotate) return null;
  const said = [];
  for (const [name, re] of COLOUR_WORDS) {
    const m = notes.match(re);
    if (!m) continue;
    // "orange nahi", "no orange", "orange mat": a colour they are pushing AWAY from, not a request for it.
    const i = notes.indexOf(m[0]);
    const around = notes.slice(Math.max(0, i - 14), i + m[0].length + 14);
    // "nahi" BEFORE a colour usually ends the last clause ("ye pasand nahi, green karo"), so only no / not / without /
    // bina directly before it negates; after it, "nahi / mat / not" within one word ("orange bilkul nahi").
    const negated = new RegExp(`\\b${NEG_BEFORE}\\s+${m[0]}|${m[0]}\\s+(?:\\w+\\s+)?${NEG_AFTER}\\b`, "i").test(around);
    said.push({ name, negated });
  }
  const last = card._last_palette || null;
  // "pehle wala colour better tha": back to the palette shown before the last one (harsh review round 2).
  if (!card._rotate && PREV_WISH.test(notes) && last?.seen?.length >= 2) {
    const prev = last.seen[last.seen.length - 2];
    if (WISH_PAL[prev]) return { name: prev, palette: { ...WISH_PAL[prev] } };
    if (prev === "default") return null;
  }
  // "black text" / "text black karo": the text colour, not a black page; ignored here (the page text is already dark).
  const textBlack = BLACK_TEXT.test(notes);
  const wanted = said.filter((s) => !s.negated && !(s.name === "black" && textBlack)).map((s) => s.name);
  const avoided = new Set(said.filter((s) => s.negated).map((s) => s.name));
  if (wanted.length && !card._rotate) {
    const main = wanted.find((w) => w !== "black") || "black";
    // "dark green" / "gehra green" is a shade of the accent; "halka green" / "light green" a lighter one. Only "black",
    // or "dark" said about the page or theme (not next to a colour), makes the page dark.
    const shade = shadeOf(notes, main);
    const darkWish = wanted.includes("black") || (shade !== "dark" && DARK_WISH.test(notes) && !LIGHT_WISH.test(notes));
    const p = { ...WISH_PAL[main] };
    if (shade && main !== "black") p.accent = mixHex(p.accent, shade === "light" ? "#ffffff" : "#000000", shade === "light" ? 0.32 : 0.3);
    const name = `${darkWish && main !== "black" ? "black-" : ""}${shade && main !== "black" ? `${shade}-` : ""}${main}`;
    return { name, palette: darkWish ? { accent: main === "black" ? "#e0a43a" : p.accent, dark: true } : p };
  }
  if (!card._rotate && !textBlack && DARK_WISH.test(notes.replace(/\b(?:no|not|without|bina)\s+(?:black|dark)|(?:black|dark)\s+(?:nahi|nahin|nai|mat|not)/g, " ")) && COLOUR_TOPIC.test(notes)) return { name: "black", palette: { ...WISH_PAL.black } };
  // "black nahi, white background": they want the light page back, not a new accent.
  if (!card._rotate && avoided.has("black") && avoided.size === 1 && LIGHT_WISH.test(notes)) return null;
  // "orange nahi chahiye" names only a colour to drop: that is a dislike too.
  if (!card._rotate && !avoided.size && !(COLOUR_TOPIC.test(notes) && DISLIKE.test(notes))) return null;
  // A dislike without a colour: the first rotation palette far from what they saw (and not the one before).
  const seen = last?.accent || current;
  // Every palette already shown in this chat (last.seen, kept by sitara.mjs) is skipped first, so a third "another
  // colour" never brings back the first one; when all were shown, only the last one is skipped.
  const shown = new Set([last?.name, ...(last?.seen || [])].filter(Boolean));
  const fits = (n, skip) => !skip.has(n) && !avoided.has(n) && (WISH_PAL[n].dark ? !last?.dark : hueGap(WISH_PAL[n].accent, seen) > 70);
  const pick = ROTATION.find((n) => fits(n, shown)) || ROTATION.find((n) => fits(n, new Set([last?.name]))) || "green";
  return { name: pick, palette: { ...WISH_PAL[pick] } };
}

/** Three themes for the second colour rejection (harsh review round 2): never one already shown, clearly apart. */
export function themeChoices(card = {}, current = "#c2410c") {
  const last = card._last_palette || null;
  const shown = new Set([last?.name, ...(last?.seen || [])].filter(Boolean));
  const seenAccent = last?.accent || current;
  const out = [];
  for (const n of [...ROTATION, "purple", "blue", "brown", "pink"]) {
    if (out.length >= 3 || shown.has(n)) continue;
    const p = WISH_PAL[n];
    if (!p.dark && hueGap(p.accent, seenAccent) < 40) continue;
    if (out.some((o) => !WISH_PAL[o].dark && !p.dark && hueGap(WISH_PAL[o].accent, p.accent) < 40)) continue;
    out.push(n);
  }
  return out;
}

/** A full page palette from a wish: light (bg + accent) or dark (warm dark ground). */
export function wishPalette(w) {
  const a = w.palette.accent;
  if (w.palette.dark) {
    return { bg: "#121110", ink: "#f4efe6", muted: "#b5ab9c", line: "#2e2a25", card: "#1b1916", accent: a, soft: mix("#121110", a, 0.16), hi: a, dark: true };
  }
  const bg = w.palette.bg || "#ffffff";
  // A theme can carry its own text colour (debate round 3: maroon and navy looked like the same page with another accent).
  return { bg, ink: w.palette.ink || "#171512", muted: "#5f5850", line: mix("#e7e1d8", a, 0.12), card: "#ffffff", accent: a, soft: mix(bg, a, 0.1), hi: a, dark: false };
}

const POSITIONING = /\b(luxury|bridal studio|premium|signature|fine dining|boutique|couture|atelier|maison)\b/i;
const DENSE_TRADES = /\b(clinic|dentist|dental|doctor|hospital|diagnostic|coaching|tuition|classes|school|academy|chartered accountant|\bca\b|legal|lawyer|advocate|wholesale|wholesaler|manufacturer|distributor)\b/i;

/** A personal portfolio (student, job seeker, freelancer) rather than a shop: no prices, hours or map on it. */
export function isPortfolio(card = {}) {
  return card.person_type === "individual" || /\b(recruiter|hiring|employer|hr team|clients? for my work)\b/i.test(String(card.audience || ""))
    || /\b(portfolio|resume|cv)\b/i.test(String(card.wants || ""));
}
/** Their own style asked for "maximal" (rich colour, pattern, everything on show). */
export const isMaximal = (card = {}) => /^max|rich|colou?rful|bold|festive/.test(String(card.style || "").toLowerCase());
// A light state motif on a maximal page (a pattern band, never a fake photo): Gujarat / Rajasthan bandhani dots, the north
// a jaali lattice, the south kolam dots, else bandhani.
const MOTIF = { GJ: "bandhani", RJ: "bandhani", DL: "jaali", UP: "jaali", PB: "jaali", MH: "jaali", TN: "kolam", KL: "kolam", KA: "kolam", TG: "kolam", WB: "kolam" };
function motifCss(kind, accent, light) {
  if (kind === "jaali") return `background:${accent};background-image:repeating-linear-gradient(45deg,${light} 0 2px,transparent 2px 12px),repeating-linear-gradient(-45deg,${light} 0 2px,transparent 2px 12px)`;
  if (kind === "kolam") return `background:${accent};background-image:radial-gradient(circle,${light} 1.6px,transparent 2.2px),radial-gradient(circle,transparent 4px,${light} 4.6px,transparent 5.4px);background-size:14px 14px,28px 28px`;
  return `background:${accent};background-image:radial-gradient(circle,${light} 2px,transparent 2.7px),radial-gradient(circle,${light} 1.2px,transparent 1.8px);background-size:13px 13px,13px 13px;background-position:0 0,6.5px 6.5px`;
}

/** The density family for this card in this market (design-by-market.md rules 1-4). */
export function chooseDensity(card = {}, m = marketFor(card)) {
  // Owner 2026-12-03: the page follows the PERSON. Their own style (card.style, asked at most once) wins; a portfolio for
  // recruiters / clients is always the quiet one-column page.
  const style = String(card.style || "").toLowerCase();
  if (/^min|simple|clean/.test(style)) return { density: "minimal", why: "their style" };
  if (/^max|rich|colou?rful|bold|festive/.test(style)) return { density: "dense", why: "their style (maximal)" };
  if (isPortfolio(card)) return { density: "minimal", why: "portfolio" };
  const notes = String(card.preview_notes || "");
  for (const [d, re] of ASK_LOOK) if (re.test(notes)) return { density: d, why: "owner asked" };
  const who = [card.business_type, card.business_name, card.wants, ...(card.facts || [])].join(" ");
  if (POSITIONING.test(who)) return { density: "premium", why: "positioning" };
  const trade = [card.business_type, card.business_name].join(" ");
  if (DENSE_TRADES.test(trade) || (/restaurant|izakaya|diner|cafe|café|dhaba/i.test(trade) && (card.services || []).length >= 6)) return { density: "dense", why: "trade" };
  if ((card.services || []).length === 1) return { density: "minimal", why: "single offer" };
  return { density: m.density, why: `market (${m.source})` };
}

/** The market for a memory card: density, CTA kind, currency, number locale, label language. Knowledge files win. */
export function marketFor(card = {}) {
  const iso = isoOf(card.country, card.city) || (IN_PLACES.test(`${card.city} ${card.area}`) ? "IN" : null);
  const base = { iso: iso || "XX", ...(FALLBACK[iso] || DEFAULT_MARKET) };
  let design = null;
  let source = "fallback";
  if (iso) {
    const c = readJson(join(KDIR, "countries", `${iso}.json`));
    if (c?.design) { design = c.design; source = `countries/${iso}.json`; }
    const cur = typeof c?.currency === "string" ? c.currency : c?.currency?.code || c?.price_band_local?.currency;
    if (cur && /^[A-Z]{3}$/.test(cur)) base.cur = cur;
    const lang = String(c?.languages?.[0] || "").toLowerCase();
    if (!base.lang && /japanese/.test(lang)) base.lang = "ja";
  }
  if (iso === "IN") {
    // State card (knowledge.mjs matches state, city and area to the 11 in-states cards).
    let s = null;
    try { s = stateCard(card); } catch { s = null; }
    if (s?.card?.design) { design = { ...(design || {}), ...s.card.design }; source = s.file; }
    else { const o = stateDesign(card); if (o) { design = { ...(design || {}), ...o }; source = `countries/${o._src}`; } }
    // Indian city pages stay English (design-by-market.md); their own language shows in copy.local_line only.
  }
  if (design) {
    const d = String(design.density || "").toLowerCase();
    if (DENSITIES.includes(d)) base.density = d;
    const cta = CTA_WORDS.find(([, re]) => re.test(String(design.cta_style || "")));
    if (cta) base.cta = cta[0];
    const app = String(design.cta_style || "").match(/kakao\w*|naver|zalo|messenger/i);
    if (app) base.app = app[0].replace(/^kakao\w*/i, "KakaoTalk").replace(/^naver/i, "Naver").replace(/^zalo/i, "Zalo").replace(/^messenger/i, "Messenger");
    if (/lively|bright|vivid|bold|vibrant|confident accent colours/i.test(String(design.palette_hint || ""))) base.vivid = true;
    base.palette_hint = design.palette_hint || "";
    base.photo_style = design.photo_style || "";
    base.text_amount = design.text_amount || "";
  }
  return { ...base, source };
}

// ---------------------------------------------------------------------------------------------------------------------
// Fonts (base64, embedded: the worker renders from a string with no network).
// ---------------------------------------------------------------------------------------------------------------------
const FONT_FILES = {
  fraunces: [join(here, "assets", "fonts", "fraunces.woff2"), "Fraunces", "400 700", "normal"],
  "fraunces-i": [join(here, "assets", "fonts", "fraunces-italic.woff2"), "Fraunces", "400 600", "italic"],
  instrument: [join(here, "assets", "fonts", "instrument-serif.woff2"), "Instrument Serif", "400", "normal"],
  "instrument-i": [join(here, "assets", "fonts", "instrument-serif-italic.woff2"), "Instrument Serif", "400", "italic"],
  bricolage: [join(here, "assets", "fonts", "bricolage.woff2"), "Bricolage Grotesque", "500 800", "normal"],
  manrope: [join(here, "assets", "fonts", "manrope.woff2"), "Manrope", "400 800", "normal"],
  dm: [join(here, "..", "..", "src", "fonts", "dm-sans-400-600.woff2"), "DM Sans", "400 600", "normal"],
  mona: [join(here, "..", "..", "src", "fonts", "mona-sans-600-800.woff2"), "Mona Sans", "600 800", "normal"],
};
// Devanagari + Gujarati (owner 2026-12-03: Hindi / Gujarati pages). Noto Sans / Serif Devanagari and Gujarati, SIL Open
// Font License 1.1 (Google Fonts, script subsets, variable weight 400-700). They are added UNDER each Latin family's own
// name with a unicode-range, so "Fraunces" headlines get Noto Serif for Hindi words and "DM Sans" text gets Noto Sans,
// with no change to any template's font stack. Without them a Linux server would draw tofu boxes.
const INDIC = {
  serif: { deva: join(here, "assets", "fonts", "noto-serif-devanagari.woff2"), gujr: join(here, "assets", "fonts", "noto-serif-gujarati.woff2") },
  sans: { deva: join(here, "assets", "fonts", "noto-sans-devanagari.woff2"), gujr: join(here, "assets", "fonts", "noto-sans-gujarati.woff2") },
};
const RANGE = { deva: "U+0900-097F,U+1CD0-1CF9,U+200C-200D,U+25CC,U+A830-A839,U+A8E0-A8FF", gujr: "U+0A80-0AFF,U+200C-200D,U+25CC,U+A830-A839" };
// Which scripts the page being rendered uses (set by previewPageHtml from the card and the copy).
let SCRIPTS_USED = { deva: false, gujr: false };
const fontCache = new Map();
const b64 = (file) => { if (!fontCache.has(file)) fontCache.set(file, existsSync(file) ? readFileSync(file).toString("base64") : ""); return fontCache.get(file); };
function indicFaces(family, kind) {
  return Object.entries(RANGE).filter(([s]) => SCRIPTS_USED[s]).map(([s, range]) => {
    const data = b64(INDIC[kind][s]);
    return data ? `@font-face{font-family:"${family}";src:url(data:font/woff2;base64,${data}) format("woff2");font-weight:400 800;font-style:normal;font-stretch:50% 200%;unicode-range:${range};font-display:block}` : "";
  }).join("\n");
}
function fontFaces(ids) {
  const families = [...new Set(ids.map((id) => FONT_FILES[id]).filter(Boolean).map((f) => f[1]))];
  const indic = families.map((fam) => indicFaces(fam, /Fraunces|Instrument/.test(fam) ? "serif" : "sans")).join("\n");
  // Indic faces come AFTER the Latin ones: the later face is tried first for a character inside its range.
  return ids.map((id) => {
    const f = FONT_FILES[id];
    if (!f || !existsSync(f[0])) return "";
    if (!fontCache.has(id)) fontCache.set(id, readFileSync(f[0]).toString("base64"));
    const stretch = id === "mona" ? "font-stretch:100% 125%;" : "";
    return `@font-face{font-family:"${f[1]}";src:url(data:font/woff2;base64,${fontCache.get(id)}) format("woff2");font-weight:${f[2]};font-style:${f[3]};${stretch}font-display:block}`;
  }).join("\n") + "\n" + indic;
}
// Script fallbacks so Devanagari, Gujarati, Arabic and Japanese never fall to a tofu box.
const SCRIPTS = `"Nirmala UI","Yu Gothic UI","Yu Gothic","Meiryo","Dubai","Segoe UI",system-ui,sans-serif`;

// ---------------------------------------------------------------------------------------------------------------------
// Photographs: licensed stand-ins only where they truly fit (assets/photos/index.json + the older set). Never a wrong one.
// ---------------------------------------------------------------------------------------------------------------------
const LEGACY = [
  { id: "mehndi", file: join(here, "assets", "beauty-mehndi.webp"), family: "beauty", tags: ["bridal", "mehndi", "india", "salon"], role: "hero", focus: "50% 50%", tone: "mid" },
  { id: "thali", file: join(here, "assets", "food-thali.webp"), family: "food", tags: ["india", "thali", "restaurant"], role: "hero", focus: "50% 50%", tone: "mid" },
  { id: "salon", file: join(here, "..", "..", "public", "photos", "salon-interior.webp"), family: "beauty", tags: ["salon", "hair"], role: "hero", focus: "45% 50%", tone: "light" },
  { id: "basin", file: join(here, "..", "..", "public", "photos", "salon-basin.webp"), family: "beauty", tags: ["salon", "hair"], role: "detail", focus: "50% 50%", tone: "light" },
  { id: "classroom", file: join(here, "..", "..", "public", "photos", "coaching-classroom.webp"), family: "education", tags: ["classroom", "coaching"], role: "hero", focus: "50% 50%", tone: "light" },
  { id: "chairs", file: join(here, "..", "..", "public", "photos", "coaching-chairs.webp"), family: "education", tags: ["classroom", "coaching"], role: "detail", focus: "50% 50%", tone: "light" },
  { id: "textile", file: join(here, "..", "..", "public", "photos", "hero-textile-shop.webp"), family: "retail", tags: ["textile", "sari", "india"], role: "hero", focus: "50% 50%", tone: "mid" },
  { id: "showroom", file: join(here, "..", "..", "public", "photos", "showroom-interior.webp"), family: "retail", tags: ["furniture"], role: "hero", focus: "50% 50%", tone: "light" },
  { id: "dining", file: join(here, "..", "..", "public", "photos", "showroom-dining.webp"), family: "retail", tags: ["furniture"], role: "detail", focus: "50% 50%", tone: "light" },
];
let photoIndex = null;
function photos() {
  if (photoIndex) return photoIndex;
  const list = readJson(join(here, "assets", "photos", "index.json")) || [];
  photoIndex = [...list.map((p) => ({ ...p, file: join(here, p.file) })), ...LEGACY].filter((p) => existsSync(p.file));
  return photoIndex;
}
const photoData = new Map();
function dataUri(p) {
  if (!photoData.has(p.id)) photoData.set(p.id, `data:image/webp;base64,${readFileSync(p.file).toString("base64")}`);
  return photoData.get(p.id);
}

// Words in the card -> photo tags. A tag must match for trades whose photos are specific (a lawyer never gets wiring).
const TAG_WORDS = [
  [/ramen|noodle|soba|udon/, ["ramen"]], [/sushi|sashimi/, ["sushi"]], [/japan|izakaya|teishoku|bento|yakitori|tonkatsu|日本|ラーメン/, ["japan"]],
  [/sweet|mithai|mithaa?i|kaju|halwai|ladd?oo|barfi|peda|farsan|namkeen|jalebi|mishtan/, ["mithai"]],
  [/thali|dhaba|bhojan|tiffin|mess|indian restaurant|biryani|pure veg/, ["thali"]], [/restaurant|izakaya|diner|eatery|canteen/, ["restaurant"]],
  // S5 2026-12-05: a South Indian + Gujarati family restaurant only had the plain thali photo (the friend's test chat).
  [/south indian|dosa|dosai|idli|uttapam|udupi|vada sambar/, ["dosa"]], [/gujarati|gujrati|kathiyawadi|kathiawadi|ગુજરાતી/, ["gujarati"]],
  [/dentist|dental|teeth|tooth|orthodont|implant|smile/, ["dentist"]],
  [/boutique|couture|gown|abaya|kaftan|jalabiya|designer wear|bridal wear|fashion/, ["boutique"]], [/abaya|kaftan|jalabiya|modest/, ["abaya"]],
  [/ankara|aso ?ebi|wax print|lace|african print|fabric|textile/, ["ankara"]], [/sari|saree|kurti|dupatta|chaniya|lehenga/, ["textile"]],
  [/electric|elektr|wiring|rewir|switchboard|inverter|breaker|solar/, ["electrician"]],
  [/gym|fitness|crossfit|workout|strength|bodybuild|personal train/, ["gym"]],
  [/salon|parlou?r|beauty|spa|unisex/, ["salon"]], [/hair|हेयर|હેર/, ["salon", "hair"]], [/makeup|make-up|cosmetic|मेकअप|મેકઅપ/, ["makeup"]], [/nail|manicure|pedicure|नेल|નેઇલ|નેલ/, ["nails"]],
  // Hindi / Gujarati words too: the copy's service titles are in the page language (v2 pairs a service with its photo).
  [/bridal|bride|mehndi|mehendi|henna|dulhan|ब्राइडल|दुल्हन|मेहंदी|બ્રાઇડલ|દુલ્હન|મહેંદી/, ["bridal", "mehndi"]],
  [/coaching|tuition|classes|academy|institute|school|tutor/, ["classroom", "coaching"]], [/furniture|sofa|interior|decor/, ["furniture"]],
  // S3 2026-12-05: a car rental, a CA firm and a family clinic had no photograph at all (type-led pages with a giant letter).
  [/car rental|rent a car|self.?drive|taxi|cab service|cabs|travels|car hire|chauffeur/, ["car"]],
  [/chartered accountant|accountan|bookkeep|tax consult|audit|gst/, ["accounts"]],
  [/clinic|doctor|physician|general practi|paediatric|pediatric|polyclinic|medical cent/, ["clinic"]],
];
/** Photo tags a piece of text points at (v2 pairs a featured service with the photograph of the same thing). */
export function tagsIn(text) {
  const s = new Set();
  for (const [re, add] of TAG_WORDS) if (re.test(norm(text))) add.forEach((x) => s.add(x));
  return s;
}
// Trades whose photographs only fit when a tag matches (else no photograph: a type-led hero).
const STRICT = new Set(["services", "retail", "food", "health"]);

/** Ordered stand-ins for this business: [hero, ...details] (may be empty). */
// A photograph that needs one of these tags (else it is never dealt), or that may lead only when its subject IS the trade.
const JP = ["japan", "ramen", "sushi"];
const AVOID = { "retail-boutique-1": ["ankara"], "retail-boutique-2": ["ankara"], "retail-boutique-3": ["ankara"],
  "health-clinic-1": ["dentist"], "health-clinic-2": ["dentist"], "health-clinic-3": ["dentist"] };
const NEEDS = { "retail-asooke-1": ["ankara"], "retail-asooke-2": ["ankara"], "retail-asooke-3": ["ankara"], "retail-abaya-1": ["abaya", "gulf"], "retail-abaya-2": ["abaya", "gulf"], "food-ramen-1": JP, "food-teishoku-1": JP, "food-sushi-1": JP,
  "food-jp-room-1": JP, "food-jp-counter-1": JP, "food-mithai-1": ["mithai"], "food-mithai-2": ["mithai"], "food-mithai-3": ["mithai"], "food-mithai-4": ["mithai"],
  thali: ["thali"], "food-gthali-1": ["thali"], "food-gthali-2": ["thali"], "food-dosa-1": ["dosa"], "retail-ankara-1": ["ankara"], "retail-ankara-2": ["ankara"],
  // A family clinic never gets a dental chair; a dentist never gets the GP's stethoscope (AVOID below).
  "health-dental-1": ["dentist"], "health-dental-2": ["dentist"], "health-dental-3": ["dentist"],
  "health-clinic-1": ["clinic"], "health-clinic-2": ["clinic"], "health-clinic-3": ["clinic"],
  "services-car-1": ["car"], "services-car-2": ["car"], "services-accounts-1": ["accounts"], "services-accounts-2": ["accounts"] };
const HERO_IF = { mehndi: ["bridal", "mehndi"], "beauty-nails-1": ["nails"], "beauty-palette-1": ["makeup"], "beauty-brushes-1": ["makeup"], "beauty-brushes-2": ["makeup", "salon"] };

/** Ordered stand-ins for this business: [hero, ...details] (may be empty). What the business IS weighs 3, its country 2, a service 1. */
export function photosFor(card, family, iso, copy = {}) {
  const tagsOf = (text) => { const s = new Set(); for (const [re, add] of TAG_WORDS) if (re.test(text)) add.forEach((x) => s.add(x)); return s; };
  const typeTags = tagsOf(norm([card.business_type, card.business_name].join(" ")));
  const svcTags = tagsOf(norm([...(card.services || []), ...(copy.services || []).map((s) => s.title)].join(" ")));
  const land = new Set();
  if (iso === "JP" && family === "food") land.add("japan");
  if (iso === "IN" && family === "food" && !typeTags.has("mithai")) land.add("thali");
  if (["AE", "SA", "QA", "KW", "BH", "OM"].includes(iso) && (typeTags.has("boutique") || svcTags.has("boutique"))) land.add("gulf");
  if (["NG", "GH", "KE"].includes(iso) && family === "retail") land.add("ankara");
  if (iso === "IN" && family === "beauty") land.add("india");
  if (family === "beauty") typeTags.add("salon");
  // "textile" / "fabric" also tags West African prints: an Indian saree or textile shop showed ankara photos (lab
  // 2026-12-03). In India the tag stays only when they really sell African prints.
  const african = /ankara|aso ?ebi|wax print|african/.test(norm([card.business_type, card.business_name, ...(card.services || [])].join(" ")));
  if (iso === "IN" && !african) { typeTags.delete("ankara"); svcTags.delete("ankara"); }
  const all = new Set([...typeTags, ...svcTags, ...land]);
  const scored = photos()
    .filter((p) => p.family === family && (!NEEDS[p.id] || NEEDS[p.id].some((x) => all.has(x))) && !(AVOID[p.id] || []).some((x) => all.has(x)))
    .map((p) => ({ p, s: p.tags.reduce((n, x) => n + (typeTags.has(x) ? 3 : 0) + (land.has(x) ? 2 : 0) + (svcTags.has(x) && !typeTags.has(x) ? 1 : 0), 1) }))
    .filter(({ s }) => s >= 4 || (!STRICT.has(family) && s >= 2))
    .sort((a, b) => b.s - a.s);
  if (!scored.length) return [];
  const canLead = ({ p }) => p.role === "hero" && (!HERO_IF[p.id] || HERO_IF[p.id].some((x) => typeTags.has(x)));
  const hero = scored.find(canLead) || scored[0];
  const rest = scored.filter((x) => x !== hero);
  return [hero, ...rest].map(({ p }) => ({ id: p.id, src: dataUri(p), focus: p.focus || "50% 50%", tone: p.tone || "mid", author: p.author || "", licence: p.licence || "", tags: p.tags || [] }));
}

// ---------------------------------------------------------------------------------------------------------------------
// Sample prices, hours, payments (labelled "sample" on the page).
// ---------------------------------------------------------------------------------------------------------------------
// Local-service price level per currency (what a local customer pays for the same small service, not an FX rate).
const LEVEL = { USD: 1, CAD: 1.3, AUD: 1.4, NZD: 1.5, GBP: 0.8, EUR: 0.9, CHF: 1, SEK: 10, NOK: 10, DKK: 6.5, INR: 10, PKR: 120, BDT: 45,
  NPR: 55, LKR: 120, JPY: 110, KRW: 1100, CNY: 5, TWD: 25, HKD: 6, THB: 25, SGD: 1.2, MYR: 3, IDR: 9000, AED: 2.6, SAR: 2.6, QAR: 2.6,
  KWD: 0.22, BHD: 0.28, OMR: 0.28, NGN: 160, GHS: 6, KES: 70, ZAR: 9, BRL: 2.8, MXN: 10 };
// Per trade: four main services (by tier: low, mid, mid-high, high) in USD of local price level, plus extras for dense menus.
const LADDER = {
  beauty: [25, 45, 90, 220], food: [9, 13, 18, 28], education: [40, 60, 85, 120], retail: [20, 40, 75, 140],
  health: [60, 95, 140, 450], fitness: [12, 35, 60, 90], services: [45, 75, 140, 260],
};
const EXTRAS = {
  beauty: [["Threading", 6], ["Hair spa", 30], ["Manicure", 15], ["Pedicure", 20]],
  food: [["Lunch set", 11], ["Side plate", 5], ["Takeaway box", 10], ["Party order (per head)", 14]],
  education: [["Demo class", 0], ["Weekend batch", 50], ["Test series", 25], ["Study material", 15]],
  retail: [["Gift wrap", 3], ["Alterations", 10], ["Gift card", 25], ["Custom order", 90]],
  health: [["Consultation", 40], ["X-ray", 35], ["Follow-up visit", 25], ["Emergency visit", 90]],
  fitness: [["Day pass", 10], ["Personal session", 30], ["Diet plan", 25], ["Group class", 12]],
  services: [["Call-out visit", 40], ["Safety check", 70], ["Socket / switch fit", 30], ["Fault finding", 60]],
};
const EXTRAS_JP_FOOD = [["Gyoza (6)", 5], ["Karaage", 6], ["Rice / extra noodles", 2], ["Draft beer", 5]];
const EXTRAS_JP_FOOD_JA = [["餃子（6個）", 5], ["唐揚げ", 6], ["ライス・替え玉", 2], ["生ビール", 5]];
const EXTRAS_SWEETS = [["Gift box (500 g)", 45], ["Farsan (250 g)", 12], ["Dry-fruit sweets (500 g)", 75], ["Sugar-free range (500 g)", 60]];
const LADDER_SWEETS = [45, 70, 110, 150]; // per kg (farsan ... dry-fruit sweets)
const LADDER_RAMEN = [9, 10, 12, 13.5]; // a bowl of ramen is a narrow band (about 1,000-1,500 yen)
const HIGH = /bridal|wedding|package|complete|full|install|rewir|panel|board|whitening|implant|braces|crown|root canal|annual|year|party|catering|custom|collection|couture|premium|deluxe|course|platter|box|hamper|personal|measure|bespoke|lace|kaju|dry.?fruit|tsukemen|set\b|セット|定食|つけ麺|コース|盛り合わせ/;
const LOW = /cut|trim|thread|consult|check|visit|day pass|single|basic|repair|clean|demo|class|small|kids|side|tea|snack|sample|starter|wash|farsan|namkeen|khaman|gathiya|fault|print|餃子|ギョーザ|ライス|トッピング|サイド/;

function nice(x, cur) {
  if (x <= 0) return 0;
  if (cur === "INR" || cur === "PKR" || cur === "NPR" || cur === "BDT" || cur === "LKR") {
    if (x < 100) return Math.max(10, Math.round(x / 10) * 10);
    return x < 1000 ? Math.round(x / 50) * 50 - 1 : Math.round(x / 100) * 100 - 1;
  }
  if (cur === "JPY" || cur === "KRW" || cur === "IDR") return Math.round(x / (cur === "JPY" ? 100 : cur === "KRW" ? 1000 : 1000)) * (cur === "JPY" ? 100 : 1000);
  if (cur === "NGN") return x < 20000 ? Math.round(x / 500) * 500 : Math.round(x / 1000) * 1000;
  if (x < 20) return Math.round(x);
  return x < 100 ? Math.round(x / 5) * 5 : Math.round(x / 10) * 10;
}
function money(x, m) {
  const cur = m.cur;
  if (x === 0) return "Free";
  try {
    const s = new Intl.NumberFormat(m.loc || "en-US", { style: "currency", currency: cur, maximumFractionDigits: 0, minimumFractionDigits: 0, currencyDisplay: cur === "AED" || cur === "SAR" || cur === "QAR" ? "code" : "narrowSymbol" }).format(x);
    return s.replace(/ /g, " ").replace("￥", "¥");
  } catch { return `${cur} ${x}`; }
}

function hoursFor(family, m, sweets) {
  const h = (a) => (m.h12 ? a.replace(/(\d{1,2}):(\d{2})/g, (_, H, M) => { const n = +H % 24; return `${((n + 11) % 12) + 1}${M === "00" ? "" : ":" + M} ${n < 12 ? "am" : "pm"}`; }) : a);
  if (family === "food" && m.iso === "JP") return [["Lunch", h("11:00–15:00")], ["Dinner", h("17:00–22:00")], ["Closed", "Wednesday"]];
  const T = {
    beauty: [["Mon – Sat", "10:00–20:00"], ["Sunday", "10:00–14:00"]],
    food: sweets ? [["Every day", "8:00–22:00"]] : [["Every day", "11:00–23:00"]],
    education: [["Mon – Sat", "7:00–21:00"]],
    retail: [["Mon – Sat", "10:00–21:00"], ["Sunday", "11:00–19:00"]],
    health: [["Mon – Fri", "8:00–17:00"], ["Saturday", "9:00–13:00"]],
    fitness: [["Mon – Sat", "6:00–22:00"], ["Sunday", "7:00–12:00"]],
    services: [["Mon – Fri", "7:30–18:00"], ["Saturday", "8:00–13:00"]],
  };
  return (T[family] || T.services).map(([d, t]) => [d, h(t)]);
}
const PAY = { IN: ["UPI", "Cards", "Cash"], JP: ["Cash", "Cards", "IC / QR"], US: ["Cards", "Apple Pay", "Insurance"], AE: ["Cards", "Apple Pay", "Cash"],
  DE: ["EC card", "Cash", "Invoice"], NG: ["Transfer", "POS", "Cash"], GB: ["Cards", "Contactless", "Cash"] };

// ---------------------------------------------------------------------------------------------------------------------
// Labels: English plus a small label in the local language where the market reads one.
// ---------------------------------------------------------------------------------------------------------------------
const LABELS = {
  services: { en: "Services & prices", food: "Menu", retail: "Collection", ja: "メニュー", ar: "خدماتنا", de: "Leistungen", fr: "Services", es: "Servicios", pt: "Serviços", hi: "सेवाएँ", gu: "સેવાઓ" },
  why: { en: "Why people choose us", ja: "こだわり", ar: "لماذا نحن", de: "Warum wir", fr: "Pourquoi nous", es: "Por qué nosotros", pt: "Por que nós", hi: "हमें क्यों चुनें", gu: "અમને કેમ પસંદ કરો" },
  about: { en: "About us", ja: "私たちについて", ar: "من نحن", de: "Über uns", fr: "À propos", es: "Sobre nosotros", pt: "Sobre nós", hi: "हमारे बारे में", gu: "અમારા વિશે" },
  visit: { en: "Visit us", ja: "アクセス", ar: "زورونا", de: "Anfahrt", fr: "Nous trouver", es: "Visítanos", pt: "Visite-nos", hi: "हमसे मिलें", gu: "અમારી મુલાકાત લો" },
  hours: { en: "Opening hours", ja: "営業時間", ar: "ساعات العمل", de: "Öffnungszeiten", fr: "Horaires", es: "Horario", pt: "Horário", hi: "समय", gu: "સમય" },
  steps: { en: "How it works", ja: "ご予約の流れ", ar: "كيف تحجز", de: "So geht's", fr: "Comment ça marche", es: "Cómo funciona", pt: "Como funciona", hi: "कैसे", gu: "કેવી રીતે" },
  contact: { en: "Get in touch", ja: "ご予約・お問い合わせ", ar: "تواصل معنا", de: "Kontakt", fr: "Contact", es: "Contacto", pt: "Contato", hi: "संपर्क करें", gu: "સંપર્ક કરો" },
  pick: { en: "Most asked for", ja: "おすすめ", ar: "الأكثر طلباً", de: "Beliebt", fr: "Le plus demandé", es: "Lo más pedido", pt: "Mais pedido", hi: "सबसे पसंदीदा", gu: "સૌથી પ્રિય" },
  faq: { en: "Questions", ja: "よくある質問", ar: "أسئلة شائعة", de: "Fragen", fr: "Questions", es: "Preguntas", pt: "Perguntas", hi: "सवाल", gu: "પ્રશ્નો" },
  info: { en: "Shop info", ja: "店舗情報", ar: "معلومات", de: "Infos", fr: "Infos", es: "Información", pt: "Informações", hi: "जानकारी", gu: "માહિતી" },
};
const RTL = new Set(["ar"]);

// ---------------------------------------------------------------------------------------------------------------------
// Colour: trade family x density, nudged by copy.accent and the market's palette hint. Never violet.
// ---------------------------------------------------------------------------------------------------------------------
const ACCENT = { rose: "#b8325a", amber: "#c27803", emerald: "#047857", sky: "#0369a1", violet: "#9b2c4f", lime: "#4d7c0f", orange: "#c2410c", teal: "#0f766e" };
const FAMILY_ACCENT = { beauty: "#b8325a", food: "#c2410c", education: "#1d4ed8", retail: "#9a3412", health: "#0f766e", fitness: "#c6f432", services: "#e2a000" };
const HINTS = [[/gold|golden|champagne/, "#b8935a"], [/saffron|marigold|kesar/, "#d97706"], [/\bred\b|crimson|vermilion/, "#c8161d"], [/maroon|wine|burgundy/, "#8a1c3b"],
  [/\bgreen\b|emerald/, "#047857"], [/navy|\bblue\b/, "#1d4ed8"], [/teal|turquoise/, "#0f766e"], [/terracotta|earth/, "#b4532a"], [/pink|rose/, "#c0306b"]];

const lum = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
};
const mix = (a, b, t) => {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const c = [16, 8, 0].map((s) => Math.round(((pa >> s) & 255) * (1 - t) + ((pb >> s) & 255) * t));
  return "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("");
};

function paletteFor(density, family, copy, m) {
  let accent = FAMILY_ACCENT[family] || "#c2410c";
  if (copy.accent && ACCENT[copy.accent] && family !== "fitness" && family !== "services") accent = ACCENT[copy.accent];
  // "No automatic gold", "no palace default": a negated colour is not a request for it.
  const hint = String(m.palette_hint || "").toLowerCase().replace(/\b(no|not|avoid|without|never)\b[^;,.]*/g, "");
  const h = HINTS.find(([re]) => re.test(hint));
  if (h) accent = h[1];
  if (m.iso === "JP" && family === "food") accent = "#c8161d";
  let p;
  if (density === "premium") {
    p = { bg: "#110f0d", ink: "#f2ece2", muted: "#b3a796", line: "#2f2a24", card: "#1a1714", accent: h ? accent : "#c9a46a", dark: true };
  } else if (density === "dense") {
    p = { bg: "#f6f2e9", ink: "#141414", muted: "#5a554c", line: "#d8d0bf", card: "#ffffff", accent, dark: false };
  } else if (family === "fitness") {
    p = { bg: "#0c0d0e", ink: "#f3f3ef", muted: "#a3a49e", line: "#25272a", card: "#16181a", accent: "#c6f432", dark: true };
  } else if (density === "minimal") {
    p = { bg: mix("#f8f5ef", accent, 0.035), ink: "#1d1916", muted: "#6c625a", line: mix("#e6dfd4", accent, 0.06), card: "#fffdf9", accent, dark: false };
  } else {
    p = { bg: "#ffffff", ink: "#0f1720", muted: "#5a6472", line: "#e4e7ec", card: mix("#f5f6f8", accent, 0.05), accent, dark: false };
    if (m.vivid) p.card = mix("#ffffff", accent, 0.09);
  }
  if (family === "services" && !p.dark) p.accent = density === "dense" ? "#d18a00" : "#f2b705";
  p.onAccent = lum(p.accent) > 0.36 ? "#111111" : "#ffffff";
  // Accent as text on the page ground must read: darken a bright accent for text use.
  p.accentText = p.dark ? p.accent : lum(p.accent) > 0.25 ? mix(p.accent, "#000000", 0.45) : p.accent;
  p.soft = p.dark ? mix(p.bg, p.accent, 0.16) : mix(p.bg === "#ffffff" ? "#ffffff" : p.bg, p.accent, 0.1);
  return p;
}

// ---------------------------------------------------------------------------------------------------------------------
// Icons (simple strokes; the WhatsApp glyph is the real mark).
// ---------------------------------------------------------------------------------------------------------------------
const I = {
  wa: `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3h3.5l1.7 4.3-2.3 1.4a11 11 0 0 0 7.4 7.4l1.4-2.3L21 15.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z"/><circle cx="12" cy="9" r="2.5"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  cal: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>`,
  chat: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4V5Z"/></svg>`,
  list: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
  card: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8a3 3 0 0 1 6 0"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
};

// ---------------------------------------------------------------------------------------------------------------------
// Context shared by the four templates.
// ---------------------------------------------------------------------------------------------------------------------
// ---------------------------------------------------------------------------------------------------------------------
// Page language. The page reads in the customers' language (design-by-market.md, "Language and direction"): the country
// card's first language, else the language the person chats in; India and the Gulf stay English with a local line.
// previewCopy writes the copy in it; the short UI words below come from code (ja, de, pt, es, fr; English otherwise).
// ---------------------------------------------------------------------------------------------------------------------
const LANG_CODES = [["ja", /japanese|日本語/i], ["de", /german|deutsch/i], ["pt", /portuguese|português/i], ["es", /spanish|español/i], ["fr", /french|français/i],
  ["ar", /arabic/i], ["ko", /korean/i], ["zh", /chinese|mandarin|cantonese/i], ["th", /\bthai\b/i], ["vi", /vietnamese/i], ["id", /indonesian|bahasa indonesia/i],
  ["ms", /malay/i], ["it", /italian/i], ["nl", /dutch/i], ["tr", /turkish/i], ["tl", /tagalog|filipino/i], ["en", /english/i]];
export const LANG_NAMES = { en: "English", ja: "Japanese", de: "German", pt: "Brazilian Portuguese", es: "Spanish", fr: "French", ar: "Arabic", ko: "Korean",
  zh: "Chinese", th: "Thai", vi: "Vietnamese", id: "Indonesian", ms: "Malay", it: "Italian", nl: "Dutch", tr: "Turkish", tl: "Filipino",
  hi: "Hindi (Devanagari script, everyday words a local customer uses)", gu: "Gujarati (Gujarati script, everyday words a local customer uses)" };
const ENGLISH_PAGE = new Set(["IN", "AE", "SA", "QA", "KW", "BH", "OM", "NG", "GH", "KE", "ZA", "PK", "BD", "NP", "LK", "SG", "MY", "PH", "US", "GB", "CA", "AU", "NZ", "IE"]);

/** { code, name, local } for the page: code = page language, local = what copy.local_line should be written in (null = page language). */
export function pageLanguage(card = {}) {
  const iso = isoOf(card.country, card.city) || (IN_PLACES.test(`${card.city} ${card.area}`) ? "IN" : null);
  const chat = /^(gu)$/.test(card.lang_key) ? "gu" : /^(hi|hiR)$/.test(card.lang_key) ? "hi" : String(card.voice || "").slice(0, 2).toLowerCase() || null;
  // India (owner 2026-12-03): a Hindi or Gujarati chat (Roman Hindi included) gets the whole page in Devanagari / Gujarati,
  // not an English page with one local line. Other Indian languages keep the English page with a line in their language
  // until their UI words exist here.
  if (iso === "IN" && (chat === "hi" || chat === "gu")) return { code: chat, name: LANG_NAMES[chat], local: null, iso };
  if (iso && ENGLISH_PAGE.has(iso)) {
    const local = iso === "IN" ? (chat === "gu" ? "Gujarati in Gujarati script" : chat && chat !== "en" ? "Hindi in Devanagari" : "Hindi in Devanagari")
      : ["AE", "SA", "QA", "KW", "BH", "OM"].includes(iso) ? "Arabic" : null;
    return { code: "en", name: "English", local, iso };
  }
  const card0 = iso ? readJson(join(KDIR, "countries", `${iso}.json`)) : null;
  const first = String(card0?.languages?.[0] || "");
  let code = LANG_CODES.find(([, re]) => re.test(first))?.[0] || FALLBACK[iso]?.lang || null;
  if ((!code || code === "en") && chat && chat !== "en" && LANG_NAMES[chat]) code = chat;
  code = code || "en";
  return { code, name: LANG_NAMES[code] || "English", local: null, iso };
}

const DAYS = {
  hi: { "Mon – Sat": "सोम – शनि", "Mon – Fri": "सोम – शुक्र", Sunday: "रविवार", Saturday: "शनिवार", "Every day": "रोज़", Lunch: "दोपहर", Dinner: "रात", Closed: "बंद", Wednesday: "बुधवार" },
  gu: { "Mon – Sat": "સોમ – શનિ", "Mon – Fri": "સોમ – શુક્ર", Sunday: "રવિવાર", Saturday: "શનિવાર", "Every day": "રોજ", Lunch: "બપોરે", Dinner: "રાત્રે", Closed: "બંધ", Wednesday: "બુધવાર" },
  ja: { "Mon – Sat": "月〜土", "Mon – Fri": "月〜金", Sunday: "日曜", Saturday: "土曜", "Every day": "毎日", Lunch: "ランチ", Dinner: "ディナー", Closed: "定休日", Wednesday: "水曜日" },
  de: { "Mon – Sat": "Mo – Sa", "Mon – Fri": "Mo – Fr", Sunday: "Sonntag", Saturday: "Samstag", "Every day": "Täglich", Lunch: "Mittag", Dinner: "Abend", Closed: "Ruhetag", Wednesday: "Mittwoch" },
  pt: { "Mon – Sat": "Seg – Sáb", "Mon – Fri": "Seg – Sex", Sunday: "Domingo", Saturday: "Sábado", "Every day": "Todos os dias", Lunch: "Almoço", Dinner: "Jantar", Closed: "Fechado", Wednesday: "Quarta-feira" },
  es: { "Mon – Sat": "Lun – Sáb", "Mon – Fri": "Lun – Vie", Sunday: "Domingo", Saturday: "Sábado", "Every day": "Todos los días", Lunch: "Comida", Dinner: "Cena", Closed: "Cerrado", Wednesday: "Miércoles" },
  fr: { "Mon – Sat": "Lun – Sam", "Mon – Fri": "Lun – Ven", Sunday: "Dimanche", Saturday: "Samedi", "Every day": "Tous les jours", Lunch: "Midi", Dinner: "Soir", Closed: "Fermé", Wednesday: "Mercredi" },
};
const PAYW = {
  hi: { Cards: "कार्ड", Cash: "कैश" }, gu: { Cards: "કાર્ડ", Cash: "રોકડ" },
  ja: { Cash: "現金", Cards: "カード", "IC / QR": "IC・QR" }, de: { "EC card": "EC-Karte", Cash: "Bar", Invoice: "Rechnung", Cards: "Karte", Transfer: "Überweisung" },
  pt: { Cards: "Cartão", Cash: "Dinheiro", Transfer: "Transferência" }, es: { Cards: "Tarjeta", Cash: "Efectivo", Transfer: "Transferencia" }, fr: { Cards: "Carte", Cash: "Espèces", Transfer: "Virement" },
};
const UI = {
  en: { from: "from", fromSuffix: "", samplePrices: "Sample prices. Your own list goes here.", sampleHours: "Sample hours.", sampleHoursPay: "Sample hours and payment methods.",
    samplePhoto: "sample photo", popular: "Popular", footer: "Photos, prices, hours and buttons are samples.", call: "Call", directions: "Directions", message: "Message",
    phone: "Phone", book: "Book", orCall: "or call us", orMessage: "or send a message", whatWeDo: "What we do", whatWeServe: "What we serve", onTheMenu: "On the menu",
    whatYoullFind: "What you'll find", whatWeCanDo: "What we can do for you", threeSteps: "Booked in three steps", findUsIn: (x) => `Find us in ${x}`, findUs: "Find us",
    inX: (x) => `In ${x}`, talkToday: "Talk to us today", comeSee: "Come and see us", visitUs: "Visit us", theKind: { retail: "collection", food: "menu", other: "services" },
    tiles: { hours: "Hours", access: "Access", reserve: "Reserve", book: "Book", takeout: "Takeout", shop: "Shop", payment: "Payment" },
    table: { payment: "Payment", area: "Area", booking: "Booking" },
    cta: { whatsapp: "WhatsApp us", line: "Reserve on LINE", book: "Book online", call: "Call us", form: "Send an enquiry" },
    ribbon: (x) => `Preview for ${x} · designed by SiteBlitz` },
  // Owner 2026-12-03: a Hindi / Gujarati chat gets the WHOLE page in that script (he got an English headline with one
  // Hindi line). Brand names (WhatsApp, UPI, SiteBlitz) stay as they are written in India.
  hi: { from: "", fromSuffix: "", samplePrices: "ये सैंपल दाम हैं। यहाँ आपकी अपनी लिस्ट आएगी।", sampleHours: "सैंपल समय।", sampleHoursPay: "सैंपल समय और पेमेंट के तरीके।",
    samplePhoto: "सैंपल फ़ोटो", popular: "सबसे पसंदीदा", footer: "फ़ोटो, दाम, समय और बटन सैंपल हैं।", call: "कॉल करें", directions: "रास्ता", message: "मैसेज",
    phone: "फ़ोन", book: "बुक करें", orCall: "या हमें कॉल करें", orMessage: "या मैसेज भेजें", whatWeDo: "हमारी सेवाएँ", whatWeServe: "हमारा मेन्यू", onTheMenu: "मेन्यू",
    whatYoullFind: "हमारे यहाँ क्या मिलेगा", whatWeCanDo: "हम आपके लिए क्या कर सकते हैं", threeSteps: "तीन आसान कदम", findUsIn: (x) => `${x} में हमसे मिलें`, findUs: "हमसे मिलें",
    inX: (x) => `${x} में`, talkToday: "आज ही बात करें", comeSee: "आइए, हमसे मिलिए", visitUs: "हमसे मिलें", theKind: { retail: "कलेक्शन", food: "मेन्यू", other: "सेवाएँ" },
    tiles: { hours: "समय", access: "पता", reserve: "टेबल बुक", book: "बुकिंग", takeout: "पार्सल", shop: "दुकान", payment: "पेमेंट" },
    table: { payment: "पेमेंट", area: "इलाका", booking: "बुकिंग" },
    cta: { whatsapp: "WhatsApp पर बात करें", line: "LINE पर बुक करें", book: "ऑनलाइन बुक करें", call: "कॉल करें", form: "पूछताछ भेजें" },
    ribbon: (x) => `${x} के लिए प्रीव्यू · डिज़ाइन: SiteBlitz` },
  gu: { from: "", fromSuffix: "", samplePrices: "આ સેમ્પલ ભાવ છે. અહીં તમારી પોતાની યાદી આવશે.", sampleHours: "સેમ્પલ સમય.", sampleHoursPay: "સેમ્પલ સમય અને પેમેન્ટની રીતો.",
    samplePhoto: "સેમ્પલ ફોટો", popular: "સૌથી પ્રિય", footer: "ફોટો, ભાવ, સમય અને બટન સેમ્પલ છે.", call: "કૉલ કરો", directions: "રસ્તો", message: "મેસેજ",
    phone: "ફોન", book: "બુક કરો", orCall: "અથવા અમને કૉલ કરો", orMessage: "અથવા મેસેજ મોકલો", whatWeDo: "અમારી સેવાઓ", whatWeServe: "અમારું મેનુ", onTheMenu: "મેનુ",
    whatYoullFind: "અમારે ત્યાં શું મળશે", whatWeCanDo: "અમે તમારા માટે શું કરી શકીએ", threeSteps: "ત્રણ સરળ પગલાં", findUsIn: (x) => `${x}માં અમને મળો`, findUs: "અમને મળો",
    inX: (x) => `${x}માં`, talkToday: "આજે જ વાત કરો", comeSee: "આવો, અમને મળો", visitUs: "અમને મળો", theKind: { retail: "કલેક્શન", food: "મેનુ", other: "સેવાઓ" },
    tiles: { hours: "સમય", access: "સરનામું", reserve: "ટેબલ બુક", book: "બુકિંગ", takeout: "પાર્સલ", shop: "દુકાન", payment: "પેમેન્ટ" },
    table: { payment: "પેમેન્ટ", area: "વિસ્તાર", booking: "બુકિંગ" },
    cta: { whatsapp: "WhatsApp પર વાત કરો", line: "LINE પર બુક કરો", book: "ઓનલાઇન બુક કરો", call: "કૉલ કરો", form: "પૂછપરછ મોકલો" },
    ribbon: (x) => `${x} માટે પ્રીવ્યૂ · ડિઝાઇન: SiteBlitz` },
  ja: { from: "", fromSuffix: "〜", samplePrices: "価格はサンプルです。実際のメニューに差し替えます。", sampleHours: "営業時間はサンプルです。", sampleHoursPay: "営業時間・お支払い方法はサンプルです。",
    samplePhoto: "サンプル写真", popular: "人気", footer: "写真・価格・営業時間・ボタンはサンプルです。", call: "電話", directions: "地図", message: "メッセージ",
    phone: "電話", book: "予約", orCall: "お電話でもどうぞ", orMessage: "メッセージでもどうぞ", whatWeDo: "サービス", whatWeServe: "お品書き", onTheMenu: "メニュー",
    whatYoullFind: "取り扱い商品", whatWeCanDo: "サービス内容", threeSteps: "ご予約は3ステップ", findUsIn: (x) => `${x}へのアクセス`, findUs: "アクセス",
    inX: (x) => x, talkToday: "お気軽にご連絡ください", comeSee: "ご来店をお待ちしています", visitUs: "ご来店", theKind: { retail: "商品", food: "お品書き", other: "サービス" },
    tiles: { hours: "営業時間", access: "アクセス", reserve: "予約", book: "予約", takeout: "テイクアウト", shop: "ショップ", payment: "お支払い" },
    table: { payment: "お支払い", area: "所在地", booking: "ご予約" },
    cta: { whatsapp: "WhatsAppで連絡", line: "LINEで予約", book: "ネット予約", call: "電話で予約", form: "お問い合わせ" } },
  de: { from: "ab", fromSuffix: "", samplePrices: "Beispielpreise. Hier steht später Ihre eigene Liste.", sampleHours: "Beispiel-Öffnungszeiten.", sampleHoursPay: "Beispiel-Öffnungszeiten und Zahlungsarten.",
    samplePhoto: "Beispielfoto", popular: "Beliebt", footer: "Fotos, Preise, Zeiten und Buttons sind Beispiele.", call: "Anrufen", directions: "Route", message: "Nachricht",
    phone: "Telefon", book: "Termin", orCall: "oder rufen Sie an", orMessage: "oder schreiben Sie uns", whatWeDo: "Unsere Leistungen", whatWeServe: "Unsere Karte", onTheMenu: "Auf der Karte",
    whatYoullFind: "Unser Sortiment", whatWeCanDo: "Das erledigen wir für Sie", threeSteps: "In drei Schritten zum Termin", findUsIn: (x) => `So finden Sie uns in ${x}`, findUs: "So finden Sie uns",
    inX: (x) => `In ${x}`, talkToday: "Sprechen Sie uns an", comeSee: "Besuchen Sie uns", visitUs: "Besuchen Sie uns", theKind: { retail: "Kollektion", food: "Karte", other: "Leistungen" },
    tiles: { hours: "Zeiten", access: "Anfahrt", reserve: "Reservieren", book: "Termin", takeout: "Abholen", shop: "Shop", payment: "Zahlung" },
    table: { payment: "Zahlung", area: "Ort", booking: "Termin" },
    cta: { whatsapp: "Per WhatsApp", line: "Per LINE reservieren", book: "Termin vereinbaren", call: "Jetzt anrufen", form: "Anfrage senden" } },
  pt: { from: "a partir de", fromSuffix: "", samplePrices: "Preços de exemplo. Sua lista real entra aqui.", sampleHours: "Horário de exemplo.", sampleHoursPay: "Horário e formas de pagamento de exemplo.",
    samplePhoto: "foto de exemplo", popular: "Mais pedido", footer: "Fotos, preços, horários e botões são exemplos.", call: "Ligar", directions: "Rota", message: "Mensagem",
    phone: "Telefone", book: "Agendar", orCall: "ou ligue para nós", orMessage: "ou mande uma mensagem", whatWeDo: "O que fazemos", whatWeServe: "Nosso cardápio", onTheMenu: "No cardápio",
    whatYoullFind: "O que você encontra", whatWeCanDo: "O que fazemos por você", threeSteps: "Em três passos", findUsIn: (x) => `Venha nos ver em ${x}`, findUs: "Como chegar",
    inX: (x) => `Em ${x}`, talkToday: "Fale com a gente", comeSee: "Venha nos visitar", visitUs: "Visite-nos", theKind: { retail: "coleção", food: "cardápio", other: "serviços" },
    tiles: { hours: "Horário", access: "Como chegar", reserve: "Reservar", book: "Agendar", takeout: "Retirada", shop: "Loja", payment: "Pagamento" },
    table: { payment: "Pagamento", area: "Bairro", booking: "Agendamento" },
    cta: { whatsapp: "Chamar no WhatsApp", line: "Reservar pelo LINE", book: "Agendar online", call: "Ligue agora", form: "Enviar pedido" } },
  es: { from: "desde", fromSuffix: "", samplePrices: "Precios de ejemplo. Aquí va tu lista real.", sampleHours: "Horario de ejemplo.", sampleHoursPay: "Horario y formas de pago de ejemplo.",
    samplePhoto: "foto de ejemplo", popular: "Lo más pedido", footer: "Fotos, precios, horarios y botones son de ejemplo.", call: "Llamar", directions: "Cómo llegar", message: "Mensaje",
    phone: "Teléfono", book: "Reservar", orCall: "o llámanos", orMessage: "o escríbenos", whatWeDo: "Lo que hacemos", whatWeServe: "Nuestra carta", onTheMenu: "En la carta",
    whatYoullFind: "Lo que encontrarás", whatWeCanDo: "Lo que hacemos por ti", threeSteps: "En tres pasos", findUsIn: (x) => `Encuéntranos en ${x}`, findUs: "Cómo llegar",
    inX: (x) => `En ${x}`, talkToday: "Escríbenos hoy", comeSee: "Ven a vernos", visitUs: "Visítanos", theKind: { retail: "colección", food: "carta", other: "servicios" },
    tiles: { hours: "Horario", access: "Cómo llegar", reserve: "Reservar", book: "Reservar", takeout: "Para llevar", shop: "Tienda", payment: "Pago" },
    table: { payment: "Pago", area: "Zona", booking: "Reservas" },
    cta: { whatsapp: "Escríbenos por WhatsApp", line: "Reservar por LINE", book: "Reservar en línea", call: "Llámanos", form: "Enviar consulta" } },
  fr: { from: "dès", fromSuffix: "", samplePrices: "Prix d'exemple. Votre liste réelle viendra ici.", sampleHours: "Horaires d'exemple.", sampleHoursPay: "Horaires et moyens de paiement d'exemple.",
    samplePhoto: "photo d'exemple", popular: "Le plus demandé", footer: "Photos, prix, horaires et boutons sont des exemples.", call: "Appeler", directions: "Itinéraire", message: "Message",
    phone: "Téléphone", book: "Réserver", orCall: "ou appelez-nous", orMessage: "ou écrivez-nous", whatWeDo: "Nos services", whatWeServe: "Notre carte", onTheMenu: "À la carte",
    whatYoullFind: "Notre sélection", whatWeCanDo: "Ce que nous faisons pour vous", threeSteps: "En trois étapes", findUsIn: (x) => `Nous trouver à ${x}`, findUs: "Nous trouver",
    inX: (x) => `À ${x}`, talkToday: "Parlons-en", comeSee: "Venez nous voir", visitUs: "Nous rendre visite", theKind: { retail: "collection", food: "carte", other: "prestations" },
    tiles: { hours: "Horaires", access: "Accès", reserve: "Réserver", book: "Rendez-vous", takeout: "À emporter", shop: "Boutique", payment: "Paiement" },
    table: { payment: "Paiement", area: "Quartier", booking: "Réservation" },
    cta: { whatsapp: "Écrire sur WhatsApp", line: "Réserver sur LINE", book: "Prendre rendez-vous", call: "Appelez-nous", form: "Envoyer une demande" } },
};
// Place names in the page script (review 2026-12-03: "Lajpat Nagar में हमसे मिलें" mixed two scripts). The model may
// give copy.area_local / copy.city_local; else this word map (common Indian cities and area words); a phrase with any
// unknown word stays in Latin as a whole (never half-transliterated).
const PLACE_WORDS = {
  delhi: ["दिल्ली", "દિલ્હી"], "new delhi": ["नई दिल्ली", "નવી દિલ્હી"], mumbai: ["मुंबई", "મુંબઈ"], pune: ["पुणे", "પુણે"], surat: ["सूरत", "સુરત"],
  ahmedabad: ["अहमदाबाद", "અમદાવાદ"], vadodara: ["वडोदरा", "વડોદરા"], baroda: ["बड़ौदा", "બરોડા"], rajkot: ["राजकोट", "રાજકોટ"], navsari: ["नवसारी", "નવસારી"],
  bhavnagar: ["भावनगर", "ભાવનગર"], jamnagar: ["जामनगर", "જામનગર"], anand: ["आणंद", "આણંદ"], gandhinagar: ["गांधीनगर", "ગાંધીનગર"], valsad: ["वलसाड", "વલસાડ"],
  jaipur: ["जयपुर", "જયપુર"], udaipur: ["उदयपुर", "ઉદયપુર"], jodhpur: ["जोधपुर", "જોધપુર"], lucknow: ["लखनऊ", "લખનઉ"], kanpur: ["कानपुर", "કાનપુર"],
  varanasi: ["वाराणसी", "વારાણસી"], noida: ["नोएडा", "નોઇડા"], gurugram: ["गुरुग्राम", "ગુરુગ્રામ"], gurgaon: ["गुड़गांव", "ગુડગાંવ"], indore: ["इंदौर", "ઇન્દોર"],
  bhopal: ["भोपाल", "ભોપાલ"], nagpur: ["नागपुर", "નાગપુર"], nashik: ["नासिक", "નાસિક"], patna: ["पटना", "પટના"], chandigarh: ["चंडीगढ़", "ચંદીગઢ"],
  ludhiana: ["लुधियाना", "લુધિયાણા"], amritsar: ["अमृतसर", "અમૃતસર"], kolkata: ["कोलकाता", "કોલકાતા"], bengaluru: ["बेंगलुरु", "બેંગલુરુ"], bangalore: ["बैंगलोर", "બેંગલોર"],
  hyderabad: ["हैदराबाद", "હૈદરાબાદ"], chennai: ["चेन्नई", "ચેન્નઈ"], dehradun: ["देहरादून", "દેહરાદૂન"], ranchi: ["रांची", "રાંચી"], goa: ["गोवा", "ગોવા"],
  // area words
  lajpat: ["लाजपत", "લાજપત"], nagar: ["नगर", "નગર"], ring: ["रिंग", "રિંગ"], road: ["रोड", "રોડ"], main: ["मेन", "મેઇન"], market: ["मार्केट", "માર્કેટ"],
  colony: ["कॉलोनी", "કૉલોની"], sector: ["सेक्टर", "સેક્ટર"], bazaar: ["बाज़ार", "બજાર"], bazar: ["बाज़ार", "બજાર"], chowk: ["चौक", "ચોક"], gate: ["गेट", "ગેટ"],
  east: ["ईस्ट", "ઈસ્ટ"], west: ["वेस्ट", "વેસ્ટ"], north: ["नॉर्थ", "નોર્થ"], south: ["साउथ", "સાઉથ"], old: ["पुराना", "જૂનું"], new: ["नया", "નવું"],
  karol: ["करोल", "કરોલ"], bagh: ["बाग़", "બાગ"], saket: ["साकेत", "સાકેત"], dwarka: ["द्वारका", "દ્વારકા"], rohini: ["रोहिणी", "રોહિણી"], connaught: ["कनॉट", "કનોટ"],
  place: ["प्लेस", "પ્લેસ"], chandni: ["चांदनी", "ચાંદની"], aundh: ["औंध", "ઔંધ"], andheri: ["अंधेरी", "અંધેરી"], bandra: ["बांद्रा", "બાંદ્રા"],
  adajan: ["अडाजण", "અડાજણ"], vesu: ["वेसू", "વેસુ"], varachha: ["वराछा", "વરાછા"], katargam: ["कतारगाम", "કતારગામ"], piplod: ["पिपलोद", "પીપલોદ"], athwa: ["अठवा", "અઠવા"],
  navrangpura: ["नवरंगपुरा", "નવરંગપુરા"], satellite: ["सैटेलाइट", "સેટેલાઇટ"], maninagar: ["मणिनगर", "મણિનગર"], kalawad: ["कालावड", "કાલાવડ"], alkapuri: ["अलकापुरी", "અલકાપુરી"],
  koramangala: ["कोरमंगला", "કોરમંગલા"], indiranagar: ["इंदिरानगर", "ઇન્દિરાનગર"], hazratganj: ["हज़रतगंज", "હઝરતગંજ"], gomti: ["गोमती", "ગોમતી"], vaishali: ["वैशाली", "વૈશાલી"],
};
/** A place ("Lajpat Nagar, Delhi") in the page script for hi / gu pages; Latin when the page is not hi / gu or a word is unknown. */
export function placeIn(text, lang) {
  const s = String(text || "").trim();
  if (!s || (lang !== "hi" && lang !== "gu")) return s;
  const i = lang === "hi" ? 0 : 1;
  const out = s.split(/\s*,\s*/).map((part) => {
    const key = norm(part);
    if (PLACE_WORDS[key]) return PLACE_WORDS[key][i];
    const words = key.split(" ");
    return words.every((w) => PLACE_WORDS[w]) ? words.map((w) => PLACE_WORDS[w][i]).join(" ") : null;
  });
  // All or nothing: "Kothrud Lane, पुणे" would mix two scripts in one line.
  return out.every((x) => x !== null) ? out.join(", ") : s;
}

// Portfolio words (student / job seeker / freelancer page): work, contact links, no prices or opening hours.
const PF = {
  en: { why: "How I work", about: "About me", work: "Selected work", workH: "Projects and skills", reach: "Contact", reachH: "Let's talk", cv: "Download my CV", sample: "Sample links. Your own email, LinkedIn and CV go here.",
    links: [["Email", "you@example.com"], ["LinkedIn", "/in/your-name"], ["CV", "PDF, 1 page"]] },
  hi: { why: "मेरा तरीका", about: "मेरे बारे में", work: "मेरा काम", workH: "प्रोजेक्ट और स्किल्स", reach: "संपर्क", reachH: "बात करते हैं", cv: "मेरा CV डाउनलोड करें", sample: "सैंपल लिंक। यहाँ आपका ईमेल, LinkedIn और CV आएगा।",
    links: [["ईमेल", "you@example.com"], ["LinkedIn", "/in/your-name"], ["CV", "PDF, 1 पेज"]] },
  gu: { why: "મારી રીત", about: "મારા વિશે", work: "મારું કામ", workH: "પ્રોજેક્ટ અને સ્કિલ્સ", reach: "સંપર્ક", reachH: "વાત કરીએ", cv: "મારું CV ડાઉનલોડ કરો", sample: "સેમ્પલ લિંક. અહીં તમારું ઇમેઇલ, LinkedIn અને CV આવશે.",
    links: [["ઇમેઇલ", "you@example.com"], ["LinkedIn", "/in/your-name"], ["CV", "PDF, 1 પેજ"]] },
};
// The page being rendered (rendering is synchronous, one page at a time).
let T = UI.en;
let TL = "en";
const day = (d) => (DAYS[TL] && DAYS[TL][d]) || d;
const payWord = (p) => (PAYW[TL] && PAYW[TL][p]) || p;
const price = (s) => (TL === "ja" ? `${s}${T.fromSuffix}` : s);

function hash(s) { let h = 2166136261; for (const c of String(s)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }

function buildCtx(card, copy, m, density, family) {
  const name = String(card.business_name || "Your business").trim();
  const sweets = family === "food" && /sweet|mithai|mithaa?i|kaju|halwai|ladd?oo|barfi|farsan|namkeen|bakery|cake/i.test([card.business_type, card.business_name, ...(card.services || [])].join(" "));
  // In the page script for a Hindi / Gujarati page (the model's own spelling first, then the word map, else Latin).
  const rawArea = card.area && card.area !== card.city ? String(card.area) : "";
  const both = placeIn([rawArea, card.city].filter(Boolean).join(", "), TL).split(/\s*,\s*/);
  const area = rawArea ? String(copy.area_local || both[0]) : "";
  const city = String(copy.city_local || (card.city ? both[both.length - 1] : ""));
  // A portfolio never borrows a shop photo (an electrician's board on a developer's page): the type hero instead.
  const pics = isPortfolio(card) ? [] : photosFor(card, family, m.iso, copy);
  const level = LEVEL[m.cur] ?? 1;
  const ramen = family === "food" && /ramen|noodle|soba|udon|ラーメン|らーめん|麺|そば|うどん/i.test([card.business_type, card.business_name].join(" "));
  const ladder = sweets ? LADDER_SWEETS : ramen ? LADDER_RAMEN : LADDER[family] || LADDER.services;
  // Premium pages sell the top of the market: their sample prices sit about three times higher.
  const lift = density === "premium" ? 3 : 1;
  const list = (copy.services || []).slice(0, 4);
  const weight = (s, i) => { const t = norm(`${s.title} ${s.line}`); return (HIGH.test(t) ? 10 : 0) - (LOW.test(t) ? 10 : 0) + i; };
  const rank = list.map((s, i) => [i, weight(s, i)]).sort((a, b) => a[1] - b[1]).map(([i]) => i);
  const svc = list.map((s, i) => {
    const usd = ladder[rank.indexOf(i)] * level * lift;
    return { title: s.title, line: s.line, price: price(money(nice(usd, m.cur), m)) + (sweets ? " / kg" : ""), raw: usd };
  });
  const extraSrc = sweets ? EXTRAS_SWEETS : m.iso === "JP" && family === "food" ? (TL === "ja" ? EXTRAS_JP_FOOD_JA : EXTRAS_JP_FOOD) : EXTRAS[family] || EXTRAS.services;
  const extras = extraSrc.map(([t, usd]) => ({ title: t, price: money(nice(usd * level * lift, m.cur), m) }));
  const lang = m.lang && LABELS.about[m.lang] && (TL === "en" || TL === m.lang) ? m.lang : null;
  const L = (k) => {
    const row = LABELS[k];
    const en = (k === "services" && (family === "food" || family === "retail") ? row[family] : null) || row.en;
    return { en, loc: lang ? row[lang] : null, dir: lang && RTL.has(lang) ? "rtl" : "ltr" };
  };
  const ctaKind = m.cta;
  const CHANNEL = { whatsapp: /whats ?app/i, line: /\bline\b/i, call: /\bcall|phone/i, book: /\bbook|reserv|appointment/i };
  const otherChannel = Object.entries(CHANNEL).some(([kind, re]) => kind !== ctaKind && re.test(copy.cta || "") && !(ctaKind === "book" && kind === "book"));
  if (otherChannel) copy = { ...copy, cta: "" };
  const cta = {
    whatsapp: { icon: I.wa, label: copy.cta || T.cta.whatsapp, short: "WhatsApp", second: T.call },
    line: { icon: I.chat, label: T.cta.line, short: "LINE", second: T.call },
    book: { icon: I.cal, label: copy.cta || T.cta.book, short: T.book, second: T.call },
    call: { icon: I.phone, label: copy.cta || T.cta.call, short: T.call, second: T.message },
    form: { icon: I.chat, label: copy.cta || T.cta.form, short: T.message, second: T.call },
    kakao: { icon: I.chat, label: `Message on ${m.app || "KakaoTalk"}`, short: m.app || "KakaoTalk", second: "Call" },
    zalo: { icon: I.chat, label: "Message on Zalo", short: "Zalo", second: "Call" },
    messenger: { icon: I.chat, label: "Message us on Messenger", short: "Messenger", second: "Call" },
  }[ctaKind] || { icon: I.wa, label: copy.cta || "WhatsApp us", short: "WhatsApp", second: "Call" };
  const app = { whatsapp: "WhatsApp", line: "LINE", book: "our booking page", call: "phone", form: "the form", kakao: m.app || "KakaoTalk", zalo: "Zalo", messenger: "Messenger" }[ctaKind] || "WhatsApp";
  const STEPS = {
    beauty: [`Message us on ${app}`, "Pick your service and a time", "Walk in, we are ready for you"],
    food: sweets ? [`Message your order on ${app}`, "Pick sweets, box and quantity", "Collect fresh, or ask about delivery"] : [`Message or call us`, "Tell us your order or table", "Pick up, or sit down and enjoy"],
    education: [`Message us on ${app}`, "Ask about batches and timings", "Visit the centre and join"],
    retail: [`Send us what you like on ${app}`, "We share options and prices", "Visit the store or ask about delivery"],
    health: ["Book online or call the desk", "Choose a time that suits you", "Come in for your visit"],
    fitness: [`Message us on ${app}`, "Visit for a look around", "Pick your plan and start"],
    services: ["Call or message with the job", "Get a clear price before work starts", "We fix it at your place"],
  };
  const FAQ = {
    food: [["Can I reserve a table?", `Yes. Message us on ${app} or call, with the time and how many people.`], ["Do you do takeaway?", `Ask us on ${app} and we will tell you what packs well.`], ["Can you cater for a group?", "Send the date and headcount and we will reply with options."]],
    health: [["Do I need an appointment?", "Booking ahead saves you a wait: book online or call the desk."], ["What should I bring?", "Your ID and any earlier reports or X-rays."], ["Will I know the cost first?", "Yes, we explain the price before any treatment starts."]],
    education: [["Can my child attend a demo class?", `Message us on ${app} and we will share the next date.`], ["What are the batch timings?", "Ask us for the current batches; we will send the timings and fees."], ["How do we pay fees?", `We share the fee details and payment options on ${app}.`]],
    beauty: [["Do I need to book?", `Booking on ${app} saves you a wait; walk-ins when a chair is free.`], ["Which products do you use?", "Ask us about the products for your service before you book."], ["Do you do home visits?", `Ask us on ${app} for your date and area.`]],
    retail: [["Can I order on chat?", `Yes. Send us what you like on ${app} and we will share options and prices.`], ["Do you deliver?", "Ask us about delivery to your area."], ["Can I exchange an item?", "Ask us about exchanges before you buy."]],
    fitness: [["Can I see the gym first?", `Yes. Message us on ${app} and come for a look around.`], ["Do you have trainers?", "Ask us about personal sessions and their timings."], ["What should I bring?", "Training shoes, a towel and a water bottle."]],
    services: [["How fast can you come?", "Call us with the job and we will give you the earliest slot."], ["Will I know the price first?", "Yes, you get a clear price before any work starts."], ["Do you work weekends?", "Ask us; Saturday slots are often possible."]],
  };
  let pal = paletteFor(density, family, copy, m);
  // Their style (owner 2026-12-03): a maximal page is warm and colourful with the state's motif band; a portfolio has no
  // prices, hours or map (isPortfolio).
  const maximal = isMaximal(card) && !pal.dark;
  const state = (String(m.source || "").match(/in-states\/([A-Z]{2})\.json/) || [])[1] || null;
  if (maximal) pal = { ...pal, bg: mix("#fff6e8", pal.accent, 0.07), card: "#ffffff", line: mix("#ead9bd", pal.accent, 0.18), soft: mix("#fff6e8", pal.accent, 0.18) };
  // The owner's own colour wish wins over trade, density and style (harsh review 2026-12-05).
  const wish = colourWish(card, pal.accent);
  if (wish) {
    pal = { ...wishPalette(wish) };
    pal.onAccent = lum(pal.accent) > 0.36 ? "#111111" : "#ffffff";
    pal.accentText = pal.dark ? pal.accent : lum(pal.accent) > 0.25 ? mix(pal.accent, "#000000", 0.45) : pal.accent;
  }
  const motif = maximal ? motifCss(MOTIF[state] || "bandhani", pal.accent, mix(pal.accent, "#ffffff", 0.78)) : "";
  const portfolio = isPortfolio(card);
  if (portfolio) for (const x of svc) x.price = "";
  return {
    // The model writes steps and FAQ in the page language (previewCopy); the English set is the fallback for English pages.
    faq: Array.isArray(copy.faq) && copy.faq.length ? copy.faq.slice(0, 3).map((f) => [f.q, f.a]) : TL === "en" ? FAQ[family] || FAQ.services : [],
    card, copy, m, density, family, sweets, pal, name, area, city, maximal, motif, portfolio, state, wish,
    place: [area, city].filter(Boolean).join(", ") || String(card.country || ""),
    initial: name.replace(/^(the|shree|shri|sri|maison|elektro)\s+/i, "").charAt(0).toUpperCase() || "S",
    pics, svc, extras, why: (copy.why || []).slice(0, 3), hours: hoursFor(family, m, sweets).map(([d, t]) => [day(d), day(t)]), pay: (PAY[m.iso] || ["Cards", "Cash", "Transfer"]).map(payWord),
    L, cta, ctaKind, steps: Array.isArray(copy.steps) && copy.steps.length === 3 ? copy.steps : TL === "en" ? STEPS[family] || STEPS.services : [], seed: hash(name + city), lang,
  };
}

// Shared bits ----------------------------------------------------------------------------------------------------------
const label = (c, k, cls = "kick") => {
  const l = c.L(k);
  const pf = c.portfolio && (PF[TL] || PF.en)[k];
  if (pf) return `<div class="${cls}"><span>${esc(pf)}</span></div>`;
  if (TL !== "en" && TL !== "ja" && LABELS[k][TL]) return `<div class="${cls}"><span>${esc(LABELS[k][TL])}</span></div>`;
  return `<div class="${cls}"><span>${esc(l.en)}</span>${l.loc ? `<span class="loc" dir="${l.dir}">${esc(l.loc)}</span>` : ""}</div>`;
};
const ribbon = (c) => `<div class="ribbon">${esc((T.ribbon || UI.en.ribbon)(c.name))}</div>${c.motif ? `<div class="motif" style="height:14px;${c.motif}"></div>` : ""}`;
const chip = () => `<span class="sample">${esc(T.samplePhoto)}</span>`;
const img = (p, cls = "", extra = "") => p ? `<figure class="ph ${cls}" ${extra}><img src="${p.src}" alt="" style="object-position:${p.focus}">${chip()}</figure>` : "";

/** A drawn street map (no real streets, no coordinates): roads, a park, water, the pin with the business name. */
function mapSvg(c, { h = 200, dark = c.pal.dark } = {}) {
  const r = (n) => { c.seed = (Math.imul(c.seed, 1103515245) + 12345) >>> 0; return (c.seed % 1000) / 1000 * n; };
  const ground = dark ? mix(c.pal.bg, "#ffffff", 0.06) : mix(c.pal.bg === "#ffffff" ? "#f3f1ec" : c.pal.bg, "#000000", 0.04);
  const road = dark ? mix(c.pal.bg, "#ffffff", 0.16) : "#ffffff";
  const minor = dark ? mix(c.pal.bg, "#ffffff", 0.1) : mix(ground, "#ffffff", 0.6);
  const park = dark ? mix(c.pal.bg, "#3f6b4a", 0.35) : "#dcebd5";
  const water = dark ? mix(c.pal.bg, "#2b5d8a", 0.4) : "#d3e4f1";
  const W = 350;
  const lines = [];
  for (let i = 0; i < 6; i++) { const y = 18 + i * (h / 6) + r(14); lines.push(`<path d="M-10 ${y.toFixed(0)} L ${W + 10} ${(y + r(40) - 20).toFixed(0)}" stroke="${minor}" stroke-width="5"/>`); }
  for (let i = 0; i < 7; i++) { const x = 10 + i * 55 + r(18); lines.push(`<path d="M${x.toFixed(0)} -10 L ${(x + r(50) - 25).toFixed(0)} ${h + 10}" stroke="${minor}" stroke-width="5"/>`); }
  const py = h * 0.52;
  return `<svg class="map" viewBox="0 0 ${W} ${h}" width="100%" height="${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="${W}" height="${h}" fill="${ground}"/>
    <path d="M${(W * 0.62).toFixed(0)} -10 C ${(W * 0.7).toFixed(0)} ${h * 0.3} ${(W * 0.9).toFixed(0)} ${h * 0.4} ${W + 20} ${(h * 0.62).toFixed(0)} L ${W + 20} -10 Z" fill="${water}"/>
    <rect x="${(20 + r(40)).toFixed(0)}" y="${(h * 0.62).toFixed(0)}" width="${(90 + r(30)).toFixed(0)}" height="${(h * 0.3).toFixed(0)}" rx="10" fill="${park}"/>
    ${lines.join("")}
    <path d="M-10 ${py.toFixed(0)} C ${W * 0.3} ${(py - 30).toFixed(0)} ${W * 0.6} ${(py + 26).toFixed(0)} ${W + 10} ${(py - 8).toFixed(0)}" stroke="${road}" stroke-width="13" fill="none"/>
    <path d="M${(W * 0.42).toFixed(0)} -10 L ${(W * 0.5).toFixed(0)} ${h + 10}" stroke="${road}" stroke-width="10"/>
  </svg>`;
}
function mapBlock(c, h = 200) {
  return `<div class="mapbox">${mapSvg(c, { h })}<div class="pin"><b>${esc(c.name)}</b><i></i></div></div>`;
}

function baseCss(c, fonts) {
  const p = c.pal;
  return `${fontFaces(fonts)}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:390px;background:${p.bg}}
  body{color:${p.ink};font-family:"DM Sans",${SCRIPTS};font-size:15px;line-height:1.5;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility;padding-top:34px}
  img{display:block}
  .ribbon{position:relative;z-index:5;background:${p.dark ? p.accent : p.ink};color:${p.dark ? p.onAccent : p.bg};font:600 11px/1 "DM Sans",${SCRIPTS};letter-spacing:.02em;text-align:center;padding:7px 12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .ph{position:relative;overflow:hidden;background:${p.soft}}
  .ph img{width:100%;height:100%;object-fit:cover}
  .sample{position:absolute;right:10px;bottom:10px;font:600 10px/1 "DM Sans",sans-serif;letter-spacing:.03em;color:#fff;background:#0000004d;backdrop-filter:blur(6px);padding:5px 8px;border-radius:999px}
  .kick{display:flex;align-items:baseline;gap:10px;font:700 12px/1.2 "DM Sans",${SCRIPTS};letter-spacing:.14em;text-transform:uppercase;color:${p.accentText};margin-bottom:12px}
  .kick .loc{letter-spacing:0;text-transform:none;font-weight:600;color:${p.muted};font-size:12px}
  .mapbox{position:relative;border-radius:16px;overflow:hidden;border:1px solid ${p.line}}
  .map{display:block}
  .pin{position:absolute;left:50%;top:50%;transform:translate(-50%,-100%);display:flex;flex-direction:column;align-items:center}
  .pin b{background:${p.accent};color:${p.onAccent};font:700 13px/1 "DM Sans",${SCRIPTS};padding:9px 12px;border-radius:10px;white-space:nowrap;box-shadow:0 8px 22px #0000003a;max-width:260px;overflow:hidden;text-overflow:ellipsis}
  .pin i{width:0;height:0;border:7px solid transparent;border-top-color:${p.accent};border-bottom:0}
  .samplenote{font-size:11.5px;color:${p.muted};margin-top:10px}
  /* hero entrance: the worker plays these for the video and finishes them for the stills */
  @keyframes rise{from{opacity:0;transform:translateY(26px)}to{opacity:1;transform:none}}
  @keyframes fade{from{opacity:0}to{opacity:1}}
  @keyframes settle{from{transform:scale(1.14)}to{transform:scale(1)}}
  @keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}}
  [data-in]{animation:rise .9s cubic-bezier(.2,.75,.2,1) both;animation-delay:calc(var(--d,0) * 1s)}
  [data-in="fade"]{animation-name:fade}
  [data-in="settle"]{animation:settle 1.9s cubic-bezier(.2,.7,.2,1) both}
  [data-in="grow"]{animation-name:grow;transform-origin:left}
  :lang(ja) h1,:lang(ja) h2,:lang(ja) p,:lang(ja) b{word-break:auto-phrase;line-break:strict}
  /* Devanagari / Gujarati: letter-spacing breaks conjuncts, a tight line-height clips the vowel signs, no fake italics */
  :lang(hi) *,:lang(gu) *{letter-spacing:0!important}
  :lang(hi) h1,:lang(gu) h1,:lang(hi) h2,:lang(gu) h2{line-height:1.28!important}
  :lang(hi) .local,:lang(gu) .local{font-style:normal!important}
  `;
}

const doc = (c, css, body) => `<!doctype html><html lang="${TL}" data-density="${c.density}" data-family="${c.family}"><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;

// The bottom action bar every phone site carries. The worker hides it on the page and lays it over the phone screen
// (it stays put while the page scrolls in the video, and sits on each album screen).
function actbar(c, style) {
  const p = c.pal;
  const primary = `<span class="ab1">${c.cta.icon}<b>${esc(c.cta.short)}</b></span>`;
  const second = `<span class="ab2">${c.ctaKind === "call" ? I.chat : I.phone}<b>${esc(c.cta.second)}</b></span>`;
  const dir = c.portfolio ? `<span class="ab2">${I.list}<b>CV</b></span>` : `<span class="ab2">${I.pin}<b>${esc(T.directions)}</b></span>`;
  return `<div data-actbar class="actbar ${style}">${second}${dir}${primary}</div>
  <style>.actbar{position:fixed;left:0;right:0;bottom:0;z-index:20;display:grid;grid-template-columns:1fr 1fr 1.35fr;gap:8px;padding:10px 12px 14px;background:${p.dark ? mix(p.bg, "#000000", 0.2) + "f2" : p.bg + "f2"};backdrop-filter:blur(10px);border-top:1px solid ${p.line}}
  .actbar span{display:flex;align-items:center;justify-content:center;gap:7px;height:46px;border-radius:${style === "sharp" ? "6px" : style === "pill" ? "999px" : "12px"};font:700 14px/1 "DM Sans",${SCRIPTS}}
  .actbar .ab1{background:${c.ctaKind === "whatsapp" && c.density !== "premium" ? "#1fa855" : c.ctaKind === "line" ? "#06c755" : p.accent};color:${(c.ctaKind === "whatsapp" && c.density !== "premium") || c.ctaKind === "line" ? "#fff" : p.onAccent}}
  .actbar .ab2{background:${p.dark ? mix(p.bg, "#ffffff", 0.08) : p.card};color:${p.ink};border:1px solid ${p.line};font-weight:600;font-size:13px}
  </style>`;
}

// ---------------------------------------------------------------------------------------------------------------------
// MINIMAL: one big photograph, a serif headline, a short price list, one more photograph, the visit block.
// ---------------------------------------------------------------------------------------------------------------------
function minimal(c) {
  const p = c.pal, k = c.copy;
  const [hero, d1, d2] = c.pics;
  const css = baseCss(c, ["fraunces", "fraunces-i", "dm"]) + `
  .nav{display:flex;align-items:center;justify-content:space-between;padding:16px 22px}
  .logo{font:600 21px/1.1 "Fraunces",${SCRIPTS};letter-spacing:-.01em;max-width:270px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .menu{width:42px;height:42px;border-radius:50%;border:1px solid ${p.line};display:grid;place-items:center}
  .menu i{display:block;width:16px;height:1.5px;background:${p.ink};box-shadow:0 -5px 0 ${p.ink},0 5px 0 ${p.ink}}
  .hero-ph{margin:0 14px;height:${hero ? 405 : 0}px;border-radius:22px}
  .hero-ph img{transform-origin:50% 60%}
  .htext{padding:26px 22px 34px}
  .where{display:flex;align-items:center;gap:6px;font-size:13px;font-weight:600;color:${p.muted};margin-bottom:14px}
  h1{font:500 ${hero ? 42 : 52}px/1.02 "Fraunces",${SCRIPTS};letter-spacing:-.025em;font-variation-settings:"opsz" 144;margin-bottom:14px}
  .local{font:italic 400 21px/1.3 "Fraunces",${SCRIPTS};color:${p.accentText};margin-bottom:12px}
  .sub{font-size:16.5px;line-height:1.5;color:${p.muted};max-width:330px}
  .btn{display:flex;align-items:center;justify-content:center;gap:9px;height:56px;margin-top:24px;border-radius:999px;background:${p.ink};color:${p.bg};font-weight:600;font-size:16px}
  .btn svg{color:${c.ctaKind === "whatsapp" ? "#25d366" : p.accent}}
  .alt{display:block;text-align:center;margin-top:14px;font-size:14px;font-weight:600;text-decoration:underline;text-underline-offset:4px;color:${p.ink}}
  section{padding:42px 22px}
  .rule{border-top:1px solid ${p.line}}
  h2{font:500 31px/1.08 "Fraunces",${SCRIPTS};letter-spacing:-.02em;margin-bottom:22px}
  .row{display:grid;grid-template-columns:1fr auto;gap:4px 16px;padding:16px 0;border-bottom:1px solid ${p.line}}
  .row:first-of-type{border-top:1px solid ${p.line}}
  .row b{font-size:17px;font-weight:600}
  .row em{font-style:normal;font-weight:600;font-size:16px;color:${p.ink};white-space:nowrap}
  .row em small{font-size:11px;font-weight:600;color:${p.muted};margin-right:5px;letter-spacing:.04em;text-transform:uppercase}
  .row span{grid-column:1/-1;font-size:15px;color:${p.muted};line-height:1.45}
  .wide{margin:0 14px;height:300px;border-radius:22px}
  .why li{list-style:none;display:grid;grid-template-columns:44px 1fr;align-items:baseline;padding:14px 0;border-bottom:1px solid ${p.line};font-size:17px;font-weight:500}
  .why li i{font:italic 500 20px/1 "Fraunces",serif;color:${p.accentText}}
  .about p{font:400 21px/1.45 "Fraunces",${SCRIPTS};letter-spacing:-.005em;font-variation-settings:"opsz" 30}
  .hours{margin:18px 0 6px}
  .hours div{display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px dashed ${p.line};font-size:15px}
  .hours div b{font-weight:600}
  .addr{display:flex;gap:8px;align-items:center;font-size:16px;font-weight:600;margin:18px 0 4px}
  .closing{text-align:center;padding:56px 22px 46px;background:${p.ink};color:${p.bg}}
  .closing h2{font-size:36px;margin-bottom:10px;color:${p.bg}}
  .closing .local{color:${mix(p.accent, "#ffffff", 0.45)}}
  .closing .btn{background:${p.bg};color:${p.ink}}
  footer{padding:24px 22px 120px;font-size:12.5px;color:${p.muted};text-align:center;line-height:1.6;background:${p.ink};border-top:1px solid ${mix(p.ink, p.bg, 0.15)}}
  footer b{color:${p.bg}}
  .typehero{margin:0 14px;border-radius:22px;height:300px;background:${p.accent};color:${p.onAccent};display:grid;place-items:center;overflow:hidden;position:relative}
  .typehero b{font:500 230px/1 "Fraunces",serif;letter-spacing:-.05em;opacity:.95}
  .typehero:after{content:"";position:absolute;inset:18px;border:1px solid currentColor;border-radius:14px;opacity:.35}
  `;
  const body = `${ribbon(c)}
  <div class="nav"><div class="logo">${esc(c.name)}</div><div class="menu"><i></i></div></div>
  ${hero ? `<figure class="ph hero-ph"><img data-in="settle" src="${hero.src}" alt="" style="object-position:${hero.focus}">${chip()}</figure>` : `<div class="typehero" data-in="fade"><b>${esc(c.initial)}</b></div>`}
  <div class="htext">
    ${c.place ? `<div class="where" data-in style="--d:.15">${I.pin}${esc(c.place)}</div>` : ""}
    <h1 data-in style="--d:.25">${esc(k.headline)}</h1>
    ${k.local_line ? `<div class="local" data-in style="--d:.4">${esc(k.local_line)}</div>` : ""}
    <p class="sub" data-in style="--d:.5">${esc(k.sub)}</p>
    <div class="btn" data-in style="--d:.65">${c.cta.icon}${esc(c.cta.label)}</div>
    <span class="alt" data-in="fade" style="--d:.8">${esc(c.portfolio ? (PF[TL] || PF.en).cv : c.ctaKind === "call" ? T.orMessage : T.orCall)}</span>
  </div>
  <section class="rule">${c.portfolio ? `<div class="kick"><span>${esc((PF[TL] || PF.en).work)}</span></div>` : label(c, "services")}<h2>${esc(c.portfolio ? (PF[TL] || PF.en).workH : c.sweets && TL === "en" ? "Sweets and farsan" : c.family === "food" ? T.whatWeServe : T.whatWeDo)}</h2>
    ${c.svc.map((s) => `<div class="row"><b>${esc(s.title)}</b>${s.price ? `<em>${T.from ? `<small>${esc(T.from)}</small>` : ""}${esc(s.price)}</em>` : ""}<span>${esc(s.line)}</span></div>`).join("")}
    ${c.portfolio ? "" : `<div class="samplenote">${esc(T.samplePrices)}</div>`}</section>
  ${d1 ? img(d1, "wide") : ""}
  ${c.why.length ? `<section>${label(c, "why")}<ol class="why">${c.why.map((w, i) => `<li><i>0${i + 1}</i>${esc(w)}</li>`).join("")}</ol></section>` : ""}
  <section class="rule about">${label(c, "about")}<p>${esc(k.about)}</p></section>
  ${d2 ? img(d2, "wide") : ""}
  ${c.portfolio ? `<section class="rule"><div class="kick"><span>${esc((PF[TL] || PF.en).reach)}</span></div><h2>${esc((PF[TL] || PF.en).reachH)}</h2>
    <div class="hours">${(PF[TL] || PF.en).links.map(([d, t]) => `<div><span>${esc(d)}</span><b>${esc(t)}</b></div>`).join("")}</div>
    ${c.place ? `<div class="addr">${I.pin}${esc(c.place)}</div>` : ""}
    <div class="samplenote">${esc((PF[TL] || PF.en).sample)}</div></section>` : `<section>${label(c, "visit")}<h2>${esc(c.area ? T.findUsIn(c.area) : c.city ? T.findUsIn(c.city) : T.findUs)}</h2>
    ${mapBlock(c, 190)}
    <div class="addr">${I.pin}${esc(c.place || c.name)}</div>
    <div class="hours">${c.hours.map(([d, t]) => `<div><span>${esc(d)}</span><b>${esc(t)}</b></div>`).join("")}</div>
    <div class="samplenote">${esc(T.sampleHours)}</div></section>`}
  <div class="closing"><h2>${esc(k.cta && k.cta.length < 26 ? k.cta : T.comeSee)}</h2>${k.local_line ? `<div class="local">${esc(k.local_line)}</div>` : ""}<div class="btn">${c.cta.icon}${esc(c.cta.label)}</div></div>
  <footer><b>${esc(c.name)}</b>${c.place ? " · " + esc(c.place) : ""}<br>${esc((T.ribbon || UI.en.ribbon)(c.name))}<br>${esc(T.footer)}</footer>
  ${actbar(c, "pill")}`;
  return doc(c, css, body);
}

// ---------------------------------------------------------------------------------------------------------------------
// BALANCED: photo hero with an overlapping card, a trust strip, service cards with prices, steps, hours + map, CTA band.
// ---------------------------------------------------------------------------------------------------------------------
function balanced(c) {
  const p = c.pal, k = c.copy;
  const [hero, d1, d2, d3] = c.pics;
  const heavy = c.family === "fitness" || c.family === "services";
  const disp = c.family === "fitness" ? `"Mona Sans"` : heavy || c.m.vivid ? `"Bricolage Grotesque"` : `"Manrope"`;
  const fonts = ["dm", c.family === "fitness" ? "mona" : heavy || c.m.vivid ? "bricolage" : "manrope", "manrope"];
  const css = baseCss(c, [...new Set(fonts)]) + `
  .top{display:flex;justify-content:space-between;gap:10px;padding:9px 18px;font-size:12px;font-weight:600;color:${p.muted};border-bottom:1px solid ${p.line}}
  .top span{display:flex;align-items:center;gap:5px;white-space:nowrap}
  .nav{display:flex;align-items:center;gap:11px;padding:13px 18px}
  .mono{flex:none;width:38px;height:38px;border-radius:11px;background:${p.accent};color:${p.onAccent};display:grid;place-items:center;font:800 18px/1 ${disp},sans-serif}
  .nav b{flex:1;font:800 17px/1.15 ${disp},${SCRIPTS};letter-spacing:-.01em;${c.family === "fitness" ? "font-stretch:112%;text-transform:uppercase;" : ""}white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .nav .call{flex:none;display:flex;align-items:center;gap:6px;height:38px;padding:0 13px;border-radius:10px;border:1.5px solid ${p.ink};font-weight:700;font-size:13px}
  .hero{position:relative;height:${hero ? 300 : 200}px;margin:0}
  .hero .ph{position:absolute;inset:0}
  .hero .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0000 50%,#00000040)}
  .typebg{position:absolute;inset:0;background:${p.accent};overflow:hidden}
  .typebg b{position:absolute;right:-18px;bottom:-60px;font:800 300px/1 ${disp},sans-serif;color:${p.onAccent};opacity:.14;letter-spacing:-.06em}
  .hcard{position:relative;margin:-60px 14px 0;background:${p.dark ? p.card : "#ffffff"};border-radius:20px;padding:24px 20px 22px;box-shadow:0 18px 50px ${p.dark ? "#00000080" : "#0f172a1f"};border:1px solid ${p.line}}
  .where{display:inline-flex;align-items:center;gap:6px;font-size:12.5px;font-weight:700;color:${p.accentText};background:${p.soft};padding:6px 10px;border-radius:999px;margin-bottom:14px}
  h1{font:800 ${c.family === "fitness" ? 37 : 34}px/1.04 ${disp},${SCRIPTS};letter-spacing:-.03em;${c.family === "fitness" ? "font-stretch:118%;text-transform:uppercase;letter-spacing:-.01em;" : ""}margin-bottom:12px}
  .local{font:600 17px/1.35 "DM Sans",${SCRIPTS};color:${p.accentText};margin-bottom:8px}
  .sub{font-size:16px;color:${p.muted};line-height:1.5}
  .btns{display:grid;grid-template-columns:1.4fr 1fr;gap:10px;margin-top:20px}
  .b1,.b2{display:flex;align-items:center;justify-content:center;gap:8px;height:52px;border-radius:12px;font-weight:700;font-size:15px}
  .b1{background:${p.accent};color:${p.onAccent}}
  .b2{border:1.5px solid ${p.line};color:${p.ink}}
  .trust{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:22px 14px 8px}
  .trust div{background:${p.card};border:1px solid ${p.line};border-radius:14px;padding:12px 10px;font-size:13.5px;font-weight:600;line-height:1.3}
  .trust i{display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:${p.accent};color:${p.onAccent};margin-bottom:8px}
  section{padding:38px 18px}
  h2{font:800 29px/1.08 ${disp},${SCRIPTS};letter-spacing:-.025em;${c.family === "fitness" ? "font-stretch:115%;text-transform:uppercase;letter-spacing:0;" : ""}margin-bottom:20px}
  .cards{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .sc{background:${p.card};border:1px solid ${p.line};border-radius:16px;padding:16px 14px 14px;display:flex;flex-direction:column;min-height:168px}
  .sc .n{font:800 12px/1 ${disp},sans-serif;color:${p.accentText};margin-bottom:12px}
  .sc b{font-size:16px;line-height:1.2;font-weight:700;margin-bottom:6px}
  .sc span{font-size:14.5px;color:${p.muted};line-height:1.4;flex:1}
  .sc em{font-style:normal;margin-top:12px;padding-top:10px;border-top:1px solid ${p.line};font-weight:800;font-size:16px}
  .sc em small{font-weight:600;font-size:11px;color:${p.muted};margin-right:4px}
  .pair{display:grid;grid-template-columns:1.2fr 1fr;gap:10px;padding:0 18px}
  .pair .ph{height:250px;border-radius:16px}
  .steps li{list-style:none;display:grid;grid-template-columns:46px 1fr;align-items:center;gap:6px;padding:12px 0}
  .steps li i{display:grid;place-items:center;width:38px;height:38px;border-radius:50%;border:1.5px solid ${p.accent};font:800 15px/1 ${disp},sans-serif;color:${p.accentText};font-style:normal}
  .steps li:first-child i{background:${p.accent};color:${p.onAccent}}
  .steps li b{font-size:16px;font-weight:600}
  .visit{background:${p.card};border-top:1px solid ${p.line};border-bottom:1px solid ${p.line}}
  .hrs{margin-top:16px;border:1px solid ${p.line};border-radius:14px;overflow:hidden;background:${p.dark ? p.bg : "#fff"}}
  .hrs div{display:flex;justify-content:space-between;padding:12px 14px;border-bottom:1px solid ${p.line};font-size:14.5px}
  .hrs div:last-child{border-bottom:0}
  .hrs b{font-weight:700}
  .addr{display:flex;gap:8px;align-items:center;font-size:15px;font-weight:700;margin:16px 0 0}
  .about p{font-size:17px;line-height:1.6}
  .band{margin:0 14px;border-radius:22px;background:${p.accent};color:${p.onAccent};padding:30px 22px;position:relative;overflow:hidden}
  .band h2{color:${p.onAccent};font-size:30px;margin-bottom:8px}
  .band p{opacity:.85;margin-bottom:18px}
  .band .b1{background:${p.onAccent};color:${p.accent}}
  footer{padding:30px 18px 120px;font-size:12.5px;color:${p.muted};line-height:1.6}
  footer b{color:${p.ink}}
  `;
  const whyIcons = [I.check, I.clock, I.star];
  const body = `${ribbon(c)}
  <div class="top"><span>${I.clock}${esc(c.hours[0][0])} · ${esc(c.hours[0][1])}</span>${c.city ? `<span>${I.pin}${esc(c.city)}</span>` : ""}</div>
  <div class="nav"><span class="mono">${esc(c.initial)}</span><b>${esc(c.name)}</b><span class="call">${I.phone}${esc(T.call)}</span></div>
  <div class="hero">${hero ? `<figure class="ph"><img data-in="settle" src="${hero.src}" alt="" style="object-position:${hero.focus}">${chip()}</figure>` : `<div class="typebg"><b>${esc(c.initial)}</b></div>`}</div>
  <div class="hcard" data-in style="--d:.1">
    ${c.place ? `<div class="where">${I.pin}${esc(c.place)}</div>` : ""}
    <h1 data-in style="--d:.25">${esc(k.headline)}</h1>
    ${k.local_line ? `<div class="local" data-in style="--d:.35">${esc(k.local_line)}</div>` : ""}
    <p class="sub" data-in style="--d:.45">${esc(k.sub)}</p>
    <div class="btns" data-in style="--d:.6"><span class="b1">${c.cta.icon}${esc(c.cta.label)}</span><span class="b2">${c.ctaKind === "call" ? I.chat : I.phone}${esc(c.cta.second)}</span></div>
  </div>
  ${c.why.length ? `<div class="trust">${c.why.map((w, i) => `<div><i>${whyIcons[i % 3]}</i>${esc(w)}</div>`).join("")}</div>` : ""}
  <section>${label(c, "services")}<h2>${esc(c.family === "food" ? T.onTheMenu : c.family === "retail" ? T.whatYoullFind : T.whatWeCanDo)}</h2>
    <div class="cards">${c.svc.map((s, i) => `<div class="sc"><span class="n">0${i + 1}</span><b>${esc(s.title)}</b><span>${esc(s.line)}</span><em>${T.from ? `<small>${esc(T.from)}</small>` : ""}${esc(s.price)}</em></div>`).join("")}</div>
    <div class="samplenote">${esc(T.samplePrices)}</div></section>
  ${d1 && d2 ? `<div class="pair">${img(d1)}${img(d2)}</div>` : d1 ? `<div class="pair" style="grid-template-columns:1fr">${img(d1)}</div>` : ""}
  ${c.steps.length ? `<section>${label(c, "steps")}<h2>${esc(T.threeSteps)}</h2>
    <ol class="steps">${c.steps.map((s, i) => `<li><i>${i + 1}</i><b>${esc(s)}</b></li>`).join("")}</ol></section>` : ""}
  <section class="visit">${label(c, "visit")}<h2>${esc(c.area ? T.inX(c.area + (c.city ? ", " + c.city : "")) : c.city ? T.findUsIn(c.city) : T.findUs)}</h2>
    ${mapBlock(c, 180)}
    <div class="addr">${I.pin}${esc(c.place || c.name)}</div>
    <div class="hrs">${c.hours.map(([d, t]) => `<div><span>${esc(d)}</span><b>${esc(t)}</b></div>`).join("")}</div>
    <div class="samplenote">${esc(T.sampleHours)}</div></section>
  <section class="about">${label(c, "about")}<p>${esc(k.about)}</p></section>
  ${d3 ? `<div class="pair" style="grid-template-columns:1fr;margin-bottom:30px">${img(d3)}</div>` : ""}
  <div class="band"><h2>${esc(k.cta && k.cta.length < 24 ? k.cta : T.talkToday)}</h2><p>${esc(k.sub)}</p><div class="btns" style="grid-template-columns:1fr"><span class="b1">${c.cta.icon}${esc(c.cta.label)}</span></div></div>
  <footer><b>${esc(c.name)}</b>${c.place ? " · " + esc(c.place) : ""}<br>${esc((T.ribbon || UI.en.ribbon)(c.name))}<br>${esc(T.footer)}</footer>
  ${actbar(c, "rounded")}`;
  return doc(c, css, body);
}

// ---------------------------------------------------------------------------------------------------------------------
// DENSE: information first. Info bar, photo hero with a boxed title, quick tiles, a pick, the whole menu with prices,
// an info table (hours, closed day, payment, seats/area), access, reserve block. Small type, bilingual labels.
// ---------------------------------------------------------------------------------------------------------------------
function dense(c) {
  const p = c.pal, k = c.copy;
  const [hero, d1, d2, d3, d4] = c.pics;
  const css = baseCss(c, ["manrope", "dm"]) + `
  body{font-size:15px;line-height:1.55}
  .bar{display:flex;gap:12px;justify-content:space-between;background:${p.accent};color:${p.onAccent};font-size:11.5px;font-weight:700;padding:7px 12px;white-space:nowrap;overflow:hidden}
  .nav{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#fff;border-bottom:2px solid ${p.ink}}
  .mono{flex:none;width:34px;height:34px;background:${p.ink};color:#fff;display:grid;place-items:center;font:800 16px/1 "Manrope",sans-serif}
  .nav b{flex:1;font:800 16px/1.15 "Manrope",${SCRIPTS};letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .nav .r{display:flex;gap:6px}
  .nav .r span{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;width:46px;height:40px;border:1px solid ${p.line};font-size:9.5px;font-weight:700;line-height:1}
  .nav .r span:last-child{background:${p.accent};border-color:${p.accent};color:${p.onAccent}}
  .hero{position:relative;height:${hero ? 230 : 150}px}
  .hero .ph{position:absolute;inset:0}
  .typebg{position:absolute;inset:0;background:repeating-linear-gradient(135deg,${p.ink} 0 14px,${mix(p.ink, "#ffffff", 0.08)} 14px 28px)}
  .tbox{position:relative;margin:-64px 12px 0;background:#fff;border-top:4px solid ${p.accent};padding:16px 16px 16px;box-shadow:0 10px 30px #0000001f}
  .where{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;color:${p.muted};margin-bottom:6px}
  h1{font:800 26px/1.15 "Manrope",${SCRIPTS};letter-spacing:-.02em;margin-bottom:8px}
  .local{font:700 16px/1.4 ${SCRIPTS};color:${p.accentText};margin-bottom:6px}
  .sub{font-size:15px;color:${p.muted}}
  .btns{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:14px}
  .b1,.b2{display:flex;align-items:center;justify-content:center;gap:7px;height:46px;font-weight:800;font-size:14px}
  .b1{background:${c.ctaKind === "line" ? "#06c755" : p.accent};color:#fff}
  .b2{background:${p.ink};color:#fff}
  .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}
  .chips span{font-size:13px;font-weight:600;border:1px solid ${p.line};background:${mix("#ffffff", p.accent, 0.05)};padding:5px 8px;white-space:nowrap}
  .chips b{font-family:"Manrope",sans-serif;font-weight:800;color:${p.accentText};margin-left:3px}
  .faq div{background:#fff;border:1px solid ${p.line};padding:12px;margin-bottom:6px}
  .faq b{display:flex;gap:8px;font-size:15px;line-height:1.35}
  .faq b:before{content:"Q";font-family:"Manrope",sans-serif;font-weight:800;color:${p.accentText}}
  .faq p{font-size:15px;color:${p.muted};margin-top:5px;padding-left:20px}
  .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:14px 12px}
  .tiles div{background:#fff;border:1px solid ${p.line};height:78px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:13px;font-weight:800;color:${p.ink}}
  .tiles div svg{color:${p.accentText}}
  .tiles div small{font-size:9.5px;font-weight:700;color:${p.muted};letter-spacing:.06em}
  section{padding:22px 12px}
  .hd{display:flex;align-items:flex-end;justify-content:space-between;border-bottom:2px solid ${p.ink};padding-bottom:7px;margin-bottom:12px}
  .hd b{font:800 22px/1 "Manrope",sans-serif;letter-spacing:.02em;text-transform:uppercase}
  .hd span{font:700 12px/1.2 ${SCRIPTS};color:${p.accentText}}
  .pick{display:grid;grid-template-columns:150px 1fr;background:#fff;border:1px solid ${p.line}}
  .pick .ph{height:160px}
  .pick div.t{padding:12px}
  .badge{display:inline-block;background:${p.accent};color:#fff;font-size:10.5px;font-weight:800;padding:3px 7px;margin-bottom:7px}
  .pick b{display:block;font-size:16px;line-height:1.25;margin-bottom:4px}
  .pick p{font-size:14.5px;color:${p.muted};line-height:1.45}
  .pick em{display:block;font-style:normal;font:800 20px/1 "Manrope",sans-serif;color:${p.accentText};margin-top:8px}
  .menu{display:grid;gap:6px;margin-top:8px}
  .mi{background:#fff;border:1px solid ${p.line};display:grid;grid-template-columns:52px 1fr}
  .mi>i{display:grid;place-items:center;font:800 17px/1 "Manrope",sans-serif;font-style:normal;color:${p.onAccent};background:${p.accent}}
  .mi .ph{height:100%;min-height:96px}.mi .ph .sample{display:none}
  .mi div{padding:10px 12px;display:flex;flex-direction:column}
  .mi b{font-size:16px;line-height:1.25}
  .mi span{font-size:14px;color:${p.muted};line-height:1.4;flex:1;margin:3px 0 6px}
  .mi em{font-style:normal;font:800 17px/1 "Manrope",sans-serif;color:${p.accentText}}
  .list{background:#fff;border:1px solid ${p.line};margin-top:6px}
  .list div{display:flex;justify-content:space-between;gap:10px;padding:10px 12px;border-bottom:1px dotted ${p.line};font-size:15px}
  .list div:last-child{border-bottom:0}
  .list em{font-style:normal;font-weight:800;font-family:"Manrope",sans-serif;white-space:nowrap}
  table{width:100%;border-collapse:collapse;background:#fff;font-size:15px}
  th,td{border:1px solid ${p.line};padding:9px 10px;text-align:left;vertical-align:top}
  th{width:34%;background:${mix("#ffffff", p.accent, 0.07)};font-weight:800;font-size:12px}
  th small{display:block;font-weight:700;color:${p.muted};font-size:10.5px}
  .why{display:grid;gap:6px}
  .why div{display:grid;grid-template-columns:34px 1fr;align-items:center;background:#fff;border:1px solid ${p.line};padding:11px 10px;font-weight:700;font-size:15px}
  .why i{font:800 18px/1 "Manrope",sans-serif;color:${p.accentText};font-style:normal}
  .gal{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:110px 110px;gap:6px}
  .gal .ph:first-child{grid-row:1/3}
  .about p{font-size:15px;line-height:1.7;background:#fff;border:1px solid ${p.line};padding:12px}
  .res{background:${p.ink};color:#fff;margin:4px 12px 0;padding:18px 14px}
  .res .hd{border-color:#fff}
  .res .hd span{color:${mix(p.accent, "#ffffff", 0.35)}}
  .res p{font-size:15px;opacity:.85;margin-bottom:12px}
  .res .b2{background:#fff;color:${p.ink}}
  footer{padding:18px 12px 120px;font-size:11.5px;color:${p.muted};line-height:1.6}
  footer b{color:${p.ink}}
  .mapbox{border-radius:0}
  `;
  const tileSet = [
    [I.list, TL === "en" ? c.L("services").en : T.onTheMenu, TL === "en" ? c.L("services").loc : null], [I.clock, T.tiles.hours, TL === "en" ? c.L("hours").loc : null], [I.pin, T.tiles.access, TL === "en" ? c.L("visit").loc : null],
    [I.cal, c.family === "food" ? T.tiles.reserve : T.tiles.book, TL === "en" && c.L("contact").loc ? c.L("contact").loc.split("・")[0] : null], [I.bag, c.family === "food" ? T.tiles.takeout : T.tiles.shop, TL === "en" && c.lang === "ja" ? (c.family === "food" ? "テイクアウト" : "ショップ") : null], [I.card, T.tiles.payment, TL === "en" && c.lang === "ja" ? "お支払い" : null],
  ];
  const H = (k2, big) => { const l = c.L(k2); const own = TL !== "en" && TL !== "ja" && LABELS[k2]?.[TL]; if (own) return `<div class="hd"><b>${esc(own)}</b></div>`; return `<div class="hd"><b>${esc(big || l.en)}</b>${l.loc ? `<span dir="${l.dir}">${esc(l.loc)}</span>` : ""}</div>`; };
  const menuPics = [d1, d2, d3, d4].filter(Boolean);
  const top = c.svc[0];
  const body = `${ribbon(c)}
  <div class="bar"><span>${esc(c.hours.map(([d, t]) => `${d} ${t}`).slice(0, 2).join(" / "))}</span>${c.city ? `<span>${esc(c.city)}</span>` : ""}</div>
  <div class="nav"><span class="mono">${esc(c.initial)}</span><b>${esc(c.name)}</b><div class="r"><span>${I.phone}${esc(TL === "en" || TL === "ja" ? "TEL" : T.phone)}</span><span>${c.cta.icon}${esc(TL === "en" && c.cta.short.length < 8 ? c.cta.short.toUpperCase() : c.cta.short)}</span></div></div>
  <div class="hero">${hero ? `<figure class="ph"><img data-in="settle" src="${hero.src}" alt="" style="object-position:${hero.focus}">${chip()}</figure>` : `<div class="typebg"></div>`}</div>
  <div class="tbox" data-in style="--d:.1">
    ${c.place ? `<div class="where">${I.pin}${esc(c.place)}</div>` : ""}
    <h1 data-in style="--d:.2">${esc(k.headline)}</h1>
    ${k.local_line ? `<div class="local" data-in style="--d:.3">${esc(k.local_line)}</div>` : ""}
    <p class="sub" data-in style="--d:.4">${esc(k.sub)}</p>
    <div class="chips" data-in style="--d:.45">${c.svc.slice(0, 3).map((s) => `<span>${esc(s.title)} <b>${esc(s.price)}</b></span>`).join("")}</div>
    <div class="btns" data-in style="--d:.5"><span class="b1">${c.cta.icon}${esc(c.cta.label)}</span><span class="b2">${I.phone}${esc(T.call)}</span></div>
  </div>
  <div class="tiles">${tileSet.map(([ic, en, loc], i) => `<div data-in style="--d:${(0.6 + i * 0.06).toFixed(2)}">${ic}${esc(en)}${loc ? `<small>${esc(loc)}</small>` : ""}</div>`).join("")}</div>
  ${top ? `<section>${H("pick", "Recommended")}
    <div class="pick">${img(d1 || hero)}<div class="t"><span class="badge">${esc(TL === "en" ? c.L("pick").loc || T.popular : T.popular)}</span><b>${esc(top.title)}</b><p>${esc(top.line)}</p><em>${esc(top.price)}</em></div></div></section>` : ""}
  <section>${H("services", c.family === "food" ? "Menu" : "Price list")}
    <div class="menu">${c.svc.slice(1).map((s, i) => `<div class="mi"><i>${String(i + 2).padStart(2, "0")}</i><div><b>${esc(s.title)}</b><span>${esc(s.line)}</span><em>${esc(s.price)}</em></div></div>`).join("")}</div>
    <div class="list">${c.extras.map((e) => `<div><span>${esc(e.title)}</span><em>${esc(e.price)}</em></div>`).join("")}</div>
    <div class="samplenote">${esc(TL === "en" && c.m.iso === "JP" ? "Sample prices (tax incl.). Your own menu goes here." : T.samplePrices)}</div></section>
  ${c.why.length ? `<section>${H("why", "Our promise")}<div class="why">${c.why.map((w, i) => `<div><i>0${i + 1}</i>${esc(w)}</div>`).join("")}</div></section>` : ""}
  ${menuPics.length >= 2 ? `<section style="padding-top:4px"><div class="gal">${img(menuPics[0])}${img(menuPics[1])}${img(menuPics[2] || hero)}</div></section>` : ""}
  <section>${H("info", "Info")}
    <table>
      ${c.hours.map(([d, t]) => `<tr><th>${esc(d)}${TL === "en" && c.lang === "ja" ? `<small>${esc({ Lunch: "ランチ", Dinner: "ディナー", Closed: "定休日" }[d] || "")}</small>` : ""}</th><td>${esc(t)}</td></tr>`).join("")}
      <tr><th>${esc(T.table.payment)}${TL === "en" && c.lang === "ja" ? "<small>お支払い</small>" : ""}</th><td>${esc(c.pay.join(" · "))}</td></tr>
      <tr><th>${esc(T.table.area)}${TL === "en" && c.lang === "ja" ? "<small>所在地</small>" : ""}</th><td>${esc(c.place || "-")}</td></tr>
      <tr><th>${esc(T.table.booking)}${TL === "en" && c.lang === "ja" ? "<small>ご予約</small>" : ""}</th><td>${esc(c.cta.short)} · ${esc(T.phone)}</td></tr>
    </table>
    <div class="samplenote">${esc(T.sampleHoursPay)}</div></section>
  <section style="padding-top:0">${H("visit", "Access")}${mapBlock(c, 170)}</section>
  ${c.faq.length ? `<section class="faq" style="padding-top:0">${H("faq", "FAQ")}${c.faq.map(([q, a]) => `<div><b>${esc(q)}</b><p>${esc(a)}</p></div>`).join("")}</section>` : ""}
  <section class="about" style="padding-top:0">${H("about", "About")}<p>${esc(k.about)}</p></section>
  <div class="res">${H("contact", c.family === "food" ? "Reserve" : "Contact")}<p>${esc(k.sub)}</p><div class="btns"><span class="b1">${c.cta.icon}${esc(c.cta.label)}</span><span class="b2">${I.phone}${esc(T.call)}</span></div></div>
  <footer><b>${esc(c.name)}</b>${c.place ? " · " + esc(c.place) : ""}<br>${esc((T.ribbon || UI.en.ribbon)(c.name))} · ${esc(T.footer)}</footer>
  ${actbar(c, "sharp")}`;
  return doc(c, css, body);
}

// ---------------------------------------------------------------------------------------------------------------------
// PREMIUM: dark, gold, a large serif, full-bleed photographs, a statement, a quiet price list, a private-visit close.
// ---------------------------------------------------------------------------------------------------------------------
function premium(c) {
  const p = c.pal, k = c.copy;
  const [hero, d1, d2, d3] = c.pics;
  const css = baseCss(c, ["instrument", "instrument-i", "manrope", "dm"]) + `
  .nav{display:grid;grid-template-columns:42px 1fr 42px;align-items:center;padding:16px 18px}
  .nav .m{width:42px;height:42px;display:grid;place-items:center}
  .nav .m i{display:block;width:18px;height:1px;background:${p.ink};box-shadow:0 -6px 0 ${p.ink},0 6px 0 ${p.ink}}
  .nav b{text-align:center;font:600 13px/1.2 "Manrope",sans-serif;letter-spacing:.32em;text-transform:uppercase;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .nav .w{width:42px;height:42px;border-radius:50%;border:1px solid ${p.line};display:grid;place-items:center;color:${p.accent}}
  .hero{position:relative;height:640px}
  .hero .ph{position:absolute;inset:0}
  .hero .ph:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0000 30%,${p.bg}d0 78%,${p.bg})}
  .typebg{position:absolute;inset:0;background:${mix(p.bg, p.accent, 0.12)}}
  .typebg b{position:absolute;left:50%;top:38%;transform:translate(-50%,-50%);font:400 330px/1 "Instrument Serif",serif;color:${p.accent};opacity:.35}
  .htext{position:absolute;left:0;right:0;bottom:0;padding:0 24px 34px;text-align:center}
  .where{font:600 11px/1 "Manrope",sans-serif;letter-spacing:.3em;text-transform:uppercase;color:${p.accent};margin-bottom:16px}
  .line{width:44px;height:1px;background:${p.accent};margin:0 auto 18px}
  h1{font:400 49px/1 "Instrument Serif",${SCRIPTS};letter-spacing:-.01em;margin-bottom:14px}
  .local{font:400 22px/1.4 "Instrument Serif",${SCRIPTS};color:${p.accent};margin-bottom:10px}
  .sub{font-size:15px;color:${p.muted};max-width:320px;margin:0 auto}
  .b1{display:inline-flex;align-items:center;justify-content:center;gap:9px;height:52px;padding:0 26px;margin-top:22px;border:1px solid ${p.accent};color:${p.ink};font:600 12.5px/1 "Manrope",sans-serif;letter-spacing:.18em;text-transform:uppercase}
  .b1 svg{color:${p.accent}}
  section{padding:56px 24px}
  .kick{justify-content:center;color:${p.accent};letter-spacing:.3em;font-family:"Manrope",sans-serif;font-weight:600;font-size:11px}
  .kick .loc{color:${p.muted};font-size:13px}
  h2{font:400 38px/1.05 "Instrument Serif",${SCRIPTS};text-align:center;margin-bottom:28px}
  h2 em{font-style:italic;color:${p.accent}}
  .stmt{text-align:center;font:400 29px/1.25 "Instrument Serif",${SCRIPTS};padding:64px 26px}
  .stmt:before{content:"";display:block;width:1px;height:46px;background:${p.accent};margin:0 auto 26px}
  .duo{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:0 14px}
  .duo .ph{height:290px}
  .duo .ph:nth-child(2){margin-top:46px}
  .full{height:420px;margin:0}
  .svc{border-top:1px solid ${p.line}}
  .svc div{display:grid;grid-template-columns:1fr auto;gap:2px 14px;padding:20px 0;border-bottom:1px solid ${p.line}}
  .svc b{font:400 23px/1.15 "Instrument Serif",${SCRIPTS}}
  .svc em{font-style:normal;font:600 12px/2 "Manrope",sans-serif;letter-spacing:.12em;color:${p.accent};white-space:nowrap}
  .svc span{grid-column:1/-1;font-size:16px;color:${p.muted}}
  .why{display:grid;gap:0;text-align:center}
  .why div{padding:18px 0;border-bottom:1px solid ${p.line};font:400 21px/1.3 "Instrument Serif",${SCRIPTS}}
  .why div:last-child{border:0}
  .visit{background:${p.card};text-align:center}
  .addr{font:600 11px/1.6 "Manrope",sans-serif;letter-spacing:.22em;text-transform:uppercase;margin:20px 0 12px}
  .hrs div{font-size:16px;color:${p.muted};padding:3px 0}
  .hrs b{color:${p.ink};font-weight:600}
  .close{text-align:center;padding:70px 24px 60px}
  .close h2{font-size:44px;margin-bottom:6px}
  footer{padding:20px 24px 120px;text-align:center;font-size:11.5px;color:${p.muted};letter-spacing:.04em;line-height:1.7;border-top:1px solid ${p.line}}
  footer b{color:${p.ink};font-weight:600;letter-spacing:.2em;text-transform:uppercase;font-family:"Manrope",sans-serif}
  `;
  const words = String(k.headline || "").trim().split(/\s+/);
  const h1 = words.length > 2 ? `${esc(words.slice(0, -2).join(" "))} <em style="font-style:italic;color:${p.accent}">${esc(words.slice(-2).join(" "))}</em>` : esc(k.headline);
  const body = `${ribbon(c)}
  <div class="nav"><span class="m"><i></i></span><b>${esc(c.name)}</b><span class="w">${c.cta.icon}</span></div>
  <div class="hero">${hero ? `<figure class="ph"><img data-in="settle" src="${hero.src}" alt="" style="object-position:${hero.focus}">${chip()}</figure>` : `<div class="typebg"><b>${esc(c.initial)}</b></div>`}
    <div class="htext">
      ${c.place ? `<div class="where" data-in="fade" style="--d:.2">${esc(c.place)}</div>` : ""}
      <div class="line" data-in="grow" style="--d:.3"></div>
      <h1 data-in style="--d:.4">${h1}</h1>
      ${k.local_line ? `<div class="local" data-in style="--d:.55">${esc(k.local_line)}</div>` : ""}
      <span class="b1" data-in style="--d:.7">${c.cta.icon}${esc(c.cta.label)}</span>
    </div></div>
  <div class="stmt">${esc(k.about)}</div>
  ${d1 && d2 ? `<div class="duo">${img(d1)}${img(d2)}</div>` : ""}
  <section>${label(c, "services")}<h2>${TL === "en" ? "The " : ""}<em>${esc(T.theKind[c.family === "retail" ? "retail" : c.family === "food" ? "food" : "other"])}</em></h2>
    <div class="svc">${c.svc.map((s) => `<div><b>${esc(s.title)}</b><em>${esc((T.from ? T.from.toUpperCase() + " " : "") + s.price)}</em><span>${esc(s.line)}</span></div>`).join("")}</div>
    <div class="samplenote" style="text-align:center">${esc(T.samplePrices)}</div></section>
  ${d3 ? img(d3, "full") : ""}
  ${c.why.length ? `<section>${label(c, "why")}<div class="why">${c.why.map((w) => `<div>${esc(w)}</div>`).join("")}</div></section>` : ""}
  <section class="visit">${label(c, "visit")}<h2>${c.area ? `<em>${esc(c.area)}</em>` : esc(c.city || T.visitUs)}</h2>
    ${mapBlock(c, 190)}
    <div class="addr">${esc(c.place || c.name)}</div>
    <div class="hrs">${c.hours.map(([d, t]) => `<div>${esc(d)} · <b>${esc(t)}</b></div>`).join("")}</div>
    <div class="samplenote">${esc(T.sampleHours)}</div></section>
  <div class="close">${label(c, "contact")}<h2>${esc(k.cta && k.cta.length < 26 ? k.cta : T.visitUs)}</h2>${k.local_line ? `<div class="local" style="font:400 21px/1.4 'Instrument Serif',${SCRIPTS};color:${p.accent}">${esc(k.local_line)}</div>` : ""}<span class="b1">${c.cta.icon}${esc(c.cta.label)}</span></div>
  <footer><b>${esc(c.name)}</b><br>${esc(c.place)}<br>${esc((T.ribbon || UI.en.ribbon)(c.name))} · ${esc(T.footer)}</footer>
  ${actbar(c, "sharp")}`;
  return doc(c, css, body);
}

const TEMPLATES = { minimal, balanced, dense, premium };

/**
 * The customer's own homepage at phone width (390 CSS px).
 * opts (optional): { density, market } — density overrides the market's; market is marketFor(card) by default.
 */
export function previewPageHtml(card = {}, copy = {}, opts = {}) {
  let m = opts.market || marketFor(card);
  // A portfolio's button is "message / email me", never a booking or a shop's WhatsApp order; maximal pages are vivid.
  if (isPortfolio(card)) m = { ...m, cta: "form" };
  if (isMaximal(card)) m = { ...m, vivid: true };
  TL = UI[copy.lang] ? copy.lang : "en";
  T = UI[TL];
  const text = JSON.stringify([card.business_name, card.area, card.city, copy]);
  SCRIPTS_USED = { deva: TL === "hi" || /[ऀ-ॿ]/.test(text), gujr: TL === "gu" || /[઀-૿]/.test(text) };
  const density = DENSITIES.includes(opts.density) ? opts.density : densityOf(card, copy, m).density;
  const family = FAMILIES.includes(copy.family) ? copy.family : "services";
  // v2 (S3 2026-12-05, preview-v2.mjs): one responsive engine with trade packs is the default. The four 390 px density
  // templates stay as engine "v1" (opts.engine or SITARA_PREVIEW_ENGINE=v1) and as the fallback when v2 throws, so a
  // preview is never lost to a v2 bug.
  const engine = opts.engine || process.env.SITARA_PREVIEW_ENGINE || "v2";
  if (engine !== "v1") {
    try { return renderV2(buildCtx(card, copy, m, density, family), kit()); } catch (e) { console.error("[preview v2 failed, v1 used]", e?.stack || e); }
  }
  return TEMPLATES[density](buildCtx(card, copy, m, density, family));
}

// What preview-v2.mjs needs from this file, read at render time (T / TL are the page being rendered).
function kit() {
  return { esc, T, TL, LABELS, PF, I, fontFaces, SCRIPTS, money, nice, LEVEL, mix, lum, mapSvg, day, UI, tagsIn };
}

/**
 * The family to render: a firm rule in code (the owner asked, positioning words, the trade: design-by-market.md 1-3) wins;
 * then the model's pick (previewCopy reads the whole card, any language); then the market default.
 * Live test 2026-12-02: the model returned "balanced" for an "abaya and evening wear boutique" (rule 2 says premium).
 */
export function densityOf(card = {}, copy = {}, m = marketFor(card)) {
  const rule = chooseDensity(card, m);
  if (!/^market/.test(rule.why)) return rule;
  if (DENSITIES.includes(copy.density)) return { density: copy.density, why: "previewCopy" };
  return rule;
}

/** The lead photograph for the video's title card (null when the trade has no fitting stand-in). */
export function heroPhoto(card = {}, copy = {}) {
  const family = FAMILIES.includes(copy.family) ? copy.family : "services";
  return photosFor(card, family, marketFor(card).iso, copy)[0] || null;
}

/** What the page will look like, for logs and the lab: density, market source, photo ids, CTA. */
export function previewPlan(card = {}, copy = {}, opts = {}) {
  const m = opts.market || marketFor(card);
  const auto = densityOf(card, copy, m);
  const density = DENSITIES.includes(opts.density) ? opts.density : auto.density;
  const family = FAMILIES.includes(copy.family) ? copy.family : "services";
  const base = paletteFor(density, family, copy, m);
  // palette: what sitara.mjs remembers as `_last_palette` so the next "colour pasand nahi" moves somewhere else.
  const wish = colourWish(card, base.accent);
  const palette = wish ? { name: wish.name, accent: wish.palette.accent, dark: !!wish.palette.dark } : { name: "default", accent: base.accent, dark: !!base.dark };
  return { iso: m.iso, density, auto: auto.density, why: auto.why, family, cta: m.cta, currency: m.cur, lang: m.lang || "en", source: m.source, photos: photosFor(card, family, m.iso, copy).map((p) => p.id), accent: palette.accent, palette };
}
