// HTML for what Sitara renders: the person's own homepage preview (page, stage, phone bezel), the order summary card and the status
// timeline card. Rendered to PNG by worker.py (headless Chrome). 1080 x 1350 (4:5) so Telegram shows them large.
// Every value from a person is HTML-escaped here; the preview marks services, photos and contact as "sample" (D20 rule).

import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const ACCENTS = {
  rose: ["#ff4d8d", "#ffe1ec"], amber: ["#f5a524", "#fff1d6"], emerald: ["#10b981", "#d9f7ec"], sky: ["#38bdf8", "#dff4fe"],
  violet: ["#8b5cf6", "#ece5ff"], lime: ["#84cc16", "#effbd9"], orange: ["#f97316", "#ffe8d8"], teal: ["#14b8a6", "#d6f5f1"],
};

const BASE = `
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1350px;overflow:hidden}
  body{font-family:"Segoe UI Variable Display","Segoe UI",system-ui,"Nirmala UI",sans-serif;-webkit-font-smoothing:antialiased}
`;

// ---------- the homepage preview (redone 2026-12-01: owner said the old laptop + phone mockup was "not worth it") ----------
// One real phone-width homepage (390 CSS px) built from the memory card and the model's copy, rendered tall. The bot sends
// it as an album of crisp phone screens, then as a 9 s video of the page scrolling inside a phone on the SiteBlitz stage.
const here = dirname(fileURLToPath(import.meta.url));
const PHOTO_FILES = {
  mehndi: join(here, "assets", "beauty-mehndi.webp"),
  thali: join(here, "assets", "food-thali.webp"),
  salon: join(here, "..", "..", "public", "photos", "salon-interior.webp"),
  basin: join(here, "..", "..", "public", "photos", "salon-basin.webp"),
  classroom: join(here, "..", "..", "public", "photos", "coaching-classroom.webp"),
  chairs: join(here, "..", "..", "public", "photos", "coaching-chairs.webp"),
  textile: join(here, "..", "..", "public", "photos", "hero-textile-shop.webp"),
  showroom: join(here, "..", "..", "public", "photos", "showroom-interior.webp"),
  dining: join(here, "..", "..", "public", "photos", "showroom-dining.webp"),
};
const photoCache = new Map();
function photo(id) {
  if (!id || !PHOTO_FILES[id] || !existsSync(PHOTO_FILES[id])) return null;
  if (!photoCache.has(id)) photoCache.set(id, `data:image/webp;base64,${readFileSync(PHOTO_FILES[id]).toString("base64")}`);
  return photoCache.get(id);
}

/** Licensed stand-in photos only where they truly fit the trade; otherwise no photo (never a wrong one). */
export function photosFor(card, family) {
  const t = [card.business_type, ...(card.services || []), card.business_name].join(" ").toLowerCase();
  if (family === "beauty") {
    return /bridal|bride|mehndi|mehendi|henna|dulhan|wedding|makeup|make-up/.test(t) ? ["mehndi", "salon"] : ["salon", "basin"];
  }
  if (family === "food" && /thali|restaurant|dhaba|bhojan|food|tiffin|mess|kitchen|catering|lunch|dinner/.test(t)) return ["thali"];
  if (family === "education") return ["classroom", "chairs"];
  if (family === "retail") {
    if (/sari|saree|textile|cloth|fabric|garment|fashion|boutique|kurti|dress|suit/.test(t)) return ["textile"];
    if (/furniture|sofa|interior|decor|home/.test(t)) return ["showroom", "dining"];
  }
  return [];
}

const THEMES = {
  beauty: { bg: "#fbf6f2", ink: "#2b1d22", muted: "#76656a", card: "#ffffff", line: "#eadfd9", head: `Georgia,"Times New Roman","Nirmala UI",serif`, weight: 700, dark: false },
  food: { bg: "#17110d", ink: "#fbf3e6", muted: "#cbb9a4", card: "#221a14", line: "#3a2e24", head: `"Segoe UI Black","Arial Black","Nirmala UI",sans-serif`, weight: 900, dark: true },
  education: { bg: "#f5f7ff", ink: "#101a3a", muted: "#56607f", card: "#ffffff", line: "#dfe4f5", head: `"Segoe UI","Nirmala UI",sans-serif`, weight: 800, dark: false },
  retail: { bg: "#f7f5ef", ink: "#1c1c18", muted: "#66665c", card: "#ffffff", line: "#e6e3d8", head: `Georgia,"Nirmala UI",serif`, weight: 700, dark: false },
  health: { bg: "#f2faf8", ink: "#0f2a26", muted: "#4f6b66", card: "#ffffff", line: "#d6ebe6", head: `"Segoe UI","Nirmala UI",sans-serif`, weight: 700, dark: false },
  fitness: { bg: "#0e0f10", ink: "#f4f4f0", muted: "#a9aaa4", card: "#18191b", line: "#2a2b2e", head: `"Segoe UI Black","Arial Black","Nirmala UI",sans-serif`, weight: 900, dark: true },
  services: { bg: "#ffffff", ink: "#151515", muted: "#5d5d5d", card: "#f6f6f4", line: "#e8e8e4", head: `"Segoe UI","Nirmala UI",sans-serif`, weight: 800, dark: false },
};
const WA = `<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3Z"/></svg>`;

