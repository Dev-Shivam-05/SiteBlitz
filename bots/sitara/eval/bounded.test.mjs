// Proves the worst case of a Sitara reply is bounded and never a holding line (owner 2026-12-03).
// Stubs stand in for the models, so this needs no server: node --test bots/sitara/eval/bounded.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { replyBounded, lastResort, HOLDING, check } from "../brain.mjs";

const never = () => new Promise(() => {});
const good = (txt) => async () => ({ out: { bubbles: [txt], card: {}, intents: [], actions: [] }, issues: [], mode: "stub" });
const bad = async () => ({ out: { bubbles: ["Aapka message mil gaya 🙏 Ek minute, main dhyaan se dekh ke yahin jawab deti hoon."] }, issues: ["a holding line"] });
const boom = async () => { throw new Error("server down"); };
const P = { userText: "price jyada hai yaar", history: [{ role: "user", text: "website ka price kitna hai?" }], card: { city: "Surat", country: "India" } };
const isHolding = (r) => r.out.bubbles.some((b) => HOLDING.some((re) => re.test(b)));

test("both models hang: a code-written answer at the cap, not later", async () => {
  const t0 = Date.now();
  const r = await replyBounded(P, { capMs: 1200, rescueAfterMs: 300, primary: never, rescue: never });
  const ms = Date.now() - t0;
  assert.equal(r.path, "code");
  assert.ok(ms >= 1150 && ms < 1600, `took ${ms} ms`);
  assert.ok(!isHolding(r), r.out.bubbles.join(" | "));
  assert.equal(r.lastResortTopic, "pushback");
});

test("qwen fails fast, Gemini rescue answers: the rescue wins at once", async () => {
  const t0 = Date.now();
  const r = await replyBounded(P, { capMs: 10000, rescueAfterMs: 9000, primary: boom, rescue: good("rescued") });
  assert.equal(r.path, "rescue");
  assert.equal(r.out.bubbles[0], "rescued");
  assert.ok(Date.now() - t0 < 500);
});

test("qwen slow past the rescue time: whichever clean answer comes first", async () => {
  const slow = () => new Promise((res) => setTimeout(() => res({ out: { bubbles: ["qwen late"] }, issues: [] }), 900));
  const r = await replyBounded(P, { capMs: 3000, rescueAfterMs: 200, primary: slow, rescue: never });
  assert.equal(r.path, "primary");
  assert.equal(r.out.bubbles[0], "qwen late");
});

test("an answer that fails the checks is never sent; rescue fails too: code answer, immediately", async () => {
  const t0 = Date.now();
  const r = await replyBounded(P, { capMs: 5000, rescueAfterMs: 4000, primary: bad, rescue: boom });
  assert.equal(r.path, "code");
  assert.ok(Date.now() - t0 < 500, "no waiting once both failed");
  assert.ok(!isHolding(r));
});

test("rescue with too little time left is skipped, cap still holds", async () => {
  const t0 = Date.now();
  const r = await replyBounded(P, { capMs: 7000, rescueAfterMs: 6500, primary: never });
  assert.equal(r.path, "code");
  assert.ok(Date.now() - t0 < 7500);
});

test("last resort: every topic and language is a real answer, never a holding line, never gives up on price", () => {
  const cases = [
    ["Main aap pe trust kaise karu? advance kyu du", "trust"], ["how do I trust you with an advance?", "trust"],
    ["price jyada hai", "pushback"], ["website ka price kitna hai", "price"], ["mujhe job chahiye, fresher hoon", "job"],
    ["mujhe android app banwana hai", "build"], ["asdfgh 😂😂", "other"], ["मुझ पर भरोसा क्यों करूं? पहले पैसा क्यों", "trust"],
    ["કિંમત કેટલી છે?", "price"],
  ];
  for (const [t, topic] of cases) {
    const r = lastResort({ userText: t, card: {} });
    assert.equal(r.lastResortTopic, topic, t);
    assert.ok(r.out.bubbles.length >= 1);
    assert.ok(!isHolding(r), `${t}: ${r.out.bubbles.join(" | ")}`);
    assert.ok(!/\{[A-Z_]+\}/.test(r.out.bubbles.join(" ")), `unfilled token: ${r.out.bubbles.join(" | ")}`);
    assert.ok(!/mat lijiye|aapki marzi|your choice/i.test(r.out.bubbles.join(" ")));
  }
});

