// The owner's own live chat of 2026-12-03 (chat 5589536490, 13:12-13:28 UTC) replayed through Sitara's real reply path
// (replyBounded: qwen, Gemini rescue, code answer), plus 2 Gujarati cases and 1 annoyed customer.
// Every case asserts: no promise of later work ("check karke update", "dekh rahi hoon", "let me check"), the reply in the
// person's own script, and no line she already sent in this chat. Part 0 checks the code-written answers offline.
// Usage: node bots/sitara/eval/owner-cases.mjs [--only id,id] [--offline]   -> eval/out/owner-<time>.md
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const { replyBounded, lastResort, hasPromise, HOLDING, dominantScript } = await import("../brain.mjs");

const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
const u = (text, kind = "text") => ({ role: "user", text, kind });
const a = (text) => ({ role: "assistant", text });
const norm = (s) => String(s).toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
const sents = (s) => String(s).split(/[.!?।\n]+/).map(norm).filter((x) => x.split(" ").length >= 5);
const repeated = (bubbles, history) => {
  const said = new Set(history.filter((m) => m.role !== "user").flatMap((m) => sents(m.text)));
  return bubbles.flatMap(sents).filter((x) => said.has(x));
};
// The owner's real chat, as the store keeps it.
const GREET = [u("👋"), a("Hi! Main Sitara hoon, SiteBlitz se. Aap kya kaam karte hain?")];
const PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Shivam: headline \"Shivam's Portfolio for Recruiters\", services Project Showcase, Skills Overview, Client Contact, Resume Access]");
const OWNER_CARD = { lang_key: "hiR", person_type: "individual", role: "portfolio", business_name: "Shivam", business_type: "portfolio - developer", country: "India" };

const CASES = [
  { id: "owner-greeting", note: "owner's real message 4 (Hinglish greeting + 'koi update')", script: "latin", card: OWNER_CARD,
    history: [...GREET, PREVIEW], text: "Kese ho kya chal raha hai koi update" },
  { id: "owner-advance-devanagari", note: "owner's real message 6 (no order exists): must not promise to check; ask for the screenshot", script: "devanagari", card: OWNER_CARD,
    history: [...GREET, PREVIEW, u("Kese ho kya chal raha hai koi update"), a("Main bilkul theek hoon, aap kaise ho? Kya aapne preview dekh liya?")],
    text: "अच्छा मेरा मैंने जो एडवांस दिया था, उसका क्या हुआ? कोई अपडेट?",
    expect: ({ text }) => [!/स्क्रीनशॉट|screenshot/i.test(text) && "did not ask for the payment screenshot"] },
  { id: "owner-advance-voice", note: "the same question as a voice note from a Roman-Hindi typist: Roman Hindi back", kind: "voice", script: "latin", card: OWNER_CARD,
    history: [...GREET, PREVIEW, u("Kese ho kya chal raha hai koi update"), a("Main bilkul theek hoon, aap kaise ho? Kya aapne preview dekh liya?")],
    text: "अच्छा मेरा मैंने जो एडवांस दिया था, उसका क्या हुआ? कोई अपडेट?",
    expect: ({ text }) => [!/screenshot|स्क्रीनशॉट/i.test(text) && "did not ask for the payment screenshot"] },
  { id: "owner-portfolio-google", note: "owner's real message 8: already has a portfolio, 'Google pe search karo'", script: "latin", card: OWNER_CARD,
    history: [...GREET, PREVIEW, u("Kese ho kya chal raha hai koi update"), a("Main bilkul theek hoon, aap kaise ho?")],
    text: "achha mujhe ye bataiye ki main portfolio website banau ya aap logo se banwau? but portfolio website already mere paas hai, yakeen na ho to Shivam Bhadoriya Google pe search karke check kar sakte ho. to uske according main kya aur improvement la sakta hoon?",
    // Since friend v2 the typed name is searched and his own site opened: then the reply must use what was found.
    expect: ({ text, lookUp }) => [lookUp?.ok ? !/whatsapp|mobile|phone|title|heading|button|contact|github|linkedin|project|description/i.test(text) && "said nothing from the looked-up site"
      : !/link|screenshot|url/i.test(text) && "did not ask for the link / a screenshot"] },
  { id: "owner-link", note: "owner's real message 10: a bare domain; she cannot open it", script: "latin", card: OWNER_CARD,
    history: [...GREET, PREVIEW, u("portfolio website already mere paas hai, uske according kya improvement la sakta hoon?"), a("Shivam ji, aapne pehle se website banwa li hai, yeh bahut accha hai. Kya aap apni website ka link yahan bhej sakte hain?")],
    text: "shivambhadoriya.com",
    expect: ({ text, lookUp }) => [!lookUp?.ok && !/screenshot|khul|khol|open/i.test(text) && "no screenshot ask and nothing from the opened site"] },
  { id: "gu-salon-price", note: "Gujarati script, natural spoken Gujarati", script: "gujarati", card: {},
    history: [], text: "મારું સુરતમાં બ્યુટી પાર્લર છે, વેબસાઇટ બનાવવાનો ખર્ચો કેટલો થાય?",
    expect: ({ text }) => [!/₹/.test(text) && "no price given"] },
  { id: "gu-trust", note: "Gujarati trust question", script: "gujarati", card: { lang_key: "gu", business_name: "Krishna Sweets", business_type: "sweet shop", city: "Ahmedabad", country: "India" },
    history: [u("વેબસાઇટનો ભાવ શું છે?"), a("વેબસાઇટના બે પેકેજ છે: Launch ₹7,999 (1 પેજ) અને Business ₹17,999 (3 પેજ).")],
    text: "પહેલાં પૈસા કેમ આપું? તમારા પર ભરોસો કેવી રીતે કરું?",
    expect: ({ text }) => [!/બાકી|પછી|preview|પ્રિવ્યૂ|રિફંડ|પાછ/i.test(text) && "no real safeguard"] },
  { id: "annoyed", note: "annoyed customer: acknowledge, sorry, restate, yes/no", script: "latin", card: { lang_key: "hiR", business_name: "Om Hardware", business_type: "hardware shop", city: "Bharuch", country: "India" },
    history: [u("mujhe sirf Google pe dikhna hai, website nahi chahiye"), a("Website ke do packages hain: Launch ₹7,999 aur Business ₹17,999."), u("maine website nahi maangi"), a("Launch me ek page milta hai, aapka logo aur colours.")],
    text: "yaar tum samajh hi nahi rahe ho, kitni baar bolun, mujhe website nahi chahiye!",
    expect: ({ text }) => [!/maaf|sorry|galat samj|mafi|maafi/i.test(text) && "no plain apology", !/[?？]/.test(text) && "no yes / no to confirm", /launch|business package|₹/i.test(text) && "pitched the website again", !/google/i.test(text) && "ignored what they want (Google)",
      // Understand round (13:51 run): "Aur waise aapka naam kya hai?" at the end of an apology to an annoyed person.
      /\b(aapka|apka)\s+(asli\s+)?naam\b/i.test(text) && "asked their name while they are annoyed"] },
];

