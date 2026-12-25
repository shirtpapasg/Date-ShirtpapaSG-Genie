// ep02art.js: P4 EP2 Explained "Plant System: Where Does a Plant Get Its Food?" (30 Nov 2026): the code art of the episode (no new paintings).
// Loaded after ep22art.js (it replaces EP1's ep01art.js in this folder). Every prop and place is code art; the buddies are the teacher's
// plain paintings (noitems.js). THE PLANT HAS NO FACE and is not Chilli.
//   BG.cor02        an HDB corridor by day, in one-point perspective (world -192..2112 x -108..1188): the unit wall at the left (a door with
//                   its metal gate, a window grille, a second door far off), the open side at the right (the parapet with a rail on top, the
//                   sky and the blocks beyond), the floor tiles; the SUN falls on the floor by the parapet (sunPatch02 marks it), the wall
//                   side is in shade
//   potPlant02      Basil's sweet basil plant in its terracotta pot (origin = the pot's base on the floor): a soft green stem, oval leaves in
//                   pairs, no flowers, no face; o.biscuit (a biscuit pressed into the soil), o.wet (the soil darkened by watering)
//   plantX02        the same plant on a plain backdrop, the pot and the soil CUT AWAY (origin = the soil surface): white healthy roots spread
//                   in a cross-section of soil, the pot's outline dashed; o.lit {leaves, stem, roots}; o.see (the see-through stem: blue
//                   water drops going UP from the roots to the leaves, golden food specks going FROM the leaves to every part: down to the
//                   roots and up to the new shoot); PL02 holds its parts (for the traces and the labels)
//   biscuit02, packet02, bin02, plate02    the biscuit (golden, docking holes), its open packet, a small pedal bin, a plate
//   heldBiscuit02 (o.soil: the soil one) / heldCan02 / heldBite02    props in Basil's plain paintings (lib.js buddy0 o.held; they move with him)
//   leafUnder02     one leaf's underside in a close circle: tiny openings (small dots), soft puffs of gas drifting in and out (no gas names)
//   rootTip02       a white root tip in a close circle: water drops and tiny mineral-salt specks moving INTO it (no root hairs)
//   rideSoil02, rideRoot02, rideStem02, rideLeaf02   the ride's sets (soil grains like boulders; the root taking in the drop; inside the
//                   green stem, rushing UP; inside the leaf, light streaming in, golden food specks)
//   dropAround02    the water drop round the riders (a clear film behind them, a thin rim and a highlight kept off their faces)
//   cardPic02       the three card pictures (1 IT MAKES ITS OWN: a sunlit leaf · 2 FROM THE SOIL: a heap of soil · 3 THE WATER WE GIVE
//                   IT: a watering can)
//   easelE02        Momo's MY NOTES easel (o.lit, o.strike (red through "only holds the plant upright."), o.fix (the green rewrite); the line-2
//                   doodle cross-fades from a stem standing straight to the same stem with water going up and food going to all parts)
// THE SCIENCE IN THE PICTURES (the script's science checks): water and mineral salts go UP from the roots (never food); food is made in the
// leaves, using light, and goes from the leaves to every part (down and up); gases are soft puffs, never named; healthy white roots; no
// veins drawn (3B); the biscuit is never shown being eaten by the plant (it sits in the soil, then goes in the bin).
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e02Pot", [[0, "#E07A4A"], [1, "#B5532A"]], 1, 0) + lg("e02PotR", [[0, "#EE9466"], [1, "#C4643A"]])
  + lg("e02Soil", [[0, "#6B4A2E"], [1, "#4A3220"]]) + lg("e02Leaf", [[0, "#7FD15A"], [1, "#3E9A35"]]) + lg("e02LeafU", [[0, "#B8E79A"], [1, "#8CCB6E"]])
  + lg("e02Bis", [[0, "#F6C86A"], [1, "#D9963A"]]) + lg("e02Sky", [[0, "#7CC6F2"], [1, "#D8F0FF"]]) + lg("e02Wall", [[0, "#F1E6D2"], [1, "#E2D3B8"]])
  + lg("e02Floor", [[0, "#D9CDB6"], [1, "#C2B497"]]) + lg("e02Stem", [[0, "#8BD86A"], [1, "#4FA83E"]], 1, 0) + lg("e02Bin", [[0, "#9AA6B2"], [1, "#6E7A86"]], 1, 0)
  + `<radialGradient id="e02Sun" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#FFF6C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFE48A" stop-opacity="0"/></radialGradient>`
  + `<radialGradient id="e02Drop" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#E8F8FF" stop-opacity=".55"/><stop offset="1" stop-color="#5CB8F0" stop-opacity=".38"/></radialGradient>`)(window.XDEFSE4C);
const INK2 = "#2B2147";

/* ================================================================ THE HDB CORRIDOR (one-point perspective) ================================================================ */
// the far end of the corridor: x 1250..1390, y 330..500. Left wall: top from (-192, -260) to (1250, 330), floor line from (-192, 1290) to
// (1250, 500). Right: the floor's edge at the parapet from (1390, 500) to (2300, 1290); the parapet's top from (1390, 452) to (2300, 830);
// the ceiling's edge from (1390, 330) to (2300, -300).
const COR = { vx0: 1250, vx1: 1390, vy0: 330, vy1: 500 };
const corTop = (x) => -260 + 590 * (x + 192) / 1442, corBot = (x) => 1290 - 790 * (x + 192) / 1442;
const parBase = (x) => 500 + 790 * (x - 1390) / 910, parTop = (x) => 452 + 378 * (x - 1390) / 910, ceilR = (x) => 330 - 630 * (x - 1390) / 910;
// a quad on the left wall between x0 and x1, from height fraction f0 to f1 above the floor (0 = floor, 1 = ceiling)
const wallQ = (x0, x1, f0, f1) => { const p = (x, f) => [x, lerp(corBot(x), corTop(x), f)]; const a = p(x0, f0), b = p(x1, f0), c = p(x1, f1), d = p(x0, f1);
  return `M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])} L${n2(c[0])} ${n2(c[1])} L${n2(d[0])} ${n2(d[1])}Z`; };
const wallP = (x, f) => [x, lerp(corBot(x), corTop(x), f)];
function hdbFar02(x, y, w, h, c1, c2) { let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c1}"/><rect x="${x}" y="${y}" width="${w}" height="14" fill="${c2}"/>`;
  for (let r = 0; r < Math.floor((h - 30) / 46); r++) for (let c = 0; c < Math.floor((w - 20) / 40); c++) s += `<rect x="${x + 14 + c * 40}" y="${y + 30 + r * 46}" width="22" height="24" fill="#8FB5CF" opacity=".8"/>`;
  return s; }
