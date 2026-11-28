/**
 * Pictures for the bendSlopes tests (model.test.js): three curves on log-log
 * axes, with the "before" groups (40-64) and "after" groups (75-84) marked
 * and each window's fitted line. Slopes come from logLogFit (tested in v1),
 * not from bendSlopes, so the picture is an independent check.
 * Run from web/:  node learn-bend-pictures.js  -> ../output/learn/12-bend-slopes.svg
 */
const fs = require("fs");
const { logLogFit, realRates } = require("./model.js");
const { CI5 } = require("./ci5.js");

const curve = (rateAt) => Array.from({ length: 17 }, (_, i) => ({ start: 5 * i, rate: rateAt(5 * i + 2.5, 5 * i) }));
const lung = CI5.cancers.find((c) => c.name === "Lung");
const panels = [
  { title: "Test 1: rate = age³ (a straight line)", sub: "same slope everywhere", groups: curve((a) => a ** 3) },
  { title: "Test 2: a bend built by hand", sub: "age⁴ up to 64, then flat from 65", groups: curve((a, s) => (s <= 60 ? a ** 4 : 1e7)) },
  { title: "Test 3: England, lung cancer, men", sub: "CI5 2013-17, real data", groups: realRates(lung.cases, CI5.personYears) },
];

/** Fit log(rate) vs log(middle age) over groups starting from..to; returns { slope, intercept }. */
function fitWindow(groups, from, to) {
  const g = groups.filter((x) => x.start >= from && x.start <= to);
  return logLogFit(g.map((x) => x.start + 2.5), g.map((x) => x.rate));
}

const SPAN = Math.max(...panels.map((p) => { const y = p.groups.filter((g) => g.start >= 40).map((g) => Math.log(g.rate)); return Math.max(...y) - Math.min(...y); })) * 1.15;
const W = 340, H = 330, PAD = { l: 46, r: 14, t: 74, b: 64 };
const BLUE = "#2a6fdb", ORANGE = "#d9822b", GREY = "#9a988f", INK = "#0b0b0b", SOFT = "#52514e";
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${3 * W}" height="${H + 80}" viewBox="0 0 ${3 * W} ${H + 80}" font-family="Helvetica, Arial, sans-serif">\n`;
svg += `<rect width="${3 * W}" height="${H + 80}" fill="#fcfcfb"/>\n`;

