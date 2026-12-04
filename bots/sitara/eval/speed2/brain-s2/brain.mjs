// The speed2 brain for the evals (--brain eval/speed2/brain-s2): brain.speed2.mjs = brain.mjs + docs/speed2/brain-hooks.diff
// (made by eval/speed2/patch-brain.mjs). Everything is re-exported unchanged; with SITARA_S2_LOG=<file> every turn's
// path, time and model calls (prompt / output tokens per call) are appended as one JSON line (eval/speed2/summarize.mjs).
export * from "../../../brain.speed2.mjs";
import { replyBounded as inner, groqMisses } from "../../../brain.speed2.mjs";
import { logTurn } from "../turnlog.mjs";

export async function replyBounded(p, o) {
  const r = await inner(p, o);
  logTurn("s2", p, r, groqMisses.splice(0));
  return r;
}