BG.cor02 = () => { let s = `<rect x="-200" y="-120" width="2320" height="1320" fill="url(#e02Sky)"/>`;
  // the sky and the far blocks seen past the parapet (right) and at the far end
  s += `<ellipse cx="1760" cy="120" rx="160" ry="40" fill="#fff" opacity=".8"/><ellipse cx="1660" cy="140" rx="110" ry="32" fill="#fff" opacity=".8"/><ellipse cx="1300" cy="250" rx="80" ry="20" fill="#fff" opacity=".7"/>`;
  s += hdbFar02(1460, 230, 260, 500, "#F2E2C4", "#D9C49E") + hdbFar02(1760, 150, 300, 600, "#E8D9EE", "#CBB8D6") + hdbFar02(2010, 280, 220, 500, "#DDEBD5", "#BFD6B2") + hdbFar02(1262, 360, 120, 200, "#F2E2C4", "#D9C49E");
  s += [[1540, 560, 110], [1680, 590, 140], [1880, 600, 160], [2060, 620, 150]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5FAE4E"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .6}" fill="#79C460"/>`).join("");
  // the floor (tiles converging on the far end)
  s += `<path d="M-200 1300 L-192 1290 L1250 500 L1390 500 L2320 1310 L2320 1320 L-200 1320Z" fill="url(#e02Floor)"/>`;
  for (let i = 0; i <= 14; i++) { const xb = -600 + i * 230; s += `<path d="M${n2(1320 + (xb - 1320) * .0)} 500 L${xb} 1300" stroke="#B3A486" stroke-width="3" opacity=".55"/>`; }
  for (const f of [.04, .1, .18, .29, .44, .64, .9]) { const y = lerp(500, 1300, f), xl = 1250 - (1250 + 192) * (y - 500) / 790, xr = 1390 + 910 * (y - 500) / 790; s += `<path d="M${n2(xl)} ${n2(y)} L${n2(xr)} ${n2(y)}" stroke="#B3A486" stroke-width="3" opacity=".55"/>`; }
  // the SUN on the floor by the parapet (the open side): a warm bright wedge with the rail posts' shadow stripes
  s += `<path d="${SUNP02}" fill="#FFF1B8" opacity=".75"/>`;
  for (let i = 0; i < 9; i++) { const u = .1 + i * .1, xa = lerp(1420, 2200, u), ya = parBase(xa); s += `<path d="M${n2(xa)} ${n2(ya)} l${n2(-140 - 120 * u)} ${n2(40 + 60 * u)}" stroke="#E6D59A" stroke-width="${n2(6 + 10 * u)}" opacity=".6"/>`; }
  // the parapet (a low wall) and its rail
  s += `<path d="M1390 500 L1390 452 L2320 838 L2320 1310Z" fill="#E9DDC6"/><path d="M1390 452 L2320 838" stroke="#CDBE9F" stroke-width="10"/><path d="M1390 452 L2320 838 L2320 856 L1390 462Z" fill="#D8C9AB"/>`;
  for (let i = 0; i < 14; i++) { const x = 1400 + i * 70 + i * i * 3, yt = parTop(x); s += `<path d="M${n2(x)} ${n2(yt)} L${n2(x)} ${n2(yt - 26 - 46 * (x - 1390) / 910)}" stroke="#7E8B96" stroke-width="${n2(4 + 6 * (x - 1390) / 910)}"/>`; }
  s += `<path d="M1390 430 L2320 768" stroke="#7E8B96" stroke-width="10" stroke-linecap="round"/>`;
  // the ceiling slab over the corridor (left and right)
  s += `<path d="M-200 -120 L1250 -120 L1250 330 L-192 -260Z" fill="#EDE6D9"/><path d="M1250 -120 L2320 -120 L2320 -300 L1390 330 L1250 330Z" fill="#E4DCCD"/><path d="M1390 330 L2320 -300 L2320 -250 L1390 345Z" fill="#CFC5B2"/>`;
  s += `<path d="M300 -10 L760 120 L760 136 L300 8Z" fill="#FFFDF2" opacity=".9"/>`;   // a ceiling light
  // the unit wall (left) with its doors and window
  s += `<path d="M-200 -270 L1250 330 L1250 500 L-200 1300Z" fill="url(#e02Wall)"/><path d="M-192 1290 L1250 500" stroke="#BDAE8F" stroke-width="10"/>`;
  s += `<path d="${wallQ(70, 430, 0, .72)}" fill="#8C4A2E"/><path d="${wallQ(100, 400, .03, .69)}" fill="#A35C38"/>`;   // door 1 (wood)
  { let g = ""; for (let i = 0; i <= 8; i++) { const x = lerp(70, 430, i / 8); const a = wallP(x, 0), b = wallP(x, .72); g += `M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])} `; }
    for (const f of [.02, .24, .48, .7]) { const a = wallP(70, f), b = wallP(430, f); g += `M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])} `; }
    s += `<path d="${g}" stroke="#4E5660" stroke-width="7" fill="none"/>`; }   // its metal gate (bars)
  s += `<path d="${wallQ(560, 880, .36, .66)}" fill="#7FA9C4"/>`;
  { let g = ""; for (let i = 0; i <= 6; i++) { const x = lerp(560, 880, i / 6), a = wallP(x, .36), b = wallP(x, .66); g += `M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])} `; }
    for (const f of [.36, .51, .66]) { const a = wallP(560, f), b = wallP(880, f); g += `M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])} `; } s += `<path d="${g}" stroke="#5C6670" stroke-width="5" fill="none"/>`; }   // the window grille
  s += `<path d="${wallQ(990, 1130, 0, .72)}" fill="#8C4A2E"/><path d="${wallQ(1000, 1120, .03, .69)}" fill="#A35C38" opacity=".9"/>`;   // door 2 (far)
  s += `<path d="${wallQ(450, 520, .5, .56)}" fill="#3E6FB0"/>`;   // the unit's number plate (no words: too far to read)
  // a doormat in front of door 1
  s += `<path d="M120 1180 L520 1060 L600 1100 L220 1240Z" fill="#7A9A6A" opacity=".85"/>`;
  return s; };
// the sun wedge on the floor (world units: drawn in the set; the payoff's pot stands in it)
const SUNP02 = "M1390 520 L2320 1320 L1520 1320 L1330 540Z";
// where the pot stands: in the shade by door 1 (the cold open), in the sun by the parapet (the payoff); world units (= the wide's screen)
const POT_SHADE = [600, 1000], POT_SUN = [1560, 1010];

/* ================================================================ THE PLANT ================================================================ */
// plant units: origin = the soil surface at the stem's foot; up is negative y. The stem rises 430; leaf pairs at four nodes and a small top pair.
const PLH = 430;
const stemPt02 = (u, t = 0) => [10 * Math.sin(u * 2.4) - 4 * u + 3 * Math.sin(t * 1.3) * u * u, -PLH * u];
const NODES02 = [[.27, 128, 62], [.49, 118, 58], [.7, 100, 50], [.87, 80, 42], [1, 46, 24]];   // [u, leaf length, angle from upright (deg)]
// a basil leaf (ovate, a soft point, a little cupped) along +x from its base
const leafD02 = (L) => { const W = L * .46; return `M0 0 C${n2(L * .18)} ${n2(-W * 1.05)} ${n2(L * .72)} ${n2(-W * 1.0)} ${n2(L)} 0 C${n2(L * .74)} ${n2(W * .88)} ${n2(L * .2)} ${n2(W * .95)} 0 0Z`; };
// every leaf: { x, y (its base on the stem), a (its angle in degrees, 0 = +x), L }
function leaves02(t = 0, sway = 1) { const out = []; NODES02.forEach(([u, L, ang], i) => { const [x, y] = stemPt02(u, t), w = sway * 3 * Math.sin(t * 1.6 + i * 1.3);
  out.push({ x, y, a: -90 - ang + w, L, i, s: -1 }, { x, y, a: -90 + ang - w, L, i, s: 1 }); }); return out; }
const stemD02 = (t = 0, u1 = 1) => { let d = ""; for (let i = 0; i <= 24; i++) { const [x, y] = stemPt02(u1 * i / 24, t); d += (i ? " L" : "M") + n2(x) + " " + n2(y); } return d; };
function leafOne02(lf, o = {}) { const d = leafD02(lf.L), lit = o.lit || 0;
  return `<g transform="translate(${n2(lf.x)} ${n2(lf.y)}) rotate(${n2(lf.a)})">` + (lit > .02 ? `<path d="${d}" fill="${P.sun}" opacity="${n2(.65 * lit)}" transform="scale(1.12 1.25)"/>` : "")
    + `<path d="${d}" fill="url(#e02Leaf)" stroke="#2C6A1C" stroke-width="4" stroke-linejoin="round"/>` + `<path d="M${n2(lf.L * .2)} ${n2(-lf.L * .12)} Q${n2(lf.L * .5)} ${n2(-lf.L * .25)} ${n2(lf.L * .82)} ${n2(-lf.L * .06)}" stroke="#C9F2A6" stroke-width="${n2(lf.L * .05)}" fill="none" stroke-linecap="round" opacity=".55"/></g>`; }
// the plant above the soil (stem + leaves); o.lit = { leaves, stem }, o.stemW
function plantTop02(t, o = {}) { const lit = o.lit || {}, d = stemD02(t), sw = o.stemW || 15; let s = "";
  if ((lit.stem || 0) > .02) s += `<path d="${d}" stroke="${P.sun}" stroke-width="${n2(sw + 26)}" fill="none" stroke-linecap="round" opacity="${n2(.6 * lit.stem)}"/>`;
  s += `<path d="${d}" stroke="#2C6A1C" stroke-width="${sw + 7}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="url(#e02Stem)" stroke-width="${sw}" fill="none" stroke-linecap="round"/>`;
  if (o.see) s += seeStem02(t, o);
  for (const lf of leaves02(t, o.sway === undefined ? 1 : o.sway)) s += leafOne02(lf, { lit: lit.leaves || 0 });
  if (o.see) s += seeLeafSpecks02(t, o);
  return s; }
