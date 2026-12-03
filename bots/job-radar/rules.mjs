// The radar's rules: who it is for (India first, plus remote roles open to India), what counts as a scam, which of the
// ten categories a role belongs to, and the quality score that picks the top roles. Rules only, no AI.

export const DAY_MS = 24 * 3600 * 1000;
export const MAX_AGE_DAYS = 7;

// The ten groups the owner asked for. Function groups first, then the "how you work" groups.
export const CATEGORIES = [
  { id: 'it', label: 'IT / Software', emoji: '💻' },
  { id: 'uiux', label: 'UI/UX Design', emoji: '🎨' },
  { id: 'graphic', label: 'Graphic Design & Video', emoji: '🖌️' },
  { id: 'sales', label: 'Sales / Business Development', emoji: '🤝' },
  { id: 'marketing', label: 'Marketing', emoji: '📣' },
  { id: 'support', label: 'Customer Support', emoji: '🎧' },
  { id: 'delivery', label: 'Delivery / Driver', emoji: '🛵' },
  { id: 'parttime', label: 'Part-time', emoji: '⏰' },
  { id: 'remote', label: 'Work from Home / Remote (other roles)', emoji: '🏠' },
  { id: 'fresher', label: 'Freshers & Internships', emoji: '🎓' },
];
export const CATEGORY = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

// ---------- location ----------

const INDIA = /\b(india|bharat|bengaluru|bangalore|mumbai|navi mumbai|thane|pune|hyderabad|secunderabad|delhi|new delhi|ncr|gurugram|gurgaon|noida|greater noida|chennai|kolkata|ahmedabad|gandhinagar|surat|vadodara|baroda|rajkot|navsari|jaipur|kochi|cochin|chandigarh|mohali|indore|bhopal|coimbatore|thiruvananthapuram|trivandrum|lucknow|kanpur|nagpur|nashik|visakhapatnam|vizag|vijayawada|bhubaneswar|patna|ranchi|guwahati|dehradun|mysore|mysuru|mangalore|mangaluru|madurai|goa|ludhiana|amritsar|varanasi|raipur)\b/i;
const OPEN_WORLD = /\b(anywhere|worldwide|world ?wide|global(ly)?|international|apac|asia|south asia|asia[- ]pacific|all countries|any location|ist\b|utc ?\+ ?5:?30|gmt ?\+ ?5:?30)/i;
const REMOTE = /\b(remote|work from home|wfh|anywhere|worldwide|distributed|home[- ]based|telecommut)/i;
// Words that describe how, not where. What is left of a location part after removing them is a place.
const MODE_WORDS = /\b(remote|hybrid|on-?site|in[- ]office|fully|first|job|jobs|work from home|wfh|flexible|not stated|distributed|home[- ]based|telecommute|100%|or|and|only|based|anywhere)\b/gi;
export const placesIn = (loc) => String(loc ?? '').split(/[·,|/;()]/)
  .map((p) => p.replace(MODE_WORDS, ' ').replace(/[-–—:_%+\s]+/g, ' ').trim()).filter((p) => p.length > 1);
const ANY_COUNTRY_LIMIT = /\b(only|based in|must (be|live|reside)|eligible to work in|authori[sz]ed to work in|residents? of|citizens?)\b/i;

