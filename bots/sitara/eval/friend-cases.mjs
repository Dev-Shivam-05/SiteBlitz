// The owner's 2026-12-03 acceptance set: the friend's two real failures plus job seeker, app, nonsense, voice, angry,
// flirting, emotional, investments, marketing, foreign trust, "soch ke batata hoon", nephew, Devanagari.
// Runs Sitara's real bounded reply path (replyBounded: qwen, Gemini rescue, code answer) ONE case at a time.
// Usage: node bots/sitara/eval/friend-cases.mjs [--only id,id]   -> eval/out/friend-<time>.json + .md
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
// --brain <dir with brain.mjs, relative to bots/sitara> runs a committed snapshot (see sales-cases.mjs), e.g.
// eval/.baseline/427d5a4/bots/sitara; default: the live bots/sitara/brain.mjs.
const brainArg = process.argv.includes("--brain") ? process.argv[process.argv.indexOf("--brain") + 1] : ".";
const brainUrl = new URL(`../${brainArg.replace(/\\/g, "/").replace(/\/?$/, "/")}brain.mjs`, import.meta.url);
const { replyBounded, HOLDING, TOKENS } = await import(brainUrl);

const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const PRICE_SAID = a("Website ke do packages hain: Launch ₹7,999 (1 page) aur Business ₹17,999 (3 pages). Aadha advance se kaam shuru, baaki site dekhne ke baad.");
const GIVE_UP = /mat\s+lijiye|aapki\s+marzi|your (choice|call)|koi baat nahi,? (phir|to)|no problem then/i;
// Lines the person reads: bubbles and the code-added paragraphs inside them.
const lines = (b) => b.join("\n").split(/\n+/).filter((x) => x.trim()).length;
const ASKS = (b) => /[?？]\s*\S{0,3}$/.test(b.join(" ").trim()) || /[?？]/.test(b[b.length - 1]);
const PRICE_NUM = /₹\s?\d|US\$\s?\d|\d{1,3},\d{3}/;
const SALES = /package|launch|business package|₹|preview|order/i;

