// Silence check-in rules (store.mjs silenceDue / markSilence / silenceEvent) with an injected clock and a scratch DB.
// Run: node --test bots/sitara/eval/silence.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { openStore, silenceDue, markSilence, silenceEvent, istHour, checkInText } from "../store.mjs";
import { langTextOf, dominantScript } from "../brain.mjs";

// 2026-12-03 13:12 UTC = 18:42 IST (inside the 09:00-21:00 window).
const T0 = Date.parse("2026-12-03T13:12:00.000Z");
const MIN = 60_000;

function scratch() {
  const dir = mkdtempSync(join(tmpdir(), "sitara-silence-"));
  const store = openStore(join(dir, "t.db"));
  return { store, done: () => { try { store.db.close(); } catch {} rmSync(dir, { recursive: true, force: true }); } };
}
/** Inserts a message with an explicit timestamp (addMessage stamps "now"). */
function msg(store, chatId, role, text, atMs) {
  store.db.prepare("INSERT INTO messages (chat_id, role, kind, text, ts) VALUES (?, ?, 'text', ?, ?)").run(chatId, role, text, new Date(atMs).toISOString());
}
function chat(store, chatId, card = {}) {
  store.person(chatId, { first_name: "Display" });
  store.setCard(chatId, card);
}

test("IST hour comes from the injected clock", () => {
  assert.equal(istHour(T0), 18);
  assert.equal(istHour(Date.parse("2026-12-03T15:31:00Z")), 21);
});

test("fires once after the quiet minutes when Sitara spoke last", () => {
  const { store, done } = scratch();
  try {
    chat(store, 1, { name: "Shivam" });
    msg(store, 1, "user", "mere paas website hai shivambhadoriya.com", T0);
    msg(store, 1, "assistant", "Achha! Aapki website mein sabse zyada kya badalna chahte hain?", T0 + 30_000);
    assert.equal(silenceDue(store, { now: T0 + 2 * MIN, minutes: 3 }).length, 0, "2 min: too early");
    const due = silenceDue(store, { now: T0 + 4 * MIN, minutes: 3 });
    assert.equal(due.length, 1);
    assert.equal(due[0].chat_id, 1);
    assert.equal(due[0].name, "Shivam");
    markSilence(store, 1, due[0].user_id, T0 + 4 * MIN);
    // Her check-in is now the last message: still the same silence, so no second one.
    msg(store, 1, "assistant", "Kya hua Shivam ji, meri kisi baat ka bura laga?", T0 + 4 * MIN + 20_000);
    assert.equal(silenceDue(store, { now: T0 + 9 * MIN, minutes: 3 }).length, 0, "one per silence");
    assert.equal(silenceDue(store, { now: T0 + 30 * MIN, minutes: 3 }).length, 0, "still one per silence");
  } finally { done(); }
});

test("once per conversation (owner 2026-12-04): they answer the check-in, go quiet again -> no second one", () => {
  const { store, done } = scratch();
  try {
    chat(store, 4, {});
    msg(store, 4, "user", "website chahiye", T0);
    msg(store, 4, "assistant", "Kis cheez ki dukaan hai?", T0 + 20_000);
    const due = silenceDue(store, { now: T0 + 4 * MIN, minutes: 3 });
    assert.equal(due.length, 1);
    markSilence(store, 4, due[0].user_id, T0 + 4 * MIN);
    msg(store, 4, "assistant", "Sab theek?", T0 + 4 * MIN + 20_000);
    msg(store, 4, "user", "haan sorry, kapde ki dukaan hai", T0 + 8 * MIN);
    msg(store, 4, "assistant", "Achha! Kaunse shehar me?", T0 + 8 * MIN + 20_000);
    assert.equal(silenceDue(store, { now: T0 + 13 * MIN, minutes: 3 }).length, 0, "same conversation: no second check-in");
  } finally { done(); }
});