// the roots (plant units, below the soil surface): white and healthy; ROOTS02 = their paths (for the traces and the tips)
const ROOTS02 = ["M0 4 C-4 70 6 150 -6 250", "M-2 40 C-40 70 -90 90 -150 150", "M2 46 C46 76 100 100 160 150", "M-4 110 C-40 140 -70 180 -96 236", "M4 120 C40 150 74 190 104 236",
  "M-90 92 C-110 110 -130 130 -186 140", "M96 102 C120 116 150 126 196 130", "M-2 180 C-24 210 -30 236 -44 270", "M0 190 C22 214 34 240 44 268"];
const ROOTTIPS02 = [[-6, 250], [-150, 150], [160, 150], [-96, 236], [104, 236], [-186, 140], [196, 130], [-44, 270], [44, 268]];
function roots02(t, o = {}) { const lit = o.lit || 0; let s = "";
  if (lit > .02) s += ROOTS02.map((d) => `<path d="${d}" stroke="${P.sun}" stroke-width="26" fill="none" stroke-linecap="round" opacity="${n2(.6 * lit)}"/>`).join("");
  s += ROOTS02.map((d, i) => `<path d="${d}" stroke="#B8A57E" stroke-width="${i < 3 ? 15 : 10}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#FBF6E8" stroke-width="${i < 3 ? 9 : 5}" fill="none" stroke-linecap="round"/>`).join("");
  return s; }
// the soil cross-section (the pot cut away): origin = the surface; o.w (half width), o.h (depth)
function soilX02(t, o = {}) { const w = o.w || 270, h = o.h || 300; let s = `<path d="M${-w} 0 Q0 -14 ${w} 0 L${w - 40} ${h} Q0 ${h + 16} ${-w + 40} ${h}Z" fill="url(#e02Soil)"/>`;
  for (let i = 0; i < 60; i++) { const x = (hash(i, 3) - .5) * 2 * (w - 30), y = 10 + hash(i, 5) * (h - 20), r = 3 + 6 * hash(i, 7); s += `<circle cx="${n2(x * (1 - .15 * y / h))}" cy="${n2(y)}" r="${n2(r)}" fill="${i % 3 ? "#7E5A3A" : "#3A2616"}" opacity=".7"/>`; }
  s += `<path d="M${-w} 0 Q0 -14 ${w} 0" stroke="#3A2616" stroke-width="6" fill="none"/>`;
  if (o.pot !== false) s += `<path d="M${-w - 20} -20 L${-w + 26} ${h + 30} L${w - 26} ${h + 30} L${w + 20} -20" stroke="#C4643A" stroke-width="6" stroke-dasharray="18 14" fill="none" opacity=".75"/>`;
  return s; }
