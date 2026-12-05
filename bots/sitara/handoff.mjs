// Preview changes go to the team (owner 2026-12-05, C1): Sitara no longer remakes or recolours a preview herself. On a
// change request she says the team will do it well, she is sending them the request now, and they will connect with the
// person in this chat. The record (leads.mjs handoffRecord) is stored by sitara.mjs in table `handoffs` and sent to the
// founders as an alert. A plain "send it again, it did not open" is not a change: the same preview is resent.
import { changeKind } from "./leads.mjs";

const CRITIQUE_RE = /\b(simple|sasta|sasti|cheap|basic|plain|boring|generic|dull|bekar|bakwas|ganda|ghatiya|kharab|average|normal\s+sa)\b|\bai\s*(jaisa|jaisi|jesa|wala|wali|made|generated|type)\b|(accha|achha|acha|acchi|achhi|thik|theek)\s+nahi|pasand\s+nahi|not\s+(good|great|nice)|don'?t\s+(liked?|love)|didn'?t\s+like|बेकार|बकवास|पसंद\s*नहीं|अच्छा\s*नहीं|ગમ્યું\s*નથી|ગમી\s*નથી|ગમ્યો\s*નથી|ગમતું\s*નથી|સારું\s*નથી|બકવાસ/i;
const THING_RE = /\b(colou?rs?|rang|design|font|logo|photo|photos|image|text|headline|naam|name|spelling|look|style|theme|layout|background|button|services?|menu|timing|address|number|premium|dark|light|black|white|gold|golden|pink|blue|green|red|maroon|navy|yellow|orange|purple)\b|रंग|डिज़ाइन|डिजाइन|नाम|फ़ोटो|फोटो|લોગો|રંગ|ડિઝાઇન|નામ|ફોટો/i;
const CHANGE_VERB_RE = /\b(change|chnage|badal\w*|badlo|badliye|replace|hatao|hata\s*do|add\s+kar\w*|daal\s*do|dalo|lagao|laga\s*do|kar\s*do|karo|kijiye|chahiye|chaiye|make\s+it|should\s+be|instead|naya|nayi|naye|dusra|doosra|another|pehle\s+wala|galat|wrong|mistake|fix)\b|बदल|बदलो|बदलिए|चाहिए|ग़लत|गलत|બદલ|જોઈએ|ખોટું|ખોટી|ખોટો|લખો|સુધાર/i;
const RESEND_RE = /\b(dobara|dubara|phir\s*se|fir\s*se|again|resend|re-send)\b[^.?!]{0,20}\b(bhejo|bhej\s*do|send|bhejiye)\b|khul\s*(nahi|nhi|na)|open\s*(nahi|nhi|not)|not\s*open|nahi\s*khul|खुल\s*नहीं|ખુલતું\s*નથી/i;
const REFUND_RE = /wapas|vapas|refund|paisa|paise|money\s+back|kitna|price|cost|kharcha/i;

/**
 * Is this message a request to change the preview they already have? True for a critique of it ("colour bekar hai",
 * "I don't liked the colour", "AI jaisa lag raha"), a wish for something different ("dark theme chahiye", "naam galat
 * hai", "logo add karo"). False before a preview, for a plain resend, for a refund / price question, for praise.
 */
export function previewChangeAsk(text = "", { previewSent = false } = {}) {
  const t = String(text || "").trim();
  if (!previewSent || !t || /^\(.*\)$/.test(t)) return false;
  if (RESEND_RE.test(t) && !THING_RE.test(t.replace(/\bpreview\b/i, ""))) return false;
  if (REFUND_RE.test(t) && !THING_RE.test(t)) return false;
  if (CRITIQUE_RE.test(t)) return true;
  return THING_RE.test(t) && CHANGE_VERB_RE.test(t);
}

const KIND_WORDS = {
  hiR: { colour: "colour", "name / spelling": "naam", photos: "photos", "text / services": "text aur services", logo: "logo", "font / style": "design", design: "design" },
  en: { colour: "colour", "name / spelling": "name", photos: "photo", "text / services": "text", logo: "logo", "font / style": "design", design: "design" },
  hi: { colour: "रंग", "name / spelling": "नाम", photos: "फ़ोटो", "text / services": "टेक्स्ट", logo: "लोगो", "font / style": "डिज़ाइन", design: "डिज़ाइन" },
  gu: { colour: "રંગ", "name / spelling": "નામ", photos: "ફોટા", "text / services": "લખાણ", logo: "લોગો", "font / style": "ડિઝાઇન", design: "ડિઝાઇન" },
};
const UPSET_RE = /bekar|bakwas|ghatiya|kharab|ganda|pasand\s+nahi|don'?t\s+(liked?|love)|didn'?t\s+like|not\s+(good|nice)|galat|wrong|mistake|😡|😠|बेकार|बकवास|पसंद\s*नहीं|ગમ્યું\s*નથી|બકવાસ|ખોટું/i;

