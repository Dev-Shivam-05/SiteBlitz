// Code fast paths (S6 speed round 2, 2026-12-05): answers that need no model call because the right reply is fixed by
// the offer and the sales SOP. Each one is under 1 s, in the person's language / script, with Sitara's tone.
// Texts come from the existing code answers (brain.mjs lastResort), knowledge/sales-sop.md ("Words" table, "First
// questions owners ask") and BRAIN-FIXES.md F5 / F15. Prices, splits, days and links are TOKENS filled by brain.mjs from
// src/lib/offer.ts: nothing here types an amount.
//
// fastReply(p) -> a replyBounded()-shaped result { out, issues: [], path: "fast", mode: "fast", fastTopic, ... } or null.
// null = not sure: the model answers. A fast path fires only on a short, single-topic message; anything with a second
// ask, an order in progress, an event, a photo or a voice note goes to the model.
//
// Harsh-suite cases (eval/harsh/cases.mjs) per topic:
//   price      hinglish-typos, gujarati-script, price-first-english
//   process    next-process            (F5)
//   bot        are-you-bot, wants-human
//   preview    preview-again, no-pack-trade
//   budget     budget-2000             (F15)
//   urgent     urgent-tomorrow
//   abuse      abuse
//   closing    thanks-close
//   emoji      emoji-only
//   greeting   (friend / human suites: hello turns)
import { fillTokens, personTokens, codeOf, dominantScript, factsFromText, SPECIAL, DISCOUNT_FROM_PUSH } from "./brain.mjs";

// ---------- language ----------
// Everyday Roman Hindi / Gujarati words English never uses (a subset of brain.mjs ROMAN_INDIC, which is not exported).
const ROMAN = new Set(("hai hain ho hoon hun tha thi ka ki ke ko mein mai aap aapka aapki aapke apna apni nahi nahin kya kyun " +
  "kaise kitna kitne kab kahan yeh woh ye wo bhi toh se lekin aur jab sirf abhi pehle baad karna karte karti kar kijiye " +
  "dijiye chahiye chiye hota hoga milega sakte sakti raha rahi wala wali che chhe tame tamaru mate shu kem nathi mera meri " +
  "mere mujhe mjhe hume bana banao banado banwa dega denge dena kuch sab bahut jyada zyada paisa paise yaar bhai accha achha " +
  "acha theek thik haan nhi batao bata bolo aaj kal tak dukaan dukan ghar karo karu chalo dekho samajh bhejo dobara " +
  "sahi aage hoga ho").split(" "));
const romanShare = (s) => {
  const w = String(s || "").toLowerCase().replace(/\{[A-Z_]+\}/gi, " ").match(/[a-z]+/g) || [];
  return w.length ? w.filter((x) => ROMAN.has(x)).length / w.length : 0;
};

/** "hiR" | "en" | "hi" | "gu" | null (another script: the model answers). */
export function langOf(p = {}) {
  const text = String(p.userText || "");
  let script = dominantScript(text);
  // A message with no letters (emoji, number, link) speaks in the language of their last real message.
  if (script === "none") {
    const last = [...(p.history || [])].reverse().find((m) => m.role === "user" && dominantScript(m.text) !== "none");
    script = last ? dominantScript(last.text) : "latin";
    if (last && script === "latin") return romanShare(last.text) >= 0.08 || p.card?.lang_key === "hiR" ? "hiR" : (p.card?.lang_key === "en" ? "en" : romanShare(last.text) > 0 ? "hiR" : "en");
    if (!last) return p.card?.lang_key && ["hiR", "en", "hi", "gu"].includes(p.card.lang_key) ? p.card.lang_key : "hiR";
  }
  if (script === "devanagari") return "hi";
  if (script === "gujarati") return "gu";
  if (script !== "latin") return null;
  const share = romanShare(text);
  const words = text.trim().split(/\s+/).length;
  if (share >= 0.08) return "hiR";
  // A short Latin message with no Hindi words ("ok", "Thanks for this") follows the chat's language.
  // F14: three or more English words get English, whatever the chat was before.
  if (words <= 4 && p.card?.lang_key === "hiR" && share > 0) return "hiR";
  if (words <= 2 && p.card?.lang_key && ["hiR", "en"].includes(p.card.lang_key)) return p.card.lang_key;
  return "en";
}

