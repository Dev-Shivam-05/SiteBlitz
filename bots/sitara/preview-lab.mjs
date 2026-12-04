// Preview lab: renders Sitara's homepage preview for a fixed set of sample businesses across markets and densities,
// with the real worker (album screens + video), and builds one contact sheet to judge them side by side.
//   node bots/sitara/preview-lab.mjs                    all samples
//   node bots/sitara/preview-lab.mjs --only jp,ae       some samples (ids below)
//   node bots/sitara/preview-lab.mjs --density dense    force one density on every sample (to compare)
//   node bots/sitara/preview-lab.mjs --only p- --out E:/tmp/sitara-preview-check   the 3 "follows the person" pages (language, style, audience)
//   node bots/sitara/preview-lab.mjs --live             END TO END: the real previewCopy (model) for PERSONAS, then the
//                                                       exact render call sitara.mjs makes; times copy + render
// Output: bots/sitara/data/preview-lab/<timestamp>/ (gitignored): <id>-s1..3.jpg, <id>.mp4, frames, sheet.png, report.json.
// Copy is fixed here (what previewCopy returns for such a card), so the lab judges the design, not the model.
// One worker = one headless Chrome for the whole batch; it is closed at the end.
// Business names are fictional lab samples.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { previewPageHtml, previewStageHtml, previewBezelHtml, previewPlan, previewFilmHtml, filmOffer, SCREEN, LAPTOP, FILM_HOLE } from "./cards.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };

