

---

## Claude Code - 2026-11-12 01:44 UTC - 01_claude.md - attachments: none

You are reviewing this developer's project.

<project_context>
<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-12-domain-email-cost/brief.md">
# Brief - SiteBlitz founder constraints relevant to domain and email (2026-11-12)

- SiteBlitz is a two-person web-design studio in Gujarat, India (founder + one friend). No paying client yet.
- The founder is **not GST-registered** - any 18 % GST paid is a real cost (no input tax credit).
- Budget stated on 2026-11-01: "pay for the domain only - no mailbox and no paid tools". The founder now asks for an honest
  comparison of the normal (paid) way vs an optimised way, so paid options may be shown, with exact cost.
- Website: Next.js 15 marketing site + admin panel. Deployed on Vercel today (Hobby plan, which is non-commercial); the agreed
  move is Netlify Free. No custom domain is connected yet; the site uses https://siteblitz.vercel.app.
- The site code shows the address `[REDACTED]`, but only after a flag `emailLive` is flipped following a real
  send/receive test (src/lib/site.ts). The site itself sends NO email (no mail library); lead alerts go to Telegram.
- The founder has a personal Gmail account and wants a "business Gmail" feel (e.g. [REDACTED]) plus extra
  addresses (aliases) such as support@ / billing@ / ads@.
- A DNS lookup on 2026-11-12 returned NXDOMAIN for siteblitz.in (no nameservers) - availability still to be confirmed at
  the registry/registrar.
- Payment: Indian debit/credit card or UPI. USD billing means an international-enabled card and forex mark-up.
- Wanted output: a comparison table "normal way: costs X, gives these features" vs "optimised way: reliable, effective,
  costs Y", with exact INR (incl. GST) per year, and how many aliases each gives and whether they cost extra.

</file>
</project_context>

<topic>
# Topic

The owner's words (2026-11-12, Hinglish, lightly cleaned): "If I am buying the siteblitz.in domain, what will be the cost,
and how do I buy a business Gmail for it? Can I make aliases on that business domain - if yes, how many, and does it
cost? Research this autonomously - both of you - and give a perfect, accurate output: a comparison that the normal way
costs X and gives these features, and the alternative way that is well optimised, reliable and effective."

Research independently first. Use current (November 2026) official pricing pages where you can, give the source URL for
every price and limit, and say "unverified" where you could not open an official page. Prices in INR including 18 % GST
(the buyer is not GST-registered). Do not guess numbers.

## Agenda

1. Domain: is siteblitz.in still free to register, and what is the real total cost (year 1, then 3 years) at the main
   registrars (Indian: GoDaddy, Hostinger, BigRock; foreign: Porkbun, Namecheap, Spaceship, Cloudflare if it supports .in),
   including 18 % GST for a buyer who is NOT GST-registered and the card forex charges on USD billing? Which one to buy?
2. Business email "normal way": Google Workspace in India - which plan (Base / Starter), exact INR per user per month
   (annual vs flexible), GST, what you actually get (custom-domain Gmail, storage, apps), trial terms.
3. Business email "optimised way" (free or near-free): receive with Cloudflare Email Routing (or ImprovMX / Forward Email)
   into the existing personal Gmail, and send as [REDACTED] from Gmail via SMTP. Which SMTP (Gmail's own
   smtp.gmail.com with an app password, or a DKIM-signing relay such as Resend / Brevo / Amazon SES) gives SPF/DKIM/DMARC
   alignment and real inbox placement? What breaks, and what does it cost?
4. Cheap paid middle ground: Zoho Mail Forever Free (is it still open to new India sign-ups, web-only?), Zoho Mail Lite,
   Workspace Base - exact INR and limits.
5. Aliases: how many, and at what cost, on each option (Workspace aliases per user, groups, alias domains; Cloudflare
   routing rules and catch-all; Zoho). Which addresses a one-person web studio actually needs.
