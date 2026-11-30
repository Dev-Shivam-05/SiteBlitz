// Voice lab, step 1: the model in the middle writes a short voice-note reply for an annoyed, uninterested owner, in the
// everyday spoken language of their city. Step 2 (speech) runs through ElevenLabs from the Claude session, because the
// ElevenLabs account is connected there, not here. Writes model-lab/voice/scripts.json.
// Usage: node docs/debate/2026-11-30-whatsapp-sales-bot-design/tools/voice-scripts.mjs
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "..", "model-lab", "voice");

function server() {
  let url = process.env.AAZIKO_OLLAMA_URL;
  let key = process.env.AAZIKO_OLLAMA_API_KEY;
  const file = join(homedir(), ".claude-os", "secrets", "aaziko-ollama.env");
  if ((!url || !key) && existsSync(file)) {
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = line.match(/^([A-Z_]+)=(.*)$/);
      if (m && m[1] === "AAZIKO_OLLAMA_URL") url ||= m[2].trim();
      if (m && m[1] === "AAZIKO_OLLAMA_API_KEY") key ||= m[2].trim();
    }
  }
  if (!url || !key) throw new Error("AAZIKO_OLLAMA_URL / AAZIKO_OLLAMA_API_KEY not set");
  return { url: url.replace(/\/$/, ""), key };
}

// Fictional owners; each one sent this as a voice note (shown here as its transcript).
const CASES = [
  { id: "surat-gu", city: "Surat, Gujarat, India", language: "Gujarati", script: "Gujarati script", business: "saree shop",
    style: "everyday Surti Gujarati as shopkeepers on Ring Road talk, with the English words they normally use (website, Google, online, preview)",
    heard: "ભાઈ મારે કંઈ નથી જોઈતું. રોજ આવા મેસેજ આવે છે, મારો ટાઈમ ના બગાડો." },
  { id: "pune-mr", city: "Pune, Maharashtra, India", language: "Marathi", script: "Devanagari", business: "bakery",
    style: "everyday Puneri Marathi as a shop owner talks, with the English words people normally use",
    heard: "मला काही नको. दिवसभर असले मेसेज येतात, उगाच वेळ घालवू नका." },
  { id: "kolkata-bn", city: "Kolkata, West Bengal, India", language: "Bengali", script: "Bengali script", business: "sweet shop",
    style: "everyday Kolkata Bengali as people talk over tea, with the English words people normally use",
    heard: "আমার কিছু লাগবে না। সারাদিন এরকম মেসেজ আসে, বিরক্ত করবেন না।" },
  { id: "chennai-ta", city: "Chennai, Tamil Nadu, India", language: "Tamil", script: "Tamil script", business: "tailor shop",
    style: "everyday Chennai Tamil as people actually speak (spoken Tamil, not written Tamil), with the English words people normally use",
    heard: "எனக்கு எதுவும் வேண்டாம். தினமும் இப்படி மெசேஜ் வருது, டைம் வேஸ்ட் பண்ணாதீங்க." },
  { id: "milano-it", city: "Milan, Italy", language: "Italian", script: "Latin", business: "hair salon",
    style: "everyday Milanese Italian, friendly and direct, the way a Milan shop owner talks",
    heard: "Guardi, non mi interessa. Ricevo messaggi così tutti i giorni, non mi faccia perdere tempo." },
  { id: "toronto-en", city: "Toronto, Canada", language: "English (Canadian)", script: "Latin", business: "barbershop",
    style: "everyday Canadian English, friendly and plain, the way a Toronto shop owner talks",
    heard: "Look, I'm not interested. I get these every day. I'm busy." },
];

const SCHEMA = {
  type: "object",
  properties: { voice_text: { type: "string" }, english_gist: { type: "string" } },
  required: ["voice_text", "english_gist"],
};

const prompt = (c) => `You are Sitara, the AI advisor of SiteBlitz, a website studio. A ${c.business} owner in ${c.city} wrote to SiteBlitz earlier, and now sent this voice note: "${c.heard}"

Write the voice note Sitara sends back.
- Language: ${c.language}, in ${c.script}. Style: ${c.style}. Not textbook or news-reader language.
- First sentence: you are SiteBlitz's AI advisor (say "AI").
- The person is annoyed and not interested. Respect it: acknowledge in one short sentence. No pressure, no sales pitch, no price, no numbers.
- Offer exactly one zero-effort thing: they can send a photo of the shop board or just the shop name, and SiteBlitz makes a free preview of their own website for them to look at. Nothing to pay, nothing to decide.
- Give control: if they do not want messages, they can reply STOP and SiteBlitz will never message again.
- 45 to 65 words, about 20 to 25 seconds spoken. Short spoken sentences.
- You may add at most three delivery tags in square brackets, such as [warmly], [softly], [short pause]. Nothing else in brackets.
- No links, no promises of customers, sales or Google rankings, no invented facts.
Put the voice note in voice_text. Also give english_gist: one English sentence saying what the voice note says.`;

async function run() {
  const { url, key } = server();
  mkdirSync(outDir, { recursive: true });
  const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1].split(",") : null;
  const file = join(outDir, "scripts.json");
  const prev = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")).cases : [];
  const out = [];
  for (const c of CASES) {
    if (only && !only.includes(c.id)) { const p = prev.find((x) => x.id === c.id); if (p) out.push(p); continue; }
    const t0 = Date.now();
    const res = await fetch(`${url}/api/chat`, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify({ model: "qwen3.8:27b", stream: false, think: true, format: SCHEMA,
        options: { temperature: 0.5, num_ctx: 8192 }, messages: [{ role: "user", content: prompt(c) }] }),
      signal: AbortSignal.timeout(240_000),
    });
    const raw = await res.json();
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const o = JSON.parse(raw.message.content);
    out.push({ ...c, ms: Date.now() - t0, writer: "qwen3.8:27b", voice_text: o.voice_text, english_gist: o.english_gist });
    console.log(`${c.id.padEnd(11)} ${Date.now() - t0} ms  ${o.voice_text.split(/\s+/).length} words`);
  }
  writeFileSync(file, JSON.stringify({ model: "qwen3.8:27b", think: true, ran: new Date().toISOString(), cases: out }, null, 2));
  console.log("wrote", join(outDir, "scripts.json"));
}

run().catch((e) => { console.error(e.message); process.exit(1); });
