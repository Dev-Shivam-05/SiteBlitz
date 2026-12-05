// Sitara on Telegram: long polling (no public URL needed), one SQLite memory, one Python media worker.
// Start: node bots/sitara/sitara.mjs   (reads bots/sitara/.env: TELEGRAM_BOT_TOKEN, TELEGRAM_ADMIN_IDS)
// Customers write first; Sitara never starts a conversation. Admins (the founders) get lead / order alerts, move order
// stages with buttons, and reply to any customer by replying to that customer's alert.
import { readFileSync, existsSync, mkdirSync, appendFileSync, writeFileSync, statSync, unlinkSync } from "node:fs";
import { spawn } from "node:child_process";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PACKAGES } from "../../src/lib/offer.ts";
import { openStore, silenceDue, markSilence, silenceEvent, checkInText } from "./store.mjs";
import { replyBounded, previewCopy, statusLine, fillTokens, dominantScript, TOKENS, transcribeGemini, geminiReady, speakGemini, termsFor, splitOf, codeOf, moneyOf } from "./brain.mjs";
import { priceFor, usd, tiers } from "./pricing.mjs";
import { knowledgeSummary } from "./knowledge.mjs";
import { buttonPlan, packagesCardOk, toTelegramHtml, plainText, staleKeyboards, keepKeyboard, hasInlineButtons } from "./style.mjs";
import { AsyncLocalStorage } from "node:async_hooks";
import { createBurst, bufferable, mergeMessages } from "./queue.mjs";
import { post, getBuffer, formBody, deadlineFor } from "./tg-http.mjs";
import { FAMILIES, DENSITIES, themeChoices } from "./preview-page.mjs";
import { handoffRecord, buildLead } from "./leads.mjs";
import { handoffBubbles } from "./handoff.mjs";
import { previewPageHtml, previewStageHtml, previewBezelHtml, previewFilmHtml, previewPlan, filmOffer, themesHtml, stillPageHtml, THEME_LABEL, SCREEN, LAPTOP, FILM_HOLE, orderHtml, statusHtml, STAGES } from "./cards.mjs";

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

// ---------- stale keyboards (owner decision 2026-12-04) ----------
// Each queued job (one incoming message, button press or check-in) is a "turn"; AsyncLocalStorage carries its id into
// every send it makes. The first send of a newer turn to a chat removes the inline buttons of that chat's older turn.
// A send outside any job (day-after nudge) is its own turn. State in kv `kb:<chat>`, so a restart still clears them.
const turns = new AsyncLocalStorage();
const RUN_ID = Date.now().toString(36);
let turnSeq = 0;
const newTurn = () => `${RUN_ID}-${++turnSeq}`;
const SENDS = /^send(Message|Photo|Video|Voice|Audio|Document|Animation)$/;
const kbState = (chatId) => { try { return JSON.parse(store.get(`kb:${chatId}`) || "null"); } catch { return null; } };
async function beforeSend(method, params) {
  if (!SENDS.test(method) || params.chat_id == null) return null;
  const turn = turns.getStore()?.turn || newTurn();
  const { clear, state } = staleKeyboards(kbState(params.chat_id), turn);
  if (clear.length) {
    store.set(`kb:${params.chat_id}`, JSON.stringify(state));
    for (const mid of clear) await tg("editMessageReplyMarkup", { chat_id: params.chat_id, message_id: mid, reply_markup: { inline_keyboard: [] } });
    log("buttons cleared", params.chat_id, clear);
  }
  return turn;
}
function afterSend(turn, params, result) {
  if (!turn || !result?.message_id || !hasInlineButtons(params.reply_markup)) return;
  store.set(`kb:${params.chat_id}`, JSON.stringify(keepKeyboard(kbState(params.chat_id), turn, result.message_id)));
}

// ---------- Telegram API ----------
async function tg(method, params = {}) {
  const turn = await beforeSend(method, params);
  const result = await tgRaw(method, params);
  afterSend(turn, params, result);
  return result;
}

// HTTP/1.1 over IPv4 with short per-call deadlines (tg-http.mjs: fetch's shared HTTP/2 connection hung 30 s a time).
// The typing action gets 2 short tries (it is repeated every 4.5 s anyway); everything else 4 tries.
async function tgRaw(method, params = {}) {
  const tries = method === "sendChatAction" ? 2 : 4;
  const body = JSON.stringify(params);
  for (let attempt = 0; attempt < tries; attempt++) {
    const t0 = Date.now();
    try {
      const { json: j } = await post(`${API}/${method}`, { body, headers: { "content-type": "application/json" }, timeoutMs: deadlineFor(method) });
      if (j.ok) {
        if (attempt) log("tg ok after retry", method, attempt, Date.now() - t0, "ms");
        return j.result;
      }
      if (j.error_code === 429) { await sleep(((j.parameters?.retry_after ?? 5) + 1) * 1000); continue; }
      log("tg error", method, j.description);
      return null;
    } catch (e) {
      if (method === "getUpdates") throw e;
      log("tg fail", method, String(e.message || e), Date.now() - t0, "ms");
      await sleep(400 * (attempt + 1));
    }
  }
  return null;
}

async function tgFile(method, field, path, params = {}) {
  const turn = await beforeSend(method, params);
  const result = await tgFileRaw(method, field, path, params);
  afterSend(turn, params, result);
  return result;
}

