// s2.js: P5 EP6 Explained: ZOOM IN! (Dr Binocs style: the dive from the classroom table onto ONE green bean on the damp cotton wool of plate X;
// then one step at a time, lit, red-traced, labelled, each step on its own ground: GERMINATION (a seed starts to grow); it takes in water and
// swells, the seed coat splits (CRACK!, the split red-traced); the ROOT comes out first, then the curved SHOOT grows up; Momo: what does a seed
// need?; WATER · AIR · WARMTH round the bean; air has oxygen: the exam line; Pip counts them) and THE RIDE INTO A BEAN (The Magic School Bus:
// the Sparkle Warp shrink into the split bean; the trio tiny on a giant pale seed leaf (SQUISH!); the two seed leaves lit: SEED LEAVES, FOOD
// STORE; Momo: a snack?; the food flows from the seed leaves into the root and the shoot; the seed leaf shrinks under Pip and Basil; the first
// green leaves open above them; goodbye; the Sparkle Warp POP! back to the classroom table). Camera moves: the two of the episode.
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const fTrace = (t, t0, d, x, y, k, dur = .8) => t > t0 ? TF(x, y, k, redTrace(d, clamp((t - t0) / dur), 8, k)) : "";
// a big pad of cotton wool across the bottom of an insert (damp: grey-blue with glints)
const cottonBand56 = (y, wet = 1) => { const pts = [[-40, 1120], [-40, y + 30]]; for (let i = 0; i <= 20; i++) pts.push([i * 100, y + 18 * Math.sin(i * 1.7) + 10 * Math.cos(i * 3.1)]); pts.push([1960, y + 30], [1960, 1120]);
  return `<path d="${smooth53(pts, true)}" fill="${wet ? "url(#e56Wet)" : "url(#e56Dry)"}" stroke="${wet ? "#8EA2B6" : "#CFC4AE"}" stroke-width="6"/>` + (wet ? [...Array(12)].map((_, i) => `<ellipse cx="${n2(80 + i * 160)}" cy="${n2(y + 70 + 40 * h56x(i, 91))}" rx="22" ry="8" fill="#9FB8D0" opacity=".6"/><circle cx="${n2(88 + i * 160)}" cy="${n2(y + 66 + 40 * h56x(i, 91))}" r="4" fill="#fff"/>`).join("") : ""); };

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the classroom: plate X (damp) and plate Y (dry) on a table; the trio round it
const TB56 = { x: 960, y: 860 };
const PXT56 = [800, 832], PYT56 = [1130, 832];
function tableSet(t) { return TF(TB56.x, TB56.y, 1, table56(940)) + TF(PXT56[0], PXT56[1], .6, plate56(t, { wet: 1, tag: "X" })) + TF(PYT56[0], PYT56[1], .6, plate56(t, { wet: 0, tag: "Y" })); }
function zoomSrc(t) { return stageBG("class56", [960, 700], 1.25, [960, 600]) + tableSet(t)
  + stageCast("momo", 300, 1066, 340, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 1510, 1060, 320, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1720, 1062, 350, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const zoomPt = () => [PXT56[0] + 16 * .6, PXT56[1] - 24 * .6];
// 16: the bean big on damp cotton wool (cream ground): GERMINATION = a seed STARTS TO GROW
const BN56 = { x: 900, y: 560, a: 300 };
function shotGerm(t, o = {}) { return plainBackdrop({ c0: "#FFFBEF", c1: "#EEDDBA" }) + cottonBand56(760) + TF(BN56.x, BN56.y, 1, bean56(t, { a: BN56.a }))
  + (o.bare ? "" : chip(t, MK("zgrow") - .1, 900, 200, "a seed STARTS TO GROW", 50, "#fff", "#2F7A3A")); }
// 17: the time-lapse (soft blue ground: water): it takes in water and SWELLS, the coat SPLITS (CRACK!, the split red-traced)
const BS56 = { x: 1120, y: 500, a: 340 };
function shotSwell(t) { const BN56 = BS56, s0 = MK("zwater"), s = clamp((t - s0) / 1.6), sp = MK("zsplit") - .1, u = clamp((t - sp) / .35);
  let d = ""; for (let i = 0; i < 7; i++) { const v = ((t - s0) * .7 + i / 7) % 1; if (t < s0 || s >= 1) break; const x = BN56.x - 260 + i * 85, y = 820 - v * 200; d += `<path d="M${n2(x)} ${n2(y - 18)} q10 12 0 20 q-10 -8 0 -20z" fill="#4FA8E8" stroke="#1F5FA0" stroke-width="3" opacity="${n2(Math.sin(v * Math.PI))}"/>`; }
  return `<rect width="1920" height="1080" fill="#1E4E96"/><g opacity=".16">${[...Array(9)].map((_, i) => `<circle cx="${n2(120 + i * 220)}" cy="${n2(300 + 200 * Math.sin(i * 1.3 + t * .6))}" r="${60 + 30 * (i % 3)}" fill="#BFE6FF"/>`).join("")}</g>` + cottonBand56(820) + d + TF(BN56.x, BN56.y, 1, bean56(t, { a: BN56.a, s, u }))
    + (t > sp + .2 ? TF(BN56.x, BN56.y, 1.22, redTrace(BEANCRACK56(BN56.a), clamp((t - sp - .2) / .6), 8, 1.22)) : "") + sfxWord(t, sp + .05, 1600, 840, "CRACK!", { size: 86, d: 1.4, rot: -8 })
    + chip(t, s0 - .1, 520, 300, "it TAKES IN WATER", 46, "#fff", "#1F6FB0") + chip(t, MK("zswell") - .1, 520, 420, "it SWELLS", 46, P.sun) + chip(t, sp + .3, 560, 640, "it SPLITS open", 46, "#fff", "#2F7A3A"); }
// 18: the ROOT comes out first and grows down, then the curved SHOOT grows up (soft green ground)
const BR56 = { x: 640, y: 300, a: 180 };
function shotRoot(t) { const r = clamp((t - MK("zroot") + .2) / 1.4), h = clamp((t - MK("zshoot") + .2) / 1.6) * .75;
  return `<rect width="1920" height="1080" fill="#8ED36A"/><rect width="1920" height="1080" fill="url(#e56Beam)"/>` + cottonBand56(560) + TF(BR56.x, BR56.y, 1, bean56(t, { a: BR56.a, s: 1, u: 1, r, h }))
    + partTag(t, MK("zroot") + .4, 380, 860, "ROOT", "out first, grows down", "#8A5A20", BR56.x - .14 * BR56.a * 1.22 + 6, BR56.y + .5 * BR56.a * 1.22 + 1.5 * BR56.a * r, { size: 56 })
    + partTag(t, MK("zshoot") + .6, 1080, 600, "SHOOT", "then grows up", "#2F7A3A", BR56.x + 1.1 * BR56.a * 1.22, BR56.y + .52 * BR56.a * 1.22 - 1.2 * BR56.a * h, { size: 56 }); }
// 19 CU: Momo curious, the classroom soft behind
function shotMomoNeed(t) { return classCU(400, 700, 2.0, 6) + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("z105", 620, 300, t, { maxW: 620 }); }
// 20: the three needs pop round the bean (warm peach ground): WATER · AIR · WARMTH
const NEED56 = [["water", "WATER", "zw1", 470, 560, "#1F6FB0"], ["air", "AIR", "zw2", 960, 250, "#3A86D0"], ["warmth", "WARMTH", "kwwarm", 1450, 600, "#C2410C"]];
function needBadge(t, t0, x, y, kind, lab, col, k = 1) { return t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4) * k, `<g filter="url(#dropS)"><circle r="96" fill="#fff" stroke="${col}" stroke-width="8"/></g>` + TF(0, 0, 1.3, needIcon56(kind)) + tpill(0, 140, lab, 44, col, "#fff", { w: 700 }))); }
function shotNeeds(t) { return plainBackdrop({ c0: "#FFF3E6", c1: "#F5C9A6" }) + cottonBand56(800) + TF(960, 640, 1, bean56(t, { a: 170, s: 1, u: 1, r: .7, h: .45 }))
  + NEED56.map(([k, lab, m, x, y, col]) => needBadge(t, MK(m) - .1, x, y, k, lab, col)).join(""); }
