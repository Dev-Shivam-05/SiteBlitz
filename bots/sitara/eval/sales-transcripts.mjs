// Five scripted multi-turn chats through Sitara's real reply path, for the sales-mind debate (2026-12-05, round 4):
// the person's lines are fixed, her replies are live; the card grows with store.mergeCard like the bot does, and a
// make_preview action adds the "[sent the homepage preview ...]" line the bot writes to history. No judge: the point
// is a transcript a human (or ChatGPT) can read turn by turn.
// Usage: node bots/sitara/eval/sales-transcripts.mjs [--brain <dir with brain.mjs>] [--only id,id]
// Output: eval/out/transcripts-<time>.md
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { pathToFileURL, fileURLToPath } from "node:url";
import { resolve, dirname } from "node:path";
const here = dirname(fileURLToPath(import.meta.url));
const envFile = resolve(here, "../.env");
if (existsSync(envFile)) for (const line of readFileSync(envFile, "utf8").split(/\r?\n/)) {
  const m = line.match(/^([A-Z0-9_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].trim();
}
const args = process.argv.slice(2);
const arg = (k, d = null) => (args.includes(k) ? args[args.indexOf(k) + 1] : d);
const brainDir = resolve(here, "..", arg("--brain", "."));
const { replyBounded, CARD_FIELDS } = await import(pathToFileURL(resolve(brainDir, "brain.mjs")));
const { withLookUp } = await import(pathToFileURL(resolve(brainDir, "research.mjs")));
const { mergeCard } = await import(pathToFileURL(resolve(brainDir, "store.mjs")));
const only = arg("--only") ? arg("--only").split(",") : null;

// Fictional people (the same fixtures as sales-cases.mjs).
const CHATS = [
  { id: "owner-smalltalk-intro", note: "The owner's live chat shape: AI engineer, card known, small talk, then asks her to introduce herself.",
    card: { lang_key: "hiR", name: "Arjun", business_name: "Arjun", business_type: "portfolio", role: "AI Engineer", person_type: "individual",
      wants: "portfolio site", goal: "portfolio site", audience: "recruiters and potential clients", city: "India", country: "India", facts: ["arjunbuilds.com"], interest: "warm" },
    lines: ["Hi", "Kese ho ?", "Thik chal raha hai abhi job se aya hun..", "Na wahi routine", "Accha aap khud ko introduce nhi karoge ?", "Hmm interesting. Mere jaise logo ke liye kya kar sakte ho?"] },
  { id: "salon-new", note: "A new salon owner who wants a website from message 1.",
    card: {}, lines: ["Hello", "Mujhe apne salon ke liye website chahiye", "Vadodara me hai, naam Saanjh Beauty Salon", "Haan bana do preview", "Nice hai", "Kitne ka padega?"] },
  { id: "fresher-price-first", note: "A fresher who asks the price first, then says it is too much.",
    card: {}, lines: ["portfolio website kitne ki banti hai?", "bahut jyada hai yaar", "main student hu, final year B.Tech", "placement ke liye chahiye tha", "accha theek hai, sochta hu"] },
  { id: "bot-hostile-then-cafe", note: "Starts hostile about bots, then turns to a real need.",
    card: {}, lines: ["tum bot ho kya?", "mujhe kisi insaan se baat karni hai", "theek hai. mera ek cafe hai Surat me", "Instagram pe hi orders aate hai, website ki kya zaroorat?", "hmm. kitna time lagta hai?"] },
  { id: "returning-friend-said-no", note: "A returning home baker who already said 'abhi website nahi chahiye' and now chats as a friend.",
    card: { lang_key: "hiR", name: "Nidhi", business_name: "Meetha by Nidhi", business_type: "home bakery", city: "Surat", country: "India", person_type: "business",
      channels: ["Instagram"], audience: "families ordering birthday cakes", interest: "cold", facts: ["said abhi website nahi chahiye on 2 Dec"] },
    history: [{ role: "user", text: "abhi website nahi chahiye, baad me dekhenge" }, { role: "assistant", text: "Bilkul Nidhi ji, koi jaldi nahi 😊" }],
    lines: ["Hii Sitara", "aaj 3 cake orders the, thak gayi", "haan bas Diwali ki taiyari", "tum batao kya chal raha", "achha chalo bye"] },
];

const md = [`# Sitara sample transcripts - ${new Date().toISOString()} - brain ${arg("--brain", ".")}`, ""];
for (const c of (only ? CHATS.filter((x) => only.includes(x.id)) : CHATS)) {
  let card = { ...c.card };
  const history = [...(c.history || [])];
  let previewSent = false;
  md.push(`## ${c.id}`, `_${c.note}_`, "");
  console.log(`== ${c.id}`);
  for (const text of c.lines) {
    const t0 = Date.now();
    let r, err = null;
    try {
      r = await withLookUp({ userText: text, kind: "text", card, history, tgName: "Test", previewSent, isFirst: !history.length }, replyBounded);
    } catch (e) { err = String(e?.message || e); }
    const ms = Date.now() - t0;
    const out = r?.out || {};
    const bubbles = out.bubbles || (err ? [`(error: ${err})`] : []);
    md.push(`**Them:** ${text}`, "");
    for (const b of bubbles) md.push(`> **Sitara:** ${b.replace(/\n/g, " / ")}`, ">");
    md.push(`_${ms} ms, path ${r?.path}, move ${out.move || "-"}, actions ${(out.actions || []).join(",") || "-"}_`, "");
    console.log(`  them: ${text}\n  her (${ms} ms ${r?.path} ${out.move || "-"}): ${bubbles.join(" / ")}`);
    history.push({ role: "user", text });
    history.push({ role: "assistant", text: bubbles.join(" / ") });
    card = mergeCard(card, out.card || {}, CARD_FIELDS);
    if ((out.actions || []).includes("make_preview") && card.business_name && !previewSent) {
      previewSent = true;
      history.push({ role: "assistant", text: `[sent the homepage preview (3 phone screens + a scrolling video) for ${card.business_name}]` });
      md.push(`_[code: sent the homepage preview for ${card.business_name}]_`, "");
    }
  }
}
mkdirSync(resolve(here, "out"), { recursive: true });
const file = resolve(here, "out", `transcripts-${new Date().toISOString().slice(0, 19).replace(/:/g, "-")}.md`);
writeFileSync(file, md.join("\n"));
console.log(`\nwrote ${file}`);
