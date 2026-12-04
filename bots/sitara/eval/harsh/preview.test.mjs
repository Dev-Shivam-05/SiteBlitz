// Harsh review 2026-12-05, preview side: colour wishes really change the page, and the v3 film states only offer facts.
// Run: node --test bots/sitara/eval/harsh/preview.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { colourWish, previewPageHtml, previewPlan, chooseDensity, marketFor } from "../../preview-page.mjs";
import { previewFilmHtml, filmOffer } from "../../cards.mjs";
import { SAMPLES } from "../../preview-lab.mjs";
import { PACKAGES } from "../../../../src/lib/offer.ts";

const food = SAMPLES.find((s) => s.id === "h-navsari-food");
const visible = (html) => html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, " ");
const accentOf = (card) => previewPlan(card, food.copy).accent;

test("the friend's colour complaints each give a different palette than the one he saw", () => {
  const base = accentOf({ ...food.card, preview_notes: "" });
  for (const said of ["I don't liked the colour", "Mujhe ye color pasand nahi aa raha hai", "ye colour combination kitna ghatiya hai", "colour change karo", "રંગ ગમ્યો નથી"]) {
    const w = colourWish({ preview_notes: said }, base);
    assert.ok(w, `no wish read from "${said}"`);
    assert.notEqual(w.palette.accent, base, `"${said}" kept the same accent`);
  }
});

test("a second 'colour pasand nahi' moves away from the palette shown last", () => {
  const first = colourWish({ preview_notes: "colour pasand nahi" }, "#c2410c");
  const second = colourWish({ preview_notes: "colour pasand nahi", _last_palette: { name: first.name, accent: first.palette.accent } }, first.palette.accent);
  assert.notEqual(second.name, first.name);
});

test("'Another colour' taps walk through new palettes (no repeat in 4 taps), even after a named wish", () => {
  let last = null;
  const names = [];
  for (let i = 0; i < 4; i++) {
    const w = colourWish({ preview_notes: i === 0 ? "green karo" : "", _rotate: true, _last_palette: last }, last?.accent || "#c2410c");
    assert.ok(w, `tap ${i + 1} gave no palette`);
    names.push(w.name);
    last = { name: w.name, accent: w.palette.accent, dark: !!w.palette.dark, seen: [...(last?.seen || []), last?.name].filter(Boolean) };
  }
  assert.equal(new Set(names).size, 4, names.join(", "));
});

test("a named colour wins; a negated colour is avoided; dark / black-and-gold give a dark page", () => {
  assert.equal(colourWish({ preview_notes: "ye pasand nahi, green karo" }).name, "green");
  assert.equal(colourWish({ preview_notes: "laal rang chahiye" }).name, "red");
  assert.notEqual(colourWish({ preview_notes: "orange nahi chahiye" }, "#166534")?.name, "orange");
  assert.equal(colourWish({ preview_notes: "black and gold theme" }).palette.dark, true);
  assert.equal(colourWish({ preview_notes: "dark theme" }).palette.dark, true);
  assert.equal(colourWish({ preview_notes: "Sahi naam 'Iron Den'" }), null);
  assert.equal(colourWish({}), null);
});

test("the rendered page carries the wished accent (both engines)", () => {
  for (const engine of ["v2", "v1"]) {
    const html = previewPageHtml({ ...food.card, preview_notes: "green karo" }, food.copy, { engine });
    assert.ok(html.toLowerCase().includes("#166534"), `${engine}: green accent missing`);
  }
});

test("'Mimalist and modern' (his typo) asks for the minimal page", () => {
  assert.equal(chooseDensity({ ...food.card, preview_notes: "Mimalist and modern" }, marketFor(food.card)).density, "minimal");
});

test("the film shows their name, the real Launch price and delivery term, and no promise beyond the offer", () => {
  const offer = filmOffer(food.card);
  assert.equal(offer.price, "₹7,999");
  assert.equal(offer.days, PACKAGES[0].delivery.match(/\d+/)[0]);
  const html = previewFilmHtml(food.card, food.copy, "hiR", offer);
  const text = visible(html);
  assert.match(text, /Rasoi Hub/);
  assert.match(text, /₹7,999/);
  assert.match(text, new RegExp(`${offer.days} working days`));
  assert.doesNotMatch(text, /kal tak|tomorrow|guarantee|rank|top pe|number 1/i);
  assert.match(text, /sample/i);
});

test("the film speaks the chat language: Gujarati, Devanagari Hindi, English", () => {
  assert.match(visible(previewFilmHtml(food.card, food.copy, "gu", filmOffer(food.card))), /તમારી વેબસાઇટ/);
  assert.match(visible(previewFilmHtml(food.card, { ...food.copy, lang: "hi" }, "hi", filmOffer(food.card))), /आपकी वेबसाइट/);
  assert.match(visible(previewFilmHtml({ ...food.card, lang_key: "en" }, food.copy, "en", filmOffer(food.card))), /This could be your website/);
});

test("abroad the film shows the international price, never rupees", () => {
  const card = { business_name: "Menya Kaze", business_type: "ramen restaurant", city: "Osaka", country: "Japan" };
  const offer = filmOffer(card);
  assert.match(offer.price, /^US\$/);
  assert.doesNotMatch(visible(previewFilmHtml(card, { family: "food", lang: "ja" }, "en", offer)), /₹/);
});
