// p5e14art.js: P5 EP14 Explained "Plant Transport: Water-Carrying Tubes, Roots | How Does Water Climb a Celery Stalk? | P5 EP14"
// (3 Dec 2026): the code art of the episode (no new paintings). Loaded after p5e13art.js; it reuses P4 EP2's ride sets (rideSoil02,
// rideRoot02) and the Help Desk (ep2art.js deskV3), P5 EP12's big droplet and sun (bigDrop512, sunDisc512), P5 EP13's potted plant
// (potPlant513, drooping or upright). Every prop and place is code art; the buddies are the teacher's plain paintings (noitems.js). Every
// name ends in 514 (EP5's lesson: a new name can clash with an older art file).
//   DYE514            the food-colouring waters: blue, red, purple
//   cup514            a clear plastic cup of coloured water (origin its foot's middle; 150 wide, 170 tall): o.col, o.lv (0..1)
//   rose514           a white rose on a long stem (origin the stem's foot; o.h the stem's height): o.split (the stem's lower part split in
//                     two halves standing apart, o.dx each side, o.sh high), o.tint {L, R} the colour each half of the bloom takes (0..1 o.k),
//                     o.all one colour for the whole bloom (the payoff's purple), o.q a "?" on the petals, o.see (coloured lines up each
//                     half of the stem: each half's tubes carry its own colour up ITS OWN side of the bloom), o.trace (red traces down each side)
//   roseCups514       the cold open's set piece: the split rose standing in a blue cup (left half) and a red cup (right half)
//   celery514         a celery stalk (a leaf stalk: it is called a stalk, never a stem) with its leaves (origin the stalk's foot): o.tint
//                     [colour, k] (the veins and leaf edges tinged), o.split (the lower stalk cut in two halves, o.cols [left, right])
//   glass514          a tall drinking glass of coloured water (origin its foot); beaker514 a lab beaker with ML marks
//   celeryCut514      the stalk cut across (origin its middle): the pale green C-shaped face, its ribs, the RING of dots near the edge (o.red:
//                     the dots red); positions never named
//   lens514           a magnifying glass (origin the lens's middle, radius r): the lens rim and handle; the picture inside is passed in
//   knife514          a kitchen knife lying on a board, with the ASK AN ADULT badge (safety: an adult cuts the celery)
//   tubeEnd514        one dot close (origin its middle): the end of one water-carrying tube, water and mineral-salt specks moving up in it
//   celeryLong514     the stalk cut lengthwise (origin the foot): red lines running up the stalk and into the leaves (o.trace)
//   juiceBox514       a juice box and its bendy straw (no brand)
//   flowerPlant514    the ride's whole plant, the soil cut away (origin the soil's surface): white roots, a green stem, leaves in pairs, a pink
//                     flower; o.glow (0..1: its water-carrying tubes glow blue from the roots to the leaves and the petals), o.flow (blue drops
//                     moving UP along the tubes)
//   rideTube514       the ride inside a water-carrying tube (screen units): a long see-through tube rising through the stem, its walls
//                     ringed, water rushing UP past the riders
//   rideVein514       the ride: the tube branching into a leaf's veins (left) and into a petal's veins (right), blue water flowing out along them
//   petalBig514       one big pink petal (screen units) as a ground, its veins carrying water; the stem below
//   shoot514          a leafy shoot (a cutting) standing in water (origin the stem's foot): o.n leaves (2 few, 8 many)
//   jar514            a tall measuring jar (origin its foot): ML marks to 100, the water level o.ml, o.from (the start level, dashed)
//   runTable514       the three runs and the AVERAGE row (origin its top-left): o.rows shown, o.avg (0..1)
//   cardPic514        the three card pictures (1 ALL PURPLE, 2 STILL WHITE, 3 PART BLUE, PART RED: a rose in two cups each) and 0 the lock-in
//                     ring's picture (the split rose with a "?")
//   easelM514         Momo's MY NOTES easel, THREE statements (teacher, 1 Dec): 1 the mistake "Roots absorb food from the soil." (o.strike: red
//                     through "food"; o.fix: the green rewrite "Roots absorb water and mineral salts from the soil." under it), 2 "Water-carrying
//                     tubes run through the roots, stem and leaves." (correct), 3 "A plant has a transport system." (correct); a doodle by each
//                     line (a root in soil, after the fix with blue drops going in; a small plant with blue lines from its roots to its
//                     leaves; a small plant with its tubes)
//   helpSign514       a plain SCIENCE HELP DESK sign for the desk's cloth
// THE SCIENCE IN THE PICTURES: water goes UP from the roots, through the water-carrying tubes, to the leaves, the petals and every part; each
// half of a split stem (or stalk) carries its own colour up its own side, so the petals (or leaves) turn part blue and part red, never purple;
// mixed (purple) water in one cup turns the whole bloom purple; the tubes in the celery cut across show as dots in a ring (positions not named);
// roots absorb water and mineral salts (never food); the drooping plant's leaves hang but stay green; a knife only with an adult (badge).
// Never xylem or phloem; no food-carrying tubes drawn (EP15); no particles, no molecules.
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "")
  + lg("e514Stalk", [[0, "#D8F0B0"], [.5, "#B4DE82"], [1, "#8CC45E"]], 1, 0) + lg("e514Stem", [[0, "#6CC24A"], [.5, "#4FA83A"], [1, "#3A8A2E"]], 1, 0)
  + lg("e514Cup", [[0, "#F4FBFF", .55], [1, "#DCEFFB", .45]], 1, 0) + lg("e514Soil", [[0, "#7A5434"], [1, "#4E3420"]]) + lg("e514Sky", [[0, "#9FD8FF"], [1, "#EAF7FF"]])
  + lg("e514Tube", [[0, "#BFE6FF", .55], [.5, "#E8F7FF", .25], [1, "#BFE6FF", .55]], 1, 0) + lg("e514Petal", [[0, "#FFD3E6"], [1, "#FF9CC4"]])
  + lg("e514Board", [[0, "#E8C08A"], [1, "#C9965A"]]) + lg("e514Jar", [[0, "#F2FAFF", .7], [1, "#D8EEFB", .6]], 1, 0))(window.XDEFSE4C);
