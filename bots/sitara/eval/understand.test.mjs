// Friend v2 (2026-12-03): the context window, the chat state and the code answers, without a model.
// node --test bots/sitara/eval/understand.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
const { estTokens, fitHistory, chatState, check, lastResort, lookUpPoints, writesEnglish, tidyAddress, oneQuestion } = await import("../brain.mjs");

const u = (text, kind = "text") => ({ role: "user", text, kind });
const a = (text) => ({ role: "assistant", text });

test("estTokens: Indic text costs more tokens per character than Latin (measured on qwen3.8)", () => {
  const dv = "हमारी दुकान हर मंगलवार को बंद रहती है";
  const ro = "hamari dukaan har mangalvar ko band rehti hai";
  assert.ok(estTokens(dv) / dv.length > estTokens(ro) / ro.length);
});

test("fitHistory: a long chat keeps the newest messages whole and the first message as an excerpt", () => {
  const first = u("नमस्ते, मेरी वडोदरा में मिठाई की दुकान है। हमारी दुकान हर मंगलवार को बंद रहती है।");
  const filler = Array.from({ length: 22 }, (_, i) => (i % 2 ? a(`जवाब ${i}: ${"यह एक लंबा जवाब है जो जगह लेता है। ".repeat(6)}`) : u(`संदेश ${i}: ${"मेरी बात यह है कि ग्राहक कम आते हैं। ".repeat(6)}`)));
  const h = [first, ...filler];
  const fit = fitHistory(h, 900);
  assert.ok(fit.kept.length >= 4 && fit.kept.length < h.length, `kept ${fit.kept.length}`);
  assert.equal(fit.kept[fit.kept.length - 1], h[h.length - 1]);
  assert.match(fit.earlier, /मंगलवार/, "the first message survives as an excerpt");
  assert.ok(!/जवाब/.test(fit.earlier), "her own old lines are not excerpted");
});

test("fitHistory: a short chat is passed whole", () => {
  const h = [u("hi"), a("Hi! Kya kaam karte hain?"), u("boutique hai Navsari me")];
  const fit = fitHistory(h, 2000);
  assert.equal(fit.kept.length, 3);
  assert.equal(fit.earlier, "");
});

test("chatState: her last question frames a short answer; a sent preview is never offered again", () => {
  const s = chatState({ history: [u("parlour hai"), a("[sent the homepage preview (3 phone screens) for X]"), a("Preview upar aa gaya. Customers kahan se aate hain, Instagram se ya walk-in?")], previewSent: true, userText: "insta se zyada" });
  assert.match(s, /Your last message asked: "Customers kahan se aate hain, Instagram se ya walk-in\?"/);
  assert.match(s, /already ABOVE/);
});

test("chatState: offers counted, name used last time, wordless message keeps their language, investments", () => {
  const h = [u("hi"), a("Aapke liye ek free preview bana deti hoon, naam bataiye."), u("baad me"), a("Bilkul Riya ji. Free preview kabhi bhi bana dungi.")];
  const s = chatState({ history: h, card: { name: "Riya", lang_key: "hiR" }, userText: "👍", langText: "" });
  assert.match(s, /offered the free preview 2 times/);
  assert.match(s, /used their name \(Riya\)/);
  assert.match(s, /no words.*Roman Hindi/);
  assert.match(chatState({ userText: "kya aap investment me help karte ho?" }), /does NOT offer that yet/);
});

const ctx = (over = {}) => ({ userText: "👋", langText: "", userScript: "none", card: { lang_key: "hiR" }, tokens: {}, historyText: "", sitaraSaid: "", ...over });
test("check: a wordless message from a Hinglish chatter answered in English is an issue (live 13:12)", () => {
  const out = { bubbles: ["Hi Shivam! A portfolio site is a great way to stand out to recruiters."], intents: ["greeting"], actions: [], card: {} };
  assert.ok(check(out, ctx()).some((i) => /no words/.test(i)));
  const ok = { bubbles: ["Hello ji! Kaise ho aap, sab badhiya?"], intents: ["greeting"], actions: [], card: {} };
  assert.ok(!check(ok, ctx()).some((i) => /no words/.test(i)));
});

