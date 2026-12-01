# How many hits make a cancer? A multistage cancer model

**Live app:** https://02-120-project-web.vercel.app

**Video demo (5 min):** https://youtu.be/OtcxzW0STDc

Cameron Kani · 02-120 Programming for Scientists, Carnegie Mellon University · Fall 2026

## The question

From my proposal (`proposal.md`):

> Can changing the variables *p* (which "hit" gets sped up), when exposure starts, and when exposure stops produce
> the downward bend and flattening at old ages seen in the lung cancer curve for men (Fig. 3 in Armitage & Doll,
> 1954, and in the CI5 England data)?

## The answer, in short

**Yes, the timing of a carcinogen can produce England's bend.** The bend is measured by two slopes on a log-log graph
of cancer rate against age: "before" (ages 40–64) and "after" (ages 75–84). England's lung cancer in men has 8.17 and
1.89. A setting passes if both of its slopes are within ±1 of England's.

- **The best setting:** *r* = 9 hits, the carcinogen makes hit #8 ten times more likely from age 20 up to age 70.
  Its slopes are 8.17 and 1.99, and its whole curve is close to England's (shape gap 0.008).
- **The sweep:** of 42,840 settings tried with the exact formula, **199 pass**. The answer doesn't depend on our exact
  pass line: 51 settings pass at ±0.5 and 1,281 at ±2. It also holds at other values of *p* (170 pass at
  *p* = 0.01, and 207 at *p* = 0.02).

**What we learned:**

1. **Only late hits work.** No passing setting speeds up hit #1, #2 or #3. Speeding up a late hit and then stopping
   the exposure slows the rise of the cancer rate in old age, which is the flattening. Armitage and Doll predicted
   this kind of effect from a late change (p. 7).
2. **Exposure has to stop around ages 60–75.** Exposure that starts at 40 or later fails, because the rate then
   jumps in the middle of the 40–64 window and makes the "before" slope too steep.
3. **Passing both slopes isn't always enough.** 102 of the 199 passing settings get both slopes right but the overall
   shape wrong: a short burst of exposure late in life makes a spike instead of a smooth bend. We report a second
   number, the shape gap, to catch these.

**What it doesn't show:** that a carcinogen's timing *can* produce the bend, not that it *does*. Another explanation,
which this model leaves out, is that older generations of men smoked less when they were young (Armitage & Doll,
p. 7). See Limitations.

## How we know the answer is right: three pieces that check each other

```mermaid
flowchart TD
    R["<b>The rules</b><br/>N cells · r hits in order · chance p per year<br/>m × p for one hit while exposed"]
    F["<b>1. Exact formula</b> (stepping table)<br/>works out the rate from the rules, no randomness"]
    S["<b>2. Simulation</b><br/>20,000 people flipping coins, never uses the formula"]
    D["<b>3. Real data</b><br/>new lung cancer cases, English men, 2013–17 (CI5)"]
    R --> F
    R --> S
    F <-->|"must agree (Job 2): is the code right?"| S
    F -->|"compare the shape (Job 1): can a carcinogen bend the curve?"| D
```

1. **The exact formula** works out the cancer rate straight from the rules, with no randomness. It is fast (42,840
   settings in half a second), so it is what **answers the question**: the sweep and the bend tile on the page.
2. **The simulation** follows the same rules in a completely different way: it only flips coins, for every cell,
   every year. If the two agree, the formula and the carcinogen code really do what the rules say. With the
   Simulation check preset, the total miss averaged 12.7 over 5 seeds, where chance alone gives about 12, and every
   seed was under the pass line of 26.7. **This checks the code, not the science.**
3. **The real data** is what the formula's curve is compared with: both slopes within ±1, plus the shape gap.
   **This is the science:** can the rules, with a carcinogen, produce England's shape?

Underneath all three, **415 tests** check each small piece against hand calculations.

| Check | What it proves | What it doesn't prove |
|---|---|---|
| Tests against hand calculations | each function is right on cases small enough to work out by hand | that the pieces fit together |
| Simulation against the formula | the formula follows the rules, at the model's real size | that the rules are right |
| Formula against England | the rules, with a carcinogen, *can* make England's shape | that this *is* why England's curve bends |

No amount of checking the code can show that the rules are the real biology. That is why the last box matters: if
the code agreed with itself but no setting matched England, the rules or the carcinogen idea would be wrong. And even
with a match, another explanation remains open: older generations of men smoked less when they were young
(Armitage & Doll, p. 7), which this model leaves out.

## What the app does

The page has two parts, each with its own sliders:

- **Job 1: Can a carcinogen bend the curve like England's lung cancer?** (the research question). Each simulated
  person has *N* cells; a cell becomes cancer after *r* hits, each with chance *p* per year. While a person is
  exposed, one chosen hit becomes *m* times more likely. The page draws the model's **exact** cancer rate (worked out
  by formula, no randomness) next to real lung cancer in English men, 2013–17, and shows the two slopes, the pass
  verdict and the shape gap. It also shows the sweep and what we learned from it.
