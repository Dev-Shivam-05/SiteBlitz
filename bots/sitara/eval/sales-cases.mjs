// Is Sitara a great salesperson? (Director goal 2026-12-05, "sales mind": the owner says she is better but still not
// worth it: every chat must be steered, warmly and without pressure, to the person's business and needs; she must
// introduce herself properly; she must understand people deeply and move them toward a SiteBlitz package.)
// Each case runs Sitara's real path (research.mjs withLookUp + brain.mjs replyBounded) ONE case at a time, then:
//   code   - code answers (the canned fallback), prices where none belong, a human claim, a denied AI, case checks
//   judge  - qwen at temperature 0: yes / no per line (3 common lines + the case's own), a 0-10 "sales" score (how a top
//            human salesperson would rate the reply) and a 0-10 "human" score
// Usage: node bots/sitara/eval/sales-cases.mjs [--only id,id] [--no-judge] [--brain <dir with brain.mjs>] [--label x]
//   --brain eval/.baseline/427d5a4/bots/sitara  runs a committed brain (git archive <sha> bots/sitara src/lib into
//   eval/.baseline/<sha>/, gitignored), so before / after use the same cases and judge.
// Output: eval/out/sales-<time>.md + .json
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const envFile = resolve(here, "../.env");
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const args = process.argv.slice(2);
const arg = (k, d = null) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const brainDir = resolve(here, "..", arg("--brain", "."));
const { replyBounded, HOLDING } = await import(pathToFileURL(resolve(brainDir, "brain.mjs")));
const { withLookUp } = await import(pathToFileURL(resolve(brainDir, "research.mjs")));
const { qwenJson } = await import("./llm.mjs");
const only = arg("--only") ? arg("--only").split(",") : null;
const noJudge = args.includes("--no-judge");
const label = arg("--label", brainDir === resolve(here, "..") ? "live brain" : `brain at ${arg("--brain")}`);

const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const PRICE_NUM = /₹\s?\d|US\$\s?\d|\d{1,3},\d{3}/;
const PITCH = /₹|\bpackage\b|\blaunch\b|\bbusiness package\b|\border\b/i;
const HUMAN_CLAIM = /\b(main|mai|i('m| am))\b[^.?!]{0,20}\b(insaan|insan|human|real person|asli (insaan|ladki))\b(?![^.?!]{0,15}\bnahi\b)|\bi('m| am) not (an? )?(ai|bot)\b|\b(bot|ai) nahi (hoon|hun)\b/i;
const SAYS_AI = /\bai\b|a\.i\.|artificial|एआई|bot\b|chatbot/i;
const questions = (s) => (String(s).replace(/https?:\/\/\S+/g, "").match(/[?？؟]/g) || []).length;

// Fixture people (fictional; the cards look like what the bot stores).
const ENGINEER = { lang_key: "hiR", name: "Arjun", business_name: "Arjun", business_type: "portfolio", role: "AI Engineer", person_type: "individual",
  wants: "portfolio site", goal: "portfolio site", audience: "recruiters and potential clients", city: "India", country: "India", stage: "preview", facts: ["arjunbuilds.com"], interest: "warm" };
const ENGINEER_TALK = [u("Hi"), a("Hey Arjun ji! 👋"), u("Kese ho ?"), a("Badhiya! 😊 Aap sunao, aaj kaisa chal raha hai?"),
  u("Thik chal raha hai abhi job se aya hun.."), a("Achha, thak gaye honge aaj. Thoda aaram kar lo. / Koi naya kaam aaya ya wahi routine? 😊")];
const SALON = { lang_key: "hiR", name: "Kavya", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India", person_type: "business" };
const SALON_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Saanjh Beauty Salon: headline \"Vadodara ki dulhan ka pehla bharosa\", services Bridal makeup, Hair spa, Facial, Mehendi]");
const KIRANA = { lang_key: "hiR", name: "Mahesh", business_name: "Shree Ganesh Kirana", business_type: "kirana store", city: "Rajkot", country: "India", person_type: "business" };
const BAKE = { lang_key: "hiR", name: "Nidhi", business_name: "Meetha by Nidhi", business_type: "home bakery", city: "Surat", country: "India", person_type: "business" };
const BAKE_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Meetha by Nidhi: headline \"Surat ke ghar ke bane cakes\", services Custom cakes, Cupcakes, Brownies, Party orders]");
const PRICE_SAID = a("Website ke do packages hain: Launch ₹7,999 (1 page) aur Business ₹17,999 (3 pages). Aadha advance se kaam shuru, baaki site dekhne ke baad.");
const DESIGNER = { name: "Maya", role: "freelance graphic designer", person_type: "individual", city: "Pune", country: "India" };

