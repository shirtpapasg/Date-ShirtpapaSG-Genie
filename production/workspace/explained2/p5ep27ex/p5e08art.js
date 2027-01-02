// p5e08art.js: P5 EP8 Explained "A New Plant Moves In: Competition, Resources, Graph Trends | Where Did the Other Plants Go? | P5 EP8"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e07art.js (pot57, leaf57), p5e05art.js (bulbul55, seedling55,
// needIcon55, pot55, BG.park55), p5e04art.js (leaf54) and ep02art.js (BG.cor02 the HDB corridor, dropBack02 / dropFront02 the water drop
// round the riders). Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). The plants have NO face;
// the volunteers are code art people in plain shirts (no logos) who never speak. Every name ends in 58 (EP5's lesson: a new name can clash
// with an older art file and stop the page loading).
//   crowdPot58      a small pot crammed with seedlings, leaves overlapping (origin = the pot's foot); heldSeedling58 the one more seedling in
//                   Pip's talking painting's paws (lib.js buddy0 o.held: drawn inside the painting, so his mouth still moves)
//   potRow58        the payoff: the seedlings in a row of small pots, one each, leaves spread out; heldCan58 a small watering can in Pip's
//                   talking painting's paws (o.pour: drops falling from the spout)
//   leafC58         one leaf of plant C: oval, pointed, three curved veins from the base (Koster's curse, the Activity Book's example)
//   plantC58        PLANT C (origin = the foot; about 420 tall at k 1): a leafy shrub of upright shoots, big veined leaves in pairs, small white
//                   flower clusters at the tips, small dark-purple juicy berries (o.flowers, o.berries, o.g growth); PC58 = its tall shoot
//                   (for the red trace)
//   nativeShrub58   the plants that grew there first (origin = the foot; about 230 tall): kind 0 a round shrub of small dark leaves with
//                   pink flowers, 1 a glossy oval-leaved shrub, 2 a fern clump; o.fade 0..1 (shrinks and fades: nothing dies on screen)
//   berryC58 / berryCluster58 / berryCut58   one small dark-purple berry; a bunch on a twig; one berry cut open: MANY tiny seeds (BC58 its outline)
//   seedC58         a young plant C seedling (two pairs of veined leaves)
//   BG.plot58       the nature-park plot (world -192..2112 x -108..1188): the sky, a far tree line, the lawn, the soil plot behind a low wooden
//                   fence (the plants are drawn per shot: plotPlants58)
//   plotPlants58    the plants on the plot: the natives at NAT58 (o.fade), plant C at its edge (o.c) or plant C everywhere (o.many)
//   plotTop58       the plot seen from above: native shrubs as round crowns, plant C seedlings popping up scattered at RANDOM (o.pop)
//   graph58         THE GRAPH (bench 1.7): axes NUMBER OF PLANTS and TIME (WEEKS) with units and ticks; plot A a flat dotted line at 10; plot
//                   B's other plants 10, 9, 7, 4, 2 and plant C 0, 3, 8, 15, 22 at weeks 0, 3, 6, 9, 12; each line drawn true to the numbers
//                   (o.a / o.b / o.c 0..1 drawn), a small key; no numbered markers, no arrows on the lines; GX58 / GY58 map weeks / plants
//   person58        a volunteer (code art, plain shirt, no logo): o.act "pull" (pulling out a plant C) or "plant" (crouching, planting a sapling)
//   sapling58       a young native sapling
//   rainCloud58, rideLeaves58, rideSoil58, rootPair58   the ride's sets (rain clouds over the plot; falling past plant C's wide leaves, the
//                   small plants in its shade; the soil: plant C's many roots crowding round the natives' few roots; two thick roots)
//   cardPic58       the three card pictures (1 MORE: THEY HELP EACH OTHER, 2 FEWER, 3 THE SAME) and 0 the lock-in ring's picture
//   easelM58        Momo's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 and 2 correct (syllabus wording), 3 the mistake "The plants
//                   compete for food, water and space." (o.strike: red through "food,"; o.fix: the green rewrite "water, sunlight, mineral salts
//                   and space." under it); o.lit = [l1, l2, l3]
// THE SCIENCE IN THE PICTURES (the script's science checks): plant C grows faster than the plants around it and grows well in sunny and shaded
// areas; it has many small juicy fruits, each with many tiny seeds, eaten by birds that drop the seeds all over the land (seed dispersal by
// animals; the seedlings come up scattered at random); plants compete for WATER, SUNLIGHT, MINERAL SALTS and SPACE (never food: plants make
// their own food); plant C's wide leaves shade the small plants, its many roots take in more water and mineral salts; the graph is drawn true
// to the bench 1.7 numbers (the other plants' line goes DOWN, plant C's goes UP, plot A stays flat); the natives shrink and fade, never shown
// dead; forest restoration removes plant C and replants the plants that grew there first, which grow back.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e58Sky", [[0, "#62B8F4"], [.7, "#C2E7FF"], [1, "#EAF8FF"]]) + lg("e58Lawn", [[0, "#9ED46C"], [1, "#62A846"]]) + lg("e58Soil", [[0, "#7E5636"], [1, "#523420"]])
  + lg("e58LeafC", [[0, "#7CC25A"], [1, "#3F8A34"]], 1, 0) + lg("e58Rain", [[0, "#5E6E8E"], [.6, "#93A6C4"], [1, "#C8D6EA"]]) + lg("e58Deep", [[0, "#5A3A22"], [1, "#2E1C10"]])
  + lg("e58Can", [[0, "#5EC2E8"], [1, "#2A86B8"]], 1, 0) + lg("e58Shirt", [[0, "#5FB04E"], [1, "#3E8A36"]], 1, 0)
  + `<radialGradient id="e58Berry" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#9A7AC8"/><stop offset=".5" stop-color="#4A2A6E"/><stop offset="1" stop-color="#24123A"/></radialGradient>`
  + `<radialGradient id="e58Flesh" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="#E8D2F2"/><stop offset="1" stop-color="#B48ACC"/></radialGradient>`
  + `<radialGradient id="e58Shade" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#14301A" stop-opacity=".5"/><stop offset="1" stop-color="#14301A" stop-opacity="0"/></radialGradient>`)(window.XDEFSE4C);
