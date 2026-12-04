// Telegram transport (S2 speed, 2026-12-04). Why not fetch(): Node 26's fetch (undici 8) talks HTTP/2 over IPv6 to
// api.telegram.org, so the 50 s getUpdates long poll and every send share ONE multiplexed connection. The live log of
// 2026-12-03/04 had 96 "tg fail ... aborted due to timeout": the typing action at message arrival and the first bubble
// after each reply hung the full 30 s (the bubble reached the person ~31 s after the brain had answered). Here every
// call is plain HTTP/1.1 over IPv4 with its own keep-alive socket, a short per-call deadline and a quick retry.
import https from "node:https";

// IPv4 + HTTP/1.1. keepAlive reuses warm sockets (no new TLS handshake per bubble); a socket idle for 20 s is closed
// by us before a NAT or Telegram can drop it silently.
const agent = new https.Agent({ keepAlive: true, keepAliveMsecs: 10_000, maxSockets: 12, maxFreeSockets: 4, timeout: 20_000, scheduling: "lifo" });

/** One HTTPS POST with a hard deadline. -> { status, json }. Throws TimeoutError / network errors. */
export function post(url, { body, headers = {}, timeoutMs = 15_000, family = 4 } = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const buf = Buffer.isBuffer(body) ? body : Buffer.from(body == null ? "" : String(body));
    let done = false;
    const finish = (fn, v) => { if (!done) { done = true; clearTimeout(timer); fn(v); } };
    const req = https.request({
      host: u.hostname, port: u.port || 443, path: u.pathname + u.search, method: "POST", agent, family,
      headers: { ...headers, "content-length": buf.length },
    }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => {
        const text = Buffer.concat(chunks).toString("utf8");
        try { finish(resolve, { status: res.statusCode, json: JSON.parse(text) }); }
        catch { finish(reject, new Error(`bad JSON (HTTP ${res.statusCode}): ${text.slice(0, 120)}`)); }
      });
      res.on("error", (e) => finish(reject, e));
    });
    const timer = setTimeout(() => {
      const e = new Error(`timeout after ${timeoutMs} ms`);
      e.name = "TimeoutError";
      req.destroy(e);
      finish(reject, e);
    }, timeoutMs);
    req.on("error", (e) => finish(reject, e));
    req.end(buf);
  });
}

/** One HTTPS GET of a file -> Buffer (voice notes, photos). */
export function getBuffer(url, { timeoutMs = 60_000, family = 4 } = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    let done = false;
    const finish = (fn, v) => { if (!done) { done = true; clearTimeout(timer); fn(v); } };
    const req = https.get({ host: u.hostname, port: u.port || 443, path: u.pathname + u.search, agent, family }, (res) => {
      const chunks = [];
      res.on("data", (c) => chunks.push(c));
      res.on("end", () => (res.statusCode === 200 ? finish(resolve, Buffer.concat(chunks)) : finish(reject, new Error(`HTTP ${res.statusCode}`))));
      res.on("error", (e) => finish(reject, e));
    });
    const timer = setTimeout(() => { const e = new Error(`timeout after ${timeoutMs} ms`); e.name = "TimeoutError"; req.destroy(e); finish(reject, e); }, timeoutMs);
    req.on("error", (e) => finish(reject, e));
  });
}

/** FormData -> { body: Buffer, headers } (multipart with its boundary), for post(). */
export async function formBody(form) {
  const r = new Request("http://local/", { method: "POST", body: form });
  return { body: Buffer.from(await r.arrayBuffer()), headers: { "content-type": r.headers.get("content-type") } };
}

/**
 * Per-call deadline for a Telegram method. getUpdates long-polls 50 s. The typing action is cosmetic: short deadline,
 * it is sent again 4.5 s later anyway. A message gets 12 s a try (Telegram answers in 0.15-0.7 s from this PC).
 */
export function deadlineFor(method) {
  if (method === "getUpdates") return 70_000;
  if (method === "sendChatAction") return 6_000;
  return 12_000;
}