export const SAMPLES = [
  {
    id: "in-salon", key: "hiR", want: "minimal",
    card: { business_name: "Tanvi's Hair & Beauty Lounge", business_type: "beauty salon", area: "Aundh", city: "Pune", country: "India", lang_key: "hiR", services: ["haircut", "hair colour", "facial", "bridal makeup"] },
    copy: { family: "beauty", accent: "rose", icon: "💇‍♀️", cta: "Book on WhatsApp",
      headline: "Hair, skin and bridal looks in Aundh", sub: "Cuts, colour and facials by appointment, a short walk from Aundh's main road.",
      local_line: "हर लुक में आपकी अपनी चमक", about: "Tanvi's is a calm, bright salon in Aundh for everyday cuts and big-day looks. Tell us what you want and we plan it with you before we start.",
      services: [{ title: "Haircut & styling", line: "Wash, cut and blow-dry, shaped to your face" }, { title: "Hair colour", line: "Global colour, highlights and root touch-ups" }, { title: "Facials", line: "Clean-up and glow facials for every skin type" }, { title: "Bridal makeup", line: "Trial, engagement and wedding-day looks" }],
      why: ["Book on WhatsApp in a minute", "Clean tools for every client", "We talk through your look first"] },
  },
  {
    id: "jp-ramen", key: "en", want: "dense",
    card: { business_name: "Menya Kaze", business_type: "ramen restaurant", area: "Tenma", city: "Osaka", country: "Japan", services: ["tonkotsu ramen", "shoyu ramen", "gyoza", "lunch set"] },
    copy: { family: "food", accent: "orange", icon: "🍜", cta: "Reserve a table",
      headline: "Tonkotsu and shoyu ramen in Tenma", sub: "Rich broth, fresh noodles and a short wait, steps from Tenjinbashi-suji.",
      local_line: "一杯ずつ、心をこめて。", about: "Menya Kaze is a small ramen counter in Tenma serving tonkotsu and shoyu bowls. Come alone for a quick lunch or bring friends in the evening.",
      services: [{ title: "Tonkotsu ramen", line: "Creamy pork broth, chashu, egg and spring onion" }, { title: "Shoyu ramen", line: "Clear soy broth with bamboo shoots and nori" }, { title: "Lunch set", line: "Any ramen with rice and three gyoza" }, { title: "Tsukemen", line: "Thick noodles with a rich dipping broth" }],
      why: ["Broth made in our own kitchen", "Counter seats for solo diners", "Reserve on LINE"] },
  },
  {
    id: "us-dentist", key: "en", want: "balanced",
    card: { business_name: "Maple Ridge Family Dental", business_type: "dental clinic", area: "Clintonville", city: "Columbus, Ohio", country: "United States", services: ["checkups", "cleanings", "fillings", "whitening"] },
    copy: { family: "health", accent: "teal", icon: "🦷", cta: "Book a visit",
      headline: "Family dentistry in Clintonville", sub: "Checkups, cleanings and fillings for kids and adults, with clear prices up front.",
      local_line: "Gentle care for the whole family.", about: "Maple Ridge Family Dental looks after kids and grown-ups in Clintonville. We explain every step and every price before we start.",
      services: [{ title: "Checkup & cleaning", line: "Exam, polish and a plan you can understand" }, { title: "Fillings", line: "Tooth-coloured fillings that match your smile" }, { title: "Kids' dentistry", line: "Calm first visits and sealants for little ones" }, { title: "Teeth whitening", line: "In-office whitening with take-home trays" }],
      why: ["Online booking, any time", "Prices explained before treatment", "Evening slots for school days"] },
  },
  {
    id: "ae-boutique", key: "en", want: "premium",
    card: { business_name: "Maison Layal", business_type: "fashion boutique (abayas and evening wear)", area: "Jumeirah", city: "Dubai", country: "UAE", services: ["abayas", "evening dresses", "made to measure"] },
    copy: { family: "retail", accent: "amber", icon: "👗", cta: "Book a private fitting",
      headline: "Abayas and evening wear, made to measure", sub: "Hand-finished pieces and private fittings in our Jumeirah studio.",
      local_line: "أناقة تليق بكِ", about: "Maison Layal designs abayas and evening wear in Jumeirah, cut and finished for each client. Visit for a private fitting and leave with a piece that is yours alone.",
      services: [{ title: "Signature abayas", line: "Crepe and silk abayas with hand embroidery" }, { title: "Evening dresses", line: "Gowns for weddings, Eid and gala nights" }, { title: "Made to measure", line: "Your fabric, your fit, two fittings included" }, { title: "Bridal couture", line: "One-of-a-kind pieces for the big day" }],
      why: ["Private fittings by appointment", "Every piece finished by hand", "WhatsApp concierge for orders"] },
  },
  {
    id: "de-electric", key: "en", want: "balanced",
    card: { business_name: "Elektro Brandt", business_type: "electrician", area: "Gohlis", city: "Leipzig", country: "Germany", services: ["electrical installation", "fault finding", "fuse box upgrade", "EV charger"] },
    copy: { family: "services", accent: "amber", icon: "⚡", cta: "Call for a quote",
      headline: "Your electrician in Leipzig-Gohlis", sub: "Installations, repairs and fuse box upgrades for homes and small businesses.",
      local_line: "Strom, auf den Sie sich verlassen können.", about: "Elektro Brandt fixes faults and installs new circuits across Leipzig. You get a clear price before any work starts and a tidy job when we leave.",
      services: [{ title: "Fault finding", line: "Tripping fuses, dead sockets, flickering lights" }, { title: "New installations", line: "Sockets, lights and circuits for any room" }, { title: "Fuse box upgrade", line: "Modern distribution board with RCD protection" }, { title: "Wallbox install", line: "Home EV charger, fitted and registered" }],
      why: ["Fixed price before we start", "Tidy work, no mess left", "Homes and small businesses"] },
  },
  {
    id: "ng-fabric", key: "en", want: "balanced",
    card: { business_name: "Adaeze Fabrics & Fashion", business_type: "fabric and fashion shop", area: "Surulere", city: "Lagos", country: "Nigeria", services: ["ankara fabric", "lace", "aso ebi", "tailoring"] },
    copy: { family: "retail", accent: "orange", icon: "🧵", cta: "Order on WhatsApp",
      headline: "Ankara, lace and aso ebi in Surulere", sub: "Bulk aso ebi orders, fresh prints every week and tailoring on request.",
      local_line: "Fabrics that turn heads at every owambe.", about: "Adaeze Fabrics & Fashion stocks ankara, lace and aso ebi for families and event planners in Lagos. Send us your colours and we will match them.",
      services: [{ title: "Ankara prints", line: "Bright wax prints by the yard or bundle" }, { title: "Lace", line: "Cord, French and beaded lace for big days" }, { title: "Aso ebi orders", line: "Matching bundles for the whole family" }, { title: "Tailoring", line: "Sewn to your style and measurements" }],
      why: ["Order on WhatsApp in minutes", "Bulk prices for aso ebi", "Colour matching for your event"] },
  },
  {
    id: "in-sweets", key: "gu", want: "minimal",
    card: { business_name: "Madhuram Mithai Ghar", business_type: "sweet shop (mithai and farsan)", area: "Kalawad Road", city: "Rajkot", country: "India", lang_key: "gu", services: ["kaju katli", "farsan", "festival boxes", "sugar-free sweets"] },
    copy: { family: "food", accent: "amber", icon: "🍬", cta: "Order on WhatsApp",
      headline: "Fresh mithai and farsan on Kalawad Road", sub: "Kaju katli, festival boxes and farsan, packed fresh for your family and guests.",
      local_line: "દરેક તહેવારની મીઠાશ, તાજી દરરોજ", about: "Madhuram Mithai Ghar makes mithai and farsan for Rajkot families on Kalawad Road. Order a box for guests, a wedding or a festival, and we pack it the same day.",
      services: [{ title: "Kaju katli", line: "Thin, soft cashew katli with silver varq" }, { title: "Festival boxes", line: "Mixed mithai boxes for Diwali and weddings" }, { title: "Farsan", line: "Fafda, gathiya and khaman, fresh each morning" }, { title: "Sugar-free sweets", line: "Dry-fruit sweets without added sugar" }],
      why: ["Order on WhatsApp, collect fresh", "Boxes packed for gifting", "Bulk orders for functions"] },
  },
  {
    id: "br-gym", key: "en", want: "balanced", extra: true,
    card: { business_name: "Forja Fitness", business_type: "gym", area: "Pinheiros", city: "São Paulo", country: "Brazil", services: ["weight training", "functional training", "personal training"] },
    copy: { family: "fitness", accent: "lime", icon: "🏋️", cta: "Book a visit",
      headline: "Strength training in Pinheiros", sub: "Free weights, functional classes and coaches who know your name.",
      local_line: "Seu treino, do seu jeito.", about: "Forja Fitness is a strength gym in Pinheiros with free weights and small classes. Come for a look around and train the way that suits you.",
      services: [{ title: "Monthly plan", line: "Open gym access, every day of the week" }, { title: "Functional classes", line: "Small groups, kettlebells and circuits" }, { title: "Personal training", line: "One-to-one sessions with a plan" }, { title: "Quarterly plan", line: "Three months, one simple payment" }],
      why: ["Message us on WhatsApp", "Small classes, real coaching", "Open early and late"] },
  },
  {
    id: "in-coaching", key: "gu", want: "dense", extra: true,
    card: { business_name: "Prerna Classes", business_type: "coaching classes (class 8-12, science and maths)", area: "Adajan", city: "Surat", country: "India", lang_key: "gu", services: ["maths", "science", "board exam prep"] },
    copy: { family: "education", accent: "sky", icon: "📚", cta: "Ask on WhatsApp",
      headline: "Maths and science coaching in Adajan", sub: "Small batches for class 8 to 12, with weekly tests and doubt sessions.",
      local_line: "દરેક વિદ્યાર્થી પર પૂરું ધ્યાન", about: "Prerna Classes teaches maths and science to students from class 8 to 12 in Adajan. Batches stay small so every doubt gets answered.",
      services: [{ title: "Class 8-10 maths", line: "Concepts first, then practice and weekly tests" }, { title: "Class 11-12 science", line: "Physics, chemistry and biology for boards" }, { title: "Board exam prep", line: "Past papers, timed tests and revision plans" }, { title: "Doubt sessions", line: "Weekend sessions for one-to-one help" }],
      why: ["Small batches", "Weekly tests with feedback", "Parents get progress updates"] },
  },
  // Owner 2026-12-03: the page follows the PERSON - their chat language (whole page in that script), their style
  // (card.style minimal / maximal), their state and their audience. `auto`: the rules pick the density, not `want`.
  {
    id: "p-min-hi", key: "hiR", want: "minimal", auto: true,
    card: { business_name: "Noor Hair & Beauty Studio", business_type: "beauty salon", area: "Lajpat Nagar", city: "Delhi", state: "Delhi", country: "India", lang_key: "hiR", style: "minimal",
      audience: "working women and brides in South Delhi", services: ["haircut", "hair colour", "facial", "bridal makeup"] },
    copy: { lang: "hi", family: "beauty", accent: "rose", icon: "💇‍♀️", cta: "WhatsApp पर बुक करें",
      headline: "लाजपत नगर में बाल, स्किन और ब्राइडल लुक", sub: "कट, कलर और फ़ेशियल, अपॉइंटमेंट से, बिना लंबे इंतज़ार के।",
      local_line: "हर लुक में आपकी अपनी चमक", about: "Noor एक शांत, साफ़-सुथरा सैलून है, रोज़ के कट से लेकर शादी के लुक तक। आप बताइए क्या चाहिए, हम पहले साथ बैठकर प्लान करते हैं।",
      services: [{ title: "हेयरकट और स्टाइलिंग", line: "वॉश, कट और ब्लो-ड्राई, आपके चेहरे के हिसाब से" }, { title: "हेयर कलर", line: "ग्लोबल कलर, हाइलाइट्स और रूट टच-अप" }, { title: "फ़ेशियल", line: "हर स्किन के लिए क्लीन-अप और ग्लो फ़ेशियल" }, { title: "ब्राइडल मेकअप", line: "ट्रायल, सगाई और शादी के दिन का लुक" }],
      why: ["WhatsApp पर एक मिनट में बुकिंग", "हर क्लाइंट के लिए साफ़ औज़ार", "पहले आपसे लुक पर बात"],
      steps: ["WhatsApp पर मैसेज करें", "सर्विस और समय चुनें", "आइए, हम तैयार हैं"],
      faq: [{ q: "क्या बुकिंग ज़रूरी है?", a: "बुकिंग से इंतज़ार नहीं करना पड़ता; कुर्सी खाली हो तो सीधे भी आ सकते हैं।" }, { q: "कौन से प्रोडक्ट इस्तेमाल होते हैं?", a: "बुक करने से पहले WhatsApp पर पूछ लीजिए।" }, { q: "क्या घर पर आते हैं?", a: "अपनी तारीख़ और इलाका WhatsApp पर बताइए।" }] },
  },
  {
    id: "p-max-gu", key: "gu", want: "dense", auto: true,
    card: { business_name: "Rangrez Saree Centre", business_type: "saree and dress material shop (textile)", area: "Ring Road", city: "Surat", state: "Gujarat", country: "India", lang_key: "gu", style: "maximal",
      audience: "families buying for weddings and festivals, resellers", services: ["sarees", "dress material", "bandhani", "wholesale orders"] },
    copy: { lang: "gu", family: "retail", accent: "rose", icon: "🥻", cta: "WhatsApp પર ઓર્ડર કરો",
      headline: "સુરતની સાડીઓ, દરેક પ્રસંગ માટે", sub: "સાડી, ડ્રેસ મટીરિયલ અને બાંધણી, છૂટક અને જથ્થાબંધ.",
      local_line: "દરેક પ્રસંગે નવો રંગ", about: "Rangrez Saree Centre રિંગ રોડ પર લગ્ન અને તહેવારની ખરીદી માટે સાડી અને ડ્રેસ મટીરિયલ રાખે છે. તમારો રંગ કહો, અમે વિકલ્પો મોકલીશું.",
      services: [{ title: "સાડીઓ", line: "રોજની, પાર્ટી અને લગ્નની સાડીઓ" }, { title: "ડ્રેસ મટીરિયલ", line: "કોટન, સિલ્ક અને જ્યોર્જેટ સેટ" }, { title: "બાંધણી", line: "હાથની બાંધણી દુપટ્ટા અને સાડી" }, { title: "જથ્થાબંધ ઓર્ડર", line: "રિસેલર અને પ્રસંગ માટે ખાસ ભાવ" }],
      why: ["WhatsApp પર ફોટો સાથે ઓર્ડર", "લગ્ન માટે રંગ મેચિંગ", "છૂટક અને જથ્થાબંધ બંને"],
      steps: ["WhatsApp પર પસંદગી મોકલો", "અમે ફોટો અને ભાવ મોકલીએ", "દુકાને આવો અથવા ડિલિવરી પૂછો"],
      faq: [{ q: "શું WhatsApp પર ઓર્ડર થાય?", a: "હા, પસંદગી મોકલો, અમે ફોટો અને ભાવ મોકલીશું." }, { q: "ડિલિવરી થાય છે?", a: "તમારા વિસ્તાર માટે અમને પૂછો." }, { q: "જથ્થાબંધ ભાવ મળે?", a: "જથ્થો કહો, અમે ભાવ જણાવીશું." }] },
  },
  // Harsh review 2026-12-05: the friend's real case, anonymised (fictional name): a South Indian + Gujarati family
  // restaurant in Navsari, chatting in Roman Hindi / English, who asked for "minimalist and modern" and other colours.
  {
    id: "h-navsari-food", key: "hiR", want: "balanced", auto: true,
    card: { business_name: "Rasoi Hub", business_type: "South Indian and Gujarati family restaurant", city: "Navsari", state: "Gujarat", country: "India", lang_key: "hiR",
      services: ["South Indian thali", "Gujarati thali", "family dinner", "party orders"], preview_notes: "minimalist and modern; does not like the colours" },
    copy: { lang: "en", family: "food", accent: "orange", icon: "🍛", cta: "WhatsApp pe order",
      headline: "Navsari ka swad, Rasoi Hub par", sub: "South Indian aur Gujarati thali, family ke saath, ghar jaisa swad.",
      local_line: "Aapka swad, hamari zimmedari.", about: "Rasoi Hub Navsari me family ke liye South Indian aur Gujarati khana banata hai. Aaiye, ya WhatsApp pe order kijiye.",
      services: [{ title: "Gujarati Thali", line: "Dal, kadhi, shaak, rotli aur mithai" }, { title: "South Indian", line: "Dosa, idli, uttapam, sambhar aur chutney" }, { title: "Family Dinner", line: "Badi table, aaram se baith kar khaiye" }, { title: "Party Orders", line: "Birthday aur function ke liye khana" }],
      why: ["WhatsApp pe ek minute me order", "Ghar jaisa saaf khana", "Family ke liye aaram ki jagah"],
      steps: ["WhatsApp pe message kijiye", "Thali ya order chuniye", "Aaiye ya ghar mangwaiye"],
      faq: [{ q: "Table book hota hai?", a: "Haan, WhatsApp pe time bata dijiye." }, { q: "Party order kitne logon ka?", a: "Chat pe log aur din bataiye, hum bata denge." }, { q: "Jain khana milta hai?", a: "Chat pe poochiye, hum bata denge." }] },
  },
  {
    id: "p-portfolio-en", key: "en", want: "minimal", auto: true,
    card: { business_name: "Kabir Sethi", business_type: "frontend developer (React)", city: "Pune", country: "India", lang_key: "en", person_type: "individual",
      role: "final-year B.Tech student looking for a frontend job", audience: "recruiters and hiring managers", wants: "portfolio site", services: ["React apps", "UI from Figma", "performance fixes"] },
    copy: { lang: "en", family: "services", accent: "sky", icon: "💻", cta: "Email me",
      headline: "Frontend developer who ships fast pages", sub: "React and TypeScript, from a Figma file to a page that loads in a second.",
      local_line: "Open to frontend roles from June 2027.", about: "I am a final-year B.Tech student in Pune who builds React interfaces. I like turning a design into clean, fast, accessible pages and I explain my choices in plain words.",
      services: [{ title: "React apps", line: "Dashboards and forms with React and TypeScript" }, { title: "Figma to code", line: "Pixel-true pages from a design file" }, { title: "Speed fixes", line: "Smaller bundles, faster first paint" }, { title: "Accessibility", line: "Keyboard and screen-reader friendly pages" }],
      why: ["Clean code with tests", "Clear notes on every choice", "Answers within a day"],
      steps: ["Email me the role", "We talk for 20 minutes", "I share code samples"],
      faq: [] },
  },
];

