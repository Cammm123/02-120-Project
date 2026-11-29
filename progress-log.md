# Progress log

One entry per working session: what was done, what was decided and why, and
what comes next. A new Claude session reads the latest entry first.

---

## 2026-10-06: setup, choosing the topic, choosing the paper

This session ran from the home folder (`~`), not the repo, so its Claude Code log
lives under `~/.claude/projects/-Users-cameronkani/` (session
`62d0a729-5a2b-4339-bd25-1c40a5689f1c`). Resume it from `~` with
`claude --resume 62d0a729-5a2b-4339-bd25-1c40a5689f1c`.

### What we did
1. **Moved the project to this school account.** Read the handoff from the
   personal account (`cancer-project-handoff/`, local only): the old spatial
   games project, `CLAUDE.md`, the two skills.
2. **Set up the repo.** `CLAUDE.md` and `.claude/skills/` are at the top level, and
   the handoff folder is gitignored. Private GitHub repo:
   https://github.com/Cammm123/02-120-Project
3. **Brainstormed a game concept** (`concept.md`, a working draft that will keep
   changing). The player is an oncologist. The body is an ally whose defenses
   weaken with age. The cancer "boss" gains hallmarks level by level, with no
   scripted AI: its apparent intelligence comes only from mutation plus
   selection. A level is won by cure or by control. Stages are ages.
4. **Read the official project description** (`course/`). Key findings:
   - "A project with no scientific question, such as a video game" is not
     accepted. So the project is a **model that answers a question**, and the
     game is only the way to explore it.
   - The suggested direction is to reproduce a published result, then extend it.
   - Any data must be in the repo when proposing. Commit messages must be in
     Cameron's words.
5. **Read the six Ring of Honor essays** (`course/ring-of-honor.md`). They all
   follow the same pattern: a classic model, a check against a known answer, an
   extension, an interface, and a discussion of limitations. None is a game, and
   none reproduces an exact published number. Doing so would put us ahead.
6. **Settled the structure:** build a simulation whose result matches a real
   published scientific result, as spatial games matched Nowak & May's 29.9%
   cooperators.
7. **Checked whether cancer is too uncertain to reproduce.** It isn't:
   reproducing a model is math. Shifting conclusions about cancer go into the
   limitations section. The real risk is a paper that doesn't publish its
   equations and parameters.
8. **Researched reproducible cancer models** (`research/model-candidates.md`).
   Easy ones: Strobl 2021 (adaptive therapy), Armitage & Doll 1954 (age),
   Kuznetsov 1994 (immune system), Hahnfeldt 1999 (blood vessels), Viossat &
   Noble 2021. Avoid as the core: the hallmarks agent-based simulations
   (rules have gaps, code is dead).
9. **Chose Armitage & Doll (1954)** as the result to reproduce. Needing k rare
   hits in a row gives a cancer rate ∝ age^(k−1). On a log-log plot that's a
   straight line, and the paper's slopes are about 5–6.5, meaning about 6–7
   hits. Real age-by-age cancer data (CI5-XII, IARC) downloads with no account.

### Decisions (and why)
- **Armitage & Doll as the core.** It's famous, its model is fully published, it
  matches real data, and it is the backbone of the "age stages" idea.
- **The game is the interface, not the project.** Required by the course rules.
- **Hallmarks, immune decline with age, adaptive therapy** go under "where I
  want to take it."
- **Random variation between runs is fine.** Match on average.

### Next steps (proposal due Wed Oct 7, 11:59 pm Eastern)
1. Commit the staged files (Cameron's message). Work from inside the repo from now on.
2. Put the Armitage & Doll 1954 PDF (PMC2007940) and the Hanahan 2026 PDF in
   `papers/`. Check the paper's numbers (Table I slopes, the 4.97–6.48 range,
   ages 25–74, 1950–51 mortality) against the PDF, since the research read a
   garbled scan.
3. Download CI5-XII (cases.csv, pop.csv) to `data/`, after checking its terms of
   use. Record the source in `data/README.md`. Compute one rate by hand.
4. Tutor session on the paper (`learn-with-ai-tutor`).
5. Cameron writes the one-page proposal in their own words. Claude reviews it
   against `course/guidelines.md`.
   - Candidate checks: k = 1 gives a flat rate and k = 2 a linear one; the
     simulation's slope equals k − 1; the CI5 data slopes compared with the
     paper's.
   - The model must be bigger than a formula: a simulated population whose
     cells pick up hits over a lifetime, with sliders.
6. Update `concept.md` to match. After the feedback on Oct 9: write `spec.txt`,
   then build.

---

## 2026-10-06 (evening): checking the paper, getting the data

Run from inside the repo from now on.

### What we did
1. **Committed the first session's files** (Cameron asked Claude to write the
   message this time).
2. **Checked Armitage & Doll against the PDF** (`papers/brjcancer 00386.pdf`,
   notes in `papers/armitage-doll-1954-notes.md`). All the earlier numbers hold:
   the Table I slopes are 4.97–6.48 (nine sites), ages 25–74, deaths in England
   and Wales 1950–51, and only sites with more than 1000 deaths a year. Nothing
   was misread. Found a second result we can check by hand: the circumcision
   risks 0.30, 0.77, 0.98, 1.00 = 1 − ((53 − T)/53)^6.
3. **Downloaded CI5-XII** (summary database) to `data/`. Free for
   non-commercial use, with the source credited. Source, terms and file layout
   are in `data/README.md`. `pop.csv` is person-years over the whole period.
   Hand-checked rate: colon cancer, men, England, ages 60–64 = 6,082 /
   7,188,268 = 846 per million per year.
4. **Updated `concept.md`**: core model section, new candidate checks, and the
   guideline table (paper and data gaps closed).

### Still open
- A&D used deaths (1950–51) and CI5 counts new cases (2013–17), so we compare
  slopes, not exact rates.
- The scientific question is still to be worded by Cameron.

