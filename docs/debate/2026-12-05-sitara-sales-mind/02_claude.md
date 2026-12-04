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
import { isSmallTalk, isClosing, isSad, isAngry } from "./style.mjs";

// Words that make a message about work, needs or SiteBlitz (any of these = not small talk).
const WORK_RE = /\b(website|site|web|preview|price|rate|package|design|page|logo|payment|advance|domain|hosting|kharcha|cost|order|banwa|bana\s*do|seo|google|app|launch|business|dhandh\w*|dukaan|dukan|shop|store|salon|parlou?r|clinic|cafe|restaurant|customer\w*|grahak|client\w*|sales?|bikri|marketing|instagram|insta|whatsapp|portfolio|resume|cv|job\s+(chahiye|dhoond|search|change|switch)|interview|placement|freelanc\w*|project\w*|kaam\s+(kya|kaisa)|kitna|kitne|how much|help|madad)\b|₹|\$/i;
// "Who are you / introduce yourself": answered in full (name, SiteBlitz, how she helps THEM), never as small talk.
export const INTRO_RE = /\bintroduc\w*|\b(aap|ap|tum|tu)\s+(hai\s+)?(kaun|kon|koun)\b|\b(kaun|kon)\s+(ho|hain|hai|hoon)\s+(aap|ap|tum)\b|\bwho\s+(are|r)\s+(you|u)\b|\babout\s+your(self)?\b|\bapne\s+baare\s+me\w*\b|\bkhud\s+ke\s+baare\b|\b(aap|ap|tum)\s+kya\s+(karti|karte|karta)\s+(ho|hain|hai)\b|\bwhat\s+do\s+you\s+do\b|आप\s+कौन|कौन\s+हो|अपने\s+बारे|परिचय|તમે\s+કોણ|કોણ\s+છો|તમારો\s+પરિચય|પોતાના\s+વિશે/i;
export const isIntroAsk = (t) => INTRO_RE.test(String(t || ""));

/** Small talk: a greeting, "kaise ho", how their day is going, a joke - nothing about work or needs. */
export function isSocial(t) {
  const s = String(t || "").trim();
  if (!s) return false;
  if (isSmallTalk(s)) return true;
  if (isIntroAsk(s)) return false;
  return !WORK_RE.test(s) && s.split(/\s+/).length <= 14;
}

const filled = (v) => v != null && v !== "" && !(Array.isArray(v) && !v.length) && !/^(unknown|india|none|null)$/i.test(String(v).trim());
const factsText = (card) => (card.facts || []).join(" ").toLowerCase();

