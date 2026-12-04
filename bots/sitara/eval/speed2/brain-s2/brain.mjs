// The speed2 brain for the evals (--brain eval/speed2/brain-s2): brain.speed2.mjs = brain.mjs + docs/speed2/brain-hooks.diff
// (made by eval/speed2/patch-brain.mjs). Everything is re-exported unchanged; with SITARA_S2_LOG=<file> every turn's
// path, time and model calls (prompt / output tokens per call) are appended as one JSON line (eval/speed2/summarize.mjs).
// SITARA_S2_PACE_MS=<ms>: the gap a live customer leaves between messages (reading + typing), waited BEFORE the turn
// starts and not counted in its time. The suites fire turns back to back (~1 s apart), which empties Groq's free
// 8K tokens/minute in four turns; a live chat refills ~133 tokens a second while the person types. Runs with a pace
// are reported as "paced", never mixed with unpaced numbers.
export * from "../../../brain.speed2.mjs";
import { replyBounded as inner, groqMisses } from "../../../brain.speed2.mjs";
import { logTurn } from "../turnlog.mjs";

const PACE = Number(process.env.SITARA_S2_PACE_MS || 0);

export async function replyBounded(p, o) {
  if (PACE > 0) await new Promise((r) => setTimeout(r, PACE));
  const r = await inner(p, o);
  logTurn("s2", p, r, groqMisses.splice(0));
  return r;
}
