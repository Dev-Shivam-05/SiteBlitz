// One JSON line per reply turn when SITARA_S2_LOG=<file> is set (eval wrappers brain-s2 / brain-base). No message text
// beyond the first 80 characters of the test case's own message; the eval cases are fictional.
import { appendFileSync } from "node:fs";

export function logTurn(brain, p, r, misses = []) {
  const file = process.env.SITARA_S2_LOG;
  if (!file) return;
  appendFileSync(file, JSON.stringify({
    brain, at: new Date().toISOString(), text: String(p.userText || "").slice(0, 80), path: r.path, mode: r.mode, fast: r.fastTopic || null,
    totalMs: r.totalMs, tries: r.tries,
    calls: (r.calls || []).map((c) => ({ mode: c.mode, ms: c.ms, model: c.model || null, in: c.prompt_tokens ?? null, out: c.out_tokens ?? null })),
    misses,
  }) + "\n");
}
