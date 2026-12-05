// One sales turn around replyBounded() (C1, owner 2026-12-05): what code decides before the model and what it enforces
// after it, on EVERY path (code answer, Groq, qwen, Gemini rescue, last-resort code answer).
//   prepareTurn(p)      -> p with p._obj (objection step + STATE line), p._change (a preview change request), p._lang,
//                          p._leadAsk (the one missing lead field worth asking)
//   codeTurn(p)         -> a code-written answer for "stop" and a plain preview change (team handoff), or null
//   finalizeTurn(p, r)  -> r with the objection step enforced, r.objState, r.handoff, r.lead (merged lead record)
// sitara.mjs stores r.objState (kv obj:<chat>), r.lead (table leads) and r.handoff (table handoffs + founder alert).
import { objectionTurn, isStop, stopLine, reasonQuestion, exitLine, ackLine } from "./objections.mjs";
import { buildLead, missingAsk, handoffRecord } from "./leads.mjs";
import { previewChangeAsk, handoffBubbles, handoffLine, saysHandoff } from "./handoff.mjs";
import { langOf } from "./fastpath.mjs";

const Q_RE = /[?？؟]/;
const orderActive = (p) => !!(p.order && p.order.state && p.order.state !== "draft");
// A change request that also asks something else ("colour badlo, aur price kya hai?") goes to the model; the handoff is
// still made and enforced in finalizeTurn.
const OTHER_ASK_RE = /\b(price|kitna|kitne|cost|rate|kab|when|how|kaise|domain|hosting|order|advance|payment)\b|कितना|कब|કેટલા|ક્યારે/i;

export function prepareTurn(p = {}) {
  if (p._prepared) return p;
  const q = { ...p, _prepared: true };
  q._lang = langOf(p) || "en";
  const text = String(p.userText || "");
  if (p.event || /^\(.*\)$/.test(text.trim())) return q;
  q._change = !orderActive(p) && previewChangeAsk(text, { previewSent: !!p.previewSent });
  if (!q._change && !orderActive(p)) {
    const obj = objectionTurn({ userText: text, history: p.history || [], state: p.objState || null, card: p.card || {} });
    if (obj && obj.step !== "reopened") q._obj = obj;
    else if (obj) q._objReset = obj.state;
  }
  q._leadAsk = missingAsk(p.lead || {}, { objection: q._obj, previewSent: !!p.previewSent });
  return q;
}

/** Code answers that must not wait for a model: stop (no question, no pitch) and a plain preview change (handoff). */
export function codeTurn(p = {}) {
  const t0 = Date.now();
  const lang = ["hiR", "en", "hi", "gu"].includes(p._lang) ? p._lang : "en";
  const base = { card: { ...(p.card || {}) }, team_note: null, extra_pages: null, asks_for: null, topic: "none", voice: lang === "en" ? "en-IN" : lang === "gu" ? "gu-IN" : "hi-IN", wants_order: false, ready_for_preview: false, needs_human: false };
  if (p._obj?.step === "stop" || (!p.event && isStop(p.userText))) {
    const b = [stopLine(lang)];
    return { out: { ...base, bubbles: b, spoken: b[0], intents: ["stop"], actions: [], heard: "code:stop", move: "rest", card: { ...base.card, interest: "said_no" } }, issues: [], warnings: [], tries: 0, mode: "fast", path: "fast", fastTopic: "stop", ms: Date.now() - t0, calls: [] };
  }
  const text = String(p.userText || "");
  if (p._change && !(Q_RE.test(text) && OTHER_ASK_RE.test(text))) {
    const b = handoffBubbles({ lang, card: p.card || {}, userText: text });
    return { out: { ...base, bubbles: b, spoken: b.join(" "), intents: ["detail_request"], actions: ["team_handoff"], heard: "code:preview change -> team", move: "answer",
      card: { ...base.card, preview_notes: [p.card?.preview_notes, text.slice(0, 200)].filter(Boolean).join("; ") } }, issues: [], warnings: [], tries: 0, mode: "fast", path: "fast", fastTopic: "handoff", ms: Date.now() - t0, calls: [] };
  }
  return null;
}

const dropQuestions = (bubbles) => bubbles.map((b) => b.split(/(?<=[.!?？।])\s+/).filter((s) => !Q_RE.test(s)).join(" ").trim()).filter(Boolean);

