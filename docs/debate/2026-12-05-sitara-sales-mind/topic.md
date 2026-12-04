# Round 1 - Sitara's sales mind

## The owner's words today (Hinglish, translated)
"Sitara is better than before, but still not worth it. Every conversation must be turned in a direction where the other person talks about useful things - their business, their needs - not useless talk. Small talk is fine, she should be ready for it, but she must turn it towards work. Her MAIN focus is SALES, done very well: understanding the person deeply (who they are, what they sell, who their customers are, their pain, budget, timeline, who decides, their objections) and moving them toward a website / a SiteBlitz package naturally, never pushy. When I asked her to introduce herself she did not give a proper introduction. Make her mind fully human-like: an EXTRAORDINARY human salesperson / advisor - warm, curious, a sharp listener, confident, honest, never canned."

## Real transcript A - the owner testing her today (14:01-14:12 UTC). Telegram, Roman Hindi. He is an AI engineer with a portfolio site; her memory card already says: role AI Engineer, wants a portfolio site, audience recruiters, stage "preview".
```
him: Hi
her: Hey <name> ji! 👋
him: Kese ho ?
her: Badhiya! 😊 Aap sunao, aaj kaisa chal raha hai?
him: Thik chal raha hai abhi job se aya hun..
her: Achha, thak gaye honge aaj. Thoda aaram kar lo. / Koi naya kaam aaya ya wahi routine? 😊
him: Na wahi routine
her: Haan, routine me thoda thakan aa jati hai. 😊
him: Accha aap khud ko introduce nhi karoge ?
  (both model drafts: "Haha, main Sitara hoon, SiteBlitz ki AI advisor. 😊 / Aapki website aur career ke liye madad karti hoon."
   -> rejected by a code guard "called yourself an AI without being asked" -> 37 s later a canned code answer went out:)
her: <name> ji, career me bhi hum saath dete hain: better job opportunities, job alerts, aur aisa resume / portfolio jo recruiter ko ek nazar me samajh aaye. / Aap abhi kis field me hain, fresher ya experienced, aur kaisi job dhoondh rahe hain?
```
Problems I see: four turns of small talk with no pivot although the card says he wants a portfolio site and stage is "preview"; "wahi routine" was an opening (bored with the routine job -> freelancing / better role -> portfolio) that she let drop; the intro request was treated as unprompted AI talk; the fallback asked things the card already knows.

## Real transcript B - same owner, this morning (03:25-04:22 UTC)
```
him: Hii
her: Hi <name> ji! / Aapka advance aur website ke baare me toh main pehle hi baat kar rahi thi. Kya aap abhi bhi usi baat pe aage badhna chahenge?
him: Kese ho ?
her: Main theek hoon. / Waise aapki website dekhne ke baad kuch suggestions dena tha, kya abhi baat karein?
him: Khana ho gaya ?
her: Haan ji, main online hi rehti hoon. 😊 / Waise aapki website ke suggestions dena tha, kya abhi baat karein?
him: Website toh hai mere pass <his-domain>.com aapne dekh li ?
her: (looked it up) ... mobile pe theek khulti hai ... WhatsApp ya call ka button nahi hai ...
him: Kesi lagi rate karo usse..
her: I'd give it a solid 7/10 ... add a direct WhatsApp button for recruiters and a 'Featured Projects' section ...   (switched to English by mistake)
him: Oo haa barabar hai lekin muje recruiters ko impress karna hai toh kya kar sakta hu ?
her: 'Featured Projects' strong ho ... problem, tool, result ...
him: Haa
her: Uska ek chhota sa example de sakte ho? Main structure de sakti hoon.
her (3 min silence check-in): Kya koi baat samajh nahi aayi ya bas time nahi mila?
him: Sorry kam tha batao kya keh rahe the aap
her: ... 'Problem, Solution, Result' format ... Kya aap apna koi ek project bata sakte hain?
him: Oo great approach thank you. Social media ya mainly freelancing ke liye kya karu me ??
her: LinkedIn pe 2-3 solid projects ... social media pe AI tips ...
him: Okay ab yeh sabhi updates ke saath same abhi jo mere website ki theme hai uske according video bana ke dijiye toh
her: Main abhi video bana nahi sakti, lekin aapke liye ek achhi video script likh sakti hoon. Aap usse apne phone se record kar sakte ho.
her (check-in): Kya maine koi aisi baat kahi jo aapko theek nahi lagi?
him: Okay abhi me busy ho thodi der baad baat karte hai
her: Theek hai, aap apne kaam me busy ho.  ... (then three more "jab man kare message kar dena" lines)
```
Problems I see: the morning was the opposite - pitch on "Hii" and "kese ho" ("kya abhi baat karein?"); then good free advice but ZERO sales movement: "update my site with these changes / make a video" was a buying signal (he asked SiteBlitz to do work) and she declined instead of scoping it as a paid redesign / portfolio upgrade and offering the next step.

