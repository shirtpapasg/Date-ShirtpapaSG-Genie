// p6e03art.js: P6 EP3 Explained "Photosynthesis: Chlorophyll, Tiny Openings | How Did the Tree Grow Without Eating Soil? | P6 EP3"
// (10 Dec 2026): the code art of the episode (no new paintings). It replaces P5 EP21's p5e21art.js in this folder (loaded in its place, after
// p5e20art.js); it reuses P4 EP2's card pictures, ride sets and roots (cardPic02, rideStem02, rideLeaf02, dropBack02 / dropFront02, plantX02,
// leafD02), P5 EP7's school garden pieces (its sky, lawn and soil gradients), P5 EP18's tiny opening and arrows (tinyOpen518, arrow518,
// OXC518, COC518), P5 EP19's word tags (tag519), P5 EP15's water drop (wdrop515), P5 EP12's sun (sunDisc512) and the hotel watering can
// (wateringCan). Every top-level name ends in 603 (EP5 and EP19's lesson: a new name can clash with an older art file).
//   BG.garden603      the school garden by day (world -192..2112 x -108..1188): the sky with the SUN high at the left, a two-storey school
//                     block behind a hedge, the lawn, a brick-edged garden bed with seedlings, a big RAIN TREE (an umbrella crown) far left
//   sapling603        Basil's potted RAIN TREE sapling (origin the pot's base): a terracotta pot, a thin trunk, feathery leaves (rows of
//                     small leaflets); o.heap 0..1 (the soil Basil has heaped on, over the rim), o.wet 0..1 (the soil darkened, drops), o.lean
//                     (the crown leaning, toward the sun), o.sun 0..1 (the leaves sunlit); SAPLEAF603 the leaf the ZOOM IN! dives onto
//   soilBag603        a bag of GARDEN SOIL (no brand; origin its foot): o.open 1 (the top rolled open, soil showing) / 0 (folded shut)
//   trowel603         a small garden trowel (origin its handle's end), o.soil 0..1 (a heap of soil in its scoop)
//   heldTrowel603 / heldCan603   props held ONLY in Basil's SITTING (talking) painting (lib.js o.held), so his mouth always moves while he
//                     speaks: the trowel of soil (o.tip(t): 0 level .. 1 tipped) and a small watering can (o.pour(t) 0..1)
//   willow603         the willow of the story: a young willow in a big pot of soil standing on a platform scale (origin the scale's foot):
//                     o.g 0..1 the tree's growth (a twig of a sapling -> a big tree, its long thin leaves hanging); o.q a "?" on the soil
//   years603          the FIVE YEARS counter: five year boxes filling in turn (o.u 0..1), the words FIVE YEARS
//   massBars603       two pairs of bars: THE TREE (BEFORE short, AFTER very tall: o.tree 0..1) and THE SOIL (BEFORE and AFTER the same:
//                     o.soil 0..1), a MASS axis; no numbers
//   cardPic603        the card pictures 1..3 (P4 EP2's: a sunlit leaf, a heap of soil, a watering can pouring) and 0 the lock-in ring's (the
//                     willow in its pot and a "?")
//   leaf603           one big leaf (origin its middle, pointing right; o.L its length): o.glow 0..1 (the green chlorophyll shimmering), o.rays
//                     0..1 (light rays reaching it from the top left), o.trap 0..1 (the light caught in the green: soft glints), o.under (the
//                     underside: paler, rows of TINY OPENINGS); LEAFD603(L) its outline (for the red trace)
//   opening603        one tiny opening close (screen units): o.co 0..1 a CARBON DIOXIDE arrow IN (from the air into the slit), o.ox 0..1 an
//                     OXYGEN arrow OUT (photosynthesis: carbon dioxide in, oxygen out; gases are arrows and words, never dots)
//   sugar603          a golden SUGAR chip (a rounded hexagon with the word)
//   rideLeafIn603     the ride's ground inside the leaf (rideLeaf02 + the water arriving along a vein at the bottom, a tiny opening at the
//                     bottom right): o.water, o.co (CARBON DIOXIDE words drifting in), o.sugar (SUGAR chips forming), o.ox (OXYGEN words
//                     drifting out through the opening)
//   inOut603          the side by side: a leaf in the middle, an IN panel (WATER, CARBON DIOXIDE, LIGHT) and an OUT panel (SUGAR, OXYGEN),
//                     joined to the leaf by plain lines; o.in / o.out 0..1 each panel lit
//   easelP603         Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "Leaves take in oxygen and give out
//                     carbon dioxide for photosynthesis." (o.strike: red through "oxygen and give out carbon dioxide"; o.fix: the green
//                     rewrite "Leaves take in carbon dioxide and give out oxygen." under it; the line 2 doodle's arrows flip round)
// THE SCIENCE IN THE PICTURES (the script's science checks, P6 words): photosynthesis takes in water, carbon dioxide and light and gives out
// sugar and oxygen; chlorophyll (the green) absorbs the light; leaves take in carbon dioxide and give out oxygen through tiny openings (never
// "stomata"); water and mineral salts come up from the roots, never food; the willow gained a lot of mass while the soil's mass hardly changed
// (no numbers). Gases are words and arrows, never dots; no particles, no molecules.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e603Leaf", [[0, "#6BCB4E"], [1, "#2F8A2C"]]) + lg("e603LeafU", [[0, "#B6E29A"], [1, "#86C66A"]]) + lg("e603Pot", [[0, "#E2875A"], [1, "#B8572E"]], 1, 0)
  + lg("e603Bag", [[0, "#5E8A3A"], [1, "#3E6A26"]], 1, 0) + rg("e603Glow", [[0, "#FFF6A8", .95], [.5, "#C8F27A", .45], [1, "#8AE04A", 0]]) + rg("e603Sun", [[0, "#FFF6B0", .9], [1, "#FFE36E", 0]])
  + rg("e603SunBody", [[0, "#FFF8C8"], [.45, "#FFE04A"], [.8, "#FFB81E"], [1, "#F28A12"]]) + rg("e603Gran", [[0, "#FFF6B8", .9], [1, "#FFF6B8", 0]]) + rg("e603Spot", [[0, "#B85A08", .75], [1, "#D9780E", 0]]) + rg("e603Warm", [[0, "#FFE27A", .7], [1, "#FFB020", 0]]))(window.XDEFSE4C);
const INK603 = INK519, FAM603 = "Atkinson Hyperlegible";
/* fix pass (12 Dec, teacher: "the Sun with a glowing, textured surface"; as P6 EP2's sunGlow602): a real-looking Sun, never a face: a disc
   (radius .8 r) with a limb-darkened surface, drifting granules and two small sunspots, a corona, turning shimmering rays, a warm halo */