test("check: pretending to know their business is an issue (friend-cases 13:59)", () => {
  const out = { bubbles: ["Riddhi Tiffin ka naam suna hai, Vapi me achhi chalti hogi."], intents: [], actions: [], card: {} };
  assert.ok(check(out, ctx({ userText: "sochke batata hoon", langText: "sochke batata hoon", userScript: "latin" })).some((i) => /pretended to know/.test(i)));
});

test("check: a city nobody mentioned is an issue; one they said is fine (run 1: 'Mumbai me developer ...')", () => {
  const out = { bubbles: ["Hi Shivam! Mumbai me developer kaam kar rahe ho, sahi?"], intents: ["greeting"], actions: [], card: {} };
  assert.ok(check(out, ctx({ card: { lang_key: "hiR", business_type: "portfolio - developer" } })).some((i) => /place nobody mentioned \(mumbai\)/.test(i)));
  const said = { bubbles: ["Baroda me parlour, badhiya! Bridal season me kaafi kaam hota hoga."], intents: [], actions: [], card: {} };
  assert.ok(!check(said, ctx({ userText: "mera parlour Vadodara me hai", langText: "mera parlour Vadodara me hai", userScript: "latin" })).some((i) => /place nobody/.test(i)));
});

test("check: a wrong day count for Business and a domain that sounds included are issues (run 1 multi-ask)", () => {
  const out = { bubbles: ["Launch {LAUNCH_DAYS} working days me aur Business 2 dino me ready ho jaati hai, aur domain aapke hi naam pe register hota hai."], intents: ["timeline"], actions: [], card: {} };
  const issues = check(out, ctx({ userText: "kitne din me banegi, domain milega?", langText: "kitne din me banegi, domain milega?", userScript: "latin" }));
  assert.ok(issues.some((i) => /wrong day count for Business \(2\)/.test(i)), issues.join(" | "));
  assert.ok(issues.some((i) => /domain sounds included/.test(i)));
  const ok = { bubbles: ["Business {BUSINESS_DAYS} working days me ready, aur domain aapke naam pe register hota hai, uska saal ka kharcha alag hai."], intents: ["timeline"], actions: [], card: {} };
  assert.ok(!check(ok, ctx({ userText: "kitne din?", langText: "kitne din?", userScript: "latin" })).some((i) => /day count for|domain sounds/.test(i)));
});

test("look-up: 'Google pe search karke check karo' with a name on the card is searched BEFORE the reply (one model pass)", async () => {
  const { withLookUp } = await import("../research.mjs");
  const seen = [];
  const run = async (p) => { seen.push(p); return { out: { bubbles: ["ok"], actions: [] }, path: "primary" }; };
  const net = { resolve: async () => ["93.184.216.34"], get: async () => ({ status: 200, headers: { "content-type": "text/html" }, body: "" }) };
  await withLookUp({ userText: "mera naam Google pe search karke check kar lo", card: { business_name: "Shivam Bhadoriya", person_type: "individual" }, history: [] }, run, { net });
  assert.equal(seen.length, 1, "one model pass");
  assert.match(seen[0].event, /SEARCH/);
  seen.length = 0;
  await withLookUp({ userText: "mujhe sirf Google pe dikhna hai", card: { business_name: "Om Hardware" }, history: [] }, run, { net });
  assert.ok(!seen[0].event, "a wish to show on Google is not a search request");
});

const DIY = "अच्छा मुझे यह बताइए दैट मैं पोर्टफोलियो वेबसाइट बनाऊ या लाइक आप लोगों से बनवाऊ? बट पोर्टफोलियो वेबसाइट ऑलरेडी मेरे पास है";
test("writesEnglish: a Devanagari voice note is not English (live 13:24: the prompt said 'THEY WROTE IN ENGLISH')", () => {
  assert.equal(writesEnglish(DIY), false);
  assert.equal(writesEnglish("I want a simple website for my bakery"), true);
  assert.equal(writesEnglish("mujhe apni dukaan ke liye website chahiye"), false);
});

