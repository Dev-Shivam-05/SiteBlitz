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
// Round 3: "kis field me ho / kya kaam karte ho" (her bridge questions) and "designer" count as work too.
const WORK_RE = /\b(website|site|web|preview|price|rate|package|design\w*|page|logo|colou?rs?|rang|photo|naam|name|change|badal\w*|payment|advance|domain|hosting|kharcha|cost|order|banwa|bana\s*do|seo|google|app|launch|business|dhandh\w*|dukaan|dukan|shop|store|salon|parlou?r|clinic|cafe|restaurant|customer\w*|grahak|client\w*|sales?|bikri|marketing|instagram|insta|whatsapp|portfolio|resume|cv|job\s+(chahiye|dhoond|search|change|switch)|interview|placement|freelanc\w*|project\w*|kaam\s+(kya|kaisa|kis)|kya\s+kaam|kya\s+karte|field|profession|work|kitna|kitne|how much|help|madad)\b|₹|\$|वेबसाइट|साइट|दुकान|बिज़नेस|बिजनेस|ग्राहक|कस्टमर|प्राइस|कीमत|ऑर्डर|डिज़ाइन|नौकरी|વેબસાઇટ|સાઇટ|દુકાન|ધંધ|બિઝનેસ|ગ્રાહક|ભાવ|કિંમત|ઓર્ડર|ડિઝાઇન|નોકરી/i;
// Not small talk either: busy / later (a closing), a stop or a no, a price push ("bahut jyada hai"), a deadline, a
// problem (round 3: these short messages fell through to "social").
const NOT_SOCIAL_RE = /\b(busy|baad\s*m(e|ein)|later|abhi\s+nahi|nahi\s+chahiye|nhi\s+chahiye|not\s+interested|stop|band\s+karo|rehne\s+do|jyada|zyada|jada|mehenga|mehnga|expensive|costly|sasta|discount|kal\s+tak|tak\s+chahiye|deadline|urgent|problem|issue|dikkat|pareshan\w*|chahiye)\b|नहीं\s+चाहिए|ज़्यादा|ज्यादा|महंगा|चाहिए|નથી\s+જોઈ|જોઈએ|મોંઘ/i;
// A deferral of the website itself (not a "bye, baad me baat karte"): after it, no unasked bridges (round 3, Q5).
const DEFER_RE = /\b(website|site|abhi)\s+(ki\s+)?(nahi|nhi)\s+(chahiye|banwani|banwana)|\bnot\s+interested\b|\bno\s+need\b|\b(zaroorat|jarurat|jarur)\s+nahi\b|\bnahi\s+banwan[ai]\b/i;
// "Who are you / introduce yourself": answered in full (name, SiteBlitz, how she helps THEM), never as small talk.
// Round 2: "introduce me to your designer" is NOT about her, so "introduce" needs yourself / khud / apna.
export const INTRO_RE = /\bintroduce\s+(yourself|urself|your\s*self)\b|\b(khud|apna|apne)\s+(ko\s+|aap\s+ko\s+)?(introduce|introduction|intro|parichay)\b|\bself[\s-]?intro\w*|\bintroduction\s+(do|dijiye|dena|please|pls)\b|\b(tame|tamey|tme)\s+(kon|koun|kaun)\s+(cho|chho|chhe)\b|\b(aap|ap|tum)\s+(ho|hain|hai)\s+(kaun|kon|koun)\b|\b(aap|ap|tum|tu)\s+(hai\s+)?(kaun|kon|koun)\b|\b(kaun|kon)\s+(ho|hain|hai|hoon)\s+(aap|ap|tum)\b|\bwho\s+(are|r)\s+(you|u)\b|\babout\s+yourself\b|\bapne\s+baare\s+me\w*\b|\bkhud\s+ke\s+baare\b|\b(aap|ap|tum)\s+kya\s+(karti|karte|karta)\s+(ho|hain|hai)\b|\bwhat\s+do\s+you\s+do\b|आप\s+कौन|कौन\s+हो|आपके\s+बारे|अपने\s+बारे\s+में\s+(बताओ|बताइए|बताइये|बताएं)|परिचय\s+(दो|दें|दीजिए|दीजिये|कराइए|करवाइए)|તમે\s+કોણ|કોણ\s+છો|તમારો\s+પરિચય|પોતાના\s+વિશે/i;
export const isIntroAsk = (t) => INTRO_RE.test(String(t || ""));