// 21: AIR HAS OXYGEN: the exam line (navy ground): WATER · OXYGEN · WARMTH in a row, the line on a cream chip
function shotOxygen(t) { const L = TL.lines.z107; return `<rect width="1920" height="1080" fill="#22305A"/><g opacity=".14">${[...Array(7)].map((_, i) => `<circle cx="${160 + i * 280}" cy="${n2(540 + 260 * Math.sin(i * 1.7))}" r="${120 + 40 * (i % 3)}" fill="#fff"/>`).join("")}</g>`
  + needBadge(t, LA("z107") - .9, 420, 330, "water", "WATER", "#1F6FB0", .9) + needBadge(t, MK("zoxy") - .2, 860, 330, "oxygen", "OXYGEN", "#3A86D0", .9) + needBadge(t, MK("zoxy") + .3, 1300, 330, "warmth", "WARMTH", "#C2410C", .9)
  + chip(t, MK("zoxy") - .5, 860, 600, "air has OXYGEN", 50, P.sun)
  + (t >= MK("zline") - .1 ? LAB(TF(960, 840, spring(t, MK("zline") - .1, .4), `<g filter="url(#drop)"><rect x="-860" y="-70" width="1720" height="140" rx="30" fill="#FFF6DA" stroke="${P.ink}" stroke-width="6"/></g>` + T(0, 16, "Seeds germinate when water, oxygen and warmth are present.", 46, P.ink, { w: 700 }))) : ""); }