test("check: a Roman Hindi answer to a Devanagari voice note from a Roman Hindi typer is not 'answered English in Hinglish'", () => {
  const out = { bubbles: ["Site aapke paas hai to naya banane ki zaroorat nahi, bas usme WhatsApp button aur projects upar laao."], intents: [], actions: [], card: {} };
  const issues = check(out, ctx({ userText: DIY, langText: DIY, userScript: "latin" }));
  assert.ok(!issues.some((i) => /wrote in English/.test(i)), issues.join(" | "));
});

test("tidyAddress: a name question next to another question goes; alone it stays (eval 'kaise ho' + 👍 runs)", () => {
  const two = tidyAddress(["Preview dekh ke kaisa laga?", "Ek baat bataiye, aapka naam kya hai? Waise aap developer hain, sahi?"], {});
  assert.equal(two.droppedNameAsk, true);
  assert.doesNotMatch(two.bubbles.join(" "), /naam/);
  assert.match(two.bubbles.join(" "), /kaisa laga\?/);
  const asli = tidyAddress(["Aapka portfolio preview upar chat me hai, kya aapne use dekha? Waise aapka asli naam kya hai, main aapko kya bulaun?"], {});
  assert.equal(asli.bubbles[0], "Aapka portfolio preview upar chat me hai, kya aapne use dekha?");
  const alone = tidyAddress(["Badhiya! Waise aapka naam kya hai?"], {});
  assert.equal(alone.droppedNameAsk, false);
  assert.match(alone.bubbles[0], /naam/);
});

test("tidyAddress: the Telegram display name goes unless they wrote it or the card has it (eval multi-ask 'Shivam ji, Om Hardware')", () => {
  const r = tidyAddress(["Shivam ji, Om Hardware ke liye Launch ₹7,999 hai.", "Hi Shivam! Kaise ho?"], { tgName: "Shivam", ownWords: "hardware ki dukaan hai bharuch me, om hardware", card: { business_name: "Om Hardware" } });
  assert.deepEqual(r.bubbles, ["Om Hardware ke liye Launch ₹7,999 hai.", "Hi! Kaise ho?"]);
  const own = tidyAddress(["Shivam ji, aapki site achhi hai."], { tgName: "Shivam", ownWords: "main shivam hoon", card: {} });
  assert.equal(own.bubbles[0], "Shivam ji, aapki site achhi hai.");
  const onCard = tidyAddress(["Shivam ji, aapka portfolio taiyaar hai."], { tgName: "Shivam", ownWords: "", card: { business_name: "Shivam" } });
  assert.equal(onCard.bubbles[0], "Shivam ji, aapka portfolio taiyaar hai.");
});

test("moodAboutHer: overwhelmed or undecided is not 'confused by her' (friend-cases emotional / rambling-voice fell to code)", async () => {
  const { moodAboutHer } = await import("../brain.mjs");
  assert.equal(moodAboutHer("business band hone wala hai, ghar me sab pareshan hain, kuch samajh nahi aa raha"), false);
  assert.equal(moodAboutHer("mujhe samajh nahi aa raha ki website banau ya app"), false);
  assert.equal(moodAboutHer("aap kya bol rahe ho, samajh nahi aa raha"), true);
  assert.equal(moodAboutHer("kitni baar bolu, samajh nahi aa raha kya?"), true);
  assert.equal(moodAboutHer("kya matlab?"), true);
});

test("search: their site only when the result names them; the name typed before 'Google pe' is the query (eval: 'Shivam' opened another person's site)", async () => {
  const { namesThem, searchQueryFor } = await import("../research.mjs");
  assert.equal(namesThem({ url: "https://ehr.drmehtas.com/", title: "Dr Mehta's Hospitals" }, "Shivam"), false);
  assert.equal(namesThem({ url: "https://ehr.drmehtas.com/MEHTAHMS/", title: "Login : Shivam Medisoft Services" }, "Shivam"), false);
  assert.equal(namesThem({ url: "https://shivambhadoriya.com/", title: "Portfolio" }, "Shivam Bhadoriya"), true);
  assert.equal(namesThem({ url: "https://example.in/", title: "Om Hardware, Bharuch" }, "Om Hardware"), true);
  assert.equal(searchQueryFor("yakeen na ho to Shivam Bhadoriya Google pe search karke check kar sakte ho", { business_name: "Shivam" }), "Shivam Bhadoriya");
  assert.equal(searchQueryFor("mera naam Google pe search karke check kar lo", { business_name: "Shivam Bhadoriya", person_type: "individual" }), "Shivam Bhadoriya");
});

