// The fallback chain without a network (Director 2026-12-03: Gemini 429 / 503 and qwen reloads when another client
// loads it with 32k while Sitara sent 12k). node --test bots/sitara/eval/fallback.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { chooseCtx, pickCtx, resetCtx, noteLoaded } from "../qwen-ctx.mjs";

test("chooseCtx: the loaded size when it fits her prompt, else 12288; cold -> the remembered size (max 32k)", () => {
  assert.equal(chooseCtx(32768, 0, 12288), 32768, "another client loaded 32k: no reload");
  assert.equal(chooseCtx(12288, 0, 12288), 12288);
  assert.equal(chooseCtx(8192, 0, 12288), 12288, "too small for her prompt: reload cannot be avoided");
  assert.equal(chooseCtx(0, 0, 12288), 12288, "nothing loaded, nothing seen");
  assert.equal(chooseCtx(0, 32768, 12288), 32768, "nothing loaded: the size the other client used");
  assert.equal(chooseCtx(0, 262144, 12288, 32768), 32768, "a huge size is not loaded cold");
  assert.equal(chooseCtx(262144, 0, 12288), 262144, "already loaded huge: still no reload");
});

test("pickCtx: reads /api/ps (context_length), caches 5 s, falls back to the last answer when ps fails", async () => {
  resetCtx();
  let calls = 0, t = 1_000_000;
  const now = () => t;
  const ps = (models) => async () => { calls++; return { json: async () => ({ models }) }; };
  const q = { url: "http://x", key: "k", model: "qwen3.8:27b", now };
  let r = await pickCtx({ ...q, fetchImpl: ps([{ name: "qwen3.8:27b", context_length: 32768 }]) });
  assert.deepEqual([r.ctx, r.source], [32768, "loaded"]);
  r = await pickCtx({ ...q, fetchImpl: ps([]) });
  assert.deepEqual([r.ctx, r.source, calls], [32768, "cache", 1], "within 5 s: no second ps call");
  t += 6000;
  r = await pickCtx({ ...q, fetchImpl: ps([]) });
  assert.deepEqual([r.ctx, r.source], [32768, "cold"], "unloaded later: loads at the size seen before");
  t += 6000;
  r = await pickCtx({ ...q, fetchImpl: async () => { throw new Error("down"); } });
  assert.deepEqual([r.ctx, r.source], [32768, "ps-failed"]);
  resetCtx();
  r = await pickCtx({ ...q, fetchImpl: async () => { throw new Error("down"); } });
  assert.equal(r.ctx, 12288, "nothing known: her own size");
  noteLoaded(12288, now);
  r = await pickCtx({ ...q, fetchImpl: ps([{ name: "qwen3.8:27b", context_length: 32768 }]) });
  assert.equal(r.source, "cache", "a call just loaded it: no ps for a few seconds");
});

test("geminiAvailable: a pair that answered 429 cools for 2 min, 503 for 20 s; all cooling -> skip Gemini at once", async () => {
  process.env.GEMINI_API_KEYS = "a,b";
  process.env.SITARA_GEMINI_MODELS = "m1,m2";
  const { geminiAvailable, geminiCoolDown } = await import("../brain.mjs");
  const t = 5_000_000;
  geminiCoolDown();
  assert.equal(geminiAvailable(t), true);
  for (const m of ["m1", "m2"]) for (const k of [0, 1]) geminiCoolDown(m, k, 429, t);
  assert.equal(geminiAvailable(t + 1000), false, "every pair 429: no reply time spent on Gemini");
  assert.equal(geminiAvailable(t + 121_000), true, "quota windows reopen after 2 min");
  geminiCoolDown();
  for (const m of ["m1", "m2"]) for (const k of [0, 1]) geminiCoolDown(m, k, 503, t);
  assert.equal(geminiAvailable(t + 10_000), false);
  assert.equal(geminiAvailable(t + 21_000), true, "busy models clear within seconds");
  geminiCoolDown();
  geminiCoolDown("m1", 0, 429, t);
  assert.equal(geminiAvailable(t + 1000), true, "one pair down, the others still answer");
  geminiCoolDown();
});