test("never after thanks / bye, in any of the ways they say it", () => {
  const { store, done } = scratch();
  try {
    ["thank you 🙏", "tysm", "chalo by", "ok 🙏", "talk later", "shukriya ji"].forEach((t, i) => {
      chat(store, 40 + i, {});
      msg(store, 40 + i, "user", t, T0);
      msg(store, 40 + i, "assistant", "Khushi hui!", T0 + 20_000);
    });
    assert.deepEqual(silenceDue(store, { now: T0 + 5 * MIN, minutes: 3 }), []);
  } finally { done(); }
});

test("a new conversation (20+ min gap) may get one again; at most 2 per IST day", () => {
  const { store, done } = scratch();
  try {
    chat(store, 2, {});
    let t = T0;
    for (let round = 1; round <= 3; round++) {
      msg(store, 2, "user", `message ${round}`, t);
      msg(store, 2, "assistant", `reply ${round}`, t + 20_000);
      const due = silenceDue(store, { now: t + 5 * MIN, minutes: 3 });
      if (round <= 2) {
        assert.equal(due.length, 1, `round ${round} fires`);
        markSilence(store, 2, due[0].user_id, t + 5 * MIN);
      } else assert.equal(due.length, 0, "third silence of the day stays quiet");
      t += 30 * MIN;
    }
    // Next IST day: allowed again (2026-12-04 10:00 IST).
    const next = Date.parse("2026-12-04T04:30:00Z");
    msg(store, 2, "user", "good morning", next);
    msg(store, 2, "assistant", "Good morning! Preview dekha?", next + 20_000);
    assert.equal(silenceDue(store, { now: next + 5 * MIN, minutes: 3 }).length, 1);
  } finally { done(); }
});

test("quiet hours 21:00-09:00 IST", () => {
  const { store, done } = scratch();
  try {
    chat(store, 3, {});
    const late = Date.parse("2026-12-03T15:40:00Z"); // 21:10 IST
    msg(store, 3, "user", "price kya hai", late);
    msg(store, 3, "assistant", "Launch 9,999 hai.", late + 20_000);
    assert.equal(silenceDue(store, { now: late + 5 * MIN, minutes: 3 }).length, 0);
    const early = Date.parse("2026-12-04T03:00:00Z"); // 08:30 IST
    msg(store, 3, "user", "hello", early);
    msg(store, 3, "assistant", "Namaste!", early + 20_000);
    assert.equal(silenceDue(store, { now: early + 5 * MIN, minutes: 3 }).length, 0);
  } finally { done(); }
});

test("never after stop, take-over, said no, an order, a closing line, a founder line, or while busy", () => {
  const { store, done } = scratch();
  try {
    const setup = (id, card = {}, userText = "aur batao") => {
      chat(store, id, card);
      msg(store, id, "user", userText, T0);
      msg(store, id, "assistant", "Zaroor!", T0 + 20_000);
    };
    setup(10); store.setFlag(10, "stopped", 1);
    setup(11); store.setFlag(11, "paused", 1);
    setup(12, { interest: "said_no" });
    setup(13); const o = store.newOrder(13, "launch"); store.updateOrder(o.id, { state: "confirmed" });
    setup(14, {}, "ok thanks, baad me baat karte hai");
    chat(store, 15); msg(store, 15, "user", "hi", T0); msg(store, 15, "assistant", "[team] We will call you", T0 + 20_000);
    setup(16);
    setup(17); // control: due
    const due = silenceDue(store, { now: T0 + 5 * MIN, minutes: 3, skip: new Set([16]) }).map((d) => d.chat_id);
    assert.deepEqual(due, [17]);
  } finally { done(); }
});

test("an old silence is the 20-30 h nudge's job, not a check-in; minutes 0 turns it off", () => {
  const { store, done } = scratch();
  try {
    chat(store, 20);
    msg(store, 20, "user", "theek hai", T0 - 25 * 60 * MIN);
    msg(store, 20, "assistant", "Kal ki baat aage badhaate hain?", T0 - 5 * MIN); // e.g. the day-after nudge
    assert.equal(silenceDue(store, { now: T0, minutes: 3 }).length, 0);
    chat(store, 21);
    msg(store, 21, "user", "hmm", T0);
    msg(store, 21, "assistant", "Koi sawaal?", T0 + 20_000);
    assert.equal(silenceDue(store, { now: T0 + 5 * MIN, minutes: 0 }).length, 0);
  } finally { done(); }
});

