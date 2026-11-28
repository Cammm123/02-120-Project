/**
 * The full v2 sweep with the tested runSweep (spec.txt V2.7), compared row by
 * row with Tuesday's untested preview (output/learn/sweep-preview.json, made
 * by learn-sweep-preview.js; regenerate it first if missing).
 * Run from web/:  node run-sweep.js  -> ../output/sweep-v2.txt
 */
const fs = require("fs");
const { runSweep, realRates } = require("./model.js");
const { CI5 } = require("./ci5.js");

const lung = CI5.cancers.find((c) => c.name === "Lung");
const eng = realRates(lung.cases, CI5.personYears);
const range = (a, b, step) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);
const grid = { r: [6, 7, 8, 9, 10], start: range(0, 80, 5), stop: range(5, 85, 5), m: [2, 5, 10, 20, 50, 100, 200] };

const t0 = Date.now();
const rows = runSweep(grid, 100, 0.005, eng);
const ms = Date.now() - t0;
const near = (x, tol) => Math.abs(x.before - 8.17) <= tol + 1e-9 && Math.abs(x.after - 1.89) <= tol + 1e-9;

const out = [];
out.push(`v2 sweep (tested runSweep): ${rows.length} settings in ${ms} ms, N = 100, p = 0.005`);
out.push(`pass at +-0.5: ${rows.filter((x) => near(x, 0.5)).length}   +-1: ${rows.filter((x) => x.passes).length}   +-2: ${rows.filter((x) => near(x, 2)).length}`);

// Compare with the preview, row by row (same loop order: r, hit, start, stop, m).
const previewPath = "../output/learn/sweep-preview.json";
if (fs.existsSync(previewPath)) {
  const pre = JSON.parse(fs.readFileSync(previewPath, "utf8"));
  let worst = 0, sameKeys = pre.length === rows.length;
  for (let i = 0; sameKeys && i < rows.length; i++) {
    const a = rows[i], b = pre[i];
    if (a.r !== b.r || a.hit !== b.k || a.start !== b.start || a.stop !== b.stop || a.m !== b.m) { sameKeys = false; break; }
    worst = Math.max(worst, Math.abs(a.before - b.before), Math.abs(a.after - b.after), Math.abs(a.score - b.scoreA), Math.abs(a.shape - b.scoreB));
  }
  out.push(`vs preview: same ${pre.length} settings in the same order: ${sameKeys}; largest difference in any number: ${worst.toExponential(1)}`);
} else out.push("vs preview: preview file missing (run node learn-sweep-preview.js first)");

const pass = rows.filter((x) => x.passes).sort((a, b) => a.score - b.score);
const count = (key) => { const c = {}; for (const x of pass) c[x[key]] = (c[x[key]] || 0) + 1; return JSON.stringify(c); };
out.push(`passing by r: ${count("r")}`);
out.push(`passing by hit: ${count("hit")}`);
out.push(`passing by stop age: ${count("stop")}`);
out.push(`passing with a large shape gap (b > 0.1): ${pass.filter((x) => x.shape > 0.1).length}`);
out.push("best 15 passing settings (by score):");
out.push("  r  hit start stop    m   before  after   score   shape");
for (const x of pass.slice(0, 15))
  out.push(`  ${x.r}   ${x.hit}   ${String(x.start).padStart(2)}   ${String(x.stop).padStart(2)}   ${String(x.m).padStart(3)}   ${x.before.toFixed(2)}   ${x.after.toFixed(2)}   ${x.score.toFixed(3)}   ${x.shape.toFixed(3)}`);
const text = out.join("\n");
console.log(text);
fs.writeFileSync("../output/sweep-v2.txt", text + "\n");