// Cards as Sitara's memory holds them after a short chat (her card fields only; the copy comes from the real model).
export const PERSONAS = [
  { id: "live-osaka-ramen", key: "en", note: "chats in Japanese",
    card: { name: "健一", business_name: "麺屋 風", business_type: "ラーメン屋", area: "天満", city: "大阪", country: "Japan", voice: "ja-JP",
      services: ["豚骨ラーメン", "醤油ラーメン", "餃子", "ランチセット"], facts: ["LINEで予約を受けたい", "小さなカウンターの店"], stage: "interested" } },
  { id: "live-rajkot-sweets", key: "gu", note: "chats in Gujarati / Gujlish",
    card: { name: "Bharatbhai", business_name: "Madhuram Mithai Ghar", business_type: "sweet shop (mithai and farsan)", area: "Kalawad Road", city: "Rajkot", country: "India", lang_key: "gu", voice: "gu-IN",
      services: ["kaju katli", "farsan", "Diwali boxes"], facts: ["customers order on WhatsApp", "wants festival box orders online"], stage: "interested" } },
  { id: "live-dubai-boutique", key: "en", note: "chats in English",
    card: { name: "Layal", business_name: "Maison Layal", business_type: "abaya and evening wear boutique", area: "Jumeirah", city: "Dubai", country: "UAE", voice: "en-AE",
      services: ["abayas", "evening dresses", "made to measure"], facts: ["clients book private fittings on WhatsApp"], stage: "interested" } },
];

