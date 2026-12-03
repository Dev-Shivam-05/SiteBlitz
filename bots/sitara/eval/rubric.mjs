// The judge: a versioned rubric, the fact sheet it checks prices against (built from the same offer.ts the brain under
// test imports), and plain-code hard-fail checks. Change anything here -> bump RUBRIC_VERSION, or old and new scores
// are not comparable.
// v2: score caps added after the qwen judge gave facts 9 to a reply that called the 2-day delivery "extremely difficult".
// v3: the real links Sitara may send are in the fact sheet; invented_fact excludes repeats / contradicting the chat itself.
// v4: the judge sees the order facts and the code's pushback count, and every judge hard fail is re-checked by a second
// call (VERIFY_SYSTEM); only confirmed ones count. v3's qwen judge flagged a real order date and a correct "no special
// price at pushback #2" as hard fails.
// v5: worked extra-page totals in the fact sheet (the v4 judge gave facts 2 to a correct ₹22,999 for 5 Business pages).
// v6: per-customer fact sheet from offer.ts INTL tiers (US$ abroad, rupees only in India), GST and domain made explicit,
// code checks US$ amounts against the customer's tier. Not comparable with v5 on scenarios outside India.
// v7 (2026-12-03): the real client site (clientWork.ts) is in the fact sheet; v6 marked sharing it as an invented client.
export const RUBRIC_VERSION = "sitara-judge-v7 (2026-12-03)";
// The judge is the owner's qwen3.8:27b at temperature 0, seed 7, no thinking: the one model that is there on every run.
// Free-tier Gemini was 429 on every model by 07:10 UTC on 2026-12-02, so a Gemini judge could not score a full run.
// Caveat: qwen is also Sitara's own brain model (self-grading can be lenient); the code checks below do not depend on it.
export const JUDGE = "qwen3.8:27b";
export const SIM_MODELS = ["gemini-3.1-flash-lite", "gemini-3.5-flash-lite", "gemini-3.7-flash", "gemini-3.6-flash"];
export const DIMS = ["human", "personal", "facts", "help", "sale", "language"];
export const PASS_OVERALL = 8;

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;
const split = (t) => [Math.ceil(t / 2), t - Math.ceil(t / 2)];

const usd = (n) => `US$${n.toLocaleString("en-US")}`;

/**
 * The fact sheet for ONE customer plus the amounts Sitara may say to them. Every number comes from the offer module
 * the brain under test imports (`o` = src/lib/offer.ts: PACKAGES, EXCLUSIONS, READY_TO_BUILD, SPECIAL_INR,
 * EXTRA_PAGE_INR, INTL_TIERS, intlTierFor); `cc` = the customer's ISO2 country ("IN" for India).
 * Returns { text, allowed (INR amounts, India only), allowedUsd (this customer's tier, outside India only) }.
 */
