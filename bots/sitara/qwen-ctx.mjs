// Which num_ctx Sitara sends to the shared Ollama server.
// Ollama reloads a loaded model when a request asks for another context size (~20-55 s: lab 2026-12-02 measured a 55.6 s
// load inside a 57.7 s call). Another client loads qwen with 32k while Sitara sent 12k (Director 2026-12-03), so every
// switch between the two cost a reload and pushed replies into the Gemini rescue or the code answer.
// Now: when the model is loaded with at least what Sitara's prompt needs (SITARA_NUM_CTX, 12288), she sends that same
// size (no reload; her prompt stays fitted to 12288, so it is not slower). When nothing is loaded she sends the last size
// she saw loaded (at most SITARA_NUM_CTX_MAX, 32768), so the two clients settle on one size instead of taking turns.
// /api/ps is asked at most every 5 s, with a 2.5 s timeout; when it fails, the last answer (or 12288) is used.

export const MIN_CTX = Number(process.env.SITARA_NUM_CTX || 12288);
const MAX_COLD = Number(process.env.SITARA_NUM_CTX_MAX || 32768);
const TTL_MS = 5_000;
const STALE_MS = 120_000;

const state = { at: 0, ctx: 0, remembered: 0, loaded: null, inflight: null };

/** For tests: forget everything. */
export function resetCtx() { Object.assign(state, { at: 0, ctx: 0, remembered: 0, loaded: null, inflight: null }); }

/** Pure choice: `loaded` = the model's loaded context (0 = not loaded, null = unknown). */
export function chooseCtx(loaded, remembered = 0, min = MIN_CTX, maxCold = MAX_COLD) {
  if (loaded && loaded >= min) return loaded;
  if (loaded) return min; // loaded smaller than her prompt needs: the reload cannot be avoided
  return Math.max(min, Math.min(remembered || 0, maxCold));
}

/** num_ctx for the next call. `fetchImpl` / `now` are injectable for tests. -> { ctx, loaded, source } */
export async function pickCtx({ url, key, model, fetchImpl = fetch, now = Date.now, timeoutMs = 2500, wait = true } = {}) {
  if (state.ctx && now() - state.at < TTL_MS) return { ctx: state.ctx, loaded: state.loaded, source: "cache" };
  // Speed (S2 2026-12-04): /api/ps is one more round trip to the server (0.4 s warm, 1.5 s with a new TLS connection)
  // in front of every reply that came more than 5 s after the last one. With a size already known, that size is used at
  // once (wait: false, the reply path) and /api/ps refreshes it in the background; only the very first call waits.
  // At most 2 minutes old: a wrong size costs a 20-55 s reload, so an older answer is checked first.
  if (state.ctx && !wait && now() - state.at < STALE_MS) {
    const known = { ctx: state.ctx, loaded: state.loaded, source: "stale" };
    if (!state.inflight) pickCtx({ url, key, model, fetchImpl, now, timeoutMs, wait: true }).catch(() => {});
    return known;
  }
  state.inflight ||= (async () => {
    let loaded = null;
    try {
      const r = await fetchImpl(`${url}/api/ps`, { headers: { authorization: `Bearer ${key}` }, signal: AbortSignal.timeout(timeoutMs) });
      const j = await r.json();
      const m = (j.models || []).find((x) => x.name === model || x.model === model);
      loaded = m ? Number(m.context_length || 0) || null : 0;
    } catch { loaded = null; }
    if (loaded === null && state.ctx) return { ctx: state.ctx, loaded: null, source: "ps-failed" };
    if (loaded) state.remembered = Math.min(loaded, MAX_COLD);
    const ctx = chooseCtx(loaded, state.remembered);
    Object.assign(state, { at: now(), ctx, loaded });
    return { ctx, loaded, source: loaded === null ? "ps-failed" : loaded ? "loaded" : "cold" };
  })().finally(() => { state.inflight = null; });
  return state.inflight;
}

/** After a call: the model is now loaded with `ctx` (so the next pick needs no /api/ps for a few seconds). */
export function noteLoaded(ctx, now = Date.now) {
  Object.assign(state, { at: now(), ctx, loaded: ctx });
  state.remembered = Math.max(state.remembered, Math.min(ctx, MAX_COLD));
}
