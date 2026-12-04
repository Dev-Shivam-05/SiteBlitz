// Before / after table from SITARA_S2_LOG files: per brain, turns, p50 / p90, share within 10 s, who answered
// (fast / groq / qwen / gemini / code), model calls per turn, and prompt / output tokens per Groq call.
//   node bots/sitara/eval/speed2/summarize.mjs <log.jsonl> [more.jsonl ...]
import { readFileSync } from "node:fs";

const rows = process.argv.slice(2).flatMap((f) => readFileSync(f, "utf8").split(/\r?\n/).filter(Boolean).map((l) => ({ ...JSON.parse(l), file: f })));
const q = (a, f) => { const s = [...a].sort((x, y) => x - y); return s.length ? s[Math.min(s.length - 1, Math.floor(f * s.length))] : null; };
const sec = (ms) => (ms == null ? "-" : `${(ms / 1000).toFixed(1)} s`);
const groups = new Map();
for (const r of rows) {
  const k = `${r.brain} (${r.file.split(/[\\/]/).pop()})`;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(r);
}
const lines = ["| run | turns | p50 | p90 | max | within 10 s | answered by (last call) | model calls / turn | Groq calls | Groq prompt tokens p50 / max | Groq output p50 | Groq call p50 / p90 | Groq misses |", "|---|---|---|---|---|---|---|---|---|---|---|---|---|"];
for (const [k, list] of groups) {
  const ms = list.map((r) => r.totalMs);
  const by = {};
  for (const r of list) {
    const who = r.path === "fast" ? `fast:${r.fast}` : r.path === "code" ? "code" : (r.calls?.length ? r.calls[r.calls.length - 1].mode : r.mode) || r.path;
    const kk = who.startsWith("fast:") ? "fast" : who;
    by[kk] = (by[kk] || 0) + 1;
  }
  const calls = list.flatMap((r) => r.calls || []);
  const g = calls.filter((c) => c.mode === "groq");
  const misses = list.flatMap((r) => r.misses || []).map((m) => m.replace(/\d+(\.\d+)?/g, "#").slice(0, 60));
  const missCount = misses.reduce((o, m) => ((o[m] = (o[m] || 0) + 1), o), {});
  lines.push(`| ${k} | ${list.length} | ${sec(q(ms, 0.5))} | ${sec(q(ms, 0.9))} | ${sec(Math.max(...ms))} | ${list.filter((r) => r.totalMs <= 10_000).length}/${list.length} (${Math.round(100 * list.filter((r) => r.totalMs <= 10_000).length / list.length)} %) | ${Object.entries(by).map(([w, n]) => `${w} ${n}`).join(", ")} | ${(calls.length / list.length).toFixed(2)} | ${g.length} | ${q(g.map((c) => c.in).filter(Number.isFinite), 0.5) ?? "-"} / ${Math.max(0, ...g.map((c) => c.in).filter(Number.isFinite)) || "-"} | ${q(g.map((c) => c.out).filter(Number.isFinite), 0.5) ?? "-"} | ${sec(q(g.map((c) => c.ms), 0.5))} / ${sec(q(g.map((c) => c.ms), 0.9))} | ${Object.entries(missCount).map(([m, n]) => `${n}x ${m}`).join("; ") || "-"} |`);
}
console.log(lines.join("\n"));
// Fast-path topics, for the code-vs-AI table.
const fast = rows.filter((r) => r.path === "fast").reduce((o, r) => ((o[r.fast] = (o[r.fast] || 0) + 1), o), {});
if (Object.keys(fast).length) console.log(`\nfast paths: ${Object.entries(fast).map(([t, n]) => `${t} ${n}`).join(", ")}`);