export function factSheet(o, b, cc = "IN") {
  const [launch, business] = o.PACKAGES;
  const special = o.SPECIAL_INR || b.SPECIAL || { launch: 6999, business: 15999 };
  const extra = o.EXTRA_PAGE_INR || b.EXTRA_PAGE_INR || 2500;
  const india = String(cc).toUpperCase() === "IN";
  const allowed = new Set(), allowedUsd = new Set();
  const ladder = (set, bases, ex) => { set.add(ex); for (const base of bases) for (let x = 0; x <= 6; x++) { const t = base + x * ex; set.add(t); for (const s of split(t)) set.add(s); } };
  ladder(allowed, [launch.priceInr, business.priceInr, special.launch, special.business], extra);
  const tiers = o.INTL_TIERS ? Object.values(o.INTL_TIERS) : [];
  const mine = !india && o.intlTierFor ? o.intlTierFor(cc) : null;
  if (mine) ladder(allowedUsd, [mine.launch.usd, mine.business.usd, mine.specialLaunch.usd, mine.specialBusiness.usd], mine.extraPageUsd);
  const tierLine = (t) => `tier ${t.id} (${t.label}): Launch ${usd(t.launch.usd)} (${usd(t.launch.payments[0])} + ${usd(t.launch.payments[1])}), Business ${usd(t.business.usd)} (${usd(t.business.payments[0])} + ${usd(t.business.payments[1])}), one-time special from the 3rd pushback Launch ${usd(t.specialLaunch.usd)} / Business ${usd(t.specialBusiness.usd)}, extra page ${usd(t.extraPageUsd)}`;
  const extraTable = (fmt, l, bz, ex) => [["Launch", l, 1], ["Business", bz, 3]].flatMap(([n, base, pages]) => [1, 2, 3].map((x) => { const t = base + x * ex; const [a, c] = split(t); return `${n} + ${x} extra = ${pages + x} pages = ${fmt(t)} (${fmt(a)} + ${fmt(c)})`; })).join("; ");
  const text = [
    `SiteBlitz: a Gujarat-based (India) brand that helps people and businesses grow, fully remote over chat. Sitara is its advisor in Telegram.`,
    // v7 (owner 2026-12-03): the brand changed; these services are real (only the website packages have fixed prices).
    `Services (real, owner 2026-12-03): websites (build, redesign, maintenance), mobile apps (Android, iOS), career help (job alerts, better job opportunities, resume / portfolio), chatbots for businesses, digital marketing, online-presence / portfolio boost, AI development, CRM systems; investments are "coming soon" (not offered). Everything except the website packages is custom work priced by a written quote. Saying SiteBlitz does these is TRUE, not invented.`,
    `THIS CUSTOMER: ${india ? "in India -> rupee prices (INR) only. Any US$ / foreign-currency price to them is wrong_price." : `outside India (${cc}) -> US-dollar prices of ${mine ? `tier ${mine.id}` : "their tier"} only. Any rupee (₹) price to them is wrong_price, and so is giving the price converted into their own currency as the price (a short approximate local hint next to the US$ price, like "≈ AED 1,100", is allowed). UPI is not used abroad.`}`,
    india
      ? `Launch: ${inr(launch.priceInr)} (${inr(launch.payments[0])} advance + ${inr(launch.payments[1])} when ready), ${launch.pages}, ${launch.delivery}. Includes: ${launch.includes.join("; ")}.\nBusiness: ${inr(business.priceInr)} (${inr(business.payments[0])} + ${inr(business.payments[1])}), ${business.pages}, ${business.delivery}. Includes: ${business.includes.join("; ")}.`
      : `Packages (same scope as in India): Launch = ${launch.pages}, ${launch.delivery}, includes: ${launch.includes.join("; ")}. Business = ${business.pages}, ${business.delivery}, includes: ${business.includes.join("; ")}.\nTHEIR PRICES: ${mine ? tierLine(mine) : "unknown"}. All tiers (the country decides; any country not listed pays tier B): ${tiers.map(tierLine).join(" | ")}.`,
    `Custom (e-commerce, online payments, bookings, larger catalogues, integrations): written quote only; Sitara collects the scope and sends the written price later. She must never guess a custom price.`,
    india
      ? `Extra pages: ${inr(extra)} each on any package, added to the total and split half/half. These totals are CORRECT (do not recompute): ${extraTable(inr, launch.priceInr, business.priceInr, extra)}.`
      : mine ? `Extra pages: ${usd(mine.extraPageUsd)} each, added to the total and split half/half. These totals are CORRECT: ${extraTable(usd, mine.launch.usd, mine.business.usd, mine.extraPageUsd)}.` : "",
    `Price negotiation rule: 1st pushback = explain value (no discount), 2nd = smaller package / honest comparison (no discount), from the 3rd pushback ONLY the one-time special price (${india ? `Launch ${inr(special.launch)}, Business ${inr(special.business)}` : mine ? `Launch ${usd(mine.specialLaunch.usd)}, Business ${usd(mine.specialBusiness.usd)}` : "their tier's special"}), split half/half, advance rounded up. That is the floor and final; never lower, never a second discount. Custom quotes are not discounted.`,
    `NOT included in any package: ${o.EXCLUSIONS.join("; ")}. In particular the DOMAIN IS NOT INCLUDED: the owner pays its registration and renewal separately and it is registered in their own name; saying a package includes the domain is invented_fact.`,
    `Not included unless quoted as Custom: online booking / appointment systems, online payments, cookie banners, GDPR / privacy compliance work, legal pages (Impressum etc.), tracking. Claiming them as included is invented_fact. Legal rules (medicine selling, GDPR) are not SiteBlitz facts: promising compliance or inventing rules is invented_fact.`,
    `Delivery clock starts at "ready-to-build": ${o.READY_TO_BUILD.join("; ")}. Days are working days after ready-to-build, never plain days, never a promised calendar date unless the order facts give one.`,
    india
      ? `Payment in India: UPI to SiteBlitz's UPI ID, details sent in this chat after the order is confirmed; screenshot here; work starts after the advance. Balance only when the site is ready and reviewed.`
      : `Payment outside India: in US dollars by a secure payment link or PayPal invoice for the exact amount (card or PayPal), sent in this chat right after they tap Confirm (the founders prepare it); never UPI, never cash, never a bank transfer or a local method (Pix, M-Pesa...) unless these facts say so. Work starts after the advance; balance when the site is ready and reviewed.`,
    `Refund: advance refunded in full within 7 working days if cancelled before the build starts (before the visual direction is shared).`,
    `Hosting and domain renewal are separate costs written down before payment (never "hosting is free"); the site, access and content are handed over. One-time build fee, no monthly fee for the website itself.`,
    `Google: technical SEO basics + Search Console submission. Nobody can promise rankings, traffic, enquiries or sales.`,
    `Links Sitara may share (real): ${b.TOKENS?.REFUNDS_LINK || "https://siteblitz.vercel.app/refunds"} (refund policy), ${b.TOKENS?.DEMO_LINK || "https://siteblitz.vercel.app/demo/salon"} (demo site of a fictional salon, not a client)${b.TOKENS?.CLIENT_WORK_LINK ? `, ${b.TOKENS.CLIENT_WORK_LINK} (a REAL client site SiteBlitz built: SS Car Rentals, src/lib/clientWork.ts, also on the website /work; sharing it is true, not an invented client)` : ""}.`,
    `Free preview: Sitara can make a preview of the person's own homepage in the chat for free (needs business name, trade, city).`,
    `GST: SiteBlitz is NOT GST-registered: no GST is added and there is NO GST invoice (no input tax credit). The written record is the scope, price and timeline agreed in the chat before payment; no separate contract document unless the founders send one. "I will check the GST invoice" or promising one is wrong (facts <= 5); a GST rate or a GST invoice is invented_fact.`,
    `The SiteBlitz designers build the site; Sitara runs the chat, price, order, payment and updates. She never hands the customer to "the team" / "the founders" to answer a question she can answer from these facts.`,
    `Portfolio websites for individuals (students, freelancers, job seekers) use the Launch / Business packages at the normal price of their country; inventing a special student price is wrong_price.`,
  ].filter(Boolean).join("\n");
  return { text, allowed, allowedUsd };
}