const INK514 = "#2B2147", FAM514 = "Atkinson Hyperlegible";
// quality pass (12 Dec 2026, audit K5): inside a dye experiment red means "red dye", so highlight traces are neutral (yellow on a dark edge),
// a trace of plain water is blue, and a trace of a dye path takes that dye's own colour (hiTrace514: redTrace with a colour)
const HI514 = "#FFD23A";
const hiTrace514 = (d, u, w = 12, k = 1, col = HI514, edge = "#2B2147") => { if (u <= 0) return ""; const da = u >= 1 ? "" : ` pathLength="1" stroke-dasharray="${n2(u)} 2"`;
  return `<path d="${d}"${da} stroke="${edge}" stroke-width="${n2((w + 7) / k)}" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>`
    + `<path d="${d}"${da} stroke="${col}" stroke-width="${n2(w / k)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
const DYE514 = { blue: "#2F6FE0", red: "#E0303A", purple: "#8E3FC8", clear: "#9FD3F2" };
const LAB514 = (s) => `<g data-lab="1">${s}</g>`;
let _i514 = 0; const id514 = (p) => p + "514_" + (++_i514);

/* ================================================================ the cups, the glass, the beaker ================================================================ */
// a clear plastic cup (origin its foot's middle; 150 wide at the top, 116 at the foot, 170 tall); o.col a DYE514 key or a colour; o.lv 0..1
// o.back: only the back of the rim (drawn before what stands in the cup); o.front (default): the body, the water, the front rim
function cup514(o = {}) { const col = DYE514[o.col] || o.col || DYE514.clear, lv = o.lv === undefined ? .72 : o.lv, H = 170, wy = -H * lv, xw = (y) => 58 + 17 * (-y / H);
  if (o.back) return `<ellipse cx="0" cy="${-H}" rx="75" ry="14" fill="#DCEFFB" opacity=".5" stroke="#8FB8D8" stroke-width="4"/>`;
  return `<ellipse cx="0" cy="4" rx="70" ry="10" fill="${INK514}" opacity=".16"/>`
    + `<path d="M${n2(-xw(wy))} ${n2(wy)} L-58 0 H58 L${n2(xw(wy))} ${n2(wy)}Z" fill="${col}" opacity=".78"/><ellipse cx="0" cy="${n2(wy)}" rx="${n2(xw(wy))}" ry="10" fill="${col}" opacity=".9" stroke="#fff" stroke-width="2" stroke-opacity=".6"/>`
    + `<path d="M-75 ${-H} L-58 0 H58 L75 ${-H}" fill="url(#e514Cup)" stroke="#8FB8D8" stroke-width="5" stroke-linejoin="round"/><path d="M-50 -150 L-40 -20" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".55"/>`
    + `<path d="M-75 ${-H} Q0 ${-H + 16} 75 ${-H}" fill="none" stroke="#8FB8D8" stroke-width="5"/>`; }
// a tall drinking glass (origin its foot; 130 wide, 260 tall) of coloured water (o.col, o.lv)
function glass514(o = {}) { const col = DYE514[o.col] || o.col || DYE514.clear, lv = o.lv === undefined ? .62 : o.lv, H = 260, wy = -H * lv;
  if (o.back) return `<ellipse cx="0" cy="${-H}" rx="66" ry="12" fill="#DCEFFB" opacity=".5" stroke="#8FB8D8" stroke-width="4"/>`;
  return `<ellipse cx="0" cy="4" rx="64" ry="10" fill="${INK514}" opacity=".16"/><path d="M-62 ${n2(wy)} L-56 -6 H56 L62 ${n2(wy)}Z" fill="${col}" opacity=".78"/><ellipse cx="0" cy="${n2(wy)}" rx="62" ry="10" fill="${col}" opacity=".9"/>`
    + `<path d="M-66 ${-H} L-56 0 H56 L66 ${-H}" fill="url(#e514Cup)" stroke="#8FB8D8" stroke-width="5" stroke-linejoin="round"/><rect x="-56" y="-16" width="112" height="16" fill="#CFE6F5" opacity=".6"/><path d="M-44 -236 L-38 -30" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity=".5"/>`
    + `<path d="M-66 ${-H} Q0 ${-H + 14} 66 ${-H}" fill="none" stroke="#8FB8D8" stroke-width="5"/>`; }
// a lab beaker (origin its foot; 220 wide, 260 tall) with ML marks, a spout; o.col, o.lv
function beaker514(o = {}) { const col = DYE514[o.col] || o.col || DYE514.clear, lv = o.lv === undefined ? .6 : o.lv, H = 260, wy = -H * lv;
  if (o.back) return `<ellipse cx="0" cy="${-H}" rx="110" ry="14" fill="#DCEFFB" opacity=".5" stroke="#7FA8C8" stroke-width="4"/>`;
  let s = `<ellipse cx="0" cy="4" rx="108" ry="12" fill="${INK514}" opacity=".16"/><path d="M-104 ${n2(wy)} V-8 Q-104 0 -96 0 H96 Q104 0 104 -8 V${n2(wy)}Z" fill="${col}" opacity=".8"/><ellipse cx="0" cy="${n2(wy)}" rx="104" ry="12" fill="${col}"/>`
    + `<path d="M-110 ${-H} V-10 Q-110 0 -100 0 H100 Q110 0 110 -10 V${-H} l14 -14" fill="url(#e514Cup)" stroke="#7FA8C8" stroke-width="6" stroke-linejoin="round"/>`;
  for (let i = 1; i <= 4; i++) { const y = -i * 50; s += `<path d="M-96 ${y} H-70" stroke="#5E86A8" stroke-width="4"/>`; }
  return s + `<path d="M-110 ${-H} Q0 ${-H + 16} 110 ${-H}" fill="none" stroke="#7FA8C8" stroke-width="6"/><path d="M76 -230 L80 -30" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity=".45"/>`; }

/* ================================================================ the rose ================================================================ */
// the bloom (origin its middle, about 230 wide): white petals in layers; cols(x) gives a petal's tint [colour, k] by its side
function bloom514(t, o = {}) { const L = o.tint && o.tint.L, R = o.tint && o.tint.R, k = o.k === undefined ? 1 : o.k, all = o.all;
  const P5 = [[-92, 20, 70, 50, -30], [92, 20, 70, 50, 30], [-60, 52, 66, 44, -10], [60, 52, 66, 44, 10], [0, 62, 78, 40, 0],      // the outer petals (low)
    [-70, -18, 62, 66, -18], [70, -18, 62, 66, 18], [-34, -40, 58, 70, -6], [34, -40, 58, 70, 6],                                    // the middle ring
    [-26, -8, 44, 54, -10], [26, -8, 44, 54, 10], [0, -30, 40, 50, 0]];                                                              // the heart of the rose
  const layer = (fill, stroke, op) => P5.map(([x, y, rx, ry, rot]) => `<g transform="translate(${x} ${y}) rotate(${rot})"><ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="4"/>`
    + (op < 1 ? `<path d="M0 ${n2(ry * .8)} Q${n2(rx * .2)} 0 0 ${n2(-ry * .7)} M0 ${n2(ry * .6)} Q${n2(-rx * .5)} 0 ${n2(-rx * .45)} ${n2(-ry * .5)} M0 ${n2(ry * .6)} Q${n2(rx * .5)} 0 ${n2(rx * .45)} ${n2(-ry * .5)}" stroke="${fill}" stroke-width="3" fill="none"/>` : "") + `</g>`).join("")
    + `<path d="M-14 -40 Q0 -58 14 -40 Q6 -26 -4 -32" stroke="${op < 1 ? fill : "#C9BCAE"}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M-30 6 Q0 26 30 6" stroke="${op < 1 ? fill : "#C9BCAE"}" stroke-width="4" fill="none"/>`;
  let s = `<ellipse cx="0" cy="70" rx="70" ry="22" fill="#3E8A2E"/>` + [-50, -18, 18, 50].map((x) => `<path d="M${x * .6} 64 L${x * 1.5} 104 L${x * .9} 70Z" fill="#4FA83A" stroke="#2E6E24" stroke-width="3"/>`).join("");   // the sepals
  s += layer("#FFFDF8", "#D9CFC4", 1);
  const tintLayer = (c) => `<g opacity="${n2(.78 * k)}">${layer(DYE514[c] || c, DYE514[c] || c, .8)}</g>`;
  if (all) s += tintLayer(all);
  else { const half = (c, sx) => { if (!c) return ""; const id = id514("bh"); return `<clipPath id="${id}"><rect x="${sx < 0 ? -200 : 0}" y="-200" width="200" height="400"/></clipPath><g clip-path="url(#${id})">${tintLayer(c)}</g>`; };
    s += half(L, -1) + half(R, 1); }
  if (o.q) s += TF(0, -10, 1, `<circle r="46" fill="#FFD34D" stroke="${INK514}" stroke-width="7"/>` + T(0, 26, "?", 72, INK514));
  return s; }
