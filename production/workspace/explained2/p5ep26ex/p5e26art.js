// p5e26art.js: P5 EP26 Explained "Bulbs in Series and Parallel: Dimmer, Separate Paths | Why Are These Bulbs Dim? | P5 EP26" (10 Dec 2026):
// the code art of the episode (no new paintings). Loaded after p5e20art.js in place of p5e24art.js (EP24's art is not on this page); the real
// parts and the circuit symbols are EP24's (p5e24art.js), copied here under names ending in 526; P5 EP14's Help Desk (desk514 on the baked void
// deck vdv2) is the cold open and payoff set. Every top-level name ends in 526 (EP5 and EP19's lesson: a new name can clash with older art).
//   battery526        a real battery (EP24's), + at the bump end, − at the flat end, both marked (o.dir -1: + at the left)
//   bulb526           a real bulb in its holder (EP24's), o.lit 0..1: the glass, the filament and the glow all follow the brightness (1 = one
//                     bulb alone, score 9; .55 = two in series, score 4; .3 = three in series, score 2; 0 = dark), never a flash
//   seriesBoard526    a bench circuit on a board: ONE battery and n identical bulbs (1-3) joined one after another in a SINGLE loop; every
//                     bulb glows EQUALLY (o.lit; default by n: 1 / .55 / .3); o.flow: dashes round the one loop; o.trace: the loop red-traced
//   parallelBoard526  a bench circuit on a board: ONE battery and n identical bulbs (1-3) on SEPARATE branches (a ladder: a top rail and a
//                     bottom rail, each rung through its own bulb), every bulb as bright as one alone (o.lit default 1); o.flow, o.trace
//   CIRCUIT SYMBOLS   to the standard (Q17, the teacher, 30 Nov; as EP24): a battery = a long thin line (+) and a short thick line (−) with a
//                     small gap; a bulb = a circle with a cross inside; a wire = a straight line with square corners. "cell" is never used.
//   seriesDiag526     a series circuit diagram: one battery (bottom), n bulb symbols in a row on the top side, one loop (o.lit, o.flow)
//   ladderDiag526     a parallel circuit diagram (a ladder): the battery on the left side, n rungs, each through its own bulb symbol and back
//                     (o.lit, o.flow, o.hl[i]: one branch lit/traced; LAD526 has the branch paths for the riders and the red traces)
//   graph526          a line graph with labelled axes ("Brightness score" against "Number of bulbs in series" / "in parallel"): series 9, 4,
//                     2 (falling), parallel 9, 9, 9 (flat); o.n points shown, o.line 0..1, o.trace 0..1 (the red trace along the line)
//   house526          Pip's cardboard model house (a battery toy, never mains wiring): three rooms and a kitchen, small battery lamps
//                     hanging from the ceilings, one battery in the attic, each lamp on its OWN branch (a pair of wires out and back);
//                     o.lamps [l1, l2, l3] (null = not in the house), o.wires 0..1 the wiring overlay, o.trace [u1, u2, u3]
//   lampLoose526      the third little lamp on its own (in Pip's paw / on the desk), o.lit
//   cardPic526        the card pictures: 1 DIMMER (three dim lamps, a down arrow), 2 JUST AS BRIGHT (three bright lamps, =), 3 THEY GO OUT
//                     (three dark lamps); 0 the ring's (the house with a "?" lamp)
//   easelM526         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2 (the script's): "In series, the first
//                     bulb uses up the current, so the next one is dimmer." (o.strike: red through "the first bulb ... dimmer."; o.fix: the green
//                     rewrite "In series, identical bulbs are equally dim."; the bright-then-dim doodle redrawn equally dim)
//   safe526           the yellow ⚠ SAFE HANDS badge: a battery ladder circuit with a tick; a wall socket with a cross and NEVER TOUCH
//   wateringCan526    a watering can (for "water and electricity don't mix"), kept far from the bench
// THE SCIENCE IN THE PICTURES (P5 vocabulary): identical bulbs everywhere; in series every bulb in the loop glows EQUALLY (never graded down
// the line), dimmer as bulbs are added (9 / 4 / 2); in parallel every bulb glows as brightly as one bulb alone, however many are added (a flat
// line); flow dashes only in a closed circuit, all moving together; nothing is "used up"; no electrons, voltage or resistance.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e526Bat", [[0, "#FFC24A"], [.5, "#FF9838"], [1, "#D9641C"]]) + lg("e526Wood", [[0, "#F2DDB4"], [1, "#DDBF8A"]])
  + lg("e526Silver", [[0, "#F4F6FA"], [.5, "#B8C0CA"], [1, "#8E98A6"]]) + lg("e526Card", [[0, "#E2BE86"], [1, "#C99A5C"]])
  + rg("e526Glow", [[0, "#FFF6B0", .95], [.45, "#FFD34D", .55], [1, "#FFB13B", 0]]))(window.XDEFSE4C);
const INK526 = INK519, FAM526 = "Atkinson Hyperlegible";
let _i526 = 0; const id526 = (p) => p + "526_" + (++_i526);
const pl526 = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(p[0]) + " " + n2(p[1])).join(" ");
// a point at fraction u along a polyline (by length)
const along526 = (Q, u) => { const L = []; let tot = 0; for (let i = 1; i < Q.length; i++) { const d = Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]); L.push(d); tot += d; }
  let r = clamp(u) * tot; for (let i = 0; i < L.length; i++) { if (r <= L[i] || i === L.length - 1) { const f = L[i] ? Math.min(1, r / L[i]) : 0; return [lerp(Q[i][0], Q[i + 1][0], f), lerp(Q[i][1], Q[i + 1][1], f)]; } r -= L[i]; } return Q[Q.length - 1]; };
