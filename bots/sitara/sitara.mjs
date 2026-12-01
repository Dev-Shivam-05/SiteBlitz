// Sitara on Telegram: long polling (no public URL needed), one SQLite memory, one Python media worker.
// Start: node bots/sitara/sitara.mjs   (reads bots/sitara/.env: TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_IDS)
// Customers write first; Sitara never starts a conversation. Admins (the founders) get lead / order alerts, move order
// stages with buttons, and reply to any customer by replying to that customer's alert.
import { readFileSync, existsSync, mkdirSync, appendFileSync, writeFileSync, statSync, unlinkSync } from "node:fs";
import { spawn } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PACKAGES } from "../../src/lib/offer.ts";
import { openStore } from "./store.mjs";
import { reply as brainReply, previewCopy, statusLine, fillTokens, dominantScript, TOKENS, transcribeGemini, geminiReady } from "./brain.mjs";
import { previewHtml, orderHtml, statusHtml, STAGES } from "./cards.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const DATA = join(here, "data");
mkdirSync(join(DATA, "media"), { recursive: true });

// ---------- config ----------
for (const f of [join(here, ".env")]) {
  if (!existsSync(f)) continue;
  for (const line of readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}
const TOKEN = process.env.TELEGRAM_BOT_TOKEN;
if (!TOKEN) throw new Error("TELEGRAM_BOT_TOKEN missing in bots/sitara/.env");
const ADMINS = new Set(String(process.env.TELEGRAM_ADMIN_IDS || "").split(",").map((s) => Number(s.trim())).filter(Boolean));
const API = `https://api.telegram.org/bot${TOKEN}`;
const store = openStore(join(DATA, "sitara.db"));

const log = (...a) => {
  const line = `${new Date().toISOString()} ${a.map((x) => (typeof x === "string" ? x : JSON.stringify(x))).join(" ")}`;
  console.log(line);
  try { appendFileSync(join(DATA, "sitara.log"), line + "\n"); } catch {}
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const esc = (s) => String(s ?? "").replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);

// ---------- Telegram API ----------
async function tg(method, params = {}) {
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = await fetch(`${API}/${method}`, {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(params),
        signal: AbortSignal.timeout(method === "getUpdates" ? 70_000 : 30_000),
      });
      const j = await res.json();
      if (j.ok) return j.result;
      if (j.error_code === 429) { await sleep(((j.parameters?.retry_after ?? 5) + 1) * 1000); continue; }
      log("tg error", method, j.description);
      return null;
    } catch (e) {
      if (method === "getUpdates") throw e;
      log("tg fail", method, String(e.message || e));
      await sleep(1500 * (attempt + 1));
    }
  }
  return null;
}

async function tgFile(method, field, path, params = {}) {
  const form = new FormData();
  for (const [k, v] of Object.entries(params)) if (v !== undefined) form.append(k, typeof v === "object" ? JSON.stringify(v) : String(v));
  form.append(field, new Blob([readFileSync(path)]), path.split(/[\\/]/).pop());
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(`${API}/${method}`, { method: "POST", body: form, signal: AbortSignal.timeout(60_000) });
      const j = await res.json();
      if (j.ok) return j.result;
      if (j.error_code === 429) { await sleep(((j.parameters?.retry_after ?? 5) + 1) * 1000); continue; }
      log("tg file error", method, j.description);
      return null;
    } catch (e) {
      log("tg file fail", method, String(e.message || e));
      await sleep(2000);
    }
  }
  return null;
}