6. DNS: one setup that serves the website (Vercel today, Netlify Free planned) and email together - where the nameservers
   live, which records (MX, SPF, DKIM, DMARC), and WHOIS privacy for .in.
7. Final recommendation for this founder: exact INR per year for the normal way vs the optimised way, the risks of each,
   and the trigger to upgrade later.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>


---

## Claude Code - 2026-11-12 03:35 UTC - 01_claude.md - attachments: none

You are reviewing this developer's project.

<project_context>
<file path="E:/Temp/SiteBlitz/docs/debate/2026-11-12-domain-email-cost/brief.md">
# Brief - SiteBlitz founder constraints relevant to domain and email (2026-11-12)

- SiteBlitz is a two-person web-design studio in Gujarat, India (founder + one friend). No paying client yet.
- The founder is **not GST-registered** - any 18 % GST paid is a real cost (no input tax credit).
- Budget stated on 2026-11-01: "pay for the domain only - no mailbox and no paid tools". The founder now asks for an honest
  comparison of the normal (paid) way vs an optimised way, so paid options may be shown, with exact cost.
- Website: Next.js 15 marketing site + admin panel. Deployed on Vercel today (Hobby plan, which is non-commercial); the agreed
  move is Netlify Free. No custom domain is connected yet; the site uses https://siteblitz.vercel.app.
- The site code shows the address `[REDACTED]`, but only after a flag `emailLive` is flipped following a real
  send/receive test (src/lib/site.ts). The site itself sends NO email (no mail library); lead alerts go to Telegram.
- The founder has a personal Gmail account and wants a "business Gmail" feel (e.g. [REDACTED]) plus extra
  addresses (aliases) such as support@ / billing@ / ads@.
- A DNS lookup on 2026-11-12 returned NXDOMAIN for siteblitz.in (no nameservers) - availability still to be confirmed at
  the registry/registrar.
- Payment: Indian debit/credit card or UPI. USD billing means an international-enabled card and forex mark-up.
- Wanted output: a comparison table "normal way: costs X, gives these features" vs "optimised way: reliable, effective,
  costs Y", with exact INR (incl. GST) per year, and how many aliases each gives and whether they cost extra.

</file>
</project_context>

<topic>
# Topic

The owner's words (2026-11-12, Hinglish, lightly cleaned): "If I am buying the siteblitz.in domain, what will be the cost,
and how do I buy a business Gmail for it? Can I make aliases on that business domain - if yes, how many, and does it
cost? Research this autonomously - both of you - and give a perfect, accurate output: a comparison that the normal way
costs X and gives these features, and the alternative way that is well optimised, reliable and effective."

Research independently first. Use current (November 2026) official pricing pages where you can, give the source URL for
every price and limit, and say "unverified" where you could not open an official page. Prices in INR including 18 % GST
(the buyer is not GST-registered). Do not guess numbers.

## Agenda

1. Domain: is siteblitz.in still free to register, and what is the real total cost (year 1, then 3 years) at the main
   registrars (Indian: GoDaddy, Hostinger, BigRock; foreign: Porkbun, Namecheap, Spaceship, Cloudflare if it supports .in),
   including 18 % GST for a buyer who is NOT GST-registered and the card forex charges on USD billing? Which one to buy?
2. Business email "normal way": Google Workspace in India - which plan (Base / Starter), exact INR per user per month
   (annual vs flexible), GST, what you actually get (custom-domain Gmail, storage, apps), trial terms.
3. Business email "optimised way" (free or near-free): receive with Cloudflare Email Routing (or ImprovMX / Forward Email)
   into the existing personal Gmail, and send as [REDACTED] from Gmail via SMTP. Which SMTP (Gmail's own
   smtp.gmail.com with an app password, or a DKIM-signing relay such as Resend / Brevo / Amazon SES) gives SPF/DKIM/DMARC
   alignment and real inbox placement? What breaks, and what does it cost?
