/**
 * Picture for the shapeGap tests (model.test.js), 2 x 2 panels:
 *   A. England vs a test curve = England x 1000 with 80-84 doubled
 *   B. after sliding the test curve down by the mean gap: only 80-84 sticks out
 *   C. the squared gaps; their mean is shapeGap = 8 (ln 2)^2 / 81 = 0.0475
 *   D. why (b) is not the pass line: the straight r = 8 curve also hugs England
 * Run from web/:  node learn-shape-gap-picture.js -> ../output/learn/13-shape-gap.svg
 */
const fs = require("fs");
const { realRates, expectedRates, shapeGap, bendSlopes } = require("./model.js");
const { CI5 } = require("./ci5.js");

const lung = CI5.cancers.find((c) => c.name === "Lung");
const eng = realRates(lung.cases, CI5.personYears).filter((g) => g.start >= 40);
const test = eng.map((g) => ({ ...g, rate: g.rate * (g.start === 80 ? 2000 : 1000) }));
const r8 = expectedRates(100, 8, 0.005).filter((g) => g.start >= 40);
const lx = (g) => Math.log(g.start + 2.5);
const gaps = (curve) => curve.map((g, i) => Math.log(g.rate) - Math.log(eng[i].rate));

const INK = "#0b0b0b", SOFT = "#52514e", GREY = "#9a988f", BLUE = "#2a6fdb", ORANGE = "#d9822b";
const PW = 480, PH = 300, P = { l: 50, r: 16, t: 62, b: 48 };
let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${2 * PW}" height="${2 * PH + 40}" viewBox="0 0 ${2 * PW} ${2 * PH + 40}" font-family="Helvetica, Arial, sans-serif">\n<rect width="${2 * PW}" height="${2 * PH + 40}" fill="#fcfcfb"/>\n`;

/** One log-log panel at (ox, oy) with curves [{ pts: [{x, y}], color, label }]. */
function logPanel(ox, oy, title, sub, curves, extra) {
  const all = curves.flatMap((c) => c.pts);
  const xMin = Math.log(40), xMax = Math.log(85);
  const yMin = Math.min(...all.map((p) => p.y)) - 0.4, yMax = Math.max(...all.map((p) => p.y)) + 0.4;
  const X = (v) => ox + P.l + ((v - xMin) / (xMax - xMin)) * (PW - P.l - P.r);
  const Y = (v) => oy + P.t + (1 - (v - yMin) / (yMax - yMin)) * (PH - P.t - P.b);
  svg += `<text x="${ox + 16}" y="${oy + 24}" font-size="14" font-weight="600" fill="${INK}">${title}</text>\n`;
  svg += `<text x="${ox + 16}" y="${oy + 42}" font-size="12" fill="${SOFT}">${sub}</text>\n`;
  svg += `<line x1="${X(xMin)}" y1="${oy + PH - P.b}" x2="${X(xMax)}" y2="${oy + PH - P.b}" stroke="#c9c7bf"/>\n`;
  for (const a of [40, 50, 60, 70, 80]) svg += `<text x="${X(Math.log(a))}" y="${oy + PH - P.b + 15}" font-size="10" fill="${SOFT}" text-anchor="middle">${a}</text>\n`;
  svg += `<text x="${ox + P.l + (PW - P.l - P.r) / 2}" y="${oy + PH - 8}" font-size="11" fill="${SOFT}" text-anchor="middle">age (log scale)</text>\n`;
  svg += `<text x="${ox + 16}" y="${oy + (P.t + PH - P.b) / 2}" font-size="11" fill="${SOFT}" text-anchor="middle" transform="rotate(-90 ${ox + 16} ${oy + (P.t + PH - P.b) / 2})">ln rate</text>\n`;
  for (const c of curves) {
    svg += `<polyline points="${c.pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(" ")}" fill="none" stroke="${c.color}" stroke-width="2"${c.dash ? ' stroke-dasharray="5 3"' : ""}/>\n`;
    for (const p of c.pts) svg += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3.8" fill="${c.color}" stroke="#fff"/>\n`;
    const last = c.pts[c.pts.length - 1];
    svg += `<text x="${X(last.x) - 6}" y="${Y(last.y) + (c.labelDy || -10)}" font-size="11" fill="${c.color}" text-anchor="end">${c.label}</text>\n`;
  }
  if (extra) extra(X, Y);
}

