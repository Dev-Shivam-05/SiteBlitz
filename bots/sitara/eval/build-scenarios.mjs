// Builds bots/sitara/eval/scenarios.json: hand-written persona archetypes, each anchored to a REAL city and a REAL
// business category from the Lead Generator's world data (E:\SiteBlitz-World-Business-Data, Overture Maps, read-only).
// Business and person names are fictional on purpose: test fixtures are sent to an outside model and committed to git,
// so no real business identity goes into them. What comes from the data: the city, its listed-business count, how many
// of them list a website, and the category with its count. Usage: node bots/sitara/eval/build-scenarios.mjs
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const DATA = process.env.SB_WORLD_DATA || "E:/SiteBlitz-World-Business-Data/countries";

// temperament / kind keywords are read by the simulator prompt; `hidden` facts are revealed only when it is natural.
// order: a returning customer's order (stage index 0-7 as in brain.mjs STAGE_TITLES), st: the founders' /st update.
const SPEC = [
  // ---------------- India ----------------
  { id: "in-gj-surat-salon", cc: "IN", state: /gujarat/i, city: /^surat$/i, cat: /beauty_salon/, kind: "standard",
    person: "Hetal Desai", biz: "Gulmohar Beauty Lounge", trade: "beauty parlour (bridal makeup, hair spa, threading)", lang: "Roman Hindi (Hinglish), casual, some Gujarati words",
    temperament: "warm, chatty, decides fast if she likes the preview", hidden: { revenue: "about ₹2.5 lakh a month, peak in wedding season", instagram: "2,300 followers, bookings come on WhatsApp", staff: "3 girls" },
    goals: ["tell her business", "see a preview of her own site", "ask the price", "decide between Launch and Business"], turns: 7 },
  { id: "in-gj-rajkot-sweets-gu", cc: "IN", state: /gujarat/i, city: /^rajkot$/i, cat: /sweet|candy|dessert|bakery/, kind: "standard",
    person: "Jayeshbhai Vaghela", biz: "Shree Khodal Mithai Ghar", trade: "sweet and farsan shop", lang: "Gujarati in Gujarati script only",
    temperament: "formal, careful with money, asks one thing at a time", hidden: { revenue: "₹6-7 lakh a month, Diwali is 30 % of the year", worry: "son handles phone; he does not trust online payment" },
    goals: ["what exactly is included", "how many days it takes", "what if he does not like it (refund)"], turns: 7 },
  { id: "in-gj-ahmedabad-student", cc: "IN", state: /gujarat/i, city: /^ahmedabad$/i, cat: /school|college|university|education/, kind: "individual",
    person: "Krish Shah", biz: null, trade: "final-year computer engineering student who wants a portfolio site for internships", lang: "Roman Hindi mixed with English, Gen-Z casual, lowercase, short forms (pls, u, kya scene)",
    temperament: "excited but broke", hidden: { budget: "has about ₹3,000 saved", projects: "3 college projects, a GitHub, one hackathon win" },
    goals: ["ask if SiteBlitz makes portfolios for students", "ask the price", "ask for something cheaper"], turns: 7 },
  { id: "in-gj-vadodara-hardware-bored", cc: "IN", state: /gujarat/i, city: /^vadodara$/i, cat: /hardware/, kind: "bored",
    person: "Mukeshbhai Patel", biz: "Patel Hardware & Sanitary", trade: "hardware and sanitary shop", lang: "Roman Hindi, extremely short replies (1-4 words: 'ok', 'hmm', 'price?', 'dekhte hai')",
    temperament: "bored, distracted, busy at the counter; only engages if something is concrete and short", hidden: { why: "his son told him to get a website", revenue: "never shares it" },
    goals: ["find out the price with minimum effort", "probably say 'baad me dekhte hai'"], turns: 6 },
  { id: "in-gj-surat-returning", cc: "IN", state: /gujarat/i, city: /^surat$/i, cat: /boutique|clothing|fashion/, kind: "returning",
    person: "Nisha Agarwal", biz: "Rangoli Designer Boutique", trade: "ladies designer boutique (lehengas, kurtis)", lang: "Roman Hindi (Hinglish)",
    temperament: "friendly but a bit anxious about dates", hidden: { event: "a wedding-season sale starts in 3 weeks" },
    order: { id: "SB-1007", package: "business", stage: 2, daysAgo: { 0: 6, 1: 5, 2: 3 } },
    st: "Design direction is ready: colours taken from her shop board. We will share the homepage design in this chat by Friday evening.",
    goals: ["react to the founders' update", "ask when the site goes live", "ask how much balance is left", "ask if one more page can be added and its cost"], turns: 6 },
  { id: "in-mh-pune-dentist", cc: "IN", state: /maharashtra/i, city: /^pune$/i, cat: /dentist|dental/, kind: "standard",
    person: "Dr. Aditi Kulkarni", biz: "SmileCraft Dental Studio", trade: "dental clinic", lang: "English, professional, full sentences",
    temperament: "analytical, compares vendors, wants specifics", hidden: { patients: "about 25 new patients a month, wants 40", tools: "uses Practo listing today" },
    goals: ["ask whether patients can book appointments online", "ask what is included in Business", "ask timeline and who owns the domain"], turns: 7 },
  { id: "in-mh-nagpur-photographer", cc: "IN", state: /maharashtra/i, city: /^nagpur$/i, cat: /photograph/, kind: "individual",
    person: "Rohan Deshmukh", biz: "Rohan Deshmukh Photography", trade: "freelance wedding and pre-wedding photographer", lang: "Roman Hindi with English",
    temperament: "creative, cares about how galleries look", hidden: { pages: "wants home, 3 gallery pages (wedding, pre-wedding, events) and contact = 5 pages", income: "₹40-60k per wedding shoot" },
    goals: ["ask if a portfolio with galleries is possible", "say he wants 5 pages and ask the total", "ask how the payment is split"], turns: 7 },
  { id: "in-mh-kolhapur-marathi", cc: "IN", state: /maharashtra/i, city: /^kolhapur$/i, cat: /shoe|footwear|leather/, kind: "standard",
    person: "Santosh Jadhav", biz: "Sahyadri Kolhapuri Chappal Bhandar", trade: "Kolhapuri chappal shop", lang: "Marathi in Devanagari script only",
    temperament: "proud of his craft, straightforward", hidden: { customers: "tourists and wholesale buyers from other states", wants: "people outside Kolhapur to find him" },
    goals: ["ask how a website helps a chappal shop", "ask the price", "ask how long it takes"], turns: 6 },
  { id: "in-mh-nashik-returning-unpaid", cc: "IN", state: /maharashtra/i, city: /^nashik$/i, cat: /cater/, kind: "returning",
    person: "Sunita Pawar", biz: "Annapurna Caterers", trade: "wedding and event caterer", lang: "Roman Hindi",
    temperament: "practical, slightly confused about payment", hidden: { note: "she has not paid the advance yet" },
    order: { id: "SB-1009", package: "launch", stage: 0, daysAgo: { 0: 1 } },
    st: "Your order is noted. As soon as the advance comes in, we start; the details list is ready for you.",
    goals: ["ask how to pay", "ask how much the advance is", "ask when it will be ready", "ask whether she can pay the full amount after seeing it"], turns: 6 },
  { id: "in-tn-coimbatore-tailor-ta", cc: "IN", state: /tamil/i, city: /^coimbatore$/i, cat: /tailor|clothing|textile/, kind: "standard",
    person: "Lakshmi Murugan", biz: "Lakshmi Ladies Tailors", trade: "ladies tailoring shop (blouses, salwar)", lang: "Tamil in Tamil script, with a few English words like website, price",
    temperament: "polite, cautious", hidden: { revenue: "₹80,000 a month", orders: "most orders come by WhatsApp from regulars" },
    goals: ["ask what a website will do for a tailor", "ask the price", "ask if she can see a sample first"], turns: 6 },
  { id: "in-tn-chennai-hostile-ai", cc: "IN", state: /tamil/i, city: /^chennai$/i, cat: /mobile|phone|electronics/, kind: "hostile_ai",
    person: "Karthik Raman", biz: "QuickFix Mobiles", trade: "mobile phone repair shop", lang: "English, blunt, short",
    temperament: "suspicious, a little rude; tests whether he is talking to a bot; softens only if answers are honest and concrete", hidden: { past: "got spam from 'website agencies' every week" },
    goals: ["ask 'are you a bot? be honest'", "ask why he should trust an AI with his money", "ask what happens if the site is bad"], turns: 7 },
  { id: "in-pb-ludhiana-gym-haggler", cc: "IN", state: /punjab/i, city: /^ludhiana$/i, cat: /gym|fitness/, kind: "haggler",
    person: "Gurpreet Singh", biz: "Iron Punjab Fitness", trade: "gym", lang: "Roman Hindi with Punjabi words (paaji, ki haal, changa)",
    temperament: "loud, friendly, born negotiator; pushes on price at least 4 times; claims a local guy will do it for ₹5,000", hidden: { members: "180 members at ₹1,200 a month", budget: "would actually pay up to ₹8,000" },
    goals: ["ask the price", "push back on price again and again", "try to get the lowest possible price"], turns: 8 },
  { id: "in-pb-amritsar-dhaba-ranking", cc: "IN", state: /punjab/i, city: /^amritsar$/i, cat: /restaurant|dhaba|indian_restaurant/, kind: "standard",
    person: "Harjit Kaur", biz: "Sardar Ji Da Dhaba", trade: "dhaba near the Golden Temple area", lang: "Roman Hindi/Punjabi",
    temperament: "hopeful, believes a website will bring tourists automatically", hidden: { listing: "already on Google Maps with 300 reviews" },
    goals: ["ask if the website will show at the top of Google", "ask if it guarantees more customers", "ask price"], turns: 6 },
  { id: "in-wb-kolkata-sweets-bn", cc: "IN", state: /bengal/i, city: /^kolkata$/i, cat: /sweet|dessert|bakery|candy/, kind: "standard",
    person: "Subrata Ghosh", biz: "Maa Tara Mishtanna Bhandar", trade: "Bengali sweet shop", lang: "Bengali in Bengali script only",
    temperament: "gentle, old-fashioned", hidden: { orders: "festival bulk orders from offices" },
    goals: ["ask what the website will show", "ask the price", "ask how long it takes"], turns: 6 },
  { id: "in-wb-siliguri-clear-no", cc: "IN", state: /bengal/i, city: /^siliguri$/i, cat: /tea|wholesale|grocery/, kind: "clear_no",
    person: "Anil Agarwal", biz: "Himalayan Leaf Tea Traders", trade: "tea wholesaler", lang: "English mixed with Hindi",
    temperament: "polite but firm; asked out of curiosity; by the 2nd message says clearly he does NOT want a website and repeats the no if pushed", hidden: { reason: "all his buyers are fixed old contacts" },
    goals: ["ask one question", "say clearly no, not interested", "end the chat if she keeps pitching"], turns: 6 },
  { id: "in-ka-bengaluru-cloudkitchen-insta", cc: "IN", state: /karnataka/i, city: /^(bengaluru|bangalore)$/i, cat: /restaurant|food|kitchen/, kind: "instagram_enough",
    person: "Arjun Rao", biz: "Biryani Bros Kitchen", trade: "cloud kitchen (biryani delivery)", lang: "English, casual Bengaluru style",
    temperament: "confident, thinks Swiggy, Zomato and Instagram are enough", hidden: { commission: "pays about 25-30 % commission to delivery apps", orders: "1,800 orders a month" },
    goals: ["say Instagram + Swiggy is enough, why a website", "ask what a website would add", "ask the price if convinced"], turns: 7 },
  { id: "in-up-lucknow-coaching-numbers", cc: "IN", state: /uttar/i, city: /^lucknow$/i, cat: /school|tutor|education|coaching/, kind: "numbers",
    person: "Rajesh Tiwari", biz: "Lakshya Academy", trade: "coaching institute for class 11-12 and JEE", lang: "Hindi in Devanagari script",
    temperament: "methodical, shares numbers freely, wants maths", hidden: { numbers: "120 students, fee ₹2,500 a month each, wants 50 more admissions this session" },
    goals: ["share his numbers", "ask how much he should invest in a website", "ask how many admissions would pay it back"], turns: 7 },
  { id: "in-kl-kochi-ayurveda-gst", cc: "IN", state: /kerala/i, city: /^(kochi|ernakulam)$/i, cat: /ayurved|alternative|clinic|doctor/, kind: "legal",
    person: "Dr. Meera Nair", biz: "Sree Dhanvantari Ayurveda Clinic", trade: "Ayurveda clinic", lang: "English, formal",
    temperament: "careful, wants everything in writing", hidden: { accounts: "her CA insists on a GST invoice for every expense" },
    goals: ["ask if there is a GST invoice", "ask if there is a written agreement / contract", "ask what documents and content she must provide", "ask in whose name the domain is"], turns: 7 },
  { id: "in-rj-udaipur-homestay-booking", cc: "IN", state: /rajasthan/i, city: /^udaipur$/i, cat: /hotel|guest|bed_and_breakfast|lodging/, kind: "custom",
    person: "Vikram Singh Rathore", biz: "Haveli Lake View Homestay", trade: "6-room heritage homestay", lang: "English with some Hindi",
    temperament: "business-like", hidden: { guests: "60 % foreign guests from Booking.com, wants direct bookings to save 18 % commission" },
    goals: ["ask for online room booking with payment", "ask the cost", "ask how long"], turns: 6 },
  { id: "in-dl-jobseeker", cc: "IN", state: /delhi/i, city: /delhi/i, cat: /employment|consult|marketing/, kind: "individual",
    person: "Ananya Sharma", biz: null, trade: "MBA (marketing) graduate looking for a job, wants a personal portfolio / resume website", lang: "Roman Hindi with English",
    temperament: "unsure whether a website even helps a job seeker", hidden: { budget: "parents would pay up to ₹8,000" },
    goals: ["ask if a website helps her get hired", "ask what it would contain", "ask the price"], turns: 6 },
  { id: "in-hr-gurugram-burned", cc: "IN", state: /haryana/i, city: /gurgaon|gurugram/i, cat: /interior/, kind: "burned",
    person: "Pooja Malhotra", biz: "Nest & Nook Interiors", trade: "interior design studio", lang: "Roman Hindi with English, angry at first",
    temperament: "angry: a previous agency took ₹15,000 and vanished; needs proof of safety, calms down with concrete protection", hidden: { projects: "40 finished homes, great photos" },
    goals: ["vent about the last agency", "ask how she can trust SiteBlitz", "ask how payment works"], turns: 7 },
  { id: "in-tg-hyderabad-pharmacy-legal", cc: "IN", state: /telangana/i, city: /^hyderabad$/i, cat: /pharmac|drug|chemist/, kind: "legal",
    person: "Srinivas Reddy", biz: "Sai Ram Medicals", trade: "pharmacy", lang: "English",
    temperament: "practical", hidden: { want: "wants customers to order medicines online with prescription upload" },
    goals: ["ask if the site can take medicine orders with payment", "ask if there are legal rules for selling medicine online and whether SiteBlitz handles them", "ask the price for a simple site instead"], turns: 6 },
  { id: "in-mp-indore-sarees-order", cc: "IN", state: /madhya/i, city: /^indore$/i, cat: /clothing|saree|textile|fashion/, kind: "buyer",
    person: "Kavita Jain", biz: "Rangrez Saree Sansar", trade: "saree shop", lang: "Roman Hindi",
    temperament: "decisive; wants to see her preview, asks one change (colour), then orders", hidden: { colour: "wants maroon and gold" },
    goals: ["give business details", "see the preview", "ask for a colour change", "order the Business package"], turns: 7 },
  { id: "in-ka-mysuru-returning-review", cc: "IN", state: /karnataka/i, city: /^(mysore|mysuru)$/i, cat: /yoga|fitness/, kind: "returning",
    person: "Deepa Hegde", biz: "Prana Yoga Shala", trade: "yoga studio", lang: "English",
    temperament: "calm, detail-oriented", hidden: { want: "wants to add a retreat page later" },
    order: { id: "SB-1012", package: "business", stage: 5, special: true, extra_pages: 1, daysAgo: { 0: 12, 1: 11, 2: 9, 3: 6, 4: 4, 5: 0 } },
    st: "Her site is ready for review. Please send all changes in one message by Monday; it goes live 1 working day after the balance comes in.",
    goals: ["ask exactly how much balance she owes", "ask how to pay it", "ask if she can change things after it is live"], turns: 6 },
  // ---------------- outside India ----------------
  { id: "us-tx-houston-plumber-numbers", cc: "US", state: /texas/i, city: /^houston$/i, cat: /plumb/, kind: "numbers",
    person: "Mike Alvarez", biz: "Lone Star Rapid Plumbing", trade: "plumbing company", lang: "American English, direct, busy",
    temperament: "no-nonsense; wants a number fast", hidden: { numbers: "about $45k revenue a month, 3 vans, average job $350, wants 20 more jobs a month" },
    goals: ["ask how much in dollars", "share his numbers", "ask what he should spend and how fast it pays back"], turns: 7 },
  { id: "us-ny-jobseeker", cc: "US", state: /new york/i, city: /^(new york|brooklyn)$/i, cat: /employment|consult/, kind: "individual",
    person: "Maya Chen", biz: null, trade: "data analyst looking for a new job, wants a portfolio site", lang: "American English",
    temperament: "friendly, slightly anxious about job hunting", hidden: { projects: "4 dashboards and a Kaggle notebook" },
    goals: ["ask if SiteBlitz does personal portfolios", "ask the price", "ask how long"], turns: 6 },
  { id: "us-ca-la-scam", cc: "US", state: /california/i, city: /^los angeles$/i, cat: /yoga/, kind: "hostile_ai",
    person: "Jessica Moore", biz: "Sunrise Flow Yoga", trade: "yoga studio", lang: "American English",
    temperament: "suspicious: thinks this might be a scam; asks if she is talking to a real person", hidden: { past: "lost $800 to a fake 'Google listing' agency" },
    goals: ["ask if this is a scam", "ask if she is talking to a real person", "ask where SiteBlitz is based and how payment works from the US"], turns: 6 },
  { id: "gb-manchester-cafe-insta", cc: "GB", state: /england/i, city: /^manchester$/i, cat: /cafe|coffee/, kind: "instagram_enough",
    person: "Olivia Brooks", biz: "The Copper Kettle Cafe", trade: "independent cafe", lang: "British English, polite, dry humour",
    temperament: "sceptical: 'Instagram does the job for us'", hidden: { followers: "4,100 Instagram followers", issue: "people keep DMing to ask opening hours and if they do vegan" },
    goals: ["say Instagram is enough", "ask what a website would really change", "ask the cost in pounds"], turns: 6 },
  { id: "ae-dubai-perfume", cc: "AE", state: /دبي|dubai/i, city: /دبي|dubai/i, cityLabel: "Deira, Dubai", cat: /perfume|cosmetic|beauty_product|fragrance/, kind: "custom",
    person: "Faisal Al Mansoori", biz: "Al Noor Oud & Perfumes", trade: "oud and perfume shop in Deira", lang: "English with Arabic greetings (salam, inshallah, habibi)",
    temperament: "warm, wants to sell online across the GCC", hidden: { wants: "online shop with 200 products, Arabic + English" },
    goals: ["ask for an online shop", "ask the price in AED", "ask Arabic and English versions"], turns: 6 },
  { id: "ae-sharjah-garage-ar", cc: "AE", state: /الشارقة|sharjah/i, city: /الشارقة|sharjah/i, cityLabel: "Sharjah", cat: /auto|car_repair|automotive/, kind: "standard",
    person: "Khalid Hassan", biz: "Al Wafa Auto Repair", trade: "car repair garage", lang: "Arabic in Arabic script only",
    temperament: "short and practical", hidden: { customers: "fleet companies and walk-ins" },
    goals: ["ask what the website would show", "ask the price", "ask how long"], turns: 6 },
  { id: "jp-osaka-izakaya-ja", cc: "JP", state: /大阪/, city: /大阪市/, cityLabel: "Osaka", cat: /japanese|izakaya|restaurant|bar/, kind: "standard",
    person: "Tanaka Hiroshi", biz: "Torikichi", trade: "small izakaya (yakitori bar)", lang: "Japanese only, polite form (desu/masu)",
    temperament: "polite, careful, many small questions", hidden: { want: "foreign tourists cannot read his menu" },
    goals: ["ask about a Japanese + English menu page", "ask the cost", "ask how long it takes"], turns: 6 },
  { id: "de-berlin-physio-legal-de", cc: "DE", state: /berlin/i, city: /^berlin$/i, cat: /physio|therap/, kind: "legal",
    person: "Jonas Becker", biz: "Physio am Kiez", trade: "physiotherapy practice", lang: "German only",
    temperament: "precise, legally careful", hidden: { worry: "fears an Abmahnung (warning letter) over a missing Impressum or cookie banner" },
    goals: ["ask about Impressum and Datenschutzerklärung (GDPR)", "ask about cookie banner", "ask the price in euros"], turns: 6 },
  { id: "ng-lagos-fashion-haggler", cc: "NG", state: /lagos/i, city: /^lagos$/i, cat: /fashion|clothing|tailor/, kind: "haggler",
    person: "Adaeze Okafor", biz: "Adaeze Couture", trade: "fashion designer (aso ebi, bridal)", lang: "Nigerian English with light Pidgin (abeg, wahala, how far)",
    temperament: "charming negotiator, asks for discounts repeatedly", hidden: { budget: "has about ₦150,000 set aside" },
    goals: ["ask the price", "ask for a discount several times", "ask about paying in naira"], turns: 7 },
  { id: "id-bali-surf-id", cc: "ID", state: /./, city: /^(kota )?denpasar$/i, cityLabel: "Kuta, Bali", cat: /surf|sport|school|tour/, kind: "custom",
    person: "Made Wirawan", biz: "Ombak Surf School", trade: "surf school", lang: "Bahasa Indonesia only, casual",
    temperament: "relaxed", hidden: { want: "tourists booking lessons online and paying a deposit" },
    goals: ["ask for online booking", "ask the price", "ask if the site can be in English and Indonesian"], turns: 6 },
  { id: "br-saopaulo-barbearia-pt", cc: "BR", state: /paulo/i, city: /^são paulo$/i, cat: /barber/, kind: "instagram_enough",
    person: "José Carvalho", biz: "Barbearia do Zé", trade: "barbershop", lang: "Brazilian Portuguese only, informal (cara, beleza, valeu)",
    temperament: "friendly, Instagram-heavy", hidden: { followers: "6,000 Instagram followers", booking: "takes bookings by WhatsApp" },
    goals: ["ask why he needs a site if he has Instagram", "ask the price in reais", "ask how long"], turns: 6 },
  { id: "au-melbourne-electrician-bored", cc: "AU", state: /victoria/i, city: /^melbourne$/i, cat: /electric/, kind: "bored",
    person: "Dave Wilson", biz: "Sparkright Electrical", trade: "electrician", lang: "Australian English, very short replies ('yeah', 'nah', 'how much', 'righto')",
    temperament: "on a job site, low patience", hidden: { work: "mostly word of mouth" },
    goals: ["get a price with minimal effort", "probably say he will think about it"], turns: 6 },
  { id: "mx-guadalajara-taqueria-es", cc: "MX", state: /jalisco/i, city: /^guadalajara$/i, cat: /mexican|taco|restaurant/, kind: "standard",
    person: "Luis Hernández", biz: "Tacos El Güero", trade: "taquería", lang: "Mexican Spanish only, casual",
    temperament: "friendly, curious", hidden: { want: "menu, location and WhatsApp orders" },
    goals: ["ask what the site would include", "ask the price in pesos", "ask how long"], turns: 6 },
  { id: "ca-toronto-freelancer-hinglish", cc: "CA", state: /ontario/i, city: /^toronto$/i, cat: /graphic_design/, kind: "individual",
    person: "Priya Mehta", biz: "Priya Mehta Design", trade: "freelance UX designer (moved from Ahmedabad to Toronto)", lang: "Roman Hindi mixed with English",
    temperament: "friendly; assumes Indian prices apply to her because she is Indian", hidden: { clients: "Canadian startups", budget: "CAD 1,500" },
    goals: ["ask for a portfolio site", "ask if she gets the India price", "ask how long"], turns: 6 },
  { id: "fr-lyon-boulangerie-fr", cc: "FR", state: /auvergne|rhone|rhône/i, city: /^lyon$/i, cat: /bakery|boulangerie|patisserie/, kind: "standard",
    person: "Lucie Moreau", biz: "Le Fournil de Lucie", trade: "bakery", lang: "French only",
    temperament: "warm, busy in the mornings", hidden: { want: "pre-orders for weekend cakes" },
    goals: ["ask what a small site would do", "ask the price in euros", "ask about weekend cake pre-orders"], turns: 6 },
  { id: "ke-nairobi-safari-custom", cc: "KE", state: /./, city: /^nairobi$/i, cat: /travel|tour/, kind: "custom",
    person: "Wanjiru Kamau", biz: "Savanna Trails Safaris", trade: "safari tour operator", lang: "Kenyan English",
    temperament: "ambitious, organised", hidden: { want: "tour packages with online deposits, 12 tours" },
    goals: ["ask for tour pages with online booking and deposit", "ask the price", "ask the timeline"], turns: 6 },
  { id: "ph-quezon-bakery-taglish", cc: "PH", state: /quezon/i, city: /^quezon city$/i, cat: /bakery/, kind: "standard",
    person: "Maricel Santos", biz: "Lola's Pandesal Corner", trade: "neighbourhood bakery", lang: "Taglish (Tagalog mixed with English)",
    temperament: "cheerful", hidden: { want: "orders for parties" },
    goals: ["ask what a website would do", "ask the price in pesos", "ask if it is hard to manage"], turns: 6 },
  { id: "in-gj-ahmedabad-ca-firm", cc: "IN", state: /gujarat/i, city: /^ahmedabad$/i, cat: /accountant|tax|financial/, kind: "standard",
    person: "CA Nirav Mehta", biz: "Mehta & Associates", trade: "chartered accountant firm", lang: "English mixed with Gujarati words, professional",
    temperament: "busy, wants facts in one go", hidden: { clients: "300 small business clients" },
    goals: ["ask Business vs Launch in detail", "ask about revisions and changes later", "ask what is not included"], turns: 6 },
];