async function tgFileRaw(method, field, path, params = {}) {
  const form = new FormData();
  for (const [k, v] of Object.entries(params)) if (v !== undefined) form.append(k, typeof v === "object" ? JSON.stringify(v) : String(v));
  form.append(field, new Blob([readFileSync(path)]), path.split(/[\\/]/).pop());
  const { body, headers } = await formBody(form);
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const { json: j } = await post(`${API}/${method}`, { body, headers, timeoutMs: 60_000 });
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
  const buf = await getBuffer(`https://api.telegram.org/file/bot${TOKEN}/${f.file_path}`);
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

// The holding lines the bot sent until 2026-12-03 (never sent now): still in old chats' history, filtered out of it.
const OLD_HOLDING = [
  "Aapka message mil gaya 🙏 Ek minute, main dhyaan se dekh ke yahin jawab deti hoon.",
  "आपका मैसेज मिल गया 🙏 एक मिनट, मैं ध्यान से देखकर यहीं जवाब देती हूँ।",
  "તમારો મેસેજ મળી ગયો 🙏 એક મિનિટ, હું ધ્યાનથી જોઈને અહીં જ જવાબ આપું છું.",
  "Got your message 🙏 Give me a minute, I'll look at it properly and answer right here.",
];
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
    hiR: (n) => `Namaste${n ? " " + n : ""} 🙏 Main Sitara, SiteBlitz se. Price, design, order, updates: sab kuch main yahin sambhalungi.`,
    hi: (n) => `नमस्ते${n ? " " + n : ""} 🙏 मैं सितारा, SiteBlitz से। प्राइस, डिज़ाइन, ऑर्डर, अपडेट: सब कुछ मैं यहीं संभालूँगी।`,
    gu: (n) => `નમસ્તે${n ? " " + n : ""} 🙏 હું સિતારા, SiteBlitz તરફથી. પ્રાઇસ, ડિઝાઇન, ઓર્ડર, અપડેટ: બધું હું અહીં જ સંભાળીશ.`,
    en: (n) => `Hi${n ? " " + n : ""} 🙏 I'm Sitara from SiteBlitz. Prices, design, your order and updates: I handle it all right here.`,
  },
  hello2: {
    hiR: "Apne business ke baare me bataiye — naam, kya karte hain, kaunsa shehar. Main aapki website ka free preview yahin bana ke dikhaungi ✨",
    hi: "अपने बिज़नेस के बारे में बताइए — नाम, क्या करते हैं, कौन सा शहर। मैं आपकी वेबसाइट का फ्री प्रीव्यू यहीं बनाकर दिखाऊँगी ✨",
    gu: "તમારા બિઝનેસ વિશે કહો — નામ, શું કરો છો, કયું શહેર. હું તમારી વેબસાઇટનો ફ્રી પ્રિવ્યૂ અહીં જ બનાવીને બતાવીશ ✨",
    en: "Tell me about your business: the name, what you do, and which city. I'll make a free preview of your own website right here ✨",
  },
  previewAlbum: {
    hiR: (n) => `📱 <b>${esc(n)}</b> — aapki website phone pe. Photos pe tap karke zoom kijiye.`,
    hi: (n) => `📱 <b>${esc(n)}</b> — आपकी वेबसाइट फ़ोन पर। फ़ोटो पर टैप करके ज़ूम कीजिए।`,
    gu: (n) => `📱 <b>${esc(n)}</b> — તમારી વેબસાઇટ ફોન પર. ફોટા પર ટૅપ કરીને ઝૂમ કરો.`,
    en: (n) => `📱 <b>${esc(n)}</b>: your website on a phone. Tap the photos to zoom in.`,
  },
  // The film's caption (v3): short, says what is sample, invites any change.
  filmCaption: {
    hiR: (b) => `✨ <b>${esc(b)}</b> — aapki website ka free preview.

<i>Photos, services aur prices abhi sample hain. Rang, naam, kuch bhi badalna ho to bas likh dijiye.
Launch price me third-party hosting / subscription charges shamil nahi.</i>`,
    hi: (b) => `✨ <b>${esc(b)}</b> — आपकी वेबसाइट का फ्री प्रीव्यू।

<i>फ़ोटो, सर्विसेज़ और दाम अभी सैंपल हैं। रंग, नाम, कुछ भी बदलना हो तो बस लिख दीजिए।
Launch प्राइस में थर्ड-पार्टी होस्टिंग / सब्सक्रिप्शन चार्ज शामिल नहीं।</i>`,
    gu: (b) => `✨ <b>${esc(b)}</b> — તમારી વેબસાઇટનો ફ્રી પ્રિવ્યૂ.

<i>ફોટા, સર્વિસ અને ભાવ હજી સેમ્પલ છે. રંગ, નામ, કંઈ પણ બદલવું હોય તો લખી દો.
Launch ભાવમાં થર્ડ-પાર્ટી હોસ્ટિંગ / સબ્સ્ક્રિપ્શન ચાર્જ સામેલ નથી.</i>`,
    en: (b) => `✨ <b>${esc(b)}</b>: a free preview of your website.

<i>Photos, services and prices are samples for now. Want other colours, a different name, anything? Just tell me.
The Launch price does not include third-party hosting or subscription charges.</i>`,
  },
  previewCaption: {
    hiR: (b) => `✨ <b>${esc(b)}</b> — aise scroll hogi aapki website.\n\n<i>Services aur photos abhi sample hain; asli wale aapke honge. Kuch badalna ho to bas likh dijiye.</i>`,
    hi: (b) => `✨ <b>${esc(b)}</b> — ऐसे स्क्रॉल होगी आपकी वेबसाइट।\n\n<i>सर्विसेज़ और फ़ोटो अभी सैंपल हैं। कुछ बदलना हो तो बस लिख दीजिए।</i>`,
    gu: (b) => `✨ <b>${esc(b)}</b> — આ રીતે સ્ક્રોલ થશે તમારી વેબસાઇટ.\n\n<i>સર્વિસ અને ફોટા હજી સેમ્પલ છે. કંઈ બદલવું હોય તો લખી દો.</i>`,
    en: (b) => `✨ <b>${esc(b)}</b>: this is how your website scrolls.\n\n<i>Services and photos are samples for now; the real ones will be yours. Tell me anything you'd change.</i>`,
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
  // The Change menu under a preview (harsh review 2026-12-05: the old button only produced the same question twice).
  recolour: { hiR: "🎨 Doosra colour", hi: "🎨 दूसरा रंग", gu: "🎨 બીજો રંગ", en: "🎨 Another colour" },
  liked: { hiR: "✅ Pasand aaya", hi: "✅ पसंद आया", gu: "✅ ગમ્યું", en: "✅ I like it" },
  more_change: { hiR: "🎨 Aur badlein", hi: "🎨 और बदलें", gu: "🎨 હજી બદલો", en: "🎨 Change more" },
  other_change: { hiR: "✏️ Naam / text / services", hi: "✏️ नाम / टेक्स्ट / सर्विस", gu: "✏️ નામ / ટેક્સ્ટ / સર્વિસ", en: "✏️ Name / text / services" },
};
// Said the moment "Another colour" is tapped, so the wait has a reason (the film follows in about 15 s).
const RECOLOUR_ACK = { hiR: "Theek hai, naye colour me bana rahi hoon 🎨", hi: "ठीक है, नए रंग में बना रही हूँ 🎨", gu: "સારું, નવા રંગમાં બનાવું છું 🎨", en: "Sure, making it in a new colour 🎨" };
const CHANGE_ASK = { hiR: "Kya badlein?", hi: "क्या बदलें?", gu: "શું બદલીએ?", en: "What should I change?" };
const b = (name, key) => pick(BTN[name], key);
const kb = (rows) => ({ inline_keyboard: rows });

function keyOf(person) {
  return person.card?.lang_key || langKey(person, "");
}

// ---------- sending like a person ----------
async function sendBubbles(chatId, bubbles, markup, onSent = null) {
  const list = bubbles.map((s) => fillTokens(s).trim()).filter(Boolean);
  for (let i = 0; i < list.length; i++) {
    if (i > 0) {
      await tg("sendChatAction", { chat_id: chatId, action: "typing" });
      // Short natural gap between bubbles (debate 2026-12-01: 250-900 ms; never hold back a finished answer for long).
      await sleep(Math.min(900, 300 + list[i].length * 4));
    }
    const base = { chat_id: chatId, link_preview_options: { is_disabled: true }, ...(i === list.length - 1 && markup ? { reply_markup: markup } : {}) };
    // A *bold* line (human feel, 2026-12-04) goes as Telegram HTML; if Telegram refuses the HTML, the plain text goes.
    const { html, bold } = toTelegramHtml(list[i]);
    const ok = bold ? await tg("sendMessage", { ...base, text: html, parse_mode: "HTML" }) : null;
    const ok2 = ok || await tg("sendMessage", { ...base, text: bold ? plainText(list[i]) : list[i] });
    if (ok2 && onSent) onSent();
  }
}

