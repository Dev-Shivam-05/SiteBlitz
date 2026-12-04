// Human feel (2026-12-04): buttons only at decision points, *bold* to Telegram HTML, the humanize() tidy.
// node --test bots/sitara/eval/style.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { buttonPlan, packagesCardOk, toTelegramHtml, plainText, humanize, isSmallTalk, isClosing, isSad, isHappyNews, wantsNextStep, staleKeyboards, keepKeyboard, hasInlineButtons, asksForTum, isAngry, isPricePushback, isAiQuestion } from "../style.mjs";
import { feminize, NAME_FIX_RE } from "../brain.mjs";

test("a wrong name in the preview is a fix to remake (round 3, angry-spelling)", () => {
  assert.ok(NAME_FIX_RE.test("3 baar bola naam Iron Den hai aur preview me spelling galat hai 😡"));
  assert.ok(NAME_FIX_RE.test("naam galat likha hai") && NAME_FIX_RE.test("wrong name on it"));
  assert.ok(!NAME_FIX_RE.test("naam Iron Den hai") && !NAME_FIX_RE.test("price galat lag raha hai"));
});

const AFTER_PREVIEW = { orderState: null, wantsOrder: false, willPreview: false, ready: true, previewSent: true, showPackages: false };

test("no order button under small talk, thanks, bye, sad or happy news after the preview (live chat 2026-12-03)", () => {
  for (const userText of ["Kese ho ?", "Khana ho gaya ?m", "thank you so much, bahut help hui 🙏", "chalo baad me baat karte hai, bye", "👀🙏", "Haa", "ok",
    "aaj ek bhi customer nahi aaya... bahut down feel ho raha hai", "aaj pehla online order aaya!!! 🥳🥳"]) {
    assert.equal(buttonPlan({ ...AFTER_PREVIEW, userText, intents: ["small_talk"] }), null, userText);
  }
});

test("the order button comes back when they want the next step", () => {
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, userText: "preview mast hai!! ab aage kya karna hai?", intents: ["other"] }), "order");
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, userText: "chalo order karte hain", intents: [] }), "order");
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, userText: "how do I pay?", intents: ["payment"] }), "order");
  // The package card or the preview carry their own buttons: no second keyboard.
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, showPackages: true, userText: "ab aage kya karna hai?" }), null);
  // Round 3: liking it is not ordering, whatever intent the model reads into it.
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, userText: "website mast bani hai 😍", intents: ["order"] }), null);
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, userText: "Kesi lagi rate karo usse..", intents: ["advice_request"] }), null);
});

test("package buttons for a clear go-ahead, never for a bare 'ok'", () => {
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, wantsOrder: true, userText: "Business wala le lete hain, kaise shuru karein?" }), "packages");
  assert.equal(buttonPlan({ ...AFTER_PREVIEW, wantsOrder: true, userText: "ok" }), null);
});

test("status button after an order only when they ask about it", () => {
  const o = { orderState: "confirmed", ready: true, previewSent: true };
  assert.equal(buttonPlan({ ...o, userText: "website kab tak ready hogi?", intents: ["status_question"] }), "status");
  assert.equal(buttonPlan({ ...o, userText: "thank you 🙏", intents: ["small_talk"] }), null);
  assert.equal(buttonPlan({ ...o, userText: "kaise ho?", intents: ["small_talk"] }), null);
  assert.equal(buttonPlan({ orderState: "quote", userText: "status?" }), null);
});

test("the package card only on a price / scope ask or a special price", () => {
  assert.equal(packagesCardOk({ userText: "website ka price kya hai?", intents: ["price"] }), true);
  assert.equal(packagesCardOk({ userText: "bhai sasta wala batao 😅", intents: [] }), true);
  assert.equal(packagesCardOk({ userText: "price jyada hai yaar", intents: ["price_pushback"] }), false);
  assert.equal(packagesCardOk({ userText: "abhi bhi jyada hai", intents: ["price_pushback"], actions: ["give_special_price"] }), true);
  assert.equal(packagesCardOk({ userText: "thanks", intents: ["price"] }), false);
});