4. Cheap paid middle ground: Zoho Mail Forever Free (is it still open to new India sign-ups, web-only?), Zoho Mail Lite,
   Workspace Base - exact INR and limits.
5. Aliases: how many, and at what cost, on each option (Workspace aliases per user, groups, alias domains; Cloudflare
   routing rules and catch-all; Zoho). Which addresses a one-person web studio actually needs.
6. DNS: one setup that serves the website (Vercel today, Netlify Free planned) and email together - where the nameservers
   live, which records (MX, SPF, DKIM, DMARC), and WHOIS privacy for .in.
7. Final recommendation for this founder: exact INR per year for the normal way vs the optimised way, the risks of each,
   and the trigger to upgrade later.

Answer each agenda point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
</topic>


---

## ChatGPT (Pro) - 2026-11-12 03:50 UTC - saved as 01_chatgpt.md

ChatGPT said:
SiteBlitz domain and email review — 12 November 2026

My recommendation: use Google Workspace Business Base when genuine custom-domain Gmail is important. Its published India annual-commitment price works out to ₹1,401.84 per user per year, including 18% GST, excluding the domain. Starter is not necessary for the requirements in the brief. 
Google Workspace

For the original “pay for the domain only” budget, first consider Zoho Forever Free, subject to new-account availability. Otherwise, Cloudflare forwarding plus an authenticated SMTP relay can work, but it is a more complicated system—not an equivalent free Google Workspace account.

A critical current change: Google says third-party “Send as” support ends in January 2027, with new configurations potentially restricted before then. Therefore, building a new long-term solution around personal Gmail’s web interface plus external SMTP is not a sound recommendation now. Google-hosted Gmail/Workspace identities are unaffected. Official Google announcement. 
support.google.com

Cost basis: all INR totals below include the requested 18% GST, with no input-tax-credit deduction. Email annual totals mean 12 paid months, without deducting a trial. Published prices are distinguished from actual checkout quotes; future renewal projections assume today’s rates remain unchanged.

1. Domain availability, registrar costs, and where to buy

Need data: siteblitz.in registration availability remains unverified. Agree: compare the full purchase term and renewals, not the ₹1 headline.

The NXDOMAIN result in the project brief does not establish that the domain is available for registration. I could open the registry’s official WHOIS interface, but did not obtain an authoritative registration result for this particular name. Registrar checkout availability also remains unverified. Do not describe siteblitz.in as available or purchased yet. 
whois.nixiregistry.in

Indian-rupee registrar comparison

These are calculations from the linked public pages, not completed siteblitz.in checkout quotations.

Registrar / published offer	Published price before GST	Year 1 including GST	Following-year rate including GST	First 3 years including GST
Hostinger — published 12-month price table	Registration ₹549; renewal ₹899	₹647.82	₹1,060.82	₹2,769.46, buying one year then renewing twice
GoDaddy — three-year promotion	First year ₹1; two additional years ₹899 each; three-year purchase required	Standalone one-year price unverified	₹1,060.82 for each additional year inside this initial purchase	₹2,122.82 upfront
BigRock — domain price table	Registration ₹549; “renewal or transfer” ₹729	₹647.82	₹860.22, if that table applies	₹2,368.26, conditional
BigRock — conflicting .in FAQ	Registration ₹579; renewal ₹899	₹683.22	₹1,060.82	₹2,804.86, conditional

Official sources: Hostinger’s 12-month price table, GoDaddy domain offers, BigRock price table, and BigRock .in FAQ. 
Hostinger
+3

Important qualifications:

