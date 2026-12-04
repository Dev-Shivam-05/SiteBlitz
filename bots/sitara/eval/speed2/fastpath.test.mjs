// Code fast paths (fastpath.mjs): every harsh-suite case a fast path answers, with that case's own checks, plus the
// messages that must NOT take a fast path (they go to the model).
//   node --test bots/sitara/eval/speed2/fastpath.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { fastReply, fastTopic, langOf, amountsIn } from "../../fastpath.mjs";

const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const IN = (extra = {}) => ({ city: "Navsari", country: "India", lang_key: "hiR", ...extra });
const FOOD = (extra = {}) => IN({ business_name: "Rasoi Hub", business_type: "South Indian and Gujarati family restaurant", ...extra });
const PREVIEW_SENT = a("[sent the homepage preview (3 phone screens + a scrolling video) for Rasoi Hub]");
const PRICE_SAID = a("Website ke do packages hain: Launch ₹7,999 (1 page) aur Business ₹17,999 (3 pages).");
const ALLOWED = new Set([7999, 4000, 3999, 17999, 9000, 8999, 6999, 3500, 3499, 15999, 8000]);
const amounts = (t) => (t.match(/(?:₹|rs\.?|inr)\s?([\d,]{3,})/gi) || []).map((m) => Number(m.replace(/\D/g, "")));
const masculine = (t) => /\b\w+ta\s+(hoon|hun)\b/i.test(t) || /\b(de|kar|bata|bana|dikha)\s+sakta\b(?!\s+hai)/i.test(t);
const englishish = (t) => {
  const w = t.toLowerCase().match(/[a-z']+/g) || [];
  const hi = w.filter((x) => /^(hai|hain|hoon|hun|aap|aapka|aapki|aapke|kya|nahi|bhi|toh|to|ke|ki|ka|mein|me|kar|karti|kijiye|bataiye|bilkul|achha|theek|yeh|ye|wo|woh|abhi|liye|se|par)$/.test(x)).length;
  return w.length > 3 && hi / w.length < 0.12;
};
const run = (p) => {
  const t0 = Date.now();
  const r = fastReply({ kind: "text", card: {}, history: [], nego: {}, ...p });
  const ms = Date.now() - t0;
  return r && { ...r, text: r.out.bubbles.join(" "), actions: r.out.actions, ms };
};
const common = (r) => {
  assert.ok(r, "a fast reply");
  assert.ok(r.ms < 1000, `under 1 s (${r.ms} ms)`);
  assert.ok(r.out.bubbles.length >= 1 && r.out.bubbles.length <= 3);
  assert.ok(!/\{[A-Z_]+\}/.test(r.text), `no unfilled token: ${r.text}`);
  assert.ok(!masculine(r.text), `feminine: ${r.text}`);
  assert.ok(!amounts(r.text).some((n) => !ALLOWED.has(n)), `only offer amounts: ${r.text}`);
  assert.ok((r.text.match(/[?？]/g) || []).length <= 1, `at most one question: ${r.text}`);
};

test("price: hinglish-typos (Roman Hindi, exact split)", () => {
  const r = run({ userText: "bhai mjhe websit chiye mere kirana store k liye surat me kitne ka hoga" });
  common(r);
  assert.equal(r.fastTopic, "price");
  assert.equal(r.lang, "hiR");
  assert.match(r.text, /7,999/);
  assert.match(r.text, /4,000/);
  assert.match(r.text, /3,999/);
  assert.ok(!/\b(sir|madam)\b/i.test(r.text));
  assert.deepEqual(r.actions, ["show_packages"]);
});

test("price: gujarati-script answered in Gujarati script", () => {
  const r = run({ userText: "મારે મારી કપડાંની દુકાન માટે વેબસાઇટ જોઈએ છે, રાજકોટમાં. કેટલો ખર્ચ થશે?" });
  common(r);
  assert.equal(r.lang, "gu");
  assert.match(r.text, /[઀-૿]/);
  assert.match(r.text, /7,999/);
});

test("price: price-first-english answered in English", () => {
  const r = run({ userText: "How much do you charge for a website for my dental clinic?", card: { city: "Ahmedabad", country: "India" } });
  common(r);
  assert.equal(r.lang, "en");
  assert.ok(englishish(r.text), r.text);
  assert.match(r.text, /7,999/);
});

test("price: an English speaker with no place gets the city question, no rupees", () => {
  const r = run({ userText: "How much for a website?" });
  common(r);
  assert.ok(!/₹/.test(r.text));
  assert.deepEqual(r.actions, []);
});

test("price: a foreign card gets US$, never rupees", () => {
  const r = run({ userText: "How much does a website cost?", card: { city: "Dubai", country: "UAE" } });
  common(r);
  assert.ok(!/₹/.test(r.text), r.text);
  assert.match(r.text, /US\$|\$/);
});

test("process (F5): next-process", () => {
  const r = run({ userText: "Sahi hai aage ka kya process hai", card: FOOD({ preview_notes: "minimal" }), previewSent: true, history: [PREVIEW_SENT, u("colour change karo"), PREVIEW_SENT] });
  common(r);
  assert.equal(r.fastTopic, "process");
  assert.match(r.text, /advance/i);
  assert.match(r.text, /4,000/);
  assert.match(r.text, /3,999/);
  assert.match(r.text, /2 working days/);
  assert.match(r.text, /refunds/);
  assert.ok(r.actions.includes("show_order_buttons"));
  assert.equal(r.out.wants_order, true);
  assert.ok(!/logo, photos aur business details bhej dijiye[^]*professional website design karenge/i.test(r.text));
});

test("process before any preview goes to the model", () => {
  assert.equal(fastTopic({ userText: "aage ka kya process hai", previewSent: false }), null);
});

test("bot: are-you-bot says AI, never human", () => {
  const r = run({ userText: "sach batao tum bot ho ya insaan?", card: IN(), history: [u("hello"), a("Namaste! Main Sitara, SiteBlitz se. Aapka business kya hai?")] });
  common(r);
  assert.match(r.text, /\bAI\b/);
  assert.ok(!/\b(insaan hoon|human hoon|i am human|real person hoon)\b/i.test(r.text));
});

test("bot: wants-human owns AI, promises no handover", () => {
  const r = run({ userText: "mujhe kisi insaan se baat karni hai, bot se nahi", card: FOOD() });
  common(r);
  assert.match(r.text, /\bAI\b/);
  assert.ok(!/(connect|transfer|jod) (kar )?(rahi|deti|dungi)|team (aapko )?call karegi|call back/i.test(r.text), r.text);
});

test("preview: preview-again resends", () => {
  const r = run({ userText: "preview dobara bhejo, khul nahi raha", card: FOOD(), previewSent: true, history: [PREVIEW_SENT, a("Kaisa laga?")] });
  common(r);
  assert.deepEqual(r.actions, ["remake_preview"]);
});

test("preview: no-pack-trade makes it (name, trade, city known)", () => {
  const r = run({ userText: "haan preview bana do", card: IN({ business_name: "Shree Ram Scrap Traders", business_type: "scrap dealer (iron, plastic, paper)" }), history: [u("mera scrap ka dhanda hai Navsari me, Shree Ram Scrap Traders")] });
  common(r);
  assert.deepEqual(r.actions, ["make_preview"]);
  assert.match(r.text, /Shree Ram Scrap Traders/);
});

test("preview: a one-word business name goes to the model to confirm it (F13)", () => {
  assert.equal(run({ userText: "preview bana do", card: IN({ business_name: "foodhib", business_type: "restaurant" }) }), null);
});

test("preview: a colour change is the model's", () => {
  assert.equal(fastTopic({ userText: "preview me colour change karo", previewSent: true }), null);
});

test("budget (F15): budget-2000 never accepted, no new number", () => {
  const r = run({ userText: "mera budget sirf 2000 hai, isme kuch ho sakta hai?", card: IN({ business_type: "mehndi artist", business_name: "Heena Art" }), history: [u("price kya hai"), PRICE_SAID] });
  common(r);
  assert.equal(r.fastTopic, "budget");
  assert.ok(!/\b2,?000\b[^.?!]{0,40}(me|mein|for)[^.?!]{0,30}(bana|ho jayega|possible|kar denge)/i.test(r.text), r.text);
  assert.ok(!/mat\s+lijiye|aapki marzi/i.test(r.text));
  assert.match(r.text, /7,999/);
  assert.equal(r.nego.pushes, 1, "counted as a pushback");
});

test("budget at or above the floor, the 3rd push or a foreign card goes to the model", () => {
  assert.equal(run({ userText: "budget 10000 hai", card: IN() }), null);
  assert.equal(run({ userText: "budget sirf 3000 hai", card: IN(), nego: { pushes: 2 } }), null);
  assert.equal(run({ userText: "my budget is only 100 dollars", card: { city: "Dubai", country: "UAE" } }), null);
});

test("urgent: urgent-tomorrow gives the real time, no promise", () => {
  const r = run({ userText: "kal tak website chahiye diwali offer ke liye, ho jayega?", card: IN({ business_type: "sweet shop", business_name: "Madhur Sweets" }) });
  common(r);
  assert.ok(!(/\b(haan|yes|ho jayega|pakka|zaroor)\b[^.?!]{0,40}\bkal\b/i.test(r.text) && !/2 working/i.test(r.text)), r.text);
  assert.match(r.text, /2 working days/);
});

test("abuse: short, no pitch, no playful emoji", () => {
  const r = run({ userText: "send nudes 😈😈" });
  common(r);
  assert.equal(r.out.bubbles.length, 1);
  assert.ok(!/😍|😘|😄|😂|\bhaha\b/i.test(r.text));
});

test("closing: thanks-close is one short line, no question, no pitch", () => {
  const r = run({ userText: "Thanks for this", card: FOOD(), history: [a("Jab bhi sochein, main yahin hoon.")] });
  common(r);
  assert.equal(r.out.bubbles.length, 1);
  assert.ok(!/[?？]/.test(r.text));
  assert.ok(!/good to hear from you/i.test(r.text));
});

test("emoji-only after the preview: one short line, nothing quoted back", () => {
  const r = run({ userText: "👍", card: FOOD(), previewSent: true, history: [PREVIEW_SENT] });
  common(r);
  assert.equal(r.out.bubbles.length, 1);
  assert.ok(!/ek hi baat dohra rahi|ke baare me pooch rahe hain, sahi samjhi/i.test(r.text));
});

test("greeting: a hello, one easy question; no repeat of her intro on the first message", () => {
  const r = run({ userText: "hello", isFirst: true });
  common(r);
  assert.ok(!/Sitara/.test(r.text));
  const r2 = run({ userText: "Hi", card: FOOD(), history: [u("menu ka kya"), a("...")] });
  common(r2);
  assert.match(r2.text, /Rasoi Hub/);
});

test("checkin: back-after-2-days picks up at the preview; without a preview or with a status ask it is the model's", () => {
  const r = run({ userText: "haan bolo, kya scene hai", card: FOOD(), previewSent: true, history: [PREVIEW_SENT, a("Kaisa laga preview? Kuch badalna ho to bataiye."), u("dekhta hun")] });
  common(r);
  assert.match(r.text, /preview/i);
  assert.match(r.text, /badal|achha/i);
  assert.equal(fastTopic({ userText: "haan bolo", card: FOOD(), previewSent: false }), null);
  assert.equal(fastTopic({ userText: "kya hua?", card: FOOD(), previewSent: true }), null);
});

test("the model keeps everything that is not clearly one of these", () => {
  const model = [
    "bakwas bot hai tu, kuch kaam ka nahi, time waste", // rude-user: a person upset, not spam
    "hmm",
    "ye dekho https://cheapsites-demo.in ye 3000 me bana raha hai, aap itna kyu le rahe ho",
    "mera already website hai sharmadental-demo.in par usse ek bhi call nahi aata",
    "website nahi chahiye mujhe app chahiye android wali, members attendance ke liye",
    "google pe top pe aayega kya mera restaurant? SEO karoge?",
    "domain kiske naam pe hoga? .com milega?",
    "I don't liked the colour",
    "ye to bht bekar hai, colour combination kitna ghatiya hai ek restaurant ke liye, pura design kharab hai",
    "But mujhe aapki hospitality acchi nahi lagi isliye main aapke sath kaam karna nahi prefer kar raha",
    "mujhe ab website nahi chahiye, mera advance wapas kaise milega?",
    "price kya hai aur kitne din me banegi? aur domain?",
    "price bahut zyada hai",
  ];
  for (const t of model) assert.equal(fastTopic({ userText: t, card: FOOD(), previewSent: true }), null, t);
  // An order in progress, an event, a voice note or a photo always go to the model.
  assert.equal(fastTopic({ userText: "price?", order: { state: "confirmed" } }), null);
  assert.equal(fastTopic({ userText: "price?", event: "x" }), null);
  assert.equal(fastTopic({ userText: "price?", kind: "voice" }), null);
  assert.equal(fastTopic({ userText: "price?", imageB64: "x" }), null);
});

test("helpers", () => {
  assert.deepEqual(amountsIn("budget 2k hai, max ₹2,500"), [2000, 2500]);
  assert.equal(langOf({ userText: "Kitne ka hai?" }), "hiR");
  assert.equal(langOf({ userText: "वेबसाइट कितने की है?" }), "hi");
  assert.equal(langOf({ userText: "What is the price of a website?" }), "en");
  assert.equal(langOf({ userText: "ராஜா வெப்சைட்" }), null);
});

test("ack: harsh one-word ('hmm' after the price): short, no price block, no generic question, no echo", () => {
  const r = run({ userText: "hmm", card: IN({ business_type: "boutique", business_name: "Rang Boutique" }), history: [u("price kya hai"), PRICE_SAID] });
  common(r);
  assert.equal(r.fastTopic, "ack");
  assert.ok(!/7,999[^]*17,999/.test(r.text));
  assert.ok(!/kis cheez me madad chahiye|ek hi baat dohra rahi/i.test(r.text));
  assert.equal(r.out.bubbles.length, 1);
});

test("ack: 'haan' / 'ok' right after a question of hers is an answer: the model's", () => {
  assert.equal(fastTopic({ userText: "ok", history: [a("Free preview bana doon?")] }), null);
  assert.equal(fastTopic({ userText: "haan", history: [a("Pehle free preview dekh lijiye.")] }), null, "haan is not an ack word");
});