test("message kinds", () => {
  assert.ok(isSmallTalk("👋") && isSmallTalk("ok") && isSmallTalk("Haa") && isSmallTalk("chalo baad me baat karte hai"));
  assert.ok(!isSmallTalk("website ka price kya hai?") && !isSmallTalk("ok, Business wala order karna hai"));
  assert.ok(isClosing("Jii toh baad me baat karege by") && isClosing("thanks 🙏") && !isClosing("thanks, price kya hai?"));
  assert.ok(isSad("business band hone wala hai") && isSad("aaj ek bhi customer nahi aaya") && !isSad("mera salon hai"));
  assert.ok(isHappyNews("aaj pehla online order aaya!!! 🥳") && !isHappyNews("order kaise karu?"));
  assert.ok(wantsNextStep("ab aage kya karna hai?") && !wantsNextStep("aaj pehla order aaya!"));
});

test("*bold* -> Telegram HTML, maths and stray asterisks stay text, HTML is escaped", () => {
  assert.deepEqual(toTelegramHtml("Bas *aadha abhi, aadha baad me* <ok> & done"), { html: "Bas <b>aadha abhi, aadha baad me</b> &lt;ok&gt; &amp; done", bold: 1 });
  assert.deepEqual(toTelegramHtml("**Launch** wala"), { html: "<b>Launch</b> wala", bold: 1 });
  assert.deepEqual(toTelegramHtml("2 * 3 * 4 = 24"), { html: "2 * 3 * 4 = 24", bold: 0 });
  assert.equal(plainText("Bas *ek baat* yaad rakhna"), "Bas ek baat yaad rakhna");
});

test("humanize: relationship words they never used go, the ones they used stay", () => {
  assert.deepEqual(humanize(["Kavya bhabhi, aapki madad ho saki toh bahut khushi hui."], { userText: "thank you so much" }).bubbles, ["Kavya, aapki madad ho saki toh bahut khushi hui. 🙏"]);
  assert.deepEqual(humanize(["Haan bhai, Launch sabse simple hai."], { userText: "bhai sasta wala batao" }).bubbles, ["Haan bhai, Launch sabse simple hai."]);
  assert.deepEqual(humanize(["Arre yaar, aise din bhaari lagte hain."], { userText: "aaj customer nahi aaya" }).bubbles, ["Arre yaar, aise din bhaari lagte hain. 🫂"]);
});

test("humanize: check-in tails and questions after thanks / bye go, never the whole reply", () => {
  // Live 2026-12-04 ("Kese ho ?"): the whole tacked-on sentence goes.
  assert.deepEqual(humanize(["Main theek hoon.", "Waise aapki website ke suggestions dena tha, kya abhi baat karein?"], { userText: "Kese ho ?" }).bubbles, ["Main theek hoon. 😊"]);
  const r = humanize(["Main theek hoon.", "Kya abhi baat karein?"], { userText: "Kese ho ?" });
  assert.deepEqual(r.bubbles, ["Main theek hoon. 😊"]);
  assert.deepEqual(humanize(["Hey! 👋", "How can I help you today?"], { userText: "👋" }).bubbles, ["Hey! 👋"]);
  assert.deepEqual(humanize(["Arey, khushi hui 😊", "Preview kaisa laga?"], { userText: "thank you so much, bahut help hui 🙏" }).bubbles, ["Arey, khushi hui 😊"]);
  // A reply that is only the question keeps it (nothing else to send).
  assert.deepEqual(humanize(["Kya abhi baat karein?"], { userText: "hi" }).bubbles, ["Kya abhi baat karein? 👋"]);
  // A real question after "kaise ho" stays.
  assert.deepEqual(humanize(["Badhiya! Aap sunao, aaj kaisa chal raha hai?"], { userText: "kaise ho?" }).bubbles, ["Badhiya! 😊 Aap sunao, aaj kaisa chal raha hai?"]);
});

test("humanize: closings get one short bubble, a sent preview is never 'being made' (debate round 2, R2 / R8)", () => {
  assert.deepEqual(humanize(["Bilkul, aaram se. Jab man kare bas yahan message kar dena.", "Main yahin hoon. Apna kaam karte rahiye!"], { userText: "Jii toh baad me baat karege by" }).bubbles, ["Bilkul, aaram se. 👋"]);
  assert.deepEqual(humanize(["Haan, bilkul. Jab man kare message kar dena. 😊"], { userText: "👀🙏" }).bubbles, ["Haan, bilkul. 😊"]);
  assert.deepEqual(humanize(["Main bilkul theek hoon. Abhi aapka portfolio preview taiyaar ho raha hai.", "Preview dekha?"], { userText: "Kese ho kya chal raha hai koi update", previewSent: true }).bubbles, ["Main bilkul theek hoon. 😊", "Preview dekha?"]);
  // Before the preview went out, the same words are true and stay.
  assert.deepEqual(humanize(["Aapka preview taiyaar ho raha hai."], { userText: "koi update?", previewSent: false }).bubbles, ["Aapka preview taiyaar ho raha hai. 😊"]);
});

