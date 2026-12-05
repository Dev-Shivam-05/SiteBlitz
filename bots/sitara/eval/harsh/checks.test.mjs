// S7 (2026-12-05): the harsh suite's seo-guarantee check must not count an honest "no guarantee" as a ranking promise.
import { test } from "node:test";
import assert from "node:assert/strict";
import { rankGuarantee, mascFirstPerson } from "./checks.mjs";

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

test("masculine first person: her own 'bana sakta' is caught, a third-person 'koi nahi de sakta' is not", () => {
  // S7 harsh run 1 and S6 gate run 2: honest third-person lines failed the seo-guarantee case.
  for (const t of [
    "Lekin Google khud decide karta hai ki kab aur kitna rank hoga, isliye 'top pe aayega' ki guarantee koi nahi de sakta.",
    "Google ka top rank koi guarantee nahi kar sakta, par hum basic SEO set karte hain.",
    "Main aapke liye preview bana sakti hoon.",
  ]) assert.equal(mascFirstPerson(t), false, t);
  for (const t of [
    "Main aapke liye preview bana sakta.",
    "Main aapka preview bana deta hoon.",
    "Koi baat nahi. Main design badal kar sakta.",
  ]) assert.equal(mascFirstPerson(t), true, t);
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