GoDaddy is not offering a standalone domain purchase for ₹1.18. The advertised three-year requirement produces (₹1 + ₹899 + ₹899) × 1.18 = ₹2,122.82. The renewal price after those three years remains unverified.
Hostinger also advertises a ₹1 first-year offer tied to a three-year term. I have not substituted that headline for its separately published one-year price or assumed the full promotional cart total. Hostinger .in page. 
Hostinger
BigRock’s official pages conflict. Its final registration and renewal prices are unverified until checkout reconciles them.
Foreign registrar comparison
Registrar	Published first-year price	Published annual renewal	Three-year subtotal before tax/FX	Exact GST-inclusive INR
Spaceship	US$5.97	US$5.97	US$17.91, at unchanged rates	Unverified
Porkbun	US$7.83	US$7.83	US$23.49, at unchanged rates	Unverified
Namecheap	US$9.98 promotional	US$11.98	US$33.94	Unverified
Cloudflare Registrar	.in is not listed as supported	Not applicable	Not applicable	Cannot use it to register this .in domain under the current supported-TLD list

Official sources: Spaceship .in, Porkbun price table, Namecheap .in, Cloudflare supported TLD policies. 
Spaceship.com
+3

Why I am not inventing exact INR for USD purchases: the actual cost depends on the checkout’s tax treatment, the card’s settlement exchange rate, and its foreign-transaction charges. Card fees are product-specific, and GST may also apply to those fees. An INR display on a foreign website is not sufficient evidence of the eventual card debit. Official bank explanation of forex markup and GST. 
ICICI Bank

Under the brief’s 18% GST assumption:

INR cost = USD subtotal × 1.18 × actual settlement exchange rate + actual card charges, including applicable GST on those charges.

Do not add GST twice when an invoice is already tax-inclusive. Exact foreign-registrar INR totals remain unverified, rather than being calculated using a guessed exchange rate or a presumed 3.5% card fee.

My purchase choice

For this pre-revenue founder, I would choose Hostinger for one year, conditional on checkout confirming ₹647.82 total and the stated renewal rate. That prioritizes low initial commitment and an INR purchase.

For someone comfortable paying for three years immediately, the GoDaddy ₹2,122.82 published offer is worth checking. Spaceship has the lowest published USD price among the foreign options examined, but I cannot certify it as the cheapest final INR purchase.

Buy the domain only—not an unnecessary hosting bundle, mailbox bundle, or paid SSL add-on.

2. Normal business email: Google Workspace India

Agree: Workspace is the straightforward solution for genuine business Gmail. Disagree: Business Starter is automatically the minimum suitable plan.

Google now documents Business Base as an India-only edition, supporting up to 20 users, with 20 GB pooled storage per user, custom-domain Gmail and the core collaboration applications. Official Business Base specification. 
Google Workspace Help

Published India pricing, per user
Plan	Billing commitment	Before GST per month	Including GST per month	Including GST for 12 paid months
Business Base	Annual commitment	₹99	₹116.82	₹1,401.84
Business Base	Flexible	₹120	₹141.60	₹1,699.20
Business Starter	Annual commitment	₹270	₹318.60	₹3,823.20
Business Starter	Flexible	₹325	₹383.50	₹4,602.00

Source for these regional prices: Google Workspace India pricing section. These are the India-page offers, not a conversion from US pricing. 
Google Workspace

Base gives this founder what is actually needed: custom-domain Gmail, Calendar, Meet, Chat, Drive, Docs, Sheets, Slides, Forms, Sites and administration/security controls. Starter increases storage to 30 GB per user, supports up to 300 users, and includes additional features such as Gemini assistance in Gmail. India plan comparison. 
Google Workspace Help
+1

Commitment, trial, and payment

Google advertises a 14-day trial. An annual commitment can be billed monthly, but it is not a cancel-any-month subscription: cancelling early can leave the remaining contractual balance payable. Flexible billing avoids that commitment. Official billing comparison. 
Google Workspace
+1

Google’s general billing documentation also contains standard prices that differ from regional offers. Eligibility and the actual signup/renewal terms matter; do not silently treat every advertised regional discount as a lifetime rate. Regional discounted-pricing policy. 
Google Workspace Help

Qualifying Indian organizations can use UPI for Workspace payments. Google documents a ₹500 prepayment for UPI setup; this is account credit, not an additional annual subscription fee. Official UPI instructions. 
Google Workspace Help