test("channelsAnswered: the answer to her 'kahan se aate hain' question is stored; channel words elsewhere are not", async () => {
  const { channelsAnswered } = await import("../brain.mjs");
  const h = [u("parlour hai"), a("[sent the homepage preview]"), a("Preview upar aa gaya. Waise aapke customers mostly kahan se aate hain, Instagram se ya walk-in?")];
  assert.deepEqual(channelsAnswered(h, "insta se zyada, kuch walk in"), ["Instagram", "walk-in"]);
  assert.deepEqual(channelsAnswered([a("Aapko Google pe dikhna hai?")], "haan google pe"), []);
});

test("checks: 'site khol rahi hoon, bas ek minute' is a promise + holding line (owner re-run passed every check)", async () => {
  const { HOLDING, hasPromise } = await import("../brain.mjs");
  const t = "Main abhi Google pe “Shivam Bhadoriya” search karke aapki site khol rahi hoon, bas ek minute.";
  assert.ok(hasPromise(t));
  assert.ok(HOLDING.some((re) => re.test(t)));
  assert.ok(!hasPromise("Aapki site khuli: title saaf hai, par WhatsApp button nahi hai."));
});

const EVENT = `LOOKED UP (fetched by the code just now): https://example.com/, HTTP 200, answered in 0.2 s, HTML 40 KB.
Title (what Google shows): "Shivam | Developer" (18 characters). Meta description: MISSING.
Contact: phone link none; phone in the text none; WhatsApp link NONE; email none; contact form none; action buttons "Hire me".`;
test("lookUpPoints: real gaps from a look-up, nothing without one", () => {
  assert.deepEqual(lookUpPoints(EVENT, "hiR").length, 2);
  assert.match(lookUpPoints(EVENT, "en")[0], /WhatsApp/);
  assert.deepEqual(lookUpPoints("LOOK-UP FAILED just now", "en"), []);
});

test("lastResort: a sad message gets empathy and no services list (friend-cases baseline 'emotional')", () => {
  const r = lastResort({ userText: "business band hone wala hai, ghar me sab pareshan hain, kuch samajh nahi aa raha", card: {}, history: [] });
  assert.equal(r.lastResortTopic, "sad");
  assert.doesNotMatch(r.out.bubbles.join(" "), /website|app|marketing|preview|₹/i);
});

test("lastResort: 'Google पे सर्च करके check' in a voice note is about his site, not a career pitch (live 13:24)", () => {
  const r = lastResort({ userText: "पोर्टफोलियो वेबसाइट ऑलरेडी मेरे पास है, आप चेक कर सकते है शिवम Google पे सर्च करके। क्या इम्प्रूवमेंट ला सकता हूं?", kind: "voice",
    card: { lang_key: "hiR", person_type: "individual" }, history: [u("Kese ho kya chal raha hai koi update")] });
  assert.equal(r.lastResortTopic, "link");
  assert.doesNotMatch(r.out.bubbles.join(" "), /job alerts|career/i);
  assert.doesNotMatch(r.out.bubbles.join(" "), /link mil gaya/i, "a name search is not a sent link");
  // Asking for the link after a name search is right, not "asked for the link they just sent".
  const ask = { bubbles: ["Search me aapki site nahi dikhi. Apni site ka link bhej dijiye?"], intents: [], actions: [], card: {} };
  assert.ok(!check(ask, ctx({ userText: "शिवम Google पे सर्च करके चेक करो", langText: "x", userScript: "latin" })).some((i) => /link they just sent/.test(i)));
});

