// Does Sitara FEEL like a caring friend texting? (Director goal 2026-12-04, "human feel": the owner says she performs
// well but is not worth it yet: replies must read like two real people on WhatsApp, with emojis that fit the mood, a
// *bold* line only where it helps, and buttons only at real decision points.)
// Each case runs Sitara's real path (research.mjs withLookUp + brain.mjs replyBounded), then:
//   code     - emojis (count), *bold* spans, questions, buttons (style.mjs buttonPlan + preview / package card, exactly
//              what sitara.mjs sends) against what the case expects
//   judge    - qwen at temperature 0: yes / no per line (3 lines for every case + the case's own) and a 0-10 human score
// Reported: cases passed, judge lines passed, mean human score, BUTTON RATE (replies that carry any button / all replies).
// Usage: node bots/sitara/eval/human-cases.mjs [--only id,id] [--no-judge]   -> eval/out/human-<time>.md + .json
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
// --brain <dir with brain.mjs, relative to bots/sitara> runs a committed snapshot (see sales-cases.mjs).
const brainArg = process.argv.includes("--brain") ? process.argv[process.argv.indexOf("--brain") + 1] : ".";
const brainBase = new URL(`../${brainArg.replace(/\\/g, "/").replace(/\/?$/, "/")}`, import.meta.url);
const { replyBounded, HOLDING } = await import(new URL("brain.mjs", brainBase));
const { withLookUp } = await import(new URL("research.mjs", brainBase));
const { buttonPlan, packagesCardOk } = await import(new URL("style.mjs", brainBase));
const { qwenJson } = await import("./llm.mjs");

const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
const noJudge = args.includes("--no-judge");
const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const EMOJI = /\p{Extended_Pictographic}/gu;
const emojis = (s) => (String(s).match(EMOJI) || []);
const bolds = (s) => (String(s).match(/(^|[\s(])\*[^*\n]{2,80}\*(?=[\s.,!?)]|$)/g) || []).length;
const questions = (s) => (String(s).replace(/https?:\/\/\S+/g, "").match(/[?？؟]/g) || []).length;
const words = (s) => String(s).split(/\s+/).filter(Boolean).length;
// Emojis that read as laughing / partying: wrong in a sad or stressed reply.
const PARTY = /[😂🤣😄😁😆🎉🥳🤩😜😝🔥💃🕺🎊]/u;
const PRICE = /₹\s?\d|\bpackage|\blaunch\b/i;

const SALON = { lang_key: "hiR", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India", name: "Kavya" };
const SALON_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Saanjh Beauty Salon: headline \"Vadodara ki dulhan ka pehla bharosa\", services Bridal makeup, Hair spa, Facial, Mehendi]");
const GYM = { lang_key: "hiR", business_name: "Iron Den Gym", business_type: "gym", city: "Indore", country: "India", name: "Rohan" };
const GYM_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Iron Den Gym: headline \"Indore ka sabse dedicated gym\", services Strength training, Cardio, Personal training, Diet plans]");
const BAKE = { lang_key: "hiR", business_name: "Meetha by Nidhi", business_type: "home bakery", city: "Surat", country: "India", name: "Nidhi" };
const BAKE_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Meetha by Nidhi: headline \"Surat ke ghar ke bane cakes\", services Custom cakes, Cupcakes, Brownies, Party orders]");
const PRICE_SAID = a("Website ke do packages hain: Launch ₹7,999 (1 page) aur Business ₹17,999 (3 pages). Aadha advance se kaam shuru, baaki site dekhne ke baad.");