function startWorker() {
  // SITARA_PY=<python.exe> when the "py" launcher is not on PATH (Git Bash on this PC).
  const py = process.env.SITARA_PY;
  const worker = spawn(py || "py", [...(py ? [] : ["-3"]), "-I", join(here, "worker.py")], { stdio: ["pipe", "pipe", "inherit"] });
  worker.stdout.setEncoding("utf8");
  let buf = ""; const waits = new Map(); let seq = 0;
  worker.stdout.on("data", (d) => {
    buf += d; let i;
    while ((i = buf.indexOf("\n")) >= 0) { const line = buf.slice(0, i); buf = buf.slice(i + 1); try { const m = JSON.parse(line); waits.get(m.id)?.(m); } catch {} }
  });
  const work = (op, a) => new Promise((res) => { const id = ++seq; waits.set(id, res); worker.stdin.write(JSON.stringify({ id, op, ...a }) + "\n"); });
  return { work, close: () => new Promise((res) => { worker.on("exit", res); worker.stdin.end(); }) };
}

const ffmpeg = (args) => spawnSync("ffmpeg", ["-nostdin", "-y", "-loglevel", "error", ...args], { stdio: ["ignore", "ignore", "inherit"] });
const b64 = (f) => (existsSync(f) ? `data:image/jpeg;base64,${readFileSync(f).toString("base64")}` : "");

