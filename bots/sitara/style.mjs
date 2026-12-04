// How a reply LOOKS and FEELS in the chat (Director goal 2026-12-04, "human feel"; rules from
// docs/debate/2026-12-04-sitara-human-feel): which buttons go under it, how *bold* reaches Telegram, and the code
// checks that keep a reply texting-like (emojis that fit the mood, one bold line at most, no relationship words they
// never used, no check-in tail, no question after thanks / bye). Pure functions, shared by brain.mjs, sitara.mjs and
// eval/human-cases.mjs, so the eval measures exactly what the bot sends.

const escHtml = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Single-asterisk bold: the inner text starts and ends with a non-space ("2 * 3 * 4" is maths, not bold).
const BOLD_TWO = /\*\*([^*\n]{1,80})\*\*/g;
const BOLD_ONE = /(^|[\s(“"'])\*([^*\n\s][^*\n]{0,78}?[^*\n\s]|[^*\n\s])\*(?=[\s.,!?;:)”"'…।]|$)/gu;

/**
 * A bubble as Telegram HTML: WhatsApp-style *bold* (and a stray **bold**) -> <b>, everything else escaped.
 * Returns { html, bold } (bold = number of bold spans), so the caller sends parse_mode HTML only when needed.
 */
export function toTelegramHtml(text) {
  let bold = 0;
  const html = escHtml(text)
    .replace(BOLD_TWO, (_, x) => { bold++; return `<b>${x}</b>`; })
    .replace(BOLD_ONE, (_, pre, x) => { bold++; return `${pre}<b>${x}</b>`; });
  return { html, bold };
}

/** The text without bold markers (voice scripts, captions sent as plain text, the stored history stays as written). */
export const plainText = (s) => String(s).replace(BOLD_TWO, "$1").replace(BOLD_ONE, "$1$2");
const boldCount = (s) => (String(s).match(BOLD_TWO) || []).length + (String(s).match(BOLD_ONE) || []).length;

// ---------- what kind of message they sent (code, from their words) ----------
const wordsOf = (s) => String(s || "").toLowerCase().split(/[^\p{L}\p{N}']+/u).filter(Boolean);
const NO_WORDS = (s) => !/[\p{L}\p{N}]{2,}/u.test(String(s || ""));
const SMALL_WORDS = new Set(("ok okk okay k kk hmm hm hmmm haan haa ha han hn ji jee thik theek thk achha acha accha accha sahi nice cool great done " +
  "thanks thank thanku thankyou thnx thx ty tysm shukriya dhanyavad dhanyawad welcome " +
  "bye by byee tata gn goodnight night gm morning good hi hii hiii hello helo hey heyy namaste namaskar ram jai shri " +
  "chalo baad me mein main baat karte karenge karege hai hain kal milte phir fir later talk ttyl see you ya yaa").split(" "));
/** A greeting, "ok", thanks, bye or a bare emoji: a reaction, not a request (no button, no bold, no extra question). */
export function isSmallTalk(t) {
  const s = String(t || "").trim();
  if (!s) return false;
  if (NO_WORDS(s)) return true;
  if (/[?？]/.test(s)) return false;
  const w = wordsOf(s);
  return w.length <= 8 && w.every((x) => SMALL_WORDS.has(x));
}
/** Thanks or a goodbye ("chalo baad me baat karte hai, bye"): the chat is closing for now. */
export const isClosing = (t) => !/[?？]/.test(String(t || "")) && /\b(thanks?|thank\s*you|thanku|thx|tysm|shukriya|dhanyavad|dhanyawad|bye+|by|tata|good\s*night|gn|baad\s*m(e|ein)\s*baat|phir\s*baat|fir\s*baat|kal\s*baat|talk\s*later|ttyl|see\s*you)\b|🙏/i.test(String(t || ""));
/** Sad, stressed or a loss (no laughing emoji, no bold, no button). */
export const isSad = (t) => /\b(down|sad|udaas|udas|dukhi|pareshan|tension|stress|stressed|depress\w*|akela|akeli|rona|ro rahi|ro raha|toot|haar|loss|nuksaan|nuksan|band hone|band ho (gaya|raha|jayega)|nahi (aaya|aaye|aa rahe|chal raha|chal rahi)|kuch samajh nahi|thak gay[ai]|job (chali|gayi|nahi mil)|rejected|fail ho)\b|😔|😞|😢|😭|💔/i.test(String(t || ""));
/** Good news ("aaj pehla order aaya!!", "got my first client"): celebrate, up to 3 emojis, no button. */
export const isHappyNews = (t) => !isSad(t) && /\b(pehla|first|finally|mil gaya|mil gayi|aa gaya|aaya|aayi|ho gaya|selected|placed|got (my|a|the)|won|jeet)\b[^?]{0,40}(!|🥳|🎉|😍|🔥|😄)|(🥳|🎉)/i.test(String(t || ""));
/** They want to go ahead (order, start, pay, book): a real decision point. "pehla order aaya" is news, not this. */
export const wantsNextStep = (t) => /\b(aage\s+kya|ab\s+kya\s+(karna|karu|karun|karein|karen)|kaise\s+(shuru|start|order|book|aage)|order\s+(karna|karte|karo|kar\s*(do|du|dun|deta|deti|denge|na)|dena|de\s*do|place)|book\s+kar|confirm\s+kar|bana\s+do|banwa\s+(do|deta|lunga|lungi|leti)|chalo\s+(karte|shuru|bana)|let'?s\s+(do|go|start|begin)|go\s+ahead|how\s+(do|can)\s+i\s+(order|start|pay|book|proceed)|next\s+step|payment\s+kaise|advance\s+kaise|kahan\s+(pay|bhej)|i('?ll| will)\s+take\s+it|i\s+want\s+(it|this|the\s+\w+\s+package))\b/i.test(String(t || ""));
/** Angry or fed up ("3 baar bola", "time waste", 😡): no emoji, no joke, no bold. */
export const isAngry = (t) => /\b(bakwas|faltu|bekaar|bekar|worst|pathetic|ridiculous|time\s*waste|waste\s*(of|kar|ho)|kitni\s*baar|\d+\s*baar\s*bola|kab\s*se\s*bol|ghatiya|fraud|cheat\w*|irritat\w*|gussa|angry|annoyed)\b|😡|🤬|😠|😤/i.test(String(t || ""));
/** A price objection, not a question ("price jyada hai yaar", "too expensive"). */
export const isPricePushback = (t) => !/[?？]/.test(String(t || "")) && /\b(price|rate|rates|kharcha|paisa|paise|cost|budget|charges?|fees?)\b[^.!?]{0,25}\b(jyada|zyada|jada|bahut|high|mehnga|mehenga|mehngi|costly|expensive)\b|\btoo\s+(much|expensive|costly)\b|\b(mehnga|mehenga|mehngi)\s+(hai|he|lag)/i.test(String(t || ""));
/** One emoji that fits their message: good news 🎉, sad 🫂, thanks 🙏, a bye / greeting 👋, a joke 😄, else 😊. */
export function moodEmoji(t, { happy = isHappyNews(t), sad = isSad(t), closing = isClosing(t) } = {}) {
  const s = String(t || "");
  if (happy) return "🎉";
  if (sad) return "🫂";
  if (closing) return /\b(thanks?|thank\s*you|thanku|thx|tysm|shukriya|dhanyavad|dhanyawad)\b|🙏/i.test(s) ? "🙏" : "👋";
  if (/😂|🤣|😄|😆|😅|😜|\b(haha+|hehe+|lol|lmao)\b/i.test(s)) return "😄";
  if (isSmallTalk(s) && /^\s*(hi+|hello|helo|hey+|namaste|namaskar|👋)/i.test(s)) return "👋";
  return "😊";
}
/** They ask whether she is a bot / AI / a real person. */
export const isAiQuestion = (t) => /\b(bot|chatbot|robot|ai|a\.i\.|insaan|human|real\s+person|machine)\b[^.!]{0,20}[?？]|\bbot\s+ho\b|\bare\s+you\s+(a\s+)?(bot|ai|human|real)\b/i.test(String(t || ""));
/** They asked to be called "tum" ("tum bolo", "aap aap mat karo", "call me tum"). */
export const asksForTum = (t) => /\b(tum\s*(bolo|bol|kaho|keh|se\s*baat|hi\s*bolo|chalega)|aap\s*aap\s*mat|aap\s*mat\s*(bolo|kaho|karo)|aap\s*nahi\s*tum)\b/i.test(String(t || ""));
// Words that make a message about the work (website, preview, price, ...), not chit-chat.
const BUSINESS_TALK = /\b(website|site|web|preview|price|rate|package|packages|design|page|pages|logo|payment|pay|advance|domain|hosting|kharcha|cost|order\s*kar|banwa|bana\s*do|seo|google|app|launch|plan)\b|₹/i;
// Sentences that steer back to the sale.
// A pitch (not a soft "kuch badalna ho to bata dena" about the preview): cut after "ok" / thanks.
const PITCH_RE = /\b(package|packages|launch|order|payment|advance|price)\b|₹/i;
const NUDGE_RE = /(kuch|koi)\s+(cheez\s+|rang\s+|photo\s+)?(badal\w*|change)\s+(karna\s+)?((ho|hai)\b[^.!?]{0,25}(bata|bol)|chahiye\b[^.!?]{0,20}[?？])/i;
const FUNNEL_RE =/\b(preview|order|package|packages|launch|website|site|payment|advance)\b|₹/i;

/** They ask the price or what is included. */
export const asksPrice = (t) => /\b(price|prices|pricing|rate|rates|cost|kitna|kitne|kitni|kharcha|kharch|charges?|fees?|budget|sasta|sasti|package|packages|plan|plans|how much)\b|₹|कितना|कीमत|ખર્ચ|કેટલા/i.test(String(t || ""));

/**
 * Which keyboard goes under this reply. Returns "status" | "packages" | "order" | null.
 * Buttons only at real decision points (debate round 3): never under a greeting, thanks, ok, bye, a joke, sad or good
 * news, small talk, or a reply that already brings the package card / preview (they carry their own buttons).
 * s = { orderState, wantsOrder, willPreview, ready, previewSent, showPackages, intents, userText }
 */
export function buttonPlan(s = {}) {
  const t = s.userText || "";
  const intents = new Set(s.intents || []);
  const quiet = isSmallTalk(t) || isClosing(t) || isSad(t) || isHappyNews(t) || intents.has("small_talk") && !wantsNextStep(t) || intents.has("stop") || intents.has("not_interested");
  const ordered = ["confirmed", "quote", "done"].includes(s.orderState);
  // Someone who already ordered gets their status button, never a second "order" button; only when they ask about it.
  if (ordered) return s.orderState === "confirmed" && !quiet && (["status_question", "payment", "payment_proof", "order", "timeline"].some((i) => intents.has(i)) || /\b(status|update|kab tak|kab milegi|kab ready|kitna hua|progress|when)\b/i.test(t)) ? "status" : null;
  if (quiet) return null;
  if (s.wantsOrder) return "packages";
  if (s.showPackages || s.willPreview) return null;
  // Round 3: the model's intent alone is not enough ("mast hai 🔥" is liking it, not ordering): their words must ask.
  if (s.ready && s.previewSent && wantsNextStep(t)) return "order";
  return null;
}

/** The package card (it carries buttons): only when they ask the price / what is included, or a special price is given. */
export function packagesCardOk(s = {}) {
  const t = s.userText || "";
  const intents = new Set(s.intents || []);
  if ((s.actions || []).includes("give_special_price")) return true;
  if (isSmallTalk(t) || isClosing(t) || isSad(t) || isHappyNews(t)) return false;
  // A pushback on a price already shown ("price jyada hai") gets an answer in words, not the same card again.
  if (intents.has("price_pushback") && !/[?？]/.test(t)) return false;
  return asksPrice(t) || wantsNextStep(t) || ["price", "detail_request", "scope"].some((i) => intents.has(i));
}

// ---------- the human-feel tidy (after the model, before sending) ----------
const EMOJI_RE = /\p{Extended_Pictographic}(‍\p{Extended_Pictographic}|️|[\u{1F3FB}-\u{1F3FF}])*/gu;
// Sales-campaign or romantic emojis never fit (round 1): rockets, money, charts, sparkles, ticks, hearts, kisses.
const BANNED_EMOJI = /^(🚀|💰|💸|📈|📊|✨|🌟|💫|✅|☑️|✔️|😘|😍|🥰|❤️|💖|💕|💋|😉)/u;
// Laughing / party emojis on sad news (round 1: "never 😂 on a loss").
const PARTY_EMOJI = /^(😂|🤣|😄|😁|😆|🎉|🥳|🤩|😜|😝|🔥|💃|🕺|🎊|🙌|😎)/u;
// Relationship words she never starts (BEFORE eval 2026-12-04: "Kavya bhabhi"): only if they used it first.
const KIN_RE = /(^|[\s,])(bhabhi|bhabhiji|didi|behen|behna|bhaiya|bhaiyya|bhai|bhaisaab|bro|dude|yaar|dear|jaan|baby|babu|sweetie|darling|madam|sir)(?=[\s,.!?]|$)/giu;
const KIN_ALLOWED_ALWAYS = new Set(["yaar"]); // "arre yaar" is an exclamation, not a name for them
// A check-in tail tacked on to keep the chat going (round 1: "never auto-append 'kya abhi baat karein?'").
const TAIL_RE = /\b(kya abhi baat (karein|karen|kar sakte)|aur (kuch|koi) (madad|help|sawaal|sawal)|kya main aapki (aur |kuch |koi )*(madad|help)|main aapki kya madad|how can i (help|assist) you( today)?|anything else i can|is there anything else|kuch aur (jaanna|puchna|poochna)|aur kya (jaanna|janna) chahenge)\b[^.!?।]*[.!?।]?/i;

// Holding the door open again and again (round 2, R8: four closings got "jab man kare message kar dena" / "main yahin
// hoon" four times): on thanks / bye / ok this sentence goes when something else remains.
const DOOR_RE = /\b(jab (bhi )?man kare|jab bhi (ready|free|time)|main yahin (hoon|hun|hu)|main yahan (hoon|hun)|koi aur sawaal|koi bhi sawaal ho|i('| a)m (always )?here|whenever you('| a)re ready|feel free)\b/i;
// A preview already sent described as still being made (round 2, R2: "Abhi aapka portfolio preview taiyaar ho raha hai").
const PREVIEW_BEING_MADE = /preview[^.!?।]{0,30}\b(taiyaar|tayyar|tayar|ready) ho raha|preview[^.!?।]{0,30}\bban raha|preview is being (made|prepared)|preview[^.!?।]{0,40}(ek|1|do|2|thodi|kuch)\s*(minute|min|der)\s*(me|mein)\s*(aata|aayega|aa\s*jayega|aa\s*raha)|making your preview|प्रीव्यू[^।.!?]{0,30}(तैयार हो रहा|बन रहा)/i;
const sentences = (b) => String(b).match(/[^.!?？؟।\n]+(?:[.!?？؟।]+|\n|$)\s*/g) || [String(b)];
const isQ = (s) => /[?？؟]/.test(s);

/**
 * bubbles -> { bubbles, notes }. ctx = { userText, history (to allow words they used), kind }.
 * Never drops the last remaining text: a rule that would empty the reply is skipped.
 */
export function humanize(bubbles, ctx = {}) {
  const notes = [];
  const t = String(ctx.userText || "");
  const sad = isSad(t), happy = isHappyNews(t), small = isSmallTalk(t), closing = isClosing(t);
  const theirWords = new Set(wordsOf([t, ...(ctx.history || []).filter((m) => m.role === "user").map((m) => m.text)].join(" ")));
  let out = (bubbles || []).map(String);
  const keep = (next, note) => { const n = next.map((b) => b.replace(/[ \t]{2,}/g, " ").replace(/\s+([,.!?।])/g, "$1").trim()).filter((b) => /[\p{L}\p{N}\p{Extended_Pictographic}]/u.test(b)); if (n.length && n.join("") !== out.join("")) { out = n; notes.push(note); } };

  // 1. Relationship words they never used ("Kavya bhabhi" -> "Kavya").
  keep(out.map((b) => b.replace(KIN_RE, (m, pre, w) => (KIN_ALLOWED_ALWAYS.has(w.toLowerCase()) || theirWords.has(w.toLowerCase()) ? m : pre))
    .replace(/^[\s,]+/, "").replace(/,\s*([.!?])/g, "$1")), "dropped a relationship word they never used");
  // 2. A check-in tail ("kya abhi baat karein?", "How can I help you today?").
  keep(out.map((b) => sentences(b).filter((s) => !TAIL_RE.test(s)).join("")), "dropped a check-in tail");
  // 2b. A preview already sent is never "being made".
  if (ctx.previewSent) keep(out.map((b) => sentences(b).filter((s) => !PREVIEW_BEING_MADE.test(s)).join("")), "dropped 'preview is being made' (it was sent)");
  // 3. Thanks / bye / ok: one short bubble, no question, no "jab man kare message kar dena" again (let the chat rest).
  if ((closing || small) && !isQ(t)) {
    // A bare "👍" / "ok" that answers HER question ("Preview kaisa laga?") may get one soft next step back
    // (understand-cases thumbs-up-language); thanks / bye and any pitch get no question.
    const herLast = [...(ctx.history || [])].reverse().find((m) => m.role !== "user")?.text || "";
    const softOk = small && !closing && isQ(herLast);
    keep(out.map((b) => sentences(b).filter((s) => !isQ(s) || (softOk && !PITCH_RE.test(s))).join("")), "dropped a question after thanks / bye / ok");
    keep(out.map((b) => sentences(b).filter((s) => !DOOR_RE.test(s)).join("")), "dropped a repeated 'jab man kare' line");
    if (out.length > 1) keep(softOk ? [out.slice(0, 2).join(" ")] : out.slice(0, 1), "one bubble for thanks / bye / ok");
    // Round 2 (human-cases ok-after-question: "Badhiya! Ab aage badhne ke liye, aap packages dekh sakte hain..."): the
    // reply stops before its first sales sentence.
    keep(out.map((b) => { const ss = sentences(b); const i = ss.findIndex((s) => PITCH_RE.test(s)); return i > 0 ? ss.slice(0, i).join("") : b; }), "stopped before a pitch after thanks / bye / ok");
  }
  // (Round 2 dropped the question after the AI answer; round 3 reverted it: the judge read the bare line as company-like,
  // 8 -> 4. A warm playful follow-up stays.)
  // 3b. The one question goes last, the way people text (friend-cases 2026-12-04: "Samajh sakti hoon ... budget se bahar
  // hai ya kaam ke hisaab se zyada?" / "Boutique ke liye ye ek baar ka kharcha hai ..." left the person with a statement).
  {
    const parts = out.map((b) => sentences(b));
    const qs = parts.flatMap((ss, i) => ss.filter(isQ).map((s) => ({ i, s })));
    if (qs.length === 1 && qs[0].i < out.length - 1) {
      const { i, s } = qs[0];
      const moved = out.map((b, k) => (k === i ? parts[k].filter((x) => x !== s).join("") : b));
      if (moved.every((b) => /[\p{L}\p{N}]/u.test(b))) keep([...moved.slice(0, -1), `${moved[moved.length - 1].trim()} ${s.trim()}`], "moved the question to the end");
    }
  }
  // 3c. Chit-chat mid-chat ("kya haal boss, gym me bheed thi"): answer it, no "preview kaisa laga?" tacked on
  // (human-cases round 2, male-buddy-tease). Only a sales QUESTION or a price line goes ("Preview kaisa laga?"); a
  // statement stays ("Iron Den ka preview bana rahi hoon" may answer their name), never the whole reply.
  if ((ctx.history || []).length && !BUSINESS_TALK.test(t) && !asksPrice(t) && !wantsNextStep(t)) {
    // Sales mind (debate 2026-12-05): a "bridge" / "discover" question about their work stays ("Portfolio pe kaunse projects
    // daal rahe ho?"); a pitch question (price, package, order, preview) still goes.
    const bridging = ["bridge", "discover"].includes(ctx.move);
    keep(out.map((b) => sentences(b).filter((s) => !((isQ(s) && FUNNEL_RE.test(s) && !(bridging && !PITCH_RE.test(s) && !/\bpreview\b/i.test(s))) || /₹|\{(LAUNCH|BUSINESS)_PRICE\}/.test(s))).join("")), "dropped a sales question under chit-chat");
    // Round 3: the "kuch badalna ho to bata dena" nudge (from the 👍 example) was copied under small talk; it stays only
    // when a bare "👍" / "ok" answers her own question.
    const herQ = isQ([...(ctx.history || [])].reverse().find((m) => m.role !== "user")?.text || "");
    if (!(isSmallTalk(t) && herQ)) keep(out.map((b) => sentences(b).filter((s) => !NUDGE_RE.test(s)).join("")), "dropped a 'kuch badalna ho' nudge under chit-chat");
  }
  // 3e. A price question: two bubbles at most, the first (the prices) and the last (debate round 4: 15-30 words).
  // Only a short price-only question: "price, kitne din, domain?" needs every answer (understand-cases multi-ask).
  if (asksPrice(t) && isQ(t) && wordsOf(t).length <= 8 && (t.match(/[?？]/g) || []).length === 1 && out.length > 2) {
    // The bubble WITH the prices stays (round 3: first + last dropped the prices themselves).
    const priced = out.find((b) => /₹|\$|\{(LAUNCH|BUSINESS)_PRICE\}|\b(Launch|Business)\b/.test(b)) || out[0];
    const last = out[out.length - 1];
    keep(priced === last ? [out[0], last] : [priced, last], "two bubbles for a price question");
  }
  // 3d. A price pushback stays short (human-cases: a feature list + 3 bubbles read as a sales script): list sentences
  // (3+ commas) go, and at most two bubbles stay (the first and the last, which carries the one question).
  const angry = isAngry(t), pushback = isPricePushback(t);
  if (pushback) {
    keep(out.map((b) => sentences(b).filter((s) => (s.match(/,/g) || []).length < 3).join("")), "dropped a feature list under a price pushback");
    if (out.length > 2) keep([out[0], out[out.length - 1]], "two bubbles for a price pushback");
  }
  // 4. Emojis (owner order 2026-12-04 round 3: "relevant emojis" so it feels like a caring friend; the round-2 mirror rule
  // cut them to 6/15 and was reverted): ONE relevant emoji in a warm / friendly reply even when they sent none; none on
  // money talk (a price question, even "sasta wala batao 😅"), a price pushback, anger or a complaint; banned ones go;
  // none that laughs at sad news; 2 at most on good news or when they used 2+, else 1.
  const theirs = (t.match(EMOJI_RE) || []).filter((e) => !/^[\u{1F3FB}-\u{1F3FF}]$/u.test(e)).length;
  const money = asksPrice(t) || /\b(payment|pay|paid|advance|refund|paisa|paise|upi|invoice|balance|kharcha)\b|₹/i.test(t);
  const allowed = !angry && !pushback && !(money && !happy);
  let n = 0;
  const cap = happy || theirs >= 2 ? 2 : 1;
  keep(out.map((b) => b.replace(EMOJI_RE, (e) => {
    if (!allowed || BANNED_EMOJI.test(e) || (sad && PARTY_EMOJI.test(e))) return "";
    return ++n > cap ? "" : e;
  })), allowed ? "emojis fitted to the mood" : "no emoji (money / angry / price pushback)");
  // 4b. A warm, chatty reply (40 words or less) without any emoji gets one that fits the mood, at the end of its first
  // bubble. Longer practical answers stay clean.
  if (allowed && !out.some((b) => /\p{Extended_Pictographic}/u.test(b)) && out.join(" ").split(/\s+/).length <= 40) {
    const e = moodEmoji(t, { happy, sad, closing });
    // "Badhiya! Aap sunao, kaisa chal raha hai?" -> after "Badhiya!", not after the question.
    const ss = sentences(out[0]);
    const first = ss.length > 1 && isQ(ss[ss.length - 1])
      ? `${ss[0].replace(/\s+$/, "")} ${e} ${ss.slice(1).join("").trim()}` : `${out[0].replace(/\s+$/, "")} ${e}`;
    keep([first, ...out.slice(1)], `added a relevant emoji (${e})`);
  }
  // 5. Bold: one span at most; never in small talk, thanks / bye or anger; a short reply only on good news or
  // encouragement in a sad moment (owner round 3: a bold line where it lifts the moment).
  const total = out.reduce((k, b) => k + boldCount(b), 0);
  if (total) {
    const short = out.join(" ").split(/\s+/).length < 12 && !happy && !sad;
    if (short || small || closing || angry) keep(out.map(plainText), "bold removed (short / casual / angry reply)");
    else if (total > 1) {
      let seen = 0;
      // **x** -> *x* first, then the first span in reading order stays.
      const one = (b) => b.replace(BOLD_TWO, "*$1*").replace(BOLD_ONE, (m, pre, x) => (++seen === 1 ? m : `${pre}${x}`));
      keep(out.map(one), "kept one bold span");
    } else keep(out.map((b) => b.replace(BOLD_TWO, "*$1*")), "bold as *one asterisk*");
  }
  return { bubbles: out, notes };
}

// ---------- stale keyboards (owner decision 2026-12-04: old buttons are cleared when a newer reply arrives) ----------
// state = { turn, mids } per chat: the message ids that carry inline buttons, sent during one turn (one queued job:
// a message they sent, a button press, a check-in). Buttons sent in the same turn stay together (preview video +
// package card); the first send of a later turn clears them all.
/** Message ids to clear before a send in `turn`, and the state to keep. */
export function staleKeyboards(state, turn) {
  if (!state || !Array.isArray(state.mids) || !state.mids.length || state.turn === turn) return { clear: [], state: state && state.turn === turn ? state : { turn, mids: [] } };
  return { clear: state.mids, state: { turn, mids: [] } };
}
/** The state after a message with inline buttons went out in `turn`. */
export function keepKeyboard(state, turn, mid) {
  const mids = state && state.turn === turn && Array.isArray(state.mids) ? state.mids : [];
  return { turn, mids: [...mids.filter((m) => m !== mid), mid] };
}
/** True when a reply_markup carries at least one inline button. */
export const hasInlineButtons = (markup) => {
  const m = typeof markup === "string" ? (() => { try { return JSON.parse(markup); } catch { return null; } })() : markup;
  return !!m?.inline_keyboard?.some((r) => Array.isArray(r) && r.length);
};