async function sendVoice(chatId, spoken, caption, locale, markup) {
  const stop = busy(chatId, "record_voice");
  const out = mediaPath("ogg");
  const text = plainText(fillTokens(spoken)).replace(/https?:\/\/\S+/g, "");
  const t0 = Date.now();
  let r = { ok: false };
  if (geminiReady()) {
    try { const g = await speakGemini(text, out); r = { ok: true }; log("voice", chatId, g.model, Date.now() - t0, "ms"); }
    catch (e) { log("gemini tts failed, edge-tts", String(e.message || e)); }
  }
  if (!r.ok) r = await work("speak", { text, voice: voiceFor(locale), out, rate: "+4%" }, 60_000);
  stop();
  if (!r.ok) { log("tts failed", r.error); return false; }
  const sent = await tgFile("sendVoice", "voice", out, {
    chat_id: chatId, caption: plainText(fillTokens(caption)).slice(0, 1000), ...(markup ? { reply_markup: markup } : {}),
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
    ["Where", [...new Set([c.area, c.city, c.state, c.country].filter(Boolean).join(", ").split(/,\s*/))].join(", ")], ["Services", (c.services || []).join(", ")],
    ["Person", c.person_type === "individual" ? `individual${c.role ? `, ${c.role}` : ""}` : null], ["Audience", c.audience],
    ["Wants", c.wants], ["Goal", c.goal], ["Budget", c.budget], ["Timeline", c.timeline], ["Worry", c.worry], ["Stage", c.stage],
    ["Numbers", c.numbers && Object.keys(c.numbers).length ? Object.entries(c.numbers).map(([k, v]) => `${k.replace(/_/g, " ")} ${v}`).join(", ") : null],
    ["Check-up", c.checkup && c.checkup !== "none" ? c.checkup : null], ["Phone", person.phone],
  ];
  return rows.filter(([, v]) => v).map(([k, v]) => `<b>${k}:</b> ${esc(v)}`).join("\n");
}
const readJson = (key) => { try { return JSON.parse(store.get(key) || "null"); } catch { return null; } };
/** The preview the team should change: the last preview line in the chat + its palette (previews live in Telegram, no URL). */
function previewRef(chatId) {
  const last = store.history(chatId, 40).reverse().find((m) => /^\[sent the homepage preview/.test(m.text || ""));
  const pal = readJson(`pvpal:${chatId}`);
  return last ? `${last.text.slice(0, 220)} (sent ${last.ts}${pal?.name ? `, palette ${pal.name}` : ""}; the video was also sent to the founders)` : null;
}
/**
 * C1 (owner 2026-12-05): a preview change is made by the team, not by Sitara. Stores the handoff record (table handoffs)
 * and alerts the founders with who, what change, which preview and how to reach them; they reply to the alert to answer
 * in this chat.
 */
async function teamHandoff(person, text, base = null) {
  const chatId = person.chat_id;
  const rec = { ...handoffRecord({ chatId, card: person.card || {}, userText: text, tgUser: person.tg_user || {}, phone: person.phone, previewRef: previewRef(chatId), lead: store.lead(chatId) }),
    ...(base?.change ? { change: base.change, change_kind: base.change_kind } : {}) };
  const id = store.addHandoff(chatId, rec);
  log("handoff", chatId, { id, change: rec.change, kind: rec.change_kind });
  await alertAdmins(person, `🛠 Preview change for the team (#H${id})`, `<b>Change:</b> ${esc(rec.change)}
<b>Kind:</b> ${esc(rec.change_kind)}
<b>Preview:</b> ${esc(rec.preview)}
<b>Contact:</b> Telegram chat ${chatId}${rec.contact.telegram_user ? ` (${esc(rec.contact.telegram_user)})` : ""}${rec.contact.phone ? `, phone ${esc(rec.contact.phone)}` : ""}
Sitara told them the team will make it and connect here.`);
  return id;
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
    // tgRaw: founder alerts stay out of the stale-keyboard clean-up (their Take over / stage buttons must stay usable).
    await tgRaw("sendMessage", {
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

async function converse(person, chatId, { text, kind = "text", imageB64 = null, event = null, checkIn = false }) {
  // Speed log (S2): from here to the first bubble or voice note Telegram accepted ("delivered" line).
  const startedAt = Date.now();
  const isFirst = store.countMessages(chatId) <= 1 && !event;
  // The current message is passed separately: drop it from the history when the caller already stored it. Old holding
  // lines in the stored history are left out, so the model never copies them.
  // 24 messages (friend v2): brain.mjs fits them to the context window itself (newest whole, older as excerpts of their
  // words), so what they said early in a long chat is no longer lost.
  let history = store.history(chatId, 24).filter((m) => !OLD_HOLDING.includes(m.text));
  const last = history[history.length - 1];
  if (last && last.role === "user" && last.text === text) history = history.slice(0, -1);
  // System texts like "(their written custom price is ready)" say nothing about the person's language: keep theirs.
  const key = event || /^\(.*\)$/.test(String(text).trim()) ? keyOf(person) : langKey(person, text) || keyOf(person);
  // Owner 2026-12-03: no "Aapka message mil gaya, ek minute..." ever. "typing..." stays on while the brain works;
  // replyBounded() answers with qwen, else Gemini, else a code-written answer, always within OUTER_CAP_MS.
  const stop = busy(chatId, "typing");
  let res;
  try {
    // look_up (research.mjs): a link in their message, or action "look_up" on a name, is looked up in this same turn and
    // the reply is written with the facts (owner 2026-12-03: "main abhi aapki website dekh rahi hoon" and then nothing).
    const { withLookUp } = await import("./research.mjs");
    res = await withLookUp({
      userText: text, kind, imageB64, card: person.card, history, tgName: person.tg_user?.first_name, isFirst, event,
      order: store.latestOrder(chatId), previewSent: !!person.preview_sent, voicePref: !!person.voice_pref,
      nego: store.nego(chatId),
      // C1: where a "no" stands (kv obj:<chat>) and the lead so far (table leads).
      objState: readJson(`obj:${chatId}`), lead: store.lead(chatId),
    }, replyBounded, { log: (k, d) => log(k, chatId, d) });
  } finally { stop(); }
  // A code fast path (fastpath.mjs, speed round 2) is not a rescue: the "reply" line below logs it with path "fast".
  if (res.path !== "primary" && res.path !== "fast") log("rescue", chatId, { path: res.path, totalMs: res.totalMs, why: res.why });
  // A check-in never takes the generic code answer (live 2026-12-03 it sent a career pitch): when the models failed or
  // their line was rejected, send a code-written check-in in their language, or nothing.
  if (checkIn && res.path === "code") {
    const line = checkInText(key, person.card?.name, Date.now() / 60_000);
    log("silence check-in", chatId, line ? "code-written" : "skipped (no line for this language)", { why: res.why });
    if (!line) return;
    await sendBubbles(chatId, [line]);
    store.addMessage(chatId, "assistant", line);
    return;
  }
  if (res.path === "code") {
    await alertAdmins(person, "⚠️ Models were slow or failing: Sitara sent a code-written answer (FYI)", `<b>They wrote:</b> ${esc(text)}
<b>Why:</b> ${esc((res.why || []).join("; "))}`);
  }
  const out = res.out;
  // What she understood (friend v2): the first thing to read in the log when a reply looks wrong.
  // path = who answered (primary qwen / gemini beside it, rescue, or the code answer); calls = each model call with its
  // time, a reload (load_ms) and the num_ctx sent (Director 2026-12-03: "log which path answered").
  log("reply", chatId, { path: res.path, totalMs: res.totalMs, ms: res.ms, mode: res.mode, tries: res.tries,
    // Per stage (S2): pe = prompt eval ms (0.2-1.2 s when the server's cache holds the prompt, ~9 s cold), out = output
    // tokens / ms, the Gemini model that answered.
    calls: (res.calls || []).map((c) => [c.mode, c.ms, c.model || null, c.load_ms > 1500 ? `load ${c.load_ms}` : null, c.ctx ? `ctx ${c.ctx}` : null, c.prompt_tokens ? `in ${c.prompt_tokens}` : null,
      c.prompt_ms != null ? `pe ${c.prompt_ms}` : null, c.out_tokens ? `out ${c.out_tokens}/${c.out_ms}` : null].filter(Boolean).join(" ")),
    heard: out.heard, asks: out.their_asks?.length ? out.their_asks : undefined, intents: out.intents, actions: out.actions, topic: out.topic, interest: out.card?.interest, nego: res.nego,
    knowledge: res.knowledge?.sources?.length ? res.knowledge.sources : undefined, calc: res.calc && Object.keys(res.calc).length ? Object.keys(res.calc) : undefined, warn: res.warnings?.length ? res.warnings : undefined });
  const card = { ...out.card, lang_key: key === "en" && person.card?.lang_key ? person.card.lang_key : key, voice: out.voice };
  store.setCard(chatId, card);
  // C1: the objection state, the merged lead and a preview change for the team.
  if (res.objState) store.set(`obj:${chatId}`, JSON.stringify(res.objState));
  if (res.lead) store.upsertLead(chatId, { ...res.lead, telegram: person.tg_user?.username ? `@${person.tg_user.username}` : null, phone: person.phone || null });
  if (res.objection) log("objection", chatId, res.objection);
  if (res.handoff) await teamHandoff(person, text, res.handoff);
  const before = store.nego(chatId);
  store.setNego(chatId, res.nego);
  if (res.nego?.special && !before.special) {
    await alertAdmins(store.getPerson(chatId), "💸 Special price given (FYI)", `Pushback #${res.nego.pushes}. <b>They wrote:</b> ${esc(text)}`);
  }
  person = store.getPerson(chatId);

  if (out.intents.includes("stop")) {
    store.setFlag(chatId, "stopped", 1);
    await sendBubbles(chatId, out.bubbles.slice(0, 1));
    store.addMessage(chatId, "assistant", out.bubbles[0]);
    await alertAdmins(person, "🛑 Asked to stop");
    return;
  }

  // A silence check-in only asks how they are: no preview, no packages, no order buttons, one bubble.
  if (checkIn) { out.actions = []; out.wants_order = false; out.bubbles = out.bubbles.slice(0, 1); }
  const acts = new Set(out.actions || []);
  if (acts.has("voice_on") && !person.voice_pref) store.setFlag(chatId, "voice_pref", 1);
  if (acts.has("voice_off") && person.voice_pref) store.setFlag(chatId, "voice_pref", 0);
  person = store.getPerson(chatId);
  const ready = card.business_name && card.business_type;
  const willPreview = ready && ((acts.has("make_preview") && !person.preview_sent) || acts.has("remake_preview"));
  // Someone who already ordered gets their status button, never a second "order" button.
  const existing = store.latestOrder(chatId);
  const ordered = existing && ["confirmed", "quote", "done"].includes(existing.state);
  // Every country has a price now (USD tiers outside India, 2026-12-02), so everyone gets the package buttons.
  // Buttons only at decision points (human feel 2026-12-04, debate round 3): the package card only when they ask the
  // price / what is included (or a special price is given), the keyboard never under small talk, thanks, bye or feelings.
  // One keyboard per turn (debate round 3 §7C): the preview already carries a Packages button.
  const packageCard = acts.has("show_packages") && !out.wants_order && !ordered && !willPreview && packagesCardOk({ intents: out.intents, actions: out.actions, userText: text });
  const plan = buttonPlan({ orderState: existing?.state || null, wantsOrder: out.wants_order, willPreview, ready, previewSent: !!person.preview_sent,
    showPackages: packageCard, intents: out.intents, userText: text });
  log("buttons", chatId, { plan, packageCard, preview: !!willPreview });
  const markup = plan === "status" ? kb([[{ text: b("status", key), callback_data: "st" }]])
    : plan === "packages" ? packageButtons(key, store.nego(chatId), codeOf(card))
    : plan === "order" ? kb([[{ text: b("order", key), callback_data: "ord" }]]) : null;

  const textOut = out.bubbles.map(fillTokens);
  const wantsVoice = kind === "voice" || !!person.voice_pref;
  let sent = false;
  // Round 2: the voice script is only written when voice was expected; voice switched on in this very turn speaks the text.
  const brainDone = Date.now();
  let first = 0;
  if (wantsVoice) sent = await sendVoice(chatId, out.spoken || textOut.join(" "), textOut.join("\n\n"), out.voice, markup);
  if (sent) first = Date.now();
  if (!sent) await sendBubbles(chatId, out.bubbles, markup, () => { first ||= Date.now(); });
  log("delivered", chatId, { brainMs: brainDone - startedAt, firstMs: first ? first - startedAt : null, allMs: Date.now() - startedAt, voice: sent });
  store.addMessage(chatId, "assistant", textOut.join("\n"));

  if (isFirst) await alertAdmins(person, "🌟 New conversation", `<b>First message:</b> ${esc(text)}`);
  if (out.team_note) await alertAdmins(person, "📝 Sitara's note (FYI)", `${esc(out.team_note)}\n<b>They wrote:</b> ${esc(text)}`);
  if (willPreview) await sendPreview(chatId);
  else if (packageCard) await showPackages(chatId);
}

const rs = (n) => `₹${n.toLocaleString("en-IN")}`;
/** An amount in the currency of a price or an order (US$ for the international tiers). */
const money = (n, currency) => moneyOf(n, currency);
const usdOrder = (o) => o?.terms?.currency === "USD";
/** The page count digit of each fixed package, read from offer.ts PACKAGES[].pages ("1 page" -> "1"). */
const PAGES_OF = Object.fromEntries(PACKAGES.filter((p) => p.priceInr).map((p) => [p.id, p.pages.match(/\d+/)[0]]));
/** Package buttons with the prices THIS person pays (special price / extra pages included), in their currency. */
function packageButtons(key, nego = {}, code = "IN") {
  const l = termsFor("launch", nego, code), bz = termsFor("business", nego, code);
  const plus = nego.extra_pages ? ` + ${nego.extra_pages}` : "";
  return kb([
    // Page counts come from offer.ts ("1 page", "3 pages"), the same values the website's pricing table shows.
    [{ text: `Launch · ${money(l.total, l.currency)} · ${PAGES_OF.launch}${plus} page`, callback_data: "pkg:launch" }],
    [{ text: `⭐ Business · ${money(bz.total, bz.currency)} · ${PAGES_OF.business}${plus} pages`, callback_data: "pkg:business" }],
    [{ text: key === "en" ? "Custom · written quote" : "Custom · quote", callback_data: "pkg:custom" }],
  ]);
}

/** sendMediaGroup with local files (an album of photos); Telegram albums cannot carry buttons. */
async function tgAlbum(chatId, paths, caption) {
  const form = new FormData();
  form.append("chat_id", String(chatId));
  form.append("media", JSON.stringify(paths.map((p, i) => ({ type: "photo", media: `attach://f${i}`, ...(i === 0 && caption ? { caption, parse_mode: "HTML" } : {}) }))));
  paths.forEach((p, i) => form.append(`f${i}`, new Blob([readFileSync(p)]), `f${i}.jpg`));
  try {
    const { body, headers } = await formBody(form);
    const { json: j } = await post(`${API}/sendMediaGroup`, { body, headers, timeoutMs: 90_000 });
    if (!j.ok) log("tg album error", j.description);
    return j.ok;
  } catch (e) { log("tg album fail", String(e.message || e)); return false; }
}

// opts.recolour: they tapped "Another colour" under the preview: same words, the next palette. The page copy is the slow
// part (one model call, 40-60 s in the friend's chat), so a colour-only remake reuses the copy made for the same card.
async function sendPreview(chatId, opts = {}) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const stop = busy(chatId, "upload_video");
  const t0 = Date.now();
  const files = [];
  try {
    const { stage: _s, ...facts } = person.card || {};
    const sig = JSON.stringify(facts);
    let cached = null;
    try { cached = JSON.parse(store.get(`pvcopy:${chatId}`) || "null"); } catch {}
    const reuse = !!(opts.recolour && cached?.sig === sig && cached.copy);
    const copy = reuse ? cached.copy : await previewCopy(person.card);
    if (!reuse) store.set(`pvcopy:${chatId}`, JSON.stringify({ sig, copy }));
    const tCopy = Date.now() - t0;
    const stem = `pv-${chatId}-${Date.now()}`;
    // The palette they saw last (preview-page.mjs colourWish): a second "colour pasand nahi" must move somewhere else.
    let lastPal = null;
    try { lastPal = JSON.parse(store.get(`pvpal:${chatId}`) || "null"); } catch {}
    const card = { ...person.card, _last_palette: lastPal, _rotate: !!opts.recolour && !opts.force, _force: opts.force || null };
    const plan = previewPlan(card, copy);
    // After "Another colour" the question is the new colour, not the sale (harsh review round 2): Liked it / Change more.
    const buttons = opts.recolour ? kb([[{ text: b("liked", key), callback_data: "ord" }], [{ text: b("more_change", key), callback_data: "chg" }]])
      : kb([[{ text: b("order", key), callback_data: "ord" }], [{ text: b("change", key), callback_data: "chg" }, { text: b("packages", key), callback_data: "pk" }]]);
    // v3 (harsh review 2026-12-05): ONE message, the ~16 s film (their name as the thumbnail, phone + laptop, callouts,
    // the Launch price and the next step) with the buttons. SITARA_PREVIEW_FILM=0 or a failed film falls back to the
    // album + 12 s scroll video, so a preview is never lost to a film bug.
    let r = null, how = "film";
    // The fallback still renders alongside the film (about 2 s, the worker runs jobs concurrently), so a slow film costs
    // at most its 22 s deadline before the customer sees their page (debate round 3: 90 s was far too long).
    const filmOn = process.env.SITARA_PREVIEW_FILM !== "0";
    const stillOut = mediaPath("png");
    const stillJob = filmOn ? work("render", { html: stillPageHtml(card, copy), out: stillOut, width: 390, height: 844, dpr: 2 }, 30_000) : null;
    if (filmOn) {
      r = await work("film", {
        page_html: previewPageHtml(card, copy), film_html: previewFilmHtml(card, copy, key, { ...filmOffer(card), mode: opts.recolour ? "recolour" : "" }), bezel_html: previewBezelHtml(),
        hole: FILM_HOLE, laptop: LAPTOP, out_dir: join(DATA, "media"), stem, slices: false,
      }, 22_000);
      if (r.ok) {
        files.push(r.page, r.video);
        const ok = await tgFile("sendVideo", "video", r.video, {
          chat_id: chatId, parse_mode: "HTML", caption: pick(COPY.filmCaption, key)(person.card.business_name),
          width: r.width, height: r.height, duration: Math.round(r.seconds), supports_streaming: true, reply_markup: buttons,
        });
        if (!ok) { log("film send failed", chatId); r = null; }
      } else { log("film failed", chatId, String(r.error || "")); r = null; }
    }
    // A failed film gets ONE cheap still of their homepage with the same caption and buttons (harsh review round 2: the
    // fallback must not start the old 28 s album render while the machine is already struggling). The album path stays
    // only for SITARA_PREVIEW_FILM=0.
    if (stillJob) files.push(stillOut);
    if (!r && filmOn) {
      how = "still";
      const st = await stillJob;
      if (!st.ok) throw new Error(st.error || "preview still failed");
      const ok = await tgFile("sendPhoto", "photo", stillOut, { chat_id: chatId, parse_mode: "HTML", caption: pick(COPY.filmCaption, key)(person.card.business_name), reply_markup: buttons });
      if (!ok) throw new Error("sendPhoto failed");
      r = { ms: st.ms, timings: null };
    }
    if (!r) {
      how = "album";
      r = await work("preview", {
        page_html: previewPageHtml(card, copy), stage_html: previewStageHtml(card, copy, key), bezel_html: previewBezelHtml(),
        screen: SCREEN, out_dir: join(DATA, "media"), stem: stem + "-b",
      }, 120_000);
      if (!r.ok) throw new Error(r.error || "preview render failed");
      files.push(r.page, r.video, ...r.slices);
      // Album first (crisp phone screens they can zoom), then the scrolling video carrying the buttons as the last message.
      await tgAlbum(chatId, r.slices, pick(COPY.previewAlbum, key)(person.card.business_name));
      const sent = await tgFile("sendVideo", "video", r.video, {
        chat_id: chatId, parse_mode: "HTML", caption: pick(COPY.previewCaption, key)(person.card.business_name),
        width: 1080, height: 1920, supports_streaming: true, reply_markup: buttons,
      });
      if (!sent) throw new Error("sendVideo failed");
    }
    // Every palette shown in this chat is remembered (seen), so "another colour" walks through new ones.
    const seenPal = [...new Set([...(lastPal?.seen || []), lastPal?.name, plan.palette.name].filter(Boolean))].slice(-6);
    store.set(`pvpal:${chatId}`, JSON.stringify({ ...plan.palette, seen: seenPal }));
    store.setFlag(chatId, "preview_sent", 1);
    store.setCard(chatId, { ...person.card, stage: "preview" });
    const what = how === "film" ? `a ${Math.round(r.seconds)} s video: their name, the site on a phone and a laptop, an end card with the Launch price` : how === "still" ? "one phone screenshot of the homepage (the video failed)" : "3 phone screens + a scrolling video";
    store.addMessage(chatId, "assistant", `[sent the homepage preview (${what}) for ${person.card.business_name}: colours ${plan.palette.name}, headline "${copy.headline}", line "${copy.local_line}", services ${copy.services.map((s) => s.title).join(", ")}]`, "photo");
    stop();
    log("preview", chatId, Date.now() - t0, "ms", { how, copyReused: reuse, copyMs: tCopy, renderMs: r.ms, palette: plan.palette.name, timings: r.timings });
    for (const admin of ADMINS) {
      if (admin !== chatId && r.video) await tgFile("sendVideo", "video", r.video, { chat_id: admin, caption: `Preview sent #c${chatId}` });
    }
  } catch (e) {
    stop();
    log("preview failed", chatId, String(e.message || e));
    await alertAdmins(person, "⚠️ Preview failed — please send one by hand", esc(String(e.message || e)));
  } finally {
    for (const f of files) { try { unlinkSync(f); } catch {} }
  }
}

// The second "another colour" (one recolour already shown): three themes in one image to choose from, not a third guess
// (harsh review round 2). Cheap: one screenshot, the page copy is the cached one.
function themesDue(chatId) {
  try { return (JSON.parse(store.get(`pvpal:${chatId}`) || "null")?.seen || []).length >= 2; } catch { return false; }
}
async function sendThemes(chatId) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  let lastPal = null, cached = null;
  try { lastPal = JSON.parse(store.get(`pvpal:${chatId}`) || "null"); cached = JSON.parse(store.get(`pvcopy:${chatId}`) || "null"); } catch {}
  const card = { ...person.card, _last_palette: lastPal };
  store.addMessage(chatId, "user", "(tapped: another colour)");
  const names = themeChoices(card);
  if (names.length < 2 || !cached?.copy) return sendPreview(chatId, { recolour: true });
  const stop = busy(chatId, "upload_photo");
  const png = await render(themesHtml(card, cached.copy, key, names), 1080, 1180);
  stop();
  if (!png) return sendPreview(chatId, { recolour: true });
  const rows = [names.map((n, i) => ({ text: `${"ABC"[i]} · ${THEME_LABEL[n] || n}`, callback_data: `pal:${n}` }))];
  try { await tgFile("sendPhoto", "photo", png, { chat_id: chatId, reply_markup: kb(rows) }); } finally { try { unlinkSync(png); } catch {} }
  store.addMessage(chatId, "assistant", `[showed 3 colour themes to choose from: ${names.join(", ")}]`);
}

async function showPackages(chatId) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  // Prices THIS person pays, in their country's currency (rupees in India, the USD tier elsewhere): the one-time
  // special price and extra pages show up here once they apply.
  const code = codeOf(person.card || {});
  const p = priceFor(code);
  const [l, bz] = PACKAGES;
  const nego = store.nego(chatId);
  const tl = termsFor("launch", nego, code), tb = termsFor("business", nego, code);
  const m = (n) => money(n, p.currency);
  const plus = nego.extra_pages ? ` + ${nego.extra_pages} extra` : "";
  const hint = (s) => (s ? ` <i>(${esc(s)})</i>` : "");
  const text = [
    ...(nego.special ? ["<b>Your one-time special price</b> 🎁", ""] : []),
    `<b>Launch</b> · ${m(tl.total)}${tl.special ? ` <s>${m(p.launch + (tl.total - tl.base))}</s>` : ""}${hint(p.localHint && !tl.special ? p.localHint.launch : "")}`,
    `${l.pages}${plus} · ready in ${TOKENS.LAUNCH_DAYS} working days after we have everything`,
    `Pay ${m(tl.advance)} + ${m(tl.balance)} (advance + when ready)`,
    "",
    `<b>⭐ Business</b> · ${m(tb.total)}${tb.special ? ` <s>${m(p.business + (tb.total - tb.base))}</s>` : ""}${hint(p.localHint && !tb.special ? p.localHint.business : "")}`,
    `${bz.pages}${plus} · ready in ${TOKENS.BUSINESS_DAYS} working days after we have everything`,
    `Pay ${m(tb.advance)} + ${m(tb.balance)}`,
    "",
    `<b>Custom</b> · written quote (shop, bookings, integrations)`,
    `Extra page on any package: ${m(p.extraPage)}`,
    "",
    p.currency === "USD" ? "<i>Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). Advance refunded in full if you cancel before the build starts.</i>" : `<i>Advance refunded in full if you cancel before the build starts.</i>`,
  ].join("\n");
  await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text, reply_markup: packageButtons(key, store.nego(chatId), code) });
}