test("humanize: the one question goes to the end", () => {
  assert.deepEqual(humanize(["Samajh sakti hoon, paisa soch ke hi lagta hai. Waise, budget se bahar hai ya kaam ke hisaab se zyada lag raha hai?", "Boutique ke liye ye ek baar ka kharcha hai."], { userText: "price jyada hai" }).bubbles,
    ["Samajh sakti hoon, paisa soch ke hi lagta hai.", "Boutique ke liye ye ek baar ka kharcha hai. Waise, budget se bahar hai ya kaam ke hisaab se zyada lag raha hai?"]);
  // A bubble that is only the question is not emptied into nothing: it moves whole.
  assert.deepEqual(humanize(["Aap kahan se ho?", "Main Surat ke ek salon ke liye kaam kar rahi thi."], { userText: "hello ji, website chahiye" }).bubbles, ["Aap kahan se ho? 😊", "Main Surat ke ek salon ke liye kaam kar rahi thi."]);
});

test("humanize: emojis fit the mood", () => {
  assert.deepEqual(humanize(["Arre yaar 😂 aise din bhaari lagte hain 😔"], { userText: "aaj ek bhi customer nahi aaya, down feel ho raha hai" }).bubbles, ["Arre yaar aise din bhaari lagte hain 😔"]);
  assert.deepEqual(humanize(["Waah 🎉🥳🔥🙌 pehla order!"], { userText: "aaj pehla online order aaya!!!" }).bubbles, ["Waah 🎉🥳 pehla order!"]);
  assert.deepEqual(humanize(["Launch 🚀 sahi rahega 😊 ✅ 👍"], { userText: "kaunsa lu? 🤔🤔" }).bubbles, ["Launch sahi rahega 😊 👍"]);
});