test("check(): holding lines and giving up on price are hard issues", () => {
  const ctx = { userText: "price jyada hai", tokens: {}, historyText: "", card: {}, india: true, code: "IN" };
  const hold = check({ bubbles: ["Aapka message mil gaya 🙏 Ek minute, main dhyaan se dekh ke yahin jawab deti hoon."], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(hold.some((i) => /holding line/.test(i)), hold.join("; "));
  const giveUp = check({ bubbles: ["Theek hai, mat lijiye, aapki marzi."], intents: ["price_pushback"], actions: [], spoken: "" }, ctx);
  assert.ok(giveUp.some((i) => /gave up on a price objection/.test(i)), giveUp.join("; "));
  const warm = check({ bubbles: ["Tension mat lijiye, aadha abhi aur baaki site dekhne ke baad."], intents: ["price_pushback"], actions: [], spoken: "" }, ctx);
  assert.ok(!warm.some((i) => /gave up/.test(i)), warm.join("; "));
});

test("check(): 'half the money back' is a hard issue, 'poora advance wapas' is not", () => {
  const ctx = { userText: "pehle dhoka hua tha", tokens: {}, historyText: "", card: {}, india: true, code: "IN" };
  const half = check({ bubbles: ["Build shuru hone se pehle chhod diya to aadha paisa wapas aa jata hai."], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(half.some((i) => /half the money comes back/.test(i)), half.join("; "));
  const full = check({ bubbles: ["Build shuru hone se pehle cancel kiya to poora advance wapas."], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(!full.some((i) => /half the money/.test(i)), full.join("; "));
});

test("feminize(): her first person is feminine in Roman Hindi and Devanagari, other words untouched", async () => {
  const { feminize } = await import("../brain.mjs");
  assert.equal(feminize("main aapke liye preview bana deta hoon"), "main aapke liye preview bana deti hoon");
  assert.equal(feminize("Main samajh sakta hoon, main dekh raha hun"), "Main samajh sakti hoon, main dekh rahi hun");
  assert.equal(feminize("मैं प्रीव्यू भेज रहा हूँ, समझ सकता हूँ"), "मैं प्रीव्यू भेज रही हूँ, समझ सकती हूँ");
  assert.equal(feminize("Aap kya karte hain? Data hai, pata hai."), "Aap kya karte hain? Data hai, pata hai.");
});

test("check(): agreeing to the customer's own counter-offer is a hard issue; a comparison is not", () => {
  const ctx = { userText: "Bolo 6000 mein final karo, mera dost 5000 mein kar deta hai", convText: "6500 mein chala jao", tokens: { LAUNCH_PRICE: "₹7,999", SPECIAL_LAUNCH_PRICE: "₹6,999" }, historyText: "6000 5000 6500", card: {}, india: true, code: "IN" };
  const yes = check({ bubbles: ["Theek hai, 5000 mein kaam kar sakti hoon, basic page milega."], intents: ["price_pushback"], actions: [], spoken: "" }, ctx);
  assert.ok(yes.some((i) => /agreed to a price they named/.test(i)), yes.join("; "));
  const yes2 = check({ bubbles: ["Agar 6500 mein chahiye, toh main Launch de sakti hoon."], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(yes2.some((i) => /agreed to a price they named/.test(i)), yes2.join("; "));
  const cmp = check({ bubbles: ["5,000 mein aapko apna logo aur custom colours milenge? Isse kam sach me possible nahi hai."], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(!cmp.some((i) => /agreed to a price/.test(i)), cmp.join("; "));
});

// Director review 2026-12-03 (owner-cases owner-portfolio-google: the Gemini rescue said "Google pe aapka naam dekh liya
// hai" with nothing looked up). The claim guard runs on every path, with this turn's look-up facts.
test("rescue says 'Google pe dekh liya' with no look-up facts: rejected, code answer instead", async () => {
  const q = { userText: "Shivam Bhadoriya Google pe search karke dekh lo", history: [], card: { name: "Shivam" } };
  const r = await replyBounded(q, { capMs: 10000, rescueAfterMs: 50, primary: boom, rescue: good("Google pe aapka naam dekh liya hai, portfolio badhiya hai.") });
  assert.equal(r.path, "code", r.out.bubbles.join(" | "));
  assert.ok(!/dekh liya/i.test(r.out.bubbles.join(" ")));
});

test("the same claim WITH look-up facts in the event is allowed", async () => {
  const q = { userText: "Shivam Bhadoriya Google pe search karke dekh lo", history: [], card: {}, event: 'SEARCHED THE WEB just now for "Shivam Bhadoriya" (ddg), top results: ...' };
  const r = await replyBounded(q, { capMs: 10000, rescueAfterMs: 50, primary: boom, rescue: good("Google pe aapka naam dekh liya hai, pehla result aapki site hai.") });
  assert.equal(r.path, "rescue");
});

test("check(): an annoyed message needs a restate + yes / no; with it, no issue", async () => {
  const { check } = await import("../brain.mjs");
  const ctx = { userText: "yaar tum samajh hi nahi rahe ho, kitni baar bolun, mujhe website nahi chahiye!", tokens: {}, historyText: "", card: {}, india: true, code: "IN", convText: "" };
  const none = check({ bubbles: ["Maaf kijiye. Google Business Profile free hai, wahan photos aur services dikhte hain."], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(none.some((i) => /annoyed \/ confused/.test(i)), none.join("; "));
  const ok = check({ bubbles: ["Maaf kijiye, maine galat samjha.", "Aapko bas Google pe dikhna hai, website nahi, sahi samjhi?"], intents: [], actions: [], spoken: "" }, ctx);
  assert.ok(!ok.some((i) => /annoyed \/ confused/.test(i)), ok.join("; "));
  const claim = check({ bubbles: ["Google pe aapka naam dekh liya hai."], intents: [], actions: [], spoken: "" }, { ...ctx, userText: "google pe search karo" });
  assert.ok(claim.some((i) => /nothing was looked up/.test(i)), claim.join("; "));
});
