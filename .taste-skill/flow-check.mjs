// Scroll-frame capture: one Chrome session, one page, many scroll positions. Proves scroll scenes (pinned stages,
// sticky tracks, scrubbed strokes) at the moments that matter, which a full-page shot cannot show.
//
//   node scripts/frames.mjs --page / --width 1440 --at "[data-hall]:0.5,#pricing:0.3" [--rm] [--out .shots/frames]
//                           [--base http://localhost:3000] [--wait 900] [--cookie name=value] [--eval "<js>"]
//                           [--hover "<selector>" --hover-wait 3000]
//
// Each --at item is <selector>:<fraction>: scroll so the element's top is at the page top, plus <fraction> of the
// element's scrollable length (height minus one viewport; tall pinned sections) or of its height if it is short.
// A plain number ("0", "2400") scrolls to that y. --eval runs after every scroll and its JSON is printed.
import { spawn } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (name, dflt) => {
  const i = args.indexOf(`--${name}`);
  return i === -1 ? dflt : args[i + 1];
};
const flag = (name) => args.includes(`--${name}`);

const BASE = opt("base", "http://localhost:3000").replace(/\/$/, "");
const PAGE = opt("page", "/");
const W = Number(opt("width", "1440"));
const H = Number(opt("height", W < 600 ? "812" : W < 1100 ? "1024" : "900"));
const AT = opt("at", "0").split(",");
const OUT = opt("out", ".shots/frames");
const WAIT = Number(opt("wait", "900"));
const RM = flag("rm");
const EVAL = opt("eval");
// --hover: move the real mouse to the centre of the first matching element before each shot (hover states, cursor)
const HOVER = opt("hover");
const HOVER_WAIT = Number(opt("hover-wait", "3000"));
const CHROME = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => existsSync(p));
if (!CHROME) {
  console.error("Chrome not found");
  process.exit(2);
}
mkdirSync(OUT, { recursive: true });

const port = 9300 + Math.floor(Math.random() * 500);
const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${join(tmpdir(), `frames-${port}`)}`,
  "--no-first-run",
  "--hide-scrollbars",
  "about:blank",
]);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function target() {
  for (let i = 0; i < 50; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(200);
  }
  throw new Error("no page target");
}

function client(url) {
  const ws = new WebSocket(url);
  let id = 0;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(msg.error.message)) : resolve(msg.result);
    } else if (msg.method) listeners.forEach((fn) => fn(msg));
  };
  return new Promise((resolve) => {
    ws.onopen = () =>
      resolve({
        send: (method, params = {}) =>
          new Promise((res, rej) => {
            pending.set(++id, { resolve: res, reject: rej });
            ws.send(JSON.stringify({ id, method, params }));
          }),
        on: (fn) => listeners.push(fn),
        close: () => ws.close(),
      });
  });
}

let failed = false;
try {
  const cdp = await client(await target());
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await cdp.send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: W < 768 });
  const ev = async (expression) => (await cdp.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true })).result.value;
  const shot = async (name) => writeFileSync(join(OUT, name), Buffer.from((await cdp.send("Page.captureScreenshot", { format: "png" })).data, "base64"));
  const pre = "(() => { const p = document.querySelector('.preloader'); if (!p) return 'none'; const cs = getComputedStyle(p); return cs.display + '/' + cs.visibility + '/' + Math.round(p.getBoundingClientRect().top); })()";
  await cdp.send("Page.navigate", { url: BASE + "/" });
  await sleep(450);
  console.log("first load @0.45s preloader:", await ev(pre)); await shot("pre-1-450ms.png");
  await sleep(950);
  console.log("first load @1.4s preloader:", await ev(pre)); await shot("pre-2-1400ms.png");
  await cdp.send("Page.navigate", { url: BASE + "/pricing" });
  await sleep(450);
  console.log("second page @0.45s preloader:", await ev(pre), "data-seen:", await ev("document.documentElement.hasAttribute('data-seen')"));
  await sleep(3000);
  // page curtain: click an internal link the way a user does
  await ev("(() => { const a = [...document.querySelectorAll('footer a')].find(x => x.getAttribute('href') === '/contact'); const y = a.getBoundingClientRect().top + scrollY - innerHeight / 2; if (window.__lenis) window.__lenis.scrollTo(y, { immediate: true }); else scrollTo(0, y); return true; })()");
  await sleep(400);
  const pt = await ev("(() => { const r = [...document.querySelectorAll('footer a')].find(x => x.getAttribute('href') === '/contact').getBoundingClientRect(); return [r.left + 10, r.top + r.height / 2]; })()");
  await cdp.send("Input.dispatchMouseEvent", { type: "mousePressed", x: pt[0], y: pt[1], button: "left", clickCount: 1 });
  await cdp.send("Input.dispatchMouseEvent", { type: "mouseReleased", x: pt[0], y: pt[1], button: "left", clickCount: 1 });
  console.log("hit:", await ev(`(() => { const e = document.elementFromPoint(${pt[0]}, ${pt[1]}); return e ? e.tagName + ' ' + (e.getAttribute('href') || '') + ' ' + e.className : 'none'; })()`), "pt:", JSON.stringify(pt), "motion:", await ev("!!document.querySelector('.page-curtain')"));
  await sleep(300);
  console.log("curtain @0.3s:", await ev("(() => { const c = document.querySelector('.page-curtain'); return c ? getComputedStyle(c).display + ' ' + c.style.transform : 'missing'; })()"), "path:", await ev("location.pathname")); await shot("curtain-300ms.png");
  await sleep(1600);
  console.log("after @1.9s:", await ev("(() => { const c = document.querySelector('.page-curtain'); return c ? getComputedStyle(c).display : 'missing'; })()"), "path:", await ev("location.pathname"), "h1:", await ev("document.querySelector('h1')?.textContent")); await shot("curtain-1900ms.png");
  cdp.close();
} catch (e) {
  console.error(e.message);
  failed = true;
} finally {
  chrome.kill();
}
process.exit(failed ? 1 : 0);