test("humanize round 2: emojis mirror theirs, none on money or anger; price pushbacks stay short; no sales question under chit-chat", () => {
  // Round 3 (owner): a warm reply keeps one relevant emoji even when they sent none, and gets one if it had none.
  assert.deepEqual(humanize(["Badhiya, sab theek hai 😊", "Aap sunao?"], { userText: "kaise ho? kya chal raha hai aaj" }).bubbles, ["Badhiya, sab theek hai 😊", "Aap sunao?"]);
  assert.deepEqual(humanize(["Waah, pehla order!"], { userText: "aaj pehla order aaya!!" }).bubbles, ["Waah, pehla order! 🎉"]);
  assert.deepEqual(humanize(["Aise din bhaari lagte hain."], { userText: "aaj ek bhi customer nahi aaya" }).bubbles, ["Aise din bhaari lagte hain. 🫂"]);
  assert.deepEqual(humanize(["Launch sabse simple hai."], { userText: "sabse sasta kaunsa hai?" }).bubbles, ["Launch sabse simple hai."]);
  // One from them: at most one back.
  assert.deepEqual(humanize(["Haha 😄 haan, main Sitara hoon 😊"], { userText: "tum bot ho kya 😂" }).bubbles, ["Haha 😄 haan, main Sitara hoon"]);
  // Money and anger: none, even when they used one.
  assert.deepEqual(humanize(["Haha 😄 sabse simple Launch hai."], { userText: "bhai sasta wala batao 😅" }).bubbles, ["Haha sabse simple Launch hai."]);
  assert.deepEqual(humanize(["Sorry, galti meri hai 🙏"], { userText: "3 baar bola naam galat hai 😡" }).bubbles, ["Sorry, galti meri hai"]);
  // Sad and good news keep theirs without an emoji from them.
  assert.deepEqual(humanize(["Waah 🎉 pehla order!"], { userText: "aaj pehla order aaya!!" }).bubbles, ["Waah 🎉 pehla order!"]);
  // Pushback: the feature list goes, two bubbles stay.
  const r = humanize(["Samajh sakti hoon.", "Launch ek baar ka kharcha hai. Logo, colours, WhatsApp buttons, mobile view, ek round changes sab hai.", "Budget se bahar hai, ya kaam ke hisaab se zyada?"], { userText: "price jyada hai yaar" });
  assert.deepEqual(r.bubbles, ["Samajh sakti hoon.", "Budget se bahar hai, ya kaam ke hisaab se zyada?"]);
  // Chit-chat mid-chat: "Preview kaisa laga?" goes, the rest stays; the first message of a chat is left alone.
  const hist = [{ role: "user", text: "gym ki website chahiye" }, { role: "assistant", text: "Preview bhej diya." }];
  assert.deepEqual(humanize(["Haha bheed matlab gym chal pada 😄", "Preview kaisa laga?"], { userText: "kya haal boss 😎 gym me bheed thi 😂", history: hist }).bubbles, ["Haha bheed matlab gym chal pada 😄"]);
  assert.deepEqual(humanize(["Iron Den ka preview bana rahi hoon."], { userText: "Iron Den", history: hist }).bubbles, ["Iron Den ka preview bana rahi hoon. 😊"]);
  assert.ok(asksForTum("arre yaar aap aap mat karo, tum bolo") && asksForTum("tum bolo na") && !asksForTum("tum kaise ho"));
  assert.ok(isAngry("time waste ho raha hai 😡") && !isAngry("thak gayi hoon"));
  assert.ok(isPricePushback("price jyada hai yaar") && isPricePushback("too expensive") && !isPricePushback("price kya hai?"));
  // "ok" gets no pitch (AFTER run 07-01: "Badhiya! Ab aage badhne ke liye, aap packages dekh sakte hain. ...").
  assert.deepEqual(humanize(["Badhiya! Ab aage badhne ke liye, aap packages dekh sakte hain. Isme saari zaroori cheezein hain."], { userText: "ok", history: hist }).bubbles, ["Badhiya! 😊"]);
  // A soft next step about the preview stays after "👍" (understand-cases thumbs-up-language wants one easy next step).
  assert.deepEqual(humanize(["Achha laga sunke 😊 Kuch badalna ho to bata dena."], { userText: "👍", history: hist }).bubbles, ["Achha laga sunke 😊 Kuch badalna ho to bata dena."]);
  const asked = [...hist, { role: "assistant", text: "Preview kaisa laga? Kuch badalna ho to bataiye." }];
  assert.ok(humanize(["Achha laga 😊", "Koi rang ya photo badalna hai?"], { userText: "👍", history: asked }).bubbles.join(" ").includes("badalna hai?"), "soft next step kept");
  assert.deepEqual(humanize(["Haha bheed hai matlab gym chal pada 😄", "Kuch badalna ho to bata dena."], { userText: "kya haal boss 😎 gym me bheed thi", history: hist }).bubbles, ["Haha bheed hai matlab gym chal pada 😄"]);
  assert.deepEqual(humanize(["Haha bheed achhi baat hai 😄", "Kuch badalna chahiye ya theek hai?"], { userText: "kya haal boss 😎 gym me bheed thi", history: hist }).bubbles, ["Haha bheed achhi baat hai 😄"]);
  // Price question: the bubble with the prices stays (AFTER 08-53 kept the intro and the last line, not the prices).
  assert.deepEqual(humanize(["Hardware shop ke liye website kaam aati hai.", "Launch ₹1 (1 page), Business ₹2 (3 pages).", "Pehle free preview dekh lijiye."], { userText: "website ka price kya hai?" }).bubbles, ["Launch ₹1 (1 page), Business ₹2 (3 pages).", "Pehle free preview dekh lijiye."]);
  assert.deepEqual(humanize(["Achha laga sunke!", "Koi rang ya photo badalni ho to bata dena."], { userText: "👍", history: asked }).bubbles, ["Achha laga sunke! Koi rang ya photo badalni ho to bata dena. 😊"]);
  assert.ok(!humanize(["Achha laga 😊", "Package dekhna hai?"], { userText: "ok", history: asked }).bubbles.join(" ").includes("Package"), "a pitch question goes");
  assert.deepEqual(humanize(["Khushi hui 😊", "Kuch aur?"], { userText: "thanks 🙏", history: asked }).bubbles, ["Khushi hui 😊"]);
  // Round 3: the AI answer keeps its warm playful follow-up (the bare line scored 4/10 as company-like).
  assert.deepEqual(humanize(["Haha 😄 haan, main Sitara hoon, SiteBlitz ki AI.", "Waise aap kya karte ho?"], { userText: "itna fast reply? tum bot ho kya 😂" }).bubbles, ["Haha 😄 haan, main Sitara hoon, SiteBlitz ki AI.", "Waise aap kya karte ho?"]);
  // Bold lifts good news even in a short reply.
  assert.deepEqual(humanize(["Areyyy waah! 🎉 *Pehla online order!*"], { userText: "aaj pehla online order aaya!!" }).bubbles, ["Areyyy waah! 🎉 *Pehla online order!*"]);
  // A sent preview never "arrives in a minute" (AFTER-2 ok-after-question); a price question keeps 2 bubbles.
  assert.deepEqual(humanize(["Theek hai.", "Preview bhej diya hai, ek minute me aata hai"], { userText: "ok", previewSent: true }).bubbles, ["Theek hai. 😊"]);
  assert.deepEqual(humanize(["Launch ₹1 (1 page), Business ₹2 (3 pages).", "Bharuch me log online dhundhte hain.", "Free preview bhi bana rahi hoon."], { userText: "website ka price kya hai?" }).bubbles, ["Launch ₹1 (1 page), Business ₹2 (3 pages).", "Free preview bhi bana rahi hoon."]);
  assert.ok(isAiQuestion("are you a bot?") && isAiQuestion("tum bot ho kya 😂") && !isAiQuestion("chatbot bhi banate ho"));
});