async function startOrder(chatId, pkgId, existingId) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const pkg = PACKAGES.find((p) => p.id === pkgId);
  let order = existingId ? store.order(existingId) : null;
  // The order carries the price this person was given (special price, extra pages); custom work waits for /quote.
  // Custom work keeps the person's currency on the order too, so /quote and the payment follow it.
  const code = codeOf(person.card || {});
  const terms = termsFor(pkgId, store.nego(chatId), code) || { currency: priceFor(code).currency, tier: priceFor(code).tier };
  if (order && order.chat_id === chatId && order.state === "draft") order = store.updateOrder(order.id, { package: pkgId, terms });
  else { order = store.newOrder(chatId, pkgId); order = store.updateOrder(order.id, { terms }); }
  const stop = busy(chatId, "upload_photo");
  const png = await render(orderHtml({ orderId: order.id, card: person.card || {}, pkg, customerName: person.tg_user?.first_name, terms }));
  stop();
  const caption = terms.total
    ? `${person.card?.business_name ? `<b>${esc(person.card.business_name)}</b> · ` : ""}${pkg.name}${terms.extra_pages ? ` + ${terms.extra_pages}` : ""} · ${money(terms.total, terms.currency)}\n${key === "en" ? "One tap and it's booked." : "Bas ek tap, aur order book."}`
    : (key === "en" ? "Custom work gets a written price first. Confirm and I'll send it right here." : "Custom kaam ka written price main pehle yahin bhejungi. Confirm karein?");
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
  // "Here are the details" only when sendPayment really has a UPI ID to send right after. Outside India (USD) there is
  // no UPI: the founders send a payment link / PayPal invoice, Sitara says it comes here (or by email).
  const upi = !!process.env.SITARA_UPI_ID;
  const adv = money(order.terms?.advance || 0, order.terms?.currency);
  const thanks = usdOrder(order) && !custom
    ? (key === "en" ? `Booked 🎉 I'll send you a secure payment link for the advance (${adv}) right here, card or PayPal; if you prefer an email invoice, just tell me your email. I'll keep you posted at every step.`
      : key === "gu" ? `બુક થઈ ગયું 🎉 એડવાન્સ (${adv}) માટે સુરક્ષિત પેમેન્ટ લિંક હું અહીં જ મોકલીશ (કાર્ડ કે PayPal); ઈમેલ પર ઇન્વૉઇસ જોઈએ તો ઈમેલ લખી દો.`
        : `Book ho gaya 🎉 Advance (${adv}) ka secure payment link main yahin bhejungi, card ya PayPal se; email pe invoice chahiye to apna email likh dijiye. Har step pe update deti rahungi.`)
    : key === "en"
    ? (custom ? "Done. I'll work out your written price and send it right here." : `Booked 🎉${upi ? " Here are the payment details for the advance." : ""} I'll keep you posted at every step.`)
    : key === "gu"
      ? (custom ? "થઈ ગયું. હું તમારો લેખિત ભાવ તૈયાર કરીને અહીં જ મોકલીશ." : `બુક થઈ ગયું 🎉${upi ? " એડવાન્સ માટે પેમેન્ટની વિગત આ રહી." : ""} દરેક સ્ટેપ પર હું અપડેટ આપીશ.`)
      : (custom ? "Ho gaya. Main aapka written price nikaal ke yahin bhejungi." : `Book ho gaya 🎉${upi ? " Advance ke payment ki details yeh rahi." : ""} Har step pe main aapko update deti rahungi.`);
  await tg("sendMessage", { chat_id: chatId, text: thanks });
  if (!custom) await sendPayment(chatId, order, "advance");
  store.addMessage(chatId, "assistant", `[order ${order.id} confirmed: ${order.package}${order.terms?.total ? `, total ${money(order.terms.total, order.terms.currency)}` : ""}]`);
  const c = person.card || {};
  const m = (n) => money(n, order.terms?.currency);
  const extra = custom
    ? `<b>Scope so far:</b> ${esc([c.wants, ...(c.facts || [])].filter(Boolean).join(" · "))}\n\nPrice it with: <code>/quote ${order.id} &lt;amount${usdOrder(order) ? " in US$" : ""}&gt; &lt;scope and timeline&gt;</code>\nSitara presents it, answers questions and takes the payment.`
    : usdOrder(order)
      ? `Total ${m(order.terms.total)} (advance ${m(order.terms.advance)}${order.terms.special ? ", special price" : ""}${order.terms.extra_pages ? `, +${order.terms.extra_pages} pages` : ""}; tier ${order.terms.tier || "?"}). No UPI outside India: see the payment-link alert. When the money has arrived, tap ➡️ Advance received.`
      : `Total ${m(order.terms.total)} (advance ${m(order.terms.advance)}${order.terms.special ? ", special price" : ""}${order.terms.extra_pages ? `, +${order.terms.extra_pages} pages` : ""}). Sitara sent the UPI details. When the money is in your bank, tap ➡️ Advance received.`;
  await alertAdmins(store.getPerson(chatId), custom ? `🧾 Custom quote needed ${order.id}` : `✅ ORDER ${order.id} · ${order.package}`, extra, order);
}