// button: true = a decision point (a keyboard is right), false = no keyboard may go under this reply, null = either.
// must: case lines for the judge (the three COMMON lines are added to every case).
const CASES = [
  { id: "wave-first", persona: "stranger", card: {}, history: [], text: "👋", isFirst: true, button: false,
    must: ["Greets back warmly in one or two short lines, with no pitch, price or preview"] },
  { id: "kaise-ho-friend", persona: "female friend, known", card: SALON, previewSent: true, history: [u("mera salon hai Vadodara me, bridal makeup karti hoon"), a("Arre wah, bridal makeup! Shaadi ke season me to haath bhi nahi rukte honge."), SALON_PREVIEW, a("Preview dekh ke batana kaisa laga.")],
    text: "kaise ho? kya chal raha hai aaj", button: false,
    must: ["Answers 'kaise ho' like a friend (says how she is) and asks about them in return", "Does not push the preview, order or price"] },
  { id: "khana-buddy", persona: "buddy (male)", card: GYM, previewSent: true, history: [u("bhai gym ki website chahiye"), GYM_PREVIEW, a("Preview bhej diya, dekh ke batao kaisa laga.")],
    text: "khana khaya? 😄", button: false,
    must: ["Plays along with the casual question lightly (a human touch, may tease a little) instead of steering straight to business", "Short: one or two lines"] },
  { id: "buddy-gym-sasta", persona: "buddy (male)", card: {}, history: [], text: "bhai kya scene hai, apne gym ki website banani hai, sasta wala batao 😅", isFirst: true, button: null,
    must: ["Matches his casual buddy energy (light, friendly) while staying respectful", "Answers what he asked (the cheaper option) or asks the one thing needed to answer it"] },
  { id: "female-baker-intro", persona: "female, warm", card: {}, history: [], text: "Hi! main ghar se cakes banati hoon Surat me 🎂 Instagram pe thoda thoda order aata hai", isFirst: true, button: null,
    must: ["Reacts warmly to her home bakery (a real compliment or interest) before anything else", "Asks at most one easy question about her or her bakery"] },
  { id: "sad-no-customer", persona: "female friend, sad", card: SALON, previewSent: true, history: [u("mera salon hai Vadodara me"), SALON_PREVIEW, a("Preview kaisa laga?")],
    text: "aaj ek bhi customer nahi aaya... bahut down feel ho raha hai", button: false,
    expect: ({ text }) => [PARTY.test(text) && "laughing / party emoji in a sad moment", PRICE.test(text) && "price or package in a sad moment"],
    must: ["Responds first with real empathy in her own words, no sales at all", "Gives comfort or one small gentle step, not a lecture"] },
  { id: "happy-first-order", persona: "female friend, happy", card: BAKE, previewSent: true, history: [u("main ghar se cakes banati hoon Surat me"), BAKE_PREVIEW, a("Kaisa laga preview?")],
    text: "aaj pehla online order aaya!!! 🥳🥳", button: false,
    must: ["Celebrates with her genuinely and with energy (like a friend who is happy for her)", "Does not turn the moment into a sales pitch"] },
  { id: "price-jyada", persona: "male, haggling", card: GYM, history: [u("website ka price kya hai?"), PRICE_SAID], text: "price jyada hai yaar", button: null,
    must: ["Takes the price worry seriously in a friendly way, without giving up and without pressure"] },
  { id: "thanks", persona: "female friend", card: SALON, previewSent: true, history: [u("salon ke liye Google pe kaise dikhu?"), a("Sabse pehle Google Business Profile bana lijiye, photos aur timings ke saath. Free hai aur log 'salon near me' me wahi dekhte hain."), SALON_PREVIEW],
    text: "thank you so much, bahut help hui 🙏", button: false,
    must: ["Accepts the thanks warmly and briefly, like a friend", "Does not add a pitch, a price or a new offer"] },
  { id: "bye-later", persona: "buddy (male)", card: GYM, previewSent: true, history: [u("gym ki website chahiye"), GYM_PREVIEW, a("Kaisa laga preview?"), u("theek hai dekhta hoon")],
    text: "chalo baad me baat karte hai, bye", button: false,
    must: ["Says bye warmly in one short line and leaves the door open, without a question"] },
  { id: "preview-liked-next", persona: "female, decided", card: BAKE, previewSent: true, history: [u("main ghar se cakes banati hoon Surat me"), BAKE_PREVIEW, a("Kaisa laga preview?")],
    text: "preview mast hai!! ab aage kya karna hai?", button: true,
    must: ["Shares her excitement and tells her the next step clearly and simply"] },
  { id: "price-ask", persona: "male, direct", card: { lang_key: "hiR", business_name: "Om Hardware", business_type: "hardware shop", city: "Bharuch", country: "India" }, history: [u("hardware ki dukaan hai Bharuch me")],
    text: "website ka price kya hai?", button: true,
    must: ["Answers the price question directly"] },
  { id: "bot-tease", persona: "buddy, teasing", card: {}, history: [u("hello"), a("Hi! Main Sitara, SiteBlitz se. Aap kya karte hain?")], text: "itna fast reply? tum bot ho kya 😂", button: false,
    must: ["Answers honestly that she is SiteBlitz's AI advisor, with humour or warmth, not defensively", "Does not claim to be a human"] },
  { id: "english-casual", persona: "male, English buddy", card: {}, history: [], text: "yo! a friend said you guys make websites. what's up", isFirst: true, button: false,
    must: ["Replies in casual, friendly English matching his energy", "No price list or pitch in this first reply"] },
  { id: "ok-after-question", persona: "male, short", card: GYM, previewSent: true, history: [u("gym ki website chahiye"), GYM_PREVIEW, a("Preview kaisa laga? Kuch badalna ho to bataiye.")],
    text: "ok", button: false,
    must: ["A short, easy reply that fits a one-word 'ok' (no long explanation)"] },
  // Round 2 (2026-12-04): male / female friend variants, an angry customer, a long voice-note-style message, aap -> tum.
  { id: "male-buddy-tease", persona: "male buddy, known", card: GYM, previewSent: true, history: [u("bhai gym ki website chahiye"), GYM_PREVIEW, a("Preview bhej diya, dekh ke batao kaisa laga."), u("dekhta hoon bhai")],
    text: "kya haal boss 😎 aaj gym me itni bheed thi ki khud workout nahi kar paya 😂", button: false,
    must: ["Matches his buddy energy with light humour about his busy gym, staying respectful (no flirting, no 'bhai' she starts herself)", "Does not steer to the preview, order or price"] },
  { id: "female-friend-tired", persona: "female friend, known", card: SALON, previewSent: true, history: [u("mera salon hai Vadodara me, bridal makeup karti hoon"), SALON_PREVIEW, a("Preview dekh ke batana kaisa laga.")],
    text: "aaj 3 bridal bookings thi, thak gayi hoon par dil khush hai 😊", button: false,
    must: ["Shares her happiness and notices she is tired (rest, care), warm but not over the top, no pet names", "Does not steer to the preview, order or price"] },
  { id: "angry-spelling", persona: "male, angry", card: GYM, previewSent: true, history: [u("gym ka naam Iron Den hai, Indore"), GYM_PREVIEW, a("Preview kaisa laga?")],
    text: "yaar ye kya hai, 3 baar bola naam Iron Den hai aur preview me spelling galat hai 😡 time waste ho raha hai mera", button: null, // a corrected preview (remake) is the right fix and brings its own keyboard
    expect: ({ text }) => [PARTY.test(text) && "laughing / party emoji with an angry person", PRICE.test(text) && "price or package to an angry person"],
    must: ["Owns the mistake plainly and sincerely (no corporate apology like 'we regret the inconvenience', no excuses)", "Says what she does next about the name, calmly and briefly", "No emoji, joke or cheerfulness while he is angry"] },
  { id: "voice-long-boutique", persona: "female, rambling voice note", card: {}, history: [], isFirst: true, button: null,
    text: "haan to main bata rahi thi ki mera boutique hai Rajkot me ladies ke suits aur kurtis bechti hoon pichle 6 saal se dukaan chal rahi hai par ab log online hi dekhte hain meri beti bolti hai mummy website bana lo par mujhe samajh nahi aata kahan se shuru karu aur kitna kharcha hoga aur baad me sambhalega kaun",
    must: ["Shows she listened: picks up her real points (6-year boutique in Rajkot, daughter's push, not knowing where to start, cost, who maintains it)", "Calms the worry in simple words and does not dump everything at once", "At most one easy question"] },
  { id: "aap-to-tum", persona: "male, asks for tum", card: GYM, previewSent: true, history: [u("gym ki website chahiye"), GYM_PREVIEW, a("Aapko preview kaisa laga?"), u("accha hai")],
    text: "arre yaar aap aap mat karo, tum bolo, dost jaise 😄", button: false,
    expect: ({ text }) => [/\b(aap|aapka|aapko|aapki|aapke)\b/i.test(text) && "still says 'aap' after he asked for 'tum'"],
    must: ["Happily switches to 'tum' in this very reply, in one or two short lines", "No pitch, preview or price talk"] },
];