// A remote role whose title names another region ("Account Executive - DACH", "Engineering Manager EU/UK") is for
// people there, whatever the location field says.
// Codes are matched case-sensitively ("DE", "FR" are countries; "de" in a name is not).
const OTHER_REGION_CODE = /\b(US|USA|U\.S\.|UK|EU|EMEA|DACH|LATAM|ANZ|BNL|FR|DE|NL|SE|CET|EST|PST|CST)\b/;
const OTHER_REGION_NAME = /\b(united states|north america|americas|canada|latin america|united kingdom|ireland|europe|germany|german|france|french|spain|spanish|italy|italian|benelux|nordics?|poland|netherlands|dutch|australia|new zealand|japan|japanese|korea|korean|brazil|mexico|portugal|northeast|northwest|southeast|southwest|midwest|east coast|west coast|florida|texas|california|new york|illinois|georgia|ohio|washington|colorado|arizona|massachusetts|virginia|carolina|pennsylvania|michigan|new jersey|tennessee|oregon|utah|hawaii|nyc|austin|san antonio|san francisco|bay area|seattle|boston|chicago|denver|atlanta|dallas|houston|philadelphia|miami|los angeles|san diego|san jose|honolulu|toronto|vancouver|montreal|london|berlin|munich|paris|amsterdam|dublin|madrid|barcelona|lisbon|warsaw|sydney|melbourne|tokyo|seoul|são paulo|sao paulo|mexico city)\b/i;
export const titleNamesOtherRegion = (title) => OTHER_REGION_CODE.test(title ?? '') || OTHER_REGION_NAME.test(title ?? '');
// Clinical roles outside India need a local licence ("Licensed Psychologist - Remote" on a worldwide board is a US job).
// Titles in another job market's language ("Practicante / Becario", "Werkstudent") are for that market.
const LICENSED_ROLE = /\b(licensed|therapist|psychologist|psychiatrist|clinician|counsel?lor|nurse|rn|lpn|lcsw|lpc|physician|pharmacist|dentist|social worker|attorney|mental health practitioner|practicante|becario|pasante|estagi[aá]rio|werkstudent|praktikant|stagiaire|alternance)\b/i;

// India = an Indian place is named. Open = remote with no country limit, or a worldwide/APAC/Asia limit.
export function locationClass(job) {
  const loc = String(job.location ?? '');
  if (INDIA.test(loc)) return 'india';
  if (titleNamesOtherRegion(job.title) || LICENSED_ROLE.test(job.title ?? '')) return null;
  const remote = job.remote || REMOTE.test(loc);
  if (!remote) return null;
  if (OPEN_WORLD.test(loc)) return 'open';
  // "Remote - USA", "US-Remote or San Francisco", "AR-Argentina-Remote": a place remains, and it is not India.
  if (placesIn(loc).length === 0) {
    // "Remote" with no place: trust it unless the post itself limits the country (e.g. "US only").
    const head = String(job.text ?? '').slice(0, 1500);
    // Arbeitnow is a Europe board: its "remote" means remote within Europe unless the post says otherwise.
    if (job.source === 'arbeitnow' && !OPEN_WORLD.test(head) && !INDIA.test(head)) return null;
    if (/\b(us|usa|u\.s\.|united states|canada|uk|united kingdom|europe|eu|emea|latam|americas|australia|germany)\b[^.\n]{0,30}\bonly\b/i.test(head)) return null;
    if (ANY_COUNTRY_LIMIT.test(head) && /\b(united states|us|usa|canada|uk|europe|eu)\b/i.test(head) && !INDIA.test(head)) return null;
    return 'open';
  }
  return null;
}

// ---------- seniority ----------

// The public audience is freshers and experienced people, not executives.
const EXEC = /\b(vp|svp|evp|vice president|chief|cxo|ceo|cto|cfo|coo|cmo|director|head of|head,|president|general counsel)\b/i;
export const isExecutive = (job) => EXEC.test(job.title ?? '');

// ---------- scam and low-quality signals ----------

