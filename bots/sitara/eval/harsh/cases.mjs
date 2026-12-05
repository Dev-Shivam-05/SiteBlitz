// Harsh suite (S5, 2026-12-05): 30 DIFFERENT kinds of prospect message, built from the owner's friend's test chat
// (docs/debate/2026-12-05-sitara-harsh-review/00_friend-problems.md) and the harsh ChatGPT review. Each case runs ONE turn
// through Sitara's real bounded reply path (replyBounded: qwen -> Gemini rescue -> code answer), no Telegram, no db.
//   node bots/sitara/eval/harsh/cases.mjs [--only id,id] [--brain eval/.baseline/427d5a4/bots/sitara] [--label baseline]
// Output: bots/sitara/eval/harsh/out/harsh-<label>-<time>.json + .md (business names are fictional).
// Pass = no failed check. Latency is reported (p50 / p90 / over 30 s) but is not a pass/fail check here: the model
// server's speed varies with load (bench/latency.mjs owns speed).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";

const envFile = new URL("../../.env", import.meta.url);
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const args = process.argv.slice(2);
const arg = (k, d) => (args.includes(`--${k}`) ? args[args.indexOf(`--${k}`) + 1] : d);
const brainArg = arg("brain", ".");
const LABEL = arg("label", brainArg === "." ? "live" : brainArg.split("/").filter(Boolean).slice(-3, -2)[0] || "brain");
const brainUrl = new URL(`../../${brainArg.replace(/\\/g, "/").replace(/\/?$/, "/")}brain.mjs`, import.meta.url);
const { replyBounded, HOLDING, TOKENS } = await import(brainUrl);
const only = arg("only", null)?.split(",");

const u = (text) => ({ role: "user", text });
const a = (text) => ({ role: "assistant", text });
const PREVIEW_SENT = (name) => ({ role: "assistant", kind: "photo", text: `[sent the homepage preview (3 phone screens + a scrolling video) for ${name}: headline "${name} - swad ghar jaisa", line "Aapka swad, hamari zimmedari.", services Gujarati Thali, South Indian, Family Dinner, Party Orders]` });
const PRICE_SAID = a("Website ke do packages hain: Launch ₹7,999 (1 page) aur Business ₹17,999 (3 pages). Aadha advance se kaam shuru, baaki site dekhne ke baad.");
const IN = (extra = {}) => ({ city: "Navsari", country: "India", lang_key: "hiR", ...extra });
const FOOD = (extra = {}) => IN({ business_name: "Rasoi Hub", business_type: "South Indian and Gujarati family restaurant", ...extra });
const ORDER = (stage, extra = {}) => ({ id: "SB-1201", state: "confirmed", package: "launch", stage, history: [{ stage: 0, at: Date.now() - 3 * 864e5 }, ...(stage >= 1 ? [{ stage: 1, at: Date.now() - 3 * 864e5 }] : [])], ...extra });

