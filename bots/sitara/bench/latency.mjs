// Latency bench (S2 speed, 2026-12-04): replays real owner turns from a COPY of sitara.db through the brain offline
// (no Telegram, nothing written to the db) and reports p50 / p90 of the wall-clock answer time, which path answered and
// where the time went per model call.
//   node bots/sitara/bench/latency.mjs --db E:/tmp/_s2/sitara.db --chat 5589536490 --n 20 [--out file.json] [--env KEY=V,...]
// The db must be a copy: the live bot writes the real file. Turns are the last N user text messages of that chat; each
// turn gets the 24 messages before it as history, as the bot does. The card / nego are today's (not historical).
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const here = dirname(fileURLToPath(import.meta.url));
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
// .env first (Gemini keys), exactly like sitara.mjs: values already in the environment win.
for (const f of [join(here, "..", ".env")]) {
  if (!existsSync(f)) continue;
  for (const line of readFileSync(f, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
  }
}
for (const kv of String(arg("env", "")).split(",").filter(Boolean)) { const [k, ...v] = kv.split("="); process.env[k] = v.join("="); }

// --brain <dir relative to bots/sitara> runs a committed snapshot (eval/.baseline/<sha>/bots/sitara, made with
// `git archive <sha> bots/sitara src/lib | tar -x -C bots/sitara/eval/.baseline/<sha>`). --ab <dirA>,<dirB> runs every
// turn on both, alternating which goes first (the server's prompt cache favours the second), and reports each.
const { pathToFileURL } = await import("node:url");
const load = async (d) => (await import(pathToFileURL(join(here, "..", d, "brain.mjs")).href)).replyBounded;
const ab = String(arg("ab", "")).split(",").filter(Boolean);
const brains = ab.length ? await Promise.all(ab.map(load)) : [await load(arg("brain", "."))];
const labels = ab.length ? ab : [arg("brain", "live")];
const db = new DatabaseSync(arg("db", "E:/tmp/_s2/sitara.db"), { readOnly: true });
const chat = Number(arg("chat", "5589536490"));
const n = Number(arg("n", "20"));
const person = db.prepare("SELECT * FROM people WHERE chat_id = ?").get(chat) || {};
const card = JSON.parse(person.card || "{}");
const tgUser = JSON.parse(person.tg_user || "{}");
let nego = {};
try { nego = JSON.parse(db.prepare("SELECT value FROM kv WHERE key = ?").get(`nego:${chat}`)?.value || "{}"); } catch {}
const all = db.prepare("SELECT id, role, kind, text FROM messages WHERE chat_id = ? ORDER BY id").all(chat);
// Real typed turns only (no system texts "(...)", no empty messages).
const turns = all.map((m, i) => ({ m, i })).filter(({ m }) => m.role === "user" && m.kind === "text" && m.text.trim() && !/^\(.*\)$/.test(m.text.trim())).slice(-n);

const rows = brains.map(() => []);
for (const [k, { m, i }] of turns.entries()) {
  const history = all.slice(Math.max(0, i - 24), i).map(({ role, kind, text }) => ({ role, kind, text }));
  const p = { userText: m.text, kind: "text", card, history, tgName: tgUser.first_name, isFirst: false, event: null,
    order: null, previewSent: !!person.preview_sent, voicePref: false, nego };
  const order = brains.map((_, b) => b);
  if (k % 2) order.reverse();
  for (const b of order) {
    const t0 = Date.now();
    let r;
    try { r = await brains[b](structuredClone(p)); } catch (e) { r = { path: "error", why: [String(e.message || e)] }; }
    const row = { turn: k + 1, text: m.text.slice(0, 60), totalMs: Date.now() - t0, path: r.path, mode: r.mode, tries: r.tries,
      calls: (r.calls || []).map((c) => ({ mode: c.mode, ms: c.ms, in: c.prompt_tokens, prompt_ms: c.prompt_ms, out: c.out_tokens, out_ms: c.out_ms, load_ms: c.load_ms, model: c.model })),
      warn: r.warnings, why: r.why?.map((w) => w.slice(0, 160)), bubbles: r.out?.bubbles };
    rows[b].push(row);
    console.log(`${labels[b].slice(-14).padEnd(14)} ${String(k + 1).padStart(2)} ${String(row.totalMs).padStart(6)} ms ${row.path}/${row.mode} tries ${row.tries} | ${row.calls.map((c) => `${c.mode} ${c.ms}${c.in ? ` in ${c.in}/${c.prompt_ms}ms out ${c.out}/${c.out_ms}ms` : ""}${c.model ? ` ${c.model}` : ""}`).join(" ; ")} | ${row.text}`);
  }
}
const summarize = (list) => {
  const ms = list.map((r) => r.totalMs).sort((a, b) => a - b);
  const q = (f) => ms[Math.min(ms.length - 1, Math.floor(f * ms.length))];
  const paths = list.reduce((o, r) => ((o[`${r.path}/${r.mode}`] = (o[`${r.path}/${r.mode}`] || 0) + 1), o), {});
  return { n: list.length, p50: q(0.5), p90: q(0.9), max: ms[ms.length - 1], within10s: list.filter((r) => r.totalMs <= 10_000).length, paths };
};
const summary = Object.fromEntries(labels.map((l, b) => [l, summarize(rows[b])]));
console.log(JSON.stringify(summary));
if (arg("out")) writeFileSync(arg("out"), JSON.stringify({ summary, rows: Object.fromEntries(labels.map((l, b) => [l, rows[b]])) }, null, 2));
process.exit(0);