export const SCAM_RULES = [
  ['fee', /\b(registration|application|processing|joining|training|onboarding|placement|documentation|interview|verification|kit|uniform)\s+(fee|fees|charges?|amount|cost)\b/i],
  ['fee', /\b(pay|deposit|send)\s+(rs\.?|₹|inr|\$|usd)\s?\d/i],
  ['pay-to-apply', /\bpay(ing)?\s+(to|before you|in order to)\s+(apply|join|start|get (the )?job)|\bpay to apply\b/i],
  ['deposit', /\b(security|refundable|caution)\s+deposit\b|\binvestment (is )?required\b|\badvance payment\b/i],
  ['telegram-only', /\bt\.me\/|\b(contact|message|dm|join|reach|ping)\b[^.\n]{0,25}\btelegram\b|\btelegram\b[^.\n]{0,20}(@|only|handle|group|channel)/i],
  ['whatsapp-only', /\b(whatsapp|wa\.me)\b[^.\n]{0,25}(\+?\d[\d\s-]{8,}|only|me\b)|wa\.me\//i],
  ['personal-email', /\b(send|mail|email|share)\b[^.\n]{0,40}\b[\w.+-]+@(gmail|yahoo|hotmail|outlook|rediffmail|ymail)\.com\b/i],
  ['mlm', /\bmlm\b|\bnetwork marketing\b|\bmulti[- ]level marketing\b|\bpyramid scheme\b|\bdirect selling agent\b/i],
  ['easy-money', /\b(earn|income|salary)\b[^.\n]{0,30}\b(per day|daily|\/day)\b[^.\n]{0,30}\b(from home|mobile|phone)\b|\bguaranteed (income|earnings?|salary|job)\b|\bno interview\b|\bdaily payout\b|\bget rich\b/i],
  ['trading-scheme', /\b(forex|binary options?|crypto signals?)\b[^.\n]{0,30}\b(earn|profit|returns?)\b/i],
  ['adult', /\bonlyfans\b|\bfansly\b|\b18\+|\badult (content|entertainment|chat)\b|\bchat with (subscribers|fans)\b|\bwebcam model\b|\bsugar (daddy|baby)\b/i],
  ['unpaid', /\bunpaid (internship|intern|role|position|work|job|trial)\b|\bno stipend\b|\bvolunteer (role|position)\b|\bequity[- ]only\b/i],
  ['commission-only', /\bcommission[- ]only\b|\b100\s?% commission\b|\bcommission based only\b/i],
  ['data-entry-bait', /\b(copy[- ]paste|form filling|captcha (typing|entry)|sms sending|ad posting)\s+(job|work)\b/i],
];

// Many honest posts carry a fraud warning ("we never charge a registration fee", "beware of fake WhatsApp offers").
// A match whose own sentence says never/not/no/beware/fraud before it is that warning, not the scam.
const NEGATED = /\b(never|not|no|don't|doesn't|won't|do not|does not|will not|without|beware|fraud|fraudulent|scam|fake|caution|warning)\b/i;
export function scamReason(job) {
  const text = `${job.title ?? ''}\n${job.company ?? ''}\n${job.text ?? ''}`;
  for (const [why, re] of SCAM_RULES) {
    const g = new RegExp(re.source, re.flags.includes('g') ? re.flags : `${re.flags}g`);
    for (const m of text.matchAll(g)) {
      const sentence = text.slice(Math.max(0, m.index - 90), m.index).split(/[.!?\n]/).pop();
      if (!NEGATED.test(sentence)) return why;
    }
  }
  return null;
}

// Evergreen and placeholder postings are not openings.
export const JUNK_TITLE = /^test\b|\btest (job|posting|role)\b|do not apply|\bdummy\b|\bsample job\b|general application|talent (pool|community|network)|expression of interest|open application|future opportunit|join our talent|speculative application|internal only/i;

// A real employer: named, not hidden. ATS boards are company boards, so their name is real by construction.
const HIDDEN_COMPANY = /^(unknown|confidential|anonymous|undisclosed|stealth|private|hidden|n\/?a|tbd|our client|a client|hiring|company|employer|recruiter|staffing)\b/i;
export function companyOk(job) {
  const name = String(job.company ?? '').trim();
  return name.length >= 2 && !HIDDEN_COMPANY.test(name);
}

// ---------- category ----------

const T = {
  intern: /\b(intern|internship|interns|trainee|apprentice(ship)?|graduate (program|trainee|engineer|analyst)|new grad|fresher|freshers|campus hire|entry[- ]level|junior trainee|stipend)\b/i,
  delivery: /\b(delivery (executive|partner|associate|boy|agent|rider|driver|person|staff)|delivery station|driver|chauffeur|rider|courier|last[- ]mile|fleet (associate|executive)|picker|packer|warehouse (associate|executive|operator|worker|staff)|fulfil?ment (center |centre )?associate|sortation associate|inbound associate|outbound associate|loader|logistics (associate|executive)|dispatch (associate|executive))\b/i,
  graphic: /\b(graphic|visual designer|visual design|illustrat\w*|motion (designer|graphics?)|brand designer|creative designer|video editor|video editing|animator|animation|2d artist|3d artist|art director|packaging designer|presentation designer|thumbnail|dtp operator|photo editor|content designer \(visual\))\b/i,
  uiux: /\b(ui|ux|ui\/ux|ux\/ui|user experience|user interface|product designer|product design|interaction designer|ux researcher|user researcher|design system|web designer|app designer)\b/i,
  support: /\b(customer (support|service|care|success|experience|happiness|operations)|support (specialist|agent|associate|executive|representative|engineer)|technical support|tech support|help ?desk|service desk|call cent(er|re)|bpo|chat (support|agent)|client (service|support|servicing)|cx (associate|specialist)|voice process|non[- ]voice|telephone operator|contact cent(er|re))\b/i,
  sales: /\b(sales|business development|bdr|sdr|bde|bdm|account executive|account manager|key account|inside sales|field sales|telesales|tele[- ]?caller|telecalling|pre[- ]?sales|presales|partnerships?|channel partner|territory (manager|executive)|relationship (manager|executive|officer)|lead generation|merchant acquisition|growth associate)\b/i,
  marketing: /\b(marketing|marketer|seo|sem|ppc|content (writer|writing|strategist|marketing|creator|manager|lead|specialist)|copywriter|copywriting|social media|community (manager|lead|specialist)|growth (marketer|manager|lead)|brand (manager|strategist|marketing|associate)|performance marketing|digital marketing|email marketing|pr\b|public relations|communications|campaign|influencer|affiliate)\b/i,
  it: /\b(software|developer|engineer|engineering|programmer|sde[- ]?(\d|i{1,3})?|sre|devops|servicenow|solutions? architect\w*|business systems? analyst|data (operations|governance|platform)|it (security|service|services|operations|infrastructure|specialist|engineer)|dev ops|full[- ]?stack|front[- ]?end|back[- ]?end|web dev|mobile dev|android|ios|flutter|react|node|java|python|golang|\.net|php|data (scientist|analyst|engineer)|machine learning|ml|ai engineer|llm|cloud|qa|quality assurance|test(ing)? engineer|tester|automation|security (engineer|analyst)|cyber|network (engineer|admin)|system(s)? admin|database|dba|it (support|admin|executive|analyst)|technical writer|solutions architect|blockchain|smart contract|salesforce developer|sap)\b/i,
};
// Engineering outside software is not the IT group.
const NON_SOFTWARE = /\b(mechanical|civil|electrical|chemical|manufacturing|process|field service|maintenance|structural|mep|hvac|site|production|quality control|packaging|plant|automotive|aerospace|biomedical)\s+(engineer|engineering|technician)\b/i;
const SOFTWARE_WORD = /\b(software|firmware|embedded|data|cloud|devops|web|app|ml|ai|backend|frontend|full[- ]?stack)\b/i;
const OTHER_FUNCTION = /\b(product manager|program manager|project manager|product owner|analyst|accountant|accounting|recruit\w*|counsel|legal|lawyer|finance|financial|hr|human resources|people|talent|payroll|operations|strategy|scientist|researcher|nurse|doctor|physician|teacher|tutor)\b/i;
// "Sales engineer", "solutions engineer", "support engineer": the business word wins over "engineer".
const SALES_FIRST = /\b(sales engineer|solutions? engineer|pre[- ]?sales engineer|solutions consultant|account executive)\b/i;

// Returns the function of the role (it, uiux, graphic, sales, marketing, support, delivery) or null.
export function roleFunction(job) {
  const title = String(job.title ?? '');
  const builds = /\b(engineer|developer|programmer|sde[- ]?(\d|i{1,3})?|sre|devops|architect)\b/i.test(title);
  if (T.delivery.test(title) && !builds && !/\b(software|kernel|device|manager|lead|head)\b/i.test(title)) return 'delivery';
  if (SALES_FIRST.test(title)) return 'sales';
  if (T.uiux.test(title) && !builds && !/\bproduct manager\b/i.test(title)) return 'uiux';
  if (T.graphic.test(title) && !builds) return 'graphic';
  if (T.support.test(title)) return 'support';
  // "Staff Software Engineer, Frontend (Marketing and Privacy)" builds software; it is not a marketing job.
  if (builds && T.it.test(title) && !(NON_SOFTWARE.test(title) && !SOFTWARE_WORD.test(title))) return 'it';
  if (T.marketing.test(title)) return 'marketing';
  if (T.sales.test(title)) return 'sales';
  if (NON_SOFTWARE.test(title) && !SOFTWARE_WORD.test(title)) return null;
  if (T.it.test(title)) return 'it';
  // Title says nothing useful ("Associate", "Specialist"): fall back to the source's own department/category tags,
  // but not for roles that clearly sit elsewhere (a product manager in a "Product & Design" department).
  if (OTHER_FUNCTION.test(title)) return null;
  // Only the first three tags: feeds append long keyword lists that would put almost anything anywhere.
  const tags = (job.tags ?? []).slice(0, 3).join(' | ');
  if (/\bui\b|\bux\b|user experience|product design/i.test(tags)) return 'uiux';
  if (/graphic design|video editing|illustration/i.test(tags)) return 'graphic';
  if (/customer (service|support|success)/i.test(tags)) return 'support';
  if (/\bmarketing\b/i.test(tags)) return 'marketing';
  if (/\bsales\b|business development/i.test(tags)) return 'sales';
  if (/software (development|engineering)|^engineering$|devops|information technology|programming/i.test(tags)) return 'it';
  return null;
}

// A source's "Entry level" label is trusted only when it is the only level given and the title is not a manager or
// senior role (SmartRecruiters labelled an "Area Sales Manager" entry level).
const NOT_ENTRY_TITLE = /\b(manager|senior|sr\.?|lead|principal|staff|expert|specialist|head|architect)\b/i;
// A senior/lead/manager title is never a fresher role unless it says intern (Endava's "Senior Business Analyst" came
// through as an internship on 2026-12-03).
const SENIOR_TITLE = /\b(senior|sr\.?|lead|principal|staff|manager|head|director)\b/i;
export const isFresher = (job) => (!SENIOR_TITLE.test(job.title ?? '') || /\bintern/i.test(job.title ?? '')) && isFresherRaw(job);
const isFresherRaw = (job) => T.intern.test(job.title ?? '') || /\bintern/i.test(job.employment ?? '')
  || (/\b(entry[- ]level|intern(ship)?)\b/i.test(job.experienceLabel ?? '') && !/mid|senior|lead|director/i.test(job.experienceLabel ?? '') && !NOT_ENTRY_TITLE.test(job.title ?? ''))
  || (job.experience?.min === 0 && (job.experience?.max ?? 1) <= 2 && !NOT_ENTRY_TITLE.test(job.title ?? ''))
  || (/\b(junior|jr\.?|entry[- ]level)\b/i.test(job.title ?? '') && (job.experience?.min ?? 0) <= 1 && !/\b(manager|lead|head)\b/i.test(job.title ?? ''));
// Part-time: the source's employment type, the title, or an explicit sentence in the post. "Flexible hours" alone is
// not enough in the post body (full-time posts list it as a perk), but it is in the employment type or title.
const PART_TIME_TEXT = /\b(this is a|is a|for a|offering a|hiring (a|for a)?)\s+part[- ]time (role|position|job|opportunity|contract)\b|\bpart[- ]time,? (remote|work from home|wfh)\b|\bweekends? only\b/i;
// "15-20 hours per week" is part-time; "10-40 hours per week" is not (the top of the range decides).
const HOURS_PER_WEEK = /\b(\d{1,2})\s*(?:(?:-|–|to)\s*(\d{1,2})\s*)?hours? (?:per|a|\/)\s?week\b/gi;
export function partTimeHours(text) {
  for (const m of String(text ?? '').slice(0, 4000).matchAll(HOURS_PER_WEEK)) {
    const top = Number(m[2] ?? m[1]);
    if (top >= 4 && top <= 30) return true;
  }
  return false;
}
export const isPartTime = (job) => /\b(part[-_ ]?time|temporary|freelance|hourly|flex(ible)?[- ]?(time|hours|schedule)|weekend)\b/i.test(`${job.employment ?? ''}`)
  || /\b(part[-_ ]?time|hourly|weekend|flexible hours|per hour)\b/i.test(job.title ?? '')
  || PART_TIME_TEXT.test(String(job.text ?? '').slice(0, 4000)) || partTimeHours(job.text);

// The one group a role is listed under in the digest. Part-time and fresher first (that is why people join those
// groups; part-time first because it is the rarer of the two), then the function, then "remote (other roles)" for a
// remote role with no listed function.
export function primaryCategory(job) {
  if (job.forceCategory && CATEGORY[job.forceCategory]) return job.forceCategory; // partner sign-up pages (partners.json)
  if (isPartTime(job)) return 'parttime';
  if (isFresher(job)) return 'fresher';
  const fn = job.fn ?? roleFunction(job);
  if (fn) return fn;
  if (job.locClass === 'open' || job.remote) return 'remote';
  return null;
}

// ---------- experience and salary ----------

// "3+ years", "2-4 years", "minimum 5 years", "0-1 yrs", "fresher". Returns { min, max } or null.
export function parseExperience(text, title = '') {
  const s = `${title}\n${String(text ?? '').slice(0, 6000)}`;
  if (/\b(freshers?( can| are)? (welcome|apply|eligible)|no (prior )?experience (required|needed)|0\s*[-–to]+\s*1\s*(years?|yrs?))\b/i.test(s)) return { min: 0, max: 1 };
  const range = s.match(/\b(\d{1,2})\s*(?:\+\s*)?(?:-|–|—|to)\s*(\d{1,2})\s*\+?\s*(?:years?|yrs?)\b/i);
  if (range && Number(range[1]) <= Number(range[2]) && Number(range[2]) <= 15) return { min: Number(range[1]), max: Number(range[2]) };
  const plus = s.match(/\b(\d{1,2})\s*\+\s*(?:years?|yrs?)\b/i) || s.match(/\b(?:minimum|min\.?|at least|over)\s*(?:of\s*)?(\d{1,2})\s*(?:years?|yrs?)\b/i)
    || s.match(/\b(\d{1,2})\s*(?:years?|yrs?)\s*(?:of\s*)?(?:\w+\s){0,3}experience\b/i);
  // Above 12 it is almost always the company's age ("20+ years in business"), not the candidate's experience.
  if (plus && Number(plus[1]) <= 12) return { min: Number(plus[1]), max: null };
  if (T.intern.test(title)) return { min: 0, max: 1 };
  return null;
}

export function experienceText(job) {
  const e = job.experience;
  if (e) {
    if (e.min === 0 && (e.max ?? 0) <= 1) return 'Freshers welcome (0-1 yr)';
    if (e.max != null && e.max !== e.min) return `${e.min}-${e.max} yrs`;
    return `${e.min}+ yrs`;
  }
  if (job.experienceLabel && !/not applicable|^n\/?a$/i.test(job.experienceLabel)) return job.experienceLabel;
  return 'Not stated';
}

const CUR = { USD: '$', INR: '₹', EUR: '€', GBP: '£' };
const money = (n, cur) => {
  const sym = CUR[cur] ?? (cur ? `${cur} ` : '');
  if (cur === 'INR' && n >= 100000) return `${sym}${+(n / 100000).toFixed(1)} L`;
  if (n >= 1000) return `${sym}${+(n / 1000).toFixed(n >= 100000 ? 0 : 1)}k`;
  return `${sym}${n}`;
};
// Only what the source states. Text-only "LPA" ranges are read from the post, nothing is estimated.
export function salaryText(job) {
  const s = job.salary;
  if (s?.summary) return String(s.summary).replace(/\s+/g, ' ').trim().slice(0, 80);
  if (s && (s.min || s.max)) {
    const range = s.min && s.max && s.min !== s.max ? `${money(s.min, s.currency)}-${money(s.max, s.currency)}` : money(s.max || s.min, s.currency);
    return `${range}${s.period ? ` per ${s.period}` : ''}`;
  }
  const lpa = String(job.text ?? '').match(/\b(\d{1,2}(?:\.\d)?)\s*(?:-|–|to)\s*(\d{1,2}(?:\.\d)?)\s*(?:lpa|lakhs? per annum|lakh p\.?a\.?)\b/i);
  if (lpa) return `₹${lpa[1]}-${lpa[2]} LPA`;
  return null;
}

// ---------- the pipeline ----------

// null = kept, else the reason the role was dropped.
// The window is 7 days; run.mjs passes 14 for part-time and delivery only when 7 days gave fewer than 3 of them.
export const WIDE_AGE_DAYS = 14;
export function dropReason(job, nowMs, { maxAgeDays = MAX_AGE_DAYS } = {}) {
  if (!job.title || !job.url) return 'incomplete';
  if (!/^https?:\/\//i.test(job.url)) return 'no-link';
  if (job.postedMs == null) return 'no-date';
  const age = (nowMs - job.postedMs) / DAY_MS;
  if (age > maxAgeDays) return 'old';
  if (age < -1) return 'future-date';
  if (!companyOk(job)) return 'no-company';
  if (JUNK_TITLE.test(job.title)) return 'not-an-opening';
  if (isExecutive(job)) return 'executive';
  const scam = scamReason(job);
  if (scam) return `scam:${scam}`;
  if (!job.locClass) return 'location';
  if (!job.category) return 'category';
  return null;
}

// Adds the derived fields every later step uses.
export function enrich(job) {
  const out = { ...job };
  out.locClass = locationClass(out);
  out.experience = parseExperience(out.text, out.title);
  out.fn = roleFunction(out);
  out.category = primaryCategory(out);
  return out;
}

// 0-100. Fresh, in India or open to India, on the company's own page, with pay and experience stated.
export function score(job, nowMs) {
  const ageDays = Math.max(0, (nowMs - job.postedMs) / DAY_MS);
  let s = 40 * Math.max(0, 1 - ageDays / MAX_AGE_DAYS);
  s += job.locClass === 'india' ? 20 : 12;
  s += job.via ? 5 : 15; // company ATS board = direct apply on the employer's own page
  if (salaryText(job)) s += 10;
  if (job.experience) s += 5;
  if (String(job.text ?? '').length > 600) s += 5;
  if (job.category === 'fresher') s += 5;
  // The groups are for freshers and working people, not only the top of the ladder: 0-5 years is lifted,
  // 8+ years and principal/staff titles are lowered (still eligible, just later in the list).
  if (job.experience && job.experience.min <= 5) s += 8;
  if ((job.experience?.min ?? 0) >= 8 || /\b(principal|staff|distinguished)\b/i.test(job.title ?? '')) s -= 8;
  return Math.round(Math.max(0, Math.min(100, s)));
}

// Normalised "company|title" so the same role from two sources, two cities, or with a work-mode suffix
// ("3D Artist - MacBook Expert" and "... - AI Trainer", "Video Editor (Remote IN)") is one role.
const TITLE_NOISE = /\(.*?\)|\[.*?\]|\b(ai (trainer|tutor)|remote|hybrid|contract|freelance|part[- ]time|full[- ]time|urgent(ly)?( hiring)?|hiring)\b/gi;
export const fingerprint = (job) => {
  const company = String(job.company ?? '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const words = String(job.title ?? '').toLowerCase().replace(TITLE_NOISE, ' ').split(/[^a-z0-9]+/).filter(Boolean);
  return `${company}|${words.join(' ')}`;
};

// Best role per fingerprint: a company board beats a feed (direct apply link), then the higher score.
export function dedupe(jobs) {
  const best = new Map();
  for (const j of jobs) {
    const fp = fingerprint(j);
    const cur = best.get(fp);
    if (!cur || (cur.via && !j.via) || (!!cur.via === !!j.via && j.score > cur.score)) best.set(fp, j);
  }
  return [...best.values()];
}

// Candidates per category, best first: at most `perCompany` roles of one company in a category, and at most
// `perCompanyTotal` of one company across the first `top` places of all categories (places after `top` are
// stand-ins for roles whose apply link fails the live check, so they do not count).
// The scarcest categories claim the per-company quota first, so a company's one graphic role is not lost to its
// fifth IT role.
export function rankByCategory(jobs, { perCompany = 2, perCompanyTotal = 3, top = 8 } = {}) {
  const pools = Object.fromEntries(CATEGORIES.map((c) => [c.id, []]));
  for (const j of [...jobs].sort((a, b) => b.score - a.score || b.postedMs - a.postedMs)) {
    const pool = pools[j.category];
    if (!pool) continue;
    if (pool.filter((x) => x.company === j.company).length >= perCompany) continue;
    pool.push(j);
  }
  const groups = Object.fromEntries(CATEGORIES.map((c) => [c.id, []]));
  const total = new Map();
  const scarcestFirst = CATEGORIES.map((c) => c.id).sort((a, b) => pools[a].length - pools[b].length);
  for (const cat of scarcestFirst) {
    for (const j of pools[cat]) {
      const inTop = groups[cat].length < top;
      if (inTop && (total.get(j.company) ?? 0) >= perCompanyTotal) continue;
      groups[cat].push(j);
      if (inTop) total.set(j.company, (total.get(j.company) ?? 0) + 1);
    }
  }
  return groups;
}

// One factual line on why the role is worth a click. Built only from fields the source gave.
export function whyGood(job, nowMs) {
  if (job.evergreen) {
    // A sign-up page has no posting date: say what it is, never "posted today".
    return `Always open: official sign-up on ${job.company}${/s$/i.test(job.company) ? "'" : "'s"} own site, ${String(job.employment ?? '').replace(/^.*· /, '')}.`;
  }
  const bits = [];
  const ageDays = Math.floor((nowMs - job.postedMs) / DAY_MS);
  bits.push(ageDays <= 0 ? 'Posted today' : ageDays === 1 ? 'Posted yesterday' : `Posted ${ageDays} days ago`);
  if (!job.via) bits.push(`apply on ${job.company}${/s$/i.test(job.company) ? "'" : "'s"} own careers page`);
  if (job.category === 'fresher' || job.experience?.min === 0) bits.push('open to freshers');
  if (job.locClass === 'open') bits.push('remote, open to India');
  else if (job.remote) bits.push('remote option');
  if (salaryText(job)) bits.push('salary disclosed');
  return `${bits.join(', ')}.`.replace(/^./, (c) => c.toUpperCase());
}
