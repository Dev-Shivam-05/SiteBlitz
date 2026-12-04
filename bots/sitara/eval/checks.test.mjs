// Round 4 (2026-12-04): the checks that rejected correct friend-case drafts, and the code answer that must pass alone.
import { test } from "node:test";
import assert from "node:assert/strict";
import { check, lastResort, factsFromText } from "../brain.mjs";

const mk = (bubbles) => ({ bubbles, spoken: "", card: {}, intents: ["other"], actions: [], team_note: null, extra_pages: null, asks_for: null, topic: "none", voice: "hi-IN", wants_order: false, ready_for_preview: false, needs_human: false });

test("domain advice about a nephew's site is not a package claim", () => {
  const issues = check(mk(["Achha hai! Bas teen cheezein pakki kar lijiye: website phone pe theek khule, domain aapke apne naam pe register ho, aur baad me badlav kaun karega."]),
    { userText: "mera bhatija free me bana dega website", historyText: "website ka price kya hai?" });
  assert.ok(!issues.some((i) => /domain/.test(i)), issues.join("; "));
});

test("our own domain claim without the cost is still caught", () => {
  const issues = check(mk(["Domain aapke naam pe register hota hai."]), { userText: "domain kiske naam pe hoga?", historyText: "" });
  assert.ok(issues.some((i) => /domain/.test(i)));
});

test("saying their 10-15 hazaar budget back is neither an agreed price nor an invented figure", () => {
  const issues = check(mk(["Rohit ji, aapka budget 10-15k hai, isliye Launch package suggest karungi."]),
    { userText: "budget bhi zyada nahi hai shayad 10-15 hazaar", historyText: "" });
  assert.deepEqual(issues.filter((i) => /agreed|figure/.test(i)), []);
});

test("a job seeker's reply without career help is caught", () => {
  const issues = check(mk(["Ahmedabad me bahut scope hai! Aap kya karna chahte ho?"]), { userText: "hi main BCom fresher hoon Ahmedabad se, 6 mahine se job nahi mil rahi", historyText: "" });
  assert.ok(issues.some((i) => /job help/.test(i)));
});

test("factsFromText keeps name, city and budget from a rambling voice note", () => {
  const f = factsFromText("mere papa ka kirana store hai Rajkot me, budget bhi zyada nahi hai shayad 10-15 hazaar, aur haan mera naam Rohit hai");
  assert.equal(f.name, "Rohit");
  assert.equal(f.city, "Rajkot");
  assert.equal(f.budget, "10-15 hazaar");
});

test("code answer: nephew gets warm advice, not a sales line", () => {
  const r = lastResort({ userText: "mera bhatija free me bana dega website", card: { lang_key: "hiR", business_name: "Om Hardware", city: "Bharuch", country: "India" },
    history: [{ role: "user", text: "website ka price kya hai?" }, { role: "assistant", text: "Launch ₹7,999 (1 page), Business ₹17,999 (3 pages)." }] });
  const text = r.out.bubbles.join(" ");
  assert.equal(r.lastResortTopic, "diy");
  assert.match(text, /domain/);
  assert.doesNotMatch(text, /bekar|kharab|galat|risk mat lo/i);
});

test("code answer: an offered budget is not a pushback, and the facts are stored", () => {
  const r = lastResort({ kind: "voice", userText: "kirana store hai Rajkot me, website banau ya app, budget bhi zyada nahi hai shayad 10-15 hazaar, aur haan mera naam Rohit hai", card: {}, history: [] });
  assert.equal(r.lastResortTopic, "budget");
  assert.equal(r.out.card.name, "Rohit");
  assert.equal(r.out.card.city, "Rajkot");
  assert.ok(r.out.card.budget);
});

test("code answer: a fresher gets career help with city and role stored", () => {
  const r = lastResort({ userText: "hi main BCom fresher hoon Ahmedabad se, 6 mahine se job nahi mil rahi, kya aap help karoge?", card: {}, history: [] });
  assert.equal(r.lastResortTopic, "job");
  assert.match(r.out.bubbles.join(" "), /job|career|resume/i);
  assert.equal(r.out.card.city, "Ahmedabad");
  assert.ok(r.out.card.role);
});
