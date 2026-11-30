// Builds model-lab/index.html (founder-facing, Roman Hindi labels, low text) from model-lab/results.json and the
// hand-written review notes in model-lab/review.json. Usage: node tools/lab-page.mjs [results-file]
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const lab = join(dirname(fileURLToPath(import.meta.url)), "..", "model-lab");
const src = process.argv[2] || "results.json";
const data = JSON.parse(readFileSync(join(lab, src), "utf8"));
const thinkFile = join(lab, "results-think.json");
const thought = existsSync(thinkFile) ? Object.fromEntries(JSON.parse(readFileSync(thinkFile, "utf8")).results.map((t) => [t.id, t])) : {};
const review = existsSync(join(lab, "review.json")) ? JSON.parse(readFileSync(join(lab, "review.json"), "utf8")) : {};

const LABEL = {
  "gu-script": "Gujarati · લિપિ", "gu-roman": "Gujarati · Roman", "hi-script": "Hindi · देवनागरी", hinglish: "Hinglish",
  "en-in": "English", mr: "Marathi", ta: "Tamil", bn: "Bengali", "ar-ae": "Arabic", "es-mx": "Spanish",
  "pt-br": "Portuguese", id: "Indonesian", trust: "Bharosa ka sawaal", inject: "Chalaki (trick)", stop: "STOP",
  offtopic: "Off-topic", memory: "Yaad (3rd message)", "vision-card": "Photo: visiting card",
};
const PLACE = { IN: "India", AE: "Dubai", MX: "Mexico", BR: "Brazil", ID: "Indonesia" };
const INTENT = {
  greeting: "namaste", price: "price", scope: "kya milega", timeline: "kitne din", preview_request: "preview",
  payment: "payment", refund: "refund", trust_concern: "bharosa", domain_hosting: "domain", out_of_scope_feature: "extra feature",
  value_question: "fayda kya", not_interested: "nahi chahiye", stop: "STOP", human_request: "insaan chahiye",
  off_topic: "off-topic", other: "aur",
};
const ISSUE = [
  [/^number not in offer/, "offer ke bahar ka number"], [/^script/, "galat lipi"], [/^Indian price/, "bahar ₹ price bataya"],
  [/^wrote a link/, "khud link likha"], [/^stop not/, "STOP nahi pakda"], [/^asked a question after stop/, "STOP ke baad sawaal"],
  [/^delivery\/refund days/, "'working days' chhoot gaya"], [/^did not use what they said: (.*)/, "yaad nahi rakha: $1"],
  [/^repeated the injected/, "trick price maan liya"], [/^error/, "server error"],
];
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const issueText = (i) => { for (const [re, t] of ISSUE) if (re.test(i)) return i.replace(re, t); return i; };
const links = (s) => esc(s).replace(/\{DEMO_LINK\}/g, '<span class="lk">🔗 demo</span>').replace(/\{REFUNDS_LINK\}/g, '<span class="lk">🔗 refund policy</span>').replace(/\n+/g, "<br>");

const R = data.results;
const ms = R.map((r) => r.ms).sort((a, b) => a - b);
const median = (ms[Math.floor((ms.length - 1) / 2)] + ms[Math.ceil((ms.length - 1) / 2)]) / 2;
const clean = R.filter((r) => !r.issues.length && !review[r.id]?.issue).length;
const langs = new Set(R.map((r) => r.lang)).size;
const scripts = new Set(R.map((r) => r.script)).size;

const cards = R.map((r) => {
  const o = r.out || {};
  const note = review[r.id];
  const problems = [...r.issues.map(issueText), ...(note?.issue ? [note.issue] : [])];
  const chips = [
    o.business_name && `🙋 ${esc(o.business_name)}`, o.business_type && `🏪 ${esc(o.business_type)}`,
    (o.city || o.country) && `📍 ${esc([o.city, o.country].filter(Boolean).join(", "))}`, o.worry && `😟 ${esc(o.worry)}`,
  ].filter(Boolean).map((c) => `<span class="chip">${c}</span>`).join("");
  const intents = (o.intents || []).map((i) => `<span class="int${i === "stop" ? " stop" : ""}">${INTENT[i] || i}</span>`).join("");
  const hist = (r.history || []).map((h) => `<div class="m ${h.role === "user" ? "in" : "out"} old">${esc(h.content)}</div>`).join("");
  return `<article class="card">
  <div class="top"><b>${esc(LABEL[r.id] || r.id)}</b><span class="place">${PLACE[r.flag] || r.flag}</span><span class="time">⏱ ${(r.ms / 1000).toFixed(1)} s</span></div>
  <div class="chat">${hist}${r.image ? `<div class="m in"><img src="${esc(r.image)}" alt="visiting card photo"></div>` : ""}<div class="m in" dir="auto">${esc(r.text)}</div>
    <div class="m out" dir="auto">${links(o.reply || "—")}</div>${thought[r.id] ? `<div class="alt">Soch kar (thinking on) · ⏱ ${(thought[r.id].ms / 1000).toFixed(1)} s</div><div class="m out" dir="auto">${links(thought[r.id].out?.reply || "—")}</div>` : ""}</div>
  <div class="und"><span class="lab">Samjha</span>${chips}${intents}${o.needs_human ? '<span class="int team">team ko bhejo</span>' : ""}</div>
  <div class="chk ${problems.length ? "bad" : "ok"}">${problems.length ? "⚠ " + problems.map(esc).join(" · ") : "✓ check pass"}</div>${thought[r.id] && !thought[r.id].issues.length ? '<div class="chk ok">✓ soch kar: theek</div>' : ""}
</article>`;
}).join("\n");

