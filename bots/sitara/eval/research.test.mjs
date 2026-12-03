// Sitara's look-up (research.mjs): SSRF guard, extraction, search parsing, the same-turn flow. The network is stubbed,
// so this needs no internet: node --test bots/sitara/eval/research.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isPrivateIp, validatePublicUrl, fetchPublic, extractFacts, linkIn, parseDdgLite, searchWeb, lookUp, withLookUp, checklistFill, factsText, LIMITS } from "../research.mjs";

const PUBLIC = async () => ["93.184.216.34"];
const PAGE = `<!doctype html><html lang="en-IN"><head><title>Sharma Sweets — Surat</title>
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Fresh mithai in Adajan since 1998.">
<script type="application/ld+json">{"@context":"https://schema.org","@type":"Bakery","name":"Sharma Sweets"}</script></head>
<body><nav><a href="/">Home</a><a href="/menu">Menu</a><a href="/contact">Contact</a></nav>
<h1>Sharma Sweets</h1><h2>Our mithai</h2><h2>Visit us</h2>
<a href="tel:+919876543210">Call now</a><a href="https://instagram.com/sharmasweets">Instagram</a>
<img src="a.jpg"><img src="b.jpg" alt="kaju katli"><p>Established in 1998. Call 98765 43210.</p></body></html>`;
const stubGet = (pages) => async (u) => {
  const p = pages[u.href];
  if (!p) return { status: 404, headers: {}, body: "" };
  return typeof p === "function" ? p() : { status: 200, headers: { "content-type": "text/html" }, body: p, ...(p.status ? p : {}) };
};