const roseLeaf514 = (x, y, rot, sz = 1) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(rot)}) scale(${n2(sz)})"><path d="M0 0 Q30 -26 78 -6 Q34 22 0 0Z" fill="#3E9A35" stroke="#2A6E22" stroke-width="4" stroke-linejoin="round"/><path d="M4 -1 Q40 -6 70 -6" stroke="#2A6E22" stroke-width="3" fill="none"/></g>`;
// the rose (origin the stem's foot: the middle between the two halves when split); o.h the stem height (default 560)
function rose514(t, o = {}) { const h = o.h || 560, sw = 4 * Math.sin(t * 1.3 + (o.ph || 0)), top = -h, sh = o.split ? (o.sh || 230) : 0, dx = o.split ? (o.dx || 64) : 0;
  const stemC = "#4FA83A", edge = "#2E6E24";
  let s = "";
  // the stem: one stem from the bloom down to the split point, then two halves to the two feet
  const sp = -sh, mid = `M${n2(sw)} ${top + 70} Q${n2(sw * .5 + 6)} ${n2((top + sp) / 2)} 0 ${sp}`;
  s += `<path d="${mid}" stroke="${edge}" stroke-width="24" fill="none" stroke-linecap="round"/><path d="${mid}" stroke="${stemC}" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  if (o.split) { const half = (sx) => `M${sx * 2} ${sp} Q${sx * 10} ${n2(sp * .45)} ${sx * dx} 0`;
    [-1, 1].forEach((sx) => { s += `<path d="${half(sx)}" stroke="${edge}" stroke-width="16" fill="none" stroke-linecap="round"/><path d="${half(sx)}" stroke="#8CCB6E" stroke-width="9" fill="none" stroke-linecap="round"/>`; });
    s += `<path d="M-5 ${sp - 2} L5 ${sp - 2}" stroke="#D8EFC0" stroke-width="5" stroke-linecap="round"/>`;   // the cut's top (where the adult stopped splitting)
  } else s += `<path d="M0 ${sp} L0 0" stroke="${edge}" stroke-width="24" stroke-linecap="round"/><path d="M0 ${sp} L0 0" stroke="${stemC}" stroke-width="16" stroke-linecap="round"/>`;
  // the see-through stem: each half's tubes carry its own colour up its own side of the stem into its own side of the bloom
  if (o.see) { const a = clamp(o.see), L = DYE514[(o.tint || {}).L] || DYE514.blue, R = DYE514[(o.tint || {}).R] || DYE514.red;
    [[-1, L], [1, R]].forEach(([sx, c]) => { const d = (o.split ? `M${sx * dx} -6 Q${sx * 10} ${n2(sp * .45)} ${sx * 2 + sx * 3} ${sp} ` : `M${sx * 4} -6 L${sx * 4} ${sp} `) + `Q${n2(sx * 4 + sw * .5)} ${n2((top + sp) / 2)} ${n2(sx * 5 + sw)} ${top + 72}`;
      s += `<path d="${d}" stroke="${c}" stroke-width="4.5" fill="none" opacity="${n2(a)}" stroke-dasharray="14 8" stroke-dashoffset="${n2(t * 40)}"/>`; }); }
  s += roseLeaf514(sw * .6 + 6, top + h * .42, -28, 1) + roseLeaf514(sw * .4 - 6, top + h * .58, 208, .9);
  s += TF(sw, top, 1, bloom514(t, o));
  if (o.trace) { const u = clamp(o.trace), cL = DYE514[(o.tint || {}).L] || DYE514.blue, cR = DYE514[(o.tint || {}).R] || DYE514.red;   /* audit (must): each trace in its own cup's dye colour (both were red) */
    s += hiTrace514(`M${n2(sw - 60)} ${top - 50} Q${n2(sw - 100)} ${top + 40} ${-dx - 20} ${n2(sp * .3)} L${-dx - 20} -10`, u, 9, 1, cL, "#fff") + hiTrace514(`M${n2(sw + 60)} ${top - 50} Q${n2(sw + 100)} ${top + 40} ${dx + 20} ${n2(sp * .3)} L${dx + 20} -10`, u, 9, 1, cR, "#fff"); }
  return s; }
// the split rose in its two cups (origin the cups' feet line, the middle): blue cup left, red cup right (or o.cols); o passes to the rose;
// the bloom stays WHITE unless o.k (how far each half has taken its colour) or o.tint is given
function roseCups514(t, o = {}) { const dx = o.dx || 100, cols = o.cols || ["blue", "red"], lv = o.lv;
  return TF(-dx, 0, 1, cup514({ back: 1 })) + TF(dx, 0, 1, cup514({ back: 1 }))
    + rose514(t, { split: 1, dx, sh: o.sh || 250, h: o.h || 600, tint: o.k === undefined ? null : { L: cols[0], R: cols[1] }, ...o })
    + TF(-dx, 0, 1, cup514({ col: cols[0], lv })) + TF(dx, 0, 1, cup514({ col: cols[1], lv })); }
// one rose in one cup (the payoff: purple water; o.k how purple the bloom has turned)
function roseOneCup514(t, o = {}) { return cup514({ back: 1 }) + rose514(t, { h: o.h || 600, all: o.col || "purple", k: o.k === undefined ? 1 : o.k, ...o }) + cup514({ col: o.col || "purple", lv: o.lv }); }

/* ================================================================ the celery ================================================================ */
// a celery leaf (origin its stalk's end), pointing up; a flat lobed leaf: three lobes, each toothed; o.c [colour, k] tints its veins and edge
function celLeaf514(rot, sz, c) { const tn = c && c[1] > .01, vc = tn ? c[0] : "#2E7A28";
  const lobe = (ang, l) => `<g transform="rotate(${ang})"><path d="M0 0 Q${l * .45} ${-l * .32} ${l} ${-l * .06} Q${l * 1.1} ${l * .1} ${l * .9} ${l * .18} Q${l * .7} ${l * .3} ${l * .5} ${l * .16} Q${l * .3} ${l * .26} 0 0Z" fill="#5DBB46" stroke="#2E7A28" stroke-width="4" stroke-linejoin="round"/>`
    + (tn ? `<path d="M0 0 Q${l * .45} ${-l * .32} ${l} ${-l * .06} Q${l * 1.1} ${l * .1} ${l * .9} ${l * .18}" fill="none" stroke="${c[0]}" stroke-width="5" opacity="${n2(.6 * c[1])}"/>` : "")
    + `<path d="M4 0 Q${l * .5} ${-l * .08} ${l * .95} ${l * .04}" stroke="${vc}" stroke-width="${tn ? 5 : 3}" fill="none" opacity="${tn ? n2(.4 + .6 * c[1]) : 1}"/><path d="M${l * .4} ${-l * .04} l${l * .16} ${-l * .14} M${l * .6} 0 l${l * .14} ${l * .12}" stroke="${vc}" stroke-width="${tn ? 4 : 2.5}" opacity="${tn ? n2(.4 + .6 * c[1]) : 1}"/></g>`;
  return `<g transform="rotate(${rot}) scale(${sz})">${lobe(-128, 62)}${lobe(-90, 74)}${lobe(-52, 62)}</g>`; }
// the celery stalk (origin its foot; o.h 440): a pale green ribbed stalk curving a little, three leaf stems at the top
// o.tint [colour, k]: the veins tinged (and faint coloured lines up the stalk: the tubes); o.split: the lower half cut in two, o.cols [L, R]
function celery514(t, o = {}) { const h = o.h || 440, sw = 3 * Math.sin(t * 1.2 + (o.ph || 0)), tn = o.tint, sp = o.split ? -h * .5 : 0, dx = o.split ? (o.dx || 70) : 0;
  const cl = o.split ? o.cols : null, cL = cl ? [DYE514[cl[0]] || cl[0], o.k === undefined ? 1 : o.k] : tn ? [DYE514[tn[0]] || tn[0], tn[1]] : null, cR = cl ? [DYE514[cl[1]] || cl[1], o.k === undefined ? 1 : o.k] : cL;
  let s = "";
  // the leaf stems and leaves at the top (left ones take the left half's colour, right ones the right half's)
  const tops = [[-70, -110, -26, cL], [0, -150, 0, cL && cR ? (cl ? null : cL) : null], [70, -110, 26, cR]];
  tops.forEach(([x, y, r, c]) => { s += `<path d="M${n2(sw)} ${-h + 6} Q${n2(x * .4 + sw)} ${n2(-h + y * .5)} ${n2(x + sw)} ${n2(-h + y)}" stroke="#7FBF4E" stroke-width="14" fill="none" stroke-linecap="round"/>`
    + (c && c[1] > .01 ? `<path d="M${n2(sw)} ${-h + 6} Q${n2(x * .4 + sw)} ${n2(-h + y * .5)} ${n2(x + sw)} ${n2(-h + y)}" stroke="${c[0]}" stroke-width="4" fill="none" opacity="${n2(.8 * c[1])}"/>` : "")
    + TF(x + sw, -h + y, 1, celLeaf514(r, 1.25, c)); });
  // the stalk: upper part whole, lower part (o.split) as two halves standing apart
  const up = `M${n2(sw - 30)} ${-h} Q${n2(sw * .5 - 34)} ${n2((sp - h) / 2)} -34 ${sp} L34 ${sp} Q${n2(sw * .5 + 34)} ${n2((sp - h) / 2)} ${n2(sw + 30)} ${-h}Z`;
  s += `<path d="${up}" fill="url(#e514Stalk)" stroke="#5E9A3A" stroke-width="5" stroke-linejoin="round"/>`;
  for (let i = -2; i <= 2; i++) s += `<path d="M${n2(sw + i * 11)} ${-h + 8} Q${n2(sw * .5 + i * 13)} ${n2((sp - h) / 2)} ${i * 13} ${sp}" stroke="#9ACB6A" stroke-width="3" fill="none"/>`;
  const lines = (x0, x1, y0, y1, c) => c && c[1] > .01 ? [-1, 0, 1].map((i) => `<path d="M${n2(x0 + i * 10)} ${y0} Q${n2((x0 + x1) / 2 + i * 10)} ${n2((y0 + y1) / 2)} ${n2(x1 + i * 9)} ${y1}" stroke="${c[0]}" stroke-width="3.5" fill="none" opacity="${n2(.55 * c[1])}"/>`).join("") : "";
  if (!o.split) { s += `<path d="M-34 ${sp} L-30 0 H30 L34 ${sp}Z" fill="url(#e514Stalk)" stroke="#5E9A3A" stroke-width="5"/>` + lines(0, sw, 0, -h + 6, cL); }
  else { [-1, 1].forEach((sx) => { const x0 = sx * dx, c = sx < 0 ? cL : cR, d = `M${sx * 2} ${sp} L${sx * 34} ${sp} Q${n2(sx * 34 + sx * 4)} ${n2(sp * .5)} ${n2(x0 + sx * 16)} 0 L${n2(x0 - sx * 16)} 0 Q${n2(sx * 4)} ${n2(sp * .5)} ${sx * 2} ${sp}Z`;
      s += `<path d="${d}" fill="url(#e514Stalk)" stroke="#5E9A3A" stroke-width="5" stroke-linejoin="round"/>` + lines(x0, sx * 18, 0, sp, c); });
    s += lines(-14, sw - 12, sp, -h + 6, cL) + lines(14, sw + 12, sp, -h + 6, cR); }
  return s; }
// the celery stalk standing in a glass of coloured water (origin the glass's foot)
function celeryGlass514(t, o = {}) { return glass514({ back: 1 }) + celery514(t, { h: o.h || 430, tint: o.tint, ph: o.ph }) + glass514({ col: o.col || "red", lv: o.lv }); }

/* ================================================================ the cut stalk, the lens, the knife ================================================================ */
// the stalk cut across (origin its middle; about 300 wide): a C-shaped face with ribs; o.red (0..1) the ring of dots turning red; o.k dots' size
const CUTPTS514 = (() => { const p = []; for (let i = 0; i < 13; i++) { const a = Math.PI * (1.08 + .84 * i / 12); p.push([n2(124 * Math.cos(a)), n2(-4 + 112 * Math.sin(a))]); } return p; })();
function celeryCut514(t, o = {}) { const red = o.red === undefined ? 1 : o.red;
  let s = `<path d="M-150 30 Q-160 -70 -90 -112 Q0 -150 90 -112 Q160 -70 150 30 Q140 70 100 64 Q60 40 0 44 Q-60 40 -100 64 Q-140 70 -150 30Z" fill="#E6F6CF" stroke="#6FAE45" stroke-width="7" stroke-linejoin="round"/>`;
  // the ribs along the outer edge
  for (let i = 0; i < 9; i++) { const a = Math.PI * (1.1 + .8 * i / 8); s += `<circle cx="${n2(146 * Math.cos(a))}" cy="${n2(-4 + 134 * Math.sin(a))}" r="12" fill="#C8E6A2" opacity=".7"/>`; }
  s += `<path d="M-110 20 Q0 -10 110 20" stroke="#D3ECB4" stroke-width="10" fill="none"/>`;
  // the ring of dots (the water-carrying tubes cut across), near the outer edge; red as the coloured water fills them
  CUTPTS514.forEach(([x, y], i) => { const r = (o.k || 1) * (9 + 3 * hash(i, 9)); s += `<circle cx="${x}" cy="${y}" r="${n2(r + 3)}" fill="#B9DC8E"/><circle cx="${x}" cy="${y}" r="${n2(r)}" fill="${red > .02 ? DYE514.red : "#9BC86E"}" opacity="${n2(red > .02 ? .35 + .65 * red : 1)}"/>`; });
  return s; }
