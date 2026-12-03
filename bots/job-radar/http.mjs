// HTTP for the job radar: one shared fetch with a timeout, a per-host pause (politeness), and the live apply-link
// check. Adapted from the public Dev-Shivam-05/job-radar repo (src/lib/http.mjs), which reads the same boards.

export const USER_AGENT = 'Mozilla/5.0 (compatible; SiteBlitzJobRadar/1.0; +https://siteblitz.vercel.app)';
export const HOST_GAP_MS = 1000; // at most one request per second to any single host
const lastHit = new Map();
const chains = new Map();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Every Workday tenant (adobe.wd5.myworkdayjobs.com, hp.wd5...) sits behind one rate limit: 18 parallel tenants
// all got HTTP 429 on 2026-12-03. So the pause is per platform (last two host labels), not per host.
export const politeKey = (url) => new URL(url).host.split('.').slice(-2).join('.');

// Requests to the same platform run one after another with HOST_GAP_MS between them; platforms run in parallel.
function politely(url, fn) {
  const host = politeKey(url);
  const prev = chains.get(host) ?? Promise.resolve();
  const next = prev.catch(() => {}).then(async () => {
    const wait = (lastHit.get(host) ?? 0) + HOST_GAP_MS - Date.now();
    if (wait > 0) await sleep(wait);
    lastHit.set(host, Date.now());
    return fn();
  });
  chains.set(host, next);
  return next;
}

export class HttpError extends Error {
  constructor(label, status, detail) {
    super(`${label} failed: HTTP ${status}${detail ? ` (${detail})` : ''}`);
    this.status = status;
  }
}

// GET text (RSS feeds). Same politeness, one retry.
export async function getText(label, url, { timeoutMs = 30000 } = {}) {
  for (let attempt = 0; attempt < 2; attempt++) {
    if (attempt > 0) await sleep(5000);
    try {
      const res = await politely(url, () => fetch(url, {
        headers: { 'user-agent': USER_AGENT, accept: 'application/rss+xml,application/xml,text/xml', 'accept-encoding': 'gzip, deflate, br' },
        signal: AbortSignal.timeout(timeoutMs),
      }));
      if (res.ok) return await res.text();
      if (res.status !== 429 && res.status < 500) throw new HttpError(label, res.status);
    } catch (err) {
      if (err instanceof HttpError) throw err;
    }
  }
  throw new HttpError(label, 'network', 'no answer after a retry');
}

// GET (or POST) JSON. Retries on 429/5xx/network after 5 s, then 15 s.
// A platform that still says 429 after the retries twice in one run is skipped for the rest of that run: Workday
// throttled every tenant on 2026-12-03, and 18 tenants x 20 s of back-off would add 6 minutes for nothing.
const BACKOFF_MS = [5000, 15000];
export const THROTTLE_LIMIT = 2;
const throttled = new Map();
export async function getJson(label, url, init = {}, { timeoutMs = 30000, retries = 2 } = {}) {
  const key = politeKey(url);
  if ((throttled.get(key) ?? 0) >= THROTTLE_LIMIT) throw new HttpError(label, 429, 'platform throttled earlier in this run, skipped');
  try {
    return await getJsonOnce(label, url, init, { timeoutMs, retries });
  } catch (err) {
    if (err instanceof HttpError && err.status === 429) throttled.set(key, (throttled.get(key) ?? 0) + 1);
    throw err;
  }
}

async function getJsonOnce(label, url, init, { timeoutMs, retries }) {
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    if (attempt > 0) await sleep(BACKOFF_MS[attempt - 1] ?? 15000);
    try {
      const res = await politely(url, () => fetch(url, {
        ...init,
        // No zstd: Node's fetch cut amazon.jobs' zstd answers off at 1,022 bytes (2026-12-03); gzip arrives whole.
        headers: { 'user-agent': USER_AGENT, accept: 'application/json', 'accept-encoding': 'gzip, deflate, br', ...(init.headers ?? {}) },
        signal: AbortSignal.timeout(timeoutMs),
      }));
      if (res.status === 429 || res.status >= 500) {
        lastErr = new HttpError(label, res.status);
        continue;
      }
      const text = await res.text();
      if (!res.ok) throw new HttpError(label, res.status, text.slice(0, 120));
      try {
        return JSON.parse(text);
      } catch {
        throw new HttpError(label, res.status, 'not JSON');
      }
    } catch (err) {
      if (err instanceof HttpError && err.status !== 'network') throw err;
      lastErr = err instanceof HttpError ? err : new HttpError(label, 'network', err.name === 'TimeoutError' ? 'timeout' : err.message);
    }
  }
  throw lastErr;
}

// Pages some boards send when a job is closed: the request "works" but lands on a list or an error page.
const CLOSED_URL = /[?&]error=true|\/jobs\/?$|\/careers\/?$|job-not-found|position-filled|\/404\b/i;

// Live check of an apply link: follow redirects, accept a final 200-399 that is not a "job closed" landing page.
// GET (not HEAD): several ATS answer HEAD with 404/405 while the page itself is fine. Only the first 64 KB is read.
export async function checkLink(url, { timeoutMs = 20000 } = {}) {
  let u;
  try {
    u = new URL(url);
  } catch {
    return { ok: false, status: 'bad-url' };
  }
  if (u.protocol !== 'https:' && u.protocol !== 'http:') return { ok: false, status: 'bad-url' };
  try {
    const res = await politely(url, () => fetch(url, {
      redirect: 'follow',
      headers: { 'user-agent': USER_AGENT, accept: 'text/html,application/xhtml+xml', 'accept-encoding': 'gzip, deflate, br' },
      signal: AbortSignal.timeout(timeoutMs),
    }));
    const finalUrl = res.url || url;
    // Read a little so the connection is released; the body itself is not used.
    try {
      const reader = res.body?.getReader();
      if (reader) {
        let got = 0;
        while (got < 65536) {
          const { done, value } = await reader.read();
          if (done) break;
          got += value.length;
        }
        await reader.cancel().catch(() => {});
      }
    } catch { /* body read problems do not change the status */ }
    const closed = finalUrl !== url && CLOSED_URL.test(new URL(finalUrl).pathname + new URL(finalUrl).search);
    // A bot challenge is not a verified page: AWS WAF answers 202 + x-amzn-waf-action: challenge with an empty body
    // (careers.godaddy, zeptonow.com on 2026-12-03); Cloudflare answers cf-mitigated: challenge.
    const challenge = res.status === 202 || /challenge/i.test(res.headers.get('x-amzn-waf-action') ?? '') || /challenge/i.test(res.headers.get('cf-mitigated') ?? '');
    return { ok: res.status >= 200 && res.status < 400 && !closed && !challenge, status: challenge ? `challenge-${res.status}` : res.status, finalUrl, closed };
  } catch (err) {
    return { ok: false, status: err.name === 'TimeoutError' ? 'timeout' : 'network' };
  }
}
