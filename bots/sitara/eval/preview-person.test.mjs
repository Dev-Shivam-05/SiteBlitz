// The preview follows the PERSON (owner 2026-12-03): chat language -> whole page in that script, card.style, audience.
// Run: node --test bots/sitara/eval/preview-person.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { pageLanguage, previewPageHtml, previewPlan, chooseDensity, isPortfolio, placeIn } from "../preview-page.mjs";
import { previewStageHtml } from "../cards.mjs";
import { SAMPLES } from "../preview-lab.mjs";

const sample = (id) => SAMPLES.find((s) => s.id === id);
const visible = (html) => html.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<svg[\s\S]*?<\/svg>/g, "").replace(/<[^>]+>/g, " ");

test("an Indian Hindi / Roman Hindi / Gujarati chat gets the whole page in that script", () => {
  assert.equal(pageLanguage({ city: "Delhi", country: "India", lang_key: "hiR" }).code, "hi");
  assert.equal(pageLanguage({ city: "Delhi", country: "India", lang_key: "hi" }).code, "hi");
  assert.equal(pageLanguage({ city: "Surat", country: "India", lang_key: "gu" }).code, "gu");
  const en = pageLanguage({ city: "Pune", country: "India", lang_key: "en" });
  assert.equal(en.code, "en");
  assert.equal(pageLanguage({ city: "Leipzig", country: "Germany", lang_key: "en" }).code, "de", "other markets unchanged");
});

test("Hindi page: no English UI words, Devanagari fonts embedded, lang=hi", () => {
  const s = sample("p-min-hi");
  const html = previewPageHtml(s.card, s.copy);
  assert.match(html, /<html lang="hi"/);
  assert.match(html, /unicode-range:U\+0900-097F/);
  const text = visible(html);
  for (const w of ["Preview for", "designed by", "Services", "Opening hours", "Sample prices", "Find us", "Call", "Directions", "About us"]) {
    assert.ok(!text.includes(w), `English UI word on the Hindi page: ${w}`);
  }
  assert.match(text, /के लिए प्रीव्यू/);
  assert.match(text, /लाजपत नगर, दिल्ली/, "place names in Devanagari");
  assert.ok(!/Lajpat|Delhi/.test(text), "no Latin place names on the Hindi page");
});

test("video stage is in the page's script even for a Roman-Hindi chat; places all-or-nothing", () => {
  const s = sample("p-min-hi");
  const stage = visible(previewStageHtml(s.card, s.copy, "hiR"));
  assert.match(stage, /आपकी वेबसाइट/);
  for (const w of ["Aapki", "Pasand", "Preview", "designed by", "sample photo"]) assert.ok(!stage.includes(w), `Roman / English on the Hindi video: ${w}`);
  assert.match(stage, /लाजपत नगर, दिल्ली/);
  assert.equal(placeIn("Kothrud Lane, Pune", "hi"), "Kothrud Lane, Pune", "an unknown word keeps the whole place in Latin");
  assert.equal(placeIn("Ring Road, Surat", "gu"), "રિંગ રોડ, સુરત");
  assert.match(visible(previewStageHtml({ business_name: "X", city: "Pune", country: "India" }, { lang: "en" }, "hiR")), /Aapki website/, "English page keeps the Roman-Hindi stage (one script)");
});

test("Gujarati maximal page: Gujarati UI, bandhani motif band, Gujarati fonts", () => {
  const s = sample("p-max-gu");
  const plan = previewPlan(s.card, s.copy);
  assert.equal(plan.density, "dense");
  assert.match(plan.why, /their style/);
  assert.ok(!plan.photos.some((p) => /ankara|asooke/.test(p)), "no West African prints for a Surat saree shop");
  const html = previewPageHtml(s.card, s.copy);
  assert.match(html, /<html lang="gu"/);
  assert.match(html, /class="motif"/);
  assert.match(html, /unicode-range:U\+0A80-0AFF/);
  const text = visible(html);
  for (const w of ["Preview for", "Recommended", "Price list", "Our promise", "TEL", "FAQ"]) assert.ok(!text.includes(w), `English on the Gujarati page: ${w}`);
});

test("style and audience pick the page", () => {
  assert.equal(chooseDensity({ city: "Surat", country: "India", style: "minimal", business_type: "clinic" }).density, "minimal", "their style beats the trade rule");
  assert.equal(chooseDensity({ city: "Surat", country: "India", style: "maximal" }).density, "dense");
  const p = sample("p-portfolio-en");
  assert.ok(isPortfolio(p.card));
  assert.equal(previewPlan(p.card, p.copy).density, "minimal");
  const text = visible(previewPageHtml(p.card, p.copy));
  assert.ok(!/₹/.test(text), "no prices on a portfolio");
  assert.ok(!/Opening hours|Directions/.test(text), "no shop hours or directions on a portfolio");
  assert.match(text, /Selected work/);
});