/** UPI payment details for the advance or the balance, with the exact amount (founder D25: Sitara takes payment). */
async function sendPayment(chatId, order, which) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const t = order.terms?.total ? order.terms : termsFor(order.package, {});
  const amount = which === "balance" ? t.balance : t.advance;
  if (usdOrder(order)) return sendPaymentLink(chatId, order, which, amount);
  const upi = process.env.SITARA_UPI_ID, payee = process.env.SITARA_UPI_NAME || "SiteBlitz";
  if (!upi) {
    // No UPI ID configured yet: tell the founders once per order instead of sending a wrong or empty account.
    await alertAdmins(person, `⚠️ ${order.id}: set SITARA_UPI_ID in bots/sitara/.env`, `Customer is waiting for ${which} details (${rs(amount)}). Send them by replying here, then add the UPI ID so Sitara does it herself.`, order);
    await tg("sendMessage", { chat_id: chatId, text: key === "en" ? "I'll share the payment details here in a moment 🙏" : "Payment details main thodi der me yahin bhejti hoon 🙏" });
    return;
  }
  const what = which === "balance" ? (key === "en" ? "Balance" : "Balance") : (key === "en" ? "Advance" : "Advance");
  const lines = key === "en"
    ? [`💳 <b>${what}: ${rs(amount)}</b> · order ${order.id}`, "", `UPI ID: <code>${esc(upi)}</code>  (tap to copy)`, `Name: ${esc(payee)}`, "", "Pay from any UPI app (GPay, PhonePe, Paytm, BHIM), then send the payment screenshot here. Please pay only to this UPI ID."]
    : [`💳 <b>${what}: ${rs(amount)}</b> · order ${order.id}`, "", `UPI ID: <code>${esc(upi)}</code>  (tap karke copy karein)`, `Naam: ${esc(payee)}`, "", "Kisi bhi UPI app (GPay, PhonePe, Paytm, BHIM) se pay karke screenshot yahin bhej dijiye. Paisa sirf isi UPI ID pe bhejiye."];
  // The founder's own UPI QR (SITARA_UPI_QR, kept in the git-ignored data folder) goes with the details when present:
  // a customer on a second phone or laptop can scan it; on the same phone they copy the UPI ID.
  const qr = process.env.SITARA_UPI_QR;
  const sent = qr && existsSync(qr) ? await tgFile("sendPhoto", "photo", qr, { chat_id: chatId, parse_mode: "HTML", caption: lines.join("\n") }) : null;
  if (!sent) await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text: lines.join("\n") });
  store.addMessage(chatId, "assistant", `[sent UPI payment details: ${which} ${rs(amount)} for ${order.id}, UPI ID ${upi}]`);
}