- **Job 2: Is the code right?** (the check). A simulation of 20,000 people, each cell flipping a weighted coin every
  year, compared age group by age group with the exact formula. Each group's gap is measured in noise units (*z*),
  and the squared gaps are added into a total miss with a pass line.

Presets can be opened straight from a link:
[Best match](https://02-120-project-web.vercel.app/#best) ·
[No carcinogen](https://02-120-project-web.vercel.app/#none) ·
[Spike](https://02-120-project-web.vercel.app/#spike) ·
[Simulation check](https://02-120-project-web.vercel.app/#check) ·
[Bend you can simulate](https://02-120-project-web.vercel.app/#bendsim).

## Run it yourself

No install and no build step. You only need a web browser, plus [Node.js](https://nodejs.org) for the tests and
scripts.

```
open web/index.html              # the app, straight from the file
cd web
node model.test.js               # all tests (415 at the time of writing)
node run-sweep.js                # the full sweep -> output/sweep-v2.txt (about half a second)
node plot-sweep.js               # the sweep pictures -> output/v2-best.svg, output/v2-pass-map.svg
node report.js                   # one simulation as a table: node report.js [M N r p seed]
```

## Pictures: how the project works, step by step

Every picture below was made while building and checking the model. They are in the order that explains the project
best. The worked explanations behind the first ten are in `output/learn/README.md`.

### 1. Why the log-log slope counts the hits

![same slope, different height](output/learn/1-same-slope-different-height.svg)

**Same slope, different height.** On log-log axes, the slope says how fast the rate grows (each time age doubles,
slope *k* multiplies the rate by 2^*k*), and the height is a separate number. Two cancers can share a slope but not
a height.

![two mutations: who is ready](output/learn/4-r2-who-is-ready.svg)

**Two hits needed: which cells are ready.** A cell can only become cancer this year if it already has its first hit.
An older body has had more years to collect first hits, so it has more ready cells, and the rate rises with age.

![counting ways for r = 3](output/learn/2-counting-ways-r3.svg)

**Counting the ways (r = 3).** Each dot is one way the two earlier hits could have landed. When age doubles, the
triangle gets twice as wide and twice as tall, so it holds about 4 times as many ways: slope 2 = *r* − 1.

![ways on log-log axes](output/learn/3-ways-loglog.svg)

**The ways on log-log axes.** The number of ways plotted against age is a straight line, which is why the cancer rate
is too.

![three mutations](output/learn/5-r3-who-is-ready.svg)

**Three hits needed.** The same picture as two hits, but a cell is only ready once it has two hits, so the number of
ready cells rises faster with age.

![counts to slope](output/learn/6-counts-to-slope.svg)

**From counts to the slope.** Plotting the number of ready cells on log-log axes gives a straight line, and its slope
counts the "×2"s per doubling of age.

![divide by 2](output/learn/9-divide-by-2.svg)

**Why hits in order halve the count.** For *r* = 3 with hit 3 in year 6, only half of the (year of hit 1, year of
hit 2) pairs are in the right order. This is where the ÷2 in the formula comes from.

### 2. Why our exact slope is 2.84 and not 3

![why 2.84](output/learn/8-why-2.84.svg)

**Ways push the slope up, misses pull it down.** Each way of placing the hits is also multiplied by the chance of
missing in every empty year (×0.878 at age 30, ×0.755 at 60). Older cells have more empty years, so the line rises a
little more slowly than *r* − 1: 2.84 instead of 3 at *r* = 4, *p* = 0.005.

### 3. The same idea for children: Knudson (1971)

![Knudson one vs two hits](output/learn/7-knudson-one-vs-two-hit.svg)

**One hit vs two hits.** Redrawn from the formulas in Knudson's Fig. 1 caption. Children who inherit the first hit
need only one more, so they are diagnosed earlier. Our model has no inherited hits, which is why it has no childhood
cancer (Limitations).

### 4. Checking the first version

![v1 rates](output/v1-rates.svg)

**Simulated cancer rate by age** (v1, no carcinogen): 20,000 people, 100 cells, *r* = 4, *p* = 0.005.

![v1 fit](output/v1-fit.svg)

**Simulated vs exact.** The same run with its fitted line and the exact curve: simulated slope 2.76, exact 2.84.

![hand check 6](output/learn/11-hand-check-6.svg)

**Twenty seeds (HAND CHECK 6).** Each dot is one run's simulated slope minus the exact slope. At the default settings
they center on 0, so the simulation is unbiased. At *r* = 6, *p* = 0.01 they sit at −0.27: young age groups with 0
cases have to be dropped from the fit, the groups left are the lucky high ones, and the line comes out flatter
(Limitations 5).

![cutoff bug](output/learn/10-cutoff-bug.svg)

**A bug the tests caught.** An old rule set a tiny chance of staying cancer-free (below 10⁻¹²) to exactly 0, which
broke the age groups it landed in. It was replaced by working in logarithms.

### 5. The bend (v2)

![bend slopes](output/learn/12-bend-slopes.svg)

**Measuring the bend.** "Before" is fitted over ages 40–64 (blue) and "after" over 75–84 (orange). A straight line
(age³) gives the same slope twice. A bend built by hand gives 4 then 0. England gives 8.17 then 1.89.

![shape gap](output/learn/13-shape-gap.svg)

**The shape gap.** The curve is slid to England's height, then the leftover gaps are squared and averaged. Panel D
shows why it isn't the pass line: a straight curve with no bend can still score well.

![best setting vs England](output/v2-best.svg)

**The answer.** England (grey), the best setting (blue, passes with the whole shape close), no carcinogen (dashed,
straight, fails) and a late spike (orange, passes both slopes but with the wrong shape).

![pass map](output/v2-pass-map.svg)

**The sweep.** Left: one slice (*r* = 9, hit #8, *m* = 10), where each square is a pair of start and stop ages.
Right: all 199 passing settings, by which hit is sped up and by the age exposure stops.

## Files

| Path | What it is |
|---|---|
| `web/model.js` | The model and all of its math: simulation, the carcinogen, exact rates (binomial and the stepping table), line fitting, z-scores, pass lines, the bend, the sweep. No drawing. |
| `web/model.test.js` | Tests for every function in `model.js`, with expected numbers worked out by hand. |
| `web/index.html`, `web/app.js` | The page: Job 1, Job 2 and the About Data tab. Drawing only. |
| `web/ci5.js`, `web/make-ci5.js` | The real data the page uses, and the script that extracts it from `data/`. |
| `web/run-sweep.js`, `web/plot-sweep.js` | The full sweep, and its pictures. |
| `web/report.js`, `web/plot-*.js`, `web/learn-*.js` | Command-line report, graphs, and teaching pictures (`output/learn/`). |
| `spec.txt` | The plan: model rules, hand checks, decisions, and a list of **limitations**. |
| `progress-log.md` | What was done in each session. |
| `notes/`, `papers/` | Reading notes, quiz log and the papers. |
| `journal/` | The build journal (AI session logs), required by the course. |

## Sources

- Armitage P, Doll R (1954). The age distribution of cancer and a multi-stage theory of carcinogenesis.
  *British Journal of Cancer* 8(1):1–12.
- Knudson AG (1971). Mutation and cancer: statistical study of retinoblastoma. *PNAS* 68(4):820–823.
- Real data: Bray F, Colombet M, Aitken JF, et al., editors (2023). *Cancer Incidence in Five Continents, Vol. XII*
  (IARC CancerBase No. 19). Lyon: International Agency for Research on Cancer. https://ci5.iarc.who.int.
  The data may be freely used with acknowledgement of the source, but not for sale or commercial purposes
  (`data/README.md`).

## Limitations

These are listed in full in `spec.txt` (LIMITATIONS). In short:

1. **The model's *N* and *p* are scaled-up stand-ins.** Real numbers would give almost no cancer, so only the
   **shape** of the curve is compared with real data. For the same reason, the carcinogen's strength *m* only means
   something relative to *p*; it is not a measured strength of tobacco smoke.
2. **One hit per cell per year, and no childhood cancer.** Each cell flips one coin a year, so *r* hits take at least
   *r* years and nobody is born with a hit. Knudson's inherited first hit is a possible next step.
3. **The yearly step changes timing results.** Armitage and Doll's maths predicts that a burst of exposure on hit #1
   at age 5 adds about 5,033 times as much cancer at age 60 as the same burst at age 50. Our yearly model gives about
   25,000 (C(54, 5) / C(9, 5) = 25,099), because fitting 5 hits into 9 whole years is much harder than in continuous
   time. Splitting each year into months gives 5,488, and into days 4,966, so the difference comes from the yearly
   step alone.
4. **Every hit has the same chance *p*,** except the one the carcinogen speeds up.
5. **The simulated slope reads low when the cancer is rare at young ages,** because age groups with 0 cases have to
   be dropped from the log-log fit.
6. **A match is not a cause.** The model gives every person the same exposure. Real lung cancer rates also reflect
   that older generations smoked less when young, which the model leaves out, so the sweep shows that timing *can*
   produce the bend, not that it *does*.
7. **The shape-gap cut-off of 0.1** used to split close matches from spikes was chosen after seeing the sweep. The
   pass line (±1 on both slopes) was fixed before.

## How this was built

Built with Claude (Anthropic's AI assistant) as a coding partner. The course's build journal is in `journal/`. Every
function has tests with hand-worked expected values, and the decisions and their reasons are recorded in `spec.txt`
and `progress-log.md`.
