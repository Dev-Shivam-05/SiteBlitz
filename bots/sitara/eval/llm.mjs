// LLM calls for the evaluation (customer simulator + judge), separate from Sitara's own brain calls.
// Gemini (bots/sitara/.env GEMINI_API_KEYS, free tier: 429 / 503 are normal) with key + model rotation and backoff,
// or the owner's qwen server (EVAL_LLM=qwen) when it is up. Keys are never printed.
import { readFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { pickCtx, noteLoaded } from "../qwen-ctx.mjs";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const keys = () => String(process.env.GEMINI_API_KEYS || "").split(",").map((s) => s.trim()).filter(Boolean);

// Recently failing (model, key) pairs are skipped for a while so a busy model does not eat every call's time budget.
const coolUntil = new Map();

/**
 * One JSON answer. `contents`: Gemini contents array. Tries the models in order (all keys each), up to `deadlineMs`.
 * Returns { out, model }. `seed` + `temperature` make repeated runs as comparable as the API allows.
 */
export async function geminiJson(contents, { system, schema, models, temperature = 0, seed = 7, capMs = 30_000, deadlineMs = 240_000 }) {
  const ks = keys();
  if (!ks.length) throw new Error("GEMINI_API_KEYS not set");
  const t0 = Date.now();
  const errors = [];
  for (let pass = 0; Date.now() - t0 < deadlineMs; pass++) {
    let tried = 0;
    // Every model/key pair recently failed (daily free quota gone): give up at once so the caller's fallback runs,
    // instead of sleeping through the deadline on every call (that stalled the baseline at ~10 min a scenario).
    if (pass === 0 && models.every((m) => ks.every((_, ki) => (coolUntil.get(`${m}#${ki}`) || 0) > Date.now()))) {
      throw new Error("eval llm: every Gemini model/key is cooling down");
    }
    for (const model of models) {
      for (let ki = 0; ki < ks.length; ki++) {
        const id = `${model}#${ki}`;
        if ((coolUntil.get(id) || 0) > Date.now() && pass < 6) continue;
        if (Date.now() - t0 > deadlineMs) break;
        tried++;
        try {
          const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
            method: "POST",
            headers: { "content-type": "application/json", "x-goog-api-key": ks[ki] },
            body: JSON.stringify({
              ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
              contents,
              generationConfig: { temperature, seed, responseMimeType: "application/json", ...(schema ? { responseJsonSchema: schema } : {}) },
            }),
            signal: AbortSignal.timeout(capMs),
          });
          const j = await res.json().catch(() => ({}));
          const text = j.candidates?.[0]?.content?.parts?.filter((p) => !p.thought).map((p) => p.text || "").join("");
          if (res.ok && text) {
            try { return { out: JSON.parse(text), model }; } catch { errors.push(`${model} bad-json`); continue; }
          }
          const code = j.error?.code || res.status;
          errors.push(`${model} ${code}`);
          coolUntil.set(id, Date.now() + (code === 429 ? 300_000 : 60_000));
        } catch (e) {
          errors.push(`${model} ${e.name}`);
          coolUntil.set(id, Date.now() + 60_000);
        }
      }
    }
    await sleep(tried ? 3000 + pass * 2000 : 5000);
  }
  throw new Error(`eval llm failed after ${Math.round((Date.now() - t0) / 1000)} s: ${errors.slice(-6).join(", ")}`);
}

function qwenServer() {
  let url = process.env.AAZIKO_OLLAMA_URL, key = process.env.AAZIKO_OLLAMA_API_KEY;
  const file = join(homedir(), ".claude-os", "secrets", "aaziko-ollama.env");
  if ((!url || !key) && existsSync(file)) for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && m[1] === "AAZIKO_OLLAMA_URL") url ||= m[2].trim();
    if (m && m[1] === "AAZIKO_OLLAMA_API_KEY") key ||= m[2].trim();
  }
  return { url: String(url).replace(/\/$/, ""), key };
}

/** Same contract as geminiJson, on the qwen server (EVAL_LLM=qwen). */
export async function qwenJson(contents, { system, schema, temperature = 0, seed = 7, capMs = 120_000 }) {
  const { url, key } = qwenServer();
  // The context size the model is loaded with (qwen-ctx.mjs, shared with the brain): no reload between judge and brain.
  const { ctx } = await pickCtx({ url, key, model: "qwen3.8:27b" });
  const messages = [...(system ? [{ role: "system", content: system }] : []),
    ...contents.map((c) => ({ role: c.role === "model" ? "assistant" : "user", content: c.parts.map((p) => p.text).join("\n") }))];
  const res = await fetch(`${url}/api/chat`, {
    method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
    // Same num_ctx as the brain (and the live bot): a different value makes Ollama reload the model on every switch,
    // measured 2026-12-02 as 55.6 s of load time in a 57.7 s trivial call while the eval ran.
    // num_predict caps a runaway answer (a judge reply once ran to 27k characters and broke its JSON); it is a
    // per-request option, so it does not reload the model.
    body: JSON.stringify({ model: "qwen3.8:27b", stream: false, think: false, format: schema, options: { temperature, seed, num_ctx: ctx, num_predict: 3072 }, messages }),
    signal: AbortSignal.timeout(capMs),
  });
  const j = await res.json();
  if (!res.ok) throw new Error(`qwen HTTP ${res.status}`);
  noteLoaded(ctx);
  return { out: JSON.parse(j.message.content), model: "qwen3.8:27b" };
}

/** Gemini first (unless EVAL_LLM=qwen), qwen when Gemini is out of quota or congested past opts.deadlineMs. */
export async function llmJson(contents, opts) {
  if (process.env.EVAL_LLM === "qwen") return qwenJson(contents, opts);
  try { return await geminiJson(contents, opts); } catch (e) { return qwenJson(contents, opts); }
}