async function main() {
  const only = (arg("only") || "").split(",").filter(Boolean);
  const force = arg("density");
  const live = process.argv.includes("--live");
  const film = process.argv.includes("--film");
  let previewCopy = null;
  if (live) {
    // Same .env as the bot; it must be loaded before brain.mjs reads process.env (CLAUDE.md, D24).
    const envFile = join(here, ".env");
    if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
      const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
    }
    ({ previewCopy } = await import("./brain.mjs"));
  }
  const list = (live ? PERSONAS : SAMPLES).filter((s) => (only.length ? only.some((o) => s.id.startsWith(o)) : !s.auto || process.argv.includes("--people")));
  const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 16);
  // --out <dir>: write there instead (e.g. E:/tmp/sitara-preview-check, outside the repo).
  const out = arg("out") || join(here, "data", "preview-lab", stamp + (force ? `-${force}` : "") + (process.argv.includes("--live") ? "-live" : ""));
  mkdirSync(out, { recursive: true });
  const { work, close } = startWorker();
  const report = [];
  try {
    for (const s of list) {
      // The grid shows every density family (the sample's `want`); --auto lets the market rules choose instead.
      const opts = force ? { density: force } : process.argv.includes("--auto") || live || s.auto ? {} : { density: s.want };
      const t0 = Date.now();
      let copyMs = 0;
      if (live) {
        // Exactly sitara.mjs sendPreview: copy from the model, then the same three HTML builders and the worker job.
        s.copy = await previewCopy(s.card);
        copyMs = Date.now() - t0;
        writeFileSync(join(out, `${s.id}-copy.json`), JSON.stringify(s.copy, null, 2));
      }
      const plan = previewPlan(s.card, s.copy, opts);
      // --film: the v3 preview film (worker op "film", 720x1280, ~19 s) instead of the album + 12 s scroll video.
      const r = film
        ? await work("film", {
          page_html: previewPageHtml(s.card, s.copy, opts), film_html: previewFilmHtml(s.card, s.copy, s.key, filmOffer(s.card)), bezel_html: previewBezelHtml(),
          hole: FILM_HOLE, laptop: LAPTOP, out_dir: out, stem: s.id,
        })
        : await work("preview", {
          page_html: previewPageHtml(s.card, s.copy, opts), stage_html: previewStageHtml(s.card, s.copy, s.key), bezel_html: previewBezelHtml(),
          screen: SCREEN, out_dir: out, stem: s.id,
        });
      const ms = Date.now() - t0;
      if (!r.ok) { console.log(s.id, "FAILED", r.error); report.push({ id: s.id, ok: false, error: r.error }); continue; }
      // Frames for the sheet: title card, the phone with the hero landed, two scroll stops, the end card.
      // Film frames: the thumbnail (frame 0), the WhatsApp callout, the map stop, the laptop, the end card.
      const at = film ? [0, 2.0, 5.6, 8.6, 10.9, r.seconds - 0.8] : [1.0, 3.6, 6.4, 9.0, r.seconds - 0.5];
      at.forEach((t, i) => ffmpeg(["-ss", String(t), "-i", r.video, "-frames:v", "1", "-vf", "scale=300:-2", "-q:v", "4", join(out, `${s.id}-f${i + 1}.jpg`)]));
      r.slices.forEach((f, i) => ffmpeg(["-i", f, "-vf", "scale=300:-2", "-q:v", "4", join(out, `${s.id}-t${i + 1}.jpg`)]));
      console.log(`${s.id.padEnd(12)} ${plan.density.padEnd(9)} ${plan.iso} ${plan.currency} cta=${plan.cta} photos=${plan.photos.join(",") || "-"} ${(ms / 1000).toFixed(1)} s (worker ${JSON.stringify(r.timings)}) video ${r.seconds} s`);
      if (live) console.log(`  e2e: copy ${(copyMs / 1000).toFixed(1)} s (model) + render ${((ms - copyMs) / 1000).toFixed(1)} s = ${(ms / 1000).toFixed(1)} s · lang ${s.copy.lang} · ${s.copy.density} · "${s.copy.headline}"`);
      report.push({ id: s.id, ok: true, plan, ms, copy_ms: copyMs, headline: s.copy.headline, lang: s.copy.lang, worker_ms: r.ms, timings: r.timings, video_s: r.seconds, stops: r.stops, page_h: r.height, slices: r.slices.length });
    }
    // Contact sheet: one row per sample, 3 album screens then 5 video frames.
    const rows = report.filter((x) => x.ok).map((x) => {
      const s = [...SAMPLES, ...PERSONAS].find((y) => y.id === x.id);
      const imgs = [1, 2, 3].map((i) => b64(join(out, `${x.id}-t${i}.jpg`))).filter(Boolean);
      const frames = [1, 2, 3, 4, 5, 6].map((i) => b64(join(out, `${x.id}-f${i}.jpg`))).filter(Boolean);
      return `<div class="row"><div class="lab"><b>${x.id}</b><span>${s.card.business_name}</span><span>${s.card.city}, ${s.card.country}</span><em>${x.plan.density}</em><span>rules would pick: ${x.plan.auto} (${x.plan.why})</span><span>${x.plan.family} · ${x.plan.currency} · ${x.plan.cta}</span><span>${x.copy_ms ? `e2e ${(x.ms / 1000).toFixed(1)} s (copy ${(x.copy_ms / 1000).toFixed(1)} + render ${((x.ms - x.copy_ms) / 1000).toFixed(1)})` : `render ${(x.ms / 1000).toFixed(1)} s`} · video ${x.video_s} s</span>${x.lang ? `<span>page language: ${x.lang}</span>` : ""}<span>market: ${x.plan.source}</span></div>
        <div class="g">${imgs.map((u) => `<img src="${u}">`).join("")}<i></i>${frames.map((u) => `<img class="v" src="${u}">`).join("")}</div></div>`;
    });
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}body{width:2900px;background:#141416;color:#eee;font:16px/1.4 "Segoe UI",sans-serif;padding:30px}
      h1{font-size:30px;margin-bottom:24px}.row{display:flex;gap:20px;margin-bottom:26px;align-items:flex-start}.lab{width:220px;flex:none;display:flex;flex-direction:column;gap:4px}.lab b{font-size:22px}.lab em{font-style:normal;background:#ccff00;color:#000;font-weight:700;align-self:flex-start;padding:2px 8px;border-radius:4px;margin:4px 0}
      .g{display:flex;gap:10px;align-items:flex-start}.g img{width:300px;border-radius:10px;display:block}.g i{width:14px}.g img.v{width:240px}</style></head><body>
      <h1>Sitara preview lab · ${stamp}${force ? " · forced " + force : ""}${live ? " · END TO END (real previewCopy + sitara.mjs render path)" : ""}</h1>${rows.join("")}</body></html>`;
    writeFileSync(join(out, "sheet.html"), html);
    const sheet = await work("render", { html, out: join(out, "sheet.png"), width: 2900, height: 800, full: true });
    console.log("sheet", sheet.ok ? join(out, "sheet.png") : sheet.error);
  } finally {
    await close();
  }
  writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2));
  console.log("out", out);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
