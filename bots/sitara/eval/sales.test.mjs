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
  assert.match(s.line, /bridges to their work or goal/);
  assert.match(s.line, /no price/i);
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
  assert.equal(salesState({ card: salon, previewSent: true, history: [a("[sent the homepage preview for Saanjh]"), u("hmm")] }).stage, "preview_followed_up");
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
  assert.match(s.line, /INTRO: they ask who you are/);
  const out = { bubbles: ["Main Sitara hoon, SiteBlitz ki AI advisor 😊", "Aapke AI portfolio me kya dikhana chahte ho?"], intents: [], actions: [], card: {} };
  const issues = check(out, { userText: "Accha aap khud ko introduce nhi karoge ?", card: ENGINEER, tokens: {}, historyText: "", sitaraSaid: "" });
  assert.ok(!issues.some((i) => /called yourself an AI/.test(i)), issues.join(" | "));
  // Unprompted it is still flagged.
  const issues2 = check(out, { userText: "kya chal raha hai", card: ENGINEER, tokens: {}, historyText: "", sitaraSaid: "" });
  assert.ok(issues2.some((i) => /called yourself an AI/.test(i)));
});

// Debate round 3 (ChatGPT's bug list on sales.mjs, the ones that held up against the code).
test("round 3: short pushbacks, deadlines and no's are not small talk; intro false positives", () => {
  for (const t of ["Bahut jyada hai.", "I have a problem.", "Mujhe kal tak chahiye.", "मुझे नहीं चाहिए.", "મને નથી જોઈતી.", "Introduce me to your designer."]) assert.ok(!isSocial(t), t);
  for (const t of ["About your pricing.", "मुझे अपना परिचय लिखना है।"]) assert.ok(!isIntroAsk(t), t);
  assert.ok(isIntroAsk("अपना परिचय दीजिए"));
});

test("round 3: a work question she asked counts as the bridge; empty card bridges to 'what they do'", () => {
  const h = [u("Hi"), a("Hello!"), u("Kese ho?"), a("Badhiya! Aap kis field mein ho?")];
  assert.equal(salesState({ card: {}, history: h, userText: "Sab mast" }).pivot, false);
  const s = salesState({ card: {}, history: [u("hi"), a("Hey! 😊 Kaise hain aap?")], userText: "hi" });
  assert.equal(s.pivot, true);
  assert.match(s.line, /kya kaam karte ho/);
  assert.doesNotMatch(s.line, /Ask if it fits/);
});

test("round 3: stages - package names are not price talk, current reply counts as seen, ordering persists, quote is deciding, a no can be reopened", () => {
  const salon = { business_type: "beauty parlour", business_name: "Saanjh", city: "Vadodara", person_type: "business" };
  assert.notEqual(salesState({ card: salon, history: [a("Hamare Launch aur Business do packages hain.")] }).stage, "deciding");
  assert.equal(salesState({ card: salon, previewSent: true, history: [a("[sent the homepage preview for Saanjh]")], userText: "Nice" }).stage, "preview_followed_up");
  assert.equal(salesState({ card: salon, history: [u("order karte hain"), a("Bilkul! Aapka naam?")], userText: "Ravi" }).stage, "ordering");
  assert.notEqual(salesState({ card: salon, userText: "haan preview bana do" }).stage, "ordering");
  assert.equal(salesState({ card: salon, hasOrder: "quote" }).stage, "deciding");
  assert.equal(salesState({ card: salon, hasOrder: "confirmed" }).stage, "customer");
  assert.equal(salesState({ card: { ...salon, objection: "price" }, userText: "hi" }).stage, "ready_for_preview");
  assert.equal(salesState({ card: { ...salon, interest: "said_no" }, userText: "order karte hain" }).stage, "ordering");
  assert.equal(salesState({ card: { ...salon, interest: "said_no" }, userText: "hi" }).stage, "closed");
});

test("round 3: goal is an outcome, not the product; a price objection is not their business pain; whitespace is empty", () => {
  const salon = { business_type: "beauty parlour", business_name: "Saanjh", city: "Vadodara", person_type: "business" };
  assert.equal(salesState({ card: { ...salon, wants: "website" } }).next, "goal");
  assert.equal(salesState({ card: { ...salon, goal: "more bridal bookings", audience: "brides", channels: ["Instagram"], objection: "price too high" } }).next, "pain");
  assert.equal(salesState({ card: { business_type: "   " } }).stage, "new");
});

