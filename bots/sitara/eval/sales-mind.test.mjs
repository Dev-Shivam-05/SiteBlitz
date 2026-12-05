// C1 sales mind (2026-12-05): objection playbook, preview change -> team handoff, lead record, KB retrieval.
//   node --test bots/sitara/eval/sales-mind.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";

const O = await import("../objections.mjs");
const L = await import("../leads.mjs");
const H = await import("../handoff.mjs");
const S = await import("../salesturn.mjs");

test("classify: every objection type in Hinglish / Hindi / Gujarati / English", () => {
  const cases = {
    "nahi chahiye website": "not_interested", "I am not interested": "not_interested", "मुझे नहीं चाहिए": "not_interested", "મારે નથી જોઈતું": "not_interested",
    "bahut mehenga hai yaar": "too_expensive", "too expensive for me": "too_expensive",
    "hamari website pehle se hai": "has_website", "we already have a website": "has_website",
    "instagram se hi kaam chal raha hai, kaafi hai": "instagram_enough",
    "abhi busy hoon, baad me baat karte hain": "call_later", "call me later": "call_later",
    "partner se puch ke bataunga": "ask_partner", "papa se baat karni padegi": "ask_partner",
    "online pe bharosa nahi hota": "no_trust_online", "I don't trust online companies": "no_trust_online",
    "pichli baar ek agency paisa leke bhaag gayi": "bad_agency",
    "message mat karo": "stop", "stop": "stop", "don't message me again": "stop", "block kar dunga": "stop", "मैसेज मत करो": "stop",
  };
  for (const [t, want] of Object.entries(cases)) assert.equal(O.classify(t), want, t);
  for (const t of ["price kya hai", "haan preview bana do", "mera salon hai Surat me", "kaise ho"]) assert.equal(O.classify(t), null, t);
});

test("objectionTurn: reason -> angle -> angle -> exit, angles never repeat, stored state continues the no", () => {
  const card = { name: "Ramesh", business_name: "Ramesh Kirana", business_type: "kirana store", city: "Surat" };
  let state = null, history = [];
  const steps = [];
  const turns = ["nahi chahiye", "abhi zaroorat nahi lagti", "nahi yaar", "nahi"];
  for (const t of turns) {
    const r = O.objectionTurn({ userText: t, history, state, card });
    assert.ok(r, t);
    steps.push(r.step);
    const reply = `reply to ${t}`;
    state = { ...r.state, lastReply: reply };
    history = [...history, { role: "user", text: t }, { role: "assistant", text: reply }];
  }
  assert.deepEqual(steps, ["reason", "angle", "angle", "exit"]);
  assert.equal(new Set(state.angles).size, state.angles.length);
  assert.equal(state.angles.length, 2);
  assert.equal(state.exited, true);
});

test("objectionTurn: the answer to her reason question continues the objection; an annoyed second no exits at once", () => {
  const card = { business_type: "salon", city: "Vadodara" };
  const r1 = O.objectionTurn({ userText: "instagram kaafi hai", card });
  assert.equal(r1.step, "reason");
  const herQ = "Zyada customers Instagram se hi aate hain?";
  const r2 = O.objectionTurn({ userText: "haan zyada tar wahi se, kuch log jaan pehchaan se", history: [{ role: "user", text: "instagram kaafi hai" }, { role: "assistant", text: herQ }], state: { ...r1.state, lastReply: herQ }, card });
  assert.equal(r2?.step, "angle");
  assert.match(r2.line, /Vadodara/);
  const r3 = O.objectionTurn({ userText: "bola na nahi chahiye", history: [], state: { ...r2.state, lastReply: "x" }, card });
  assert.equal(r3.step, "exit");
});

test("objectionTurn: call later -> ask the time; a time given -> graceful exit (no angles)", () => {
  const r1 = O.objectionTurn({ userText: "abhi busy hoon baad me baat karte hain" });
  assert.equal(r1.step, "reason");
  assert.match(O.reasonQuestion("call_later", "hiR"), /kab/i);
  const r2 = O.objectionTurn({ userText: "kal shaam 6 baje", history: [{ role: "assistant", text: "Kab baat karna theek rahega?" }], state: { ...r1.state, lastReply: "Kab baat karna theek rahega?" } });
  assert.equal(r2.step, "exit");
});

test("objectionTurn: a positive reply ends it; stop is immediate", () => {
  const r1 = O.objectionTurn({ userText: "nahi chahiye" });
  const r2 = O.objectionTurn({ userText: "achha theek hai preview bana do", history: [{ role: "assistant", text: "x" }], state: { ...r1.state, lastReply: "x" } });
  assert.equal(r2.step, "reopened");
  assert.equal(O.objectionTurn({ userText: "please stop messaging me" }).step, "stop");
});