/**
 * The code reply for a preview change: personal (their name, business, what they want changed), honest about who does
 * it, one or two bubbles, no question, no price. lang: hiR | en | hi | gu.
 */
export function handoffBubbles({ lang = "hiR", card = {}, userText = "" } = {}) {
  const kinds = changeKind(userText).split(", ");
  const words = KIND_WORDS[lang] || KIND_WORDS.en;
  const what = [...new Set(kinds.map((k) => words[k] || words.design))].slice(0, 2).join(lang === "en" ? " and " : lang === "hi" ? " और " : lang === "gu" ? " અને " : " aur ");
  const upset = UPSET_RE.test(userText);
  // A wrong name is our mistake: own it plainly (human eval angry-spelling: "owns the mistake, no excuses").
  const ourMistake = kinds.includes("name / spelling");
  // Human eval angry-spelling (C1): "Rohan ji ... design team ... request" read like a support desk to an angry person.
  // When they are upset: the sorry, no "ji", short words.
  const name = upset || ourMistake ? "" : String(card.name || "").trim().split(/\s+/)[0] || "";
  const biz = String(card.business_name || "").trim();
  // Human eval c1 run 2: to an upset person even "hamari team ... unhe bhej rahi hoon" read like a support desk. One
  // personal bubble: the sorry, who fixes it (her designer), that she is telling them now, they reply in this chat.
  if (lang === "hiR" && (upset || ourMistake)) {
    const fix = ourMistake ? `${biz ? `${biz} ka ` : ""}naam sahi karke` : `${biz ? `${biz} ke preview me ` : ""}${what} achhe se badal ke`;
    return [`Sorry, ${ourMistake ? "naam ki galti hamari hai" : "yeh aapko pasand nahi aaya"} 🙏 Main abhi apne designer ko bol rahi hoon, woh ${fix} isi chat me aapse connect karenge.`];
  }
  const L = {
    hiR: [
      `${ourMistake ? "Sorry, naam ki galti hamari hai 🙏 " : upset ? "Sorry, yeh aapko pasand nahi aaya 🙏 " : ""}${name ? `${name} ji, ` : ""}${biz ? `${biz} ke preview me ` : "Preview me "}${what} ${ourMistake ? "hamari team theek karegi" : "ka badlav hamari team achhe se karegi"}.`,
      "Main abhi unhe bhej rahi hoon, woh isi chat me aapse jaldi connect karenge.",
    ],
    en: [
      `${ourMistake ? "Sorry, the name mistake is ours. " : upset ? "Sorry it didn't feel right. " : ""}${name ? `${name}, our` : "Our"} design team will make this ${what} change to ${biz ? `the ${biz} preview` : "your preview"} properly.`,
      "I'm sending them your request right now, and they'll connect with you here in this chat soon.",
    ],
    hi: [
      `${ourMistake ? "माफ़ कीजिए, नाम में गलती हमारी है। " : upset ? "माफ़ कीजिए, यह आपको ठीक नहीं लगा। " : ""}${name ? `${name} जी, ` : ""}${biz ? `${biz} के प्रीव्यू में ` : "प्रीव्यू में "}${what} का बदलाव हमारी डिज़ाइन टीम अच्छे से करेगी।`,
      "मैं आपकी रिक्वेस्ट अभी टीम को भेज रही हूँ; वे इसी चैट में आपसे जल्दी जुड़ेंगे।",
    ],
    gu: [
      `${ourMistake ? "માફ કરશો, નામમાં ભૂલ અમારી છે. " : upset ? "માફ કરશો, આ તમને બરાબર ન લાગ્યું. " : ""}${name ? `${name}, ` : ""}${biz ? `${biz} ના પ્રિવ્યૂમાં ` : "પ્રિવ્યૂમાં "}${what} નો ફેરફાર અમારી ડિઝાઇન ટીમ સારી રીતે કરશે.`,
      "હું તમારી રિક્વેસ્ટ હમણાં જ ટીમને મોકલી રહી છું; તેઓ આ જ ચેટમાં તમારો જલ્દી સંપર્ક કરશે.",
    ],
  };
  return L[lang] || L.en;
}
/** The handoff sentence alone (added by code when a model reply about a change forgot it). */
const LINE = {
  hiR: "Yeh badlav hamari team karegi: main abhi unhe bhej rahi hoon, woh isi chat me aapse jaldi connect karenge.",
  en: "Our design team will make this change: I'm sending them your request now, and they'll connect with you here soon.",
};
export const handoffLine = (lang = "hiR") => LINE[lang] || handoffBubbles({ lang })[1];
/** Does a reply already tell them the team takes the change? */
export const saysHandoff = (text = "") => /\b(team|designers?)\b[^.!?]{0,60}\b(bhej|send|connect|karegi|karenge|will|bol\s+rahi|bata\s+rahi)|\b(bhej|send\w*)\b[^.!?]{0,40}\bteam\b|टीम[^।]{0,40}(भेज|जुड़|करेगी)|ટીમ[^.]{0,40}(મોકલ|સંપર્ક|કરશે)/i.test(String(text));