test("round 3: someone who put the website off gets no unasked bridge while chatting as a friend", () => {
  const baker = { business_type: "home bakery", business_name: "Meetha", city: "Surat", person_type: "business" };
  const h = [u("abhi website nahi chahiye, baad me dekhenge"), a("Bilkul, koi jaldi nahi 😊"), u("Hii Sitara"), a("Hii Nidhi ji! 😊")];
  const s = salesState({ card: baker, history: h, userText: "aaj 3 cake orders the, thak gayi" });
  assert.equal(s.pivot, false);
  assert.equal(s.deferred, true);
  // ...until they bring it up themselves.
  assert.equal(salesState({ card: baker, history: h, userText: "waise website kitne ki banti hai?" }).deferred, false);
  // Round 5: no discovery question for them either.
  assert.doesNotMatch(s.line, /Ask if it fits/);
});

test("round 5: the latest refusal beats an earlier go-ahead", () => {
  const salon = { business_type: "beauty parlour", business_name: "Saanjh", city: "Vadodara", person_type: "business" };
  const h = [u("order karte hain"), a("Bilkul! Launch ya Business?"), u("nahi rehne do, abhi nahi chahiye"), a("Theek hai ji 😊")];
  assert.notEqual(salesState({ card: salon, history: h, userText: "ok" }).stage, "ordering");
  assert.notEqual(salesState({ card: salon, history: [u("order karte hain")], userText: "nahi, cancel karo" }).stage, "ordering");
  // A new go-ahead after the no counts again.
  assert.equal(salesState({ card: salon, history: h, userText: "achha theek hai, order kar do" }).stage, "ordering");
});

test("their own work said in passing gets one curious question about it", () => {
  const s = salesState({ card: { name: "Maya", role: "freelance graphic designer", person_type: "individual" }, history: [u("hey"), a("Hey Maya! 😊 How's it going?")], userText: "long day lol, clients are driving me crazy" });
  assert.match(s.line, /mentioned their own work/);
});

// Sales transcripts 2026-12-05: the code answer ignored "naam Saanjh Beauty Salon" and "Haan bana do preview".
test("code answer: a business name given or a preview asked for gets the preview, not 'aap kya karte hain?'", async () => {
  const { lastResort, factsFromText } = await import("../brain.mjs");
  assert.equal(factsFromText("Vadodara me hai, naam Saanjh Beauty Salon").business_name, "Saanjh Beauty Salon");
  assert.equal(factsFromText("mera naam Ravi Kumar hai").business_name, undefined);
  const c = { lang_key: "hiR", business_type: "salon", city: "Vadodara" };
  const r1 = lastResort({ userText: "Vadodara me hai, naam Saanjh Beauty Salon", card: c, history: [u("Mujhe apne salon ke liye website chahiye")] });
  assert.equal(r1.out.card.business_name, "Saanjh Beauty Salon");
  assert.deepEqual(r1.out.actions, ["make_preview"]);
  const r2 = lastResort({ userText: "Haan bana do preview", card: { ...c, business_name: "Saanjh Beauty Salon" }, history: [] });
  assert.match(r2.out.bubbles.join(" "), /Saanjh Beauty Salon ka free preview/);
  assert.deepEqual(r2.out.actions, ["make_preview"]);
  const r3 = lastResort({ userText: "haan preview bana do", card: { lang_key: "hiR" }, history: [] });
  assert.match(r3.out.bubbles.join(" "), /naam/);
  assert.deepEqual(r3.out.actions, []);
  // Already sent: no second preview from the code answer.
  assert.notEqual(lastResort({ userText: "preview accha hai", card: { ...c, business_name: "Saanjh" }, previewSent: true, history: [] }).lastResortTopic, "preview");
});

test("Roman Gujarati is named in the CHAT STATE (it was answered in Hindi); Hinglish is not", async () => {
  const { chatState } = await import("../brain.mjs");
  const txt = (t) => [chatState({ history: [], card: {}, userText: t, langText: t })].flat().join(" ");
  for (const t of ["bhav bahu vadhare che bhai", "website no bhav su che?", "kem cho, maro dhandho saru chale che"]) assert.match(txt(t), /Roman Gujarati/, t);
  for (const t of ["bahut jyada hai bhai", "main abhi ghar pe hu, ane wala hu", "kya chal raha hai"]) assert.doesNotMatch(txt(t), /Roman Gujarati/, t);
});