test("KB: one OBJ section per type with reason, 2+ angles and an exit; CAN / CANNOT present and short", () => {
  for (const t of ["not_interested", "too_expensive", "has_website", "instagram_enough", "call_later", "ask_partner", "no_trust_online", "bad_agency", "angry"]) {
    const pb = O.playbook(t);
    assert.ok(pb.reason && pb.exit && pb.angles.length >= 2, t);
  }
  assert.match(O.kbFor("CANNOT"), /preview/i);
  assert.ok(O.kbFor("CAN").length <= 600);
  // No typed rupee amounts in the KB: prices only as tokens.
  assert.doesNotMatch(Object.values(O.kbSections()).join(" "), /₹\s?\d/);
});

test("previewChangeAsk: critiques and wishes yes; resend, refund, price and praise no", () => {
  const yes = ["I don't liked the colour", "colour bekar hai", "dark theme chahiye", "naam ki spelling galat hai", "logo add karo", "रंग बदल दो", "ડિઝાઇન ગમી નથી", "ye to bht bekar hai, pura design kharab hai"];
  const no = ["preview dobara bhejo, khul nahi raha", "pasand nahi aaya to paisa wapas milega?", "price kya hai", "mast hai preview", "ok"];
  for (const t of yes) assert.equal(H.previewChangeAsk(t, { previewSent: true }), true, t);
  for (const t of no) assert.equal(H.previewChangeAsk(t, { previewSent: true }), false, t);
  assert.equal(H.previewChangeAsk("colour bekar hai", { previewSent: false }), false);
});

test("handoff reply: personal, says team + sending now + connect, no question, every language", () => {
  const card = { name: "Meena", business_name: "Rasoi Hub" };
  for (const lang of ["hiR", "en", "hi", "gu"]) {
    const b = H.handoffBubbles({ lang, card, userText: "colour pasand nahi" }).join(" ");
    assert.ok(H.saysHandoff(b), `${lang}: ${b}`);
    assert.doesNotMatch(b, /[?？]/);
    assert.match(b, /Rasoi Hub/);
  }
  const rec = L.handoffRecord({ chatId: 42, card: { ...card, business_type: "restaurant", city: "Navsari" }, userText: "colour pasand nahi, dark chahiye", tgUser: { username: "meena" } });
  assert.equal(rec.kind, "preview_change");
  assert.equal(rec.change_kind, "colour");
  assert.equal(rec.contact.telegram_user, "@meena");
  assert.equal(rec.who.business, "Rasoi Hub");
});

test("buildLead: merges across turns, reads budget / timeline / decider / contact time from their words, never erases", () => {
  let lead = L.buildLead({}, { card: { business_name: "Iron Den", business_type: "gym", city: "Ludhiana" }, userText: "gym ke liye website chahiye, budget 5000 tak", lang: "hiR" });
  assert.equal(lead.business, "Iron Den");
  assert.equal(lead.need, "website");
  assert.match(lead.budget, /5000/);
  lead = L.buildLead(lead, { card: { name: "Harpreet" }, userText: "wife se puch ke bataunga, kal shaam baat karte hain", lang: "hiR",
    objection: { type: "ask_partner", step: "reason", state: {} } });
  assert.equal(lead.name, "Harpreet");
  assert.equal(lead.business, "Iron Den");
  assert.match(lead.decision_maker, /wife/);
  assert.match(lead.contact_time, /kal|shaam/);
  assert.match(lead.objection, /ask partner/);
  assert.equal(lead.sentiment, "negative");
  assert.equal(lead.language, "Hinglish (Roman Hindi)");
  assert.equal(lead.turns, 2);
  for (const f of ["name", "business", "category", "city", "need", "budget", "decision_maker", "objection", "contact_time", "language", "sentiment", "next_step"]) assert.ok(lead[f], f);
});

test("salesturn: stop and a plain preview change are code answers; finalize enforces exit (no question) and the reason question", () => {
  const stop = S.codeTurn(S.prepareTurn({ userText: "message mat karo ab", card: {}, history: [] }));
  assert.deepEqual(stop.out.intents, ["stop"]);
  assert.doesNotMatch(stop.out.bubbles.join(" "), /[?？]/);
  const ch = S.prepareTurn({ userText: "colour pasand nahi aaya", card: { business_name: "Rasoi Hub", business_type: "restaurant" }, history: [], previewSent: true });
  const r = S.finalizeTurn(ch, S.codeTurn(ch));
  assert.ok(r.out.actions.includes("team_handoff"));
  assert.ok(!r.out.actions.includes("remake_preview"));
  assert.equal(r.handoff.kind, "preview_change");
  assert.ok(r.lead.next_step.startsWith("team:"));
  // A model reply that forgot the reason question gets one; an exit reply loses its questions and packages.
  const p1 = S.prepareTurn({ userText: "nahi chahiye", card: { business_type: "salon" }, history: [] });
  const r1 = S.finalizeTurn(p1, { path: "primary", out: { bubbles: ["Theek hai, samajh sakti hoon."], actions: ["show_packages"], intents: ["not_interested"], card: { interest: "said_no" } } });
  assert.notEqual(r1.out.card.interest, "said_no");
  assert.match(r1.out.bubbles.join(" "), /[?？]/);
  assert.ok(!r1.out.actions.includes("show_packages"));
  const st = { type: "not_interested", steps: 3, angles: ["a", "b"], at: Date.now(), lastReply: "x" };
  const p2 = S.prepareTurn({ userText: "nahi", card: { name: "Asha" }, history: [{ role: "assistant", text: "x" }], objState: st });
  assert.equal(p2._obj.step, "exit");
  const r2 = S.finalizeTurn(p2, { path: "primary", out: { bubbles: ["Theek hai Asha ji.", "Kya main ek baar preview bana doon?"], actions: ["make_preview"], intents: [], card: {} } });
  assert.doesNotMatch(r2.out.bubbles.join(" "), /[?？]/);
  assert.deepEqual(r2.out.actions, []);
  assert.equal(r2.out.card.interest, "said_no");
  assert.equal(r2.objState.exited, true);
});

