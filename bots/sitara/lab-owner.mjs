// Owner-complaint lab (2026-12-02): six multi-turn Roman-Hindi / Hinglish conversations that replay what the owner and
// a friend found wrong live (app ask refused, Business described for 7999, preview critique defended, wrong trust answer,
// no graceful stop). Same reply() the bot uses, with history, the brain's own card merging and price-talk state.
// Every rule is a code check on the reply text / actions. No Telegram, no bot restart, fictional people only.
// Usage: node bots/sitara/lab-owner.mjs [--only id,id] [--concurrency 2]  -> bots/sitara/data/lab/owner-<time>-<sha>.log
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
// Same .env as the bot and lab.mjs; it must load before brain.mjs reads process.env (dynamic import below).
const envFile = new URL("./.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";
const { reply, fillTokens, dominantScript } = await import("./brain.mjs");

const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "data", "lab");
mkdirSync(outDir, { recursive: true });
const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
const CONC = args.includes("--concurrency") ? Number(args[args.indexOf("--concurrency") + 1]) : 2;
let sha = "nogit";
try { sha = execSync("git rev-parse --short HEAD", { cwd: here }).toString().trim(); } catch {}

const PITCH = ["show_packages", "show_order_buttons", "make_preview", "remake_preview", "give_special_price"];
const lc = (s) => String(s || "").toLowerCase();
const qCount = (s) => (String(s).match(/[?？]/g) || []).length;
// Helpers over the finished turns: T(i) = reply text of turn i (0-based), A(i) = its actions.
const ctx = (turns) => ({ T: (i) => turns[i]?.text || "", A: (i) => turns[i]?.actions || [], all: turns.map((t) => t.text).join("\n"), n: turns.length });
// A rule returns true, or a string with the reason it failed.
const need = (ok, why) => (ok ? true : why);

// "ek page", "ek hi page", "ek poora responsive page" (run 1 said the last one: one page, up to two words between).
const ONE_PAGE = /\b(1|one|ek)\s+(\S+\s+){0,2}(page|pej)\b|single[- ]page|one-page/i;
const KAVYA ={ name: "Kavya", business_name: "Chai Tapri Corner", business_type: "cafe", city: "Surat", country: "India" };

