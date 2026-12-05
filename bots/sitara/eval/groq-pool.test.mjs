// Groq key pool (C1, 2026-12-05): GROQ_API_KEYS comma list + the old GROQ_API_KEY, round-robin, a 429 / daily limit
// cools that key + model until Groq's reset and the next pair answers, then the caller's existing chain.
//   node --test bots/sitara/eval/groq-pool.test.mjs
import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";

const G = await import("../groq.mjs");
const { groqKeys, groqReady, groqAsk, bucketFor, coolMsOf, resetRotation } = G;

const okBody = (content) => ({ choices: [{ message: { content } }], usage: { prompt_tokens: 900, completion_tokens: 60, total_tokens: 960 } });
const msgs = () => [{ role: "system", content: "SYSTEM" }, { role: "system", content: "MEMORY CARD (x):\n{}" }, { role: "user", content: "price kya hai" }];
const res = (status, body, headers = {}) => ({ ok: status < 300, status, headers: { get: (k) => headers[k] ?? null }, json: async () => body });
/** A fetch that answers per key (Authorization header) from a table, recording the keys used. */
function keyedFetch(table, seen) {
  return async (url, init) => {
    const key = init.headers.authorization.replace("Bearer ", "");
    const model = JSON.parse(init.body).model;
    seen.push(`${key}:${model.split("/").pop()}`);
    const f = table[key] || table["*"];
    return f(model);
  };
}
const MODELS = ["openai/gpt-oss-120b", "qwen/qwen3.8-27b"];
const resetAll = (n = 4) => { for (const m of MODELS) for (let i = 0; i < n; i++) bucketFor(m, i).reset(); };

beforeEach(() => {
  delete process.env.GROQ_API_KEYS; delete process.env.GROQ_API_KEY; delete process.env.SITARA_GROQ;
  resetRotation(); resetAll();
});

test("groqKeys: comma list, the old single key joins, duplicates and blanks dropped", () => {
  process.env.GROQ_API_KEYS = " kA, kB ,,kA ";
  process.env.GROQ_API_KEY = "kC";
  assert.deepEqual(groqKeys(), ["kA", "kB", "kC"]);
  process.env.GROQ_API_KEY = "kB";
  assert.deepEqual(groqKeys(), ["kA", "kB"]);
});

test("GROQ_API_KEY alone still works (S6 setup)", async () => {
  process.env.GROQ_API_KEY = "only";
  assert.deepEqual(groqKeys(), ["only"]);
  assert.equal(groqReady(), true);
  const seen = [];
  const r = await groqAsk(msgs(), { fetchImpl: keyedFetch({ "*": () => res(200, okBody(JSON.stringify({ bubbles: ["Hi"] }))) }, seen) });
  assert.equal(r.mode, "groq");
  assert.deepEqual(seen, ["only:gpt-oss-120b"]);
});

test("no key, or SITARA_GROQ=0: not ready", () => {
  assert.equal(groqReady(), false);
  process.env.GROQ_API_KEYS = "a,b";
  process.env.SITARA_GROQ = "0";
  assert.equal(groqReady(), false);
});

test("round-robin: each call starts at the next key", async () => {
  process.env.GROQ_API_KEYS = "a,b,c";
  const seen = [];
  const f = keyedFetch({ "*": () => res(200, okBody(JSON.stringify({ bubbles: ["ok"] }))) }, seen);
  for (let i = 0; i < 4; i++) await groqAsk(msgs(), { fetchImpl: f });
  assert.deepEqual(seen, ["a:gpt-oss-120b", "b:gpt-oss-120b", "c:gpt-oss-120b", "a:gpt-oss-120b"]);
});

