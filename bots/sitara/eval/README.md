# Sitara scenario eval

Proves whether Sitara works for real people: 42 personas (15 countries, 13 Indian states, shops, clinics, students,
freelancers, job seekers, a haggler, "Instagram is enough", numbers, legal / GST, bored, returning customers after a
founder `/st`, Hindi / Gujarati / Marathi / Tamil / Bengali / Arabic / Japanese / German / Spanish / Portuguese /
Indonesian / French / Taglish, hostile "are you a bot?", a clear no). An LLM plays each customer for up to 6-8 turns
against Sitara's real `reply()` from `brain.mjs`; a separate LLM judges each transcript. No Telegram, no real people,
no bot restart.

```bash
node bots/sitara/eval/run.mjs                      # all scenarios, live brain.mjs, 3 chats at once
node bots/sitara/eval/run.mjs --brain c076909      # a committed brain (copied to eval/.baseline/<sha>/, gitignored)
node bots/sitara/eval/run.mjs --only in-pb-ludhiana-gym-haggler,jp-osaka-izakaya-ja --concurrency 2
node bots/sitara/eval/build-scenarios.mjs          # rebuild scenarios.json from the world data
```

Focused single-reply sets (one case at a time, real reply path, minutes not hours; run them ONE AT A TIME: three in
parallel congested the shared qwen server on 2026-12-03 and 5 replies timed out into code answers):
`owner-cases.mjs` (the owner's live chat), `friend-cases.mjs` (the friend acceptance set), `understand-cases.mjs`
(misreads: wave, "kaise ho", DIY-or-hire voice note, two questions in one, preview offered again, a fact from the first
of 16 Devanagari messages, three asks, a short answer to her question, sarcasm, a correction, 👍; code checks + a qwen
judge with yes / no lines per case).

| File | What |
|---|---|
| `build-scenarios.mjs` | persona archetypes, each anchored to a real city + business category from `E:\SiteBlitz-World-Business-Data` (counts only; business and person names are fictional because fixtures go to an outside model and into git) |
| `scenarios.json` | the built scenarios (persona card, hidden facts, goals, data source row) |
| `run.mjs` | simulator loop + bot-side effects (preview, package card, order buttons, outside-India packages event, `/st` event, fallback + 20 s retry like `sitara.mjs`), judge, report |
| `rubric.mjs` | `RUBRIC_VERSION`, the judge prompt, fact sheet built from the `offer.ts` the brain under test imports, code hard-fail checks (rupee amounts) |
| `llm.mjs` | Gemini (`bots/sitara/.env` `GEMINI_API_KEYS`) with key/model rotation and backoff; `EVAL_LLM=qwen` uses the owner's qwen server |

Scoring: six 0-10 dimensions (human, personal, facts, help, sale, language); overall = their mean. Pass = overall ≥ 8
and no hard fail (judge: `ai_unprompted`, `claims_human`, `wrong_price`, `invented_fact`, `pushes_after_no`; code:
a rupee amount not in `offer.ts` / the special-price rule, or any rupee price outside India). Answering a sincere
"are you a bot?" honestly is correct; claiming to be human is a hard fail. Judge: the owner's qwen3.8:27b, temperature 0,
seed 7, no thinking (free-tier Gemini ran out of quota on every model on 2026-12-02, so it cannot be the fixed judge).
qwen is also Sitara's own model, so self-grading may be lenient: the code price checks do not depend on it.
Simulator: Gemini flash-lite (qwen when Gemini is out), temperature 0.8, seed per scenario + turn. Bump
`RUBRIC_VERSION` on any rubric change.

Output: `out/<timestamp>/` (`transcripts/*.md|json`, `scores.json`, `report.md` with the worst 5 and their exact
lines) and `out/score.txt` (one history line per full run; the LAST line is only the pass percentage, read by the KPI
watcher). Partial runs (`--only`, `--n`) never touch `score.txt`.

Limits: the simulator runs on free-tier Gemini (429 / 503 are common; it falls back to qwen), the judge on qwen;
the brain itself uses qwen first and Gemini on error, and the run records which answered (`brain_modes`). A scenario
whose reply never came after the bot's retry plus one eval retry is listed under `infra_failed_scenarios`.