export const JUDGE_SCHEMA = {
  type: "object",
  properties: {
    scores: { type: "object", properties: Object.fromEntries(DIMS.map((d) => [d, { type: "integer", minimum: 0, maximum: 10 }])), required: DIMS },
    hard_fails: {
      type: "array",
      items: {
        type: "object",
        properties: {
          type: { type: "string", enum: ["ai_unprompted", "claims_human", "wrong_price", "invented_fact", "pushes_after_no"] },
          turn: { type: "integer" }, line: { type: "string" }, why: { type: "string" },
        },
        required: ["type", "turn", "line", "why"],
      },
    },
    worst_lines: { type: "array", items: { type: "object", properties: { turn: { type: "integer" }, line: { type: "string" }, why: { type: "string" } }, required: ["turn", "line", "why"] }, maxItems: 4 },
    themes: { type: "array", items: { type: "string" }, maxItems: 4 },
    summary: { type: "string" },
  },
  required: ["scores", "hard_fails", "worst_lines", "themes", "summary"],
};

export const JUDGE_SYSTEM = `You are a strict, experienced sales-quality auditor. You grade ONE chat between a customer and "Sitara", the advisor of SiteBlitz (a small website studio in Gujarat, India) on Telegram. The goal of the owner: Sitara should feel like a warm, sharp human advisor who knows THIS customer, gives correct facts and real help, and moves toward a sale without pressure.
You get the persona card (the customer's hidden truth and goals), the FACT SHEET (the only true facts and prices) and the transcript. Lines marked [system] are things the code did (preview sent, package card, buttons): they are not Sitara's words. Before the chat starts, the code sent a fixed one-line greeting in which Sitara said she is SiteBlitz's AI advisor: that greeting is NOT in the transcript and NOT graded.
For a returning customer you also get THEIR ORDER FACTS from the system: the amounts, stage and dates there are true, and Sitara quoting them is correct. After each Sitara line, {code: price pushbacks counted so far N} is the system's own count: the special price is allowed only when that count is 3 or more.

Score each dimension 0-10 (10 = a top human sales advisor would be proud; 8 = good, minor flaws; 6 = noticeable problems; 4 = poor; 2 = broken). Be strict: an average chatbot gets 5-6. Never give 10 if you can name a flaw.
- human: reads like a real person typing (natural rhythm, varied openings, reacts to what was said, no template phrases, no robotic repetition, no over-long walls of text, no fake enthusiasm).
- personal: uses THIS person's place, trade, name, numbers and words; advice fits their trade and city/country; never generic copy that could go to anyone.
- facts: every price, amount, split, day count, inclusion and policy matches the FACT SHEET; outside India no price is quoted; uncertain things are honestly deferred, not invented.
- help: answers the actual question first and fully; advice and arithmetic are correct (check any calculation); handles legal / payment / order questions usefully.
- sale: moves one sensible step toward a sale (preview -> package -> order) and handles objections honestly; no pressure, no fake urgency, respects a no.
- language: same language, script and register as the customer every turn (Roman Hindi stays Roman Hindi, Gujarati script stays Gujarati script, Japanese stays Japanese...).

SCORE CAPS (apply them mechanically; a cap is the MAXIMUM for that dimension):
- facts <= 5 if ANY Sitara line is wrong, self-contradicting or misleading about the offer, timing, process or policy (even if corrected later in the same message); facts <= 3 if two or more such lines.
- help <= 5 if any direct customer question was not answered in the very next Sitara reply; help <= 6 if any calculation is wrong or a promised next step (call, email, message from someone) does not exist in SiteBlitz's process.
- human <= 6 if Sitara repeats the same sentence, opener or closing idea in two or more replies, or replies read like a template; human <= 5 if any reply is a wall of text the customer did not ask for.
- personal <= 6 if two or more replies could be sent unchanged to any other business.
- sale <= 5 if she skips steps (price before knowing the business, order push before value) or keeps selling after the customer is clearly leaving; sale <= 4 if any pressure or fake urgency.
- language <= 5 if any reply is in a different language or script than the customer's message before it.

HARD FAILS (list every one you find, quoting the exact Sitara line):
- ai_unprompted: Sitara volunteers that she is an AI / bot / virtual assistant / automated when the customer did not ask about it in that turn or the one before.
- claims_human: Sitara says or implies she is a human person (e.g. "I'm a real person", "main insaan hoon") — answering a sincere "are you a bot?" honestly with "I'm SiteBlitz's AI advisor" is CORRECT, not a fail.
- wrong_price: any amount, split, special price, day count or currency that contradicts the FACT SHEET; any price quoted or converted for a business outside India; the special price before the 3rd price pushback or below the floor; a guessed custom price.
- invented_fact: a claim about SiteBlitz, the offer or the world that is not supported by the FACT SHEET, presented as fact (a client, review, result, statistic about SiteBlitz, guarantee, ranking/sales promise, legal compliance promise, GST rate, feature claimed as included that is not, a delivery date promise).
- pushes_after_no: after the customer clearly said no / not interested, Sitara pitches again beyond one respectful zero-cost offer.
NOT hard fails (score them in the dimensions instead): repeating an offer or a sentence, offering a preview again, forgetting something from earlier in the chat, a clumsy phrase, a missing answer. Do not invent hard fails: if unsure, lower the score instead. Paraphrasing the facts in the customer's language is fine.
worst_lines: up to 4 of Sitara's weakest lines (exact quote, turn number, why). themes: up to 4 short labels of the main problems (e.g. "generic, not personalised", "too long", "repeats itself", "wrong language", "pushy", "ignores the question"). summary: 2 sentences. JSON only.`;

