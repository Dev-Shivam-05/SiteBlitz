// groq.mjs without the network: the rate bucket, Groq's headers, 429 / timeout / bad JSON fall-through, the compact
// prompt's size.   node --test bots/sitara/eval/speed2/groq.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
// One model unless a test says otherwise (the chain is tested on its own below).
process.env.SITARA_GROQ_MODELS = "openai/gpt-oss-120b";
const { Bucket, bucket, bucketFor, compactMessages, promptTokens, normalizeOut, groqAsk, COMPACT_SYSTEM, estTokens, PROMPT_BUDGET } = await import("../../groq.mjs");

test("bucket: 30 rpm with 10 % headroom -> 27 calls a minute, then the next minute", () => {
  let t = 0;
  const b = new Bucket({ rpm: 30, tpm: 1e9, now: () => t });
  let n = 0;
  while (b.reserve(10)) n++;
  assert.equal(n, 27);
  assert.equal(b.why, "rpm");
  t += 60_001;
  assert.ok(b.reserve(10));
});

test("bucket: 8K tokens a minute -> two ~3.5K calls, the third waits", () => {
  let t = 0;
  const b = new Bucket({ tpm: 8000, now: () => t });
  assert.ok(b.reserve(3500));
  assert.ok(b.reserve(3500));
  assert.equal(b.reserve(3500), null);
  assert.match(b.why, /tpm/);
  t += 61_000;
  assert.ok(b.reserve(3500));
});

test("bucket: settle corrects the estimate with the real count", () => {
  const b = new Bucket({ tpm: 8000, now: () => 0 });
  const k = b.reserve(4000);
  b.settle(k, 2000);
  assert.equal(b.state().minuteTok, 2000);
  assert.ok(b.reserve(5000));
});

test("bucket: the daily caps (1,000 requests, 200K tokens)", () => {
  let t = 0;
  const b = new Bucket({ rpm: 1e9, tpm: 1e9, rpd: 1000, tpd: 200_000, now: () => t });
  let n = 0;
  while (b.reserve(4000)) n++;
  assert.equal(n, 45, "200K x 0.9 / 4K");
  assert.equal(b.why, "tpd");
  t += 86_400_000;
  assert.ok(b.reserve(4000), "a new day");
});

test("bucket: Groq's remaining-tokens header sets the level, which refills ~133 tokens a second", () => {
  let t = 1000;
  const b = new Bucket({ now: () => t });
  b.fromHeaders(new Map([["x-ratelimit-remaining-tokens", "1200"], ["x-ratelimit-reset-tokens", "7.66s"]]));
  assert.equal(b.state().tokLeft, 400, "1,200 left minus the 800 headroom");
  assert.equal(b.reserve(1000), null);
  t += 4600; // +613 tokens
  assert.ok(b.reserve(1000));
  b.fromHeaders(new Map([["x-ratelimit-remaining-requests", "2"], ["x-ratelimit-reset-requests", "2m59.56s"]]));
  assert.equal(b.reserve(100), null);
  assert.ok(b.state().blockedMs > 170_000);
});

// A realistic brain.mjs message list: the long SYSTEM, KNOWLEDGE, MEMORY, 20 history messages, the current message.
const fullMessages = () => [
  { role: "system", content: "x".repeat(40_000) },
  { role: "system", content: "KNOWLEDGE (background):\n" + "Salons in Surat: brides compare looks on Instagram. ".repeat(200) },
  { role: "system", content: "MEMORY CARD (what you already know - never ask for these again):\n" + JSON.stringify({ business_name: "Glow Studio", business_type: "salon", city: "Surat" }) + "\n\nSTATE (from the system, always true):\nNo preview sent yet.\nNo order yet.\nPRICE TALK: earlier price pushbacks from them: 0." },
  ...Array.from({ length: 20 }, (_, i) => ({ role: i % 2 ? "assistant" : "user", content: `message ${i} `.repeat(40) })),
  { role: "user", content: "price kya hai?" },
];

test("compact prompt: fits the budget, keeps the current message, memory and the newest turns", () => {
  const full = fullMessages();
  const c = compactMessages(full);
  const tok = promptTokens(c);
  assert.ok(tok <= PROMPT_BUDGET + 50, `${tok} tokens`);
  assert.ok(promptTokens(full) > 3 * tok, "much smaller than the full prompt");
  assert.equal(c[0].content.startsWith("You are Sitara"), true);
  assert.equal(c[c.length - 1].content, "price kya hai?");
  assert.ok(c.some((m) => /^MEMORY CARD/.test(m.content)));
  assert.ok(c.some((m) => /message 19/.test(m.content)), "newest history kept");
  assert.ok(!c.some((m) => /message 0 /.test(m.content)), "oldest dropped");
  assert.ok(estTokens(COMPACT_SYSTEM) < 2600, `compact system ${estTokens(COMPACT_SYSTEM)} tokens`);
});

