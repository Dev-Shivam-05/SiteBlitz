// node --test bots/sitara/bench/speed.test.mjs - the reply path's /api/ps lookup does not block (S2 speed, 2026-12-04).
import test from "node:test";
import assert from "node:assert/strict";
import { pickCtx, resetCtx } from "../qwen-ctx.mjs";
import { deadlineFor } from "../tg-http.mjs";

test("pickCtx wait:false: a size seen < 2 min ago is used at once and refreshed in the background; older blocks", async () => {
  resetCtx();
  let t = 1_000_000, calls = 0, release;
  const now = () => t;
  const q = { url: "http://x", key: "k", model: "qwen3.8:27b", now };
  const ps = async () => { calls++; return { json: async () => ({ models: [{ name: "qwen3.8:27b", context_length: 32768 }] }) }; };
  let r = await pickCtx({ ...q, fetchImpl: ps, wait: false });
  assert.deepEqual([r.ctx, r.source, calls], [32768, "loaded", 1], "first call ever: waits for /api/ps");
  t += 30_000;
  const slow = () => new Promise((res) => { release = () => { calls++; res({ json: async () => ({ models: [{ name: "qwen3.8:27b", context_length: 32768 }] }) }); }; });
  r = await pickCtx({ ...q, fetchImpl: slow, wait: false });
  assert.deepEqual([r.ctx, r.source], [32768, "stale"], "30 s later: no wait, the known size");
  release();
  await new Promise((res) => setTimeout(res, 10));
  assert.equal(calls, 2, "the background refresh ran");
  t += 200_000;
  r = await pickCtx({ ...q, fetchImpl: ps, wait: false });
  assert.equal(r.source, "loaded", "over 2 minutes old: checked first");
});

test("hedgeDelay: Gemini at once while qwen was slow in the last 3 minutes, else after 6.5 s", async () => {
  const { hedgeDelay } = await import("../brain.mjs");
  const now = 10_000_000;
  assert.equal(hedgeDelay(now, { ms: 0, at: 0 }), 6500, "nothing seen yet");
  assert.equal(hedgeDelay(now, { ms: 14_000, at: now - 60_000 }), 0, "slow a minute ago");
  assert.equal(hedgeDelay(now, { ms: 14_000, at: now - 200_000 }), 6500, "slow, but over 3 minutes ago: try qwen again");
  assert.equal(hedgeDelay(now, { ms: 5_000, at: now - 10_000 }), 6500, "fast just now");
});

test("telegram deadlines: typing 6 s, messages 12 s, long poll 70 s", () => {
  assert.equal(deadlineFor("sendChatAction"), 6000);
  assert.equal(deadlineFor("sendMessage"), 12000);
  assert.equal(deadlineFor("getUpdates"), 70000);
});