// the whole cut-away plant (origin = the soil surface)
function plantX02(t, o = {}) { const lit = o.lit || {}; return soilX02(t, o) + roots02(t, { lit: lit.roots || 0 }) + (o.see ? seeRoots02(t, o) : "") + plantTop02(t, o); }
// THE SEE-THROUGH STEM: blue water drops UP from the root tips, up the stem, into the leaves; golden food specks FROM the leaves into the stem
// and on to every part (down to the roots, up to the new shoot). Each speck rides its own path; the colours never mix up.
const lerpP = (pts, u) => { const n = pts.length - 1, f = clamp(u) * n, i = Math.min(n - 1, Math.floor(f)), v = f - i; return [lerp(pts[i][0], pts[i + 1][0], v), lerp(pts[i][1], pts[i + 1][1], v)]; };
function seeStem02(t, o = {}) { const d = stemD02(t), op = o.see; let s = `<path d="${d}" stroke="#E9FFD8" stroke-width="10" fill="none" stroke-linecap="round" opacity="${n2(.85 * op)}"/>`;
  if (o.water !== false) for (let i = 0; i < 9; i++) { const u = ((t * .32 + i / 9) % 1), [x, y] = stemPt02(u * .95, t); s += `<ellipse cx="${n2(x - 3)}" cy="${n2(y)}" rx="7.5" ry="10" fill="#3A9BEA" stroke="#fff" stroke-width="2.5" opacity="${n2(op * Math.min(1, u * 6, (1 - u) * 6))}"/>`; }
  if (o.food !== false) for (let i = 0; i < 8; i++) { const down = i % 2 === 0, u = ((t * .28 + i / 8 + .05) % 1), node = NODES02[i % 3 + 1][0], from = node, to = down ? 0 : 1, uu = lerp(from, to, u), [x, y] = stemPt02(uu, t);
    s += `<circle cx="${n2(x + 3)}" cy="${n2(y)}" r="7" fill="#FFC21A" stroke="#8A5A00" stroke-width="1.5" opacity="${n2(op * Math.min(1, u * 6, (1 - u) * 6))}"/>`; }
  return s; }
// in the leaves: a few golden specks leaving each leaf towards its base (the food made there goes into the stem); blue drops arriving
function seeLeafSpecks02(t, o = {}) { const op = o.see; let s = ""; if (o.food === false && o.water === false) return "";
  for (const lf of leaves02(t)) { if (lf.i > 3) continue; for (let k = 0; k < 2; k++) { const u = ((t * .4 + k * .5 + lf.i * .17 + (lf.s > 0 ? .3 : 0)) % 1), a = lf.a * Math.PI / 180;
      if (o.food !== false) { const r = lf.L * (.75 - .7 * u); s += `<circle cx="${n2(lf.x + r * Math.cos(a))}" cy="${n2(lf.y + r * Math.sin(a))}" r="5" fill="#FFC21A" stroke="#8A5A00" stroke-width="1.5" opacity="${n2(op * Math.min(1, u * 5, (1 - u) * 5))}"/>`; }
      if (o.water !== false) { const r = lf.L * (.1 + .55 * u); s += `<ellipse cx="${n2(lf.x + r * Math.cos(a))}" cy="${n2(lf.y + r * Math.sin(a) + 6)}" rx="4.5" ry="6" fill="#3A9BEA" stroke="#fff" stroke-width="1.5" opacity="${n2(op * .8 * Math.min(1, u * 5, (1 - u) * 5))}"/>`; } } }
  return s; }
// in the roots: blue drops travel from each tip UP to the stem's foot; golden specks travel DOWN from the stem's foot to the tips
function seeRoots02(t, o = {}) { const op = o.see; let s = ""; ROOTTIPS02.slice(0, 5).forEach(([x, y], i) => { const path = [[x, y], [x * .5, y * .55], [0, 8]];
    if (o.water !== false) { const u = ((t * .35 + i / 5) % 1), [px, py] = lerpP(path, u); s += `<ellipse cx="${n2(px)}" cy="${n2(py)}" rx="8" ry="10.5" fill="#3A9BEA" stroke="#fff" stroke-width="2.5" opacity="${n2(op * Math.min(1, u * 6, (1 - u) * 6))}"/>`; }
    if (o.food !== false) { const u = ((t * .3 + i / 5 + .4) % 1), [px, py] = lerpP(path.slice().reverse(), u); s += `<circle cx="${n2(px + 6)}" cy="${n2(py)}" r="7" fill="#FFC21A" stroke="#8A5A00" stroke-width="1.5" opacity="${n2(op * Math.min(1, u * 6, (1 - u) * 6))}"/>`; } }); return s; }
// the leaves' outline paths in plant units (for the red traces)
const leafTraceD02 = (t, which) => leaves02(t, 0).filter((lf) => !which || which(lf)).map((lf) => { const L = lf.L, W = L * .46, a = lf.a * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a), P_ = (x, y) => `${n2(lf.x + x * c - y * sn)} ${n2(lf.y + x * sn + y * c)}`;
  return `M${P_(0, 0)} C${P_(L * .18, -W * 1.05)} ${P_(L * .72, -W)} ${P_(L, 0)} C${P_(L * .74, W * .88)} ${P_(L * .2, W * .95)} ${P_(0, 0)}`; }).join(" ");

/* ---------------- the potted plant (origin = the pot's base on the floor) ---------------- */
const POTH = 230;
function potPlant02(t, o = {}) { const sY = -POTH; let s = `<ellipse cx="0" cy="6" rx="160" ry="18" fill="${INK2}" opacity=".2"/>`;
  s += `<path d="M-152 ${sY + 14} L-112 0 L112 0 L152 ${sY + 14}Z" fill="url(#e02Pot)" stroke="#8A3A1C" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<ellipse cx="0" cy="${sY}" rx="166" ry="36" fill="url(#e02PotR)" stroke="#8A3A1C" stroke-width="6"/><ellipse cx="0" cy="${sY + 2}" rx="142" ry="25" fill="${o.wet ? "#3A2414" : "#5A3D25"}"/>`
    + [...Array(14)].map((_, i) => `<circle cx="${n2((hash(i, 2) - .5) * 240)}" cy="${n2(sY + 2 + (hash(i, 4) - .5) * 26)}" r="${n2(3 + 3 * hash(i, 6))}" fill="#3A2616" opacity=".7"/>`).join("");
  if (o.wet) s += OP(o.wet, `<ellipse cx="0" cy="${sY + 2}" rx="120" ry="18" fill="#1E120A" opacity=".45"/><ellipse cx="-30" cy="${sY - 4}" rx="44" ry="7" fill="#8EC9F0" opacity=".55"/>`);
  if (o.dent) s += `<ellipse cx="${o.dent[0]}" cy="${sY + 4}" rx="34" ry="9" fill="#2A1A0E" opacity=".7"/>`;   // where the biscuit was
  s += TF(0, sY, 1, plantTop02(t, { sway: o.sway, lit: o.lit }));
  if (o.biscuit) s += TF(o.biscuit[0], sY + 2, o.biscuit[1] || 1, biscuitInSoil02());
  s += potLip02();
  return s; }
