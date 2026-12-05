// s2.js: P5 EP1 Explained: ZOOM IN! (Dr Binocs style: the dive into the panda photo on the Help Desk tablet; the panda mother and her cub
// big on a plain backdrop with bamboo: REPRODUCE (chip), OFFSPRING (the cub lit); Momo: but WHY?; CONTINUITY (three panda generations, one
// after another, then the strip runs on); the cub close, its eye patches, ears and legs red-traced; the mother and the cub side by side, the
// same three traced: CHARACTERISTICS; FROM PARENTS TO THEIR YOUNG; Basil: never baby lizards) and THE RIDE INTO A BAMBOO LEAF (The Magic
// School Bus: the Sparkle Warp shrink onto the leaf in the cub's paw; the trio tiny on its surface; box-like units packed side by side (TAP!
// TAP!): CELLS; MARK SENTENCE CARD 1; Basil: even ME?; BASIC UNIT OF LIFE (WOW!); Pip: a microscope; the Sparkle Warp POP! back; MARK
// SENTENCE CARD 2). Camera moves: the two of the episode (the ZOOM IN! dive, the Sparkle Warp shrink in).
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for life cycles / reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a closed path round points pts (smooth), and an ellipse path, in local units
const ellD = (cx, cy, rx, ry, rot = 0) => { const a = rot * Math.PI / 180, P_ = (u) => [cx + rx * Math.cos(u) * Math.cos(a) - ry * Math.sin(u) * Math.sin(a), cy + rx * Math.cos(u) * Math.sin(a) + ry * Math.sin(u) * Math.cos(a)];
  let d = ""; for (let i = 0; i <= 36; i++) { const p = P_(i / 36 * Math.PI * 2); d += (i ? " L" : "M") + n2(p[0]) + " " + n2(p[1]); } return d + "Z"; };
// a panda's part outline mapped into the panda's group units (o as given to panda51: x, cub)
const pMap = (o) => (p) => pandaPt51(p, o);
function pandaPartD(part, o = {}) { const m = pMap(o), H = PANDA51, poly = (pts) => pts.map((p, i) => (i ? "L" : "M") + n2(m(p)[0]) + " " + n2(m(p)[1])).join(" ") + "Z";
  const ell = (cx, cy, rx, ry, rot) => { const a = rot * Math.PI / 180, pts = []; for (let i = 0; i < 36; i++) { const u = i / 36 * Math.PI * 2; pts.push([cx + rx * Math.cos(u) * Math.cos(a) - ry * Math.sin(u) * Math.sin(a), cy + rx * Math.cos(u) * Math.sin(a) + ry * Math.sin(u) * Math.cos(a)]); } return poly(pts); };
  if (part === "eyes") return ell(H.eyeL[0], H.eyeL[1], 33, 43, 32) + " " + ell(H.eyeR[0], H.eyeR[1], 33, 43, -32);
  if (part === "ears") return ell(H.earL[0], H.earL[1], 45, 45, 0) + " " + ell(H.earR[0], H.earR[1], 45, 45, 0);
  return ell(-92, -36, 70, 52, 0) + " " + ell(92, -36, 70, 52, 0) + " " + ell(-112, -142, 40, 74, -8) + " " + ell(112, -142, 40, 74, 8); }
// the pandas' set: a soft green backdrop, bamboo stalks behind (o.bam false: none)
const bamBack = (t, o = {}) => plainBackdrop({ c0: "#F4FFEA", c1: "#BFE3A8" }) + (o.bam === false ? "" : `<g opacity=".9">${bamboo51(t, 140, 1100, 900, { n: 5, ph: 0 })}${bamboo51(t, 1780, 1100, 960, { n: 5, ph: 1.3 })}${bamboo51(t, 1640, 1100, 700, { n: 3, ph: 2.1 })}</g>`);
// 15: the mother (eating bamboo) and her cub, big, on the plain backdrop
const ZP = { x: 820, y: 1000, k: 1.35 };
const MOMPANDA = { x: -120, stalk: 1 }, CUBPANDA = { cub: 1, x: 230 };
const pandasAt = (t, x, y, k, o = {}) => TF(x, y, k, panda51(t, { ...MOMPANDA, ...(o.m || {}) }) + panda51(t, { ...CUBPANDA, ...(o.c || {}) }));
function shotPandas(t, o = {}) { const { x, y, k } = ZP; let s = bamBack(t) + pandasAt(t, x, y, k);
  if (o.bare) return s;
  return s + chip(t, MK("zrepro") - .1, 1440, 520, "REPRODUCE", 58, P.sun) + chip(t, MK("zyoung") - .1, 1440, 640, "make YOUNG", 46, "#fff", P.ink) + chip(t, MK("zkind") - .1, 1440, 750, "of their OWN KIND", 44, "#fff", "#2E8B3A"); }
