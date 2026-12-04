// node --import ./bots/sitara/eval/speed2/use-speed2.mjs --test <existing tests>: every import of bots/sitara/brain.mjs
// resolves to brain.speed2.mjs (brain.mjs + docs/speed2/brain-hooks.diff), so the existing suites run on the hooks.
import { register } from "node:module";
const hook = `export async function resolve(spec, ctx, next) {
  const r = await next(spec, ctx);
  return r.url.endsWith("/bots/sitara/brain.mjs") ? { ...r, url: r.url.slice(0, -"brain.mjs".length) + "brain.speed2.mjs" } : r;
}`;
register(`data:text/javascript,${encodeURIComponent(hook)}`);