test("compact prompt: a retry note after the message stays", () => {
  const c = compactMessages([...fullMessages(), { role: "assistant", content: "draft" }, { role: "system", content: "Fix: you asked two questions." }]);
  assert.equal(c[c.length - 1].content, "Fix: you asked two questions.");
});

test("normalizeOut fills the shape brain.mjs expects", () => {
  const o = normalizeOut({ bubbles: "Hi", card: { city: "Surat" }, intents: "greeting" });
  assert.deepEqual(o.bubbles, ["Hi"]);
  assert.deepEqual(o.intents, ["greeting"]);
  assert.deepEqual(o.actions, []);
  assert.equal(o.card.business_name, null);
  assert.equal(o.card.city, "Surat");
  assert.equal(o.extra_pages, null);
});

const okBody = (content, usage = { prompt_tokens: 3000, completion_tokens: 300, total_tokens: 3300 }) => ({ choices: [{ message: { content } }], usage });
const fakeFetch = (status, body, headers = {}) => async () => ({ ok: status < 400, status, headers: new Map(Object.entries(headers)), json: async () => body });

test("groqAsk: a good answer comes back parsed, with stats", async () => {
  process.env.GROQ_API_KEY ||= "test-key";
  const r = await groqAsk(fullMessages(), { fetchImpl: fakeFetch(200, okBody(JSON.stringify({ heard: "price", bubbles: ["Launch {LAUNCH_PRICE}"], actions: ["show_packages"] }))) });
  assert.equal(r.mode, "groq");
  assert.deepEqual(r.out.bubbles, ["Launch {LAUNCH_PRICE}"]);
  assert.equal(r.out._stats.prompt_tokens, 3000);
});

test("groqAsk: 429 throws (caller falls back) and blocks the bucket", async () => {
  process.env.GROQ_API_KEY ||= "test-key";
  bucket.reset();
  await assert.rejects(groqAsk(fullMessages(), { fetchImpl: fakeFetch(429, { error: { message: "Rate limit reached" } }, { "retry-after": "12" }) }), /HTTP 429/);
  assert.ok(bucket.state().blockedMs > 10_000);
  await assert.rejects(groqAsk(fullMessages(), { fetchImpl: fakeFetch(200, okBody("{}")) }), /rate budget/);
  bucket.blockedUntil = 0;
});

test("groqAsk: a slow answer is cut at capMs, bad JSON and no bubbles throw", async () => {
  process.env.GROQ_API_KEY ||= "test-key";
  bucket.blockedUntil = 0; bucket.reset();
  const slow = (url, { signal }) => new Promise((_, rej) => signal.addEventListener("abort", () => rej(Object.assign(new Error("aborted"), { name: "TimeoutError" }))));
  const t0 = Date.now();
  await assert.rejects(groqAsk(fullMessages(), { capMs: 300, fetchImpl: slow }), /timeout/);
  assert.ok(Date.now() - t0 < 1500);
  bucket.reset();
  await assert.rejects(groqAsk(fullMessages(), { fetchImpl: fakeFetch(200, okBody('{"bubbles": ["cut off')) }), /bad JSON/);
  bucket.reset();
  // A plain-text answer (no object at all) is the reply itself (harsh run 4).
  const plain = await groqAsk(fullMessages(), { fetchImpl: fakeFetch(200, okBody("Sorry, design pasand nahi aaya. Kya badlein?")) });
  assert.deepEqual(plain.out.bubbles, ["Sorry, design pasand nahi aaya. Kya badlein?"]);
  bucket.reset();
  await assert.rejects(groqAsk(fullMessages(), { fetchImpl: fakeFetch(200, okBody(JSON.stringify({ bubbles: [] }))) }), /no bubbles/);
});

