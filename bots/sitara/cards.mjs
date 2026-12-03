// HTML for what Sitara renders: the person's own homepage preview (page, stage, phone bezel), the order summary card and the status
// timeline card. Rendered to PNG by worker.py (headless Chrome). 1080 x 1350 (4:5) so Telegram shows them large.
// Every value from a person is HTML-escaped here; the preview marks services, photos and contact as "sample" (D20 rule).

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { esc, previewPageHtml, previewPlan, marketFor, photosFor, heroPhoto, placeIn } from "./preview-page.mjs";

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
