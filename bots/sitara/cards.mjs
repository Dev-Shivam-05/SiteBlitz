// HTML for what Sitara renders: the person's own homepage preview (page, stage, phone bezel), the order summary card and the status
// timeline card. Rendered to PNG by worker.py (headless Chrome). 1080 x 1350 (4:5) so Telegram shows them large.
// Every value from a person is HTML-escaped here; the preview marks services, photos and contact as "sample" (D20 rule).

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { esc, previewPageHtml, previewPlan, marketFor, photosFor, heroPhoto, placeIn } from "./preview-page.mjs";
import { priceFor, inr, usd } from "./pricing.mjs";
import { PACKAGES } from "../../src/lib/offer.ts";

const BASE = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{font-family:"Segoe UI Variable Display","Segoe UI",system-ui,"Nirmala UI",sans-serif;-webkit-font-smoothing:antialiased}
`;

// ---------- the homepage preview (redone 2026-12-02: owner rated the 7-family version 1/10) ----------
// The page itself lives in preview-page.mjs: four density families (minimal, balanced, dense, premium) picked by the
// person's market (knowledge/countries cards, fallback table), dressed per trade family. The worker renders it tall at 2x,
// cuts 3 phone screens for the album and films a 1080x1920 video: title card -> phone on the stage with the hero entering
// -> eased stops down the page -> end card. The stage HTML below carries all three looks (data-mode on <html>).
export { previewPageHtml, previewPlan, marketFor, photosFor };

const here = dirname(fileURLToPath(import.meta.url));
const fontCache = new Map();
const font64 = (file) => {
  if (!fontCache.has(file)) fontCache.set(file, existsSync(file) ? readFileSync(file).toString("base64") : "");
  return fontCache.get(file);
};
const face = (fam, file, weight, style = "normal") => {
  const b = font64(file);
  return b ? `@font-face{font-family:"${fam}";src:url(data:font/woff2;base64,${b}) format("woff2");font-weight:${weight};font-style:${style};font-display:block}` : "";
};

const STAGE_TEXT = {
  hiR: { title: ["Aapki website,", "aisi dikhegi."], card: "Aapki website ka preview", end: ["Pasand aaya?", "Neeche “Order” dabaiye, ya likhiye kya badalna hai."], tag: "photos, daam = sample" },
  hi: { title: ["आपकी वेबसाइट,", "ऐसी दिखेगी।"], card: "आपकी वेबसाइट का प्रीव्यू", end: ["पसंद आया?", "नीचे “ऑर्डर” दबाइए, या लिखिए क्या बदलना है।"], tag: "फ़ोटो, दाम = सैंपल",
    kick: "प्रीव्यू", by: "डिज़ाइन: <b>SiteBlitz</b>", photo: "सैंपल फ़ोटो", ribbon: (n) => `${n} के लिए प्रीव्यू · डिज़ाइन: <b>SiteBlitz</b>` },
  gu: { title: ["તમારી વેબસાઇટ,", "આવી દેખાશે."], card: "તમારી વેબસાઇટનો પ્રિવ્યૂ", end: ["ગમ્યું?", "નીચે “ઓર્ડર” દબાવો, અથવા લખો શું બદલવું છે."], tag: "ફોટો, ભાવ = સેમ્પલ",
    kick: "પ્રીવ્યૂ", by: "ડિઝાઇન: <b>SiteBlitz</b>", photo: "સેમ્પલ ફોટો", ribbon: (n) => `${n} માટે પ્રીવ્યૂ · ડિઝાઇન: <b>SiteBlitz</b>` },
  en: { title: ["Your website,", "already started."], card: "Your website preview", end: ["Like it?", "Tap “Order” below, or tell me what to change."], tag: "photos, prices = sample" },
  ja: { title: ["あなたのウェブサイト、", "もう始まっています。"], card: "ウェブサイトのプレビュー", end: ["いかがですか？", "下のボタンでご注文、または変えたい所を教えてください。"], tag: "写真・価格はサンプル" },
  de: { title: ["Ihre Website,", "schon begonnen."], card: "Vorschau Ihrer Website", end: ["Gefällt es Ihnen?", "Tippen Sie unten auf „Order“ oder sagen Sie mir, was ich ändern soll."], tag: "Fotos, Preise = Beispiele" },
  pt: { title: ["Seu site,", "já começou."], card: "Prévia do seu site", end: ["Gostou?", "Toque em “Order” abaixo ou me diga o que mudar."], tag: "fotos e preços = exemplo" },
  es: { title: ["Tu web,", "ya empezó."], card: "Vista previa de tu web", end: ["¿Te gusta?", "Toca “Order” abajo o dime qué cambiar."], tag: "fotos y precios = ejemplo" },
};
// Phone geometry on the 1080 x 1920 stage: the scrolling page fills the screen hole exactly (564 x 1204).
export const PHONE = { x: 180, y: 330, w: 720, h: 1500, border: 18 };
export const SCREEN = { x: PHONE.x + PHONE.border, y: PHONE.y + PHONE.border, w: PHONE.w - 2 * PHONE.border, h: PHONE.h - 2 * PHONE.border };

/**
 * The SiteBlitz stage behind the phone (opaque), plus the title card and the end card of the video. The worker switches
 * between them with <html data-mode="stage|title|end">; the default is the stage, so an older worker still works.
 */
export function previewStageHtml(card, copy, key = "en") {
  const plan = previewPlan(card, copy);
  const accent = plan.accent || "#ccff00";
  const name = esc(card.business_name || "Your business");
  const place = esc((copy?.area_local || copy?.city_local ? [copy.area_local || card.area, copy.city_local || card.city].filter(Boolean).join(", ") : placeIn([card.area, card.city].filter(Boolean).join(", "), copy?.lang)) || card.country || "");
  // The owner reads the stage in their chat language; a Japanese / German / Portuguese page owner gets theirs.
  // Page and video in ONE script (review 2026-12-03): a Devanagari / Gujarati / Japanese... page gets that stage text even
  // when they chat in Roman Hindi; an English page keeps the chat language's stage text (both Latin script).
  const pageT = copy?.lang && copy.lang !== "en" ? STAGE_TEXT[copy.lang] : null;
  const t = { ...STAGE_TEXT.en, kick: "Preview", by: "designed by <b>SiteBlitz</b>", photo: "sample photo", ribbon: (n) => `Preview for ${n} · designed by <b>SiteBlitz</b>`,
    ...(pageT || ((key === "en" || !STAGE_TEXT[key]) && STAGE_TEXT[copy?.lang]) || STAGE_TEXT[key] || STAGE_TEXT.en) };
  const fonts = [
    face("Fraunces", join(here, "assets", "fonts", "fraunces.woff2"), "400 700"),
    face("Fraunces", join(here, "assets", "fonts", "fraunces-italic.woff2"), "400 600", "italic"),
    face("Mona Sans", join(here, "..", "..", "src", "fonts", "mona-sans-600-800.woff2"), "600 800"),
    face("DM Sans", join(here, "..", "..", "src", "fonts", "dm-sans-400-600.woff2"), "400 600"),
  ].join("");
  const scripts = `"Nirmala UI","Yu Gothic UI","Dubai","Segoe UI",system-ui,sans-serif`;
  const hero = heroPhoto(card, copy);
  const long = (card.business_name || "").length;
  // Title card = the Telegram thumbnail: the name as big as its column allows.
  const nameSize = long > 26 ? 78 : long > 18 ? 92 : long > 12 ? 108 : 132;
  return `<!doctype html><html data-mode="stage"><head><meta charset="utf-8"><style>${fonts}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1920px;overflow:hidden;background:#0a0a0c;color:#f5f5f0;font-family:"DM Sans",${scripts}}
  .glow{position:absolute;inset:0;background:radial-gradient(820px 700px at 82% 34%,${accent}44,transparent 70%),radial-gradient(760px 640px at 8% 92%,${accent}22,transparent 70%)}
  .grain{position:absolute;inset:0;background:repeating-linear-gradient(0deg,#ffffff05 0 1px,transparent 1px 3px)}
  .view{position:absolute;inset:0}
  html[data-mode="stage"] .title,html[data-mode="stage"] .end,html[data-mode="title"] .stage,html[data-mode="title"] .end,html[data-mode="end"] .stage,html[data-mode="end"] .title{display:none}
  .stage .top{position:absolute;left:84px;right:84px;top:70px}
  .kick{font:700 24px/1.2 "DM Sans",${scripts};letter-spacing:.2em;text-transform:uppercase;color:${accent};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .t{font:800 64px/1.02 "Mona Sans",${scripts};font-stretch:112%;margin-top:14px;letter-spacing:-.02em}
  .t i{display:inline;margin-left:14px;font:italic 500 66px/1.08 "Fraunces",${scripts};color:${accent};letter-spacing:-.01em}
  .shadow{position:absolute;left:${PHONE.x}px;top:${PHONE.y}px;width:${PHONE.w}px;height:${PHONE.h}px;border-radius:88px;box-shadow:0 70px 160px #000e,0 0 0 1px #ffffff14,0 0 120px ${accent}30}
  .foot{position:absolute;left:84px;right:84px;bottom:28px;display:flex;justify-content:space-between;align-items:center;font-size:27px;color:#c9c9c0}
  .foot b{color:#f5f5f0}.tag{font-size:22px;padding:10px 18px;border:1px solid #ffffff2a;border-radius:999px}
  .title{display:block}
  .title .bg{position:absolute;inset:0;background-size:cover;background-position:${hero?.focus || "50% 50%"}}
  .title .bg:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,#0a0a0cf2 0%,#0a0a0cd9 46%,#0a0a0c66 100%)}
  .title .bg i{position:absolute;left:80px;top:60px;font:600 20px/1 "DM Sans",sans-serif;font-style:normal;color:#fff;background:#0006;padding:8px 12px;border-radius:999px;z-index:2}
  .title .tx{position:absolute;left:80px;top:300px;width:470px}
  .title .gl{position:absolute;right:64px;top:250px;width:450px;height:975px;border-radius:52px;overflow:hidden;background:#fff;border:12px solid #111214;box-shadow:0 40px 120px #000c,0 0 0 2px #3a3a42,0 0 90px ${accent}55}
  .title .gl img{display:block;width:100%}
  .title .k{margin-top:0}
  .title .p{font-size:34px}
  .title .k{font:700 28px/1.2 "DM Sans",${scripts};letter-spacing:.22em;text-transform:uppercase;color:${accent}}
  .title .bar{width:120px;height:6px;background:${accent};margin:40px 0}
  .title h1{font:600 ${nameSize}px/.98 "Fraunces",${scripts};letter-spacing:-.03em;font-variation-settings:"opsz" 144}
  .title .p{font:500 38px/1.3 "DM Sans",${scripts};color:#c9c9c0;margin-top:34px}
  .title .sb{position:absolute;left:96px;right:96px;bottom:110px;display:flex;justify-content:space-between;font-size:28px;color:#9d9d95}
  .title .sb b{color:#f5f5f0}
  .end{display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:0 96px}
  .end h2{font:italic 500 150px/1 "Fraunces",${scripts};color:${accent};letter-spacing:-.03em}
  .end p{font:500 46px/1.3 "DM Sans",${scripts};margin-top:40px;max-width:860px}
  .end .n{font:700 28px/1.2 "DM Sans",${scripts};letter-spacing:.2em;text-transform:uppercase;color:#9d9d95;margin-bottom:46px}
  .end .sb{position:absolute;left:96px;right:96px;bottom:110px;font-size:28px;color:#9d9d95}
  .end .sb b{color:#f5f5f0}
  </style></head><body><div class="glow"></div><div class="grain"></div>
  <div class="view stage">
    <div class="top"><div class="kick">${esc(t.kick)} · ${name}</div><div class="t">${esc(t.title[0])}<i>${esc(t.title[1])}</i></div></div>
    <div class="shadow"></div>
    <div class="foot"><div>${t.by}</div><div class="tag">${esc(t.tag)}</div></div>
  </div>
  <div class="view title">${hero ? `<div class="bg" style="background-image:url(${hero.src})"><i>${esc(t.photo)}</i></div>` : ""}<div class="tx"><div class="k">${esc(t.card)}</div><div class="bar"></div><h1>${name}</h1>${place ? `<div class="p">${place}</div>` : ""}</div><div class="gl"><img data-glimpse alt=""></div>
    <div class="sb"><span>${t.by}</span><span>${esc(t.tag)}</span></div></div>
  <div class="view end"><div class="n">${name}</div><h2>${esc(t.end[0])}</h2><p>${esc(t.end[1])}</p>
    <div class="sb">${t.ribbon(name)}</div></div>
  </body></html>`;
}

/** The phone body drawn over the scrolling page: transparent everywhere except the bezel, the status bar and the camera pill. */
export function previewBezelHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0}html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
  .ph{box-sizing:border-box;position:absolute;left:${PHONE.x}px;top:${PHONE.y}px;width:${PHONE.w}px;height:${PHONE.h}px;border:${PHONE.border}px solid #111214;border-radius:88px;box-shadow:inset 0 0 0 2px #2c2c33,0 0 0 2px #3a3a42,0 0 0 5px #17171a}
  .pill{position:absolute;left:${PHONE.x + PHONE.w / 2 - 70}px;top:${PHONE.y + PHONE.border + 14}px;width:140px;height:38px;border-radius:999px;background:#050505}
  .btn{position:absolute;width:6px;border-radius:3px;background:#2a2a30}
  </style></head><body><div class="ph"></div><div class="pill"></div>
  <div class="btn" style="left:${PHONE.x - 6}px;top:${PHONE.y + 250}px;height:90px"></div><div class="btn" style="left:${PHONE.x - 6}px;top:${PHONE.y + 360}px;height:90px"></div>
  <div class="btn" style="left:${PHONE.x + PHONE.w}px;top:${PHONE.y + 300}px;height:140px"></div></body></html>`;
}

// ---------- the preview FILM (v4, harsh review 2026-12-05) ----------
// The friend called the 12 s scroll video "bht bekar, design ke naam pe kuch nahi"; ChatGPT's harsh review (round 1) said:
// show the WEBSITE from frame 0 (no separate title card), let it fill ~90 % of the frame, no device intro, "1 tap order" is
// false (a tap opens WhatsApp), no value card (show value inside the site), laptop <= 2.5 s, keep the site visible behind the
// price. So the film is: their site full-frame with their name above it (= the Telegram thumbnail), a slow zoom, the
// WhatsApp button called out, an eased scroll to their services, an EXAMPLE WhatsApp message from a customer of their trade
// (labelled "example"), the same site on a laptop, then the Launch price + delivery term + next step over their dimmed site.
// One HTML page holds every layer (html[data-mode]); worker.py `film` shoots each once and ffmpeg does all motion, 720x1280.
// Every claim is an offer.ts fact; prices come from the caller (filmOffer).
const FILM_TEXT = {
  hiR: { kick: "Aapki website ka free preview", wa: "Customer seedha WhatsApp pe", ex: "Example", chatNote: "aisa message aapko aa sakta hai", desk: ["Computer pe bhi,", "wahi website."],
    end: "Yeh aapki website ho sakti hai.", price: (p) => `Launch · ${p} · 1 page`, split: (a, b) => `${a} abhi, ${b} site dekhne ke baad`, days: (d) => `Saari details milne ke ${d} working days me taiyaar`, cta: "Neeche “Order” dabaiye", alt: "ya likhiye kya badlein", sample: "photos, services, prices = sample", again: "Naya colour kaisa laga?", againAlt: "Neeche bataiye: pasand aaya, ya aur badlein" },
  hi: { kick: "आपकी वेबसाइट का फ्री प्रीव्यू", wa: "ग्राहक सीधा WhatsApp पर", ex: "उदाहरण", chatNote: "ऐसा मैसेज आपको आ सकता है", desk: ["कंप्यूटर पर भी,", "वही वेबसाइट।"],
    end: "यह आपकी वेबसाइट हो सकती है।", price: (p) => `Launch · ${p} · 1 पेज`, split: (a, b) => `${a} अभी, ${b} साइट देखने के बाद`, days: (d) => `सारी डिटेल्स मिलने के ${d} वर्किंग डे में तैयार`, cta: "नीचे “Order” दबाइए", alt: "या लिखिए क्या बदलें", sample: "फ़ोटो, सर्विस, दाम = सैंपल", again: "नया रंग कैसा लगा?", againAlt: "नीचे बताइए: पसंद आया, या और बदलें" },
  gu: { kick: "તમારી વેબસાઇટનો ફ્રી પ્રિવ્યૂ", wa: "ગ્રાહક સીધા WhatsApp પર", ex: "ઉદાહરણ", chatNote: "આવો મેસેજ તમને આવી શકે", desk: ["કમ્પ્યુટર પર પણ,", "એ જ વેબસાઇટ."],
    end: "આ તમારી વેબસાઇટ બની શકે.", price: (p) => `Launch · ${p} · 1 પેજ`, split: (a, b) => `${a} હમણાં, ${b} સાઇટ જોયા પછી`, days: (d) => `બધી વિગતો મળ્યાના ${d} વર્કિંગ દિવસમાં તૈયાર`, cta: "નીચે “Order” દબાવો", alt: "અથવા લખો શું બદલવું", sample: "ફોટો, સર્વિસ, ભાવ = સેમ્પલ", again: "નવો રંગ કેવો લાગ્યો?", againAlt: "નીચે કહો: ગમ્યો, કે હજી બદલવું" },
  en: { kick: "Your free website preview", wa: "Customers message you on WhatsApp", ex: "Example", chatNote: "a message like this could reach you", desk: ["On a computer too,", "the same site."],
    end: "This could be your website.", price: (p) => `Launch · ${p} · 1 page`, split: (a, b) => `${a} now, ${b} after you see the site`, days: (d) => `Ready ${d} working days after we have all your details`, cta: "Tap “Order” below", alt: "or tell me what to change", sample: "photos, services, prices = sample", again: "How is the new colour?", againAlt: "Tell me below: like it, or change more" },
};
// The callout and the example panel follow the site's REAL main button (harsh review round 2: a LINE site in Japan and a
// Book site in the US both said "WhatsApp"). plan.cta comes from the market (preview-page.mjs MARKET / design.cta_style).
const CHANNEL_NAME = { whatsapp: "WhatsApp", line: "LINE", kakao: "KakaoTalk", zalo: "Zalo", messenger: "Messenger" };
const FILM_CTA = {
  msg: { hiR: (n) => `Customer seedha ${n} pe`, hi: (n) => `ग्राहक सीधा ${n} पर`, gu: (n) => `ગ્રાહક સીધા ${n} પર`, en: (n) => `Customers message you on ${n}` },
  book: { hiR: () => "Customer yahin se booking karein", hi: () => "ग्राहक यहीं से बुकिंग करें", gu: () => "ગ્રાહક અહીંથી જ બુકિંગ કરે", en: () => "Customers book right here" },
  call: { hiR: () => "Ek tap me seedha call", hi: () => "एक टैप में सीधा कॉल", gu: () => "એક ટૅપમાં સીધો કૉલ", en: () => "Customers call you in one tap" },
};
const PANEL_STATUS = { book: { hiR: "Booking request", hi: "बुकिंग रिक्वेस्ट", gu: "બુકિંગ રિક્વેસ્ટ", en: "Booking request" },
  other: { hiR: "Website se enquiry", hi: "वेबसाइट से पूछताछ", gu: "વેબસાઇટ પરથી પૂછપરછ", en: "Enquiry from your website" } };
const PANEL_HEAD = { whatsapp: "#075e54", line: "#06a54a", kakao: "#3c1e1e", zalo: "#0068ff", messenger: "#0866ff" };
/** Mix a colour with white until it reads on near-black (accent text on the film's dark overlays). */
function onDark(hex) {
  const n = parseInt(String(hex).slice(1), 16);
  let [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  const lum = () => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  for (let i = 0; i < 12 && lum() < 0.5; i++) [r, g, b] = [r, g, b].map((c) => Math.round(c + (255 - c) * 0.18));
  return `#${[r, g, b].map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}
// The example customer message per trade family (what a real customer of THIS kind of business writes on WhatsApp).
const CHAT_EXAMPLE = {
  food: { hiR: "Namaste, aaj raat 4 logon ke liye thali milegi? 8 baje aate hain", hi: "नमस्ते, आज रात 4 लोगों के लिए थाली मिलेगी? 8 बजे आते हैं", gu: "નમસ્તે, આજે રાત્રે 4 જણ માટે થાળી મળશે? 8 વાગ્યે આવીએ", en: "Hi, can we get a table for 4 tonight at 8?" },
  beauty: { hiR: "Hi, kal shaam 5 baje haircut ka slot milega?", hi: "हाय, कल शाम 5 बजे हेयरकट का स्लॉट मिलेगा?", gu: "હાય, કાલે સાંજે 5 વાગ્યે હેરકટનો સ્લોટ મળશે?", en: "Hi, do you have a haircut slot tomorrow at 5?" },
  education: { hiR: "Namaste, class 9 ka naya batch kab se shuru hai?", hi: "नमस्ते, कक्षा 9 का नया बैच कब से शुरू है?", gu: "નમસ્તે, ધોરણ 9 ની નવી બેચ ક્યારથી શરૂ છે?", en: "Hello, when does the next class 9 batch start?" },
  retail: { hiR: "Ye design aur kis colour me hai? Rate bata dijiye", hi: "ये डिज़ाइन और किस रंग में है? रेट बता दीजिए", gu: "આ ડિઝાઇન બીજા કયા રંગમાં છે? ભાવ કહેજો", en: "Does this come in other colours? What's the price?" },
  health: { hiR: "Namaste, kal subah checkup ke liye time mil sakta hai?", hi: "नमस्ते, कल सुबह चेकअप के लिए समय मिल सकता है?", gu: "નમસ્તે, કાલે સવારે ચેકઅપ માટે સમય મળશે?", en: "Hello, can I book a checkup tomorrow morning?" },
  fitness: { hiR: "Hi, monthly membership ke baare me batayenge?", hi: "हाय, मंथली मेंबरशिप के बारे में बताएंगे?", gu: "હાય, મંથલી મેમ્બરશિપ વિશે કહેશો?", en: "Hi, can you tell me about the monthly membership?" },
  services: { hiR: "Namaste, aaj ghar pe aa sakte hain? Kaam hai", hi: "नमस्ते, आज घर पर आ सकते हैं? काम है", gu: "નમસ્તે, આજે ઘરે આવી શકશો? કામ છે", en: "Hi, could you come over today? I have a job for you" },
};

/**
 * All layers of the preview film in one 1080 x 1920 page; the worker switches html[data-mode] between
 * frame | cw | chat (transparent overlays) and desk | end (opaque). `offer` = { price, days } in the person's own
 * currency / terms (omit it and the end card has no price line). The end card's background is their own site (the
 * worker sets --bg to a dimmed capture of their hero).
 */
export function previewFilmHtml(card, copy, key = "en", offer = null) {
  const plan = previewPlan(card, copy);
  const accent = plan.accent || "#ccff00";
  const name = esc(card.business_name || "Your business");
  // Same script rule as the stage: a Devanagari / Gujarati page gets that script; else the chat language; else English.
  const lang = (copy?.lang && copy.lang !== "en" && FILM_TEXT[copy.lang]) ? copy.lang : FILM_TEXT[key] ? key : "en";
  const t = { ...FILM_TEXT.en, ...FILM_TEXT[lang] };
  const family = FAMILIES_FILM.includes(copy?.family) ? copy.family : "services";
  const example = CHAT_EXAMPLE[family][lang] || CHAT_EXAMPLE[family].en;
  const fonts = [
    face("Fraunces", join(here, "assets", "fonts", "fraunces.woff2"), "400 700"),
    face("Fraunces", join(here, "assets", "fonts", "fraunces-italic.woff2"), "400 600", "italic"),
    face("Mona Sans", join(here, "..", "..", "src", "fonts", "mona-sans-600-800.woff2"), "600 800"),
    face("DM Sans", join(here, "..", "..", "src", "fonts", "dm-sans-400-600.woff2"), "400 600"),
  ].join("");
  const scripts = `"Nirmala UI","Yu Gothic UI","Dubai","Segoe UI",system-ui,sans-serif`;
  const long = (card.business_name || "").length;
  const nameSize = long > 26 ? 58 : long > 18 ? 68 : 80;
  const onAccent = (() => { const n = parseInt(accent.slice(1), 16); const l = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255; return l > 0.55 ? "#0a0a0c" : "#ffffff"; })();
  const H = FILM_HOLE;
  const waIcon = `<svg viewBox="0 0 24 24" width="44" height="44" fill="#25d366"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z"/><path fill="#fff" d="M16.5 14.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>`;
  const initial = esc((card.business_name || "S").replace(/^(the|shree|shri|sri)\s+/i, "").charAt(0).toUpperCase());
  const lit = onDark(accent);
  const ch = plan.cta || "whatsapp";
  const chName = CHANNEL_NAME[ch];
  const ctaKind = chName ? "msg" : ch === "book" ? "book" : "call";
  const callout = (FILM_CTA[ctaKind][lang] || FILM_CTA[ctaKind].en)(chName);
  const panelStatus = chName || pick2(PANEL_STATUS[ch === "book" ? "book" : "other"], lang);
  const panelHead = PANEL_HEAD[ch] || "#26262c";
  const coIcon = ch === "whatsapp" ? waIcon : `<svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="${panelHead === "#26262c" ? accent : panelHead}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${ctaKind === "book" ? '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>' : ctaKind === "call" ? '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>' : '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.6A8 8 0 1 1 21 12Z"/>'}</svg>`;
  const again = offer?.mode === "recolour";
  return `<!doctype html><html data-mode="frame"><head><meta charset="utf-8"><style>${fonts}
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1920px;overflow:hidden;background:#0a0a0c;color:#f5f5f0;font-family:"DM Sans",${scripts}}
  html[data-mode="frame"],html[data-mode="frame"] body,html[data-mode="cw"],html[data-mode="cw"] body,html[data-mode="chat"],html[data-mode="chat"] body{background:transparent}
  .view{position:absolute;inset:0;display:none}
  html[data-mode="frame"] .frame,html[data-mode="cw"] .cw,html[data-mode="chat"] .chat,html[data-mode="desk"] .desk,html[data-mode="end"] .end{display:block}
  .glow{position:absolute;inset:0;background:radial-gradient(820px 700px at 82% 30%,${accent}55,transparent 70%),radial-gradient(760px 640px at 8% 95%,${accent}2a,transparent 70%)}
  .frame .hole{position:absolute;left:${H.x}px;top:${H.y}px;width:${H.w}px;height:${H.h}px;border-radius:44px;box-shadow:0 0 0 3000px #0a0a0c,0 0 0 3006px ${accent}55}
  .frame .top{position:absolute;left:${H.x + 6}px;right:${1080 - H.x - H.w + 6}px;top:44px;display:flex;align-items:center;gap:26px}
  .frame .lg{flex:none;width:118px;height:118px;border-radius:30px;background:${accent};color:${onAccent};display:grid;place-items:center;font:600 70px/1 "Fraunces",${scripts}}
  .frame .k{font:700 31px/1.2 "DM Sans",${scripts};letter-spacing:.14em;text-transform:uppercase;color:${lit}}
  .frame h1{font:600 ${nameSize}px/1 "Fraunces",${scripts};letter-spacing:-.02em;margin-top:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:780px}
  .frame .bot{position:absolute;left:${H.x + 6}px;right:${1080 - H.x - H.w + 6}px;top:${H.y + H.h + 22}px;display:flex;justify-content:space-between;font:500 36px/1.2 "DM Sans",${scripts};color:#cfcfc6}
  .frame .bot b{color:#f5f5f0}
  .co{position:absolute;display:flex;align-items:center;gap:18px;background:#ffffff;color:#0a0a0c;font:700 44px/1.1 "DM Sans",${scripts};padding:26px 34px;border-radius:28px;box-shadow:0 24px 70px #000c,0 0 0 5px ${accent}}
  .co:after{content:"";position:absolute;right:96px;bottom:-40px;border:22px solid transparent;border-top-color:#ffffff;border-bottom:0}
  .cw .co{right:${1080 - H.x - H.w + 30}px;top:${H.y + H.h - 300}px;font-size:40px;padding:20px 28px}
  .chat .panel{position:absolute;left:${H.x + 40}px;right:${1080 - H.x - H.w + 40}px;top:${H.y + H.h - 860}px;height:620px;border-radius:44px;overflow:hidden;background:#efe7dd;box-shadow:0 40px 120px #000d,0 0 0 4px #ffffff22}
  .chat .hd{height:150px;background:${panelHead};display:flex;align-items:center;gap:24px;padding:0 36px;color:#fff}
  .chat .av{width:86px;height:86px;border-radius:50%;background:${accent};color:${onAccent};display:grid;place-items:center;font:600 46px/1 "Fraunces",${scripts}}
  .chat .nm{font:700 42px/1.1 "DM Sans",${scripts}}
  .chat .st{font:500 28px/1.2 "DM Sans",${scripts};opacity:.85;margin-top:6px}
  .chat .tag{margin-left:auto;font:700 26px/1 "DM Sans",${scripts};letter-spacing:.12em;text-transform:uppercase;background:#ffffff26;padding:12px 18px;border-radius:999px}
  .chat .body{padding:46px 40px;background-image:radial-gradient(#d9cfc2 1.5px,transparent 2px);background-size:26px 26px;height:470px}
  .chat .msg{max-width:780px;background:#fff;color:#111;border-radius:0 30px 30px 30px;padding:30px 34px 22px;font:500 46px/1.32 "DM Sans",${scripts};box-shadow:0 2px 0 #0000001a}
  .chat .msg small{display:block;text-align:right;font:500 26px/1 "DM Sans",${scripts};color:#888;margin-top:14px}
  .chat .note{margin-top:40px;display:inline-block;background:#00000014;color:#3b3b3b;border-radius:18px;padding:16px 24px;font:600 34px/1.25 "DM Sans",${scripts}}
  .cap{position:absolute;left:84px;right:84px;top:84px}
  .cap .kk{font:700 27px/1.2 "DM Sans",${scripts};letter-spacing:.2em;text-transform:uppercase;color:${lit};white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .cap .tt{font:800 74px/1.04 "Mona Sans",${scripts};font-stretch:112%;margin-top:14px;letter-spacing:-.02em}
  .cap .tt i{display:block;font:italic 500 78px/1.1 "Fraunces",${scripts};color:${lit};letter-spacing:-.01em}
  .lap{position:absolute;left:40px;top:560px;width:1000px}
  .lap .scr{width:1000px;height:640px;background:#000;border:18px solid #17171a;border-bottom-width:26px;border-radius:30px 30px 0 0;box-shadow:0 0 0 2px #3a3a42,0 60px 140px #000d,0 0 120px ${accent}30}
  .lap .base{width:1080px;margin-left:-40px;height:38px;background:linear-gradient(#2a2a30,#121214);border-radius:0 0 40px 40px;box-shadow:0 20px 60px #000c}
  .lap .base:before{content:"";display:block;width:180px;height:12px;margin:0 auto;background:#0b0b0d;border-radius:0 0 14px 14px}
  .foot{position:absolute;left:84px;right:84px;bottom:34px;display:flex;justify-content:space-between;font:500 34px/1.2 "DM Sans",${scripts};color:#bdbdb4}
  .end .bg{position:absolute;inset:0;background:var(--bg,#121214) center/cover no-repeat}
  .end .bg:after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,#0a0a0cb3 0%,#0a0a0ce0 38%,#0a0a0cf5 100%)}
  .end .vk{position:absolute;left:96px;right:96px;top:220px;display:flex;align-items:center;gap:22px;font:600 52px/1.1 "Fraunces",${scripts}}
  .end .vk span{flex:none;width:86px;height:86px;border-radius:24px;background:${accent};color:${onAccent};display:grid;place-items:center;font:600 50px/1 "Fraunces",${scripts}}
  .end h2{position:absolute;left:96px;right:96px;top:400px;font:600 116px/1 "Fraunces",${scripts};letter-spacing:-.03em}
  .end .offer{position:absolute;left:96px;right:96px;top:870px;padding:46px 50px;border-radius:40px;background:#16161aeb;border:3px solid ${lit}}
  .end .offer .pr{font:800 60px/1.05 "Mona Sans",${scripts};font-stretch:110%;color:${lit}}
  .end .offer .ln{font:500 42px/1.35 "DM Sans",${scripts};color:#ecece4;margin-top:20px}
  .end .cta{position:absolute;left:96px;right:96px;bottom:270px;display:flex;align-items:center;gap:26px;color:${onAccent};background:${accent};padding:34px 44px;border-radius:30px}
  .end .cta b{display:block;font:800 54px/1.15 "DM Sans",${scripts}}
  .end .cta i{display:block;font:500 36px/1.2 "DM Sans",${scripts};font-style:normal;opacity:.85;margin-top:6px}
  .end .cta svg{flex:none}
  .end .rb{position:absolute;left:96px;right:96px;bottom:110px;font:500 32px/1.3 "DM Sans",${scripts};color:#bdbdb4}
  .end .rb b{color:#f5f5f0}
  </style></head><body>
  <div class="view frame"><div class="hole"></div><div class="top"><div class="lg">${initial}</div><div><div class="k">✦ ${esc(t.kick)}</div><h1>${name}</h1></div></div>
    <div class="bot"><span>${esc(t.sample)}</span><span>by <b>SiteBlitz</b></span></div></div>
  <div class="view cw"><div class="co">${coIcon}<span>${esc(callout)}</span></div></div>
  <div class="view chat"><div class="panel"><div class="hd"><div class="av">${initial}</div><div><div class="nm">${name}</div><div class="st">${esc(panelStatus)}</div></div><div class="tag">${esc(t.ex)}</div></div>
    <div class="body"><div class="msg">${esc(example)}<small>8:04 pm</small></div><div class="note">↑ ${esc(t.chatNote)}</div></div></div></div>
  <div class="view desk"><div class="glow"></div><div class="cap"><div class="kk">${name}</div><div class="tt">${esc(t.desk[0])}<i>${esc(t.desk[1])}</i></div></div>
    <div class="lap"><div class="scr"></div><div class="base"></div></div><div class="foot"><span>${esc(t.sample)}</span><span>by <b>SiteBlitz</b></span></div></div>
  <div class="view end"><div class="bg"></div><div class="vk"><span>${initial}</span>${name}</div><h2>${esc(t.end)}</h2>
    ${offer?.price ? `<div class="offer"><div class="pr">${esc(t.price(offer.price))}</div>${offer.adv ? `<div class="ln">${esc(t.split(offer.adv, offer.bal))}</div>` : ""}${offer.days ? `<div class="ln">${esc(t.days(offer.days))}</div>` : ""}</div>` : ""}
    <div class="cta"><svg viewBox="0 0 24 24" width="60" height="60" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16M5 13l7 7 7-7"/></svg><div><b>${esc(again ? t.again : t.cta)}</b><i>${esc(again ? t.againAlt : t.alt)}</i></div></div>
    <div class="rb">${(STAGE_TEXT[copy?.lang]?.ribbon || ((n) => `Preview for ${n} · designed by <b>SiteBlitz</b>`))(name)}</div></div>
  </body></html>`;
}
const pick2 = (table, lang) => table[lang] || table.en;
const FAMILIES_FILM = ["beauty", "food", "education", "retail", "health", "fitness", "services"];

/** The film's end-card offer for this card: the regular Launch price in their currency and the Launch delivery term. */
export function filmOffer(card = {}) {
  const iso = marketFor(card).iso;
  const p = priceFor(iso === "XX" ? "IN" : iso);
  const days = (PACKAGES[0].delivery.match(/\d+/) || [null])[0];
  const fmt = p.currency === "USD" ? usd : inr;
  const [adv, bal] = p.splits?.launch || [];
  return { price: fmt(p.launch), adv: adv != null ? fmt(adv) : null, bal: bal != null ? fmt(bal) : null, days };
}

/** Their homepage for a still screenshot: every entrance animation ends at once (a screenshot caught the headline half faded in). */
export function stillPageHtml(card, copy) {
  const still = "<style>*,*:before,*:after{animation-duration:0s!important;animation-delay:0s!important;transition:none!important}</style>";
  return previewPageHtml(card, copy).replace("</head>", `${still}</head>`);
}
const THEMES_TEXT = {
  hiR: { title: "Kaunsa theme? A, B ya C dabaiye", note: "Wahi website, sirf colour alag. Photos, services, prices = sample." },
  hi: { title: "कौन सा थीम? A, B या C दबाइए", note: "वही वेबसाइट, सिर्फ़ रंग अलग। फ़ोटो, सर्विस, दाम = सैंपल।" },
  gu: { title: "કયો થીમ? A, B કે C દબાવો", note: "એ જ વેબસાઇટ, ફક્ત રંગ અલગ. ફોટો, સર્વિસ, ભાવ = સેમ્પલ." },
  en: { title: "Which theme? Tap A, B or C", note: "The same website, only the colours change. Photos, services, prices = sample." },
};
export const THEME_LABEL = { green: "Green", maroon: "Maroon", black: "Black & gold", navy: "Navy", teal: "Teal", gold: "Gold", purple: "Plum", blue: "Blue", brown: "Brown", pink: "Pink" };
/**
 * One 1080 x 1180 image with their homepage in three themes side by side (the second colour rejection: choose, do not
 * guess again). Each column is the real page (an iframe of previewPageHtml with that theme), letter + name below.
 */
export function themesHtml(card, copy, key = "en", names = []) {
  const t = THEMES_TEXT[key] || THEMES_TEXT.en;
  const attr = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const cols = names.slice(0, 3).map((n, i) => {
    const page = stillPageHtml({ ...card, _force: n }, copy);
    return `<div class="col"><div class="ph"><iframe srcdoc="${attr(page)}" scrolling="no"></iframe></div><div class="lb"><b>${"ABC"[i]}</b><span>${esc(THEME_LABEL[n] || n)}</span></div></div>`;
  }).join("");
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1180px;background:#0a0a0c;color:#f5f5f0;font-family:"Segoe UI","Nirmala UI",system-ui,sans-serif;overflow:hidden}
  h1{position:absolute;left:48px;right:48px;top:40px;font:700 50px/1.15 "Segoe UI","Nirmala UI",sans-serif}
  .row{position:absolute;left:30px;right:30px;top:150px;display:flex;gap:30px}
  .col{width:320px}
  .ph{width:320px;height:760px;border-radius:34px;overflow:hidden;border:6px solid #2a2a30;background:#fff;position:relative}
  .ph iframe{position:absolute;left:0;top:0;width:390px;height:947px;border:0;transform:scale(.7897);transform-origin:0 0}
  .lb{margin-top:22px;display:flex;align-items:center;gap:18px;font:600 40px/1.1 "Segoe UI","Nirmala UI",sans-serif}
  .lb b{width:72px;height:72px;border-radius:20px;background:#f5f5f0;color:#0a0a0c;display:grid;place-items:center;font:800 44px/1 "Segoe UI",sans-serif}
  .nt{position:absolute;left:48px;right:48px;bottom:44px;font:500 30px/1.3 "Segoe UI","Nirmala UI",sans-serif;color:#bdbdb4}
  </style></head><body><h1>${esc(t.title)}</h1><div class="row">${cols}</div><div class="nt">${esc(t.note)}</div></body></html>`;
}

/** Where their site shows on the film (1080 x 1920 CSS px): ~92 % of the width, the name band above, the sample line below. */
export const FILM_HOLE = { x: 45, y: 226, w: 990, h: 1596 };
/** Laptop screen hole on the film's desk scene, in 1080 x 1920 CSS px (the worker lays the desktop screenshot here). */
export const LAPTOP = { x: 58, y: 578, w: 964, h: 596 };

/** Order summary: what they are about to confirm. */
export function orderHtml({ orderId, card, pkg, customerName, terms }) {
  const name = esc(card.business_name || customerName || "Your business");
  // Foreign orders are in US dollars (terms.currency, offer.ts INTL_TIERS, 2026-12-02).
  const r = (n) => (terms?.currency === "USD" ? `US$${n.toLocaleString("en-US")}` : `₹${n.toLocaleString("en-IN")}`);
  // `terms` (brain.termsFor or a custom quote) carries the person's real price: special price, extra pages, quote.
  const t = terms?.total ? terms : pkg.priceInr ? { total: pkg.priceInr, advance: pkg.payments[0], balance: pkg.payments[1] } : null;
  const lines = t
    ? [
        ["Package", `${pkg.name} · ${pkg.pages}${terms?.extra_pages ? ` + ${terms.extra_pages} extra page${terms.extra_pages > 1 ? "s" : ""}` : ""}`],
        ...(terms?.special ? [["Your special price", "One-time, final"]] : []),
        ["Total", r(t.total)],
        ["Now (advance)", r(t.advance)],
        ["When your site is ready", r(t.balance)],
        ["Ready in", pkg.priceInr ? pkg.delivery.replace("after ready-to-build", "after we have everything") : "As written in your quote"],
      ]
    : [["Package", `${pkg.name}`], ["Price", "Written quote, sent here"], ["Timeline", "In the quote"]];
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}
  body{background:#0a0a0c;color:#f5f5f0;padding:80px 76px;position:relative}
  .glow{position:absolute;inset:0;background:radial-gradient(800px 600px at 90% 0%,#ccff0022,transparent 65%)}
  .k{position:relative;font-size:24px;letter-spacing:.2em;text-transform:uppercase;color:#ccff00;font-weight:700}
  h1{position:relative;font-size:76px;font-weight:800;line-height:1;margin:22px 0 10px;letter-spacing:-.02em}
  .id{position:relative;font-size:26px;color:#9a9a92}
  .tbl{position:relative;margin-top:60px;border-top:1px solid #ffffff22}
  .row{display:flex;justify-content:space-between;gap:40px;padding:30px 0;border-bottom:1px solid #ffffff22;font-size:32px}
  .row span{color:#a7a79f}.row b{text-align:right}
  .inc{position:relative;margin-top:46px;font-size:24px;color:#c9c9c0;line-height:1.6}
  .inc b{color:#f5f5f0}
  .safe{position:absolute;left:76px;right:76px;bottom:80px;background:#ccff00;color:#0a0a0c;border-radius:28px;padding:30px 36px;font-size:26px;line-height:1.45;font-weight:600}
  </style></head><body><div class="glow"></div>
  <div class="k">Your order · SiteBlitz</div>
  <h1>${name}</h1><div class="id">${esc(orderId)}</div>
  <div class="tbl">${lines.map(([a, b]) => `<div class="row"><span>${esc(a)}</span><b>${esc(b)}</b></div>`).join("")}</div>
  <div class="inc"><b>Included:</b> ${esc((pkg.includes || []).join(" · "))}</div>
  <div class="safe">${esc(safeLine(terms))}</div>
  </body></html>`;
}

/** The safety box on the order card. UPI is India only (rupee orders). The website states no payment method for
 *  international clients (docs/FACTS-SYNC.md, owner to decide), so a non-INR card names no method at all: it only says
 *  to pay through what is sent in this chat. */
export function safeLine(terms) {
  const refund = "Change your mind before the build starts and the advance comes back in full.";
  const inr = !terms?.currency || terms.currency === "INR";
  return inr
    ? `Pay only by UPI to the SiteBlitz UPI ID sent in this chat, never to anyone else. ${refund}`
    : `Pay only through the payment details SiteBlitz sends in this chat, never to anyone else. ${refund}`;
}

export const STAGES = [
  { key: "confirmed", title: "Order confirmed", note: "We have your order" },
  { key: "advance", title: "Advance received", note: "Payment verified" },
  { key: "content", title: "Details received", note: "Delivery clock starts" },
  { key: "design", title: "Design direction", note: "You see the look first" },
  { key: "building", title: "Building", note: "Pages being made" },
  { key: "review", title: "Ready for your review", note: "One revision round" },
  { key: "balance", title: "Balance received", note: "Final payment" },
  { key: "live", title: "Live", note: "Your site is online" },
];

/** Timeline with the current stage lit. */
export function statusHtml({ orderId, card, pkgName, stage }) {
  const name = esc(card.business_name || "Your website");
  const pct = Math.round((stage / (STAGES.length - 1)) * 100);
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}
  body{background:#0a0a0c;color:#f5f5f0;padding:76px;position:relative}
  .glow{position:absolute;inset:0;background:radial-gradient(800px 600px at 100% 0%,#ccff001c,transparent 65%)}
  .k{position:relative;font-size:24px;letter-spacing:.2em;text-transform:uppercase;color:#ccff00;font-weight:700}
  h1{position:relative;font-size:66px;font-weight:800;line-height:1.02;margin:18px 0 8px;letter-spacing:-.02em}
  .id{position:relative;font-size:24px;color:#9a9a92}
  .bar{position:relative;margin:44px 0 38px;height:14px;border-radius:999px;background:#ffffff18;overflow:hidden}
  .bar i{position:absolute;left:0;top:0;bottom:0;width:${pct}%;background:#ccff00;border-radius:999px}
  .pct{position:absolute;right:76px;top:300px;font-size:24px;color:#ccff00;font-weight:700}
  ol{position:relative;list-style:none}
  li{display:flex;align-items:center;gap:28px;padding:17px 0}
  .dot{flex:none;width:44px;height:44px;border-radius:50%;border:3px solid #ffffff30;display:grid;place-items:center;font-size:22px;font-weight:800}
  li.done .dot{background:#ccff00;border-color:#ccff00;color:#0a0a0c}
  li.now .dot{border-color:#ccff00;box-shadow:0 0 0 10px #ccff0022}
  li .t{font-size:32px;font-weight:700;color:#77776f}li .n{font-size:21px;color:#5c5c56;margin-top:2px}
  li.done .t{color:#d9d9d0}li.now .t{color:#fff}li.now .n{color:#ccff00}
  </style></head><body><div class="glow"></div>
  <div class="k">${esc(pkgName)} website · live status</div>
  <h1>${name}</h1><div class="id">${esc(orderId)}</div>
  <div class="bar"><i></i></div><div class="pct">${pct}%</div>
  <ol>${STAGES.map((s, i) => `<li class="${i < stage ? "done" : i === stage ? "now done" : ""}"><div class="dot">${i <= stage ? "✓" : i + 1}</div><div><div class="t">${esc(s.title)}</div><div class="n">${esc(s.note)}</div></div></li>`).join("")}</ol>
  </body></html>`;
}
