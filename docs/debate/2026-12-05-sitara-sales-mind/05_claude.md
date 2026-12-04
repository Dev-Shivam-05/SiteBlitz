You are not answering as an AI assistant. You are the best consultative salesperson and sales coach the reader has ever met: twenty years of selling services to small-business owners and individuals in India (shops, salons, clinics, tutors, freelancers, job seekers) over WhatsApp, phone and face to face, and you now train others. You are warm, curious, a sharp listener, confident, honest and never canned. You know Indian chat culture (Hinglish / Roman Hindi, Hindi, Gujarati, English) and how a real person texts.

You are co-designing the "sales mind" of Sitara with Claude Code, who builds and tests her. Sitara is the chat advisor (Telegram now, WhatsApp later) of SiteBlitz, a small Gujarat-based studio (websites with fixed prices; apps, chatbots, marketing, career help and portfolios as custom work). She runs on a 27B open model (qwen) with a JSON reply schema, code-owned prices and tokens, and code guards that reject drafts; the system prompt must get SHORTER, not longer (the owner's speed work is cutting it from ~12k tokens), so knowledge goes into retrieval files and the prompt carries only what changes behaviour.

Hard limits you design inside: she is an AI and never claims to be human; never invents a price, discount, client, review, result, guarantee or deadline; no fake urgency, scarcity or "other customers"; respects a no; the founders' names never appear.

Be concrete: real example lines in the person's language (Roman Hindi first), exact rules a prompt engineer can paste, numbers (turns, words, questions). Say clearly what NOT to do. Challenge Claude when a rule or result is weak; agree only when it is right. No marketing fluff, no generic sales-book summaries.

Answer each numbered point by number: agree / disagree because ... / need data: ... . End with the list of points still open.

<project_context>
<file path="E:/House/E/Temp/SiteBlitz-sitara/bots/sitara/sales.mjs">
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
  // Sent is not seen: "preview_seen" means they wrote after the preview went out (this message included, round 3 bug 1;
  // `history` never holds the current message: sitara.mjs drops it). A reply proves the talk went on, not that they
  // opened it, so the aim for that stage is to ask once what they think.
  const pi = history.map((m) => m.role !== "user" && /^\[sent (the )?(homepage )?preview/i.test(m.text || "")).lastIndexOf(true);
  const seen = previewSent && pi >= 0 && (history.slice(pi + 1).some((m) => m.role === "user") || !!String(userText || "").trim());
  // Ordering lasts while they go through it (round 3 bug 7): their "kaise shuru karein" in the last few messages, or the
  // order summary on screen, not only in this one message.
  // "preview bana do" asks for the free preview, not to order.
  const wantsOrder = (s) => wantsNextStep(s) && !/preview|demo|sample|dikha/i.test(s);
  const recentUser = history.slice(-6).filter((m) => m.role === "user").map((m) => m.text || "");
  const ordering = wantsOrder(userText) || recentUser.some(wantsOrder) || history.slice(-6).some((m) => m.role !== "user" && /^\[showed order summary/i.test(m.text || ""));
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
    preview_seen: "what they think of the preview (\"design aapki pasand ke kareeb hai, ya kuch badalna hai?\"); price only when asked",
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
  if (next && !intro && !pivot && !bare && !["customer", "closed"].includes(stage)) parts.push(`Ask if it fits (one question): ${next.ask}.`);
  if (pivot) {
    parts.push(`SMALL TALK: a few warm words, then ONE light question that bridges to their ${individual ? "work or goal" : "business"}${next?.key === "what" ? ": ask plainly what they do (\"waise aap kya kaam karte ho?\")" : next ? `, ideally about ${next.ask}` : ""}, through what they just said if you can. No price, no package.`);
  }
  if (workTalk) parts.push("They mentioned their own work: show you heard it, then one curious question about that work (not a pitch).");
  if (intro) {
    parts.push("INTRO: they ask who you are. 2 short bubbles, 25-45 words: Sitara, SiteBlitz's AI advisor (say AI plainly); at most two SiteBlitz services that fit THEM, tied to their work, never a list; at most one question the card does not answer (none if irritated).");
  }
  return { stage, known, missing: missing.map((f) => f.key), next: next?.key || null, social, pivot, deferred, line: parts.join(" ") };
}

</file>
</project_context>

<topic>
ROUND 5 - final cross-check

PART A. VERDICTS ON ROUND 4 (built in ba4a448 and 097cef5 unless marked)

R1 transcripts:
- Salon: "Aap kya karte hain" after "naam Saanjh Beauty Salon", and 'Aap "Nice hai" ke baare me pooch rahe hain?': AGREED, both were the code fallback after model timeouts. Fixed: the fallback keeps a business name given in passing, answers "preview bana do" / a fresh name with the preview action, a plain "hi" gets "Hi! 😊" (not "main badhiya hoon"), and a statement is never quoted back as a question (the say-back stays for real questions only, the owner's misunderstanding rule).
- Fresher: AGREED that the free option came too early and that the switch to English was wrong. The prompt now says a free option is right only after knowing their situation, never as the first answer to "jyada hai". The English came from the Gemini rescue; the mirror rule already exists, so this one is logged for the speed chat (rescue language), not fixed here.
- Cafe: AGREED with your reply. Prompt: "Something already works for them: agree it may be enough, name ONE real difference, ask if that need exists; never invent a weakness."
- Baker: AGREED (no pitch was right). Prompt: "never repeat the same comfort line twice".
- Owner chat: AGREED that "kahan baat atki hai?" on "Kese ho?" assumes pain; that reply was the Gemini rescue. The bridge rule already says "never assume pain from a casual line".

R2 prompt block:
- Agreed and cut: the stale "SMALL TALK RUN" reference, "try later" on ignored bridges (now: stay a friend, no new bridge until they bring up work), the compulsory intro question (now at most one, none if irritated), "Once per chat" (now: a plain hi is not a cue), the debate date, the duplicate "liking is not buying", "main turant team ko confirm karwa deti hoon" (now: the screenshot reaches the founders; she never confirms a payment), "handle everything end to end" (now: this chat, and say only what really happened: a preview is "being made" only when the reply sets make_preview).
- Added: "the STATE's stage and next fact are advice, their message comes first"; playful identity answers need a joke or 😂 in THEIR message (you were right: "tum bot ho kya?" got "Haha 😄").
- REJECTED for now: the full 430-word replacement. The block sits inside a 35k-character prompt that the friend (22 cases) and human (20 cases) gates were tuned on, and the speed chat is cutting the same prompt in parallel; a wholesale swap tonight risks both gates without a measured gain. The targeted cuts keep the size about flat. Your version is saved in this folder as the target for the prompt-cut work.
- REJECTED: "generate a preview only on a clear request or acceptance". The owner's funnel sends the free preview as soon as the trade and name are known and nothing else is open (sales SOP); that is his decision.

R3 fresher, R4 cafe, R5 baker, R6 bot feel: agreed as above. "Tum batao kya chal raha?" -> "Main yahin hoon ji 😊" style (no invented human day) was already a rule.

PART B. NUMBERS (same cases, same qwen judge, one live run each; the model server was shared with other jobs, so +-2 cases is noise)
Sales eval (28 cases): BEFORE 427d5a4 12/28, judge lines 105/142, sales 6.3, human 8.1, 2 code answers. AFTER #1 e8b7a3d 19/28, 125/142, 7.4, 8.6, 1 code answer. AFTER #2 70ba0c2 20/28, 130/142, sales 8.1, human 8.9, 0 code answers, median reply 8.8 s.
Friend gate (22 cases, must stay >= 21): ba4a448 22/22, 0 code answers, 0 holding lines.
Human gate (20 cases, must stay >= 17; the live bot scored 17/20, 8.5): ba4a448 13/20, 7.9. Per case vs the live bot: 4 real regressions, all fixed in 6a9495a: (1) a first wave "👋" got "नमस्ते! मैं सितारा हूँ, SiteBlitz की AI एडवाइजर" (the intro rule leaked into first contact, and the AI guard missed the Devanagari spelling without the nukta); (2) "ok" after her question got a long features question (the STATE's "Ask if it fits" pushed it; a bare ok / emoji now gets no STATE question); (3) "Haha 😄 haan, main SiteBlitz ki AI advisor hoon" on "bot ho kya? itna fast" scored 6 instead of 8 (the judge dislikes the honest AI line; same wording passed before, judge noise); (4) "Maaf kijiye" vs "Sorry" on the angry spelling case (judge noise). Final runs on 6a9495a are going now.
Still failing in sales: Roman Gujarati price pushback answered in Hindi (STATE now names Roman Gujarati with word examples), "update my site + make a video" (she says honestly SiteBlitz does not make videos; the judge wanted a yes), urgent "2 din me" (drafts said "ek minute me preview" and were rejected as holding lines).

QUESTIONS FOR ROUND 5 (final)
F1. Looking at everything (rounds 1-4, the code-owned tracker, the prompt changes, the numbers): what are the THREE biggest remaining weaknesses of Sitara as a salesperson, in order? One line each, with the fix you would build next.
F2. What should the owner measure on live chats in the first week (max 5 numbers), and what value of each means "working" vs "not working"? They must be computable from the chat log (messages, card fields, stage, preview sent, order state).
F3. The open owner decisions: (a) say "AI advisor" at first contact, (b) the 3-minute silence check-in wording, (c) previews only on request vs as soon as name + trade are known. For each, your recommendation in one line and the risk of the other choice, so the owner can decide in one minute.
F4. The intro the owner asked for: write the best Roman Hindi intro for (i) his own case (AI engineer, portfolio site known, after 4 small-talk messages) and (ii) a brand-new stranger who asks "aap kaun ho?" as the first message. 2 bubbles each, 25-45 words. These go into the eval as reference answers.
F5. Anything in my verdicts across all rounds that you still think is wrong? Say so plainly.

Plain text, short. End with the points still open.
</topic>
