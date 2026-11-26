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
