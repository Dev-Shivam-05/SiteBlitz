// Objection playbook (C1 sales mind, owner 2026-12-05: "jab koi mana karta hai, Sitara ko pata nahi ki woh kya kar sakti
// hai, aur woh convince nahi karti"). Code owns WHERE she is in a "no"; the model writes the words with the person's
// facts. Rule (docs/sitara/SOP.md): on a no -> acknowledge + ONE question to learn the reason; then up to 2 DIFFERENT value
// angles across turns, each tied to their business / city / need; then a graceful exit that leaves the door open.
// "stop / block / message mat karo" stops at once (no question, no pitch, no more messages).
// State per chat in kv `obj:<chat>` (sitara.mjs): { type, steps, angles: [], reason, exited, at }.
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));

// ---------- what kind of "no" ----------
export const STOP_RE = /\b(stop|unsubscribe)\b\s*[.!]*\s*$|^\s*(stop|block)\b|\bblock\s+(kar|kr)\s*(dunga|dungi|denge|dena|do|du)\b|\b(message|msg|messages|msgs|sms)\s*(mat|mt|na|nahi|nhi|mat\s+karo|band)\s*(karo|kro|karna|bhejo|bhejna|kariye|bhejiye|kijiye|kar)?\b|\bmat\s+(bhejo|bhejna|karo)\s+(message|msg)|\b(don'?t|do\s+not|stop)\s+(message|messaging|text|texting|contact|contacting|msg|sending)\b|\bleave\s+me\s+alone\b|\bpareshan\s+(mat|na)\s+(karo|kijiye|kro)\b|\bdisturb\s+(mat|na)\s+(karo|kro)\b|\bspam\s+(mat|band)\b|मैसेज\s*(मत|ना|बंद)|परेशान\s*मत|ब्लॉक\s*कर|મેસેજ\s*(ના|ન|બંધ)|હેરાન\s*(ના|ન)\s*કર|બ્લોક/i;
const TYPES = [
  ["bad_agency", /(pehle|pahle|pichh?li\s+baar|last\s+time|before|earlier|ek\s+baar)[^.?!]{0,60}(agency|freelancer|developer|banwa\w*|website|site|paisa|paise|advance)[^.?!]{0,60}(dhokha|bhaag|bhag|gayab|kharab|bekar|loot|cheat|scam|nahi\s+di|nahi\s+bani|adhuri|waste|ran\s+away|disappeared|never\s+delivered|bad)|(agency|freelancer|developer)[^.?!]{0,40}(dhokha|bhaag|bhag|gayab|cheat|scam|loot|ran\s+away|disappeared)|burn(ed|t)\s+(before|once)|एजेंसी[^।]{0,40}(धोखा|भाग|गायब)|पहले[^।]{0,50}(धोखा|भाग\s*गय|गायब)|પહેલા[^.]{0,50}(છેતર|ભાગી|ગાયબ)/i],
  ["no_trust_online", /(online|internet|net|telegram)[^.?!]{0,30}(bharosa|bharosa|trust|vishwas|fraud|scam|dhokha|thag|fake)|(bharosa|bharoso|trust|vishwas)\s*(nahi|nhi|nathi|not)\b|\b(don'?t|do\s+not)\s+trust\b|\bfraud\b|\bscam\b|\bfake\s+(ho|hai|company|lag)|ऑनलाइन[^।]{0,25}(भरोसा|धोखा|फ्रॉड)|भरोसा\s*नहीं|ભરોસો\s*(નથી|ન)|ઓનલાઇન[^.]{0,25}(ભરોસો|છેતર)/i],
  ["has_website", /(already|pehle\s*se|pahle\s*se|already\s+have)[^.?!]{0,25}(website|site|वेबसाइट|વેબસાઇટ)|(website|site)\s+(to\s+)?(hai|he|h)\s+(already|pehle\s+se|hamari|meri)|(website|site)\s+(already|pehle\s+se|pahle\s+se)\s+(hai|he|h|bani|bana|che|chhe)|(hamari|meri|mera|apni|our|my)\s+(own\s+)?(website|site)\s+(already\s+)?(hai|he|h|che|chhe|is\s+there|exists)|\b(have|got)\s+a\s+website\b|(वेबसाइट|साइट)\s*(पहले\s*से\s*)?(है|बनी\s*है)|વેબસાઇટ\s*(તો\s*)?છે/i],
  ["instagram_enough", /(insta(gram)?|facebook|\bfb\b|google\s+(listing|business|my\s+business|profile|pe\s+(hai|listed))|justdial|indiamart|whatsapp\s+business)[^.?!]{0,45}(kaafi|kafi|enough|bas\s+(hai|he)|se\s+hi|hi\s+(kaam|theek|chal)|chal\s+raha|chalta|sufficient|che\s+j|chhe\s+j|બસ|પૂરતું|काफी|काफ़ी|से\s*ही)|(kaafi|enough)[^.?!]{0,20}insta/i],
  // "bhai" alone is a form of address ("abhi busy hoon bhai, baad me baat karte hain"): only "bhai se / bhaiya se" counts.
  ["ask_partner", /(partner|papa|pappa|father|dad|mummy|mom|wife|husband|biwi|patni|\bpati\b|bhai\s+se|bhaiya\s+se|family|ghar\s*(pe|par|me|walo|wale)|boss|malik|owner|ghare|gharma|પપ્પા|ઘરે|પાર્ટનર|पापा|पति|पत्नी|पार्टनर|घर\s*(पे|में|वालों))[^.?!]{0,35}(puch|pooch|poochh|pucch|baat|discuss|ask|consult|salah|पूछ|पुछ|बात|પૂછ|vaat|vat\s+kar)|(puch|pooch|ask|discuss|consult)\w*[^.?!]{0,25}(partner|papa|wife|husband|family|ghar|boss)/i],
  ["call_later", /\b((baad\s*m(e|ein|ai)|baadme)\s+(baat|bata\w*|dekh\w*|call|message|msg|soch\w*|contact|decide|karenge|karte|karta|karti|milte)|later|abhi\s+(busy|time\s+nahi)|busy\s+(hu|hoon|hun|am)|i'?m\s+busy|call\s+(me\s+)?later|kal\s+baat|next\s+week|agle\s+(hafte|mahine)|phir\s+(kabhi|baat)|time\s+nahi|pachhi|pachi|talk\s+later|some\s+other\s+time)\b|बाद\s*में|अभी\s*(बिजी|व्यस्त)|પછી\s*(વાત|જોઈએ)|અત્યારે\s*(બિઝી|સમય\s*નથી)/i],
  ["too_expensive", /mehe?ng|mahe?ng|mahang|\b(jyada|zyada|jada)\s+(hai|he|lag|h)\b|costly|expensive|too\s+(much|high)|can'?t\s+afford|\bafford\b|budget\s+(nahi|nhi|kam|nathi|nahin)|paise?\s+(nahi|nhi)\s+(hai|he|h)|pais(a|e)\s+nathi|महंग|मेहंग|ज़्यादा\s*है|બજેટ\s*નથી|મોંઘ/i],
  ["not_interested", /\b(nahi|nahin|nhi|na)\s+(chahiye|chaiye|chahie|chahte|chahta|chahti|banwana|banwani|lena|karna|banana)\b|\b(kaam|work)\s+(karna\s+)?(nahi|nhi)\s+(prefer|karna|karunga|karungi|karenge)\b|\bnahi\s+prefer\b|\bdon'?t\s+want\s+to\s+(work|go\s+ahead)\b|not\s+interested|\bno\s+need\b|don'?t\s+(need|want)\b|\bno\s+thanks?\b|(zaroorat|jarurat|jaroorat)\s+(nahi|nhi)|rehne\s+do|interest\s+(nahi|nhi)|नहीं\s*चाहिए|ज़रूरत\s*नहीं|जरूरत\s*नहीं|रहने\s*दो|રસ\s*નથી|નથી\s*જોઈ|જરૂર\s*નથી|\b(jarur|jaroor)\s+nathi\b|\bnathi\s+(joitu|joie|joiye)\b|\bjoitu\s+nathi\b/i],
];
const ANGRY_RE = /\b(bakwas|faltu|bekaa?r|ghatiya|time\s*waste|bewakoof|stupid|useless|worst|pagal|irritat\w*|annoy\w*|nonsense)\b|😡|🤬|😠|बकवास|फालतू|બકવાસ/i;
// A no repeated with irritation: let go now (not pushy).
const BYE_RE = /\b(bye|byee+|bbye|tata|take\s+care|good\s*night|gn|alvida|chalo\s+phir|chal\s+phir)\b|बाय|अलविदा|આવજો/i;
const TIME_RE = /\b(\d{1,2}\s*(baje|am|pm|bje)|subah|sham|shaam|raat|dopahar|morning|evening|tonight|tomorrow|kal|parso|monday|tuesday|wednesday|thursday|friday|saturday|sunday|somvar|mangal|budh|guru|shukra|shani|ravi|hafte|week)\b|सुबह|शाम|रात|कल|સવારે|સાંજે|કાલે/i;
const ANNOYED_RE =/\b(bola\s+na|bol\s+diya|keh\s+diya|kaha\s+na|kitni\s+baar|kitni\s+bar|samjh\s+nahi\s+aata|already\s+(said|told)|i\s+said\s+no|told\s+you|seriously|bas\s+karo|enough)\b|कहा\s*ना|बोला\s*ना|કહ્યું\s*ને/i;
// Their reply turns positive: the objection is over (sales goes on as usual).
// A bare "haan" / "yes" usually answers her reason question ("haan, zyada Instagram se"): not a reopening.
const POSITIVE_RE = /\b(ok\s+(bana|bhej|dikha|chalo)|chalo|theek\s+hai\s+(bana|bhej|dikha)|bana\s*(do|dijiye|de)|bhej\s*(do|dijiye)|dikhao|dikhaiye|kitna|kitne|price|preview|interested|order|let'?s\s+do|go\s+ahead|send\s+(it|me)|show\s+me|kar\s+do|chaliye\s+karte\s+hain)\b|ठीक\s*है\s*भेज|बना\s*दो|બનાવો/i;

/** The kind of "no" in this message: "stop" | one of TYPES | "angry" | null. */
export function classify(text = "") {
  const t = String(text || "");
  if (!t.trim()) return null;
  if (STOP_RE.test(t)) return "stop";
  for (const [type, re] of TYPES) if (re.test(t)) {
    // "price kya hai, mehenga to nahi?" is a question, not a no.
    if (type === "too_expensive" && /\?\s*$/.test(t) && !/(hai|he|h)\s*\?/.test(t) && t.split(/\s+/).length > 6) continue;
    return type;
  }
  if (ANGRY_RE.test(t)) return "angry";
  return null;
}
export const isStop = (t) => STOP_RE.test(String(t || ""));
export const isAnnoyed = (t) => ANNOYED_RE.test(String(t || ""));
export const isPositive = (t) => POSITIVE_RE.test(String(t || "")) && !classify(t);

// ---------- the knowledge base (knowledge/sitara-kb.md), short retrieval ----------
let kbCache = null;
export function kbSections(file = process.env.SITARA_KB_FILE || join(HERE, "knowledge", "sitara-kb.md")) {
  if (kbCache && kbCache.file === file) return kbCache.map;
  const map = {};
  let cur = null;
  for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
    const h = line.match(/^## (.+)$/);
    if (h) { cur = h[1].trim(); map[cur] = []; continue; }
    if (cur && line.trim()) map[cur].push(line.trim());
  }
  for (const k of Object.keys(map)) map[k] = map[k].join("\n");
  kbCache = { file, map };
  return map;
}
/** One OBJ section split into { reason, angles[], exit }. */
export function playbook(type) {
  const s = kbSections()[`OBJ ${type}`] || kbSections()["OBJ not_interested"] || "";
  const get = (k) => (s.match(new RegExp(`^${k}:\\s*(.+)$`, "m")) || [])[1] || "";
  return { reason: get("reason"), angles: get("angles").split("|").map((x) => x.trim()).filter(Boolean), exit: get("exit") };
}
/** The KB text for a capability question (what she can / cannot do), at most `max` chars. */
export function kbFor(key, max = 600) {
  const s = kbSections()[key] || "";
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
}
const CAPABILITY_RE = /\b(kya\s+kya|what\s+(all\s+)?(do|can)\s+you|aap\s+kya\s+(kar|karti|karte)|services?|kaam\s+kya|kar\s+sakti|kar\s+sakte|can\s+you)\b|क्या\s*क्या|શું\s*શું/i;
export const asksCapabilities = (t) => CAPABILITY_RE.test(String(t || ""));

// ---------- the state machine ----------
const FRESH_MS = 7 * 864e5;
const herLastText = (history = []) => [...history].reverse().find((m) => m.role !== "user")?.text || "";

/**
 * Where this turn stands in a "no". Inputs: this message, the chat, the stored state (kv obj:<chat>), the card.
 * Returns null when no objection is in play, else { type, step: "stop"|"reason"|"angle"|"exit", angle, state, line }.
 * `state` is what to store after the reply. Pure (now injectable).
 */
export function objectionTurn({ userText = "", history = [], state = null, card = {}, now = Date.now() } = {}) {
  const t = String(userText || "");
  // Human eval c1 voice-long-boutique: "...kitna kharcha hoga aur baad me sambhalega kaun" is an interested question, not
  // a "later". A soft no (later / not interested) that also asks the price or a preview is not treated as an objection.
  const raw = classify(t);
  const found = (raw === "call_later" || raw === "not_interested") && isPositive(t) ? null : raw;
  let prev = state && now - (state.at || 0) < FRESH_MS ? { angles: [], steps: 0, ...state } : null;
  if (found === "stop") return { type: "stop", step: "stop", state: { ...(prev || {}), type: prev?.type || "stop", stopped: true, at: now }, line: "" };
  // A positive reply ends the objection (sales goes on); a closed one reopens only by their own positive words.
  if (!found && (!prev || isPositive(t))) return prev && isPositive(t) && !prev.exited ? { type: null, step: "reopened", state: { ...prev, reopened: true, steps: 0, at: now }, line: "" } : null;
  if (prev?.exited && !found) return null;
  // No new "no" in this message: it continues one only when her last reply was part of the objection (the answer to
  // her reason question, a bare "nahi", a shrug) and it is short.
  if (!found) {
    const words = t.trim().split(/\s+/).length;
    const herLast = herLastText(history);
    if (prev.reopened || !prev.lastReply || herLast.slice(0, 60) !== prev.lastReply.slice(0, 60) || words > 30) return null;
  }
  // An angry message that is not a "no" (a complaint about the preview, a delay) is the model's usual complaint path.
  if (found === "angry" && !prev) return null;
  const type = found && found !== "angry" ? found : prev?.type || "angry";
  if (prev?.exited) prev = { angles: [], steps: 0 }; // a fresh "no" after an exit: start again, gently
  const steps = prev?.steps || 0;
  const pb = playbook(type);
  const annoyed = isAnnoyed(t) || (found === "angry" && steps >= 1);
  // Answer to her reason question = the reason, in their words.
  const reason = prev && !found ? t.slice(0, 160) : prev?.reason || (found ? t.slice(0, 160) : null);
  // human eval bye-later (C1): "chalo baad me baat karte hai, bye" got "kab baat karna theek rahega?". A goodbye, or a
  // "later" that already names the time, closes warmly at once: no reason question after a bye.
  const timeGiven = type === "call_later" && TIME_RE.test(t);
  let step;
  if (BYE_RE.test(t) || timeGiven) step = "exit";
  else if (steps === 0) step = "reason";
  else if (annoyed) step = "exit";
  else if (type === "call_later" && (/\b(\d{1,2}\s*(baje|am|pm|bje)|subah|sham|shaam|raat|dopahar|morning|evening|night|kal|parso|monday|tuesday|wednesday|thursday|friday|saturday|sunday|somvar|mangal|budh|guru|shukra|shani|ravi|hafte|week)\b|सुबह|शाम|रात|कल|સવારે|સાંજે|કાલે/i.test(t))) step = "exit";
  else if (steps <= 2 && (prev?.angles || []).length < Math.min(2, pb.angles.length)) step = "angle";
  else step = "exit";
  const used = prev?.angles || [];
  const angle = step === "angle" ? pb.angles.find((a) => !used.includes(a)) || null : null;
  const next = { type, steps: steps + 1, angles: angle ? [...used, angle] : used, reason, exited: step === "exit", at: now };
  return { type, step, angle, state: next, line: objectionLine({ type, step, angle, pb, card, reason, used, quote: t }) };
}

const filled = (v) => v != null && String(v).trim() && !/^(unknown|null|none)$/i.test(String(v).trim());
/** The STATE line for the model: what this reply must do, with THEIR facts to tie it to. */
export function objectionLine({ type, step, angle, pb, card = {}, reason, used = [], quote = "" }) {
  const facts = [card.name && `name ${card.name}`, card.business_name, card.business_type, card.city, card.wants || card.goal].filter(filled).join(", ");
  const tie = facts ? `Tie it to THEM (${facts}).` : "Their business is not known yet: ask what they do only if it fits.";
  if (step === "reason") return `OBJECTION (code, step 1 of max 4): they said no (${type.replace(/_/g, " ")}). This reply: acknowledge it warmly in one line (no defending, no pitch${type === "too_expensive" ? "" : ", no price"}), then ONE short question to learn the real reason: ${pb.reason} ${card.name ? `Use their name ${card.name} once.` : ""}`.trim();
  if (step === "angle") return `OBJECTION (code): still a no (${type.replace(/_/g, " ")}; their reason: "${String(reason || quote).slice(0, 120)}"). This reply: show you heard the reason, then ONE value angle in your own words: ${angle}. ${tie} 2 bubbles at most, then one zero-pressure step (their free preview, or one easy question). Not used before; never pressure, never a discount unless PRICE TALK says so.${used.length ? ` Already said: ${used.join(" / ")} (do not repeat).` : ""}`;
  if (step === "exit") return `OBJECTION (code): let go gracefully now. ${pb.exit} Thank them warmly${card.name ? ` (${card.name})` : ""}; NO question, NO price, NO preview offer push, no buttons. One or two short bubbles. card.interest "said_no".`;
  return "";
}

// ---------- code-written lines (the fallback when the model's reply misses the step) ----------
const pick = (t, lang) => t[lang] || t.en;
/** The reason question per type, in their language: hiR / en / hi / gu. */
export function reasonQuestion(type, lang) {
  const Q = {
    not_interested: { hiR: "Bas ek baat bataiye: abhi kisi aur se kaam chal raha hai, sahi time nahi hai, ya kharcha soch rahe hain?", en: "Just one thing: is it already sorted elsewhere, not the right time, or the cost?" },
    too_expensive: { hiR: "Ek baat bataiye: budget se bahar lag raha hai, ya kaam ke hisaab se zyada lag raha hai?", en: "Tell me one thing: is it more than you wanted to spend, or does it feel like too much for what you get?" },
    has_website: { hiR: "Abhi wali website se calls ya WhatsApp enquiries aati hain?", en: "Does your current site bring you calls or WhatsApp enquiries now?" },
    instagram_enough: { hiR: "Zyada customers Instagram se hi aate hain, ya log Google pe ya jaan-pehchaan se bhi dhoondhte hain?", en: "Do most customers find you on Instagram, or also through Google and word of mouth?" },
    call_later: { hiR: "Kab baat karna theek rahega: aaj shaam ya kal?", en: "When would suit you better: this evening or tomorrow?" },
    ask_partner: { hiR: "Unhe sabse pehle kya jaanna hoga: kharcha, site kya karegi, ya ek sample dekhna?", en: "What will they want to know first: the cost, what the site does, or to see a sample?" },
    no_trust_online: { hiR: "Sabse zyada kis baat ki chinta hai: pehle paisa dena, kaam na milna, ya SiteBlitz kaun hai?", en: "What worries you most: paying first, the work not arriving, or who is behind SiteBlitz?" },
    bad_agency: { hiR: "Pichhli baar kya hua tha: paisa diya aur kaam nahi mila, site kharab bani, ya baad me koi jawab nahi?", en: "What went wrong last time: paid and got nothing, a bad site, or no answer later?" },
    angry: { hiR: "Bataiye, kya alag hona chahiye tha?", en: "Tell me, what should have been different?" },
  }[type] || {};
  const HI = { hi: "बस एक बात बताइए: अभी मना करने की असली वजह क्या है?", gu: "બસ એક વાત કહો: અત્યારે ના પાડવાનું સાચું કારણ શું છે?" };
  return Q[lang] || HI[lang] || Q.en || Q.hiR || null;
}
/** The graceful exit, in their language. */
export function exitLine(type, lang, name = "") {
  const n = name ? (lang === "en" ? `, ${name}` : ` ${name} ji`) : "";
  return pick({
    hiR: `Koi baat nahi${n}, samajh sakti hoon 🙂 Jab bhi zaroorat lage, yahin likh dijiye; aapka free preview ka option hamesha khula hai.`,
    en: `No problem${n}, I understand 🙂 Whenever you need it, just write here; your free preview stays open for you.`,
    hi: `कोई बात नहीं${name ? ` ${name} जी` : ""}, समझ सकती हूँ 🙂 जब भी ज़रूरत लगे, यहीं लिख दीजिए; आपका फ्री प्रीव्यू का ऑप्शन हमेशा खुला है।`,
    gu: `કોઈ વાંધો નહીં${name ? ` ${name}` : ""}, સમજી શકું છું 🙂 જ્યારે પણ જરૂર લાગે, અહીં જ લખજો; તમારો ફ્રી પ્રિવ્યૂ હંમેશા ખુલ્લો છે.`,
  }, lang);
}
/** The one line for a stop: no question, no pitch. */
export function stopLine(lang) {
  return pick({
    hiR: "Theek hai, ab main aapko message nahi karungi. Kabhi zaroorat ho to yahin likh dijiye 🙏",
    en: "Understood, I won't message you again. If you ever need anything, just write here 🙏",
    hi: "ठीक है, अब मैं आपको मैसेज नहीं करूँगी। कभी ज़रूरत हो तो यहीं लिख दीजिए 🙏",
    gu: "સારું, હવે હું તમને મેસેજ નહીં કરું. ક્યારેય જરૂર હોય તો અહીં જ લખજો 🙏",
  }, lang);
}
/** A short acknowledgement before the reason question (code fallback). */
export function ackLine(type, lang) {
  return pick({
    hiR: type === "bad_agency" ? "Yeh sunke sach me bura laga, aisa kisi ke saath nahi hona chahiye." : type === "angry" ? "Sorry, aapko bura laga." : type === "call_later" ? "Bilkul, koi jaldi nahi." : "Samajh sakti hoon, koi baat nahi.",
    en: type === "bad_agency" ? "I'm really sorry that happened; nobody should go through that." : type === "angry" ? "Sorry, that wasn't good." : type === "call_later" ? "Of course, no rush." : "I understand, no problem.",
    hi: "समझ सकती हूँ, कोई बात नहीं।", gu: "સમજી શકું છું, કોઈ વાંધો નહીં.",
  }, lang);
}
