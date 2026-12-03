"""End-to-end check of Sitara through real Telegram Web, as the owner's account (a customer's view).
    python -I bots/sitara/e2e_tg.py [--bot sitara_siteblitz_bot] [--out E:/Temp/SiteBlitz/bots/sitara/data/e2e]
Uses the owner's logged-in Telegram Web profile (C:/Users/shiva/.tg-automation/tg-web) - nothing from it is copied
or printed. Sends a scripted conversation, taps the inline buttons, and screenshots every state.
"""
import argparse
import re
import sys
import time
from pathlib import Path
from playwright.sync_api import sync_playwright

sys.stdout.reconfigure(encoding="utf-8", errors="replace")
PROFILE = Path(r"C:\Users\shiva\.tg-automation\tg-web")


def log(msg):
    print(f"{time.strftime('%H:%M:%S')} {msg}", flush=True)


class Chat:
    def __init__(self, pg, out):
        self.pg, self.out, self.n, self.prefix = pg, out, 0, ""

    def sig(self):
        bubbles = self.pg.locator(".bubble.is-in")
        texts = self.pg.locator(".bubble.is-in").all_inner_texts()
        return (bubbles.count(), texts[-1][-120:] if texts else "")

    def wait_new(self, before, timeout=150, settle=6, want=None):
        """Wait until incoming bubbles change, then until nothing new arrives for `settle` s (multi-bubble replies)."""
        t0 = time.time()
        while time.time() - t0 < timeout:
            self.pg.wait_for_timeout(1000)
            if self.sig() != before:
                break
        else:
            raise TimeoutError("no reply")
        last, quiet = self.sig(), 0
        while quiet < settle and time.time() - t0 < timeout:
            self.pg.wait_for_timeout(1000)
            now = self.sig()
            quiet = quiet + 1 if now == last else 0
            last = now
            if want and quiet >= 1 and not self.pg.locator(want).count():
                quiet = 0
        return round(time.time() - t0, 1)

    def send(self, text):
        box = self.pg.locator(".input-message-input").first
        box.click()
        self.pg.keyboard.type(text, delay=15)
        self.pg.keyboard.press("Enter")

    def say(self, text, **kw):
        before = self.sig()
        self.send(text)
        s = self.wait_new(before, **kw)
        log(f"> {text!r}  replied in {s}s")
        return s

    def tap(self, label, **kw):
        btn = self.pg.locator(".reply-markup-button").filter(has_text=re.compile(re.escape(label), re.I)).last
        btn.wait_for(timeout=20000)
        before = self.sig()
        btn.click()
        s = self.wait_new(before, **kw)
        log(f"[tap] {label}  replied in {s}s")
        return s

    def shot(self, name):
        self.n += 1
        p = self.out / f"{self.prefix}{self.n:02d}-{name}.png"
        self.pg.wait_for_timeout(1200)
        self.pg.screenshot(path=str(p))
        log(f"shot {p.name}")

    def last_in(self, k=3):
        return [t.strip()[:300] for t in self.pg.locator(".bubble.is-in").all_inner_texts()[-k:]]


OWNER_CHAT = 5589536490
DB = r"E:\Temp\SiteBlitz\bots\sitara\data\sitara.db"


def reset_chat(cid=OWNER_CHAT):
    """Fresh customer state for the owner's test chat. Orders and messages are detached (chat_id = -id), never deleted:
    order ids come from COUNT(*). The memory card, preview flag and price-talk state are cleared."""
    import sqlite3
    db = sqlite3.connect(DB, timeout=15)
    db.execute("UPDATE orders SET chat_id = -chat_id WHERE chat_id = ?", (cid,))
    db.execute("UPDATE messages SET chat_id = -chat_id WHERE chat_id = ?", (cid,))
    db.execute("UPDATE people SET card = '{}', preview_sent = 0, voice_pref = 0, stopped = 0, paused = 0 WHERE chat_id = ?", (cid,))
    db.execute("DELETE FROM kv WHERE key IN (?, ?)", (f"nego:{cid}", f"followup:{cid}"))
    db.commit()
    db.close()
    log("reset owner chat (orders + messages detached, card cleared)")