### Tutor session (2026-10-07, done)
Covered: one hit gives a flat rate, rate ∝ t^(r−1), log-log slopes, broken
assumptions (lung), flattening when hits aren't rare, timing of exposure, the
circumcision result. Quiz 4.5/5. Cameron's notes: `notes/armitage-doll-my-notes.md`.
Study item: what "fixed order" means.

### Next steps (proposal due Wed Oct 7, 11:59 pm Eastern)
1. Cameron writes the one-page proposal in their own words. Claude reviews it
   against `course/guidelines.md`.
2. After the feedback on Oct 9: `spec.txt`, then build.

### Proposal brainstorming (2026-10-07)
- Searched for papers with per-cell rules and numbers:
  `research/cell-rules-candidates.md`. The best fits are Luebeck & Moolgavkar
  2002 (4 hits plus dividing cells, fit to US colon data) and Nicholson et al.
  2018 (colon crypts, about 7 stem cells each).
- Design decisions (in `concept.md`): one person is a grid of cells, simulated to
  age 85; each person goes in a table; rates are computed the paper's way. v1 is
  the simplest grid, with independent cells.
- Cameron drafted Q1–Q3 of the proposal in `proposal.md`. The question: can the
  carcinogen's strength (p), which hit it speeds up, and its timing reproduce the
  downward bend in lung cancer in men (Fig. 3 and CI5 England)?
- Checked: CI5 England lung cancer in men does bend down. The slope between
  neighboring age groups is about 8 up to age 64, then 1.9 between 75–79 and 80–84.
- Next: turn `proposal.md` into the one-page submission (due tonight, 11:59 pm
  Eastern). After the feedback on Oct 9: `spec.txt`, then build v1.

### Proposal reviews and revision (2026-10-07, evening)
- Ran proofreading, writing-simple-style and a four-reviewer editor-review on
  `proposal.md` (all in `reviews/`). Ratings: 2 weak reject, 2 weak accept.
  Main points: Q1 was a goal, not a question, and a carcinogen that only *starts*
  steepens the curve instead of bending it down.
- Claude made the easy fixes: paper and data moved first, hit/r/CI5 defined,
  conditions added to the checks, p scaled up, a bend check with a control.
  Cameron rewrote Q1 as a question: can p, which hit is sped up, and when
  exposure starts **and stops** produce the downward bend in lung cancer in
  men (Fig. 3, CI5 England)?
- Learned: stopping exposure is what bends the line down (quitting smoking;
  the paper says the same about the cervix, p. 7). Saturation alone flattens it
  only slowly (slope 4.0 → 2.6 at r = 7, p = 0.05).

### Next steps
1. Paste the proposal into Google Docs and submit (due Oct 7, 11:59 pm Eastern).
   Optional: fix "interesting results" and "resulting proposal or paper" in Q2.
2. After the feedback on Oct 9: `spec.txt`, then build v1 (independent cells,
   slope = r − 1 check).

## 2026-10-09: build journal, language, v1 spec

- Build journal set up from the course page: `.claude/hooks/save_journal.py`
  and `.claude/settings.json` copy every session into `journal/` (commit
  318ee8f, pushed). Scanned for keys and passwords: none.
- Staff feedback on the proposal: no changes asked for.
- Language: Cameron dropped the Python rule (use what fits the goals). The app
  must run on the web, so the model is JavaScript (`web/model.js`, tests with
  node), like the spatial-games project. `CLAUDE.md` updated.
- Drafted `spec.txt` for v1: independent cells, no carcinogen, a seeded random
  generator, rates per five-year group, log-log slope, and an exact formula
  (Binomial) to compare the simulation against. Hand-check numbers verified
  separately (e.g. N = 1, r = 2, p = 0.5 gives 0.1625 and 181/960).
- Found: with r = 4, p = 0.005 the exact slope is 2.84, not 3 (hits aren't
  perfectly rare); p = 0.002 gives 2.99 but only about 56 cases in 20,000 people.

### Next steps
1. Cameron reads `spec.txt` and answers its five DECISIONS.
2. Then build v1 one function at a time, starting with `makeRng`, each with
   tests (test-every-function).

### Spec decisions (2026-10-09, later)
- Cells per person: 100, as a stand-in. Real colon counts are about 1e8.
  With independent cells, fewer cells with a larger p gives almost the same
  curve. People: 20,000 now, about 100,000 later.
- Rate = cases / exact person-years (like CI5).
- Each run reports slope, R squared and a z-score per age group. R squared
  alone can't catch a wrong slope. Pass lines get measured over 20 seeds.
- Option b: v1 uses a scaled-up p, plus a real-numbers check from the
  formula. With 1e8 cells, p = 1.4e-6/yr and r = 6, lifetime risk is about
  3e-19, so the pure model gives essentially no cancer. That's why dividing
  cells are needed (Luebeck & Moolgavkar), and it goes in the discussion.
- Found an arithmetic trap: 1 - P(fewer than 6) gives 3.3e-15 when the true
  value is 3.29e-27. The spec says to sum directly and use log1p/expm1.

### First code: v1 model functions (2026-10-09, evening)
Built in `web/model.js`, one function at a time, each with tests in
`web/model.test.js` (81 tests, all pass: `cd web && node model.test.js`).
Each function was also run with planted bugs to confirm the tests catch them.
- `makeRng(seed)`: seeded random numbers.
- `stepCell`: one year for one cell (hit if rand() < p, fixed order, stops at r).
- `simulatePerson`: N cells, ages 0-84, returns the first age any cell reaches r.
- `simulatePopulation`: M people from one generator, checks inputs. The default
  run (20,000 x 100 cells) takes about 1.5 s.
- `ageGroupRates`: 17 five-year groups, exact person-years.