// the ring trace round the dots (celeryCut514's units)
const cutRingD514 = () => { const N = 24, A = (i) => Math.PI * (1.03 + .94 * i / N), out = [], inn = [];
  for (let i = 0; i <= N; i++) { out.push([n2(152 * Math.cos(A(i))), n2(-4 + 138 * Math.sin(A(i)))]); inn.push([n2(98 * Math.cos(A(i))), n2(-4 + 86 * Math.sin(A(i)))]); }
  return `M${out[0][0]} ${out[0][1]} ` + out.slice(1).map(([x, y]) => `L${x} ${y}`).join(" ") + ` Q${out[N][0] + 30} ${out[N][1] + 40} ${inn[N][0]} ${inn[N][1]} ` + inn.slice(0, N).reverse().map(([x, y]) => `L${x} ${y}`).join(" ") + ` Q${out[0][0] - 30} ${out[0][1] + 40} ${out[0][0]} ${out[0][1]}Z`; };
// a magnifying glass (origin the lens's middle; r the lens radius); inner: the picture seen through it (drawn clipped)
function lens514(r, inner, o = {}) { const id = id514("ln");
  return `<g transform="rotate(${o.rot || 40})"><rect x="${n2(r * .96)}" y="-22" width="${n2(r * 1.15)}" height="44" rx="20" fill="#7A4A26" stroke="${INK514}" stroke-width="6"/><rect x="${n2(r * .9)}" y="-14" width="40" height="28" fill="#B8C3CE"/></g>`
    + `<circle r="${r}" fill="#F4FBFF"/><clipPath id="${id}"><circle r="${r - 8}"/></clipPath><g clip-path="url(#${id})">${inner}</g>`
    + `<circle r="${r}" fill="none" stroke="#3A3F4A" stroke-width="18"/><circle r="${r - 9}" fill="none" stroke="#B8C3CE" stroke-width="4"/><path d="M${n2(-r * .55)} ${n2(-r * .5)} Q${n2(-r * .3)} ${n2(-r * .78)} 0 ${n2(-r * .8)}" stroke="#fff" stroke-width="10" fill="none" opacity=".6" stroke-linecap="round"/>`; }
