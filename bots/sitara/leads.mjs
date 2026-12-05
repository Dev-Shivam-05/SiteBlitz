// Lead record per person (C1, owner 2026-12-05): every conversation fills ONE lead (people.chat_id), merged across turns,
// stored in sitara.db table `leads` (store.mjs upsertLead). The model's memory card gives most fields; code reads the rest
// from their own words (budget, timeline, decision maker, preferred contact time, sentiment). A null never erases a value.
// Also the preview-change handoff record (table `handoffs`): who, what change, which preview, how to reach them.

export const LEAD_FIELDS = ["name", "business", "category", "city", "need", "budget", "timeline", "decision_maker", "objection",
  "contact_time", "language", "sentiment", "next_step"];
const filled = (v) => v != null && String(v).trim() !== "" && !/^(unknown|null|none|n\/a)$/i.test(String(v).trim());
const clip = (s, n = 120) => { const t = String(s || "").replace(/\s+/g, " ").trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };

// ---------- from their words ----------
const BUDGET_RE = /(?:budget|bajet|बजट|બજેટ)[^.?!\n]{0,25}?(?:₹|rs\.?|inr)?\s?(\d[\d,.]*\s?(?:k|hazaa?r|thousand|lakh|हज़ार|हजार)?)|(?:₹|rs\.?|inr)\s?(\d[\d,]{2,})|\b(\d{1,3}(?:[,.]\d{3})+|\d{3,6}|\d{1,3}\s?(?:k|hazaa?r|thousand))\s*(?:tak|me|mein|ka\s+budget|budget|max|only|hi)\b/i;
const TIMELINE_RE = /\b(kal\s*tak|aaj\s*(hi|tak)|is\s+hafte|agle\s+(hafte|mahine)|next\s+(week|month)|this\s+(week|month)|(\d{1,2})\s*(din|days?|hafte|weeks?|mahine|months?)\s*(me|mein|tak|in|within)?|diwali\s+(se\s+)?pehle|before\s+\w+|by\s+(tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|\d{1,2}\w*)|urgent|jaldi|asap|abhi\s+nahi|koi\s+jaldi\s+nahi|no\s+rush)\b|कल\s*तक|अगले\s*(हफ्ते|महीने)|જલ્દી|આવતા\s*(અઠવાડિયે|મહિને)/i;
const DECIDER_RE = /\b(partner|papa|pappa|father|dad|mummy|mom|wife|husband|biwi|patni|pati|bhai|bhaiya|family|boss|malik|owner)\b|पापा|पति|पत्नी|पार्टनर|घर\s*वाल|પપ્પા|પાર્ટનર|ઘરે/i;
const SELF_DECIDE_RE = /\b(main\s+hi\s+(decide|faisla|malik)|mera\s+hi\s+(business|faisla)|i\s+(decide|am\s+the\s+owner|own\s+it)|khud\s+(decide|faisla))\b|मैं\s*ही\s*(तय|फैसला)/i;
const CONTACT_RE = /\b(subah|sham|shaam|raat|dopahar|morning|afternoon|evening|night|weekend|lunch\s+(ke\s+)?baad|after\s+\d{1,2}|before\s+\d{1,2}|\d{1,2}\s*(baje|bje|am|pm|o'?clock)(\s*(ke\s+)?(baad|pehle|tak))?|kal|parso|tomorrow|monday|tuesday|wednesday|thursday|friday|saturday|sunday|somvar|mangalvar|budhvar|guruvar|shukravar|shanivar|ravivar|next\s+week|agle\s+hafte)\b|सुबह|शाम|रात|दोपहर|कल\s|सोमवार|રવિવાર|સવારે|સાંજે|રાત્રે|કાલે/gi;
const NEED_RE = [["app", /\b(app|android|ios)\b|ऐप|એપ/i], ["chatbot", /\bchat\s?bot|\bbot\b/i], ["CRM", /\bcrm\b/i],
  ["digital marketing", /\b(marketing|ads|instagram\s+growth|promotion)\b/i], ["SEO / Google", /\b(seo|google\s+(pe|par|ranking|rank))\b/i],
  ["career help", /\b(job|naukri|resume|cv|placement|interview)\b|नौकरी/i], ["portfolio site", /\bportfolio\b/i],
  ["website", /\b(website|site|web\s*site)\b|वेबसाइट|વેબસાઇટ/i]];
const POS_RE = /\b(mast|badhiya|bdiya|zabardast|accha|achha|pasand|super|awesome|great|nice|love|perfect|wow|thanks|shukriya|haan|chalo|bana\s+do|interested)\b|😍|🔥|❤️|👌|👍|😊|बढ़िया|पसंद|સરસ|ગમ્યું/i;
const NEG_RE = /\b(nahi\s+chahiye|not\s+interested|mehenga|expensive|bharosa\s+nahi|fraud|scam|bekar|bakwas|ghatiya|waste|nahi|no)\b|नहीं|ના\b|નથી/i;
const ANGRY_RE = /\b(bakwas|faltu|bekaa?r|ghatiya|time\s*waste|bewakoof|stupid|useless|worst|pagal|nonsense)\b|😡|🤬|😠|बकवास|બકવાસ/i;

/** What their own message says about the lead fields (code, no model). */
export function leadFromText(text = "") {
  const t = String(text || "");
  const o = {};
  const b = t.match(BUDGET_RE);
  if (b && /budget|bajet|बजट|બજેટ|tak|max|only|₹|rs/i.test(b[0]) && !/\b(din|day|month|mahine|saal|customer|log|km)\b/i.test(b[0])) o.budget = clip(b[0], 40);
  const tl = t.match(TIMELINE_RE);
  if (tl) o.timeline = clip(tl[0], 40);
  const dm = t.match(DECIDER_RE);
  if (SELF_DECIDE_RE.test(t)) o.decision_maker = "self";
  else if (dm && /puch|pooch|poochh|baat|discuss|ask|consult|salah|decide|faisla|पूछ|बात|પૂછ|vaat/i.test(t)) o.decision_maker = `decides with ${dm[0].toLowerCase()}`;
  const ct = [...t.matchAll(CONTACT_RE)].map((m) => m[0].trim());
  if (ct.length && /\b(baat|call|message|msg|free|time|baje|bje|contact|reach|talk|later|baad|baadme|busy|pm|am)\b|बात|વાત|ફ્રી|समय/i.test(t)) o.contact_time = clip(ct.join(" "), 40);
  return o;
}

export function sentimentOf(text = "", { objection = null, intents = [] } = {}) {
  const t = String(text || "");
  if (ANGRY_RE.test(t) || objection === "angry") return "angry";
  if (objection && objection !== "reopened") return "negative";
  if ((intents || []).includes("price_pushback") || (intents || []).includes("trust_concern")) return "doubtful";
  if (POS_RE.test(t) && !NEG_RE.test(t)) return "positive";
  return "neutral";
}

const LANG_NAMES = { hiR: "Hinglish (Roman Hindi)", hi: "Hindi", gu: "Gujarati", en: "English", mr: "Marathi", ta: "Tamil", bn: "Bengali" };
export const languageName = (key) => LANG_NAMES[key] || (filled(key) ? String(key) : null);

/**
 * The next step for the team / Sitara, from what happened this turn (code, plain English).
 */
export function nextStepOf({ lead = {}, objection = null, handoff = null, stopped = false, stage = "", previewSent = false, actions = [] } = {}) {
  if (stopped) return "none: they asked not to be messaged";
  if (handoff) return `team: make the preview change (${clip(handoff.change, 60)}) and connect with them in this chat`;
  if (objection?.step === "exit") return lead.contact_time ? `follow up ${lead.contact_time} (they said ${objection.type.replace(/_/g, " ")})` : `paused after a no (${objection.type.replace(/_/g, " ")}); reply only if they write`;
  if (objection?.step) return `learn / answer their objection (${objection.type.replace(/_/g, " ")})`;
  if (actions.includes("show_order_buttons") || stage === "ordering") return "order: they are ready, 2 taps";
  if (actions.includes("make_preview")) return "free preview is being made";
  if (previewSent) return "get their view on the preview";
  if (!filled(lead.business) || !filled(lead.category)) return "learn their business";
  if (!filled(lead.city)) return "learn their city";
  return "offer their free preview";
}

/**
 * Merge this turn into the lead. prev = stored lead (or {}); card = the merged memory card after this turn.
 * Returns the new lead (never erases a filled field with an empty one; sentiment / next_step / language are the latest).
 */
export function buildLead(prev = {}, { card = {}, userText = "", lang = null, objection = null, handoff = null, stopped = false, intents = [], actions = [], stage = "", previewSent = false, now = new Date() } = {}) {
  const words = leadFromText(userText);
  const need = card.wants || NEED_RE.find(([, re]) => re.test(userText))?.[0] || null;
  const fromCard = {
    name: card.name, business: card.business_name, category: card.business_type || (card.person_type === "individual" ? card.role : null),
    city: [card.city, card.country && !/^(in|india)$/i.test(card.country) ? card.country : null].filter(filled).join(", ") || null,
    need: filled(card.goal) && filled(need) && !String(need).includes(card.goal) ? `${need}; goal: ${card.goal}` : need || card.goal,
    budget: card.budget, timeline: card.timeline,
  };
  const lead = { ...(prev || {}) };
  for (const k of ["name", "business", "category", "city", "need", "budget", "timeline"]) {
    const v = filled(words[k]) ? words[k] : fromCard[k];
    if (filled(v)) lead[k] = clip(v);
  }
  if (filled(words.decision_maker)) lead.decision_maker = words.decision_maker;
  if (filled(words.contact_time)) lead.contact_time = words.contact_time;
  if (objection?.type && objection.type !== "stop") {
    const label = objection.type.replace(/_/g, " ");
    const reason = objection.state?.reason && objection.step !== "reason" ? `: ${clip(objection.state.reason, 80)}` : "";
    lead.objection = `${label}${reason}`;
    lead.objections = [...new Set([...(lead.objections || []), objection.type])].slice(-6);
  } else if (filled(card.objection) && !filled(lead.objection)) lead.objection = clip(card.objection, 80);
  if (stopped) lead.objection = "asked to stop messages";
  if (lang) lead.language = languageName(lang);
  lead.sentiment = stopped ? "negative" : sentimentOf(userText, { objection: objection?.type && objection.step !== "reopened" ? objection.type : null, intents });
  lead.next_step = nextStepOf({ lead, objection, handoff, stopped, stage, previewSent, actions });
  lead.turns = (prev?.turns || 0) + 1;
  lead.updated_at = now.toISOString();
  lead.created_at ||= now.toISOString();
  return lead;
}

/** The one missing key field worth asking next, in plain words for the STATE (never a form). */
export function missingAsk(lead = {}, { objection = null, previewSent = false } = {}) {
  if (objection) return null;
  if (!filled(lead.business) && !filled(lead.category)) return null; // salesState asks what they do first
  if (!filled(lead.city)) return "which city they are in";
  if (!filled(lead.name)) return null; // the name ask has its own once-only rule (card.name_asked)
  if (!filled(lead.need)) return "what they want the site / help to do for them";
  if (previewSent && !filled(lead.timeline)) return "by when they would like it (an opening, a season)";
  if (previewSent && !filled(lead.decision_maker)) return "whether anyone else decides with them (lightly)";
  return null;
}

// ---------- preview change handoff ----------
const CHANGE_KINDS = [["colour", /colou?r|rang|रंग|રંગ|dark|light|black|white|gold|pink|blue|green|red|maroon|navy/i], ["name / spelling", /naam|name|spelling|नाम|નામ/i],
  ["photos", /photo|image|pic|तस्वीर|ફોટો/i], ["text / services", /text|likha|line|headline|service|menu|price\s+list|timing|address|number/i],
  ["logo", /\blogo\b/i], ["font / style", /font|style|look|design|layout|theme|premium|simple|modern|minimal|डिज़ाइन|ડિઝાઇન/i]];
export const changeKind = (text = "") => CHANGE_KINDS.filter(([, re]) => re.test(String(text))).map(([k]) => k).join(", ") || "design";

/** The handoff record the team works from (sitara.mjs stores it and alerts the founders). */
export function handoffRecord({ chatId = null, card = {}, userText = "", tgUser = {}, phone = null, previewRef = null, lead = null, now = new Date() } = {}) {
  return {
    kind: "preview_change",
    chat_id: chatId,
    who: { name: card.name || null, business: card.business_name || null, category: card.business_type || null, city: card.city || null },
    change: clip(userText, 300),
    change_kind: changeKind(userText),
    preview: previewRef || "the last homepage preview sent in this Telegram chat",
    contact: { telegram_chat: chatId, telegram_user: tgUser?.username ? `@${tgUser.username}` : null, phone: phone || null },
    lead,
    status: "open",
    created_at: now.toISOString(),
  };
}
