// The brain.mjs hooks for speed round 2, as code: reads bots/sitara/brain.mjs, inserts three hooks at exact anchors
// (fails loudly if an anchor moved), and writes
//   bots/sitara/brain.speed2.mjs     the patched copy the speed2 evals run (not committed; brain.mjs is S1's file)
//   docs/speed2/brain-hooks.diff     the exact diff to apply to brain.mjs once the Director says S1 is done
//   node bots/sitara/eval/speed2/patch-brain.mjs [--apply]     (--apply writes brain.mjs itself: only after the go)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const sitara = join(here, "..", "..");
const repo = join(sitara, "..", "..");
const src = readFileSync(join(sitara, "brain.mjs"), "utf8");
const eol = src.includes("\r\n") ? "\r\n" : "\n";
let s = src.replace(/\r\n/g, "\n");

const HOOKS = [
  {
    name: "imports",
    anchor: 'import { salesState, isIntroAsk } from "./sales.mjs";\n',
    insert: `// Speed round 2 (S6, 2026-12-05): Groq-first model calls with a compact prompt, and code fast paths.
import { groqAsk, groqUsable } from "./groq.mjs";
import { fastReply } from "./fastpath.mjs";
// Why Groq did not answer recently (rate budget, 429, timeout): read by the bench / eval, never sent to anyone.
export const groqMisses = [];
`,
  },
  {
    name: "ask: groq first",
    anchor: '  const mode = forceMode || process.env.SITARA_BRAIN || "qwen-first";\n',
    insert: `  // Groq first (S6 speed round 2): chat replies only (SCHEMA / SCHEMA_TEXT), the compact prompt on Groq's free tier
  // (~1-3 s). An empty rate bucket, a 429, an error or SITARA_GROQ_CAP_MS (6 s) falls through to the path below; the
  // rescue pass (forceMode "gemini") never uses it. SITARA_GROQ=0 turns it off.
  if (!forceMode && (format === SCHEMA || format === SCHEMA_TEXT) && groqUsable(messages) && left() > 4000) {
    try {
      const r = await groqAsk(messages, { spoken: format === SCHEMA, capMs: Math.min(Number(process.env.SITARA_GROQ_CAP_MS || 6000), left() - 1000) });
      return { out: r.out, ms: Date.now() - t0, mode: "groq" };
    } catch (e) {
      groqMisses.push(String(e?.message || e).slice(0, 160));
      if (groqMisses.length > 20) groqMisses.shift();
    }
  }
`,
  },
  {
    name: "replyBounded: fast path",
    anchor: "export async function replyBounded(p, { capMs = OUTER_CAP_MS, rescueAfterMs = RESCUE_AFTER_MS, primary = reply, rescue = null, last = lastResort } = {}) {\n  const t0 = Date.now();\n",
    insert: `  // Code fast paths (fastpath.mjs, S6): a fixed answer from the offer and the SOP under 1 s, no model call. Only on the
  // real reply path (an injected primary is a test). SITARA_FAST=0 turns it off.
  if (primary === reply && process.env.SITARA_FAST !== "0") {
    const fast = fastReply(p);
    if (fast) return { ...fast, totalMs: Date.now() - t0 };
  }
`,
  },
];

for (const h of HOOKS) {
  const n = s.split(h.anchor).length - 1;
  if (n !== 1) { console.error(`anchor for "${h.name}" found ${n} times: brain.mjs changed, update this hook`); process.exit(1); }
  s = s.replace(h.anchor, h.before ? h.insert + h.anchor : h.anchor + h.insert);
}
const out = s.replace(/\n/g, eol);
const apply = process.argv.includes("--apply");
const target = join(sitara, apply ? "brain.mjs" : "brain.speed2.mjs");
writeFileSync(target, out);
if (!apply) {
  // The diff is between the two files, relabelled as a change to bots/sitara/brain.mjs (git apply / patch -p1).
  const d = spawnSync("git", ["diff", "--no-index", "--no-color", "bots/sitara/brain.mjs", "bots/sitara/brain.speed2.mjs"], { cwd: repo, encoding: "utf8" });
  const diff = d.stdout.replace(/b\/bots\/sitara\/brain\.speed2\.mjs/g, "b/bots/sitara/brain.mjs").replace(/^diff --git .*$/m, "diff --git a/bots/sitara/brain.mjs b/bots/sitara/brain.mjs").replace(/^index .*\n/m, "");
  mkdirSync(join(repo, "docs", "speed2"), { recursive: true });
  writeFileSync(join(repo, "docs", "speed2", "brain-hooks.diff"), diff);
  console.log(`wrote ${target} and docs/speed2/brain-hooks.diff (${diff.split("\n").filter((l) => /^[+-][^+-]/.test(l)).length} changed lines)`);
} else console.log(`applied the hooks to ${target}`);
