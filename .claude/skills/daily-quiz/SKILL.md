---
name: daily-quiz
description: Quiz Cameron with 3 questions on the science and math behind the cancer simulator. Runs at the start of the first session each day (via the daily_quiz.py hook), or whenever Cameron asks for a quiz.
---

# Daily project quiz (3 questions)

Goal: by the closed, on-paper project assessment (Thu Dec 3), Cameron can
explain and defend the science and math of the simulator without notes.

## Length (Cameron, 2026-11-30)
Until the assessment on Thu Dec 3: 15-30 minutes a day, about 6-8 questions
(not 3). Cover the figures in the README's "Pictures" section, the design
decisions, the code in plain words, and the three-pieces diagram.
Cameron prefers DESIGN DECISION questions ("why X, not Y? what goes wrong with
Y?"): make them most of each quiz. Keep exactly one figure question per quiz
(the assessment includes figure questions).

## Before asking
1. Read `notes/quiz-log.md` (create it if missing). Look at which topics were
   missed or shaky before, and which were asked recently.
2. Pick 3 questions:
   - any topic under "Requested for <today>" in the log comes first,
   - at least 1 retries a topic Cameron missed or was shaky on (if any),
   - the others cover topics not asked in the last few quizzes,
   - mix science and math; at most one pure recall question.
3. Check every fact and number against the repo before asking (`spec.txt`,
   `web/model.js`, `README.md`, `papers/`, `progress-log.md`). Never invent a
   number. Prefer numbers Cameron can work out by hand.

## Topic pool (rotate through these)
- Armitage & Doll (1954): the multi-stage idea, r hits, why incidence ~ age^(r-1),
  why a log-log plot turns that into a straight line with slope r - 1.
- The model: cells, one yes/no chance per hit per year with probability p,
  a person gets cancer when any cell collects r hits; N cells, M people.
- Why p is a scaled-up stand-in (N = 100 instead of ~1e8 cells).
- Exact slope vs simulated slope vs real (CI5) slope; why the exact slope is
  "about r - 1, lower when hits are common" (the misses).
- Rate per person-year; why ages 25-84; the shift.
- z-scores per age group, sum of z^2, the pass line k + 3*sqrt(2k).
- R^2: straightness, not agreement (lung R^2 0.990 but slope 6.85 vs 2.84).
- HAND CHECK results and LIMITATIONS (e.g. LIMITATIONS 5, dropped zero groups).
- The scientific question and v2: what a carcinogen speeding up one hit,
  with a start and stop age, should do to the curve (the old-age bend).
- Engineering decisions: the seeded random generator, the Int32Array speed fix.

## Match the Dec 3 assessment (course/guidelines.md, added 2026-11-28)
Free response, no code recall. Every quiz should include at least ONE of:
- a FIGURE question: name a figure from output/ or output/learn/ (Cameron
  opens it) and ask what a specific mark, number or colour means, or what
  would change if a setting changed;
- a DESIGN DECISION question: why we chose X over Y (spec.txt DECIDED lines,
  LIMITATIONS), and what would happen with the other choice;
- a "how does this part of the code work" question in plain words, including
  functions Claude wrote (e.g. stepYear, bendSlopes, runSweep, chanceTable).
Prefer "what happens if this setting is much bigger, or 0?" questions.
Cameron asked (2026-11-28) for MORE "how does this code work" questions about
functions Claude wrote, with a small worked example (e.g. "what's in
chanceTable's row for age 30?"): include one in every quiz.
Figures to rotate through: output/learn/1-13, output/v1-fit.svg,
output/v1-rates.svg, output/v2-best.svg, output/v2-pass-map.svg.

## Asking
- One question at a time. Wait for the answer before the next.
- Mix forms: explain-in-your-own-words, a small hand calculation, predict what
  happens if a setting changes, spot the mistake in a claim.
- After each answer: say plainly whether it's right, partly right or wrong;
  explain the gap with a number Cameron can check by hand; if wrong or
  partial, ask one short follow-up so Cameron fixes it in their own words.
- Never give the answer before Cameron tries. "I don't know" is fine: then
  teach it briefly (learn-with-ai-tutor style) and ask a simpler check.
- Keep it to about 5 minutes. Don't grade the proposal wording or rewrite
  Cameron's answers for graded work.

## After the quiz
Append to `notes/quiz-log.md`:

```
## YYYY-MM-DD
1. <topic>: <question in short> -> right / partial / missed (<what was missing>)
2. ...
3. ...
Weak spots to retry: <list or "none">
```

Then continue with whatever Cameron came to work on.