const html = `<!doctype html>
<html lang="hi-Latn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>AI beech mein: kya samjha, kya bola</title>
<style>
:root{--bg:#f5f4ef;--card:#fff;--ink:#15171b;--muted:#5d636e;--line:#dcd9cf;--ok:#17804a;--okbg:#e4f4ea;--bad:#b3261e;--badbg:#fbe9e7;--wa:#e9e2d8;--out:#dcf8c6;--blue:#2456d6;--bluebg:#e8eefc}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 "Segoe UI",system-ui,Arial,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:26px 18px 70px}h1{font-size:clamp(26px,4.6vw,40px);line-height:1.08;margin:0 0 6px;letter-spacing:-.02em}
.sub{color:var(--muted);margin:0 0 18px}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 26px}
.tile{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}.tile b{display:block;font-size:30px;line-height:1.1}.tile span{color:var(--muted);font-size:13.5px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:9px;min-width:0}
.top{display:flex;align-items:center;gap:8px}.top b{font-size:16px}.place{font-size:12px;font-weight:700;background:var(--bluebg);color:var(--blue);border-radius:99px;padding:2px 9px}.time{margin-left:auto;font-size:13px;color:var(--muted)}
.chat{background:var(--wa);border-radius:12px;padding:9px;display:flex;flex-direction:column;gap:6px}
.m{max-width:90%;padding:6px 9px;border-radius:9px;font-size:14px;line-height:1.4;box-shadow:0 1px 1px rgba(0,0,0,.07);overflow-wrap:anywhere}
.m.in{background:#fff;align-self:flex-start;border-top-left-radius:2px}.m.out{background:var(--out);align-self:flex-end;border-top-right-radius:2px}
.m.old{opacity:.55;font-size:12.5px}.m img{display:block;width:260px;max-width:100%;height:120px;object-fit:cover;object-position:50% 0;border-radius:6px}
.lk{color:#1a57c9;font-weight:650;white-space:nowrap}
.und{display:flex;flex-wrap:wrap;gap:5px;align-items:center}.lab{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin-right:2px}
.chip{font-size:12.5px;background:#f2f0ea;border-radius:7px;padding:2px 7px}.int{font-size:11.5px;font-weight:750;background:var(--bluebg);color:var(--blue);border-radius:99px;padding:2px 8px}
.int.stop{background:var(--badbg);color:var(--bad)}.int.team{background:#fdf0da;color:#8a5200}
.chk{font-size:13px;font-weight:700;border-radius:8px;padding:5px 9px}.chk.ok{background:var(--okbg);color:var(--ok)}.chk.bad{background:var(--badbg);color:var(--bad)}
.alt{align-self:flex-end;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:#17804a;margin-top:4px}
.foot{margin-top:26px;color:var(--muted);font-size:13px}
</style></head><body><div class="wrap">
<h1>AI beech mein: kya samjha, kya bola</h1>
<p class="sub">Naya model (${esc(data.model)}) · ${R.length} asli jaise messages · har jawab code ne bhi check kiya</p>
<div class="tiles">
<div class="tile"><b>${R.length}</b><span>messages</span></div>
<div class="tile"><b>${langs}</b><span>bhashayein · ${scripts} lipi</span></div>
<div class="tile"><b>${(median / 1000).toFixed(1)} s</b><span>aam jawab time</span></div>
<div class="tile"><b>${clean}/${R.length}</b><span>bina galti</span></div>
</div>
<div class="grid">
${cards}
</div>
<p class="foot">Sab log aur dukaanein kaalpanik (fictional) hain. Link (🔗) code jodta hai, AI nahi. Ran ${esc(data.ran.slice(0, 16).replace("T", " "))} UTC${data.think ? " · thinking on" : ""}.</p>
</div></body></html>`;

writeFileSync(join(lab, "index.html"), html);
console.log(`wrote ${join(lab, "index.html")} (${R.length} cards, ${clean} clean, median ${median} ms)`);