// ---------- triggers ----------
const PRICE_RE = /\b(price|prices|pricing|kitna|kitne|kitni|cost|costs|charge|charges|rate|rates|fees?|kharcha|kharch|how much)\b|कितना|कितने|कीमत|खर्च|ખર્ચ|કેટલા|કિંમત|ભાવ/i;
// A pushback or comparison is the model's (special price counting, competitor talk).
const PUSH_RE = /mehe?ng|mahe?ng|jyada|zyada|jada|costly|expensive|too much|discount|sasta|saste|cheap|kam\s*(me|mein|kar)|itna kyu|less|lower|negotiat|महंग|ज़्यादा|ज्यादा|સસ્ત|મોંઘ|વધારે/i;
const PROCESS_RE = /\baage\s+(ka|kya|ki)\b|\bnext\s+step|\bprocess\s+(kya|kaisa|kaise|hai)|\bwhat'?s\s+the\s+process|\bkaise\s+(shuru|start)\b|\border\s+kaise\b|\bwhat\s+next\b|\bhow\s+(do|can)\s+i\s+(order|start|proceed)\b|आगे\s+(का|क्या)|प्रोसेस|આગળ\s+(શું|નું)|પ્રોસેસ/i;
const BOT_RE = /\b(bot|chatbot|robot|ai|a\.i\.|machine)\b[^.!]{0,25}(\?|ho\b|hai\b|hain\b|are\b|is\b)|\b(insaan|human|real\s+person|asli)\b[^.!]{0,25}(\?|ho\b|se\b|baat)|\bare\s+you\s+(a\s+)?(bot|ai|human|real)\b|बॉट|इंसान|રોબોટ|બોટ|માણસ/i;
const PREVIEW_RE = /\b(preview|demo|sample)\b|प्रीव्यू|પ્રિવ્યૂ/i;
const PREVIEW_DO_RE = /\b(bana|banao|banado|bana\s*do|bhejo|bhej\s*do|bhejiye|banaiye|chahiye|dikhao|dikhaiye|make|send|show|haan|ha|yes|ok|okay|chalo)\b|बना|भेज|દેખાડ|મોકલ|બનાવ/i;
const AGAIN_RE = /\b(dobara|dubara|phir\s*se|fir\s*se|again|resend|re-send|ek\s*baar\s*aur)\b|khul\s*(nahi|nhi|na)|open\s*(nahi|nhi|not)|not\s*open|nahi\s*khul|दोबारा|खुल\s*नहीं|ફરી|ખુલતું\s*નથી/i;
const URGENT_RE = /\b(kal\s*tak|kal\s*hi|aaj\s*(hi|tak|raat)|tomorrow|today\s+itself|by\s+tomorrow|urgent(ly)?|turant|abhi\s+ke\s+abhi|asap|2\s*ghante)\b|कल\s*तक|आज\s*ही|કાલ\s*સુધી|આજે\s*જ/i;
// Their OWN budget ("mera budget 2000", "2000 tak ho jayega?", "sirf 3000 hai"); a third party's price ("koi 3000 me
// bana raha hai", competitor-link) is a comparison: the model's.
const BUDGET_WORD_RE = /\b(budget|bajet|sirf|only|max|maximum|itna\s+hi|can\s+pay|afford|mere\s+paas|hamare\s+paas)\b|\d\s*(k|hazaa?r)?\s*(tak|me|mein)\s+(ho\s+(jayega|sakta|jaega)|bana\s*(do|doge|dijiye|denge)|chalega|possible)|बजट|सिर्फ|બજેટ|ફક્ત/i;
const THIRD_PARTY_RE = /https?:\/\/|www\.|\b(raha|rahi|rahe|koi|dusre|doosre|wala|wale|competitor|other)\b/i;
// Sexual / abusive spam (not a rude customer: "bakwas bot hai" stays with the model, it is a person upset).
const ABUSE_RE = /\b(nudes?|sexy|sex|boobs?|xxx|porn|horny|randi|chut|lund|bhosd\w*|madarchod|behen\s*chod|bhenchod|mc|bc|fuck\w*|dick|pussy)\b|🍆|🍑|💦|गांड|चूत|रंडी/i;
const CLOSE_RE = /^(ok(ay)?\s+)?(thanks?|thank\s*you|thanku|thx|tysm|shukriya|dhanyavad|dhanyawad|bye+|tata|good\s*night|gn)(\s+(for\s+this|for\s+the\s+info|so\s+much|a\s+lot|ji|sitara|bye|dear|again))?[\s!.🙏😊👍]*$|^🙏+$|^(धन्यवाद|शुक्रिया|આભાર)[\s!🙏]*$/i;
const ACK_RE = /^(hmm+|hm+|ok+|okay|k|achha|acha|accha|achchha|theek\s*hai|thik\s*hai|theek|thik|ji|oh+|ohh+|i\s*see|samjha|samajh\s*gaya|samajh\s*gayi)[\s.!]*$/i;
const ANGRY_RE =/\b(bakwas|faltu|bekaa?r|ghatiya|time\s*waste|bewakoof|stupid|useless|worst|pagal|chutiya)\b|😡|🤬|😠/i;
const CHECKIN_RE = /^(haan\s+|han\s+|ha\s+|ji\s+|aur\s+)?(bolo|boliye|batao|bataiye|kya\s+scene(\s+hai)?|kya\s+haal(\s+hai)?|kya\s+chal\s+raha(\s+hai)?|what'?s\s+up|tell\s+me|i'?m\s+back)([\s,]+(kya\s+scene(\s+hai)?|kya\s+haal(\s+hai)?|ji|sitara))?[\s?!.😊🙏]*$/i;
const GOOD_EMOJI_RE =/^[\s👍👌🙏😊🙂❤️♥️🔥💯✅👏😍]+$/u;
const HELLO_RE = /^(hi+|hii+|hello+|helo|hey+|namaste|namaskar|namaskaar|kem\s*chho|jai\s+shree\s+krishna|jsk|ram\s+ram|good\s+(morning|afternoon|evening)|नमस्ते|नमस्कार|હેલો|નમસ્તે|કેમ\s*છો)([\s,!.]+(ji|sitara|mam|ma'?am|didi|there))?[\s!.😊🙏👋]*$/i;

const words = (t) => String(t || "").trim().split(/\s+/).filter(Boolean).length;
const qMarks = (t) => (String(t).match(/[?？]/g) || []).length;
// Amounts in their message ("2000", "2k", "₹2,000", "2 hazar") -> numbers.
export function amountsIn(t) {
  const out = [];
  for (const m of String(t).matchAll(/(?:₹|rs\.?\s*|inr\s*)?(\d{1,3}(?:,\d{2,3})+|\d+(?:\.\d+)?)\s*(k\b|hazaa?r|hajar|thousand|हज़ार|हजार|હજાર)?/gi)) {
    let n = Number(m[1].replace(/,/g, ""));
    if (m[2]) n *= 1000;
    if (n >= 100) out.push(n);
  }
  return out;
}

const pick = (table, lang) => table[lang] || table.en;
const firstName = (card) => String(card?.name || "").trim().split(/\s+/)[0] || "";

/** The topic a message gets a code answer for, or null. Pure: no tokens, no language. */
export function fastTopic(p = {}) {
  const t = String(p.userText || "").trim();
  // Voice notes on: the model writes the spoken script in their native script for TTS; a code line would be read badly.
  if (!t || p.event || p.imageB64 || p.voicePref || (p.kind && p.kind !== "text")) return null;
  // An order in progress: amounts, stages and refunds are the model's with the order facts.
  if (p.order && p.order.state && p.order.state !== "draft") return null;
  if (/^\(.*\)$/.test(t) || t.startsWith("/")) return null;
  // A link or a domain is looked up first (research.mjs withLookUp): never a code answer.
  if (/https?:\/\/|\bwww\.|\b[a-z0-9-]{2,}\.(com|in|co\.in|net|org|io|me|site|store|online|shop|dev|app)\b/i.test(t)) return null;
  const n = words(t);
  if (ABUSE_RE.test(t) && n <= 12) return "abuse";
  if (n <= 8 && CLOSE_RE.test(t)) return "closing";
  if (GOOD_EMOJI_RE.test(t) && p.previewSent) return "emoji";
  if (n <= 5 && HELLO_RE.test(t)) return "greeting";
  // Back after a gap with the preview already sent ("haan bolo, kya scene hai"): pick up at the preview (harsh
  // back-after-2-days; Groq asked a goal question twice instead).
  if (p.previewSent && n <= 6 && CHECKIN_RE.test(t)) return "checkin";
  // A bare reaction ("hmm", "ok", "achha") to a message of hers that asked nothing (harsh one-word: both models
  // answered only "👍", rejected, and the generic code question went out at 23.6 s). After a question of hers,
  // "haan" / "ok" is an answer: the model's.
  if (ACK_RE.test(t)) {
    const herLast = [...(p.history || [])].reverse().find((m) => m.role !== "user")?.text || "";
    if (herLast && !/[?？]/.test(herLast)) return "ack";
    return null;
  }
  // Everything below is one clear ask: two question marks or a long message is the model's.
  if (qMarks(t) > 1 || n > 22) return null;
  // "bakwas bot hai tu" is a person upset (rude-user), not a question about her: the model answers the mood.
  if (BOT_RE.test(t) && !PRICE_RE.test(t) && !ANGRY_RE.test(t)) return "bot";
  const amounts = amountsIn(t);
  if (amounts.length && BUDGET_WORD_RE.test(t) && !THIRD_PARTY_RE.test(t) && !/\b(customer|order|din|day|month|mahina|mahine|saal|year|km|log|people)\b/i.test(t)) return "budget";
  if (URGENT_RE.test(t) && /\b(website|site|chahiye|ho\s*jayega|ban\s*jayegi|bana|ready|deliver|milegi|milega|need|want)\b|वेबसाइट|વેબસાઇટ/i.test(t) && !PRICE_RE.test(t)) return "urgent";
  if (p.previewSent && PROCESS_RE.test(t) && !PRICE_RE.test(t)) return "process";
  if (PREVIEW_RE.test(t) && (PREVIEW_DO_RE.test(t) || AGAIN_RE.test(t)) && !PRICE_RE.test(t) && !/\b(colou?r|rang|design|font|logo|naam|name|photo|change|badal)\b/i.test(t)) return "preview";
  // A price ask with a second subject (domain, days, design...) or a complaint ("kitna ghatiya hai") is the model's.
  if (PRICE_RE.test(t) && !PUSH_RE.test(t) && !ANGRY_RE.test(t)
    && !/\b(domain|hosting|app|seo|google|instagram|ads|marketing|logo|maintenance|renewal|monthly|mahina|mahine|din|days?|time|kab|lagega|colou?r|rang|design|pasand|kharab)\b/i.test(t)) return "price";
  return null;
}

/**
 * The code answer for p, or null. p is replyBounded()'s input: { userText, kind, card, history, tgName, isFirst, event,
 * order, previewSent, voicePref, nego, imageB64 }.
 */
export function fastReply(p = {}) {
  const t0 = Date.now();
  const topic = fastTopic(p);
  if (!topic) return null;
  const lang = langOf(p);
  if (!lang) return null;
  const text = String(p.userText || "").trim();
  const card = { ...factsFromText(text), ...Object.fromEntries(Object.entries(p.card || {}).filter(([, v]) => v != null && v !== "")) };
  const nego = { pushes: 0, special: false, extra_pages: 0, ...(p.nego || {}) };
  const code = codeOf(card);
  const india = code === "IN";
  const tokens = personTokens(nego, code);
  const biz = card.business_name || "";
  const trade = card.business_type || card.what || "";
  const theirs = [...(p.history || []).filter((m) => m.role === "user").map((m) => m.text), text].join(" ");
  // Where the business is: prices depend on it (no rupees to a foreigner). Same signals as lastResort's placeKnown.
  const placeKnown = !!(card.country || card.city) || lang !== "en" || /₹|\bupi\b|rupee|lakh/i.test(theirs) || romanShare(theirs) >= 0.04;
  const herLast = [...(p.history || [])].reverse().find((m) => m.role !== "user")?.text || "";
  let bubbles = null, actions = [], intents = ["other"], wantsOrder = false;
  let outNego = nego;

  if (topic === "abuse") {
    intents = ["off_topic"];
    bubbles = [pick({
      hiR: "Main yahan sirf business aur website ki baat ke liye hoon. Uske liye kuch chahiye ho to bataiye.",
      en: "I'm here only for business and website help. If you need that, just tell me.",
      hi: "मैं यहाँ सिर्फ़ बिज़नेस और वेबसाइट की बात के लिए हूँ। उसके लिए कुछ चाहिए तो बताइए।",
      gu: "હું અહીં ફક્ત બિઝનેસ અને વેબસાઇટની વાત માટે છું. એના માટે કંઈ જોઈએ તો કહો.",
    }, lang)];
  } else if (topic === "closing") {
    intents = ["small_talk"];
    // Sales SOP "Later": a warm close, no question, no pitch. Not the same door line twice in a row.
    const door = /yahin likh|just write here|यहीं लिख|અહીં જ લખ/i.test(herLast);
    bubbles = [pick(door ? {
      hiR: "Shukriya aapka bhi 😊", en: "Thank you too 😊", hi: "आपका भी शुक्रिया 😊", gu: "તમારો પણ આભાર 😊",
    } : {
      hiR: "Shukriya aapka bhi 😊 Jab bhi zaroorat ho, yahin likh dijiye.",
      en: "Thank you too 😊 Whenever you need anything, just write here.",
      hi: "आपका भी शुक्रिया 😊 जब भी ज़रूरत हो, यहीं लिख दीजिए।",
      gu: "તમારો પણ આભાર 😊 જ્યારે પણ જરૂર હોય, અહીં જ લખજો.",
    }, lang)];
  } else if (topic === "emoji") {
    intents = ["small_talk"];
    bubbles = [pick({
      hiR: "Achha laga sunke 😊 Preview me kuch badalna ho ya price jaanna ho, bas bataiye.",
      en: "Glad to hear it 😊 If you want anything changed in the preview or want to know the price, just tell me.",
      hi: "सुनकर अच्छा लगा 😊 प्रीव्यू में कुछ बदलना हो या प्राइस जानना हो, बस बताइए।",
      gu: "સાંભળીને સારું લાગ્યું 😊 પ્રિવ્યૂમાં કંઈ બદલવું હોય કે ભાવ જાણવો હોય, બસ કહો.",
    }, lang)];
  } else if (topic === "ack") {
    intents = ["small_talk"];
    // F2 / F3: never the echo line, never the generic "kis cheez me madad" once the trade is known.
    const priceSaid = /₹|\$|US\$|launch|business/i.test(herLast) && /\d/.test(herLast);
    bubbles = [pick(p.previewSent ? {
      hiR: "Aaram se dekhiye 😊 Preview me kuch badalna ho ya price jaanna ho, bas bataiye.",
      en: "Take your time 😊 If you want anything changed in the preview or want the price, just tell me.",
      hi: "आराम से देखिए 😊 प्रीव्यू में कुछ बदलना हो या प्राइस जानना हो, बस बताइए।",
      gu: "આરામથી જુઓ 😊 પ્રિવ્યૂમાં કંઈ બદલવું હોય કે ભાવ જાણવો હોય, બસ કહો.",
    } : priceSaid ? {
      hiR: "Aaram se sochiye 😊 Chahein to pehle free preview dekh lijiye, bina kuch diye; koi sawaal ho to bas poochiye.",
      en: "Take your time 😊 You can see a free preview first, without paying anything; ask me anything you like.",
      hi: "आराम से सोचिए 😊 चाहें तो पहले फ्री प्रीव्यू देख लीजिए, बिना कुछ दिए; कोई सवाल हो तो बस पूछिए।",
      gu: "આરામથી વિચારો 😊 ઇચ્છો તો પહેલાં ફ્રી પ્રિવ્યૂ જોઈ લો, કંઈ આપ્યા વગર; કોઈ સવાલ હોય તો બસ પૂછો.",
    } : biz && trade ? {
      hiR: `Chahein to ${biz} ka free preview yahin bana doon?`, en: `Shall I make a free preview for ${biz} right here?`,
      hi: `चाहें तो ${biz} का फ्री प्रीव्यू यहीं बना दूँ?`, gu: `ઇચ્છો તો ${biz} નો ફ્રી પ્રિવ્યૂ અહીં બનાવી દઉં?`,
    } : {
      hiR: "Theek hai 😊 Jo bhi poochna ho, bas likhiye.", en: "Sure 😊 Ask me anything, just write.",
      hi: "ठीक है 😊 जो भी पूछना हो, बस लिखिए।", gu: "સારું 😊 જે પૂછવું હોય, બસ લખો.",
    }, lang)];
  } else if (topic === "checkin") {
    intents = ["small_talk"];
    bubbles = [pick({
      hiR: "Haan ji 😊 Aapka preview upar aa chuka hai: usme kya achha laga, aur kya badalna chahenge?",
      en: "Hi again 😊 Your preview is just above: what do you like in it, and what would you change?",
      hi: "हाँ जी 😊 आपका प्रीव्यू ऊपर आ चुका है: उसमें क्या अच्छा लगा, और क्या बदलना चाहेंगे?",
      gu: "હા જી 😊 તમારો પ્રિવ્યૂ ઉપર આવી ગયો છે: એમાં શું ગમ્યું, અને શું બદલવું છે?",
    }, lang)];
  } else if (topic === "greeting") {
    intents = ["greeting"];
    // Debate round 4: a plain "Hi" gets a hello and one easy question, never "main badhiya hoon" unasked.
    const askedHow = /kaise|kese|kaisi|kesi|haal|how are|kem/i.test(text);
    const q = p.previewSent ? {
      hiR: "Aapka preview upar aa chuka hai: usme kya achha laga, aur kya badalna chahenge?",
      en: "Your preview is just above: what do you like in it, and what would you change?",
      hi: "आपका प्रीव्यू ऊपर आ चुका है: उसमें क्या अच्छा लगा, और क्या बदलना चाहेंगे?",
      gu: "તમારો પ્રિવ્યૂ ઉપર આવી ગયો છે: એમાં શું ગમ્યું, અને શું બદલવું છે?",
    } : biz && card.person_type !== "individual" ? {
      hiR: `${biz} me aajkal kya chal raha hai?`, en: `How are things at ${biz} these days?`,
      hi: `${biz} में आजकल क्या चल रहा है?`, gu: `${biz} માં આજકાલ શું ચાલે છે?`,
    } : {
      hiR: "Aaj kis cheez me madad karun?", en: "What can I help you with today?", hi: "आज किस चीज़ में मदद करूँ?", gu: "આજે શેમાં મદદ કરું?",
    };
    const hi = askedHow ? { hiR: "Main badhiya hoon, aap sunaiye!", en: "I'm good, how about you?", hi: "मैं बढ़िया हूँ, आप सुनाइए!", gu: "હું મજામાં છું, તમે કહો!" }
      : { hiR: "Hi! 😊", en: "Hi! 😊", hi: "नमस्ते जी! 😊", gu: "નમસ્તે! 😊" };
    // The first message already got the code hello in sitara.mjs: only the question then.
    bubbles = p.isFirst ? [pick(q, lang)] : [`${pick(hi, lang)} ${pick(q, lang)}`];
  } else if (topic === "bot") {
    intents = ["ai_question"];
    const human = /insaan|human|real\s+person|asli|इंसान|માણસ/i.test(text) && /baat|talk|chahiye|want|se\b/i.test(text) && !/[?？]/.test(text.replace(/ho\s*\?/, ""));
    // Sales SOP "Are you human?" + spec: she never hands the chat to a person; the founders read it (bot description).
    // Human eval bot-tease (judge 2/5 twice): the flat statement read defensive; a light, warm admission instead.
    bubbles = [pick(human ? {
      hiR: "Sach bataun to main Sitara hoon, SiteBlitz ki AI advisor, insaan nahi 🙂",
      en: "Honestly, I'm Sitara, SiteBlitz's AI advisor, not a human 🙂",
      hi: "सच बताऊँ तो मैं सितारा हूँ, SiteBlitz की AI एडवाइज़र, इंसान नहीं 🙂",
      gu: "સાચું કહું તો હું સિતારા છું, SiteBlitz ની AI એડવાઇઝર, માણસ નહીં 🙂",
    } : {
      hiR: "Haha, pakad liya aapne 😄 Main Sitara hoon, SiteBlitz ki AI advisor, insaan nahi. Par aapke kaam ki baat poore dhyan se karti hoon.",
      en: "Haha, you caught me 😄 I'm Sitara, SiteBlitz's AI advisor, not a human. But I take your work seriously.",
      hi: "हाहा, पकड़ लिया आपने 😄 मैं सितारा हूँ, SiteBlitz की AI एडवाइज़र, इंसान नहीं। पर आपके काम की बात पूरे ध्यान से करती हूँ।",
      gu: "હાહા, પકડી પાડી તમે 😄 હું સિતારા છું, SiteBlitz ની AI એડવાઇઝર, માણસ નહીં. પણ તમારા કામની વાત પૂરા ધ્યાનથી કરું છું.",
    }, lang), pick(human ? {
      hiR: "Is chat me saari baat main hi sambhalti hoon, aur SiteBlitz ke founders bhi yeh chat padhte hain. Jo poochna hai seedha poochiye, poora jawab dungi.",
      en: "I handle everything in this chat, and the SiteBlitz founders read it too. Ask me anything directly and I'll answer it fully.",
      hi: "इस चैट में सारी बात मैं ही संभालती हूँ, और SiteBlitz के फ़ाउंडर भी यह चैट पढ़ते हैं। जो पूछना है सीधे पूछिए, पूरा जवाब दूँगी।",
      gu: "આ ચેટમાં બધી વાત હું જ સંભાળું છું, અને SiteBlitz ના ફાઉન્ડર પણ આ ચેટ વાંચે છે. જે પૂછવું હોય તે સીધું પૂછો, પૂરો જવાબ આપીશ.",
    } : biz ? {
      hiR: `${biz} ke liye kya soch rahe hain?`, en: `What are you thinking of for ${biz}?`,
      hi: `${biz} के लिए क्या सोच रहे हैं?`, gu: `${biz} માટે શું વિચારો છો?`,
    } : {
      hiR: "Aapka kaam kya hai?", en: "So what do you do?", hi: "आपका काम क्या है?", gu: "તમારું કામ શું છે?",
    }, lang)];
    if (human) intents = ["ai_question", "human_request"];
  } else if (topic === "budget") {
    // F15: a budget below the lowest price of their market is never accepted, and no new number is typed.
    const floor = india ? Math.min(SPECIAL.launch, SPECIAL.business) : null;
    const said = Math.max(...amountsIn(text));
    if (!india || said >= floor || nego.special || nego.pushes + 1 >= DISCOUNT_FROM_PUSH) return null;
    intents = ["price_pushback"];
    outNego = { ...nego, pushes: nego.pushes + 1 };
    bubbles = [pick({
      hiR: "Samajh sakti hoon, budget ka dhyan rakhna zaroori hai. Sach kahun to itne me hum website nahi bana payenge: sabse chhota package Launch {LAUNCH_PRICE} hai, shuru me sirf {LAUNCH_ADVANCE} aur baaki {LAUNCH_BALANCE} site dekhne ke baad. Mahine ka koi charge nahi.",
      en: "I understand, the budget matters. Honestly, we can't build a website for that: the smallest package, Launch, is {LAUNCH_PRICE}, with only {LAUNCH_ADVANCE} to start and {LAUNCH_BALANCE} after you see the site. No monthly charge.",
      hi: "समझ सकती हूँ, बजट का ध्यान रखना ज़रूरी है। सच कहूँ तो इतने में हम वेबसाइट नहीं बना पाएँगे: सबसे छोटा पैकेज Launch {LAUNCH_PRICE} है, शुरू में सिर्फ़ {LAUNCH_ADVANCE} और बाकी {LAUNCH_BALANCE} साइट देखने के बाद। महीने का कोई चार्ज नहीं।",
      gu: "સમજી શકું છું, બજેટનું ધ્યાન રાખવું જરૂરી છે. સાચું કહું તો આટલામાં અમે વેબસાઇટ નહીં બનાવી શકીએ: સૌથી નાનું પેકેજ Launch {LAUNCH_PRICE} છે, શરૂઆતમાં ફક્ત {LAUNCH_ADVANCE} અને બાકી {LAUNCH_BALANCE} સાઇટ જોયા પછી. મહિનાનો કોઈ ચાર્જ નહીં.",
    }, lang), pick({
      hiR: "Pehle free preview dekh lijiye, bina ek rupaya diye; pasand aaye tabhi sochiye. Bana doon?",
      en: "See a free preview first, without paying anything, and decide only if you like it. Shall I make it?",
      hi: "पहले फ्री प्रीव्यू देख लीजिए, बिना एक रुपया दिए; पसंद आए तभी सोचिए। बना दूँ?",
      gu: "પહેલાં ફ્રી પ્રિવ્યૂ જોઈ લો, એક રૂપિયો આપ્યા વગર; ગમે તો જ વિચારજો. બનાવી દઉં?",
    }, lang)];
    if (p.previewSent) bubbles[1] = pick({
      hiR: "Aapka preview upar hai: aaram se dekh ke decide kijiye, koi jaldi nahi.",
      en: "Your preview is just above: take your time and decide, no rush.",
      hi: "आपका प्रीव्यू ऊपर है: आराम से देखकर तय कीजिए, कोई जल्दी नहीं।",
      gu: "તમારો પ્રિવ્યૂ ઉપર છે: આરામથી જોઈને નક્કી કરજો, કોઈ ઉતાવળ નથી.",
    }, lang);
  } else if (topic === "urgent") {
    // Sales SOP: "Kal tak chahiye": only {LAUNCH_DAYS} working days after their details are in, never faster on your own.
    intents = ["timeline"];
    if (!india) return null;
    bubbles = [pick({
      hiR: "Sach bataun to kal tak poori website ka wada nahi karungi. Launch site aapki saari details (naam, photos, services) milne ke {LAUNCH_DAYS} working days me taiyaar hoti hai.",
      en: "Honestly, I won't promise a full website by tomorrow. A Launch site is ready {LAUNCH_DAYS} working days after all your details (name, photos, services) are in.",
      hi: "सच बताऊँ तो कल तक पूरी वेबसाइट का वादा नहीं करूँगी। Launch साइट आपकी सारी डिटेल्स (नाम, फ़ोटो, सर्विसेज़) मिलने के {LAUNCH_DAYS} वर्किंग डेज़ में तैयार होती है।",
      gu: "સાચું કહું તો કાલ સુધીમાં આખી વેબસાઇટનું વચન નહીં આપું. Launch સાઇટ તમારી બધી વિગતો (નામ, ફોટા, સર્વિસ) મળ્યા પછી {LAUNCH_DAYS} વર્કિંગ ડેમાં તૈયાર થાય છે.",
    }, lang), pick(p.previewSent ? {
      hiR: "Preview upar hai; aaj order karke details bhej dein to ginti aaj se shuru. Aage badhein?",
      en: "Your preview is above; order today and send the details, and the clock starts today. Shall we go ahead?",
      hi: "प्रीव्यू ऊपर है; आज ऑर्डर करके डिटेल्स भेज दें तो गिनती आज से शुरू। आगे बढ़ें?",
      gu: "પ્રિવ્યૂ ઉપર છે; આજે ઓર્ડર કરીને વિગતો મોકલો તો ગણતરી આજથી શરૂ. આગળ વધીએ?",
    } : {
      hiR: "Free preview aaj hi yahin bana sakti hoon, taaki aap dekh lein site kaisi dikhegi. Bana doon?",
      en: "I can make a free preview right here today, so you can see how the site will look. Shall I make it?",
      hi: "फ्री प्रीव्यू आज ही यहीं बना सकती हूँ, ताकि आप देख लें साइट कैसी दिखेगी। बना दूँ?",
      gu: "ફ્રી પ્રિવ્યૂ આજે જ અહીં બનાવી શકું, જેથી તમે જોઈ લો સાઇટ કેવી દેખાશે. બનાવી દઉં?",
    }, lang)];
  } else if (topic === "process") {
    // F5 (ChatGPT round 1-2 text + refund line), deterministic, with the order buttons.
    if (!india) return null;
    intents = ["order", "scope"];
    actions = ["show_order_buttons"];
    wantsOrder = true;
    // Human eval preview-liked-next (judge 1/4 twice): the numbered 4-step list with the refund link read like a
    // contract after "preview mast hai!!". Same facts, said like a person: her joy first, then the steps in one breath.
    const happy = /mast|badhiya|bdiya|zabardast|jabardast|accha|achha|pasand|sahi|super|awesome|great|nice|love|perfect|wow|!!|😍|🔥|❤️|👌/i.test(text);
    bubbles = [pick({
      hiR: `${happy ? "Yay, sunke bahut khushi hui! 🎉 " : ""}Aage bas itna: Order dabaiye aur {LAUNCH_ADVANCE} advance UPI se, phir logo aur photos yahin bhej dijiye. {LAUNCH_DAYS} working days me site ready, aap dekh lijiye (ek round changes included), tab baaki {LAUNCH_BALANCE}.`,
      en: `${happy ? "Yay, so glad you like it! 🎉 " : ""}From here it's easy: tap Order and send the {LAUNCH_ADVANCE} advance by UPI, then your logo and photos here. The site is ready in {LAUNCH_DAYS} working days, you check it (one round of changes included), then the remaining {LAUNCH_BALANCE}.`,
      hi: `${happy ? "वाह, सुनकर बहुत खुशी हुई! 🎉 " : ""}आगे बस इतना: ऑर्डर दबाइए और {LAUNCH_ADVANCE} एडवांस UPI से, फिर लोगो और फ़ोटो यहीं भेज दीजिए। {LAUNCH_DAYS} वर्किंग डेज़ में साइट तैयार, आप देख लीजिए (एक राउंड बदलाव शामिल), तब बाकी {LAUNCH_BALANCE}।`,
      gu: `${happy ? "વાહ, સાંભળીને બહુ આનંદ થયો! 🎉 " : ""}આગળ બસ આટલું: ઓર્ડર દબાવો અને {LAUNCH_ADVANCE} એડવાન્સ UPI થી, પછી લોગો અને ફોટા અહીં મોકલો. {LAUNCH_DAYS} વર્કિંગ ડેમાં સાઇટ તૈયાર, તમે જોઈ લો (એક રાઉન્ડ ફેરફાર સામેલ), પછી બાકી {LAUNCH_BALANCE}.`,
    }, lang), pick({
      hiR: "Kaam shuru hone se pehle mann badle to poora advance wapas 🙂 {REFUNDS_LINK}",
      en: "Change your mind before the work starts and the full advance comes back 🙂 {REFUNDS_LINK}",
      hi: "काम शुरू होने से पहले मन बदले तो पूरा एडवांस वापस 🙂 {REFUNDS_LINK}",
      gu: "કામ શરૂ થાય તે પહેલાં મન બદલાય તો આખું એડવાન્સ પાછું 🙂 {REFUNDS_LINK}",
    }, lang)];
  } else if (topic === "preview") {
    intents = ["preview_request"];
    const ready = !!(biz && trade);
    if (p.previewSent && AGAIN_RE.test(text) && ready) {
      actions = ["remake_preview"];
      bubbles = [pick({
        hiR: "Koi baat nahi, dobara bhej rahi hoon 😊 Thodi der me yahin aa jayega.",
        en: "No problem, sending it again 😊 It will come right here in a moment.",
        hi: "कोई बात नहीं, दोबारा भेज रही हूँ 😊 थोड़ी देर में यहीं आ जाएगा।",
        gu: "કોઈ વાંધો નહીં, ફરી મોકલું છું 😊 થોડી વારમાં અહીં જ આવી જશે.",
      }, lang)];
    } else if (!p.previewSent && ready && card.city) {
      // F13: name and city are known before the first preview; a one-word or odd name goes to the model to confirm.
      if (biz.trim().split(/\s+/).length < 2) return null;
      actions = ["make_preview"];
      bubbles = [pick({
        hiR: `Bilkul! ${biz} ka free preview bana rahi hoon, yahin aa raha hai 😊`,
        en: `Sure! I'm making the free preview for ${biz}, it will come right here 😊`,
        hi: `ज़रूर! ${biz} का फ्री प्रीव्यू बना रही हूँ, यहीं आ रहा है 😊`,
        gu: `ચોક્કસ! ${biz} નું ફ્રી પ્રિવ્યૂ બનાવી રહી છું, અહીં જ આવે છે 😊`,
      }, lang)];
    } else if (!p.previewSent && !ready) {
      bubbles = [pick({
        hiR: "Zaroor! Bas aapke business ka naam, kaam aur shehar bata dijiye, usi se aapka free preview banaungi 😊",
        en: "Sure! Just tell me your business name, what you do and the city, and I'll make your free preview from that 😊",
        hi: "ज़रूर! बस अपने बिज़नेस का नाम, काम और शहर बता दीजिए, उसी से आपका फ्री प्रीव्यू बनाऊँगी 😊",
        gu: "ચોક્કસ! બસ તમારા બિઝનેસનું નામ, કામ અને શહેર કહો, એનાથી તમારું ફ્રી પ્રિવ્યૂ બનાવીશ 😊",
      }, lang)];
    } else return null;
  } else if (topic === "price") {
    intents = ["price"];
    if (!placeKnown) {
      bubbles = [pick({ en: "Prices depend on where the business is: which city and country are you in?", hiR: "Price aapke shehar / desh ke hisaab se hota hai: aapka business kis shehar me hai?" }, lang)];
    } else {
      actions = ["show_packages"];
      const first = pick({
        // Human eval price-ask (judge 2/4 twice): two tiers + split in one block read like a rate card. Launch first in
        // plain words, Business as the one-line alternative; the exact advance / balance stay.
        hiR: "Launch {LAUNCH_PRICE} hai (1 page), ek baar ka, mahine ka kuch nahi. Shuru me sirf {LAUNCH_ADVANCE}, baaki {LAUNCH_BALANCE} site dekh ke. 3 pages chahiye to Business {BUSINESS_PRICE}.",
        en: "Launch is {LAUNCH_PRICE} (1 page), one-time, nothing monthly. Only {LAUNCH_ADVANCE} to start, the other {LAUNCH_BALANCE} after you see the site. For 3 pages it's Business, {BUSINESS_PRICE}.",
        hi: "वेबसाइट के दो पैकेज हैं: Launch {LAUNCH_PRICE} (1 पेज) और Business {BUSINESS_PRICE} (3 पेज)। एक बार का खर्चा, महीने का कोई चार्ज नहीं। Launch में शुरू में सिर्फ़ {LAUNCH_ADVANCE}, बाकी {LAUNCH_BALANCE} साइट देखने के बाद।",
        gu: "વેબસાઇટના બે પેકેજ છે: Launch {LAUNCH_PRICE} (1 પેજ) અને Business {BUSINESS_PRICE} (3 પેજ). એક વખતનો ખર્ચ, મહિનાનો કોઈ ચાર્જ નહીં. Launch માં શરૂઆતમાં ફક્ત {LAUNCH_ADVANCE}, બાકી {LAUNCH_BALANCE} સાઇટ જોયા પછી.",
      }, lang);
      const second = p.previewSent ? pick({
        hiR: "Aapka preview upar hai; pasand aaye tabhi aage badhenge, koi jaldi nahi.",
        en: "Your preview is above; we only go ahead if you like it, no rush.",
        hi: "आपका प्रीव्यू ऊपर है; पसंद आए तभी आगे बढ़ेंगे, कोई जल्दी नहीं।",
        gu: "તમારો પ્રિવ્યૂ ઉપર છે; ગમે તો જ આગળ વધીશું, કોઈ ઉતાવળ નથી.",
      }, lang) : biz && trade ? pick({
        hiR: `Pehle ${biz} ka free preview bana doon? Bilkul free 😊`,
        en: `Shall I make a free preview of ${biz} first? Totally free 😊`,
        hi: `पहले ${biz} का फ्री प्रीव्यू देख लीजिए, बिना एक रुपया दिए। बना दूँ?`,
        gu: `પહેલાં ${biz} નો ફ્રી પ્રિવ્યૂ જોઈ લો, એક રૂપિયો આપ્યા વગર. બનાવી દઉં?`,
      }, lang) : pick({
        hiR: "Pehle aapke business ka free preview yahin bana deti hoon, bina ek rupaya diye: bas business ka naam bata dijiye.",
        en: "First I can make a free preview of your business right here, without paying anything: just tell me the business name.",
        hi: "पहले आपके बिज़नेस का फ्री प्रीव्यू यहीं बना देती हूँ, बिना एक रुपया दिए: बस बिज़नेस का नाम बता दीजिए।",
        gu: "પહેલાં તમારા બિઝનેસનો ફ્રી પ્રિવ્યૂ અહીં જ બનાવી દઉં, એક રૂપિયો આપ્યા વગર: બસ બિઝનેસનું નામ કહો.",
      }, lang);
      bubbles = [first, second];
    }
  }
  if (!bubbles) return null;
  // Their real name (never the Telegram display name) opens the first line, now and then: only on longer answers.
  const name = firstName(card);
  if (name && bubbles[0].length > 60 && !bubbles[0].includes(name) && !["abuse", "closing", "greeting", "checkin", "process", "bot"].includes(topic)) {
    bubbles[0] = lang === "hiR" || lang === "hi" ? `${name} ji, ${bubbles[0][0].toLowerCase()}${bubbles[0].slice(1)}` : `${name}, ${bubbles[0]}`;
  }
  const filled = bubbles.map((b) => fillTokens(b, tokens));
  // Never the same text as her last message (F6): the model answers instead.
  if (herLast && filled.join("\n").trim() === herLast.trim()) return null;
  const out = {
    bubbles: filled, spoken: filled.join(" ").replace(/https?:\/\/\S+/g, "").trim(),
    card: { ...card }, intents, actions, team_note: null, extra_pages: null, asks_for: null, topic: "none",
    voice: lang === "en" ? (card.voice || "en-IN") : lang === "gu" ? "gu-IN" : "hi-IN",
    wants_order: wantsOrder, ready_for_preview: false, needs_human: false, heard: `fast:${topic}`, move: topic === "price" || topic === "process" ? "answer" : "connect",
  };
  return { out, issues: [], warnings: [], tries: 0, nego: outNego, mode: "fast", path: "fast", fastTopic: topic, lang, ms: Date.now() - t0, calls: [] };
}
