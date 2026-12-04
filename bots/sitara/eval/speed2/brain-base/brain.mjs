// The current brain (bots/sitara/brain.mjs, no hooks) with the same per-turn log as brain-s2, for before / after tables.
export * from "../../../brain.mjs";
import { replyBounded as inner } from "../../../brain.mjs";
import { logTurn } from "../turnlog.mjs";

export async function replyBounded(p, o) {
  const r = await inner(p, o);
  logTurn("base", p, r, []);
  return r;
}