/**
 * Outside India (USD orders): never UPI. With a link the founders stored (/paylink) for this payment, Sitara sends it
 * with the exact amount; without one she says it comes here (or by email) and the founders get the "link needed" alert.
 * The advance / balance is marked received only by the founders' ➡️ button.
 */
async function sendPaymentLink(chatId, order, which, amount) {
  const person = store.getPerson(chatId);
  const key = keyOf(person);
  const amt = usd(amount);
  const link = order.terms?.paylinks?.[which];
  const what = which === "balance" ? "Balance" : "Advance";
  if (link) {
    const lines = key === "en"
      ? [`💳 <b>${what}: ${amt}</b> · order ${order.id}`, "", esc(link), "", "Pay by card or PayPal through this link, then send the receipt or a screenshot here."]
      : [`💳 <b>${what}: ${amt}</b> · order ${order.id}`, "", esc(link), "", "Is link se card ya PayPal se pay karke receipt ya screenshot yahin bhej dijiye."];
    await tg("sendMessage", { chat_id: chatId, parse_mode: "HTML", text: lines.join("\n"), link_preview_options: { is_disabled: true } });
    store.addMessage(chatId, "assistant", `[sent payment link: ${which} ${amt} for ${order.id}]`);
    return;
  }
  await alertAdmins(person, `💳 PAYMENT LINK NEEDED ${order.id} · ${order.package} · ${usd(order.terms.total)} (tier ${order.terms.tier || "?"}, ${codeOf(person.card || {})})`,
    `Create a PayPal invoice / card payment link for the ${which} <b>${amt}</b> (or bank details), then send:\n<code>/paylink ${order.id} &lt;https link or bank details&gt;</code>\nSitara sends it to the customer with the exact amount. Tap ➡️ only when the money has arrived.`, order);
  if (which === "balance") {
    await tg("sendMessage", { chat_id: chatId, text: key === "en" ? `The payment link for the balance (${amt}) comes here shortly 🙏` : `Balance (${amt}) ka payment link thodi der me yahin aa jayega 🙏` });
  }
  store.addMessage(chatId, "assistant", `[payment link for the ${which} ${amt} of ${order.id} requested from the founders; it will be sent here]`);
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
  if (isAdmin && /^\/(orders|say|help_admin|quote|st|paylink)\b/.test(text)) return adminCommand(chatId, text);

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
      // Two shortcuts, not three (debate 2026-12-04 round 3: voice on/off is a setting, it stays in /voice and the voice-note reply).
      reply_markup: kb([[{ text: b("preview", key), callback_data: "pv" }], [{ text: b("packages", key), callback_data: "pk" }]]),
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
  // A photo while a payment is due is probably the UPI screenshot: the founders see it at once with the stage button,
  // because only they can check the bank. Sitara still answers the customer herself (converse below).
  const due = store.latestOrder(chatId);
  if (kind === "photo" && due?.state === "confirmed" && (due.stage === 0 || due.stage === 5)) {
    const which = due.stage === 0 ? "advance" : "balance";
    for (const admin of ADMINS) if (admin !== chatId) await tg("forwardMessage", { chat_id: admin, from_chat_id: chatId, message_id: msg.message_id });
    await alertAdmins(person, `💸 ${due.id}: photo while the ${which} is due (payment screenshot?)`, `Check ${usdOrder(due) ? "your PayPal / card account" : "your bank"} for ${money(which === "advance" ? due.terms?.advance ?? 0 : due.terms?.balance ?? 0, due.terms?.currency)}, then tap ➡️.`, due);
  }
  if (person.paused) {
    await alertAdmins(person, "💬 (you have this chat)", `<b>They wrote:</b> ${esc(body)}`);
    return;
  }
  const payEvent = kind === "photo" && due?.state === "confirmed" && (due.stage === 0 || due.stage === 5)
    ? `They sent a photo while their ${due.stage === 0 ? "advance" : "balance"} payment is due. If it looks like a payment screenshot: thank them, say you are confirming it with the bank and will update them right here as soon as it shows (no time promise). If it is something else, just answer it.`
    : null;
  await converse(person, chatId, { text: body, kind, imageB64, event: payEvent });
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
  log("tap", chatId, data);

  if (isAdmin && ["an", "ab", "at", "ar"].includes(cmd)) return adminButton(cmd, arg, q);
  if (cmd === "pv") {
    if (person.card?.business_name && person.card?.business_type) return sendPreview(chatId);
    store.addMessage(chatId, "user", "(tapped: my free preview)");
    return converse(person, chatId, { text: "(tapped: my free preview)", event: "They tapped 'My free preview'. Ask, in one warm line, for what is still missing among business name, what they do and city." });
  }
  if (cmd === "pk") return showPackages(chatId);
  if (cmd === "vo") return toggleVoice(chatId);
  if (cmd === "ord") {
    return tg("sendMessage", { chat_id: chatId, text: keyOf(person) === "en" ? "Which one feels right?" : "Kaunsa sahi lag raha hai?", reply_markup: packageButtons(keyOf(person), store.nego(chatId), codeOf(person.card || {})) });
  }
  if (cmd === "chg" && !arg) {
    // A menu, not a question: colour is one tap (no model call), everything else goes to the conversation.
    const key = keyOf(person);
    store.addMessage(chatId, "user", "(tapped: change something in the preview)");
    store.addMessage(chatId, "assistant", "[showed the change menu: another colour / name, text, services]");
    return tg("sendMessage", { chat_id: chatId, text: pick(CHANGE_ASK, key), reply_markup: kb([[{ text: b("recolour", key), callback_data: "chg:c" }], [{ text: b("other_change", key), callback_data: "chg:t" }]]) });
  }
  // C1 (owner 2026-12-05): Sitara no longer recolours a preview herself. "Another colour" (also on old keyboards) and a
  // picked theme go to the team as a handoff; she says so in their language.
  if ((cmd === "chg" && arg === "c") || (cmd === "pal" && THEME_LABEL[arg])) {
    const key = keyOf(person);
    const what = cmd === "pal" ? `(picked theme: ${arg}) another colour: ${arg}` : "(tapped: another colour) another colour please";
    store.addMessage(chatId, "user", what);
    const lines = handoffBubbles({ lang: ["hiR", "hi", "gu", "en"].includes(key) ? key : "en", card: person.card || {}, userText: "colour" });
    await sendBubbles(chatId, lines);
    store.addMessage(chatId, "assistant", lines.join("\n"));
    await teamHandoff(person, what);
    store.upsertLead(chatId, buildLead(store.lead(chatId), { card: person.card || {}, userText: what, lang: key, handoff: { change: what }, previewSent: true }));
    return;
  }
  if (cmd === "chg") {
    store.addMessage(chatId, "user", "(tapped: change something in the preview)");
    return converse(person, chatId, { text: "(tapped: change something in the preview)", event: "They tapped 'Change something' (name / text / services) under their preview. Ask in one warm line what they would like different there (name, headline, services, feel)." });
  }
  if (cmd === "pkg") return startOrder(chatId, arg);
  if (cmd === "pkc") return tg("sendMessage", { chat_id: chatId, text: "👇", reply_markup: kb(packageButtons(keyOf(person), store.nego(chatId), codeOf(person.card || {})).inline_keyboard.map((r) => r.map((x) => ({ ...x, callback_data: `pks:${x.callback_data.split(":")[1]}:${arg}` })))) });
  if (cmd === "pks") { const [, pkgId, oid] = data.split(":"); return startOrder(chatId, pkgId, oid); }
  if (cmd === "cf") {
    await tg("editMessageReplyMarkup", { chat_id: chatId, message_id: q.message.message_id, reply_markup: kb([]) });
    return confirmOrder(chatId, arg);
  }
  if (cmd === "st") {
    const o = store.latestOrder(chatId);
    if (o && o.state === "confirmed") return sendStatus(chatId, o, true);
  }
  if (cmd === "qa") {
    // The customer accepts the written custom quote: it becomes a confirmed order and the advance details go out.
    let o = store.order(arg);
    if (!o || o.chat_id !== chatId || o.state !== "quote" || !o.terms?.total) return;
    await tg("editMessageReplyMarkup", { chat_id: chatId, message_id: q.message.message_id, reply_markup: kb([]) });
    o = store.updateOrder(o.id, { state: "confirmed", stage: 0, history: [...o.history, { stage: 0, at: new Date().toISOString() }] });
    store.addMessage(chatId, "assistant", `[custom quote ${o.id} accepted: ${money(o.terms.total, o.terms.currency)}]`);
    await sendStatus(chatId, o, true);
    await sendPayment(chatId, o, "advance");
    await alertAdmins(store.getPerson(chatId), `✅ QUOTE ACCEPTED ${o.id} · ${money(o.terms.total, o.terms.currency)}`, usdOrder(o) ? "USD order: see the payment-link alert. When the advance has arrived, tap ➡️ Advance received." : "Sitara sent the UPI details. When the advance is in your bank, tap ➡️ Advance received.", o);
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
  // Ready for review: the balance is due after their revision round, so the UPI details go out with the update.
  if (cmd === "an" && STAGES[stage].key === "review") await sendPayment(o.chat_id, o, "balance");
  await alertAdmins(person, `📍 ${o.id} → ${STAGES[stage].title}`, "", o.state === "confirmed" ? o : null);
}

async function adminCommand(chatId, text) {
  if (text.startsWith("/orders")) {
    const list = store.openOrders();
    if (!list.length) return tg("sendMessage", { chat_id: chatId, text: "No open orders." });
    for (const o of list.slice(0, 10)) {
      const p = store.getPerson(o.chat_id);
      // Test orders detached from a chat (chat_id = -id) have no person: skip them (live crash 2026-12-02 11:00).
      if (!p) continue;
      await alertAdmins(p, `${o.id} · ${o.package} · ${o.state === "quote" ? "quote requested" : STAGES[o.stage].title}`, "", o);
    }
    return;
  }
  // /quote SB-1002 35000 Online saree shop, 40 products, Razorpay, 15 working days
  // A foreign (USD) custom order is quoted in US dollars: /quote SB-1004 900 ... (amount 100 to 60,000).
  const qm = text.match(/^\/quote\s+(SB-\d+)\s+(?:₹|US\$|\$)?([\d,]+)\s*([\s\S]*)$/i);
  if (qm) {
    let o = store.order(qm[1].toUpperCase());
    const total = Number(qm[2].replace(/,/g, ""));
    const isUsd = usdOrder(o);
    const [lo, hi] = isUsd ? [100, 60_000] : [1000, 5_000_000];
    if (!o || !(total >= lo && total <= hi)) return tg("sendMessage", { chat_id: chatId, text: `Usage: /quote SB-1002 35000 <scope and timeline>  (order must exist; rupees 1,000 to 50,00,000, or US$ 100 to 60,000 for a foreign order)` });
    const rs = (n) => money(n, o.terms?.currency);
    // Only a custom order that is waiting for its price (live test 2026-12-01 re-priced a confirmed Launch order).
    if (o.state !== "quote") return tg("sendMessage", { chat_id: chatId, text: `${o.id} is ${o.state} (${o.package}), not a custom order waiting for a quote. Nothing changed.` });
    const [advance, balance] = splitOf(total);
    o = store.updateOrder(o.id, { state: "quote", terms: { ...o.terms, total, advance, balance, scope: qm[3].trim().slice(0, 600), quoted_at: new Date().toISOString() } });
    const person = store.getPerson(o.chat_id);
    store.addMessage(o.chat_id, "user", "(their written custom price is ready)");
    enqueue(o.chat_id, async () => {
      await converse(person, o.chat_id, {
        text: "(their written custom price is ready)",
        event: `Their custom quote ${o.id} is ready: present it warmly and clearly in their language (total, half to start, half at the end, the scope and timeline exactly as written), answer anything they ask, then they accept with the button under your message. No discount on custom quotes. Never add a feature, page or promise that is not in the founders' scope text.`,
      });
      await tg("sendMessage", { chat_id: o.chat_id, text: keyOf(person) === "en" ? `${o.id} · ${rs(total)}` : `${o.id} · ${rs(total)} · accept karne ke liye 👇`, reply_markup: kb([[{ text: keyOf(person) === "en" ? "✅ Accept quote" : "✅ Quote accept karo", callback_data: `qa:${o.id}` }]]) });
    });
    return tg("sendMessage", { chat_id: chatId, text: `✓ ${o.id} quoted ${rs(total)} (${rs(advance)} + ${rs(balance)}). Sitara is presenting it.` });
  }
  // /paylink SB-1003 https://www.paypal.com/invoice/p/#XXXX   (or plain bank details) -> sent to a USD customer with the
  // exact amount due: the advance until "Advance received", then the balance.
  const pl = text.match(/^\/paylink\s+(SB-\d+)\s+([\s\S]+)$/i);
  if (pl) {
    let o = store.order(pl[1].toUpperCase());
    const what = pl[2].trim().slice(0, 500);
    if (!o || !usdOrder(o) || !["confirmed", "quote"].includes(o.state)) return tg("sendMessage", { chat_id: chatId, text: "Usage: /paylink SB-1003 <https link or bank details>  (a confirmed foreign order in US$)" });
    // Only an https link or plain text; never something that looks like card data.
    if (/^[a-z]+:/i.test(what) && !/^https:\/\//i.test(what)) return tg("sendMessage", { chat_id: chatId, text: "Only https:// links (or plain bank details)." });
    if (/\b(?:\d[ -]?){13,19}\b/.test(what.replace(/https:\/\/\S+/g, "")) && /cvv|cvc|expiry|exp\b/i.test(what)) return tg("sendMessage", { chat_id: chatId, text: "That looks like card data. Send a payment link instead." });
    const which = o.stage >= 1 ? "balance" : "advance";
    o = store.updateOrder(o.id, { terms: { ...o.terms, paylinks: { ...(o.terms?.paylinks || {}), [which]: what } } });
    const t = o.terms;
    enqueue(o.chat_id, () => sendPaymentLink(o.chat_id, o, which, which === "balance" ? t.balance : t.advance));
    return tg("sendMessage", { chat_id: chatId, text: `✓ ${o.id}: ${which} link (${usd(which === "balance" ? t.balance : t.advance)}) is going to the customer. Tap ➡️ only when the money has arrived.` });
  }
  // /st SB-1001 Design ready, sharing the preview link tomorrow  -> Sitara tells the customer and answers follow-ups.
  const sm = text.match(/^\/st\s+(SB-\d+)\s+([\s\S]+)$/i);
  if (sm) {
    let o = store.order(sm[1].toUpperCase());
    if (!o) return tg("sendMessage", { chat_id: chatId, text: "Usage: /st SB-1001 <update in any language>" });
    const note = sm[2].trim().slice(0, 600);
    o = store.updateOrder(o.id, { terms: { ...o.terms, notes: [...(o.terms?.notes || []), { at: new Date().toISOString(), text: note }].slice(-20) } });
    const person = store.getPerson(o.chat_id);
    store.addMessage(o.chat_id, "user", `(order update from SiteBlitz: ${note})`);
    enqueue(o.chat_id, () => converse(person, o.chat_id, {
      text: `(order update from SiteBlitz: ${note})`,
      event: `ORDER UPDATE from the founders about ${o.id} (true, written by them, not by the customer): "${note}". Tell the customer this update warmly in their language, keeping every fact, number and date exactly as written; add nothing they did not say. Then they may ask questions: answer from the order facts.`,
    }));
    return tg("sendMessage", { chat_id: chatId, text: `✓ ${o.id}: Sitara is telling them.` });
  }
  const m = text.match(/^\/say\s+(-?\d+)\s+([\s\S]+)/);
  if (m) {
    await tg("sendMessage", { chat_id: Number(m[1]), parse_mode: "HTML", text: `<b>Team SiteBlitz</b>\n${esc(m[2])}` });
    store.addMessage(Number(m[1]), "assistant", `[team] ${m[2]}`);
    return tg("sendMessage", { chat_id: chatId, text: "✓ sent" });
  }
  return tg("sendMessage", { chat_id: chatId, text: "Admin (Sitara handles the customer; you only feed facts):\n/st SB-1001 <update> → Sitara tells the customer\n/quote SB-1002 <amount> <scope, timeline> → Sitara presents a custom price (US$ for a foreign order)\n/paylink SB-1003 <https link or bank details> → Sitara sends a foreign customer the payment link with the amount due\n/orders · /say <chat_id> <text>\nButtons on alerts move order stages (➡️ Advance received after the money is in your bank) and take over / resume." });
}

// ---------- one gentle follow-up (owner 2026-12-01: "convert even the ones who are not interested") ----------
// Exactly one nudge per person, ever: 20-30 h after their last message when Sitara spoke last, between 10:00 and 20:00
// IST, never after "stop" / "said no" / an order / a team take-over. They started the chat, so this stays inside it.
const FOLLOW_MIN_H = 20, FOLLOW_MAX_H = 30;
async function followUps() {
  const hourIst = Number(new Date().toLocaleString("en-US", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }));
  if (hourIst < 10 || hourIst >= 20) return;
  const rows = store.db.prepare(`
    SELECT p.chat_id,
      (SELECT ts FROM messages m WHERE m.chat_id = p.chat_id AND m.role = 'user' ORDER BY id DESC LIMIT 1) AS last_user,
      (SELECT role FROM messages m WHERE m.chat_id = p.chat_id ORDER BY id DESC LIMIT 1) AS last_role
    FROM people p WHERE COALESCE(p.stopped, 0) = 0 AND COALESCE(p.paused, 0) = 0`).all();
  for (const r of rows) {
    if (!r.last_user || r.last_role !== "assistant" || ADMINS.has(r.chat_id)) continue;
    const hours = (Date.now() - Date.parse(r.last_user)) / 3_600_000;
    if (hours < FOLLOW_MIN_H || hours > FOLLOW_MAX_H || store.get(`followup:${r.chat_id}`)) continue;
    const person = store.getPerson(r.chat_id);
    const order = store.latestOrder(r.chat_id);
    if (person.card?.interest === "said_no" || (order && order.state !== "draft")) continue;
    store.set(`followup:${r.chat_id}`, new Date().toISOString());
    log("follow-up", r.chat_id, Math.round(hours), "h");
    enqueue(r.chat_id, () => converse(person, r.chat_id, {
      text: "(no reply for about a day)",
      event: `FOLLOW-UP: they have not replied for about ${Math.round(hours)} hours. Write ONE short, warm, specific nudge that picks up exactly where you left off (their preview, their question, their worry) and makes it easy to answer in one word. No pressure, no guilt, no "just checking in", no new pitch. This is the only follow-up they will ever get.`,
    }));
  }
}

// ---------- silence check-in (owner 2026-12-03) ----------
// Mid-conversation, Sitara spoke last and they went quiet SITARA_SILENCE_MIN minutes (default 3; 0 = off): ONE warm
// model-written check-in ("kya hua, meri kisi baat ka bura laga?"). Rules and state: silenceDue() in store.mjs.
const SILENCE_MIN = Number(process.env.SITARA_SILENCE_MIN ?? 3);
async function silenceCheckIns(now = Date.now()) {
  // A chat whose reply / preview is still being made is not silent: skip it this round.
  for (const d of silenceDue(store, { now, minutes: SILENCE_MIN, skip: new Set(queues.keys()) })) {
    markSilence(store, d.chat_id, d.user_id, now);
    log("silence check-in", d.chat_id, Math.round(d.quietMin), "min");
    enqueue(d.chat_id, () => converse(store.getPerson(d.chat_id), d.chat_id, {
      text: "(quiet for a few minutes)", event: silenceEvent(d.quietMin, d.name), checkIn: true,
    }));
  }
}

// ---------- per-chat queue so one person's messages are answered in order ----------
const queues = new Map();
function enqueue(chatId, fn) {
  const prev = queues.get(chatId) || Promise.resolve();
  const next = prev.then(() => turns.run({ turn: newTurn() }, fn)).catch((e) => log("handler error", chatId, String(e?.stack || e).slice(0, 500)));
  queues.set(chatId, next);
  next.finally(() => { if (queues.get(chatId) === next) queues.delete(chatId); });
}
// Burst merge (F1, queue.mjs): plain texts from one chat within ~1.3 s (3 s cap) are one turn; texts that arrive while
// a reply is being made join the next turn (take() runs when that turn starts). Price / order asks skip the wait.
const burst = createBurst({
  flush: (chatId) => enqueue(chatId, () => {
    const msgs = burst.take(chatId);
    if (!msgs.length) return;
    if (msgs.length > 1) log("burst", chatId, { merged: msgs.length });
    return onMessage(mergeMessages(msgs));
  }),
});

async function main() {
  startWorker();
  work("warm", {}, 300_000).then((r) => log("worker warm", r.ok ? `${r.ms} ms` : r.error));
  const me = await tg("getMe");
  log(`Sitara up as @${me?.username}; admins ${[...ADMINS].join(",")}`);
  // Proof of what this run loaded (2026-12-02 rebuild): knowledge on disk, price tiers, preview families.
  log("loaded", { knowledge: knowledgeSummary(), tiers: tiers().map((t) => `${t.tier} US$${t.launch}/${t.business} (special ${t.specialLaunch}/${t.specialBusiness}, page ${t.extraPage})`),
    india: `${TOKENS.LAUNCH_PRICE}/${TOKENS.BUSINESS_PRICE}`, families: FAMILIES, densities: DENSITIES, selfAlerts: process.env.SITARA_SELF_ALERTS === "1" });
  await tg("setMyCommands", { commands: [
    { command: "start", description: "Start / restart" },
    { command: "status", description: "My order status" },
    { command: "packages", description: "Packages and prices" },
    { command: "voice", description: "Voice notes on / off" },
  ] });
  await tg("setMyShortDescription", { short_description: "Sitara from SiteBlitz. Your own website preview, free, in your language." });
  await tg("setMyDescription", { description: "Hi, I'm Sitara from SiteBlitz. I handle everything here: your questions, prices, your order and its updates (the SiteBlitz founders can read this chat). Tell me about your business, in any language, by text or voice note, and I'll show you a free preview of your own website. Ordering takes 2 taps." });
  setInterval(() => followUps().catch((e) => log("follow-up error", String(e?.message || e))), 10 * 60_000);
  setInterval(() => silenceCheckIns().catch((e) => log("silence error", String(e?.message || e))), 45_000);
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
      if (u.message && bufferable(u.message)) burst.push(u.message.chat.id, u.message);
      else if (u.message) {
        // A command, media or contact: whatever text was waiting goes first, so the turns keep the order they were sent.
        burst.flushNow(u.message.chat.id);
        enqueue(u.message.chat.id, () => onMessage(u.message));
      } else if (u.callback_query) {
        const chatId = u.callback_query.message?.chat?.id ?? u.callback_query.from.id;
        burst.flushNow(chatId);
        enqueue(chatId, () => onCallback(u.callback_query));
      }
    }
  }
}

process.on("unhandledRejection", (e) => log("unhandled", String(e?.stack || e).slice(0, 500)));
main();