panels.forEach((panel, k) => {
  const x0 = k * W;
  const shown = panel.groups.filter((g) => g.start >= 40);
  const xs = shown.map((g) => Math.log(g.start + 2.5)), ys = shown.map((g) => Math.log(g.rate));
  const xMin = Math.log(40), xMax = Math.log(85);
  // Same vertical scale in every panel (SPAN log units tall), so a steeper
  // slope LOOKS steeper; each panel is centred on its own points.
  const mid = (Math.min(...ys) + Math.max(...ys)) / 2;
  const yMin = mid - SPAN / 2, yMax = mid + SPAN / 2, yPad = 0;
  const X = (lx) => x0 + PAD.l + ((lx - xMin) / (xMax - xMin)) * (W - PAD.l - PAD.r);
  const Y = (ly) => PAD.t + (1 - (ly - (yMin - yPad)) / (yMax - yMin + 2 * yPad)) * (H - PAD.t - PAD.b);
  const before = fitWindow(panel.groups, 40, 60), after = fitWindow(panel.groups, 75, 80);

  svg += `<text x="${x0 + 16}" y="26" font-size="14" font-weight="600" fill="${INK}">${panel.title}</text>\n`;
  svg += `<text x="${x0 + 16}" y="44" font-size="12" fill="${SOFT}">${panel.sub}</text>\n`;
  // windows
  svg += `<rect x="${X(Math.log(40))}" y="${PAD.t}" width="${X(Math.log(65)) - X(Math.log(40))}" height="${H - PAD.t - PAD.b}" fill="${BLUE}" opacity="0.07"/>\n`;
  svg += `<rect x="${X(Math.log(75))}" y="${PAD.t}" width="${X(Math.log(85)) - X(Math.log(75))}" height="${H - PAD.t - PAD.b}" fill="${ORANGE}" opacity="0.10"/>\n`;
  svg += `<text x="${X(Math.log(52))}" y="${PAD.t - 8}" font-size="11" fill="${BLUE}" text-anchor="middle">before: 40-64</text>\n`;
  svg += `<text x="${X(Math.log(80))}" y="${PAD.t - 8}" font-size="11" fill="${ORANGE}" text-anchor="middle">after: 75-84</text>\n`;
  // axes
  svg += `<line x1="${X(xMin)}" y1="${H - PAD.b}" x2="${X(xMax)}" y2="${H - PAD.b}" stroke="#c9c7bf"/>\n`;
  for (const age of [40, 50, 60, 70, 80]) svg += `<text x="${X(Math.log(age))}" y="${H - PAD.b + 16}" font-size="10" fill="${SOFT}" text-anchor="middle">${age}</text>\n`;
  svg += `<text x="${x0 + PAD.l + (W - PAD.l - PAD.r) / 2}" y="${H - PAD.b + 32}" font-size="11" fill="${SOFT}" text-anchor="middle">age (log scale)</text>\n`;
  svg += `<text x="${x0 + 14}" y="${(PAD.t + H - PAD.b) / 2}" font-size="11" fill="${SOFT}" text-anchor="middle" transform="rotate(-90 ${x0 + 14} ${(PAD.t + H - PAD.b) / 2})">rate (log scale)</text>\n`;
  // fitted segments
  const seg = (fit, a1, a2, color) => {
    const l1 = Math.log(a1), l2 = Math.log(a2);
    svg += `<line x1="${X(l1)}" y1="${Y(fit.intercept + fit.slope * l1)}" x2="${X(l2)}" y2="${Y(fit.intercept + fit.slope * l2)}" stroke="${color}" stroke-width="2.5" stroke-dasharray="6 3"/>\n`;
  };
  seg(before, 41, 64, BLUE);
  seg(after, 76.5, 83.5, ORANGE);
  // points
  shown.forEach((g, i) => {
    const color = g.start <= 60 ? BLUE : g.start >= 75 ? ORANGE : GREY;
    svg += `<circle cx="${X(xs[i])}" cy="${Y(ys[i])}" r="4.5" fill="${color}" stroke="#fff" stroke-width="1"/>\n`;
  });
  // the numbers
  const f = (v) => (Math.abs(v) < 1e-9 ? "0" : v.toFixed(2));
  svg += `<text x="${x0 + 16}" y="${H - 6}" font-size="13" fill="${BLUE}" font-weight="600">before slope = ${f(before.slope)}</text>\n`;
  svg += `<text x="${x0 + 180}" y="${H - 6}" font-size="13" fill="${ORANGE}" font-weight="600">after slope = ${f(after.slope)}</text>\n`;
  const verdict = ["Straight: before = after. No bend.", "Bend: after (0) far below before (4).", "Real bend: 1.89 is far below 8.17."][k];
  svg += `<text x="${x0 + 16}" y="${H + 14}" font-size="12" fill="${INK}">${verdict}</text>\n`;
  console.log(`${panel.title}: before ${before.slope.toFixed(4)}, after ${after.slope.toFixed(4)}`);
});

svg += `<text x="16" y="${H + 46}" font-size="12" fill="${SOFT}">All three panels use the same vertical scale, so steeper slopes look steeper.</text>\n`;
svg += `<text x="16" y="${H + 64}" font-size="12" fill="${SOFT}">Grey dots (65-74) are in neither window, so changing them can't change either slope (test 4). If 75-79 had 0 cases, "after" would have one dot and no slope: null (test 5).</text>\n`;
svg += `</svg>\n`;
fs.writeFileSync("../output/learn/12-bend-slopes.svg", svg);
console.log("wrote ../output/learn/12-bend-slopes.svg");