/** The customer's own homepage at phone width (390 CSS px). Every person-given value is escaped. */
export function previewPageHtml(card, copy) {
  const family = THEMES[copy.family] ? copy.family : "services";
  const th = THEMES[family];
  const [accent, soft] = ACCENTS[copy.accent] || ACCENTS.violet;
  const name = esc(card.business_name || "Your business");
  const place = esc([...new Set([card.area, card.city].filter(Boolean))].join(", ") || card.country || "");
  const pics = photosFor(card, family).map(photo).filter(Boolean);
  const hero = pics[0];
  const initial = esc((card.business_name || "S").trim().charAt(0).toUpperCase());
  const services = (copy.services || []).slice(0, 4);
  const why = (copy.why || []).slice(0, 3);
  const onAccent = ["amber", "lime"].includes(copy.accent) ? "#111" : "#fff";
  const tile = (src, i) => src
    ? `<figure class="g"><img src="${src}" alt=""><span class="chip">sample photo</span></figure>`
    : `<figure class="g ph"><span>${i ? "Your work, your photos" : "Your shop, your photos"}</span></figure>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:390px;background:${th.bg}}
  body{font-family:"Segoe UI","Nirmala UI",system-ui,sans-serif;color:${th.ink};-webkit-font-smoothing:antialiased;padding-top:30px}
  h1,h2,h3{font-family:${th.head};font-weight:${th.weight};letter-spacing:-.01em}
  nav{display:flex;align-items:center;gap:10px;padding:14px 18px;background:${th.bg};border-bottom:1px solid ${th.line}}
  .mono{width:34px;height:34px;border-radius:50%;background:${accent};color:${onAccent};display:grid;place-items:center;font-weight:800;font-size:16px}
  nav b{font-size:16px;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  nav .call{font-size:13px;font-weight:700;padding:8px 12px;border-radius:999px;border:1.5px solid ${th.ink}}
  .hero{position:relative;min-height:${hero ? 600 : 520}px;display:flex;flex-direction:column;justify-content:flex-end;padding:26px 20px 30px;overflow:hidden;
    background:${hero ? "#000" : th.dark ? `radial-gradient(420px 340px at 85% 8%,${accent}50,transparent 70%),${th.bg}` : `radial-gradient(420px 320px at 85% 10%,${accent}55,transparent 70%),linear-gradient(170deg,${soft},${th.bg} 75%)`};color:${hero ? "#fff" : th.ink}}
  .hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 35%}
  .hero .shade{position:absolute;inset:0;background:linear-gradient(180deg,#0000 25%,#000000a8 62%,#000000e0)}
  .hero .big{position:absolute;right:16px;top:22px;font-size:104px;line-height:1}
  .hero>*:not(img):not(.shade):not(.big):not(.chip){position:relative}
  .hero .loc{display:inline-flex;align-self:flex-start;gap:6px;font-size:13px;font-weight:600;padding:7px 12px;border-radius:999px;background:${hero ? "#ffffff26" : th.card};border:1px solid ${hero ? "#ffffff40" : th.line};margin-bottom:16px}
  .hero h1{font-size:40px;line-height:1.04;margin-bottom:12px}
  .hero .local{font-family:Georgia,"Nirmala UI",serif;font-style:italic;font-size:21px;color:${hero ? "#fff" : accent};margin-bottom:10px;line-height:1.3}
  .hero p{font-size:16px;line-height:1.45;opacity:.92;max-width:330px}
  .btns{display:flex;gap:10px;margin-top:22px}
  .b1{display:inline-flex;align-items:center;gap:8px;background:${accent};color:${onAccent};padding:14px 18px;border-radius:999px;font-weight:800;font-size:15px}
  .b2{display:inline-flex;align-items:center;padding:13px 18px;border-radius:999px;font-weight:700;font-size:15px;border:1.5px solid currentColor}
  .hero .chip{position:absolute;top:14px;right:14px}
  .chip{font-size:11px;font-weight:600;padding:4px 9px;border-radius:999px;background:#000000a0;color:#fff;letter-spacing:.02em}
  .why{display:grid;gap:10px;padding:22px 20px;background:${th.card};border-bottom:1px solid ${th.line}}
  .why div{display:flex;gap:10px;align-items:center;font-size:15px;font-weight:600}
  .why i{flex:none;width:24px;height:24px;border-radius:50%;background:${accent};color:${onAccent};display:grid;place-items:center;font-style:normal;font-size:13px;font-weight:900}
  section{padding:34px 20px}
  .kick{font-size:12px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:${accent};margin-bottom:8px}
  h2{font-size:28px;line-height:1.1;margin-bottom:18px}
  .svc{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .card{background:${th.card};border:1px solid ${th.line};border-radius:18px;padding:16px 14px;min-height:132px}
  .card .ic{width:34px;height:34px;border-radius:10px;background:${th.dark ? accent + "2e" : soft};color:${accent};display:grid;place-items:center;font-size:18px;margin-bottom:10px}
  .card h3{font-size:16px;line-height:1.2;margin-bottom:6px;font-family:"Segoe UI","Nirmala UI",sans-serif;font-weight:800}
  .card p{font-size:13px;line-height:1.4;color:${th.muted}}
  .note{font-size:12px;color:${th.muted};margin-top:12px}
  .gal{display:grid;grid-template-columns:1.25fr 1fr;gap:10px}
  .g{position:relative;height:220px;border-radius:18px;overflow:hidden;background:${soft}}
  .g img{width:100%;height:100%;object-fit:cover}
  .g .chip{position:absolute;left:10px;bottom:10px}
  .g.ph{display:grid;place-items:center;border:1px solid ${th.line};background:repeating-linear-gradient(45deg,${th.dark ? accent + "1f" : soft},${th.dark ? accent + "1f" : soft} 12px,${th.card} 12px,${th.card} 24px)}
  .g.ph span{background:${th.card};color:${th.muted};font-size:12px;font-weight:600;padding:6px 10px;border-radius:999px;text-align:center}
  .about p{font-size:16px;line-height:1.6;color:${th.dark ? th.muted : th.ink};opacity:.9}
  .visit{background:${th.card};border-top:1px solid ${th.line}}
  .map{position:relative;height:190px;border-radius:18px;overflow:hidden;border:1px solid ${th.line};
    background:linear-gradient(${th.line} 1px,transparent 1px) 0 0/38px 38px,linear-gradient(90deg,${th.line} 1px,transparent 1px) 0 0/38px 38px,${th.dark ? "#1d1d1f" : "#f1f3ef"}}
  .map:before{content:"";position:absolute;left:-20px;right:-20px;top:92px;height:16px;background:${th.dark ? "#333" : "#fff"};transform:rotate(-12deg);box-shadow:0 0 0 1px ${th.line}}
  .map:after{content:"";position:absolute;left:150px;top:-20px;bottom:-20px;width:14px;background:${th.dark ? "#333" : "#fff"};transform:rotate(18deg);box-shadow:0 0 0 1px ${th.line}}
  .pin{position:absolute;left:50%;top:44%;transform:translate(-50%,-100%);z-index:2;background:${accent};color:${onAccent};font-size:13px;font-weight:800;padding:8px 12px;border-radius:12px;white-space:nowrap;box-shadow:0 8px 20px #0003}
  .pin:after{content:"";position:absolute;left:50%;bottom:-7px;margin-left:-7px;border:7px solid transparent;border-bottom:0;border-top-color:${accent}}
  .addr{margin:16px 0 4px;font-size:16px;font-weight:700}
  .visit .btns{margin-top:14px}
  footer{padding:28px 20px 40px;font-size:13px;color:${th.muted};line-height:1.6;border-top:1px solid ${th.line}}
  footer b{color:${th.ink}}
  </style></head><body>
  <nav><span class="mono">${initial}</span><b>${name}</b><span class="call">Call</span></nav>
  <header class="hero">
    ${hero ? `<img src="${hero}" alt=""><div class="shade"></div><span class="chip">sample photo</span>` : `<div class="big">${esc(copy.icon || "★")}</div>`}
    ${place ? `<span class="loc">📍 ${place}</span>` : ""}
    <h1>${esc(copy.headline)}</h1>
    ${copy.local_line ? `<div class="local">${esc(copy.local_line)}</div>` : ""}
    <p>${esc(copy.sub)}</p>
    <div class="btns"><span class="b1">${WA} ${esc(copy.cta || "WhatsApp us")}</span><span class="b2">Call now</span></div>
  </header>
  ${why.length ? `<div class="why">${why.map((w) => `<div><i>✓</i>${esc(w)}</div>`).join("")}</div>` : ""}
  <section><div class="kick">What we do</div><h2>Services at ${name}</h2>
    <div class="svc">${services.map((s, i) => `<div class="card"><div class="ic">${["✦", "❖", "✿", "◆"][i % 4]}</div><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p></div>`).join("")}</div>
    <div class="note">Sample services: your real list and prices go here.</div></section>
  <section style="padding-top:0"><div class="gal">${tile(pics[1] || null, 0)}${tile(pics[2] || null, 1)}</div></section>
  <section class="about"><div class="kick">About us</div><h2>${name}</h2><p>${esc(copy.about)}</p></section>
  <section class="visit"><div class="kick">Visit us</div><h2>Find us${card.area ? " in " + esc(card.area) : ""}</h2>
    <div class="map"><span class="pin">📍 ${name}</span></div>
    <div class="addr">${place || name}</div>
    <div class="btns"><span class="b1">${WA} WhatsApp</span><span class="b2">Directions</span></div></section>
  <footer><b>${name}</b>${place ? " · " + place : ""}<br>Preview for ${name} · designed by SiteBlitz<br>Photos, services and map are samples.</footer>
  </body></html>`;
}