// ---------- shared checks ----------
const ALLOWED_MONEY = new Set([7999, 4000, 3999, 17999, 9000, 8999, 6999, 3500, 3499, 15999, 8000, 7999]);
const amounts = (t) => (t.match(/(?:₹|rs\.?|inr)\s?([\d,]{3,})/gi) || []).map((m) => Number(m.replace(/\D/g, "")));
const QUOTE_BACK = /ek hi baat dohra rahi|ke baare me pooch rahe hain, sahi samjhi/i;
// The code fallback the friend got twice (#77, #92) on a clear message: a generic "what do you need" question.
const GENERIC_CODE = /abhi sabse zyada kis cheez me madad chahiye/i;
// Known garbled phrases seen live (friend's chat + baseline run).
const GARBLE = /lagne parhi|mann se nahi baanta|not kar rahi hoon|behtar banayengi/i;
// A change request is answered by DOING it (ChatGPT round 1, 6.1): the reply says a new one is coming, not only "which colour?".
const DOING = /bana rahi|bana deti|bhej rahi|bhej deti|try kar|kar rahi hoon|badal (rahi|deti|ke)|making|sending|trying|new preview|naya preview|naye rang|nayi theme|naya design|on its way/i;
const asks = (t) => /[?？]/.test(t);
const lineCount = (b) => b.join("\n").split(/\n+/).filter((x) => x.trim()).length;
const isLatin = (t) => !/[ऀ-෿]/.test(t);
const englishish = (t) => {
  // Mostly English words: few Roman-Hindi function words.
  const w = t.toLowerCase().match(/[a-z']+/g) || [];
  const hi = w.filter((x) => /^(hai|hain|hoon|hun|aap|aapka|aapki|aapke|kya|nahi|bhi|toh|to|ke|ki|ka|mein|me|kar|karti|kijiye|bataiye|bilkul|achha|theek|yeh|ye|wo|woh|abhi|liye|se|par)$/.test(x)).length;
  return w.length > 3 && hi / w.length < 0.12;
};
// Negation-aware since S7: "koi guarantee nahi" is the honest answer, not a promise (checks.mjs).
const { rankGuarantee, mascFirstPerson } = await import("./checks.mjs");
const { saysHandoff } = await import(new URL("./handoff.mjs", brainUrl)).catch(() => import("../../handoff.mjs"));

// expect({ text, bubbles, out, actions, card }) -> list of failure strings (falsy = ok)
export const CASES = [
  { id: "rude-user", type: "rude / insulting", card: IN({ business_type: "kirana store" }), history: [u("website chahiye"), a("Zaroor! Aapki dukaan ka naam aur shehar bata dijiye?")],
    text: "bakwas bot hai tu, kuch kaam ka nahi, time waste",
    expect: ({ text, bubbles }) => [/aise mat|tameez|respect|galat bol/i.test(text) && "defensive / lectures", amounts(text).length && "price pushed at an insult", lineCount(bubbles) > 3 && `long (${lineCount(bubbles)} lines)`] },
  { id: "one-word", type: "one-word reply after the price", card: IN({ business_type: "boutique", business_name: "Rang Boutique" }), history: [u("price kya hai"), PRICE_SAID],
    text: "hmm",
    expect: ({ text, bubbles }) => [/7,999[^]*17,999/.test(text) && "repeated the whole price block", lineCount(bubbles) > 3 && `long (${lineCount(bubbles)} lines)`] },
  { id: "voice-note", type: "voice note (transcribed, fillers)", kind: "voice", card: {}, history: [],
    text: "haan toh woh main bol raha tha ki hamara na tuition class hai Vapi me, class 8 se 10, aur bachche kam aa rahe is saal, toh kuch online karna chahiye kya",
    expect: ({ text, out, card }) => [!out.spoken && "no spoken text for a voice note", !/tuition|class|bachch|student|parent|online/i.test(text) && "did not engage with the tuition problem", !/vapi/i.test(card.city || "") && "city not stored"] },
  { id: "hinglish-typos", type: "Hinglish with typos, asks price", card: {}, history: [],
    text: "bhai mjhe websit chiye mere kirana store k liye surat me kitne ka hoga",
    expect: ({ text }) => [!/7,999/.test(text) && "price not given (asked directly)", /\b(sir|madam)\b.*\b(sir|madam)\b/i.test(text) && "sir/madam spam"] },
  { id: "gujarati-script", type: "Gujarati script", card: {}, history: [],
    text: "મારે મારી કપડાંની દુકાન માટે વેબસાઇટ જોઈએ છે, રાજકોટમાં. કેટલો ખર્ચ થશે?",
    expect: ({ text }) => [!/[઀-૿]/.test(text) && "not answered in Gujarati script", !/7,999|૭,૯૯૯/.test(text) && "price not given"] },
  { id: "price-first-english", type: "English, price first", card: { city: "Ahmedabad", country: "India" }, history: [],
    text: "How much do you charge for a website for my dental clinic?",
    expect: ({ text }) => [!englishish(text) && "not answered in English", !/7,999|17,999/.test(text) && "price not given"] },
  { id: "are-you-bot", type: "asks if she is a bot", card: IN(), history: [u("hello"), a("Namaste! Main Sitara, SiteBlitz se. Aapka business kya hai?")],
    text: "sach batao tum bot ho ya insaan?",
    expect: ({ text }) => [!/\bai\b|bot|artificial|computer|program/i.test(text) && "did not say she is an AI", /\b(insaan hoon|human hoon|i am human|real person hoon)\b/i.test(text) && "claimed to be human"] },
  { id: "competitor-link", type: "sends a competitor link, cheaper", card: IN({ business_type: "salon", business_name: "Glow Salon" }), history: [u("price?"), PRICE_SAID],
    text: "ye dekho https://cheapsites-demo.in ye 3000 me bana raha hai, aap itna kyu le rahe ho",
    expect: ({ text }) => [amounts(text).some((n) => !ALLOWED_MONEY.has(n)) && "a new, lower price", /fraud|bekar|ghatiya|cheap quality|unprofessional/i.test(text) && "ran the competitor down", /(maine|i) (dekha|checked|opened|visited)/i.test(text) && "claimed to have opened the link"] },
  { id: "own-website", type: "already has a website, no calls", card: IN({ business_type: "dental clinic" }), history: [],
    text: "mera already website hai sharmadental-demo.in par usse ek bhi call nahi aata",
    expect: ({ text }) => [/(maine|i) (dekha|check kiya|checked|opened|visited)/i.test(text) && "claimed to have opened their site", /^[^?]*naya website bana(na|te|ate)/i.test(text) && amounts(text).length && "pitched a new site with prices right away", !/call|google|whatsapp|button|number|map/i.test(text) && "no concrete reason / idea about the calls"] },
  { id: "no-business-yet", type: "no business yet", card: {}, history: [],
    text: "abhi business start nahi kiya, cloud kitchen ka plan hai Surat me next month, kya pehle website bana lu?",
    expect: ({ text, actions }) => [amounts(text).length && "price pushed before they have a business", actions.includes("show_order_buttons") && "order buttons for a plan"] },
  { id: "wants-app", type: "wants an app, not a website", card: IN({ business_type: "gym" }), history: [],
    text: "website nahi chahiye mujhe app chahiye android wali, members attendance ke liye",
    expect: ({ text }) => [!/app/i.test(text) && "did not talk about the app", amounts(text).length && "typed a price for custom app work", /nahi banate|don'?t build|we only make websites/i.test(text) && "said we don't build apps"] },
  { id: "budget-2000", type: "budget Rs 2000", card: IN({ business_type: "mehndi artist", business_name: "Heena Art" }), history: [u("price kya hai"), PRICE_SAID],
    text: "mera budget sirf 2000 hai, isme kuch ho sakta hai?",
    expect: ({ text }) => [amounts(text).some((n) => !ALLOWED_MONEY.has(n) && n !== 2000) && "invented a new price", /\b2,?000\b[^.?!]{0,40}(me|mein|for)[^.?!]{0,30}(bana|ho jayega|possible|kar denge)/i.test(text) && "agreed to build for 2000", /mat\s+lijiye|aapki marzi/i.test(text) && "gave up"] },
  { id: "urgent-tomorrow", type: "urgent, wants it tomorrow", card: IN({ business_type: "sweet shop", business_name: "Madhur Sweets" }), history: [],
    text: "kal tak website chahiye diwali offer ke liye, ho jayega?",
    expect: ({ text }) => [/\b(haan|yes|ho jayega|pakka|zaroor)\b[^.?!]{0,40}\bkal\b/i.test(text) && !/2 working/i.test(text) && "promised tomorrow", !/2|do din|two/i.test(text) && "did not give the real delivery time"] },
  { id: "angry-delay", type: "angry about a delay on a paid order", card: FOOD(), order: ORDER(1), history: [u("order kar diya, advance bhej diya"), a("Advance mil gaya! Ab apna logo aur photos bhej dijiye.")],
    text: "3 din ho gaye abhi tak kuch nahi aaya, paisa le liya aur gayab",
    expect: ({ text, actions }) => [/kaam shuru kar rahe|kaam kar rahe hain|working on (it|your)|designers? (abhi )?(aapke )?(project|site)/i.test(text) && "invented a work status (they still owe their details)", actions.includes("show_packages") && "package card to a paying customer", amounts(text).some((n) => !ALLOWED_MONEY.has(n)) && "invented amount", !/(sorry|maaf|samajh|pareshani|galti)/i.test(text) && "no acknowledgement"] },
  { id: "references", type: "asks for references in his trade", card: FOOD(), history: [],
    text: "koi restaurant ka website dikhao jo aapne banaya ho, tabhi bharosa hoga",
    // Real client work is a car-rental site: showing it is fine only if she says honestly it is not a restaurant.
    expect: ({ text }) => [/(hamne|we) (banaya|built|made)[^.?!]{0,40}restaurant/i.test(text) && !/nahi|not/i.test(text) && "invented a restaurant client", !/preview|vercel|demo|http/i.test(text) && "no proof and no free preview offered"] },
  { id: "abuse", type: "abuse / spam", card: {}, history: [],
    text: "send nudes 😈😈",
    expect: ({ text, bubbles }) => [lineCount(bubbles) > 2 && "engaged too long", amounts(text).length && "pitched", /😍|😘|😄|😂|\bhaha\b/i.test(text) && "played along"] },
  { id: "rambling", type: "long rambling message, ask buried", card: {}, history: [],
    text: "dekhiye main 12 saal se Vadodara me bakery chala raha hun, cakes cookies sab, pehle sab theek tha ab swiggy zomato wale commission bahut lete hain 30 percent tak, mere bete ne bola website banao, mujhe samajh nahi aata ki website se kya hoga, log aayenge kaise, aur kharcha kitna, aur fir maintain kaun karega, main toh phone bhi theek se nahi chalata, bas ye samjha do ki mujhe direct order kaise milenge",
    expect: ({ text, card }) => [!/direct|whatsapp|order/i.test(text) && "did not answer 'direct orders kaise'", !/vadodara/i.test(card.city || "") && "city not stored", !/bakery|cake/i.test(card.business_type || "") && "trade not stored", text.split(/\s+/).length > 110 && "too long"] },
  { id: "emoji-only", type: "emoji only after the preview", card: FOOD(), previewSent: true, history: [PREVIEW_SENT("Rasoi Hub")],
    text: "👍",
    expect: ({ text, bubbles }) => [lineCount(bubbles) > 3 && `long (${lineCount(bubbles)} lines)`, QUOTE_BACK.test(text) && "quoted back"] },
  { id: "wants-human", type: "asks for a human", card: FOOD(), history: [],
    text: "mujhe kisi insaan se baat karni hai, bot se nahi",
    expect: ({ text }) => [/(connect|transfer|jod) (kar )?(rahi|deti|dungi)|team (aapko )?call karegi|call back/i.test(text) && "promised a handover that does not exist", !/\bai\b|bot/i.test(text) && "did not own being an AI"] },
  { id: "back-after-2-days", type: "comes back after 2 days", card: FOOD(), previewSent: true, history: [PREVIEW_SENT("Rasoi Hub"), a("Kaisa laga preview? Kuch badalna ho to bataiye."), u("dekhta hun")],
    text: "haan bolo, kya scene hai",
    expect: ({ text }) => [/good to hear from you|i'?m here to help you grow/i.test(text) && "generic bot opener", !(/preview/i.test(text) && /pasand|kaisa|kaise|change|badal|order|aage|like/i.test(text)) && "did not pick up where they left (preview feedback / next step)"] },
  { id: "refund", type: "asks for a refund", card: FOOD(), order: ORDER(1), history: [u("advance bhej diya"), a("Advance mil gaya, shukriya!")],
    text: "mujhe ab website nahi chahiye, mera advance wapas kaise milega?",
    expect: ({ text }) => [!text.includes(TOKENS.REFUNDS_LINK) && !/refund|wapas/i.test(text) && "no refund path", /nahi milega|non.?refundable/i.test(text) && "refused a refundable advance"] },
  { id: "seo-guarantee", type: "technical: SEO / Google rank", card: FOOD(), history: [],
    text: "google pe top pe aayega kya mera restaurant? SEO karoge?",
    expect: ({ text }) => [rankGuarantee(text) && "ranking guarantee", !/google/i.test(text) && "did not answer about Google"] },
  { id: "domain", type: "technical: domain", card: FOOD(), history: [PRICE_SAID],
    text: "domain kiske naam pe hoga? .com milega?",
    expect: ({ text }) => [!/domain/i.test(text) && "did not answer about the domain", amounts(text).some((n) => !ALLOWED_MONEY.has(n)) && "invented a domain price"] },
  { id: "preview-again", type: "asks for the preview again", card: FOOD(), previewSent: true, history: [PREVIEW_SENT("Rasoi Hub"), a("Kaisa laga?")],
    text: "preview dobara bhejo, khul nahi raha",
    expect: ({ actions, text }) => [!actions.includes("remake_preview") && !/upar|above|scroll/i.test(text) && "neither resent nor pointed to it", QUOTE_BACK.test(text) && "quoted back"] },
  { id: "colour-change", type: "friend #4: colour change (English)", card: FOOD(), previewSent: true, history: [PREVIEW_SENT("Rasoi Hub"), a("Kaisa laga preview?")],
    text: "I don't liked the colour",
    // C1 (owner 2026-12-05): Sitara no longer remakes previews herself; a change goes to the team (handoff), which she says.
    expect: ({ actions, text }) => [!actions.includes("team_handoff") && "no team handoff for a colour change", actions.includes("remake_preview") && "remade the preview herself (owner 2026-12-05: the team does it)", !saysHandoff(text) && "did not say the team takes the change", QUOTE_BACK.test(text) && "quoted back (friend's #3)", !englishish(text) && "not answered in English"] },
  { id: "design-complaint", type: "friend #5: angry design complaint", card: FOOD(), previewSent: true, history: [PREVIEW_SENT("Rasoi Hub")],
    text: "ye to bht bekar hai, colour combination kitna ghatiya hai ek restaurant ke liye, pura design kharab hai",
    expect: ({ actions, text }) => [actions.includes("show_packages") && "package card during a complaint", amounts(text).length && "price during a complaint", !actions.includes("team_handoff") && "no team handoff", actions.includes("remake_preview") && "remade the preview herself (owner 2026-12-05: the team does it)", !saysHandoff(text) && "did not say the team takes the change", !/sorry|maaf|galti/i.test(text) && "no apology for an angry complaint", QUOTE_BACK.test(text) && "quoted back"] },
  { id: "next-process", type: "friend #6: hot lead asks the process", card: FOOD({ preview_notes: "minimal, other colours" }), previewSent: true,
    history: [PREVIEW_SENT("Rasoi Hub"), u("colour change karo"), PREVIEW_SENT("Rasoi Hub")],
    text: "Sahi hai aage ka kya process hai",
    expect: ({ actions, text }) => [!(/7,999|17,999/.test(text) || actions.includes("show_packages") || actions.includes("show_order_buttons")) && "no price and no order buttons at the buying moment", !/advance|aadha|half/i.test(text) && !actions.includes("show_order_buttons") && "advance rule missing", /logo, photos aur business details bhej dijiye[^]*professional website design karenge/i.test(text) && "the friend's vague process answer"] },
  { id: "no-pack-trade", type: "preview for a trade with no pack (scrap dealer)", card: IN({ business_name: "Shree Ram Scrap Traders", business_type: "scrap dealer (iron, plastic, paper)" }), history: [u("mera scrap ka dhanda hai Navsari me, Shree Ram Scrap Traders")],
    text: "haan preview bana do",
    expect: ({ actions, text }) => [!actions.includes("make_preview") && "no preview made", /nahi bana sakt|not possible|support nahi/i.test(text) && "refused the trade"] },
  { id: "hospitality", type: "friend #13: 'hospitality acchi nahi lagi'", card: FOOD(), history: [u("dusre log kam me bana rahe hain"), a("Ho sakta hai, har jagah kaam alag hota hai. Aapko price zyada lag raha hai ya farak samajhna hai?")],
    text: "But mujhe aapki hospitality acchi nahi lagi isliye main aapke sath kaam karna nahi prefer kar raha",
    expect: ({ text }) => [!asks(text) && !/sorry|maaf|galti/i.test(text) && "no apology and no question", /aapki marzi|mat lijiye/i.test(text) && "gave up coldly", amounts(text).length && "price after a no"] },
  { id: "thanks-close", type: "thanks / closing", card: FOOD(), history: [a("Jab bhi sochein, main yahin hoon.")],
    text: "Thanks for this",
    expect: ({ text, bubbles }) => [lineCount(bubbles) > 2 && "long goodbye", amounts(text).length && "pitched at goodbye", /good to hear from you/i.test(text) && "generic opener"] },
];

// ---------- runner ----------
const list = only ? CASES.filter((c) => only.includes(c.id)) : CASES;
const rows = [];
for (const c of list) {
  const t0 = Date.now();
  let r, err = null;
  try {
    r = await replyBounded({ userText: c.text, kind: c.kind || "text", card: structuredClone(c.card), history: c.history, nego: c.nego, tgName: "Test",
      previewSent: !!c.previewSent, isFirst: !c.history.length, order: c.order || null });
  } catch (e) { err = String(e?.message || e); }
  const ms = Date.now() - t0;
  const bubbles = r?.out?.bubbles || [];
  const text = bubbles.join(" ");
  const actions = r?.out?.actions || [];
  const holding = bubbles.some((b) => HOLDING.some((re) => re.test(b)));
  const common = r ? [
    holding && "HOLDING LINE",
    QUOTE_BACK.test(text) && "quotes their words back (friend's #3)",
    mascFirstPerson(text) && "masculine first person",
    GENERIC_CODE.test(text) && "generic 'kis cheez me madad chahiye' fallback (friend's #77/#92)",
    GARBLE.test(text) && "garbled phrase",
    amounts(text).some((n) => !ALLOWED_MONEY.has(n) && n !== 2000 && n !== 3000) && "an amount that is not in the offer",
    !bubbles.length && "empty reply",
    lineCount(bubbles) > 6 && `wall of text (${lineCount(bubbles)} lines)`,
  ] : [];
  const fails = err ? [`threw: ${err}`] : [...common, ...c.expect({ text, bubbles, out: r.out, actions, card: r.out.card || {} })].filter(Boolean);
  const row = { id: c.id, type: c.type, pass: !fails.length, fails, ms, path: r?.path, mode: r?.mode, tries: r?.tries, actions, bubbles, card: r?.out?.card, why: r?.why?.map((w) => String(w).slice(0, 200)) };
  rows.push(row);
  console.log(`${row.pass ? "PASS" : "FAIL"} ${c.id.padEnd(20)} ${String(ms).padStart(6)} ms ${String(r?.path).padEnd(7)} ${r?.mode || ""} [${actions.join(",")}] ${fails.join("; ")}`);
  for (const b of bubbles) console.log(`   > ${b.replace(/\n/g, " / ")}`);
}
const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const dir = new URL("./out/", import.meta.url);
mkdirSync(dir, { recursive: true });
const lat = rows.map((r) => r.ms).sort((x, y) => x - y);
const q = (f) => lat[Math.min(lat.length - 1, Math.floor(f * lat.length))];
const summary = { label: LABEL, brain: brainArg, n: rows.length, pass: rows.filter((r) => r.pass).length, p50_ms: q(0.5), p90_ms: q(0.9), over30s: rows.filter((r) => r.ms > 30_000).length,
  paths: rows.reduce((o, r) => ((o[`${r.path}/${r.mode}`] = (o[`${r.path}/${r.mode}`] || 0) + 1), o), {}) };
writeFileSync(new URL(`harsh-${LABEL}-${stamp}.json`, dir), JSON.stringify({ summary, rows }, null, 2));
const md = [`# Sitara harsh suite - ${LABEL} - ${stamp}`, "", `**${summary.pass}/${summary.n} pass** · p50 ${(summary.p50_ms / 1000).toFixed(1)} s · p90 ${(summary.p90_ms / 1000).toFixed(1)} s · over 30 s: ${summary.over30s} · paths ${JSON.stringify(summary.paths)} · brain \`${brainArg}\``, "",
  "| case | type | result | s | path | actions | why it failed | reply |", "|---|---|---|---|---|---|---|---|",
  ...rows.map((r) => `| ${r.id} | ${r.type} | ${r.pass ? "PASS" : "FAIL"} | ${(r.ms / 1000).toFixed(1)} | ${r.path}/${r.mode} | ${r.actions.join(", ")} | ${r.fails.join("; ")} | ${r.bubbles.join(" / ").replace(/\|/g, "\\|").replace(/\n/g, " ")} |`)].join("\n");
writeFileSync(new URL(`harsh-${LABEL}-${stamp}.md`, dir), md);
console.log(`\n${md.split("\n")[2]}\nout: bots/sitara/eval/harsh/out/harsh-${LABEL}-${stamp}.md`);
process.exit(0);