test("humanize: one bold span, none in short or casual replies", () => {
  const long = "Dekhiye, kaam ka simple rule hai: *aadha abhi, aadha site dekhne ke baad* aur **advance refundable** hai build se pehle.";
  assert.equal(humanize([long], { userText: "payment kaise hoga?" }).bubbles[0], "Dekhiye, kaam ka simple rule hai: *aadha abhi, aadha site dekhne ke baad* aur advance refundable hai build se pehle.");
  assert.equal(humanize(["*Badhiya* aap sunao 😊"], { userText: "kaise ho 😊" }).bubbles[0], "Badhiya aap sunao 😊");
});

test("stale keyboards: a newer turn clears the older buttons, the same turn keeps them together (owner 2026-12-04)", () => {
  let s = null;
  assert.deepEqual(staleKeyboards(s, "t1").clear, []);
  s = keepKeyboard(staleKeyboards(s, "t1").state, "t1", 10); // preview video with buttons
  s = keepKeyboard(staleKeyboards(s, "t1").state, "t1", 11); // package card, same turn
  assert.deepEqual(staleKeyboards(s, "t1").clear, [], "same turn: nothing cleared");
  const next = staleKeyboards(s, "t2");
  assert.deepEqual(next.clear, [10, 11]);
  assert.deepEqual(next.state, { turn: "t2", mids: [] });
  assert.deepEqual(staleKeyboards(next.state, "t3").clear, [], "nothing left to clear");
  assert.ok(hasInlineButtons({ inline_keyboard: [[{ text: "x", callback_data: "y" }]] }));
  assert.ok(!hasInlineButtons({ inline_keyboard: [] }) && !hasInlineButtons({ remove_keyboard: true }) && !hasInlineButtons(undefined));
});

test("button labels carry at most one emoji (owner 2026-12-04)", async () => {
  const src = (await import("node:fs")).readFileSync(new URL("../sitara.mjs", import.meta.url), "utf8");
  const labels = [...src.matchAll(/text:\s*(?:keyOf\(person\) === "en" \? )?"([^"]{1,60})"\s*(?::\s*"([^"]{1,60})")?\s*,\s*callback_data/g)].flatMap((m) => [m[1], m[2]]).filter(Boolean);
  const btn = src.match(/const BTN = \{[\s\S]*?\n\};/);
  if (btn) for (const m of btn[0].matchAll(/"([^"\n]{1,60})"/g)) labels.push(m[1]);
  assert.ok(labels.length > 5, `found ${labels.length} labels`);
  for (const l of labels) assert.ok((l.match(/\p{Extended_Pictographic}/gu) || []).length <= 1, l);
});

test("feminize: a first-person masculine habitual without 'hoon'", () => {
  assert.equal(feminize("Main toh yahin chat pe hoon, khana toh nahi khata."), "Main toh yahin chat pe hoon, khana toh nahi khati.");
  assert.equal(feminize("Main samajh gaya."), "Main samajh gayi.");
  // Someone else's verb is left alone.
  assert.equal(feminize("Customer website pe aata hai."), "Customer website pe aata hai.");
  assert.equal(feminize("Wo website main dekhta hai."), "Wo website main dekhta hai.");
});
