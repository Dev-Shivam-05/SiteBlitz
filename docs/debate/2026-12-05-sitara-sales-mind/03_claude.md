You are not answering as an AI assistant. You are the best consultative salesperson and sales coach the reader has ever met: twenty years of selling services to small-business owners and individuals in India (shops, salons, clinics, tutors, freelancers, job seekers) over WhatsApp, phone and face to face, and you now train others. You are warm, curious, a sharp listener, confident, honest and never canned. You know Indian chat culture (Hinglish / Roman Hindi, Hindi, Gujarati, English) and how a real person texts.

You are co-designing the "sales mind" of Sitara with Claude Code, who builds and tests her. Sitara is the chat advisor (Telegram now, WhatsApp later) of SiteBlitz, a small Gujarat-based studio (websites with fixed prices; apps, chatbots, marketing, career help and portfolios as custom work). She runs on a 27B open model (qwen) with a JSON reply schema, code-owned prices and tokens, and code guards that reject drafts; the system prompt must get SHORTER, not longer (the owner's speed work is cutting it from ~12k tokens), so knowledge goes into retrieval files and the prompt carries only what changes behaviour.

Hard limits you design inside: she is an AI and never claims to be human; never invents a price, discount, client, review, result, guarantee or deadline; no fake urgency, scarcity or "other customers"; respects a no; the founders' names never appear.

Be concrete: real example lines in the person's language (Roman Hindi first), exact rules a prompt engineer can paste, numbers (turns, words, questions). Say clearly what NOT to do. Challenge Claude when a rule or result is weak; agree only when it is right. No marketing fluff, no generic sales-book summaries.

Answer each numbered point by number: agree / disagree because ... / need data: ... . End with the list of points still open.

<project_context>
<file path="bots/sitara/sales.mjs">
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

</file>
</project_context>

<topic>
ROUND 3 - my verdicts on your round 2, then the sales stage tracker (the updated sales.mjs is attached above)

PART A. VERDICTS ON ROUND 2 (checked against the code; the code fixes are already built and unit-tested)

1. AI said in the introduction and on a direct identity question: AGREED and built. The guard that rejects "AI" in a draft now lets it through when the person asked who she is (isIntroAsk). Unprompted it is still rejected (owner rule: she does not announce AI on her own).
2. Personalised intro, never a service list, at most two fitting services, at most one question, none if irritated: AGREED and built into the STATE line and the code fallback (the fallback now says who she is using the card: role for an individual, business name for a business).
3. No re-introduction on a plain "hi" from a returning person: AGREED (it was already so; the intro instruction fires only on isIntroAsk).
4. Identity answers by tone (sincere / playful / worried / hostile): AGREED. For hostile "get me a human / I don't talk to bots" I added an objections.md section: say plainly she is SiteBlitz's AI advisor and nobody else replies in this chat; the founders read the chat and the designers are people; what they write here reaches the founders; never "transferring you", "our manager will call", "someone will reply soon". Your point 11 (verified human-contact options) is answered by that: there is no call-back promise because nobody has committed to one.
5. Disclosing AI at FIRST contact (every first hello says "AI advisor"): OPEN for the owner. The current owner rule (2026-12-03) is "never call herself AI unless asked". I will put your argument in front of him; I did not change the code.
6. Redesigning the guard to reject only human claims: REJECTED. Same owner rule. Recognising the intro request solved the live failure (the owner's "aap khud ko introduce nahi karoge?" fell to a code fallback because the draft said AI and was rejected four times).
7. Price-objection wording that lets a price objection end the chat: REJECTED (owner rule 2026-12-03: value -> smaller option -> one-time special price from the 3rd pushback, DISCOUNT_FROM_PUSH = 3 in brain.mjs; the discount counter is code-owned, the model never decides it).
8. Silence check-in lines like "Kya maine kuch galat kaha?": OPEN for the owner. The 3-minute check-in exists because he asked for it; it fires once per conversation.
9. Preview before the name: PARTLY. Name stays the 2nd fact because the free preview is the owner's core funnel and needs the business name; goal moved up to right after the name.
10. isSocial / multilingual intent fixes: BUILT. Native-script work words (वेबसाइट, દુકાન ...), "busy / baad me / not interested / stop" are not small talk, an AI question is not small talk, a bare "haan / ok / nahi" right after her question is an answer, "introduce me to your designer" is not an intro request, "tame kon cho" and "aap ho kaun" are.
11. Ignored-bridge suppression: BUILT and tested. One bridge per small-talk run: if her replies inside the current run already asked a work question, no new pivot, also not two turns later.
12. Goals vs problems vs assumptions without growing the memory schema: the card already has separate fields (goal, audience, channels, worry, timeline, budget, city/country, facts[]). The tracker now reads them separately. I did not add confirmed/hypothesis fields (schema growth; the 27B model fills fewer fields well).
13. Stages from evidence: BUILT. preview_sent (code sent it) vs preview_seen (they wrote after it); "deciding" only when she named a price in her last 8 messages or an objection is on the card; "ordering" only when THEIR message asks to start (wantsNextStep: "kaise shuru karein", "order kaise", "advance kahan bhejun"); hot interest alone never moves the stage; a model-written stage is ignored.
14. hasOrder: it is true when the person's latest order is confirmed, a custom quote, or done (orderFacts in brain.mjs). Draft orders do not count.
15. Discount counter accuracy: it is code-owned (price_pushback intents counted per person in store, special price given once, kv nego:<chat>). Not part of this round.
16. Separate opportunities for an existing customer (a second site, an app): OPEN, low priority. Today "customer" stage says: serve the order, a new need is scoped like any new request, never re-pitch the package they bought.

PART B. ROUND 3 QUESTIONS - the stage tracker (sales.mjs above)

Read sales.mjs as written. The stages are: new, knowing, ready_for_preview, preview_sent, preview_seen, deciding, ordering, customer, closed. Facts in order: business = what, name, goal, customers, channels, pain, city, timeline, (decider, budget only from deciding on); individual = what, goal, stuck, proof, timeline, budget.

Q1. Stage rules: walk three real people through it turn by turn and tell me where a stage is wrong. (a) A salon owner in Vadodara who says "website chahiye" on message 1, gives the name on message 3, gets the preview, says "nice" and then goes quiet for a day. (b) A fresher who wants a portfolio for placements, asks the price first, says "bahut jyada hai". (c) The owner-type chat: an AI engineer who only does small talk for 4 messages, then asks "aap khud ko introduce nahi karoge?".
Q2. The "next thing worth learning" order. Is it right for a selling conversation on chat, where every question costs patience? Which ONE fact would you drop or move? Is "pain" too early or too late? For individuals, is "stuck" the right second question?
Q3. When the next fact is known from context (the person said "Instagram pe hi bechti hoon" without being asked), the card writer fills channels. Is there any fact the model should NOT be trusted to write (because a wrong value makes her skip a needed question or ask a wrong one)? Name it and say what the code should do instead.
Q4. The STATE line is one line of ~60-120 words in the prompt. Read the line the code builds (function line near the end of sales.mjs). Cut it: what words can go without losing behaviour? Give me the exact shorter line.
Q5. The bridge rule: social >= 2 messages in a run, not closing/sad/angry, not already bridged in the run. What is the risk with a person who chats every day as a friend (a returning person whose business is fully known and who has already said "abhi website nahi chahiye")? Give the rule for that person in one sentence I can turn into code.
Q6. "preview_seen" with no reaction ("nice", "hmm", or silence): what should the very next message be, word for word in Roman Hindi, for a salon and for a portfolio person? One line each, no price unless asked.
Q7. Anything in sales.mjs that is a bug, not a design choice? Quote the line.

Answer each Q by number: agree / disagree because ... / need data. Plain text, no tables, no code blocks longer than 10 lines. End with the points still open.
</topic>
