// s2.js: P5 EP2 Explained: ZOOM IN! (Dr Binocs style: the dive onto the small science board at the farm; two special cells: MALE
// REPRODUCTIVE CELL, FEMALE REPRODUCTIVE CELL; the TEACHER-APPROVED outline diagrams (p5e02art.js boardP52, round 2, 1 Dec): the male
// system, the TESTES lit and red-traced, then labelled, a sperm big in a circle (SPERM); MARK SENTENCE CARD 1; the female system, the OVARIES
// lit and red-traced, then labelled, an egg in a circle (EGG); Basil: testes, sperms; ovaries, eggs; MARK SENTENCE CARD 2; the WOMB lit,
// traced and labelled) and THE RIDE: TWO CELLS MEET (The Magic School Bus: the Sparkle Warp shrink into a plain, soft micro-world (no body
// drawn); the trio tiny beside a big round egg; many tiny sperms swim in, tails moving; only one sperm fuses with the egg (a gentle glow ring;
// the others fade away); MARK SENTENCE CARD 3; FERTILISATION, 1 SPERM + 1 EGG; Basil: only one; Pip: let's go back (the trio wave goodbye;
// the Sparkle Warp POP! back); MARK SENTENCE CARD 4). Camera moves: the two of the episode (the ZOOM IN! dive, the Sparkle Warp shrink in).
// SENSITIVITY (the script): no sound-word on the diagrams, the sperm and egg or the womb; the buddies calm and attentive on these shots.
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for life cycles / reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a closed path round points pts (smooth), and an ellipse path, in local units
const ellD = (cx, cy, rx, ry, rot = 0) => { const a = rot * Math.PI / 180, P_ = (u) => [cx + rx * Math.cos(u) * Math.cos(a) - ry * Math.sin(u) * Math.sin(a), cy + rx * Math.cos(u) * Math.sin(a) + ry * Math.sin(u) * Math.cos(a)];
  let d = ""; for (let i = 0; i <= 36; i++) { const p = P_(i / 36 * Math.PI * 2); d += (i ? " L" : "M") + n2(p[0]) + " " + n2(p[1]); } return d + "Z"; };
