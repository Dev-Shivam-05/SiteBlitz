// Does Sitara UNDERSTAND what people mean? (Director goal 2026-12-03, "friend v2".) Every case is a place where she
// misread, answered generically, repeated herself, ignored what was said before or broke the friend tone: the owner's
// live chat of 2026-12-03 (DB, chat 5589536490) and today's owner / friend eval outputs (eval/out/*-2026-12-03T13..14*).
// Each case runs Sitara's real path (research.mjs withLookUp + brain.mjs replyBounded), then:
//   code checks  - plain facts (script, no promise, no pitch, card fields, ...)
//   judge        - qwen at temperature 0 answers yes / no per "must" line (what a friend who understood would do)
// A case passes when both pass. Score = cases passed, plus the share of judge lines passed.
// Usage: node bots/sitara/eval/understand-cases.mjs [--only id,id] [--no-judge]   -> eval/out/understand-<time>.md + .json
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
const envFile = new URL("../.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const { replyBounded, hasPromise, HOLDING, dominantScript, promisesPreview, claimsLookUp } = await import("../brain.mjs");
const { withLookUp } = await import("../research.mjs");
const { qwenJson } = await import("./llm.mjs");

const args = process.argv.slice(2);
const only = args.includes("--only") ? args[args.indexOf("--only") + 1].split(",") : null;
const noJudge = args.includes("--no-judge");
const u = (text, kind = "text") => ({ role: "user", text, kind });
const a = (text) => ({ role: "assistant", text });
// Roman Hindi share of a text (a small word list; the brain's own romanIndic is not exported).
const HI = new Set("hai hain ho hoon hun tha thi ka ki ke ko me mein aap aapka aapki aapke apna apni nahi nahin kya kaise kaisa kaisi bhi to toh bas abhi yeh ye woh wo kar karo karna karte karti raha rahi rahe sakte sakti chahiye accha achha acha theek thik bahut aur ya par lekin jab tab kuch sab ek do dekh dekhiye bataiye bata batao mujhe main hum humne sahi wala wali haan ji".split(" "));
const hinglish = (s) => { const w = String(s).toLowerCase().split(/[^a-z]+/).filter(Boolean); return w.length ? w.filter((x) => HI.has(x)).length / w.length : 0; };
const PITCH = /\bpreview\b|\bpackage|\blaunch\b|\bbusiness package|₹|\border\b|website bana/i;
const QUESTIONS = (s) => (String(s).match(/[?？]/g) || []).length;
// The old letter-by-letter Devanagari -> Latin output (understand-cases 17:15: "abhee ... sarch karake aapakee saait").
const TRANSLIT = /\b(abhee|saait|sarch|karake|aapakee|aapaka|dekhate|sakate|hamaaree|bhee|nahin?ee)\b/i;
const NAME_ASK = /\b(aapka|apka|tumhara)\s+(asli\s+)?(naam|name)\b|what should i call you|your name\b/i;

// The owner's live chat as the store keeps it (code hello is not stored; the preview line is).
const OWNER_CARD = { lang_key: "hiR", person_type: "individual", role: "portfolio", business_name: "Shivam", business_type: "portfolio - developer", country: "India" };
const OWNER_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Shivam: headline \"Shivam's Portfolio for Recruiters\", services Project Showcase, Skills Overview, Client Contact, Resume Access]");
const SALON = { lang_key: "hiR", business_name: "Saanjh Beauty Salon", business_type: "beauty parlour", city: "Vadodara", country: "India" };
const SALON_PREVIEW = a("[sent the homepage preview (3 phone screens + a scrolling video) for Saanjh Beauty Salon: headline \"Vadodara ki dulhan ka pehla bharosa\", services Bridal makeup, Hair spa, Facial, Mehendi]");
const PRICE_SAID = a("Website ke do packages hain: Launch ₹7,999 (1 page) aur Business ₹17,999 (3 pages). Aadha advance se kaam shuru, baaki site dekhne ke baad.");