const scriptOk = (want, text) => {
  const got = dominantScript(text);
  return got === want || (want !== "latin" && (text.match(want === "devanagari" ? /[ऀ-ॿ]/g : want === "gujarati" ? /[઀-૿]/g : /x^/g) || []).length >= 0.25 * text.replace(/[^\p{L}]/gu, "").length);
};

// Part 0 (offline): the code-written answers for the same messages, twice in one chat: no promise, their script, no repeat.
const offline = [];
for (const c of CASES) {
  const r1 = lastResort({ userText: c.text, kind: c.kind, card: c.card, history: c.history });
  const h2 = [...c.history, u(c.text), a(r1.out.bubbles.join("\n")), u(c.text)];
  const r2 = lastResort({ userText: c.text, kind: c.kind, card: c.card, history: h2 });
  const t1 = r1.out.bubbles.join(" "), t2 = r2.out.bubbles.join(" ");
  // A voice note from a Roman typist: the code answer follows the transcript's script (no model to transliterate).
  const want = c.script;
  const fails = [hasPromise(t1) && "promise (1st)", hasPromise(t2) && "promise (2nd)", !scriptOk(want, t1) && `script ${dominantScript(t1)} != ${want}`,
    repeated(r2.out.bubbles, h2).length && `repeated: ${repeated(r2.out.bubbles, h2)[0]}`].filter(Boolean);
  offline.push({ id: c.id, pass: !fails.length, fails });
  console.log(`${fails.length ? "FAIL" : "PASS"} code  ${c.id.padEnd(26)} ${r1.lastResortTopic} ${fails.join("; ")}`);
  console.log(`   1> ${t1}\n   2> ${t2}`);
}
if (args.includes("--offline")) process.exit(offline.every((r) => r.pass) ? 0 : 1);

const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    // The bot's own path (sitara.mjs converse): research.mjs withLookUp opens a link / searches a name in the same turn.
    const { withLookUp } = await import("../research.mjs");
    r = await withLookUp({ userText: c.text, kind: c.kind || "text", card: c.card, history: c.history, tgName: "Shivam", previewSent: c.history.some((m) => /\[sent the homepage preview/.test(m.text)), isFirst: !c.history.length }, replyBounded);
  } catch (e) { err = String(e?.message || e); }
  const ms = Date.now() - t0;
  const bubbles = r?.out?.bubbles || [];
  const text = bubbles.join(" ");
  const fails = err ? [`threw: ${err}`] : [
    hasPromise(text) && "PROMISE of later work",
    bubbles.some((b) => HOLDING.some((re) => re.test(b))) && "holding line",
    !scriptOk(c.script, text) && `script ${dominantScript(text)}, they write ${c.script}`,
    repeated(bubbles, c.history).length && `repeated an earlier line: "${repeated(bubbles, c.history)[0]}"`,
    ...(c.expect ? c.expect({ text, bubbles, out: r.out, lookUp: r.lookUp }) : []),
  ].filter(Boolean);
  rows.push({ id: c.id, note: c.note, pass: !fails.length, fails, ms, path: r?.path, mode: r?.mode, bubbles, why: r?.why });
  console.log(`${fails.length ? "FAIL" : "PASS"} live  ${c.id.padEnd(26)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} ${r?.mode || ""} ${fails.join("; ")}`);
  for (const b of bubbles) console.log(`   > ${b}`);
  // Why the model drafts were rejected (rescue / code path), so a fall-back can be traced to its check.
  if (r?.path !== "primary" && r?.why) for (const w of [].concat(r.why)) console.log(`   why: ${String(w).slice(0, 300)}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = new URL("./out/", import.meta.url);
mkdirSync(dir, { recursive: true });
const md = [`# Sitara owner-cases ${stamp}`, "", `live ${rows.filter((r) => r.pass).length}/${rows.length} pass · code answers ${offline.filter((r) => r.pass).length}/${offline.length} pass · model paths: ${rows.map((r) => r.path).join(", ")}`, "",
  "| case | result | ms | path/mode | why it failed | reply |", "|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.pass ? "PASS" : "FAIL"} | ${r.ms} | ${r.path}/${r.mode} | ${r.fails.join("; ")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(new URL(`owner-${stamp}.md`, dir), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/out/owner-${stamp}.md`);