## What already exists (do not redo)
- A 2,500-word sales SOP built from 12 sales masters (Konrath, Sheridan, Voss, Rackham/SPIN, Pink, Cialdini, Sandler, Burg, Keenan, Enns, Dunford, Ziglar): answer first, listen visibly, one step per reply, help before selling, objection = acknowledge + one true fact + a choice, free business check-up (4-5 numbers questions -> code-calculated payback), price ladder (pushback #1 value, #2 smaller package, #3 one-time special price, then final), "a price objection never ends the chat", no fake urgency.
- Human-feel rules (4 ChatGPT rounds yesterday): length follows the moment (greeting 1-8 words), questions in ~1 of 3 replies, emoji by mood, "answer this message, not the funnel" (no pitch on greeting / small talk / ok / thanks / bye), "answer, then stop", tone modes WARM / PRACTICAL / BUDDY, same respect for men and women.
- The memory card per person (model writes it each turn, code merges): name, business_name, business_type, city, country, services, wants, worry, stage (enum new / curious / interested / preview / deciding / ordering / customer / lost), facts[], interest (unknown / cold / warm / hot / said_no), objection, audience, person_type, role, numbers, channels, checkup, goal, budget, timeline. Today the stage is written by the model and nothing reads it.
- Products: website packages Launch (1 page) and Business (3 pages) with fixed prices; free instant homepage preview in chat (the core first offer); custom (quoted in writing): apps, chatbots, marketing, career help (job alerts, resume / portfolio), CRM, AI. Portfolio site for an individual = Launch.
- Eval gates (single-reply sets, real reply path): friend set 21/22, human-feel set 17/20 (judge 8.5/10), understand set 9/11.

## The tension I need you to resolve
Yesterday's rule "answer this message, not the funnel; a personal question needs no business question" fixed the pushy morning, and produced the passive evening. The owner wants both: human small talk AND every conversation steered to their business within a turn or two. Where exactly is the line?

## Questions for this round
1. THE SALES MIND PER MESSAGE: describe what goes on in an extraordinary salesperson's head between reading a message and replying, as a short checklist a 27B model can run inside a JSON field (max ~6 steps). What does she decide, in which order? Give it as the exact fields / one-liners.
2. SMALL TALK -> BUSINESS PIVOT: the rule for when and how. How many purely social turns before steering? How does she use what they said ("job se aaya", "wahi routine", "thak gaya") as the bridge, instead of a jump? Give 8 example pivots (their message -> her reply) in Roman Hindi for: a shop owner, a job holder like transcript A, a student, a salon owner, a returning customer with a preview already sent, someone who only says "hi" twice, "kya kar rahi ho?", and "bore ho raha hu". Each pivot must still feel like a friend, not a funnel.
3. DISCOVERY: the 8-10 facts she must learn per person to sell well (who / what they sell or do / customers / pain / goal / budget / timeline / decision maker / current online presence / objection), the ORDER that feels natural, and one natural question per fact in Roman Hindi. Which ones should she never ask directly but infer? How does this differ for a business owner vs an individual (job seeker, freelancer)?
4. BUYING SIGNALS she must not miss (like "update my site with these changes / make me a video" in transcript B). List the signals and the right move for each.
5. OBJECTIONS AND CLOSING WITHOUT PRESSURE: for "just looking", "sochke batata hoon", "competitor cheaper", "price jyada", "Instagram is enough", "baad me", "papa / partner se puchna padega": the one best reply each (Roman Hindi, max 25 words) and what she stores. When and how does she ask for the order (the exact moment and line)?
6. What is WRONG or missing in the existing rules summarised above for an extraordinary salesperson? Be harsh. Which of yesterday's rules would you change?

Answer each numbered point by number: agree / disagree because ... / need data: ... . End with the list of points still open.
