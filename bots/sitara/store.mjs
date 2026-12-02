// Sitara's memory: one SQLite file (Node's built-in node:sqlite, no native install).
// people = the memory card per chat; messages = the conversation; orders = order + status history; kv = polling offset.
import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { mergeNumbers } from "./calc.mjs";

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
