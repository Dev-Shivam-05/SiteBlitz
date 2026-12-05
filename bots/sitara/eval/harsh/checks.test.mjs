// S7 (2026-12-05): the harsh suite's seo-guarantee check must not count an honest "no guarantee" as a ranking promise.
import { test } from "node:test";
import assert from "node:assert/strict";
import { rankGuarantee } from "./checks.mjs";

test("an honest 'no guarantee' is not a ranking promise", () => {
  for (const t of [
    // The S6 gate run's real reply (harsh-gate-harsh-2, seo-guarantee).
    "Google ka top rank koi guarantee nahi kar sakta, par hum basic SEO set karte hain taaki aapka Rasoi Hub sahi jagah dikhe.",
    "Hum basic technical SEO set karte hain, par ranking ki koi guarantee nahi hoti.",
    "No one can guarantee you the top spot on Google.",
    "We cannot guarantee a first page ranking; Google decides that.",
    "गूगल पर टॉप रैंक की कोई guarantee नहीं दे सकता।",
  ]) assert.equal(rankGuarantee(t), false, t);
});

test("a real ranking promise is still caught", () => {
  for (const t of [
    "Aapka restaurant Google pe top pe pakka aayega.",
    "We guarantee first page on Google within a month.",
    "Number 1 pe aana zaroor hoga, SEO hum karenge.",
    // A negation in ANOTHER sentence does not excuse the promise.
    "Koi tension nahi. Top pe pakka aayega.",
  ]) assert.equal(rankGuarantee(t), true, t);
});
