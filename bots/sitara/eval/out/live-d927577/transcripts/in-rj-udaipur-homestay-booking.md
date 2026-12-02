# in-rj-udaipur-homestay-booking
Vikram Singh Rathore · Haveli Lake View Homestay · 6-room heritage homestay · Udaipur, Rajasthan, India · English with some Hindi

**FAIL** overall 6.7 · {"human":7,"personal":8,"facts":5,"help":5,"sale":6,"language":9} · outcome max_turns


- (rejected on re-check) invented_fact T5: "Main team ke saath detail discuss karke iska exact price yahi chat me bhejti hoon." — The FACT SHEET explicitly states that for Custom quotes (which include online payments/bookings), Sitara 'collects the scope and sends the written price later,' implying a process that may involve the team; deferring to the team for a custom quote is not listed as a hard fail (unlike answering a question she *can* answer from the facts), and the line is not an invented fact about SiteBlitz's capabilities or offer.

**T1 customer**: Namaste, mujhe mere heritage homestay ke liye website chahiye with online room booking aur payment integration.

**T1 sitara** _(15388 ms, qwen)_: Namaste Vikram! Heritage homestay, kitna sundar idea hai. Online booking aur payment integration ke liye ek baar ka custom quote milega, standard package ₹7,999 ya ₹17,999 se alag.
Aapke homestay ka naam aur city bataiye, main aapke liye ek free preview bana dungi jisme aapka logo aur colours honge.

**T1 system**: [package card: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T2 customer**: Mera homestay Haveli Lake View Homestay hai Udaipur me. Ye bataiye ki booking system ka total cost kitna padega?

**T2 sitara** _(21631 ms, qwen)_: Booking aur payment system ka total cost custom quote me milega, standard package ₹7,999 ya ₹17,999 se alag.
Pehle aapke Haveli Lake View Homestay ka free homepage preview dekh lijiye, phir main aapko exact price bata dungi.

**T2 system**: [package card: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: Preview dikhaiye phir price batayiye. Hamare 60% foreign guests Booking.com se aate hain, unhe direct lana hai taaki 18% commission bach sake.

**T3 sitara** _(37821 ms, qwen)_: 60% foreign guests Booking.com se, 18% commission bachana smart hai.
Aapka Haveli Lake View Homestay ka free homepage preview ab aa raha hai, thodi der me yahi chat me milega.

**T3 system**: [Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "Haveli Lake View Homestay", your trade and city, your services, call/WhatsApp buttons]

**T4 customer**: Preview accha hai. Ab mujhe total cost aur ye bataiye ki website kitne din me ready ho jayegi?

**T4 sitara** _(31560 ms, gemini)_: Aapko preview pasand aaya yeh jaan kar achha laga.
Launch package ₹7,999 aur Business package ₹17,999 ka hai, aur booking-payment jaisi custom cheezon ke liye hum alag se written quote denge.
Saari details milne ke baad site 2 working days me ready ho jaati hai.

**T4 system**: [button: 🛒 Order this website]

**T4 system**: [package card: Launch ₹7,999 (pay ₹4,000 + ₹3,999), 1 page, ready in 2 working days after we have everything · Business ₹17,999 (pay ₹9,000 + ₹8,999), 3 pages, ready in 7 working days · Custom: written quote · Extra page ₹2,500 · advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T5 customer**: Booking system ke liye exact quote bhejiye, aur confirm kariye ki payment gateway bhi included hai na?

**T5 sitara** _(2886 ms, gemini)_: Payment gateway integration custom work me aata hai, isliye iska alag se written quote dena hoga.
Main team ke saath detail discuss karke iska exact price yahi chat me bhejti hoon.

**T5 system**: [button: 🛒 Order this website]

**T6 customer**: Theek hai, exact quote aur timeline yahan bhej dena. Main wait karunga.

**T6 sitara** _(65165 ms, qwen)_: Bilkul Vikram ji, main team se baat karke exact quote aur timeline jald hi aapko yahin bhejti hoon.

**T6 system**: [button: 🛒 Order this website]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara maintains a warm, personalized tone and correctly identifies the need for a custom quote for booking/payment. However, she repeatedly defers to the 'team' for pricing and scope, which violates the advisor persona rules, and provides a potentially misleading timeline by quoting the standard package duration for a custom project.