test("the event prompt asks for one warm, model-written check-in with their name", () => {
  const e = silenceEvent(3.4, "Shivam");
  assert.match(e, /SILENCE CHECK-IN/);
  assert.match(e, /Shivam ji/);
  assert.match(e, /bura laga/);
  assert.match(e, /their language and script/);
  assert.match(e, /no actions/);
  assert.doesNotMatch(silenceEvent(3, null), /ji"/);
});

// ---------- live bug 2026-12-03 14:07 (chat 5589536490): 39-min silence, URL read as English, career pitch sent ----------
test("live bug 3: only a 3-20 minute silence is mid-conversation (39 min is not)", () => {
  const { store, done } = scratch();
  try {
    chat(store, 30, { name: "Shivam", lang_key: "hiR" });
    msg(store, 30, "user", "shivambhadoriya.com", T0);
    msg(store, 30, "assistant", "Main abhi aapki website dekh rahi hoon", T0 + 20_000);
    assert.equal(silenceDue(store, { now: T0 + 39 * MIN, minutes: 3 }).length, 0, "39 min: no check-in");
    assert.equal(silenceDue(store, { now: T0 + 21 * MIN, minutes: 3 }).length, 0, "21 min: no check-in");
    assert.equal(silenceDue(store, { now: T0 + 10 * MIN, minutes: 3 }).length, 1, "10 min: check-in");
  } finally { done(); }
});

test("live bug 2: a bare URL / number / emoji / system text is not 'English' - their last real text decides", () => {
  const history = [
    { role: "user", kind: "text", text: "mujhe apni website ke baare me baat karni hai" },
    { role: "assistant", kind: "text", text: "Zaroor, website ka link bhejiye" },
    { role: "user", kind: "text", text: "shivambhadoriya.com" },
  ];
  assert.equal(langTextOf("shivambhadoriya.com", history.slice(0, 2)), "mujhe apni website ke baare me baat karni hai");
  assert.equal(langTextOf("(quiet for a few minutes)", history), "mujhe apni website ke baare me baat karni hai");
  assert.equal(langTextOf("https://shivambhadoriya.com/work 👍", history), "mujhe apni website ke baare me baat karni hai");
  assert.equal(langTextOf("9876543210", history), "mujhe apni website ke baare me baat karni hai");
  assert.equal(langTextOf("🙏", []), "", "nothing real: no language claim");
  assert.equal(langTextOf("can you check my site", history), "can you check my site", "a real English message stays English");
  assert.equal(dominantScript(langTextOf("shivambhadoriya.com", history)), "latin");
});

test("live bug 1: the check-in fallback is a code-written check-in in their script, varied, never a pitch", () => {
  const PITCH = /career|job|package|price|website ban|launch|order|₹|\d/i;
  const seen = new Set();
  for (let seed = 0; seed < 3; seed++) {
    const r = checkInText("hiR", "Shivam", seed);
    assert.match(r, /^Shivam ji/);
    assert.match(r, /bura laga|accha na laga/);
    assert.doesNotMatch(r, PITCH);
    seen.add(r);
  }
  assert.equal(seen.size, 3, "varied");
  assert.match(checkInText("hi", "Shivam", 0), /^Shivam जी, सब ठीक\?/);
  assert.match(checkInText("hi", null, 1), /[ऀ-ॿ]/);
  assert.match(checkInText("gu", "Bharat", 2), /[઀-૿]/);
  assert.match(checkInText("en", "Layal", 0), /^Layal, all good\?/);
  assert.doesNotMatch(checkInText("hiR", null, 0), /undefined|null/);
  assert.equal(checkInText("ja", "健一", 0), null, "no line for that language: skip");
});