// The facts a great salesperson learns, in the order that feels natural, per kind of person. `ask` is the idea of the
// question (Roman Hindi); the model says it in the person's own language and words.
const BUSINESS_FACTS = [
  { key: "what", has: (c) => filled(c.business_type), ask: "what they do (\"aapka kaam kis cheez ka hai?\")" },
  { key: "name", has: (c) => filled(c.business_name), ask: "the business name (it unlocks their free preview)" },
  { key: "city", has: (c) => filled(c.city) || (filled(c.country) && !/india/i.test(c.country)), ask: "where the business is" },
  { key: "customers", has: (c) => filled(c.audience) || filled(c.channels), ask: "who their customers are and how they find them (\"log aap tak kaise pahunchte hain?\")" },
  { key: "pain", has: (c) => filled(c.goal) || filled(c.worry) || filled(c.wants), ask: "what they want to change (more customers, trust, orders on WhatsApp ...)" },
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
  const individual = card.person_type === "individual" || (!card.business_name && filled(card.role));
  const list = individual ? PERSON_FACTS : BUSINESS_FACTS;
  const known = list.filter((f) => f.has(card)).map((f) => f.key);
  const missing = list.filter((f) => !f.has(card));
  const hers = history.filter((m) => m.role !== "user").map((m) => m.text || "").join(" ");
  const priceSaid = PRICE_SAID_RE.test(hers);
  let stage = "new";
  if (hasOrder || card.stage === "customer") stage = "customer";
  else if (card.interest === "said_no") stage = "closed";
  else if (card.stage === "ordering" || card.interest === "hot") stage = "ordering";
  else if (priceSaid || filled(card.objection)) stage = "deciding";
  else if (previewSent) stage = "preview_seen";
  else if (individual ? known.includes("what") && known.includes("goal") : known.includes("what") && known.includes("name")) stage = "ready_for_preview";
  else if (known.length) stage = "knowing";

  // Their small-talk run: this message and the ones right before it with no work in them.
  const theirs = [...history.filter((m) => m.role === "user").map((m) => m.text || ""), userText];
  let social = 0;
  for (let i = theirs.length - 1; i >= 0 && isSocial(theirs[i]); i--) social++;
  const t = String(userText || "");
  // Pivot: after one social exchange (this is at least their 2nd social message in a row), unless the moment is for
  // something else (closing, sad, angry, a no, a customer chatting after the order).
  const pivot = social >= 2 && !isClosing(t) && !isSad(t) && !isAngry(t) && !["closed"].includes(stage);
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
    preview_seen: "their opinion of the preview, then what is included / the price when they ask",
    deciding: "the real objection, one true fact, an easy next step (never give up on a price objection)",
    ordering: "the order (2 taps here), restate their need and the package in one line",
    customer: "their order and its status; small talk is fine",
    closed: "respect the no; warm, short, no pitch",
  }[stage];
  const parts = [`SALES STAGE (code): ${stage}. Next step in the sale: ${STEP}.`];
  if (knownText) parts.push(`Known: ${knownText}.`);
  if (next && !["customer", "closed"].includes(stage)) parts.push(`Next thing worth learning (only when it fits, one question): ${next.ask}.`);
  if (pivot && !["customer"].includes(stage)) {
    parts.push(`SMALL TALK RUN: ${social} of their messages in a row are small talk. In THIS reply, answer it in a few warm words, then bridge to their ${individual ? "work or goal" : "business"} through something they just said (their day, their job, their mood): one light, curious question${next ? ` (ideally about ${next.key})` : ""}. A bridge, not a pitch: no price, no package.`);
  }
  if (isIntroAsk(t)) {
    parts.push("THEY ASK WHO YOU ARE: introduce yourself properly in 2 short bubbles: you are Sitara, SiteBlitz's AI advisor (say AI plainly; never claim to be human); what SiteBlitz does in one line, picking what fits THEM; how you can help THEM in particular (use the card); end with one easy question about them that the card does not answer.");
  }
  return { stage, known, missing: missing.map((f) => f.key), next: next?.key || null, social, pivot, line: parts.join(" ") };
}

</file>
</project_context>

<topic>
ROUND 2 - my verdicts on your round 1, then the self-introduction and "are you a bot"

PART A. VERDICTS ON ROUND 1 (checked against the code)

1. Six internal decision fields: PARTLY agreed. The reply JSON already has "heard" (what the message means, 30 words) and "their_asks" written BEFORE the bubbles, and the owner's speed work is cutting output tokens. I add ONE enum field "move" (connect | answer | bridge | discover | advise | preview | scope | recommend | close | rest) after "heard"; intent / mood / signal stay inside "heard". The code reads "move" (logs, eval, and the style filter that used to cut every sales question under small talk lets a "bridge" / "discover" question through).
2. Two-turn pivot: AGREED. Code now counts their small-talk run (this message + the ones right before it with no work word). From the 2nd social message in a row, the STATE says "bridge in this reply through something they just said, one light question, no price". Your "do not repeat an ignored bridge" is AGREED: if her last message was a bridge question and they answered with small talk again, no new bridge this turn. Your correction "wahi routine is not proof of pain" is AGREED (my reading was too eager).
3. Discovery facts and order: AGREED, no questionnaire. Code keeps an ordered list per person type (business: what, name, city, customers + how they find them, pain / goal, timeline, decider, budget; individual: what they do, goal, where it gets stuck, work they can show, timeline, budget) and puts only the NEXT missing one in the STATE. Decider and budget wait until price talk. Confirmed vs hypothesis fields: REJECTED for now - the card already has "facts" (their own words) and the model writes only what changed; new fields grow the schema the speed chat is shrinking. Open for round 3.
4. Buying signals: AGREED. "Update my site / make it for me / add X to my site" becomes a work request: say yes when it is on the SiteBlitz list (website redesign and maintenance ARE on it), ask one scope detail, route to a package or the custom quote. Video production is NOT on the list: she says so plainly and offers what is (your point is right).
5. Objection lines: mostly AGREED (kept in the retrieved objections file, not the prompt). REJECTED: "a price objection may end the conversation" - the owner decided on 2026-12-03 that a price objection never ends the chat; an explicit "not interested / stop" already gets a respectful close and card.interest "said_no", after which no selling. Your "papa se puchna" line (offer a short summary to show him) is AGREED and better than mine.
6. Harsh list:
   - "Answer, then stop" -> "answer, then decide: stop or one step forward": AGREED.
   - Fixed 1-in-3 question ratio: AGREED to drop as a global rule; kept only for pure reactions (ok / thanks / bye).
   - Remove the 3-minute silence check-in: REJECTED - the owner asked for it; it was already cut to once per conversation, never after thanks / bye / busy / no, and never at night (store.mjs silenceDue).
   - Stage written but unused: AGREED - stage is now worked out by CODE every reply (not trusted from the model), see round 3.
   - Canned fallback: AGREED - the code fallback gets an "intro" topic and uses the card.
   - Multi-turn eval: ALREADY EXISTS (eval/run.mjs: 42 personas, an LLM plays the customer for 6-8 turns, separate judge). New single-reply "sales-cases" set (29 cases) is added for this round; baseline result on the intro case reproduces the owner's failure: code fallback, sales 2/10, human 3/10.