const engPts = eng.map((g) => ({ x: lx(g), y: Math.log(g.rate) }));
// A. before sliding
logPanel(0, 0, "A. A test curve and England", "England x 1000, with 80-84 doubled (x 2000)", [
  { pts: engPts, color: GREY, label: "England", labelDy: 16 },
  { pts: test.map((g) => ({ x: lx(g), y: Math.log(g.rate) })), color: BLUE, label: "test curve" },
], (X, Y) => {
  const g = eng[4];
  svg += `<line x1="${X(lx(g))}" y1="${Y(Math.log(g.rate))}" x2="${X(lx(g))}" y2="${Y(Math.log(g.rate * 1000))}" stroke="${ORANGE}" stroke-dasharray="3 3"/>\n`;
  const midY = (Y(Math.log(g.rate)) + Y(Math.log(g.rate * 1000))) / 2;
  svg += `<text x="${X(lx(g)) - 6}" y="${midY - 6}" font-size="11" fill="${ORANGE}" text-anchor="end">gap = ln 1000 = 6.91</text>\n`;
  svg += `<text x="${X(lx(g)) - 6}" y="${midY + 9}" font-size="11" fill="${ORANGE}" text-anchor="end">(80-84: ln 2000 = 7.60)</text>\n`;
});
// B. after sliding by the mean gap
const d = gaps(test), mean = d.reduce((s, x) => s + x, 0) / d.length;
const slid = test.map((g) => ({ x: lx(g), y: Math.log(g.rate) - mean }));
logPanel(PW, 0, "B. Slide it down by the average gap", `average gap = ln 1000 + (ln 2) / 9 = ${mean.toFixed(3)}`, [
  { pts: engPts, color: GREY, label: "England", labelDy: 16 },
  { pts: slid, color: BLUE, label: "slid test curve", labelDy: -12, dash: true },
], (X, Y) => {
  const i = 8;
  svg += `<line x1="${X(slid[i].x) + 8}" y1="${Y(engPts[i].y)}" x2="${X(slid[i].x) + 8}" y2="${Y(slid[i].y)}" stroke="${ORANGE}" stroke-width="2"/>\n`;
  svg += `<text x="${X(slid[i].x) + 4}" y="${PH - P.b - 50}" font-size="11" fill="${ORANGE}" text-anchor="end">80-84 (orange bar, top right) sticks up: +0.616</text>\n`;
  svg += `<text x="${X(engPts[2].x)}" y="${Y(engPts[2].y) + 30}" font-size="11" fill="${ORANGE}">other 8 sit just below: -0.077 each</text>\n`;
});
// C. squared gaps as bars
{
  const ox = 0, oy = PH + 20;
  const left = d.map((x) => x - mean), sq = left.map((x) => x * x), result = shapeGap(test, eng);
  svg += `<text x="${ox + 16}" y="${oy + 24}" font-size="14" font-weight="600" fill="${INK}">C. Square what's left, then average</text>\n`;
  svg += `<text x="${ox + 16}" y="${oy + 42}" font-size="12" fill="${SOFT}">8 x 0.077² + 0.616² = 0.047 + 0.380 = 0.427;  / 9 groups = ${result.toFixed(4)}</text>\n`;
  const base = oy + PH - P.b, top = oy + P.t + 10, bw = 34, maxSq = Math.max(...sq);
  sq.forEach((v, i) => {
    const x = ox + P.l + 10 + i * 45, h = (v / maxSq) * (base - top);
    svg += `<rect x="${x}" y="${base - h}" width="${bw}" height="${Math.max(h, 1.5)}" fill="${i === 8 ? ORANGE : BLUE}"/>\n`;
    svg += `<text x="${x + bw / 2}" y="${base - h - 5}" font-size="10" fill="${SOFT}" text-anchor="middle">${v.toFixed(3)}</text>\n`;
    svg += `<text x="${x + bw / 2}" y="${base + 14}" font-size="10" fill="${SOFT}" text-anchor="middle">${eng[i].start}</text>\n`;
  });
  svg += `<line x1="${ox + P.l}" y1="${base}" x2="${ox + PW - P.r}" y2="${base}" stroke="#c9c7bf"/>\n`;
  const meanY = base - (result / maxSq) * (base - top);
  svg += `<line x1="${ox + P.l}" y1="${meanY}" x2="${ox + PW - P.r}" y2="${meanY}" stroke="${INK}" stroke-dasharray="4 3"/>\n`;
  svg += `<text x="${ox + P.l + 4}" y="${meanY - 5}" font-size="11" fill="${INK}">average = shapeGap = 8 (ln 2)² / 81 = ${result.toFixed(4)}</text>\n`;
  svg += `<text x="${ox + P.l + (PW - P.l - P.r) / 2}" y="${oy + PH - 8}" font-size="11" fill="${SOFT}" text-anchor="middle">age group (squared gap after sliding)</text>\n`;
}
// D. the straight r = 8 curve, slid
{
  const dr = gaps(r8), m8 = dr.reduce((s, x) => s + x, 0) / dr.length, b = bendSlopes(expectedRates(100, 8, 0.005));
  logPanel(PW, PH + 20, "D. Why (b) is not the pass line", `straight r = 8, no carcinogen: shapeGap ${shapeGap(r8, eng).toFixed(3)} (small), but no bend`, [
    { pts: engPts, color: GREY, label: "England (after slope 1.89)", labelDy: 42 },
    { pts: r8.map((g) => ({ x: lx(g), y: Math.log(g.rate) - m8 })), color: BLUE, label: `r = 8 slid (after slope ${b.after.toFixed(2)})`, labelDy: -12, dash: true },
  ]);
}
svg += `</svg>\n`;
fs.writeFileSync("../output/learn/13-shape-gap.svg", svg);
console.log(`test curve: mean gap ${mean.toFixed(4)}, shapeGap ${shapeGap(test, eng).toFixed(5)} (by hand 8 (ln 2)^2 / 81 = ${((8 * Math.LN2 ** 2) / 81).toFixed(5)})`);
console.log("wrote ../output/learn/13-shape-gap.svg");