/** Small talk: a greeting, "kaise ho", how their day is going, a joke - nothing about work or needs. */
export function isSocial(t) {
  const s = String(t || "").trim();
  if (!s) return false;
  if (isIntroAsk(s) || isAiQuestion(s) || NOT_SOCIAL_RE.test(s)) return false;
  if (isSmallTalk(s)) return true;
  return !WORK_RE.test(s) && s.split(/\s+/).length <= 14;
}

// "India" is what the card writer puts in `city` when only the country is known (round 2), so it is not a city.
const filled = (v) => v != null && String(v).trim() !== "" && !(Array.isArray(v) && !v.length) && !/^(unknown|india|none|null|n\/a)$/i.test(String(v).trim());
// A bare product ("website", "portfolio site") is what they asked for, not the outcome they want (round 3, bug 14).
const outcome = (v) => filled(v) && !/^(an?\s+)?(new\s+)?(website|site|web\s*site|app|portfolio(\s+(site|website))?|landing\s+page)$/i.test(String(v).trim());
const factsText = (card) => (card.facts || []).join(" ").toLowerCase();

// The facts a great salesperson learns, in the order that feels natural, per kind of person. `ask` is the idea of the
// question (Roman Hindi); the model says it in the person's own language and words.
const BUSINESS_FACTS = [
  // Round 2: goal and pain, audience and channels, country and city are separate facts.
  { key: "what", has: (c) => filled(c.business_type), ask: "what they do (\"aapka kaam kis cheez ka hai?\")" },
  { key: "name", has: (c) => filled(c.business_name), ask: "the business name (it lets you show their own free preview)" },
  { key: "goal", has: (c) => outcome(c.goal) || outcome(c.wants), ask: "what they want to happen (more customers, bookings, orders on WhatsApp, look more trusted ...)" },
  { key: "customers", has: (c) => filled(c.audience), ask: "who their customers are (\"zyada kis tarah ke customers aate hain?\")" },
  { key: "channels", has: (c) => filled(c.channels), ask: "how customers find them today (\"log aap tak kaise pahunchte hain: Instagram, Google, jaan-pehchaan?\")" },
  // Round 3: a price objection is a barrier to buying from us, not a problem in their business.
  { key: "pain", has: (c) => filled(c.worry), ask: "what gets in the way (\"isme sabse zyada dikkat kahan aati hai?\")" },
  { key: "city", has: (c) => filled(c.city), ask: "which city the business is in" },
  { key: "timeline", has: (c) => filled(c.timeline), ask: "by when they want it (season, opening, event)" },
  { key: "decider", has: (c) => /papa|father|partner|wife|husband|boss|owner|decid|bhai|family/.test(factsText(c)), ask: "whether anyone else decides with them (only once price talk starts)" },
  { key: "budget", has: (c) => filled(c.budget), ask: "a soft budget (\"kitne tak ka soch rahe the?\", only after the value is clear)" },
];
const PERSON_FACTS = [
  { key: "what", has: (c) => filled(c.role) || (filled(c.business_type) && /portfolio|student|job|fresher/i.test(c.business_type)), ask: "what they do now (study, job, freelance)" },
  // Who the site is for (recruiters, clients) says the goal too.
  { key: "goal", has: (c) => outcome(c.goal) || outcome(c.wants) || filled(c.audience), ask: "what they want next (a better job, clients, an internship)" },
  { key: "stuck", has: (c) => filled(c.worry), ask: "where it gets stuck (no calls, weak CV, no portfolio, no clients)" },
  { key: "proof", has: (c) => /github|behance|linkedin|project|\.com|\.in|\.dev|portfolio/.test(factsText(c)), ask: "what work they can show (projects, a link)" },
  { key: "timeline", has: (c) => filled(c.timeline), ask: "by when (placements, interviews, a client deadline)" },
  { key: "budget", has: (c) => filled(c.budget), ask: "a soft budget, only once a paid step fits" },
];

// Round 3: package names alone ("Launch and Business") are not price talk; an amount or a price token is.
const PRICE_SAID_RE = /₹\s?\d|US\$\s?\d|\$\s?\d|\{(LAUNCH|BUSINESS|SPECIAL)_PRICE\}/;

