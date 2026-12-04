// Burst merge (F1, harsh review 2026-12-05; S6 speed round 2). People type in bursts: "hi" / "mera salon hai" /
// "Surat me" within a second. Before, each message was its own turn: three model calls, three replies, the second and
// third answering half a thought. Now plain text messages from one chat wait DEBOUNCE_MS for more (CAP_MS at most from
// the first one) and go to the brain as ONE turn, texts joined with a newline. Messages that arrive while a reply is
// being made join the next turn (the buffer is taken when that turn starts, not when its timer fired).
// A message that clearly asks the price / the order / the process skips the wait (FAST_RE): one turn at once, with
// whatever was already waiting in front of it. Commands, media, contacts and button taps are not buffered: the caller
// flushes the buffer first, so the order of everything a person sent stays the order of the turns.
export const DEBOUNCE_MS = Number(process.env.SITARA_BURST_MS || 1300);
export const CAP_MS = Number(process.env.SITARA_BURST_CAP_MS || 3000);

// Clear, complete asks: answering them at once beats waiting for a second message that rarely comes.
export const FAST_RE = /\b(price|prices|pricing|kitna|kitne|kitni|cost|how much|rate|charges?|fees?|order\s+(kar|karna|karo|kaise)|book\s+kar|aage\s+(ka|kya)|next\s+step|process\s+kya|payment\s+kaise|advance\s+kaise)\b|कितना|कीमत|ऑर्डर|કેટલા|કિંમત|ઓર્ડર/i;
export const isFastText = (t) => FAST_RE.test(String(t || ""));

/** A Telegram message that may wait for more: plain text, private chat, not a command. */
export const bufferable = (msg) => !!(msg && msg.chat?.type === "private" && typeof msg.text === "string" && msg.text.trim()
  && !msg.text.startsWith("/") && !msg.reply_to_message && !msg.contact && !msg.photo && !msg.voice && !msg.audio
  && !msg.video_note && !msg.document && !msg.sticker);

/** One message from several: the last one's fields (id, date, from), the texts joined with a newline. */
export function mergeMessages(msgs) {
  if (msgs.length === 1) return msgs[0];
  const last = msgs[msgs.length - 1];
  return { ...last, text: msgs.map((m) => m.text.trim()).filter(Boolean).join("\n"), merged: msgs.length };
}

/**
 * createBurst({ flush(chatId), debounceMs, capMs, isFast, now, setTimer, clearTimer }) ->
 *   { push(chatId, msg), take(chatId) -> msgs[], flushNow(chatId), pending(chatId) -> number }
 * flush(chatId) is called once per burst; it should enqueue a turn that calls take(chatId) when it RUNS (an empty
 * take means an earlier turn already took these messages: do nothing).
 */
export function createBurst({ flush, debounceMs = DEBOUNCE_MS, capMs = CAP_MS, isFast = isFastText, now = Date.now,
  setTimer = setTimeout, clearTimer = clearTimeout } = {}) {
  const bufs = new Map(); // chatId -> { msgs, first, timer, scheduled }
  const fire = (chatId) => {
    const b = bufs.get(chatId);
    if (!b || b.scheduled) return;
    if (b.timer) clearTimer(b.timer);
    b.timer = null;
    b.scheduled = true;
    flush(chatId);
  };
  return {
    push(chatId, msg) {
      let b = bufs.get(chatId);
      if (!b) { b = { msgs: [], first: now(), timer: null, scheduled: false }; bufs.set(chatId, b); }
      b.msgs.push(msg);
      // Already scheduled: the turn takes it when it starts (it is still waiting for an earlier turn of this chat).
      if (b.scheduled) return;
      if (isFast(msg.text)) return fire(chatId);
      if (b.timer) clearTimer(b.timer);
      const wait = Math.max(0, Math.min(debounceMs, b.first + capMs - now()));
      b.timer = setTimer(() => fire(chatId), wait);
    },
    take(chatId) {
      const b = bufs.get(chatId);
      if (!b) return [];
      if (b.timer) clearTimer(b.timer);
      bufs.delete(chatId);
      return b.msgs;
    },
    /** Something that must not wait (a command, media, a button tap) arrived: send what is waiting first. */
    flushNow(chatId) { if (bufs.has(chatId)) fire(chatId); },
    pending: (chatId) => bufs.get(chatId)?.msgs.length || 0,
  };
}
