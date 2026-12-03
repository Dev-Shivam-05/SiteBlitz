// Sitara's look-up (owner 2026-12-03: "main abhi aapki website dekh rahi hoon" and then nothing). When someone gives a
// website / social link, or asks her to search their business ("Google pe search karo, mil jayega"), the code fetches it
// IN THE SAME TURN and the facts go into the model's context as an EVENT; the model writes the advice. Never "I will
// check and update you".
//
// Safety: a user-supplied URL is fetched from this PC, so the fetch is SSRF-guarded the same way as the site's grader
// (src/lib/grader.ts): http/https only, every resolved address public (checked again at connect time against DNS
// rebinding), 8 s for the whole look-up, 1.5 MB cap, at most 3 redirects, each hop re-validated.
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";
import { request as httpRequest } from "node:http";
import { request as httpsRequest } from "node:https";
import zlib from "node:zlib";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { toRomanHindi, COMMON } from "./roman.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
export const LIMITS = { timeoutMs: 8000, maxBytes: 1_500_000, maxRedirects: 3 };
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

// ---------- SSRF guard (same rules as src/lib/grader.ts isPrivateIp / validatePublicUrl) ----------
export function isPrivateIp(ip) {
  const v4 = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(ip)?.[1] || (isIP(ip) === 4 ? ip : null);
  if (v4) {
    const parts = v4.split(".").map(Number);
    if (parts.length !== 4 || parts.some((p) => Number.isNaN(p) || p > 255)) return true;
    const [a, b] = parts;
    if (a === 0 || a === 10 || a === 127) return true;
    if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
    if (a === 169 && b === 254) return true; // link-local + cloud metadata
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
    if (a === 192 && b === 0) return true;
    if (a === 198 && (b === 18 || b === 19)) return true;
    if (a >= 224) return true;
    return false;
  }
  const low = String(ip).toLowerCase();
  if (low === "::" || low === "::1") return true;
  if (/^fe[89ab]/.test(low) || /^f[cd]/.test(low) || low.startsWith("ff")) return true;
  return false;
}

const dnsAll = async (host) => (await lookup(host, { all: true, verbatim: true })).map((a) => a.address);

/** The parsed URL when scheme and every resolved address are public, else null. `resolve` is injectable for tests. */
export async function validatePublicUrl(raw, resolve = dnsAll) {
  let u;
  try { u = new URL(raw); } catch { return null; }
  if (u.protocol !== "http:" && u.protocol !== "https:") return null;
  if (u.username || u.password) return null;
  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (!host) return null;
  if (isIP(host)) return isPrivateIp(host) ? null : u;
  if (!host.includes(".") || host === "localhost" || /\.(local|internal|localhost|lan|home)$/i.test(host)) return null;
  try {
    const addrs = await resolve(host);
    if (!addrs.length || addrs.some((a) => isPrivateIp(a))) return null;
  } catch { return null; }
  return u;
}

// Connect-time resolver: the addresses the socket really dials are checked again (a rebinding host can answer public
// for validatePublicUrl and private for the connection).
function guardedLookup(hostname, options, callback) {
  lookup(hostname, { all: true, verbatim: true }).then((addrs) => {
    if (!addrs.length || addrs.some((a) => isPrivateIp(a.address))) {
      const err = new Error(`Refusing non-public address for ${hostname}`); err.code = "ENOTFOUND"; return callback(err, "");
    }
    const usable = options.family === 4 || options.family === 6 ? addrs.filter((a) => a.family === options.family) : addrs;
    if (!usable.length) { const err = new Error(`No usable address for ${hostname}`); err.code = "ENOTFOUND"; return callback(err, ""); }
    if (options.all) return callback(null, usable);
    callback(null, usable[0].address, usable[0].family);
  }).catch((e) => callback(e, ""));
}

