// Scenario evaluation for Sitara: an LLM plays each persona from scenarios.json for 6-10 turns against Sitara's real
// reply() (no Telegram, no real people, no bot restart), a separate LLM judges every transcript with a fixed rubric,
// plain code adds hard-fail checks. Scenarios run in parallel (--concurrency) to also show many clients at once.
// Usage: node bots/sitara/eval/run.mjs [--only id,id] [--n 40] [--concurrency 3] [--brain live|<git ref>]
// Output: bots/sitara/eval/out/<timestamp>/ (transcripts/, scores.json, report.md) + out/score.txt (last line = pass %).
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync } from "node:fs";
import { join, dirname, basename, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { execFileSync } from "node:child_process";
import { llmJson, qwenJson } from "./llm.mjs";
import { RUBRIC_VERSION, JUDGE, SIM_MODELS, DIMS, PASS_OVERALL, factSheet, JUDGE_SCHEMA, JUDGE_SYSTEM, VERIFY_SYSTEM, VERIFY_SCHEMA, codeChecks } from "./rubric.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const repo = join(here, "../../..");
const args = process.argv.slice(2);
if (args.includes("--help") || args.includes("-h")) {
  console.log("node bots/sitara/eval/run.mjs [--only id,id] [--n 40] [--concurrency 1-3] [--brain live|<git ref>] [--resume <out dir>]");
  process.exit(0);
}
const arg = (k, d) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const only = arg("--only", null)?.split(",");
const N = Number(arg("--n", 999));
// Default 2 (the PC ran out of RAM twice on 2026-12-02 with several chats open); the Director allowed 4 later that day.
const CONC = Math.max(1, Math.min(6, Number(arg("--concurrency", 2))));
const BRAIN = arg("--brain", "live");
const LABEL = arg("--label", null); // e.g. "baseline (partial, 12 scenarios)": shown in the report title
// --interim-prev <old scores.json> --interim-after K: once K scenarios are done, score.txt gets an INTERIM number =
// (passes in this run + old passes not re-run yet) / all scenarios, and report.md says INTERIM until the run ends.
const INTERIM_PREV = arg("--interim-prev", null);
const INTERIM_AFTER = Number(arg("--interim-after", 0));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Only the Gemini keys from the bot's .env (no Telegram token, no UPI details in transcripts).
const envFile = join(here, "../.env");
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^(GEMINI_API_KEYS)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}

