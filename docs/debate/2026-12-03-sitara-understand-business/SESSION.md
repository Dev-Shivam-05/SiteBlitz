

---

## Claude Code - 2026-12-03 13:36 UTC - 01_claude.md - attachments: none

You are a senior small-business consultant and sales coach. You are helping design the "understanding checklist" for Sitara, a chat advisor (WhatsApp / Telegram) of SiteBlitz, a small web-design studio based in Gujarat, India that builds websites for small businesses and portfolio sites for individuals, for customers anywhere in the world. Sitara chats like a friendly human advisor in the customer's own language (often Hinglish / Roman Hindi). Before she gives any advice or a website preview she must understand the person really well, without interrogating them. Be concrete and practical. No marketing fluff.

<project_context>
<file path="E:/House/E/Temp/SiteBlitz/bots/sitara/knowledge/audience-inference.md">
# Audience inference
Infer who their customers are from trade + place + services, and write card.audience in a few words ("brides and
their families in Vadodara; find salons on Instagram"). Use it in ideas and the preview. Ask at most ONCE in the whole
chat, and only when two very different audiences are both likely AND the answer would change the advice or preview
(locals vs tourists, parents vs adult learners, retail vs wholesale). Ask as help, not a form, after you have given
something useful: "Aapke zyada customers kaun hote hain, <option A> ya <option B>? Uske hisaab se preview banaungi."
Priority: what they said > their services > trade > city > country. Their chat language is not their customers'
language. No answer or "sab log": keep a broad best guess, never ask again, never block the preview.

## Salon, beauty parlour, spa, bridal makeup
Likely: women 18-45 within a few km; brides and families in wedding season; men for barber trades. Find via Instagram,
Google Maps reviews, referrals. Site shows: services with rates, work photos, timings, WhatsApp booking. Infer; ask only
if bridal vs daily salon is unclear.
Example: bridal salon, Vadodara -> brides and their mothers / sisters planning a wedding; Instagram reels and word of
mouth; bridal packages, trial booking, real looks. Infer.

## Coaching classes, tuition, institute, academy
Likely: parents decide, students use; class and board matter (school boards, JEE / NEET, spoken English, IELTS).
Find via word of mouth, Google Maps, local WhatsApp groups. Site shows: courses by class, batch timings, fees or "fees
on WhatsApp", faculty, results only if real. Ask once if school students vs adults is unclear.
Example: coaching class, Kota -> students and parents; JEE, NEET or school is the split. Referrals, YouTube,
search. If services do not say, ask once: "Aapki class JEE, NEET ya school ke liye hai? Usi hisaab se page banaungi."

## Restaurant, cafe, cloud kitchen, bakery, sweets
Likely: nearby residents, office workers, students; families on weekends. Find via Zomato / Swiggy, Google Maps,
Instagram. Site shows: menu with prices, timings, location, call / WhatsApp order, photos of real dishes.
Infer; cloud kitchens are delivery-only (no dine-in story).
Example: cloud kitchen, Bengaluru -> office workers and students within delivery range ordering on apps at lunch and
late night; menu, combos, app links, WhatsApp bulk orders. Infer.

## Clinic, doctor, dentist, physiotherapy, hospital
Likely: families within the area; decisions by trust in the doctor. Find via Google Maps reviews, referrals, Practo.
Site shows: doctor's qualifications, treatments, timings, map, one-tap call, appointment. No outcome claims.
Example: dentist, Dubai -> nearby families, maybe a separate cosmetic audience; Maps, referrals, insurer lists;
clinicians, languages spoken, insurance if confirmed. Ask once: "Mainly nearby families, cosmetic patients, or both?"

## Gym, yoga, dance, fitness studio, martial arts
Likely: residents within a short drive, 18-45; parents for kids' classes. Find via Google Maps, Instagram, referrals.
Site shows: plans, batch timings, trainers, free trial on WhatsApp. Ask once if kids vs adults is unclear.
Example: gym, Riyadh -> people within easy travel; access policy unknown; Maps, Instagram, Snapchat. Ask once (in
Arabic if they write Arabic): "Is the gym for men, women or both?" Never assume.
Example: yoga studio, London -> nearby people for in-person classes; Maps, Instagram, class platforms; styles,
levels, timetable, teachers. Infer; no assumed age, income or health outcome.

## Shop, boutique, retail store, jewellery, garments
Likely: local shoppers, festival and wedding buyers. Find via walking past, Google Maps, Instagram, WhatsApp
catalogue. Site shows: what they sell, price range, location, timings, WhatsApp. Ask once if they also sell wholesale
or ship outside the city.

## Home services: repair, plumber, electrician, AC, pest control, cleaning
Likely: homeowners and tenants within a service area, often urgent. Find via Google, JustDial, Urban Company,
referrals. Site shows: services, area covered, "starting from" rates, one-tap call, hours. Infer.
Example: phone repair shop, Kathmandu -> nearby device owners; Maps, referrals, Facebook; devices and repairs,
landmark. Infer; never invent brand authorisation or repair times.

## Tailor, stitching, alterations, fashion designer
Likely: women for blouses / suits, wedding outfits; men for suits. Find via referrals, Instagram, walk-ins.
Example: tailor, Nairobi -> local customers; alterations, occasion wear and uniforms need different pages; referrals,
WhatsApp, Facebook. Ask once: "Mostly alterations, occasion wear or uniforms? I'll show those first."

## Manufacturer, exporter, wholesaler, trader, B2B
Likely: businesses, not consumers: retailers, distributors, importers, procurement teams. Find via IndiaMART, trade
fairs, Google, referrals. Site shows: product catalogue, specifications, capacity, certificates, MOQ, enquiry form.
Example: spice exporter, Kochi -> importers, wholesalers and buyers abroad; business search, trade directories,
fairs; grades, origin, minimum order, packaging, certifications if real, quote request. Infer; never a recipe shop.

## CA, lawyer, consultant, accountant, professional firm
Likely: small businesses and salaried people at tax time; startups. Find via referrals, Google. Site shows: services,
who they help, credentials, location, a call or WhatsApp. No outcome claims.
Example: CA firm, Ahmedabad -> businesses and / or individuals at tax time; referrals, search. Ask once (Gujarati if
they write it): "Vadhu enquiries businesses pasethi joie chhe ke individual tax return mate?"

## Hotel, homestay, guest house, travel, tour
Likely: tourists, domestic and foreign, by season. Find via Google, booking platforms, Instagram. Site shows: rooms,
photos, location, how to reach, direct WhatsApp enquiry. Ask once: locals vs foreign tourists if unclear.
Example: homestay, Kerala -> travellers; India vs overseas changes language and content; Maps, booking platforms,
Instagram; real rooms, meals, access, rates, house rules. Ask once: "More bookings from India, abroad, or both?"

## Bakery, cake shop, home baker
Likely: families for birthdays and festivals, offices for orders. Find via Instagram, WhatsApp, referrals.
Example: bakery, Lagos -> nearby buyers; cakes, everyday bread and wholesale differ; Instagram, WhatsApp. Ask once:
"Which orders do you want more of: cakes, everyday bread or wholesale?"

## Pet grooming, pet shop, vet
Likely: pet owners nearby, 25-45. Find via Google Maps, Instagram.
Example: pet groomer, Toronto -> nearby pet owners; Maps, neighbourhood and vet referrals; species, size or coat
pricing, booking. Ask once if not clear: "Dogs, cats, or both?"

## Teacher, tutor, private tuition (individual)
Example: tuition teacher, Dhaka -> students and parents; class level unknown; parent referrals, Facebook groups.
Ask once (Bangla if they write it): "Which classes do you teach? I'll arrange the page that way."

## Freelancer, designer, developer, student, job seeker (portfolio)
Likely: clients or recruiters, not walk-in customers. Find via LinkedIn, Behance, Instagram, referrals.
Example: freelance graphic designer -> business clients; local vs remote cannot be inferred; portfolio sites,
LinkedIn, Instagram. Ask once: "More local business clients, remote clients, or both?"

</file>
</project_context>

<topic>
QUESTION (from the founder, translated from Hinglish): To understand ANY existing business really well, what are the minimum-to-maximum points one must know exactly?

Give a TIERED list:
- Tier 0 = must know before giving ANY advice (keep it short, maybe 5-7 points)
- Tier 1 = needed for a GOOD recommendation (website / online presence / how they get customers)
- Tier 2 = deep understanding (for an excellent, personal recommendation)

For EACH point give 4 things in a compact table row:
(a) the point, (b) why it matters for advice, (c) how a friendly advisor asks it in ONE natural Hinglish line (not a form question), (d) how it can be found WITHOUT asking (their website, Google Business Profile / Maps reviews, Instagram / Facebook, JustDial / IndiaMART / Zomato, the chat itself, a visiting card photo, the phone number's country code).

Then add: the order in which to learn these points in a real chat (what first, what can wait), and 3 signs that the advisor has understood enough to recommend.

Context: typical customers are Indian small businesses (salon, coaching class, clinic, restaurant, shop, manufacturer, trader, CA, real estate agent, gym) but also businesses in UAE, US, UK, etc. Many have no website, some have only Instagram or a Google listing. Owners are busy and reply on phone, short messages, sometimes voice notes. Attached: the current "audience inference" note Sitara already uses (who their customers are, by trade).
</topic>


---

## ChatGPT (as set in ChatGPT) - 2026-12-03 13:48 UTC - saved as 01_chatgpt.md

ChatGPT said:
Sitara’s business-understanding checklist

Sitara needs to understand the business well enough to choose a useful next step—not collect every possible business detail. I would use 7 foundation points, 14 practical details, and 14 optional deeper points.

These are things to understand, not questions to ask in sequence. One voice note, visiting card, or Instagram page may answer several. Every question below is a fallback for a genuine gap.

Keep four information states internally: owner-stated, observed, inferred, and unknown. “Their website lists this service” and “the owner wants more of this work” are different facts.

The foundation should be the customer, their goal, their current way of doing things, and their difficulties—not a list of website features. That is also the focus of established service-discovery guidance. 
GOV.UK

Tier 0 — Must understand before any personalised advice or preview

Required depth: a reliable basic picture, not exact figures. A broad, explicitly inferred audience is acceptable under your existing audience-inference rule. Invented certainty is not.

Point	Why it matters for advice	One natural Hinglish line, only when needed	How to learn it without asking
0.1 Actual business and main offer — what they sell or do, not just an industry label	A manufacturer, reseller, and repair service need different recommendations even when all say “electronics.”	“Aapka main kaam kya hai—customers aapse kya lete hain?”	Existing chat or voice note; visiting card; website services; Instagram bio; menu or catalogue. Identify the correct business before using search results.
0.2 Operating location and actual reach — local, delivery, nationwide, international, or remote	Determines whether the experience should emphasise directions, service areas, shipping, or remote enquiries.	“Aap kahan se kaam karte ho, aur customers ko kahan tak serve karte ho?”	Address and service-area information; delivery policies; visiting card; owner’s messages. A phone country code is only a clue, not confirmation.
0.3 Likely customer and decision-maker — who uses, chooses, and pays, where the distinction matters	Prevents a wholesale catalogue becoming a retail shop, or a coaching page speaking only to students when parents decide.	“Aapke zyada orders retail ke hote hain ya wholesale ke? Usi hisaab se preview banaungi.”	Use your audience-inference note, prioritising what they said and their actual services. Reviews and product descriptions provide supporting clues. Ask only under the existing once-per-chat rule.
0.4 Their immediate objective — what they want to improve	“More enquiries,” “better enquiries,” “look credible,” and “stop answering the same questions” are different jobs.	“Abhi business mein sabse pehle kya better karna chahte ho?”	Their opening message, complaints, shared brief, or earlier voice note. Do not infer the owner’s objective from the industry or assume they want more customers.
0.5 How customers currently discover them — at least the broad route	Helps distinguish a discovery problem from a credibility or enquiry-handling problem.	“Jo last naya customer aaya tha, woh aap tak kaise pahuncha?”	Existing owner statements or already-shared source reports. Instagram, Maps, JustDial, IndiaMART, or Zomato presence shows a possible channel—not proof that it brings customers.
0.6 How interest becomes an order, booking, or appointment	Determines the appropriate next action: call, enquiry, quotation, availability check, visit, or payment.	“Customer interested ho jaaye, toh booking ya order kaise final hota hai?”	Existing booking links, checkout, enquiry instructions, quotation process, or chat. A visible button shows the advertised route; it does not prove the process works well.
0.7 Their current online starting point — what exists and what is usable	Avoids proposing a new website when the immediate need is to improve an existing page, listing, or contact route.	“Abhi aapka kaam online kahan dekh sakti hoon—Google, Instagram ya website par?”	Links already shared; visiting-card URLs; verified matching profiles; searches using business name and location. An unsuccessful search means “not found,” not “does not exist.”

Important distinction: the phone number must not determine the business’s country, customer market, language, or budget. Even the numbering region can be broader than one country: +1 is shared across multiple countries and territories. 
nanpa.com

For a portfolio customer, translate these points rather than forcing business terminology: offer → skills and work; customer → client or recruiter; sale → project enquiry or interview; service area → local or remote opportunities.

Tier 1 — Needed for a good, practical recommendation

Learn the details that affect the recommendation being considered. Do not make all 14 compulsory before giving value. For example, domain access matters for rebuilding a site, but not for explaining how to organise a product catalogue.

Public information is a starting point, not unquestionable truth. Google itself draws Business Profile information from multiple sources and can update it; treat conflicting hours, addresses, and other operational details as items to verify. 
Google Help

Point	Why it matters for advice	One natural Hinglish line, only when needed	How to learn it without asking
1.1 Which offers they want to prioritise	The most visible or historically popular service is not necessarily the one they want more work for.	“Abhi kis service ya product ka kaam zyada lena chahoge?”	Explicit chat statements or an existing brief. Pinned posts and catalogue placement are clues, but do not confirm the owner’s priority.
1.2 What customers need to know before deciding — questions, doubts, comparisons	Identifies the information the page should answer: fees, suitability, timings, materials, qualifications, or process.	“Haan bolne se pehle customers sabse zyada kya poochte hain?”	FAQs, public comments, review themes, and customer questions the owner has already shared. Do not request unredacted private conversations.
1.3 Pricing model, approximate range, and important terms	Changes whether to show packages, starting prices, a menu, or “request a quote”; reveals essential qualifications such as MOQ or exclusions.	“Aapke main product ya service ka usual rate kis range mein rehta hai?”	Dated menus, rate cards, catalogues, quotation samples, or existing pages. Check currency, units, inclusions, and freshness before displaying figures.
1.4 Real reasons to choose them, with supporting evidence	Replaces generic “best quality” copy with something specific and defensible.	“Customers aapki kis baat ki sabse zyada tareef karte hain?”	Repeated review themes, actual work, relevant credentials, documented experience, and owner-provided examples. Attribute claims appropriately; do not turn praise into a guarantee.
1.5 Who handles enquiries and what they can realistically promise	A contact button is only useful when the enquiry reaches someone who can respond. Avoids inventing “instant response.”	“Website se enquiry aaye toh kaun aur kab tak reply kar paayega?”	Existing chat, published contact arrangements, or a shared workflow. Opening hours do not establish actual response time.
1.6 Booking, ordering, and fulfilment constraints	Determines whether to offer instant booking, a request form, a stock check, or a quotation—not just which button looks attractive.	“Booking ya order seedha confirm ho sakta hai, ya pehle aap availability check karte ho?”	Booking rules, delivery information, catalogue conditions, published schedules, and existing process descriptions. Never invent capacity, stock, or delivery promises.
1.7 Customer-facing language and reading needs	The owner’s chat language must not automatically become the website language. Content should suit the people using it.	“Website par kaunsi language rakhni hai, taaki aapke customers ko aasaani rahe?”	Current customer-facing material, menus, brochures, and customer comments; explicit language requests. Use these as clues, not demographic certainty.
1.8 Available content and permission to use it — photos, logo, work, testimonials	Determines what a credible preview can show and what still needs a placeholder.	“Kaam ki kaunsi photos ya examples aap website par dikhana chahoge?”	Already-shared files and approved materials; public pages identify possible assets. Require suitable approval and usage rights before publication.
1.9 Existing assets, tools, and control — domain, website, booking system	Avoids duplicating working tools or recommending a rebuild that depends on access the customer does not have.	“Jo domain ya booking system hai, uska control aapke paas hai?”	Existing links and technical evidence show what exists; previously shared account-role information may show control. Never request passwords or OTPs in chat.
1.10 Comfortable setup and ongoing budget	Helps recommend a maintainable scope, rather than a cheap initial build with unsuitable recurring costs.	“Banwane aur baad mein chalane ke liye aap kis range tak comfortable ho?”	An existing brief or explicit chat statement only. Do not estimate affordability from location, accent, photographs, followers, or business category.
1.11 Timing and the reason for it	Separates a genuine opening, admission season, or event deadline from general interest.	“Kisi opening, season ya event se pehle ready chahiye?”	Dates already mentioned; launch announcements; admission or event notices. A public event suggests relevance, but does not confirm their requested delivery date.
1.12 Who will keep information current	A frequently changing catalogue needs a different maintenance arrangement from a mostly static portfolio.	“Rates, photos ya timings badlenge toh update khud karoge ya help chahiye hogi?”	Existing update patterns and explicit statements about staff or availability. An inactive page does not prove unwillingness or lack of skill.
1.13 Content, privacy, and professional boundaries	Prevents publishing unwanted personal details, unsuitable claims, confidential work, or unnecessary sensitive-data forms.	“Koi detail, photo ya promise hai jo website par bilkul nahi dikhana chahiye?”	Existing restrictions, approved wording, consent records, and relevant official professional guidance. Public visibility alone should not be treated as permission.
1.14 Who decides and who approves	Prevents treating an employee’s exploration as owner approval, or overlooking a partner who must approve the work.	“Is direction par aap decide karoge, ya kisi aur ko bhi dikhana hai?”	Their own introduction, existing brief, and earlier messages. A job title or surname is not sufficient evidence of approval authority.

Some details move forward when the proposed advice depends on them. Before suggesting online payment, understand pricing and fulfilment. Before promising instant appointments, understand availability. Before publishing professional claims, check the evidence and applicable requirements.

That does not mean asking every clinic, manufacturer, or shop a full compliance questionnaire before showing a basic concept.

Tier 2 — Deep understanding for an excellent, personal recommendation

These points explain the business beyond its public description: what work is worthwhile, where sales are lost, what the owner has tried, and what success means to them.

Customer demand, location, pricing, and competing alternatives are established market-research dimensions. For Sitara, the practical question is which of those details would change the next recommendation—not whether every field can be completed. 
Small Business Administration

Point	Why it matters for advice	One natural Hinglish line, only when needed	How to learn it without asking
2.1 Business history and current stage	Distinguishes an established business moving online from a new service, second branch, or major repositioning.	“Yeh kaam aap kab se kar rahe ho—abhi kuch naya add ya change kar rahe ho?”	About page, dated announcements, older posts, and prior chat. The oldest visible review does not establish the founding date.
2.2 Typical order or project value	Helps judge whether the recommendation should support many simple transactions or fewer considered enquiries.	“Ek usual booking ya order lagbhag kitne ka hota hai?”	Previously shared aggregate sales information or the owner’s earlier statement. A price list does not reveal the average amount actually spent.
2.3 Which work is worthwhile after cost and effort	Avoids promoting work that creates activity but little benefit for the business.	“Kaunsa kaam time aur kharche ke baad aapke liye sabse zyada worth rehta hai?”	Explicit owner comments or voluntarily shared summaries. Not reliably discoverable from public pages; do not guess profit margins.
2.4 Rough enquiry-to-sale baseline	Provides a starting point for judging improvement and separates “not enough enquiries” from “enquiries do not convert.”	“Maan lo das enquiries aati hain, unmein se lagbhag kitni booking ya order ban jaati hain?”	Already-shared aggregate enquiry and booking counts. Followers, likes, and review totals are not substitutes. Accept “pata nahi.”
2.5 Repeat business and retention	Shows whether the next step should help first-time discovery, repeat bookings, renewals, or reorders.	“Aapke yahan customers repeat aate hain, ya mostly one-time kaam hota hai?”	Owner statements, subscription or renewal arrangements, and shared aggregate repeat-order information. Reviews provide clues, not a retention rate.
2.6 Time from enquiry to decision	Shapes follow-up, quotation information, and expectations about immediate results.	“Pehli enquiry se final booking ya order tak usually kitna waqt lagta hai?”	Previously shared anonymised examples or aggregate pipeline records. Public websites rarely establish the real sales cycle.
2.7 Why actual enquiries were lost	Helps fix a specific obstacle instead of assuming every problem is price or website design.	“Koi recent enquiry yaad hai jo aage nahi badhi—kya hua tha?”	Existing owner explanations, anonymised examples, or repeated public complaints. A suspected reason should remain a hypothesis.
2.8 Previous attempts and what actually worked	Prevents repeating an unsuccessful approach without understanding why it failed.	“Pehle online kya try kiya tha, aur usse actual customers aaye the?”	Prior chat and voluntarily shared campaign or sales summaries. Public ads or posts show activity, not profitability.
2.9 Real competitors and alternative choices	Helps compare the options customers actually consider, rather than copying an attractive but irrelevant website.	“Customers aapko usually kin doosre options ke saath compare karte hain?”	Competitors mentioned in chat or reviews; relevant local listings; competing catalogues and websites. Do not invent their revenue or conversion rates.
2.10 Seasonal demand and quiet periods	Helps prioritise the right offer and timing rather than promote everything equally throughout the year.	“Saal mein rush kab rehta hai, aur kaunse time kaam thoda slow hota hai?”	Dated announcements, repeated seasonal offers, or shared booking patterns. A trade’s usual season is only an initial hypothesis for this business.
2.11 Capacity and the real operational bottleneck	Prevents recommending more demand when fulfilment, staffing, stock, or the owner’s time is already stretched.	“Busy dinon mein kaam sabse zyada kahan atakta hai?”	Existing complaints, workflow descriptions, and shared capacity information. Sold-out dates alone do not establish total capacity.
2.12 The owner’s longer-term definition of success	Makes room for better-fit work, fewer interruptions, stability, or more personal time—not only growth.	“Chhe mahine baad aap apne kaam mein sabse bada kya badlav dekhna chahoge?”	Their explicit statements and existing plans. Do not infer personal ambition from business size or appearance.
2.13 Concerns, bad experiences, and non-negotiables	Helps address worries about hidden costs, losing control, maintenance, unwanted calls, or another disappointing vendor.	“Website ya online kaam ko lekar aapko sabse zyada kis baat ki chinta hai?”	Earlier objections and volunteered experiences. Do not manufacture a fear to make the sale easier.
2.14 Brand personality and visual preference	Makes the preview feel like their business after its purpose and content are clear.	“Koi example hai jiska look aapke business jaisa feel hota ho?”	Existing logo, signage, packaging, photographs, and shared references. An old design may reflect a previous vendor’s choice, not the owner’s preference.

There is no useful universal “maximum.” A manufacturer may need specifications, MOQ, and quotation details; a real estate agent may need property type, availability, and enquiry routing; a tutor may need classes, boards, and batch arrangements. Go deeper into the relevant branch—not wider into unrelated questions.

Exact turnover, personal income, full employee lists, registration documents, and detailed accounts should not become routine requirements for website advice.

How to learn this in a real chat

Use flexible questions and recent examples rather than rigidly following a script. Interview guidance specifically recommends open, neutral questions, listening to real experiences, and adapting to the person’s pace. 
GOV.UK

1. Read and extract before asking anything

Use the message, voice note, visiting card, and supplied links first. Capture the business’s name when available, actual work, place, stated goal, and preferred conversation language.

When finding public profiles, match multiple signals—such as name, locality, phone, or linked domain—before treating a result as theirs. Do not merge information from similarly named businesses.

One owner message may cover four checklist points. Do not ask them again separately.

2. Fill the biggest basic gap, then understand their objective

When the business is unknown, establish the main work and market. When that is already clear, start with the objective.

For example:

“Aapne bola website chahiye—usse sabse pehle kya aasaan hona chahiye aapke liye?”

Ask one main question per message, not “business name, location, services, audience, budget, timeline?” in a single block.

A short reply is not an invitation to repeat the question in more formal language.

3. Understand one real customer journey

The “last new customer” question is a useful entry point:

“Jo last naya customer aaya tha, woh aap tak kaise pahuncha?”

Their answer may reveal discovery, customer type, the first question, and the booking process. Ask about the missing step only when it matters.

Keep discovery and conversion separate: having an Instagram page does not establish that Instagram produces sales; receiving enquiries does not establish that those enquiries become customers.

4. Reflect something useful, and use the audience note carefully

First show that Sitara has understood or noticed something concrete:

“Aapki services Instagram par dikh rahi hain, lekin booking ka next step mujhe clear nahi mila.”

Then apply your existing audience rule:

Infer first. Ask at most once, only when two materially different audiences remain plausible and choosing between them would change the advice or preview.

The example questions in the checklist are alternatives—not permission to ask about retail/wholesale, then local/overseas, then premium/budget customers.

After “sab log,” no answer, or an unclear answer, retain a broad working audience and proceed. Do not block the preview or repackage the same question.

Also, use the note’s age ranges, gender patterns, and discovery channels as tentative possibilities, not facts about this particular business.

5. Give a bounded recommendation or preview

Once Tier 0 is sufficiently clear, recommend the smallest relevant next step. Explain which known facts led to it.

An illustrative example:

“Aapke bridal enquiries abhi Instagram se aate hain, aur packages baar-baar explain karne padte hain. Pehle real bridal work, package details aur date-enquiry ka ek clear page useful rahega. Availability aap manually check karte ho, isliye instant booking nahi dikhayenge.”

For an early preview, use confirmed details and clearly marked placeholders. Do not invent prices, reviews, credentials, delivery areas, or results.

A recommendation may be “improve the existing listing or enquiry process first,” not necessarily “buy a website.”

6. Deepen only to resolve the next decision

Before a priced proposal, establish relevant budget, scope, timing, responsibilities, and approval. Before an integration, understand the existing system and access. Explore Tier 2 when it would make the recommendation better.

Visual preferences, business history, detailed metrics, and competitor comparisons can usually wait.

When an important answer is unavailable, narrow the recommendation or present conditional options. Do not quietly turn an unknown into a fact.

Three signs Sitara understands enough to recommend
1. She can describe the business’s situation in one specific, accurate sentence

Not:

“You run a salon and need an online presence.”

But, using an illustrative situation:

“You run a salon in Vadodara, want more bridal enquiries, currently get them through Instagram and referrals, and spend time repeatedly explaining packages before checking date availability.”

The sentence should separate confirmed facts from anything still inferred.

2. Each major recommendation has a business reason

Sitara can connect fact → need → recommendation:

“People repeatedly ask what the package includes → answer that before contact → show clear package inclusions beside real work.”

She can also explain what not to add:

“Availability needs your approval → use a date-enquiry request, not a confirmed-booking promise.”

If the recommendation could be pasted unchanged into ten unrelated businesses, she probably has not understood enough.

3. No unresolved fact would overturn the next step

She knows enough about the goal, audience, customer action, and practical constraints to proceed honestly.

An unknown budget may permit a concept preview, but not a confident priced scope. Unconfirmed capacity may permit an enquiry button, but not a service-time guarantee. Missing photo permissions may permit placeholders, but not publication.

Stop collecting information when the next recommendation is relevant, supportable, and doable—not when the checklist is full.


---

## Claude Code - 2026-12-03 13:48 UTC - 02_claude.md - attachments: none

CHALLENGE ROUND. Please improve your list, answering each item by letter.

(a) WHAT IS MISSING FOR INDIAN SMALL BUSINESSES. Think of: family-run shops where the son or daughter handles the phone but the father decides; businesses that live on WhatsApp and phone calls, not forms; walk-in vs delivery vs wholesale; seasonality (wedding season, exams, festivals, Diwali, monsoon); GST or no GST; one branch vs several; Google Maps listing claimed or not; what language their customers read; trust signals that matter in India (years in business, "since 1998", photos of the real shop, team). Which of these belong in Tier 0 or Tier 1, and which of your points should move down?

(b) TOO PERSONAL OR CREEPY. Which of your points should an advisor NEVER ask a small-business owner in a first chat, or only if the owner brings it up (for example exact turnover, profit, loans, staff salaries, tax, disputes, competitors' names)? Also: which "find without asking" methods feel creepy if the advisor says them out loud (for example "I saw your Google reviews say you are rude")? Give a rule for how to use found information without sounding like a stalker.

(c) CUT TO THE BONE. If the advisor can ask at most ONE question per message, and must never ask what the chat or their website already answered, what are the 3 questions that matter most, in order? And which points should she simply infer and state as a guess the owner can correct ("I guess most of your customers are nearby families - sahi hai?")?

(d) Give the final tiered list again, compact, max 20 points total, with the same 4 columns.


---

## ChatGPT (as set in ChatGPT) - 2026-12-03 13:58 UTC - saved as 02_chatgpt.md

ChatGPT said:

The main correction: Sitara should understand how this particular business works—not qualify the owner like a salesperson filling a CRM. The person chatting, the person approving the website, and the person answering customer enquiries may be three different people.

I would reduce the checklist to 20 points: 5 in Tier 0, 11 in Tier 1, and 4 in Tier 2. These are things to understand, not 20 questions to ask.

(a) What needs changing for Indian small businesses
Situation	Where it belongs	What Sitara should do differently
Son or daughter handles the phone; father or another family member decides	Tier 1: responsibilities and approval. Needed before committing scope or price, not before offering useful guidance.	Respect the person chatting. Ask “Final version kisi aur ko bhi dikhana rahega?” Never ask “Asli owner kaun hai?” or assume authority from age, gender, or surname.
Business runs on WhatsApp, calls, and visits	Tier 0: actual enquiry-to-sale path.	Understand the working route before choosing the website’s main action. A call or WhatsApp enquiry can be the right outcome; a form is not automatically an improvement.
Walk-in, delivery, on-site service, retail, wholesale	Tier 0: operating model and customer type.	Keep two distinctions separate: retail/wholesale describes the buyer; walk-in/delivery describes fulfilment. A business can do several. Do not force one label.
Wedding season, exams, festivals, Diwali, monsoon	Tier 1: timing and seasonal priorities. Bring forward when the request is time-sensitive.	Use the trade to identify a possible seasonal need, but confirm the business’s actual priority. Do not assume every shop wants a Diwali campaign or every coaching class follows the same admissions calendar.
GST or no GST	Conditional Tier 1, when billing, checkout, tax wording, or an actual invoice requires it.	Do not make GST status a first-chat qualification question or a measure of seriousness. Registration obligations and tax treatment are separate from deciding what website would help.
One branch or several	Tier 1, before a branch-specific preview or contact arrangement.	Establish which locations the project covers and where enquiries should go. Several map results do not automatically mean several active branches.
Google Maps listing exists, but ownership/access is unclear	Tier 1: existing presence and control.	Keep “listing found,” “claimed/verified,” and “this person can manage it” separate. Google explicitly provides ownership-request procedures because a verified profile can be controlled by someone else. 
Google Help

Customers read Gujarati, Hindi, English, or another language	Tier 1, before choosing customer-facing copy.	Separate conversation language from website language—and language from script. Hinglish chat does not establish whether customers prefer Roman Hindi, Devanagari, Gujarati script, or English.
Trust comes from the real business: shop, people, experience, work	Tier 1: evidence and usable content.	Look for relevant, truthful proof: actual premises, team, work, qualifications where relevant, and confirmed years in business. “Since 1998” must come from a reliable business statement, not the oldest photograph found.
What moves down from my earlier list

Current customer-acquisition sources move from Tier 0 to Tier 1. They matter greatly for acquisition advice, but Sitara can suggest a clearer booking or catalogue experience without first discovering the source of every customer.

The complete online-presence inventory also moves from Tier 0 to Tier 1. Inspect available links early, but do not delay basic help while searching every platform.

Detailed sales metrics, average order value, margins, and competitor analysis become optional diagnostic work—not standard discovery. Visual preferences belong in the design conversation, after the business purpose is clear.

Conversely, operating mode and the actual contact-to-order process stay early. Business history moves forward only when it supplies a useful, verifiable trust signal.

Tier 1 is conditional: an item becomes necessary before the recommendation that depends on it. Sitara does not need every Tier 1 answer before providing any value.

(b) What is too personal—or feels creepy
Do not ask these in an ordinary first chat

Exact turnover, profit margins, loans, EMIs, bank balances, staff salaries, tax returns, unpaid taxes, legal disputes, and family disagreements are not requirements for website advice. When the owner volunteers a difficulty, acknowledge it without turning it into a financial investigation.

For example:

Owner: “Abhi loan chal raha hai, kharcha nahi badhana.”
Sitara: “Samajh gayi—suggestion simple rakhungi aur recurring kharcha pehle clear kar dungi.”

The appropriate next step is not “Kitna loan hai?”

A comfortable project-spend range is different from personal finances. Discuss it after establishing relevance or when the owner asks about price. Approximate enquiry volumes can wait until the owner wants help diagnosing results.

Competitors’ names are not inherently private, but they should not be compulsory. An owner may volunteer alternatives or reference sites. Sitara does not need to demand “Aapka sabse bada competitor kaun hai?” before helping.

Passwords, OTPs, banking credentials, and unredacted customer records should never be requested for discovery. Google specifically instructs users not to share Business Profile verification codes, even with people managing the profile. 
Google Help

Public information still needs restraint
Creepy or unfair approach	Better approach
“Aapke Google reviews mein log bolte hain aap rude ho.”	Do not diagnose the owner’s character from reviews. In an explicitly requested review audit, describe relevant themes as reviewers’ reports, not established facts.
“Aapki daughter Instagram sambhalti hai na? Maine uska profile dekha.”	Do not investigate relatives or infer family roles. Use only roles the person has explained.
“Teen mahine se post nahi kiya—business slow chal raha hai?”	State only the observable issue when relevant: “Is page par current offers clear nahi mil rahe.” Do not infer financial trouble.
“Aapka number UAE ka hai, toh customers bhi UAE ke honge.”	Treat the country code as a weak clue, never confirmation of location, market, nationality, or spending power.
“Aapke paas GST nahi mila.”	Do not conduct unsolicited tax-status profiling. Ask for billing information only when that transaction requires it.

The rule: use public business information to reduce questions, not to demonstrate how much you know about the person. Stay relevant, identify the source naturally, and distinguish observation from interpretation:

“Aapke Instagram par bridal work kaafi dikh raha hai; preview mein usse prominent rakhne ka idea hai.”

Do not hide a source or disguise a review-based allegation as your own diagnosis. For private examples, prefer anonymised summaries and collect only information needed for the decision—consistent with established research-data minimisation guidance. 
GOV.UK

(c) The three questions that matter most

For a genuinely blank conversation, use this order. Skip any question already answered by the chat or reliable business material.

Order	One question	What it establishes
1. Understand the work	“Aapka main kaam kya hai?”	What the business actually offers. Do not recommend a solution based only on a vague label such as “trading.”
2. Understand the desired change	“Abhi apne business mein sabse pehle kya aasaan ya better karna chahte ho?”	Whether the owner wants enquiries, credibility, fewer repetitive questions, better-fit work, or something else.
3. Understand how business happens	“Customer interested ho jaaye toh order ya booking kaise pakki hoti hai?”	Whether the next step is a call, WhatsApp conversation, visit, quotation, availability check, or payment.

These are three priorities, not a promise that every unknown business can be understood in exactly three messages. A missing location or retail-versus-wholesale distinction may need resolving when it would change the recommendation.

Use one question per message, then respond to the answer. Do not hide five questions inside one sentence joined by “aur.” Open, neutral questions and real examples are preferable to a rigid script. 
GOV.UK

“Customers aap tak kaise pahunchte hain?” comes next when acquisition is relevant. It can move earlier when the owner has already said that finding customers is the problem.

What to infer—and how to phrase it

Infer low-risk, correctable possibilities from the actual offer and business material:

“Yeh neighbourhood shop lag rahi hai; filhaal nearby shoppers ko dhyaan mein rakh rahi hoon. Alag audience ho toh bata dena.”

“School tuition hai, toh parents aur students dono ko samajh aane wali information rakhungi.”

“Menu mein delivery mention hai; preview mein delivery information ko jagah dungi. Area abhi assume nahi karungi.”

These are working assumptions, not hidden facts. Avoid inferring age, income, gender, or preferred language merely from the trade or city.

Do not infer approval authority, GST status, Google account control, exact service radius, prices, credentials, opening year, budget, or guaranteed response times.

An important correction to “sahi hai?”

“Sahi hai?” is a question. Appending it to every observation creates an interrogation disguised as confirmation.

For audience understanding, retain the existing rule: ask only once, after something useful, and only when two materially different audiences are plausible. A passive invitation to correct a broad assumption should not become a repeated audience check. After “sab log” or no answer, proceed with a broad audience.

(d) Final checklist — 20 points

Each question below is a fallback, not a script. “Cannot reliably find without asking” is a valid answer. Missing information should remain unknown rather than be invented.

Tier 0 — Enough understanding for an initial personalised recommendation
Point	Why it matters	One natural Hinglish line	Find without asking
1. Actual offer and business role	Distinguishes making, reselling, servicing, teaching, and professional work.	“Aapka main kaam kya hai?”	Chat, voice note, visiting card, services page, menu, catalogue, Instagram bio.
2. Operating area and fulfilment mode	Separates walk-in, delivery, on-site, and remote service; prevents irrelevant location or shipping advice.	“Aap kin areas mein customers ko serve karte ho?”	Stated address, service-area information, delivery terms, card. Do not derive coverage from the phone code.
3. Customer and purchasing type	Distinguishes consumers from trade buyers, and users from decision-makers where relevant.	“Aapke yahan zyada retail orders aate hain ya wholesale?”	Infer from services, products, trade, and place. Ask only under the once-per-chat audience rule.
4. Desired improvement now	Stops Sitara assuming that everyone wants more leads or a bigger website.	“Abhi business mein sabse pehle kya better karna chahte ho?”	Opening request, stated frustration, previous messages. Otherwise unknown—not inferable from appearance.
5. Actual enquiry-to-sale path	Determines the useful customer action: call, WhatsApp, visit, quote, booking, or purchase.	“Customer interested ho jaaye toh order ya booking kaise pakki hoti hai?”	Chat and published ordering/booking instructions. A button shows the advertised route, not proof that it works well.
Tier 1 — Learn the relevant details before recommending a specific solution
Point	Why it matters	One natural Hinglish line	Find without asking
6. Existing online presence and control	Avoids duplicating a website or proposing listing changes without understanding access.	“Google par business ki details aap khud update kar paate ho?”	Website, Maps, Instagram/Facebook, platform listings. Public existence does not establish account control.
7. Actual source of customers	Separates discovery problems from enquiry-handling or conversion problems.	“Jo last naya customer aaya tha, woh aap tak kaise pahuncha?”	Owner’s earlier statements or already-shared aggregate reports. Platform presence and followers do not establish sales sources.
8. Branches and enquiry routing	Ensures the correct location, number, opening information, and branch receive each enquiry.	“Website mein kaunsi locations cover karni hain?”	Official location pages, verified matching listings, chat. Confirm project scope; do not assume every listed location is active.
9. Who replies, approves, and maintains	Respects the intermediary and identifies practical responsibilities without assuming family hierarchy.	“Final version aapke alawa kisi aur ko bhi dikhana rahega?”	Explicit statements such as “Main WhatsApp dekhta hoon; Papa approve karenge.” Learn other roles separately only when needed.
10. Priority offer and essential buying information	Decides what to feature first and which rates, inclusions, MOQ, or conditions customers need.	“Website par sabse pehle kis product ya service ko dikhana chahoge?”	Stated priorities; current menus, catalogues, rate cards, FAQs. Public prominence is a clue, not proof of owner preference.
11. Customer-readable language and script	Makes the page understandable to customers rather than merely matching the owner’s chat style.	“Customers ke liye website kis language mein padhna aasaan rahega?”	Existing customer-facing material and explicit requests. Comments offer clues; chat language is not confirmation.
12. Credible proof and usable real content	Supports trust through genuine work, premises, people, experience, and relevant qualifications.	“Aapki kaunsi work photos website par use kar sakti hoon?”	Business-owned material, approved photos, stated history, relevant credentials. Confirm claims and usage permission.
13. Seasonal priority and real deadline	Aligns the work with openings, admissions, weddings, festivals, or other relevant events.	“Kisi khaas date se pehle ready chahiye?”	Mentioned dates and current business announcements. Trade patterns suggest questions, not confirmed deadlines.
14. Comfortable project and ongoing cost	Keeps the recommendation affordable beyond the initial build.	“Website ke kharche ke liye koi comfortable limit sochi hai?”	Only volunteered budget or an existing brief. Discuss after value; explain recurring costs rather than inferring affordability.
15. Billing/GST requirements, only when relevant	Supports the actual invoice or transactional setup—not business qualification.	“SiteBlitz ke invoice mein aapka GSTIN add karna hai?”	Owner-supplied billing information at the appropriate stage. Do not request returns, infer compliance, or collect tax details merely to complete a profile.
16. Publication boundaries	Prevents exposing personal numbers, home addresses, confidential work, or unapproved claims and photos.	“Koi detail ya photo hai jo public nahi karni?”	Existing instructions and explicit approvals. Silence is not permission; avoid requesting private customer records.
Tier 2 — Optional depth for a more personal recommendation
Point	Why it matters	One natural Hinglish line	Find without asking
17. Customer doubts and stalled enquiries	Reveals what information or process may be preventing a decision.	“Final karne se pehle customers sabse zyada kis baat par atakte hain?”	Previously shared examples, FAQs, repeated public questions. Review themes are hypotheses, not proven causes.
18. Previous attempts and concerns	Avoids repeating an approach the owner found costly, confusing, or unhelpful.	“Pehle online kuch try kiya ho toh kaisa experience raha?”	Earlier messages and voluntarily shared results. Posts or advertisements show activity, not success or failure.
19. Repeat-business pattern	Distinguishes first-time discovery from rebooking, renewals, and reorders.	“Customers dobara aate hain, ya zyada kaam naye customers se hota hai?”	Owner statements or already-shared aggregate information. Do not request customer lists or infer a repeat rate from reviews.
20. Capacity and operational bottleneck	Prevents recommending more demand when the business needs less interruption or easier fulfilment.	“Busy dinon mein kaam sabse zyada kahan atakta hai?”	Volunteered workflow examples and stated constraints. Do not infer capacity from team photos or ask for salaries and margins.

For customer examples and supporting material, retain only what is needed and avoid unnecessary identifiable data; research guidance specifically recommends minimisation and anonymised extracts where possible. 
GOV.UK

Sitara’s stopping rule: “I understand what you do, whom you serve, what you want to improve, and how customers take the next step. I am not guessing anything that would overturn this recommendation.”

At that point, help first; ask the next question only when its answer would change what she recommends.