/** One GET pinned to guardedLookup, body capped at LIMITS.maxBytes (decoded). -> { status, headers, body, bytes, truncated } */
function getPinned(url, signal) {
  return new Promise((resolve, reject) => {
    const req = (url.protocol === "https:" ? httpsRequest : httpRequest)(url, {
      method: "GET", lookup: guardedLookup, agent: false, signal,
      headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*;q=0.8", "accept-language": "en-IN,en;q=0.9,hi;q=0.8", "accept-encoding": "gzip, deflate, br" },
    }, (res) => {
      const enc = String(res.headers["content-encoding"] || "").toLowerCase();
      const stream = enc === "gzip" ? res.pipe(zlib.createGunzip()) : enc === "deflate" ? res.pipe(zlib.createInflate())
        : enc === "br" ? res.pipe(zlib.createBrotliDecompress()) : res;
      const chunks = []; let bytes = 0; let raw = 0; let truncated = false;
      res.on("data", (c) => { raw += c.length; });
      stream.on("data", (c) => {
        if (truncated) return;
        bytes += c.length;
        if (bytes > LIMITS.maxBytes) { truncated = true; chunks.push(c.subarray(0, c.length - (bytes - LIMITS.maxBytes))); res.destroy(); stream.emit("end"); return; }
        chunks.push(c);
      });
      let done = false;
      const finish = () => { if (done) return; done = true; resolve({ status: res.statusCode, headers: res.headers, body: Buffer.concat(chunks).toString("utf8"), bytes: Math.min(bytes, LIMITS.maxBytes), wireBytes: raw, truncated }); };
      stream.on("end", finish);
      stream.on("error", (e) => (chunks.length ? finish() : reject(e)));
    });
    req.on("error", reject);
    req.end();
  });
}

/**
 * GET a user-supplied URL safely: each hop validated, at most LIMITS.maxRedirects redirects, LIMITS.timeoutMs in all.
 * opts.get(url, signal) and opts.resolve(host) are injectable (the test stubs the network).
 * -> { ok, url (final), status, html, bytes, ms, redirects, error? }
 */
export async function fetchPublic(raw, { get = getPinned, resolve = dnsAll, timeoutMs = LIMITS.timeoutMs } = {}) {
  const t0 = Date.now();
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  let current = raw;
  try {
    for (let hop = 0; hop <= LIMITS.maxRedirects; hop++) {
      const u = await validatePublicUrl(current, resolve);
      if (!u) return { ok: false, url: current, error: hop ? "redirected to a non-public address (not followed)" : "not a public website address" };
      const r = await Promise.race([get(u, ctrl.signal), new Promise((_, rej) => ctrl.signal.addEventListener("abort", () => rej(new Error("timeout")), { once: true }))]);
      const loc = r.headers?.location;
      if (r.status >= 300 && r.status < 400 && loc) {
        if (hop === LIMITS.maxRedirects) return { ok: false, url: u.href, error: `more than ${LIMITS.maxRedirects} redirects` };
        current = new URL(loc, u).href;
        continue;
      }
      return { ok: r.status >= 200 && r.status < 400, url: u.href, status: r.status, html: r.body || "", bytes: r.bytes ?? Buffer.byteLength(r.body || ""),
        truncated: !!r.truncated, contentType: String(r.headers?.["content-type"] || ""), ms: Date.now() - t0, redirects: hop,
        error: r.status >= 400 ? `the site answered HTTP ${r.status}` : undefined };
    }
    return { ok: false, url: current, error: "too many redirects" };
  } catch (e) {
    return { ok: false, url: current, error: /abort|timeout/i.test(String(e?.message || e)) ? `no answer within ${timeoutMs / 1000} s` : `could not open it (${String(e?.code || e?.message || e).slice(0, 60)})` };
  } finally { clearTimeout(timer); }
}

