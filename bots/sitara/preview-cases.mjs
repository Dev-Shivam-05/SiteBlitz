// Six preview cases for before / after proof (S3, 2026-12-05): Sitara's homepage preview for six realistic small
// businesses, rendered three ways with the real worker:
//   <id>-mobile.jpg    the page at phone width (390 CSS px), full height, entrance animations finished
//   <id>-desktop.jpg   the same HTML at 1440 CSS px wide, full height (what the site looks like on a laptop)
//   <id>-album1..3.jpg the exact album screens + <id>.mp4 the exact video the bot sends (worker "preview" op), timed
//   node bots/sitara/preview-cases.mjs --out E:/tmp/pv-before            all six
//   node bots/sitara/preview-cases.mjs --out E:/tmp/pv-after --only ca,clinic
// Copy is fixed (what previewCopy returns for such a card, in the page language), so before / after judges the design.
// Business names are fictional samples. One worker = one headless Chrome, closed at the end.

import { spawn, spawnSync } from "node:child_process";
import { mkdirSync, writeFileSync, existsSync, rmSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { previewPageHtml, previewStageHtml, previewBezelHtml, previewPlan, SCREEN } from "./cards.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const arg = (k) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : null; };

export const CASES = [
  {
    id: "sweets", key: "gu", label: "Gujarati sweet shop (chats in Gujarati)",
    card: { name: "Bharatbhai", business_name: "Madhuram Mithai Ghar", business_type: "sweet shop (mithai and farsan)", area: "Kalawad Road", city: "Rajkot", state: "Gujarat", country: "India",
      lang_key: "gu", services: ["kaju katli", "farsan", "Diwali boxes", "sugar-free sweets"], facts: ["customers order on WhatsApp", "wants festival box orders online"] },
    copy: { lang: "gu", family: "food", accent: "amber", icon: "🍬", density: "balanced", cta: "WhatsApp પર ઓર્ડર કરો",
      headline: "કાલાવડ રોડની તાજી મીઠાઈ અને ફરસાણ", sub: "કાજુ કતરી, ફરસાણ અને તહેવારના બોક્સ, રોજ તાજા બનેલા.",
      local_line: "દરેક તહેવારની મીઠાશ, તાજી દરરોજ", about: "મધુરમ મીઠાઈ ઘર રાજકોટના પરિવારો માટે રોજ તાજી મીઠાઈ અને ફરસાણ બનાવે છે. મહેમાન, લગ્ન કે તહેવાર માટે બોક્સ WhatsApp પર ઓર્ડર કરો, અમે એ જ દિવસે પેક કરીએ.",
      services: [{ title: "કાજુ કતરી", line: "ચાંદીના વરખ સાથે પાતળી, નરમ કતરી" }, { title: "તહેવારના બોક્સ", line: "દિવાળી અને લગ્ન માટે મિક્સ મીઠાઈ" }, { title: "ફરસાણ", line: "ફાફડા, ગાંઠિયા અને ખમણ, રોજ સવારે" }, { title: "સુગર-ફ્રી મીઠાઈ", line: "ખાંડ વગરની ડ્રાયફ્રૂટ મીઠાઈ" }],
      why: ["WhatsApp પર ઓર્ડર, તાજું લઈ જાઓ", "ભેટ માટે સુંદર પેકિંગ", "પ્રસંગ માટે જથ્થાબંધ ઓર્ડર"],
      steps: ["WhatsApp પર ઓર્ડર મોકલો", "મીઠાઈ, બોક્સ અને વજન પસંદ કરો", "તાજું લઈ જાઓ"],
      faq: [{ q: "બોક્સ પર નામ લખાવી શકાય?", a: "હા, ઓર્ડર વખતે WhatsApp પર કહો." }, { q: "મોટો ઓર્ડર કેટલા દિવસ પહેલાં આપવો?", a: "તારીખ અને જથ્થો મોકલો, અમે જણાવીશું." }, { q: "સુગર-ફ્રી મીઠાઈ રોજ મળે?", a: "આજે શું તૈયાર છે તે WhatsApp પર પૂછો." }] },
  },
  {
    id: "salon", key: "hi", label: "Hindi-speaking salon (chats in Hindi)",
    card: { name: "Rukhsar", business_name: "Noor Hair & Beauty Studio", business_type: "beauty salon", area: "Lajpat Nagar", city: "Delhi", state: "Delhi", country: "India", lang_key: "hi",
      audience: "working women and brides in South Delhi", services: ["haircut", "hair colour", "facial", "bridal makeup"], facts: ["clients book on WhatsApp"] },
    copy: { lang: "hi", family: "beauty", accent: "rose", icon: "💇‍♀️", density: "balanced", cta: "WhatsApp पर बुक करें",
      headline: "लाजपत नगर में बाल, स्किन और ब्राइडल लुक", sub: "कट, कलर और फ़ेशियल, अपॉइंटमेंट से, बिना लंबे इंतज़ार के।",
      local_line: "हर लुक में आपकी अपनी चमक", about: "Noor एक शांत, साफ़-सुथरा सैलून है, रोज़ के कट से लेकर शादी के लुक तक। आप बताइए क्या चाहिए, हम पहले साथ बैठकर प्लान करते हैं।",
      services: [{ title: "हेयरकट और स्टाइलिंग", line: "वॉश, कट और ब्लो-ड्राई, आपके चेहरे के हिसाब से" }, { title: "हेयर कलर", line: "ग्लोबल कलर, हाइलाइट्स और रूट टच-अप" }, { title: "फ़ेशियल", line: "हर स्किन के लिए क्लीन-अप और ग्लो फ़ेशियल" }, { title: "ब्राइडल मेकअप", line: "ट्रायल, सगाई और शादी के दिन का लुक" }],
      why: ["WhatsApp पर एक मिनट में बुकिंग", "हर क्लाइंट के लिए साफ़ औज़ार", "पहले आपसे लुक पर बात"],
      steps: ["WhatsApp पर मैसेज करें", "सर्विस और समय चुनें", "आइए, हम तैयार हैं"],
      faq: [{ q: "क्या बुकिंग ज़रूरी है?", a: "बुकिंग से इंतज़ार नहीं करना पड़ता; कुर्सी खाली हो तो सीधे भी आ सकते हैं।" }, { q: "कौन से प्रोडक्ट इस्तेमाल होते हैं?", a: "बुक करने से पहले WhatsApp पर पूछ लीजिए।" }, { q: "क्या घर पर आते हैं?", a: "अपनी तारीख़ और इलाका WhatsApp पर बताइए।" }] },
  },
  {
    id: "ca", key: "en", label: "English CA firm (chats in English)",
    card: { name: "Nirav", business_name: "Ledgerline Tax & Audit", business_type: "chartered accountant firm", area: "Navrangpura", city: "Ahmedabad", state: "Gujarat", country: "India", lang_key: "en",
      audience: "small business owners, salaried people and startups", services: ["GST returns", "income tax filing", "company audit", "startup registration"], facts: ["clients send documents on WhatsApp and email"] },
    copy: { lang: "en", family: "services", accent: "sky", icon: "📊", density: "dense", cta: "Book a consultation",
      headline: "GST, tax and audit for Ahmedabad businesses", sub: "Returns filed on time, books kept clean, and answers in plain words.",
      local_line: "તમારો હિસાબ, સમયસર અને સાફ", about: "Ledgerline Tax & Audit is a chartered accountant firm in Navrangpura for traders, salaried people and young companies. Send your papers on WhatsApp or email and we tell you what is needed before any deadline.",
      services: [{ title: "GST returns", line: "Monthly and quarterly GSTR filing and reconciliation" }, { title: "Income tax filing", line: "ITR for salaried people, traders and firms" }, { title: "Company audit", line: "Statutory and tax audit with clear reports" }, { title: "Startup registration", line: "Company, LLP and GST registration, start to finish" }],
      why: ["Documents on WhatsApp or email", "Deadline reminders before they hit", "Fees agreed before work starts"],
      steps: ["Send your papers on WhatsApp", "We list what is needed and the fee", "We file and share the receipt"],
      faq: [{ q: "Which documents do I need for ITR?", a: "Send your Form 16 or bank statements on WhatsApp and we will tell you." }, { q: "Do you handle monthly GST?", a: "Yes, ask us on WhatsApp for a monthly plan." }, { q: "Can we meet at the office?", a: "Yes, book a time by phone or WhatsApp." }] },
  },
  {
    id: "carrental", key: "hiR", label: "Car rental (chats in Roman Hindi)",
    card: { name: "Imran", business_name: "Safar Car Rentals", business_type: "car rental and taxi (self-drive and with driver)", area: "Alkapuri", city: "Vadodara", state: "Gujarat", country: "India", lang_key: "hiR",
      audience: "families, wedding parties and outstation travellers", services: ["self-drive cars", "car with driver", "airport pickup", "outstation trips"], facts: ["bookings come on WhatsApp and calls"] },
    copy: { lang: "hi", family: "services", accent: "orange", icon: "🚗", density: "balanced", cta: "WhatsApp पर बुक करें",
      headline: "वडोदरा में गाड़ी, ड्राइवर के साथ या खुद चलाइए", sub: "शहर, एयरपोर्ट और बाहर के सफ़र के लिए साफ़ गाड़ियाँ, तय किराए पर।",
      local_line: "आपका सफ़र, हमारी ज़िम्मेदारी", about: "Safar Car Rentals अलकापुरी से परिवारों, शादियों और बाहर के सफ़र के लिए गाड़ियाँ देता है। तारीख़ और रूट WhatsApp पर भेजिए, हम गाड़ी और किराया बता देंगे।",
      services: [{ title: "सेल्फ़-ड्राइव गाड़ी", line: "दिन या हफ़्ते के लिए, खुद चलाइए" }, { title: "ड्राइवर के साथ", line: "शहर में घूमना या शादी की गाड़ी" }, { title: "एयरपोर्ट पिकअप", line: "फ़्लाइट के समय पर गाड़ी तैयार" }, { title: "बाहर का सफ़र", line: "सोमनाथ, द्वारका, उदयपुर जैसे रूट" }],
      why: ["WhatsApp पर एक मैसेज में बुकिंग", "किराया पहले से तय", "साफ़ गाड़ी, समय पर"],
      steps: ["तारीख़ और रूट WhatsApp करें", "गाड़ी और किराया चुनें", "गाड़ी आपके दरवाज़े पर"],
      faq: [{ q: "सेल्फ़-ड्राइव के लिए क्या चाहिए?", a: "ड्राइविंग लाइसेंस और एक पहचान पत्र; बाकी WhatsApp पर पूछिए।" }, { q: "क्या रात में एयरपोर्ट आते हैं?", a: "फ़्लाइट का समय भेजिए, हम बता देंगे।" }, { q: "किराए में क्या शामिल है?", a: "बुकिंग से पहले पूरा किराया WhatsApp पर लिखकर मिलेगा।" }] },
  },
  {
    id: "clinic", key: "en", label: "Family clinic (chats in English)",
    card: { name: "Dr. Anjali", business_name: "CareNest Family Clinic", business_type: "family doctor clinic (general physician, child care)", area: "Gotri", city: "Vadodara", state: "Gujarat", country: "India", lang_key: "en",
      audience: "families nearby, elderly patients, parents", services: ["general check-up", "child care", "diabetes and BP care", "health certificates"], facts: ["patients call the desk to book"] },
    copy: { lang: "en", family: "health", accent: "teal", icon: "🩺", density: "dense", cta: "Book a visit",
      headline: "Your family doctor in Gotri", sub: "Check-ups, child care and steady care for diabetes and blood pressure.",
      local_line: "આખા પરિવાર માટે એક ડૉક્ટર", about: "CareNest Family Clinic looks after families in Gotri, from a child's fever to a grandparent's sugar check. Call the desk or message to book, and we keep your visit short and clear.",
      services: [{ title: "General check-up", line: "Fever, cough, pain and routine check-ups" }, { title: "Child care", line: "Fever, growth checks and vaccination advice" }, { title: "Diabetes and BP care", line: "Regular checks, reports and medicine review" }, { title: "Health certificates", line: "Fitness and medical certificates for work or school" }],
      why: ["Book by call or WhatsApp", "Short waits with a set time", "Your reports explained simply"],
      steps: ["Call or message the desk", "Pick a time that suits you", "Come in for your visit"],
      faq: [{ q: "Do I need an appointment?", a: "Booking saves you a wait; call the desk or message us." }, { q: "What should I bring?", a: "Any earlier reports and the medicines you take." }, { q: "Do you see children?", a: "Yes, ask the desk for the child-care timings." }] },
  },
  {
    id: "portfolio", key: "en", label: "Job seeker portfolio (chats in English)",
    card: { name: "Kabir", business_name: "Kabir Sethi", business_type: "frontend developer (React)", city: "Pune", country: "India", lang_key: "en", person_type: "individual",
      role: "final-year B.Tech student looking for a frontend job", audience: "recruiters and hiring managers", wants: "portfolio site", services: ["React apps", "UI from Figma", "performance fixes"] },
    copy: { lang: "en", family: "services", accent: "sky", icon: "💻", density: "minimal", cta: "Email me",
      headline: "Frontend developer who ships fast pages", sub: "React and TypeScript, from a Figma file to a page that loads in a second.",
      local_line: "Open to frontend roles from June 2027.", about: "I am a final-year B.Tech student in Pune who builds React interfaces. I like turning a design into clean, fast, accessible pages and I explain my choices in plain words.",
      services: [{ title: "React apps", line: "Dashboards and forms with React and TypeScript" }, { title: "Figma to code", line: "Pixel-true pages from a design file" }, { title: "Speed fixes", line: "Smaller bundles, faster first paint" }, { title: "Accessibility", line: "Keyboard and screen-reader friendly pages" }],
      why: ["Clean code with tests", "Clear notes on every choice", "Answers within a day"],
      steps: ["Email me the role", "We talk for 20 minutes", "I share code samples"],
      faq: [] },
  },
];

function startWorker() {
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
const toJpg = (png, jpg, w) => { ffmpeg(["-i", png, ...(w ? ["-vf", `scale=${w}:-2`] : []), "-q:v", "4", jpg]); try { rmSync(png); } catch {} };
// Screenshots show the page at rest: entrance animations jump to their end state.
const still = (html) => html.replace("</head>", "<style>*,*::before,*::after{animation-delay:0s!important;animation-duration:1ms!important;transition:none!important}</style></head>");

async function main() {
  const only = (arg("only") || "").split(",").filter(Boolean);
  const out = arg("out");
  if (!out) { console.error("--out <dir> is required (outside the repo, e.g. E:/tmp/pv-before)"); process.exit(2); }
  mkdirSync(out, { recursive: true });
  const list = CASES.filter((c) => !only.length || only.includes(c.id));
  const { work, close } = startWorker();
  const report = [];
  try {
    for (const c of list) {
      const t0 = Date.now();
      const page = previewPageHtml(c.card, c.copy);
      const htmlMs = Date.now() - t0;
      writeFileSync(join(out, `${c.id}.html`), page);
      // The exact bot job: album screens + video (sitara.mjs sendPreview), timed end to end.
      const t1 = Date.now();
      const r = await work("preview", { page_html: page, stage_html: previewStageHtml(c.card, c.copy, c.key), bezel_html: previewBezelHtml(), screen: SCREEN, out_dir: out, stem: c.id });
      const renderMs = Date.now() - t1;
      if (!r.ok) { console.log(c.id, "PREVIEW FAILED", r.error); report.push({ id: c.id, ok: false, error: r.error }); continue; }
      // The worker already writes <id>-s<n>.jpg at 780 px; a 540 px copy keeps the evidence light.
      r.slices.forEach((f, i) => toJpg(f, join(out, `${c.id}-album${i + 1}.jpg`), 540));
      if (r.page && existsSync(r.page)) rmSync(r.page);
      // Mobile + desktop full pages of the same HTML.
      await work("render", { html: still(page), out: join(out, `${c.id}-mobile.png`), width: 390, height: 844, dpr: 1, full: true });
      toJpg(join(out, `${c.id}-mobile.png`), join(out, `${c.id}-mobile.jpg`));
      // A full-page shot wider than 390 px means the page scrolls sideways on a phone.
      const probe = spawnSync("ffprobe", ["-v", "error", "-show_entries", "stream=width,height", "-of", "csv=p=0", join(out, `${c.id}-mobile.jpg`)], { encoding: "utf8" }).stdout.trim().split(",").map(Number);
      await work("render", { html: still(page), out: join(out, `${c.id}-desktop.png`), width: 1440, height: 900, dpr: 1, full: true });
      toJpg(join(out, `${c.id}-desktop.png`), join(out, `${c.id}-desktop.jpg`), 1440);
      const plan = previewPlan(c.card, c.copy);
      const kb = Math.round(Buffer.byteLength(page) / 1024);
      console.log(`${c.id.padEnd(10)} mobile ${probe[0]}x${probe[1]}${probe[0] > 390 ? " OVERFLOW" : ""} ${plan.density.padEnd(9)} ${plan.family.padEnd(9)} lang=${c.copy.lang} photos=${plan.photos.join(",") || "-"} html ${htmlMs} ms ${kb} KB · album+video ${(renderMs / 1000).toFixed(1)} s (video ${r.seconds} s)`);
      report.push({ id: c.id, label: c.label, ok: true, density: plan.density, family: plan.family, photos: plan.photos, html_ms: htmlMs, html_kb: kb, mobile_w: probe[0], mobile_h: probe[1], render_ms: renderMs, video_s: r.seconds, timings: r.timings });
    }
  } finally {
    await close();
  }
  // Leftover worker temp folders (frames) go; the evidence keeps the jpgs, the html and the mp4.
  for (const f of readdirSync(out)) { const p = join(out, f); if (statSync(p).isDirectory()) rmSync(p, { recursive: true, force: true }); }
  writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2));
  console.log("out", out);
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