const glowUp = (t, t0, d = .6) => t < t0 ? 0 : clamp((t - t0) / d);

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the trio round the hen house tray on its straw at the farm; the small science board on its stand at the right (the dive's way in)
const SCIB = { x: 1500, y: 1000, k: .95 };
function zoomSrc(t) { return bg("farm") + TF(800, 1010, 1.0, strawBed52(620)) + TF(800, 1000, .9, tray52(t, { towel: 0 })) + TF(SCIB.x, SCIB.y, SCIB.k, sciBoard52(t))
  + stageCast("basil", 170, 1060, 320, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 440, 1060, 330, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1130, 1060, 310, t, { flip: true, poses: [[0, "thinking"]], look: -2 }); }
const zoomPt = () => SCIB_SCREEN(SCIB.x, SCIB.y, SCIB.k);
// 16 INSERT: two labelled circles: MALE REPRODUCTIVE CELL (a sperm) and FEMALE REPRODUCTIVE CELL (an egg)
function shotTwoCells(t, o = {}) { return plainBackdrop({ c0: "#FFFBEF", c1: "#E9DBB8" }) + cellsBoard52(t, { y: 520, R: 210, xs: [520, 1240], l0: o.bare ? 99999 : MK("ztwo") + .1, l1: o.bare ? 99999 : MK("ztwo") + .5 })
  + (o.bare ? "" : chip(t, MK("zhumans") - .1, 880, 150, "HUMANS REPRODUCE TOO", 48, P.sun)); }
// 17 / 21: the diagram alone, centred on a dark ground (the part lights and its red trace draws): the approved art moved as a whole
const centred = (inner) => `<g transform="translate(425 18)">${inner}</g>`;
function shotDiagC(t, sex, part, t0) { const g = glowUp(t, t0, .6), tr = clamp((t - t0 - .6) / .9), lit = {}, trace = {}; lit[part] = g; trace[part] = tr;
  return `<rect width="1920" height="1080" fill="${sex === "male" ? "#1F3B57" : "#3E2347"}"/><g opacity=".14">${[0, 1, 2, 3, 4].map((i) => `<circle cx="${180 + i * 400}" cy="${n2(540 + 300 * Math.sin(i * 1.7))}" r="${120 + 40 * (i % 3)}" fill="#fff"/>`).join("")}</g>`
    + centred(boardP52(t, sex, { lit, trace })); }
// 18: the male diagram (the approved layout): TESTES lit, traced and labelled; the sperm big in a circle (SPERM)
function shotMale(t) { const p = diagPt52("testes"), a = MK("kwtestes") + 2.2, b = MK("kwsperm") - .2;
  return plainBackdrop({ c0: "#FFFDF4", c1: "#EADBB8" }) + boardP52(t, "male", { lit: { testes: .6 + .4 * Math.sin(t * 2.2) ** 2 }, trace: { testes: 1 } })
    + partTag(t, a, 1190, 700, "TESTES", "", "#C2410C", p[0], p[1], { size: 54 })
    + (t >= b ? LAB(TF(1610, 760, spring(t, b, .45), `<g transform="translate(-1610 -760)">${cellDisc52(t, "sperm", 1610, 760, 190)}</g>`)) + partTag(t, b + .3, 1610, 1004, "SPERM", "", "#1F5FD0", undefined, undefined, { size: 50 }) : ""); }
// 22 / 26: the female diagram (the approved layout): OVARIES lit, traced, labelled, the egg in a circle (EGG); o.womb: the WOMB lit, traced, labelled
function shotFemale(t, o = {}) { const ov = diagPt52("ovaries"), wb = diagPt52("womb"), a = o.womb ? -9 : MK("kwovaries") + 2.2, b = o.womb ? -9 : MK("kwegg") - .2, w = o.womb ? MK("kwwomb") + .1 : 1e9;
  const lit = { ovaries: o.womb ? .4 : .6 + .4 * Math.sin(t * 2.2) ** 2, womb: glowUp(t, w, .5) }, trace = { ovaries: 1, womb: clamp((t - w - .4) / .8) };
  return plainBackdrop({ c0: "#FFFDF4", c1: "#EADBB8" }) + boardP52(t, "female", { lit, trace })
    + partTag(t, a, 1190, 500, "OVARIES", "", "#C2410C", ov[0], ov[1], { size: 54 })
    + (o.womb ? partTag(t, w + 2.3, 1190, 770, "WOMB", "", "#B0306A", wb[0], wb[1], { size: 54 }) : "")
    + (t >= b ? LAB(TF(1610, 760, o.womb ? 1 : spring(t, b, .45), `<g transform="translate(-1610 -760)">${cellDisc52(t, "egg", 1610, 760, 190)}</g>`)) + partTag(t, b + .3, 1610, 1004, "EGG", "", "#1F5FD0", undefined, undefined, { size: 50 }) : ""); }
// 23 CU: Basil counting it off (calm), the two diagrams blurred behind
function shotBasilCount(t) { return `<g filter="url(#stB6)">${plainBackdrop({ c0: "#FFFDF4", c1: "#EADBB8" })}<g transform="translate(-80 60) scale(.62)">${boardP52(t, "male", { head: false })}</g><g transform="translate(560 60) scale(.62)">${boardP52(t, "female", { head: false })}</g></g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".3"/>`
  + stageCast("basil", 1320, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("zb2") - .1, "thinking"], [LB("z107") + .2, "sit"]] }) + say("z107", 640, 280, t, { maxW: 620 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio round the hen house tray at the farm; the science board; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "tray-board"], scene: "zoom", label: "WIDE: the trio round the hen house tray at the farm, the small science board beside them; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the science board */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["two-cells"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the science board: two special cells on a plain backdrop",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotTwoCells(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1150, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["two-cells"], scene: "zoom", label: "INSERT: two labelled circles: MALE REPRODUCTIVE CELL · FEMALE REPRODUCTIVE CELL", render: (t) => shotTwoCells(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["male-diagram"], scene: "zoom", label: "INSERT: the male reproductive system (the teacher-approved simple outline diagram); TESTES lit (red trace)", render: (t) => shotDiagC(t, "male", "testes", LA("z103") + 1.2) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["male-testes-sperm"], scene: "zoom", label: "INSERT: TESTES (label, plain line); beside the diagram, a sperm drawn big in a circle: SPERM", render: (t) => shotMale(t) + HUD(t) },
];
const SH_ZOOM2 = () => [
  { t0: gapCut("m101", "z105"), kind: "INS", subj: ["female-diagram"], scene: "zoom", label: "INSERT: the female reproductive system (the teacher-approved simple outline diagram); OVARIES lit (red trace)", render: (t) => shotDiagC(t, "female", "ovaries", LA("z105") + 1.2) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["female-ovaries-egg"], scene: "zoom", label: "INSERT: OVARIES (label, plain line); beside the diagram, an egg drawn in a circle: EGG", render: (t) => shotFemale(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: testes, sperms; ovaries, eggs (counting it off, calm)", render: (t) => shotBasilCount(t) + HUD(t) },
];
const SH_ZOOM3 = () => [
  { t0: gapCut("m102", "z108"), kind: "INS", subj: ["female-womb"], scene: "zoom", label: "INSERT: the female diagram again, the WOMB lit (red trace, label)", render: (t) => shotFemale(t, { womb: 1 }) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE: TWO CELLS MEET ---------------------------------------------------------------- */
// 27 WIDE: the trio on a plain stage under the two-cells board (Heart: shrink down and watch two tiny cells meet); the shrink goes into the egg
const RWB = { y: 330, R: 170, xs: [700, 1220] };
function shotRideWide(t) { return plainBackdrop({ c0: "#F3F7FF", c1: "#C9D8F0" }) + `<rect x="0" y="1000" width="1920" height="80" fill="#B9C8E4"/><path d="M0 1000 H1920" stroke="#8EA2C8" stroke-width="6"/>` + cellsBoard52(t, { ...RWB, lab: 0 })
  + stageCast("momo", 560, 1010, 330, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1010, 320, t, { poses: [[0, "sit"]], look: 0 }) + stageCast("basil", 1360, 1010, 330, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const ridePt = () => [RWB.xs[1], RWB.y];
// the micro-world egg (its place on screen) and the riders tiny on the soft floor
const EGGM = { x: 1220, y: 540, r: 310 };
function shotEggBig(t) { const { x, y, r } = EGGM;
  return microBG52(t, { fy: 1010 }) + eggP52(t, x, y, r) + stageCast("basil", 170, 990, 250, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 440, 990, 260, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 710, 990, 240, t, { poses: [[0, "sit"]], look: 3 }); }
// 29 WIDE: many tiny sperms swim in from the left, tails moving, towards the big egg (the egg much bigger)
function shotSwim(t) { const u = clamp((t - LA("r103") - .3) / 5.6);   /* the sperms drift in from the start of the shot (nothing still) */
  return microBG52(t, { floor: false, tone: "deep" }) + eggP52(t, 1300, 540, 300) + swimSperms52(t, 1300, 540, 300, { u, n: 16, k: .45 })
    + chip(t, MK("rbigger") - .1, 1300, 960, "AN EGG IS MUCH BIGGER THAN A SPERM", 40, "#fff", P.ink) + chip(t, MK("rtails") - .1, 420, 960, "swimming with their TAILS", 40, P.sun); }
// 30 TWO: Pip and Basil watch the sperms pass (calm, attentive), a few swimming by behind them
function shotWatch(t) { return microBG52(t, { fy: 1010 }) + swimSperms52(t, 2400, 380, 60, { u: clamp((t - LA("r104") + 1) / 6), n: 7, k: .34 })
  + stageCast("pip", 640, 1010, 560, t, { poses: [[0, "thinking"]], look: 4 }) + stageCast("basil", 1300, 1010, 570, t, { flip: true, poses: [[0, "sit"]], look: -4 }) + say("r104", 960, 240, t, { maxW: 600 }); }
// 31 INSERT: one sperm joins the egg; a gentle glow ring; the others fade away
const FUSE = { x: 980, y: 560, r: 340 };
function shotFuse(t, o = {}) { const j = o.j === undefined ? MK("rfuses") - .1 : o.j, { x, y, r } = FUSE, u = o.u === undefined ? clamp((t - LA("r105") + 1.2) / 1.5) : o.u;
  return microBG52(t, { floor: false }) + eggP52(t, x, y, r) + swimSperms52(t, x, y, r, { u, n: 12, k: .42, join: j }) + fuseRing52(t, j + .7, x, y, r)
    + (o.bare ? "" : chip(t, MK("rone") - .1, 480, 960, "ONLY ONE SPERM", 48, "#fff", P.ink) + chip(t, MK("rfuses") - .1, 1440, 960, "FUSES WITH THE EGG", 48, P.sun)); }
// 34 WIDE: FERTILISATION: the fertilised egg glowing softly; 1 SPERM + 1 EGG
function shotFert(t, o = {}) { const { x, y, r } = { x: 760, y: 600, r: 280 };
  return microBG52(t, { floor: false }) + `<circle cx="${x}" cy="${y}" r="${r * 1.25}" fill="#FFF3B8" opacity="${n2(.25 + .08 * Math.sin(t * 2))}"/>` + eggP52(t, x, y, r) + fuseRing52(t, -10, x, y, r)
    + (o.bare ? "" : partTag(t, MK("kwfert") + 2.3, 1420, 720, "FERTILISATION", "", "#7A3FB8", x + r * .72, y + r * .5, { size: 56 }) + chip(t, MK("rone2") - .1, 1420, 900, "1 SPERM + 1 EGG", 54, P.sun)); }
// 35 CU: Basil, a thoughtful nod (the fertilised egg blurred behind)
function shotBasilOne(t) { return `<g filter="url(#stB6)">${microBG52(t, { floor: false, tone: "deep" })}<circle cx="420" cy="420" r="230" fill="#FFF3B8" opacity=".25"/>${eggP52(t, 420, 420, 180)}</g>` + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("rgot") - .1, "sit"]], jump: [[MK("rgot"), 8]] }) + say("r107", 640, 280, t, { maxW: 560 }); }
// 36 MED: the trio wave goodbye to the fertilised egg (2-3 swings), standing on the soft floor
function rideBye(t, o = {}) { const w0 = LA("r108");
  return microBG52(t, { fy: 1010 }) + `<circle cx="1250" cy="650" r="300" fill="#FFF3B8" opacity=".25"/>` + eggP52(t, 1250, 650, 240) + fuseRing52(t, -10, 1250, 650, 240)
    + stageCast("momo", 300, 1000, 380, t, { poses: [[0, "sit"], ...waveOnce(w0 + .1)], look: 4 }) + stageCast("pip", 640, 1000, 360, t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 4 }) + stageCast("basil", 960, 1000, 370, t, { poses: [[0, "sit"], ...waveOnce(w0 + .25)], look: 4 }); }
// back to size: the trio under the two-cells board (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return plainBackdrop({ c0: "#FFF6EA", c1: "#EBD3B4" }) + `<rect x="0" y="1000" width="1920" height="80" fill="#D9BE98"/><path d="M0 1000 H1920" stroke="#B89C74" stroke-width="6"/>` + cellsBoard52(t, { y: 430, R: 160, xs: [960, 1300], lab: 0 })
    + stageCast("pip", 230, 1010, 310, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 540, 1010, 320, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 850, 1010, 320, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }); }