const glow526 = (x, y, r, a) => a > .02 ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="url(#e526Glow)" opacity="${n2(Math.min(1, a))}"/>` : "";
const mixC526 = (a, b, u) => { const h = (s) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(lerp(v, B[i], clamp(u))).toString(16).padStart(2, "0")).join(""); };
// the brightness of each identical bulb: one alone (score 9) = 1; two in series (4) = .42; three in series (2) = .2; parallel always 1
const SERLIT526 = [0, 1, .36, .2];   // 12 Dec: three in series raised from .13 (it read as unlit); the glow also has a small floor
// the flow along a path d (all moving together): small glowing beads ON TOP of a solid wire (12 Dec fix: the old 26-on / 54-off dashes read
// as a broken wire); w the wire's core width, sp the speed
const dashes526 = (t, d, w = 12, sp = 160, a = 1) => { const off = n2(-((t * sp) % 80)), da = `stroke-dasharray="0.01 79.99" stroke-dashoffset="${off}"`;
  return `<path d="${d}" stroke="#FFF6B0" stroke-width="${n2(w * 1.5)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(a * .55)}"/><path d="${d}" stroke="#FFC21A" stroke-width="${n2(w * .95)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(a)}"/>`
    + `<path d="${d}" stroke="#FFFBE0" stroke-width="${n2(w * .4)}" fill="none" ${da} stroke-linecap="round" opacity="${n2(a * .9)}"/>`; };

/* ================================================================ the real parts (EP24's, copied) ================================================================ */
// a battery (side view), origin its middle, 230 x 84: the + bump end at the right (o.dir -1: at the left); + and − marked
function battery526(o = {}) { const d = o.dir || 1;
  return `<g transform="scale(${d} 1)"><rect x="-112" y="-42" width="210" height="84" rx="14" fill="url(#e526Bat)" stroke="${INK526}" stroke-width="6"/>`
    + `<rect x="46" y="-42" width="52" height="84" fill="#3A3550" stroke="${INK526}" stroke-width="6"/><path d="M-104 -26 H90" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".35"/>`
    + `<rect x="97" y="-17" width="17" height="34" rx="5" fill="url(#e526Silver)" stroke="${INK526}" stroke-width="5"/><rect x="-119" y="-30" width="9" height="60" rx="3" fill="url(#e526Silver)" stroke="${INK526}" stroke-width="3"/></g>`
    + T(d * 72, 17, "+", 50, "#fff") + T(-d * 72, 15, "−", 56, INK526); }
// a battery standing up (+ at the top), origin its middle; for the ladder boards
const batteryV526 = () => `<g transform="rotate(-90)">${battery526().replace(/<text[^>]*>[^<]*<\/text>/g, "")}</g>` + T(0, -54, "+", 46, "#fff") + T(0, 92, "−", 52, INK526);
// a bulb in a bulb holder, origin the holder's foot (12 Dec fix: the two terminals sit on metal tabs OUTSIDE the plate, screws at (±96, -22),
// so a lead ends visibly at its screw and never runs under the plate; brass strips on the plate join each screw to the bulb's cap; inside the
// glass two lead-in wires hold the filament). BULB526.path: the current's way through the bulb (left screw, up, across the filament, down,
// right screw). o.lit 0..1 (everything follows the brightness; the glow breathes); o.leads {L, R, from: "side" | "top"}: the wire colours of
// the two leads clamped under the screws, arriving level from outside or straight down from above; o.flow {gap, speed, dir, a}: beads through
// the bulb (dir 1 left to right, -1 right to left; only in a closed circuit); o.empty: an EMPTY holder (two screws, no bulb, no way across);
// o.broken: a fused bulb (the filament snapped: no way across)
const BULB526 = { sx: 96, sy: -22, lead: 30 };
BULB526.path = [[-96, -22], [-46, -22], [-28, -44], [-14, -94], [-16, -150], [16, -150], [14, -94], [28, -44], [46, -22], [96, -22]];
BULB526.pt = (dir) => dir < 0 ? BULB526.path.slice().reverse() : BULB526.path;
function bulb526(t, o = {}) { const L = clamp(o.lit || 0), br = .9 + .1 * Math.sin(t * 2.6), fl = L > .02 ? (.95 + .05 * Math.sin(t * 11)) * br : 0, X = BULB526.sx;
  let s = o.empty ? "" : glow526(0, -150, (90 + 120 * L) * (.96 + .04 * br), (L > .02 ? Math.min(1, .12 + L) : 0) * (fl || 1));
  s += [-1, 1].map((d) => `<rect x="${d < 0 ? -X - 18 : 76}" y="-36" width="${X - 58}" height="28" rx="6" fill="url(#e526Silver)" stroke="${INK526}" stroke-width="4"/>`).join("")
    + `<rect x="-84" y="-44" width="168" height="44" rx="10" fill="#4A5A6E" stroke="${INK526}" stroke-width="6"/>`
    + [-1, 1].map((d) => `<path d="M${d * (X - 4)} -22 H${d * 46} L${d * 28} -44" stroke="#D9A53A" stroke-width="8" fill="none" stroke-linejoin="round"/><path d="M${d * (X - 4)} -22 H${d * 46} L${d * 28} -44" stroke="${INK526}" stroke-width="2" fill="none" opacity=".45" stroke-linejoin="round"/>`).join("");
  if (o.leads) s += [["L", -1], ["R", 1]].map(([k, d]) => o.leads[k] ? wireP526(o.leads.from === "top" ? [[d * X, -22 - BULB526.lead], [d * X, -22]] : [[d * (X + BULB526.lead), -22], [d * X, -22]], o.leads[k]) : "").join("");
  s += [-X, X].map((x) => `<circle cx="${x}" cy="-22" r="13" fill="url(#e526Silver)" stroke="${INK526}" stroke-width="4"/><path d="M${x - 5} -17 L${x + 5} -27" stroke="${INK526}" stroke-width="3" stroke-linecap="round"/>`).join("");
  if (o.empty) return s + `<rect x="-36" y="-58" width="72" height="16" rx="5" fill="#2A3442" stroke="${INK526}" stroke-width="4"/><ellipse cx="0" cy="-58" rx="30" ry="7" fill="#151A22"/>`;
  s += `<rect x="-34" y="-92" width="68" height="50" rx="6" fill="url(#e526Silver)" stroke="${INK526}" stroke-width="5"/>` + [-80, -68, -56].map((y) => `<path d="M-32 ${y} H32" stroke="#7E8896" stroke-width="4"/>`).join("");
  s += `<circle cx="0" cy="-150" r="62" fill="${L > .02 ? mixC526("#F2F2DA", "#FFF4B8", Math.min(1, L * (.92 + .08 * br) + .1)) : "#EAF4FF"}" stroke="${INK526}" stroke-width="6" opacity=".95"/>`
    + `<path d="M-14 -94 L-16 -150 M14 -94 L16 -150" stroke="#6A6A72" stroke-width="5" stroke-linecap="round"/>`
    + (o.broken ? `<path d="M-16 -150 l6 -10 l6 10 l3 -5 M8 -158 l4 4 l6 -10" stroke="#7A6A5A" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
      : `<path d="M-16 -150 l6 -10 l6 10 l6 -10 l6 10 l6 -10" stroke="${L > .02 ? mixC526("#B8763A", "#FF8A1E", L) : "#7A6A5A"}" stroke-width="${n2(4 + 2.5 * L)}" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`)
    + `<path d="M-38 -176 Q-40 -196 -22 -202" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity=".8"/>`;
  if (L > .6) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2; if (Math.sin(a) > .55) continue; const r0 = 82, r1 = 82 + 50 * (L - .4) * (.8 + .2 * Math.sin(t * 4.2 + i * 1.7)); s += `<path d="M${n2(Math.cos(a) * r0)} ${n2(-150 + Math.sin(a) * r0)} L${n2(Math.cos(a) * r1)} ${n2(-150 + Math.sin(a) * r1)}" stroke="#FFC21A" stroke-width="8" stroke-linecap="round" opacity="${n2(L * .9)}"/>`; }
  if (o.flow && !o.broken) s += dashes526(t, pl526(BULB526.pt(o.flow.dir || 1)), 7, o.flow.speed || 160, o.flow.a === undefined ? 1 : o.flow.a);
  return s; }