const INK58 = "#2B2147";
const h58 = (i, s = 1) => hash(i, s);
const pts58 = (P) => P.map(([x, y], i) => (i ? "L" : "M") + n2(x) + " " + n2(y)).join(" ");

/* ================================================================ the seedlings and the pots ================================================================ */
// the crammed pot (origin = the pot's foot; pot57: 292 wide, the soil top at y -226): nine seedlings squeezed in, their leaves overlapping
const CRAM58 = [[-104, 0, .95, -16], [-76, 10, 1.15, -6], [-48, -4, 1.0, 4], [-20, 8, 1.2, -3], [8, -2, 1.05, 8], [36, 6, .95, 12], [64, 0, 1.1, 6], [96, 8, .95, 16], [-90, 18, .8, -20], [-34, 20, .85, -8], [22, 22, .9, 10], [80, 20, .85, 18]];
function crowdPot58(t, o = {}) { let s = pot57(t, {});
  const sq = o.squish ? 1 + .06 * Math.sin(t * 14) * Math.exp(-((t - o.squish) % 2.6) * 2) : 1;
  CRAM58.forEach(([x, y, g, r], i) => { s += TF(x * sq, -226 + y * .3, 1, `<g transform="rotate(${n2(r + 3 * Math.sin(t * 1.7 + i))})">${seedling55(g * .82, { t, ph: i })}</g>`); });
  return s; }
// the one more seedling, held in Pip's talking painting's two paws (sprite pixels: the paws meet at about (565, 432)); its little root ball at
// the bottom; o.dip: it pushes down a little (the squeeze)
const heldSeedling58 = (o = {}) => (name, t) => { if (!/^pip_sit/.test(name)) return ""; const d = o.dip ? 14 * Math.max(0, Math.sin((t - o.dip) * 5)) * (t > o.dip ? 1 : 0) : 0;
  return `<g transform="translate(565 ${n2(470 + d)})"><ellipse cx="0" cy="0" rx="34" ry="24" fill="url(#e58Soil)" stroke="#3E2618" stroke-width="4"/><path d="M-10 14 q-6 18 -16 26 M8 16 q4 16 14 22" stroke="#F2E6CF" stroke-width="4" fill="none"/>${TF(0, -10, 1.05, seedling55(1, { t, ph: 3 }))}</g>`; };
// the payoff: a row of small pots, one seedling each, leaves spread out in the sun (origin = the middle pot's foot); o.n pots, o.gap
function potRow58(t, o = {}) { const n = o.n || 5, gap = o.gap || 250; let s = "";
  for (let i = 0; i < n; i++) { const x = (i - (n - 1) / 2) * gap; s += TF(x, 0, .9, pot55({ notag: 1 })) + TF(x, -118, 1.25, seedling55(1.1, { t, ph: i * 1.3 }));
    if (o.wet && i === n - 1) s += `<ellipse cx="${x}" cy="-118" rx="56" ry="9" fill="#3A2412" opacity=".7"/>`; }
  return s; }
// a small blue watering can in Pip's talking painting's paws (sprite pixels), the spout to the right; o.pour (a time): drops falling
const heldCan58 = (o = {}) => (name, t) => { if (!/^pip_sit/.test(name)) return ""; const tilt = o.pour !== undefined && t > o.pour ? 18 : 6;
  let s = `<g transform="translate(560 452) rotate(${tilt})"><path d="M-70 -50 L-60 40 H60 L70 -50Z" fill="url(#e58Can)" stroke="#1E5A80" stroke-width="6" stroke-linejoin="round"/><path d="M-60 -60 Q0 -130 60 -60" stroke="#1E5A80" stroke-width="12" fill="none"/>`
    + `<path d="M60 0 L190 -70 L196 -58 L70 18Z" fill="url(#e58Can)" stroke="#1E5A80" stroke-width="5"/><ellipse cx="196" cy="-66" rx="12" ry="18" fill="#9AD8F2" stroke="#1E5A80" stroke-width="4" transform="rotate(30 196 -66)"/></g>`;
  if (o.pour !== undefined && t > o.pour) for (let i = 0; i < 9; i++) { const u = ((t - o.pour) * 1.6 + i / 9) % 1; s += `<ellipse cx="${n2(770 + 20 * Math.sin(i * 2.1) + 30 * u)}" cy="${n2(400 + 320 * u)}" rx="6" ry="10" fill="#7FCFF5" stroke="#2A86B8" stroke-width="2" opacity="${n2(1 - u * .4)}"/>`; }
  return s; };

/* ================================================================ plant C ================================================================ */
// one leaf of plant C (origin = its stalk; along +x, length L): oval, pointed, three curved veins from the base, a soft fringe of hairs
const leafC58 = (L, o = {}) => { const W = L * .42, f = o.fill || "url(#e58LeafC)";
  return `<path d="M0 0 C${n2(L * .2)} ${n2(-W)} ${n2(L * .75)} ${n2(-W * .9)} ${n2(L)} 0 C${n2(L * .75)} ${n2(W * .9)} ${n2(L * .2)} ${n2(W)} 0 0Z" fill="${f}" stroke="#1F4E1C" stroke-width="${n2(Math.max(2, L * .025))}"/>`
    + `<path d="M${n2(L * .04)} 0 L${n2(L * .95)} 0 M${n2(L * .06)} 0 C${n2(L * .3)} ${n2(-W * .62)} ${n2(L * .7)} ${n2(-W * .5)} ${n2(L * .93)} ${n2(-W * .05)} M${n2(L * .06)} 0 C${n2(L * .3)} ${n2(W * .62)} ${n2(L * .7)} ${n2(W * .5)} ${n2(L * .93)} ${n2(W * .05)}" stroke="#CDEBB0" stroke-width="${n2(Math.max(1.5, L * .018))}" fill="none" opacity=".9"/>`
    + [...Array(6)].map((_, i) => `<path d="M${n2(L * (.2 + i * .12))} ${n2(-W * .1)} l${n2(L * .03)} ${n2(-W * .32)} M${n2(L * (.2 + i * .12))} ${n2(W * .1)} l${n2(L * .03)} ${n2(W * .32)}" stroke="#A8D88A" stroke-width="${n2(Math.max(1, L * .01))}" opacity=".6"/>`).join(""); };