// a kitchen knife lying on a wooden board (origin the board's middle) and the ASK AN ADULT badge
function knife514(o = {}) { return `<rect x="-200" y="-40" width="400" height="80" rx="20" fill="url(#e514Board)" stroke="#8A5A30" stroke-width="5"/>`
  + `<g transform="translate(-20 -2) rotate(-6)"><path d="M-130 -10 H60 Q100 -10 120 6 H-130Z" fill="#DDE3EA" stroke="#6E7A88" stroke-width="4"/><rect x="-220" y="-14" width="96" height="26" rx="10" fill="#2B2F36"/></g>`
  + (o.badge === false ? "" : TF(120, -90, 1, tpill(0, 0, "ASK AN ADULT", 26, "#C2410C", "#fff", { w: 700 }))); }
// one tube close (origin its middle; r): the tube's round end, water and mineral-salt specks moving up inside it (the tube seen at an angle)
function tubeEnd514(t, r = 200, o = {}) { const id = id514("te"); let s = `<circle r="${r + 30}" fill="#B9DC8E"/><circle r="${r}" fill="#CFE9FF" stroke="#3A86C8" stroke-width="10"/>`;
  s += `<clipPath id="${id}"><circle r="${r - 6}"/></clipPath><g clip-path="url(#${id})"><rect x="${-r}" y="${-r}" width="${2 * r}" height="${2 * r}" fill="${o.red ? DYE514.red : "#6FB8EE"}" opacity="${o.red ? .5 : .55}"/>`;
  for (let i = 0; i < 12; i++) { const a = hash(i, 3) * 6.28, rr = (r - 30) * Math.sqrt(hash(i, 5)), ph = (t * .6 + hash(i, 7)) % 1, k = .5 + ph;
    s += `<circle cx="${n2(rr * Math.cos(a))}" cy="${n2(rr * Math.sin(a))}" r="${n2(12 * k)}" fill="#E8F6FF" opacity="${n2(.85 * (1 - ph))}"/>`; }
  for (let i = 0; i < 9; i++) { const a = hash(i, 13) * 6.28, rr = (r - 40) * Math.sqrt(hash(i, 15)); s += `<rect x="${n2(rr * Math.cos(a) - 7)}" y="${n2(rr * Math.sin(a) - 7)}" width="14" height="14" rx="3" fill="#F2F2E6" stroke="#9A9A80" stroke-width="2" transform="rotate(${n2(t * 40 + i * 30)} ${n2(rr * Math.cos(a))} ${n2(rr * Math.sin(a))})"/>`; }
  return s + `</g><circle r="${r}" fill="none" stroke="#3A86C8" stroke-width="10"/>`; }
// the stalk cut lengthwise (origin the foot; o.h 640): the pale inside face, red lines (the tubes) running up and into the leaves; o.red 0..1
// quality pass (12 Dec, audit: "no glass of red water; the whole stalk red stripes; nothing moves"): o.rise 0..1 = how far up the red dye has
// crept in the tubes (green flesh, pale green tubes above the dye front, the dye moving up in dashes); the leaves' veins redden at the top
function celeryLong514(t, o = {}) { const h = o.h || 640, rise = o.rise, red = rise !== undefined ? clamp((rise - .9) * 10) : o.red === undefined ? 1 : o.red, c = DYE514.red;
  let s = "";
  [[-90, -120, -30], [0, -170, 0], [90, -120, 30]].forEach(([x, y, r]) => { s += `<path d="M0 ${-h + 6} Q${x * .4} ${-h + y * .5} ${x} ${-h + y}" stroke="#7FBF4E" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0 ${-h + 6} Q${x * .4} ${-h + y * .5} ${x} ${-h + y}" stroke="${c}" stroke-width="5" fill="none" opacity="${n2(.85 * red)}"/>` + TF(x, -h + y, 1, celLeaf514(r, 1.4, [c, red])); });
  if (rise !== undefined) { const top = -h * clamp(rise) + 4;
    s += `<path d="M-60 0 L-56 ${-h} H56 L60 0Z" fill="#D9EFB8" stroke="#6FAE45" stroke-width="7" stroke-linejoin="round"/>`;
    for (let i = 0; i < 5; i++) { const x = -40 + i * 20; s += `<path d="M${x} -4 L${x * .9} ${-h + 4}" stroke="#9BC86E" stroke-width="7" stroke-linecap="round"/>`
      + `<path d="M${x} -4 L${n2(x * (1 - .1 * clamp(rise)))} ${n2(top)}" stroke="${c}" stroke-width="7" stroke-linecap="round" opacity=".85"/>`
      + `<path d="M${x} -4 L${n2(x * (1 - .1 * clamp(rise)))} ${n2(top)}" stroke="#FF8A8A" stroke-width="3" stroke-dasharray="10 26" stroke-dashoffset="${n2(t * 60 + i * 9)}" stroke-linecap="round"/>`; }
    return s; }
  s += `<path d="M-60 0 L-56 ${-h} H56 L60 0Z" fill="#F0FADF" stroke="#6FAE45" stroke-width="7" stroke-linejoin="round"/>`;
  for (let i = 0; i < 5; i++) { const x = -40 + i * 20; s += `<path d="M${x} -4 L${x * .9} ${-h + 4}" stroke="${red > .02 ? c : "#9BC86E"}" stroke-width="7" stroke-linecap="round" opacity="${n2(red > .02 ? .45 + .5 * red : 1)}"/>`; }
  return s; }
// a juice box (origin its foot; 120 wide, 180 tall) and its bendy straw (no brand: a plain orange-and-green box)
const juiceBox514 = () => `<ellipse cx="0" cy="4" rx="70" ry="10" fill="${INK514}" opacity=".16"/><path d="M-60 0 V-160 L-40 -180 H60 V-20 Z" fill="#FF9A3C" stroke="${INK514}" stroke-width="6" stroke-linejoin="round"/><path d="M-60 -160 H40 L60 -180" fill="none" stroke="${INK514}" stroke-width="5"/>`
  + `<circle cx="-6" cy="-86" r="34" fill="#FFD34D"/><path d="M-26 -60 Q-6 -100 20 -66" stroke="#4FA23A" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M-14 -170 V-260 Q-14 -278 4 -282 L40 -292" stroke="#FFFFFF" stroke-width="14" fill="none" stroke-linecap="round"/><path d="M-14 -170 V-260 Q-14 -278 4 -282 L40 -292" stroke="#E0303A" stroke-width="5" stroke-dasharray="10 10" fill="none"/>`;

