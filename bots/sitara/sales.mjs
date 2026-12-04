// Sitara's sales mind, the code half (Director 2026-12-05, debate docs/debate/2026-12-05-sitara-sales-mind).
// Worked out by code from the memory card and the chat on every reply, never by the model:
//   stage     where this person is on the way from a hello to a customer
//   known     what she already knows about them (never asked again)
//   next      the ONE fact worth learning next, with a natural way to ask it
//   social    how many of their messages in a row were small talk (no work, no need, no question about SiteBlitz)
//   pivot     whether THIS reply should turn the talk to their work (owner: small talk is fine, but every chat is
//             steered to their business or needs within a turn or two)
// The result is one short STATE line for the prompt (salesLine) plus fields for the log and the eval.
import { isSmallTalk, isClosing, isSad, isAngry, isAiQuestion, wantsNextStep } from "./style.mjs";

// Words that make a message about work, needs or SiteBlitz (any of these = not small talk). Native scripts too (debate
// round 2: "मुझे वेबसाइट बनवानी है" / "મારે વેબસાઇટ બનાવવી છે" must never count as small talk).
const WORK_RE = /\b(website|site|web|preview|price|rate|package|design|page|logo|colou?rs?|rang|photo|naam|name|change|badal\w*|payment|advance|domain|hosting|kharcha|cost|order|banwa|bana\s*do|seo|google|app|launch|business|dhandh\w*|dukaan|dukan|shop|store|salon|parlou?r|clinic|cafe|restaurant|customer\w*|grahak|client\w*|sales?|bikri|marketing|instagram|insta|whatsapp|portfolio|resume|cv|job\s+(chahiye|dhoond|search|change|switch)|interview|placement|freelanc\w*|project\w*|kaam\s+(kya|kaisa)|kitna|kitne|how much|help|madad)\b|₹|\$|वेबसाइट|साइट|दुकान|बिज़नेस|बिजनेस|ग्राहक|कस्टमर|प्राइस|कीमत|ऑर्डर|डिज़ाइन|नौकरी|વેબસાઇટ|સાઇટ|દુકાન|ધંધ|બિઝનેસ|ગ્રાહક|ભાવ|કિંમત|ઓર્ડર|ડિઝાઇન|નોકરી/i;
// Not small talk either: busy / later (a closing), a stop or a no.
const NOT_SOCIAL_RE = /\b(busy|baad\s*m(e|ein)|later|abhi\s+nahi|nahi\s+chahiye|not\s+interested|stop|band\s+karo|rehne\s+do)\b/i;
// "Who are you / introduce yourself": answered in full (name, SiteBlitz, how she helps THEM), never as small talk.
// Round 2: "introduce me to your designer" is NOT about her, so "introduce" needs yourself / khud / apna.
export const INTRO_RE = /\bintroduce\s+(yourself|urself|your\s*self)\b|\b(khud|apna|apne)\s+(ko\s+|aap\s+ko\s+)?(introduce|introduction|intro|parichay)\b|\bself[\s-]?intro\w*|\bintroduction\s+(do|dijiye|dena|please|pls)\b|\b(tame|tamey|tme)\s+(kon|koun|kaun)\s+(cho|chho|chhe)\b|\b(aap|ap|tum)\s+(ho|hain|hai)\s+(kaun|kon|koun)\b|\b(aap|ap|tum|tu)\s+(hai\s+)?(kaun|kon|koun)\b|\b(kaun|kon)\s+(ho|hain|hai|hoon)\s+(aap|ap|tum)\b|\bwho\s+(are|r)\s+(you|u)\b|\babout\s+your(self)?\b|\bapne\s+baare\s+me\w*\b|\bkhud\s+ke\s+baare\b|\b(aap|ap|tum)\s+kya\s+(karti|karte|karta)\s+(ho|hain|hai)\b|\bwhat\s+do\s+you\s+do\b|आप\s+कौन|कौन\s+हो|अपने\s+बारे|परिचय|તમે\s+કોણ|કોણ\s+છો|તમારો\s+પરિચય|પોતાના\s+વિશે/i;
export const isIntroAsk = (t) => INTRO_RE.test(String(t || ""));

/** Small talk: a greeting, "kaise ho", how their day is going, a joke - nothing about work or needs. */
export function isSocial(t) {
  const s = String(t || "").trim();
  if (!s) return false;
  if (isIntroAsk(s) || isAiQuestion(s) || NOT_SOCIAL_RE.test(s)) return false;
  if (isSmallTalk(s)) return true;
  return !WORK_RE.test(s) && s.split(/\s+/).length <= 14;
}

const filled = (v) => v != null && v !== "" && !(Array.isArray(v) && !v.length) && !/^(unknown|india|none|null)$/i.test(String(v).trim());
const factsText = (card) => (card.facts || []).join(" ").toLowerCase();