test("code answer (debate round 4): a plain hi is not answered with 'main badhiya hoon'; a statement is never quoted back as a question", async () => {
  const { lastResort } = await import("../brain.mjs");
  const hi = lastResort({ userText: "Hi", card: { lang_key: "hiR", name: "Arjun" }, history: [] }).out.bubbles.join(" ");
  assert.doesNotMatch(hi, /badhiya hoon/);
  assert.match(lastResort({ userText: "kaise ho?", card: { lang_key: "hiR" }, history: [] }).out.bubbles.join(" "), /badhiya hoon/);
  // Everything already said: no 'Aap "Nice hai" ke baare me pooch rahe hain'.
  const said = lastResort({ userText: "Nice hai", card: { lang_key: "hiR" }, history: [] }).out.bubbles;
  const h = [{ role: "user", text: "x" }, { role: "assistant", text: said.join(" ") }];
  const again = lastResort({ userText: "Nice hai", card: { lang_key: "hiR" }, history: h }).out.bubbles.join(" ");
  assert.doesNotMatch(again, /pooch rahe hain/);
});

test("the AI guard catches Devanagari / Gujarati self-labels on a plain hello (human eval wave-first: 'मैं सितारा हूँ, SiteBlitz की AI एडवाइजर')", () => {
  const ctx = (t) => ({ userText: t, card: {}, tokens: {}, historyText: "", sitaraSaid: "" });
  const o = (b) => ({ bubbles: [b], intents: [], actions: [], card: {} });
  for (const b of ["नमस्ते! 😊 मैं सितारा हूँ, SiteBlitz की AI एडवाइजर।", "मैं SiteBlitz की AI हूँ", "નમસ્તે! હું સિતારા, SiteBlitz ની AI એડવાઇઝર છું."]) {
    assert.ok(check(o(b), ctx("👋")).some((i) => /called yourself an AI/.test(i)), b);
    assert.ok(!check(o(b), ctx("आप कौन हो?")).some((i) => /called yourself an AI/.test(i)), b);
  }
  // Talking about AI tools is not a self-label.
  assert.ok(!check(o("AI tools se aapka kaam fast ho sakta hai"), ctx("👋")).some((i) => /called yourself an AI/.test(i)));
});

test("a bare ok / 👋 gets no 'Ask if it fits' from the STATE", () => {
  const salon = { business_type: "gym", business_name: "Iron Den Gym", city: "Pune", person_type: "business" };
  assert.doesNotMatch(salesState({ card: salon, history: [a("Kis time tak chahiye site?")], userText: "ok" }).line, /Ask if it fits/);
  assert.doesNotMatch(salesState({ card: {}, userText: "👋" }).line, /Ask if it fits/);
  assert.match(salesState({ card: salon, userText: "mera gym hai" }).line, /Ask if it fits/);
});

test("code answer: 'bot ho kya 😂' gets who she is, not the apps / chatbots line", async () => {
  const { lastResort } = await import("../brain.mjs");
  const r = lastResort({ userText: "itna fast reply? bot ho kya 😂", card: { lang_key: "hiR", business_name: "Meetha by Nidhi", business_type: "home bakery" }, history: [] });
  assert.equal(r.lastResortTopic, "intro");
  assert.doesNotMatch(r.out.bubbles.join(" "), /CRM|chatbots/);
});

test("'preview mast hai, ab aage kya karna hai?' is a go-ahead; asking for a preview or demo is not (human eval preview-liked-next)", () => {
  const bake = { business_type: "home bakery", business_name: "Cake Ghar", city: "Surat", person_type: "business" };
  const hist = [{ role: "user", text: "main ghar se cakes banati hoon Surat me" }, a("Kaisa laga preview?")];
  assert.equal(salesState({ card: bake, history: hist, userText: "preview mast hai!! ab aage kya karna hai?", previewSent: true }).stage, "ordering");
  for (const t of ["haan preview bana do", "pehle demo dikhao", "ek sample bhej do", "bana do ek preview"])
    assert.notEqual(salesState({ card: bake, userText: t }).stage, "ordering", t);
});
