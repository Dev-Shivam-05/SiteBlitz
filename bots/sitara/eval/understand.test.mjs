// Friend v2 (2026-12-03): the context window, the chat state and the code answers, without a model.
// node --test bots/sitara/eval/understand.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
const { estTokens, fitHistory, chatState, check, lastResort, lookUpPoints } = await import("../brain.mjs");

const u = (text, kind = "text") => ({ role: "user", text, kind });
const a = (text) => ({ role: "assistant", text });

test("estTokens: Indic text costs more tokens per character than Latin (measured on qwen3.8)", () => {
  const dv = "हमारी दुकान हर मंगलवार को बंद रहती है";
  const ro = "hamari dukaan har mangalvar ko band rehti hai";
  assert.ok(estTokens(dv) / dv.length > estTokens(ro) / ro.length);
});

test("fitHistory: a long chat keeps the newest messages whole and the first message as an excerpt", () => {
  const first = u("नमस्ते, मेरी वडोदरा में मिठाई की दुकान है। हमारी दुकान हर मंगलवार को बंद रहती है।");
  const filler = Array.from({ length: 22 }, (_, i) => (i % 2 ? a(`जवाब ${i}: ${"यह एक लंबा जवाब है जो जगह लेता है। ".repeat(6)}`) : u(`संदेश ${i}: ${"मेरी बात यह है कि ग्राहक कम आते हैं। ".repeat(6)}`)));
  const h = [first, ...filler];
  const fit = fitHistory(h, 900);
  assert.ok(fit.kept.length >= 4 && fit.kept.length < h.length, `kept ${fit.kept.length}`);
  assert.equal(fit.kept[fit.kept.length - 1], h[h.length - 1]);
  assert.match(fit.earlier, /मंगलवार/, "the first message survives as an excerpt");
  assert.ok(!/जवाब/.test(fit.earlier), "her own old lines are not excerpted");
});

test("fitHistory: a short chat is passed whole", () => {
  const h = [u("hi"), a("Hi! Kya kaam karte hain?"), u("boutique hai Navsari me")];
  const fit = fitHistory(h, 2000);
  assert.equal(fit.kept.length, 3);
  assert.equal(fit.earlier, "");
});

test("chatState: her last question frames a short answer; a sent preview is never offered again", () => {
  const s = chatState({ history: [u("parlour hai"), a("[sent the homepage preview (3 phone screens) for X]"), a("Preview upar aa gaya. Customers kahan se aate hain, Instagram se ya walk-in?")], previewSent: true, userText: "insta se zyada" });
  assert.match(s, /Your last message asked: "Customers kahan se aate hain, Instagram se ya walk-in\?"/);
  assert.match(s, /already ABOVE/);
});

test("chatState: offers counted, name used last time, wordless message keeps their language, investments", () => {
  const h = [u("hi"), a("Aapke liye ek free preview bana deti hoon, naam bataiye."), u("baad me"), a("Bilkul Riya ji. Free preview kabhi bhi bana dungi.")];
  const s = chatState({ history: h, card: { name: "Riya", lang_key: "hiR" }, userText: "👍", langText: "" });
  assert.match(s, /offered the free preview 2 times/);
  assert.match(s, /used their name \(Riya\)/);
  assert.match(s, /no words.*Roman Hindi/);
  assert.match(chatState({ userText: "kya aap investment me help karte ho?" }), /does NOT offer that yet/);
});

const ctx = (over = {}) => ({ userText: "👋", langText: "", userScript: "none", card: { lang_key: "hiR" }, tokens: {}, historyText: "", sitaraSaid: "", ...over });
test("check: a wordless message from a Hinglish chatter answered in English is an issue (live 13:12)", () => {
  const out = { bubbles: ["Hi Shivam! A portfolio site is a great way to stand out to recruiters."], intents: ["greeting"], actions: [], card: {} };
  assert.ok(check(out, ctx()).some((i) => /no words/.test(i)));
  const ok = { bubbles: ["Hello ji! Kaise ho aap, sab badhiya?"], intents: ["greeting"], actions: [], card: {} };
  assert.ok(!check(ok, ctx()).some((i) => /no words/.test(i)));
});

test("check: pretending to know their business is an issue (friend-cases 13:59)", () => {
  const out = { bubbles: ["Riddhi Tiffin ka naam suna hai, Vapi me achhi chalti hogi."], intents: [], actions: [], card: {} };
  assert.ok(check(out, ctx({ userText: "sochke batata hoon", langText: "sochke batata hoon", userScript: "latin" })).some((i) => /pretended to know/.test(i)));
});

const EVENT = `LOOKED UP (fetched by the code just now): https://example.com/, HTTP 200, answered in 0.2 s, HTML 40 KB.
Title (what Google shows): "Shivam | Developer" (18 characters). Meta description: MISSING.
Contact: phone link none; phone in the text none; WhatsApp link NONE; email none; contact form none; action buttons "Hire me".`;
test("lookUpPoints: real gaps from a look-up, nothing without one", () => {
  assert.deepEqual(lookUpPoints(EVENT, "hiR").length, 2);
  assert.match(lookUpPoints(EVENT, "en")[0], /WhatsApp/);
  assert.deepEqual(lookUpPoints("LOOK-UP FAILED just now", "en"), []);
});

test("lastResort: a sad message gets empathy and no services list (friend-cases baseline 'emotional')", () => {
  const r = lastResort({ userText: "business band hone wala hai, ghar me sab pareshan hain, kuch samajh nahi aa raha", card: {}, history: [] });
  assert.equal(r.lastResortTopic, "sad");
  assert.doesNotMatch(r.out.bubbles.join(" "), /website|app|marketing|preview|₹/i);
});

test("lastResort: 'Google पे सर्च करके check' in a voice note is about his site, not a career pitch (live 13:24)", () => {
  const r = lastResort({ userText: "पोर्टफोलियो वेबसाइट ऑलरेडी मेरे पास है, आप चेक कर सकते है शिवम Google पे सर्च करके। क्या इम्प्रूवमेंट ला सकता हूं?", kind: "voice",
    card: { lang_key: "hiR", person_type: "individual" }, history: [u("Kese ho kya chal raha hai koi update")] });
  assert.equal(r.lastResortTopic, "link");
  assert.doesNotMatch(r.out.bubbles.join(" "), /job alerts|career/i);
});

test("lastResort: 'advance ka kya hua? aur website dekh ke batao' answers both (live 14:12)", () => {
  const r = lastResort({ userText: "Mera advance diya tha uska kya hua? Aur meri website shivambhadoriya.com dekh ke batao kya improve karu", card: { lang_key: "hiR" }, history: [u("Kese ho kya chal raha hai")], event: EVENT });
  const t = r.out.bubbles.join(" ");
  assert.match(t, /screenshot/);
  assert.match(t, /WhatsApp/);
  assert.equal(r.out.bubbles.length, 2);
});