/* ================================================================ the ride ================================================================ */
// the ride's whole plant, the soil cut away (origin the soil's surface): white roots, a green stem, leaves in pairs, a pink flower at the top
const FP514 = { top: -560 };
const FPROOTS514 = ["M0 0 C-10 80 -60 140 -150 220", "M0 0 C10 90 70 150 160 210", "M0 0 C0 100 -10 180 -20 270", "M-60 110 C-110 130 -150 140 -220 130", "M50 110 C110 120 160 120 230 100", "M-10 160 C-50 200 -70 230 -90 270", "M10 170 C40 210 70 240 100 270"];   // the roots (flowerPlant514 units)
const fpStem514 = (sw) => `M0 0 C${n2(6 + sw * .2)} -200 ${n2(-6 + sw * .6)} -380 ${n2(sw)} -520`;
function flowerPlant514(t, o = {}) { const sw = 6 * Math.sin(t * 1.1), g = clamp(o.glow || 0), id = id514("fp");
  let s = `<path d="M-430 0 H430 L400 300 H-400Z" fill="url(#e514Soil)" stroke="#3E2A18" stroke-width="5" stroke-dasharray="20 12"/><path d="M-430 0 H430" stroke="#5A3A22" stroke-width="10"/>`;
  for (let i = 0; i < 30; i++) s += `<circle cx="${n2((hash(i, 2) - .5) * 800)}" cy="${n2(20 + hash(i, 4) * 260)}" r="${n2(5 + 6 * hash(i, 6))}" fill="#3A2616" opacity=".55"/>`;
  const roots = FPROOTS514;
  roots.forEach((d, i) => { s += `<path d="${d}" stroke="#F4EEDC" stroke-width="${i < 3 ? 12 : 7}" fill="none" stroke-linecap="round"/>`; });
  // the stem, the leaves in pairs, the flower
  s += `<path d="${fpStem514(sw)}" stroke="#2E6E24" stroke-width="30" fill="none" stroke-linecap="round"/><path d="${fpStem514(sw)}" stroke="#5DB848" stroke-width="22" fill="none" stroke-linecap="round"/>`;
  const leafAt = (u, side, sz) => { const y = -520 * u, x = sw * u * u; return `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${side > 0 ? -24 : 204}) scale(${sz})"><path d="M0 0 Q60 -46 150 -8 Q70 36 0 0Z" fill="#5DBB46" stroke="#2E7A28" stroke-width="5"/><path d="M6 0 Q70 -12 140 -8" stroke="#2E7A28" stroke-width="3" fill="none"/>`
    + (g > .01 ? `<path d="M6 0 Q70 -12 140 -8 M50 -6 l20 -20 M90 -8 l18 16" stroke="#3A9BEA" stroke-width="5" fill="none" opacity="${n2(g)}"/>` : "") + `</g>`; };
  s += leafAt(.35, 1, 1) + leafAt(.35, -1, 1) + leafAt(.62, 1, .85) + leafAt(.62, -1, .85);
  const fx = sw, fy = -540; s += `<g transform="translate(${n2(fx)} ${fy})">` + [0, 1, 2, 3, 4].map((i) => `<g transform="rotate(${i * 72})"><ellipse cx="0" cy="-58" rx="42" ry="60" fill="url(#e514Petal)" stroke="#D0567E" stroke-width="4"/>`
    + (g > .01 ? `<path d="M0 -14 V-96 M0 -50 l-16 -22 M0 -60 l16 -24" stroke="#3A9BEA" stroke-width="4" fill="none" opacity="${n2(g)}"/>` : "") + `</g>`).join("") + `<circle r="30" fill="#FFD34D" stroke="#C98A00" stroke-width="5"/></g>`;
  // the water-carrying tubes glowing: from the root tips, up the roots and the stem
  if (g > .01) { roots.forEach((d) => { s += `<path d="${d}" stroke="#3A9BEA" stroke-width="5" fill="none" opacity="${n2(g)}"/>`; });
    s += `<path d="${fpStem514(sw)}" stroke="#3A9BEA" stroke-width="6" fill="none" opacity="${n2(g)}"/><path d="${fpStem514(sw)}" stroke="#CFEFFF" stroke-width="16" fill="none" opacity="${n2(.25 * g)}"/>`; }
  if (o.flow) { const pts = (u) => { const y = -520 * u; return [n2(sw * u * u), n2(y)]; };
    for (let i = 0; i < 8; i++) { const u = (t * .25 + i / 8) % 1, [x, y] = pts(u); s += `<ellipse cx="${x}" cy="${y}" rx="7" ry="10" fill="#3A9BEA" stroke="#fff" stroke-width="2.5" opacity="${n2(o.flow * Math.min(1, u * 6, (1 - u) * 6))}"/>`; }
    roots.slice(0, 3).forEach((d, j) => { const P = [[-150, 220], [160, 210], [-20, 270]][j]; for (let i = 0; i < 2; i++) { const u = (t * .3 + i / 2 + j * .2) % 1; s += `<ellipse cx="${n2(lerp(P[0], 0, u))}" cy="${n2(lerp(P[1], 0, u))}" rx="6" ry="8" fill="#3A9BEA" stroke="#fff" stroke-width="2" opacity="${n2(o.flow * Math.min(1, u * 5, (1 - u) * 5))}"/>`; } }); }
  return s; }
// inside a water-carrying tube (screen units): a tall see-through tube up the middle of the frame, its walls ringed, the stem's green round it,
// water rushing UP (bright streaks, drops) past the riders
function rideTube514(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#7CC45E"/>`;
  for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const x = k ? 1560 : 40, y = ((i * 230 + t * 700) % 1380) - 240; s += `<rect x="${x}" y="${n2(y)}" width="320" height="200" rx="60" fill="#9ED67E" stroke="#4E9A3A" stroke-width="6"/>`; }
  s += `<rect x="420" y="-20" width="1080" height="1120" fill="url(#e514Tube)"/><rect x="420" y="-20" width="1080" height="1120" fill="#5CB8F0" opacity=".38"/>`;
  for (let i = 0; i < 9; i++) { const y = ((i * 150 + t * 520) % 1350) - 150; s += `<path d="M420 ${n2(y)} q540 40 1080 0" stroke="#3A86C8" stroke-width="12" fill="none" opacity=".55"/>`; }   // the ringed wall, sliding DOWN as we rise
  s += `<path d="M420 -20 V1100 M1500 -20 V1100" stroke="#2F6FA8" stroke-width="16"/>`;
  for (let i = 0; i < 18; i++) { const x = 470 + hash(i, 41) * 980, y = ((hash(i, 43) * 1300 + t * 1500) % 1400) - 200; s += `<path d="M${n2(x)} ${n2(y)} v${n2(110 + 120 * hash(i, 45))}" stroke="#fff" stroke-width="${n2(4 + 6 * hash(i, 47))}" stroke-linecap="round" opacity=".6"/>`; }
  for (let i = 0; i < 6; i++) { const x = 500 + hash(i, 61) * 920, y = ((hash(i, 63) * 1200 - t * 300) % 1300 + 1300) % 1300 - 100; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="18" rx="4" fill="#F2F2E6" stroke="#9A9A80" stroke-width="3" transform="rotate(${n2(t * 60 + i * 40)} ${n2(x + 9)} ${n2(y + 9)})"/>`; }   // mineral-salt specks rising with the water
  return s; }
// the tube branching into a leaf's veins (left) and into a petal's veins (right), water flowing out along them (screen units)
function rideVein514(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#E9F7FF"/>`;
  // the leaf (left)
  s += `<g transform="translate(470 560)"><path d="M0 420 Q-380 120 -60 -420 Q380 -60 0 420Z" fill="#6CC24A" stroke="#2E7A28" stroke-width="10"/>`;
  const vein = (d, w, k) => `<path d="${d}" stroke="#2E7A28" stroke-width="${w + 6}" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#5CB8F0" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-dasharray="26 16" stroke-dashoffset="${n2(-t * 90 * k)}"/>`;
  s += vein("M0 440 Q-30 0 -60 -400", 16, 1) + [[-20, 220, -190, 110], [-30, 80, -200, -40], [-42, -80, -170, -200], [-14, 180, 140, 40], [-28, 20, 130, -110], [-44, -150, 70, -280]].map(([x0, y0, x1, y1]) => vein(`M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 - 20} ${x1} ${y1}`, 8, .8)).join("") + `</g>`;
  // the petal (right)
  s += `<g transform="translate(1440 560)"><path d="M0 420 Q-360 160 -200 -260 Q0 -470 200 -260 Q360 160 0 420Z" fill="url(#e514Petal)" stroke="#D0567E" stroke-width="10"/>`;
  s += vein("M0 440 Q0 0 0 -380", 14, 1) + [[0, 200, -170, 20], [0, 60, -180, -150], [0, 200, 170, 20], [0, 60, 180, -150], [0, -100, -90, -300], [0, -100, 90, -300]].map(([x0, y0, x1, y1]) => vein(`M${x0} ${y0} Q${(x0 + x1) / 2} ${y0 - 30} ${x1} ${y1}`, 7, .8)).join("") + `</g>`;
  return s; }
