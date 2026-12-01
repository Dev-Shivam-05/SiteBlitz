// HTML for the three images Sitara sends: the person's own homepage preview, the order summary card and the status
// timeline card. Rendered to PNG by worker.py (headless Chrome). 1080 x 1350 (4:5) so Telegram shows them large.
// Every value from a person is HTML-escaped here; the preview marks services, photos and contact as "sample" (D20 rule).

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

/** The person's own homepage, shown inside a phone and a laptop frame on the SiteBlitz dark stage. */
export function previewHtml(card, copy) {
  const [accent, soft] = ACCENTS[copy.accent] || ACCENTS.violet;
  const name = esc(card.business_name || "Your business");
  const place = esc([card.area, card.city].filter(Boolean).join(", ") || card.country || "");
  const services = (copy.services || []).slice(0, 3);
  const site = (scale, mobile = false) => `
    <div class="site${mobile ? " m" : ""}" style="--a:${accent};--s:${soft};zoom:${scale}">
      <nav><b>${name}</b><span>Home</span><span>Services</span><span>Contact</span></nav>
      <header>
        <div class="ic">${esc(copy.icon || "★")}</div>
        <h1>${esc(copy.headline)}</h1>
        <p>${esc(copy.sub)}</p>
        <div class="btns"><span class="b1">${esc(copy.cta)}</span><span class="b2">WhatsApp</span></div>
        ${place ? `<div class="loc">📍 ${place}</div>` : ""}
      </header>
      <section class="svc">
        ${services.map((s) => `<div class="card"><i></i><h3>${esc(s.title)}</h3><p>${esc(s.line)}</p><em>sample</em></div>`).join("")}
      </section>
      <section class="about"><div class="ph"><span>your photo here</span></div><p>${esc(copy.about)}</p></section>
    </div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${BASE}
  body{background:#0a0a0c;color:#f5f5f0;position:relative}
  .glow{position:absolute;inset:0;background:radial-gradient(700px 500px at 75% 20%,${accent}33,transparent 70%),radial-gradient(600px 500px at 10% 90%,#ccff0018,transparent 70%)}
  .top{position:absolute;left:72px;top:64px;right:72px}
  .kick{font-size:22px;letter-spacing:.18em;text-transform:uppercase;color:#ccff00;font-weight:700}
  .title{font-size:58px;font-weight:800;line-height:1.05;margin-top:14px;max-width:900px}
  .title i{font-family:Georgia,"Times New Roman",serif;font-weight:400;color:${accent}}
  .laptop{position:absolute;left:72px;top:270px;width:760px;height:520px;border-radius:22px;background:#1b1b20;padding:16px 16px 0;box-shadow:0 40px 90px #000a}
  .laptop .scr{width:100%;height:100%;border-radius:10px 10px 0 0;overflow:hidden;background:#fff}
  .base{position:absolute;left:30px;top:790px;width:844px;height:22px;border-radius:0 0 26px 26px;background:linear-gradient(#2a2a30,#141418)}
  .phone{position:absolute;right:70px;top:400px;width:300px;height:620px;border-radius:44px;background:#111;padding:12px;box-shadow:0 40px 90px #000c;border:2px solid #2c2c33}
  .phone .scr{width:100%;height:100%;border-radius:34px;overflow:hidden;background:#fff}
  .foot{position:absolute;left:72px;right:72px;bottom:60px;display:flex;justify-content:space-between;align-items:flex-end}
  .rib{font-size:24px;color:#c9c9c0}.rib b{color:#f5f5f0}
  .tag{font-size:20px;padding:10px 18px;border:1px solid #ffffff2a;border-radius:999px;color:#c9c9c0}
  .site{width:1000px;color:#141414;font-family:"Segoe UI",system-ui,sans-serif;background:#fff}
  .site nav{display:flex;gap:28px;align-items:center;padding:22px 40px;font-size:18px;color:#555}
  .site nav b{margin-right:auto;font-size:22px;color:#111}
  .site header{padding:50px 40px 60px;background:linear-gradient(160deg,var(--s),#fff 70%)}
  .site .ic{font-size:54px}
  .site h1{font-size:58px;line-height:1.05;margin:16px 0 14px;max-width:760px;letter-spacing:-.02em}
  .site header p{font-size:22px;color:#444;max-width:640px}
  .site .btns{display:flex;gap:14px;margin-top:28px}
  .site .b1{background:var(--a);color:#fff;padding:16px 28px;border-radius:999px;font-weight:700;font-size:20px}
  .site .b2{border:2px solid #111;padding:14px 26px;border-radius:999px;font-weight:700;font-size:20px}
  .site .loc{margin-top:22px;font-size:18px;color:#666}
  .site .svc{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;padding:40px}
  .site .card{position:relative;border:1px solid #eee;border-radius:20px;padding:24px;background:#fff}
  .site .card i{display:block;width:44px;height:44px;border-radius:12px;background:var(--s);margin-bottom:14px}
  .site .card h3{font-size:22px;margin-bottom:8px}.site .card p{font-size:17px;color:#555}
  .site .card em{position:absolute;top:14px;right:14px;font-size:12px;font-style:normal;color:#999;border:1px solid #ddd;border-radius:999px;padding:2px 8px}
  .site .about{display:grid;grid-template-columns:1fr 1.3fr;gap:24px;padding:0 40px 50px;align-items:center}
  .site .ph{height:200px;border-radius:20px;background:repeating-linear-gradient(45deg,var(--s),var(--s) 14px,#fff 14px,#fff 28px);display:grid;place-items:center}
  .site .ph span{background:#fff;padding:6px 12px;border-radius:999px;font-size:14px;color:#888}
  .site .about p{font-size:19px;color:#444;line-height:1.5}
  .site.m{width:390px}
  .site.m nav{padding:14px 18px;gap:0;font-size:13px}.site.m nav span{display:none}.site.m nav b{font-size:16px}
  .site.m nav:after{content:"☰";font-size:20px;color:#111}
  .site.m header{padding:24px 18px 30px}.site.m .ic{font-size:34px}
  .site.m h1{font-size:34px;margin:10px 0 10px}.site.m header p{font-size:15px}
  .site.m .btns{margin-top:18px;gap:10px}.site.m .b1,.site.m .b2{font-size:14px;padding:11px 16px}
  .site.m .loc{font-size:13px;margin-top:14px}
  .site.m .svc{grid-template-columns:1fr;gap:10px;padding:18px}.site.m .card{padding:16px;border-radius:16px}
  .site.m .card i{width:32px;height:32px;margin-bottom:8px}.site.m .card h3{font-size:17px}.site.m .card p{font-size:13px}
  .site.m .about{grid-template-columns:1fr;padding:0 18px 24px}.site.m .ph{height:120px}.site.m .about p{font-size:14px}
  .chips{position:absolute;left:72px;right:72px;top:1105px;display:flex;gap:14px;flex-wrap:wrap}
  .chips span{font-size:22px;padding:12px 20px;border-radius:999px;background:#ffffff0d;border:1px solid #ffffff1f;color:#e6e6de}
  </style></head><body><div class="glow"></div>
  <div class="top"><div class="kick">Preview for ${name}</div><div class="title">Your website, <i>already started</i>.</div></div>
  <div class="laptop"><div class="scr">${site(0.728)}</div></div><div class="base"></div>
  <div class="phone"><div class="scr">${site(0.708, true)}</div></div>
  <div class="chips"><span>📱 Made for phones first</span><span>💬 WhatsApp + call buttons</span><span>🔎 Basic SEO setup</span></div>
  <div class="foot"><div class="rib">Preview for <b>${name}</b> · designed by <b>SiteBlitz</b></div><div class="tag">services, photos = sample</div></div>
  </body></html>`;
}

/** Order summary: what they are about to confirm. */
export function orderHtml({ orderId, card, pkg, customerName }) {
  const name = esc(card.business_name || customerName || "Your business");
  const lines = pkg.priceInr
    ? [
        ["Package", `${pkg.name} · ${pkg.pages}`],
        ["Total", `₹${pkg.priceInr.toLocaleString("en-IN")}`],
        ["Now (advance)", `₹${pkg.payments[0].toLocaleString("en-IN")}`],
        ["When your site is ready", `₹${pkg.payments[1].toLocaleString("en-IN")}`],
        ["Ready in", pkg.delivery.replace("after ready-to-build", "after we have everything")],
      ]
    : [["Package", `${pkg.name}`], ["Price", "Written quote from the team"], ["Timeline", "In the quote"]];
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
  <div class="safe">Pay only through the verified link our team sends in this chat. Change your mind before the build starts and the advance comes back in full.</div>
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