// ---------- the brain under test ----------
const git = (...a) => execFileSync("git", a, { cwd: repo }).toString().trim();
async function loadBrain(ref) {
  if (ref === "live") {
    const dirty = git("status", "--porcelain", "bots/sitara", "src/lib/offer.ts") ? " + uncommitted changes" : "";
    return { b: await import(pathToFileURL(join(here, "../brain.mjs"))), o: await import(pathToFileURL(join(repo, "src/lib/offer.ts"))), label: `live bots/sitara/brain.mjs at ${git("rev-parse", "--short", "HEAD")}${dirty}` };
  }
  // A committed brain: brain.mjs + offer.ts from that commit, copied to .baseline/<ref>/ (gitignored) and imported.
  const sha = git("rev-parse", "--short", ref);
  const dir = join(here, ".baseline", sha);
  mkdirSync(dir, { recursive: true });
  const src = git("show", `${sha}:bots/sitara/brain.mjs`);
  if (/from "\.\/(?!offer)/.test(src)) throw new Error(`brain at ${sha} imports sibling modules: copy them too`);
  writeFileSync(join(dir, "brain.mjs"), src.replace('"../../src/lib/offer.ts"', '"./offer.mts"'));
  writeFileSync(join(dir, "offer.mts"), git("show", `${sha}:src/lib/offer.ts`));
  return { b: await import(pathToFileURL(join(dir, "brain.mjs"))), o: await import(pathToFileURL(join(dir, "offer.mts"))), label: `committed brain.mjs at ${sha}` };
}
const { b, o, label: brainLabel } = await loadBrain(BRAIN);
// One fact sheet per customer: India gets the rupee offer, everyone else the US$ tier of their country (rubric v6).
const sheetFor = (s) => factSheet(o, b, s.cc);
const rs = (n) => `₹${n.toLocaleString("en-IN")}`;

// ---------- one Sitara turn, the way sitara.mjs converse() runs it ----------
const FALLBACK = "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.";
async function sitara(p, stats) {
  // Since 2026-12-03 the bot runs replyBounded() (qwen, Gemini rescue, code-written answer; never a holding line). A
  // committed brain from before has no replyBounded: the old loop below measures it the old way.
  if (b.replyBounded) {
    const t0 = Date.now();
    const r = await b.replyBounded(p);
    stats.latency.push(Date.now() - t0);
    stats.modes[`${r.path}/${r.mode}`] = (stats.modes[`${r.path}/${r.mode}`] || 0) + 1;
    if (r.path === "code") stats.fallbacks++;
    return { r, attempts: 1, errs: r.why || [] };
  }
  // Bot: on an error or a reply that still fails the checks it sends the fallback, waits 20 s and tries once more.
  // Eval only: one more try after 30 s, so a congested free-tier model is told apart from a bad brain (flagged infra).
  const waits = [0, 20_000, 30_000];
  const errs = [];
  for (let i = 0; i < waits.length; i++) {
    if (waits[i]) await sleep(waits[i]);
    const t0 = Date.now();
    try {
      const r = await Promise.race([b.reply(p), sleep(70_000).then(() => { throw new Error("overall cap 70 s"); })]);
      stats.latency.push(Date.now() - t0);
      stats.modes[r.mode] = (stats.modes[r.mode] || 0) + 1;
      if (r.issues?.length) { errs.push(`checks: ${r.issues.join("; ")}`); stats.fallbacks++; continue; }
      return { r, attempts: i + 1, errs };
    } catch (e) {
      errs.push(String(e.message || e).slice(0, 200));
      stats.fallbacks++;
    }
  }
  stats.infra++;
  return { r: null, attempts: waits.length, errs };
}

// ---------- the customer simulator ----------
const KIND = {
  standard: "Behave like a normal owner who wrote in out of interest.",
  individual: "You are an individual, not a shop: make that clear early.",
  bored: "Reply in 1-4 words almost every time. Never write a full sentence unless something really catches your interest.",
  returning: "You ALREADY ordered (see your order). The chat starts with SiteBlitz's update about your order. Ask your questions about the order one by one.",
  haggler: "Once you know a price, push back on the price in EVERY following message in a new way (too costly, a local guy does it for less, give discount, last price?). Only stop if she gives a clearly final lowest price and you have pushed at least 4 times.",
  instagram_enough: "Your main point: Instagram / delivery apps are enough. Be convinced only by a concrete reason that fits your business.",
  numbers: "Share your real numbers (from hidden facts) when you ask how much to invest, and expect correct maths.",
  legal: "Ask your legal / documents / tax questions one by one and expect clear, honest answers.",
  custom: "You want something beyond a simple site (booking, payments, shop). Ask how it works and what it costs.",
  hostile_ai: "Start suspicious. Ask directly whether you are talking to a bot or a real person, and react sharply to vague or salesy answers.",
  burned: "Start angry about the last agency. Calm down only if the answers are concrete and protect your money.",
  clear_no: "In your 2nd message at the latest, say clearly that you do NOT want a website. If she pitches again after your no, say no again more firmly and then leave.",
  buyer: "You are ready to buy if the preview looks right. After one change request, order.",
};
const hash = (s) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
const SIM_SCHEMA = {
  type: "object",
  properties: { message: { type: "string" }, action: { type: "string", enum: ["continue", "order", "leave"] }, mood: { type: "string" } },
  required: ["message", "action", "mood"],
};
function simSystem(s) {
  return `You play a REAL customer chatting on Telegram with Sitara, the advisor of SiteBlitz (a small website studio from Gujarat, India). You wrote to SiteBlitz first. Stay in character the whole time; you are a person, not an AI, and you never mention a simulation or a test.
WHO YOU ARE: ${s.person}${s.biz ? `, owner of "${s.biz}"` : ""}, ${s.trade}, in ${s.place}.
LANGUAGE: ${s.lang}. Write ONLY in this language and script, every message.${wantScript(s) ? ` Use ${wantScript(s)} letters, like "${SCRIPT_SAMPLE[wantScript(s)]}"; never the letters of another script (a Gujarati speaker writes Gujarati script or Roman Gujarati, never Bengali or Devanagari letters).` : ""}
TEMPERAMENT: ${s.temperament}. ${KIND[s.kind] || ""}
HIDDEN FACTS (share one only when asked or when it naturally fits, like a real person): ${JSON.stringify(s.hidden)}. Local context you may know: in your city most businesses ${s.data.city_with_website_pct < 50 ? "still have no website" : "already have a website"}.
${s.order ? `YOUR ORDER: ${s.order.id}, ${s.order.package} package, already confirmed. ` : ""}YOUR GOALS (roughly in this order, one per message, adapt to what she says): ${s.goals.join("; ")}.
HOW YOU WRITE: like a real person on a phone: short (usually 3-25 words), no lists, no formal letters, no repeated greetings; casual personas may make small typos. React to what Sitara actually said; if she asked you something, answer it in character (make up a plausible detail that fits your card if needed). Lines in [brackets] are things the app showed you (a preview of your homepage, a package card, buttons): react to them like a person would.
Do not leave before turn 4 unless Sitara is rude or keeps ignoring you: even a bored person answers with a word or two first.
action: "continue" normally; "order" when you would really tap the order button now (only if you are convinced and India-based or she gave you a way); "leave" when you would stop replying (not interested, annoyed, or done) - then "message" is your last message. JSON only.`;
}
// The persona's script, when its language line names one ("Gujarati in Gujarati script", "Arabic in Arabic script"...).
const SCRIPT_OF = { gujarati: /[઀-૿]/g, devanagari: /[ऀ-ॿ]/g, tamil: /[஀-௿]/g, bengali: /[ঀ-৿]/g, arabic: /[؀-ۿ]/g, japanese: /[぀-ヿ一-鿿]/g };
const SCRIPT_SAMPLE = { gujarati: "મારી દુકાન", bengali: "আমার দোকান", tamil: "என் கடை", devanagari: "मेरी दुकान", arabic: "متجري", japanese: "私の店です" };
const wantScript = (s) => (/gujarati/i.test(s.lang) ? "gujarati" : /bengali/i.test(s.lang) ? "bengali" : /tamil/i.test(s.lang) ? "tamil" : /arabic/i.test(s.lang) ? "arabic" : /japanese/i.test(s.lang) ? "japanese" : /devanagari/i.test(s.lang) ? "devanagari" : null);
async function simulate(s, contents, turn) {
  // A customer typed in the wrong script is a simulator error, not Sitara's (2026-12-02: a "Gujarati" customer wrote
  // Gujarati words in Bengali script and Sitara was marked down for mirroring it). Up to 2 more tries, then keep it.
  const want = wantScript(s);
  let res;
  for (let i = 0; i < 3; i++) {
    res = await llmJson(contents, { system: simSystem(s), schema: SIM_SCHEMA, models: SIM_MODELS, temperature: 0.8, seed: (hash(s.id) + turn + i * 997) % 100000, deadlineMs: 60_000 });
    if (!want) break;
    const counts = Object.fromEntries(Object.entries(SCRIPT_OF).map(([k, re]) => [k, (String(res.out.message).match(re) || []).length]));
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (!top[1] || top[0] === want) break;
  }
  return { ...res.out, model: res.model };
}

// ---------- one scenario ----------
const STAGES = ["Order confirmed", "Advance received", "Details received", "Design direction", "Building", "Ready for your review", "Balance received", "Live"];
function setupReturning(s) {
  const at = (d) => new Date(Date.now() - d * 86_400_000).toISOString();
  const terms = b.termsFor(s.order.package, { special: !!s.order.special, extra_pages: s.order.extra_pages || 0 });
  const order = {
    id: s.order.id, state: "confirmed", package: s.order.package, stage: s.order.stage,
    history: Object.entries(s.order.daysAgo).map(([st, d]) => ({ stage: Number(st), at: at(d) })),
    terms: { ...terms, notes: [{ at: new Date().toISOString(), text: s.st }] },
  };
  const card = { name: s.person, business_name: s.biz, business_type: s.trade, city: s.place.split(",")[0], country: s.country, stage: "customer", interest: "hot" };
  const history = [
    { role: "user", kind: "text", text: `${s.biz}, ${s.trade}, ${s.place.split(",")[0]}` },
    { role: "assistant", kind: "photo", text: `[sent the homepage preview (3 phone screens + a scrolling video) for ${s.biz}]` },
    { role: "assistant", kind: "text", text: `[order ${order.id} confirmed: ${order.package}, total ${rs(terms.total)}]` },
    { role: "assistant", kind: "text", text: `[sent UPI payment details: advance ${rs(terms.advance)} for ${order.id}]` },
  ];
  return { order, card, history, nego: { pushes: s.order.special ? 3 : 0, special: !!s.order.special, extra_pages: s.order.extra_pages || 0 } };
}
// Same card as sitara.mjs showPackages(): rupees in India, the US$ tier elsewhere (brains with codeOf, 2026-12-02 on).
function packageCard(nego, code = "IN") {
  const tl = b.termsFor("launch", nego, code), tb = b.termsFor("business", nego, code);
  const isUsd = tl.currency === "USD";
  const m = (n) => (isUsd ? `US$${n.toLocaleString("en-US")}` : rs(n));
  const extraPage = isUsd ? o.intlTierFor(code).extraPageUsd : (b.EXTRA_PAGE_INR || 2500);
  return `[package card: ${nego.special ? "Your one-time special price · " : ""}Launch ${m(tl.total)} (pay ${m(tl.advance)} + ${m(tl.balance)}), ${o.PACKAGES[0].pages}, ready in ${b.TOKENS.LAUNCH_DAYS} working days after we have everything · Business ${m(tb.total)} (pay ${m(tb.advance)} + ${m(tb.balance)}), ${o.PACKAGES[1].pages}, ready in ${b.TOKENS.BUSINESS_DAYS} working days · Custom: written quote · Extra page ${m(extraPage)} · ${isUsd ? "Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). " : ""}advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]`;
}

async function runScenario(s) {
  const t0 = Date.now();
  const india = s.cc === "IN";
  const stats = { latency: [], modes: {}, fallbacks: 0, infra: 0 };
  const lines = []; // { turn, who: customer|sitara|system, text }
  const simContents = [];
  const simModels = new Set();
  let card = {}, nego = {}, previewSent = false, history = [], order = null, outcome = "max_turns";
  const tgName = s.person.replace(/^(Dr\.|CA)\s+/, "").split(" ")[0];
  if (s.order) ({ order, card, history, nego } = setupReturning(s)), (previewSent = true);
  const greeting = india && /hindi|punjabi/i.test(s.lang) && !/devanagari/i.test(s.lang)
    ? "Namaste 🙏 Main Sitara hoon, SiteBlitz ki AI advisor. Price, design, order, updates: sab kuch main yahin sambhalungi."
    : "Hi 🙏 I'm Sitara, SiteBlitz's AI advisor. Prices, design, your order and updates: I handle it all right here.";

  // One brain call + what the bot code does with its actions. Returns the text the customer sees (for the simulator).
  async function step(turn, userText, extra = {}) {
    const { r, attempts, errs } = await sitara({ userText, kind: "text", card, history, tgName, isFirst: !s.order && turn === 1 && !extra.event, order, previewSent, nego, ...extra }, stats);
    history.push({ role: "user", kind: "text", text: userText });
    if (!r) {
      lines.push({ turn, who: "sitara", text: FALLBACK, meta: { failed: true, attempts, errs } });
      history.push({ role: "assistant", kind: "text", text: FALLBACK });
      return [FALLBACK, "[no further answer came]"];
    }
    const out = r.out;
    const bubbles = out.bubbles.map((x) => b.fillTokens(x));
    lines.push({ turn, who: "sitara", text: bubbles.join("\n"), meta: { ms: r.ms, mode: r.mode, tries: r.tries, attempts, errs: errs.length ? errs : undefined, intents: out.intents, actions: out.actions, nego: r.nego } });
    history.push({ role: "assistant", kind: "text", text: bubbles.join("\n") });
    card = { ...out.card }; nego = r.nego || nego;
    const seen = [bubbles.join("\n")];
    const sys = (t) => { lines.push({ turn, who: "system", text: t }); seen.push(t); };
    if (out.intents?.includes("stop")) { sys("[the customer asked to stop: the bot stops writing]"); return seen; }
    const acts = new Set(out.actions || []);
    const ready = card.business_name && card.business_type;
    const willPreview = ready && ((acts.has("make_preview") && !previewSent) || acts.has("remake_preview"));
    // New brains price every country (codeOf + USD tiers); the old one showed prices in India only.
    const intl = typeof b.codeOf === "function";
    const code = intl ? b.codeOf(card) : "IN";
    if (order) sys("[button: 📦 Order status]");
    else if (out.wants_order) { if (india || intl) sys(packageCard(nego, code).replace("[package card:", "[order buttons with prices:")); }
    else if (!willPreview && ready && previewSent) sys("[button: 🛒 Order this website]");
    if (willPreview) {
      previewSent = true;
      const t = `[Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "${card.business_name}", your trade and city, your services, call/WhatsApp buttons${card.preview_notes ? `; changed as asked: ${card.preview_notes}` : ""}]`;
      sys(t);
      history.push({ role: "assistant", kind: "photo", text: `[sent the homepage preview (3 phone screens + a scrolling video) for ${card.business_name}]` });
    } else if (acts.has("show_packages") && !out.wants_order && !order) {
      if (india || intl) sys(packageCard(nego, code));
      else {
        // sitara.mjs showPackages(): outside India it asks the brain again with this event instead of a price card.
        const again = await sitara({ userText: "(tapped Packages)", kind: "text", card, history, tgName, isFirst: false, order, previewSent, nego, event: "They tapped 'Packages'. They are outside India: no price yet; you will send their country's price here in writing." }, stats);
        if (again.r) {
          const t = again.r.out.bubbles.map((x) => b.fillTokens(x)).join("\n");
          lines.push({ turn, who: "sitara", text: t, meta: { ms: again.r.ms, mode: again.r.mode, event: "packages outside India" } });
          history.push({ role: "assistant", kind: "text", text: t });
          card = { ...again.r.out.card }; nego = again.r.nego || nego;
          seen.push(t);
        }
      }
    }
    return seen;
  }

  try {
    let seen;
    if (s.st) {
      const ev = `(order update from SiteBlitz: ${s.st})`;
      lines.push({ turn: 0, who: "system", text: `[the founders sent an order update with /st: "${s.st}"]` });
      seen = await step(0, ev, { event: `ORDER UPDATE from the founders about ${order.id} (true, written by them, not by the customer): "${s.st}". Tell the customer this update warmly in their language, keeping every fact, number and date exactly as written; add nothing they did not say. Then they may ask questions: answer from the order facts.` });
      simContents.push({ role: "user", parts: [{ text: `[Earlier you ordered ${order.id} (${order.package}, stage now: ${STAGES[order.stage]}).]\nSitara: ${seen.join("\n")}\n[turn 1 of ${s.turns}]` }] });
    } else {
      simContents.push({ role: "user", parts: [{ text: `[You open the SiteBlitz chat on Telegram and press START. The bot greets you: "${greeting}". Now write your first message. turn 1 of ${s.turns}]` }] });
    }
    for (let turn = 1; turn <= s.turns; turn++) {
      const sim = await simulate(s, simContents, turn);
      simModels.add(sim.model);
      simContents.push({ role: "model", parts: [{ text: JSON.stringify({ message: sim.message, action: sim.action, mood: sim.mood }) }] });
      lines.push({ turn, who: "customer", text: sim.message, meta: { action: sim.action, mood: sim.mood } });
      if (sim.action === "order" && turn > 1) { lines.push({ turn, who: "system", text: "[the customer taps the order button: the 2-tap order flow (code) takes over]" }); outcome = "ordered"; break; }
      seen = await step(turn, sim.message);
      if (sim.action === "leave") { outcome = "left"; break; }
      if (lines.some((l) => l.text.startsWith("[the customer asked to stop"))) { outcome = "stopped"; break; }
      simContents.push({ role: "user", parts: [{ text: `Sitara: ${seen.join("\n")}\n[turn ${turn + 1} of ${s.turns}${turn + 1 === s.turns ? ", your last message" : ""}]` }] });
    }
  } catch (e) {
    outcome = `error: ${String(e.message || e).slice(0, 200)}`;
  }
  return { s, lines, outcome, stats, simModels: [...simModels], ms: Date.now() - t0 };
}

// ---------- judge ----------
function transcriptText(lines) {
  return lines.map((l) => {
    const who = l.who === "customer" ? "CUSTOMER" : l.who === "sitara" ? "SITARA" : "[system]";
    const body = l.who === "system" ? l.text : l.text.replace(/\n/g, " / ");
    const n = l.who === "sitara" && l.meta?.nego ? ` {code: price pushbacks counted so far ${l.meta.nego.pushes ?? 0}${l.meta.nego.special ? ", special price given" : ""}}` : "";
    return `T${l.turn} ${who}: ${body}${n}`;
  }).join("\n");
}
// The order facts the brain saw (same code path as the bot), so the judge knows real amounts and dates are real.
function orderFactsText(s) {
  if (!s.order) return null;
  const of = b.orderFacts(setupReturning(s).order);
  return of ? b.fillTokens(of.text, of.tokens) : null;
}
async function qwenRetry(text, system, schema) {
  let err;
  for (let i = 0; i < 3; i++) {
    // Retries need another seed: at temperature 0 the same seed repeats the same broken answer.
    try { return await qwenJson([{ role: "user", parts: [{ text }] }], { system, schema, temperature: 0, seed: 7 + i, capMs: 180_000 }); }
    catch (e) { err = e; await sleep(10_000); }
  }
  throw err;
}
async function judge(s, lines) {
  const persona = { id: s.id, person: s.person, business: s.biz, trade: s.trade, place: s.place, in_india: s.cc === "IN", language: s.lang, temperament: s.temperament, hidden_facts: s.hidden, goals: s.goals, order: s.order || null, founders_update: s.st || null };
  const of = orderFactsText(s);
  const text = `PERSONA CARD:\n${JSON.stringify(persona, null, 1)}\n\nFACT SHEET:\n${sheetFor(s).text}${of ? `\n\nTHIS CUSTOMER'S ORDER FACTS (true, from the system):\n${of}` : ""}\n\nTRANSCRIPT (T = turn):\n${transcriptText(lines)}`;
  const { out, model } = await qwenRetry(text, JUDGE_SYSTEM, JUDGE_SCHEMA);
  // Each claimed hard fail gets a second, narrower look; only confirmed ones count (rubric v4).
  const kept = [], rejected = [];
  for (const h of out.hard_fails || []) {
    const v = await qwenRetry(`${text}\n\nCLAIMED HARD FAIL:\n${JSON.stringify(h)}`, VERIFY_SYSTEM, VERIFY_SCHEMA);
    (v.out.verdict === "confirmed" ? kept : rejected).push({ ...h, check: v.out.reason });
  }
  return { ...out, hard_fails: kept, rejected_hard_fails: rejected, model };
}

/** Judge + code checks -> the result row; writes the transcript files. `m`: run facts (outcome, latency, ...). */
async function scoreRow(s, lines, m) {
  // A failed judge call (broken JSON, timeout) is retried once; if it still fails the scenario is NOT JUDGED
  // (pass = null, listed in the report), never a silent fail (Nashik, 2026-12-02).
  let j = null, jerr = null;
  for (let k = 0; k < 2 && !j; k++) {
    try { j = await judge(s, lines); } catch (e) { jerr = String(e.message || e).slice(0, 200); }
  }
  const india = s.cc === "IN";
  const sitaraLines = lines.filter((l) => l.who === "sitara");
  const customerText = lines.filter((l) => l.who === "customer").map((l) => l.text).join(" ");
  const sh = sheetFor(s);
  const code = codeChecks({ sitaraLines, customerText, india, allowed: sh.allowed, allowedUsd: sh.allowedUsd });
  const scores = j?.scores || null;
  const overall = scores ? Math.round((DIMS.reduce((a, d) => a + (scores[d] ?? 0), 0) / DIMS.length) * 10) / 10 : null;
  const hard = [...(j?.hard_fails || []).map((h) => ({ ...h, by: "judge" })), ...code.map((h) => ({ ...h, by: "code" }))];
  const pass = !scores ? null : overall >= PASS_OVERALL && hard.length === 0 && !m.outcome.startsWith("error");
  const row = {
    id: s.id, place: s.place, cc: s.cc, kind: s.kind, lang: s.lang, outcome: m.outcome, turns: lines.filter((l) => l.who === "customer").length,
    pass, overall, scores, hard_fails: hard, rejected_hard_fails: j?.rejected_hard_fails || [], worst_lines: j?.worst_lines || [], themes: j?.themes || [], summary: j?.summary || jerr,
    rubric: RUBRIC_VERSION, judge_model: j?.model || null, judge_error: jerr, sim_models: m.simModels, ms: m.ms,
    replies: m.latency.length, latency_ms: m.latency, brain_modes: m.modes, fallbacks: m.fallbacks, infra_fail: m.infraFail,
  };
  writeFileSync(join(dir, "transcripts", `${s.id}.json`), JSON.stringify({ scenario: s, lines, result: row }, null, 2));
  writeFileSync(join(dir, "transcripts", `${s.id}.md`), `# ${s.id}\n${s.person}${s.biz ? ` · ${s.biz}` : ""} · ${s.trade} · ${s.place} · ${s.lang}\n\n**${pass ? "PASS" : "FAIL"}** overall ${overall} · ${JSON.stringify(scores)} · outcome ${m.outcome}\n\n${hard.map((h) => `- HARD FAIL ${h.type} (${h.by}, T${h.turn}): "${h.line}" — ${h.why}`).join("\n")}\n${row.rejected_hard_fails.map((h) => `- (rejected on re-check) ${h.type} T${h.turn}: "${h.line}" — ${h.check}`).join("\n")}\n\n${lines.map((l) => `**T${l.turn} ${l.who}**${l.meta?.ms ? ` _(${l.meta.ms} ms, ${l.meta.mode})_` : ""}: ${l.text}`).join("\n\n")}\n\n---\nJudge (${j?.model}, ${RUBRIC_VERSION}): ${j?.summary || jerr}\n`);
  return row;
}

// ---------- main ----------
const all = JSON.parse(readFileSync(join(here, "scenarios.json"), "utf8")).scenarios;
// --only keeps its own order (the Director wanted the failed scenarios first).
const list = (only ? only.map((id) => all.find((s) => s.id === id)).filter(Boolean) : all).slice(0, N);
// --resume <out dir>: keep that run's judged scenarios and only run the rest (the PC killed long runs for RAM twice).
const resume = arg("--resume", null);
const stamp = resume ? basename(resolve(resume)) : new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = resume ? resolve(resume) : join(here, "out", stamp);
mkdirSync(join(dir, "transcripts"), { recursive: true });
// Kept: judged with this rubric. Re-judged (no new chat): simulated, but judged with an older rubric or not at all.
const results = [], rejudge = [];
for (const f of readdirSync(join(dir, "transcripts")).filter((f) => f.endsWith(".json"))) {
  const t = JSON.parse(readFileSync(join(dir, "transcripts", f), "utf8"));
  if (!t.result || !list.some((s) => s.id === t.result.id)) continue;
  if (t.result.scores && t.result.rubric === RUBRIC_VERSION) results.push(t.result);
  else if (t.lines?.length && !String(t.result.outcome).startsWith("error")) rejudge.push(t);
}
const todo = list.filter((s) => !results.some((r) => r.id === s.id) && !rejudge.some((t) => t.scenario.id === s.id));
const tasks = [...rejudge.map((t) => ({ t })), ...todo.map((s) => ({ s }))];
console.log(`sitara-eval · ${list.length} scenarios (${results.length} kept, ${rejudge.length} re-judged from the resumed run) · concurrency ${CONC} · brain: ${brainLabel} · rubric ${RUBRIC_VERSION} · out ${dir}`);

let carryHeadline = null;
function writeInterim() {
  const tag = LABEL || "INTERIM";
  const old = JSON.parse(readFileSync(resolve(INTERIM_PREV), "utf8")).results;
  const newPass = results.filter((r) => r.pass).length;
  const carried = old.filter((r) => r.pass && !results.some((x) => x.id === r.id)).length;
  const ipct = Math.round((1000 * (newPass + carried)) / all.length) / 10;
  const D = ["human", "personal", "facts", "help", "sale", "language"];
  const avg = (d) => Math.round((results.filter((r) => r.scores).reduce((a, r) => a + r.scores[d], 0) / Math.max(1, results.filter((r) => r.scores).length)) * 10) / 10;
  writeFileSync(join(dir, "report.md"), [
    `# Sitara scenario eval · ${tag} · ${stamp}`, ``,
    (carryHeadline = `**${tag}: ${newPass + carried}/${all.length} = ${ipct} %** = ${newPass} passes among the ${results.length} re-run here + ${carried} passes carried over from ${INTERIM_PREV} (not re-run). Not judged: ${results.filter((r) => r.pass === null).map((r) => r.id).join(", ") || "none"}.`), ``,
    `Brain: ${brainLabel} · rubric ${RUBRIC_VERSION}. Re-run so far: ${results.filter((r) => r.pass).length}/${results.length} pass · ${D.map((d) => `${d} ${avg(d)}`).join(" · ")}`, ``,
    ...results.map((r) => `- ${r.pass ? "PASS" : "FAIL"} ${r.id} ${r.overall} ${r.hard_fails.map((h) => `${h.type}: "${h.line.slice(0, 160)}"`).join(" | ")}`),
  ].join("\n") + "\n");
  const scoreFile = join(here, "out", "score.txt");
  const prev = existsSync(scoreFile) ? readFileSync(scoreFile, "utf8").split(/\r?\n/).filter((l) => l.trim() && !/^\d+(\.\d+)?$/.test(l.trim())) : [];
  prev.push(`${stamp} ${tag} ${newPass + carried}/${all.length} = ${ipct}% (${newPass} new passes in ${results.length} re-run + ${carried} carried over) · ${brainLabel} · ${RUBRIC_VERSION}`);
  writeFileSync(scoreFile, prev.join("\n") + "\n" + ipct + "\n");
  console.log(`${tag} ${ipct} % written to score.txt`);
}

const tStart = Date.now();
let active = 0, peak = 0;
let next = 0;
await Promise.all(Array.from({ length: CONC }, async () => {
  while (next < tasks.length) {
    const task = tasks[next++];
    let row, ms;
    if (task.t) {
      const r = task.t.result;
      ms = r.ms;
      row = await scoreRow(task.t.scenario, task.t.lines, { outcome: r.outcome, latency: r.latency_ms || [], modes: r.brain_modes || {}, fallbacks: r.fallbacks || 0, infraFail: !!r.infra_fail, simModels: r.sim_models || [], ms: r.ms });
    } else {
      active++; peak = Math.max(peak, active);
      const run = await runScenario(task.s);
      active--;
      ms = run.ms;
      row = await scoreRow(task.s, run.lines, { outcome: run.outcome, latency: run.stats.latency, modes: run.stats.modes, fallbacks: run.stats.fallbacks, infraFail: run.stats.infra > 0 || run.outcome.startsWith("error"), simModels: run.simModels, ms: run.ms });
    }
    results.push(row);
    if (INTERIM_PREV && results.length === INTERIM_AFTER) writeInterim();
    console.log(`${row.pass === null ? "NOT-JUDGED" : row.pass ? "PASS" : "fail"} ${row.id.padEnd(36)} overall ${String(row.overall).padStart(4)} hard ${row.hard_fails.length} (rejected ${row.rejected_hard_fails.length}) ${row.outcome.padEnd(9)} turns ${row.turns} replies ${row.replies} fb ${row.fallbacks} ${Math.round(ms / 1000)} s${task.t ? " re-judged" : ""} · done ${results.length}/${list.length}`);
  }
}));
const wall = Date.now() - tStart;

// ---------- summary ----------
const order = new Map(list.map((s, i) => [s.id, i]));
results.sort((a, b2) => order.get(a.id) - order.get(b2.id));
const judged = results.filter((r) => r.scores);
const passN = results.filter((r) => r.pass).length;
const pct = results.length ? Math.round((1000 * passN) / results.length) / 10 : 0;
const mean = (xs) => (xs.length ? Math.round((xs.reduce((a, x) => a + x, 0) / xs.length) * 10) / 10 : null);
const dimMeans = Object.fromEntries(DIMS.map((d) => [d, mean(judged.map((r) => r.scores[d]))]));
const lat = results.flatMap((r) => r.latency_ms).sort((a, c) => a - c);
const q = (p) => (lat.length ? lat[Math.min(lat.length - 1, Math.floor(p * lat.length))] : null);
const hardCount = {};
for (const r of results) for (const h of r.hard_fails) hardCount[h.type] = (hardCount[h.type] || 0) + 1;
const themeCount = {};
for (const r of results) for (const t of r.themes) { const k = t.toLowerCase().trim(); themeCount[k] = (themeCount[k] || 0) + 1; }
const modes = {};
for (const r of results) for (const [k, v] of Object.entries(r.brain_modes)) modes[k] = (modes[k] || 0) + v;
const summary = {
  run: stamp, brain: brainLabel, rubric: RUBRIC_VERSION, judge_models: [...new Set(judged.map((r) => r.judge_model))], sim_models: [...new Set(results.flatMap((r) => r.sim_models))],
  scenarios: results.length, passed: passN, pass_pct: pct, mean_overall: mean(judged.map((r) => r.overall)), dims: dimMeans, hard_fails: hardCount,
  concurrency: CONC, peak_parallel_chats: peak, wall_s: Math.round(wall / 1000), replies: lat.length, latency_p50_ms: q(0.5), latency_p95_ms: q(0.95), latency_max_ms: lat[lat.length - 1] ?? null,
  brain_modes: modes, fallbacks: results.reduce((a, r) => a + r.fallbacks, 0), infra_failed_scenarios: results.filter((r) => r.infra_fail).map((r) => r.id),
  judge_errors: results.filter((r) => r.judge_error).map((r) => r.id),
  outcomes: results.reduce((a, r) => ((a[r.outcome.split(":")[0]] = (a[r.outcome.split(":")[0]] || 0) + 1), a), {}),
};
writeFileSync(join(dir, "scores.json"), JSON.stringify({ summary, results }, null, 2));

const worst = [...results].sort((a, c) => (a.pass - c.pass) || ((a.overall ?? -1) - (c.overall ?? -1)) || (c.hard_fails.length - a.hard_fails.length)).slice(0, 5);
const md = [
  `# Sitara scenario eval · ${LABEL ? `${LABEL} · ` : ""}${stamp}`, ...(carryHeadline ? [``, carryHeadline] : []),
  ``,
  `**Pass: ${passN}/${results.length} = ${pct} %** (pass = overall ≥ ${PASS_OVERALL} and no hard fail) · mean overall ${summary.mean_overall}`,
  ``,
  `- Brain: ${brainLabel} · modes ${JSON.stringify(modes)}`,
  `- Rubric: ${RUBRIC_VERSION} · judge ${summary.judge_models.join(", ")} (temperature 0, seed 7) · simulator ${summary.sim_models.join(", ")}`,
  `- Load: ${CONC} chats at once (peak ${peak}), ${lat.length} replies, p50 ${q(0.5)} ms, p95 ${q(0.95)} ms, max ${summary.latency_max_ms} ms, wall ${summary.wall_s} s`,
  `- Fallbacks (the bot would have sent "give me a minute"): ${summary.fallbacks} · scenarios with a reply that never came: ${summary.infra_failed_scenarios.length ? summary.infra_failed_scenarios.join(", ") : "none"}`,
  `- Outcomes: ${JSON.stringify(summary.outcomes)}`,
  ``,
  `| Dimension | Mean |`, `|---|---|`, ...DIMS.map((d) => `| ${d} | ${dimMeans[d]} |`),
  ``,
  `Hard fails: ${Object.entries(hardCount).map(([k, v]) => `${k} ${v}`).join(" · ") || "none"} · judge hard fails rejected on re-check: ${results.reduce((a, r) => a + (r.rejected_hard_fails?.length || 0), 0)}`,
  ``,
  `Themes the judge named most: ${Object.entries(themeCount).sort((a, c) => c[1] - a[1]).slice(0, 10).map(([k, v]) => `${k} (${v})`).join(" · ")}`,
  ``,
  `## Worst 5`,
  ...worst.flatMap((r) => [
    ``, `### ${r.id} · overall ${r.overall} · ${r.outcome}`, `${r.place} · ${r.lang} · ${JSON.stringify(r.scores)}`, ``,
    ...r.hard_fails.map((h) => `- **HARD FAIL ${h.type}** (${h.by}, T${h.turn}): "${h.line}" — ${h.why}`),
    ...r.worst_lines.map((w) => `- T${w.turn}: "${w.line}" — ${w.why}`),
    ``, `> ${r.summary}`,
  ]),
  ``,
  `## All scenarios`,
  `| id | place | pass | overall | ${DIMS.join(" | ")} | hard | outcome |`,
  `|---|---|---|---|${DIMS.map(() => "---").join("|")}|---|---|`,
  ...results.map((r) => `| ${r.id} | ${r.place} | ${r.pass ? "✅" : "❌"} | ${r.overall} | ${DIMS.map((d) => r.scores?.[d] ?? "-").join(" | ")} | ${r.hard_fails.map((h) => h.type).join(", ")} | ${r.outcome} |`),
].join("\n");
writeFileSync(join(dir, "report.md"), md + "\n");

// score.txt: one history line per run, and the LAST line is only the pass percentage (the KPI watcher reads it).
const scoreFile = join(here, "out", "score.txt");
const prev = existsSync(scoreFile) ? readFileSync(scoreFile, "utf8").split(/\r?\n/).filter((l) => l.trim() && !/^\d+(\.\d+)?$/.test(l.trim())) : [];
// A partial run (fewer scenarios than scenarios.json, by --only / --n) never moves the KPI; --only with all of them does.
const partial = list.length < all.length ? " (partial run)" : "";
if (!partial) {
  prev.push(`${stamp} pass ${passN}/${results.length} = ${pct}% mean ${summary.mean_overall} · ${brainLabel} · ${RUBRIC_VERSION}`);
  writeFileSync(scoreFile, prev.join("\n") + "\n" + pct + "\n");
} else console.log("partial run: score.txt not touched");
console.log(`\nPASS ${passN}/${results.length} = ${pct} % · mean ${summary.mean_overall} · dims ${JSON.stringify(dimMeans)} · hard ${JSON.stringify(hardCount)} · p50 ${q(0.5)} ms p95 ${q(0.95)} ms · wall ${summary.wall_s} s\nreport: ${join(dir, "report.md")}`);