// The facts a great salesperson learns, in the order that feels natural, per kind of person. `ask` is the idea of the
// question (Roman Hindi); the model says it in the person's own language and words.
const BUSINESS_FACTS = [
  // Round 2: goal and pain, audience and channels, country and city are separate facts.
  { key: "what", has: (c) => filled(c.business_type), ask: "what they do (\"aapka kaam kis cheez ka hai?\")" },
  { key: "name", has: (c) => filled(c.business_name), ask: "the business name (it lets you show their own free preview)" },
  { key: "goal", has: (c) => filled(c.goal) || filled(c.wants), ask: "what they want to happen (more customers, bookings, orders on WhatsApp, look more trusted ...)" },
  { key: "customers", has: (c) => filled(c.audience), ask: "who their customers are (\"zyada kis tarah ke customers aate hain?\")" },
  { key: "channels", has: (c) => filled(c.channels), ask: "how customers find them today (\"log aap tak kaise pahunchte hain: Instagram, Google, jaan-pehchaan?\")" },
  { key: "pain", has: (c) => filled(c.worry) || filled(c.objection), ask: "what gets in the way (\"isme sabse zyada dikkat kahan aati hai?\")" },
  { key: "city", has: (c) => filled(c.city), ask: "which city the business is in" },
  { key: "timeline", has: (c) => filled(c.timeline), ask: "by when they want it (season, opening, event)" },
  { key: "decider", has: (c) => /papa|father|partner|wife|husband|boss|owner|decid|bhai|family/.test(factsText(c)), ask: "whether anyone else decides with them (only once price talk starts)" },
  { key: "budget", has: (c) => filled(c.budget), ask: "a soft budget (\"kitne tak ka soch rahe the?\", only after the value is clear)" },
];
const PERSON_FACTS = [
  { key: "what", has: (c) => filled(c.role) || (filled(c.business_type) && /portfolio|student|job|fresher/i.test(c.business_type)), ask: "what they do now (study, job, freelance)" },
  { key: "goal", has: (c) => filled(c.goal) || filled(c.wants), ask: "what they want next (a better job, clients, an internship)" },
  { key: "stuck", has: (c) => filled(c.worry), ask: "where it gets stuck (no calls, weak CV, no portfolio, no clients)" },
  { key: "proof", has: (c) => /github|behance|linkedin|project|\.com|\.in|\.dev|portfolio/.test(factsText(c)), ask: "what work they can show (projects, a link)" },
  { key: "timeline", has: (c) => filled(c.timeline), ask: "by when (placements, interviews, a client deadline)" },
  { key: "budget", has: (c) => filled(c.budget), ask: "a soft budget, only once a paid step fits" },
];

const PRICE_SAID_RE = /₹\s?\d|US\$\s?\d|\{(LAUNCH|BUSINESS)_PRICE\}|\bLaunch\b[^.]{0,40}\bBusiness\b/;

/**
 * { stage, known, missing, next, social, pivot, line }. `history` = [{ role, text }], `userText` = this message.
 * Stages: new -> knowing -> ready_for_preview -> preview_seen -> deciding -> ordering / customer; closed after a no.
 */