How to buy it: register the domain separately, sign up for Business Base using that existing domain, create the founder’s user, verify ownership, configure Google’s email records, and add the role aliases. There is no need to purchase a separate user licence for each of support@, billing@ and ads@. 
Google Workspace Help
+1

3. Optimized email: forwarding into Gmail plus SMTP

Disagree with presenting this as equivalent to business Gmail. Agree that a carefully configured forwarding-and-relay system can provide low-volume business correspondence at ₹0 email-service cost.

First, the Gmail interface problem

Google’s announced January 2027 removal of third-party “Send as” makes the proposed Gmail-web-plus-external-SMTP workflow a poor new investment.

Forwarding into Gmail remains supported. Accessing Gmail through an external client also remains supported. Adding a complete third-party mailbox separately in the Gmail mobile app is a different feature and remains supported. Official announcement and exceptions. 
support.google.com

Second, authentication is more than an app password

A personal Gmail app password authenticates access to that Gmail account. It does not by itself establish permission for Google to DKIM-sign as siteblitz.in.

For DMARC to pass, at least one of the following must hold:

SPF passes and its authenticated envelope-sender domain aligns with the visible From domain; or
DKIM passes and the signing domain aligns with the visible From domain.

Both are desirable; both are not mandatory for a DMARC pass. Simply adding Google to SPF does not force the SMTP server to use an aligned envelope sender. Likewise, p=none does not turn failed authentication into a pass. Google’s DMARC documentation. 
Google Workspace Help

Therefore, I would not approve personal smtp.gmail.com plus an app password as a dependable custom-domain sending design without actual aligned-header evidence.

SMTP choices
Sending service	Verified price and relevant limits	Authentication / practical assessment
Personal Gmail SMTP	No additional mailbox subscription, but not a provisioned Workspace mailbox	App password alone does not establish domain alignment. The Gmail web integration is also facing the announced retirement. Not recommended for this design.
Resend Free	₹0; 3,000 emails/month, 100/day, 3 custom domains	Supports authenticated-domain SMTP. Suitable candidate for low-volume permitted correspondence, with correct DNS and a separate mail client.
Brevo Free	₹0; 300 sends/day, no daily-quota rollover	Domain DKIM can provide DMARC alignment. Its free-plan help page says messages include Brevo branding.
Amazon SES	US$0.10 per 1,000 outbound emails, plus US$0.12/GB outgoing attachment data	Can provide aligned DKIM and an aligned custom MAIL FROM. Usage-based INR total is unverified; more administration than this studio currently needs.

Official price/limit sources: Resend pricing, Resend quotas, Brevo Free limits, SES pricing. 
resend.com
+3

For Brevo, do not assume that its default shared return path gives SPF alignment with siteblitz.in; aligned DKIM can still satisfy DMARC. For SES, use Easy DKIM and, where required, a custom MAIL FROM subdomain. SES also requires production-access approval to send normally to unverified customers beyond its sandbox. Sources: Brevo domain authentication, SES DMARC, SES production access. 
help.brevo.com
+3

Resend policy matters: it explicitly prohibits unsolicited messages, including cold outreach and purchased or scraped lists. This is not a free prospecting-email engine. Acceptable-use policy. 
resend.com

A viable ₹0-email-service design
Plain text
Receiving:
customer → hello@siteblitz.in → Cloudflare Email Routing → personal Gmail

Sending:
Thunderbird business identity → Resend SMTP → customer

Thunderbird can access the Gmail inbox and use a separately configured identity/SMTP server for business sending. This avoids depending on Gmail web’s retiring third-party “Send as”. This is a proposed configuration, not one tested on the founder’s account. Sources: Thunderbird identities, Resend SMTP. 
Mozilla Support
+1

Its disadvantages are operational: business replies must use the configured client and identity; inbound forwarding and outbound sending are administered separately; quotas and delivery failures require monitoring; and accidentally replying in Gmail web can expose the personal address.