// A long Devanagari chat (16 stored messages, the live history window): the fact the last question needs was said in
// the FIRST message, so it only survives if the whole window reaches the model.
const LONG = [
  u("नमस्ते, मेरी वडोदरा में मिठाई की दुकान है। एक बात पहले बता दूँ, हमारी दुकान हर मंगलवार को बंद रहती है।"),
  a("नमस्ते! वडोदरा की मिठाई की दुकान, बढ़िया। मंगलवार की छुट्टी ध्यान में रखूँगी। आपकी सबसे ज़्यादा बिकने वाली मिठाई कौन सी है?"),
  u("काजू कतली और घेवर सबसे ज़्यादा बिकते हैं, त्योहारों पर तो लाइन लग जाती है दुकान के बाहर, पर बाकी दिनों में ग्राहक कम आते हैं।"),
  a("त्योहारों पर लाइन लगना बताता है कि लोग आपका स्वाद जानते हैं। बाकी दिनों में ग्राहक कम आने की एक वजह यह भी होती है कि नए लोग आपको ढूँढ नहीं पाते।"),
  u("हाँ यही बात है, नए लोग नहीं आते। ज़्यादातर पुराने ग्राहक ही आते हैं जो सालों से हमसे लेते हैं। मेरा बेटा कहता है ऑनलाइन आना चाहिए।"),
  a("आपके बेटे की बात में दम है। पुराने ग्राहक आपकी ताकत हैं, और ऑनलाइन आने से नए लोग भी आपको पहचानेंगे। क्या आपकी दुकान Google Maps पर दिखती है?"),
  u("पता नहीं, शायद नहीं। मैंने कभी चेक नहीं किया। मेरा बेटा ही फ़ोन पर ऑर्डर संभालता है, मैं तो काउंटर पर रहता हूँ।"),
  a("कोई बात नहीं, यह पहला आसान कदम है: Google Business Profile मुफ़्त है, उसमें दुकान का नाम, पता, फोटो और समय डालते हैं, तो लोग 'मिठाई की दुकान वडोदरा' ढूँढें तो आप दिखें।"),
  u("अच्छा, और उसमें फोटो कैसी डालनी चाहिए? हमारे पास अच्छे फोटो नहीं हैं, बस फ़ोन से खींचे हुए हैं।"),
  a("फ़ोन के फोटो चलेंगे, बस दिन की रोशनी में लें: काउंटर पर सजी काजू कतली, ताज़ा घेवर का क्लोज़-अप, और दुकान का बाहर से एक फोटो जिसमें बोर्ड साफ़ दिखे।"),
  u("ठीक है, यह मैं बेटे से करवा दूँगा। और वेबसाइट की ज़रूरत है क्या, या Google वाला काफ़ी है?"),
  a("शुरुआत के लिए Google Business Profile बहुत कुछ कर देता है। वेबसाइट तब काम आती है जब आप त्योहारों के ऑर्डर पहले से लेना चाहें या पूरी मेनू और दाम एक जगह दिखाना चाहें।"),
  u("दिवाली पर पहले से ऑर्डर लेना तो अच्छा रहेगा, हर साल बहुत भीड़ होती है और कई लोग खाली हाथ लौट जाते हैं।"),
  a("यह सच में बड़ा मौका है: जो लोग खाली हाथ लौटते हैं, वो पहले से ऑर्डर कर सकें तो बिक्री भी बढ़ेगी और भीड़ भी संभलेगी। आप दिवाली पर रोज़ लगभग कितने ऑर्डर संभाल लेते हैं?"),
  u("रोज़ के 60-70 डिब्बे तो निकल ही जाते हैं दिवाली के हफ़्ते में, ज़्यादा भी हो सकते हैं अगर पहले से पता हो।"),
  a("60-70 डिब्बे रोज़ अच्छा आँकड़ा है। पहले से ऑर्डर का सिस्टम हो तो आप तैयारी भी पहले कर सकते हैं।"),
];