const SH_RIDE = () => [
  /* 27 WIDE (the ride opens on its wide) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "cells-board"], scene: "ride", label: "WIDE: the trio under the two-cells board (Heart: shrink down and watch two tiny cells meet)", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): into the plain soft micro-world */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotEggBig, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): into a plain, soft micro-world (no body drawn)` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["momo", "pip", "basil", "egg-big"], scene: "ride", label: "MEDIUM: the trio tiny beside a big round egg glowing softly (Momo amazed, calm)", render: (t) => shotEggBig(t) + say("r102", 700, 300, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["sperms-swim"], scene: "ride", label: "WIDE: many tiny sperms swim in from one side, tails moving", render: (t) => shotSwim(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["pip", "basil"], scene: "ride", label: "TWO-SHOT: Pip and Basil watch the sperms pass (calm, attentive)", render: (t) => shotWatch(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["fuse"], scene: "ride", label: "INSERT: one sperm joins the egg; a gentle glow ring; the others fade away", render: (t) => shotFuse(t) + HUD(t) },
];
const SH_RIDE2 = () => [
  { t0: gapCut("m103", "r106"), kind: "WIDE", subj: ["fertilised-egg"], scene: "ride", label: "WIDE: FERTILISATION (label); 1 SPERM + 1 EGG (caption)", render: (t) => shotFert(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "CU", subj: ["basil"], scene: "ride", label: "CLOSE-UP: Basil: only one. Got it. (a thoughtful nod)", render: (t) => shotBasilOne(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the fertilised egg (POP! back to size)", render: (t) => rideBye(t) + say("r108", 960, 300, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [640, 800], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "cells-back"], scene: "ride", label: "WIDE: back to size: the trio under the two-cells board", render: (t) => shotBack(t) + HUD(t) },
];