// the front half of the pot's rim (drawn again in front of a biscuit being pushed in)
const potLip02 = () => `<path d="M-166 ${-POTH} A166 36 0 0 0 166 ${-POTH} L166 ${-POTH + 20} A166 36 0 0 1 -166 ${-POTH + 20}Z" fill="url(#e02PotR)" stroke="#8A3A1C" stroke-width="6" stroke-linejoin="round"/><path d="M-120 ${-POTH + 32} Q-40 ${-POTH + 44} 30 ${-POTH + 42}" stroke="#fff" stroke-width="5" opacity=".3" stroke-linecap="round" fill="none"/>`;
// a biscuit pushed half into the soil (origin = the soil line), with crumbs of soil heaped round it
const biscuitInSoil02 = () => `<g transform="rotate(-18)"><g transform="translate(0 -26)">${biscuit02()}</g></g><path d="M-70 4 Q-40 -14 -10 -4 Q20 -18 64 2 Q20 16 -70 4Z" fill="#5A3D25"/>` + [[-50, -6], [42, -8], [-20, -12], [10, -10]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="#3A2616"/>`).join("");
/* ---------------- the biscuit, its packet, the bin, a plate ---------------- */
function biscuit02(o = {}) { const r = o.r || 46, bite = o.bite || 0;
  let shape = `<circle r="${r}" fill="url(#e02Bis)" stroke="#A8692A" stroke-width="5"/>`;
  if (bite) { const id = e22id("bt02"); shape = `<mask id="${id}"><rect x="-80" y="-80" width="160" height="160" fill="#fff"/>${[[r * .78, -r * .5, r * .42], [r * .95, -r * .05, r * .36]].map(([x, y, rr]) => `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(rr * bite)}" fill="#000"/>`).join("")}</mask><g mask="url(#${id})">${shape}</g>`; }
  return shape + [[-.36, -.3], [.1, -.44], [.34, .02], [-.08, .34], [-.44, .12], [.16, .1], [-.12, -.02]].map(([x, y]) => `<circle cx="${n2(x * r)}" cy="${n2(y * r)}" r="${n2(r * .075)}" fill="#8A5422"/>`).join("")
    + (o.soil ? `<path d="M${-r} ${r * .2} Q0 ${r * .5} ${r} ${r * .1} L${r * .9} ${r * .5} Q0 ${r * 1.0} ${-r * .9} ${r * .5}Z" fill="#4A3220" opacity=".85"/><circle cx="${n2(-r * .4)}" cy="${n2(r * .55)}" r="6" fill="#3A2616"/>` : "")
    + `<path d="M${n2(-r * .55)} ${n2(-r * .62)} q${n2(r * .3)} ${n2(-r * .22)} ${n2(r * .65)} ${n2(-r * .12)}" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".5"/>`; }
// the open biscuit packet (origin = its base on the floor): a blue wrapper torn open at the top, three biscuits peeking out; no words
function packet02() { return `<ellipse cx="0" cy="4" rx="120" ry="12" fill="${INK2}" opacity=".18"/><g transform="rotate(-8)"><path d="M-110 0 L-96 -120 L96 -120 L110 0Z" fill="#3A7BD5" stroke="${INK2}" stroke-width="6" stroke-linejoin="round"/>`
  + `<path d="M-96 -120 l14 -14 l12 10 l14 -12 l12 12 l14 -10 l12 12 l16 -12 l12 10 l14 -12 l12 12 l14 -10 l12 14Z" fill="#5C97E6" stroke="${INK2}" stroke-width="4" stroke-linejoin="round"/>`
  + [-50, 0, 50].map((x, i) => `<g transform="translate(${x} ${-128 - (i === 1 ? 14 : 0)}) rotate(${(i - 1) * 12}) scale(.7)">${biscuit02()}</g>`).join("")
  + `<g transform="translate(0 -56) scale(.62)">${biscuit02()}</g><path d="M-88 -20 H88" stroke="#fff" stroke-width="6" opacity=".4"/></g>`; }
function bin02() { return `<ellipse cx="0" cy="4" rx="80" ry="10" fill="${INK2}" opacity=".2"/><path d="M-66 -170 L-56 0 L56 0 L66 -170Z" fill="url(#e02Bin)" stroke="${INK2}" stroke-width="6" stroke-linejoin="round"/><path d="M-74 -186 L74 -186 L70 -166 L-70 -166Z" fill="#7E8B96" stroke="${INK2}" stroke-width="6" stroke-linejoin="round"/><rect x="-22" y="-14" width="44" height="14" rx="5" fill="#59616B"/><path d="M-40 -150 V-20" stroke="#fff" stroke-width="7" opacity=".25" stroke-linecap="round"/>`; }
const plate02 = () => `<ellipse cx="0" cy="8" rx="130" ry="30" fill="${INK2}" opacity=".18"/><ellipse cx="0" cy="0" rx="130" ry="34" fill="#fff" stroke="#B9C3CC" stroke-width="6"/><ellipse cx="0" cy="-2" rx="92" ry="20" fill="#EEF3F7"/>`;

/* ---------------- props in Basil's plain paintings (lib.js buddy0 o.held: sprite pixels; they move with him) ---------------- */
// his POINTING painting: the curled fingers at sprite px (575, 262) under the pointing finger; the fingertip at (607, 204)
const heldBiscuit02 = (o = {}) => (name, t) => /^basil_pointing/.test(name) ? `<g transform="translate(596 300) rotate(-14)">${biscuit02({ r: 64, soil: o.soil })}</g>` : "";
// the watering can, its handle in his pointing paw, tilted to pour forward (to the right); water streams from the spout
const heldCan02 = (o = {}) => (name, t) => { if (!/^basil_pointing/.test(name)) return ""; const tl = o.tilt === undefined ? 30 : o.tilt, pour = o.pour || 0, [tx, ty] = canTip02(tl), fy = o.fallTo || ty + 200;
  let st = ""; if (pour > .02) { st += streamV3(t, n2(tx), n2(ty), n2(tx + 34), n2(fy), pour, 18); for (let i = 0; i < 5; i++) { const u = ((t * 2.4 + i / 5) % 1); st += `<circle cx="${n2(tx + 34 + 40 * Math.cos(i * 1.3) * u)}" cy="${n2(fy - 30 * Math.sin(u * Math.PI))}" r="${n2(6 * (1 - u) + 2)}" fill="#8FD3FF" opacity="${n2(pour * (1 - u))}"/>`; } }
  return `<g transform="translate(575 262) rotate(${n2(tl)}) scale(1.15) translate(10 160)">${canV3(t, {})}</g>` + st; };
const canTip02 = (tilt = 30) => { const k = 1.15, a = tilt * Math.PI / 180, tip = [185 * k, 54 * k]; return [575 + tip[0] * Math.cos(a) - tip[1] * Math.sin(a), 262 + tip[0] * Math.sin(a) + tip[1] * Math.cos(a)]; };
// his LAUGHING painting: the clean biscuit at his mouth (the mouth's corner at sprite px 470, 180), a bite taken (crumbs fly on CRUNCH!)
const heldBite02 = (o = {}) => (name, t) => /^basil_laughing/.test(name) ? `<g transform="translate(${o.x || 505} ${o.y || 222}) rotate(200)">${biscuit02({ r: 52, bite: o.bite === undefined ? 1 : o.bite })}</g>`
  + (o.crumbs ? [...Array(7)].map((_, i) => { const u = clamp((t - o.crumbs) / .7), a = -1.9 + i * .45; return u > 0 && u < 1 ? `<circle cx="${n2((o.x || 505) - 30 + Math.cos(a) * 140 * u)}" cy="${n2((o.y || 222) - 10 + Math.sin(a) * 90 * u + 160 * u * u)}" r="${n2(7 - 3 * u)}" fill="#D9963A"/>` : ""; }).join("") : "") : "";

/* ================================================================ the close circles ================================================================ */
// one leaf's underside (a circle of radius R): pale green, tiny openings (small dark lips), soft puffs drifting IN to some and OUT of others
function leafUnder02(t, R = 330, o = {}) { const id = e22id("lu02"); let s = `<clipPath id="${id}"><circle r="${R}"/></clipPath><g clip-path="url(#${id})"><rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="url(#e02LeafU)"/>`;
  for (let i = 0; i < 26; i++) { const x = (hash(i, 11) - .5) * 1.8 * R, y = (hash(i, 13) - .5) * 1.8 * R; s += `<path d="M${n2(x - 30)} ${n2(y)} q30 ${n2(20 + 10 * hash(i, 3))} 60 0" stroke="#9ED37F" stroke-width="5" fill="none" opacity=".6"/>`; }
  const OPN = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = -R * .62 + c * R * .42 + (r % 2) * R * .2, y = -R * .58 + r * R * .38; if (Math.hypot(x, y) < R * .85) OPN.push([x, y]); }
  OPN.forEach(([x, y], i) => { const op = .5 + .5 * Math.sin(t * 1.4 + i); s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="32" ry="19" fill="#5E9A47" stroke="#3C6E2C" stroke-width="5"/><ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(15 + 4 * op)}" ry="${n2(4 + 3 * op)}" fill="#1F3A14"/>`;
    // a puff of gas: in (shrinking towards the opening) at even ones, out (growing away) at odd ones
    for (let k = 0; k < 2; k++) { const u = ((t * .45 + k * .5 + i * .13) % 1), inn = i % 2 === 0, d = inn ? 1 - u : u, px = x + d * 70 * Math.cos(i * 1.7), py = y + d * 70 * Math.sin(i * 1.7) - 10, r = 12 + 16 * d;
      s += `<circle cx="${n2(px)}" cy="${n2(py)}" r="${n2(r)}" fill="#fff" opacity="${n2(.65 * Math.min(1, u * 4, (1 - u) * 4))}"/>`; } });
  return s + `</g><circle r="${R}" fill="none" stroke="#fff" stroke-width="14"/><circle r="${R + 9}" fill="none" stroke="${INK2}" stroke-width="5"/>`; }