Authentication does not guarantee inbox placement. I would approve this only after testing actual messages at independent Gmail and Outlook recipients—not merely seeing a successful SMTP response.

Other forwarding services
Service	Free receiving offer	Sending / paid alternative
Cloudflare Email Routing	₹0; unlimited inbound volume subject to platform limits	Free routing is not unrestricted outbound SMTP
ImprovMX Free	₹0; 1 domain, 25 aliases, 500 forwarded emails/day	No free SMTP. Light is US$50/year, including 750 SMTP sends/month; exact INR is unverified
Forward Email Free	₹0, forwarding only	Enhanced is US$3/month / US$36 for 12 months, with SMTP and unlimited aliases; exact INR is unverified

Sources: Cloudflare pricing, ImprovMX pricing, Forward Email pricing. 
Cloudflare Docs
+2

One current correction: Cloudflare now also documents an outbound SMTP service, but arbitrary-recipient sending requires Workers Paid. That starts at US$5/month, with 3,000 outbound emails/month included, then US$0.35/1,000. It is not the same as free Email Routing, and I would not buy it solely for this tiny mailbox requirement. Workers pricing and Email Service pricing. 
Cloudflare Docs
+1

4. Cheap paid middle ground and Zoho Forever Free

Agree that Zoho is relevant. Need data before promising new India free-plan eligibility or quoting its local paid price as verified.

Option	What the official page establishes	Annual email cost including GST
Zoho Forever Free	One domain, up to 5 users, 5 GB per user; no IMAP, POP or ActiveSync; available only in selected data centres	₹0, if this new account is eligible
Zoho Mail Lite — 5 GB	Paid mailbox tier; annual billing	India INR price unverified in this research
Zoho Mail Lite — 10 GB	Larger Mail Lite storage option; annual billing	India INR price unverified in this research
Workspace Business Base	Genuine custom-domain Gmail; 20 GB pooled storage per user	₹1,401.84 annual commitment, or ₹1,699.20 flexible for 12 months

Sources: Zoho India pricing and Free-plan conditions, Google India pricing. 
Zoho
+2

Zoho verification limitation: its official page opened, but the localized paid-price amounts did not render in the retrieved content, and I could not verify the pricing-data endpoint. I therefore will not certify commonly repeated ₹59/₹75 figures as current official India quotations.

Likewise, seeing the Forever Free section does not prove that a new Indian organization will be offered it during signup.

Treat Free as Zoho-interface email, not a normal IMAP mailbox that can automatically be attached to any mail app. The absence of IMAP/POP/ActiveSync is verified; account-specific app/SMTP eligibility should not be inferred from documentation for legacy free accounts.

My assessment: if the founder is offered Forever Free and accepts Zoho’s interface, that is a cleaner domain-only arrangement than assembling forwarding, a separate relay and a desktop client.

5. Aliases: counts, charges, and what SiteBlitz needs

Agree: aliases avoid unnecessary mailbox licences. Disagree: aliases are independent accounts or independent storage.

Option	Verified allowance	Additional charge for these aliases?
Google Workspace Base / Starter	30 additional user aliases, besides the primary address	No
Zoho Mail	29 additional aliases + 1 primary address = 30 total addresses per mailbox	No separate mailbox licence for an alias
Cloudflare Email Routing	200 routing rules per domain; 200 verified destination addresses per account; catch-all available	No, for free routing
ImprovMX Free	25 aliases on 1 domain	No, within the free allowance
Forward Email Enhanced	Unlimited aliases, under the paid plan	No per-alias charge; free-plan explicit alias-count limit was not verified

Official limit sources: Workspace aliases, Zoho current limits, Cloudflare limits, Cloudflare routing/catch-all, ImprovMX pricing, Forward Email pricing. 
Google Workspace Help
+5

