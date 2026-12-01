# Daily quiz log

Written by the daily-quiz skill after each quiz. "Weak spots" get retried.

## 2026-11-25 (from the stepping-table lesson, not a quiz)
Weak spots to retry: where m enters the exact formula (first said the stepping
table had "nothing about m"; fixed: m sets that year's chance for hit #k).

## Requested for 2026-11-26 (Cameron asked)
- The +-1 pass line (spec V2.6): why a pass line at all, why not England's
  own noise (+-0.18), why 1 (slope ~ r - 1, so 1 unit ~ one hit), and why we
  also report +-0.5 and +-2.

## 2026-11-26
1. +-1 pass line (requested): why not England's +-0.18, why 1 -> partial, fixed
   on follow-ups (first: "cutting young ages" as a reason and "2 hits per
   slope unit"; fixed: +-0.18 is England's measurement noise, not how close a
   simplified model can get; 1 slope unit ~ 1 hit; three causes: stand-in p,
   yearly steps, no generational change). Said "p-value" for the stand-in p.
2. Where m enters (retry): r = 3, p = 0.1, m = 3 on hit #2 -> partial, then
   right (first used 50% moves from the p = 0.5 exercise; then 45/26/27/2,
   vs 45/32/21/2 with no carcinogen).
3. R^2 vs slope (spot the mistake): R^2 0.990 means "matches England" ->
   partial, then right (R^2 is about England's points vs its own line;
   slopes 6.85 vs 2.84 differ by ~4 hits, so lung needs r ~ 8).
Weak spots to retry: plugging in the question's own p (not a remembered one);
"stand-in p" vs "p-value"; R^2 is about ONE set of points and its own line.

## 2026-11-27
1. Stepping table with p = 0.2 (retry: own p) + what p is -> partial, then
   right. Year 1 right (80/20/0); year 2 took 3 tries: 80 x 0.2 slipped to
   18, then numbers adjusted to total 100 (62/33/5) instead of computed;
   final 64/32/4. p: named it after a hint; said "billions vs thousands"
   (real ~1e8 cells, we simulate 100).
2. Why the start age barely matters for hit #8 of 9 -> mostly right ("energy"
   -> time and chance: only cells with 7 hits can be helped); earliest age
   waiting for hit #8 = 7, right.
3. Seeded generator -> partial, then right (first example, hitChance tests,
   uses no random numbers; fixed: carcinogen off = v1 needs the same people).
Weak spots to retry: arithmetic on paper (check each column, don't force the
total to 100); real vs simulated cell counts (1e8 vs 100); which tests use
random numbers.

## 2026-11-28 (first quiz in the assessment style)
1. FIGURE 11-hand-check-6.svg: what a dot is; why r = 6 sits at -0.27 ->
   partial, then right after a worked example (rarity alone isn't a bias;
   0-case young groups are dropped, survivors are the lucky high ones, left
   end too high, line flatter, slope low = LIMITATIONS 5). Thought 0-14 was
   the dropped part (0-24 is always out; the effect is in 25-39).
2. DESIGN: why the sweep uses the exact formula, not simulation -> right
   after a hint (9.5 hours vs 0.5 s; r = 9 gives ~0.001 cases in 20,000
   people, so no slopes). Said "permutations" for combinations.
3. CODE chanceTable -> didn't know part 1; mixed it up with stepYear's table
   (where cells ARE vs the chance of the next hit). After teaching: age 30
   row p, 3p, p; age 50 row p, p, p -> right.
Weak spots to retry: stepping table vs chanceTable (state vs rule); why
dropping 0-case groups biases a slope; explain AI-written functions in plain
words (Cameron asked for more of these).

## 2026-11-29
1. FIGURE (page, Spike preset, plain graph): why both slopes pass but the
   shape is off -> partial, then right after a follow-up (70-74 is in
   neither slope window; only the shape gap, over all 9 groups 40-84, sees
   the jump). Answered "a range in between" before naming the shape gap.
2. CODE retry, stepYear vs chanceTable -> mostly right: stepYear = share of
   cells WITH 0, 1, ... hits (exact formula); chanceTable = chances (the
   rule), built before any coin flip, read by the simulation. First said it
   holds "simulated results"; fixed. Weak spot from Nov 28 now solid.
3. DESIGN: pass lines +-0.5 / +-1 / +-2 (51 / 199 / 1,281) -> partial, then
   right: answer is "yes" at every line because even +-0.5 has 51; didn't
   know why we report all three (sensitivity check; +-1 fixed before results).
   Then right: if +-0.5 gave 0, the answer would depend on our choice.
Weak spots to retry: name the exact number on the page that answers a
question (shape gap); sensitivity check (why report other pass lines).

## 2026-11-30 (first long quiz: 8 questions; Cameron prefers design questions)
1. FIGURE 1-same-slope: doubling age at slope 3 -> said ~10x, then right
   (x 2^3 = 8); height = N AND p (named only N), slope = r -> mostly right.
2. FIGURE 2-counting-ways: r = 5 -> 16x, slope 4 = r - 1 -> right.
3. FIGURE 8-why-2.84: bigger p -> slope further below 3 (misses shrink
   faster) -> right.
4. DESIGN multiplier m vs exposed chance -> right (0.05 is 10x at p 0.005 but
   5x at p 0.01).
5. DESIGN stop age not included -> right (30 years = stop - start; start =
   stop is the off switch for the V2.2 test; one year under the other rule).
6. DESIGN yearly steps (25,099 vs 5,033) -> mostly right; first said A&D works
   in months (it's continuous time); fixed.
7. DESIGN why the shape gap isn't the pass line -> partial: first reasoned it
   would fail good curves; real reason: it PASSES a curve with no bend
   (straight r = 8, 0.035). Then right. Named No carcinogen (r 9: 0.113).
8. DESIGN sweep vs optimizer -> partial: map answers "can" AND "which kinds";
   an optimizer could land on a spike (ranks 8-10) and misses the patterns
   (no hits 1-3, stops at 60-75, 102 spikes).
Weak spots to retry: which way the shape gap would fail as a pass line;
height comes from N and p; A&D uses continuous time.