PART B. THE SELF-INTRODUCTION (decide with me)

Facts: SiteBlitz = a Gujarat-based studio run by its founders (names never shared). What it does: websites (two fixed packages + custom), apps, chatbots, digital marketing, career help (job alerts, resume / portfolio), CRM, AI development; investments "coming soon". She does the whole chat herself (questions, advice, price, order, payment, status updates); human designers build the sites. Free instant preview of their own homepage in chat. On first contact the CODE already sends: "Namaste <name> 🙏 Main Sitara, SiteBlitz se. Price, design, order, updates: sab kuch main yahin sambhalungi." (no word "AI").
Owner rules so far: she never calls herself AI / bot / assistant on her own; a sincere "are you a bot?" is answered honestly ("main Sitara hoon, SiteBlitz ki AI advisor"), never denied, never "I am human"; a playful one with a smile in 1-2 lines.
The live failure: "Accha aap khud ko introduce nhi karoge?" -> both drafts "main Sitara hoon, SiteBlitz ki AI advisor ..." were rejected by the code guard (it only allowed the word AI when the message contained bot / AI / human / real ...). I have now made "introduce yourself / aap kaun ho / who are you / aap kya karti ho / tame kon cho" count as being asked.

Questions:
1. Should the INTRODUCTION itself say "AI" when nobody asked "are you a bot"? My view: yes, plainly once ("SiteBlitz ki AI advisor"), because "who are you" is a direct question about her identity and hiding it would be a lie by omission that comes back as broken trust. Counter-view: the owner does not want her to "feel like an AI" and the word in the very first lines frames the whole chat as a bot chat. Decide, with reasons, for: (a) "introduce yourself", (b) "aap kaun ho?" from a stranger in the first 2 messages, (c) "aap kya karti ho?" (what do you do).
2. Write THE introduction for each of these people (Roman Hindi unless noted; 2 bubbles max, 25-45 words total; it must say who she is, what SiteBlitz does picking what fits THEM, and how she can help THEM, ending with one easy question that the card does not answer): (a) the owner's case: AI engineer, wants a portfolio site, has a site already, asks after 4 turns of small talk; (b) a stranger's first message "aap kaun ho?"; (c) a saree-shop owner in Surat asking in Gujarati script; (d) an English-speaking dentist in Toronto; (e) a fresher job seeker; (f) someone who only said "hi" twice and then "pehle batao aap ho kaun".
3. "ARE YOU A BOT / AI / REAL PERSON" in four tones - give the best reply for each (max 30 words) and what NOT to say: (a) sincere ("sach batao, aap bot ho ya insaan?"), (b) playful ("itna fast reply? bot ho kya 😂"), (c) worried ("agar AI ho to website kaun banayega?"), (d) hostile ("I don't talk to bots, get me a human"). For (d): nobody else replies in this chat (the founders only read it); what does she offer?
4. After the identity answer, how fast does she go back to them, and with what? (One question about them? Continue the topic they were on?) Is "Isiliye itni fast reply!" style humour OK?
5. Two failure modes I want rules for: she uses the intro as a SERVICE LIST (baseline English intro listed websites, apps, marketing, careers, then no question - judge 4/10); and she repeats the intro every time someone says "hi" again. Give one rule each.
6. Anything in Part A you think I got wrong - say so.

Answer each numbered point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>