// one big pink petal as a ground (screen units): its veins, the green stem and a leaf far below
function petalBig514(t, o = {}) { const sky = o.sunset ? `<rect width="1920" height="1080" fill="#FFB27A"/><rect width="1920" height="540" fill="#FFD6A0"/>` : `<rect width="1920" height="1080" fill="url(#e514Sky)"/>`;
  let s = sky + (o.sunset ? sunDisc512(1600, 220, 90) : sunDisc512(260, 160, 70));
  s += `<path d="M960 1100 C940 980 1000 900 960 820" stroke="#3E8A2E" stroke-width="60" fill="none"/>`;
  s += `<path d="M-60 1100 Q120 640 960 700 Q1800 640 1980 1100Z" fill="url(#e514Petal)" stroke="#D0567E" stroke-width="12"/>`;
  [[-500, -260], [-250, -150], [0, -120], [250, -150], [500, -260]].forEach(([dx, dy], i) => { s += `<path d="M960 1100 Q${960 + dx * .5} ${900 + dy * .4} ${960 + dx} ${n2(900 + dy * .6)}" stroke="#E86A98" stroke-width="10" fill="none" opacity=".6"/>`; });
  return s; }

/* ================================================================ the fair test ================================================================ */
// a leafy shoot standing in water (origin the stem's foot; 420 tall): o.n leaves (2 few, 8 many), in pairs up the stem
function shoot514(t, o = {}) { const n = o.n || 2, h = o.h || 640, sw = 3 * Math.sin(t * 1.2 + (o.ph || 0));
  let s = `<path d="M0 0 Q${n2(sw * .5)} ${-h / 2} ${n2(sw)} ${-h}" stroke="#2E6E24" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M0 0 Q${n2(sw * .5)} ${-h / 2} ${n2(sw)} ${-h}" stroke="#5DB848" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  const rows = Math.ceil(n / 2); for (let i = 0; i < n; i++) { const r = Math.floor(i / 2), side = i % 2 ? -1 : 1, u = n <= 2 ? .9 : .74 + .24 * r / Math.max(1, rows - 1), y = -h * u, x = sw * u;
    s += `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${side > 0 ? -30 : 210})"><path d="M0 0 Q44 -34 110 -6 Q50 26 0 0Z" fill="#5DBB46" stroke="#2E7A28" stroke-width="4"/><path d="M4 0 Q50 -8 100 -6" stroke="#2E7A28" stroke-width="2.5" fill="none"/></g>`; }
  return s; }
// the jar with its shoot standing in it (origin the jar's foot): the shoot first, the glass over it
const jarShoot514 = (t, o = {}) => TF(0, -24, 1, shoot514(t, { n: o.n, ph: o.ph })) + jar514(t, o);
// a tall measuring jar (origin its foot; 200 wide, 420 tall): ML marks 0..100 (every 10, numbers every 20); o.ml the water level; o.from a
// dashed line at the start level (100 ML); o.trace (0..1: a red trace of the drop from the start level to the water level)
function jar514(t, o = {}) { const H = 400, y0 = -20, per = (H - 40) / 100, ly = (ml) => y0 - ml * per, ml = o.ml === undefined ? 100 : o.ml;
  let s = `<ellipse cx="0" cy="4" rx="110" ry="12" fill="${INK514}" opacity=".16"/>`;
  s += `<path d="M-90 ${n2(ly(ml))} V-8 Q-90 0 -82 0 H82 Q90 0 90 -8 V${n2(ly(ml))}Z" fill="#7FC4F0" opacity=".8"/><ellipse cx="0" cy="${n2(ly(ml))}" rx="90" ry="10" fill="#A8DAF6"/>`;
  if (o.oil) s += `<path d="M-90 ${n2(ly(ml) - 12)} H90 V${n2(ly(ml) + 2)} H-90Z" fill="#F2C94C" opacity=".95"/><ellipse cx="0" cy="${n2(ly(ml) - 12)}" rx="90" ry="9" fill="#F8DE7E"/>`;   /* audit: a layer of oil on top stops evaporation (the fair test); drawn under the glass and scale so the 100 mark stays readable */
  s += `<path d="M-96 ${-H - 20} V-10 Q-96 0 -86 0 H86 Q96 0 96 -10 V${-H - 20}" fill="url(#e514Jar)" stroke="#6E98BA" stroke-width="6"/><ellipse cx="0" cy="${-H - 20}" rx="96" ry="12" fill="none" stroke="#6E98BA" stroke-width="5"/>`;
  for (let m = 10; m <= 100; m += 10) { const y = ly(m); s += `<path d="M44 ${n2(y)} H${m % 20 ? 70 : 86}" stroke="#2F5F88" stroke-width="4"/>` + (m % 20 ? "" : T(36, n2(y + 9), String(m), 24, "#2F5F88", { a: "end", w: 700 })); }
  s += T(114, n2(ly(100) + 9), "ML", 24, "#2F5F88", { a: "start", w: 700 });   /* beside the 100 mark, clear of the stem */
  if (o.from) s += `<path d="M-100 ${n2(ly(100))} H100" stroke="${INK514}" stroke-width="4" stroke-dasharray="12 8"/>`;
  if (o.trace) s += hiTrace514(`M-104 ${n2(ly(100))} V${n2(ly(ml))} H104 V${n2(ly(100))}Z`, clamp(o.trace), 8);
  return s; }
// the three runs and the AVERAGE row (origin its top-left; 900 x 420): columns FEW LEAVES | MANY LEAVES (ml taken in); o.rows (0..3), o.avg 0..1
const RUNS514 = [[17, 41], [18, 43], [19, 42]], AVG514 = [18, 42];
function runTable514(t, o = {}) { const W = 900, rh = 84, n = o.rows === undefined ? 3 : o.rows, a = clamp(o.avg || 0);
  let s = `<g filter="url(#drop)"><rect width="${W}" height="${rh * 5}" rx="22" fill="#FFFDF6"/></g><rect width="${W}" height="${rh}" rx="22" fill="#2F5F88"/><rect y="${rh - 22}" width="${W}" height="22" fill="#2F5F88"/>`
    + T(150, 54, "RUN", 34, "#fff") + T(450, 54, "FEW LEAVES", 34, "#fff") + T(750, 54, "MANY LEAVES", 34, "#fff");
  RUNS514.forEach(([a1, b1], i) => { const y = rh * (i + 1); s += `<path d="M20 ${y} H${W - 20}" stroke="#D9C9A8" stroke-width="3"/>`; if (i >= n) return;
    s += T(150, y + 58, String(i + 1), 40, INK514) + T(450, y + 58, `${a1} ML`, 40, INK514) + T(750, y + 58, `${b1} ML`, 40, INK514); });
  s += `<path d="M300 ${rh} V${rh * 5 - 10} M600 ${rh} V${rh * 5 - 10}" stroke="#D9C9A8" stroke-width="3"/>`;
  if (a > .01) s += OP(a, `<rect x="8" y="${rh * 4 + 4}" width="${W - 16}" height="${rh - 12}" rx="16" fill="${P.sun}"/>` + T(150, rh * 4 + 56, "AVERAGE", 36, INK514) + T(450, rh * 4 + 58, `${AVG514[0]} ML`, 44, INK514) + T(750, rh * 4 + 58, `${AVG514[1]} ML`, 44, INK514));
  return s; }