async function download(fileId, ext) {
  const f = await tg("getFile", { file_id: fileId });
  if (!f?.file_path) throw new Error("getFile failed");
  const res = await fetch(`https://api.telegram.org/file/bot${TOKEN}/${f.file_path}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const path = join(DATA, "media", `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`);
  writeFileSync(path, buf);
  return path;
}

/** Keeps "typing…" / "recording voice…" visible while slow work runs (Telegram clears it after ~5 s). */
function busy(chatId, action = "typing") {
  let on = true;
  (async () => { while (on) { await tg("sendChatAction", { chat_id: chatId, action }); await sleep(4500); } })();
  return () => { on = false; };
}

// ---------- media worker (Python: whisper, edge-tts, Chrome) ----------
let worker, workerSeq = 0;
const pending = new Map();
function startWorker() {
  worker = spawn("py", ["-3", "-I", join(here, "worker.py")], { stdio: ["pipe", "pipe", "pipe"], windowsHide: true });
  let buf = "";
  worker.stdout.setEncoding("utf8");
  worker.stdout.on("data", (d) => {
    buf += d;
    let i;
    while ((i = buf.indexOf("\n")) >= 0) {
      const line = buf.slice(0, i); buf = buf.slice(i + 1);
      try { const m = JSON.parse(line); pending.get(m.id)?.(m); pending.delete(m.id); } catch {}
    }
  });
  worker.stderr.on("data", (d) => { const s = String(d).trim(); if (s && !/warn/i.test(s)) log("worker:", s.slice(0, 300)); });
  worker.on("exit", (code) => {
    log("worker exited", code);
    for (const [, r] of pending) r({ ok: false, error: "worker exited" });
    pending.clear();
    setTimeout(startWorker, 2000);
  });
}
function work(op, args, timeoutMs = 120_000) {
  const id = ++workerSeq;
  return new Promise((resolve) => {
    const t = setTimeout(() => { pending.delete(id); resolve({ ok: false, error: "worker timeout" }); }, timeoutMs);
    pending.set(id, (m) => { clearTimeout(t); resolve(m); });
    worker.stdin.write(JSON.stringify({ id, op, ...args }) + "\n");
  });
}
const mediaPath = (ext) => join(DATA, "media", `${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`);

// ---------- voices ----------
const VOICES = {
  "hi-IN": "hi-IN-SwaraNeural", "gu-IN": "gu-IN-DhwaniNeural", "mr-IN": "mr-IN-AarohiNeural", "ta-IN": "ta-IN-PallaviNeural",
  "bn-IN": "bn-IN-TanishaaNeural", "te-IN": "te-IN-ShrutiNeural", "kn-IN": "kn-IN-SapnaNeural", "ml-IN": "ml-IN-SobhanaNeural",
  "ur-IN": "ur-IN-GulNeural", "en-IN": "en-IN-NeerjaExpressiveNeural", "en-US": "en-US-AvaMultilingualNeural",
  "en-GB": "en-GB-SoniaNeural", "ar-AE": "ar-AE-FatimaNeural", "ar-SA": "ar-SA-ZariyahNeural", "es-MX": "es-MX-DaliaNeural",
  "es-ES": "es-ES-ElviraNeural", "pt-BR": "pt-BR-FranciscaNeural", "id-ID": "id-ID-GadisNeural", "fr-FR": "fr-FR-DeniseNeural",
  "de-DE": "de-DE-KatjaNeural", "it-IT": "it-IT-ElsaNeural",
};
function voiceFor(locale) {
  if (VOICES[locale]) return VOICES[locale];
  const lang = String(locale || "").slice(0, 2);
  const hit = Object.keys(VOICES).find((k) => k.startsWith(lang + "-"));
  return hit ? VOICES[hit] : "en-US-AvaMultilingualNeural";
}

// ---------- small fixed copy (code-owned; the model never writes these) ----------
function langKey(person, text) {
  const s = dominantScript(text || "");
  if (s === "devanagari") return "hi";
  if (s === "gujarati") return "gu";
  const lc = person?.tg_user?.language_code || "";
  if (s === "latin" && /\b(hai|kya|mera|meri|aap|nahi|kaise|bhai|karna|chahiye|hoon|kitna|kem|che|tame)\b/i.test(text || "")) return "hiR";
  if (!text && lc.startsWith("hi")) return "hiR";
  return "en";
}
const COPY = {
  hello: {
    hiR: (n) => `Namaste${n ? " " + n : ""} 🙏 Main Sitara hoon, SiteBlitz ki AI advisor. Hamari team bhi yahin saath hai.`,
    hi: (n) => `नमस्ते${n ? " " + n : ""} 🙏 मैं सितारा हूँ, SiteBlitz की AI एडवाइज़र। हमारी टीम भी यहीं साथ है।`,
    gu: (n) => `નમસ્તે${n ? " " + n : ""} 🙏 હું સિતારા છું, SiteBlitz ની AI એડવાઇઝર. અમારી ટીમ પણ અહીં સાથે છે.`,
    en: (n) => `Hi${n ? " " + n : ""} 🙏 I'm Sitara, SiteBlitz's AI advisor. Our team is right here with me too.`,
  },
  hello2: {
    hiR: "Apne business ke baare me bataiye — naam, kya karte hain, kaunsa shehar. Main aapki website ka free preview yahin bana ke dikhaungi ✨",
    hi: "अपने बिज़नेस के बारे में बताइए — नाम, क्या करते हैं, कौन सा शहर। मैं आपकी वेबसाइट का फ्री प्रीव्यू यहीं बनाकर दिखाऊँगी ✨",
    gu: "તમારા બિઝનેસ વિશે કહો — નામ, શું કરો છો, કયું શહેર. હું તમારી વેબસાઇટનો ફ્રી પ્રિવ્યૂ અહીં જ બનાવીને બતાવીશ ✨",
    en: "Tell me about your business: the name, what you do, and which city. I'll make a free preview of your own website right here ✨",
  },
  fallback: {
    hiR: "Aapka message mil gaya 🙏 Main ise dhyaan se dekh rahi hoon, team bhi saath hai. Thodi der me yahin jawab milega.",
    hi: "आपका मैसेज मिल गया 🙏 मैं इसे ध्यान से देख रही हूँ, टीम भी साथ है। थोड़ी देर में यहीं जवाब मिलेगा।",
    gu: "તમારો મેસેજ મળી ગયો 🙏 હું ધ્યાનથી જોઈ રહી છું, ટીમ પણ સાથે છે. થોડી વારમાં અહીં જ જવાબ મળશે.",
    en: "Got your message 🙏 I'm looking at it properly and the team is with me. You'll have an answer right here shortly.",
  },
  previewCaption: {
    hiR: (b) => `✨ <b>${esc(b)}</b> — ye raha aapki website ki pehli jhalak. Phone aur laptop dono pe.\n\n<i>Services aur photos abhi sample hain; asli wale aapke honge.</i>`,
    hi: (b) => `✨ <b>${esc(b)}</b> — ये रही आपकी वेबसाइट की पहली झलक। फ़ोन और लैपटॉप दोनों पर।\n\n<i>सर्विसेज़ और फ़ोटो अभी सैंपल हैं।</i>`,
    gu: (b) => `✨ <b>${esc(b)}</b> — આ રહી તમારી વેબસાઇટની પહેલી ઝલક. ફોન અને લેપટોપ બંને પર.\n\n<i>સર્વિસ અને ફોટા હજી સેમ્પલ છે.</i>`,
    en: (b) => `✨ <b>${esc(b)}</b>: here's a first look at your website, on phone and laptop.\n\n<i>Services and photos are samples for now; the real ones will be yours.</i>`,
  },
};
const pick = (table, key) => table[key] ?? table.en;

const BTN = {
  preview: { hiR: "✨ Mera free preview", hi: "✨ मेरा फ्री प्रीव्यू", gu: "✨ મારો ફ્રી પ્રિવ્યૂ", en: "✨ My free preview" },
  packages: { hiR: "💰 Packages", hi: "💰 पैकेज", gu: "💰 પેકેજ", en: "💰 Packages" },
  voice: { hiR: "🎙 Voice me baat karein", hi: "🎙 वॉइस में बात करें", gu: "🎙 વૉઇસમાં વાત કરીએ", en: "🎙 Talk in voice notes" },
  order: { hiR: "🛒 Ye website order karo", hi: "🛒 ये वेबसाइट ऑर्डर करें", gu: "🛒 આ વેબસાઇટ ઓર્ડર કરો", en: "🛒 Order this website" },
  change: { hiR: "✏️ Kuch badlna hai", hi: "✏️ कुछ बदलना है", gu: "✏️ કંઈક બદલવું છે", en: "✏️ Change something" },
  confirm: { hiR: "✅ Confirm order", hi: "✅ ऑर्डर कन्फ़र्म", gu: "✅ ઓર્ડર કન્ફર્મ", en: "✅ Confirm order" },
  other: { hiR: "🔁 Dusra package", hi: "🔁 दूसरा पैकेज", gu: "🔁 બીજું પેકેજ", en: "🔁 Another package" },
  status: { hiR: "📍 Status dekho", hi: "📍 स्टेटस देखें", gu: "📍 સ્ટેટસ જુઓ", en: "📍 See status" },
  phone: { hiR: "📱 Number share karo (1 tap)", hi: "📱 नंबर शेयर करें", gu: "📱 નંબર શેર કરો", en: "📱 Share my number (1 tap)" },
  skip: { hiR: "Abhi nahi", hi: "अभी नहीं", gu: "હમણાં નહીં", en: "Not now" },
};
const b = (name, key) => pick(BTN[name], key);
const kb = (rows) => ({ inline_keyboard: rows });

function keyOf(person) {
  return person.card?.lang_key || langKey(person, "");
}

// ---------- sending like a person ----------
async function sendBubbles(chatId, bubbles, markup) {
  const list = bubbles.map((s) => fillTokens(s).trim()).filter(Boolean);
  for (let i = 0; i < list.length; i++) {
    if (i > 0) {
      await tg("sendChatAction", { chat_id: chatId, action: "typing" });
      // Short natural gap between bubbles (debate 2026-12-01: 250-900 ms; never hold back a finished answer for long).
      await sleep(Math.min(900, 300 + list[i].length * 4));
    }
    await tg("sendMessage", {
      chat_id: chatId, text: list[i], link_preview_options: { is_disabled: true },
      ...(i === list.length - 1 && markup ? { reply_markup: markup } : {}),
    });
  }
}

async function sendVoice(chatId, spoken, caption, locale, markup) {
  const stop = busy(chatId, "record_voice");
  const out = mediaPath("ogg");
  const r = await work("speak", { text: fillTokens(spoken).replace(/https?:\/\/\S+/g, ""), voice: voiceFor(locale), out, rate: "+4%" }, 60_000);
  stop();
  if (!r.ok) { log("tts failed", r.error); return false; }
  const sent = await tgFile("sendVoice", "voice", out, {
    chat_id: chatId, caption: fillTokens(caption).slice(0, 1000), ...(markup ? { reply_markup: markup } : {}),
  });
  try { unlinkSync(out); } catch {}
  return !!sent;
}

async function render(html, width = 1080, height = 1350) {
  const out = mediaPath("png");
  const r = await work("render", { html, out, width, height }, 60_000);
  return r.ok ? out : null;
}

// ---------- admin ----------
function cardLines(person) {
  const c = person.card || {};
  const u = person.tg_user || {};
  const who = [u.first_name, u.last_name].filter(Boolean).join(" ") + (u.username ? ` @${u.username}` : "");
  const rows = [
    ["Who", who], ["Name", c.name], ["Business", c.business_name], ["Type", c.business_type],
    ["Where", [...new Set([c.area, c.city, c.country].filter(Boolean).join(", ").split(/,\s*/))].join(", ")], ["Services", (c.services || []).join(", ")],
    ["Wants", c.wants], ["Worry", c.worry], ["Stage", c.stage], ["Phone", person.phone],
  ];
  return rows.filter(([, v]) => v).map(([k, v]) => `<b>${k}:</b> ${esc(v)}`).join("\n");
}
async function alertAdmins(person, title, extra = "", order) {
  const rows = [[
    { text: person.paused ? "▶️ Resume Sitara" : "⏸ Take over", callback_data: `${person.paused ? "ar" : "at"}:${person.chat_id}` },
  ]];
  if (order && order.state === "confirmed") {
    rows.unshift([
      { text: "⬅️ Back", callback_data: `ab:${order.id}` },
      { text: `➡️ ${STAGES[Math.min(order.stage + 1, STAGES.length - 1)].title}`, callback_data: `an:${order.id}` },
    ]);
  }
  for (const admin of ADMINS) {
    // A founder testing as a customer in their own chat would get alerts mixed into the conversation.
    if (admin === person.chat_id && process.env.SITARA_SELF_ALERTS !== "1") continue;
    await tg("sendMessage", {
      chat_id: admin, parse_mode: "HTML", link_preview_options: { is_disabled: true },
      text: `<b>${esc(title)}</b>  #c${person.chat_id}\n${cardLines(person)}${extra ? "\n\n" + extra : ""}\n\n<i>Reply to this message to answer the customer as the team.</i>`,
      reply_markup: kb(rows),
    });
  }
}

// ---------- the conversation ----------
async function hello(person, chatId, text) {
  const key = langKey(person, text);
  const name = person.tg_user?.first_name && /^[\p{L} .'-]{1,30}$/u.test(person.tg_user.first_name) ? person.tg_user.first_name : "";
  await tg("sendMessage", { chat_id: chatId, text: pick(COPY.hello, key)(name) });
  return key;
}

async function converse(person, chatId, { text, kind = "text", imageB64 = null, event = null }) {
  const isFirst = store.countMessages(chatId) <= 1 && !event;
  // The current message is passed separately: drop it from the history when the caller already stored it.
  let history = store.history(chatId, 16);
  const last = history[history.length - 1];
  if (last && last.role === "user" && last.text === text) history = history.slice(0, -1);
  const key = langKey(person, text) || keyOf(person);
  const stop = busy(chatId, "typing");
  let res = null, err = null;
  try {
    res = await Promise.race([
      brainReply({ userText: text, kind, imageB64, card: person.card, history, tgName: person.tg_user?.first_name, isFirst, event }),
      sleep(70_000).then(() => { throw new Error("overall cap 70 s"); }),
    ]);
  } catch (e) { err = String(e.message || e); }
  stop();

  if (!res || res.issues.length) {
    log("fallback", chatId, err || res.issues);
    store.addMessage(chatId, "assistant", pick(COPY.fallback, key));
    await tg("sendMessage", { chat_id: chatId, text: pick(COPY.fallback, key) });
    await alertAdmins(person, "⚠️ Sitara needs you (fallback sent)", `<b>They wrote:</b> ${esc(text)}\n<b>Why:</b> ${esc(err || res.issues.join("; "))}`);
    return;
  }
  const out = res.out;
  log("reply", chatId, { ms: res.ms, mode: res.mode, tries: res.tries, intents: out.intents });
  const card = { ...out.card, lang_key: key === "en" && person.card?.lang_key ? person.card.lang_key : key, voice: out.voice };
  store.setCard(chatId, card);
  person = store.getPerson(chatId);

  if (out.intents.includes("stop")) {
    store.setFlag(chatId, "stopped", 1);
    await sendBubbles(chatId, out.bubbles.slice(0, 1));
    store.addMessage(chatId, "assistant", out.bubbles[0]);
    await alertAdmins(person, "🛑 Asked to stop");
    return;
  }

  const ready = card.business_name && card.business_type;
  const willPreview = ready && (out.ready_for_preview || out.intents.includes("preview_request")) &&
    (!person.preview_sent || out.intents.includes("preview_request"));
  const india = !card.country || /india|bharat|भारत/i.test(card.country);
  // Someone who already ordered gets their status button, never a second "order" button.
  const existing = store.latestOrder(chatId);
  const ordered = existing && ["confirmed", "quote", "done"].includes(existing.state);
  let markup = null;
  if (ordered) markup = existing.state === "confirmed" ? kb([[{ text: b("status", key), callback_data: "st" }]]) : null;
  else if (out.wants_order) markup = india ? packageButtons(key) : null;
  else if (!willPreview && ready && person.preview_sent) markup = kb([[{ text: b("order", key), callback_data: "ord" }]]);

  const textOut = out.bubbles.map(fillTokens);
  const wantsVoice = kind === "voice" || person.voice_pref;
  let sent = false;
  if (wantsVoice) sent = await sendVoice(chatId, out.spoken, textOut.join("\n\n"), out.voice, markup);
  if (!sent) await sendBubbles(chatId, out.bubbles, markup);
  store.addMessage(chatId, "assistant", textOut.join("\n"));

  if (isFirst) await alertAdmins(person, "🌟 New conversation", `<b>First message:</b> ${esc(text)}`);
  if (out.needs_human) await alertAdmins(person, "🙋 Needs a teammate", `<b>They wrote:</b> ${esc(text)}\n<b>Sitara said:</b> ${esc(textOut.join(" "))}`);
  if (out.wants_order && !india) {
    await alertAdmins(person, "🌍 Order interest outside India: send a written price", `<b>They wrote:</b> ${esc(text)}`);
  }
  if (willPreview) await sendPreview(chatId);
}

function packageButtons(key) {
  const [l, bz] = PACKAGES;
  return kb([
    [{ text: `Launch · ${TOKENS.LAUNCH_PRICE} · 1 page`, callback_data: "pkg:launch" }],
    [{ text: `⭐ Business · ${TOKENS.BUSINESS_PRICE} · 3 pages`, callback_data: "pkg:business" }],
    [{ text: key === "en" ? "Custom · written quote" : "Custom · quote", callback_data: "pkg:custom" }],
  ]);
}

async function sendPreview(chatId) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const stop = busy(chatId, "upload_photo");
  try {
    const copy = await previewCopy(person.card);
    const png = await render(previewHtml(person.card, copy));
    if (!png) throw new Error("render failed");
    await tgFile("sendPhoto", "photo", png, {
      chat_id: chatId, parse_mode: "HTML", caption: pick(COPY.previewCaption, key)(person.card.business_name),
      reply_markup: kb([[{ text: b("order", key), callback_data: "ord" }], [{ text: b("change", key), callback_data: "chg" }, { text: b("packages", key), callback_data: "pk" }]]),
    });
    store.setFlag(chatId, "preview_sent", 1);
    store.setCard(chatId, { ...person.card, stage: "preview" });
    store.addMessage(chatId, "assistant", `[sent the homepage preview image for ${person.card.business_name}: "${copy.headline}"]`, "photo");
    stop();
    for (const admin of ADMINS) {
      if (admin !== chatId) await tgFile("sendPhoto", "photo", png, { chat_id: admin, caption: `Preview sent #c${chatId}` });
    }
  } catch (e) {
    stop();
    log("preview failed", chatId, String(e.message || e));
    await alertAdmins(person, "⚠️ Preview failed — please send one by hand", esc(String(e.message || e)));
  }
}

async function showPackages(chatId) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const india = !person.card?.country || /india|bharat|भारत/i.test(person.card.country);
  if (!india) {
    await converse(person, chatId, { text: "(tapped Packages)", event: "They tapped 'Packages'. They are outside India: no price; the team sends their country's price here in writing." });
    return;
  }
  const [l, bz] = PACKAGES;
  const text = [
    `<b>Launch</b> · ${TOKENS.LAUNCH_PRICE}`,
    `${l.pages} · ready in ${TOKENS.LAUNCH_DAYS} working days after we have everything`,
    `Pay ${TOKENS.LAUNCH_SPLIT} (advance + when ready)`,
    "",
    `<b>⭐ Business</b> · ${TOKENS.BUSINESS_PRICE}`,
    `${bz.pages} · ready in ${TOKENS.BUSINESS_DAYS} working days after we have everything`,
    `Pay ${TOKENS.BUSINESS_SPLIT}`,
    "",
    `<b>Custom</b> · written quote (shop, bookings, more pages)`,
    "",
    `<i>Advance refunded in full if you cancel before the build starts.</i>`,
  ].join("\n");
  await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text, reply_markup: packageButtons(key) });
}