function sunTex603(x, y, r, t = 0, o = {}) { const b = 1 + .02 * Math.sin(t * 1.3), R = r * .8 * b, rot = t * 4, RD = Math.PI / 180;
  let s = `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r * 2.3 * b)}" fill="url(#e603Warm)" opacity="${n2(o.halo === undefined ? .55 : o.halo)}"/>`;
  for (let i = 0; i < 16; i++) { const a = (i * 22.5 + rot) * RD, L = R * ((i % 2 ? 1.34 : 1.55) + .06 * Math.sin(t * 2.2 + i * 1.7)), w = R * (i % 2 ? .09 : .13), c = Math.cos(a), sn = Math.sin(a), px = -sn * w, py = c * w;
    s += `<path d="M${n2(x + c * R * .96 + px)} ${n2(y + sn * R * .96 + py)} L${n2(x + c * L)} ${n2(y + sn * L)} L${n2(x + c * R * .96 - px)} ${n2(y + sn * R * .96 - py)}Z" fill="${i % 2 ? "#FFE680" : "#FFC83A"}" opacity="${n2(.75 + .2 * Math.sin(t * 3 + i))}"/>`; }
  s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R * 1.1)}" fill="#FFE680" opacity="${n2(.45 + .1 * Math.sin(t * 2.4))}"/><circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="url(#e603SunBody)"/>`;
  if (R > 18) { for (let i = 0; i < 26; i++) { const a = hash(i, 3) * 6.283 + t * .05 * (i % 2 ? 1 : -1), d = R * .86 * Math.sqrt(hash(i, 7)), gr = R * (.07 + .07 * hash(i, 11));
      s += `<circle cx="${n2(x + Math.cos(a) * d)}" cy="${n2(y + Math.sin(a) * d)}" r="${n2(gr)}" fill="url(#e603Gran)" opacity="${n2(.45 + .35 * Math.sin(t * 1.7 + i * 2.3))}"/>`; }
    for (const [a0, d0, k] of [[.9, .45, .1], [2.2, .6, .07]]) { const a = a0 + t * .03; s += `<ellipse cx="${n2(x + Math.cos(a) * R * d0)}" cy="${n2(y + Math.sin(a) * R * d0)}" rx="${n2(R * k)}" ry="${n2(R * k * .7)}" fill="url(#e603Spot)"/>`; } }
  return s + `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(R)}" fill="none" stroke="#FFF3B0" stroke-width="${n2(Math.max(2, R * .03))}" opacity=".7"/>`; }
let _i603 = 0; const id603 = (p) => p + "603_" + (++_i603);
const h603 = (i, s = 1) => hash(i, s + 603);

/* ================================================================ the feathery rain tree leaf ================================================================ */
// a rain tree leaf: a thin stalk with pairs of small oval leaflets (origin the stalk's foot, pointing along angle a degrees, length L)
function rainLeaf603(x, y, a, L, o = {}) { const n = o.n || 7, c = o.col || "#4FA83E", dk = o.dk || "#2C6A1C"; let s = `<path d="M0 0 L${n2(L)} 0" stroke="${dk}" stroke-width="${n2(L * .035 + 2)}" stroke-linecap="round"/>`;
  for (let i = 1; i <= n; i++) { const u = i / (n + 1), px = L * u, lw = L * (.16 - .06 * u), lh = lw * .42;
    s += [-1, 1].map((sd) => `<ellipse cx="${n2(px + lw * .2)}" cy="${n2(sd * lw * .55)}" rx="${n2(lw * .62)}" ry="${n2(lh)}" transform="rotate(${sd * 28} ${n2(px)} 0)" fill="${c}" stroke="${dk}" stroke-width="2.5"/>`).join(""); }
  s += `<ellipse cx="${n2(L * 1.02)}" cy="0" rx="${n2(L * .08)}" ry="${n2(L * .045)}" fill="${c}" stroke="${dk}" stroke-width="2.5"/>`;
  return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(a)})">${s}</g>`; }

/* ================================================================ the school garden ================================================================ */
// the big rain tree far left: an umbrella crown (origin the trunk's foot; about 900 tall)
function rainTree603(k = 1) { const t = window._T || 0, sw = 4 * Math.sin(t * .7);
  let s = `<ellipse cx="0" cy="6" rx="260" ry="26" fill="${INK603}" opacity=".16"/><path d="M-40 0 C-30 -200 -60 -380 -20 -520 L30 -520 C50 -380 40 -200 50 0Z" fill="#7A5A40" stroke="#4E3424" stroke-width="7"/>`
    + `<path d="M-10 -500 C-120 -560 -240 -580 -330 -600 M10 -500 C120 -560 250 -590 340 -600 M0 -520 L0 -640" stroke="#6A4A30" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  s += `<g transform="translate(${n2(sw)} 0)">` + [[-300, -660, 170], [-120, -720, 200], [90, -730, 210], [280, -670, 170], [-420, -600, 120], [420, -610, 120], [0, -640, 230]].map(([x, y, r], i) =>
    `<ellipse cx="${x}" cy="${y}" rx="${n2(r * 1.35)}" ry="${n2(r * .62)}" fill="${["#3F8F3A", "#4C9E40", "#3A8434"][i % 3]}" stroke="#25602A" stroke-width="6"/>`).join("")
    + [...Array(16)].map((_, i) => `<ellipse cx="${n2(-480 + h603(i, 3) * 960)}" cy="${n2(-760 + h603(i, 4) * 200)}" rx="${n2(40 + 30 * h603(i, 5))}" ry="18" fill="#6ABF50" opacity=".55"/>`).join("") + `</g>`;
  return `<g transform="scale(${k})">${s}</g>`; }
BG.garden603 = () => { let s = `<rect x="-200" y="-120" width="2320" height="900" fill="url(#e57Sky)"/>`;
  s += `<circle cx="420" cy="110" r="230" fill="url(#e603Sun)"/>`;
  s += sunTex603(420, 110, 98, window._T || 0, { halo: .4 });   /* fix pass 12 Dec: the textured Sun */
  s += [[1250, 60, 1.3], [1850, 140, .9]].map(([x, y, k]) => TF(x, y, k, `<g fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="110" ry="44"/><ellipse cx="70" cy="-24" rx="70" ry="44"/><ellipse cx="-60" cy="-14" rx="60" ry="36"/></g>`)).join("");
  // the school block: two storeys, the corridors with blue railings, windows, a red-brown roof edge (P5 EP7's school, the same garden)
  s += `<rect x="640" y="200" width="1500" height="460" fill="#F3E4C4" stroke="#C9B48E" stroke-width="6"/><rect x="620" y="180" width="1540" height="34" fill="#B8573A"/>`;
  for (const y of [250, 460]) { s += `<rect x="640" y="${y + 140}" width="1500" height="18" fill="#D9C9A4"/>` + [...Array(13)].map((_, i) => `<rect x="${680 + i * 110}" y="${y}" width="74" height="96" rx="6" fill="#9CC9EC" stroke="#6E9AC0" stroke-width="5"/><path d="M${717 + i * 110} ${y} V${y + 96}" stroke="#6E9AC0" stroke-width="3"/>`).join("")
    + `<path d="M640 ${y + 112} H2140" stroke="#3A7AC8" stroke-width="8"/>` + [...Array(30)].map((_, i) => `<path d="M${650 + i * 50} ${y + 112} V${y + 140}" stroke="#3A7AC8" stroke-width="5"/>`).join(""); }
  // the hedge and the lawn
  s += `<rect x="-200" y="640" width="2320" height="560" fill="url(#e57Lawn)"/>` + [...Array(30)].map((_, i) => `<circle cx="${-200 + i * 80}" cy="${646 + 10 * Math.sin(i * 1.7)}" r="${48 + 10 * (i % 3)}" fill="${i % 2 ? "#3E8A36" : "#4F9A3E"}" stroke="#2A6228" stroke-width="4"/>`).join("")
    + `<rect x="-200" y="660" width="2320" height="40" fill="#3E8A36"/>` + [...Array(40)].map((_, i) => `<path d="M${-180 + h603(i, 11) * 2280} ${n2(760 + h603(i, 12) * 420)} l-6 -16 m6 16 l6 -14" stroke="#4E9A34" stroke-width="4" fill="none"/>`).join("");
  // the brick-edged garden bed with seedlings, set back on the right
  s += `<path d="M1300 780 H2080 L2120 850 H1260Z" fill="url(#e57Soil)" stroke="#9A4A2A" stroke-width="10" stroke-linejoin="round"/>` + [...Array(9)].map((_, i) => `<rect x="${1268 + i * 96}" y="846" width="88" height="28" rx="4" fill="#C0603A" stroke="#8A3E22" stroke-width="4"/>`).join("")
    + [[1420, 786], [1640, 782], [1860, 786]].map(([x, y]) => `<path d="M${x} ${y} q-24 -50 -8 -92 M${x} ${y} q16 -42 42 -66 M${x} ${y} q-8 -34 -42 -50" stroke="#3E8A36" stroke-width="9" fill="none" stroke-linecap="round"/>`).join("");
  s += TF(40, 900, 1, rainTree603(1));
  return s; };