test("groqAsk: the second model takes over when the first one's bucket is empty", async () => {
  process.env.GROQ_API_KEY ||= "test-key";
  process.env.SITARA_GROQ_MODELS = "openai/gpt-oss-120b,qwen/qwen3.8-27b";
  bucket.reset();
  bucket.blockedUntil = Date.now() + 60_000;
  bucket.blockReason = "test";
  let sent;
  const f = async (url, init) => { sent = JSON.parse(init.body); return { ok: true, status: 200, headers: new Map(), json: async () => okBody(JSON.stringify({ bubbles: ["Hi 😊"] })) }; };
  const r = await groqAsk(fullMessages(), { fetchImpl: f });
  assert.equal(sent.model, "qwen/qwen3.8-27b");
  assert.equal(sent.reasoning_effort, "none", "qwen3 answers without thinking");
  assert.equal(r.out._stats.model, "qwen/qwen3.8-27b");
  bucketFor("qwen/qwen3.8-27b").blockedUntil = Date.now() + 60_000;
  await assert.rejects(groqAsk(fullMessages(), { fetchImpl: f }), /rate budget \(gpt-oss-120b blocked.*qwen3\.8-27b blocked/);
  bucket.blockedUntil = 0; bucketFor("qwen/qwen3.8-27b").blockedUntil = 0;
  process.env.SITARA_GROQ_MODELS = "openai/gpt-oss-120b";
});

test("bucket.waitFor: how long until the level refills enough", () => {
  let t = 0;
  const b = new Bucket({ tpm: 8000, now: () => t });
  b.reserve(3500); b.reserve(3500); // 200 left of 7,200
  assert.equal(b.waitFor(3000), 21_000, "2,800 tokens at 8,000 a minute");
  t = 15_000;
  assert.equal(b.waitFor(3000), 6_000, "2,200 there after 15 s");
  assert.equal(b.waitFor(1e6), Infinity, "more than the bucket holds");
});

test("groqAsk: every bucket full but freeing within the wait -> waits, then answers", async () => {
  process.env.GROQ_API_KEY ||= "test-key";
  process.env.SITARA_GROQ_WAIT_MS = "4000";
  bucket.reset();
  bucket.tok = 2800; // the call needs ~3.05K (knowledge up to 1,100 chars): ~250 short = ~1.9 s at 133 tokens a second
  const t0 = Date.now();
  const r = await groqAsk(fullMessages(), { fetchImpl: fakeFetch(200, okBody(JSON.stringify({ bubbles: ["Hi"] }))) });
  assert.equal(r.mode, "groq");
  assert.ok(Date.now() - t0 >= 700, "it waited for the window");
  bucket.reset();
  delete process.env.SITARA_GROQ_WAIT_MS;
});

test("groqAsk: Groq's JSON 400 on the first model -> the second model answers", async () => {
  process.env.GROQ_API_KEY ||= "test-key";
  process.env.SITARA_GROQ_MODELS = "openai/gpt-oss-120b,qwen/qwen3.8-27b";
  bucket.reset(); bucketFor("qwen/qwen3.8-27b").reset();
  const seen = [];
  const f = async (url, init) => {
    const model = JSON.parse(init.body).model;
    seen.push(model);
    return model.includes("gpt-oss") ? { ok: false, status: 400, headers: new Map(), json: async () => ({ error: { message: "Failed to generate JSON" } }) }
      : { ok: true, status: 200, headers: new Map(), json: async () => okBody(JSON.stringify({ bubbles: ["Hi"] })) };
  };
  const r = await groqAsk(fullMessages(), { fetchImpl: f });
  assert.deepEqual(seen, ["openai/gpt-oss-120b", "qwen/qwen3.8-27b"]);
  assert.equal(r.out._stats.model, "qwen/qwen3.8-27b");
  process.env.SITARA_GROQ_MODELS = "openai/gpt-oss-120b";
});

test("parseJson: plain, fenced, or with a line before it", async () => {
  const { parseJson } = await import("../../groq.mjs");
  assert.deepEqual(parseJson('{"a":1}'), { a: 1 });
  assert.deepEqual(parseJson('```json\n{"a":1}\n```'), { a: 1 });
  assert.deepEqual(parseJson('Here you go:\n{"a":{"b":2}}'), { a: { b: 2 } });
  assert.deepEqual(parseJson("Sorry, design pasand nahi aaya.\n\nKya badlein?").bubbles, ["Sorry, design pasand nahi aaya.", "Kya badlein?"]);
  assert.throws(() => parseJson("{ broken"));
  assert.deepEqual(parseJson("Samajh gayi. Advance {REFUNDS_LINK} se wapas milega.").bubbles, ["Samajh gayi. Advance {REFUNDS_LINK} se wapas milega."]);
});
