/**
 * PREVIEW of the v2 sweep (spec.txt V2.7), run 2026-11-25 BEFORE the stepping
 * table was built and tested. The stepping table below is an untested
 * prototype; tomorrow's tested version must reproduce these results.
 * Safety checks first: with no carcinogen it must equal v1's tested formulas.
 * Run from web/:  node learn-sweep-preview.js
 */
const fs = require("fs");
const { cellDoneChance, expectedRates, realRates, logLogFit, YEARS } = require("./model.js");
const { CI5 } = require("./ci5.js");

const N = 100, P = 0.005;
const ENGLAND = { before: 8.17, after: 1.89 };

/** q[t] = chance one cell has all r hits after t years (stepping table, V2.3). */
function stepQ(r, p, k, start, stop, m) {
  let t = new Array(r + 1).fill(0);
  t[0] = 1;
  const q = [0];
  for (let age = 0; age < YEARS; age++) {
    const n = new Array(r + 1).fill(0);
    n[r] = t[r];
    for (let j = 0; j < r; j++) {
      const c = j + 1 === k && age >= start && age < stop ? m * p : p;
      n[j + 1] += t[j] * c;
      n[j] += t[j] * (1 - c);
    }
    t = n;
    q.push(t[r]);
  }
  return q;
}

/** Group rates from q, same maths as v1's expectedRates (S = (1 - q)^N). */
function ratesFromQ(q) {
  const logS = q.map((x) => N * Math.log1p(-x));
  const out = [];
  for (let start = 0; start < YEARS; start += 5) {
    const base = logS[start];
    const finished = -Math.expm1(logS[start + 5] - base);
    let rel = 0;
    for (let a = start; a < start + 5; a++) rel += Math.exp(logS[a] - base);
    out.push({ start, rate: finished / rel });
  }
  return out;
}

function slope(groups, from, to) {
  const g = groups.filter((x) => x.start >= from && x.start <= to);
  return logLogFit(g.map((x) => x.start + 2.5), g.map((x) => x.rate)).slope;
}

// --- safety checks against v1's tested code ---------------------------------
let worst = 0;
for (const r of [2, 4, 7, 9]) {
  const q = stepQ(r, P, 1, 0, 0, 1); // never exposed
  for (let t = 0; t <= YEARS; t++) {
    const v1 = cellDoneChance(t, r, P);
    if (v1 > 0) worst = Math.max(worst, Math.abs(q[t] - v1) / v1);
  }
  const a = ratesFromQ(q), b = expectedRates(N, r, P);
  for (let i = 0; i < a.length; i++) if (b[i].rate > 0) worst = Math.max(worst, Math.abs(a[i].rate - b[i].rate) / b[i].rate);
}
const hc9 = stepQ(2, 0.5, 2, 0, 0, 1)[2], hc10 = stepQ(2, 0.5, 2, 1, 2, 1.5)[2];
console.log(`safety: worst relative gap vs v1 (no carcinogen) = ${worst.toExponential(1)}`);
console.log(`safety: HAND CHECK 9 q(2) = ${hc9} (want 0.25), HAND CHECK 10 q(2) = ${hc10} (want 0.375)`);
if (worst > 1e-9 || hc9 !== 0.25 || hc10 !== 0.375) throw new Error("prototype disagrees with v1 / hand checks: stop");

// --- the sweep ----------------------------------------------------------------
const lung = CI5.cancers.find((c) => c.name === "Lung");
const eng = realRates(lung.cases, CI5.personYears).filter((g) => g.start >= 40);
const results = [];
const t0 = Date.now();
for (const r of [6, 7, 8, 9, 10])
  for (let k = 1; k <= r; k++)
    for (let start = 0; start < 85; start += 5)
      for (let stop = start + 5; stop <= 85; stop += 5)
        for (const m of [2, 5, 10, 20, 50, 100, 200]) {
          const g = ratesFromQ(stepQ(r, P, k, start, stop, m));
          const before = slope(g, 40, 60), after = slope(g, 75, 80);
          const scoreA = (before - ENGLAND.before) ** 2 + (after - ENGLAND.after) ** 2;
          const d = g.filter((x) => x.start >= 40).map((x, i) => Math.log(x.rate) - Math.log(eng[i].rate));
          const mean = d.reduce((s, v) => s + v, 0) / d.length;
          const scoreB = d.reduce((s, v) => s + (v - mean) ** 2, 0) / d.length;
          results.push({ r, k, start, stop, m, before, after, scoreA, scoreB });
        }
const ms = Date.now() - t0;
const passAt = (tol) => results.filter((x) => Math.abs(x.before - ENGLAND.before) <= tol && Math.abs(x.after - ENGLAND.after) <= tol);

const lines = [];
lines.push(`PREVIEW sweep (untested prototype), ${results.length} settings in ${ms} ms, N = ${N}, p = ${P}`);
lines.push(`pass at +-0.5: ${passAt(0.5).length}   +-1: ${passAt(1).length}   +-2: ${passAt(2).length}`);
const pass = passAt(1).sort((a, b) => a.scoreA - b.scoreA);
const count = (key) => { const c = {}; for (const x of pass) c[x[key]] = (c[x[key]] || 0) + 1; return JSON.stringify(c); };
lines.push(`passing (+-1) by r: ${count("r")}`);
lines.push(`passing (+-1) by hit k: ${count("k")}`);
lines.push(`passing (+-1) by stop age: ${count("stop")}`);
lines.push(`best 15 passing settings (by score a):`);
lines.push(`  r  k  start stop    m   before  after  score(a) score(b)`);
for (const x of pass.slice(0, 15))
  lines.push(`  ${x.r}  ${x.k}   ${String(x.start).padStart(2)}   ${String(x.stop).padStart(2)}   ${String(x.m).padStart(3)}   ${x.before.toFixed(2)}   ${x.after.toFixed(2)}   ${x.scoreA.toFixed(3)}   ${x.scoreB.toFixed(3)}`);
const out = lines.join("\n");
console.log(out);
fs.mkdirSync("../output/learn", { recursive: true });
fs.writeFileSync("../output/learn/sweep-preview.txt", out + "\n");
fs.writeFileSync("../output/learn/sweep-preview.json", JSON.stringify(results));