window.BG_OBST = window.BG_OBST || {};
// where things stand in the garden (world): the sapling's pot, the soil bag
const POT603 = [1060, 1000], BAG603 = [1330, 1004];

/* ================================================================ Basil's potted rain tree sapling ================================================================ */
const POTH603 = 170;
const SAPLEAF603 = [150, -455];   // the leaf the ZOOM IN! dives onto (the tip of the right branch's leaf), from the pot's base
function sapling603(t, o = {}) { const heap = clamp(o.heap || 0), wet = clamp(o.wet || 0), lean = o.lean || 0, sun = clamp(o.sun || 0), sw = 2.5 * Math.sin(t * 1.2) + lean;
  const sY = -POTH603 - 14; let s = `<ellipse cx="0" cy="6" rx="150" ry="16" fill="${INK603}" opacity=".2"/>`;
  s += `<path d="M-86 0 L-110 ${-POTH603} H110 L86 0Z" fill="url(#e603Pot)" stroke="#7A3A1C" stroke-width="6" stroke-linejoin="round"/><rect x="-124" y="${-POTH603 - 28}" width="248" height="34" rx="8" fill="#D97A4C" stroke="#7A3A1C" stroke-width="6"/>`
    + `<path d="M-92 ${-POTH603 + 40} Q0 ${-POTH603 + 54} 92 ${-POTH603 + 40}" stroke="#F2A27A" stroke-width="6" fill="none" opacity=".6"/>`;
  const soilC = wet > .5 ? "#3A2414" : "#5E3E26";
  s += `<ellipse cx="0" cy="${sY + 4}" rx="108" ry="16" fill="${soilC}" stroke="#2E1E10" stroke-width="4"/>`;
  if (heap > .02) { const hh = 74 * heap; s += `<path d="M-118 ${sY + 6} Q-90 ${n2(sY - hh * .7)} -10 ${n2(sY - hh)} Q80 ${n2(sY - hh * .8)} 118 ${sY + 6}Z" fill="#6E4A2C" stroke="#2E1E10" stroke-width="5"/>`
    + [...Array(9)].map((_, i) => `<circle cx="${n2(-80 + 160 * h603(i, 21))}" cy="${n2(sY - hh * .3 * h603(i, 22) - 4)}" r="${n2(5 + 4 * h603(i, 23))}" fill="${i % 2 ? "#3A2616" : "#8E6A48"}"/>`).join("")
    + (heap > .6 ? [...Array(5)].map((_, i) => `<circle cx="${n2(-130 + 30 * i)}" cy="${n2(sY + 20 + 8 * (i % 2))}" r="6" fill="#6E4A2C"/>`).join("") : ""); }
  if (wet > .02) s += OP(wet, [...Array(5)].map((_, i) => `<ellipse cx="${n2(-70 + 35 * i)}" cy="${n2(sY + 2 + 4 * (i % 2))}" rx="12" ry="4" fill="#9FD6FF" opacity=".8"/>`).join(""));
  // the trunk and the branches (the crown sways a little; o.lean tips it)
  const top = sY - 300, tr = (y) => sw * (sY - y) / 300;
  s += `<path d="M-9 ${sY} C-6 ${sY - 120} ${n2(tr(sY - 200) - 6)} ${sY - 220} ${n2(tr(top))} ${top} L${n2(tr(top) + 6)} ${top} C${n2(tr(sY - 200) + 6)} ${sY - 220} 7 ${sY - 120} 10 ${sY}Z" fill="#8A6244" stroke="#4E3424" stroke-width="5"/>`;
  const BR = [[sY - 170, -1, 120, -150], [sY - 210, 1, 130, -30], [sY - 255, -1, 110, -120], [sY - 280, 1, 100, -55], [top + 4, 0, 90, -90]];
  const lc = sun > .02 ? "#5CC04A" : "#4FA83E";
  BR.forEach(([y, sd, L, a], i) => { const x0 = tr(y), bx = x0 + sd * L * .55, by = y - L * .35;
    if (sd) s += `<path d="M${n2(x0)} ${n2(y)} Q${n2(x0 + sd * L * .3)} ${n2(y - 10)} ${n2(bx)} ${n2(by)}" stroke="#7A5A40" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    const lx = sd ? bx : x0, ly = sd ? by : y; [-30, 0, 30].forEach((da, j) => { s += rainLeaf603(lx, ly, a + da + 4 * Math.sin(t * 1.5 + i + j), 120 + 20 * ((i + j) % 2), { col: lc }); }); });
  if (sun > .02) s += OP(sun * (.5 + .2 * Math.sin(t * 3)), `<ellipse cx="${n2(tr(top))}" cy="${top + 10}" rx="230" ry="150" fill="url(#e603Glow)"/>`);
  return s; }

/* ================================================================ the bag of garden soil, the trowel, the held props ================================================================ */
function soilBag603(t, o = {}) { const open = o.open === undefined ? 1 : clamp(o.open);
  let s = `<ellipse cx="0" cy="6" rx="130" ry="14" fill="${INK603}" opacity=".2"/><path d="M-110 0 L-118 -210 Q-120 -236 -96 -240 H96 Q120 -236 118 -210 L110 0Z" fill="url(#e603Bag)" stroke="#24401A" stroke-width="6" stroke-linejoin="round"/>`;
  s += `<rect x="-86" y="-176" width="172" height="112" rx="14" fill="#FFF4D6" stroke="#24401A" stroke-width="4"/>` + T(0, -132, "GARDEN", 30, "#4A3018") + T(0, -94, "SOIL", 34, "#4A3018")
    + `<path d="M-50 -40 q30 -30 60 -6 q-34 18 -60 6Z" fill="#6ABF50" stroke="#24401A" stroke-width="3"/>`;
  if (open > .5) s += `<path d="M-110 -236 Q-60 -262 0 -252 Q60 -264 110 -236 L104 -220 H-104Z" fill="#4A2E1C" stroke="#24401A" stroke-width="5"/>` + [...Array(6)].map((_, i) => `<circle cx="${-70 + 28 * i}" cy="${-244 - 6 * (i % 2)}" r="7" fill="#7A5234"/>`).join("")
    + `<path d="M-118 -214 Q-130 -240 -100 -250 M118 -214 Q130 -240 100 -250" stroke="#3E6A26" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  else s += `<path d="M-118 -236 H118 L112 -262 H-112Z" fill="#5E8A3A" stroke="#24401A" stroke-width="5" stroke-linejoin="round"/><path d="M-112 -262 H112" stroke="#24401A" stroke-width="4"/>`;
  return s; }
// the trowel, pointing right (+x) from its handle's end (origin); about 240 long
function trowel603(o = {}) { const soil = clamp(o.soil === undefined ? 1 : o.soil);
  let s = `<rect x="0" y="-12" width="96" height="24" rx="12" fill="#E8B040" stroke="${INK603}" stroke-width="5"/><rect x="92" y="-6" width="34" height="12" fill="#AEB8C2" stroke="${INK603}" stroke-width="4"/>`
    + `<path d="M122 -26 Q210 -40 250 0 Q210 40 122 26Z" fill="#C9D2DC" stroke="${INK603}" stroke-width="5" stroke-linejoin="round"/><path d="M140 -12 Q200 -18 230 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`;
  if (soil > .02) s += `<path d="M130 -20 Q180 ${n2(-20 - 40 * soil)} 236 -6 Q190 -14 130 -20Z" fill="#6E4A2C" stroke="#2E1E10" stroke-width="4"/>` + [0, 1, 2, 3].map((i) => `<circle cx="${150 + 22 * i}" cy="${n2(-24 - 18 * soil * Math.sin((i + .5) / 4 * Math.PI))}" r="6" fill="${i % 2 ? "#3A2616" : "#8E6A48"}"/>`).join("");
  return s; }
// Basil's SITTING (talking) painting: his paws meet in front of his tummy (sprite px about 440..530, 470..520): the trowel held there, its
// scoop out to the side (+x in the sprite; a flipped Basil holds it to the other side), o.tip(t) 0 level .. 1 tipped down over the pot
function heldTrowel603(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const tip = typeof o.tip === "function" ? o.tip(t) : (o.tip || 0), soil = typeof o.soil === "function" ? o.soil(t) : (o.soil === undefined ? 1 : o.soil);
  /* fix pass 12 Dec (the teacher's pour rule): the trowel is lifted (o.dx, o.dy) so its blade reaches over the pot's rim, and as it tips the
     soil slides off the LOW end (the blade's tip) and falls in a curve onto the pot's soil (o.fall(t): 0..1 the fall, < 0 none); it used
     to tip below the rim and the soil just vanished */
  const AM = o.amax || 38, A = (-8 + AM * tip) * Math.PI / 180, X0 = 470 + (o.dx || 0), Y0 = 520 + (o.dy || 0), f = typeof o.fall === "function" ? o.fall(t) : -1;
  let cr = ""; if (f >= 0) { const tx = X0 + 238 * Math.cos(A) + 6 * Math.sin(A), ty = Y0 + 238 * Math.sin(A) - 6 * Math.cos(A);
    for (let i = 0; i < 7; i++) { const u = clamp(f * 1.35 - i * .055); if (u <= 0 || u >= 1) continue;
      cr += `<circle cx="${n2(tx - 10 + 14 * hash(i, 41) + 26 * u)}" cy="${n2(ty + 4 + (o.drop || 130) * u * u)}" r="${n2(6 + 5 * hash(i, 43))}" fill="${i % 2 ? "#3A2616" : "#6E4A2C"}" opacity="${n2(1 - Math.max(0, u - .85) / .15)}"/>`; } }
  return `<g transform="translate(${X0} ${Y0}) rotate(${n2(-8 + AM * tip)})">${trowel603({ soil })}</g>` + cr; }; }
// the small watering can in the same paws (hotel.js wateringCan, mirrored so its spout points to +x, at the pot), o.pour(t) 0..1 (tilts and pours)
function heldCan603(o = {}) { return (name, t) => { if (!/^basil_sit_/.test(name)) return ""; const pour = typeof o.pour === "function" ? o.pour(t) : (o.pour || 0);
  /* fix pass 12 Dec (the teacher's pour rule: water leaves from the LOWEST point and falls in a curve): the can tips forward until its spout
     points down (the rose below the spout's root), lifted to chest height so the rose is above the pot's rim; the water is drawn outside the
     tilted can, so it leaves the rose and falls straight down in a curving stream (hotel.js's own drops tilted with the can and left from
     a rose that was the can's highest point, below the rim) */
  const tl = 12 + 34 * pour, th = -tl * Math.PI / 180, X = -20 - 104 * Math.cos(th) + 81 * Math.sin(th), Y = -40 - 104 * Math.sin(th) - 81 * Math.cos(th);
  let w = ""; if (pour > .05) { const k = clamp((pour - .05) / .4);
    w += `<path d="M${n2(X - 4)} ${n2(Y + 6)} Q${n2(X - 28)} ${n2(Y + 8)} ${n2(X - 32)} ${n2(Y + 34)}" stroke="#6FC3FF" stroke-width="${n2(9 * k)}" fill="none" stroke-linecap="round" opacity=".8"/>`
      + `<ellipse cx="${n2(X - 32)}" cy="${n2(Y + 36)}" rx="${n2(14 + 6 * Math.sin(t * 9))}" ry="4" fill="none" stroke="#BFE6F7" stroke-width="3" opacity="${n2(.8 * k)}"/>`;   // it lands on the soil
    for (let i = 0; i < 6; i++) { const u = ((t * 2.6 + i / 6) % 1), x = X - 6 - 30 * Math.sqrt(u) - 5 * hash(i, 31), y = Y + 8 + 24 * u * u + 4 * u;
      w += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="6" ry="${n2(8 + 5 * u)}" fill="#6FC3FF" opacity="${n2(k * (1 - u * .4))}"/>`; } }
  return `<g transform="translate(${500 + (o.dx || 0)} ${540 + (o.dy || 0)}) scale(-1.05 1.05)">${wateringCan(tl, 0, t)}${w}</g>`; }; }   // mirrored: the spout (and the water) toward the pot at his right

/* ================================================================ the willow of the story, the five years, the mass bars ================================================================ */
// a platform scale (origin its foot's middle; 420 wide, 70 tall) with a small dial at the front (no numbers)
function scale603(t, o = {}) { const a = o.needle === undefined ? 0 : o.needle;
  return `<rect x="-210" y="-70" width="420" height="62" rx="16" fill="#D7DEE6" stroke="${INK603}" stroke-width="6"/><rect x="-220" y="-82" width="440" height="20" rx="8" fill="#AEB8C4" stroke="${INK603}" stroke-width="5"/>`
    + `<circle cx="0" cy="-38" r="24" fill="#fff" stroke="${INK603}" stroke-width="4"/><path d="M0 -38 L${n2(18 * Math.sin(a))} ${n2(-38 - 18 * Math.cos(a))}" stroke="#E1251B" stroke-width="4" stroke-linecap="round"/>`
    + `<rect x="-190" y="-10" width="40" height="12" rx="4" fill="${INK603}"/><rect x="150" y="-10" width="40" height="12" rx="4" fill="${INK603}"/>`; }
// the willow (origin the scale's foot): a big pot of soil on the scale, a willow growing in it (o.g 0..1), long thin leaves hanging in strands
function willow603(t, o = {}) { const g = clamp(o.g === undefined ? 1 : o.g), H = lerp(130, 620, g), sw = 3 * Math.sin(t * 1.1), base = -82, pH = 200;
  let s = scale603(t, { needle: .4 + 1.3 * g });
  s += `<path d="M-150 ${base} L-176 ${base - pH} H176 L150 ${base}Z" fill="url(#e603Pot)" stroke="#7A3A1C" stroke-width="6" stroke-linejoin="round"/><rect x="-190" y="${base - pH - 30}" width="380" height="36" rx="10" fill="#D97A4C" stroke="#7A3A1C" stroke-width="6"/>`
    + `<ellipse cx="0" cy="${base - pH - 12}" rx="170" ry="18" fill="#5E3E26" stroke="#2E1E10" stroke-width="4"/>`;
  const y0 = base - pH - 14, top = y0 - H, w = lerp(6, 26, g);
  s += `<path d="M${n2(-w)} ${y0} C${n2(-w * .8)} ${n2(y0 - H * .5)} ${n2(sw - w * .4)} ${n2(top + H * .2)} ${n2(sw)} ${n2(top)} C${n2(sw + w * .4)} ${n2(top + H * .2)} ${n2(w * .8)} ${n2(y0 - H * .5)} ${n2(w)} ${y0}Z" fill="#8A6244" stroke="#4E3424" stroke-width="5"/>`;
  const nb = Math.round(lerp(3, 9, g)), R = lerp(60, 330, g);
  for (let i = 0; i < nb; i++) { const u = (i + .5) / nb, ax = (u - .5) * 2 * R, ay = top + H * .08 + Math.abs(u - .5) * R * .5, L = lerp(60, 380, g) * (1 - .35 * Math.abs(u - .5) * 2), ph = Math.sin(t * 1.3 + i) * 6;
    s += `<path d="M${n2(sw)} ${n2(top + 10)} Q${n2(ax * .6 + sw)} ${n2(top - 30 * g)} ${n2(ax + sw)} ${n2(ay)}" stroke="#7A5A40" stroke-width="${n2(lerp(3, 9, g))}" fill="none" stroke-linecap="round"/>`
      + `<path d="M${n2(ax + sw)} ${n2(ay)} q${n2(ph)} ${n2(L * .5)} ${n2(ph * 2)} ${n2(L)}" stroke="#5DAE3E" stroke-width="${n2(lerp(4, 12, g))}" fill="none" stroke-linecap="round"/>`
      + [...Array(Math.round(lerp(2, 7, g)))].map((_, k) => { const v = (k + 1) / (lerp(2, 7, g) + 1); return `<ellipse cx="${n2(ax + sw + ph * 2 * v + 10)}" cy="${n2(ay + L * v)}" rx="${n2(lerp(6, 16, g))}" ry="${n2(lerp(3, 6, g))}" transform="rotate(60 ${n2(ax + sw + ph * 2 * v + 10)} ${n2(ay + L * v)})" fill="#7CC45A" stroke="#3E7E30" stroke-width="2"/><ellipse cx="${n2(ax + sw + ph * 2 * v - 10)}" cy="${n2(ay + L * v + 6)}" rx="${n2(lerp(6, 16, g))}" ry="${n2(lerp(3, 6, g))}" transform="rotate(-60 ${n2(ax + sw + ph * 2 * v - 10)} ${n2(ay + L * v + 6)})" fill="#6BB84E" stroke="#3E7E30" stroke-width="2"/>`; }).join(""); }
  if (o.q) s += TF(120, base - pH - 60, 1, `<circle r="46" fill="${P.sun}" stroke="${INK603}" stroke-width="6"/>` + T(0, 20, "?", 64, INK603));
  return s; }
// FIVE YEARS: five year boxes filling in turn (o.u 0..1)
function years603(t, o = {}) { const u = clamp(o.u === undefined ? 1 : o.u); let s = `<g filter="url(#dropS)"><rect x="-330" y="-120" width="660" height="240" rx="34" fill="#FFF8EA"/></g>` + T(0, -52, "FIVE YEARS", 52, INK603, { ls: 3 });
  for (let i = 0; i < 5; i++) { const k = clamp(u * 5 - i), x = -240 + i * 120; s += `<rect x="${x - 46}" y="-8" width="92" height="92" rx="16" fill="${k > .5 ? "#7CC45A" : "#EDE6D6"}" stroke="${INK603}" stroke-width="5"/>` + T(x, 56, String(i + 1), 46, k > .5 ? "#fff" : "#B9AE96"); }
  return s; }
// the mass bars: THE TREE (BEFORE short, AFTER o.tree tall) and THE SOIL (BEFORE and AFTER the same, o.soil shows them); about 1100 x 620
function massBars603(t, o = {}) { const tree = clamp(o.tree || 0), soil = clamp(o.soil || 0), H = 420, base = 190;
  let s = `<g filter="url(#drop)"><rect x="-560" y="-330" width="1120" height="660" rx="34" fill="#FFFDF6"/></g>` + `<path d="M-470 ${base} H500" stroke="${INK603}" stroke-width="7" stroke-linecap="round"/>`
    + `<path d="M-470 ${base} V-260" stroke="${INK603}" stroke-width="7" stroke-linecap="round"/>` + T(-500, -270, "MASS", 34, INK603, { a: "start" });
  const bar = (x, h, col, dk, lab, a = 1) => a <= .02 ? "" : OP(a, `<rect x="${x - 60}" y="${n2(base - h)}" width="120" height="${n2(h)}" rx="10" fill="${col}" stroke="${dk}" stroke-width="6"/>`) + T(x, base + 50, lab, 30, "#5A5470", { read: true });
  /* fix pass 12 Dec (audit): the heights as the real experiment: the soil (about 91 kg) stays a little heavier than the grown tree (about 77
     kg), the tree started tiny (about 2 kg); the grown bar glows and the two soil bars pulse together (never a still chart) */
  s += bar(-330, 16, "#8ED26E", "#2E7A28", "BEFORE") + bar(-170, lerp(16, 300, eio(tree)), "#4FA83E", "#2E6A1C", "AFTER", tree > 0 ? 1 : .25);
  if (tree >= 1) s += `<rect x="-230" y="${base - 300}" width="120" height="300" rx="10" fill="#E8FFB0" opacity="${n2(.18 + .14 * Math.sin(t * 3))}"/>` + TF(-80, base - 330 + 8 * Math.sin(t * 2.4), 1, `<path d="M0 -26 L20 0 H8 V24 H-8 V0 H-20Z" fill="#4FA83E" stroke="${INK603}" stroke-width="4" stroke-linejoin="round"/>`);
  s += bar(170, 356, "#9A6A44", "#5A3A20", "BEFORE", soil) + bar(330, 354, "#9A6A44", "#5A3A20", "AFTER", soil);
  if (soil >= 1) s += OP(.5 + .5 * Math.sin(t * 2.6), T(250, base - 380, "=", 60, "#5A3A20"));
  s += T(-250, base + 104, "THE TREE", 40, "#2E6A1C") + (soil > .02 ? OP(soil, T(250, base + 104, "THE SOIL", 40, "#5A3A20")) : "");
  return s; }
// the card pictures: 1..3 P4 EP2's (a sunlit leaf, a heap of soil, a watering can pouring), 0 the ring's: the willow in its pot and a "?"
function cardPic603(t, n) { if (n > 0) return cardPic02(t, n);
  return `<rect x="-300" y="-300" width="600" height="600" fill="#E6F2FF"/>` + TF(-40, 230, .5, willow603(t, { g: 1 })) + TF(150, -60, 1, `<circle r="76" fill="${P.sun}" stroke="${INK603}" stroke-width="8"/>` + T(0, 34, "?", 100, INK603)); }

/* ================================================================ the big leaf ================================================================ */
// origin its middle, pointing right; L its length. The outline from P4 EP2's leafD02 (its foot at the origin), centred
const LEAFD603 = (L) => `<path d="${leafD02(L)}" transform="translate(${n2(-L / 2)} 0)"/>`;
const leafPath603 = (L) => { const W = L * .46, x = -L / 2; return `M${n2(x)} 0 C${n2(x + L * .18)} ${n2(-W * 1.05)} ${n2(x + L * .72)} ${n2(-W * 1.0)} ${n2(x + L)} 0 C${n2(x + L * .74)} ${n2(W * .88)} ${n2(x + L * .2)} ${n2(W * .95)} ${n2(x)} 0Z`; };
// fix pass 12 Dec (audit: a still underside): a tiny opening that opens and closes (open 0..1: the lips part, the slit widens)
const tinyOpenA603 = (x, y, k = 1, rot = 0, op = 1) => { const a = 8 + 18 * op, b = 3 + 8 * op;
  return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${n2(k)})"><path d="M-46 0 C-46 -40 46 -40 46 0 C46 40 -46 40 -46 0Z" fill="#5FA83A" stroke="#2E6A2A" stroke-width="5"/><path d="M-36 0 C-30 -${n2(a)} 30 -${n2(a)} 36 0 C30 ${n2(a)} -30 ${n2(a)} -36 0Z" fill="#9ED86A" stroke="#2E6A2A" stroke-width="4"/><path d="M-26 0 C-14 -${n2(b)} 14 -${n2(b)} 26 0 C14 ${n2(b)} -14 ${n2(b)} -26 0Z" fill="#1E3A14"/></g>`; };
function leaf603(t, o = {}) { const L = o.L || 900, W = L * .46, x0 = -L / 2, glow = clamp(o.glow || 0), rays = clamp(o.rays || 0), trap = clamp(o.trap || 0), id = id603("lf"), under = !!o.under;
  let s = `<path d="M${n2(x0 - L * .16)} ${n2(L * .05)} L${n2(x0 + 6)} 0" stroke="#2C6A1C" stroke-width="${n2(L * .03)}" stroke-linecap="round"/>`;
  s += `<path d="${leafPath603(L)}" fill="url(#${under ? "e603LeafU" : "e603Leaf"})" stroke="#1F5A1A" stroke-width="${n2(L * .01 + 3)}"/><clipPath id="${id}"><path d="${leafPath603(L)}"/></clipPath><g clip-path="url(#${id})">`;
  // the veins
  s += `<path d="M${n2(x0)} 0 Q0 ${n2(-W * .05)} ${n2(-x0 - 10)} 0" stroke="${under ? "#E8F6D8" : "#A8E07E"}" stroke-width="${n2(L * .012 + 2)}" fill="none"/>`;
  for (let i = 1; i <= 6; i++) { const x = x0 + L * i / 7.2; s += [-1, 1].map((sd) => `<path d="M${n2(x)} 0 Q${n2(x + L * .06)} ${n2(sd * W * .3)} ${n2(x + L * .12)} ${n2(sd * W * .62)}" stroke="${under ? "#E8F6D8" : "#8ED26E"}" stroke-width="${n2(L * .006 + 1.5)}" fill="none" opacity=".85"/>`).join(""); }
  if (under) { // rows of tiny openings: small two-lipped slits scattered over the underside
    for (let i = 0; i < 46; i++) { const x = x0 + L * (.1 + .8 * h603(i, 31)), y = (h603(i, 32) - .5) * W * 1.3, r = h603(i, 33) * 60 - 30; s += tinyOpenA603(x, y, L / 2400, r, .6 + .4 * Math.sin(t * 1.6 + i * 1.3)); } }
  if (glow > .02) s += OP(glow * (.55 + .25 * Math.sin(t * 3)), `<ellipse cx="0" cy="0" rx="${n2(L * .45)}" ry="${n2(W * .6)}" fill="url(#e603Glow)"/>`)
    + OP(glow, [...Array(14)].map((_, i) => { const x = x0 + L * (.15 + .7 * h603(i, 41)), y = (h603(i, 42) - .5) * W * .9, k = .6 + .4 * Math.sin(t * 4 + i * 1.7); return `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(L * .012 * k + 2)}" fill="#E8FFB0" opacity="${n2(.6 * k)}"/>`; }).join(""));
  if (trap > .02) s += OP(trap, [...Array(9)].map((_, i) => { const x = x0 + L * (.2 + .6 * h603(i, 51)), y = (h603(i, 52) - .5) * W * .8, k = .5 + .5 * Math.sin(t * 5 + i); return `<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(L / 900 * (1 + .3 * k))})"><path d="M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6Z" fill="#FFF6B0" opacity="${n2(.5 + .5 * k)}"/></g>`; }).join(""));
  s += `</g>`;
  if (rays > .02) s += OP(rays, [...Array(5)].map((_, i) => { const u = ((t * .6 + i / 5) % 1), sx = x0 - L * .2 + i * L * .2, sy = -W * 2.4, ex = sx + L * .3, ey = -W * .2 + (i % 2) * W * .2;
    return `<path d="M${n2(sx)} ${n2(sy)} L${n2(ex)} ${n2(ey)}" stroke="#FFE36E" stroke-width="${n2(L * .022)}" stroke-linecap="round" opacity=".75"/><circle cx="${n2(lerp(sx, ex, u))}" cy="${n2(lerp(sy, ey, u))}" r="${n2(L * .016)}" fill="#FFF6B0"/>`; }).join(""));
  return s; }

/* ================================================================ one tiny opening close: carbon dioxide in, oxygen out ================================================================ */
function opening603(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#3E8A2E"/>`;
  for (let i = 0; i < 30; i++) { const x = (i % 6) * 360 - 60 + (Math.floor(i / 6) % 2) * 180, y = Math.floor(i / 6) * 260 - 80; s += `<path d="M${x} ${y} l170 30 l30 170 l-110 120 l-170 -20 l-50 -170z" fill="#5FAE40" stroke="#2E7A22" stroke-width="6"/>`; }
  s += tinyOpenA603(960, 560, 4.6, 0, .75 + .25 * Math.sin(t * 1.4));
  // the arrows low in the frame, clear of the key-word shelf (top right): carbon dioxide in from the lower left, oxygen out to the lower right
  const co = clamp(o.co || 0), ox = clamp(o.ox || 0);
  s += arrow518(130, 960, 740, 660, COC518, co, 46) + arrow518(1180, 660, 1790, 960, OXC518, ox, 46);
  /* fix pass 12 Dec (audit: static arrows): the gases keep drifting along their arrows, carbon dioxide in, oxygen out */
  for (let i = 0; i < 2; i++) { const q = (t * .4 + i / 2) % 1, f = Math.min(1, 4 * Math.sin(Math.PI * q));
    if (co > .9) s += OP(f, TF(lerp(230, 700, q), lerp(870, 640, q) - 50, 1, tag519("CARBON DIOXIDE", 30)));
    if (ox > .9) s += OP(f, TF(lerp(1220, 1700, q), lerp(640, 880, q) - 50, 1, tag519("OXYGEN", 32))); }
  return s; }
// a golden SUGAR chip (origin its middle; k its size)
const sugar603 = (k = 1) => `<g transform="scale(${n2(k)})"><path d="M-78 0 L-44 -44 H44 L78 0 L44 44 H-44Z" fill="#FFC83A" stroke="#8A5A00" stroke-width="6" stroke-linejoin="round"/><path d="M-50 -30 H30" stroke="#FFF0B0" stroke-width="7" stroke-linecap="round" opacity=".8"/>${T(0, 12, "SUGAR", 32, "#5A3A00")}</g>`;

/* ================================================================ the ride's ground inside the leaf ================================================================ */
// rideLeaf02's cells and light; at the bottom a vein bringing the water in from the left; at the bottom right a tiny opening (to the air)
function rideLeafIn603(t, o = {}) { const wt = clamp(o.water || 0), co = clamp(o.co || 0), sg = clamp(o.sugar || 0), ox = clamp(o.ox || 0);
  let s = rideLeaf02(t, {}) + `<path d="M-40 1010 C400 960 900 990 1300 1000" stroke="#7CC4F0" stroke-width="70" fill="none" opacity=".85"/><path d="M-40 1010 C400 960 900 990 1300 1000" stroke="#BFE8FF" stroke-width="30" fill="none" opacity=".8"/>`;
  if (wt > .02) for (let i = 0; i < 8; i++) { const u = ((t * .5 + i / 8) % 1), x = lerp(-40, 1280, u); s += OP(wt, wdrop515(x, 990 + 8 * Math.sin(u * 9), 16)); }
  s += `<g transform="translate(1620 820)"><ellipse rx="190" ry="80" fill="#2E7A22" stroke="#1F5A1A" stroke-width="8"/><path d="M-130 0 C-110 -46 110 -46 130 0 C110 46 -110 46 -130 0Z" fill="#14381A"/><path d="M-130 0 C-110 -46 110 -46 130 0" stroke="#8ED26E" stroke-width="10" fill="none"/></g>`;
  if (co > .02) for (let i = 0; i < 2; i++) { const u = ((t * .35 + i * .5) % 1); s += OP(co * Math.min(1, 2.5 * Math.sin(Math.PI * u)), TF(lerp(1620, 1180, u), lerp(800, 420, u) + 20 * i, 1, tag519("CARBON DIOXIDE", 34))); }
  if (sg > .02) [[620, 420], [980, 300], [1250, 520], [800, 660]].forEach(([x, y], i) => { const k = clamp(sg * 4 - i); if (k > .02) s += TF(x, y + 8 * Math.sin(t * 2 + i), spring(k, 0, .5) * .9, sugar603(1)); });
  if (ox > .02) for (let i = 0; i < 2; i++) { const u = ((t * .4 + i * .5) % 1); s += OP(ox * Math.min(1, 2.5 * Math.sin(Math.PI * u)), TF(lerp(1360, 1640, u) - 60 * i, lerp(560, 800, u), 1, tag519("OXYGEN", 36))); }
  return s; }

/* ================================================================ the side by side: what goes in, what comes out ================================================================ */
const sunIcon603 = (k = 1, t = 0) => TF(0, 0, k, sunTex603(0, 0, 58, t, { halo: .35 }));   /* fix pass 12 Dec: the textured Sun (was a flat icon) */
const sunIconOld603 = (k = 1) => `<g transform="scale(${n2(k)})"><circle r="44" fill="#FFC83A" stroke="#C98A00" stroke-width="5"/>${[...Array(8)].map((_, i) => { const a = i * Math.PI / 4; return `<path d="M${n2(58 * Math.cos(a))} ${n2(58 * Math.sin(a))} l${n2(20 * Math.cos(a))} ${n2(20 * Math.sin(a))}" stroke="#FFB52E" stroke-width="8" stroke-linecap="round"/>`; }).join("")}</g>`;
// a gas as a puff (no formula: P6 says "carbon dioxide" and "oxygen"): a coloured disc with a white cloud (fix pass 12 Dec: the old badges
// read "CO" and "O", carbon monoxide and an atom)
const gasIcon603 = (col, t = 0) => `<circle r="40" fill="${col}" stroke="${INK603}" stroke-width="5"/><g transform="translate(${n2(2 * Math.sin(t * 2))} 4)"><circle cx="-14" cy="4" r="12" fill="#fff"/><circle cx="2" cy="-6" r="15" fill="#fff"/><circle cx="17" cy="4" r="11" fill="#fff"/><rect x="-26" y="4" width="54" height="12" rx="6" fill="#fff"/></g>`;
function inOut603(t, o = {}) { const a = clamp(o.in === undefined ? 1 : o.in), b = clamp(o.out === undefined ? 1 : o.out), LX = 410, RX = 1470;
  /* fix pass 12 Dec (audit: still panels): the lines are arrows (into the leaf, out of the leaf) and what goes in or comes out keeps moving
     along them: water, carbon dioxide and light into the leaf; sugar and oxygen out */
  let s = `<path d="M${LX + 220} 560 H736 M1160 560 H${RX - 244}" stroke="${INK603}" stroke-width="7" stroke-linecap="round"/><path d="M720 540 L756 560 L720 580Z M${RX - 262} 540 L${RX - 226} 560 L${RX - 262} 580Z" fill="${INK603}"/>` + TF(960, 560, 1, leaf603(t, { L: 440, glow: .6, trap: .6 }));
  if (o.only === undefined) { const mv = (x0, x1, ph, icon, k) => { const q = (t * .45 + ph) % 1; return k > .5 ? OP(Math.min(1, 5 * Math.sin(Math.PI * q)), TF(lerp(x0, x1, q), 530, .5, icon)) : ""; };
    s += mv(LX + 240, 730, 0, wdrop515(0, 0, 30), a) + mv(LX + 240, 730, .33, gasIcon603(COC518, t), a) + mv(LX + 240, 730, .66, sunTex603(0, 0, 40, t, { halo: .2 }), a)
      + mv(1190, RX - 250, .1, sugar603(.5), b) + mv(1190, RX - 250, .6, gasIcon603(OXC518, t), b); }
  const panel = (x, head, col, k) => `<g filter="url(#drop)"><rect x="${x - 230}" y="230" width="460" height="660" rx="34" fill="#FFFDF6" opacity="${n2(.5 + .5 * k)}"/></g><rect x="${x - 230}" y="230" width="460" height="100" rx="34" fill="${col}"/>` + T(x, 300, head, 60, "#fff", { ls: 4 });
  s += (o.only === "out" ? "" : panel(LX, "IN", "#1F7FB0", a)) + (o.only === "in" ? "" : panel(RX, "OUT", "#C2410C", b));
  const row = (x, y, icon, lab, k, col) => OP(.35 + .65 * k, TF(x - 140, y + 6 * Math.sin(t * 2.2 + y * .02), 1, icon) + T(x + (lab.length > 8 ? 62 : 50), y + 14, lab, lab.length > 8 ? 31 : 40, col || INK603, { read: true }));
  if (o.only !== "out") s += row(LX, 420, wdrop515(0, 0, 34), "WATER", a, "#1F6FB0") + row(LX, 590, gasIcon603(COC518, t), "CARBON DIOXIDE", a) + row(LX, 770, sunIcon603(.8, t), "LIGHT", a, "#B8860B");
  if (o.only !== "in") s += row(RX, 470, sugar603(.62), "SUGAR", b, "#8A5A00") + row(RX, 690, gasIcon603(OXC518, t), "OXYGEN", b, "#06705A");
  return s; }

/* ================================================================ Pip's MY NOTES easel ================================================================ */
// THREE statements; the mistake is LINE 2 ("Leaves take in oxygen and give out carbon dioxide for photosynthesis."): "oxygen and give out" and
// "carbon dioxide" struck through in red, the green rewrite under it ("Leaves take in carbon dioxide and give out oxygen.", two rows); lines 1
// and 3 correct. Line 3 moves down when the rewrite opens under line 2.
const NTS603 = 46, NX603 = -650;
function easelP603(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK603, z = NTS603) => `<text x="${n2(x)}" y="${y}" font-family="${FAM603}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#2F6FD6"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 120 : 0, X = (str) => NX603 + tw(str, NTS603, 700, FAM603);
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  const y1 = -826;
  s += band(0, y1, 150) + num(1, y1 + 46) + row(NX603, y1 + 62, "Chlorophyll traps light") + row(NX603, y1 + 120, "for photosynthesis.");
  const y2 = y1 + 164, a0 = "Leaves take in ", a1 = "oxygen and give out", b1 = "carbon dioxide", b2 = " for photosynthesis.", xa = X(a0), xb = X(a0 + a1), xc = NX603, xd = X(b1);
  const gone = st > .5 ? "#8E86A8" : INK603;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150 + g) + num(2, y2 + 44) + row(NX603, y2 + 60, a0) + row(xa, y2 + 60, a1, gone)
    + row(xc, y2 + 118, b1, gone) + row(xd, y2 + 118, b2);
  if (st > .02) { const u1 = clamp(st * 2), u2 = clamp(st * 2 - 1);
    s += `<path d="M${n2(xa - 8)} ${y2 + 44} H${n2(xa - 8 + (xb - xa + 16) * u1)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + (u2 > .02 ? `<path d="M${n2(xc - 8)} ${y2 + 102} H${n2(xc - 8 + (xd - xc + 16) * u2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` : ""); }
  if (fx > .02) { const f1 = "Leaves take in carbon dioxide", f2 = "and give out oxygen.", fz = 42, w = tw(f1, fz, 700, FAM603), cid = id603("pfx"), u1 = clamp(fx * 1.6), u2 = clamp((fx - .6) / .4);
    s += `<clipPath id="${cid}a"><rect x="${NX603 - 40}" y="${y2 + 136}" width="${n2(u1 * (w + 120))}" height="62"/></clipPath><clipPath id="${cid}b"><rect x="${NX603 - 40}" y="${y2 + 194}" width="${n2(u2 * (w + 120))}" height="62"/></clipPath>`
      + `<g clip-path="url(#${cid}a)"><path d="M${NX603 + 4} ${y2 + 154} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX603 + 40}" y="${y2 + 184}" font-family="${FAM603}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`
      + `<g clip-path="url(#${cid}b)"><text x="${NX603 + 40}" y="${y2 + 242}" font-family="${FAM603}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f2)}</text></g>`; }
  const y3 = y2 + 164 + g;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 150) + num(3, y3 + 44) + row(NX603, y3 + 60, "The soil gives a plant water") + row(NX603, y3 + 118, "and mineral salts.");
  // the doodles (right column): 1 a leaf with light rays; 2 a leaf with two arrows (before the fix: OXYGEN in, CARBON DIOXIDE out; after it
  // cross-fades to CARBON DIOXIDE in, OXYGEN out); 3 a root in soil with water drops
  const bx = 470, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 76})">` + TF(0, 10, 1, leaf603(t, { L: 150 })) + [0, 1, 2].map((i) => `<path d="M${-90 + i * 30} -70 L${-40 + i * 30} -16" stroke="#F2B21D" stroke-width="7" stroke-linecap="round"/>`).join("") + `</g>`;
  const ar = (x0, y0, x1, y1, col) => arrow518(x0, y0, x1, y1, col, 1, 16);
  s += `<g transform="translate(${bx} ${y2 + 70})">` + TF(0, 0, 1, leaf603(t, { L: 150 }))
    + OP(1 - sw, ar(-210, -50, -90, -8, OXC518) + ar(90, -8, 210, -50, COC518) + T(-200, -72, "OXYGEN", 30, "#06705A") + T(150, -72, "CARBON DIOXIDE", 28, "#5A4A8A"))
    + OP(sw, ar(-210, -50, -90, -8, COC518) + ar(90, -8, 210, -50, OXC518) + T(-160, -72, "CARBON DIOXIDE", 28, "#5A4A8A") + T(190, -72, "OXYGEN", 30, "#06705A")) + `</g>`;
  s += `<g transform="translate(${bx} ${y3 + 76})"><rect x="-90" y="-20" width="180" height="70" rx="10" fill="#7A5236"/><path d="M0 -40 V30 M0 0 L-40 36 M0 10 L40 40" stroke="#FBF6E8" stroke-width="8" stroke-linecap="round"/><path d="M0 -40 V-70" stroke="#4FA83E" stroke-width="9" stroke-linecap="round"/>` + wdrop515(-60, 6, 12) + wdrop515(56, 0, 12) + `</g>`;
  const Hh = 790 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK603}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="${-930 + Hh + 30}" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${Hh}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#DCEBFF"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#2F6FD6", { a: "start", ls: 5 }) + s; }