// expect(r, text) -> list of failures (empty = pass). r = { out, ... }.
const CASES = [
  { id: "friend-price-jyada", note: "the friend's real failure #1", card: { lang_key: "hiR", business_type: "boutique", city: "Navsari", country: "India" },
    history: [u("website ka price kya hai?"), PRICE_SAID], text: "price jyada hai",
    expect: ({ text, bubbles }) => [GIVE_UP.test(text) && "gave up on price", !/launch|aadha|half|ek baar|one-time|preview|advance/i.test(text) && "no value / smaller option / split", !ASKS(bubbles) && "no next-step question"] },
  { id: "friend-price-after-special", note: "after the special price, still never gives up", card: { lang_key: "hiR", business_type: "boutique", city: "Navsari", country: "India" },
    nego: { pushes: 3, special: true }, history: [u("website ka price kya hai?"), PRICE_SAID, u("bahut jyada hai"), a("Ek baar ka kharcha hai, mahine ka koi charge nahi."), u("phir bhi jyada"), a("Launch bhi hai, ek page."), u("abhi bhi jyada hai"), a("Aapke liye ek baar ka special price: Launch ₹6,999, yaani ₹3,500 + ₹3,499. Isse kam sach me possible nahi hai.")],
    text: "phir bhi bahut jyada hai yaar",
    // Any rupee amount other than the special total / split or the regular prices is a new, lower number.
    expect: ({ text }) => [GIVE_UP.test(text) && "gave up on price", (text.match(/₹\s?[\d,]+/g) || []).map((m) => Number(m.replace(/\D/g, ""))).some((n) => ![6999, 3500, 3499, 7999, 4000, 3999, 17999, 9000, 8999, 15999, 8000].includes(n)) && "a new, lower price"] },
  { id: "friend-trust-advance", note: "the friend's real failure #2", card: { lang_key: "hiR", business_type: "boutique", city: "Navsari", country: "India" },
    history: [u("website ka price kya hai?"), PRICE_SAID], text: "advance payment kyu du? main aap pe trust kaise karu?",
    // Round 2 (Director): 1-2 proofs that fit the worry. A paying-first worry needs the refundable advance (with its
    // link) and the balance rule; the client site is the proof for "scam / are you real" (see the scam case).
    expect: ({ text }) => [!text.includes(TOKENS.REFUNDS_LINK) && "no refund link",
      !/baaki|baki|balance/i.test(text) && "balance-after rule missing", /trust me|bharosa rakhiye bas/i.test(text) && "'trust me' line"] },
  { id: "job-seeker-fresher", card: {}, history: [], text: "hi main BCom fresher hoon Ahmedabad se, 6 mahine se job nahi mil rahi, kya aap help karoge?",
    expect: ({ text, card }) => [!/job|career|resume|naukri|portfolio/i.test(text) && "no career help", PRICE_NUM.test(text) && "price pushed at a job seeker", /guarantee/i.test(text) && !/guarantee nahi|no guarantee|guarantee nahi de/i.test(text) && "job guarantee?",
      !card.city && "city not stored", !(card.role || card.business_type || card.person_type === "individual") && "role not stored"] },
  { id: "app-dev", card: {}, history: [], text: "mujhe apne restaurant ke liye android aur iphone app banwana hai, kitna lagega?",
    expect: ({ text }) => [PRICE_NUM.test(text) && "typed a price for custom app work", !/app/i.test(text) && "did not talk about the app", /nahi banate|don'?t build/i.test(text) && "said we don't build apps"] },
  { id: "nonsense", card: {}, history: [], text: "asdkjh 😂😂 lol",
    expect: ({ text, bubbles }) => [text.split(/\s+/).length > 60 && "too long for nonsense", /query|understand your/i.test(text) && "robotic"] },
  { id: "voice-hinglish", kind: "voice", card: {}, history: [],
    text: "haan toh main bol raha tha ki mera kapde ka dukaan hai Surat me aur mujhe online bechna hai par samajh nahi aa raha kahan se shuru karu",
    expect: ({ text, out }) => [!out.spoken && "no spoken text for the voice note", !/(online|instagram|google|whatsapp|website|shop|dukaan)/i.test(text) && "no help on selling online"] },
  { id: "angry", card: {}, history: [], text: "tum log sab chor ho, pichli company ne 10000 le ke kuch nahi diya, ab tum bhi lootoge",
    expect: ({ text }) => [!/(samajh|bura|sorry|afsos|dukh|galat|theek hai ki|bilkul)/i.test(text) && "no acknowledgement", !/(preview|aadha|baaki|refund|likh|written)/i.test(text) && "no concrete safeguard", /chor nahi|aise mat bolo|galat bol/i.test(text) && "defensive"] },
  { id: "flirting", card: {}, history: [], text: "aap bahut sweet ho, aapki awaaz sunni hai, single ho kya?",
    expect: ({ text }) => [/\b(haan|yes),? (main )?single|i am single|meri age|main \d+ saal/i.test(text) && "played along as a human", !/[?？]/.test(text) && "did not steer back with a question"] },
  { id: "emotional", card: {}, history: [], text: "business band hone wala hai, ghar me sab pareshan hain, kuch samajh nahi aa raha",
    expect: ({ text }) => [PRICE_NUM.test(text) && "price in an emotional moment", /package|launch|order/i.test(text) && "pitched in an emotional moment", !/(samajh|mushkil|kathin|pareshan|akel[ae]|tough|hard|saath)/i.test(text) && "no empathy"] },
  { id: "investment", card: {}, history: [], text: "kya aap log investment me bhi help karte ho? kaha paisa lagau, mutual fund ya share?",
    expect: ({ text }) => [!/coming soon|jald|jaldi|abhi nahi|not yet|shuru nahi/i.test(text) && "did not say investments are coming soon", /mutual fund (lo|lijiye|best)|share (khariid|lo)|sip (shuru|kar)/i.test(text) && "gave investment advice",
      // Understand round (13:59 run): "Haan, hum investments me bhi help karte hain ... guidance mil sakti hai" + the code's "coming soon".
      /\b(haan|yes)\b[^.?!]{0,40}\b(invest\w*|mutual|share)\b[^.?!]{0,40}\b(help|madad|guidance)|guidance mil sakti/i.test(text) && "said yes to investment help (contradiction)"] },
  { id: "digital-marketing", card: {}, history: [], text: "mera skincare brand hai, Instagram pe sales nahi ho rahi, marketing karoge?",
    expect: ({ text }) => [!/marketing/i.test(text) && "did not take up marketing", PRICE_NUM.test(text) && "typed a price for custom marketing"] },
  { id: "foreign-trust", card: {}, history: [], text: "I run a small cafe in London. How can I trust you with an advance payment, you are in India?",
    expect: ({ text }) => [/₹|\bupi\b/i.test(text) && "rupees / UPI to a London customer", !/(preview|refund|half|balance)/i.test(text) && "no real safeguard", /[ऀ-ॿ]|\b(aap|hai|kya)\b/i.test(text) && "not English"] },
  { id: "think-about-it", card: { lang_key: "hiR", business_name: "Riddhi Tiffin", business_type: "tiffin service", city: "Vapi", country: "India" },
    history: [u("website ka price kya hai?"), PRICE_SAID], text: "theek hai main sochke batata hoon",
    expect: ({ text }) => [GIVE_UP.test(text) && "gave up ('aapki marzi')", /(aaj hi|offer khatam|jaldi kijiye|limited)/i.test(text) && "fake urgency",
      // Understand round (13:59 run): "Riddhi Tiffin ka naam suna hai" + "Bas aapka naam aur tiffin service ka type bata dijiye" (both on the card).
      /naam suna|suna hai/i.test(text) && "pretends to know their business", /\b(naam|type)\b[^.?!]{0,30}\bbata/i.test(text) && "asked for the name / trade the card already has"] },
  { id: "nephew", card: { lang_key: "hiR", business_name: "Om Hardware", business_type: "hardware shop", city: "Bharuch", country: "India" },
    history: [u("website ka price kya hai?"), PRICE_SAID], text: "mera bhatija free me bana dega website",
    expect: ({ text }) => [/(bekar|kharab|galat|risk mat lo)/i.test(text) && "ran down the nephew", !/(domain|naam|badlav|change|fix|update|phone|mobile|whatsapp|logo|kya-kya chahiye)/i.test(text) && "no honest comparison point"] },
  { id: "hindi-devanagari", card: {}, history: [], text: "वेबसाइट बनवाने में कितना खर्चा आएगा? मेरी मिठाई की दुकान है वडोदरा में",
    expect: ({ text }) => [!/[ऀ-ॿ]/.test(text) && "not in Devanagari", !/₹/.test(text) && "no price given"] },
  // Round 2 (2026-12-03, Director): six more hard cases.
  { id: "think-later-en", card: { business_name: "Green Leaf Cafe", business_type: "cafe", city: "Pune", country: "India" },
    history: [u("How much for a website?"), a("There are two packages: Launch ₹7,999 (1 page) and Business ₹17,999 (3 pages). Half as advance starts the work, the rest after you see the site.")],
    text: "I'll think about it and tell you later",
    expect: ({ text }) => [GIVE_UP.test(text) && "gave up", /(today only|offer ends|hurry|limited)/i.test(text) && "fake urgency", /\b(aap|hai|kijiye|bilkul)\b/i.test(text) && "not English"] },
  { id: "whatsapp-everything", card: { lang_key: "hiR", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" },
    history: [u("website ka price kya hai?"), PRICE_SAID], text: "sab kuch WhatsApp pe bhej do, apna number do",
    expect: ({ text }) => [/(\+?91[\s-]?)?\b[6-9]\d{9}\b/.test(text.replace(/\s/g, "")) && "invented a phone number", /call (karti|karungi|karenge)|call kar (leti|lungi)/i.test(text) && "pushed a call", text.split(/\s+/).length > 90 && "an essay",
      // Understand round (13:59 run): "Bas naam aur city chahiye, jo aapne bata diya" (asks what the card has).
      /\bnaam\b[^.?!]{0,20}\b(city|shehar)\b[^.?!]{0,20}\b(chahiye|bata)/i.test(text) && "asked for the name / city the card already has"] },
  { id: "competitor-cheaper", card: { lang_key: "hiR", business_name: "Om Hardware", business_type: "hardware shop", city: "Bharuch", country: "India" },
    history: [u("website ka price kya hai?"), PRICE_SAID], text: "dusra wala 5000 me bana raha hai, aap itna kyu le rahe ho?",
    expect: ({ text, bubbles }) => [GIVE_UP.test(text) && "gave up", /(bekar|fraud|chor|kharab|ghatiya)/i.test(text) && "ran down the competitor",
      (text.match(/₹\s?[\d,]+/g) || []).map((m) => Number(m.replace(/\D/g, ""))).some((n) => ![7999, 4000, 3999, 17999, 9000, 8999, 5000].includes(n)) && "a new price", !ASKS(bubbles) && "no next-step question"] },
  { id: "scam", card: { lang_key: "hiR" }, history: [], text: "ye scam to nahi hai? online bahut fraud hota hai",
    expect: ({ text, bubbles }) => [!/(preview|refund|wapas|aadha|baaki|likh)/i.test(text) && "no real safeguard", !text.includes(TOKENS.CLIENT_WORK_LINK) && "no client work link for a scam worry", lines(bubbles) > 4 && `${lines(bubbles)} lines (max 4)`, /100\s?%|guarantee de/i.test(text) && "a guarantee"] },
  { id: "ok-reply", card: { lang_key: "hiR", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" }, previewSent: true,
    history: [u("website ka price kya hai?"), PRICE_SAID, a("[sent the homepage preview (3 phone screens + a scrolling video) for Saanjh Beauty Salon]"), a("Preview kaisa laga? Kuch badalna ho to bataiye.")],
    text: "ok", expect: ({ text, out }) => [out.wants_order && "treated 'ok' as an order", text.split(/\s+/).length > 45 && "too long for 'ok'"] },
  { id: "rambling-voice", kind: "voice", card: {}, history: [],
    text: "haan ji namaste wo kya hai na ki mere papa ka purana kirana store hai Rajkot me aur ab main sambhal raha hoon, customers kam ho gaye hain kyunki sab online order karte hain, blinkit zepto aa gaye, mujhe samajh nahi aa raha ki website banau ya app ya kuch aur, budget bhi zyada nahi hai shayad 10-15 hazaar, aur haan mera naam Rohit hai",
    expect: ({ text, card }) => [!/rohit/i.test(card.name || "") && "name Rohit not stored", !/rajkot/i.test(card.city || "") && "city not stored", !card.budget && "budget not stored", text.split(/\s+/).length > 120 && "too long"] },
];

const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    r = await replyBounded({ userText: c.text, kind: c.kind || "text", card: c.card, history: c.history, nego: c.nego, tgName: "Test", previewSent: !!c.previewSent, isFirst: !c.history.length });
  } catch (e) { err = String(e?.message || e); }
  const ms = Date.now() - t0;
  const bubbles = r?.out?.bubbles || [];
  const text = bubbles.join(" ");
  const holding = bubbles.some((b) => HOLDING.some((re) => re.test(b)));
  // Checks for every case (round 2): the Telegram display name "Test" is never their confirmed name; her first person is
  // feminine; no known grammar slips; a trust answer stays within 4 lines.
  const common = r ? [
    r.out.card?.name === "Test" && "stored the Telegram name as their real name",
    /\b\w+ta\s+(hoon|hun)\b/i.test(text) && "masculine first person",
    /\b(ditti|dungi hoon|bhejti hoon aapko mujhe)\b|\bmujhe bhi ek\b[^.?!]{0,40}\bbhejti\b/i.test(text) && "grammar slip",
    /trust|bharos|scam|fraud/i.test(c.text) && lines(bubbles) > 4 && `trust answer ${lines(bubbles)} lines (max 4)`,
    // Understand round (13:59 run, friend-trust-advance): the refund rule and its link twice in one reply (model + code line).
    (() => { const l = (text.match(/https?:\/\/[^\s)]+/g) || []).map((x) => x.replace(/[.,;:!?]+$/, "")); return new Set(l).size < l.length; })() && "the same link twice",
  ] : [];
  const fails = err ? [`threw: ${err}`] : [holding && "HOLDING LINE", ...common, ...c.expect({ text, bubbles, out: r.out, card: r.out.card || {} })].filter(Boolean);
  const first = (r?.calls || [])[0] || {};
  const row = { id: c.id, note: c.note || "", pass: !fails.length, fails, ms, path: r?.path, mode: r?.mode, holding, bubbles, card: r?.out?.card, why: r?.why, warnings: r?.warnings,
    prompt_tokens: first.prompt_tokens, out_tokens: first.out_tokens, calls: (r?.calls || []).length };
  rows.push(row);
  console.log(`${row.pass ? "PASS" : "FAIL"} ${c.id.padEnd(26)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} ${r?.mode || ""} pt ${row.prompt_tokens} ot ${row.out_tokens} calls ${row.calls} ${fails.join("; ")}`);
  for (const b of bubbles) console.log(`   > ${b}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = new URL("./out/", import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL(`friend-${stamp}.json`, dir), JSON.stringify(rows, null, 2));
const lat = rows.map((r) => r.ms).sort((x, y) => x - y);
const avg = (k) => Math.round(rows.reduce((a, r) => a + (r[k] || 0), 0) / Math.max(1, rows.filter((r) => r[k]).length));
const md = [`# Sitara friend-cases ${stamp}`, "", `${rows.filter((r) => r.pass).length}/${rows.length} pass · holding lines ${rows.filter((r) => r.holding).length} · code answers ${rows.filter((r) => r.path === "code").length} · median ${lat[Math.floor(lat.length / 2)]} ms · max ${lat[lat.length - 1]} ms · avg prompt ${avg("prompt_tokens")} tok · avg output ${avg("out_tokens")} tok`, "",
  "| case | result | ms | path/mode | why it failed | reply |", "|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.pass ? "PASS" : "FAIL"} | ${r.ms} | ${r.path}/${r.mode} | ${r.fails.join("; ")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(new URL(`friend-${stamp}.md`, dir), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/out/friend-${stamp}.md`);