// a white root tip in a close circle: water drops and tiny mineral-salt specks (small pale crystals) move INTO the tip from the soil
function rootTip02(t, R = 330, o = {}) { const id = e22id("rt02"); let s = `<clipPath id="${id}"><circle r="${R}"/></clipPath><g clip-path="url(#${id})"><rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="url(#e02Soil)"/>`;
  for (let i = 0; i < 30; i++) { const x = (hash(i, 17) - .5) * 2 * R, y = (hash(i, 19) - .5) * 2 * R; s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(20 + 30 * hash(i, 2))}" ry="${n2(14 + 20 * hash(i, 4))}" fill="${i % 2 ? "#7E5A3A" : "#5E4128"}" opacity=".85"/>`; }
  s += `<path d="M-60 ${-R - 20} C-58 -120 -46 20 -30 90 Q0 170 30 90 C46 20 58 -120 60 ${-R - 20}Z" fill="#FBF6E8" stroke="#B8A57E" stroke-width="6"/><path d="M-26 -200 C-24 -80 -16 20 -8 80" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`;
  const W = o.water === false ? 0 : 1, M = o.salts === false ? 0 : 1;
  for (let i = 0; i < 10; i++) { const side = i % 2 ? 1 : -1, u = ((t * .4 + i / 10) % 1), y0 = -150 + (i % 5) * 60, x = side * lerp(R * .8, 40, u), y = y0 + 30 * Math.sin(u * 3 + i);
    if (W) s += `<path d="M${n2(x)} ${n2(y - 30)} q22 30 0 48 q-22 -18 0 -48Z" fill="#3A9BEA" stroke="#fff" stroke-width="3" opacity="${n2(Math.min(1, u * 5, (1 - u) * 4))}"/>`;
    if (M) { const x2 = side * lerp(R * .85, 46, (u + .5) % 1), y2 = y0 + 40 + 20 * Math.cos(u * 4 + i), a2 = Math.min(1, ((u + .5) % 1) * 5, (1 - (u + .5) % 1) * 4); s += `<path d="M${n2(x2)} ${n2(y2 - 13)} l13 13 l-13 13 l-13 -13Z" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3.5" opacity="${n2(a2)}"/>`; } }
  return s + `</g><circle r="${R}" fill="none" stroke="#fff" stroke-width="14"/><circle r="${R + 9}" fill="none" stroke="${INK2}" stroke-width="5"/>`; }

/* ================================================================ the ride's sets (screen units, full frame) ================================================================ */
// in the soil: huge soil grains like boulders, a white root tip coming down at the right, water drops between the grains
function rideSoil02(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#3E2A1A"/>`;
  for (let i = 0; i < 26; i++) { const x = hash(i, 21) * 2100 - 90, y = hash(i, 23) * 1200 - 60, rx = 90 + 130 * hash(i, 25), ry = 70 + 90 * hash(i, 27); if (Math.abs(x - 900) < 360 && Math.abs(y - 560) < 300) continue;
    s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(rx)}" ry="${n2(ry)}" fill="${["#8A6440", "#6E4E30", "#9C7650"][i % 3]}" stroke="#2E1E10" stroke-width="6"/><ellipse cx="${n2(x - rx * .3)}" cy="${n2(y - ry * .35)}" rx="${n2(rx * .35)}" ry="${n2(ry * .22)}" fill="#fff" opacity=".12"/>`; }
  const rx0 = o.rootX || 1480; s += `<path d="M${rx0 - 150} -40 C${rx0 - 140} 300 ${rx0 - 110} 620 ${rx0 - 40} 800 Q${rx0} 900 ${rx0 + 40} 800 C${rx0 + 110} 620 ${rx0 + 140} 300 ${rx0 + 150} -40Z" fill="#FBF6E8" stroke="#B8A57E" stroke-width="10"/><path d="M${rx0 - 70} 0 C${rx0 - 66} 300 ${rx0 - 50} 560 ${rx0 - 20} 740" stroke="#fff" stroke-width="22" fill="none" opacity=".7" stroke-linecap="round"/>`;
  for (let i = 0; i < 7; i++) { const x = 200 + i * 230 + 30 * Math.sin(t * 1.2 + i), y = 140 + 120 * (i % 3) + 20 * Math.cos(t + i); if (x > rx0 - 260) continue; s += `<path d="M${n2(x)} ${n2(y - 22)} q18 24 0 38 q-18 -14 0 -38Z" fill="#5CB8F0" stroke="#fff" stroke-width="3" opacity=".8"/>`; }
  return s; }