def latest_order(cid=OWNER_CHAT):
    import sqlite3
    db = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)
    row = db.execute("SELECT id FROM orders WHERE chat_id = ? ORDER BY created DESC LIMIT 1", (cid,)).fetchone()
    db.close()
    return row[0] if row else None


FALLBACK = ("Aapka message mil gaya", "Got your message", "આપનો મેસેજ", "आपका मैसेज")


def db_msgs(cid=OWNER_CHAT):
    import sqlite3
    db = sqlite3.connect(f"file:{DB}?mode=ro", uri=True)
    rows = db.execute("SELECT role, text FROM messages WHERE chat_id = ? ORDER BY id", (cid,)).fetchall()
    db.close()
    return rows


def wait_db(before, timeout=240, settle=6, want=None):
    """Wait until Sitara stored a new real reply (not the fallback line) after `before` messages, then until nothing new
    is stored for `settle` s. `want`: a substring the new assistant text must contain. Returns seconds."""
    t0 = time.time()
    while time.time() - t0 < timeout:
        time.sleep(1.5)
        new = [t for r, t in db_msgs()[before:] if r == "assistant" and not t.startswith(FALLBACK)]
        if new and (not want or any(want in t for t in new)):
            break
    else:
        raise TimeoutError("no stored reply")
    n, quiet = len(db_msgs()), 0
    while quiet < settle and time.time() - t0 < timeout:
        time.sleep(1)
        m = len(db_msgs())
        quiet = quiet + 1 if m == n else 0
        n = m
    return round(time.time() - t0, 1)


def say_db(c, text, **kw):
    before = len(db_msgs())
    c.send(text)
    s = wait_db(before, **kw)
    log(f"> {text!r}  stored reply after {s}s")
    for r, t in db_msgs()[before:]:
        log(f"   [{r}] {t[:500]}")
    return s