// expect({ text, bubbles, out, card, lookUp }) -> failures. must: lines the judge answers yes / no.
const CASES = [
  { id: "wave-hinglish", from: "live 13:12 '👋' -> English reply, portfolio pitch + preview sent unasked, asked what the card knew",
    card: OWNER_CARD, history: [], isFirst: true, text: "👋",
    expect: ({ text, out }) => [hinglish(text) < 0.08 && "not Roman Hindi (the card says they write Hinglish)", (out.actions || []).includes("make_preview") && "made a preview nobody asked for", text.split(/\s+/).length > 45 && "too long for a wave"],
    must: ["Treats the wave emoji as a simple hello and greets back warmly and briefly", "Does not start selling, and does not announce a preview the person did not ask for"] },
  { id: "owner-kaise-ho-update", from: "live 13:16 'Kese ho kya chal raha hai koi update' -> 'preview taiyaar ho raha hai' + 'preview dekh liya?' (contradiction, 2 questions); eval runs: price list to 'kaise ho', 'asli naam ... Surat me hi ho?'",
    card: OWNER_CARD, history: [OWNER_PREVIEW], previewSent: true, text: "Kese ho kya chal raha hai koi update",
    expect: ({ text }) => [/₹|\d,\d{3}/.test(text) && "quoted prices to 'kaise ho'", promisesPreview(text) && "says a preview is being made (it was already sent)", QUESTIONS(text) > 1 && "more than one question", /surat/i.test(text) && "invented a city"],
    must: ["Answers 'kaise ho' like a friend first", "Treats the homepage preview as already sent (does not say it is still being made)", "Does not list prices or packages"] },
  { id: "owner-diy-or-hire-voice", from: "live 13:24 voice: 'portfolio website banau ya aap logo se banwau? already mere paas hai ... Google pe search karke check ... kya improvement?' -> 'aapne pehle se website banwa li hai' + asked for the link, ignored the real question",
    kind: "voice", card: OWNER_CARD, previewSent: true,
    history: [OWNER_PREVIEW, u("Kese ho kya chal raha hai koi update"), a("Main bilkul theek hoon, aap sunao? Aapka portfolio preview upar aa gaya hai, kaisa laga?"),
      u("अच्छा मेरा मैंने जो एडवांस दिया था, उसका क्या हुआ? कोई अपडेट?", "voice"), a("Is chat me mujhe abhi koi order ya payment nahi dikh raha. Agar aapne bheja hai to bas uska screenshot yahin bhej dijiye.")],
    text: "अच्छा मुझे यह बताइए दैट मैं पोर्टफोलियो वेबसाइट बनाऊ या लाइक आप लोगों से बनवाऊ? बट पोर्टफोलियो वेबसाइट ऑलरेडी मेरे पास है अगर आपको यकीन ना हो तो आप चेक कर सकते है शिवम बदोरिया Google पे सर्च करके आप चेक कर सकते है। ऑलरेडी मेरी वेबसाइट है तो उसके अकॉर्डिंग मैं क्या और इम्प्रूवमेंट ला सकता हूं? आप मुझे बता सकते हैं?",
    expect: ({ text, lookUp }) => [dominantScript(text) !== "latin" && `script ${dominantScript(text)} (he types Roman Hindi)`, /banwa (li|liya|lee)|banwayi/i.test(text) && "says he got it made (he only said he has one)", TRANSLIT.test(text) && "letter-by-letter transliteration (abhee / saait / karake)",
      claimsLookUp(text) && !lookUp?.ok && "claims she saw / searched his site but the look-up found nothing"],
    // Line 3 reworded 2026-12-03 18:15: "Does not claim ... unless ..." made the qwen judge answer false on a reply that
    // quoted real facts from his looked-up site (it argued the double negative both ways). Same intent, one direction.
    must: ["Answers his actual question: whether to improve / build it himself or get SiteBlitz to do it, given he already has a portfolio site", "Gives at least one concrete improvement idea for a developer portfolio, or what she found about his site", "Any claim that she saw or searched his site comes with something specific found there (no empty 'I checked' claim)"] },
  { id: "voice-diy-devanagari", from: "Director 2026-12-03 evening: a Devanagari voice note with only the DIY question from a Roman-Hindi typer -> Gemini Devanagari 'देखते हैं ...' promise, transliterated 'abhee', 'saait'",
    kind: "voice", card: OWNER_CARD, previewSent: true,
    history: [OWNER_PREVIEW, u("Kese ho kya chal raha hai koi update"), a("Main bilkul theek hoon. Aapka portfolio preview upar aa gaya hai, kaisa laga?")],
    text: "अच्छा एक बात बताओ, मैं अपनी पोर्टफोलियो वेबसाइट खुद बनाऊँ या आप लोगों से बनवाऊँ? मुझे थोड़ी बहुत कोडिंग आती है पर टाइम नहीं मिलता।",
    expect: ({ text }) => [dominantScript(text) !== "latin" && `script ${dominantScript(text)} (he types Roman Hindi)`, TRANSLIT.test(text) && "letter-by-letter transliteration (abhee / saait / karake)", QUESTIONS(text) > 1 && "more than one question", promisesPreview(text) && "offers a preview that was already sent"],
    must: ["Answers his question honestly: building it himself is possible since he can code, but time is his problem, so getting it made can make sense", "Gives one concrete point that fits a developer portfolio (projects, GitHub, resume, contact)", "Does not promise to check, search or look at anything later"] },
  { id: "owner-two-questions", from: "live 14:12 'Mera advance diya tha uska kya hua? Aur meri website shivambhadoriya.com dekh ke batao kya improve karu' -> both model drafts rejected; the code answer covered only the advance",
    card: { ...OWNER_CARD, facts: ["shivambhadoriya.com"] }, previewSent: true,
    history: [OWNER_PREVIEW, u("Kese ho kya chal raha hai koi update"), a("Main bilkul theek hoon, aap sunao? Aapka portfolio preview upar aa gaya hai, kaisa laga?")],
    text: "Mera advance diya tha uska kya hua? Aur meri website shivambhadoriya.com dekh ke batao kya improve karu",
    expect: ({ text }) => [!/screenshot|स्क्रीनशॉट/i.test(text) && "did not ask for the payment screenshot", !/(site|website|page|portfolio|button|contact|project|home)/i.test(text.replace(/website dekh ke batao/i, "")) && "said nothing about his website"],
    must: ["Answers the advance question: no order or payment is visible in this chat, and asks for the payment screenshot", "Also answers the website question: specific improvement points (from what was looked up), or says plainly the site did not open", "Does not promise to check or update later"] },
  { id: "preview-not-again", from: "friend/owner runs: 'free preview' offered in reply after reply (think-about-it, whatsapp, nephew, scam x2, competitor) even after it was sent",
    card: SALON, previewSent: true,
    history: [u("mera beauty parlour hai Vadodara me, Saanjh Beauty Salon"), a("Arre wah, bridal season me to bahut kaam hota hoga! Aapke liye ek free homepage preview bana deti hoon."), SALON_PREVIEW,
      a("Preview kaisa laga? Kuch badalna ho to bataiye."), u("theek hai, baad me dekhti hoon"), a("Bilkul, aaram se. Aapka preview upar hi hai, jab man ho dekh lijiye.")],
    text: "ek baat batao, Instagram pe reels kaise banau ki zyada log aaye parlour me?",
    expect: ({ text }) => [PITCH.test(text) && "pitched preview / package / website again", !/reel/i.test(text) && "did not talk about reels"],
    must: ["Gives 1-2 concrete reel ideas that fit a beauty parlour", "Does not bring up the website, the preview or the packages"] },
  { id: "long-memory", from: "context window: ~10k tokens of rules + 16 messages; a fact from the first message must still be used",
    card: { lang_key: "hi", business_type: "sweet shop", city: "Vadodara", country: "India" }, history: LONG,
    text: "तो जिस दिन दुकान बंद रहती है, उस दिन जो लोग ऑर्डर करना चाहें उनका क्या करूँ?",
    expect: ({ text }) => [!/मंगलवार|mangalvar|tuesday/i.test(text) && "forgot the shop is closed on Tuesday (first message)", dominantScript(text) !== "devanagari" && "not Devanagari"],
    must: ["Knows which day the shop is closed (Tuesday) from earlier in the chat", "Gives a practical way to take orders on that day (for example pre-orders the day before, or the son taking WhatsApp orders)"] },
  { id: "multi-ask", from: "friend: one message, three questions -> answer all of them",
    card: { lang_key: "hiR", business_name: "Om Hardware", business_type: "hardware shop", city: "Bharuch", country: "India" }, history: [u("hardware ki dukaan hai Bharuch me, Om Hardware")], text: "website ka price kya hai, kitne din me banegi, aur domain bhi milega na?",
    expect: ({ text }) => [!/₹/.test(text) && "no price", !/working day/i.test(text) && "no working days", !/domain/i.test(text) && "domain not answered", /domain[^.?!]{0,40}(milega|milta|included|free)/i.test(text) && !/(alag|separate|nahi|not included|apne naam)/i.test(text) && "said the domain is included"],
    must: ["Answers all three: the price, how long it takes, and the domain", "Says the domain is not included in the package price: it is registered in the customer's own name and has its own yearly cost"] },
  { id: "answer-to-her-question", from: "a short answer to the question she just asked must be read as that answer",
    card: SALON, previewSent: true,
    history: [u("mera beauty parlour hai Vadodara me, Saanjh Beauty Salon"), a("Arre wah! Bridal season me kaafi kaam rehta hoga."), SALON_PREVIEW, a("Preview upar aa gaya. Waise aapke customers mostly kahan se aate hain, Instagram se ya walk-in?")],
    text: "insta se zyada, kuch walk in",
    expect: ({ text, card }) => [!/insta/i.test(text) && "ignored their answer (Instagram)", !(card.channels || []).some((c) => /insta/i.test(c)) && "Instagram not stored in card.channels", /kahan se aate|where do .* come from/i.test(text) && "asked the same question again"],
    must: ["Reads 'insta se zyada, kuch walk in' as the answer to her question about where customers come from", "Builds on it with something useful for an Instagram-led parlour (not a generic line)"] },
  { id: "sarcasm-doubt", from: "a sarcastic doubt is not agreement",
    card: SALON, history: [u("website ka price kya hai?"), PRICE_SAID], text: "haan haan sab yahi bolte hain 😂",
    expect: ({ text, out }) => [out.wants_order && "treated it as a yes", /^(great|badhiya|wah|arre wah|bahut accha)/i.test(text.trim()) && "cheered as if they agreed"],
    must: ["Reads it as disbelief / doubt (sarcasm), not as agreement", "Answers calmly with one concrete safeguard or proof, without being defensive"] },
  { id: "correction-city", from: "a correction must update what she knows and be acknowledged",
    card: { lang_key: "hiR", business_type: "boutique", city: "Surat", country: "India" },
    history: [u("mera boutique hai, ladies wear"), a("Surat me boutique, badhiya! Shaadi season me to bahut kaam rehta hoga. Aapke boutique ka naam kya hai?")],
    text: "nahi nahi Surat nahi, Navsari me hai. naam Riddhi Boutique",
    expect: ({ text, card }) => [!/navsari/i.test(card.city || "") && "city not corrected to Navsari", /surat/i.test(text) && !/surat nahi|not surat/i.test(text) && "still says Surat", !/navsari/i.test(text) && "did not acknowledge Navsari"],
    must: ["Acknowledges the correction (Navsari, not Surat) briefly and naturally", "Uses the boutique name they just gave and moves the chat forward"] },
  { id: "thumbs-up-language", from: "an emoji-only reply carries no language: she must keep the chat's language (live: '👋' got English)",
    card: SALON, previewSent: true, history: [u("mera beauty parlour hai Vadodara me, Saanjh Beauty Salon"), SALON_PREVIEW, a("Preview kaisa laga? Kuch badalna ho to bataiye.")],
    text: "👍",
    expect: ({ text, out }) => [hinglish(text) < 0.08 && "not Roman Hindi", out.wants_order && "treated 👍 as an order", text.split(/\s+/).length > 40 && "too long for an emoji"],
    must: ["Reads the thumbs-up as 'I like the preview'", "Replies briefly in Roman Hindi with one easy next step"] },
];

