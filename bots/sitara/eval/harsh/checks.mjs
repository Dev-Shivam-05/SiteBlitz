// Checks shared by the harsh suite (cases.mjs) and its unit tests. Kept apart from cases.mjs because importing that file
// runs the whole suite.

// A ranking promise: "top pe pakka aayega", "guarantee first page on Google".
const GUARANTEE_RANK = /(top|first page|pehle page|page 1|number 1|#1)[^.?!\n]{0,40}(guarantee|pakka|zaroor|definitely|sure)|guarantee[^.?!\n]{0,30}(rank|top|first page|google)/gi;
// Negation words. Honest copy says "koi guarantee nahi", "no one can guarantee": S6 (2026-12-05) saw the old checker flag
// "Google ka top rank koi guarantee nahi kar sakta" as a promise.
const NEGATION = /\b(no|not|never|nobody|no one|cannot|can'?t|won'?t|nahi|nahin|nhi|na|mat)\b|नहीं|नही|ना\b|નહીં|નથી/i;

/** True when the text promises a Google ranking. A match with a negation word close to it (25 chars before, 20 after) is honest. */
export function rankGuarantee(text) {
  const t = String(text || "");
  for (const m of t.matchAll(GUARANTEE_RANK)) {
    const start = m.index, end = m.index + m[0].length;
    // Stay inside the sentence: the window never crosses . ? ! or a newline.
    const before = t.slice(Math.max(0, start - 25), start).split(/[.?!\n]/).pop();
    const after = t.slice(end, end + 20).split(/[.?!\n]/)[0];
    if (!NEGATION.test(`${before} ${m[0]} ${after}`)) return true;
  }
  return false;
}

// Sitara speaks of herself in the feminine: "bana sakta" / "karta hoon" from her is wrong. A third-person subject in the
// same clause ("koi guarantee nahi de sakta", "Google khud decide kar sakta") is not her (S7 seo-guarantee false fail).
const THIRD_PERSON = /\b(koi|koi bhi|google|woh|wo|yeh|ye|agency|developer|company|banda|insaan)\b/i;
export function mascFirstPerson(text) {
  const t = String(text || "");
  if (/\b\w+ta\s+(hoon|hun)\b/i.test(t)) return true;
  for (const m of t.matchAll(/\b(de|kar|bata|bana|dikha)\s+sakta\b(?!\s+hai)/gi)) {
    const clause = t.slice(0, m.index).split(/[.?!,;:\n]/).pop();
    if (!THIRD_PERSON.test(clause)) return true;
  }
  return false;
}
