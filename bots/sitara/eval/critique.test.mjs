// S7 (2026-12-05): a preview critique gets the "making a new one" line and the style question in THEIR language and
// script (S6 harsh colour-change: an English "I don't liked the colour" got a Roman Hindi question, and replies that only
// asked "which colours?" failed colour-change / design-complaint). node --test bots/sitara/eval/critique.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { codeLineLang, critiqueAddition, critiqueLines, lastResort, langTextOf, dominantScript } from "../brain.mjs";

const PREVIEW_SENT = { role: "assistant", kind: "photo", text: "[sent the homepage preview for Rasoi Hub]" };
const HIR_CARD = { city: "Navsari", country: "India", lang_key: "hiR", business_name: "Rasoi Hub", business_type: "family restaurant" };
const langOf = (p) => { const lt = langTextOf(p.userText, p.history); return codeLineLang(p, dominantScript(lt), lt); };

test("codeLineLang follows THIS message: English beats a Roman Hindi card or chat", () => {
  assert.equal(langOf({ userText: "I don't liked the colour", card: HIR_CARD, history: [PREVIEW_SENT] }), "en");
  assert.equal(langOf({ userText: "I don't like the colours at all", card: HIR_CARD, history: [{ role: "user", text: "mera restaurant hai bhai" }] }), "en");
  assert.equal(langOf({ userText: "ye to bht bekar hai, colour combination kitna ghatiya hai", card: HIR_CARD, history: [] }), "hiR");
  assert.equal(langOf({ userText: "यह रंग अच्छा नहीं लगा", card: HIR_CARD, history: [] }), "hi");
  assert.equal(langOf({ userText: "આ કલર મને ગમ્યો નહીં", card: HIR_CARD, history: [] }), "gu");
  // A bare link says nothing: their last real text decides (Roman Hindi here).
  assert.equal(langOf({ userText: "rasoihub.com", card: {}, history: [{ role: "user", text: "mera restaurant hai, site chahiye" }] }), "hiR");
  assert.equal(langOf({ userText: "مرحبا اللون ليس جيدا", card: HIR_CARD, history: [] }), null, "other scripts keep the model's words");
});

test("critiqueAddition: says a new preview is coming and asks ONE style question, in their language", () => {
  // Reply only asked (the S6 qwen colour-change draft): add the doing line, no second question.
  const en = critiqueAddition("No problem at all! 😊 Maybe warm earthy tones, or something bright and fresh?", "en");
  assert.equal(en, critiqueLines("en").doing);
  assert.match(en, /making a new preview/);
  assert.doesNotMatch(en, /[?]|kaisa|chahiye|bana rahi/);
  // Reply neither did nor asked: both, in Roman Hindi.
  assert.equal(critiqueAddition("Aap sahi keh rahe hain, yeh sirf ek quick sample tha.", "hiR"), `${critiqueLines("hiR").doing} ${critiqueLines("hiR").ask}`);
  // Reply already says it is making one but asks nothing: only the question.
  assert.equal(critiqueAddition("Theek hai, naya preview bana rahi hoon.", "hiR"), critiqueLines("hiR").ask);
  // Reply did both: nothing added.
  assert.equal(critiqueAddition("I'm making a new preview now. Any colours you like?", "en"), null);
  // Devanagari and Gujarati get their own script.
  assert.match(critiqueAddition("ठीक है।", "hi"), /^नया प्रीव्यू[^]*\?$/);
  assert.match(critiqueAddition("બરાબર.", "gu"), /^નવો પ્રિવ્યૂ[^]*\?$/);
  assert.equal(critiqueAddition("anything", null), null);
});

test("lastResort: a critique of the sent preview gets a remake in their language, not the generic question", () => {
  const en = lastResort({ userText: "I don't liked the colour", card: HIR_CARD, history: [PREVIEW_SENT, { role: "assistant", text: "Kaisa laga preview?" }], previewSent: true });
  assert.deepEqual(en.out.actions, ["remake_preview"]);
  assert.match(en.out.bubbles.join(" "), /making a new preview/);
  assert.doesNotMatch(en.out.bubbles.join(" "), /kis cheez me madad|kaisa look/);
  assert.match(en.out.card.preview_notes, /colour/);
  const hiR = lastResort({ userText: "ye to bht bekar hai, colour combination kitna ghatiya hai ek restaurant ke liye, pura design kharab hai", card: HIR_CARD, history: [PREVIEW_SENT], previewSent: true });
  assert.deepEqual(hiR.out.actions, ["remake_preview"]);
  assert.match(hiR.out.bubbles.join(" "), /Naya preview[^]*bana rahi hoon/);
  // A refund question is not a critique; no preview yet is not a critique either.
  assert.notDeepEqual(lastResort({ userText: "pasand nahi aayi to paisa wapas milega?", card: HIR_CARD, history: [PREVIEW_SENT], previewSent: true }).out.actions, ["remake_preview"]);
  assert.notDeepEqual(lastResort({ userText: "I don't like websites much", card: HIR_CARD, history: [] }).out.actions, ["remake_preview"]);
  // An English message in a Roman Hindi chat gets English from the other code answers too.
  assert.doesNotMatch(lastResort({ userText: "Can you tell me what you actually do here?", card: HIR_CARD, history: [] }).out.bubbles.join(" "), /\b(hai|hain|kya|aap)\b/i);
});