const berryC58 = (r = 10) => `<circle r="${r}" fill="url(#e58Berry)" stroke="#1A0C2A" stroke-width="${n2(Math.max(1.5, r * .12))}"/><path d="M${n2(-r * .35)} ${n2(-r * .85)} l${n2(r * .35)} ${n2(r * .3)} l${n2(r * .35)} ${n2(-r * .3)}" stroke="#7A9A5A" stroke-width="${n2(Math.max(1.2, r * .12))}" fill="none"/><circle cx="${n2(-r * .35)}" cy="${n2(-r * .3)}" r="${n2(r * .22)}" fill="#fff" opacity=".45"/>`;
const flowerC58 = (r = 10) => [0, 1, 2, 3, 4].map((i) => `<ellipse cx="0" cy="${n2(-r * .55)}" rx="${n2(r * .32)}" ry="${n2(r * .55)}" transform="rotate(${i * 72})" fill="#FFFFFF" stroke="#C9C2D8" stroke-width="1.5"/>`).join("") + `<circle r="${n2(r * .22)}" fill="#F2D24A"/>`;
// plant C (origin = its foot); o.g 0..1 growth; o.flowers, o.berries; the stems' tips at PC58.tips (k 1, full growth)
const PC58 = { shoot: "M0 0 C6 -120 -10 -260 6 -420", tips: [[6, -420], [-110, -330], [120, -350], [-170, -220], [180, -230]] };
function plantC58(t, k = 1, o = {}) { const g = o.g === undefined ? 1 : clamp(o.g), sw = 2.5 * Math.sin(t * 1.2 + (o.ph || 0)); if (g <= .01) return "";
  let s = `<ellipse cx="0" cy="6" rx="${n2(190 * g)}" ry="${n2(22 * g)}" fill="${INK58}" opacity=".18"/><g transform="scale(${n2(k * (.35 + .65 * g))}) rotate(${n2(sw)})">`;
  const stems = [[0, 0, 6, -420], [-8, -40, -110, -330], [8, -50, 120, -350], [-10, -20, -170, -220], [10, -30, 180, -230]];
  stems.forEach(([x0, y0, x1, y1], i) => { s += `<path d="M${x0} ${y0} Q${n2((x0 + x1) / 2 + (i % 2 ? 30 : -30))} ${n2((y0 + y1) / 2)} ${x1} ${y1}" stroke="#6A5A3A" stroke-width="${i ? 9 : 13}" fill="none" stroke-linecap="round"/>`; });
  stems.forEach(([x0, y0, x1, y1], i) => { for (let j = 1; j <= 3; j++) { const u = j / 3.4, x = lerp(x0, x1, u), y = lerp(y0, y1, u), L = 120 - j * 18, a = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI;
    s += TF(x, y, 1, leafC58(L), a - 70 + 6 * Math.sin(t * 1.5 + i + j)) + TF(x, y, 1, leafC58(L), a + 70 - 6 * Math.sin(t * 1.4 + i + j)); } });
  PC58.tips.forEach(([x, y], i) => { if (o.flowers !== false) s += [[-14, -8], [10, -16], [0, 6], [18, 4]].map(([dx, dy]) => TF(x + dx, y + dy, 1, flowerC58(11))).join("");
    if (o.berries !== false) s += [[-22, 14], [-6, 22], [12, 18], [26, 10], [4, 34]].map(([dx, dy]) => TF(x + dx, y + dy + 10, 1, berryC58(9))).join(""); });
  return s + `</g>`; }
// a bunch of berries on a twig (origin = the twig's top), two leaves
function berryCluster58(t, k = 1) { let s = `<path d="M0 0 Q20 60 10 120" stroke="#6A5A3A" stroke-width="10" fill="none" stroke-linecap="round"/>` + TF(4, 30, 1, leafC58(150), -150) + TF(10, 40, 1, leafC58(140), -20);
  [[0, 130], [-30, 150], [30, 148], [-12, 176], [20, 180], [-40, 184], [42, 178], [0, 206], [-24, 210], [26, 212]].forEach(([x, y], i) => { s += `<path d="M10 118 L${x} ${y - 14}" stroke="#6A5A3A" stroke-width="3"/>` + TF(x, y, 1, berryC58(19)); });
  return TF(0, 0, k, s); }
// one berry cut open (origin = its centre, radius r): the purple skin, the pale flesh, MANY tiny seeds; BC58(r) its outline for the trace
const BC58 = (r) => ell53(0, 0, r * 1.12, r * 1.12);
function berryCut58(r = 200) { let s = `<circle r="${r}" fill="#3A1E58" stroke="#1A0C2A" stroke-width="${n2(r * .03)}"/><circle r="${n2(r * .9)}" fill="url(#e58Flesh)"/>`;
  for (let i = 0; i < 260; i++) { const a = h58(i, 11) * Math.PI * 2, rr = Math.sqrt(h58(i, 12)) * r * .82; s += `<ellipse cx="${n2(rr * Math.cos(a))}" cy="${n2(rr * Math.sin(a))}" rx="${n2(r * .022)}" ry="${n2(r * .015)}" transform="rotate(${n2(h58(i, 13) * 180)} ${n2(rr * Math.cos(a))} ${n2(rr * Math.sin(a))})" fill="#5A3A1E"/>`; }
  return s; }
// a young plant C seedling (origin = the soil point; about 110 tall at g 1)
const seedC58 = (g = 1, t = 0, ph = 0) => { if (g <= .01) return ""; const sw = 3 * Math.sin(t * 2 + ph);
  return `<g transform="scale(${n2(g)})"><path d="M0 0 Q4 -50 ${n2(sw)} -100" stroke="#5E7A3A" stroke-width="7" fill="none" stroke-linecap="round"/>` + TF(0, -50, 1, leafC58(60), -150) + TF(0, -50, 1, leafC58(60), -30) + TF(sw, -100, 1, leafC58(46), -120) + TF(sw, -100, 1, leafC58(46), -60) + `</g>`; };