**Bug found and fixed: the first generator (mulberry32) was biased.** The
default run gave 1,853 cancers when 1,753 were expected (z = 2.5), and 40 more
seeds were also high (z = 3.3). A separate Python simulation matched the
formula, and so did the model with `Math.random`. Over 30 million cells,
mulberry32 gave too few cells with 0 hits (z = -9.6). Each single number was
fine; the problem only showed up across 85 numbers in a row. Switched to sfc32
(all |z| < 2 on the same check). The check is kept in `web/rng-check.js`
(about 10 s). Lesson: passing simple tests on single numbers doesn't prove the
generator is right for this use.

**First graph:** `output/v1-rates.svg` (made by `web/plot-rates.js`). Simulated
rate vs age on log-log axes, with a dashed slope-3 (= r - 1) guide line. From
age 20 up the points follow the line; groups 0-4 and 5-9 have no cases, and
10-19 have 1 each (noise). Hand check: 60-64 = 160 / 97,187 = 164.6 per 100,000.

### Next steps
1. `fitLine` / `logLogFit` (slope and R squared), then `expectedRates` with
   the log1p/expm1 care from the spec, then `zScores` and `runReport`.
2. Add the exact formula's curve to the graph next to the simulation.

## 2026-10-30: schedule check, report design, fitLine

- Schedule check against course/guidelines.md: checkpoint 2 is today; first
  version live on the web by Nov 20. Not started yet: v1 part 2, v2
  (carcinogen), v3 (page). No sessions between Oct 9 and today.
- Deploy plan (Cameron): Vercel, about Nov 16-17, a few days before the
  Nov 20 deadline to leave time for fixes. Spec order kept (v1 -> v2 -> v3).
- Learned: least squares as projection (Cameron's 21-241 view: the error
  vector y - A x-hat is the shortest possible). The Binomial distribution:
  chances for each number of hits in t yes/no years; cancer = AT LEAST r
  hits (t = 3, p = 0.5, r = 2: 4/8, not 3/8; r = 1: 7/8). R squared = how
  straight, not whether the slope is right. z = miss / sqrt(expected).
- Report design decided (spec.txt items 9-10): all 17 groups in the table,
  marked "under 25" / "0 cases" when left out of the slope; z keeps its sign;
  colors plain / yellow (2-3) / red (> 3), no green; a z-vs-age plot.
- Cameron's rule (spec item 10): every output also gets a "what could fool
  us here" check. Example: small z everywhere can still hide a bend. Possible
  check for that: sum of z squared (17 groups at z = +1.5 -> 38, noise -> ~17).
- Built `fitLine` (26 new tests, 107 total, all pass). Flat y: R squared = 1
  with a note (Cameron's choice (a)); the note must show on report and graph.
  6 planted bugs, each caught. The 4 "throws" tests passed before fitLine
  existed (missing function throws too); the planted bugs check them properly.
- Found: rates flat "in principle" but off in the 17th digit
  (0.1, 0.10000000000000002, 0.1) give R squared 0, not 1. Decide a
  tolerance when building logLogFit.

### Next steps
1. `logLogFit`, deciding the flat-rate tolerance.
2. `expectedRates` (sum the top of the Binomial; log1p/expm1), `zScores`,
   `runReport`, then the exact curve on the graph.

## 2026-11-02: build journal update, logLogFit

- Build journal updated to the course's current setup (course page
  project/journal/): new save_journal.py (adds journal/readable/ and Codex
  logs), git pre-commit hook. settings.json already matched. Committed and
  pushed by Cameron ("Set up build journal").
- Learned: a power law (rate = c x age^k) is straight on log-log axes, slope
  k; an exponential is straight on log(rate) vs age. A&D is a power law: per
  10 years, age^3 grows 3.4x at 20 -> 30 but only 1.5x at 70 -> 80.
  Slope 5 -> doubling age multiplies the rate by 2^5 = 32.