async function startOrder(chatId, pkgId, existingId) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const pkg = PACKAGES.find((p) => p.id === pkgId);
  let order = existingId ? store.order(existingId) : null;
  if (order && order.chat_id === chatId && order.state === "draft") order = store.updateOrder(order.id, { package: pkgId });
  else order = store.newOrder(chatId, pkgId);
  const stop = busy(chatId, "upload_photo");
  const png = await render(orderHtml({ orderId: order.id, card: person.card || {}, pkg, customerName: person.tg_user?.first_name }));
  stop();
  const caption = pkg.priceInr
    ? `<b>${esc(person.card?.business_name || "")}</b> · ${pkg.name} · ₹${pkg.priceInr.toLocaleString("en-IN")}\n${key === "en" ? "One tap and it's booked." : "Bas ek tap, aur order book."}`
    : (key === "en" ? "Custom work gets a written quote from the team first. Confirm and we'll send it here." : "Custom kaam ka written quote team pehle yahin bhejegi. Confirm karein?");
  const markup = kb([[{ text: b("confirm", key), callback_data: `cf:${order.id}` }], [{ text: b("other", key), callback_data: `pkc:${order.id}` }]]);
  if (png) await tgFile("sendPhoto", "photo", png, { chat_id: chatId, parse_mode: "HTML", caption, reply_markup: markup });
  else await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text: caption, reply_markup: markup });
  store.addMessage(chatId, "assistant", `[showed order summary ${order.id}: ${pkg.name}]`);
}

