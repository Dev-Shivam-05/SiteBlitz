// Sales mind (2026-12-05): the code-owned stage tracker, the small-talk pivot and the introduction guard.
// node --test bots/sitara/eval/sales.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { salesState, isIntroAsk, isSocial } from "../sales.mjs";
import { check } from "../brain.mjs";

const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const ENGINEER = { name: "Arjun", business_name: "Arjun", business_type: "portfolio", role: "AI Engineer", person_type: "individual", goal: "portfolio site", city: "India", facts: ["arjunbuilds.com"] };
const TALK = [u("Hi"), a("Hey Arjun ji! 👋"), u("Kese ho ?"), a("Badhiya! Aap sunao?"), u("Thik chal raha hai abhi job se aya hun.."), a("Achha, thak gaye honge.")];

test("introduction requests are recognised in Roman Hindi, English, Hindi and Gujarati", () => {
  for (const t of ["Accha aap khud ko introduce nhi karoge ?", "who are you?", "Hi, who are you exactly and what do you do?", "pehle batao aap ho kaun", "आप कौन हो और क्या करती हो?", "તમે કોણ છો? શું કામ કરો છો?", "apne baare me batao"]) assert.ok(isIntroAsk(t), t);
  for (const t of ["kaun si website?", "aap kaise ho", "website kitne ki hai?"]) assert.ok(!isIntroAsk(t), t);
});

test("small talk vs work", () => {
  for (const t of ["Kese ho ?", "Na wahi routine", "kya kar rahi ho?", "hi", "👍"]) assert.ok(isSocial(t), t);
  for (const t of ["website chahiye", "price kya hai?", "mera salon hai Vadodara me", "who are you?", "मुझे वेबसाइट बनवानी है।", "મારે વેબસાઇટ બનાવવી છે.", "Abhi busy hu", "Bot ho kya?", "Please change my colour"]) assert.ok(!isSocial(t), t);
  assert.ok(!isIntroAsk("Introduce me to your designer"));
  assert.ok(isIntroAsk("tame kon cho"));
});

test("the owner's live chat: after the 2nd small-talk message the reply bridges to his work, no price", () => {
  const s = salesState({ card: ENGINEER, history: TALK, userText: "Na wahi routine" });
  assert.equal(s.pivot, true);
  assert.ok(s.social >= 2);
  assert.match(s.line, /bridge to their work or goal/);
  assert.match(s.line, /no price/);
});

test("first hello: no pivot yet", () => {
  const s = salesState({ card: {}, history: [], userText: "hi" });
  assert.equal(s.pivot, false);
  assert.equal(s.stage, "new");
  assert.equal(s.next, "what");
});

test("no pivot on bye / sad, and an ignored bridge is not repeated", () => {
  assert.equal(salesState({ card: ENGINEER, history: TALK, userText: "chalo bye, baad me baat karte hai" }).pivot, false);
  assert.equal(salesState({ card: ENGINEER, history: TALK, userText: "aaj bahut down feel ho raha hai" }).pivot, false);
  const bridged = [...TALK, u("wahi routine"), a("Waise aajkal aapke AI projects me kya chal raha hai?")];
  assert.equal(salesState({ card: ENGINEER, history: bridged, userText: "kuch khaas nahi" }).pivot, false);
  // ...and not two turns later either, while the small talk goes on (one bridge per run).
  assert.equal(salesState({ card: ENGINEER, history: [...bridged, u("kuch khaas nahi"), a("Achha 😊")], userText: "aur batao" }).pivot, false);
  // A bare "haan" to her question is an answer, not small talk.
  assert.equal(salesState({ card: {}, history: [u("hi"), a("Preview bana doon?")], userText: "haan" }).social, 0);
});

test("stages follow the evidence, not the model's label", () => {
  const salon = { business_type: "beauty parlour", business_name: "Saanjh", city: "Vadodara", person_type: "business" };
  assert.equal(salesState({ card: { business_type: "salon" } }).stage, "knowing");
  assert.equal(salesState({ card: salon }).stage, "ready_for_preview");
  // Sent is not seen (round 2): seen once they wrote after it.
  assert.equal(salesState({ card: salon, previewSent: true, history: [a("[sent the homepage preview for Saanjh]")] }).stage, "preview_sent");
  assert.equal(salesState({ card: salon, previewSent: true, history: [a("[sent the homepage preview for Saanjh]"), u("hmm")] }).stage, "preview_seen");
  // Hot interest is not consent; their own "kaise shuru karein?" is.
  assert.equal(salesState({ card: { ...salon, interest: "hot" } }).stage, "ready_for_preview");
  assert.equal(salesState({ card: salon, userText: "theek hai, kaise shuru karein?" }).stage, "ordering");
  assert.equal(salesState({ card: salon, previewSent: true, history: [a("Launch ₹7,999, Business ₹17,999.")] }).stage, "deciding");
  assert.equal(salesState({ card: { ...salon, interest: "said_no" } }).stage, "closed");
  assert.equal(salesState({ card: salon, hasOrder: true }).stage, "customer");
  // A model-written "preview" stage alone does not move anyone.
  assert.equal(salesState({ card: { ...salon, stage: "preview" } }).stage, "ready_for_preview");
});

test("next fact: what is known is never asked; budget and decider wait for price talk", () => {
  const salon = { business_type: "beauty parlour", business_name: "Saanjh", city: "Vadodara", person_type: "business" };
  assert.equal(salesState({ card: salon }).next, "goal");
  assert.equal(salesState({ card: { ...salon, goal: "more bookings" } }).next, "customers");
  // Country alone is not the city (round 2).
  assert.equal(salesState({ card: { business_type: "dental clinic", business_name: "Smile", country: "Canada", goal: "x", audience: "y", channels: ["Google"], worry: "z" } }).next, "city");
  const full = { ...salon, audience: "brides", channels: ["Instagram"], worry: "enquiries do not book", goal: "more bookings", timeline: "before Diwali" };
  assert.equal(salesState({ card: full }).next, null);
  assert.equal(salesState({ card: full, history: [a("Launch ₹7,999.")] }).next, "decider");
});

test("introduction: the STATE asks for a real intro, and saying AI is allowed when asked who she is", () => {
  const s = salesState({ card: ENGINEER, history: TALK, userText: "Accha aap khud ko introduce nhi karoge ?" });
  assert.match(s.line, /THEY ASK WHO YOU ARE/);
  const out = { bubbles: ["Main Sitara hoon, SiteBlitz ki AI advisor 😊", "Aapke AI portfolio me kya dikhana chahte ho?"], intents: [], actions: [], card: {} };
  const issues = check(out, { userText: "Accha aap khud ko introduce nhi karoge ?", card: ENGINEER, tokens: {}, historyText: "", sitaraSaid: "" });
  assert.ok(!issues.some((i) => /called yourself an AI/.test(i)), issues.join(" | "));
  // Unprompted it is still flagged.
  const issues2 = check(out, { userText: "kya chal raha hai", card: ENGINEER, tokens: {}, historyText: "", sitaraSaid: "" });
  assert.ok(issues2.some((i) => /called yourself an AI/.test(i)));
});