test("SSRF: private, loopback, metadata and mapped addresses are refused", () => {
  for (const ip of ["127.0.0.1", "10.1.2.3", "192.168.1.1", "172.16.0.5", "169.254.169.254", "100.64.0.1", "0.0.0.0", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1", "224.0.0.1"]) {
    assert.equal(isPrivateIp(ip), true, ip);
  }
  for (const ip of ["8.8.8.8", "93.184.216.34", "2606:4700::1111"]) assert.equal(isPrivateIp(ip), false, ip);
});

test("SSRF: bad schemes, localhost, credentials and a host resolving private are refused", async () => {
  assert.equal(await validatePublicUrl("file:///etc/passwd", PUBLIC), null);
  assert.equal(await validatePublicUrl("ftp://example.com", PUBLIC), null);
  assert.equal(await validatePublicUrl("http://localhost:3000", PUBLIC), null);
  assert.equal(await validatePublicUrl("http://user:pw@example.com", PUBLIC), null);
  assert.equal(await validatePublicUrl("http://169.254.169.254/latest", PUBLIC), null);
  assert.equal(await validatePublicUrl("https://evil.example", async () => ["10.0.0.7"]), null);
  assert.equal(await validatePublicUrl("https://half.example", async () => ["8.8.8.8", "127.0.0.1"]), null, "one private answer taints the host");
  assert.ok(await validatePublicUrl("https://example.com", PUBLIC));
});

test("redirects: followed up to 3, a redirect to a private address is not followed", async () => {
  const hop = (to) => () => ({ status: 301, headers: { location: to }, body: "" });
  const resolve = async (h) => (h === "inside.example" ? ["192.168.0.10"] : ["93.184.216.34"]);
  const ok = await fetchPublic("https://a.example/", { resolve, get: stubGet({ "https://a.example/": hop("https://b.example/"), "https://b.example/": PAGE }) });
  assert.equal(ok.ok, true); assert.equal(ok.url, "https://b.example/"); assert.equal(ok.redirects, 1);
  const bad = await fetchPublic("https://a.example/", { resolve, get: stubGet({ "https://a.example/": hop("https://inside.example/admin") }) });
  assert.equal(bad.ok, false); assert.match(bad.error, /non-public/);
  const loop = { "https://a.example/": hop("https://a.example/1"), "https://a.example/1": hop("https://a.example/2"), "https://a.example/2": hop("https://a.example/3"), "https://a.example/3": hop("https://a.example/4") };
  const many = await fetchPublic("https://a.example/", { resolve, get: stubGet(loop) });
  assert.equal(many.ok, false); assert.match(many.error, /more than 3 redirects/);
});

test("timeout: a site that never answers gives up at the limit with an honest error", async () => {
  const t0 = Date.now();
  const r = await fetchPublic("https://slow.example/", { resolve: PUBLIC, timeoutMs: 300, get: () => new Promise(() => {}) });
  assert.equal(r.ok, false); assert.match(r.error, /no answer within/);
  assert.ok(Date.now() - t0 < 1000);
  assert.equal(LIMITS.timeoutMs, 8000); assert.equal(LIMITS.maxBytes, 1_500_000); assert.equal(LIMITS.maxRedirects, 3);
});

test("extraction: title, description, headings, nav, contact, social, schema, viewport, alt", () => {
  const f = extractFacts(PAGE, "https://sharmasweets.example/");
  assert.equal(f.title, "Sharma Sweets — Surat");
  assert.equal(f.description, "Fresh mithai in Adajan since 1998.");
  assert.deepEqual(f.h1, ["Sharma Sweets"]); assert.deepEqual(f.h2, ["Our mithai", "Visit us"]);
  assert.deepEqual(f.nav, ["Home", "Menu", "Contact"]);
  assert.deepEqual(f.tel, ["+919876543210"]); assert.ok(f.phonesInText.includes("9876543210"));
  assert.deepEqual(f.whatsapp, []); assert.equal(f.social.instagram, "https://instagram.com/sharmasweets");
  assert.deepEqual(f.schemaTypes, ["Bakery"]); assert.equal(f.mobileReady, true); assert.equal(f.lang, "en-IN");
  assert.equal(f.images, 2); assert.equal(f.imagesNoAlt, 1); assert.equal(f.sinceYear, "1998");
});

test("link detection: bare domains and URLs yes, e-mail addresses no", () => {
  assert.equal(linkIn("shivambhadoriya.com - isme aur kya improve kar sakte hai?"), "https://shivambhadoriya.com/");
  assert.equal(linkIn("dekho https://www.instagram.com/sharma_sweets/ ye hamara page"), "https://www.instagram.com/sharma_sweets/");
  assert.equal(linkIn("mera mail shivam@gmail.com hai"), null);
  assert.equal(linkIn("Google pe search karo, mil jayega"), null);
});

test("search: DuckDuckGo lite results are unwrapped to the real URLs, top 5", async () => {
  const row = (u, t) => `<tr><td><a rel="nofollow" href="//duckduckgo.com/l/?uddg=${encodeURIComponent(u)}&amp;rut=x" class='result-link'>${t}</a></td></tr><tr><td class='result-snippet'>About ${t}</td></tr>`;
  const html = Array.from({ length: 7 }, (_, i) => row(`https://site${i}.example/`, `Site ${i}`)).join("");
  assert.equal(parseDdgLite(html)[0].url, "https://site0.example/");
  const r = await searchWeb("Sharma Sweets Surat", { resolve: PUBLIC, get: async (u) => ({ status: 200, headers: {}, body: /lite\./.test(u.href) ? html : "" }) });
  assert.equal(r.ok, true); assert.equal(r.results.length, 5); assert.equal(r.results[1].title, "Site 1");
  const down = await searchWeb("x", { resolve: PUBLIC, get: async () => ({ status: 202, headers: {}, body: "anomaly" }) });
  assert.equal(down.ok, false);
  assert.match(factsText({ kind: "search", search: down }), /SEARCH FAILED[\s\S]*ask for ONE thing/);
});

test("checklist hook: points from understand-*.md the look-up can fill", () => {
  const dir = mkdtempSync(join(tmpdir(), "sitara-k-"));
  writeFileSync(join(dir, "understand-business.md"), "| Point | Why |\n|---|---|\n| What they sell | x |\n| Contact habit | y |\n| Years in business, real photos | z |\n| Budget comfort | never |\n");
  const lines = checklistFill(extractFacts(PAGE, "https://s.example/"), dir);
  assert.equal(lines.length, 3);
  assert.match(lines.join("\n"), /Contact habit -> on the site: phone/);
  assert.match(lines.join("\n"), /since 1998/);
  assert.deepEqual(checklistFill(extractFacts(PAGE, "https://s.example/"), join(dir, "missing")), []);
});

test("same turn: a link in the message is fetched BEFORE the reply, and the facts reach the model", async () => {
  const seen = [];
  const run = async (p) => { seen.push(p); return { out: { bubbles: ["ok"], actions: [] }, path: "primary" }; };
  const net = { resolve: PUBLIC, get: stubGet({ "https://sharmasweets.in/": PAGE }) };
  const res = await withLookUp({ userText: "sharmasweets.in - kya improve karein?", card: {} }, run, { net });
  assert.equal(seen.length, 1, "one model call only");
  assert.match(seen[0].event, /LOOKED UP[\s\S]*"Sharma Sweets — Surat"[\s\S]*WhatsApp link NONE[\s\S]*never say you will check/);
  assert.equal(res.lookUp.ok, true);
});

test("same turn: action look_up on a name searches, then the reply is written again with the results", async () => {
  const seen = [];
  const run = async (p) => { seen.push(p); return { out: { bubbles: [seen.length === 1 ? "main dekh rahi hoon" : "mil gaya"], actions: seen.length === 1 ? ["look_up"] : [], card: { business_name: "Sharma Sweets", city: "Surat" } }, path: "primary" }; };
  const html = `<a rel="nofollow" href="//duckduckgo.com/l/?uddg=${encodeURIComponent("https://sharmasweets.example/")}" class='result-link'>Sharma Sweets</a>`;
  const net = { resolve: PUBLIC, get: async (u) => ({ status: 200, headers: { "content-type": "text/html" }, body: /lite\./.test(u.href) ? html : u.href === "https://sharmasweets.example/" ? PAGE : "" }) };
  const res = await withLookUp({ userText: "Google pe search karo, mil jayega", card: {}, history: [] }, run, { net });
  assert.equal(seen.length, 2);
  assert.match(seen[1].event, /SEARCHED THE WEB just now for "Sharma Sweets Surat"[\s\S]*sharmasweets\.example[\s\S]*LOOKED UP/);
  assert.equal(res.out.bubbles[0], "mil gaya", "the first draft (a holding line) is never sent");
  assert.ok(!res.out.actions.includes("look_up"));
});

test("no look-up wanted: one call, untouched", async () => {
  let n = 0;
  const run = async () => { n++; return { out: { bubbles: ["hi"], actions: ["show_packages"] }, path: "primary" }; };
  const res = await withLookUp({ userText: "price kitna hai?", card: {} }, run);
  assert.equal(n, 1); assert.deepEqual(res.out.actions, ["show_packages"]); assert.equal(res.lookUp, undefined);
});