async function confirmOrder(chatId, orderId) {
  let order = store.order(orderId);
  if (!order || order.chat_id !== chatId || order.state !== "draft") return;
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const custom = order.package === "custom";
  order = store.updateOrder(orderId, {
    state: custom ? "quote" : "confirmed", stage: 0,
    history: [...order.history, { stage: 0, at: new Date().toISOString() }],
  });
  store.setCard(chatId, { ...person.card, stage: "customer" });
  if (!custom) await sendStatus(chatId, order, true);
  const thanks = key === "en"
    ? (custom ? "Done. The team will send your written quote right here." : "Booked 🎉 Our team will send the verified payment link for the advance right here. I'll keep you posted at every step.")
    : key === "gu"
      ? (custom ? "થઈ ગયું. ટીમ લેખિત ક્વોટ અહીં જ મોકલશે." : "બુક થઈ ગયું 🎉 ટીમ એડવાન્સ માટે વેરિફાઇડ પેમેન્ટ લિંક અહીં જ મોકલશે. દરેક સ્ટેપ પર હું અપડેટ આપીશ.")
      : (custom ? "Ho gaya. Team aapka written quote yahin bhejegi." : "Book ho gaya 🎉 Team advance ke liye verified payment link yahin bhejegi. Har step pe main aapko update deti rahungi.");
  await tg("sendMessage", { chat_id: chatId, text: thanks });
  if (!person.phone) {
    await sleep(900);
    await tg("sendMessage", {
      chat_id: chatId,
      text: key === "en" ? "Want the team to reach you on WhatsApp too? One tap:" : "Team aapse WhatsApp pe bhi baat kar sake, iske liye ek tap:",
      reply_markup: { keyboard: [[{ text: b("phone", key), request_contact: true }], [{ text: b("skip", key) }]], resize_keyboard: true, one_time_keyboard: true },
    });
  }
  store.addMessage(chatId, "assistant", `[order ${order.id} confirmed: ${order.package}]`);
  await alertAdmins(store.getPerson(chatId), custom ? `🧾 Quote requested ${order.id}` : `✅ ORDER ${order.id} · ${order.package}`, "Send the verified payment link in this chat (reply to this message).", order);
}

