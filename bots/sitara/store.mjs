// Sitara's memory: one SQLite file (Node's built-in node:sqlite, no native install).
// people = the memory card per chat; messages = the conversation; orders = order + status history; kv = polling offset.
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { mergeNumbers } from "./calc.mjs";
import { isClosing } from "./style.mjs";

export function openStore(file) {
  mkdirSync(dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS people (
      chat_id INTEGER PRIMARY KEY,
      tg_user TEXT NOT NULL DEFAULT '{}',
      card TEXT NOT NULL DEFAULT '{}',
      voice_pref INTEGER NOT NULL DEFAULT 0,
      stopped INTEGER NOT NULL DEFAULT 0,
      paused INTEGER NOT NULL DEFAULT 0,
      phone TEXT,
      preview_sent INTEGER NOT NULL DEFAULT 0,
      created TEXT NOT NULL,
      updated TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id INTEGER NOT NULL,
      role TEXT NOT NULL,
      kind TEXT NOT NULL DEFAULT 'text',
      text TEXT NOT NULL,
      ts TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS messages_chat ON messages(chat_id, id);
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      chat_id INTEGER NOT NULL,
      package TEXT NOT NULL,
      stage INTEGER NOT NULL DEFAULT 0,
      history TEXT NOT NULL DEFAULT '[]',
      state TEXT NOT NULL DEFAULT 'draft',
      created TEXT NOT NULL,
      updated TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS kv (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    -- C1 (2026-12-05): one lead per person, merged across turns (leads.mjs buildLead), and the team handoffs
    -- (preview changes Sitara no longer makes herself).
    CREATE TABLE IF NOT EXISTS leads (
      chat_id INTEGER PRIMARY KEY,
      data TEXT NOT NULL DEFAULT '{}',
      created TEXT NOT NULL,
      updated TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS handoffs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      chat_id INTEGER NOT NULL,
      kind TEXT NOT NULL,
      request TEXT NOT NULL,
      record TEXT NOT NULL DEFAULT '{}',
      status TEXT NOT NULL DEFAULT 'open',
      created TEXT NOT NULL,
      updated TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS handoffs_chat ON handoffs(chat_id, id);
  `);
  // D25: the price this order is really for (special price, extra pages, a custom quote, founders' status notes).
  if (!db.prepare("PRAGMA table_info(orders)").all().some((c) => c.name === "terms")) {
    db.exec("ALTER TABLE orders ADD COLUMN terms TEXT NOT NULL DEFAULT '{}'");
  }
  const now = () => new Date().toISOString();
  const order = (row) => row && { ...row, history: JSON.parse(row.history), terms: JSON.parse(row.terms || "{}") };

  const getPerson = db.prepare("SELECT * FROM people WHERE chat_id = ?");
  const insertPerson = db.prepare(
    "INSERT INTO people (chat_id, tg_user, created, updated) VALUES (?, ?, ?, ?) ON CONFLICT(chat_id) DO NOTHING",
  );

  const parse = (row) =>
    row && { ...row, tg_user: JSON.parse(row.tg_user), card: JSON.parse(row.card) };

  return {
    db,
    person(chatId, tgUser) {
      insertPerson.run(chatId, JSON.stringify(tgUser || {}), now(), now());
      return parse(getPerson.get(chatId));
    },
    getPerson: (chatId) => parse(getPerson.get(chatId)),
    setCard(chatId, card) {
      db.prepare("UPDATE people SET card = ?, updated = ? WHERE chat_id = ?").run(JSON.stringify(card), now(), chatId);
    },
    setFlag(chatId, field, value) {
      // Column names come from this fixed list only, never from user input.
      if (!["voice_pref", "stopped", "paused", "preview_sent", "phone"].includes(field)) throw new Error(field);
      db.prepare(`UPDATE people SET ${field} = ?, updated = ? WHERE chat_id = ?`).run(value, now(), chatId);
    },
    addMessage(chatId, role, text, kind = "text") {
      db.prepare("INSERT INTO messages (chat_id, role, kind, text, ts) VALUES (?, ?, ?, ?, ?)").run(
        chatId, role, kind, String(text), now(),
      );
    },
    history(chatId, limit = 16) {
      return db
        .prepare("SELECT role, kind, text, ts FROM messages WHERE chat_id = ? ORDER BY id DESC LIMIT ?")
        .all(chatId, limit)
        .reverse();
    },
    countMessages(chatId) {
      return db.prepare("SELECT COUNT(*) AS n FROM messages WHERE chat_id = ? AND role = 'user'").get(chatId).n;
    },
    newOrder(chatId, pkg) {
      const n = db.prepare("SELECT COUNT(*) AS n FROM orders").get().n + 1;
      const id = `SB-${String(1000 + n)}`;
      db.prepare("INSERT INTO orders (id, chat_id, package, created, updated) VALUES (?, ?, ?, ?, ?)").run(
        id, chatId, pkg, now(), now(),
      );
      return this.order(id);
    },
    order(id) {
      return order(db.prepare("SELECT * FROM orders WHERE id = ?").get(id));
    },
    latestOrder(chatId) {
      return order(db.prepare("SELECT * FROM orders WHERE chat_id = ? ORDER BY created DESC LIMIT 1").get(chatId));
    },
    openOrders() {
      return db
        .prepare("SELECT * FROM orders WHERE state IN ('confirmed','quote') ORDER BY created DESC LIMIT 30")
        .all()
        .map(order);
    },
    updateOrder(id, patch) {
      const o = this.order(id);
      const next = { ...o, ...patch };
      db.prepare("UPDATE orders SET package = ?, stage = ?, history = ?, state = ?, terms = ?, updated = ? WHERE id = ?").run(
        next.package, next.stage, JSON.stringify(next.history), next.state, JSON.stringify(next.terms || {}), now(), id,
      );
      return this.order(id);
    },
    /** Price talk state per person: { pushes, special, special_at, extra_pages }. */
    nego(chatId) {
      try { return JSON.parse(this.get(`nego:${chatId}`) || "{}"); } catch { return {}; }
    },
    setNego(chatId, value) {
      this.set(`nego:${chatId}`, JSON.stringify(value || {}));
    },
    /** The lead record for this person ({} when none yet). */
    lead(chatId) {
      try { return JSON.parse(db.prepare("SELECT data FROM leads WHERE chat_id = ?").get(chatId)?.data || "{}"); } catch { return {}; }
    },
    /** Insert or replace the merged lead (leads.mjs buildLead already merged it with the stored one). */
    upsertLead(chatId, lead) {
      db.prepare("INSERT INTO leads (chat_id, data, created, updated) VALUES (?, ?, ?, ?) ON CONFLICT(chat_id) DO UPDATE SET data = excluded.data, updated = excluded.updated")
        .run(chatId, JSON.stringify(lead || {}), now(), now());
    },
    leads(limit = 50) {
      return db.prepare("SELECT chat_id, data, updated FROM leads ORDER BY updated DESC LIMIT ?").all(limit).map((r) => ({ chat_id: r.chat_id, updated: r.updated, ...JSON.parse(r.data) }));
    },
    /** A team handoff (preview change); returns its id. */
    addHandoff(chatId, record) {
      const r = db.prepare("INSERT INTO handoffs (chat_id, kind, request, record, created, updated) VALUES (?, ?, ?, ?, ?, ?)")
        .run(chatId, record.kind || "preview_change", String(record.change || ""), JSON.stringify(record), now(), now());
      return Number(r.lastInsertRowid);
    },
    handoffs(status = "open", limit = 30) {
      return db.prepare("SELECT * FROM handoffs WHERE status = ? ORDER BY id DESC LIMIT ?").all(status, limit).map((r) => ({ ...r, record: JSON.parse(r.record) }));
    },
    setHandoffStatus(id, status) {
      db.prepare("UPDATE handoffs SET status = ?, updated = ? WHERE id = ?").run(String(status), now(), id);
    },
    get(key) {
      return db.prepare("SELECT value FROM kv WHERE key = ?").get(key)?.value ?? null;
    },
    set(key, value) {
      db.prepare("INSERT INTO kv (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value").run(
        key, String(value),
      );
    },
  };
}

// ---------- the memory card ----------
// Fields the code owns (never written by the model): language key and voice (sitara.mjs), whether the audience question
// was asked (asked at most once), the decision area last discussed (knowledge.mjs picks its guide from it).
export const CODE_FIELDS = ["lang_key", "voice", "audience_asked", "decision_area"];
const isFilled = (v) => v !== null && v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0)
  && !(typeof v === "object" && !Array.isArray(v) && !Object.keys(v).length);

/**
 * The card only grows: a null from the model never erases what the person said earlier. Business figures merge per
 * figure (a new valid number wins), channels and facts merge as lists, code-owned fields are kept.
 */
export function mergeCard(old = {}, next = {}, fields = []) {
  const merged = { ...(old || {}) };
  for (const f of fields) {
    const v = next?.[f];
    if (f === "numbers") {
      const n = mergeNumbers(old?.numbers, v);
      if (Object.keys(n).length) merged.numbers = n;
    } else if (f === "channels" && Array.isArray(v)) {
      merged.channels = [...new Set([...(old?.channels || []), ...v].map((x) => String(x).trim()).filter(Boolean))].slice(-8);
    } else if (isFilled(v)) merged[f] = v;
  }
  if (Array.isArray(merged.facts)) merged.facts = [...new Set(merged.facts.map((x) => String(x).trim()).filter(Boolean))].slice(-12);
  return merged;
}

// ---------- silence check-in (owner 2026-12-03: "kya hua Shivam ji, aapne baat karna band kar diya - meri kisi baat ka
// bura laga?") ----------
// When Sitara spoke last mid-conversation and the person has gone quiet for a few minutes, she checks in ONCE, warmly.
// The state lives in kv (`silence:<chat>` = { user_id, day, n }), so a restart loses nothing; sitara.mjs polls every 45 s.
const IST_MS = 330 * 60_000; // India has no daylight saving: IST is always UTC+5:30.
export const istHour = (ms) => new Date(ms + IST_MS).getUTCHours();
export const istDay = (ms) => new Date(ms + IST_MS).toISOString().slice(0, 10);
// Their last message closed the talk for now ("bye", "baad me baat karte", "thanks"): a "kya hua?" would be odd then.
const CLOSING = /\b(bye|good ?night|gn|tc|take care|later|baad me(in)?|phir baat|kal baat|thank(s| you)|thanku|dhanyavaad|dhanyavad|shukriya|aavjo|pachhi vaat)\b|धन्यवाद|शुक्रिया|बाद में|आभार/i;

/**
 * Chats that are due ONE silence check-in at `now` (ms). Rules: Sitara's message is the last one (not a founder's
 * `[team]` line), the person has been quiet at least `minutes` since it and wrote within `maxMinutes` (default 20: mid-conversation; a
 * 39-minute silence fired live on 2026-12-03 and is not one;
 * the 20-30 h nudge covers older silences), one check-in per silence (keyed on their last message id, so it resets when
 * they write again), one per conversation (a gap of `maxMinutes`+ starts a new one; owner decision 2026-12-04), at most
 * `perDay` per chat per IST day, none 21:00-09:00 IST, never after stop / take-over (paused) /
 * "said no" / an order, never after a closing line of theirs, never while the chat is busy (`skip`). Read only: the caller
 * records a sent check-in with markSilence().
 */
export function silenceDue(store, { now = Date.now(), minutes = 3, maxMinutes = 20, perDay = 2, skip = new Set() } = {}) {
  if (!(minutes > 0)) return [];
  const h = istHour(now);
  if (h < 9 || h >= 21) return [];
  const rows = store.db.prepare(`
    SELECT p.chat_id, p.card,
      (SELECT id FROM messages m WHERE m.chat_id = p.chat_id AND m.role = 'user' ORDER BY id DESC LIMIT 1) AS user_id,
      (SELECT ts FROM messages m WHERE m.chat_id = p.chat_id AND m.role = 'user' ORDER BY id DESC LIMIT 1) AS user_ts,
      (SELECT text FROM messages m WHERE m.chat_id = p.chat_id AND m.role = 'user' ORDER BY id DESC LIMIT 1) AS user_text,
      (SELECT role FROM messages m WHERE m.chat_id = p.chat_id ORDER BY id DESC LIMIT 1) AS last_role,
      (SELECT ts FROM messages m WHERE m.chat_id = p.chat_id ORDER BY id DESC LIMIT 1) AS last_ts,
      (SELECT text FROM messages m WHERE m.chat_id = p.chat_id ORDER BY id DESC LIMIT 1) AS last_text
    FROM people p WHERE COALESCE(p.stopped, 0) = 0 AND COALESCE(p.paused, 0) = 0`).all();
  const due = [];
  for (const r of rows) {
    if (!r.user_id || r.last_role !== "assistant" || skip.has(r.chat_id)) continue;
    if (String(r.last_text || "").startsWith("[team]")) continue;
    const quietMin = (now - Date.parse(r.last_ts)) / 60_000;
    const sinceUserMin = (now - Date.parse(r.user_ts)) / 60_000;
    if (!(quietMin >= minutes) || !(sinceUserMin <= maxMinutes)) continue;
    if (CLOSING.test(String(r.user_text || "")) || isClosing(r.user_text)) continue;
    let st = {};
    try { st = JSON.parse(store.get(`silence:${r.chat_id}`) || "{}"); } catch {}
    if (st.user_id === r.user_id) continue; // already checked in on this silence
    // Owner decision 2026-12-04 (round 2): once per CONVERSATION. A conversation ends at a gap of `maxMinutes` or more
    // between two messages (the same line that already separates "mid-conversation" from the 20-30 h nudge).
    if (st.at && !newConversationSince(store, r.chat_id, Date.parse(st.at), maxMinutes)) continue;
    if (st.day === istDay(now) && (st.n || 0) >= perDay) continue;
    let card = {};
    try { card = JSON.parse(r.card || "{}"); } catch {}
    if (card.interest === "said_no") continue;
    const order = store.latestOrder(r.chat_id);
    if (order && order.state !== "draft") continue;
    due.push({ chat_id: r.chat_id, user_id: r.user_id, quietMin, name: card.name || null });
  }
  return due;
}

/** True when the chat had a gap of `gapMin` or more after `sinceMs` (the last check-in): a new conversation began. */
function newConversationSince(store, chatId, sinceMs, gapMin) {
  if (!Number.isFinite(sinceMs)) return true;
  const ts = store.db.prepare("SELECT ts FROM messages WHERE chat_id = ? AND ts >= ? ORDER BY id").all(chatId, new Date(sinceMs).toISOString())
    .map((m) => Date.parse(m.ts));
  let prev = sinceMs;
  for (const t of ts) { if (t - prev >= gapMin * 60_000) return true; prev = t; }
  return false;
}

/** Records a sent check-in: one per silence (their last message id), counted per IST day. */
export function markSilence(store, chatId, userId, now = Date.now()) {
  let st = {};
  try { st = JSON.parse(store.get(`silence:${chatId}`) || "{}"); } catch {}
  const day = istDay(now);
  store.set(`silence:${chatId}`, JSON.stringify({ user_id: userId, day, n: st.day === day ? (st.n || 0) + 1 : 1, at: new Date(now).toISOString() }));
}

/** The event prompt for the model (converse() in sitara.mjs): one short warm check-in, written by the model. */
export function silenceEvent(minutes, name) {
  const who = name ? `Their name is ${name}: use it the way they would like ("${name} ji" in Hindi / Gujarati).` : "You do not know their real name: do not use the Telegram name, do not ask for it now.";
  return `SILENCE CHECK-IN: you spoke last and they have not replied for about ${Math.round(minutes)} minutes, in the middle of the conversation. Write ONE short, warm check-in (1-2 lines, one bubble) in exactly their language and script, the way a caring friend would: pick up the open thread (your last question, their preview, their worry), and gently ask whether something you said bothered them or was unclear, so they feel you would truly miss them if they left (e.g. in Hindi: "Kya hua, aapne baat karna band kar diya - meri kisi baat ka bura laga?"). ${who} Make it easy to answer in one word. No pitch, no price, no new question about the business, no guilt trip, no "just checking in", no actions. This is the only check-in for this silence.`;
}

// The check-in when the models fail or their line is rejected (live 2026-12-03: the generic code answer sent a career
// pitch instead). Code-written, in the chat's language / script, varied; null = skip (no line for that language).
const CHECKIN_LINES = {
  hiR: [(n) => `${n ? n + " ji" : "Ji"}, sab theek? Agar meri kisi baat se bura laga ho ya kuch clear nahi hua toh bas bata dijiye.`,
    (n) => `${n ? n + " ji, " : ""}kya hua, aap achanak chup ho gaye? Meri kisi baat ka bura laga ho toh ek baar bata dijiye.`,
    (n) => `${n ? n + " ji, " : ""}main yahin hoon. Kuch samajh nahi aaya ho ya kuch accha na laga ho toh bina jhijhak bataiye.`],
  hi: [(n) => `${n ? n + " जी" : "जी"}, सब ठीक? अगर मेरी किसी बात से बुरा लगा हो या कुछ साफ़ नहीं हुआ तो बस बता दीजिए।`,
    (n) => `${n ? n + " जी, " : ""}क्या हुआ, आप अचानक चुप हो गए? मेरी किसी बात का बुरा लगा हो तो एक बार बता दीजिए।`,
    (n) => `${n ? n + " जी, " : ""}मैं यहीं हूँ। कुछ समझ नहीं आया हो या अच्छा न लगा हो तो बेझिझक बताइए।`],
  gu: [(n) => `${n ? n + " જી" : "જી"}, બધું બરાબર? મારી કોઈ વાતનું ખોટું લાગ્યું હોય કે કંઈ સ્પષ્ટ ન થયું હોય તો જરૂર કહેજો.`,
    (n) => `${n ? n + " જી, " : ""}શું થયું, તમે અચાનક શાંત થઈ ગયા? મારી કોઈ વાતનું ખોટું લાગ્યું હોય તો એક વાર કહેજો.`,
    (n) => `${n ? n + " જી, " : ""}હું અહીં જ છું. કંઈ સમજાયું ન હોય કે ગમ્યું ન હોય તો બેધડક કહેજો.`],
  en: [(n) => `${n ? n + ", " : ""}all good? If something I said bothered you or wasn't clear, just tell me.`,
    (n) => `${n ? n + ", " : ""}you went quiet - did something I said not sit right? Just let me know.`,
    (n) => `${n ? n + ", " : ""}I'm still here. If anything was unclear or didn't feel right, tell me honestly.`],
};
/** One code-written check-in line for language key `key` (hiR / hi / gu / en), varied by `seed`; null for other languages. */
export function checkInText(key, name, seed = 0) {
  const lines = CHECKIN_LINES[key];
  if (!lines) return null;
  const n = name && /^[\p{L} .'-]{1,30}$/u.test(String(name)) ? String(name).trim() : "";
  return lines[Math.abs(Math.floor(seed)) % lines.length](n);
}