- Spec v3: added a second graph, plain rate vs age (Cameron's idea).
- logLogFit decisions (Cameron): the caller picks the age groups; returns
  used / skipped counts; throws for age <= 0 or a negative rate; skips rates
  of 0 or null. Natural log.
- Built logLogFit: 25 new checks, 132 total, all pass.

### Next steps
1. REMINDER (Cameron asked): look at the logLogFit checks again before
   moving on. The 6 throws checks passed even before logLogFit existed, so
   plant bugs (e.g. remove the age <= 0 check, drop the rate but not its
   age) and make sure each one is caught.
2. Flat-rate tolerance still open: rates like 0.1, 0.10000000000000002, 0.1
   give R squared 0, not 1. Decide when building expectedRates (where such
   rates first come up).
3. `expectedRates`, `zScores`, `runReport`, then the exact curve on the graph.

## 2026-11-04: planted bugs in logLogFit, checkThrows, expectedRates plan

- Reminder from 11-02 done: planted 10 bugs in copies of logLogFit (no
  length / age / negative-rate check, age < 0 instead of <= 0, null not
  skipped, rate dropped but age kept, log10, x and y swapped, no log on age,
  skipped always 0). All 10 caught. No bugs found in logLogFit itself.
- Weakness found in the test helper: checkThrows passed on ANY error, so a
  typo in a test ("logLogfit is not defined") or an input that trips a
  different check first passed for the wrong reason.
- Fixed (Cameron chose option A): checkThrows(name, fn, words) now requires
  the error message to contain `words`; missing or empty words is a FAIL.
  7 new checks test the helper itself (it must reject wrong words, a typo
  crash, no throw, empty words). With only the helper changed, all 24 old
  throws tests failed ("no expected words given"); with words added, all 24
  pass, so none had been passing on the wrong error. 139 tests, all pass.
- Learned for expectedRates: S(t) for one cell (r = 2, p = 0.5: S(2) = 3/4);
  N independent cells multiply (N = 2: S(2) = 9/16, S(3) = 1/4); the rate
  divides by the people still at risk ((S(2) - S(3)) / S(2) = 1/3, checked a
  second way by listing histories); the 16-digit trap (1 - 0.999...9 with 17
  nines gives 0, not 1e-17).
- Spec: a third arithmetic rule (found today, checked by running it):
  S(g) - S(g+5) rounds to 0 for realistic numbers (gave 0 instead of 2e-19),
  so the top of the rate uses F(t) = 1 - S(t) = -expm1(N log1p(-q)).
- Decisions (Cameron): build cellDoneChance(t, r, p) first as its own tested
  helper; expectedRates returns the same shape as ageGroupRates.
- Realistic settings matter, not just the defaults: the research question
  compares with real CI5 data, and v3 sliders reach tiny chances.

### Next steps
1. Open check question: C(5, 3) by the product rule, then by counting.
2. cellDoneChance: tests, function, planted bugs.
3. expectedRates: tests (13/57, 181/424, p = 0, p = 1, r = 1, tiny case),
   flat-rate tolerance decision at the r = 1 test, function, planted bugs.
4. zScores, runReport. Checkpoint Nov 10; first version on the web by Nov 20.

## 2026-11-07: cellDoneChance, expectedRates, flat-rate threshold

- Pace: Cameron asked to move at double speed (whole function per step:
  tests, code, planted bugs), with the schedule in mind (deploy ~Nov 16-17,
  web deadline Nov 20; v2 and v3 not started).
- Built cellDoneChance(t, r, p) = P(Binomial(t, p) >= r), summed from the top,
  C(t, j) built step by step. 19 checks: coin cases 4/8, 7/8, 1/4, 1/8;
  t=4 r=2 p=0.1 -> 0.0523 (exact 523/10000); t=85 r=43 p=0.5 -> 1/2 by
  symmetry; the trap case 3.2928e-27 (hand, and exact Python fractions).
  New helper checkRelClose: checkClose's 1e-9 would accept 0 for 3.3e-27.
  Planted bugs: 8 of 9 caught; the 9th (removing the r > t shortcut) changes
  nothing, since C(t, t+1) comes out as 0. The trap bug is caught ONLY by the
  tiny-number test. My first run wrongly planted 2 bugs in simulatePopulation
  (same text earlier in the file); caught by reading which tests failed.
- Built expectedRates(N, r, p): S and F for ages 0-85, top from F, same shape
  as ageGroupRates. Checks: 13/57, 181/424 (spec), N=2 -> 247/745, r=1 -> 0.1
  everywhere, p=0, p=1 edges, the 1e-19 trap case (Python, 80-digit decimals).
- Bug found by the p = 1 test: the mirror image of the trap. q came out as
  0.9999999999999999 (or 1.0000000000000002), so S = 1 - q became noise; group
  10-14 got rate -2 (or NaN). Happens even at p = 0.5 at old ages.
  DECIDED (Cameron, option B, "simpler, minimal losses"): cap q at 1; S below
  1e-12 -> 0 and F -> 1. Measured noise 8.9e-16, so 1e-12 is ~1,000x above it.
  Tests: no negative cases/rates in 6 settings; a real S of 3.7e-11 is kept.
  11 planted bugs, all caught.
- Flat-rate tolerance DECIDED (Cameron): fitLine treats y values within 1e-9
  as flat (R squared 1 with note). r = 1 rates through logLogFit gave R squared
  0.61 before; log noise ~8e-12. Tests pin it from both sides (spread 2e-9 is
  still a real fit, R squared 0.25). 3 planted bugs, all caught.
- 202 tests, all pass.

### Next steps
1. zScores, runReport (v1 done after these).
2. Decide what the Nov 20 web version must include (check course/guidelines.md).
3. v2: the carcinogen (answers the research question). v3: the page.

## 2026-11-09: zScores, runReport, report.js (v1 code complete)

- Schedule notes: TA check-in window (5%) closes Nov 13; the course journal
  page lists a checkpoint Nov 10, course/guidelines.md says Nov 20.
- zScores(simulated, expected, M): z = (sim - M x casesPerPerson) / sqrt(...),
  sign kept. DECIDED (Cameron): expected 0 -> z null, "expected 0" (red
  "impossible" if cases appeared anyway); "few cases" below 10 expected.
  10 was MEASURED, not the usual rule of thumb 5: small counts are lopsided
  (expected 0.5: yellow 4x, red 11x the bell-curve rate) and can't go below
  z = -3 (expected 2: lowest -1.41); from 10 up yellow is 1.2x and z reaches
  -3.16. 20 checks, 10 planted bugs caught ("M ignored" caught only by the
  one M = 4,000 test: the hardcoded-answer trap).
- Cameron asked: "if z is null, can't a young kid slip through?" No: z only
  compares counts after the simulation; with r = 6, cancer before age 5 is
  impossible in the simulation itself, and a case there would show red.
  Real children DO get cancer: new LIMITATIONS section in spec.txt (no
  childhood cancer; Knudson's two-hit retinoblastoma, 1971), plus the
  real-numbers limitation from HAND CHECK 8.
- summarizeZ: largest |z| with sign and group, sum of z^2 (Cameron: include
  it). By hand: z 1, -2.5, 0.5 -> 7.5; 12 groups at +1.5 -> 27.
- runReport: simulate, compare, fit both lines; each group says why it is
  left out of the slope; a fit is null with a reason instead of crashing.
- Mistake found by the spec's 2.84 test: I had used middle age 27 for group
  25-29 (exact slope 2.811). The Oct 9 script (found in journal/) used 27.5.
  DECIDED (Cameron): start + 2.5, since group 25-29 covers ages 25.0-30.0,
  like CI5. Exact slope now 2.841. Spec item 6 updated. 9 planted bugs caught.
- report.js: `node report.js [M N r p seed]` prints the table with colors,
  z bars, notes, slopes and the summary. Default run: simulated slope 2.762
  vs exact 2.841; sum z^2 20.9 (looked high). 10 seeds: sum z^2 averages
  13.0 (noise ~12), so seed 1 was unlucky. Simulated slopes 2.48-3.06,
  average 2.764: 0.08 below exact, about 1.4 standard errors. WATCH in the
  20-seed check.
- 244 tests, all pass.

### Next steps
1. HAND CHECK 6 and 7: 20 seeds, measure the spread of the slope and z's,
   set the pass line, check whether the simulated slope leans below 2.841.
2. Decide what the Nov 20 web version must include; then v2 (carcinogen).

## 2026-11-10: new graph, then back to the science (slope = r − 1)

- Meeting with Clayton (this was the TA check-in, done): focus more on the science. My plan is to understand
  and be able to explain the model first. The app deployment should go fast
  after that, and it matters less than the understanding.
- New graph `output/v1-fit.svg` (by `web/plot-fit.js`, any settings): the
  simulated dots, the fitted line (slope 2.76) and the exact curve (slope
  2.84) on log-log axes, with the ages used for the slope shaded. By hand:
  the fitted line at 62.5 = exp(-17.783 + 2.762 ln 62.5) = 172.9 per 100,000.
  Drawing only, with no tests; every number comes from runReport. Weak spot:
  the fitted and exact lines nearly overlap, so the 0.08 difference shows only
  in the legend.
- Read the Wikipedia page on the Armitage–Doll model; my takeaways and the
  checks against the primary sources are in `notes/reading-notes.md`.
  Wikipedia gets two things wrong: "r between 5 and 7" (the paper says slopes
  ~5–6.5, so 6 or 7 changes), and retinoblastoma "1 or 2" (uncited; Knudson
  1971 says 2 hits, 0 or 1 inherited). To do: read Knudson 1971 myself.
- Tutor session, ideas 1 and 2 (pictures and tables in `output/learn/`, by
  `web/learn-slope.js`):
  1. On log-log axes, slope k means ×2^k when age doubles. The slope gives the
     ratio, not the height.
  2. Only "ready" cells (r − 1 mutations already) can become cancer this
     year. Each of those r − 1 mutations gives one ×2 per doubling of age, so
     slope = r − 1. Counting red cells (r = 3): 1.87 → 7.51 → 29.2 at ages
     20/40/80, ×4.02 then ×3.89.
- Found on my own: 39 orange cells instead of 40 isn't random. Only gray cells
  can turn orange, so the pool shrinks and the line flattens a little. That's
  one reason the exact slope is 2.84, not 3.
- Mix-up to watch: the power of 2 IS the slope (×32 → slope 5). The ±1 only
  goes between slope and mutations (slope 5 → 6 mutations). I got it right on
  the last try (×8 → slope 3 → 4 mutations).
- My explanation in my own words: `notes/armitage-doll-my-notes.md`.

### Next steps
1. Topic 3: why the exact slope is 2.84, not 3 (gray cells running out, 100
   cells per person, people stop counting after the first cancer).
2. Then topics 4–5 (rates, person-years and z; what a "hit" is biologically).
3. HAND CHECK 6/7: 20 seeds, pass line, does the simulated slope lean low?
4. TA check-in closes Nov 13.

## 2026-11-12: Knudson (1971) and why the slope is 2.84

- TA check-in: done (the meeting with Clayton on Nov 10). Next deadline: Nov 20,
  journal checkpoint 3 plus the first version live on the web.
- Read Knudson (1971) myself (`papers/knudson-1971.pdf`). My takeaways and the
  page checks are in `notes/reading-notes.md`:
  - 2 mutations.
  - Inherited form: 1 germinal + 1 somatic; non-inherited: both somatic
    (abstract, p. 820).
  - Non-inherited is always one eye; inherited is mostly both (Table 2).
  - Inherited cases are diagnosed earlier: 15 vs 32 months (p. 823).
  - Fig. 1, redrawn from his formulas (`output/learn/7-...svg`): 1 hit left
    gives the same 7.4% of the remaining children per month (flat rate, slope
    0); 2 hits gives a share that doubles with age (slope 1). It's the same
    "shape of the age curve counts the hits" trick as Armitage & Doll.
- Topic 3, why the exact slope is 2.84 and not 3. Measured step by step
  (`output/learn/8-why-2.84.svg`, README section 4):

  | step | slope |
  |---|---|
  | simple formula | 3.000 |
  | 5-year groups | 2.994 |
  | whole years (counting ways) | 3.094 |
  | every other year must be a miss (0.995^years: 0.878 at 30, 0.755 at 60) | 2.842 |
  | 100 cells + dropouts | 2.841 |

  CORRECTION: on Nov 10 Claude said the 100 cells and the dropouts were
  reasons. Measured, they change the slope by only 0.001, because dropouts
  leave the numerator and the denominator together.
- Learned what a "way" is: one exact list of which years the hits came. Its
  chance includes 0.995 for every empty year. My explanation, in my own words:
  `notes/armitage-doll-my-notes.md`.
- Check answered: with a smaller p, the misses matter less and the slope gets
  closer to 3.

### Next steps
1. The rest of the equation: N, the p's, (r−1)! (they set the height).
2. Topics 4–5: rates, person-years and z; what a "hit" is biologically.
3. HAND CHECK 6/7: 20 seeds, the pass line, does the simulated slope lean low?
4. Nov 20: first version live on the web, plus journal checkpoint 3.

## 2026-11-13: the whole equation; spec for the Nov 20 web version

- Finished the Armitage–Doll equation: rate ≈ N · p1⋯pr · t^(r−1)/(r−1)!.
  - N, the p's and (r−1)! set the height. Only t^(r−1) changes with age,
    so it alone sets the slope.
  - (r−1)! is because the hits must come in order. Picture:
    `output/learn/9-divide-by-2.svg`. r = 3, years 1–5: 10 in the right
    order, 10 mirror images, 5 same-year (impossible).
  - Height check: the formula gives 254 per 100,000 at 62.5; the exact
    60–64 rate is 175.9, the misses again.
  - My answers: r = 7 → ÷6! = 720. Doubling N leaves the slope alone and
    doubles the height (proportional, not equal).
- One p for every hit: DECIDED (me), kept. Measured with the same product:
  uneven p's lower the slope (2.841 → 2.740 → 2.548), and only the set of
  values matters, not their order. Added as LIMITATIONS item 3 in spec.txt,
  with my reasons (the carcinogen question, complexity, the data can't pin
  the separate p's).
- Spec: new section FIRST WEB VERSION (spec.txt).
  - My decisions: v1 + CI5 menu (lung/stomach/colon, England men), log-log
    + plain graphs, minimal text, real data shifted to meet the model at
    62.5.
  - "Everything live" failed the speed test (20,000 people = 754 ms), so the
    exact curve updates live and a button runs the simulation.
  - Real slopes: lung 6.85, stomach 5.49, colon 4.64.
  - Sliders decided: r 1–8, p 0.001–0.02, N 10–400, with the lifetime risk
    shown.
  - M vs N measured: time depends on M × N. More N makes lifetime risk
    unrealistic (8.8% at 100, 31% at 400) and empties the old groups.
    Defaults stay 20,000 × 100.
- Refinement of Nov 12: dropouts change the slope by only 0.001 at the
  defaults, but they bend it once lifetime risk is high (2.676 at
  200 × 10,000).

### Next steps
1. Build the web version per spec: make-ci5.js, ci5.js, realRates and
   shiftToMeet (tests first), then index.html and app.js.
2. Deploy on Vercel by about Nov 18, ahead of the Nov 20 deadline. Put the
   URL in README.md.
3. HAND CHECK 6/7 (20 seeds). The simulated slope leaned low again today
   (6 seeds, mean 2.73 vs 2.84).
4. v2 carcinogen before Dec 1.

## 2026-11-14: first draft of the website; the cutoff bug fixed in logs

- Built all of the FIRST WEB VERSION spec in one go (my choice):
  - `realRates` + `shiftToMeet`, tests first. Hand checks: colon 60–64 846 per
    million; parallel lines ×10; slopes 1 vs 2 give ×10 at 10 and ×5 at 5.
    7 of 7 planted bugs caught.
  - `make-ci5.js` → `web/ci5.js` (lung, stomach, colon; England men). Matches
    the spec: 6,082 / 7,188,268; slopes 6.85 / 5.49 / 4.64.
  - `index.html` + `app.js`. The page's numbers equal runReport's (exact 2.841,
    simulated 2.762, lifetime 8.8%), and each real line meets the model at
    62.5.
- Found by the demo: the 1e-12 cutoff (Nov 7) broke any age group it landed
  inside. r = 1 gave 1.0 instead of 0.394 and a slope of 0.74 instead of 0. It
  reached 1,655 of the 12,480 slider settings (r 1–4, high p/N); the defaults
  were fine.
  - DECIDED (me): option B, work in logs and drop the cutoff. New
    `logCellNotDone`, and expectedRates divides every S by S(g) first.
  - Tests first (they failed on the old code as expected); 287 pass. 10 of 11
    planted bugs caught; the 11th was a cap that never triggers, so I
    removed it.
  - After the fix: r = 1 equals h at all 1,560 (p, N) settings (worst error
    1e-13), and none of the 12,480 settings has a null or impossible rate.
    The defaults are unchanged.
  - Written up for later: `output/learn/README.md` section 6 +
    `web/learn-cutoff-bug.js`.
- My demo notes, all done:
  - clearer "running" state (overlay, locked controls)
  - a legend explaining the grey band (ages used for the slope)
  - a clearer top sentence
  - lifetime risk as a big tile
  - sliders snap to 8 stops each (p 0.001…0.02, N 10…400)
  - "simulated people" fixed to "one dot per age group" (I'd thought each dot
    was a person; it's a rate from all 20,000), with counts on hover
- Accuracy measures back on the page (my picks):
  - R² on the exact, simulated and real tiles
  - a match panel: largest |z| with its group and direction, colored by the
    decided 2/3 bands; the sum of z² vs the noise range (left uncoloured, since
    no cutoff was decided)
  - "pass line not set yet"

  Matches report.js: 2.35 in 35–39, sum z² 20.9, noise 7.1–16.9.
- TO CHECK: run time in my browser. Headless Chrome said 4.3 s vs 0.75 s in
  node. If it's really ~4 s, speed it up before Nov 20.

### Next steps
1. My browser's run time; speed up if needed.
2. Deploy on Vercel (by ~Nov 18) and put the URL in README.md.
3. HAND CHECK 6/7 (20 seeds) to set the pass line.
4. v2 carcinogen before Dec 1.

## 2026-11-16: HAND CHECK 6, the pass line, and a website redesign

- HAND CHECK 6 done (20 seeds × 3 settings; `web/learn-hc6.js`,
  `output/learn/11-hand-check-6.svg`, numbers in spec.txt):
  - Defaults are unbiased: simulated − exact slope averages −0.005, spread
    0.17. The Nov 9 "leans low" was seed 1's luck.
  - r = 6, p = 0.01 reads 0.27 low (2.9 SE). Cause: the young groups expect
    0.7–3.2 cases, and groups that happen to get 0 are dropped, so the
    survivors are the lucky high ones.
    - A tested fix existed: fit only groups expected to have ≥ 10 cases.
    - DECIDED (me): keep the rule and document it as LIMITATIONS 5. I don't
      want to change the method until it matches; a mismatch can be a
      finding. The counts still agree (sum z² 8.9 vs 8).
  - The largest |z| is above 2 in about half of correct runs (12 groups).
  - PASS LINE (me): sum z² ≤ k + 3√(2k) (26.7 for 12 groups).
    `matchVerdict` in model.js; 9 tests (failed first). 296 tests pass.
- Website, my notes from the demo:
  - tile text says what each slope IS (exact = formula, simulated = one
    run, real = data), with R² on its own line
  - new About Data tab (source, how a rate is calculated, why 25–84, why the
    shift, a table per cancer, citation); no data details on the main tiles
  - real tooltips as bullet lists
  - a thicker dashed fitted line on top
  - the match panel with a ✓/✗ verdict, the largest gap colored (2/3 bands)
    and ringed on both graphs
  - a separate "How to read these" box with the equations in MathML (z,
    total miss, pass line, R²)
- Learned: R² is about how straight the points are, not whether two lines
  agree. Lung has R² 0.990 but slope 6.85 vs the model's 2.84; the slopes are
  the comparison. Matching lung needs r ≈ 7–8 (exact 6.14 at r = 7, 7.28 at
  r = 8).
- STILL TO CHECK: the "Done in …" time in my own browser (headless said 4.3 s
  on Nov 14).

### Next steps
1. My browser's run time; speed up if needed.
2. Deploy on Vercel before Nov 20 and put the URL in README.md.
3. v2 carcinogen before Dec 1.

## 2026-11-17: speed fix, readability, ready to deploy

- SPEED: my browser took 4.4 s per run (node 0.75 s). Measured the cause: the
  random generator's four mutable closure variables are ~5× slower in Chrome
  (50M draws 1,382 ms vs 287 ms in node). Moved them into an Int32Array.
  The first 2,000,000 draws are identical for 5 seeds, and all 296 tests pass
  unchanged. A Chrome run went from 4,362 ms to 468–658 ms.
- Readability (my notes):
  - "How to read these" as bullets under each equation, fewer parentheses
  - the match panel gets a table of every age group from 25 up (simulated,
    expected, z with its color, a bar, the direction; grey = not counted)
  - the exact-slope tile says "about r − 1; lower when hits are common"
- Learned: r = 5, p = 0.0075 gives an exact slope of 3.79, not 4: the misses
  again (0.822 at 30 → 0.564 at 80); with p = 0.001 it's 4.12. Its R² is
  0.9995: straight, just less steep. R² is not "matches r − 1".

### Next steps
1. Deploy on Vercel (Root Directory = web) before Nov 20, then write README.md
   with the URL.
2. v2 carcinogen before Dec 1.

- DEPLOYED: https://02-120-project-web.vercel.app (Vercel, Root Directory web,
  updates on every push). Live files are byte-identical to the repo. In Chrome
  the live page shows 8.8% / 2.84 / 6.85, both graphs, 17 About Data rows and
  the 4 equations. Run button speed on the live site: still for me to check.
- README.md written (live URL, the question quoted from my proposal, what v1
  does and doesn't do yet, how to run the tests, files, sources, limitations).

## 2026-11-20: checkpoint 3 check (journal + live site)

- No project work Nov 18–19 (busy with other classes); back to steady sessions.
- Run button on the live site, in my browser (Dia, built on Chromium): first try
  said 4.3 s, which is the old pre-fix time. The live model.js is identical to the
  repo and has the Int32Array fix, so it wasn't the deploy. After a hard reload
  (Cmd+Shift+R): 459 ms, 660 ms, 654 ms (default settings). The 4.3 s came from
  an old copy of the page in the browser; the speed fix works live.
- Committed the Nov 16–17 journal logs.

### Next steps
1. v2 carcinogen before Dec 1 (spec first).
2. Video demo (5 min, my voice), linked from README and the site.

## 2026-11-24 to 11-25: agenda, daily quiz, and the v2 spec (approved)

- Agenda to Dec 1 set (v2 is what answers Q1; then the page, the video).
- Daily quiz: a SessionStart hook (.claude/hooks/daily_quiz.py) starts the
  first session each day with 3 questions (.claude/skills/daily-quiz);
  results in notes/quiz-log.md. Tested on a scratch folder.
- Learned the stepping table (the exact answer with a carcinogen) by hand:
  25/50/25 with no carcinogen; 25/37.5/37.5 with hit #2 at m = 1.5. Notes in
  notes/armitage-doll-my-notes.md. Weak spot logged: where m enters.
- v2 spec written and APPROVED (spec.txt, "v2: THE CARCINOGEN"). Decided:
  - a sweep (grid search) over r = 6-10, hit k, start, stop, m, scored with
    the exact stepping table (prototype: 42,840 settings in 0.5 s)
  - m is a multiplier, 1 to 1/p (slider capped; model.js throws as a
    safety net); stop age not included (LIMITATIONS 1a)
  - the bend = slope 40-64 vs 75-84 (England 8.17 and 1.89, recomputed from
    data/; the proposal's "about 8" holds only from 40)
  - pass line: both slopes within +-1 of England's; whole-curve MSE also
    reported (alone it rates the STRAIGHT r = 8 curve best, 0.035)
- FOUND: A&D's timing check predicts 5,033, our yearly model gives ~25,000
  (C(54,5)/C(9,5) = 25,099), even with rare hits. Cause: one hit per year
  (my LIMITATIONS 2a point). Smaller steps recover it (monthly 5,488, daily
  4,966). DECIDED: keep yearly steps for Dec 1; Test Case 2 checks 25,099.
- With no carcinogen, before ~ after (r = 9: 8.39 vs 8.01), so any bend in
  the sweep comes from the carcinogen. England's "before" needs r ~ 9.

### Next steps
1. Quiz on the +-1 pass line (asked for Nov 26).
2. Build the stepping table with HAND CHECKs 9-11 (tests first).
3. Carcinogen in the simulation (off = v1 test), the timing check, then the sweep.

## 2026-11-26: quiz, and the v2 exact answer built and tested

- Daily quiz (notes/quiz-log.md): +-1 pass line, where m enters (fixed:
  45/26/27/2), R^2 vs slope. All right after follow-ups. Retry: use the
  question's own p; "stand-in p", not "p-value".
- Built in web/model.js, tests first (each failed before the code existed):
  - hitChance: the V2.1 rule (start included, stop not; m >= 1; m x p <= 1)
  - stepYear: one year of the stepping table (my quiz table is a test)
  - cellDoneChances: q for ages 0-85 (HAND CHECKs 9, 10, 11)
  - cellNotDoneLogs + expectedRates(N, r, p, carcinogen): exact rates with a
    carcinogen. Person-level hand check: N = 2, HC10 continued to 5 years,
    not done 11/64, cases per person 3975/4096.
  - 346 tests pass (296 v1 + 50 new).
- Caught by the tests: the first cellNotDoneLogs summed the columns below r,
  which is rough when q is tiny (1e-7 off at t = 4; exactly 0 at young ages
  for r = 7). Fixed with v1's two routes: log1p(-q) when q < 0.5, the column
  sum otherwise.
- Also caught: 2 tests that passed before the code existed (a missing
  function "changes nothing"; two error messages shared a letter). Fixed.
- Not yet: the cap rounding at m = 1/p for the slider (e.g. p = 0.003).

### Next steps
1. Timing check (V2.4, 25,099) on the tested code.
2. Re-run the sweep with the tested functions; compare with the preview.
3. Carcinogen in the simulation (off = v1 test).

## 2026-11-27: the sweep on tested code, the carcinogen in the simulation, pictures

- Daily quiz (notes/quiz-log.md): stepping table at p = 0.2 (64/32/4 after an
  80 x 0.2 slip), why the start age barely matters for hit #8 (cells need 7
  hits first; earliest age 7), the seed (carcinogen off = v1 needs it).
  Retry: check each column on paper; real ~1e8 cells vs our 100.
- Timing check (Test Case 2): our code gives 25,080 vs my hand count 25,099
  (C(54,5)/C(9,5)); not A&D's 5,033. The test also catches a stop-included
  bug (33,119) or the wrong hit (251).
- Built, tests first (406 tests pass):
  - scoreBend: the +-1 pass line. Caught: 2.89 - 1.89 = 1.0000000000000002
    on a computer, so the edge needs a 1e-9 margin.
  - bendSlopes: before (40-64) and after (75-84). Tests: age^3 -> 3/3,
    a hand-built bend -> 4/0, England -> 8.17/1.89. Only "too few points"
    becomes null; a real error (negative rate) still throws.
  - shapeGap: score (b). Hand check: one group doubled -> 8 (ln 2)^2 / 81.
  - runSweep: 78 rows on a tiny grid (13 hits x 3 pairs x 2 m, by hand).
  - chanceTable + the carcinogen in simulatePerson / simulatePopulation /
    runReport. My traced person: cancer at 2 (none), 1 (hit #2 x5), 2 (hit #1
    x5, wrong hit). Off = v1 exactly for seeds 1-5. Simulation vs exact,
    5 seeds: sum z^2 6.5-19.0, average 12.7 (noise expects ~12), all under
    the pass line 26.7. With a carcinogen a run is ~2x slower (819 vs 406 ms).
- Caught by the tests: 3 tests that passed with no code (the carcinogen was
  ignored, so "off = v1" and "matches" were trivially true): added guards
  that both the simulation and the exact answer really use it.
- THE SWEEP on tested code: 42,840 settings in 0.5 s, identical to Tuesday's
  preview (largest difference 0). 199 pass at +-1 (51 at +-0.5, 1,281 at +-2).
  - Best: r = 9, hit #8 x10, ages 20-69: before 8.17, after 1.99, shape 0.008.
    So YES: a carcinogen's timing can produce England's bend (Q1).
  - Late hits: no passes for hits #1-3; hit #8 alone has 83. Matches A&D p. 7.
  - Most passes stop at 60-75. Starting at 40+ fails: the rate jumps inside
    the 40-64 window (before 9.83 from 40, 14.42 from 50).
  - 102 of 199 pass the slopes with a large shape gap (b > 0.1, a cut-off
    not in the spec), e.g. a spike at 70-74 only. How to report it: my call.
- Pictures: output/learn/12-bend-slopes.svg, 13-shape-gap.svg,
  output/v2-best.svg, output/v2-pass-map.svg.

### Next steps
1. Page (Nov 28): carcinogen sliders (m capped at 1/p, rounded DOWN; test
   p = 0.003), the new graphs, check run speed in the browser; deploy.
2. README (Nov 29): the answer, the shape-gap question, limitations.
3. Video (Nov 30).

## 2026-11-28 to 11-29: v2 on the page, split into two jobs

- Quizzes (notes/quiz-log.md), now in the Dec 3 assessment style (figures,
  design decisions, plain-words code). Course details on the assessment
  saved in course/guidelines.md; the quiz skill follows them.
- Found first: at r = 9 a 20,000-person run has ~0.005 cases, so the page
  answers the question with the EXACT curve; the simulation is the check.
  The sweep's pattern holds at other p (p = 0.01: 170 pass; p = 0.02: 207;
  late hit, stop ~65-70).
- My design (spec V2.9): the Model tab is two jobs with their own controls.
  - Job 1, can a carcinogen bend the curve like England's: carcinogen
    sliders, presets (Best match, No carcinogen, Spike), the bend tile, the
    equations behind it, the sweep (40 x 153 x 7 = 42,840 settings) and
    "What we learned".
  - Job 2, is the code right: the simulation, the match table, presets
    Simulation check and Bend you can simulate (N 400, p 0.02, r 8, hit 6 x50,
    ages 40-64: 10 seeds, average total miss 10.3 vs ~9 expected, 1 fail in 10).
  - Other cancers removed (lung only). Variables in italics. Text in full
    sentences and bullets; I rewrote parts of it.
- New tested helpers: mMax (m slider stops at 1/p rounded down; p = 0.003 ->
  333) and exposureText. 415 tests pass.
- Learned: the total miss is a chi-square-style total and the pass-line score
  is a sum of squared errors; neither is an MSE (no averaging).

### Next steps
1. README: the answer, the shape gap, limitations (generations, yearly step).
2. Video (Nov 30).