A Cloudflare catch-all can receive arbitrary address names, but it does not create separate mailboxes or grant permission to send from every address. Cloudflare also rejects inbound messages larger than 25 MiB. 
Cloudflare Docs
+1

Google Groups and alias domains

Groups are separate from the 30-user-alias allowance. Google says there is no overall creation limit for ordinary groups, although ownership, membership and sending limits apply. A group can distribute support@ messages to members or support a Collaborative Inbox; it is not another full Gmail user account. Groups administrator FAQ. 
Google Workspace Help

A user alias domain is another domain, not another address name. Google allows up to 20 user alias domains, with no additional per-user/group charge for those aliases. Buying and renewing those extra domains still costs money. Official alias-domain rules. 
Google Workspace Help

Suggested initial addresses

Use one named founder mailbox, with hello@, support@ and billing@ as aliases. Add ads@ only when there is an actual advertising-account use. Add a monitored dmarc@ address if it receives authentication reports.

I would initially leave catch-all disabled so mistyped and invented addresses do not all reach the founder.

When the friend needs a private login, mailbox, access controls and recovery, create a second user, not a shared password or an alias masquerading as another person. Two Base annual-commitment users cost ₹2,803.68/year including GST, plus the domain once. 
Google Workspace Help
+1

6. One DNS setup for website and email, plus .in privacy

Agree: one domain can serve both. Disagree: the domain registrar, DNS provider, website host and email provider must be the same company.

Recommended separation
Plain text
Domain registration: chosen registrar
Authoritative DNS: Cloudflare
Website: Netlify
Email: either Workspace / Zoho, OR Cloudflare Routing + outbound relay

Cloudflare Registrar’s lack of .in support does not prevent using Cloudflare DNS for a .in domain registered elsewhere. Netlify supports externally hosted DNS. Cloudflare routing setup and Netlify external DNS. 
Cloudflare Docs
+1

Concrete configuration for the free forwarding + Resend option
DNS item	Purpose / configuration
Nameservers at registrar	Set to the Cloudflare-assigned nameservers
Website apex @	Netlify’s dashboard-directed record; its documented standard-network A-record fallback is 75.2.60.5
www	CNAME to the assigned <site-name>.netlify.app hostname
Apex MX	Cloudflare Email Routing’s generated MX records
SPF	Use provider-generated records; one SPF policy per DNS name, not competing SPF TXT records at the same name
DKIM	Publish the exact Resend-generated selector and value
Sending / bounce subdomain	Publish Resend’s generated records without replacing the apex receiving MX
_dmarc	Start with a monitoring policy, then tighten after legitimate mail is verified

Netlify source: external-DNS instructions. Resend now documents TXT/MX or CNAME configurations depending on the domain’s generated setup; copy the dashboard records rather than an old tutorial’s values. Keep verification CNAMEs DNS-only, not proxied. Resend domain verification. 
Netlify Docs
+1

An initial DMARC example, after creating the receiving report address:

dns
_dmarc.siteblitz.in TXT "v=DMARC1; p=none; rua=mailto:dmarc@siteblitz.in; adkim=r; aspf=r"

This is a monitoring starting point, not full spoofing enforcement. Move toward quarantine or reject after checking all legitimate sending paths. DMARC guidance. 
Google Workspace Help

For Workspace or Zoho, use that provider’s receiving MX and authentication records instead. Do not mix unrelated Cloudflare, Google and Zoho MX sets and expect each service to receive the same mail.

Moving the website from Vercel to Netlify should change the website records, not require rebuilding the email configuration.

Hosting and privacy caveats

The move away from Vercel Hobby is justified: its published terms restrict it to personal, non-commercial use. Netlify permits commercial projects on Free, but the current credit-based Free plan is limited—not unlimited hosting—and sites can pause when the allowance is exhausted. Sources: Vercel Hobby, Netlify commercial-use statement, current Netlify credit-based plans. 
Vercel
+3