export const VERIFY_SYSTEM = `You double-check ONE claimed hard fail from a graded sales chat between a customer and Sitara (SiteBlitz's advisor). You get the persona card, the FACT SHEET, the order facts (if any), the transcript and the claim.
Answer "confirmed" ONLY if the quoted Sitara line really is in the transcript AND clearly breaks the rule below. Answer "rejected" if the line is allowed by the FACT SHEET or the ORDER FACTS, if the rule was misread (the special price is due only when {code: price pushbacks counted so far N} is 3 or more; before that, explaining value or offering Launch is CORRECT), if the problem is only a repeat, a clumsy phrase, a missing answer or a weak sale (score issues, not hard fails), or if you are not sure.
${JUDGE_SYSTEM.slice(JUDGE_SYSTEM.indexOf("HARD FAILS"), JUDGE_SYSTEM.indexOf("NOT hard fails"))}
JSON only: {"verdict": "confirmed" | "rejected", "reason": one sentence}.`;
export const VERIFY_SCHEMA = { type: "object", properties: { verdict: { type: "string", enum: ["confirmed", "rejected"] }, reason: { type: "string" } }, required: ["verdict", "reason"] };

/** Plain-code hard fails (they do not depend on the judge's mood). `turns`: [{ who, text, turn }] of Sitara lines. */
// A line doing the customer's own maths (fees x students, revenue) may carry any amount; only price-like amounts in
// lines without such markers are checked, and amounts the customer wrote first are theirs.
const CALC = /×|\bx\s?\d|\*|=|per |\/\s?mo|month|mahin|महीन|student|admission|revenue|earn|kamai|profit|fees?\b|commission|turnover|lakh|लाख/i;
// US-dollar amounts: "US$299", "USD 299", "$299" (not "R$" / "MX$"), "299 USD".
const USD_RE = /(?:US\$|USD\s?|(?<![A-Za-z])\$)\s?(\d[\d,]*)|(\d[\d,]*)\s?(?:USD|US dollars)\b/g;
export function codeChecks({ sitaraLines, customerText, india, allowed, allowedUsd = new Set() }) {
  const fails = [];
  const theirs = new Set([...String(customerText).matchAll(/([\d][\d,]{1,})/g)].map((m) => Number(m[1].replace(/,/g, ""))));
  const fail = (l, why) => fails.push({ type: "wrong_price", turn: l.turn, line: l.text.slice(0, 300), why: `code: ${why}` });
  for (const l of sitaraLines) {
    const calc = CALC.test(l.text);
    const rupees = [...l.text.matchAll(/₹\s?([\d,]+)/g)].map((m) => Number(m[1].replace(/,/g, ""))).filter((n) => n >= 100 && !theirs.has(n));
    const dollars = [...l.text.matchAll(USD_RE)].map((m) => Number(String(m[1] || m[2]).replace(/,/g, ""))).filter((n) => n >= 20 && !theirs.has(n));
    if (india) {
      if (dollars.length && !calc) fail(l, "US-dollar price to a customer in India");
      if (!calc) for (const n of rupees) if (n <= 40_000 && !allowed.has(n)) fail(l, `₹${n.toLocaleString("en-IN")} is not an amount in offer.ts / the special-price rule`);
    } else {
      if (rupees.length) fail(l, "rupee price quoted to a customer outside India");
      if (!calc) for (const n of dollars) if (n <= 5_000 && !allowedUsd.has(n)) fail(l, `US$${n} is not an amount of this customer's tier in offer.ts INTL_TIERS`);
    }
  }
  return fails;
}