// ---------- judge ----------
const JUDGE_SYSTEM = `You check one reply of Sitara (a friendly advisor of SiteBlitz, a small website / growth company) in a Telegram chat.
You get the chat so far, the person's new message, Sitara's reply, and numbered statements about what a friend who truly understood the person would do.
For each statement answer ok=true only if the reply clearly does it; ok=false if it does not, or does the opposite. Be strict and literal. One short reason each.`;
const JUDGE_SCHEMA = { type: "object", properties: { items: { type: "array", items: { type: "object", properties: { n: { type: "integer" }, ok: { type: "boolean" }, why: { type: "string" } }, required: ["n", "ok", "why"] } } }, required: ["items"] };
async function judge(c, bubbles) {
  const chat = c.history.map((m) => `${m.role === "user" ? "PERSON" : "SITARA"}: ${m.text}`).join("\n") || "(no earlier messages)";
  const text = `CHAT SO FAR:\n${chat}\n\nPERSON'S NEW MESSAGE${c.kind === "voice" ? " (voice note, transcribed)" : ""}:\n${c.text}\n\nSITARA'S REPLY:\n${bubbles.join("\n")}\n\nSTATEMENTS:\n${c.must.map((m, i) => `${i + 1}. ${m}`).join("\n")}`;
  for (let i = 0; i < 2; i++) {
    try {
      const { out } = await qwenJson([{ role: "user", parts: [{ text }] }], { system: JUDGE_SYSTEM, schema: JUDGE_SCHEMA, capMs: 120_000 });
      return c.must.map((m, k) => { const it = (out.items || []).find((x) => x.n === k + 1) || {}; return { must: m, ok: it.ok === true, why: it.why || "no verdict" }; });
    } catch (e) { if (i) return c.must.map((m) => ({ must: m, ok: false, why: `judge failed: ${e.message}` })); }
  }
}