test("429 on one key: that key + model cools, the next key answers in the same call", async () => {
  process.env.GROQ_API_KEYS = "a,b";
  const seen = [];
  const f = keyedFetch({
    a: () => res(429, { error: { message: "Rate limit reached ... on tokens per minute (TPM)" } }, { "retry-after": "30" }),
    b: () => res(200, okBody(JSON.stringify({ bubbles: ["from b"] }))),
  }, seen);
  const r = await groqAsk(msgs(), { fetchImpl: f });
  assert.equal(r.out.bubbles[0], "from b");
  assert.deepEqual(seen, ["a:gpt-oss-120b", "b:gpt-oss-120b"]);
  const st = bucketFor("openai/gpt-oss-120b", 0).state();
  assert.ok(st.blockedMs > 25_000 && st.blockedMs <= 30_000, `cooling ${st.blockedMs}`);
  assert.equal(bucketFor("openai/gpt-oss-120b", 1).state().blockedMs, 0);
  // Next call starts at b anyway (round-robin) and never touches the cooling a/gpt-oss pair.
  seen.length = 0;
  await groqAsk(msgs(), { fetchImpl: f });
  assert.deepEqual(seen, ["b:gpt-oss-120b"]);
});

test("daily limit (TPD) cools that pair at least 10 min; the other model on the same key still answers", async () => {
  process.env.GROQ_API_KEYS = "a";
  const seen = [];
  const f = async (url, init) => {
    const model = JSON.parse(init.body).model;
    seen.push(model.split("/").pop());
    if (/gpt-oss/.test(model)) return res(429, { error: { message: "Rate limit reached for model `openai/gpt-oss-120b` on tokens per day (TPD): Limit 200000, Used 199500. Please try again in 2m3.5s." } });
    return res(200, okBody(JSON.stringify({ bubbles: ["qwen"] })));
  };
  const r = await groqAsk(msgs(), { fetchImpl: f });
  assert.equal(r.out.bubbles[0], "qwen");
  assert.deepEqual(seen, ["gpt-oss-120b", "qwen3.8-27b"]);
  const st = bucketFor("openai/gpt-oss-120b", 0).state();
  assert.ok(st.blockedMs > 590_000, `daily cooling ${st.blockedMs}`);
});

test("every pair cooling -> throws (the caller falls back to qwen / Gemini), the error names keys by position only", async () => {
  process.env.GROQ_API_KEYS = "secretA,secretB";
  for (const m of MODELS) for (const ki of [0, 1]) bucketFor(m, ki).block(Date.now() + 600_000, "429 daily");
  const err = await groqAsk(msgs(), { fetchImpl: async () => { throw new Error("must not be called"); } }).catch((e) => e);
  assert.match(err.message, /rate budget/);
  assert.match(err.message, /@k1/);
  assert.doesNotMatch(err.message, /secret/);
});

test("a refused key (401) is skipped for every model; the next key answers", async () => {
  process.env.GROQ_API_KEYS = "bad,good";
  const seen = [];
  const f = keyedFetch({ bad: () => res(401, { error: { message: "Invalid API Key" } }), good: () => res(200, okBody(JSON.stringify({ bubbles: ["good"] }))) }, seen);
  const r = await groqAsk(msgs(), { fetchImpl: f });
  assert.equal(r.out.bubbles[0], "good");
  assert.deepEqual(seen, ["bad:gpt-oss-120b", "good:gpt-oss-120b"]);
  assert.ok(bucketFor("qwen/qwen3.8-27b", 0).state().blockedMs > 3_000_000);
});

test("coolMsOf: retry-after, 'try again in', daily minimum, refused key", () => {
  const h = (o) => ({ get: (k) => o[k] ?? null });
  assert.equal(coolMsOf(429, h({ "retry-after": "12" }), "tokens per minute"), 12_000);
  assert.equal(coolMsOf(429, h({}), "Please try again in 7m12.5s."), 432_500);
  assert.equal(coolMsOf(429, h({ "retry-after": "5" }), "tokens per day (TPD)"), 600_000);
  assert.equal(coolMsOf(401, h({}), "Invalid API Key"), 3_600_000);
  assert.equal(coolMsOf(429, h({}), ""), 20_000);
});
