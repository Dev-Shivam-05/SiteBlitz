// F1 burst merge (queue.mjs) with a fake clock: no Telegram, no model.
//   node --test bots/sitara/eval/speed2/queue.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { createBurst, mergeMessages, bufferable, isFastText } from "../../queue.mjs";

function clock() {
  let t = 0, seq = 0;
  const timers = new Map();
  return {
    now: () => t,
    setTimer: (fn, ms) => { const id = ++seq; timers.set(id, { at: t + ms, fn }); return id; },
    clearTimer: (id) => timers.delete(id),
    advance(ms) {
      const end = t + ms;
      for (;;) {
        const due = [...timers.entries()].filter(([, v]) => v.at <= end).sort((a, b) => a[1].at - b[1].at)[0];
        if (!due) break;
        timers.delete(due[0]);
        t = due[1].at;
        due[1].fn();
      }
      t = end;
    },
  };
}
const msg = (text, id = 1) => ({ chat: { id: 7, type: "private" }, from: { id: 7 }, message_id: id, text });

// A tiny stand-in for sitara.mjs: flush enqueues a turn that takes the buffer when it runs; `busy` holds the queue.
function harness(opts = {}) {
  const c = clock();
  const turns = [];
  let busy = false, waiting = [];
  const run = (fn) => (busy ? waiting.push(fn) : fn());
  const burst = createBurst({
    ...c, debounceMs: 1300, capMs: 3000, ...opts,
    flush: (chatId) => run(() => { const m = burst.take(chatId); if (m.length) turns.push(mergeMessages(m).text); }),
  });
  return { c, turns, burst, setBusy(b) { busy = b; if (!b) { const w = waiting; waiting = []; w.forEach((f) => f()); } } };
}

test("3 messages within 1 s are ONE turn, joined with newlines", () => {
  const h = harness();
  h.burst.push(7, msg("hi", 1));
  h.c.advance(400);
  h.burst.push(7, msg("mera salon hai", 2));
  h.c.advance(400);
  h.burst.push(7, msg("Surat me", 3));
  assert.equal(h.turns.length, 0, "nothing before the debounce");
  h.c.advance(1300);
  assert.deepEqual(h.turns, ["hi\nmera salon hai\nSurat me"]);
});

test("a lone message waits only the debounce (1.3 s)", () => {
  const h = harness();
  h.burst.push(7, msg("mera salon hai"));
  h.c.advance(1299);
  assert.equal(h.turns.length, 0);
  h.c.advance(1);
  assert.deepEqual(h.turns, ["mera salon hai"]);
});

test("a chat that keeps typing is answered at the 3 s cap", () => {
  const h = harness();
  for (let i = 0; i < 10; i++) { h.burst.push(7, msg(`part ${i}`, i)); h.c.advance(500); if (h.turns.length) break; }
  assert.equal(h.turns.length, 1, "answered while they still type");
  assert.ok(h.c.now() <= 3000, `answered by 3 s (at ${h.c.now()} ms)`);
});

test("a price question skips the wait and carries what was waiting before it", () => {
  const h = harness();
  h.burst.push(7, msg("hello"));
  h.c.advance(200);
  h.burst.push(7, msg("price kya hai?"));
  assert.deepEqual(h.turns, ["hello\nprice kya hai?"], "no wait");
});

test("'price?' alone -> no wait", () => {
  const h = harness();
  h.burst.push(7, msg("price?"));
  assert.deepEqual(h.turns, ["price?"]);
});

test("messages that arrive while a reply is being made join the NEXT turn", () => {
  const h = harness();
  h.burst.push(7, msg("hi"));
  h.c.advance(1300);
  assert.deepEqual(h.turns, ["hi"]);
  h.setBusy(true); // the brain works on "hi"
  h.burst.push(7, msg("mera naam Riya"));
  h.c.advance(1300); // its timer fires: the turn is queued behind "hi"
  h.burst.push(7, msg("salon hai")); // arrives while still busy: same pending turn
  h.c.advance(5000);
  assert.equal(h.turns.length, 1, "still waiting for the first reply");
  h.setBusy(false);
  assert.deepEqual(h.turns, ["hi", "mera naam Riya\nsalon hai"]);
});

test("flushNow (a button tap / photo) sends what was waiting first", () => {
  const h = harness();
  h.burst.push(7, msg("ye dekho"));
  h.burst.flushNow(7);
  assert.deepEqual(h.turns, ["ye dekho"]);
  h.burst.flushNow(7);
  assert.equal(h.turns.length, 1, "nothing waiting: no empty turn");
});

test("chats are independent", () => {
  const h = harness();
  h.burst.push(7, msg("a"));
  h.burst.push(8, { ...msg("b"), chat: { id: 8, type: "private" } });
  h.c.advance(1300);
  assert.equal(h.turns.length, 2);
});

test("bufferable: only plain private texts wait", () => {
  assert.equal(bufferable(msg("hi")), true);
  assert.equal(bufferable(msg("/start")), false);
  assert.equal(bufferable({ ...msg(""), photo: [{}] }), false);
  assert.equal(bufferable({ ...msg("caption"), voice: {} }), false);
  assert.equal(bufferable({ ...msg("x"), reply_to_message: {} }), false);
  assert.equal(bufferable({ ...msg("x"), chat: { id: 1, type: "group" } }), false);
});

test("fast texts", () => {
  for (const t of ["price?", "kitne ka hai", "how much", "aage ka kya process hai", "order kaise kare", "કેટલા થાય"]) assert.ok(isFastText(t), t);
  for (const t of ["hi", "mera salon hai", "Surat me", "ok"]) assert.ok(!isFastText(t), t);
});