async function sendStatus(chatId, order, first = false) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const pkg = PACKAGES.find((p) => p.id === order.package);
  const png = await render(statusHtml({ orderId: order.id, card: person.card || {}, pkgName: pkg.name, stage: order.stage }));
  let line = null;
  if (!first) {
    try { line = await statusLine(person.card, STAGES[order.stage].title, person.card?.language || person.card?.lang_key); } catch {}
  }
  const caption = line?.text || `📍 <b>${STAGES[order.stage].title}</b> · ${order.id}`;
  const markup = kb([[{ text: b("status", key), callback_data: "st" }]]);
  if (png) await tgFile("sendPhoto", "photo", png, { chat_id: chatId, caption: caption.slice(0, 1000), parse_mode: line ? undefined : "HTML", reply_markup: markup });
  if (line && person.voice_pref) await sendVoice(chatId, line.spoken, "", person.card?.voice || "hi-IN");
  if (STAGES[order.stage].key === "live") {
    await tg("sendMessage", { chat_id: chatId, text: key === "en" ? "Your site is live 🎉 Thank you for trusting us. If anything needs a tweak, just tell me here." : "Aapki website live hai 🎉 Bharosa karne ke liye shukriya. Kuch bhi badalna ho, bas yahin bata dijiye." });
  }
}