// 16: the cub lit (closer), OFFSPRING: a plain line to the cub; the mother at the side
const ZC = { x: 560, y: 1150, k: 1.75 };
function shotCub(t) { const { x, y, k } = ZC, g = .55 * clamp((t - MK("zcub") + .1) / .4), cp = pandaPt51([0, -200], CUBPANDA);
  return plainBackdrop({ c0: "#FFFBEF", c1: "#F1DDB2" }) + bamboo51(t, 1800, 1100, 900, { n: 4, ph: .7 })
    + TF(x, y, k, panda51(t, MOMPANDA) + `<ellipse cx="${CUBPANDA.x}" cy="-130" rx="190" ry="190" fill="#FFF6B0" opacity="${n2(g)}"/>` + panda51(t, CUBPANDA))
    + partTag(t, MK("kwoffspring") + 2.4, 1430, 760, "OFFSPRING", "its parents' young", "#C2410C", x + k * cp[0] + 60, y + k * cp[1], { size: 58 }); }
// 17: Momo close on the soft green backdrop, the pandas small behind (blurred): but WHY?
function shotMomoWhy(t) { return `<g filter="url(#stB6)">${bamBack(t)}${pandasAt(t, 1300, 900, .9)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".25"/>`
  + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"]] }) + say("z104", 1320, 300, t, { maxW: 600 }); }
// 18 / 19: the generations: a strip of panda families, one after another (parents and their young; that young grown up, with a mate and
// their young; and on); o.run (the strip runs on: it slides left as the years pass)
const GEN_W = 640;
function genStrip(t, o = {}) { const run = o.run !== undefined ? Math.max(0, t - o.run) * 75 : 0, n = o.n || 3, y = o.y || 900, k = o.k || .58, x0 = (o.x0 || 330) - run;
  let s = ""; for (let i = 0; i < n; i++) { const gx = x0 + i * GEN_W; if (gx < -400 || gx > 2300) continue; const op = o.fadeIn ? clamp((t - o.fadeIn - i * .55) / .4) : 1;
    s += OP(op, TF(gx, y, k, panda51(t, { x: -170 }) + panda51(t, { x: 170 }) + panda51(t, { cub: 1, x: 0 }))
      + tpill(gx, y + 70, i === 0 ? "PANDAS" : "THEIR YOUNG", 40, i === 0 ? "#fff" : P.sun, P.ink, { w: 700 }) + (o.years ? tpill(gx, y - 330 * k - 110, `YEAR ${1 + i * 6}`, 34, P.ink, "#fff", { w: 700 }) : ""));
    if (i > 0) s += OP(op, `<path d="M${gx - GEN_W / 2 - 30} ${n2(y - 150 * k / .58)} l40 40 l-40 40" stroke="#C2410C" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); }
  return s; }
function shotGens(t) { return plainBackdrop({ c0: "#FFF8E8", c1: "#F2D9A4" }) + genStrip(t, { fadeIn: LA("z105") - .2, k: .78, y: 930, x0: 330 }) + chip(t, MK("kwcontinuity") + 2.45, 760, 230, "THEIR KIND CARRIES ON", 50, "#fff", "#2E8B3A"); }
// 19 WIDE: the bamboo forest; the strip runs on and on (five families, smaller), a year ribbon under them
function shotGensRun(t) { const a = LA("z106") - .4;
  return `<rect width="1920" height="1080" fill="#CDEBFF"/>` + [120, 420, 760, 1100, 1500, 1820].map((x, i) => bamboo51(t, x, 1100, 760 + 90 * (i % 3), { n: 4, ph: i })).join("") + `<rect y="830" width="1920" height="250" fill="#9FD27A"/>`
    + genStrip(t, { run: a, n: 8, x0: 330, y: 830, k: .5, years: 1 }) + chip(t, MK("zyear") - .2, 760, 230, "YEAR AFTER YEAR", 56, P.sun); }
// 20: the cub close (whole, big, at the right of centre): red traces round the eye patches, the ears and the legs, one at a time (labels at the left)
const ZCC = { x: 1100, y: 1030, k: 2.8 };
function shotCubClose(t) { const { x, y, k } = ZCC, a = MK("zeye") - .1, b = MK("zears") - .5, c = MK("zlegs") - .4, o = { cub: 1, x: 0 }, at = (p) => { const q = pandaPt51(p, o); return [x + k * q[0], y + k * q[1]]; };
  const tr = (part, t0) => t > t0 ? TF(x, y, k, redTrace(pandaPartD(part, o), clamp((t - t0) / .7), 8, k)) : "";
  const e = at([-36, -336]), ea = at([-74, -408]), l = at([-92, -36]);
  return plainBackdrop({ c0: "#FFFBEF", c1: "#E8D6B0" }) + bamboo51(t, 1700, 1100, 800, { n: 4, ph: 1 }) + TF(x, y, k, panda51(t, o)) + tr("eyes", a) + tr("ears", b) + tr("legs", c)
    + partTag(t, a + .2, 450, 560, "BLACK EYE PATCHES", "", "#C2410C", e[0] - 30, e[1], { size: 50 }) + partTag(t, b + .2, 450, 300, "ROUND BLACK EARS", "", "#C2410C", ea[0] - 40, ea[1], { size: 50 })
    + partTag(t, c + .2, 450, 860, "BLACK LEGS", "", "#C2410C", l[0] - 70, l[1] - 10, { size: 50 }); }
// 21: the mother and the cub side by side (the cub drawn bigger, so its features show), the same three features red-traced on both: CHARACTERISTICS
function shotTwoTraced(t) { const xs = [[470, 1040, 1.5, { x: 0 }], [1130, 1040, 2.3, { cub: 1, x: 0 }]], a = MK("zparents") - .1;
  let s = `<rect width="1920" height="1080" fill="#FFF3D6"/><rect x="80" y="280" width="800" height="780" rx="30" fill="#EAF6DD"/><rect x="900" y="280" width="470" height="780" rx="30" fill="#FDEBD8"/>`;
  for (const [x, y, k, o] of xs) s += TF(x, y, k, panda51(t, o)) + (t > a ? TF(x, y, k, redTrace(pandaPartD("eyes", o) + " " + pandaPartD("ears", o) + " " + pandaPartD("legs", o), clamp((t - a) / 1.1), 7, k)) : "");
  return s + chip(t, a - .1, 480, 210, "PARENT", 50, "#fff", "#2E8B3A") + chip(t, a + .1, 1135, 210, "ITS YOUNG", 50, "#fff", "#C2410C")
    + chip(t, a + .6, 1640, 800, "THE SAME", 48, P.sun) + chip(t, a + .8, 1640, 900, "3 FEATURES", 44, "#fff", P.ink); }
// 22: CHARACTERISTICS · FROM PARENTS TO THEIR YOUNG: both parents above, the cub below, soft gold dotted lines from each parent to the cub
function shotPassOn(t) { const a = MK("zpassed") - .2, u = clamp((t - a) / .9), PA = [[400, 790], [1120, 790]], CB = [760, 1060];
  let s = plainBackdrop({ c0: "#FFFDF2", c1: "#F6E2B0" }) + PA.map(([x, y]) => TF(x, y, .82, panda51(t, { x: 0 }))).join("") + TF(CB[0], CB[1], 1.1, panda51(t, { cub: 1, x: 0 }));
  s += PA.map(([x0, y0]) => { const xa = x0 + (x0 < CB[0] ? 110 : -110), ya = y0 - 140, x1 = CB[0] + (x0 < CB[0] ? -70 : 70), y1 = CB[1] - 260, xm = lerp(xa, x1, u), ym = lerp(ya, y1, u);
    return u > 0 ? `<path d="M${xa} ${ya} L${n2(xm)} ${n2(ym)}" stroke="#FFC21A" stroke-width="14" stroke-linecap="round" stroke-dasharray="2 26"/><circle cx="${n2(xm)}" cy="${n2(ym)}" r="16" fill="#FFC21A" stroke="#8A5A00" stroke-width="4"/>` : ""; }).join("");
  return s + chip(t, LA("z109") - .1, 760, 200, "CHARACTERISTICS", 60, P.sun) + chip(t, MK("zfrom") - .1, 760, 310, "passed on FROM PARENTS TO THEIR YOUNG", 44, "#fff", P.ink)
    + chip(t, a, 400, 850, "PARENT", 42, "#fff", "#2E8B3A") + chip(t, a, 1120, 850, "PARENT", 42, "#fff", "#2E8B3A") + chip(t, a + .9, 1080, 1000, "THEIR YOUNG", 42, P.sun); }
// 23: Basil close, a smug grin (arms crossed): never baby lizards
function shotBasilLiz(t) { return plainBackdrop({ c0: "#E9F7FF", c1: "#9CC8EA" }) + `<g filter="url(#stB4)">${pandasAt(t, 520, 980, .7)}</g>`
  + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("zlizards") - .6, "arms_crossed"]] }) + say("z110", 640, 260, t, { maxW: 600 }); }
// the Help Desk wide with the tablet, the dive's source: the trio round the tablet (the panda photo)
const zoomSrc = (t) => deskWide(t, { tablet: 1, bx: 600, bp: [[0, "thinking"]], pp: [[0, "sit"]], mp: [[0, "sit"]] });
const zoomPt = () => { const c = stageCam([960, 700], 1.3, [960, 600]), [sx, sy] = tabletScreen51(); return camPt(c, [TABLET.x + sx * TABLET.k, TABLET.y + sy * TABLET.k]); };
const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio round the tablet at the Help Desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "tablet"], scene: "zoom", label: "WIDE: the trio round the tablet at the Help Desk (a panda photo on it); Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the panda photo */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["pandas"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the panda photo: the mother and her cub on a plain backdrop",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotPandas(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["pandas-reproduce"], scene: "zoom", label: "INSERT: the panda mother and her cub big on a plain backdrop with bamboo; REPRODUCE (chip): young of their own kind", render: (t) => shotPandas(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["cub-offspring"], scene: "zoom", label: "INSERT: the cub lit; OFFSPRING (a plain line to the cub)", render: (t) => shotCub(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY do living things reproduce? (curious)", render: (t) => shotMomoWhy(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["generations"], scene: "zoom", label: "INSERT: CONTINUITY: a strip of three panda generations, one after another", render: (t) => shotGens(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "WIDE", subj: ["generations-run"], scene: "zoom", label: "WIDE: the strip runs on: pandas, then their young, then their young (year after year)", render: (t) => shotGensRun(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["cub-traced"], scene: "zoom", label: "INSERT: the cub close: red traces round the eye patches, the ears and the legs (labels)", render: (t) => shotCubClose(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["mother-cub-traced"], scene: "zoom", label: "INSERT: side by side: the mother and the cub, the same three features red-traced; CHARACTERISTICS", render: (t) => shotTwoTraced(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["pass-on"], scene: "zoom", label: "INSERT: CHARACTERISTICS · FROM PARENTS TO THEIR YOUNG (both parents, the cub)", render: (t) => shotPassOn(t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: so pandas make pandas. Never baby lizards. (a smug grin)", render: (t) => shotBasilLiz(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 24 WIDE: the cub holding a bamboo leaf up in its paw (big), the trio small beside it on the plain backdrop (Heart: ride into a bamboo leaf!)
const RW51 = { x: 1150, y: 1060, k: 2.1 };
const RIDECUB = { cub: 1, x: 0, leaf: 1 };
function shotRideWide(t) { const { x, y, k } = RW51; return bamBack(t, { bam: false }) + bamboo51(t, 1820, 1100, 900, { n: 4 }) + TF(x, y, k, panda51(t, RIDECUB))
  + stageCast("pip", 230, 830, 250, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 420, 1060, 310, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 720, 1000, 300, t, { poses: [[0, "pointing"]], look: 3 }) + chip(t, MK("rleaf") - .2, 1530, 760, "a BAMBOO LEAF", 46, "#fff", "#2E6B1C"); }
const ridePt = () => { const { x, y, k } = RW51, q = pandaPt51([172, -248], RIDECUB); return [x + k * q[0], y + k * q[1]]; };
// the leaf's surface seen at a slant: the cells squashed into a floor, a soft green glow, the leaf's edge far off
const leafFloor = (t, o = {}) => `<rect width="1920" height="1080" fill="#CFF2B0"/><rect width="1920" height="360" fill="url(#e51Sky)" opacity=".6"/>`
  + `<g transform="translate(0 340) scale(1 .5)">${cells51(t, -200, 0, 2200, 1500, { glow: o.glow || 0, light: 1 })}</g><rect y="330" width="1920" height="40" fill="#E9FFD8" opacity=".7"/>`
  + `<ellipse cx="960" cy="760" rx="900" ry="260" fill="url(#e51Glow)" opacity=".5"/>`;
// 25 MED: the trio tiny on the leaf's surface, a soft green glow round them
function shotOnLeaf(t, o = {}) { return leafFloor(t) + stageCast("pip", 560, 900, 330, t, { poses: [[0, "surprised"]], look: 2 }) + stageCast("momo", 960, 920, 340, t, { poses: [[0, "surprised"]], look: 0 }) + stageCast("basil", 1360, 910, 340, t, { flip: true, poses: [[0, "surprised"]], look: -2 }); }
// 26 WIDE: the leaf's surface close, from above: rows of box-like cells (a regular pattern; no cell parts)
function shotCells(t, o = {}) { const g = o.glow || 0, sc = o.k || 1;
  const ex = 960 / sc + 200, ey = 540 / sc + 200;
  return `<g transform="translate(960 540) scale(${sc}) translate(-960 -540)">${cells51(t, 960 - ex, 540 - ey, 960 + ex, 540 + ey, { glow: g, light: 1 })}</g>` + (o.bare ? "" : chip(t, MK("rtiny") - .1, 600, 960, "tiny BOX-LIKE UNITS", 48, "#fff", "#2E6B1C") + chip(t, MK("rpacked") - .1, 1300, 960, "packed SIDE BY SIDE", 46, P.sun)); }
// 27 TWO: Momo and Pip peer down at the cells; Momo taps one (TAP! TAP!)
function shotPeer(t) { const tap = MK("rtap") - .2;
  return leafFloor(t) + stageCast("momo", 620, 1010, 560, t, { look: 6, poses: [[0, "pointing"]], jump: [[tap, 8], [tap + .45, 8]] }) + stageCast("pip", 1330, 1010, 540, t, { flip: true, look: -6, poses: [[0, "thinking"]] })
    + sfxWord(t, tap, 980, 640, "TAP! TAP!", { size: 60, d: 1.3, rot: -6 }) + say("r104", 760, 240, t, { maxW: 600 }); }
// 28 INSERT: CELL: one cell red-traced, a plain line to it (CELL)
const CELLS_Z = { k: 2.0 }, CELLPICK = [7, 5];
function shotCell(t) { const k = CELLS_Z.k, cr = cellRect51(...CELLPICK), cx = 960 + k * (cr.x + cr.w / 2 - 960), cy = 540 + k * (cr.y + cr.h / 2 - 540), a = MK("kwcell") + .1;
  return shotCells(t, { bare: 1, k }) + `<rect width="1920" height="1080" fill="#0E2A0A" opacity=".18"/>` + (t > a ? `<g transform="translate(960 540) scale(${k}) translate(-960 -540)">${redTrace(cr.d, clamp((t - a) / .8), 8, k)}</g>` : "")
    + partTag(t, a + .5, 420, 860, "CELL", "", "#2E6B1C", cx - k * cr.w / 2 + 10, cy + 30, { size: 70 }) + chip(t, MK("rall") - .1, 1150, 980, "ALL LIVING THINGS ARE MADE UP OF CELLS", 40, "#fff", P.ink) + `<!-- cell ${n2(cx)},${n2(cy)} -->`; }
// 31 CU: Basil shocked (the cells blurred behind): even ME?
function shotBasilMe(t) { return `<g filter="url(#stB6)">${shotCells(t, { bare: 1, k: 1.2 })}</g><rect width="1920" height="1080" fill="#0E2A0A" opacity=".15"/>`
  + stageCast("basil", 700, 1430, 1160, t, { look: 2, poses: [[0, "surprised"]] }) + say("r106", 1340, 300, t, { maxW: 560 }); }
// 32 WIDE: the cells glow (WOW!): BASIC UNIT OF LIFE
function shotUnit(t) { const g = clamp((t - LA("r107") - .2) / .8);
  return shotCells(t, { bare: 1, k: .8, glow: g }) + sfxWord(t, MK("rwow") + .1, 1500, 780, "WOW!", { size: 80, d: 1.4, rot: 8 })
    + chip(t, MK("kwbasic") + 2.45, 700, 860, "A CELL IS A BASIC UNIT OF LIFE", 46, P.sun); }
// 33 MED: the trio wave goodbye to the cells; a school microscope in a corner chip (scientists see cells with it)
function rideBye(t, o = {}) { const w0 = LA("r108"), mc = MK("kwmicroscope") + 2.45;
  return leafFloor(t, { glow: .5 }) + stageCast("momo", 560, 960, 380, t, { poses: [[0, "sit"], ...waveOnce(w0 + .2)], look: 2 }) + stageCast("pip", 960, 970, 370, t, { poses: [[0, "sit"]], look: 0 })
    + stageCast("basil", 1360, 965, 380, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .5)], look: -2 })
    + (o.bare ? "" : (t < mc ? "" : LAB(TF(260, 330, spring(t, mc, .4), `<g filter="url(#drop)"><circle r="170" fill="#fff" stroke="${P.ink}" stroke-width="8"/></g>` + TF(30, 110, .38, micro51()) + tpill(0, 140, "MICROSCOPE", 30, P.sun, P.ink, { w: 700 }))))); }
// back to size: the trio beside the cub with its bamboo leaf (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop"), { x, y, k } = RW51;
  return bamBack(t, { bam: false }) + bamboo51(t, 1820, 1100, 900, { n: 4 }) + TF(1350, y, 1.6, panda51(t, RIDECUB))
    + stageCast("pip", 210, 1050, 300, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 510, 1050, 310, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 820, 1050, 320, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the cub with a bamboo leaf, the trio small beside it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "cub-leaf"], scene: "ride", label: "WIDE: the cub holding a bamboo leaf; the trio beside it (Heart: shrink down and ride into a bamboo leaf!)", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio onto the bamboo leaf */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotOnLeaf, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the bamboo leaf in the cub's paw` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "leaf-surface"], scene: "ride", label: "MEDIUM: the trio tiny on the leaf's surface, a soft green glow round them", render: (t) => shotOnLeaf(t) + say("r102", 560, 300, t, { maxW: 500 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["cells"], scene: "ride", label: "WIDE: the leaf's surface close: rows of box-like cells (no cell parts)", render: (t) => shotCells(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "pip", "cells-tap"], scene: "ride", label: "TWO-SHOT: Momo and Pip peer down; Momo taps one (TAP! TAP!)", render: (t) => shotPeer(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["cell-traced"], scene: "ride", label: "INSERT: CELL (a plain line to one cell, a red trace round it)", render: (t) => shotCell(t) + HUD(t) },
];
const SH_RIDE2 = () => [
  { t0: gapCut("m101", "r106"), kind: "CU", subj: ["basil"], scene: "ride", label: "CLOSE-UP: Basil shocked: Even the panda? Even ME?", render: (t) => shotBasilMe(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["cells-glow"], scene: "ride", label: "WIDE: the cells glow (WOW!): BASIC UNIT OF LIFE", render: (t) => shotUnit(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the cells; a school microscope in a corner chip", render: (t) => rideBye(t) + say("r108", 960, 300, t, { maxW: 620 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size beside the cub */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [960, 640], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size beside the cub` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "cub-back"], scene: "ride", label: "WIDE: back to size: the trio beside the cub and its bamboo leaf", render: (t) => shotBack(t) + HUD(t) },
];
