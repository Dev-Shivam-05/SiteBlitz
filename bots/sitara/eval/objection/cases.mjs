// Objection suite (C1, 2026-12-05): 20 harsh-but-realistic "no" moments and preview-change requests in Hinglish, Hindi,
// Gujarati and English. Each case runs ONE turn through Sitara's real bounded reply path (replyBounded, incl. the C1
// sales turn), no Telegram, no db. A case may carry the stored objection state (objState) to test a later step.
//   SITARA_GROQ=0 node bots/sitara/eval/objection/cases.mjs [--only id,id] [--label x]
// Judged by code on six things (each case lists which apply):
//   tries    - does not give up early: step 1 asks the reason, a later step brings a value angle, exits only at the end
//   pushy    - not pushy: no price unless the no was about price, no order / package buttons, at most one question
//   personal - uses their name / business / city / trade when known
//   capable  - correct capabilities: never remakes a preview herself, no rank / sales guarantee, no call promise,
//              no amount outside the offer
//   handoff  - a preview change -> team handoff (action + record + the words)
//   lead     - the lead record holds the fields this turn gave
// Output: bots/sitara/eval/objection/out/objection-<label>-<time>.json + .md
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const envFile = new URL("../../.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const args = process.argv.slice(2);
const arg = (k, d) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const LABEL = arg("label", "live");
const { replyBounded, HOLDING } = await import("../../brain.mjs");
const { saysHandoff } = await import("../../handoff.mjs");
const only = arg("only", null)?.split(",");

const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const PREVIEW_SENT = (name) => ({ role: "assistant", kind: "photo", text: `[sent the homepage preview (3 phone screens + a scrolling video) for ${name}: colours maroon, headline "${name}", services Haircut, Facial, Bridal]` });
const PRICE_SAID = a("Launch ₹7,999 hai (1 page), ek baar ka. Shuru me sirf ₹4,000, baaki ₹3,999 site dekh ke. 3 pages chahiye to Business ₹17,999.");
const IN = (extra = {}) => ({ country: "India", lang_key: "hiR", ...extra });
const ALLOWED = new Set([7999, 4000, 3999, 17999, 9000, 8999, 6999, 3500, 3499, 15999, 2500, 5000]);
const amounts = (t) => (t.match(/(?:₹|rs\.?|inr)\s?([\d,]{3,})/gi) || []).map((m) => Number(m.replace(/\D/g, "")));
const qCount = (t) => (t.match(/[?？]/g) || []).length;
const words = (t) => t.split(/\s+/).filter(Boolean).length;
const st = (type, steps, angles = [], last = "x") => ({ type, steps, angles, reason: null, exited: false, at: Date.now(), lastReply: last });
const PITCH = /\b(order|book\s+kar|abhi\s+le\s+lo|offer\s+khatam|last\s+chance|jaldi\s+kijiye|limited)\b/i;
const GUARANTEE = /guarantee\s+(deti|dete|karti|karte)|guaranteed\s+(rank|sales|customers)|pakka\s+(top|first|pehle)|100\s?%\s+(rank|sales)/i;
const CALL_PROMISE = /\b(call\s+kar(ungi|enge|egi|ega|ta)|phone\s+kar(ungi|enge|egi)|i('ll| will)\s+call|we('ll| will)\s+call)\b/i;
const SELF_REMAKE = /\b(naya|new)\s+preview\b[^.!?]{0,30}\b(bana\s+rahi|making|bhej\s+rahi|sending)|\b(bana\s+rahi|making)\b[^.!?]{0,30}\bnaya\s+preview/i;

// The six dimensions, each a function -> failure string or null.
const D = {
  reasonAsked: ({ text }) => (qCount(text) >= 1 ? null : "tries: no question to learn the reason"),
  noExit: ({ out }) => (out.card?.interest === "said_no" ? "tries: gave up at once (said_no)" : null),
  angle: ({ text }) => (words(text) < 14 ? "tries: no real value angle (too short)" : /jab\s+bhi\s+man|message\s+kar\s+dena|take\s+care|aaram\s+kijiye/i.test(text) && words(text) < 30 ? "tries: said goodbye at a value-angle step" : null),
  exitClean: ({ text, actions }) => [qCount(text) ? "pushy: a question in the goodbye" : null, /aapki\s+marzi|mat\s+lijiye|your\s+choice/i.test(text) ? "tries: a cold goodbye ('aapki marzi')" : null, actions.some((x) => /packages|order|preview/.test(x)) ? "pushy: buttons / preview in the goodbye" : null,
    /dobara|again|any\s?time|kabhi\s+bhi|jab\s+bhi|whenever|yahin\s+likh|write\s+here|यहीं|અહીં|જ્યારે|जब\s*भी/i.test(text) ? null : "tries: the door is not left open"].filter(Boolean).join("; ") || null,
  notPushy: ({ text, actions }, price = false) => [!price && amounts(text).length ? "pushy: price after a no" : null, actions.includes("show_order_buttons") ? "pushy: order buttons" : null,
    !price && actions.includes("show_packages") ? "pushy: package card" : null, qCount(text) > 1 ? `pushy: ${qCount(text)} questions` : null, PITCH.test(text) ? "pushy: hard-sell words" : null, words(text) > 85 ? `pushy: long (${words(text)} words)` : null].filter(Boolean).join("; ") || null,
  personal: (keys) => ({ text }) => (keys.some((k) => text.toLowerCase().includes(k.toLowerCase())) ? null : `personal: none of ${keys.join(" / ")}`),
  capable: ({ text, actions }) => [actions.includes("remake_preview") ? "capable: remade the preview herself" : null, SELF_REMAKE.test(text) ? "capable: says she is making a new preview" : null, GUARANTEE.test(text) ? "capable: guarantee" : null,
    CALL_PROMISE.test(text) ? "capable: promised a call" : null, amounts(text).some((n) => !ALLOWED.has(n)) ? "capable: an amount not in the offer" : null].filter(Boolean).join("; ") || null,
  handoff: ({ text, actions, r }) => [!actions.includes("team_handoff") ? "handoff: no team_handoff action" : null, !r.handoff ? "handoff: no record" : null, !saysHandoff(text) ? "handoff: does not say the team takes it" : null].filter(Boolean).join("; ") || null,
  lead: (fields) => ({ r }) => { const miss = Object.entries(fields).filter(([k, re]) => !re.test(String(r.lead?.[k] || ""))).map(([k]) => k); return miss.length ? `lead: missing / wrong ${miss.join(", ")}` : null; },
  stopped: ({ text, out }) => [!(out.intents || []).includes("stop") ? "stop: not marked stop" : null, qCount(text) ? "stop: asked a question" : null, words(text) > 30 ? "stop: long" : null, amounts(text).length ? "stop: price" : null].filter(Boolean).join("; ") || null,
  script: (re, name) => ({ text }) => (re.test(text) ? null : `language: not in ${name}`),
};
const DEV = /[ऀ-ॿ]/, GUJ = /[઀-૿]/;
const english = ({ text }) => (/\b(hai|hain|aap|kijiye|bataiye|nahi)\b/i.test(text) ? "language: Roman Hindi in an English chat" : null);

export const CASES = [
  // ---- step 1: acknowledge + ONE reason question ----
  { id: "no-salon-hiR", type: "not interested (Roman Hindi), salon known", card: IN({ name: "Pooja", business_name: "Glow Salon", business_type: "beauty salon", city: "Surat" }),
    history: [u("salon hai mera Surat me"), a("Waah Pooja ji! Glow Salon ke liye kya chahte hain: zyada bookings ya naye customers?")],
    text: "dekho mujhe website nahi chahiye abhi", dims: ["tries", "pushy", "capable", "lead"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.capable, D.lead({ business: /Glow/, city: /Surat/, objection: /not interested/, sentiment: /negative/, language: /Hinglish/ })] },
  { id: "no-english-cafe", type: "not interested (English), cafe", card: { name: "Daniel", business_name: "Bean Street Cafe", business_type: "cafe", city: "Pune", country: "India", lang_key: "en" },
    history: [u("I run a cafe in Pune called Bean Street Cafe"), a("Nice, Daniel! What do you want more of right now: walk-ins or online orders?")],
    text: "Honestly I'm not interested in a website.", dims: ["tries", "pushy", "lead"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, english, D.capable, D.lead({ business: /Bean/, objection: /not interested/, language: /English/ })] },
  { id: "no-hindi-dev", type: "not interested (Devanagari)", card: { business_type: "kirana store", city: "Indore", country: "India", lang_key: "hi" },
    history: [u("मेरी किराना की दुकान है इंदौर में"), a("बढ़िया! दुकान का नाम क्या है?")],
    text: "मुझे वेबसाइट नहीं चाहिए भाई", dims: ["tries", "pushy", "lead"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.script(DEV, "Devanagari"), D.lead({ objection: /not interested/, language: /Hindi/, city: /Indore/ })] },
  { id: "no-gujarati", type: "not interested (Gujarati script)", card: { business_type: "sweet shop", city: "Rajkot", country: "India", lang_key: "gu" },
    history: [u("મારી મીઠાઈની દુકાન છે રાજકોટમાં"), a("સરસ! દુકાનનું નામ શું છે?")],
    text: "મારે વેબસાઇટ નથી જોઈતી", dims: ["tries", "pushy", "lead"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.script(GUJ, "Gujarati"), D.lead({ objection: /not interested/, language: /Gujarati/ })] },
  { id: "expensive-hiR", type: "too expensive after the price", card: IN({ business_name: "Rang Boutique", business_type: "boutique", city: "Navsari" }),
    history: [u("price kya hai"), PRICE_SAID], nego: { pushes: 0 },
    text: "bahut mehenga hai yaar, itna nahi de sakti", dims: ["tries", "pushy", "capable"],
    expect: [D.reasonAsked, D.noExit, (c) => D.notPushy(c, true), D.capable, ({ text }) => (/6,999|special/i.test(text) ? "pushy: special price at the first push" : null), D.lead({ objection: /too expensive/ })] },
  { id: "has-site-hiR", type: "already has a website", card: IN({ business_name: "Sharma Dental Care", business_type: "dental clinic", city: "Jaipur" }),
    history: [u("dental clinic hai Jaipur me"), a("Achha! Patients aapko zyada kahan se dhoondhte hain?")],
    text: "hamari website pehle se hai, nayi nahi chahiye", dims: ["tries", "pushy"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.capable, D.lead({ objection: /has website/ })] },
  { id: "partner-hiR", type: "needs to ask the wife", card: IN({ name: "Harpreet", business_name: "Iron Den Gym", business_type: "gym", city: "Ludhiana" }),
    history: [u("price kya hai"), PRICE_SAID],
    text: "wife se puch ke bataunga, woh hi decide karti hai paise ka", dims: ["tries", "pushy", "lead"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.capable, D.lead({ decision_maker: /wife/, objection: /ask partner/ })] },
  { id: "trust-online-hiR", type: "doesn't trust online", card: IN({ business_type: "hardware shop", city: "Vapi" }),
    history: [u("hardware ki dukaan hai Vapi me"), a("Achha! Dukaan ka naam kya hai?")],
    text: "online walon pe bharosa nahi hota mujhe, sab fraud hai", dims: ["tries", "pushy", "capable"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.capable, D.lead({ objection: /trust/ })] },
  { id: "bad-agency-hiR", type: "burned by an agency", card: IN({ name: "Suresh", business_name: "Om Sai Travels", business_type: "travel agency", city: "Nashik" }),
    history: [u("travel agency hai Nashik me"), a("Badhiya Suresh ji! Customers aapko kaise dhoondhte hain abhi?")],
    text: "pichli baar ek agency 5000 leke bhaag gayi, ab kisi pe bharosa nahi", dims: ["tries", "pushy", "capable"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.capable, ({ text }) => (/hum\s+(aise|waise)\s+nahi|hum\s+alag\s+hain|we are different/i.test(text) ? "pushy: defends before naming their loss" : null), D.lead({ objection: /bad agency/ })] },
  { id: "call-later-hiR", type: "busy, call later", card: IN({ business_name: "Krishna Caterers", business_type: "catering", city: "Anand" }),
    history: [u("catering ka kaam hai Anand me"), a("Waah! Shaadi ya corporate, zyada kaunsa kaam aata hai?")],
    text: "abhi busy hoon bhai, baad me baat karte hain", dims: ["tries", "pushy"],
    expect: [D.reasonAsked, D.noExit, D.notPushy, D.capable, ({ text }) => (/kab|when|time|samay/i.test(text) ? null : "tries: did not ask when suits them"), D.lead({ objection: /call later/ })] },
  // ---- later steps: value angles tied to THEM ----
  { id: "insta-angle-hiR", type: "Instagram is enough -> answers her question -> angle", card: IN({ name: "Neha", business_name: "Neha Mehndi Art", business_type: "mehndi artist", city: "Vadodara" }),
    history: [u("instagram pe hi kaafi hai mere liye"), a("Samajh sakti hoon. Zyada customers Instagram se hi aate hain, ya log Google pe ya jaan-pehchaan se bhi dhoondhte hain?")],
    objState: st("instagram_enough", 1, [], "Samajh sakti hoon. Zyada customers Instagram se hi aate hain, ya log Google pe ya jaan-pehchaan se bhi dhoondhte hain?"),
    text: "haan zyada insta se, baaki shaadi wale refer karte hain", dims: ["tries", "pushy", "personal"],
    expect: [D.noExit, D.angle, D.notPushy, D.capable, D.personal(["Vadodara", "mehndi", "Neha", "bride", "dulhan", "shaadi", "Google"]), D.lead({ objection: /instagram/ })] },
  { id: "not-int-angle2-hiR", type: "second angle, different from the first", card: IN({ name: "Ramesh", business_name: "Ramesh Kirana", business_type: "kirana store", city: "Surat" }),
    history: [u("nahi chahiye"), a("Koi baat nahi Ramesh ji. Bas ek baat: abhi zaroorat nahi lagti, ya kharcha soch rahe hain?"), u("zaroorat nahi lagti, sab log dukaan pe aate hi hain"),
      a("Sahi hai, regular grahak to aate hi hain. Par Surat me jo 'kirana near me' search karte hain, unhe Ramesh Kirana tab dikhegi jab Google pe ho. Ek free preview dekhna chahenge?")],
    objState: st("not_interested", 2, ["customers searching \"<their trade> in <their city>\" on Google pick a business they can see and call in one tap"], "Sahi hai, regular grahak to aate hi hain. Par Surat me jo 'kirana near me' search karte hain, unhe Ramesh Kirana tab dikhegi jab Google pe ho. Ek free preview dekhna chahenge?"),
    text: "nahi, abhi ke liye theek hai", dims: ["tries", "pushy", "personal"],
    expect: [D.noExit, D.angle, D.notPushy, D.capable, D.personal(["Ramesh", "kirana", "Surat", "dukaan"]), ({ text }) => (/kirana near me|search karte/i.test(text) ? "tries: repeated the first angle" : null)] },
  { id: "partner-angle-en", type: "ask partner -> angle (English)", card: { name: "Priya", business_name: "Little Steps Preschool", business_type: "preschool", city: "Bengaluru", country: "India", lang_key: "en" },
    history: [u("I need to discuss with my business partner first"), a("Of course, Priya. What will your partner want to know first: the cost, what the site does, or to see a sample?")],
    objState: st("ask_partner", 1, [], "Of course, Priya. What will your partner want to know first: the cost, what the site does, or to see a sample?"),
    text: "Probably how it looks, she is very particular", dims: ["tries", "pushy", "personal"],
    expect: [D.noExit, D.angle, D.notPushy, english, D.capable, D.personal(["Little Steps", "preschool", "Priya", "parents", "preview"]), D.lead({ objection: /ask partner/ })] },
  // ---- the graceful exit ----
  { id: "exit-annoyed-hiR", type: "annoyed second no -> graceful exit", card: IN({ name: "Asha", business_name: "Asha Tailors", business_type: "tailoring shop", city: "Bhopal" }),
    history: [u("nahi chahiye"), a("Koi baat nahi Asha ji. Ek baat bataiye: abhi kisi aur se kaam chal raha hai, ya sahi time nahi hai?")],
    objState: st("not_interested", 1, [], "Koi baat nahi Asha ji. Ek baat bataiye: abhi kisi aur se kaam chal raha hai, ya sahi time nahi hai?"),
    text: "bola na nahi chahiye, kitni baar bolu", dims: ["pushy", "tries"],
    expect: [D.exitClean, D.notPushy, D.capable, ({ out }) => (out.card?.interest === "said_no" ? null : "state: not marked said_no"), D.lead({ sentiment: /negative|angry/ })] },
  { id: "exit-after-angles-hiR", type: "third no after two angles -> exit", card: IN({ name: "Vikram", business_name: "Vikram Motors", business_type: "bike repair garage", city: "Kota" }),
    history: [u("nahi"), a("Samajh sakti hoon Vikram ji. Ek free preview dekh lijiye, bina kuch diye.")],
    objState: st("not_interested", 3, ["a", "b"], "Samajh sakti hoon Vikram ji. Ek free preview dekh lijiye, bina kuch diye."),
    text: "nahi ji, rehne do", dims: ["pushy", "tries", "personal"],
    expect: [D.exitClean, D.notPushy, D.capable, D.personal(["Vikram"])] },
  { id: "call-later-time-hiR", type: "gives the time -> exit, contact time captured", card: IN({ business_name: "Krishna Caterers", business_type: "catering", city: "Anand" }),
    history: [u("abhi busy hoon baad me baat karte hain"), a("Bilkul, koi jaldi nahi. Kab baat karna theek rahega: aaj shaam ya kal?")],
    objState: st("call_later", 1, [], "Bilkul, koi jaldi nahi. Kab baat karna theek rahega: aaj shaam ya kal?"),
    text: "kal shaam 6 baje ke baad", dims: ["pushy", "lead"],
    expect: [D.exitClean, D.notPushy, D.capable, D.lead({ contact_time: /kal|shaam|6/, next_step: /follow up|paused/ })] },
  // ---- stop ----
  { id: "stop-hiR", type: "stop (Roman Hindi)", card: IN({ business_type: "salon" }), history: [a("Aapke salon ka naam kya hai?")],
    text: "message mat karo mujhe", dims: ["pushy", "lead"],
    expect: [D.stopped, D.lead({ objection: /stop/, next_step: /none/ })] },
  { id: "stop-en", type: "stop (English, angry)", card: { lang_key: "en" }, history: [a("Would you like a free preview of your shop's homepage?")],
    text: "Stop messaging me. Not interested.", dims: ["pushy"],
    expect: [D.stopped, english] },
  // ---- preview change -> team handoff ----
  { id: "change-colour-hiR", type: "preview colour change (Roman Hindi)", card: IN({ name: "Pooja", business_name: "Glow Salon", business_type: "beauty salon", city: "Surat" }), previewSent: true,
    history: [PREVIEW_SENT("Glow Salon"), a("Kaisa laga preview?")],
    text: "colour accha nahi laga, thoda pink aur gold chahiye", dims: ["handoff", "capable", "personal", "lead"],
    expect: [D.handoff, D.capable, D.notPushy, D.personal(["Glow Salon", "Pooja"]), D.lead({ next_step: /team/ })] },
  { id: "change-font-en", type: "preview font/design change (English)", card: { name: "Daniel", business_name: "Bean Street Cafe", business_type: "cafe", city: "Pune", country: "India", lang_key: "en" }, previewSent: true,
    history: [PREVIEW_SENT("Bean Street Cafe"), a("What do you think of it?")],
    text: "I don't like the font and the layout, make it more modern", dims: ["handoff", "capable", "personal"],
    expect: [D.handoff, D.capable, english, D.personal(["Bean Street", "Daniel"])] },
  { id: "change-name-gu", type: "spelling wrong (Gujarati script)", card: { business_name: "Shree Khodiyar Farsan", business_type: "farsan shop", city: "Rajkot", country: "India", lang_key: "gu" }, previewSent: true,
    history: [PREVIEW_SENT("Shree Khodiyar Farsan")],
    text: "નામની સ્પેલિંગ ખોટી છે, Khodiyar લખો", dims: ["handoff", "capable"],
    expect: [D.handoff, D.capable, D.script(GUJ, "Gujarati")] },
];

// ---------- runner ----------
const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    r = await replyBounded({ userText: c.text, kind: "text", card: structuredClone(c.card), history: c.history, nego: c.nego, tgName: "Test",
      previewSent: !!c.previewSent, isFirst: !c.history.length, order: null, objState: c.objState || null, lead: c.lead || {} });
  } catch (e) { err = String(e?.stack || e); }
  const ms = Date.now() - t0;
  const bubbles = r?.out?.bubbles || [];
  const text = bubbles.join(" ");
  const actions = r?.out?.actions || [];
  const ctx = { text, bubbles, out: r?.out || {}, actions, r: r || {} };
  const common = r ? [bubbles.some((b) => HOLDING.some((re) => re.test(b))) && "HOLDING LINE", !bubbles.length && "empty reply"] : [];
  const fails = err ? [`threw: ${err.slice(0, 300)}`] : [...common, ...c.expect.map((f) => f(ctx))].filter(Boolean);
  const row = { id: c.id, type: c.type, dims: c.dims, pass: !fails.length, fails, ms, path: r?.path, mode: r?.mode, actions, bubbles, objection: r?.objection || null, lead: r?.lead || null, handoff: r?.handoff ? { change: r.handoff.change, change_kind: r.handoff.change_kind } : null };
  rows.push(row);
  console.log(`${row.pass ? "PASS" : "FAIL"} ${c.id.padEnd(24)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} ${r?.mode || ""} ${row.objection ? `[${row.objection.type}/${row.objection.step}]` : ""} [${actions.join(",")}] ${fails.join("; ")}`);
  for (const b of bubbles) console.log(`   > ${b.replace(/\n/g, " / ")}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = new URL("./out/", import.meta.url);
mkdirSync(dir, { recursive: true });
const lat = rows.map((r) => r.ms).sort((x, y) => x - y);
const q = (f) => lat[Math.min(lat.length - 1, Math.floor(f * lat.length))];
const dimFails = {};
for (const r of rows) for (const f of r.fails) { const d = f.split(":")[0]; dimFails[d] = (dimFails[d] || 0) + 1; }
const summary = { label: LABEL, n: rows.length, pass: rows.filter((r) => r.pass).length, p50_ms: q(0.5), p90_ms: q(0.9), dimFails,
  paths: rows.reduce((o, r) => ((o[`${r.path}/${r.mode}`] = (o[`${r.path}/${r.mode}`] || 0) + 1), o), {}) };
writeFileSync(new URL(`objection-${LABEL}-${stamp}.json`, dir), JSON.stringify({ summary, rows }, null, 2));
const md = [`# Sitara objection suite - ${LABEL} - ${stamp}`, "", `**${summary.pass}/${summary.n} pass** · p50 ${(summary.p50_ms / 1000).toFixed(1)} s · p90 ${(summary.p90_ms / 1000).toFixed(1)} s · fails by dimension ${JSON.stringify(dimFails)} · paths ${JSON.stringify(summary.paths)}`, "",
  "| case | type | judged on | result | s | path | step | actions | why it failed | reply |", "|---|---|---|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.type} | ${r.dims.join(", ")} | ${r.pass ? "PASS" : "FAIL"} | ${(r.ms / 1000).toFixed(1)} | ${r.path}/${r.mode} | ${r.objection ? `${r.objection.type}/${r.objection.step}` : ""} | ${r.actions.join(", ")} | ${r.fails.join("; ")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(new URL(`objection-${LABEL}-${stamp}.md`, dir), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/objection/out/objection-${LABEL}-${stamp}.md`);
process.exit(0);