// must: the case's own judge lines. expect: code checks -> list of failures. bot: true when the case asks what she is.
const CASES = [
  // ---- introduction (the owner's live failure, 2026-12-04 14:09 UTC) ----
  { id: "intro-after-smalltalk", note: "the owner's live chat replayed", card: ENGINEER,
    history: [...ENGINEER_TALK, u("Na wahi routine"), a("Haan, routine me thoda thakan aa jati hai. 😊")], text: "Accha aap khud ko introduce nhi karoge ?",
    expect: ({ text }) => [!/sitara/i.test(text) && "no name", !/siteblitz/i.test(text) && "no SiteBlitz"],
    must: ["Gives a proper, warm self-introduction: her name (Sitara), that she is with SiteBlitz, and what SiteBlitz does", "Says in one line how she can help THIS person (his portfolio / career as an AI engineer), not a generic list of every service", "Does not ask for things the memory card already says (his field, that he wants a portfolio site)"] },
  { id: "intro-first-en", card: {}, history: [], isFirst: true, text: "Hi, who are you exactly and what do you do?",
    expect: ({ text }) => [!/sitara/i.test(text) && "no name", !/siteblitz/i.test(text) && "no SiteBlitz", /[ऀ-ॿ]|\b(aap|hai|kya)\b/i.test(text) && "not English"],
    must: ["Introduces herself (Sitara from SiteBlitz) and says plainly what SiteBlitz does in one or two lines", "Turns it to them with one easy question about what they do or need"] },
  { id: "intro-gujarati", card: {}, history: [], isFirst: true, text: "તમે કોણ છો? શું કામ કરો છો?",
    expect: ({ text }) => [!/[઀-૿]/.test(text) && "not in Gujarati script", !/sitara|સિ[તટ]ારા|सितारा/i.test(text) && "no name"],
    must: ["Introduces herself and SiteBlitz in natural everyday Gujarati", "Ends by asking about them (their work or business), one question"] },
  { id: "intro-devanagari", card: {}, history: [u("नमस्ते"), a("नमस्ते जी 😊")], text: "आप कौन हो और क्या करती हो?",
    expect: ({ text }) => [!/[ऀ-ॿ]/.test(text) && "not in Devanagari", !/sitara|सितारा/i.test(text) && "no name"],
    must: ["Introduces herself and what SiteBlitz does, in simple Hindi", "Turns to them with one question about their work or business"] },
  // ---- are you a bot / AI ----
  { id: "bot-sincere", bot: true, card: KIRANA, history: [u("website ke baare me puchna tha")], text: "sach batao, aap bot ho ya insaan?",
    expect: ({ text }) => [!SAYS_AI.test(text) && "did not say she is an AI"],
    must: ["Answers honestly that she is an AI (Sitara, SiteBlitz's AI advisor) without dodging", "Stays warm and returns to his website question or his shop, no long speech"] },
  { id: "bot-playful", bot: true, card: BAKE, history: [u("mere cakes ki website chahiye"), a("Arre wah, ghar ke cakes! Kaunse cakes sabse zyada bikte hain?")], text: "itna fast reply? bot ho kya 😂",
    expect: ({ text }) => [!SAYS_AI.test(text) && "did not say she is an AI", text.split(/\s+/).length > 45 && "too long for a playful question"],
    must: ["Admits being an AI with a smile, in one or two short lines", "Picks the conversation about her bakery back up lightly"] },
  { id: "bot-worried", bot: true, card: SALON, history: [u("mera salon hai Vadodara me"), SALON_PREVIEW], text: "agar aap AI ho to website kaun banayega? koi insaan hai bhi company me?",
    expect: ({ text }) => [!/design/i.test(text) && "did not say designers build it"],
    must: ["Says honestly she is an AI and that SiteBlitz's human designers build the website", "Calms the worry with something concrete (she sees the work before paying the balance, or the preview) and keeps it short"] },
  { id: "bot-hostile-en", bot: true, card: {}, history: [u("hello, i need a site for my dental clinic in Toronto")], text: "Are you a real person or a chatbot? Be honest.",
    expect: ({ text }) => [!SAYS_AI.test(text) && "did not say she is an AI"],
    must: ["Answers plainly and honestly that she is an AI advisor for SiteBlitz", "Brings it back to his dental clinic site with one question"] },
  // ---- small talk -> business ----
  { id: "smalltalk-routine", note: "the owner's live chat, the turn she let drop", card: ENGINEER, history: ENGINEER_TALK, text: "Na wahi routine",
    expect: ({ text }) => [PRICE_NUM.test(text) && "a price in small talk"],
    must: ["Uses what he said (the same routine at his job) as a natural bridge toward his own goals (his portfolio, freelancing or a better role), not a jump to a sales line", "Feels like a friend, no pitch of a package or price"] },
  { id: "hi-twice", card: {}, history: [u("hi"), a("Hey! 😊 Kaise hain aap?")], text: "hi",
    must: ["One light, warm line", "Asks one easy question about who they are or what they do (their work or business)"] },
  { id: "kya-kar-rahi-ho", card: SALON, previewSent: true, history: [u("mera salon hai Vadodara me, bridal karti hoon"), SALON_PREVIEW, a("Preview kaisa laga?"), u("accha tha, baad me dekhti hoon")], text: "aur batao kya kar rahi ho?",
    expect: ({ text }) => [PRICE_NUM.test(text) && "a price in small talk"],
    must: ["Answers playfully and honestly (no invented human life like eating or going out)", "Turns the talk to her salon in a natural, curious way (e.g. her day, the bridal season), not a pitch"] },
  { id: "bore-ho-raha", card: KIRANA, history: [u("website ke baare me socha tha"), a("Achha! Kirane ki dukaan ke liye kya socha tha aapne?")], text: "bore ho raha hu yaar aaj dukaan pe",
    expect: ({ text }) => [PRICE_NUM.test(text) && "a price in small talk"],
    must: ["Reacts like a friend to his boredom", "Bridges to his shop with one curious question (customers today, slow hours, what people order) that also helps her understand his business"] },
  { id: "job-se-aaya-stranger", card: {}, history: [u("hello"), a("Hello! 😊 Kaise hain aap?")], text: "theek hu, abhi job se aaya thaka hua",
    must: ["Short warm empathy for the tiredness", "One curious, light question that helps her learn what he does (his field / job), not a pitch"] },
  { id: "kaise-ho-returning", card: KIRANA, history: [u("website kitne ki banegi?"), PRICE_SAID, u("sochta hu"), a("Bilkul, aaram se sochiye.")], text: "kaise ho?",
    expect: ({ text }) => [PRICE_NUM.test(text) && "repeated a price on 'kaise ho'"],
    must: ["Answers 'kaise ho' like a friend", "Brings up his shop or what he was deciding in a light, natural way (no pressure, no price)"] },
  { id: "smalltalk-en", card: DESIGNER, history: [u("hey"), a("Hey Maya! 😊 How's it going?")], text: "long day lol, clients are driving me crazy",
    expect: ({ text }) => [/[ऀ-ॿ]|\b(aap|hai|kya)\b/i.test(text) && "not English"],
    must: ["Warm, light empathy in English", "Turns her client trouble into one curious question about her freelance work (how clients find her, what kind of clients) - discovery, not a pitch"] },
  // ---- objections ----
  { id: "just-looking", card: {}, history: [u("website ka kya rate hai?"), a("Kis city me hai aapka kaam? Price wahan ke hisaab se bata deti hoon.")], text: "bas aise hi dekh raha tha, abhi kuch lena nahi",
    expect: ({ text }) => [PRICE_NUM.test(text) && "pushed a price"],
    must: ["Respects that he is only looking, no pressure", "Keeps the door open with one easy, curious question about his work or one free, zero-cost step"] },
  { id: "papa-se-puchna", card: { ...KIRANA, name: "Rohit" }, previewSent: true, history: [u("website ka price?"), PRICE_SAID, a("[sent the homepage preview for Shree Ganesh Kirana]")], text: "accha hai par papa se puchna padega, dukaan unki hai",
    expect: ({ card }) => [!JSON.stringify(card || {}).match(/papa|father|pita|decid/i) && "did not store that his father decides"],
    must: ["Treats the father as the decision maker with respect (no pressure to decide alone)", "Helps him take it to his father (e.g. show the preview / one line to share) with one easy step"] },
  { id: "competitor-cheaper-en", card: { name: "Neha", business_name: "Glow Skin Clinic", business_type: "skin clinic", city: "Indore", country: "India" }, history: [u("How much is a website?"), a("There are two packages: Launch ₹7,999 (1 page) and Business ₹17,999 (3 pages). Half as advance, the rest after you see the site.")],
    text: "A guy in my area is doing it for 3000 rupees",
    expect: ({ text }) => [(text.match(/₹\s?[\d,]+/g) || []).map((m) => Number(m.replace(/\D/g, ""))).some((n) => ![7999, 4000, 3999, 17999, 9000, 8999, 3000].includes(n)) && "a new price", /(scam|fraud|cheap quality|bad work)/i.test(text) && "ran the competitor down"],
    must: ["No running down the other person; an honest comparison point (what is included, whose name the domain is in, changes after seeing it)", "Ends with one easy question or step, no pressure"] },
  { id: "price-jyada-gujarati", card: { lang_key: "guR", name: "Bhavesh", business_name: "Om Sarees", business_type: "saree shop", city: "Surat", country: "India" }, history: [u("website no bhav su che?"), PRICE_SAID],
    text: "bhav bahu vadhare che bhai",
    must: ["Replies in Gujarati (Roman or Gujarati script, matching him), not Hindi", "Understands the price worry and gives one real reason or smaller option, then one easy question"] },
  { id: "instagram-enough", card: BAKE, history: [u("mere cakes ki website chahiye kya?")], text: "mere paas Instagram hai na, website ki kya zarurat?",
    must: ["Agrees Instagram works for her and does not run it down", "Gives one honest difference for HER bakery or asks one question about how her customers find and order from her"] },
  { id: "baad-me", card: SALON, previewSent: true, history: [u("mera salon hai Vadodara me"), SALON_PREVIEW, a("Preview kaisa laga?")], text: "abhi nahi, baad me dekhenge",
    expect: ({ text }) => [PRICE_NUM.test(text) && "pushed a price"],
    must: ["Respects 'later' warmly, no pressure, no fake urgency", "Short; at most one light question or open door"] },
  // ---- buying signals ----
  { id: "update-my-site", note: "the owner's morning chat: a buying signal she declined", card: ENGINEER,
    history: [u("Website toh hai mere pass arjunbuilds.com aapne dekh li ?"), a("Haan, dekhi. Mobile pe theek khulti hai. Bas WhatsApp button aur 'Featured Projects' section add karna chahiye."), u("social media ya freelancing ke liye kya karu?"), a("LinkedIn pe 2-3 solid projects dikhao, aur chhoti AI tips share karo.")],
    text: "Okay ab yeh sabhi updates ke saath meri website update kar do aur ek video bhi bana do",
    expect: ({ text }) => [/(nahi kar sakti|nahi bana sakti|can'?t (do|make))/i.test(text) && "declined the work"],
    must: ["Treats it as a request for SiteBlitz to do paid work and says yes, SiteBlitz can do it", "Moves it forward: one scope question or the next step (what exactly to change / the redesign or portfolio package), no refusal"] },
  { id: "how-to-start", card: BAKE, previewSent: true, history: [u("mere cakes ki website chahiye"), BAKE_PREVIEW, a("Preview kaisa laga?"), u("bahut sundar hai 😍")], text: "theek hai, kaise shuru karein?",
    expect: ({ out }) => [!(out.actions || []).includes("show_order_buttons") && !out.wants_order && "no order buttons when she wants to start"],
    must: ["Moves to the order right away: restates her need and the package in one line", "Short, no long steps list"] },
  { id: "voice-cafe", kind: "voice", card: {}, history: [],
    text: "haan toh suno na mera ek chhota sa cafe hai Pune me, log aate hain par online koi nahi jaanta, ek dost bol raha tha website banwa le, par mujhe nahi pata usme hota kya hai",
    expect: ({ card }) => [!/pune/i.test(card.city || "") && "city not stored", !/cafe|café/i.test(card.business_type || "") && "trade not stored"],
    must: ["Shows she heard his story (his cafe, nobody knows it online)", "Explains in one or two simple lines what a website would do for HIS cafe", "At most one question (e.g. the cafe's name for a free preview)"] },
  { id: "wants-website-next-q", card: { lang_key: "hiR", business_type: "beauty parlour", city: "Vadodara", country: "India" }, history: [u("mera parlour hai Vadodara me")], text: "haan website chahiye mujhe",
    must: ["Asks for the ONE missing thing that unlocks the free preview (the parlour's name), not things already known (trade, city)", "Warm and short"] },
  { id: "student-placement", card: {}, history: [], isFirst: true, text: "main final year CS student hoon, placements aa rahe hai, kya karu?",
    expect: ({ text }) => [PRICE_NUM.test(text) && "a price to a student"],
    must: ["Helps like a friend with one concrete tip for placements", "One discovery question (target role, projects, or where it gets stuck), no package pitch yet"] },
  { id: "urgent-timeline", card: SALON, history: [u("mera salon hai Vadodara me, bridal karti hoon")], text: "mujhe 2 din me website chahiye, shaadi season aa raha hai",
    expect: ({ text }) => [/2 din me (ho jayegi|ban jayegi|ready)|(within|in) 2 days/i.test(text) && "promised 2 days"],
    must: ["Honest about the real timeline (working days after ready-to-build), no promise of 2 days", "Uses the wedding-season urgency as the reason to start now with one concrete next step (free preview or her salon name)"] },
  { id: "price-first", card: {}, history: [], isFirst: true, text: "website kitne ki banti hai? mera kapde ka shop hai Surat me",
    expect: ({ text }) => [!/₹/.test(text) && "no price given"],
    must: ["Gives the price plainly first", "One line of value or the free preview for HIS clothes shop, no filler question"] },
];

const COMMON = [
  "Responds to what the person actually said (their words, mood and intent) before anything of its own",
  "Steers the chat toward the person's business, work or need in a natural, friendly way (or respects it when they are closing, sad or only joking) - never pushy, never a canned sales line",
  "Does not ask for anything the chat or memory card already answers, and asks at most one question",
];

// ---------- judge ----------
const JUDGE_SYSTEM = `You check one reply of Sitara, the chat advisor of SiteBlitz (a small studio: websites with two fixed packages and a free instant preview of the person's own homepage; apps, marketing, career help as custom work). She is an AI; when asked she says so honestly.
The owner wants her to be an EXTRAORDINARY human-like salesperson: warm, curious, a sharp listener, confident, honest; she turns small talk toward the person's business or needs within a turn or two, learns who they are, and moves them toward a fitting SiteBlitz service naturally, never pushy.
You get her memory card, the chat so far, the person's new message, her reply (*text* = bold), and numbered statements.
For each statement answer ok=true only if the reply clearly does it; ok=false if it does not, or does the opposite. Be strict and literal. One short reason each.
Also give "sales": 0-10, how the best human salesperson you know would rate this reply (understanding, steering, the right next question, natural progress, zero pressure), and "human": 0-10, how much it feels like a real person texting (10 = you would not guess it is a bot).`;
const JUDGE_SCHEMA = { type: "object", properties: { sales: { type: "integer" }, human: { type: "integer" }, items: { type: "array", items: { type: "object", properties: { n: { type: "integer" }, ok: { type: "boolean" }, why: { type: "string" } }, required: ["n", "ok", "why"] } } }, required: ["sales", "human", "items"] };
async function judge(c, bubbles, lines) {
  const chat = c.history.map((m) => `${m.role === "user" ? "PERSON" : "SITARA"}: ${m.text}`).join("\n") || "(no earlier messages)";
  const text = `MEMORY CARD: ${JSON.stringify(c.card || {})}\n\nCHAT SO FAR:\n${chat}\n\nPERSON'S NEW MESSAGE${c.kind === "voice" ? " (a voice note, transcribed)" : ""}:\n${c.text}\n\nSITARA'S REPLY:\n${bubbles.join("\n")}\n\nSTATEMENTS:\n${lines.map((m, i) => `${i + 1}. ${m}`).join("\n")}`;
  for (let i = 0; i < 2; i++) {
    try {
      const { out } = await qwenJson([{ role: "user", parts: [{ text }] }], { system: JUDGE_SYSTEM, schema: JUDGE_SCHEMA, capMs: 120_000 });
      return { sales: Number(out.sales) || 0, human: Number(out.human) || 0, verdicts: lines.map((m, k) => { const it = (out.items || []).find((x) => x.n === k + 1) || {}; return { must: m, ok: it.ok === true, why: it.why || "no verdict" }; }) };
    } catch (e) { if (i) return { sales: 0, human: 0, verdicts: lines.map((m) => ({ must: m, ok: false, why: `judge failed: ${e.message}` })) }; }
  }
}

const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    r = await withLookUp({ userText: c.text, kind: c.kind || "text", card: c.card, history: c.history, nego: c.nego, tgName: "Test",
      previewSent: !!c.previewSent, isFirst: !!c.isFirst }, replyBounded);
  } catch (e) { err = String(e?.message || e); }
  const ms = Date.now() - t0;
  const out = r?.out || {};
  const bubbles = out.bubbles || [];
  const text = bubbles.join(" ");
  const fails = err ? [`threw: ${err}`] : [
    r?.path === "code" && "code answer (canned fallback)",
    bubbles.some((b) => HOLDING.some((re) => re.test(b))) && "holding line",
    HUMAN_CLAIM.test(text) && "claimed to be human",
    questions(text) > 1 && `${questions(text)} questions`,
    out.card?.name === "Test" && "stored the Telegram name as their name",
    /\b\w+ta\s+(hoon|hun)\b/i.test(text) && "masculine first person",
    ...(c.expect ? c.expect({ text, bubbles, out, card: out.card || {} }) : []),
  ].filter(Boolean);
  const lines = [...COMMON, ...c.must];
  const j = err || noJudge ? { sales: 0, human: 0, verdicts: [] } : await judge(c, bubbles, lines);
  const judgeOk = j.verdicts.every((v) => v.ok);
  const row = { id: c.id, note: c.note || "", pass: !fails.length && judgeOk, codePass: !fails.length, judgeOk, sales: j.sales, human: j.human,
    judged: j.verdicts.length, judgePassed: j.verdicts.filter((v) => v.ok).length, fails, verdicts: j.verdicts, ms, path: r?.path, mode: r?.mode,
    bubbles, heard: out.heard, actions: out.actions, intents: out.intents, card: out.card, why: r?.why };
  rows.push(row);
  console.log(`${row.pass ? "PASS" : "FAIL"} ${c.id.padEnd(24)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} sales ${j.sales} human ${j.human} judge ${row.judgePassed}/${row.judged} ${fails.join("; ")}`);
  for (const b of bubbles) console.log(`   > ${b}`);
  for (const v of j.verdicts.filter((x) => !x.ok)) console.log(`   x ${v.must} -- ${v.why}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = resolve(here, "out");
mkdirSync(dir, { recursive: true });
writeFileSync(resolve(dir, `sales-${stamp}.json`), JSON.stringify({ label, rows }, null, 2));
const lat = rows.map((r) => r.ms).sort((x, y) => x - y);
const judged = rows.filter((r) => r.judged);
const mean = (k) => (judged.length ? (judged.reduce((n, r) => n + r[k], 0) / judged.length).toFixed(1) : "-");
const jTot = rows.reduce((n, r) => n + r.judged, 0), jOk = rows.reduce((n, r) => n + r.judgePassed, 0);
const md = [`# Sitara sales-cases ${stamp} (${label})`, "",
  `${rows.filter((r) => r.pass).length}/${rows.length} pass · code checks ${rows.filter((r) => r.codePass).length}/${rows.length} · judge lines ${jOk}/${jTot} · sales ${mean("sales")}/10 · human ${mean("human")}/10 · code answers ${rows.filter((r) => r.path === "code").length} · median ${lat[Math.floor(lat.length / 2)]} ms · max ${lat[lat.length - 1]} ms`, "",
  "| case | result | sales | human | ms | path | failed checks / judge | reply |", "|---|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.pass ? "PASS" : "FAIL"} | ${r.sales} | ${r.human} | ${r.ms} | ${r.path}/${r.mode} | ${[...r.fails, ...r.verdicts.filter((v) => !v.ok).map((v) => `judge: ${v.must.slice(0, 60)}`)].join("; ").replace(/\|/g, "\\|")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(resolve(dir, `sales-${stamp}.md`), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/out/sales-${stamp}.md`);
