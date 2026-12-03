// Devanagari -> Roman Hindi the way people type it in chat ("abhi", "aapki site", "dekhte hain"), for a reader who types
// Latin letters. No library on purpose. Used by brain.mjs (a Devanagari bubble that survived the retry, when they type
// Roman Hindi) and research.mjs (a name spoken in a voice note, searched in Latin letters).
// Understand-cases 2026-12-03 17:15: the old letter-by-letter version wrote "abhee Google par sarch karake aapakee saait
// dekhate hain": every inherent "a" was kept inside words and loanwords were spelt out letter by letter.

const CONS = { "क": "k", "ख": "kh", "ग": "g", "घ": "gh", "ङ": "n", "च": "ch", "छ": "chh", "ज": "j", "झ": "jh", "ञ": "n",
  "ट": "t", "ठ": "th", "ड": "d", "ढ": "dh", "ण": "n", "त": "t", "थ": "th", "द": "d", "ध": "dh", "न": "n", "प": "p", "फ": "ph",
  "ब": "b", "भ": "bh", "म": "m", "य": "y", "र": "r", "ल": "l", "व": "v", "श": "sh", "ष": "sh", "स": "s", "ह": "h", "ळ": "l" };
// Consonant + nukta (NFC keeps them as two code points).
const NUKTA = { "क": "q", "ख": "kh", "ग": "g", "ज": "z", "ड": "d", "ढ": "dh", "फ": "f", "य": "y" };
const VOW = { "अ": "a", "आ": "aa", "इ": "i", "ई": "ee", "उ": "u", "ऊ": "oo", "ऋ": "ri", "ए": "e", "ऐ": "ai", "ओ": "o", "औ": "au", "ऑ": "o", "ऍ": "e" };
const MATRA = { "ा": "aa", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo", "ृ": "ri", "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ॉ": "o", "ॅ": "e" };

// Whole words people always type the same way: everyday Hindi words and the English loanwords of this chat (a voice
// note transcript writes "साइट", "सर्च", "पोर्टफोलियो"). Also the list of "not a name" words for research.mjs.
export const COMMON = {
  // English loanwords
  "साइट": "site", "वेबसाइट": "website", "सर्च": "search", "गूगल": "Google", "प्रीव्यू": "preview", "पोर्टफोलियो": "portfolio",
  "लिंक": "link", "ऑनलाइन": "online", "बिज़नेस": "business", "बिजनेस": "business", "ऑर्डर": "order", "पेमेंट": "payment",
  "एडवांस": "advance", "अपडेट": "update", "चेक": "check", "डिज़ाइन": "design", "डिजाइन": "design", "पेज": "page", "फोटो": "photo",
  "फ़ोटो": "photo", "वीडियो": "video", "इंस्टाग्राम": "Instagram", "इंस्टा": "Insta", "व्हाट्सऐप": "WhatsApp", "व्हाट्सएप": "WhatsApp",
  "प्रोजेक्ट": "project", "प्रोजेक्ट्स": "projects", "रिज्यूमे": "resume", "रेज़्यूमे": "resume", "स्क्रीनशॉट": "screenshot",
  "इम्प्रूवमेंट": "improvement", "इंप्रूवमेंट": "improvement", "ऑलरेडी": "already", "कॉन्टैक्ट": "contact", "बटन": "button",
  "डोमेन": "domain", "होस्टिंग": "hosting", "पैकेज": "package", "प्राइस": "price", "क्लाइंट": "client", "क्लाइंट्स": "clients",
  "कस्टमर": "customer", "कस्टमर्स": "customers", "मार्केटिंग": "marketing", "रील": "reel", "रील्स": "reels", "ऐप": "app",
  "स्किल्स": "skills", "डेवलपर": "developer", "रिक्रूटर": "recruiter", "रिक्रूटर्स": "recruiters", "प्रोफाइल": "profile",
  "प्रोफ़ाइल": "profile", "होम": "home", "मोबाइल": "mobile", "ईमेल": "email", "फ्री": "free", "टीम": "team", "दैट": "that",
  "लाइक": "like", "बट": "but", "अकॉर्डिंग": "according", "ओके": "ok", "सेक्शन": "section", "टेम्पलेट": "template", "लाइन": "line",
  "लिंक्डइन": "LinkedIn", "गिटहब": "GitHub", "जॉब": "job", "इंटरव्यू": "interview", "रिव्यू": "review", "रिव्यूज़": "reviews",
  // everyday Hindi
  "है": "hai", "हैं": "hain", "हूँ": "hoon", "हूं": "hoon", "हो": "ho", "था": "tha", "थी": "thi", "थे": "the", "में": "mein",
  "मैं": "main", "नहीं": "nahi", "ना": "na", "भी": "bhi", "ही": "hi", "की": "ki", "का": "ka", "के": "ke", "को": "ko", "से": "se",
  "पे": "pe", "पर": "par", "जी": "ji", "क्या": "kya", "क्यों": "kyun", "क्यूं": "kyun", "यह": "yeh", "वह": "woh", "ये": "ye",
  "वो": "wo", "और": "aur", "या": "ya", "पहले": "pehle", "बाद": "baad", "अभी": "abhi", "कभी": "kabhi", "सभी": "sabhi",
  "दोनों": "dono", "आप": "aap", "आपकी": "aapki", "आपका": "aapka", "आपके": "aapke", "आपको": "aapko", "आपने": "aapne",
  "हम": "hum", "हमारी": "hamari", "हमारा": "hamara", "हमारे": "hamare", "मेरा": "mera", "मेरी": "meri", "मेरे": "mere",
  "मुझे": "mujhe", "मैंने": "maine", "मेने": "maine", "तो": "to", "कि": "ki", "कर": "kar", "करके": "karke", "करें": "karein",
  "करते": "karte", "करती": "karti", "करना": "karna", "करो": "karo", "कीजिए": "kijiye", "कीजिये": "kijiye", "दीजिए": "dijiye",
  "दीजिये": "dijiye", "लीजिए": "lijiye", "लीजिये": "lijiye", "चाहिए": "chahiye", "चाहिये": "chahiye", "बताइए": "bataiye",
  "बताइये": "bataiye", "बताओ": "batao", "बहुत": "bahut", "अच्छा": "accha", "अच्छी": "acchi", "अच्छे": "acche", "ठीक": "theek",
  "सकते": "sakte", "सकती": "sakti", "सकता": "sakta", "रहे": "rahe", "रही": "rahi", "रहा": "raha", "लिए": "liye", "लिये": "liye",
  "किए": "kiye", "किया": "kiya", "गए": "gaye", "गई": "gayi", "गया": "gaya", "नया": "naya", "नई": "nayi", "नए": "naye",
  "थोड़ा": "thoda", "थोड़ी": "thodi", "ज़्यादा": "zyada", "ज्यादा": "zyada", "कैसे": "kaise", "कैसा": "kaisa", "कैसी": "kaisi",
  "कहाँ": "kahan", "कहां": "kahan", "यहाँ": "yahan", "यहां": "yahan", "वहाँ": "wahan", "वहां": "wahan", "हाँ": "haan", "हां": "haan",
  "एक": "ek", "दो": "do", "बस": "bas", "सब": "sab", "कुछ": "kuch", "लोग": "log", "लोगों": "logon", "काम": "kaam", "पैसे": "paise",
  "पैसा": "paisa", "दिन": "din", "बात": "baat", "सही": "sahi", "शायद": "shayad", "ज़रूर": "zaroor", "जरूर": "zaroor",
  "नमस्ते": "namaste", "वाला": "wala", "वाली": "wali", "वाले": "wale", "अपना": "apna", "अपनी": "apni", "अपने": "apne",
  "उसका": "uska", "उसकी": "uski", "उसके": "uske", "इसका": "iska", "इसकी": "iski", "इसके": "iske", "इसमें": "isme",
  "उसमें": "usme", "देखिए": "dekhiye", "देखिये": "dekhiye", "देखो": "dekho", "खुद": "khud", "ख़ुद": "khud", "साथ": "saath",
  "लेकिन": "lekin", "जैसे": "jaise", "क्योंकि": "kyunki", "मदद": "madad", "यकीन": "yakeen", "यक़ीन": "yakeen", "अगर": "agar",
  "जब": "jab", "तब": "tab", "चलिए": "chaliye", "बिल्कुल": "bilkul", "बिलकुल": "bilkul", "ज़रा": "zara", "जरा": "zara",
  "लगता": "lagta", "लगती": "lagti", "लगा": "laga", "लगी": "lagi", "मिल": "mil", "मिलेगा": "milega", "बना": "bana", "बनाऊ": "banau",
  "बनाऊं": "banaun", "बनाऊँ": "banaun", "बनवाऊ": "banwau", "बनवाऊं": "banwaun", "बनवाऊँ": "banwaun", "बनवा": "banwa",
  "नाम": "naam", "दुकान": "dukaan", "शॉप": "shop", "कंपनी": "company", "ब्रांड": "brand", "वैसे": "waise", "ऐसे": "aise", "सच": "sach", "आइए": "aaiye", "धन्यवाद": "dhanyavaad", "शुक्रिया": "shukriya",
};

const DV_LETTER = /[ऀ-ॣॱ-ॿ]/;
const isLabial = (r) => /^(p|ph|b|bh|m)/.test(r || "");

/** One Devanagari word -> Roman Hindi. */
export function romanWord(w) {
  if (COMMON[w]) return COMMON[w];
  const chars = [...w];
  const ak = [];
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (CONS[ch] !== undefined) {
      let c = CONS[ch];
      if (chars[i + 1] === "़") { c = NUKTA[ch] ?? c; i++; }
      const nx = chars[i + 1];
      if (nx === "्") { ak.push({ c, v: "" }); i++; } else if (MATRA[nx]) { ak.push({ c, v: MATRA[nx] }); i++; } else ak.push({ c, v: null });
    } else if (VOW[ch]) ak.push({ c: "", v: VOW[ch], indep: true });
    else if (ch === "ं" || ch === "ँ") { if (ak.length) ak[ak.length - 1].nasal = true; else ak.push({ raw: "n" }); }
    else if (ch === "ः") { if (ak.length) ak[ak.length - 1].h = true; }
    else if (ch === "़" || ch === "्") { /* stray sign */ }
    else ak.push({ raw: ch });
  }
  // Hindi drops the inherent "a" at the end of a word, and inside it between a vowel and a consonant that has its own
  // vowel (right to left: "समझते" samajhte, "करके" karke, "शिवम" shivam, "देखते" dekhte).
  const has = (a) => !!a && !a.raw && (a.v === null ? !a.drop : a.v !== "");
  const isC = (a) => !!a && !a.raw && !a.indep;
  const last = ak.length - 1;
  if (last > 0 && ak[last].v === null && !ak[last].nasal) ak[last].drop = true;
  for (let i = last - 1; i >= 1; i--) {
    const a = ak[i];
    if (a.v === null && !a.nasal && !a.raw && has(ak[i - 1]) && isC(ak[i + 1]) && has(ak[i + 1])) a.drop = true;
  }
  let out = "";
  for (let i = 0; i < ak.length; i++) {
    const a = ak[i];
    if (a.raw) { out += a.raw; continue; }
    let c = a.c;
    // "व" after a consonant reads "w" (banwana, swagat); "v" elsewhere (shivam, vakeel).
    if (c === "v" && i > 0 && isC(ak[i - 1]) && !has(ak[i - 1])) c = "w";
    // An independent "ए" after a vowel: लिए liye, जाए jaaye.
    let v = a.v === null ? (a.drop ? "" : "a") : a.v;
    if (a.indep && i > 0 && has(ak[i - 1]) && v === "e") v = "ye";
    out += c + v + (a.nasal ? (isLabial(ak[i + 1]?.c) ? "m" : "n") : "") + (a.h ? "h" : "");
  }
  // How people type the ends of words: अभी abhi (not abhee), पैसा paisa, कहीं kahin; च्च / च्छ as "cch".
  if (out.length > 3) out = out.replace(/ee$/, "i").replace(/een$/, "in").replace(/aa$/, "a");
  return out.replace(/chchh/g, "cchh").replace(/chch/g, "cch");
}

/** Devanagari text -> Roman Hindi; Latin words, tokens, links, emoji and punctuation stay as they are. */
export function toRomanHindi(s) {
  const t = String(s).normalize("NFC");
  const startsDv = DV_LETTER.test(t.trim().charAt(0));
  let out = t.replace(/[ऀ-ॣॱ-ॿ]+/g, (w) => romanWord(w))
    .replace(/[।॥]/g, ".")
    .replace(/[०-९]/g, (d) => String("०१२३४५६७८९".indexOf(d)));
  // A sentence that started in Devanagari starts with a capital letter now ("Dekhte hain, ...").
  if (startsDv) out = out.replace(/^(\s*)([a-z])/, (_, sp, ch) => sp + ch.toUpperCase());
  return out.replace(/([.!?]\s+)([a-z])/g, (_, p, ch) => p + ch.toUpperCase());
}