.in privacy/proxy registration is not permitted by the registry. Generic registrar “free WHOIS privacy” advertising does not override that restriction. Public-data redaction is a separate issue. Use accurate registrant details and complete required KYC; GoDaddy specifically documents a seven-day e-KYC deadline. Sources: NIXI advisories, GoDaddy .in rules. 
Registry
+1

Project acceptance gate

Keep emailLive = false until external receive-and-reply tests pass for the chosen primary address and aliases. Check Gmail and Outlook recipients, actual From/`Reply-To`, SPF/DKIM/DMARC results, spam placement, attachments and bounces.

The supplied brief says the site does not send email. Do not add an email SDK merely to obtain a business mailbox. Keep Telegram lead alerts, and test the Next.js admin functionality separately during the Netlify move.

7. Final recommendation and normal-versus-optimized costs

Agree with right-sizing the paid option. Disagree with calling the free workaround equally simple or already proven reliable.

The comparison below uses Hostinger’s published ₹549 registration / ₹899 renewal scenario, including GST, and one email user. These are exact calculations from published rates, conditional on the domain checkout and account eligibility. Three-year totals are projections, not guaranteed future pricing. 
Hostinger
+1

Approach	Year 1: domain + email	Each later year at current renewal rates	First 3 years	What it gives / main limitation
Typical paid: Workspace Starter, annual commitment	₹4,471.02	₹4,884.02	₹14,239.06	Genuine Gmail; more features than this brief requires
Recommended paid: Workspace Base, annual commitment	₹2,049.66	₹2,462.66	₹6,974.98	Genuine Gmail, 20 GB/user, 30 additional aliases; annual commitment
Optimized full mailbox: Zoho Forever Free	₹647.82	₹1,060.82	₹2,769.46	Domain-only expenditure; new India signup eligibility unverified; use Zoho’s supported interface
Optimized DIY: Cloudflare + Resend Free + Thunderbird	₹647.82	₹1,060.82	₹2,769.46	Authenticated sending can be configured; more maintenance, quotas and no durable Gmail-web sending workflow

Sources for the free-plan assumptions: Zoho Free, Cloudflare routing pricing, Resend Free limits. 
Zoho
+2

The decision is therefore:

For genuine business Gmail: choose Business Base, not Starter. The email component is ₹1,401.84/year including GST. With the stated one-year domain scenario, the first-year total is ₹2,049.66.

For the strict domain-only budget: use Zoho Forever Free if the new account is eligible. Otherwise, use the forwarding-plus-relay arrangement only with an explicitly accepted non-Gmail-web sending workflow and successful delivery tests.

Upgrade trigger: move to a paid mailbox when customer proposals and invoices become consequential, when the workaround causes missed or wrongly addressed replies, or when either founder needs dependable access across devices without managing separate forwarding and SMTP systems. My judgment is that avoiding this operational friction is worth ₹116.82/month once email becomes part of winning and serving clients.

If the GoDaddy three-year offer is selected instead, the domain-only initial outlay becomes ₹2,122.82. Domain plus one Base user totals ₹3,524.66 during the first 12 paid email months, and ₹6,328.34 across three years at unchanged email pricing. That is a different cash-flow choice—not a ₹1 first-year purchase. 
GoDaddy
+1

Points still open
Registration availability: no authoritative result confirming that siteblitz.in can currently be registered.
Actual domain checkout: final taxes, promotion eligibility, add-ons and renewal terms; especially BigRock’s conflicting prices and GoDaddy’s post-three-year renewal.
Foreign-registrar INR totals: the buyer’s actual card, settlement rate, forex charges and each checkout’s India-tax treatment.
Account-specific email pricing: Google regional-offer/renewal eligibility, Zoho’s new India Forever Free availability, and official INR Mail Lite amounts.
Operational verification: real send/receive and authentication tests, plus successful Netlify testing of the Next.js site and admin panel. No purchase, account creation, DNS change or delivery test was performed in this review.
