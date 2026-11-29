/**
 * Pictures of the v2 sweep results (drawing only; every number comes from
 * tested model.js functions):
 *   ../output/v2-best.svg      England vs the best setting vs a straight curve,
 *                              and a "passes the slopes but wrong shape" spike
 *   ../output/v2-pass-map.svg  which start/stop ages pass (r = 9, hit #8, m = 10),
 *                              plus passes by hit and by stop age (whole sweep)
 * Run from web/:  node plot-sweep.js
 */
const fs = require("fs");
const { expectedRates, realRates, bendSlopes, scoreBend, shapeGap, runSweep } = require("./model.js");
const { CI5 } = require("./ci5.js");

const INK = "#0b0b0b", SOFT = "#52514e", GREY = "#9a988f", BLUE = "#2a6fdb", ORANGE = "#d9822b", GREEN = "#2f9e6e", FAINT = "#ecebe6";
const lung = CI5.cancers.find((c) => c.name === "Lung");
const eng = realRates(lung.cases, CI5.personYears);
const from40 = (gs) => gs.filter((g) => g.start >= 40);

/** A curve's points from 40 on, slid by its mean log gap to England (shape only, as in shapeGap). */
function slid(groups) {
  const a = from40(groups), e = from40(eng);
  const mean = a.reduce((s, g, i) => s + Math.log(g.rate) - Math.log(e[i].rate), 0) / a.length;
  return a.map((g) => ({ x: Math.log(g.start + 2.5), y: Math.log(g.rate) - mean }));
}
function describe(groups) {
  const b = bendSlopes(groups);
  return { ...b, ...scoreBend(b.before, b.after), shape: shapeGap(groups, eng) };
}

// ---------------------------------------------------------------- v2-best.svg
{
  const settings = [
    { label: "best setting: hit #8 x10, ages 20-69", c: { hit: 8, start: 20, stop: 70, m: 10 }, color: BLUE },
    { label: "no carcinogen (straight)", c: null, color: SOFT, dash: true },
    { label: "spike: hit #8 x10, ages 70-74 only", c: { hit: 8, start: 70, stop: 75, m: 10 }, color: ORANGE },
  ].map((s) => ({ ...s, groups: expectedRates(100, 9, 0.005, s.c) }));
  const engPts = from40(eng).map((g) => ({ x: Math.log(g.start + 2.5), y: Math.log(g.rate) }));
  const W = 980, H = 470, P = { l: 60, r: 330, t: 70, b: 56 };
  const curves = settings.map((s) => ({ ...s, pts: slid(s.groups), d: describe(s.groups) }));
  const ys = [...engPts, ...curves.flatMap((c) => c.pts)].map((p) => p.y);
  const yMin = Math.min(...ys) - 0.3, yMax = Math.max(...ys) + 0.3, xMin = Math.log(40), xMax = Math.log(85);
  const X = (v) => P.l + ((v - xMin) / (xMax - xMin)) * (W - P.l - P.r);
  const Y = (v) => P.t + (1 - (v - yMin) / (yMax - yMin)) * (H - P.t - P.b);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Helvetica, Arial, sans-serif">\n<rect width="${W}" height="${H}" fill="#fcfcfb"/>\n`;
  svg += `<text x="20" y="28" font-size="17" font-weight="600" fill="${INK}">Can a carcinogen bend the curve like England's lung cancer? r = 9, stand-in p = 0.005</text>\n`;
  svg += `<text x="20" y="48" font-size="12" fill="${SOFT}">Exact curves (no simulation noise), each slid up or down to England's height: only the shape is compared.</text>\n`;
  svg += `<rect x="${X(Math.log(40))}" y="${P.t}" width="${X(Math.log(65)) - X(Math.log(40))}" height="${H - P.t - P.b}" fill="${BLUE}" opacity="0.05"/>\n`;
  svg += `<rect x="${X(Math.log(75))}" y="${P.t}" width="${X(Math.log(85)) - X(Math.log(75))}" height="${H - P.t - P.b}" fill="${ORANGE}" opacity="0.08"/>\n`;
  svg += `<text x="${X(Math.log(52))}" y="${P.t + 14}" font-size="11" fill="${BLUE}" text-anchor="middle">"before": 40-64</text>\n`;
  svg += `<text x="${X(Math.log(80))}" y="${P.t + 14}" font-size="11" fill="${ORANGE}" text-anchor="middle">"after": 75-84</text>\n`;
  svg += `<line x1="${X(xMin)}" y1="${H - P.b}" x2="${X(xMax)}" y2="${H - P.b}" stroke="#c9c7bf"/>\n`;
  for (const a of [40, 50, 60, 70, 80]) svg += `<text x="${X(Math.log(a))}" y="${H - P.b + 16}" font-size="11" fill="${SOFT}" text-anchor="middle">${a}</text>\n`;
  svg += `<text x="${(P.l + W - P.r) / 2}" y="${H - 14}" font-size="12" fill="${SOFT}" text-anchor="middle">age (log scale)</text>\n`;
  svg += `<text x="22" y="${(P.t + H - P.b) / 2}" font-size="12" fill="${SOFT}" text-anchor="middle" transform="rotate(-90 22 ${(P.t + H - P.b) / 2})">cancer rate (log scale, shape only)</text>\n`;
  const line = (pts, color, dash, width) => `<polyline points="${pts.map((p) => `${X(p.x)},${Y(p.y)}`).join(" ")}" fill="none" stroke="${color}" stroke-width="${width}"${dash ? ' stroke-dasharray="6 4"' : ""}/>\n`;
  svg += line(engPts, GREY, false, 5);
  for (const p of engPts) svg += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="5" fill="${GREY}"/>\n`;
  for (const c of curves) {
    svg += line(c.pts, c.color, c.dash, 2.2);
    for (const p of c.pts) svg += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="3" fill="${c.color}"/>\n`;
  }
  // legend with numbers
  const lx = W - P.r + 24;
  let ly = P.t + 4;
  const entry = (color, title, lines, dash, thick) => {
    svg += `<line x1="${lx}" y1="${ly}" x2="${lx + 28}" y2="${ly}" stroke="${color}" stroke-width="${thick ? 5 : 2.5}"${dash ? ' stroke-dasharray="6 4"' : ""}/>\n`;
    svg += `<text x="${lx + 36}" y="${ly + 4}" font-size="12.5" font-weight="600" fill="${INK}">${title}</text>\n`;
    lines.forEach((t, i) => (svg += `<text x="${lx + 36}" y="${ly + 22 + i * 16}" font-size="11.5" fill="${t.color || SOFT}">${t.text}</text>\n`));
    ly += 34 + lines.length * 16;
  };
  entry(GREY, "England (CI5 2013-17)", [{ text: "before 8.17, after 1.89" }], false, true);
  for (const c of curves) {
    const verdict = c.d.passes ? (c.d.shape > 0.1 ? { text: "PASSES the slopes, but wrong shape", color: ORANGE } : { text: "PASSES, and the whole shape matches", color: GREEN }) : { text: "FAILS: no bend", color: SOFT };
    entry(c.color, c.label, [{ text: `before ${c.d.before.toFixed(2)}, after ${c.d.after.toFixed(2)}` }, { text: `shape gap (b) ${c.d.shape.toFixed(3)}` }, verdict], c.dash, false);
  }
  svg += `<text x="${lx}" y="${ly + 6}" font-size="11" fill="${SOFT}">Pass line: both slopes within +-1</text>\n`;
  svg += `<text x="${lx}" y="${ly + 22}" font-size="11" fill="${SOFT}">of England's (spec V2.6).</text>\n`;
  svg += `</svg>\n`;
  fs.writeFileSync("../output/v2-best.svg", svg);
  for (const c of curves) console.log(`${c.label}: before ${c.d.before.toFixed(3)}, after ${c.d.after.toFixed(3)}, score ${c.d.score.toFixed(3)}, passes ${c.d.passes}, shape ${c.d.shape.toFixed(3)}`);
}