test("lastResort: 'advance ka kya hua? aur website dekh ke batao' answers both (live 14:12)", () => {
  const r = lastResort({ userText: "Mera advance diya tha uska kya hua? Aur meri website shivambhadoriya.com dekh ke batao kya improve karu", card: { lang_key: "hiR" }, history: [u("Kese ho kya chal raha hai")], event: EVENT });
  const t = r.out.bubbles.join(" ");
  assert.match(t, /screenshot/);
  assert.match(t, /WhatsApp/);
  assert.equal(r.out.bubbles.length, 2);
});

test("oneQuestion: two questions -> only the last stays; a bubble that was only a question goes (live 13:16 'aap sunao? ... kaisa laga?')", () => {
  const r = oneQuestion(["Main bilkul theek hoon, aap sunao?", "Aapka portfolio preview upar aa gaya hai. Kaisa laga?"]);
  assert.equal(r.dropped, 1);
  // The answer before the comma stays as a statement; the question part goes.
  assert.deepEqual(r.bubbles, ["Main bilkul theek hoon.", "Aapka portfolio preview upar aa gaya hai. Kaisa laga?"]);
  const only = oneQuestion(["Aap kya kaam karte hain?", "Theek hai. Aur city kaunsi hai?"]);
  assert.deepEqual(only.bubbles, ["Theek hai. Aur city kaunsi hai?"]);
  // A lead-in that needs its question goes with it.
  assert.deepEqual(oneQuestion(["Agar site pehle se hai, to uska link bhejenge?", "Waise aap kis city me ho?"]).bubbles, ["Waise aap kis city me ho?"]);
  // Devanagari and three questions in one bubble.
  const dv = oneQuestion(["आप कैसे हैं? दुकान कहाँ है? मैं मदद करती हूँ। नाम क्या है?"]);
  assert.equal(dv.dropped, 2);
  assert.equal(dv.bubbles[0], "मैं मदद करती हूँ। नाम क्या है?");
});

test("oneQuestion: a '?' inside a link is not a question; one question is left alone", () => {
  const b = ["Yeh dekhiye: https://example.com/page?ref=chat&x=1 aur bataiye kaisa laga?"];
  assert.deepEqual(oneQuestion(b), { bubbles: b, dropped: 0 });
  const two = oneQuestion(["Kya yeh https://example.com/?a=1 aapka hai? Ya koi aur?"]);
  assert.equal(two.dropped, 1);
  assert.equal(two.bubbles[0], "Ya koi aur?");
  assert.deepEqual(oneQuestion(["Bilkul. Aapka shop kahan hai?"]).bubbles, ["Bilkul. Aapka shop kahan hai?"]);
  assert.deepEqual(oneQuestion(["No question here."]).bubbles, ["No question here."]);
});

// Fix 1 (Director 2026-12-03 evening): the Devanagari voice note "... शिवम बदोरिया Google पे सर्च करके ... क्या
// इम्प्रूवमेंट?" (understand-cases 17:15) got a Gemini promise "देखते हैं, अभी Google पर ... सर्च करके आपकी साइट देखते हैं"
// that no check caught, sent as "dekhate hain, abhee ... sarch karake aapakee saait".
test("toRomanHindi: Devanagari reads the way people type Roman Hindi (no 'abhee', 'saait', 'karake')", async () => {
  const { toRomanHindi } = await import("../brain.mjs");
  assert.equal(toRomanHindi("अगर आपके पास पहले से साइट है, तो आप खुद भी रख सकते हैं या हमारी मदद ले सकते हैं—दोनों ठीक हैं।"),
    "Agar aapke paas pehle se site hai, to aap khud bhi rakh sakte hain ya hamari madad le sakte hain—dono theek hain.");
  const t = toRomanHindi("आपके पोर्टफोलियो में प्रोजेक्ट्स के स्क्रीनशॉट डालिए, {LAUNCH_PRICE} में समझते हैं। मंगलवार को दुकान बंद रहती है।");
  assert.equal(t, "Aapke portfolio mein projects ke screenshot daaliye, {LAUNCH_PRICE} mein samajhte hain. Mangalwaar ko dukaan band rahti hai.");
  assert.doesNotMatch(toRomanHindi("अभी सर्च करके आपकी साइट"), /abhee|saait|sarch|karake|aapakee/);
  assert.equal(toRomanHindi("शिवम भदौरिया"), "Shivam bhadauriya");
});