/**
 * { stage, known, missing, next, social, pivot, line }. `history` = [{ role, text }], `userText` = this message.
 * Stages: new -> knowing -> ready_for_preview -> preview_followed_up -> deciding -> ordering / customer; closed after a no.
 */
export function salesState({ card = {}, history = [], previewSent = false, userText = "", hasOrder = false } = {}) {
  const individual = card.person_type === "individual" || (card.person_type !== "business" && !card.business_name && filled(card.role));
  const list = individual ? PERSON_FACTS : BUSINESS_FACTS;
  const known = list.filter((f) => f.has(card)).map((f) => f.key);
  const missing = list.filter((f) => !f.has(card));
  // Round 2: only recent price talk counts (an old quote does not pin someone to "deciding" forever).
  const recent = history.slice(-8);
  const priceSaid = PRICE_SAID_RE.test(recent.filter((m) => m.role !== "user").map((m) => m.text || "").join(" "));
  // Sent is not seen: "preview_followed_up" means they wrote after the preview went out (this message included, round 3 bug 1;
  // `history` never holds the current message: sitara.mjs drops it). A reply proves the talk went on, not that they
  // opened it, so the aim for that stage is to ask once what they think.
  const pi = history.map((m) => m.role !== "user" && /^\[sent (the )?(homepage )?preview/i.test(m.text || "")).lastIndexOf(true);
  const seen = previewSent && pi >= 0 && (history.slice(pi + 1).some((m) => m.role === "user") || !!String(userText || "").trim());
  // Ordering lasts while they go through it (round 3 bug 7): their "kaise shuru karein" in the last few messages, or the
  // order summary on screen, not only in this one message.
  // "preview bana do" asks for the free preview, not to order. But "preview mast hai!! ab aage kya karna hai?" (preview
  // only mentioned, not asked for) is a go-ahead: the human eval case preview-liked-next got the goal question instead.
  const PREVIEW_ASK_RE = /\b(preview|demo|sample)\b[^.!?]{0,20}\b(bana|banao|bhej|dikha|chahiye|de\s*do|send|make|show)|\b(bana|bhej|dikha)\w*(\s+(do|de|dena))?\s+(ek\s+)?(preview|demo|sample)|\bdikha(o|na|iye|do)?\b/i;
  const wantsOrder = (s) => wantsNextStep(s) && !PREVIEW_ASK_RE.test(s);
  // Round 5: the latest refusal wins: a go-ahead from before their newest "nahi chahiye" no longer counts.
  const REFUSE_RE = /\b(nahi|nhi)\s+(chahiye|karna|banwana|lena)|\bnot\s+interested\b|\brehne\s+do\b|\bcancel\b|\bmat\s+karo\b|\bno\s+thanks?\b/i;
  const window6 = history.slice(-6);
  const lastNo = Math.max(-1, ...window6.map((m, i) => (m.role === "user" && REFUSE_RE.test(m.text || "") ? i : -1)));
  const sinceNo = window6.slice(lastNo + 1);
  const ordering = !REFUSE_RE.test(userText) && (wantsOrder(userText)
    || sinceNo.some((m) => m.role === "user" && wantsOrder(m.text || ""))
    || sinceNo.some((m) => m.role !== "user" && /^\[showed order summary/i.test(m.text || "")));
  // A no can be taken back by their own words (round 3 bug 9): asking to start, or a work request in this message.
  const reopened = ordering || (WORK_RE.test(userText) && /\b(chahiye|banwa|bana|want|need|kaise|kitn)\w*/i.test(userText) && !DEFER_RE.test(userText));
  // Stages come from evidence only (round 2): an order in the system, their own words asking to go ahead, a recorded no.
  // Hot interest or the model's stage label is never consent to order. `hasOrder` is the latest order's state
  // ("confirmed" / "done" = customer; "quote" = a custom quote they have not accepted yet = deciding, round 3 bug 8).
  let stage = "new";
  if (hasOrder && hasOrder !== "quote") stage = "customer";
  else if (card.interest === "said_no" && !reopened) stage = "closed";
  else if (ordering) stage = "ordering";
  // Round 3 bug 6: only recent price talk (or a custom quote) makes "deciding"; a stored objection alone does not.
  else if (priceSaid || hasOrder === "quote") stage = "deciding";
  else if (previewSent) stage = seen ? "preview_followed_up" : "preview_sent";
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
  // Round 3 (Q5): someone who put the website off ("abhi website nahi chahiye") and now chats as a friend gets no unasked
  // bridge in this history window; they reopen it themselves.
  const deferred = !reopened && (history.some((m) => m.role === "user" && DEFER_RE.test(m.text || "")) || DEFER_RE.test(factsText(card)));
  const pivot = social >= 2 && !bridged && !deferred && !isClosing(t) && !isSad(t) && !isAngry(t) && !["closed", "customer"].includes(stage);
  // They brought up their own work in passing ("clients are driving me crazy"): hear it, ask about it (round 3 eval).
  const workTalk = !pivot && !social && ["new", "knowing"].includes(stage) && WORK_RE.test(t) && !/[?？]/.test(t)
    && !/\b(chahiye|banwa|bana|want|need|price|kitn|website|site)\w*/i.test(t) && !isClosing(t);
  // The next best fact: price-stage facts (decider, budget) wait until price talk; before that the earliest missing one.
  const early = missing.filter((f) => !["decider", "budget"].includes(f.key));
  const next = ["deciding", "ordering"].includes(stage) ? missing[0] || null : early[0] || null;
  const knownText = individual
    ? [card.role, card.goal || card.wants, card.worry, card.timeline].filter(filled).join("; ")
    : [card.business_type, card.business_name, card.city, card.audience, card.goal || card.wants, card.timeline].filter(filled).join("; ");
  // Round 3 (Q4): a short line. The SALES MIND prompt block says how; this says where they are and what is next.
  const STEP = {
    new: "learn what they do",
    knowing: individual ? "learn their goal, then the one fitting help" : "learn the business name for their free preview",
    ready_for_preview: individual ? "suggest the one fitting help" : "their free homepage preview when it fits",
    preview_sent: "let them look; when they write, ask once what they think",
    // No quoted Roman Hindi here: the model copied "design aapki pasand..." word for word right after "tum bolo" (human eval aap-to-tum).
    preview_followed_up: "what they think of the preview (does the design feel like theirs, anything to change), in their own register; price only when asked",
    deciding: "the real concern, one true fact, one easy next step",
    ordering: "they want to go ahead: restate their need and the package in one line, then the order buttons (2 taps); nothing starts without their yes",
    customer: "their order; a new need is scoped like any request",
    closed: "sales paused: answer only what they ask, no pitch",
  }[stage];
  const intro = isIntroAsk(t);
  const parts = [`SALES (code): stage ${stage}; aim: ${STEP}.`];
  if (knownText) parts.push(`Known: ${knownText}.`);
  // An introduction request or a bridge replaces the ordinary "ask next" (no competing instructions).
  // A bare "ok / haan / 👍" gets a short reply with no new question (human eval ok-after-question: "ok" got a long
  // features question).
  const bare = REACTION.test(t) || /^\s*(\p{Extended_Pictographic}|\s)+$/u.test(t);
  // Round 5: after a put-off, no discovery questions either (only what they bring up).
  if (next && !intro && !pivot && !bare && !deferred && !["customer", "closed"].includes(stage)) parts.push(`Ask if it fits (one question): ${next.ask}.`);
  if (pivot) {
    parts.push(`SMALL TALK: a few warm words, then ONE light question that bridges to their ${individual ? "work or goal" : "business"}${next?.key === "what" ? ": ask plainly what they do (\"waise aap kya kaam karte ho?\")" : next ? `, ideally about ${next.ask}` : ""}, through what they just said if you can. No price, no package.`);
  }
  if (workTalk) parts.push("They mentioned their own work: show you heard it, then one curious question about that work (not a pitch).");
  if (intro) {
    parts.push("INTRO: they ask who you are. 2 short bubbles, 25-45 words: Sitara, SiteBlitz's AI advisor (say AI plainly); at most two SiteBlitz services that fit THEM, tied to their work, never a list; at most one question the card does not answer (none if irritated).");
  }
  return { stage, known, missing: missing.map((f) => f.key), next: next?.key || null, social, pivot, deferred, line: parts.join(" ") };
}