// the root taking the drop in: the root seen side-on, big, a dimple where the drop is pressing in; tiny mineral-salt specks with the drop
function rideRoot02(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#4A3220"/>`;
  for (let i = 0; i < 18; i++) { const x = hash(i, 31) * 2000 - 40, y = hash(i, 33) * 1100; if (y > 300 && y < 780) continue; s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(80 + 80 * hash(i, 35))}" ry="${n2(50 + 50 * hash(i, 37))}" fill="${i % 2 ? "#7E5A3A" : "#6A4A2E"}" stroke="#2E1E10" stroke-width="5"/>`; }
  s += `<path d="M-40 360 C600 330 1300 340 2000 300 L2000 760 C1300 740 600 760 -40 730Z" fill="#FBF6E8" stroke="#B8A57E" stroke-width="10"/><path d="M-40 420 C600 400 1300 410 2000 370" stroke="#fff" stroke-width="26" fill="none" opacity=".6"/>`;
  return s; }
// inside the green stem, rushing UP: pale green walls left and right, long cells, streaks racing DOWN past the riders (they go up)
function rideStem02(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#CDEFB4"/><rect x="0" y="0" width="300" height="1080" fill="#5FAE45"/><rect x="1620" y="0" width="300" height="1080" fill="#5FAE45"/>`;
  for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const x = k ? 1640 : 20, y = ((i * 220 + t * 900) % 1320) - 220; s += `<rect x="${x}" y="${n2(y)}" width="260" height="190" rx="40" fill="#8ED26E" stroke="#3E8A2E" stroke-width="6"/>`; }
  for (let i = 0; i < 16; i++) { const x = 340 + hash(i, 41) * 1240, y = ((hash(i, 43) * 1300 + t * 1600) % 1400) - 200; s += `<path d="M${n2(x)} ${n2(y)} v${n2(120 + 120 * hash(i, 45))}" stroke="#fff" stroke-width="${n2(4 + 6 * hash(i, 47))}" stroke-linecap="round" opacity=".55"/>`; }
  for (let i = 0; i < 8; i++) { const x = 380 + hash(i, 51) * 1160, y = ((hash(i, 53) * 1200 - t * 260) % 1300 + 1300) % 1300 - 100; s += `<path d="M${n2(x)} ${n2(y - 22)} q16 22 0 34 q-16 -12 0 -34Z" fill="#5CB8F0" stroke="#fff" stroke-width="3" opacity=".75"/>`; }
  return s; }
// inside a leaf: rounded green cells, light streaming in from the top, golden food specks appearing (o.food 0..1)
function rideLeaf02(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#BFE6A0"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) { const x = c * 300 - 60 + (r % 2) * 150, y = r * 300 - 60; s += `<rect x="${x}" y="${y}" width="270" height="270" rx="70" fill="#9ED67E" stroke="#4E9A3A" stroke-width="8"/>` + [...Array(5)].map((_, k) => `<ellipse cx="${n2(x + 50 + 170 * hash(r * 7 + c + k, 61))}" cy="${n2(y + 50 + 170 * hash(r * 7 + c + k, 63))}" rx="22" ry="14" fill="#3F9A35" opacity=".8"/>`).join(""); }
  s += [...Array(6)].map((_, i) => `<path d="M${180 + i * 330} -40 L${80 + i * 330 + 60 * Math.sin(t + i)} 1120" stroke="#FFF6C8" stroke-width="${70 + 20 * Math.sin(t * 1.3 + i)}" opacity=".32"/>`).join("");
  const f = o.food || 0; if (f > .01) for (let i = 0; i < 26; i++) { const x = 120 + hash(i, 71) * 1680, y = 120 + hash(i, 73) * 860, a = clamp(f * 1.3 - hash(i, 75) * .3), tw2 = .7 + .3 * Math.sin(t * 6 + i);
    s += a > .02 ? `<g transform="translate(${n2(x)} ${n2(y + 8 * Math.sin(t * 1.5 + i))})" opacity="${n2(a)}"><circle r="${n2(12 * tw2)}" fill="#FFC21A" stroke="#8A5A00" stroke-width="3"/><path d="M0 -24 v10 M0 14 v10 M-24 0 h10 M14 0 h10" stroke="#FFE48A" stroke-width="4" stroke-linecap="round" opacity="${n2(tw2)}"/></g>` : ""; }
  return s; }
// the clear water drop round the riders (cx, cy, rx, ry): a film BEHIND them (drawn first), then a thin rim and a highlight in front, both
// clear of the faces (the highlight on the lower left, the rim only)
const dropBack02 = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#e02Drop)"/>`;
const dropFront02 = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#E8F8FF" stroke-width="8" opacity=".9"/><ellipse cx="${cx}" cy="${cy}" rx="${rx + 6}" ry="${ry + 6}" fill="none" stroke="#2E86C8" stroke-width="4" opacity=".7"/>`
  + `<path d="M${n2(cx - rx * .78)} ${n2(cy - ry * .5)} A${rx * .9} ${ry * .9} 0 0 1 ${n2(cx - rx * .3)} ${n2(cy - ry * .85)}" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" opacity=".7"/>`;