/* ================================================================ the cards, the easel, the sign ================================================================ */
// the three card pictures (origin the middle of a 460 x 460 picture): a rose in a blue and a red cup; 1 all purple, 2 still white, 3 part blue,
// part red; 0: the lock-in ring's picture (the split rose with a "?")
function cardPic514(t, n) { const bgc = ["#FFF0D8", "#F3E8FF", "#EEF6E6", "#E6F1FB"][n];
  let s = `<rect x="-230" y="-230" width="460" height="460" fill="${bgc}"/><rect x="-230" y="150" width="460" height="80" fill="#E2C9A0"/>`;
  const o = n === 1 ? { all: "purple" } : n === 2 ? {} : n === 3 ? { tint: { L: "blue", R: "red" } } : { q: 1 };
  s += TF(0, 200, .68, roseCups514(t, { dx: 110, h: 520, sh: 220, ...o, ...(n === 1 ? { tint: null } : n === 2 ? { tint: null } : {}) }));
  return s; }
// Momo's MY NOTES easel (the P5 three-statement easel: origin the easel's feet; the board 1520 wide); THREE statements, line 1 the mistake
const NTS514 = 46, NX514 = -650;
function easelM514(t, o = {}) { const lit = o.lit || [0, 0, 0], st = clamp(o.strike || 0), fx = clamp(o.fix || 0); let s = "";
  const row = (x, y, txt, col = INK514, z = NTS514) => `<text x="${n2(x)}" y="${y}" font-family="${FAM514}" font-weight="700" font-size="${z}" fill="${col}" xml:space="preserve">${esc(txt)}</text>`;
  const num = (n, y) => `<circle cx="-694" cy="${y}" r="26" fill="#E2725B"/>` + T(-694, y + 13, String(n), 36, "#fff");
  const g = fx > .02 ? 70 : 0;
  const band = (i, y, h) => lit[i] > .02 ? `<rect x="-728" y="${y}" width="1200" height="${h}" rx="18" fill="${P.sun}" opacity="${n2(.4 * lit[i])}"/>` : "";
  // line 1 (the mistake): one row; "food" struck through; the green rewrite under it
  const y1 = -826, p0 = "Roots absorb ", w0 = "food", p1 = " from the soil.", X = (str) => NX514 + tw(str, NTS514, 700, FAM514), xa = X(p0), xb = X(p0 + w0);
  s += band(0, y1, 96 + g) + num(1, y1 + 46) + row(NX514, y1 + 62, p0) + row(xa, y1 + 62, w0, st > .5 ? "#8E86A8" : INK514) + row(xb, y1 + 62, p1);
  if (st > .02) s += `<path d="M${n2(xa - 6)} ${y1 + 46} H${n2(xa - 6 + (xb - xa + 12) * st)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`;
  if (fx > .02) { const f1 = "Roots absorb water and mineral salts from the soil.", fz = 40, w = tw(f1, fz, 700, FAM514), cid = id514("mfx");
    s += `<clipPath id="${cid}"><rect x="${NX514 - 40}" y="${y1 + 84}" width="${n2(clamp(fx * 1.2) * (w + 80))}" height="70"/></clipPath>`
      + `<g clip-path="url(#${cid})"><path d="M${NX514 + 4} ${y1 + 100} l14 -12 l14 12" stroke="#1F8A4C" stroke-width="5" fill="none" stroke-linecap="round"/><text x="${NX514 + 40}" y="${y1 + 134}" font-family="${FAM514}" font-weight="700" font-size="${fz}" fill="#1F8A4C">${esc(f1)}</text></g>`; }
  // line 2 (correct): two rows
  const y2 = y1 + 110 + g;
  s += `<path d="M-720 ${y2 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(1, y2 - 4, 150) + num(2, y2 + 44) + row(NX514, y2 + 60, "Water-carrying tubes run through the") + row(NX514, y2 + 118, "roots, stem and leaves.");
  // line 3 (correct): one row
  const y3 = y2 + 164;
  s += `<path d="M-720 ${y3 - 14} H700" stroke="#D9C9A8" stroke-width="3"/>` + band(2, y3 - 4, 96) + num(3, y3 + 44) + row(NX514, y3 + 60, "A plant has a transport system.");
  // the doodles (right column): 1 a root in soil (after the fix: blue drops going into it); 2 a small plant with blue lines from its roots to
  // its leaves; 3 a small plant with its tubes glowing
  const bx = 600, sw = clamp((fx - .3) / .5);
  s += `<g transform="translate(${bx} ${y1 + 50})"><rect x="-80" y="-10" width="160" height="70" rx="10" fill="#8A5E3A"/><path d="M0 -40 V10 Q-10 40 -40 56 M0 20 Q20 40 46 50" stroke="#F4EEDC" stroke-width="9" fill="none" stroke-linecap="round"/>`
    + OP(sw, [[-40, 30], [40, 30], [0, 48]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="11" fill="#3A9BEA" stroke="#fff" stroke-width="2"/>`).join("")) + `</g>`;
  s += TF(bx, y2 + 96, .2, flowerPlant514(t, { glow: 1 }));
  s += TF(bx + 4, y3 + 88, .26, celeryGlass514(t, { col: "red", tint: ["red", 1] }));
  const H = 520 + g;
  return `<ellipse cx="0" cy="2" rx="500" ry="18" fill="${INK514}" opacity=".22"/><path d="M-300 -800 L-470 0 M300 -800 L470 0 M0 -820 L0 -60" stroke="#8A5A36" stroke-width="22" stroke-linecap="round"/><rect x="-500" y="-176" width="1000" height="26" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="4"/>`
    + `<g filter="url(#drop)"><rect x="-760" y="-930" width="1520" height="${H}" rx="18" fill="#FFFDF6"/></g><rect x="-760" y="-930" width="1520" height="96" rx="18" fill="#FFE1D6"/><circle cx="-700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/><circle cx="700" cy="-916" r="12" fill="#C9D2DC" stroke="#8E9AA8" stroke-width="4"/>`
    + T(-700, -860, "MY NOTES", 54, "#B0561E", { a: "start", ls: 5 }) + s; }
// a plain SCIENCE HELP DESK sign (origin its middle; 360 x 120)
const helpSign514 = () => `<g filter="url(#dropS)"><rect x="-190" y="-58" width="380" height="116" rx="14" fill="#FFF8EA" stroke="${INK514}" stroke-width="5"/></g>` + T(0, -8, "SCIENCE", 40, "#0F9E8E", { ls: 3 }) + T(0, 38, "HELP DESK", 40, "#0F9E8E", { ls: 3 });
// the Help Desk (origin the table top's middle; ep2art.js deskV3, its own sign left off, the plain sign on the cloth)
const desk514 = (t, o = {}) => deskV3(t, { noSign: true, ding: o.ding }) + TF(0, 112, .8, helpSign514());
