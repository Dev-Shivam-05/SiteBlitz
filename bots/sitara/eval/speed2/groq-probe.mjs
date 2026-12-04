// One small chat call per Groq model: latency, token counts and the rate-limit headers (per model).
//   node bots/sitara/eval/speed2/groq-probe.mjs [model,model]
import { readFileSync, existsSync } from "node:fs";
const envFile = new URL("../../.env", import.meta.url);
if (existsSync(envFile)) for (const l of readFileSync(envFile, "utf8").split(/\r?\n/)) { const m = l.match(/^([A-Z0-9_]+)=(.*)$/); if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim(); }
const { modelParams } = await import("../../groq.mjs");
const models = (process.argv[2] || "openai/gpt-oss-120b,qwen/qwen3.8-27b,openai/gpt-oss-20b").split(",");
for (const model of models) {
  const t0 = Date.now();
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    body: JSON.stringify({ model, messages: [{ role: "system", content: 'Reply as JSON {"bubbles":[string]} in Roman Hindi, one short friendly line, feminine first person.' }, { role: "user", content: "hello, kaise ho?" }],
      response_format: { type: "json_object" }, max_completion_tokens: 300, ...modelParams(model) }),
  });
  const j = await res.json();
  const h = (k) => res.headers.get(k);
  console.log(model, res.status, `${Date.now() - t0} ms`, JSON.stringify(j.usage ? { in: j.usage.prompt_tokens, out: j.usage.completion_tokens } : j.error?.message),
    `limits: req/day ${h("x-ratelimit-limit-requests")} (left ${h("x-ratelimit-remaining-requests")}), tok/min ${h("x-ratelimit-limit-tokens")} (left ${h("x-ratelimit-remaining-tokens")})`,
    "|", String(j.choices?.[0]?.message?.content || "").slice(0, 120));
}