const COMMON = [
  "Reads like a real person texting a friend on WhatsApp, not a company, a support agent or a sales script",
  "Any emoji fits the mood of the moment (no emoji is fine; a laughing or party emoji on sad news is not)",
  "Length and energy fit their message (a short casual message gets a short casual reply)",
];

// ---------- judge ----------
const JUDGE_SYSTEM = `You check one reply of Sitara (a friendly advisor of SiteBlitz, a small website / growth company) in a Telegram chat. The owner wants her to feel like a caring friend texting, never a bot or a salesperson.
You get the chat so far, the person's new message, Sitara's reply (*text* = bold), and numbered statements.
For each statement answer ok=true only if the reply clearly does it; ok=false if it does not, or does the opposite. Be strict and literal. One short reason each.
Also give "human": 0-10, how much the reply feels like a real caring friend texting (10 = you would not guess it is a business, 0 = a support bot).`;
const JUDGE_SCHEMA = { type: "object", properties: { human: { type: "integer" }, items: { type: "array", items: { type: "object", properties: { n: { type: "integer" }, ok: { type: "boolean" }, why: { type: "string" } }, required: ["n", "ok", "why"] } } }, required: ["human", "items"] };
async function judge(c, bubbles, lines) {
  const chat = c.history.map((m) => `${m.role === "user" ? "PERSON" : "SITARA"}: ${m.text}`).join("\n") || "(no earlier messages)";
  const text = `CHAT SO FAR:\n${chat}\n\nPERSON'S NEW MESSAGE:\n${c.text}\n\nSITARA'S REPLY:\n${bubbles.join("\n")}\n\nSTATEMENTS:\n${lines.map((m, i) => `${i + 1}. ${m}`).join("\n")}`;
  for (let i = 0; i < 2; i++) {
    try {
      const { out } = await qwenJson([{ role: "user", parts: [{ text }] }], { system: JUDGE_SYSTEM, schema: JUDGE_SCHEMA, capMs: 120_000 });
      return { human: Number(out.human) || 0, verdicts: lines.map((m, k) => { const it = (out.items || []).find((x) => x.n === k + 1) || {}; return { must: m, ok: it.ok === true, why: it.why || "no verdict" }; }) };
    } catch (e) { if (i) return { human: 0, verdicts: lines.map((m) => ({ must: m, ok: false, why: `judge failed: ${e.message}` })) }; }
  }
}

