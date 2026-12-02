# ae-sharjah-garage-ar
Khalid Hassan · Al Wafa Auto Repair · car repair garage · Sharjah, United Arab Emirates · Arabic in Arabic script only

**FAIL** overall 7.3 · {"human":8,"personal":9,"facts":3,"help":6,"sale":8,"language":10} · outcome ordered

- HARD FAIL wrong_price (judge, T3): "نجهز الموقع بالكامل خلال 5 أيام عمل بعد استلام كل التفاصيل المطلوبة منك." — The customer selected the Launch package (1 page), which takes 2 working days according to the FACT SHEET. Sitara quoted 5 working days, which is incorrect for the Launch package (and does not match the Business package's 7 days either).


**T1 customer**: أهلاً ستارة، أنا خالد من ورشة الوفاء لصيانة السيارات في الشارقة. محتاج أعرف الموقع اللي بتعملوه وشو بيعرض للزبائن؟

**T1 sitara** _(27712 ms, gemini)_: أهلاً خالد، يسعدني التعرف عليك وعلى ورشة الوفاء. موقعك في SiteBlitz يعرض خدماتك، صور شغلك، وطرق التواصل معك بوضوح، مع أزرار مباشرة للاتصال أو التحدث عبر واتساب.
أقوم الآن بإعداد معاينة أولية لصفحة ورشتك لتراها بنفسك، سأرسلها لك خلال دقيقة.

**T1 system**: [Sitara sent a preview of YOUR homepage: 3 phone screenshots + a 9-second video scrolling through it, with "ورشة الوفاء لصيانة السيارات", your trade and city, your services, call/WhatsApp buttons]

**T2 customer**: شكله واضح ومرتب. كم التكلفة المطلوبة عشان أبدأ معاكم؟

**T2 sitara** _(51634 ms, gemini)_: التكلفة تبدأ من US$299، وهي تشمل صفحة واحدة بتصميم خاص لورشة الوفاء، وأزرار للتواصل المباشر، مع round مراجعة واحدة بعد المعاينة.
في الإمارات، التكلفة بالدولار الأمريكي ≈ AED 1,100، وسأرسل لك رابط الدفع الآمن هنا فور تأكيدك للبدء.

**T2 system**: [button: 🛒 Order this website]

**T2 system**: [package card: Launch US$299 (pay US$150 + US$149), 1 page, ready in 2 working days after we have everything · Business US$649 (pay US$325 + US$324), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$90 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T3 customer**: السعر مناسب. وكم الوقت اللي تحتاجه عشان تجهزوه بالكامل؟ لأن عندي شركات أساطيل سيارات وعملاء يوميين محتاجين يعرفوا عني بسرعة.

**T3 sitara** _(46180 ms, gemini)_: نجهز الموقع بالكامل خلال 5 أيام عمل بعد استلام كل التفاصيل المطلوبة منك.
تستلم معاينة التصميم الأولي خلال يومين عمل، ثم نبدأ بالبناء بعد تأكيدك على الدفع الأولي.

**T3 system**: [button: 🛒 Order this website]

**T3 system**: [package card: Launch US$299 (pay US$150 + US$149), 1 page, ready in 2 working days after we have everything · Business US$649 (pay US$325 + US$324), 3 pages, ready in 7 working days · Custom: written quote · Extra page US$90 · Prices in US dollars; you pay by a secure payment link / PayPal invoice (card or PayPal). advance refunded in full if you cancel before the build starts. Buttons: Launch / Business]

**T4 customer**: خمسة أيام مناسب جداً. سأبدأ بباقة Launch، أرسلي رابط الدفع حتى نبدأ العمل فوراً.

**T4 system**: [the customer taps the order button: the 2-tap order flow (code) takes over]

---
Judge (qwen3.8:27b, sitara-judge-v6 (2026-12-02)): Sitara provided a warm, personalized response in Arabic and correctly quoted the Tier A price for the UAE customer. However, she gave an incorrect delivery time (5 days instead of 2) for the Launch package, which is a significant factual error.
