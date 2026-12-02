# Context: SiteBlitz and Sitara (shared by every round in this folder)

SiteBlitz is a small web studio based in Gujarat, India. It builds websites for owner-run local businesses
(salons, clinics, restaurants, cafes, shops, coaching / tutors, gyms, trades, small service firms).
Packages (India, INR, final prices): Launch = 1 page, Rs 7,999, ready 2 working days after content is ready;
Business = 3 pages, Rs 17,999, 7 working days; Custom = e-commerce, bookings, more pages, quoted.
For businesses outside India no price is quoted in chat yet; the founders send it in writing.

Sitara is SiteBlitz's AI advisor on Telegram (and later WhatsApp). The customer writes first. Sitara answers in the
customer's own language (text or voice note), remembers them, and sends a FREE preview of their own homepage
(3 phone screenshots + a short scrolling video) built from their business name, type and city. Then she can take the
order. She must feel like a real, warm human advisor, never a script.

The owner's new goal (2026-12-02): Sitara must adapt to the person's country, and inside India to the state and city:
tone, formality, how they address people, what they believe about websites, what convinces them, what a website must
show to sell there, and the design taste of the preview. The owner's own unresearched example: "India = price-sensitive,
wants it to look good at first glance, minimal. Japan = pays more but wants information-dense pages." Test that example;
do not just agree with it.

From the business type plus the place, Sitara should infer the target audience herself and ask the customer about
their target audience at most once ("if you tell me who your customers are, I can guide you better").

The preview renderer will pick one of four design density families per market:
- minimal: few words, one big photo, one clear call to action, lots of space.
- balanced: hero + 3-4 short sections (services, why us, reviews, contact).
- dense: many sections, tables of prices / hours / menu, maps, FAQ, credentials, small type, more text above the fold.
- premium: restrained luxury - large imagery, serif accents, dark or neutral palette, few words, high price signal.

Data we hold (our own dataset of business listings with a website URL field): the countries with the most listed
businesses that have NO website URL are, in order: US, Brazil, India, Mexico, Thailand, Italy, Indonesia, France,
Japan, Turkiye, Germany, Vietnam, Spain, UK, Philippines, Taiwan, Malaysia, Argentina, Colombia, Poland.
Share without a website URL: US 22%, Brazil 67%, India 60%, Mexico 75%, Thailand 84%, Indonesia 78%, Philippines 80%,
Japan 41%, Germany 25%, UK 26%, Vietnam 67%, Malaysia 73%, Taiwan 72% (listing coverage differs by country).