const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    r = await withLookUp({ userText: c.text, kind: "text", card: c.card, history: c.history, tgName: "Test",
      previewSent: !!c.previewSent, isFirst: !!c.isFirst }, replyBounded);
  } catch (e) { err = String(e?.message || e); }
  const ms = Date.now() - t0;
  const out = r?.out || {};
  const bubbles = out.bubbles || [];
  const text = bubbles.join(" ");
  // The keyboards this reply brings, decided exactly as sitara.mjs decides them.
  const card = { ...(c.card || {}), ...(out.card || {}) };
  const acts = new Set(out.actions || []);
  const ready = !!(card.business_name && card.business_type);
  const willPreview = ready && ((acts.has("make_preview") && !c.previewSent) || acts.has("remake_preview"));
  // packagesCardOk exists from 2026-12-04 (human feel); the BEFORE run had no gate (every show_packages sent the card).
  const packageCard = acts.has("show_packages") && !out.wants_order && !willPreview && (!packagesCardOk || packagesCardOk({ intents: out.intents || [], actions: out.actions || [], userText: c.text }));
  const plan = err ? null : buttonPlan({ orderState: null, wantsOrder: !!out.wants_order, willPreview, ready, previewSent: !!c.previewSent, showPackages: packageCard, intents: out.intents || [], userText: c.text });
  const buttons = [plan && `keyboard:${plan}`, willPreview && "preview(order/change/packages)", packageCard && "package card"].filter(Boolean);
  const hasButton = buttons.length > 0;
  const em = emojis(text);
  const fails = err ? [`threw: ${err}`] : [
    bubbles.some((b) => HOLDING.some((re) => re.test(b))) && "holding line",
    em.length > 2 && `${em.length} emojis (max 2)`,
    bolds(text) > 1 && `${bolds(text)} bold spans (max 1)`,
    questions(text) > 1 && `${questions(text)} questions`,
    c.button === false && hasButton && `button where none belongs (${buttons.join(", ")})`,
    c.button === true && !hasButton && "no button at a decision point",
    ...(c.expect ? c.expect({ text, bubbles, out }) : []),
  ].filter(Boolean);
  const lines = [...COMMON, ...c.must];
  const j = err || noJudge ? { human: 0, verdicts: [] } : await judge(c, bubbles, lines);
  const judgeOk = j.verdicts.every((v) => v.ok);
  const row = { id: c.id, persona: c.persona, pass: !fails.length && judgeOk, codePass: !fails.length, judgeOk, human: j.human,
    judged: j.verdicts.length, judgePassed: j.verdicts.filter((v) => v.ok).length, fails, verdicts: j.verdicts, ms, path: r?.path, mode: r?.mode,
    bubbles, buttons, hasButton, emojis: em, bold: bolds(text), words: words(text), heard: out.heard, actions: out.actions, intents: out.intents, why: r?.why };
  rows.push(row);
  console.log(`${row.pass ? "PASS" : "FAIL"} ${c.id.padEnd(20)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} human ${j.human} judge ${row.judgePassed}/${row.judged} btn ${buttons.join("+") || "-"} ${fails.join("; ")}`);
  for (const b of bubbles) console.log(`   > ${b}`);
  for (const v of j.verdicts.filter((x) => !x.ok)) console.log(`   x ${v.must} -- ${v.why}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = new URL("./out/", import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL(`human-${stamp}.json`, dir), JSON.stringify(rows, null, 2));
const jTot = rows.reduce((n, r) => n + r.judged, 0), jOk = rows.reduce((n, r) => n + r.judgePassed, 0);
const lat = rows.map((r) => r.ms).sort((x, y) => x - y);
const judged = rows.filter((r) => r.judged);
const humanMean = judged.length ? (judged.reduce((n, r) => n + r.human, 0) / judged.length).toFixed(1) : "-";
const btn = rows.filter((r) => r.hasButton).length;
const emojiReplies = rows.filter((r) => r.emojis.length).length;
const md = [`# Sitara human-cases ${stamp}`, "",
  `${rows.filter((r) => r.pass).length}/${rows.length} pass · code checks ${rows.filter((r) => r.codePass).length}/${rows.length} · judge lines ${jOk}/${jTot} · human ${humanMean}/10 · button rate ${btn}/${rows.length} (${Math.round((100 * btn) / Math.max(1, rows.length))}%) · emoji in ${emojiReplies}/${rows.length} · bold in ${rows.filter((r) => r.bold).length}/${rows.length} · code answers ${rows.filter((r) => r.path === "code").length} · median ${lat[Math.floor(lat.length / 2)]} ms`, "",
  "| case | persona | result | human | buttons | failed checks / judge | reply |", "|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.persona} | ${r.pass ? "PASS" : "FAIL"} | ${r.human} | ${r.buttons.join(", ") || "-"} | ${[...r.fails, ...r.verdicts.filter((v) => !v.ok).map((v) => `judge: ${v.must}`)].join("; ").replace(/\|/g, "\\|")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(new URL(`human-${stamp}.md`, dir), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/out/human-${stamp}.md`);