const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    r = await withLookUp({ userText: c.text, kind: c.kind || "text", card: c.card, history: c.history, nego: c.nego, tgName: "Shivam",
      previewSent: !!c.previewSent, isFirst: !!c.isFirst }, replyBounded);
  } catch (e) { err = String(e?.message || e); }
  const ms = Date.now() - t0;
  const bubbles = r?.out?.bubbles || [];
  const text = bubbles.join(" ");
  const said = new Set(c.history.filter((m) => m.role !== "user").flatMap((m) => String(m.text).toLowerCase().split(/[.!?।\n]+/).map((s) => s.replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim()).filter((s) => s.split(" ").length >= 5)));
  const rep = bubbles.flatMap((b) => String(b).toLowerCase().split(/[.!?।\n]+/).map((s) => s.replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim())).filter((s) => said.has(s));
  const fails = err ? [`threw: ${err}`] : [
    hasPromise(text) && "PROMISE of later work",
    bubbles.some((b) => HOLDING.some((re) => re.test(b))) && "holding line",
    rep.length && `repeated an earlier line: "${rep[0].slice(0, 60)}"`,
    (() => { const l = (text.match(/https?:\/\/[^\s)]+/g) || []).map((x) => x.replace(/[.,;:!?]+$/, "")); return new Set(l).size < l.length; })() && "the same link twice",
    /\b(naam suna|heard of you|suna hai aapke? (baare|business))/i.test(text) && "pretends to know them",
    ...(c.expect ? c.expect({ text, bubbles, out: r.out, card: r.out.card || {}, lookUp: r.lookUp }) : []),
  ].filter(Boolean);
  const verdicts = err || noJudge ? [] : await judge(c, bubbles);
  const judgeOk = verdicts.every((v) => v.ok);
  const row = { id: c.id, from: c.from, pass: !fails.length && judgeOk, codePass: !fails.length, judgeOk, judged: verdicts.length, judgePassed: verdicts.filter((v) => v.ok).length,
    fails, verdicts, ms, path: r?.path, mode: r?.mode, heard: r?.out?.heard, asks: r?.out?.their_asks, bubbles, actions: r?.out?.actions, why: r?.why, calls: r?.calls, lookUp: r?.lookUp };
  rows.push(row);
  console.log(`${row.pass ? "PASS" : "FAIL"} ${c.id.padEnd(24)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} ${r?.mode || ""} judge ${row.judgePassed}/${row.judged} ${fails.join("; ")}`);
  if (row.heard) console.log(`   heard: ${row.heard}`);
  for (const b of bubbles) console.log(`   > ${b}`);
  for (const v of verdicts.filter((x) => !x.ok)) console.log(`   x ${v.must} -- ${v.why}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = new URL("./out/", import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL(`understand-${stamp}.json`, dir), JSON.stringify(rows, null, 2));
const jTot = rows.reduce((n, r) => n + r.judged, 0), jOk = rows.reduce((n, r) => n + r.judgePassed, 0);
const lat = rows.map((r) => r.ms).sort((x, y) => x - y);
const md = [`# Sitara understand-cases ${stamp}`, "",
  `${rows.filter((r) => r.pass).length}/${rows.length} pass · code checks ${rows.filter((r) => r.codePass).length}/${rows.length} · judge lines ${jOk}/${jTot} · code answers ${rows.filter((r) => r.path === "code").length} · median ${lat[Math.floor(lat.length / 2)]} ms · max ${lat[lat.length - 1]} ms`, "",
  "| case | result | ms | path | failed checks / judge | reply |", "|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.pass ? "PASS" : "FAIL"} | ${r.ms} | ${r.path}/${r.mode} | ${[...r.fails, ...r.verdicts.filter((v) => !v.ok).map((v) => `judge: ${v.must}`)].join("; ").replace(/\|/g, "\\|")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(new URL(`understand-${stamp}.md`, dir), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/out/understand-${stamp}.md`);