const STAGE_TITLE = {
  hiR: ["Aapki website,", "aisi dikhegi."], hi: ["आपकी वेबसाइट,", "ऐसी दिखेगी।"], gu: ["તમારી વેબસાઇટ,", "આવી દેખાશે."],
  en: ["Your website,", "already started."],
};
// Phone geometry on the 1080 x 1920 stage: the scrolling page fills the screen hole exactly (564 x 1204).
export const PHONE = { x: 240, y: 470, w: 600, h: 1240, border: 18 };
export const SCREEN = { x: PHONE.x + PHONE.border, y: PHONE.y + PHONE.border, w: PHONE.w - 2 * PHONE.border, h: PHONE.h - 2 * PHONE.border };

/** The SiteBlitz stage behind the phone (opaque). */
export function previewStageHtml(card, copy, key = "en") {
  const [accent] = ACCENTS[copy.accent] || ACCENTS.violet;
  const name = esc(card.business_name || "Your business");
  const [t1, t2] = STAGE_TITLE[key] || STAGE_TITLE.en;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1080px;height:1920px;overflow:hidden;background:#0a0a0c;color:#f5f5f0;font-family:"Segoe UI","Nirmala UI",system-ui,sans-serif}
  .glow{position:absolute;inset:0;background:radial-gradient(760px 620px at 80% 30%,${accent}40,transparent 70%),radial-gradient(700px 600px at 10% 85%,#ccff001c,transparent 70%)}
  .top{position:absolute;left:84px;right:84px;top:110px}
  .kick{font-size:26px;letter-spacing:.2em;text-transform:uppercase;color:#ccff00;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .t{font-size:78px;font-weight:800;line-height:1.02;margin-top:18px;letter-spacing:-.02em}
  .t i{display:block;font-family:Georgia,"Nirmala UI",serif;font-weight:400;color:${accent}}
  .shadow{position:absolute;left:${PHONE.x}px;top:${PHONE.y}px;width:${PHONE.w}px;height:${PHONE.h}px;border-radius:78px;box-shadow:0 60px 140px #000d,0 0 0 1px #ffffff14}
  .foot{position:absolute;left:84px;right:84px;bottom:84px;display:flex;justify-content:space-between;align-items:center;font-size:26px;color:#c9c9c0}
  .foot b{color:#f5f5f0}.tag{font-size:22px;padding:10px 18px;border:1px solid #ffffff2a;border-radius:999px}
  </style></head><body><div class="glow"></div>
  <div class="top"><div class="kick">Preview · ${name}</div><div class="t">${esc(t1)}<i>${esc(t2)}</i></div></div>
  <div class="shadow"></div>
  <div class="foot"><div>designed by <b>SiteBlitz</b></div><div class="tag">photos, services = sample</div></div>
  </body></html>`;
}

/** The phone body drawn over the scrolling page: transparent everywhere except the bezel and the camera pill. */
export function previewBezelHtml() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0}html,body{width:1080px;height:1920px;background:transparent;overflow:hidden}
  .ph{box-sizing:border-box;position:absolute;left:${PHONE.x}px;top:${PHONE.y}px;width:${PHONE.w}px;height:${PHONE.h}px;border:${PHONE.border}px solid #111214;border-radius:78px;box-shadow:inset 0 0 0 2px #2c2c33,0 0 0 2px #3a3a42}
  .pill{position:absolute;left:${PHONE.x + PHONE.w / 2 - 70}px;top:${PHONE.y + PHONE.border + 14}px;width:140px;height:38px;border-radius:999px;background:#050505}
  </style></head><body><div class="ph"></div><div class="pill"></div></body></html>`;
}

/** Order summary: what they are about to confirm. */
export function orderHtml({ orderId, card, pkg, customerName, terms }) {
  const name = esc(card.business_name || customerName || "Your business");
  const r = (n) => `₹${n.toLocaleString("en-IN")}`;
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
  <div class="safe">Pay only by UPI to the SiteBlitz UPI ID sent in this chat, never to anyone else. Change your mind before the build starts and the advance comes back in full.</div>
  </body></html>`;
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