/** Enforce the turn's rules on any reply and attach objState, handoff and the merged lead. Mutates and returns r. */
export function finalizeTurn(p = {}, r = null) {
  if (!r || !r.out) return r;
  const out = r.out;
  const lang = ["hiR", "en", "hi", "gu"].includes(p._lang) ? p._lang : "en";
  out.bubbles = Array.isArray(out.bubbles) ? out.bubbles : [];
  out.actions = Array.isArray(out.actions) ? out.actions : [];
  const obj = p._obj || null;
  const stopped = (out.intents || []).includes("stop") || obj?.step === "stop";
  const name = String(out.card?.name || p.card?.name || "").trim().split(/\s+/)[0] || "";
  // ---- objection step ----
  if (obj && !stopped) {
    const codeAnswer = r.path === "code";
    if (obj.step === "reason") {
      if (codeAnswer) out.bubbles = [ackLine(obj.type, lang), reasonQuestion(obj.type, lang)].filter(Boolean);
      else if (!Q_RE.test(out.bubbles.join(" "))) {
        const q = reasonQuestion(obj.type, lang);
        if (q) out.bubbles = [...out.bubbles.slice(0, 2), q];
      }
      out.actions = out.actions.filter((a) => !["make_preview", "show_order_buttons", "remake_preview"].includes(a));
      if (obj.type !== "too_expensive") out.actions = out.actions.filter((a) => a !== "show_packages");
    } else if (obj.step === "angle") {
      if (codeAnswer) out.bubbles = [ackLine(obj.type, lang), reasonQuestion(obj.type, lang)].filter(Boolean);
      out.actions = out.actions.filter((a) => !["show_order_buttons", "remake_preview"].includes(a));
    } else if (obj.step === "exit") {
      let b = codeAnswer ? [] : dropQuestions(out.bubbles).slice(0, 2);
      if (!b.length || b.join(" ").split(/\s+/).length < 4) b = [exitLine(obj.type, lang, name)];
      out.bubbles = b;
      out.actions = out.actions.filter((a) => a === "voice_on" || a === "voice_off");
      out.wants_order = false;
      out.card = { ...(out.card || {}), interest: "said_no" };
    }
    r.objection = { type: obj.type, step: obj.step, angle: obj.angle || null };
  }
  // ---- preview change -> team handoff (never a remake by Sitara) ----
  const notesNew = out.card?.preview_notes && out.card.preview_notes !== p.card?.preview_notes;
  const modelRemake = out.actions.includes("remake_preview") && notesNew && p.previewSent;
  if (p._change || modelRemake) {
    out.actions = [...new Set(out.actions.filter((a) => a !== "remake_preview" && a !== "show_packages"))];
    if (!out.actions.includes("team_handoff")) out.actions.push("team_handoff");
    // A model reply that promised a new preview from her: replaced by the honest handoff.
    const says = out.bubbles.join(" ");
    if (/\b(bana\s+rahi|bana\s+deti|bhej\s+rahi|making|sending|naya\s+preview|new\s+preview)\b|बना\s*रही|બનાવી\s*રહી/i.test(says) && !saysHandoff(says)) {
      out.bubbles = handoffBubbles({ lang, card: { ...(p.card || {}), ...(out.card || {}) }, userText: p.userText });
    } else if (!saysHandoff(says)) out.bubbles = [...out.bubbles.slice(0, 2), handoffLine(lang)];
    out.wants_order = false;
    r.handoff = handoffRecord({ card: { ...(p.card || {}), ...(out.card || {}) }, userText: p.userText });
  }
  // ---- state to store ----
  if (stopped) r.objState = { ...(p.objState || {}), stopped: true, at: Date.now() };
  else if (obj) r.objState = { ...obj.state, lastReply: out.bubbles.join(" ").slice(0, 300) };
  else if (p._objReset) r.objState = p._objReset;
  // ---- lead ----
  const card = { ...(p.card || {}), ...Object.fromEntries(Object.entries(out.card || {}).filter(([, v]) => v != null && v !== "")) };
  r.lead = buildLead(p.lead || {}, { card, userText: p.userText || "", lang: p._lang, objection: obj ? { ...obj, state: r.objState } : null,
    handoff: r.handoff || null, stopped, intents: out.intents || [], actions: out.actions, previewSent: !!p.previewSent });
  if (r.handoff) r.handoff.lead = r.lead;
  return r;
}