/* ================================================================ the plants that grew there first ================================================================ */
function nativeShrub58(t, kind = 0, k = 1, o = {}) { const f = clamp(o.fade || 0), kk = k * lerp(1, .45, f), sw = 2 * Math.sin(t * 1.1 + kind * 1.7 + (o.ph || 0)); let s = "";
  if (kind === 0) { s += `<path d="M-8 0 L-6 -60 M8 0 L6 -60" stroke="#5E4A34" stroke-width="10"/>`;
    [[0, -150, 90], [-70, -110, 70], [70, -110, 70], [-40, -190, 60], [40, -195, 60], [0, -90, 70]].forEach(([x, y, r], i) => { s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${i % 2 ? "#2F7A3A" : "#3E8A44"}" stroke="#1E5A28" stroke-width="5"/>`; });
    for (let i = 0; i < 12; i++) s += `<circle cx="${n2(-90 + h58(i, 21) * 180)}" cy="${n2(-230 + h58(i, 22) * 170)}" r="9" fill="#E87AB0" stroke="#A8406E" stroke-width="2"/>`; }
  else if (kind === 1) { s += `<path d="M0 0 L0 -70" stroke="#6E5236" stroke-width="12"/>`;
    for (let i = 0; i < 16; i++) { const a = -150 + i * 20 + 6 * Math.sin(i), L = 110 - 20 * Math.abs(Math.cos(i)); s += TF(4 * Math.sin(i), -70 - 70 * h58(i, 31), 1, leaf54(L), a); } }
  else { for (let i = 0; i < 9; i++) { const a = (-160 + i * 17.5) * Math.PI / 180, L = 200 + 30 * Math.sin(i * 1.3), ex = L * Math.cos(a), ey = L * Math.sin(a) * .9, cx = ex * .45, cy = ey * .9 - 60;
      s += `<path d="M0 0 Q${n2(cx)} ${n2(cy)} ${n2(ex)} ${n2(ey)}" stroke="#3E8A34" stroke-width="6" fill="none"/>`;
      for (let j = 1; j < 9; j++) { const u = j / 9, px = 2 * (1 - u) * u * cx + u * u * ex, py = 2 * (1 - u) * u * cy + u * u * ey, w = 26 * (1 - u * .7); s += `<path d="M${n2(px)} ${n2(py)} l${n2(-w * .6)} ${n2(-w)} M${n2(px)} ${n2(py)} l${n2(w * .7)} ${n2(-w * .8)}" stroke="#58A844" stroke-width="7" stroke-linecap="round"/>`; } } }
  return `<g opacity="${n2(lerp(1, .45, f))}" transform="scale(${n2(kk)}) rotate(${n2(sw)})">${s}</g>`; }
const sapling58 = (t, k = 1, ph = 0) => TF(0, 0, k, `<path d="M0 0 Q4 -50 0 -100" stroke="#6E5236" stroke-width="8" fill="none"/>` + [[-100, -60], [-80, -80], [-40, -100], [-140, -100]].map(([a, y], i) => TF(0, y + 20, 1, leaf54(60 - i * 6), a + 4 * Math.sin(t * 1.5 + i + ph))).join("") + [[-80, -40], [-20, -90]].map(([a, y], i) => TF(0, y + 30, 1, leaf54(56), a - 60)).join(""));

/* ================================================================ the plot ================================================================ */
BG.plot58 = () => { let s = `<rect x="-200" y="-120" width="2320" height="900" fill="url(#e58Sky)"/>`;
  s += [[300, 110, 1], [1100, 70, 1.3], [1750, 130, 1]].map(([x, y, k]) => TF(x, y, k, `<g fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="110" ry="44"/><ellipse cx="70" cy="-24" rx="70" ry="44"/><ellipse cx="-60" cy="-14" rx="60" ry="36"/></g>`)).join("");
  // the far tree line of the nature park
  s += [...Array(16)].map((_, i) => `<circle cx="${-160 + i * 150}" cy="${n2(470 + 30 * Math.sin(i * 1.9))}" r="${n2(120 + 30 * h58(i, 41))}" fill="${i % 2 ? "#3E7E3A" : "#4E9046"}"/>`).join("") + `<rect x="-200" y="480" width="2320" height="140" fill="#3E7E3A"/>`;
  s += `<rect x="-200" y="600" width="2320" height="600" fill="url(#e58Lawn)"/>` + [...Array(40)].map((_, i) => `<path d="M${n2(-180 + h58(i, 42) * 2280)} ${n2(640 + h58(i, 43) * 540)} l-6 -16 m6 16 l6 -14" stroke="#4E9A34" stroke-width="4" fill="none"/>`).join("");
  // the soil plot (a long bed) and the low wooden fence in front of it
  s += `<path d="M120 700 H1800 L1880 900 H40Z" fill="url(#e58Soil)" stroke="#5E3E22" stroke-width="8" stroke-linejoin="round"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${n2(80 + h58(i, 44) * 1760)}" cy="${n2(720 + h58(i, 45) * 170)}" r="5" fill="#3E2618" opacity=".6"/>`;
  return s; };
const fence58 = (x0 = -100, x1 = 2020, y = 960) => { let s = `<path d="M${x0} ${y - 60} H${x1} M${x0} ${y - 20} H${x1}" stroke="#A9783E" stroke-width="16" stroke-linecap="round"/>`;
  for (let x = x0; x <= x1; x += 160) s += `<rect x="${x - 12}" y="${y - 90}" width="24" height="110" rx="6" fill="#B98A4C" stroke="#7A5428" stroke-width="4"/>`; return s; };
// the native shrubs on the plot (world units) and plant C
const NAT58 = [[260, 820, 0, .95], [470, 790, 2, .8], [700, 830, 1, 1.0], [930, 800, 0, .9], [1150, 835, 2, .85], [1380, 805, 1, .95], [1590, 830, 0, .85]];
const PCEDGE58 = [1760, 850];
const PCMANY58 = [[380, 860], [820, 870], [1040, 790], [1280, 880], [600, 760], [1480, 770]];
function plotPlants58(t, o = {}) { let s = "";
  NAT58.forEach(([x, y, kind, k], i) => { s += TF(x, y, 1, nativeShrub58(t, kind, k, { fade: typeof o.fade === "function" ? o.fade(i) : o.fade || 0, ph: i })); });
  if (o.c) s += TF(PCEDGE58[0], PCEDGE58[1], 1, plantC58(t, o.ck || .7, { g: o.cg === undefined ? 1 : o.cg }));
  if (o.many) PCMANY58.forEach(([x, y], i) => { const g = typeof o.many === "number" ? spring(t, o.many + i * .25, .4) : 1; s += TF(x, y, 1, plantC58(t, .55, { g, ph: i })); });
  return s; }
// the plot from above (origin = the plot's centre; about 1500 x 760): native crowns; plant C seedlings scattered at random (o.pop: a time)
const SCAT58 = [[-560, -220], [-260, 160], [120, -260], [420, 210], [640, -120], [-40, 40], [-640, 180], [300, -40], [-380, -40], [560, 270], [-180, -300], [180, 280], [700, 120], [-520, 300]];
const NATTOP58 = [[-620, -40, 0], [-300, -200, 1], [20, -100, 2], [340, 100, 0], [620, -260, 1], [-200, 260, 2], [200, -300, 0]];
function plotTop58(t, o = {}) { let s = `<rect x="-800" y="-400" width="1600" height="800" rx="30" fill="url(#e58Soil)" stroke="#5E3E22" stroke-width="10"/>`;
  for (let i = 0; i < 80; i++) s += `<circle cx="${n2(-780 + h58(i, 51) * 1560)}" cy="${n2(-380 + h58(i, 52) * 760)}" r="${n2(4 + 5 * h58(i, 53))}" fill="#3E2618" opacity=".5"/>`;
  NATTOP58.forEach(([x, y, kd], i) => { const f = o.fade ? o.fade : 0, k = lerp(1, .5, f); s += `<g opacity="${n2(lerp(1, .5, f))}" transform="translate(${x} ${y}) scale(${n2(k)})">` + [...Array(7)].map((_, j) => `<circle cx="${n2(60 * Math.cos(j * .9))}" cy="${n2(50 * Math.sin(j * .9))}" r="${54 + 8 * (j % 2)}" fill="${["#2F7A3A", "#4E9A44", "#5FA84A"][kd]}" stroke="#1E5A28" stroke-width="5"/>`).join("") + (kd === 0 ? [...Array(8)].map((_, j) => `<circle cx="${n2(-60 + h58(j + i * 9, 54) * 120)}" cy="${n2(-50 + h58(j + i * 9, 55) * 100)}" r="8" fill="#E87AB0"/>`).join("") : "") + `</g>`; });
  SCAT58.forEach(([x, y], i) => { const g = o.pop === undefined ? 1 : spring(t, o.pop + i * .14, .35); if (g < .03) return;
    s += TF(x, y, g * (o.ck || 1), [0, 1, 2, 3].map((j) => TF(0, 0, 1, leafC58(46), j * 90 + 45 + 4 * Math.sin(t * 1.4 + i))).join("") + `<circle r="7" fill="#9BD86A"/>`); });
  return s; }

/* ================================================================ THE GRAPH (bench 1.7) ================================================================ */
// world: the plotting area from (GX58(0), GY58(0)) = (360, 860) to (GX58(12), GY58(25)) = (1380, 240); y in plants 0..25, x in weeks 0..12
const G58 = { x0: 360, y0: 860, w: 1020, h: 620, ymax: 25 };
const GX58 = (wk) => G58.x0 + wk / 12 * G58.w, GY58 = (n) => G58.y0 - n / G58.ymax * G58.h;
const WK58 = [0, 3, 6, 9, 12], OTH58 = [10, 9, 7, 4, 2], PCN58 = [0, 3, 8, 15, 22], PA58 = [10, 10, 10, 10, 10];
const COLA58 = "#5A6A8A", COLB58 = "#E8642A", COLC58 = "#7A3AB8";
const gLine58 = (vals) => pts58(vals.map((v, i) => [GX58(WK58[i]), GY58(v)]));
const drawPart58 = (d, u, col, w, dash) => u <= 0 ? "" : `<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="${dash ? "" : `${n2(u)} 2`}"/>`;
function graph58(t, o = {}) { const ua = clamp(o.a === undefined ? 1 : o.a), ub = clamp(o.b === undefined ? 1 : o.b), uc = clamp(o.c === undefined ? 1 : o.c), dim = o.dim || {};
  let s = `<g filter="url(#drop)"><rect x="150" y="150" width="1290" height="860" rx="30" fill="#FFFDF4"/></g>`;
  for (let n = 5; n <= 25; n += 5) s += `<path d="M${G58.x0} ${n2(GY58(n))} H${G58.x0 + G58.w}" stroke="#E6DCC4" stroke-width="3"/>` + T(G58.x0 - 22, GY58(n) + 13, String(n), 36, INK58, { a: "end", w: 700 });
  for (const w of WK58) s += `<path d="M${n2(GX58(w))} ${G58.y0} V${G58.y0 + 14}" stroke="${INK58}" stroke-width="5"/>` + T(GX58(w), G58.y0 + 52, String(w), 36, INK58, { w: 700 });
  s += T(G58.x0 - 22, G58.y0 + 13, "0", 36, INK58, { a: "end", w: 700 });
  s += `<path d="M${G58.x0} ${G58.y0 - G58.h - 20} V${G58.y0} H${G58.x0 + G58.w + 20}" stroke="${INK58}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  s += T(G58.x0 + G58.w / 2, G58.y0 + 112, "TIME (WEEKS)", 40, INK58, { ls: 2 }) + `<g transform="translate(222 ${G58.y0 - G58.h / 2}) rotate(-90)">${T(0, 0, "NUMBER OF PLANTS", 40, INK58, { ls: 2 })}</g>`;
  // plot A: a flat dotted line at 10
  if (ua > 0) s += OP(dim.a ? .3 : 1, `<g pathLength="1"><path d="${gLine58(PA58)}" stroke="${COLA58}" stroke-width="10" fill="none" stroke-dasharray="4 22" stroke-linecap="round" clip-path="url(#gclipA58)"/></g><clipPath id="gclipA58"><rect x="${G58.x0 - 20}" y="0" width="${n2(G58.w * ua + 30)}" height="1080"/></clipPath>`);
  if (ub > 0) s += OP(dim.b ? .3 : 1, drawPart58(gLine58(OTH58), ub, COLB58, 12) + OTH58.map((v, i) => i / 4 <= ub + .001 ? `<circle cx="${n2(GX58(WK58[i]))}" cy="${n2(GY58(v))}" r="13" fill="${COLB58}" stroke="#fff" stroke-width="4"/>` : "").join(""));
  if (uc > 0) s += OP(dim.c ? .3 : 1, drawPart58(gLine58(PCN58), uc, COLC58, 12) + PCN58.map((v, i) => i / 4 <= uc + .001 ? `<rect x="${n2(GX58(WK58[i]) - 12)}" y="${n2(GY58(v) - 12)}" width="24" height="24" rx="5" fill="${COLC58}" stroke="#fff" stroke-width="4"/>` : "").join(""));
  if (o.key !== false) { const kx = 1470, ky = 640; s += `<g filter="url(#dropS)"><rect x="${kx}" y="${ky}" width="420" height="250" rx="22" fill="#FFFDF4" stroke="${INK58}" stroke-width="4"/></g>` + T(kx + 210, ky + 46, "KEY", 34, INK58, { ls: 3 })
    + `<path d="M${kx + 26} ${ky + 96} h70" stroke="${COLA58}" stroke-width="10" stroke-dasharray="4 16" stroke-linecap="round"/>` + T(kx + 112, ky + 108, "plot A", 34, INK58, { a: "start", w: 700 })
    + `<path d="M${kx + 26} ${ky + 156} h70" stroke="${COLB58}" stroke-width="12" stroke-linecap="round"/>` + T(kx + 112, ky + 168, "B: other plants", 34, INK58, { a: "start", w: 700 })
    + `<path d="M${kx + 26} ${ky + 216} h70" stroke="${COLC58}" stroke-width="12" stroke-linecap="round"/>` + T(kx + 112, ky + 228, "B: plant C", 34, INK58, { a: "start", w: 700 }); }
  return s; }

/* ================================================================ the volunteers ================================================================ */
// a volunteer (origin = the feet; about 520 tall at k 1; faces right): a plain green shirt (no logo), a sun hat, gardening gloves
function person58(t, o = {}) { const skin = o.skin || "#E8B48A", hair = o.hair || "#2E2018", act = o.act || "pull", b = Math.sin(t * 2.2 + (o.ph || 0));
  let s = `<ellipse cx="0" cy="6" rx="110" ry="16" fill="${INK58}" opacity=".2"/>`;
  if (act === "pull") { const lean = -8 - 4 * b;
    s += `<path d="M-30 0 L-20 -200 M30 0 L18 -200" stroke="#3E4A5E" stroke-width="44" stroke-linecap="round"/><g transform="rotate(${n2(lean)} 0 -200)">`
      + `<path d="M-60 -200 Q-66 -330 -40 -380 H40 Q66 -330 60 -200Z" fill="url(#e58Shirt)" stroke="#2A6228" stroke-width="5"/>`
      + `<path d="M-40 -360 Q60 -300 120 ${n2(-250 + 10 * b)} M40 -360 Q90 -300 130 ${n2(-262 + 10 * b)}" stroke="${skin}" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="126" cy="${n2(-256 + 10 * b)}" r="24" fill="#F2C94C" stroke="#A8862A" stroke-width="4"/>`
      + `<circle cx="0" cy="-430" r="52" fill="${skin}" stroke="#8A5A3A" stroke-width="4"/><path d="M-52 -440 Q0 -500 52 -440" fill="${hair}"/><ellipse cx="0" cy="-470" rx="90" ry="18" fill="#E8D7A8" stroke="#A8925A" stroke-width="4"/><path d="M-50 -470 Q0 -540 50 -470Z" fill="#E8D7A8" stroke="#A8925A" stroke-width="4"/>`
      + `<circle cx="18" cy="-432" r="6" fill="${INK58}"/><circle cx="40" cy="-432" r="6" fill="${INK58}"/><path d="M18 -408 Q30 -398 42 -408" stroke="${INK58}" stroke-width="4" fill="none" stroke-linecap="round"/></g>`; }
  else { // crouching to plant: knees bent, one hand pressing the soil round the sapling in front
    s += `<path d="M-40 0 L-10 -110 L-60 -150 M20 0 L50 -100 L0 -150" stroke="#3E4A5E" stroke-width="42" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<path d="M-70 -150 Q-80 -270 -50 -310 H30 Q60 -270 50 -150Z" fill="url(#e58Shirt)" stroke="#2A6228" stroke-width="5"/>`
      + `<path d="M20 -290 L100 -190 L${n2(140 + 6 * b)} -60" stroke="${skin}" stroke-width="28" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${n2(142 + 6 * b)}" cy="-52" r="22" fill="#F2C94C" stroke="#A8862A" stroke-width="4"/>`
      + `<circle cx="-10" cy="-360" r="50" fill="${skin}" stroke="#8A5A3A" stroke-width="4"/><path d="M-60 -370 Q-10 -430 40 -370" fill="${hair}"/><ellipse cx="-10" cy="-398" rx="86" ry="17" fill="#E8D7A8" stroke="#A8925A" stroke-width="4"/><path d="M-58 -398 Q-10 -466 38 -398Z" fill="#E8D7A8" stroke="#A8925A" stroke-width="4"/>`
      + `<circle cx="10" cy="-356" r="6" fill="${INK58}"/><circle cx="30" cy="-356" r="6" fill="${INK58}"/><path d="M8 -334 Q20 -324 32 -334" stroke="${INK58}" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
  return TF(0, 0, o.k || 1, o.flip ? `<g transform="scale(-1 1)">${s}</g>` : s); }

/* ================================================================ the ride's sets ================================================================ */
const rainCloud58 = (t, k = 1) => TF(0, 0, k, `<g fill="#7A88A6"><ellipse cx="0" cy="0" rx="260" ry="90"/><ellipse cx="-150" cy="20" rx="150" ry="80"/><ellipse cx="160" cy="16" rx="170" ry="86"/><ellipse cx="40" cy="-60" rx="150" ry="90"/></g><g fill="#9AA8C4" opacity=".8"><ellipse cx="-30" cy="-50" rx="110" ry="50"/></g>`);
const rainStreaks58 = (t, n = 40, x0 = 0, x1 = 1920, y0 = 0, y1 = 1080, sp = 900) => [...Array(n)].map((_, i) => { const x = x0 + h58(i, 61) * (x1 - x0), y = y0 + ((h58(i, 62) * (y1 - y0) + t * sp) % (y1 - y0)); return `<path d="M${n2(x)} ${n2(y)} l-10 40" stroke="#E2F2FF" stroke-width="5" stroke-linecap="round" opacity=".7"/>`; }).join("");
// falling past plant C's wide leaves: big leaves at the frame edges, sunlit on top; the small plants far below in their shade
function rideLeaves58(t, o = {}) { const sc = o.scroll || 0; let s = `<rect width="1920" height="1080" fill="#BFE6FF"/><rect y="640" width="1920" height="440" fill="#5E9A46"/>`;
  s += `<ellipse cx="960" cy="860" rx="760" ry="150" fill="url(#e58Shade)"/>` + [[560, 880], [860, 900], [1180, 890], [1420, 870]].map(([x, y], i) => TF(x, y, .45, nativeShrub58(t, i % 3, 1, { fade: o.fade || 0, ph: i }))).join("");
  const L = [[-60, 260 - sc, 520, 20], [1960, 200 - sc * .8, 560, 160], [-40, 560 - sc * 1.1, 420, -20], [1980, 520 - sc, 460, 200]];
  L.forEach(([x, y, len, a]) => { s += TF(x, y, 1, leafC58(len), a); });
  return s; }
// the soil: plant C's many roots crowd round the natives' few roots (o.drop: the drop soaking in, a y; o.salts: specks moving into plant C's roots)
function rideSoil58(t, o = {}) { let s = `<rect width="1920" height="1080" fill="url(#e58Deep)"/><rect width="1920" height="170" fill="#9ED46C"/><rect y="150" width="1920" height="30" fill="#6E4A2A"/>`;
  for (let i = 0; i < 60; i++) s += `<ellipse cx="${n2(h58(i, 71) * 1920)}" cy="${n2(200 + h58(i, 72) * 880)}" rx="${n2(14 + 20 * h58(i, 73))}" ry="${n2(10 + 12 * h58(i, 74))}" fill="#6E4A2E" opacity=".55"/>`;
  // the natives (left): a stem stub at the surface and a few white roots
  for (const nx of [340, 760]) { s += `<path d="M${nx} 60 V180" stroke="#5E4A34" stroke-width="18"/>` + [[-90, 420], [0, 520], [80, 400]].map(([dx, dy], j) => `<path d="M${nx} 180 Q${nx + dx * .4} ${180 + dy * .4} ${nx + dx} ${dy}" stroke="#F4ECDC" stroke-width="12" fill="none" stroke-linecap="round" opacity="${n2(1 - .4 * (o.fade || 0))}"/>`).join(""); }
  // plant C (right): a thick stem and MANY roots spreading everywhere, round the natives' roots too
  s += `<path d="M1400 40 V180" stroke="#6A5A3A" stroke-width="30"/>`;
  for (let i = 0; i < 16; i++) { const ex = 1400 + (h58(i, 75) - .7) * 1700, ey = 260 + h58(i, 76) * 780, cx = (1400 + ex) / 2 + (h58(i, 77) - .5) * 300, cy = (180 + ey) / 2;
    s += `<path d="M1400 180 Q${n2(cx)} ${n2(cy)} ${n2(ex)} ${n2(ey)}" stroke="#D9B98A" stroke-width="${n2(10 + 8 * h58(i, 78))}" fill="none" stroke-linecap="round"/>`;
    for (let j = 1; j < 4; j++) { const u = j / 4, px = (1 - u) * (1 - u) * 1400 + 2 * (1 - u) * u * cx + u * u * ex, py = (1 - u) * (1 - u) * 180 + 2 * (1 - u) * u * cy + u * u * ey; s += `<path d="M${n2(px)} ${n2(py)} l${n2(-30 + 60 * h58(i * 5 + j, 79))} 50" stroke="#D9B98A" stroke-width="6" stroke-linecap="round"/>`; } }
  if (o.salts !== undefined) for (let i = 0; i < 18; i++) { const u = ((t - o.salts) * .5 + i / 18) % 1; if (t < o.salts) break; const sx = 400 + h58(i, 81) * 1300, sy = 300 + h58(i, 82) * 700, ex = 1400 + (h58(i, 75 + (i % 3)) - .7) * 600, ey = 400;
    s += i % 2 ? `<path d="M${n2(lerp(sx, ex, u))} ${n2(lerp(sy, ey, u) - 14)} q12 16 0 26 q-12 -10 0 -26Z" fill="#6FC3F2" stroke="#1F6FB0" stroke-width="3"/>` : `<rect x="${n2(lerp(sx, ex, u) - 8)}" y="${n2(lerp(sy, ey, u) - 8)}" width="16" height="16" fill="#F3EEFF" stroke="#7B5CF6" stroke-width="3" transform="rotate(45 ${n2(lerp(sx, ex, u))} ${n2(lerp(sy, ey, u))})"/>`; }
  return s; }
// two thick roots (plant C's), left and right of the frame, squeezing the middle (o.sq 0..1)
const rootPair58 = (t, sq = 0) => { const d = 120 * sq + 10 * Math.sin(t * 3); return `<path d="M${n2(-100 + d)} -40 C${n2(500 + d)} 300 ${n2(300 + d)} 800 ${n2(560 + d)} 1140" stroke="#C9A06A" stroke-width="190" fill="none" stroke-linecap="round"/><path d="M${n2(-100 + d)} -40 C${n2(500 + d)} 300 ${n2(300 + d)} 800 ${n2(560 + d)} 1140" stroke="#E2C08A" stroke-width="120" fill="none" stroke-linecap="round"/>`
  + `<path d="M${n2(2020 - d)} -40 C${n2(1420 - d)} 300 ${n2(1620 - d)} 800 ${n2(1360 - d)} 1140" stroke="#C9A06A" stroke-width="190" fill="none" stroke-linecap="round"/><path d="M${n2(2020 - d)} -40 C${n2(1420 - d)} 300 ${n2(1620 - d)} 800 ${n2(1360 - d)} 1140" stroke="#E2C08A" stroke-width="120" fill="none" stroke-linecap="round"/>`; };

/* ================================================================ the card pictures ================================================================ */
// 1 MORE: THEY HELP EACH OTHER (the natives many, side by side, a green up arrow) · 2 FEWER (plant C big, two small natives) · 3 THE SAME (the
// natives, an equals sign) · 0 the lock-in ring (the plot: the natives and plant C at the edge, a "?")
function cardPic58(t, n) { if (n === 0) return `<rect x="-230" y="-230" width="460" height="460" fill="#CFEAFF"/><rect x="-230" y="40" width="460" height="220" fill="#7A5236"/>`
  + [[-150, 90, 0], [-50, 80, 2], [50, 95, 1]].map(([x, y, k]) => TF(x, y, .42, nativeShrub58(t, k, 1, {}))).join("") + TF(150, 100, .38, plantC58(t, 1, {})) + T(0, -110, "?", 120, "#8B5CF6", { x: `stroke="${INK58}" stroke-width="8" paint-order="stroke"` });
  const bgc = ["#EEF7E4", "#FFF1E8", "#F3EEFF"][n - 1]; let s = `<rect x="-230" y="-200" width="460" height="360" fill="${bgc}"/><rect x="-230" y="110" width="460" height="60" fill="#7A5236"/>`;
  if (n === 1) s += [[-170, 0], [-90, 1], [-10, 2], [70, 0], [150, 1]].map(([x, k], i) => TF(x, 120, .36, nativeShrub58(t, k, 1, {}))).join("") + `<path d="M160 -60 V-170 M120 -130 L160 -175 L200 -130" stroke="#2F9A3A" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (n === 2) s += TF(60, 125, .5, plantC58(t, 1, {})) + TF(-150, 120, .26, nativeShrub58(t, 0, 1, {})) + TF(-80, 120, .24, nativeShrub58(t, 1, 1, {}));
  if (n === 3) s += [[-150, 0], [-50, 2], [50, 1]].map(([x, k]) => TF(x, 120, .38, nativeShrub58(t, k, 1, {}))).join("") + `<path d="M120 -120 H200 M120 -80 H200" stroke="${INK58}" stroke-width="16" stroke-linecap="round"/>` + TF(170, 125, .3, plantC58(t, 1, {}));
  return s; }

/* ================================================================ Momo's MY NOTES easel (three statements) ================================================================ */
const NTS58 = 44, NX58 = -650;
// line 3 is the mistake this time ("The plants compete for food, water and space."): the red strike through "food,", the green rewrite
// "water, sunlight, mineral salts and space." written under it (o.fix); 1 and 2 correct (syllabus wording); doodles: 1 a bird with a berry,
// 2 plant C in the sun and in the shade, 3 four little chips (water, FOOD, space, sun), which cross-fade after the fix to water, sunlight,
// mineral salts and space
function easelM58(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK58, z = NTS58) => `<text x="${n2(x)}" y="${y}" font-family="${FAM22}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#4FA23A"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const band = (i, y) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1180" height="124" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  s += band(0, -818) + num(1, -784) + row(NX58, -770, "Plant C's seeds are dispersed") + row(NX58, -722, "by animals.") + `<path d="M-720 -684 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  s += band(1, -672) + num(2, -638) + row(NX58, -624, "Plant C grows well in sunny") + row(NX58, -576, "and shaded areas.") + `<path d="M-720 -538 H700" stroke="#D9C9A8" stroke-width="3"/>`;
  const wf = tw("food,", NTS58, 700, FAM22), wsp = tw(" ", NTS58, 700, FAM22);
  s += band(2, -526) + num(3, -492) + row(NX58, -478, "The plants compete for") + row(NX58, -430, "food,", st > .5 ? "#8E86A8" : INK58) + row(NX58 + wf + wsp, -430, "water and space.");
  if (st > .02) s += `<path d="M${NX58 - 6} -444 H${n2(NX58 - 6 + (wf + 12) * st)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "water, sunlight, mineral salts and space.", w1 = tw(f1, 40, 700, FAM22), cid = e22id("nfx58");
    s += `<clipPath id="${cid}"><rect x="${NX58 - 40}" y="-412" width="${n2(clamp(fx * 1.2) * (w1 + 80))}" height="60"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX58 + 4} -400 l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX58 + 40}" y="-370" font-family="${FAM22}" font-weight="700" font-size="40" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // the doodles (right column)
  s += TF(500, -742, .42, bulbul55(t, { berry: 1 })) + TF(600, -740, .7, berryC58(14));
  s += `<circle cx="470" cy="-640" r="22" fill="#FFD34D" stroke="#C98A10" stroke-width="4"/>` + TF(520, -566, .16, plantC58(0, 1, { berries: false })) + `<path d="M590 -660 Q640 -700 690 -660 Z" fill="#2F7A3A"/><path d="M640 -660 V-570" stroke="#6E5236" stroke-width="6"/>` + TF(650, -566, .12, plantC58(0, 1, { berries: false }));
  const sw = clamp((fx - .3) / .5), ic = (k, x) => TF(x, -476, .38, needIcon55(k));
  const foodIc = (x) => TF(x, -476, .38, `<path d="M-46 -6 H46 Q40 40 0 44 Q-40 40 -46 -6Z" fill="#fff" stroke="${INK58}" stroke-width="5"/><path d="M-36 -8 Q0 -40 36 -8" fill="#F6E6B0" stroke="${INK58}" stroke-width="4"/>`);
  s += OP(1 - sw, ic("water", 450) + foodIc(530) + ic("space", 610) + ic("light", 690)) + OP(sw, ic("water", 450) + ic("light", 530) + ic("salts", 610) + ic("space", 690));
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK58}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="590" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#D8F1EA"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#1F7A6A", { a: "start", ls: 5 }) + s; }
