// Builds model-lab/voice.html (founder-facing, Roman Hindi labels) from model-lab/voice/voice-notes.json.
// Usage: node docs/debate/2026-11-30-whatsapp-sales-bot-design/tools/voice-page.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const lab = join(dirname(fileURLToPath(import.meta.url)), "..", "model-lab");
const data = JSON.parse(readFileSync(join(lab, "voice", "voice-notes.json"), "utf8"));
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const LANG = { "surat-gu": "Gujarati · Surat", "pune-mr": "Marathi · Pune", "kolkata-bn": "Bengali · Kolkata",
  "chennai-ta": "Tamil · Chennai", "milano-it": "Italian · Milan", "toronto-en": "English · Toronto" };
const PCT = (p) => `${(p * 100).toFixed(1)} %`;

const cards = data.notes.map((n) => {
  const title = n.case ? LANG[n.case] : "Gujarati · policy samjhana";
  const who = n.writer.startsWith("qwen") ? "qwen (aapka server)" : "Claude";
  const spoken = n.text.replace(/\[[^\]]+\]\s*/g, "");
  return `<article class="card">
  <div class="top"><b>${esc(title)}</b><span class="time">🎙 ${n.secs.toFixed(0)} s</span></div>
  ${n.heard ? `<div class="chat"><div class="m in" dir="auto"><span class="vn">🎤 voice note</span>${esc(n.heard)}</div></div>` : ""}
  <div class="reply"><span class="lab">Sitara ka voice note</span><audio controls preload="none" src="voice/${esc(n.file)}"></audio></div>
  <details><summary>Kya bola (text)</summary><p dir="auto">${esc(spoken)}</p>${n.gist ? `<p class="gist">${esc(n.gist)}</p>` : ""}</details>
  <div class="chips"><span class="chip">✍ ${esc(who)}</span><span class="chip">🗣 ${esc(n.voice.split(" (")[0])}</span></div>
  ${n.stt ? `<div class="chk ok">✓ Sun kar wapas likha (Scribe): ${esc(n.stt.language)} ${PCT(n.stt.probability)}, matlab wahi</div>` : ""}
  ${n.review ? `<div class="chk warn">⚠ ${esc(n.review)}</div>` : ""}
</article>`;
}).join("\n");

const html = `<!doctype html>
<html lang="hi-Latn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Sitara ki awaaz: gusse wale owner ko local bhasha mein jawab</title>
<style>
:root{--bg:#f5f4ef;--card:#fff;--ink:#15171b;--muted:#5d636e;--line:#dcd9cf;--ok:#17804a;--okbg:#e4f4ea;--warn:#8a5200;--warnbg:#fdf0da;--wa:#e9e2d8}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.5 "Segoe UI",system-ui,Arial,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:26px 18px 70px}h1{font-size:clamp(26px,4.6vw,40px);line-height:1.08;margin:0 0 6px;letter-spacing:-.02em}
.sub{color:var(--muted);margin:0 0 18px}.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:0 0 26px}
.tile{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px 14px}.tile b{display:block;font-size:30px;line-height:1.1}.tile span{color:var(--muted);font-size:13.5px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:14px}
.card{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:12px;display:flex;flex-direction:column;gap:9px;min-width:0}
.top{display:flex;align-items:center;gap:8px}.top b{font-size:16px}.time{margin-left:auto;font-size:13px;color:var(--muted)}
.chat{background:var(--wa);border-radius:12px;padding:9px}.m{max-width:95%;padding:6px 9px;border-radius:9px;font-size:14px;line-height:1.4;background:#fff;box-shadow:0 1px 1px rgba(0,0,0,.07)}
.vn{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.reply{background:#dcf8c6;border-radius:12px;padding:9px;display:flex;flex-direction:column;gap:6px}.reply audio{width:100%}
.lab{font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#17804a}
details{font-size:14px}summary{cursor:pointer;color:var(--muted);font-weight:650}details p{margin:6px 0}.gist{color:var(--muted);font-size:13px}
.chips{display:flex;flex-wrap:wrap;gap:5px}.chip{font-size:12.5px;background:#f2f0ea;border-radius:7px;padding:2px 7px}
.chk{font-size:13px;font-weight:700;border-radius:8px;padding:5px 9px}.chk.ok{background:var(--okbg);color:var(--ok)}.chk.warn{background:var(--warnbg);color:var(--warn)}
.foot{margin-top:26px;color:var(--muted);font-size:13px}
</style></head><body><div class="wrap">
<h1>Sitara ki awaaz: gusse wale owner ko, unki local bhasha mein</h1>
<p class="sub">Har owner ne gusse mein voice note bheja ("mujhe kuch nahi chahiye"). Sitara ka jawab: maafi, ek free cheez, aur STOP ka control.</p>
<div class="tiles">
<div class="tile"><b>${data.notes.length}</b><span>voice notes</span></div>
<div class="tile"><b>6</b><span>bhashayein, 6 shehar</span></div>
<div class="tile"><b>~24 s</b><span>har note</span></div>
<div class="tile"><b>$0.03-0.05</b><span>har note (ElevenLabs)</span></div>
</div>
<div class="grid">
${cards}
</div>
<p class="foot">Sab owners kaalpanik hain. Awaaz: ElevenLabs eleven_v4. Gujarati aur Tamil ko alag se sun kar wapas text banaya (Scribe) — wahi baat nikli. Kisi native speaker ne abhi suna nahi hai.</p>
</div></body></html>`;

writeFileSync(join(lab, "voice.html"), html);
console.log("wrote", join(lab, "voice.html"));