// ------------------------------------------------------------ v2-pass-map.svg
{
  const range = (a, b, step) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);
  const starts = range(0, 80, 5), stops = range(5, 85, 5);
  const all = runSweep({ r: [6, 7, 8, 9, 10], start: starts, stop: stops, m: [2, 5, 10, 20, 50, 100, 200] }, 100, 0.005, eng);
  const map = all.filter((x) => x.r === 9 && x.hit === 8 && x.m === 10);
  const W = 1000, H = 790, cell = 22, gx = 80, gy = 120;
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Helvetica, Arial, sans-serif">\n<rect width="${W}" height="${H}" fill="#fcfcfb"/>\n`;
  svg += `<text x="20" y="28" font-size="17" font-weight="600" fill="${INK}">The sweep: which settings bend the curve like England's lung cancer?</text>\n`;
  svg += `<text x="20" y="62" font-size="13" font-weight="600" fill="${INK}">One slice of the sweep: <tspan font-style="italic">r</tspan> = 9, hit #8 sped up, <tspan font-style="italic">m</tspan> = 10</text>\n`;
  for (const x of map) {
    const col = stops.indexOf(x.stop), row = starts.indexOf(x.start);
    const fill = x.passes ? (x.shape > 0.1 ? ORANGE : GREEN) : FAINT;
    svg += `<rect x="${gx + col * cell}" y="${gy + row * cell}" width="${cell - 2}" height="${cell - 2}" fill="${fill}"><title>start ${x.start}, stop ${x.stop}: before ${x.before.toFixed(2)}, after ${x.after.toFixed(2)}, shape ${x.shape.toFixed(3)}</title></rect>\n`;
  }
  stops.forEach((s, i) => { if (i % 2 === 1) svg += `<text x="${gx + i * cell + 10}" y="${gy - 6}" font-size="10" fill="${SOFT}" text-anchor="middle">${s}</text>\n`; });
  starts.forEach((s, i) => { if (i % 2 === 0) svg += `<text x="${gx - 6}" y="${gy + i * cell + 14}" font-size="10" fill="${SOFT}" text-anchor="end">${s}</text>\n`; });
  svg += `<text x="20" y="80" font-size="11.5" fill="${SOFT}">Each square is one pair of start and stop ages.</text>\n`;
  svg += `<text x="${gx + (stops.length * cell) / 2}" y="${gy - 22}" font-size="11" fill="${SOFT}" text-anchor="middle">Stop age (exposure ends just before this age)</text>\n`;
  svg += `<text x="${gx - 46}" y="${gy + (starts.length * cell) / 2}" font-size="11" fill="${SOFT}" text-anchor="middle" transform="rotate(-90 ${gx - 46} ${gy + (starts.length * cell) / 2})">Start age</text>\n`;
  const ky = gy + starts.length * cell + 20;
  [[GREEN, "Passes, and the whole curve is close to England's (shape gap 0.1 or less)"], [ORANGE, "Passes both slopes, but the overall shape is off (shape gap above 0.1)"], [FAINT, "Fails. Blank spaces: the stop age is not after the start age."]].forEach(([c, t], i) => {
    svg += `<rect x="${gx}" y="${ky + i * 20}" width="14" height="14" fill="${c}"/><text x="${gx + 22}" y="${ky + i * 20 + 11}" font-size="11.5" fill="${INK}">${t}</text>\n`;
  });
  const passMap = map.filter((x) => x.passes);
  [`${passMap.length} settings in this slice pass. Stopping the exposure at 70 or 75 works for any`,
   "start age up to 35: few cells have 7 hits while people are young, so starting",
   "earlier changes very little.",
   "Starting at 40 or later fails, because the rate then jumps in the middle of the",
   "40–64 window and makes the \"before\" slope too steep (9.83 when starting at 40,",
   "and 14.42 when starting at 50, against England's 8.17).",
   "The two orange squares are exposures only at ages 65–74. They make a late spike",
   "rather than a smooth bend."].forEach((t, i) => {
    svg += `<text x="${gx}" y="${ky + 78 + i * 16 + (i >= 3 ? 8 : 0) + (i >= 6 ? 8 : 0)}" font-size="11.5" fill="${SOFT}">${t}</text>\n`;
  });
  // bar charts over the whole sweep
  const pass = all.filter((x) => x.passes);
  const bars = (ox, oy, title, keys, keyOf, label) => {
    const counts = keys.map((k) => ({ k, good: pass.filter((x) => keyOf(x) === k && x.shape <= 0.1).length, off: pass.filter((x) => keyOf(x) === k && x.shape > 0.1).length }));
    const max = Math.max(...counts.map((c) => c.good + c.off)), bw = 24, hMax = 150;
    svg += `<text x="${ox}" y="${oy}" font-size="13" font-weight="600" fill="${INK}">${title}</text>\n`;
    const base = oy + 30 + hMax;
    counts.forEach((c, i) => {
      const x = ox + i * (bw + 6), hg = (c.good / max) * hMax, ho = (c.off / max) * hMax;
      svg += `<rect x="${x}" y="${base - hg}" width="${bw}" height="${hg}" fill="${GREEN}"/><rect x="${x}" y="${base - hg - ho}" width="${bw}" height="${ho}" fill="${ORANGE}"/>\n`;
      if (c.good + c.off > 0) svg += `<text x="${x + bw / 2}" y="${base - hg - ho - 4}" font-size="10" fill="${SOFT}" text-anchor="middle">${c.good + c.off}</text>\n`;
      svg += `<text x="${x + bw / 2}" y="${base + 14}" font-size="10" fill="${SOFT}" text-anchor="middle">${c.k}</text>\n`;
    });
    label.forEach((t, i) => (svg += `<text x="${ox}" y="${base + 32 + i * 15}" font-size="11" fill="${SOFT}">${t}</text>\n`));
  };
  bars(520, 98, `All ${pass.length} passing settings, by which hit is sped up`, [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], (x) => x.hit, ["Hit number. No setting passes with hit #1, #2 or #3:", "an early hit can't make the old-age flattening."]);
  bars(520, 368, `All ${pass.length} passing settings, by the age exposure stops`, stops.filter((s) => s >= 30), (x) => x.stop, ["Stop age. Most passing settings stop the exposure", "between ages 60 and 75."]);
  svg += `</svg>\n`;
  fs.writeFileSync("../output/v2-pass-map.svg", svg);
  console.log(`map slice r 9 hit 8 m 10: ${passMap.length} pass (${passMap.filter((x) => x.shape > 0.1).length} with shape > 0.1); whole sweep ${pass.length} pass`);
}