test("salesturn: an angle step keeps the angle, drops a trailing goodbye bubble and an unasked preview", () => {
  const st = { type: "instagram_enough", steps: 1, angles: [], at: Date.now(), lastReply: "x" };
  const p = S.prepareTurn({ userText: "haan zyada insta se, baaki log refer karte hain", card: { business_name: "Neha Mehndi Art", city: "Vadodara" }, history: [{ role: "assistant", text: "x" }], objState: st });
  assert.equal(p._obj.step, "angle");
  const angle = "Bas ek baat soch lijiye: jab koi bride Google pe mehndi artist Vadodara dhoondhti hai, toh wahan aapka naam aana chahiye.";
  const r = S.finalizeTurn(p, { path: "primary", out: { bubbles: ["Achha, badhiya.", angle, "Koi baat nahi, jab man kare message kar dena"], actions: ["make_preview"], intents: [], card: {} } });
  assert.deepEqual(r.out.bubbles, ["Achha, badhiya.", angle]);
  assert.ok(!r.out.actions.includes("make_preview"));
});

test("objectionTurn: a goodbye closes at once (no reason question after a bye); an angry name fix has no 'ji'", () => {
  assert.equal(O.objectionTurn({ userText: "chalo baad me baat karte hai, bye", history: [], state: null, card: {} }).step, "exit");
  assert.equal(O.objectionTurn({ userText: "nahi chahiye bye", history: [], state: null, card: {} }).step, "exit");
  assert.equal(O.objectionTurn({ userText: "baad me baat karte hain", history: [], state: null, card: {} }).step, "reason");
  // An interested question that says "baad me" is not a "later" (human eval voice-long-boutique).
  assert.equal(O.objectionTurn({ userText: "website bana lo par kitna kharcha hoga aur baad me sambhalega kaun", history: [], state: null, card: {} }), null);
  const b = H.handoffBubbles({ lang: "hiR", card: { name: "Rohan", business_name: "Iron Den Gym" }, userText: "preview me spelling galat hai 😡" }).join(" ");
  assert.match(b, /galti hamari/);
  assert.doesNotMatch(b, /\bji\b|request/);
  assert.ok(H.saysHandoff(b));
});

test("salesturn: a model remake with new notes becomes a handoff, the reply is rewritten when it promised a new preview", () => {
  const p = S.prepareTurn({ userText: "thoda premium look chahiye aur colour badlo", card: { business_name: "Glow Studio", preview_notes: null }, history: [], previewSent: true });
  const r = S.finalizeTurn(p, { path: "primary", out: { bubbles: ["Naya preview premium look ke saath bana rahi hoon!"], actions: ["remake_preview"], intents: [], card: { preview_notes: "premium, colour" } } });
  assert.ok(r.out.actions.includes("team_handoff") && !r.out.actions.includes("remake_preview"));
  assert.ok(H.saysHandoff(r.out.bubbles.join(" ")));
  assert.doesNotMatch(r.out.bubbles.join(" "), /bana rahi hoon!/);
});

test("store: one lead per chat (upsert merges by replacing with the merged record), handoffs stored and listed open", async () => {
  const { openStore } = await import("../store.mjs");
  const { mkdtempSync } = await import("node:fs");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const store = openStore(join(mkdtempSync(join(tmpdir(), "sitara-c1-")), "t.db"));
  const l1 = L.buildLead({}, { card: { business_name: "Rasoi Hub", city: "Navsari" }, userText: "website chahiye", lang: "hiR" });
  store.upsertLead(7, l1);
  store.upsertLead(7, L.buildLead(store.lead(7), { card: { name: "Meena" }, userText: "kal shaam baat karte hain", lang: "hiR" }));
  const lead = store.lead(7);
  assert.equal(lead.business, "Rasoi Hub");
  assert.equal(lead.name, "Meena");
  assert.equal(store.leads().length, 1);
  const id = store.addHandoff(7, L.handoffRecord({ chatId: 7, card: { business_name: "Rasoi Hub" }, userText: "colour badlo", lead }));
  assert.ok(id > 0);
  const open = store.handoffs("open");
  assert.equal(open[0].record.change, "colour badlo");
  store.setHandoffStatus(id, "done");
  assert.equal(store.handoffs("open").length, 0);
});