def tap_db(c, label, **kw):
    btn = c.pg.locator(".reply-markup-button").filter(has_text=re.compile(re.escape(label), re.I)).last
    btn.wait_for(timeout=30000)
    before = len(db_msgs())
    btn.click()
    s = wait_db(before, **kw)
    log(f"[tap] {label}  stored after {s}s")
    for r, t in db_msgs()[before:]:
        log(f"   [{r}] {t[:500]}")
    return s


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--bot", default="sitara_siteblitz_bot")
    ap.add_argument("--out", default=r"E:\Temp\SiteBlitz\bots\sitara\data\e2e")
    ap.add_argument("--part", default="all", help="all | chat | order | voice")
    a = ap.parse_args()
    out = Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as p:
        try:
            ctx = p.chromium.launch_persistent_context(str(PROFILE), channel="msedge", headless=False,
                                                       viewport={"width": 900, "height": 1000})
        except Exception as e:
            if "existing browser session" in str(e) or "already in use" in str(e):
                log("profile busy")
                sys.exit(3)
            raise
        pg = ctx.pages[0] if ctx.pages else ctx.new_page()
        pg.goto(f"https://web.telegram.org/k/#@{a.bot}")
        pg.locator(".input-message-input").first.wait_for(timeout=40000)
        pg.wait_for_timeout(3000)
        c = Chat(pg, out)
        c.prefix = a.part + "-"
        try:
            if a.part in ("all", "chat"):
                c.say("/start", settle=4)
                c.shot("start")
                c.say("Namaste! mera beauty parlour hai, Saanjh Beauty Salon, Alkapuri Vadodara me. bridal makeup sabse zyada karte hai", settle=10, timeout=200)
                c.shot("first-reply")
                # The preview image follows the text reply; wait for a photo bubble.
                t0 = time.time()
                while time.time() - t0 < 150 and not pg.locator(".bubble.is-in .media-photo").count():
                    pg.wait_for_timeout(1500)
                pg.wait_for_timeout(4000)
                c.shot("preview")
                log("last: " + " || ".join(c.last_in()))
            if a.part in ("all", "order"):
                c.tap("order", settle=3)
                c.shot("packages")
                c.tap("Business", settle=4)
                c.shot("order-card")
                c.tap("Confirm", settle=6)
                c.shot("confirmed")
                try:
                    pg.locator(".reply-keyboard button, .reply-keyboard .btn").filter(has_text=re.compile("Abhi nahi|Not now", re.I)).first.click(timeout=5000)
                    pg.wait_for_timeout(2500)
                except Exception:
                    pass
                c.say("/status", settle=4)
                c.shot("status")
            if a.part in ("all", "voice"):
                c.say("ek baat batao, aap real insaan ho ya bot?", settle=6)
                c.shot("ai-question")
                c.say("/voice", settle=5)
                c.say("accha, website ka balance payment kab dena hota hai?", settle=8, timeout=200)
                c.shot("voice-reply")
                c.say("/voice", settle=3)
            if a.part == "v2":
                # 2026-12-01 rework: preview album + scrolling video, objection, order, real order facts, Gemini voice.
                c.say("/start", settle=4)
                c.shot("start")
                t0 = time.time()
                c.say("Namaste! mera beauty parlour hai, Saanjh Beauty Salon, Alkapuri Vadodara me. bridal makeup sabse zyada karte hai", settle=8, timeout=200)
                c.shot("first-reply")
                while time.time() - t0 < 180 and not pg.locator(".bubble.is-in video, .bubble.is-in .media-video").count():
                    pg.wait_for_timeout(1500)
                log(f"preview video after {round(time.time() - t0, 1)}s")
                pg.wait_for_timeout(5000)
                c.shot("preview")
                c.say("accha laga, par yeh mehenga to nahi padega? Instagram pe bhi to customer aate hai", settle=8, timeout=200)
                c.shot("objection")
                c.tap("order", settle=3)
                c.tap("Business", settle=4)
                c.tap("Confirm", settle=6)
                try:
                    pg.locator(".reply-keyboard button, .reply-keyboard .btn").filter(has_text=re.compile("Abhi nahi|Not now", re.I)).first.click(timeout=5000)
                    pg.wait_for_timeout(2500)
                except Exception:
                    pass
                c.shot("confirmed")
                c.say("Advance kitna dena hai aur website kab tak live hogi?", settle=8, timeout=200)
                c.shot("order-facts")
                c.say("/voice", settle=6, timeout=120)
                t1 = time.time()
                before = pg.locator(".bubble.is-in audio-element, .bubble.is-in .audio").count()
                c.send("theek hai, aur kya kya chahiye aapko mujhse?")
                while time.time() - t1 < 150 and pg.locator(".bubble.is-in audio-element, .bubble.is-in .audio").count() <= before:
                    pg.wait_for_timeout(1000)
                log(f"voice note after {round(time.time() - t1, 1)}s")
                pg.wait_for_timeout(3000)
                c.shot("voice-reply")
                c.say("/voice", settle=3)
            if a.part == "d25":
                # D25: the friend's real chat (2026-12-01), then order at the special price, payment step, and a
                # founder status line via /st. Needs a fresh customer card for the owner's chat (reset first).
                c.say("/start", settle=4)
                c.shot("start")
                times = []
                for msg in ["Mujhe kya aap pricing bata sakte ho", "Price to batao pahle kya haii", "But ye pricing to jyada haii bht",
                            "Pricing bht jyada hai ye main is price pe kyun banawau mujhe isse Kam me ban ja raha hai",
                            "But mujhe ye 7999 hi jyada lag raha haii", "Accha but mujhe reason to batao ki pricing itni jyada kyun haii",
                            "Mujhe isse bhi kam price main kahin or bana ke de rahe hain"]:
                    times.append(c.say(msg, settle=8, timeout=200))
                    c.shot("nego")
                    log("   < " + " || ".join(c.last_in(3)))
                log(f"reply times: {times}")
                c.say("theek hai 6999 wala Launch karte hai", settle=8, timeout=200)
                c.shot("go-ahead")
                c.say("/packages", settle=4)
                c.shot("packages-special")
                c.tap("Launch", settle=5)
                c.shot("order-card")
                c.tap("Confirm", settle=8)
                c.shot("confirmed")
                ids = re.findall(r"SB-\d+", " ".join(pg.locator(".bubble").all_inner_texts()))
                oid = ids[-1] if ids else None
                log(f"order id {oid}")
                c.say("payment kaise karna hai aur kitna?", settle=8, timeout=200)
                c.shot("payment-question")
                if oid:
                    c.say(f"/st {oid} Aapka design direction kal shaam tak ready ho jayega, hum yahin bhejenge", settle=10, timeout=200)
                    c.shot("status-line")
                    c.say("accha toh design kab tak aayega?", settle=8, timeout=200)
                    c.shot("status-followup")
            if a.part == "quote":
                # D25: custom work priced by the founder with /quote, presented by Sitara, accepted with one tap.
                c.say("mujhe online saree bechne ke liye website chahiye, payment bhi online lena hai, 40 sarees hai", settle=8, timeout=200)
                c.shot("custom-ask")
                c.say("/packages", settle=4)
                c.tap("Custom", settle=5)
                c.tap("Confirm", settle=8)
                c.shot("custom-confirmed")
                # The custom confirmation shows no order id; read the newest order of this chat (read-only).
                import sqlite3
                db = sqlite3.connect("file:E:/Temp/SiteBlitz/bots/sitara/data/sitara.db?mode=ro", uri=True)
                row = db.execute("SELECT id, state FROM orders WHERE chat_id = 5589536490 ORDER BY created DESC LIMIT 1").fetchone()
                db.close()
                oid = row[0] if row and row[1] == "quote" else None
                log(f"order id {oid}")
                if oid:
                    c.say(f"/quote {oid} 35000 Online saree shop: 40 products, online payment, 15 working days after we have everything", settle=12, timeout=200)
                    c.shot("quote-presented")
                    c.say("isme discount milega kya?", settle=8, timeout=200)
                    c.shot("quote-discount")
                    c.tap("Accept", settle=8)
                    c.shot("quote-accepted")
            if a.part == "pay":
                # UPI step: order Launch, confirm, the QR + UPI ID + exact amount must arrive.
                c.say("/packages", settle=4)
                c.tap("Launch", settle=5)
                c.tap("Confirm", settle=10)
                c.shot("upi")
                c.say("payment kaise karu?", settle=8, timeout=200)
                c.shot("upi-question")
            if a.part == "accept":
                c.tap("Accept", settle=8, timeout=120)
                c.shot("quote-accepted")
            if a.part in ("beast", "beast-in"):
                # 2026-12-02 rebuild: Indian owner (Roman Hindi, Surat): style, Launch price + new inclusions, preview time.
                reset_chat()
                c.prefix = "beast-in-"
                t0 = time.time()
                before = len(db_msgs())
                say_db(c, "Namaste! mera beauty parlour hai, Saanjh Beauty Salon, Adajan, Surat me. bridal makeup sabse zyada karte hai", settle=4)
                c.shot("first-reply")
                wait_db(before, timeout=300, settle=2, want="[sent the homepage preview")
                log(f"PREVIEW stored after {round(time.time() - t0, 1)}s (from the first message)")
                pg.wait_for_timeout(6000)
                c.shot("preview")
                say_db(c, "Launch package me kya kya milega aur price kya hai?", settle=6)
                c.shot("launch-price")
            if a.part in ("beast", "beast-ae"):
                # Foreign owner (English, Dubai): US$ tier, no rupees, Confirm -> payment-link alert -> /paylink.
                # Needs the bot started with SITARA_SELF_ALERTS=1 (the owner is admin and customer in one chat).
                reset_chat()
                c.prefix = "beast-ae-"
                t0 = time.time()
                before = len(db_msgs())
                say_db(c, "Hi, I run a bakery called Crumb & Co in Dubai Marina. How much would a website cost?", settle=4)
                c.shot("price")
                txt = " ".join(t for r, t in db_msgs()[before:] if r == "assistant")
                log("RUPEE FOUND" if "₹" in txt else "no rupees in the price reply")
                try:
                    wait_db(before, timeout=300, settle=2, want="[sent the homepage preview")
                    log(f"preview stored after {round(time.time() - t0, 1)}s")
                except TimeoutError:
                    log("no preview (not promised)")
                pg.wait_for_timeout(6000)
                c.send("/packages")
                pg.wait_for_timeout(6000)
                c.shot("packages")
                tap_db(c, "Launch", settle=3, want="[showed order summary")
                c.shot("order-card")
                tap_db(c, "Confirm", settle=6, want="[order ")
                pg.wait_for_timeout(4000)
                c.shot("confirmed-alert")
                oid = latest_order()
                log(f"order id {oid}")
                if oid:
                    before = len(db_msgs())
                    c.send(f"/paylink {oid} https://example.com/test-link")
                    wait_db(before, timeout=120, settle=3, want="[sent payment link")
                    for r, t in db_msgs()[before:]:
                        log(f"   [{r}] {t[:300]}")
                    pg.wait_for_timeout(4000)
                    c.shot("paylink")
            if a.part == "beast-ae-price":
                # Re-test after the fix: the FIRST message from Dubai must get US$, not rupees.
                reset_chat()
                c.prefix = "beast-ae-retest-"
                before = len(db_msgs())
                say_db(c, "Hi, I run a bakery called Crumb & Co in Dubai Marina. How much would a website cost?", settle=4)
                c.shot("price")
                txt = " ".join(t for r, t in db_msgs()[before:] if r == "assistant")
                log("RUPEE FOUND" if "₹" in txt else ("US$ OK" if "US$" in txt else "no price"))
            if a.part == "beast-shot":
                # Screenshot of the newest state only (the preview that just arrived), no message sent.
                c.prefix = "beast-ae-retest-"
                pg.wait_for_timeout(5000)
                c.shot("preview")
            if a.part == "beast-final":
                # Owner review re-test: Dubai first reply (no AI self-label, hint on its own amount, price + value + preview).
                reset_chat()
                before = len(db_msgs())
                say_db(c, "Hi, I run a bakery called Crumb & Co in Dubai Marina. How much would a website cost?", settle=4)
                pg.wait_for_timeout(2500)
                pg.screenshot(path=str(out / "beast-ae-final-01.png"))
                log("shot beast-ae-final-01.png")
                txt = " ".join(t for r, t in db_msgs()[before:] if r == "assistant")
                log("RUPEE FOUND" if "₹" in txt else "no rupees")
                log("AI LABEL FOUND" if re.search(r"AI|bot|assistant", txt) else "no AI label")
            if a.part in ("beast", "beast-st"):
                # Founder status line via /st on the latest order -> Sitara relays it and answers a follow-up.
                c.prefix = "beast-st-"
                oid = latest_order()
                log(f"order id {oid}")
                if oid:
                    say_db(c, f"/st {oid} Design direction will be ready tomorrow evening, we will share it here.", settle=6)
                    c.shot("status-line")
                    say_db(c, "Great, so when will I see the design and what do I need to send you?", settle=6)
                    c.shot("status-followup")
            if a.part == "friend":
                # 2026-12-03: the owner's friend's two real failures, live. Fails on any holding line stored for the chat.
                reset_chat()
                c.prefix = "friend-"
                before_all = len(db_msgs())
                timings = []
                for msg in ["Hi, mera boutique hai Navsari me, website ka price kya hai?", "price jyada hai",
                            "advance payment kyu du? main aap pe trust kaise karu?"]:
                    before = len(db_msgs())
                    timings.append(say_db(c, msg, settle=6, timeout=200))
                    c.shot(f"t{len(timings)}")
                    # The preview record is stored as an assistant row too: wait for it, so the next message's reply
                    # is not mistaken for this one (first run 2026-12-03 sent the trust question early).
                    if any(re.search(r"preview[^.!?]{0,40}(bana rahi|bhej rahi|aa jayega|on its way)", t, re.I) for r, t in db_msgs()[before:] if r == "assistant") \
                            and not any(t.startswith("[sent the homepage preview") for r, t in db_msgs()[before:]):
                        try:
                            wait_db(before, timeout=150, settle=2, want="[sent the homepage preview")
                        except TimeoutError:
                            log("no preview stored within 150 s")
                held = [t for r, t in db_msgs()[before_all:] if r == "assistant" and t.startswith(FALLBACK)]
                log(f"FRIEND timings {timings} s · holding lines stored: {len(held)}")
                if held:
                    raise SystemExit("holding line reached the customer")
            if a.part == "admin":
                # Needs the bot started with SITARA_SELF_ALERTS=1 (the owner is admin and customer in one chat).
                c.say("/orders", settle=4)
                c.shot("orders-alert")
                c.tap("Advance received", settle=8, timeout=120)
                c.shot("stage-update")
            log("last: " + " || ".join(c.last_in()))
        finally:
            ctx.close()


if __name__ == "__main__":
    main()