export function salesState({ card = {}, history = [], previewSent = false, userText = "", hasOrder = false } = {}) {
  const individual = card.person_type === "individual" || (card.person_type !== "business" && !card.business_name && filled(card.role));
  const list = individual ? PERSON_FACTS : BUSINESS_FACTS;
  const known = list.filter((f) => f.has(card)).map((f) => f.key);
  const missing = list.filter((f) => !f.has(card));
  // Round 2: only recent price talk counts (an old quote does not pin someone to "deciding" forever).
  const recent = history.slice(-8);
  const priceSaid = PRICE_SAID_RE.test(recent.filter((m) => m.role !== "user").map((m) => m.text || "").join(" "));
  // Sent is not seen: seen once they wrote anything after the preview went out.
  const pi = history.map((m) => m.role !== "user" && /^\[sent (the )?(homepage )?preview/i.test(m.text || "")).lastIndexOf(true);
  const seen = previewSent && pi >= 0 && history.slice(pi + 1).some((m) => m.role === "user");
  // Stages come from evidence only (round 2): an order in the system, their own words asking to go ahead, a recorded no.
  // Hot interest or the model's stage label is never consent to order.
  let stage = "new";
  if (hasOrder) stage = "customer";
  else if (card.interest === "said_no") stage = "closed";
  else if (wantsNextStep(userText)) stage = "ordering";
  else if (priceSaid || filled(card.objection)) stage = "deciding";
  else if (previewSent) stage = seen ? "preview_seen" : "preview_sent";
  else if (individual ? known.includes("what") && known.includes("goal") : known.includes("what") && known.includes("name")) stage = "ready_for_preview";
  else if (known.length) stage = "knowing";

  // Their small-talk run: this message and the ones right before it with no work in them.
  // Round 2: a bare "haan" / "nahi" / "ok" right after her question is an ANSWER (a yes to the preview, a no), not small talk.
  const all = [...history, { role: "user", text: userText }];
  const REACTION = /^\s*(haan|haa|ha|han|hn|ji|jee|nahi|nahin|na|no|yes|yeah|ok|okay|okk|k|hmm|👍)\s*[.!]*\s*$/i;
  const socialAt = (i) => {
    const prev = [...all.slice(0, i)].reverse().find((m) => m.role !== "user")?.text || "";
    return isSocial(all[i].text) && !(REACTION.test(all[i].text || "") && /[?？]\s*\S{0,3}\s*$/.test(prev));
  };
  let social = 0;
  for (let i = all.length - 1; i >= 0; i--) {
    if (all[i].role !== "user") continue;
    if (!socialAt(i)) break;
    social++;
  }
  const t = String(userText || "");
  // Pivot: after one social exchange (this is at least their 2nd social message in a row), unless the moment is for
  // something else (closing, sad, angry, a no, a customer chatting after the order).
  // A bridge they ignored (her last message asked about their work, they answered with small talk again) is not
  // repeated right away (debate round 1: "never force or repeat an unwanted bridge").
  // Round 2: ONE bridge per unbroken small-talk run: if any of her replies inside this run already asked about their work,
  // no new bridge until they bring up work themselves.
  // `social` counts this message too, so the run starts at their (social - 1)-th message from the end of the history.
  const runStart = (() => { if (social <= 1) return history.length; let n = 0; for (let i = history.length - 1; i >= 0; i--) { if (history[i].role === "user" && ++n >= social - 1) return i; } return 0; })();
  const bridged = history.slice(runStart).filter((m) => m.role !== "user").some((m) => ((m.text || "").match(/[^.!?？\n]*[?？]/g) || []).some((q) => WORK_RE.test(q)));
  const pivot = social >= 2 && !bridged && !isClosing(t) && !isSad(t) && !isAngry(t) && !["closed", "customer"].includes(stage);
  // The next best fact: price-stage facts (decider, budget) wait until price talk; before that the earliest missing one.
  const early = missing.filter((f) => !["decider", "budget"].includes(f.key));
  const next = ["deciding", "ordering"].includes(stage) ? missing[0] || null : early[0] || null;
  const knownText = individual
    ? [card.role, card.goal || card.wants, card.worry, card.timeline].filter(filled).join("; ")
    : [card.business_type, card.business_name, card.city, card.audience, card.goal || card.wants, card.timeline].filter(filled).join("; ");
  const STEP = {
    new: "learn who they are and what they do",
    knowing: individual ? "learn their goal, then the one fitting help" : "learn the business name for their free preview",
    ready_for_preview: individual ? "suggest the one fitting help (portfolio site, profile, job help)" : "the free preview of their own homepage (when they want it or nothing else is open)",
    preview_sent: "let them look; when they write, ask once what they think of it",
    preview_seen: "their opinion of the preview, then what is included / the price when they ask",
    deciding: "the real objection, one true fact, an easy next step (never give up on a price objection)",
    ordering: "the order (2 taps here), restate their need and the package in one line",
    customer: "their order and its status; small talk is fine",
    closed: "respect the no; warm, short, no pitch",
  }[stage];
  const parts = [`SALES STAGE (code): ${stage}. Next step in the sale: ${STEP}.`];
  if (knownText) parts.push(`Known: ${knownText}.`);
  if (next && !["customer", "closed"].includes(stage)) parts.push(`Next thing worth learning (only when it fits, one question): ${next.ask}.`);
  if (pivot) {
    parts.push(`SMALL TALK RUN: ${social} of their messages in a row are small talk. In THIS reply, answer it in a few warm words, then bridge to their ${individual ? "work or goal" : "business"} through something they just said (their day, their job, their mood): one light, curious question${next ? ` (ideally about ${next.key})` : ""}. A bridge, not a pitch: no price, no package.`);
  }
  if (isIntroAsk(t)) {
    parts.push("THEY ASK WHO YOU ARE: introduce yourself properly in 2 short bubbles (25-45 words): you are Sitara, SiteBlitz's AI advisor (say AI plainly; never claim to be human); at most two things SiteBlitz does, the ones that fit THEM, tied to their work (never a service list); then at most one easy question about them that the card does not answer (none if they sound irritated).");
  }
  return { stage, known, missing: missing.map((f) => f.key), next: next?.key || null, social, pivot, line: parts.join(" ") };
}