// the way through a bulb whose foot is at (x, y), scale k (rot 180: hanging upside down), from the screw on side `from` (-1 left, 1 right)
const thru526 = (x, y, k = 1, from = -1, rot = 0) => BULB526.pt((rot ? -from : from) < 0 ? 1 : -1).map(([px, py]) => rot ? [x - px * k, y - py * k] : [x + px * k, y + py * k]);
// a crocodile clip (origin its jaws' tip), pointing along angle a (deg)
const clip526 = (x, y, a, col = "#C9D2DC") => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})"><path d="M0 0 L-34 -11 L-52 -8 L-52 8 L-34 11Z" fill="url(#e526Silver)" stroke="${INK526}" stroke-width="4" stroke-linejoin="round"/><path d="M-4 0 L-30 -6 M-4 0 L-30 6" stroke="${INK526}" stroke-width="2.5"/><rect x="-86" y="-10" width="36" height="20" rx="6" fill="${col}" stroke="${INK526}" stroke-width="4"/></g>`;
// a plastic-covered wire along a polyline (rounded corners), its colour col
const wireP526 = (pts, col) => { const d = pl526(pts); return `<path d="${d}" stroke="${INK526}" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="${col}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  + `<path d="${d}" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".35" transform="translate(-2 -3)"/>`; };
const boardBG526 = (w, h) => `<g filter="url(#drop)"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="26" fill="url(#e526Wood)" stroke="#A9703C" stroke-width="8"/></g>`
  + [-.32, -.1, .12, .34].map((f, i) => `<path d="M${-w / 2 + 30} ${n2(f * h)} Q${n2(-w * .2)} ${n2(f * h + 10 * Math.sin(i))} 0 ${n2(f * h - 6)} T${w / 2 - 30} ${n2(f * h + 4)}" stroke="#C9A46E" stroke-width="3" fill="none" opacity=".6"/>`).join("");

/* ================================================================ the bench circuits (real parts) ================================================================ */
// SERIES (origin the board's middle, 1000 x 640): the battery standing at the left, the bulbs in a row along the top, ONE loop of wire:
// + up and along to the first bulb's left screw, up through its filament, out of its right screw to the next bulb's left screw, ... the last
// bulb's right screw along and down the right side, along the bottom and back to −. 12 Dec fix: every lead ends at a screw (none runs under a
// holder); the flow and the red trace go up through each filament.
const SERX526 = { 1: [20], 2: [-130, 170], 3: [-200, 45, 290] };
const SERY526 = -66, SERR526 = 440;
const serLoop526 = (n) => { const xs = SERX526[n], y = SERY526; return [[-380, -60], [-380, y], ...xs.flatMap((x) => thru526(x, y + 22, 1, -1)), [SERR526, y], [SERR526, 230], [-380, 230], [-380, 172]]; };
function seriesBoard526(t, o = {}) { const n = o.n || 2, xs = SERX526[n], lit = o.lit === undefined ? SERLIT526[n] : o.lit, y = SERY526, X = BULB526.sx;
  let s = o.board === false ? "" : boardBG526(1000, 640);
  // the wires: + to the first bulb (red), bulb to bulb (short blue links), the last bulb round to − (black)
  const segs = [[[-380, -60], [-380, y], [xs[0] - X, y]], ...xs.slice(0, -1).map((x, i) => [[x + X, y], [xs[i + 1] - X, y]]), [[xs[n - 1] + X, y], [SERR526, y], [SERR526, 230], [-380, 230], [-380, 172]]];
  const col = (i) => i === 0 ? "#E8304A" : i === segs.length - 1 ? "#2B2F3A" : "#2F6FD6";
  s += segs.map((p, i) => wireP526(p, col(i))).join("");
  s += TF(-380, 55, 1, batteryV526()) + xs.map((x, i) => TF(x, y + 22, 1, bulb526(t, { lit, leads: { L: col(i), R: col(i + 1) }, flow: o.flow ? { dir: 1, speed: o.speed || 160, a: o.flow } : 0 }))).join("");
  if (o.flow) s += segs.map((p) => dashes526(t, pl526(p), 12, o.speed || 160, o.flow)).join("");
  if (o.trace) s += redTrace(pl526(serLoop526(n)), o.trace, 10);
  return s; }
// PARALLEL (origin the board's middle, 1000 x 640): the battery standing at the left; a top rail from + and a bottom rail from −; each rung
// comes straight down from the top rail to its bulb's RIGHT screw, goes up through the filament, and leaves by the LEFT screw straight down
// to the bottom rail (a separate path for each bulb; 12 Dec fix: no rung runs under a holder)
const PARX526 = { 1: [60], 2: [-60, 250], 3: [-130, 110, 350] };
const PARY526 = 16;
const parBranch526 = (x) => { const X = BULB526.sx; return [[-380, -60], [-380, -250], [x + X, -250], ...thru526(x, PARY526, 1, 1), [x - X, 230], [-380, 230], [-380, 172]]; };
function parallelBoard526(t, o = {}) { const n = o.n || 2, xs = PARX526[n], lit = o.lit === undefined ? 1 : o.lit, tr = o.trace || [], X = BULB526.sx, sy = PARY526 - 22;
  let s = o.board === false ? "" : boardBG526(1000, 640);
  const xR = xs[n - 1];
  s += wireP526([[-380, -60], [-380, -250], [xR + X, -250]], "#E8304A") + wireP526([[-380, 172], [-380, 230], [xR - X, 230]], "#2B2F3A");
  s += xs.map((x) => wireP526([[x + X, -250], [x + X, sy]], "#E8304A") + wireP526([[x - X, sy], [x - X, 230]], "#2B2F3A")).join("");
  s += TF(-380, 55, 1, batteryV526()) + xs.map((x, i) => TF(x, PARY526, 1, bulb526(t, { lit: Array.isArray(lit) ? lit[i] : lit, leads: { L: "#2B2F3A", R: "#E8304A", from: "top" }, flow: o.flow ? { dir: -1, speed: o.speed || 160, a: o.flow } : 0 }))).join("");
  if (o.flow) s += dashes526(t, pl526([[-380, -60], [-380, -250], [xR + X, -250]]), 12, o.speed || 160, o.flow) + dashes526(t, pl526([[xR - X, 230], [-380, 230], [-380, 172]]), 12, o.speed || 160, o.flow)
    + xs.map((x) => dashes526(t, pl526([[x + X, -250], [x + X, sy]]), 12, o.speed || 160, o.flow) + dashes526(t, pl526([[x - X, sy], [x - X, 230]]), 12, o.speed || 160, o.flow)).join("");
  xs.forEach((x, i) => { if (tr[i]) s += redTrace(pl526(parBranch526(x)), tr[i], 10); });
  return s; }

/* ================================================================ the circuit symbols (EP24's, to the standard) ================================================================ */
const SW526 = 10;
const ln526 = (d, w = SW526, c = INK526) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="square" stroke-linejoin="miter"/>`;
// one battery on a horizontal wire at (x, y): the short thick line (−) at the left, the long thin line (+) at the right
const batSym526 = (x, y, o = {}) => `<path d="M${n2(x - 18)} ${n2(y - 34)} V${n2(y + 34)}" stroke="${o.c || INK526}" stroke-width="20"/><path d="M${n2(x + 18)} ${n2(y - 68)} V${n2(y + 68)}" stroke="${o.c || INK526}" stroke-width="9"/>`
  + (o.pm ? T(x + 48, y - 74, "+", 50, "#C2183A") + T(x - 46, y - 46, "−", 56, "#2F6FD6") : "");
// one battery on a vertical wire at (x, y): the long thin line (+) above, the short thick line (−) below
const batSymV526 = (x, y, o = {}) => `<path d="M${n2(x - 34)} ${n2(y + 18)} H${n2(x + 34)}" stroke="${o.c || INK526}" stroke-width="20"/><path d="M${n2(x - 68)} ${n2(y - 18)} H${n2(x + 68)}" stroke="${o.c || INK526}" stroke-width="9"/>`
  + (o.pm ? T(x + 92, y - 8, "+", 50, "#C2183A") + T(x + 92, y + 54, "−", 56, "#2F6FD6") : "");
// the bulb on a wire at (x, y): a circle with a cross inside; o.lit 0..1 a soft glow and a warm fill (the brightness)
const bulbSym526 = (x, y, o = {}) => { const r = 56, c = .7071 * r, L = clamp(o.lit || 0);
  return (L > .02 ? glow526(x, y, 70 + 110 * L, Math.min(1, L * 1.05)) : "") + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${L > .02 ? mixC526("#FFF8DC", "#FFE97A", L) : (o.fill || "#FFFDF6")}" stroke="${o.c || INK526}" stroke-width="${SW526}"/>`
  + `<path d="M${n2(x - c)} ${n2(y - c)} L${n2(x + c)} ${n2(y + c)} M${n2(x + c)} ${n2(y - c)} L${n2(x - c)} ${n2(y + c)}" stroke="${o.c || INK526}" stroke-width="${SW526}"/>`; };

/* ================================================================ the circuit diagrams ================================================================ */
// SERIES: origin its middle, the loop 840 x 500: the battery on the bottom side (+ at the right), the n bulbs in a row on the top side
const SDX526 = { 1: [0], 2: [-170, 170], 3: [-260, 0, 260] }, SDW526 = 420, SDH526 = 250;
const serDiagLoop526 = () => [[18, SDH526], [SDW526, SDH526], [SDW526, -SDH526], [-SDW526, -SDH526], [-SDW526, SDH526], [-18, SDH526]];
function seriesDiag526(t, o = {}) { const n = o.n || 2, xs = SDX526[n], W = SDW526, H = SDH526, c = o.c || INK526, lit = o.lit === undefined ? SERLIT526[n] : o.lit;
  let d = `M18 ${H} H${W} V${-H} H${xs[n - 1] + 56}`; for (let i = n - 1; i > 0; i--) d += ` M${xs[i] - 56} ${-H} H${xs[i - 1] + 56}`; d += ` M${xs[0] - 56} ${-H} H${-W} V${H} H-18`;
  let s = ln526(d, SW526, c);
  if (o.flow) s += dashes526(t, pl526(serDiagLoop526()), 12, o.speed || 160, o.flow);
  if (o.trace) s += redTrace(pl526(serDiagLoop526()), o.trace, 9);
  s += batSym526(0, H, { c, pm: o.pm }) + xs.map((x) => bulbSym526(x, -H, { c, lit })).join("");
  return s; }
// PARALLEL (a ladder): origin its middle, 900 x 500: the battery on the left side (+ at the top), a top rail and a bottom rail, n rungs at
// LADX526[n], each through its own bulb symbol at the rung's middle. LAD526(n, i) = the branch path of rung i (out of +, along the top
// rail, down through bulb i, back along the bottom rail to −)
const LADX526 = { 1: [100], 2: [-60, 300], 3: [-140, 120, 380] }, LW526 = 450, LH526 = 250;
const LAD526 = (n, i) => { const x = LADX526[n][i]; return [[-LW526, -18], [-LW526, -LH526], [x, -LH526], [x, LH526], [-LW526, LH526], [-LW526, 18]]; };
function ladderDiag526(t, o = {}) { const n = o.n || 3, xs = LADX526[n], W = LW526, H = LH526, c = o.c || INK526, lit = o.lit === undefined ? 1 : o.lit, hl = o.hl || [], fl = o.flow || 0;
  const xR = xs[n - 1];
  let s = ln526(`M${-W} -18 V${-H} H${xR} M${-W} 18 V${H} H${xR}` + xs.map((x) => ` M${x} ${-H} V-56 M${x} 56 V${H}`).join(""), SW526, c);
  xs.forEach((x, i) => { if (hl[i] > .02) s += `<path d="${pl526(LAD526(n, i))}" stroke="#FFD34D" stroke-width="30" fill="none" stroke-linejoin="round" opacity="${n2(.55 * Math.min(1, hl[i]))}"/>`; });
  if (fl) xs.forEach((x, i) => { const a = Array.isArray(fl) ? fl[i] : fl; if (a > .02) s += dashes526(t, pl526(LAD526(n, i)), 12, o.speed || 160, a); });
  if (o.trace) xs.forEach((x, i) => { const u = Array.isArray(o.trace) ? o.trace[i] : o.trace; if (u > 0) s += redTrace(pl526(LAD526(n, i)), u, 9); });
  s += batSymV526(-W, 0, { c, pm: o.pm }) + xs.map((x, i) => bulbSym526(x, 0, { c, lit: Array.isArray(lit) ? lit[i] : lit })).join("");
  return s; }

/* ================================================================ the brightness graphs ================================================================ */
// origin the plot's middle; the axes box 640 x 440 (x from -320 to 320, y from 220 up to -220); y = brightness score 0..10, x = 1, 2, 3 bulbs.
// o.kind "series" (9, 4, 2: falling) or "parallel" (9, 9, 9: flat); o.n points shown (0..3), o.line 0..1, o.trace 0..1, o.col the line colour
const GR526 = { w: 640, h: 440, xs: [-200, 0, 200] };
const grPt526 = (i, v) => [GR526.xs[i], 220 - v * 44];
function graph526(t, o = {}) { const V = o.kind === "parallel" ? [9, 9, 9] : [9, 4, 2], n = o.n === undefined ? 3 : o.n, col = o.col || "#2F6FD6", f = "Fredoka";
  let s = `<g filter="url(#drop)"><rect x="-430" y="-310" width="830" height="660" rx="28" fill="#FFFDF6"/></g>`;
  s += [0, 2, 4, 6, 8, 10].map((v) => `<path d="M-320 ${220 - v * 44} H320" stroke="#E2E8F0" stroke-width="3"/>` + T(-344, 220 - v * 44 + 12, String(v), 32, INK526, { a: "end", w: 600 })).join("");
  s += `<path d="M-320 -250 V220 H340" stroke="${INK526}" stroke-width="8" fill="none" stroke-linejoin="miter"/>`;
  s += GR526.xs.map((x, i) => `<path d="M${x} 220 V234" stroke="${INK526}" stroke-width="6"/>` + T(x, 274, String(i + 1), 36, INK526)).join("");
  s += `<text transform="translate(-392 -15) rotate(-90)" font-family="${f}" font-weight="700" font-size="32" fill="${INK526}" text-anchor="middle">Brightness score</text>`
    + T(10, 326, o.kind === "parallel" ? "Number of bulbs in parallel" : "Number of bulbs in series", 34, INK526);
  const pts = V.slice(0, n).map((v, i) => grPt526(i, v));
  if (n > 1 && (o.line === undefined || o.line > 0)) { const u = o.line === undefined ? 1 : clamp(o.line), all = pl526(pts), cid = id526("gl");
    s += `<path d="${all}" stroke="${col}" stroke-width="10" fill="none" stroke-linejoin="round" stroke-linecap="round"${u < 1 ? ` pathLength="1" stroke-dasharray="${n2(u)} 2"` : ""}/>`; }
  if (o.trace) s += redTrace(pl526(pts), o.trace, 9);
  s += pts.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="17" fill="${col}" stroke="#fff" stroke-width="5"/>` + T(x + (o.kind === "parallel" ? 0 : 34), y - 30, String(V[i]), 38, col)).join("");
  return s; }

/* ================================================================ Pip's model house ================================================================ */
// origin the house's foot (the middle of its base); 700 wide, about 840 tall. Three floors: the BEDROOM (top), the LIVING ROOM (middle), the
// KITCHEN (ground floor); the battery in the attic. Wired as a LADDER: a red wire from + down the right wall, a dark wire from − down the
// left wall, and each lamp on its OWN rung across its ceiling (its own path from the one battery); a small lamp hangs from each ceiling.
const HL526 = { bat: [0, -610], ceil: [-560, -380, -190], rail: 290 };
// 12 Dec fix: each rung ends at its lamp's two screws (HLS526 from the middle, HLY526 below the ceiling line); the way goes through the filament
const HLK526 = .56, HLS526 = 96 * .56, HLY526 = 2 + 22 * .56;
const houseBranch526 = (i) => { const y = HL526.ceil[i] + HLY526, R = HL526.rail, [bx, by] = HL526.bat; return [[bx + 92, by], [R, by], [R, y], ...thru526(0, HL526.ceil[i] + 2, HLK526, 1, 1), [-R, y], [-R, by], [bx - 92, by]]; };
// a small battery lamp hanging from a ceiling at (0, 0): the holder at the top, the bulb under it (k the scale), lit 0..1
const lampHang526 = (t, lit, k = HLK526) => `<g transform="scale(${k}) rotate(180)">${bulb526(t, { lit })}</g>`;
function house526(t, o = {}) { const L = o.lamps || [1, 1, null], wv = clamp(o.wires || 0), tr = o.trace || [], C = HL526.ceil, R = HL526.rail, [bx, by] = HL526.bat;
  const has = (i) => !(L[i] === null || L[i] === undefined);
  let s = `<ellipse cx="0" cy="8" rx="400" ry="20" fill="${INK526}" opacity=".2"/>`;
  // the box: cardboard walls, a peaked roof (the attic), the floors
  s += `<path d="M-340 0 V-560 L0 -800 L340 -560 V0Z" fill="url(#e526Card)" stroke="${INK526}" stroke-width="8" stroke-linejoin="round"/>`
    + `<path d="M-385 -548 L0 -818 L385 -548" fill="none" stroke="#A35A2E" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>`;
  const roomC = ["#FFF0D8", "#E8F4FF", "#EAF8EA"], lit = (i) => has(i) && L[i] > .05;
  [[-560, 180], [-380, 190], [-190, 190]].forEach(([y, h], i) => { s += `<rect x="-320" y="${y}" width="640" height="${h}" fill="${lit(i) ? roomC[i] : mixC526(roomC[i], "#3E3A58", .6)}" stroke="#8A6A40" stroke-width="6"/>`; });
  // the furniture: a bed (top), a sofa and a window (middle), a stove and a fridge (the kitchen, ground floor)
  s += `<rect x="-300" y="-430" width="200" height="50" rx="12" fill="#7A9CE0" stroke="${INK526}" stroke-width="5"/><rect x="-300" y="-456" width="60" height="36" rx="10" fill="#fff" stroke="${INK526}" stroke-width="4"/><rect x="150" y="-470" width="120" height="90" rx="8" fill="#E9B872" stroke="${INK526}" stroke-width="5"/>`
    + `<rect x="100" y="-250" width="200" height="60" rx="16" fill="#E86A5A" stroke="${INK526}" stroke-width="5"/><rect x="100" y="-274" width="200" height="32" rx="12" fill="#C9483A" stroke="${INK526}" stroke-width="5"/><rect x="-290" y="-330" width="110" height="90" rx="6" fill="#BFE6FF" stroke="${INK526}" stroke-width="5"/><path d="M-235 -330 V-240 M-290 -285 H-180" stroke="${INK526}" stroke-width="4"/>`
    + `<rect x="-300" y="-84" width="150" height="84" rx="6" fill="#F4F4F4" stroke="${INK526}" stroke-width="5"/><circle cx="-262" cy="-68" r="11" fill="#555"/><circle cx="-188" cy="-68" r="11" fill="#555"/><rect x="180" y="-150" width="110" height="150" rx="8" fill="#DDE6EE" stroke="${INK526}" stroke-width="5"/><path d="M180 -95 H290 M194 -130 V-110 M194 -80 V-50" stroke="${INK526}" stroke-width="4"/>`;
  s += T(-180, -496, "BEDROOM", 26, "#8A6A40", { ls: 2 }) + T(160, -312, "LIVING ROOM", 26, "#8A6A40", { ls: 2 }) + T(-190, -112, "KITCHEN", 28, lit(2) ? "#8A6A40" : "#E8E0F0", { ls: 2 });   // 12 Dec: the labels sit clear of the wires
  // the battery in the attic
  s += TF(bx, by, .8, battery526());
  // the wires: the two rails (from + and −) and each lamp's rung (thin, inside the house); the wiring overlay (o.wires): each branch bright
  const BC = ["#E8304A", "#2F6FD6", "#1F9A4C"], n = L.filter((l, i) => has(i)).length, yLast = Math.max(...[0, 1, 2].filter(has).map((i) => C[i] + HLY526));
  if (n) s += `<path d="M${bx + 92} ${by} H${R} V${yLast}" stroke="#C2183A" stroke-width="7" fill="none" stroke-linejoin="round"/><path d="M${bx - 92} ${by} H${-R} V${yLast}" stroke="#2B2F3A" stroke-width="7" fill="none" stroke-linejoin="round"/>`
    + (wv > .02 ? OP(wv, `<path d="M${bx + 92} ${by} H${R} V${yLast} M${bx - 92} ${by} H${-R} V${yLast}" stroke="#FFC21A" stroke-width="14" fill="none" stroke-linejoin="round" opacity=".8"/>`) : "");
  L.forEach((l, i) => { if (!has(i)) return; const y = C[i] + HLY526, S = HLS526;
    s += `<path d="M${R} ${y} H${n2(S)} M${n2(-S)} ${y} H${-R}" stroke="#4A3A5A" stroke-width="7" fill="none"/>`;
    if (wv > .02) s += OP(wv, `<path d="M${R} ${y} H${n2(S + 10)} M${n2(-S - 10)} ${y} H${-R}" stroke="${BC[i]}" stroke-width="18" fill="none" stroke-linecap="round" opacity=".8"/>`);
  });
  // the lamps (a lamp not in the house is not drawn; o.empty: the kitchen's empty hook); then the red traces on top, through each filament
  L.forEach((l, i) => { if (!has(i)) return; s += TF(0, C[i] + 2, 1, lampHang526(t, l)); });
  L.forEach((l, i) => { if (has(i) && tr[i]) s += redTrace(pl526(houseBranch526(i)), tr[i], 8); });
  if (!has(2) && o.hook !== false) s += `<path d="M-20 ${C[2] + 8} h40" stroke="${INK526}" stroke-width="6" stroke-linecap="round"/>`;
  return s; }
// the third little lamp on its own, origin the holder's foot (standing on a desk), with two short loose leads; o.lit
const lampLoose526 = (t, o = {}) => `<path d="M-40 -9 q-40 12 -72 -4 M40 -9 q40 12 72 -4" stroke="${INK526}" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-40 -9 q-40 12 -72 -4" stroke="#C2183A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M40 -9 q40 12 72 -4" stroke="#4A4660" stroke-width="5" fill="none" stroke-linecap="round"/>`
  + TF(0, 0, .42, bulb526(t, { lit: o.lit || 0 }));

/* ================================================================ the card pictures ================================================================ */
// 1 DIMMER (three dim lamps, a down arrow), 2 JUST AS BRIGHT (three bright lamps, an = sign), 3 THEY GO OUT (three dark lamps); 0 the ring's
// (the model house with a "?" where the third lamp goes)
function cardPic526(t, n) { const bgc = ["#FFF4E6", "#EDEAF6", "#FFF8DA", "#E6EAF2"][n]; let s = `<rect x="-300" y="-300" width="600" height="600" fill="${bgc}"/>`;
  const three = (lit) => [-180, 0, 180].map((x) => TF(x, 120, .95, bulb526(t, { lit }))).join("");
  if (n === 0) s += TF(0, 270, .62, house526(t, { lamps: [1, 1, null] })) + TF(0, 190, .62, `<circle r="64" fill="${P.sun}" stroke="${INK526}" stroke-width="8"/>` + T(0, 28, "?", 86, INK526));
  if (n === 1) s += three(.3) + `<path d="M0 -250 V-150 M-38 -188 L0 -150 L38 -188" stroke="#C2410C" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (n === 2) s += three(1) + `<path d="M-46 -222 H46 M-46 -186 H46" stroke="#1F5FA8" stroke-width="16" stroke-linecap="round"/>`;
  if (n === 3) s += three(0) + `<path d="M-40 -240 L40 -160 M40 -240 L-40 -160" stroke="#7A3FB8" stroke-width="16" stroke-linecap="round"/>`;
  return s; }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("In series, the first bulb uses up the current, so the next one is dimmer."): "the first bulb uses
// up the current," and "so the next one is dimmer." struck through in red, the green rewrite under it ("In series, identical bulbs are equally
// dim."); lines 1 and 3 correct (line 3 written at build time from the ZOOM IN!)
const NTS526 = 46, NX526 = -650;
const NOTES526 = [["In parallel, each bulb has", "its own path."], ["In series, the first bulb uses up the current,", "so the next one is dimmer."], ["In series, the bulbs are joined", "one after another."]];
// a little series doodle (two bulb symbols in one loop); lit [a, b] the two bulbs' glow
const doodleSer526 = (lit) => ln526("M-240 -70 H-176 M-64 -70 H64 M176 -70 H240 V70 H18 M-18 70 H-240 V-70", 14) + batSym526(0, 70) + bulbSym526(-120, -70, { lit: lit[0] }) + bulbSym526(120, -70, { lit: lit[1] });
const doodleLad526 = () => ln526("M-240 -18 V-90 H200 M-240 18 V90 H200 M-60 -90 V-50 M-60 50 V90 M70 -90 V-50 M70 50 V90 M200 -90 V-50 M200 50 V90", 12) + batSymV526(-240, 0) + [-60, 70, 200].map((x) => TF(x, 0, .8, bulbSym526(0, 0, { lit: 1 }))).join("");
function easelM526(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK526, z = NTS526) => `<text x="${n2(x)}" y="${y}" font-family="${FAM526}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#C2410C"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826, y2 = y1 + 164, y3 = y2 + 164 + g;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX526, y1 + 62, NOTES526[0][0]) + row(NX526, y1 + 120, NOTES526[0][1]);
  // line 2: "In series, " then the struck part "the first bulb uses up the current," / "so the next one is dimmer."
  const p0 = "In series, ", xa = NX526 + tw(p0, NTS526, 700, FAM526), xe = NX526 + tw(NOTES526[1][0], NTS526, 700, FAM526), xe2 = NX526 + tw(NOTES526[1][1], NTS526, 700, FAM526), grey = st > .5 ? "#8E86A8" : INK526;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX526, y2 + 60, p0) + row(xa, y2 + 60, NOTES526[1][0].slice(p0.length), grey) + row(NX526, y2 + 118, NOTES526[1][1], grey);
  if (st > .02) { const L1 = xe - xa + 16, L2 = xe2 - NX526 + 16, tot = L1 + L2, a = clamp(st * tot / L1), b = clamp((st * tot - L1) / L2);
    s += `<path d="M${n2(xa - 8)} ${y2 + 44} H${n2(xa - 8 + L1 * a)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + (b > 0 ? `<path d="M${NX526 - 8} ${y2 + 102} H${n2(NX526 - 8 + L2 * b)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "In series, identical bulbs", f2 = "are equally dim.", fz = 42, w = tw(f1, fz, 700, FAM526), cid = id526("mfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX526 - 40}" y="${y2 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX526 - 40}" y="${y2 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX526 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX526 + 40}" y="${y2 + 184}" font-family="${FAM526}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX526 + 40}" y="${y2 + 242}" font-family="${FAM526}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX526, y3 + 60, NOTES526[2][0]) + row(NX526, y3 + 120, NOTES526[2][1]);
  // the doodles (right column): 1 a ladder, three bright bulbs; 2 two bulbs in series, the first bright and the second dim, redrawn EQUALLY
  // dim after the fix; 3 two bulbs in series, one after another
  const bx = 590, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 76}) scale(.42)">${doodleLad526()}</g>`;
  s += `<g transform="translate(${bx} ${y2 + 70 + g / 2}) scale(.42)">${doodleSer526([lerp(1, .5, sw), .5 * sw + (1 - sw) * .08])}</g>`;
  s += `<g transform="translate(${bx} ${y3 + 76}) scale(.42)">${doodleSer526([0, 0])}</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK526}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><path d="M-470 0 h-40 M470 0 h40" stroke="#6E4426" stroke-width="16" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="5"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE3C9"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#C2410C", { a: "start", ls: 5 }) + s; }

/* ================================================================ SAFE HANDS ================================================================ */
const warn526 = (k = 1) => `<g transform="scale(${k})"><path d="M0 -62 L66 52 H-66Z" fill="${P.sun}" stroke="${INK526}" stroke-width="9" stroke-linejoin="round"/><path d="M0 -24 V16" stroke="${INK526}" stroke-width="12" stroke-linecap="round"/><circle cx="0" cy="34" r="7" fill="${INK526}"/></g>`;
const socket526 = () => `<g filter="url(#dropS)"><rect x="-120" y="-120" width="240" height="240" rx="22" fill="#FFFFFF" stroke="${INK526}" stroke-width="7"/></g><rect x="-100" y="-100" width="200" height="200" rx="14" fill="#F2F4F8"/>`
  + `<rect x="-12" y="-74" width="24" height="44" rx="4" fill="${INK526}"/><rect x="-62" y="10" width="44" height="22" rx="4" fill="${INK526}"/><rect x="18" y="10" width="44" height="22" rx="4" fill="${INK526}"/>`
  + `<rect x="54" y="-86" width="34" height="50" rx="6" fill="#E6E9EF" stroke="${INK526}" stroke-width="4"/><path d="M58 -64 H84" stroke="#C2183A" stroke-width="5"/>`;
// the badge: origin its middle (1500 x 760): a yellow ⚠ SAFE HANDS header; left: a battery ladder circuit (two bulbs in parallel), a big
// green tick, BATTERIES ONLY; right: a wall socket, a big red cross, NEVER TOUCH. o.a / o.b: how far each panel has come in (0..1)
function safe526(t, o = {}) { const a = clamp(o.a === undefined ? 1 : o.a), b = clamp(o.b === undefined ? 1 : o.b);
  let s = `<g filter="url(#drop)"><rect x="-750" y="-380" width="1500" height="760" rx="44" fill="#FFF8EA" stroke="${INK526}" stroke-width="10"/></g>`
    + `<rect x="-750" y="-380" width="1500" height="150" rx="44" fill="${P.sun}" stroke="${INK526}" stroke-width="10"/><rect x="-745" y="-290" width="1490" height="56" fill="${P.sun}"/>`
    + TF(-330, -305, .9, warn526()) + T(60, -276, "SAFE HANDS", 92, INK526, { ls: 6 }) + TF(440, -305, .9, warn526());
  s += OP(a, TF(-370, 70, .5, parallelBoard526(t, { n: 2 })) + TF(-370, 300, 1, tpill(0, 0, "BATTERIES ONLY", 40, "#fff", "#1F8A4C", { w: 700 }))
    + TF(-120, -110, 1, `<circle r="62" fill="#1F8A4C" stroke="#fff" stroke-width="8"/><path d="M-30 2 L-8 26 L32 -24" stroke="#fff" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`));
  s += OP(b, TF(370, 60, 1.05, socket526()) + TF(370, 60, 1, `<path d="M-150 -150 L150 150 M150 -150 L-150 150" stroke="${TRACE_RED}" stroke-width="26" stroke-linecap="round" opacity=".92"/>`)
    + TF(370, 300, 1, tpill(0, 0, "NEVER TOUCH", 40, "#fff", "#C2183A", { w: 700 })));
  return s; }
// a watering can (origin its foot's middle; about 300 x 220), the spout to the right
const wateringCan526 = () => `<ellipse cx="0" cy="4" rx="140" ry="14" fill="${INK526}" opacity=".2"/><path d="M90 -120 L250 -230 L262 -214 L104 -96Z" fill="#3FA0D8" stroke="${INK526}" stroke-width="7" stroke-linejoin="round"/><ellipse cx="262" cy="-226" rx="22" ry="30" transform="rotate(-35 262 -226)" fill="#2E86BE" stroke="${INK526}" stroke-width="6"/>`
  + `<path d="M-110 0 V-170 Q-110 -190 -90 -190 H90 Q110 -190 110 -170 V0Z" fill="#4DB3EA" stroke="${INK526}" stroke-width="8" stroke-linejoin="round"/><path d="M-70 -190 Q0 -290 70 -190" fill="none" stroke="${INK526}" stroke-width="16" stroke-linecap="round"/><path d="M-70 -190 Q0 -290 70 -190" fill="none" stroke="#2E86BE" stroke-width="8" stroke-linecap="round"/>`
  + `<path d="M-92 -150 H92" stroke="#fff" stroke-width="8" opacity=".5" stroke-linecap="round"/><path d="M-30 -110 q12 -26 24 0 a12 12 0 0 1 -24 0z" fill="#BFE6FF" stroke="${INK526}" stroke-width="4"/>`;