// 22 CU: Pip counting the three on his paw: three chips pop as he says them
function shotPipCount(t) { return `<rect width="1920" height="1080" fill="#E7F4FF"/><g opacity=".5">${[...Array(10)].map((_, i) => `<circle cx="${n2(200 + h56x(i, 21) * 1600)}" cy="${n2(150 + h56x(i, 22) * 800)}" r="${n2(60 + 60 * h56x(i, 23))}" fill="#fff"/>`).join("")}</g>`
  + stageCast("pip", 620, 1430, 1160, t, { look: 2, poses: [[0, "pointing"], [MK("zp3") + .5, "cheer"], [LB("z108") + .3, "sit"]], achieved: true })
  + [["WATER", "zp1", "#1F6FB0"], ["AIR", "zp2", "#3A86D0"], ["WARMTH", "zp3", "#C2410C"]].map(([w, m, c], i) => chip(t, MK(m) - .05, 1180 + i * 0, 600 + i * 130, w, 54, "#fff", c)).join("") + say("z108", 1340, 330, t, { maxW: 560 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the classroom table, plates X and Y; the trio round it; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "plates"], scene: "zoom", label: "WIDE: the classroom: plate X (damp) and plate Y (dry) on a table; the trio round it; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto one green bean on the damp cotton wool */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bean"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto one green bean on damp cotton wool",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotGerm(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["bean-big"], scene: "zoom", label: "INSERT: one green bean big on damp cotton wool: GERMINATION (a seed starts to grow)", render: (t) => shotGerm(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwgerm"), kind: "INS", subj: ["bean-swell"], scene: "zoom", label: "INSERT: the time-lapse: the bean takes in water and swells, the seed coat splits (CRACK!); a red trace round the split", render: (t) => shotSwell(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["root-shoot"], scene: "zoom", label: "INSERT: the root grows down first, then a curved shoot rises: ROOT, SHOOT (labels, plain lines)", render: (t) => shotRoot(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but what does a seed need, to germinate? (curious)", render: (t) => shotMomoNeed(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["needs"], scene: "zoom", label: "INSERT: three need icons pop round the bean: WATER · AIR · WARMTH (labels)", render: (t) => shotNeeds(t) + HUD(t) },
  { t0: kwCut("z106", "z107", "kwwarm"), kind: "INS", subj: ["oxygen-line"], scene: "zoom", label: "INSERT: air has oxygen: WATER · OXYGEN · WARMTH; the exam line on a cream chip", render: (t) => shotOxygen(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: water, air, warmth. Got it. (three chips pop as he counts)", render: (t) => shotPipCount(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: on the classroom table close: the split, germinating bean big on the damp cotton; the trio small on the table beside it
const RB56 = { x: 760, y: 640, a: 170 };
function tableClose(t) { return stageBG("class56", [1300, 600], 1.7, [960, 420], { blur: 5 }) + `<path d="M0 760 H1920 V1080 H0Z" fill="url(#e56Wood)"/><path d="M0 760 H1920" stroke="#7E4F27" stroke-width="8"/>`
  + `<ellipse cx="780" cy="830" rx="720" ry="120" fill="#F6F8FB" stroke="#8E9CAA" stroke-width="8"/><path d="${smooth53([[140, 800], [300, 720], [560, 700], [820, 690], [1080, 700], [1360, 730], [1430, 800], [1200, 870], [780, 890], [360, 870]], true)}" fill="url(#e56Wet)" stroke="#8EA2B6" stroke-width="6"/>`; }
function shotRideWide(t) { return tableClose(t) + TF(RB56.x, RB56.y, 1, bean56(t, { a: RB56.a, s: 1, u: 1, r: .35, h: .2 }))
  + stageCast("momo", 1360, 980, 230, t, { poses: [[0, "surprised"]], look: -3, flip: true }) + stageCast("pip", 1560, 976, 220, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1770, 978, 240, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const ridePt = () => [RB56.x, RB56.y - .5 * RB56.a * 1.22];
// 24 MED: the trio tiny, sitting on a big pale fleshy seed leaf inside the bean (SQUISH!)
function shotCushion(t) { const sq = MK("rcush"), b = 10 * pulse(t, sq, .02, .5);
  return cave56() + cush56(960, 900 + b, 1900, 560) + stageCast("momo", 600, 744 + b, 330, t, { poses: [[0, "surprised"]], look: 2, shadow: false }) + stageCast("pip", 960, 730 + b, 320, t, { poses: [[0, "surprised"]], shadow: false })
    + stageCast("basil", 1330, 744 + b, 340, t, { flip: true, poses: [[0, "laughing"]], look: -2, shadow: false }) + sfxWord(t, sq - .1, 330, 300, "SQUISH!", { size: 80, d: 1.6, rot: 8 }); }
// 25 WIDE: the two fleshy seed leaves lit: SEED LEAVES (label), FOOD STORE (chip); the trio tiny on the left one
const CL56 = [520, 660], CR56 = [1340, 660];
function seedLeaves(t, o = {}) { const k = o.k === undefined ? 1 : o.k; return cave56() + axis56(960, 560, 420, { sh: 380 }) + cush56(CL56[0], CL56[1] + 160 * (1 - k), 820 * k, 600 * k, { glow: o.glow }) + cush56(CR56[0], CR56[1] + 160 * (1 - k), 820 * k, 600 * k, { glow: o.glow })
  + (o.cast === false ? "" : stageCast("momo", 400, CL56[1] - 250 * k + 160 * (1 - k) + 50, 120, t, { poses: [[0, "surprised"]], look: 2, shadow: false }) + stageCast("pip", 520, CL56[1] - 280 * k + 160 * (1 - k) + 50, 116, t, { poses: [[0, "thinking"]], shadow: false }) + stageCast("basil", 640, CL56[1] - 260 * k + 160 * (1 - k) + 50, 124, t, { flip: true, poses: [[0, "sit"]], look: -2, shadow: false })); }
function shotSeedLeaves(t) { const a = MK("kwseed") + 2.3; return seedLeaves(t, { glow: t > a ? .6 + .4 * Math.sin(t * 4) : 0 })
  + partTag(t, a, 960, 980, "SEED LEAVES", "two, fleshy", "#8A6A10", CR56[0] - 120, CR56[1] + 120, { size: 54 }) + chip(t, MK("rstore") - .1, 1380, 520, "FOOD STORE", 54, P.sun)
  + (t > a ? `<path d="M${CL56[0] + 120} ${CL56[1] + 120} L760 930" stroke="${P.ink}" stroke-width="6" stroke-linecap="round" opacity="${n2(clamp((t - a) / .3))}"/><circle cx="${CL56[0] + 120}" cy="${CL56[1] + 120}" r="10" fill="${P.ink}"/>` : ""); }
// 26 CU: Momo hopeful, a warm golden ground of her own
function shotSnack(t) { return `<rect width="1920" height="1080" fill="#F6C443"/><g opacity=".3" transform="translate(1500 300) rotate(${n2(t * 5)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(2400 * Math.cos(i * Math.PI / 6))} ${n2(2400 * Math.sin(i * Math.PI / 6))} L${n2(2400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(2400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#FFF3B0"/>`).join("")}</g>`
  + stageCast("momo", 640, 1430, 1170, t, { look: 2, achieved: true, poses: [[0, "surprised"], [MK("rsnack") - .2, "cheer"], [LB("r104") + .4, "sit"]] }) + say("r104", 1320, 330, t, { maxW: 560 }); }
// 27 WIDE: the food flows from the seed leaves into the root and the shoot (golden specks, never backwards)
function shotFlow(t) { const on = clamp((t - LA("r105") - .4) / .5), k = lerp(1, .85, clamp((t - LA("r105")) / 6));
  return seedLeaves(t, { k }) + specks56(t, CL56[0] + 100, CL56[1] - 40, 960, 960, 8, on) + specks56(t + .3, CR56[0] - 100, CR56[1] - 40, 960, 960, 8, on) + specks56(t + .15, CL56[0] + 140, CL56[1] - 120, 960, 220, 7, on) + specks56(t + .45, CR56[0] - 140, CR56[1] - 120, 960, 220, 7, on)
    + chip(t, MK("ryoung") - .1, 960, 120, "FOOD for the YOUNG PLANT", 46, "#fff", "#8A6A10") + chip(t, MK("ruses") - .1, 1380, 980, "used up as it grows", 42, P.sun); }
// 28 TWO: Pip and Basil on the seed leaf, which shrinks under them (an amber ground)
function shotShrinkLeaf(t) { const k = lerp(1, .7, clamp((t - LA("r106") + .5) / 2.2));
  return `<rect width="1920" height="1080" fill="#D99A3A"/><rect width="1920" height="1080" fill="url(#e56Beam)"/>` + cush56(960, 960 + 200 * (1 - k), 1700 * k, 520 * k)
    + stageCast("pip", 760, 760 + 340 * (1 - k), 400, t, { poses: [[0, "surprised"]], look: 2, shadow: false }) + stageCast("basil", 1180, 770 + 340 * (1 - k), 420, t, { flip: true, poses: [[0, "surprised"]], look: -2, shadow: false })
    + say("r106", 960, 230, t, { maxW: 600 }); }
// 29 WIDE: the young plant: the shoot tall, its first green leaves opening at the top; the small, shrunken seed leaves below with the trio tiny on one
function shotLeavesOpen(t) { const lv = clamp((t - MK("rgreen") + .4) / 1.4);
  return `<rect width="1920" height="1080" fill="#DFF3D2"/><g opacity=".5">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h56x(i, 31) * 1650)}" cy="${n2(120 + h56x(i, 32) * 500)}" r="${n2(50 + 40 * h56x(i, 33))}" fill="#fff"/>`).join("")}</g>`
    + `<rect y="900" width="1920" height="180" fill="url(#e56Wet)"/>` + `<path d="M960 880 C970 640 940 420 960 220" stroke="#5E8A2E" stroke-width="60" fill="none" stroke-linecap="round"/><path d="M960 880 C970 640 940 420 960 220" stroke="#B8DC7A" stroke-width="48" fill="none" stroke-linecap="round"/>`
    + `<path d="M960 900 C930 960 990 1010 960 1080" stroke="url(#e56Root)" stroke-width="40" fill="none"/>` + cush56(700, 830, 460, 220) + cush56(1220, 830, 460, 220)
    + [-1, 1].map((d) => TF(960, 220, lerp(.2, 1, lv), `<g transform="rotate(${n2(d > 0 ? -30 + 20 * (1 - lv) : -150 - 20 * (1 - lv))})">${leaf54(330)}</g>`)).join("")
    + stageCast("momo", 600, 760, 110, t, { poses: [[0, "surprised"]], look: 2, shadow: false }) + stageCast("pip", 700, 742, 106, t, { poses: [[0, "surprised"]], shadow: false }) + stageCast("basil", 800, 760, 114, t, { flip: true, poses: [[0, "pointing"]], look: -2, shadow: false })
    + chip(t, MK("rgreen") + .2, 520, 260, "the first GREEN LEAVES open", 44, "#fff", "#2F7A3A") + chip(t, MK("rown") - .1, 1380, 640, "it makes its OWN food", 44, P.sun); }
// 30 MED: the trio on a small seed leaf wave goodbye (2-3 swings), the young plant's stem beside them
function rideBye(t, o = {}) { const w0 = LA("r108") - .2;
  return `<rect width="1920" height="1080" fill="#F2E9B8"/><rect width="1920" height="1080" fill="url(#e56Beam)"/>` + `<path d="M1500 1080 C1520 700 1480 400 1500 0" stroke="#5E8A2E" stroke-width="90" fill="none"/><path d="M1500 1080 C1520 700 1480 400 1500 0" stroke="#B8DC7A" stroke-width="72" fill="none"/>`
    + cush56(820, 980, 1500, 420) + (o.bare ? "" : stageCast("momo", 460, 830, 340, t, { poses: [[0, "sit"], ...waveOnce(w0 + .1)], look: 2, shadow: false }) + stageCast("pip", 820, 820, 330, t, { poses: [[0, "sit"], ...waveOnce(w0 + .3)], shadow: false })
    + stageCast("basil", 1180, 830, 350, t, { flip: true, poses: [[0, "pointing"], [LB("r108") + .2, "sit"]], look: -2, shadow: false })); }
// back to size: the trio by the classroom table, the plates on it (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return stageBG("class56", [960, 700], 1.25, [960, 600]) + tableSet(t) + stageCast("momo", 300, 1066, 340, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1290, 1060, 320, t, { flip: true, poses: [[0, "sit"]], look: -3 })
    + stageCast("basil", 1700, 1062, 350, t, { flip: true, poses: [[0, "sit"]], look: -3, jump: [[a + .1, 16]] }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the split bean big on the damp cotton on the table; the trio small beside it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "split-bean"], scene: "ride", label: "WIDE: the split, germinating bean big on the damp cotton wool; the trio small on the table beside it (Heart: shrink down and ride into the bean!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio into the bean */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotCushion, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the bean` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "cushion"], scene: "ride", label: "MEDIUM: the trio tiny, sitting on a big pale fleshy seed leaf (SQUISH!)", away: 1, render: (t) => shotCushion(t) + say("r102", 1340, 260, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["seed-leaves", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the two fleshy seed leaves lit: SEED LEAVES (label), FOOD STORE (chip)", render: (t) => shotSeedLeaves(t) + HUD(t) },
  { t0: kwCut("r103", "r104", "kwseed"), kind: "CU", subj: ["momo"], scene: "ride", label: "CLOSE-UP: Momo: Food! Is it a snack? (hopeful)", away: 1, render: (t) => shotSnack(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["flow", "pip", "momo", "basil"], scene: "ride", label: "WIDE: golden food flows from the seed leaves into the root and the shoot", away: 1, render: (t) => shotFlow(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["pip", "basil", "shrinking"], scene: "ride", label: "TWO-SHOT: Pip and Basil watch the seed leaf shrink under them", away: 1, render: (t) => shotShrinkLeaf(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["green-leaves", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the shoot's first green leaves unfold above them", away: 1, render: (t) => shotLeavesOpen(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the seed leaves", away: 1, render: (t) => rideBye(t) + say("r108", 960, 300, t, { maxW: 560 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size by the table */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [820, 800], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size by the table` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "table-back"], scene: "ride", label: "WIDE: back to size: the trio by the classroom table", render: (t) => shotBack(t) + HUD(t) },
];