// ---------- update routing ----------
async function onMessage(msg) {
  const chatId = msg.chat.id;
  if (msg.chat.type !== "private") return;
  const isAdmin = ADMINS.has(msg.from.id);
  let person = store.person(chatId, msg.from);
  store.db.prepare("UPDATE people SET tg_user = ? WHERE chat_id = ?").run(JSON.stringify(msg.from), chatId);
  person = store.getPerson(chatId);
  const text = msg.text || msg.caption || "";

  // Admin replying to an alert -> message goes to that customer as the team.
  if (isAdmin && msg.reply_to_message) {
    const m = (msg.reply_to_message.text || msg.reply_to_message.caption || "").match(/#c(-?\d+)/);
    if (m) {
      const to = Number(m[1]);
      await tg("sendMessage", { chat_id: to, parse_mode: "HTML", text: `<b>Team SiteBlitz</b>\n${esc(text)}`, link_preview_options: { is_disabled: false } });
      store.addMessage(to, "assistant", `[team] ${text}`);
      await tg("sendMessage", { chat_id: chatId, text: "✓ sent" , reply_to_message_id: msg.message_id });
      return;
    }
  }
  if (isAdmin && /^\/(orders|say|help_admin)\b/.test(text)) return adminCommand(chatId, text);

  if (msg.contact) {
    if (msg.contact.user_id === msg.from.id) store.setFlag(chatId, "phone", msg.contact.phone_number);
    await tg("sendMessage", { chat_id: chatId, text: keyOf(person) === "en" ? "Thank you 🙏 Saved." : "Shukriya 🙏 Save kar liya.", reply_markup: { remove_keyboard: true } });
    await alertAdmins(store.getPerson(chatId), "📱 Number shared");
    return;
  }
  if (/^(Abhi nahi|Not now|अभी नहीं|હમણાં નહીં)$/.test(text)) {
    await tg("sendMessage", { chat_id: chatId, text: "👍", reply_markup: { remove_keyboard: true } });
    return;
  }

  if (text.startsWith("/start")) {
    store.setFlag(chatId, "stopped", 0);
    const key = await hello(person, chatId, "");
    await sleep(1200);
    await tg("sendChatAction", { chat_id: chatId, action: "typing" });
    await sleep(1400);
    await tg("sendMessage", {
      chat_id: chatId, text: pick(COPY.hello2, key),
      reply_markup: kb([[{ text: b("preview", key), callback_data: "pv" }], [{ text: b("packages", key), callback_data: "pk" }, { text: b("voice", key), callback_data: "vo" }]]),
    });
    store.addMessage(chatId, "assistant", pick(COPY.hello, key)("") + " " + pick(COPY.hello2, key));
    if (!person.card?.lang_key) store.setCard(chatId, { ...person.card, lang_key: key });
    return;
  }
  if (text === "/status") {
    const o = store.latestOrder(chatId);
    if (o && o.state === "confirmed") return sendStatus(chatId, o, true);
    return converse(person, chatId, { text: "(asked for order status)", event: "They asked for order status but have no confirmed order yet." });
  }
  if (text === "/packages") return showPackages(chatId);
  if (text === "/voice") return toggleVoice(chatId);
  if (text === "/stop") { store.setFlag(chatId, "stopped", 1); return tg("sendMessage", { chat_id: chatId, text: "🙏" }); }
  if (text === "/help") return tg("sendMessage", { chat_id: chatId, text: "/status · /packages · /voice · /start" });

  // A customer who writes again after "stop" has started a new conversation themselves.
  if (person.stopped) store.setFlag(chatId, "stopped", 0);

  let kind = "text", body = text, imageB64 = null;
  if (msg.voice || msg.audio || msg.video_note) {
    kind = "voice";
    const stop = busy(chatId, "typing");
    try {
      const path = await download((msg.voice || msg.audio || msg.video_note).file_id, "oga");
      let r;
      try {
        if (!geminiReady()) throw new Error("no gemini");
        const g = await transcribeGemini(path);
        r = { ok: !!g.text, text: g.text, language: g.language, ms: "gemini" };
      } catch (e) {
        log("gemini stt failed, local whisper", String(e.message || e));
        r = await work("transcribe", { path }, 180_000);
      }
      stop();
      try { unlinkSync(path); } catch {}
      if (!r.ok || !r.text) throw new Error(r.error || "empty transcript");
      body = r.text;
      log("heard", chatId, r.language, r.ms, "ms");
    } catch (e) {
      stop();
      log("stt failed", String(e.message || e));
      await tg("sendMessage", { chat_id: chatId, text: keyOf(person) === "en" ? "Your voice note didn't come through clearly 🙈 Could you send it once more?" : "Voice note theek se sunai nahi diya 🙈 Ek baar phir bhej denge?" });
      return;
    }
  } else if (msg.photo || (msg.document && /^image\//.test(msg.document.mime_type || ""))) {
    kind = "photo";
    const fileId = msg.photo ? msg.photo[msg.photo.length - 1].file_id : msg.document.file_id;
    const path = await download(fileId, "jpg");
    if (statSync(path).size < 8_000_000) imageB64 = readFileSync(path).toString("base64");
    try { unlinkSync(path); } catch {}
    body = text || "(sent a photo)";
  } else if (!text) {
    return; // stickers etc.
  }

  if (store.countMessages(chatId) === 0 && !person.card?.lang_key) {
    const key = await hello(person, chatId, body);
    store.setCard(chatId, { ...person.card, lang_key: key });
    person = store.getPerson(chatId);
    await sleep(900);
  }
  store.addMessage(chatId, "user", body, kind);
  if (person.paused) {
    await alertAdmins(person, "💬 (you have this chat)", `<b>They wrote:</b> ${esc(body)}`);
    return;
  }
  await converse(person, chatId, { text: body, kind, imageB64 });
}

async function toggleVoice(chatId) {
  const person = store.getPerson(chatId);
  const on = person.voice_pref ? 0 : 1;
  store.setFlag(chatId, "voice_pref", on);
  const key = keyOf(person);
  if (on) {
    const spoken = { hiR: "अरे वाह, अब से मैं आपको वॉइस नोट में जवाब दूँगी। आप भी बेझिझक बोलकर भेजिए।", hi: "अरे वाह, अब से मैं आपको वॉइस नोट में जवाब दूँगी। आप भी बेझिझक बोलकर भेजिए।", gu: "સરસ, હવેથી હું તમને વૉઇસ નોટમાં જવાબ આપીશ. તમે પણ બોલીને મોકલી શકો.", en: "Lovely, from now on I'll answer you in voice notes. Feel free to talk to me too." }[key] || "";
    const loc = { hiR: "hi-IN", hi: "hi-IN", gu: "gu-IN", en: "en-IN" }[key];
    const ok = await sendVoice(chatId, spoken, "", loc);
    if (!ok) await tg("sendMessage", { chat_id: chatId, text: "🎙 ✓" });
  } else {
    await tg("sendMessage", { chat_id: chatId, text: key === "en" ? "Back to text 👍" : "Theek hai, ab text me 👍" });
  }
}

async function onCallback(q) {
  const chatId = q.message?.chat?.id;
  const data = q.data || "";
  await tg("answerCallbackQuery", { callback_query_id: q.id });
  if (!chatId) return;
  const isAdmin = ADMINS.has(q.from.id);
  const person = store.person(chatId, q.from);
  const [cmd, arg] = data.split(":");

  if (isAdmin && ["an", "ab", "at", "ar"].includes(cmd)) return adminButton(cmd, arg, q);
  if (cmd === "pv") {
    if (person.card?.business_name && person.card?.business_type) return sendPreview(chatId);
    store.addMessage(chatId, "user", "(tapped: my free preview)");
    return converse(person, chatId, { text: "(tapped: my free preview)", event: "They tapped 'My free preview'. Ask, in one warm line, for what is still missing among business name, what they do and city." });
  }
  if (cmd === "pk") return showPackages(chatId);
  if (cmd === "vo") return toggleVoice(chatId);
  if (cmd === "ord") {
    const india = !person.card?.country || /india|bharat|भारत/i.test(person.card.country);
    if (!india) {
      await alertAdmins(person, "🌍 Wants to order (outside India): send price in writing");
      return converse(person, chatId, { text: "(tapped: order this website)", event: "They tapped 'Order this website'. They are outside India: the team sends the price for their country here in writing, shortly." });
    }
    return tg("sendMessage", { chat_id: chatId, text: keyOf(person) === "en" ? "Which one feels right?" : "Kaunsa sahi lag raha hai?", reply_markup: packageButtons(keyOf(person)) });
  }
  if (cmd === "chg") {
    store.addMessage(chatId, "user", "(tapped: change something in the preview)");
    return converse(person, chatId, { text: "(tapped: change something in the preview)", event: "They tapped 'Change something' under their preview. Ask in one warm line what they would like different (name, colours, services, feel)." });
  }
  if (cmd === "pkg") return startOrder(chatId, arg);
  if (cmd === "pkc") return tg("sendMessage", { chat_id: chatId, text: "👇", reply_markup: kb(packageButtons(keyOf(person)).inline_keyboard.map((r) => r.map((x) => ({ ...x, callback_data: `pks:${x.callback_data.split(":")[1]}:${arg}` })))) });
  if (cmd === "pks") { const [, pkgId, oid] = data.split(":"); return startOrder(chatId, pkgId, oid); }
  if (cmd === "cf") {
    await tg("editMessageReplyMarkup", { chat_id: chatId, message_id: q.message.message_id, reply_markup: kb([]) });
    return confirmOrder(chatId, arg);
  }
  if (cmd === "st") {
    const o = store.latestOrder(chatId);
    if (o && o.state === "confirmed") return sendStatus(chatId, o, true);
  }
}

async function adminButton(cmd, arg, q) {
  if (cmd === "at" || cmd === "ar") {
    const chat = Number(arg);
    store.setFlag(chat, "paused", cmd === "at" ? 1 : 0);
    await tg("sendMessage", { chat_id: q.message.chat.id, text: cmd === "at" ? `⏸ You have #c${chat}. Reply to its alerts to talk. Sitara is quiet there.` : `▶️ Sitara is back on #c${chat}.` });
    return;
  }
  let o = store.order(arg);
  if (!o) return;
  const stage = Math.max(0, Math.min(STAGES.length - 1, o.stage + (cmd === "an" ? 1 : -1)));
  if (stage === o.stage) return;
  o = store.updateOrder(o.id, { stage, state: STAGES[stage].key === "live" ? "done" : "confirmed", history: [...o.history, { stage, at: new Date().toISOString() }] });
  const person = store.getPerson(o.chat_id);
  await sendStatus(o.chat_id, o); // an order update is part of the service they bought, so it goes even after "stop"
  store.addMessage(o.chat_id, "assistant", `[status update ${o.id}: ${STAGES[stage].title}]`);
  await alertAdmins(person, `📍 ${o.id} → ${STAGES[stage].title}`, "", o.state === "confirmed" ? o : null);
}

async function adminCommand(chatId, text) {
  if (text.startsWith("/orders")) {
    const list = store.openOrders();
    if (!list.length) return tg("sendMessage", { chat_id: chatId, text: "No open orders." });
    for (const o of list.slice(0, 10)) {
      const p = store.getPerson(o.chat_id);
      await alertAdmins(p, `${o.id} · ${o.package} · ${o.state === "quote" ? "quote requested" : STAGES[o.stage].title}`, "", o);
    }
    return;
  }
  const m = text.match(/^\/say\s+(-?\d+)\s+([\s\S]+)/);
  if (m) {
    await tg("sendMessage", { chat_id: Number(m[1]), parse_mode: "HTML", text: `<b>Team SiteBlitz</b>\n${esc(m[2])}` });
    store.addMessage(Number(m[1]), "assistant", `[team] ${m[2]}`);
    return tg("sendMessage", { chat_id: chatId, text: "✓ sent" });
  }
  return tg("sendMessage", { chat_id: chatId, text: "Admin: reply to any alert to talk as the team · /orders · /say <chat_id> <text> · buttons on alerts move order stages and take over / resume." });
}

// ---------- per-chat queue so one person's messages are answered in order ----------
const queues = new Map();
function enqueue(chatId, fn) {
  const prev = queues.get(chatId) || Promise.resolve();
  const next = prev.then(fn).catch((e) => log("handler error", chatId, String(e?.stack || e).slice(0, 500)));
  queues.set(chatId, next);
  next.finally(() => { if (queues.get(chatId) === next) queues.delete(chatId); });
}

async function main() {
  startWorker();
  work("warm", {}, 300_000).then((r) => log("worker warm", r.ok ? `${r.ms} ms` : r.error));
  const me = await tg("getMe");
  log(`Sitara up as @${me?.username}; admins ${[...ADMINS].join(",")}`);
  await tg("setMyCommands", { commands: [
    { command: "start", description: "Start / restart" },
    { command: "status", description: "My order status" },
    { command: "packages", description: "Packages and prices" },
    { command: "voice", description: "Voice notes on / off" },
  ] });
  await tg("setMyShortDescription", { short_description: "Sitara, SiteBlitz's AI advisor (team behind her). Your own website preview, free, in your language." });
  await tg("setMyDescription", { description: "Hi, I'm Sitara, SiteBlitz's AI advisor. The SiteBlitz team reads along and steps in anytime. Tell me about your business, in any language, by text or voice note, and I'll show you a free preview of your own website. Ordering takes 2 taps, and you get live status updates right here." });
  let offset = Number(store.get("offset") || 0);
  for (;;) {
    let updates;
    try {
      updates = await tg("getUpdates", { offset, timeout: 50, allowed_updates: ["message", "callback_query"] });
    } catch (e) {
      log("poll error", String(e.message || e));
      await sleep(3000);
      continue;
    }
    for (const u of updates || []) {
      offset = u.update_id + 1;
      store.set("offset", offset);
      if (u.message) enqueue(u.message.chat.id, () => onMessage(u.message));
      else if (u.callback_query) enqueue(u.callback_query.message?.chat?.id ?? u.callback_query.from.id, () => onCallback(u.callback_query));
    }
  }
}

process.on("unhandledRejection", (e) => log("unhandled", String(e?.stack || e).slice(0, 500)));
main();