// ---------- extraction (regex: no HTML parser dependency; ideas from the lead generator's _extract_from_html) ----------
const decode = (s) => String(s || "").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"')
  .replace(/&#0?39;|&apos;/g, "'").replace(/&nbsp;/g, " ").replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
const textOf = (html) => decode(String(html || "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const attr = (tag, name) => { const m = new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i").exec(tag); return m ? decode(m[2] ?? m[3] ?? m[4] ?? "") : null; };
const metaContent = (html, key) => {
  for (const m of html.matchAll(/<meta\b[^>]*>/gi)) {
    const t = m[0];
    if ((attr(t, "name") || attr(t, "property") || "").toLowerCase() === key) return (attr(t, "content") || "").trim();
  }
  return null;
};
const uniq = (a) => [...new Set(a.filter(Boolean))];
const SOCIAL = { instagram: /instagram\.com/i, facebook: /facebook\.com|fb\.com/i, linkedin: /linkedin\.com/i, youtube: /youtube\.com|youtu\.be/i,
  x: /(^|\/\/|\.)(twitter|x)\.com/i, github: /github\.com/i, behance: /behance\.net/i, dribbble: /dribbble\.com/i, pinterest: /pinterest\./i };

/** Facts a visitor (and Google) can see on one page. */
export function extractFacts(html, pageUrl = "") {
  const h = String(html || "");
  const body = h.replace(/<script\b[\s\S]*?<\/script>/gi, " ").replace(/<style\b[\s\S]*?<\/style>/gi, " ").replace(/<noscript\b[\s\S]*?<\/noscript>/gi, " ").replace(/<!--[\s\S]*?-->/g, " ");
  const heads = (lvl) => [...body.matchAll(new RegExp(`<h${lvl}\\b[^>]*>([\\s\\S]*?)<\\/h${lvl}>`, "gi"))].map((m) => textOf(m[1])).filter(Boolean);
  const links = [...body.matchAll(/<a\b[^>]*>[\s\S]*?<\/a>/gi)].map((m) => ({ href: (attr(m[0].match(/<a\b[^>]*>/i)[0], "href") || "").trim(), text: textOf(m[0]).slice(0, 60) }));
  const hrefs = links.map((l) => l.href);
  const navBlocks = [...body.matchAll(/<nav\b[\s\S]*?<\/nav>/gi)].map((m) => m[0]);
  const nav = uniq(navBlocks.flatMap((b) => [...b.matchAll(/<a\b[^>]*>([\s\S]*?)<\/a>/gi)].map((m) => textOf(m[1])))).slice(0, 12);
  const visible = textOf(body.replace(/<head\b[\s\S]*?<\/head>/i, " "));
  const tel = uniq(hrefs.filter((x) => /^tel:/i.test(x)).map((x) => x.slice(4).replace(/[^\d+]/g, "")));
  const phonesInText = uniq((visible.match(/(?:\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}\b|\+\d{1,3}[\s-]?\d[\d\s-]{7,12}\d/g) || []).map((x) => x.replace(/[\s-]/g, ""))).slice(0, 4);
  const whatsapp = uniq(hrefs.filter((x) => /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\/|web\.whatsapp\.com/i.test(x)));
  const emails = uniq(hrefs.filter((x) => /^mailto:/i.test(x)).map((x) => x.slice(7).split("?")[0].toLowerCase()));
  const social = {};
  for (const x of hrefs) for (const [k, re] of Object.entries(SOCIAL)) if (re.test(x) && !social[k] && !/share|sharer|intent\/tweet/i.test(x)) social[k] = x;
  const maps = uniq(hrefs.filter((x) => /maps\.google|google\.[a-z.]+\/maps|goo\.gl\/maps|maps\.app\.goo\.gl|g\.page|business\.google/i.test(x)));
  const schemaTypes = uniq([
    ...[...h.matchAll(/<script\b[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)].flatMap((m) => [...m[1].matchAll(/"@type"\s*:\s*(\[[^\]]*\]|"[^"]+")/g)].flatMap((t) => (t[1].match(/"([^"]+)"/g) || []).map((s) => s.slice(1, -1)))),
    ...[...h.matchAll(/itemtype\s*=\s*["']https?:\/\/schema\.org\/([A-Za-z]+)/gi)].map((m) => m[1]),
  ]).slice(0, 8);
  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((t) => !(attr(t, "alt") || "").trim()).length;
  const viewport = metaContent(h, "viewport");
  const title = textOf((/<title\b[^>]*>([\s\S]*?)<\/title>/i.exec(h) || [])[1] || "");
  const words = visible ? visible.split(/\s+/).length : 0;
  const ctaRe = /\b(book|call|contact|enquir|inquir|order|buy|get (a )?quote|whatsapp|hire|appointment|schedule|let'?s talk|sampark|sampark karein)\b/i;
  // With the target, so the model does not call a "Hire me" that only scrolls to #contact missing, or a real one fine.
  const buttons = uniq(links.filter((l) => l.text.length <= 30 && (ctaRe.test(l.text) || /^(tel|mailto):|wa\.me/i.test(l.href))).map((l) => `${l.text || "(icon)"} -> ${l.href.slice(0, 50) || "no link"}`)).slice(0, 6);
  return {
    url: pageUrl, https: /^https:/i.test(pageUrl), title, titleLength: title.length,
    description: metaContent(h, "description") || "", ogTitle: metaContent(h, "og:title") || "", ogImage: !!metaContent(h, "og:image"),
    lang: attr((/<html\b[^>]*>/i.exec(h) || [""])[0], "lang") || "",
    h1: heads(1).slice(0, 3), h2: heads(2).slice(0, 8), nav,
    viewport: viewport || "", mobileReady: !!viewport && /width\s*=\s*device-width/i.test(viewport),
    tel, phonesInText, whatsapp, emails, social, maps, schemaTypes,
    forms: (body.match(/<form\b/gi) || []).length, scripts: (h.match(/<script\b/gi) || []).length,
    images: imgs.length, imagesNoAlt: noAlt, words, buttons,
    canonical: (() => { for (const m of h.matchAll(/<link\b[^>]*>/gi)) if (/rel\s*=\s*["']?canonical/i.test(m[0])) return attr(m[0], "href"); return ""; })(),
    sinceYear: (/\b(?:since|est\.?|established|founded)\s*(?:in\s*)?((?:19|20)\d{2})\b/i.exec(visible) || [])[1] || "",
    jsOnly: words < 40 && /<div[^>]+id=["'](root|app|__next)["']/i.test(h),
  };
}

// ---------- search (no key: DuckDuckGo lite, then the html endpoint; the html one answers 202 "anomaly" to bots) ----------
async function getText(url, { get, resolve }) {
  const r = await fetchPublic(url, { get, resolve, timeoutMs: 7000 });
  if (!r.ok) throw new Error(r.error || `HTTP ${r.status}`);
  return r.html;
}
const unwrapDdg = (href) => {
  const h = decode(href);
  const m = /[?&]uddg=([^&]+)/.exec(h);
  try { return m ? decodeURIComponent(m[1]) : h.startsWith("//") ? "https:" + h : h; } catch { return h; }
};
export function parseDdgLite(html) {
  const out = [];
  const rows = String(html).split(/<a\b(?=[^>]*class=['"]result-link['"])/i).slice(1);
  for (const row of rows) {
    const tag = row.slice(0, row.indexOf(">") + 1);
    const href = unwrapDdg(attr("<a " + tag, "href") || "");
    const title = textOf(row.slice(row.indexOf(">") + 1, row.indexOf("</a>")));
    const snip = textOf((/class=['"]result-snippet['"][^>]*>([\s\S]*?)<\/td>/i.exec(row) || [])[1] || "");
    if (/^https?:\/\//.test(href) && !/duckduckgo\.com\/y\.js|\/\/duckduckgo\.com\/l\/\?.*ad_/i.test(href)) out.push({ title, url: href, snippet: snip.slice(0, 200) });
  }
  return out;
}
export function parseDdgHtml(html) {
  return [...String(html).matchAll(/<a\b[^>]*class="result__a"[^>]*>[\s\S]*?<\/a>/gi)].map((m) => {
    const tag = m[0].match(/<a\b[^>]*>/i)[0];
    return { title: textOf(m[0]), url: unwrapDdg(attr(tag, "href") || ""), snippet: "" };
  }).filter((r) => /^https?:\/\//.test(r.url));
}
/** Top 5 web results for a name. -> { ok, query, engine, results: [{title,url,snippet}], error? } */
export async function searchWeb(query, { get = getPinned, resolve = dnsAll } = {}) {
  const q = encodeURIComponent(String(query).slice(0, 120));
  const tries = [
    ["duckduckgo-lite", `https://lite.duckduckgo.com/lite/?q=${q}`, parseDdgLite],
    ["duckduckgo-html", `https://html.duckduckgo.com/html/?q=${q}`, parseDdgHtml],
  ];
  const errors = [];
  for (const [engine, url, parse] of tries) {
    try {
      const results = parse(await getText(url, { get, resolve }));
      const seen = new Set();
      const top = results.filter((r) => !seen.has(r.url) && seen.add(r.url)).slice(0, 5);
      if (top.length) return { ok: true, query, engine, results: top };
      errors.push(`${engine}: no results`);
    } catch (e) { errors.push(`${engine}: ${String(e?.message || e).slice(0, 80)}`); }
  }
  return { ok: false, query, results: [], error: errors.join("; ") };
}

// ---------- what to look up ----------
const URL_RE = /\bhttps?:\/\/[^\s<>"'()]+|\b(?:www\.)?[a-z0-9][a-z0-9-]{0,61}(?:\.[a-z0-9-]{1,63})*\.(?:com|in|co\.in|net|org|io|ai|app|dev|store|shop|online|site|website|biz|info|me|co|uk|co\.uk|ae|us|ca|au|com\.au|de|fr|sg|nz|tech|studio|design|xyz|live|in\.net)(?:\/[^\s<>"'()]*)?/i;
export const SEARCH_RE = /\b(google|search|serch|dhund|dhoond|khoj|look\s*(it\s*)?up|find (it|us|me|my))\b|mil jayeg|mil jaayeg|mil jayega|मिल जाएग|सर्च|ढूंढ|ગૂગલ|શોધ/i;

/** The link in their words (a full URL or a bare domain like "shivambhadoriya.com"), normalised to https, else null. */
export function linkIn(text) {
  const m = URL_RE.exec(String(text || ""));
  if (!m) return null;
  let u = m[0].replace(/[.,!?;:)\]]+$/, "");
  if (/@/.test(String(text).slice(Math.max(0, m.index - 1), m.index))) return null; // an e-mail address, not a site
  if (!/^https?:\/\//i.test(u)) u = `https://${u}`;
  try { return new URL(u).href; } catch { return null; }
}

/** A name to search: what they asked to search for, else the card's business (+ city), else null. */
// An explicit request to search them ("Google pe search karke check karo", "गूगल पे सर्च करके", "look me up"), not just
// the word Google ("mujhe Google pe dikhna hai" is a wish, not a request to search).
export const SEARCH_ME_RE = /(google|गूगल|ગૂગલ)\s*(pe|par|me|mein|पे|पर|में|પર|માં)\s*(search|serch|सर्च|સર્ચ|dhund|dhoond|ढूंढ|check|चेक|dekh|देख)|\b(search|serch)\s*kar(ke|o|iye|lo|ke dekh)|सर्च\s*कर|look (me|us|it) up/i;
export function searchQueryFor(text, card = {}) {
  const t = String(text || "");
  const quoted = /["“']([^"”']{3,60})["”']/.exec(t)?.[1];
  if (quoted) return quoted;
  // The name they typed right before "Google pe" ("yakeen na ho to Shivam Bhadoriya Google pe search karke check kar
  // lo"): fuller than the card's first name, which matched other people's sites.
  const typed = /((?:\p{Lu}[\p{L}'.-]+\s+){0,3}\p{Lu}[\p{L}'.-]+)\s+(?:ko\s+)?(?:[Gg]oogle|गूगल)\s*(?:pe|par|me|mein|पे|पर|में)/u.exec(t)?.[1];
  if (typed && !/^(google|aap|main|mera|meri|i|my)$/i.test(typed)) return typed;
  // Spoken: a voice note is transcribed in Devanagari, which has no capitals ("... चेक कर सकते है शिवम बदोरिया Google पे
  // सर्च करके", understand-cases 17:15: the search fell back to the card's "Shivam" and found other people's sites).
  // The last 1-3 words before "Google पे" that are not everyday words, in Latin letters.
  const spoken = /((?:[ऀ-ॿ]+\s+){0,5}[ऀ-ॿ]+)\s+(?:को\s+)?(?:[Gg]oogle|गूगल)\s*(?:pe|par|पे|पर|में)/u.exec(t)?.[1];
  if (spoken) {
    const words = spoken.split(/\s+/);
    const name = [];
    for (let i = words.length - 1; i >= 0 && name.length < 3 && !COMMON[words[i]]; i--) name.unshift(words[i]);
    if (name.length) return name.map((w) => { const r = toRomanHindi(w); return r.charAt(0).toUpperCase() + r.slice(1); }).join(" ");
  }
  const name = card.business_name || (card.person_type === "individual" ? card.name : "") || "";
  if (!name) return null;
  return [name, card.city || card.state || ""].filter(Boolean).join(" ");
}

// ---------- the understand-business / understand-person checklists (chat D writes them; optional) ----------
// Matched against the "Point" (first cell) of each table row in the understand-* notes.
const CHECK_KEYS = [
  [/what they sell|main services|field|target role/i, (f) => (f.title || f.description) && `"${f.title}"${f.description ? ` - ${f.description.slice(0, 100)}` : ""}`],
  [/exists online|existing profiles/i, (f) => `site ${f.url}; social: ${Object.keys(f.social).join(", ") || "none linked"}; Google Maps link: ${f.maps.length ? "yes" : "none on the site"}`],
  [/contact habit/i, (f) => `on the site: ${[f.whatsapp.length && "WhatsApp", (f.tel.length || f.phonesInText.length) && "phone", f.emails.length && "email", f.forms && "form"].filter(Boolean).join(", ") || "no direct contact link"}`],
  [/language/i, (f) => f.lang && `page language: ${f.lang}`],
  [/what they can show/i, (f) => (f.social.github || f.social.behance || f.social.dribbble || f.h2.length) && `${["github", "behance", "dribbble"].filter((k) => f.social[k]).join(", ") || "sections"}: ${f.h2.slice(0, 3).join(" / ")}`],
  [/years in business/i, (f) => f.sinceYear && `"since ${f.sinceYear}" on the site`],
  [/walk-in|delivery/i, (f) => f.maps.length && "Google Maps link on the site (walk-in)"],
];
/** Checklist points from knowledge/understand-business.md / understand-person.md (chat D) that the look-up can fill. */
export function checklistFill(facts, dir = join(HERE, "knowledge")) {
  if (!facts) return [];
  const filled = [];
  for (const file of ["understand-business.md", "understand-person.md"]) {
    const path = join(dir, file);
    if (!existsSync(path)) continue;
    const points = readFileSync(path, "utf8").split(/\r?\n/).map((l) => /^\|\s*([^|]{3,80}?)\s*\|/.exec(l)?.[1]).filter((p) => p && !/^(point|-+)$/i.test(p));
    for (const point of points) {
      const hit = CHECK_KEYS.find(([re]) => re.test(point));
      const val = hit && hit[1](facts);
      if (val) filled.push([point, val]);
    }
  }
  // Points that get the same value are listed together ("What they sell / Field / target role -> ...").
  const byVal = new Map();
  for (const [point, val] of filled) byVal.set(val, [...(byVal.get(val) || []), point]);
  return [...byVal].slice(0, 6).map(([val, points]) => `${uniq(points).join(" / ")} -> ${val}`);
}

// ---------- the facts block that goes to the model ----------
const kb = (n) => `${Math.round(n / 1024)} KB`;
const list = (a, n = 6) => (a && a.length ? a.slice(0, n).map((s) => `"${String(s).slice(0, 80)}"`).join(", ") : "none");

/** The EVENT text for reply(): facts the code found just now, plus how to use them. */
export function factsText(r) {
  const how = "Use these facts in THIS reply (the look-up is DONE, it happened just now; never say you will check, look or update later). In their language: 3-5 short, specific, honest points: first what already works, then what is missing or weak, each naming the real thing seen (their title, a heading, a missing button). Pick from: mobile (viewport), page weight / speed, a contact or WhatsApp button, Google Business / Maps, a clear offer in the first heading, proof (work, reviews, numbers), the Google title and description, the language their customers read. Only claim what the facts show (no Maps link on the page is not the same as no Google profile; page size and server time are not a full speed test). Then one question or a next step, no hard pitch.";
  if (r.kind === "page" && r.fetch.ok) {
    const f = r.facts;
    const lines = [
      `LOOKED UP (fetched by the code just now): ${f.url}${r.fetch.redirects ? ` (after ${r.fetch.redirects} redirect)` : ""}, HTTP ${r.fetch.status}, answered in ${(r.fetch.ms / 1000).toFixed(1)} s, HTML ${kb(r.fetch.bytes)}${r.fetch.truncated ? " (cut at 1.5 MB)" : ""}.`,
      `Title (what Google shows): ${f.title ? `"${f.title}" (${f.titleLength} characters)` : "MISSING"}. Meta description: ${f.description ? `"${f.description.slice(0, 200)}"` : "MISSING"}.`,
      `First heading (h1): ${list(f.h1, 2)}. Section headings (h2): ${list(f.h2, 8)}. Menu: ${list(f.nav, 10)}.`,
      `Mobile viewport tag: ${f.mobileReady ? "yes" : f.viewport ? `odd (${f.viewport})` : "MISSING (the page may look tiny on phones)"}. HTTPS: ${f.https ? "yes" : "no"}. Page language attribute: ${f.lang || "not set"}.`,
      `Contact: phone link ${f.tel.length ? f.tel.join(", ") : "none"}; phone in the text ${f.phonesInText.length ? f.phonesInText.join(", ") : "none"}; WhatsApp link ${f.whatsapp.length ? "yes" : "NONE"}; email ${f.emails.length ? f.emails.join(", ") : "none"}; contact form ${f.forms ? "yes" : "none"}; action buttons ${list(f.buttons, 6)}.`,
      `Social links: ${Object.keys(f.social).length ? Object.entries(f.social).map(([k, v]) => `${k} ${v}`).join(", ") : "none"}. Google Maps / Business link: ${f.maps.length ? "yes" : "none on the page"}. schema.org data: ${f.schemaTypes.length ? f.schemaTypes.join(", ") : "none"}.`,
      `Images: ${f.images}, without alt text: ${f.imagesNoAlt}. Words of visible text: ${f.words}${f.jsOnly ? " (almost no text in the HTML: the content is drawn by JavaScript, so Google may see little)" : ""}. Scripts: ${f.scripts}. Share image (og:image): ${f.ogImage ? "yes" : "none"}.`,
    ];
    if (r.checklist?.length) lines.push(`CHECKLIST points this fills (from the understand-* notes): ${r.checklist.join("; ")}.`);
    return `${lines.join("\n")}\n${how}`;
  }
  if (r.kind === "page") {
    const social = /instagram\.com|facebook\.com|linkedin\.com/i.test(r.target) ? " (Instagram / Facebook / LinkedIn often show only a login page to a program)" : "";
    return `LOOK-UP FAILED just now: ${r.target}: ${r.fetch.error}${social}. Say so honestly in one line, give 1-2 things worth checking that do not need the page (a WhatsApp button, a Google Business profile, a clear offer on top), and ask ONE thing: a screenshot or the exact link. Never say you are still checking.`;
  }
  if (r.kind === "search" && r.search.ok) {
    const rows = r.search.results.map((x, i) => `${i + 1}. ${x.title} - ${x.url}${x.snippet ? ` - ${x.snippet.slice(0, 140)}` : ""}`).join("\n");
    const page = r.fetch?.ok ? `\nThe first result that looks like their own site was opened:\n${factsText({ kind: "page", target: r.fetch.url, fetch: r.fetch, facts: r.facts, checklist: r.checklist }).split("\nUse these facts")[0]}` : "";
    // Friend v2: with no result naming them, the model still wrote "maine Google par search kiya" + generic tips. Say it plainly.
    if (!r.fetch?.ok) return `SEARCHED THE WEB just now for "${r.search.query}" (${r.search.engine}). NONE of the results is clearly their own site (none carries their name in its address), so their site was NOT found or opened:\n${rows}\nSay in one line that the search did not show their site, and ask for its exact link (or one screenshot). Answer the rest of their message normally. No findings, no advice about a site you did not open.`;
    return `SEARCHED THE WEB just now for "${r.search.query}" (${r.search.engine}), top results:\n${rows}${page}\nSay what you found in plain words (only what these results show). ${how}`;
  }
  if (r.kind === "search") return `SEARCH FAILED just now for "${r.search.query}" (${r.search.error}). Say honestly the search did not work right now and ask for ONE thing: their website or Instagram link. Never say you are still searching.`;
  return "NOTHING TO LOOK UP: no link and no business name yet. Ask for ONE thing: their website / Instagram link or the exact business name and city.";
}

// A search result is their own site only when it names them: the first non-directory hit for "Shivam" was an unrelated
// site (friend v2 eval 2026-12-03) and she called it his. The domain carries the whole name squashed
// ("shivambhadoriya.com", "omhardware.in") or the title carries every word of it.
export function namesThem(result, name) {
  const words = String(name || "").toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length >= 2);
  if (!words.length) return false;
  let host = "";
  try { host = new URL(result.url).hostname.toLowerCase().replace(/^www\./, ""); } catch { /* not a URL */ }
  const title = String(result.title || "").toLowerCase();
  // A one-word name ("Shivam") in a title is anyone's ("Login : Shivam Medisoft Services"): it must be in the domain.
  if ((words.join("").length >= 4 && host.replace(/[^a-z0-9]/g, "").includes(words.join(""))) || (words.length >= 2 && words.every((w) => title.includes(w)))) return true;
  // A full name heard in a voice note is spelt the way it sounded ("Shivam Badoriya" for shivambhadoriya.com): two or
  // more words compare by their consonants (no h, vowels or y; w = v, z = j), never a one-word name.
  const skel = (s) => String(s).toLowerCase().replace(/[^a-z]/g, "").replace(/h/g, "").replace(/w/g, "v").replace(/z/g, "j")
    .replace(/q/g, "k").replace(/[aeiouy]/g, "").replace(/(.)\1+/g, "$1");
  const key = skel(words.join(""));
  return words.length >= 2 && key.length >= 5 && (skel(host).includes(key) || skel(title).includes(key));
}

/** Fetch a link or search a name. -> { kind: "page"|"search"|"none", target, fetch?, facts?, search?, checklist, ms, text } */
export async function lookUp({ text = "", card = {} } = {}, { get, resolve, knowledgeDir } = {}) {
  const t0 = Date.now();
  const net = { ...(get ? { get } : {}), ...(resolve ? { resolve } : {}) };
  const link = linkIn(text);
  let r;
  if (link) {
    const fetch = await fetchPublic(link, net);
    const facts = fetch.ok && /html|^$/i.test(fetch.contentType || "") ? extractFacts(fetch.html, fetch.url) : null;
    if (fetch.ok && !facts) { fetch.ok = false; fetch.error = `not a web page (${fetch.contentType})`; }
    r = { kind: "page", target: link, fetch, facts };
  } else {
    const q = searchQueryFor(text, card);
    if (!q) r = { kind: "none", target: null };
    else {
      const search = await searchWeb(q, net);
      r = { kind: "search", target: q, search };
      // Their own site among the results (not a directory / social page): open it too, within the same 8 s budget.
      // The name to match: what they typed, else the card's name without the city the query adds.
      const nameQ = q !== searchQueryFor("", card) ? q : card.business_name || card.name || q;
      const own = search.ok && search.results.find((x) => !/linkedin|facebook|instagram|justdial|indiamart|sulekha|youtube|twitter|x\.com|wikipedia|tripadvisor|zomato|swiggy|google\./i.test(x.url) && namesThem(x, nameQ));
      const left = LIMITS.timeoutMs - (Date.now() - t0);
      if (own && left > 2500) {
        const fetch = await fetchPublic(own.url, { ...net, timeoutMs: left });
        if (fetch.ok) { r.fetch = fetch; r.facts = extractFacts(fetch.html, fetch.url); }
      }
    }
  }
  r.checklist = r.facts ? checklistFill(r.facts, knowledgeDir) : [];
  r.ms = Date.now() - t0;
  r.text = factsText(r);
  return r;
}

/**
 * The look-up turn for sitara.mjs: a link in their message is fetched BEFORE the reply (one model call); otherwise,
 * when the model chose action "look_up" (a name to search, "Google pe search karo"), the look-up runs and the reply is
 * written again with the facts, so the answer to them is never "I am looking, will update". `run` is replyBounded.
 */
export async function withLookUp(args, run, { log = () => {}, capMs = 120_000, net = {} } = {}) {
  const t0 = Date.now();
  const withEvent = (r) => ({ ...args, event: [args.event, r.text].filter(Boolean).join("\n") });
  const done = (res, r) => {
    res.out.actions = (res.out.actions || []).filter((a) => a !== "look_up");
    res.lookUp = { kind: r.kind, target: r.target, ok: !!(r.fetch?.ok || r.search?.ok), ms: r.ms };
    log("look_up", res.lookUp);
    return res;
  };
  // A plain "search me on Google" with a name on the card is looked up BEFORE the first model pass too (friend v2: the
  // draft -> look-up -> rewrite path took two full passes and a voice note ran into the 120 s cap, code answer).
  const searchMe = SEARCH_ME_RE.test(String(args.userText || "")) && !!searchQueryFor(args.userText, args.card || {});
  if (!args.event && (linkIn(args.userText) || searchMe)) {
    const r = await lookUp({ text: args.userText, card: args.card || {} }, net);
    return done(await run(withEvent(r)), r);
  }
  const first = await run(args);
  if (args.event || !(first.out.actions || []).includes("look_up")) return first;
  const card = { ...(args.card || {}), ...Object.fromEntries(Object.entries(first.out.card || {}).filter(([, v]) => v)) };
  const histLink = [...(args.history || [])].reverse().map((m) => m.role === "user" && linkIn(m.text)).find(Boolean);
  const r = await lookUp({ text: SEARCH_RE.test(args.userText || "") || !histLink ? args.userText : histLink, card }, net);
  const left = Math.max(40_000, capMs - (Date.now() - t0));
  const second = await run(withEvent(r), { capMs: left });
  // The code-written fallback knows nothing of the look-up: the model's first draft is better then.
  return done(second.path === "code" && first.path !== "code" ? first : second, r);
}