test("hasPromise: her own search in Devanagari / Roman Hindi is a promise; advice about customers searching is not", async () => {
  const { hasPromise } = await import("../brain.mjs");
  assert.ok(hasPromise("देखते हैं, अभी Google पर 'Shivam Bhadoria' सर्च करके आपकी साइट देखते हैं।"));
  assert.ok(hasPromise("अभी गूगल पर आपका नाम सर्च करके देखती हूँ"));
  assert.ok(hasPromise("dekhate hain, abhee Google par 'Shivam Bhadoria' sarch karake aapakee saait dekhate hain."));
  assert.ok(hasPromise("Abhi Google pe search karke aapki site dekhte hain."));
  assert.ok(!hasPromise("Log pehle Google pe search karke reviews dekhte hain, isliye Google profile zaroori hai."));
  assert.ok(!hasPromise("लोग गूगल पर सर्च करके रिव्यू देखते हैं, इसलिए प्रोफाइल ज़रूरी है।"));
  assert.ok(!hasPromise("Recruiters aapki site pe pehle projects dekhte hain."));
});

test("promisesPreview: 'preview bana kar dikha deti hoon' is a preview promise (understand-cases 18:11, offered after it was sent)", async () => {
  const { promisesPreview, check } = await import("../brain.mjs");
  assert.ok(promisesPreview("Pehle aapka naam aur city bataiye, main free preview bana kar dikha deti hoon."));
  assert.ok(promisesPreview("aapka preview banakar bhejti hoon"));
  assert.ok(!promisesPreview("Aapka preview upar aa chuka hai, kaisa laga?"));
  const issues = check({ bubbles: ["Main free preview bana kar dikha deti hoon."], intents: ["other"], actions: [], card: {} },
    { userText: "khud banau ya aapse?", userScript: "latin", card: {}, india: true, historyText: "", tokens: {}, sitaraSaid: "", previewSent: true });
  assert.ok(issues.some((i) => /already sent/.test(i)), issues.join(" | "));
});

test("voiceScriptLine: a Devanagari voice note from someone who types Roman Hindi asks for Latin letters", async () => {
  const { voiceScriptLine } = await import("../brain.mjs");
  assert.match(voiceScriptLine("voice", "अच्छा मुझे यह बताइए", "latin"), /TRANSCRIBED IN DEVANAGARI SCRIPT, BUT THEY TYPE IN LATIN LETTERS/);
  assert.equal(voiceScriptLine("voice", "अच्छा मुझे यह बताइए", "devanagari"), "");
  assert.equal(voiceScriptLine("text", "achha mujhe batao", "latin"), "");
});

test("search: a name spoken in a Devanagari voice note before 'Google पे' is the query, in Latin letters; it matches the real domain", async () => {
  const { searchQueryFor, namesThem } = await import("../research.mjs");
  const voice = "बट पोर्टफोलियो वेबसाइट ऑलरेडी मेरे पास है अगर आपको यकीन ना हो तो आप चेक कर सकते है शिवम बदोरिया Google पे सर्च करके आप चेक कर सकते है।";
  assert.equal(searchQueryFor(voice, { business_name: "Shivam" }), "Shivam Badoriya");
  assert.equal(searchQueryFor("मेरा नाम गूगल पे सर्च करो", { business_name: "Om Hardware" }), "Om Hardware");
  assert.equal(namesThem({ url: "https://shivambhadoriya.com/", title: "Portfolio" }, "Shivam Badoriya"), true);
  assert.equal(namesThem({ url: "https://example.com/", title: "Shivam Bhadoriya | Developer" }, "Shivam Badoriya"), true);
  assert.equal(namesThem({ url: "https://shivammedisoft.com/", title: "Login" }, "Shivam Badoriya"), false);
  // A one-word name never matches by sound.
  assert.equal(namesThem({ url: "https://shivamm.com/", title: "Home" }, "Shivaam"), false);
});