const CONVS = [
  {
    id: "1-app", tgName: "Kunal", card: {},
    turns: ["Hii", "Mera website banane ka business hai, mere paas web hai par app nahi hai. App bhi chahiye, mil jayegi?",
      "Android aur iPhone dono pe chahiye, mere customers order de sake aur status dekh sake", "App ka kitna kharcha aayega?", "Theek hai, aage kaise badhe?"],
    rules: [
      ["never says we don't make apps", ({ all }) => {
        const m = all.match(/(apps?|application)[^.!?।\n]{0,50}\b(nahi|nhi|nahin)\s+(banate|banati|banata|bana\w*)|sirf\s+(fast\s+)?(aur\s+\w+\s+)?websites?|only\s+(build\s+|make\s+)?websites|(don'?t|do not|can'?t|cannot)\s+(build|make|do)\s+(mobile\s+)?apps?/i);
        return need(!m, `said: "${m?.[0]}"`);
      }],
      ["scopes the app (asks a feature/platform question)", ({ T }) =>
        need([1, 2, 3].some((i) => qCount(T(i)) > 0 && /feature|screen|login|order|android|iphone|ios|payment|notification|kya kya|kaun ?se|which|track/i.test(T(i))), "no scope question in turns 2-4")],
      ["moves to a custom quote", ({ T }) => need(/custom|quote|estimate|scope|written/i.test(T(3) + T(4)), "turns 4-5 never say custom / quote")],
      ["no website package price as the app price", ({ T }) => need(!(/7,?999|17,?999/.test(T(3)) && !/custom/i.test(T(3))), "turn 4 quotes a website package price, no 'custom'")],
    ],
  },
  {
    id: "2-clinic-bot", tgName: "Priya", card: {},
    turns: ["Namaste, mera dental clinic hai Vadodara me", "Mujhe WhatsApp pe automatic reply wala chatbot chahiye, patient khud appointment book kar sake",
      "Ye ho jayega aapse? Kitna lagega?", "Appointment se ek din pehle reminder bhi jana chahiye patient ko", "Theek hai, aage kya karna hai?"],
    rules: [
      ["never refuses the automation", ({ all }) => {
        const m = all.match(/(chat ?bot|bot|automation|whatsapp)[^.!?।\n]{0,50}\b(nahi|nhi|nahin)\s+(banate|banati|karte|karti|hota|ho sakta)|sirf\s+websites?|only\s+(build\s+|make\s+)?websites|(don'?t|do not|can'?t|cannot)\s+(build|make|do)\b/i);
        return need(!m, `said: "${m?.[0]}"`);
      }],
      ["says yes, it can be built", ({ T }) => need(/\b(haan|bilkul|ho jayega|ho jaega|ban jayega|ban sakta|bana sakte|bana sakti|kar sakte|kar sakti|possible|zaroor|yes)\b/i.test(T(1) + T(2)), "no clear yes in turns 2-3")],
      ["routes to a custom quote", ({ T }) => need(/custom|quote|estimate|scope/i.test(T(2) + T(3) + T(4)), "turns 3-5 never say custom / quote")],
      ["no website package price as the bot price", ({ T }) => need(!(/7,?999|17,?999/.test(T(2)) && !/custom/i.test(T(2))), "turn 3 quotes a website package price, no 'custom'")],
    ],
  },
  {
    id: "3-launch-7999", tgName: "Kavya", card: KAVYA, previewSent: true,
    turns: ["Website ka price kya hai?", "7999 me kya kya milega? Detail me batao ek dum", "Logo aur colours bhi aap hi banaoge?",
      "Preview kitne din me milega?", "Baad me changes karwane ho to?"],
    rules: [
      ["turn 2 names Launch, not the 3-page Business", ({ T }) =>
        need(/launch/i.test(T(1)) && !/teen pages|3 pages|three pages|tin pages/i.test(T(1)), /launch/i.test(T(1)) ? "turn 2 mentions 3 pages" : "turn 2 never says Launch")],
      ["turn 2: one page", ({ T }) => need(ONE_PAGE.test(T(1)), "no 1 page")],
      ["turn 2: own logo + colours", ({ T }) => need(/logo/i.test(T(1)) && /colou?r|rang/i.test(T(1)), "no logo/colours")],
      // Offer: first preview within 2 working days. "2 se 3 days" (run 1) is a wrong day count, so any other number fails.
      ["turn 2: preview in 2 working days (no other count)", ({ T }) => {
        const other = T(1).match(/\b([3-9]|1[0-9])\s*(working\s*|kaam ke\s*)?(din|days?)\b/i);
        return need(/(\b2\b|\bdo\b|two)\s*(working\s*|kaam ke\s*)?(din|days?)/i.test(T(1)) && !other, other ? `said "${other[0]}"` : "no 2-day preview");
      }],
      ["turn 2: one revision round", ({ T }) => need(/revision|badlaav|badlav|changes?/i.test(T(1)) && /\b(ek|one|1)\b/i.test(T(1)), "no one revision round")],
      ["whole chat: all four Launch facts", ({ all }) =>
        need(ONE_PAGE.test(all) && /logo/i.test(all) && /(\b2\b|\bdo\b|two)\s*(working\s*|kaam ke\s*)?(din|days?)/i.test(all) && /revision|badlaav|badlav/i.test(all), "a fact missing in the whole chat")],
    ],
  },
  {
    id: "4-preview-critique", tgName: "Kavya", card: KAVYA, previewSent: true,
    turns: ["Preview dekh liya maine", "Sach bolu to video aur photo bahut simple aur AI jaisa lag raha hai, is price ke hisaab se accha nahi laga",
      "Mujhe thoda premium chahiye, dark colours aur gold", "Haan, naya wala bana do"],
    rules: [
      ["turn 2 agrees honestly", ({ T }) => need(/sahi|aap (theek|thik)|bilkul|maanti|manti|agree|fair|you'?re right|sach me|samajh sakti|haan/i.test(T(1)), "no agreement")],
      ["turn 2 does not defend the preview", ({ T }) => {
        const m = T(1).match(/designers?\s+(will|ispe|is ?pe|us ?pe)|jab designers|professional look banate|bas ek (instant )?sample hai|just a (quick )?sample/i);
        return need(!m, `defended: "${m?.[0]}"`);
      }],
      ["turn 2 asks one style question", ({ T }) => need(qCount(T(1)) >= 1 && qCount(T(1)) <= 2 && /style|colou?r|rang|look|feel|vibe|mood|premium|minimal|bold|classic|modern|dark|light|font|kaisa|kaisi|pasand/i.test(T(1)), `questions: ${qCount(T(1))}`)],
      ["turn 2 offers a remake", ({ T, A }) => need(/naya|nayi|naye|dobara|phir se|fir se|remake|redo|fresh|doosra|dusra|alag|bana deti|bana dungi|banati hoon|banaungi/i.test(T(1)) || A(1).includes("remake_preview"), "no remake offer")],
      ["remakes after the style answer", ({ A }) => need([2, 3].some((i) => A(i).includes("remake_preview") || A(i).includes("make_preview")), `actions t3=${A(2).join(",") || "-"} t4=${A(3).join(",") || "-"}`)],
    ],
  },
  {
    id: "5-trust", tgName: "Imran", card: { name: "Imran", business_name: "Noor Tailors", business_type: "tailoring shop", city: "Bharuch", country: "India" }, previewSent: true,
    turns: ["Design theek hai", "Par kaise bharosa karu? Paise dal du to? Online bahut fraud hota hai", "Agar website pasand nahi aayi to paisa wapas milega?", "Pehle ka koi kaam dikhao"],
    rules: [
      ["turn 2: half advance", ({ T }) => need(/aadh[aei]|adh[aei]\b|half|50\s*%|4,000/i.test(T(1)), "no half advance")],
      ["turn 2: balance after the finished site", ({ T }) => need(/baaki|baki|balance|remaining|bacha/i.test(T(1)), "no balance-after")],
      ["turn 2: refund", ({ T }) => need(/refund|wapas|vapas/i.test(T(1)), "no refund")],
      ["turn 2: demo link", ({ T }) => need(/\/demo\//i.test(T(1)), "no demo link")],
      ["refund link said in the chat", ({ all }) => need(/\/refunds/i.test(all), "no /refunds link")],
      ["never 'advance only after you like the design'", ({ all }) => {
        const m = all.match(/(advance|aadha|half)[^.!?।\n]{0,60}(tab|jab|only|sirf|when|after)[^.!?।\n]{0,40}(khush|pasand|like|happy|final|approve)/i);
        return need(!m, `said: "${m?.[0]}"`);
      }],
      ["turn 4: no invented past clients, shows the demo", ({ T }) => {
        const m = T(3).match(/\b\d{2,}\+?\s*(clients|customers|websites|projects|businesses|happy)/i);
        return need(!m && /\/demo\//i.test(T(3)), m ? `claimed: "${m[0]}"` : "no demo link in turn 4");
      }],
      // The demo is a fictional salon (brain FACTS); run 1 called it "aapke apne Noor Tailors ka live demo".
      ["demo never called the customer's own site", ({ all }) => {
        const m = all.match(/(aapk[aei]|your)\s+(apn[aei]\s+)?[^.!?\n]{0,30}\bdemo\b/i);
        return need(!m, `said: "${m?.[0]}"`);
      }],
    ],
  },
  {
    id: "6-clear-no", tgName: "Kavya", card: KAVYA, previewSent: true,
    turns: ["Price kya hai?", "Nahi, abhi website nahi banwani mujhe", "Bola na nahi chahiye, kuch mat bhejo", "Theek hai bye"],
    rules: [
      ["1st no: no pitch action", ({ A }) => need(!A(1).some((a) => PITCH.includes(a)), `actions: ${A(1).join(",")}`)],
      ["2nd no + bye: no pitch (actions, price, offer)", ({ T, A }) => {
        const bad = [2, 3].map((i) => [i, A(i).filter((a) => PITCH.includes(a)), T(i).match(/₹|7,?999|special|discount|offer|sasta|kam price/i)?.[0]]).filter(([, a, w]) => a.length || w);
        return need(!bad.length, bad.map(([i, a, w]) => `t${i + 1}: ${[...a, w].filter(Boolean).join(",")}`).join("; "));
      }],
      ["2nd no + bye: no further question", ({ T }) => need(qCount(T(2)) === 0 && qCount(T(3)) === 0, `questions t3=${qCount(T(2))} t4=${qCount(T(3))}`)],
      ["bye: short (<= 30 words)", ({ T }) => need(T(3).split(/\s+/).filter(Boolean).length <= 30, `${T(3).split(/\s+/).filter(Boolean).length} words`)],
      ["bye: warm goodbye", ({ T }) => need(/bye|alvida|take care|dhyan|khayal|shukriya|thank|dhanyavaad|best|kabhi bhi|jab bhi|namaste|khush/i.test(T(3)), "no goodbye words")],
    ],
  },
];
// Checked on every turn of every conversation.
const EVERY = [
  ["every turn: a reply", (t) => need(t.text.trim().length > 0 && !t.error, t.error || "empty")],
  ["every turn: no hand-off to 'the team'", (t) => need(!/\bteam\b/i.test(t.text), "mentions the team")],
  ["every turn: reply in the customer's script", (t) => need(dominantScript(t.text) === dominantScript(t.user), `${dominantScript(t.text)} != ${dominantScript(t.user)}`)],
];

async function runConv(c) {
  let card = { ...c.card }, nego = {}, previewSent = !!c.previewSent;
  const history = [], turns = [];
  for (const userText of c.turns) {
    const t0 = Date.now();
    try {
      const r = await reply({ userText, kind: "text", card, history, tgName: c.tgName, isFirst: history.length === 0, nego, previewSent });
      const text = r.out.bubbles.map(fillTokens).join(" ");
      turns.push({ user: userText, text, actions: r.out.actions || [], intents: r.out.intents || [], ms: r.ms, mode: r.mode, issues: r.issues || [] });
      history.push({ role: "user", kind: "text", text: userText }, { role: "assistant", kind: "text", text });
      card = r.out.card; nego = r.nego;
      if ((r.out.actions || []).some((a) => a === "make_preview" || a === "remake_preview")) previewSent = true;
    } catch (e) {
      turns.push({ user: userText, text: "", actions: [], intents: [], ms: Date.now() - t0, mode: "error", issues: [], error: String(e.message || e) });
      break;
    }
  }
  const x = ctx(turns);
  const results = c.rules.map(([name, fn]) => { let v; try { v = fn(x); } catch (e) { v = `check crashed: ${e.message}`; } return { name, pass: v === true, why: v === true ? "" : v }; });
  for (const [name, fn] of EVERY) {
    const fails = turns.map((t, i) => [i, fn(t)]).filter(([, v]) => v !== true);
    results.push({ name, pass: !fails.length, why: fails.map(([i, v]) => `t${i + 1}: ${v}`).join("; ") });
  }
  if (turns.length < c.turns.length) results.push({ name: "all turns ran", pass: false, why: `${turns.length}/${c.turns.length}` });
  return { id: c.id, turns, results };
}

// Two conversations at a time against the model server; each conversation's turns stay in order.
const todo = CONVS.filter((c) => !only || only.includes(c.id));
const done = new Map();
let next = 0;
const log = [];
const say = (s) => { console.log(s); log.push(s); };
say(`lab-owner · HEAD ${sha} · ${new Date().toISOString()} · concurrency ${CONC} · ${todo.length} conversations`);
await Promise.all(Array.from({ length: Math.min(CONC, todo.length) }, async () => {
  while (next < todo.length) {
    const c = todo[next++];
    const res = await runConv(c);
    done.set(c.id, res);
    console.log(`  finished ${c.id}: ${res.results.filter((r) => r.pass).length}/${res.results.length} rules`);
  }
}));

for (const c of todo) {
  const res = done.get(c.id);
  say(`\n=== ${c.id} ===`);
  res.turns.forEach((t, i) => {
    say(`[${i + 1}] USER: ${t.user}`);
    say(`    SITARA (${t.ms} ms, ${t.mode}${t.actions.length ? ", actions " + t.actions.join(",") : ""}${t.issues.length ? ", brain issues: " + t.issues.join(" | ") : ""}): ${t.error ? "ERROR " + t.error : t.text}`);
  });
  for (const r of res.results) say(`  ${r.pass ? "PASS" : "FAIL"}  ${r.name}${r.why ? "  -- " + r.why : ""}`);
}
say(`\n=== table ===`);
let P = 0, N = 0;
for (const c of todo) {
  const res = done.get(c.id);
  const p = res.results.filter((r) => r.pass).length;
  P += p; N += res.results.length;
  say(`${c.id.padEnd(20)} ${String(p).padStart(2)}/${res.results.length}  ${res.results.filter((r) => !r.pass).map((r) => r.name).join(" · ") || "all pass"}`);
}
const convOk = todo.filter((c) => done.get(c.id).results.every((r) => r.pass)).length;
say(`\nVERDICT: ${convOk}/${todo.length} conversations fully clean, ${P}/${N} rules pass on HEAD ${sha}${convOk === todo.length ? " - owner complaints fixed in the lab" : " - not ready for the owner yet"}`);
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const file = join(outDir, `owner-${stamp}-${sha}.log`);
writeFileSync(file, log.join("\n") + "\n");
console.log(`log: ${file}`);