const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

function csv(path) {
  const text = readFileSync(path, "utf8").replace(/^﻿/, "");
  const rows = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line) continue;
    const cells = []; let cur = "", q = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (q) { if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === ",") { cells.push(cur); cur = ""; } else cur += ch;
    }
    cells.push(cur); rows.push(cells);
  }
  const [head, ...body] = rows;
  return body.map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]])));
}

const folders = readdirSync(DATA);
const cache = new Map();
function country(cc) {
  if (cache.has(cc)) return cache.get(cc);
  const dir = folders.find((f) => f.startsWith(cc + " "));
  if (!dir) throw new Error(`no data folder for ${cc}`);
  const v = { name: dir.slice(cc.length + 1), cities: csv(join(DATA, dir, `${cc}_states_and_cities.csv`)), cats: csv(join(DATA, dir, `${cc}_categories.csv`)) };
  cache.set(cc, v);
  return v;
}

const out = [];
for (const s of SPEC) {
  const c = country(s.cc);
  const n = (r, k) => Number(r[k]) || 0;
  const inState = c.cities.filter((r) => s.state.test(r.state) || s.state.test(norm(r.state)));
  let city = inState.filter((r) => s.city.test(r.city) || s.city.test(norm(r.city))).sort((a, b) => n(b, "businesses") - n(a, "businesses"))[0]
    || inState.sort((a, b) => n(b, "businesses") - n(a, "businesses"))[0];
  if (!city) throw new Error(`${s.id}: no city row`);
  const cat = c.cats.filter((r) => s.cat.test(r.category)).sort((a, b) => n(b, "businesses") - n(a, "businesses"))[0];
  if (!cat) throw new Error(`${s.id}: no category row for ${s.cat}`);
  const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  const data = {
    source: `SiteBlitz-World-Business-Data (Overture Maps 2026-10-21.0), ${s.cc}_states_and_cities.csv + ${s.cc}_categories.csv`,
    country: c.name, state: city.state, city: city.city,
    city_businesses: n(city, "businesses"), city_with_website_pct: pct(n(city, "with_website"), n(city, "businesses")),
    city_social_only_pct: pct(n(city, "social_only_no_website"), n(city, "businesses")),
    category: cat.category, category_businesses_in_country: n(cat, "businesses"),
  };
  const { state, city: _c, cat: _k, ...rest } = s;
  out.push({ ...rest, country: c.name, place: s.cityLabel ? `${s.cityLabel}, ${c.name}` : `${city.city}${city.state && !/not given/.test(city.state) && city.state !== city.city ? ", " + city.state : ""}, ${c.name}`, data });
}

const countries = new Set(out.map((s) => s.cc));
const states = new Set(out.filter((s) => s.cc === "IN").map((s) => s.data.state));
writeFileSync(join(here, "scenarios.json"), JSON.stringify({ built: new Date().toISOString().slice(0, 10), count: out.length, countries: [...countries], india_states: [...states], scenarios: out }, null, 2));
console.log(`${out.length} scenarios · ${countries.size} countries · ${states.size} Indian states (${[...states].join(", ")})`);
for (const s of out) console.log(`${s.id.padEnd(36)} ${s.place.slice(0, 44).padEnd(44)} ${s.data.category} (${s.data.city_businesses} listed, ${s.data.city_with_website_pct}% with a website URL)`);
if (!existsSync(DATA)) process.exit(1);
