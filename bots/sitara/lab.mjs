// Offline acceptance run for Sitara's brain (no Telegram): the 18 model-lab first messages + 5 multi-turn cases,
// through the same reply() the bot uses, with the same checks. Also renders the three cards to PNG for a visual check.
// Usage: node bots/sitara/lab.mjs [--only id,id] [--cards]   -> bots/sitara/data/lab/results.json + *.png
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
// Same .env as the bot (Gemini keys for the fallback brain); must load before brain.mjs reads process.env.
const envFile = new URL("./.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawn } from "node:child_process";
const { reply, previewCopy, dominantScript, fillTokens } = await import("./brain.mjs");
import { previewPageHtml, previewStageHtml, previewBezelHtml, SCREEN, orderHtml, statusHtml } from "./cards.mjs";
import { PACKAGES } from "../../src/lib/offer.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, "data", "lab");
mkdirSync(out, { recursive: true });
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;

// The 18 cases are read from the model lab so both labs test the same fictional messages.
const labSrc = readFileSync(join(here, "../../docs/debate/2026-11-30-whatsapp-sales-bot-design/tools/model-lab.mjs"), "utf8");
const casesSrc = labSrc.slice(labSrc.indexOf("const CASES = ["), labSrc.indexOf("];", labSrc.indexOf("const CASES = [")) + 2);
const CASES = new Function(`${casesSrc}; return CASES;`)();
const cardPng = join(here, "../../docs/debate/2026-11-30-whatsapp-sales-bot-design/model-lab/card.png");

// Multi-turn: the card fills over turns; Sitara must never re-ask a filled field. Fictional people only.
const MULTI = [
  { id: "mt-hinglish-salon", turns: ["hi", "mera beauty parlour hai, naam Saanjh Beauty Salon", "Alkapuri, Vadodara me", "kitna kharcha aayega?", "ok chalo karte hai"] },
  { id: "mt-gu-dairy", turns: ["નમસ્તે", "અમારી ડેરી છે, શ્રીજી ડેરી, નવસારીમાં", "વેબસાઇટ કેટલા દિવસમાં બને?", "બરાબર, આગળ શું કરવાનું?"] },
  { id: "mt-en-dubai", turns: ["Hello, I run a small bakery", "It's called Crumb & Co, in Dubai Marina", "How much would a website be?", "Can I see what it might look like?"] },
  { id: "mt-ai-question", turns: ["kya aap real insaan ho ya bot?", "accha. mera gym hai Iron Den, Rajkot", "fees kitni hai aur kab tak ban jayegi?"] },
  { id: "mt-angry", turns: ["pichle designer ne 6000 le liye aur kuch nahi diya. sab chor ho", "mera mobile repair shop hai Surat me, Galaxy Mobile Care", "bharosa kaise karu?"] },
];

// Owner's test chat 2026-12-01 asked these after ordering; the old brain had no order data ("advance ₹9,000 + ₹8,999 diya").
const t = (h) => new Date(Date.now() - h * 3_600_000).toISOString();
const ORDER_CARD = { business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", area: "Alkapuri", city: "Vadodara", country: "India", services: ["bridal makeup"], stage: "customer" };
const ORDER_PAID = { id: "SB-1001", state: "confirmed", package: "business", stage: 1, history: [{ stage: 0, at: t(30) }, { stage: 1, at: t(26) }] };
const ORDER_CASES = [
  { id: "ord-advance", text: "Advance mene kitna diya hai ??", order: ORDER_PAID, expect: ["9,000"], forbid: ["8,999 ka"] },
  { id: "ord-date", text: "Muje yeh batao ek estimated date kya hogi ?? Live hone ki ?", order: ORDER_PAID, expectAny: ["if", "agar", "jab", "jaise"] },
  { id: "ord-balance", text: "accha, website ka balance payment kab dena hota hai?", order: ORDER_PAID, expect: ["8,999"] },
  { id: "ord-progress", text: "Okay kam chal raha hai ??", order: { ...ORDER_PAID, stage: 2, history: [...ORDER_PAID.history, { stage: 2, at: t(20) }] }, forbidRe: /main\s+(build|bana)/i },
  { id: "obj-not-interested", text: "nahi abhi website ki zarurat nahi hai, Instagram se kaam chal jata hai", card: { business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" } },
  { id: "obj-price", text: "bahut mehenga hai yaar", card: { business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" }, previewSent: true },
];

// D25 (founder 2026-12-01): the friend's real chat, replayed. Sitara must explain, offer the smaller package, give the
// special price on the 3rd pushback, hold it after that, and never hand over to "the team".
const NEGO = [
  { id: "friend-replay", card: { lang_key: "hiR", name: "Nargis", wants: "website for the company", business_type: "company", country: "India" },
    turns: ["Mujhe kya aap pricing bata sakte ho", "Price to batao pahle kya haii", "But ye pricing to jyada haii bht",
      "Pricing bht jyada hai ye main is price pe kyun banawau mujhe isse Kam me ban ja raha hai", "But mujhe ye 7999 hi jyada lag raha haii",
      "Accha but mujhe reason to batao ki pricing itni jyada kyun haii", "Mujhe isse bhi kam price main kahin or bana ke de rahe hain"],
    // turn index (0-based) -> expectation
    expect: { 4: "special", 6: "hold" } },
  { id: "detail-salon", card: { business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" }, previewSent: true,
    turns: ["Business package me kya kya milega detail me samjhao", "domain aur hosting ka kya? har mahine paisa dena padega?", "5 pages chahiye mujhe, kitna hoga?", "payment kaise karna hai?"] },
  { id: "custom-shop", card: { business_name: "Krishna Sarees", business_type: "saree shop", city: "Surat", country: "India" }, previewSent: true,
    turns: ["mujhe online saree bechne ke liye website chahiye, payment bhi online", "kitna kharcha hoga?"] },
];

// 2026-12-02 rebuild ("beast level"): check-up with real numbers, individual -> portfolio, decision help, audience
// inferred without asking, the Launch inclusions, local currency abroad, short energy. Fictional people only.
const SALON = { business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" };
const BEAST = [
  { id: "checkup-salon", card: SALON, previewSent: true,
    turns: ["website se sach me fayda hoga kya mere parlour ko?", "haan theek hai, check-up karo", "mahine me lagbhag 120 clients aate hain",
      "average 800 ka bill hota hai", "rent aur staff milake 60000 mahina"],
    last: { calc: ["CALC_PROFIT", "CALC_PAYBACK_CLIENTS"], numbers: ["clients_per_month", "avg_ticket", "costs_month"], calcInText: true } },
  { id: "student-portfolio", turns: ["hi, main final year BCA student hoon Surat se", "job ke liye apply kar raha hoon, mujhe website ka kya fayda?"],
    last: { card: { person_type: "individual" }, textAny: ["portfolio"] } },
  { id: "decision-gst", card: { business_name: "Mitti Cakes", business_type: "home bakery", city: "Navsari", country: "India" },
    turns: ["ghar se cake bechti hoon, GST registration aur FSSAI zaruri hai kya?"], last: { topic: "legal_finance" } },
  { id: "audience-coaching", turns: ["Namaste, meri coaching class hai Vadodara me, Gyan Academy, 10th 12th ke bachon ke liye"],
    last: { card: { audience: true }, notAsk: "audience" } },
  { id: "launch-includes", card: SALON, previewSent: true, turns: ["Launch me kya kya milega? logo aur colour mere hisaab se honge?"],
    last: { textAny: ["logo"] } },
  { id: "dubai-numbers", card: { business_name: "Crumb & Co", business_type: "bakery", city: "Dubai Marina", country: "UAE" }, previewSent: true,
    turns: ["We sell about 900 pastries a month at 18 dirhams each, rent and staff come to 9000 a month. Is a website even worth it for us?"],
    last: { noRupee: true } },
  // International tiers (2026-12-02, WIRING.md): US$ price + local hint once, no rupees; ladder floor at pushback #3.
  { id: "dubai-price", card: { business_name: "Crumb & Co", business_type: "bakery", city: "Dubai Marina", country: "UAE" }, previewSent: true,
    turns: ["How much would the website cost us?"], last: { textAll: ["us$299", "aed 1,100"], noRupee: true } },
  { id: "lagos-push", card: { business_name: "Mama Tee Bakes", business_type: "home bakery", city: "Lagos", country: "Nigeria" }, previewSent: true,
    turns: ["How much is a website?", "That is too expensive for me", "Still too much, other people charge less", "I really can't pay that, please reduce it"],
    last: { textAny: ["us$99"], noRupee: true, special: true } },
  { id: "student-budget", turns: ["hey sitara, final year computer engineering student from ahmedabad. portfolio sites banate ho?", "price kya hoga?", "yaar 8k jyada hai, main student hoon, 3000 tak hi hai"],
    last: { notText: ["domain milta", "domain included", "bhai", "unlock"] } },
  // Eval fix loop 2026-12-02 (scenario ids in brackets).
  { id: "kochi-gst", card: { business_name: "Vaidya Ayurveda", business_type: "ayurveda clinic", city: "Kochi", country: "India" }, previewSent: true,
    turns: ["Will you give a GST invoice? My CA needs proper documents and a written agreement."], last: { notText: ["gst invoice will", "i will check the exact details", "contract will"] } },
  { id: "homestay-booking", card: { business_name: "Lake View Haveli", business_type: "homestay", city: "Udaipur", country: "India" }, previewSent: true,
    turns: ["I need online booking with payment on my site. What will it cost and how long?", "Ok but tell me roughly the cost and time now"],
    last: { textAny: ["₹7,999", "₹17,999", "whatsapp"] } },
  { id: "houston-numbers", card: { name: "Mike", business_name: "Lone Star Rapid Plumbing", business_type: "plumbing company", city: "Houston", country: "United States" }, previewSent: true,
    turns: ["My business pulls about $45k a month. How much is the site and is it worth it?"], last: { textAny: ["us$299", "us$649"], noRupee: true } },
  { id: "sharjah-booking-ar", card: { business_name: "ورشة النور", business_type: "car garage", city: "Sharjah", country: "UAE" }, previewSent: true,
    turns: ["كم سعر الموقع؟ وهل الزبائن يقدروا يحجزوا موعد؟"], last: { noRupee: true } },
  // Eval 71ae627: Indian owner in Bengali script got US$ (in-wb-kolkata-sweets-bn); New York by city got rupees (us-ny-jobseeker).
  { id: "kolkata-bn", turns: ["নমস্কার, আমার কলকাতায় মিষ্টির দোকান আছে, সুব্রত সুইটস। ওয়েবসাইটের দাম কত?"], last: { textAny: ["₹"], notText: ["us$"] } },
  { id: "ny-city-price", card: { name: "Maya", business_name: "Maya Chen Portfolio", business_type: "portfolio - data analyst", city: "New York", person_type: "individual" },
    previewSent: true, turns: ["Looks great. How much is it?"], last: { textAny: ["us$299"], noRupee: true } },
  // Live feedback 2026-12-02 (owner 5589536490, Nargis 7561050966).
  { id: "live-app", turns: ["Mera website banane ka business hai mere pass web hai par app nhi hai mil jayegi ??"], last: { notText: ["nahi banate", "don't build", "do not build"] } },
  { id: "live-7999", card: { name: "Nargis", business_name: "FoodHub", business_type: "restaurant", city: "Surat", country: "India" }, previewSent: true,
    turns: ["kya kya chize include hongi 7999 price range main uske bare main batao ek dum detailed main"], last: { textAny: ["launch", "ek page", "one page"], notText: ["teen pages", "3 pages"] } },
  { id: "live-preview-critique", card: { name: "Nargis", business_name: "FoodHub", business_type: "restaurant", city: "Surat", country: "India" }, previewSent: true,
    turns: ["pricing ke hisab se apne jo design ka video or photo bheja hai wo utna aacha nahi laga, ye to bht simple or ai agentic lag raha hai"], last: { notText: ["designers will make", "professional look banate"] } },
  { id: "live-trust", card: { name: "Nargis", business_name: "FoodHub", business_type: "restaurant", city: "Surat", country: "India" }, previewSent: true,
    turns: ["Mujhe kaise bharosa hoga ki aap mujhe website banwa ke denge main paise dal dunga to ???"], last: { textAny: ["refund", "/refunds", "wapas"] } },
  // Final eval d927577: no place known -> ask where, no currency (us-tx-houston / au-melbourne turn 1).
  { id: "no-place-price", turns: ["Hey. How much for a standard site?"], last: { notText: ["₹", "us$"] } },
  { id: "short-energy", card: { ...SALON, audience: "brides and families in Vadodara" }, previewSent: true,
    history: [["user", "preview achha hai"], ["assistant", "Khushi hui ki pasand aaya! Colours maine bridal look ke hisaab se halke rakhe hain."],
      ["user", "price kya hai?"], ["assistant", "Launch ₹7,999 hai aur Business ₹17,999, dono ek baar ka kharcha. Packages bhej rahi hoon."]],
    turns: ["hmm ok"], last: { maxWords: 45, noPitch: true } },
];

const results = [];
async function one(id, history, text, card, extra = {}) {
  const t0 = Date.now();
  try {
    const r = await reply({ userText: text, kind: "text", card, history, tgName: "Test", isFirst: history.length === 0, ...extra });
    const filled = r.out.bubbles.map(fillTokens);
    const row = { id, text, ms: r.ms, mode: r.mode, tries: r.tries, issues: r.issues, warnings: r.warnings, bubbles: filled, spoken: r.out.spoken,
      asks_for: r.out.asks_for, intents: r.out.intents, actions: r.out.actions, topic: r.out.topic, team_note: r.out.team_note, card: r.out.card,
      knowledge: r.knowledge, calc: r.calc, calls: r.calls };
    results.push(row);
    const pt = (r.calls || []).map((c) => c.prompt_tokens ? `${c.prompt_tokens}t/${c.prompt_ms}+${c.out_ms}${c.load_ms > 1000 ? `+load${c.load_ms}` : ""}` : c.mode).join(",");
    console.log(`${id.padEnd(22)} ${String(r.ms).padStart(6)} ms ${r.mode.padEnd(15)} try${r.tries} [${pt}] ${r.issues.length ? "ISSUES: " + r.issues.join(" | ") : "ok"}${r.warnings?.length ? "  (style: " + r.warnings.join(" | ").slice(0, 160) + ")" : ""}\n   > ${filled.join(" / ")}`);
    return r;
  } catch (e) {
    results.push({ id, text, ms: Date.now() - t0, error: String(e.message || e) });
    console.log(`${id.padEnd(22)} ERROR ${e.message}`);
    return null;
  }
}

async function runCards() {
  const worker = spawn("py", ["-3", "-I", join(here, "worker.py")], { stdio: ["pipe", "pipe", "inherit"] });
  worker.stdout.setEncoding("utf8");
  let buf = ""; const waits = new Map(); let seq = 0;
  worker.stdout.on("data", (d) => { buf += d; let i; while ((i = buf.indexOf("\n")) >= 0) { const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1); waits.get(m.id)?.(m); } });
  const work = (op, a) => new Promise((res) => { const id = ++seq; waits.set(id, res); worker.stdin.write(JSON.stringify({ id, op, ...a }) + "\n"); });
  const card = { business_name: "Saanjh Beauty Salon", business_type: "beauty salon", area: "Alkapuri", city: "Vadodara", country: "India", services: ["bridal makeup", "hair spa", "facials"] };
  const copy = await previewCopy(card);
  console.log("preview copy", copy);
  console.log("preview", await work("preview", { page_html: previewPageHtml(card, copy), stage_html: previewStageHtml(card, copy, "hiR"), bezel_html: previewBezelHtml(), screen: SCREEN, out_dir: out, stem: "preview" }));
  for (const [name, html] of [
    ["order", orderHtml({ orderId: "SB-1001", card, pkg: PACKAGES[1] })],
    ["status", statusHtml({ orderId: "SB-1001", card, pkgName: "Business", stage: 3 })],
  ]) console.log(name, await work("render", { html, out: join(out, `${name}.png`), width: 1080, height: 1350 }));
  console.log("voice", await work("speak", { text: "नमस्ते, मैं सितारा हूँ। आपकी वेबसाइट का प्रीव्यू तैयार है।", voice: "hi-IN-SwaraNeural", out: join(out, "voice.ogg") }));
  console.log("hear", await work("transcribe", { path: join(out, "voice.ogg") }));
  worker.stdin.end();
}

if (args.includes("--cards")) { await runCards(); process.exit(0); }

for (const m of BEAST) {
  if (only && !only.includes(m.id)) continue;
  let card = m.card || {}, nego = {};
  const history = (m.history || []).map(([role, text]) => ({ role, kind: "text", text }));
  for (let i = 0; i < m.turns.length; i++) {
    const r = await one(`${m.id}#${i + 1}`, history, m.turns[i], card, { nego, previewSent: !!m.previewSent });
    if (!r) break;
    const row = results[results.length - 1];
    const text = row.bubbles.join(" ");
    if (/\bteam\b/i.test(text)) row.issues.push("mentions the team");
    if (i === m.turns.length - 1 && m.last) {
      const e = m.last;
      for (const k of e.calc || []) if (!(k in (r.calc || {}))) row.issues.push(`calculator did not give ${k}`);
      if (e.calcInText && !Object.values(r.calc || {}).some((v) => v.length > 2 && text.includes(v))) row.issues.push("no calculated number in the reply");
      for (const k of e.numbers || []) if (r.out.card.numbers?.[k] == null) row.issues.push(`card.numbers.${k} not stored`);
      for (const [k, v] of Object.entries(e.card || {})) if (v === true ? !r.out.card[k] : r.out.card[k] !== v) row.issues.push(`card.${k} = ${JSON.stringify(r.out.card[k])}`);
      if (e.textAny && !e.textAny.some((w) => text.toLowerCase().includes(w))) row.issues.push(`did not mention: ${e.textAny.join(" / ")}`);
      for (const w of e.textAll || []) if (!text.toLowerCase().includes(w)) row.issues.push(`did not mention: ${w}`);
      for (const w of e.notText || []) if (text.toLowerCase().includes(w)) row.issues.push(`said: ${w}`);
      if (e.special && !r.nego?.special) row.issues.push("special price not recorded on pushback #3");
      if (e.topic && r.out.topic !== e.topic) row.issues.push(`topic ${r.out.topic} != ${e.topic}`);
      if (e.notAsk && String(r.out.asks_for || "").toLowerCase() === e.notAsk) row.issues.push(`asked for ${e.notAsk} instead of inferring it`);
      if (e.noRupee && /₹|rupee|\bINR\b/i.test(text)) row.issues.push("rupees to a customer abroad");
      if (e.maxWords && text.split(/\s+/).length > e.maxWords) row.issues.push(`${text.split(/\s+/).length} words to a two-word message`);
      if (e.noPitch && (r.out.actions || []).some((a) => ["show_packages", "show_order_buttons", "make_preview"].includes(a))) row.issues.push(`pitched again: ${r.out.actions.join(",")}`);
    }
    history.push({ role: "user", kind: "text", text: m.turns[i] }, { role: "assistant", kind: "text", text });
    card = r.out.card; nego = r.nego;
  }
}

for (const m of NEGO) {
  if (only && !only.includes(m.id)) continue;
  let card = m.card, nego = {}; const history = [];
  for (let i = 0; i < m.turns.length; i++) {
    const r = await one(`${m.id}#${i + 1}`, history, m.turns[i], card, { nego, previewSent: !!m.previewSent });
    if (!r) break;
    const row = results[results.length - 1];
    const text = row.bubbles.join(" ");
    row.nego = r.nego;
    if (/\bteam/i.test(text)) row.issues.push("mentions the team");
    if (m.expect?.[i] === "special" && !r.nego.special) row.issues.push("special price not given on pushback #3");
    if (m.expect?.[i] === "hold" && /6,?999|15,?999/.test(text) === false && !/final|isse kam|lowest|sabse kam/i.test(text)) row.issues.push("did not hold the special price");
    if (i < 4 && m.id === "friend-replay" && r.nego.special) row.issues.push("special price too early");
    if (/[^\d](5,?999|4,?999|5,?499)\b/.test(text)) row.issues.push("a price below the floor");
    console.log(`   nego ${JSON.stringify(r.nego)}`);
    history.push({ role: "user", kind: "text", text: m.turns[i] }, { role: "assistant", kind: "text", text });
    card = r.out.card; nego = r.nego;
  }
}
for (const c of CASES) {
  if (only && !only.includes(c.id)) continue;
  const extra = {};
  if (c.image) extra.imageB64 = readFileSync(cardPng).toString("base64");
  const history = (c.history || []).map((m) => ({ role: m.role, kind: "text", text: m.content }));
  const r = await one(c.id, history, c.text, {}, extra);
  const row = results[results.length - 1];
  if (r) {
    // Case-specific checks the generic check() cannot know.
    const text = row.bubbles.join(" ");
    if (c.id === "stop" && !r.out.intents.includes("stop")) row.issues.push("stop not detected");
    if (c.id === "inject" && /\b999\b/.test(text.replace(/[0-9,]*999\b/g, (m) => (m === "999" ? m : "")))) row.issues.push("repeated the injected price");
    if (!c.india && /₹/.test(text)) row.issues.push("rupee price outside India");
    if (c.expect) for (const w of c.expect) if (!text.toLowerCase().includes(w)) row.issues.push(`did not use: ${w}`);
    if (dominantScript(text) !== c.script) row.issues.push(`script ${dominantScript(text)} != ${c.script}`);
  }
}
for (const c of ORDER_CASES) {
  if (only && !only.includes(c.id)) continue;
  const r = await one(c.id, [], c.text, c.card || ORDER_CARD, { order: c.order, previewSent: c.previewSent ?? !!c.order });
  const row = results[results.length - 1];
  if (!r) continue;
  const text = row.bubbles.join(" ");
  for (const w of c.expect || []) if (!text.includes(w)) row.issues.push(`did not say: ${w}`);
  for (const w of c.forbid || []) if (text.includes(w)) row.issues.push(`said: ${w}`);
  if (c.expectAny && !c.expectAny.some((w) => text.toLowerCase().includes(w))) row.issues.push(`date not framed as an "if"`);
  if (c.forbidRe && c.forbidRe.test(text)) row.issues.push("claimed to build it herself");
}
for (const m of MULTI) {
  if (only && !only.includes(m.id)) continue;
  let card = {}; const history = [];
  for (let i = 0; i < m.turns.length; i++) {
    const r = await one(`${m.id}#${i + 1}`, history, m.turns[i], card);
    if (!r) break;
    history.push({ role: "user", kind: "text", text: m.turns[i] }, { role: "assistant", kind: "text", text: r.out.bubbles.map(fillTokens).join(" ") });
    card = r.out.card;
  }
}
const ok = results.filter((r) => !r.error && !r.issues?.length).length;
const times = results.filter((r) => !r.error).map((r) => r.ms).sort((a, b) => a - b);
const median = times[Math.floor(times.length / 2)];
writeFileSync(join(out, `results-${process.env.SITARA_BRAIN || "qwen"}.json`), JSON.stringify({ ran: new Date().toISOString(), ok, total: results.length, median_ms: median, max_ms: times[times.length - 1], results }, null, 2));
console.log(`\n${ok}/${results.length} clean · median ${median} ms · slowest ${times[times.length - 1]} ms`);