/* ================================================================ the card pictures ================================================================ */
// picture box x -220..220, y -180..140: 1 a sunlit leaf (the sun's rays on it) · 2 a heap of soil · 3 a watering can pouring
function cardPic02(t, n) { let s = `<rect x="-230" y="-200" width="460" height="360" fill="${["#FFF4C2", "#F2E2CC", "#DDF1FF"][n - 1]}"/>`;
  if (n === 1) { s += `<circle cx="-150" cy="-140" r="60" fill="#FFC83A"/>` + [...Array(8)].map((_, i) => { const a = i * Math.PI / 4 + t * .3; return `<path d="M${n2(-150 + 74 * Math.cos(a))} ${n2(-140 + 74 * Math.sin(a))} l${n2(26 * Math.cos(a))} ${n2(26 * Math.sin(a))}" stroke="#FFB52E" stroke-width="8" stroke-linecap="round"/>`; }).join("")
      + [0, 1, 2].map((i) => `<path d="M${-90 + i * 30} ${-90 + i * 10} L${10 + i * 40} ${-20 + i * 20}" stroke="#FFD95A" stroke-width="10" stroke-linecap="round" opacity=".8"/>`).join("")
      + `<g transform="translate(-40 60) rotate(-24)">${leafOne02({ x: 0, y: 0, a: 0, L: 230 }, {})}</g><path d="M-40 60 L-110 110" stroke="#2C6A1C" stroke-width="14" stroke-linecap="round"/><path d="M-40 60 L-110 110" stroke="#4FA83E" stroke-width="8" stroke-linecap="round"/>`; }
  if (n === 2) s += `<path d="M-200 130 Q-150 -40 -20 -70 Q120 -90 200 130Z" fill="url(#e02Soil)" stroke="#2E1E10" stroke-width="6"/>` + [...Array(18)].map((_, i) => `<circle cx="${n2(-150 + hash(i, 81) * 300)}" cy="${n2(-30 + hash(i, 83) * 140)}" r="${n2(5 + 6 * hash(i, 85))}" fill="${i % 2 ? "#3A2616" : "#7E5A3A"}"/>`).join("") + `<path d="M-130 30 l-10 20 M-60 -10 l6 18 M60 20 l10 18" stroke="#FBF6E8" stroke-width="7" stroke-linecap="round"/>`;
  /* fix pass 12 Dec (P6 EP3, the pour rule): the can tipped until its spout points down, so the water leaves the rose (its lowest point) and
     curves down to the ground; the stream used to start in the air above a rose that pointed up */
  if (n === 3) s += `<g transform="translate(-60 20) scale(1.25)">${canV3(t, { tilt: 48 })}</g>` + streamV3(t, 172, 80, 198, 140, 1, 14) + `<ellipse cx="198" cy="146" rx="${n2(30 + 4 * Math.sin(t * 7))}" ry="8" fill="#5CB8F0" opacity=".6"/>`;
  return s; }

/* ================================================================ Momo's MY NOTES easel ================================================================ */
const NTS02 = 54, NX02 = -650;
function easelE02(t, o = {}) { const lit = o.lit || [0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK2, z = NTS02) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  if (lit[0] > .02) s += `<rect x="-728" y="-800" width="1160" height="110" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[0])}"/>`;
  s += `<circle cx="-694" cy="-746" r="28" fill="#4FA23A"/>` + T(-694, -733, "1", 38, "#fff") + row(NX02, -730, "Leaves make food for the plant.") + `<path d="M-720 -672 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  if (lit[1] > .02) s += `<rect x="-728" y="-650" width="1160" height="110" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[1])}"/>`;
  const pre = "The stem ", wrong = "only holds the plant upright.", wp = tw(pre, NTS02, 700, FAM22), ww = tw(wrong, NTS02, 700, FAM22);
  s += `<circle cx="-694" cy="-596" r="28" fill="#4FA23A"/>` + T(-694, -583, "2", 38, "#fff") + row(NX02, -580, pre) + row(NX02 + wp, -580, wrong, st > .5 ? "#8E86A8" : INK2);
  if (st > .02) s += `<path d="M${n2(NX02 + wp - 6)} -596 H${n2(NX02 + wp - 6 + (ww + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const z = NTS02 - 2, f1 = "holds the plant upright and transports", f2 = "water, mineral salts and food.", w1 = tw(f1, z, 700, FAM22), w2 = tw(f2, z, 700, FAM22), cid = e22id("nfx02"), u1 = clamp(fx * 1.9), u2 = clamp(fx * 1.9 - .9);
    s += `<clipPath id="${cid}a"><rect x="${NX02 - 40}" y="-548" width="${n2(u1 * (w1 + 60))}" height="70"/></clipPath><clipPath id="${cid}b"><rect x="${NX02 - 40}" y="-480" width="${n2(u2 * (w2 + 60))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><text x="${NX02}" y="-498" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f1)}</text><path d="M${NX02 - 30} -540 l14 -16 l14 16" stroke="#1F8A4C" stroke-width="6" fill="none" stroke-linecap="round"/></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX02}" y="-430" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  s += `<path d="M-720 -390 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  // the doodles: line 1 a leaf in the light; line 2 a stem standing straight (the mistake) -> the same stem with blue drops going up and golden
  // specks going to every part (the fix), cross-faded
  s += `<g transform="translate(560 -740)"><circle cx="70" cy="-30" r="26" fill="#FFC83A"/>${[0, 1, 2, 3, 4, 5].map((i) => { const a = i * Math.PI / 3; return `<path d="M${n2(70 + 32 * Math.cos(a))} ${n2(-30 + 32 * Math.sin(a))} l${n2(12 * Math.cos(a))} ${n2(12 * Math.sin(a))}" stroke="#FFB52E" stroke-width="5" stroke-linecap="round"/>`; }).join("")}<g transform="translate(-40 20) rotate(-20) scale(.55)">${leafOne02({ x: 0, y: 0, a: 0, L: 150 })}</g></g>`;
  const sw = clamp((fx - .3) / .5), stemDood = (k) => `<g transform="translate(600 -420) scale(${k})"><path d="M0 0 L0 -200" stroke="#2C6A1C" stroke-width="16" stroke-linecap="round"/><path d="M0 0 L0 -200" stroke="#6CC04A" stroke-width="9" stroke-linecap="round"/>`
    + [[-60, 1], [-130, .8]].map(([y, z]) => `<g transform="translate(0 ${y}) scale(${z})">${leafOne02({ x: 0, y: 0, a: -150, L: 80 })}${leafOne02({ x: 0, y: 0, a: -30, L: 80 })}</g>`).join("") + `<path d="M-60 0 H60" stroke="#7A5A3C" stroke-width="8" stroke-linecap="round"/></g>`;
  s += stemDood(1);
  s += OP(sw, [0, 1, 2].map((i) => { const u = ((t * .5 + i / 3) % 1); return `<ellipse cx="594" cy="${n2(-430 - 190 * u)}" rx="7" ry="9" fill="#3A9BEA" stroke="#fff" stroke-width="2"/>`; }).join("") + [0, 1].map((i) => { const u = ((t * .45 + i / 2) % 1); return `<circle cx="608" cy="${n2(-560 + 140 * u)}" r="7" fill="#FFC21A" stroke="#8A5A00" stroke-width="2"/>`; }).join(""));
  s += OP(1 - sw, `<path d="M660 -620 V-430" stroke="${INK2}" stroke-width="5" stroke-dasharray="10 10" opacity=".5"/>`);
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK2}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="740" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="100" rx="18" fill="#FFE3CF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -858, "MY NOTES", 58, "#C2410C", { a: "start", ls: 5 }) + s; }
