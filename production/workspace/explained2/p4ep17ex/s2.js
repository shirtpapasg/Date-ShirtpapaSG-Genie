// s2.js: P4 EP17 Explained: ZOOM IN! (Dr Binocs style: the torch, the party hat and a screen from the side; THE PART THAT LIGHT SHINES ONTO
// (the hat's side glows where the rays land); the hat as the torch sees it: a triangle (traced); its shadow on the screen: TRIANGULAR (traced,
// TRIANGULAR pops); Momo: but WHAT if...?; the hat bottom to the torch: a circle (the rim traced) | its shadow: CIRCULAR (CIRCULAR pops);
// Basil: one hat, two shapes?; the hat turns on its stand, its shadow changes from a triangle to a circle), MARK SENTENCE CARD 1 (s3.js
// msCard), and THE RIDE TO THE TIP OF THE HAT (The Magic School Bus: shrink onto the rays at the bulb; the hat tip-on ahead; Basil's and
// Pip's rays land on the sloping sides (BONK!); rays all round the tip stop on the sides; Momo's ray just misses the round edge and reaches
// the wall (DING!); only rays past the round edge reach the wall: the shadow is a circle (traced); A circle! Not a dot! POP! back to size).
// NOTHING OF THE PICK'S ANSWER BEFORE THE RIDE: the zoom turns the hat BOTTOM to the light (never tip on); the ride shows the tip.
// Every shadow is the projection from the bulb (ep17art.js). Camera moves: the two of the episode (the ZOOM IN! dive onto the hat, the
// shrink onto the rays at the bulb).
const TRS = "ray";   // the SHRINK / POP! transition style (../transitions.js): the teacher, 30 Nov: "For light, I will choose shrink ray" (EP17 is Light: Shrink Ray)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio at the lit wall, Pip's torch on, the hat side-on and its triangle shadow
function wallSrc(t, o = {}) { return wallWide(t, { mp: o.mp || [[0, "pointing"]], pp: o.pp || [[0, "pointing"]] }); }   // v4: Basil holds the hat up on its stick
const zoomPt = () => [HAT_W[0], HAT_W[1] - 20];   // the ZOOM IN! dive: onto the hat (clear of every face)

// THE ZOOM IN! RIG (the side view, ep17art.js rig17): the bulb at (330, 560); the hat upright, its round bottom level with the bulb (so its
// shadow is a clean triangle); the screen at x 1320, turned towards us, left of the shelf
const ZR = { bx: 330, by: 560, g: coneG([990, 560 - 150, 0], [0, -1, 0], 120, 300), sx: 1320, fl: 900, scrW: 180, wz: 220, scrS: 60, scrY: 100, scrH: 760 };
// 15: THE PART THAT LIGHT SHINES ONTO: the rays from the bulb land on the hat's side (it glows), the edge rays go on to the screen
function shotPart(t) { const r0 = MK("move") + .75, a = MK("zpart") - .25;
  return rig17(t, { ...ZR, rays: clamp((t - r0) / 1.0), bgc: "#252C63", fan: [.15, .35, .55, .75, .92], lit: clamp((t - a) / .5) })
    + partTag(t, a, 760, 985, "THE PART THAT LIGHT SHINES ONTO", "", "#C2410C", 925, 440, { size: 44 }); }
// 16: the hat as the torch sees it (side on): a triangle, its outline traced
function shotSideOn(t) { const a = MK("zside") - .2, b = MK("ztri") - .3, H = stdHat(t, "up", 700, 560, 1.45);
  return plainBackdrop({ c0: "#FFF6DF", c1: "#F2D9A8" }) + `<path d="M1180 520 L930 460 L930 660 L1180 600Z" fill="#FFF3C0" opacity="${n2(.3 + .08 * Math.sin(t * 3))}"/>` + TF(700, 560, 1, `<g transform="rotate(${n2(1.5 * Math.sin(t * 1.3))} 0 140)"><g transform="translate(-700 -560)">${H.svg}${H.trace(clamp((t - b) / .9))}</g></g>`)
    + TF(1350, 560 + 6 * Math.sin(t * 1.7), 1.1, `<g transform="scale(-1 1)">${torchP(t, { on: 1 })}</g>`)
    + chip(t, a, 700, 920, "the torch sees its SIDE", 52, "#fff", "#C2410C") + chip(t, b + .3, 1340, 760, "a TRIANGLE", 56, P.sun); }
// a lit screen face on (cream), a shadow in its middle
const litScreen = (t, cx, cy, w, h, col = "#F4E3B4") => `<g filter="url(#drop)"><rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" rx="22" fill="${col}" stroke="${P.ink}" stroke-width="8"/></g><ellipse cx="${cx}" cy="${cy}" rx="${w * .46}" ry="${h * .44}" fill="url(#e15Spot)" opacity=".8"/>`;
// 17: the shadow on the screen: a triangle, traced; TRIANGULAR
function shotTriShadow(t) { const b = MK("kwtri") - .2, sh = stdShadow("up", 960, 600, 1.25);
  return `<rect width="1920" height="1080" fill="#30245E"/>` + litScreen(t, 960, 600, 980, 640) + sh.svg + sh.trace(clamp((t - LA("z104") + .1) / .9))
    + chip(t, b + .5, 960, 985, "a TRIANGULAR shadow", 54, P.sun); }
// 19: the hat bottom to the torch (as the torch sees it: the round bottom, its rim traced) | its shadow on the screen: CIRCULAR (traced)
function shotBottom(t) { const a = MK("zcirc") - .3, b = MK("kwcir") - .2, H = stdHat(t, "bottom", 500, 620, 1.3, { rim: 1, view: V3n([.6, -.38, -1]) }), sh = stdShadow("bottom", 1420, 620, 1.1);
  return `<rect width="1920" height="1080" fill="#1E3A5C"/>` + `<rect x="80" y="290" width="840" height="640" rx="30" fill="#2C4E78"/>` + H.svg + H.trace(clamp((t - a) / .8))
    + litScreen(t, 1420, 610, 840, 640) + sh.svg + sh.trace(clamp((t - b + .1) / .8))
    + chip(t, LA("z106") - .1, 500, 960, "the ROUND BOTTOM", 50, "#fff", "#1F5FD0") + chip(t, b + .4, 1420, 990, "a CIRCULAR shadow", 52, P.sun); }
// 21: the hat turns slowly on its stand (upright -> bottom to the light): as the torch sees it | its shadow, changing from a triangle to a circle
function shotTurnPair(t) { const t0 = gapCut("z107", "z108"), u = (t - t0 - .4) / 3.2, ax = axisTurn([0, -1, 0], [0, 0, -1], u), H = stdHat(t, ax, 520, 560, 1.25), sh = stdShadow(ax, 1420, 560, 1.1);
  return `<rect width="1920" height="1080" fill="#3A2466"/>` + `<rect x="100" y="210" width="840" height="700" rx="30" fill="#4A3380"/>` + `<path d="M520 ${n2(560 + 1.25 * 20)} V900" stroke="#9CC8E0" stroke-width="18" opacity=".6"/><ellipse cx="520" cy="900" rx="80" ry="16" fill="#8E9AA8" stroke="${P.ink}" stroke-width="5"/>` + H.svg
    + litScreen(t, 1420, 560, 840, 700) + sh.svg
    + chip(t, MK("zturn") - .2, 520, 985, "TURN the hat", 50, "#fff", "#5B34C9") + chip(t, MK("zchange") - .2, 1420, 985, "the shadow CHANGES SHAPE", 46, P.sun); }
// a buddy's reaction close-up: back at the lit wall (blurred: depth of field), the hat's shadow on it
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => `<g filter="url(#stB4)">${cuWall(t, o.wx || 980, 430, o.kind || "up", .9, { lampX: 1300 })}</g>` + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio at the lit wall, Pip's torch on; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio at the lit wall, the torch, the hat side-on; Heart: ZOOM IN!", render: (t) => wallSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive along the torch beam onto the hat, out onto the side view of the torch, the hat and the screen */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["rig"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the hat",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, wallSrc(t), shotPart(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["part-lit"], scene: "zoom", label: "INSERT: the side view: rays land on the hat's side (it glows): THE PART THAT LIGHT SHINES ONTO", render: (t) => shotPart(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["side-on"], scene: "zoom", label: "INSERT: the hat as the torch sees it: a triangle (traced)", render: (t) => shotSideOn(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["tri-shadow"], scene: "zoom", label: "INSERT: its shadow on the screen: TRIANGULAR (traced; TRIANGULAR pops)", render: (t) => shotTriShadow(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .9), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT if the light shines onto the round bottom? (thinking)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { look: -2, wx: 700, poses: [[0, "thinking"], [LB("z105") + .05, "pointing"]] }) + say("z105", 640, 220, t, { maxW: 680 }) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["bottom-pair"], scene: "zoom", label: "INSERT: the hat bottom to the torch (the rim traced) | its CIRCULAR shadow (traced; CIRCULAR pops)", render: (t) => shotBottom(t) + HUD(t) },
  { t0: gapCut("z106", "z107", .9), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil (shocked): one hat, two shapes?",
    render: (t) => zoomCU(t, "basil", 620, 1400, 1180, { look: 2, wx: 1300, kind: "bottom", poses: [[0, "surprised"]] }) + say("z107", 1300, 220, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["turn-pair"], scene: "zoom", label: "INSERT: the hat turns on its stand; its shadow changes from a triangle to a circle", render: (t) => shotTurnPair(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// THE RIDE'S SET-UP (the side view): the bulb at (300, 520); the hat TIP ON to it (axis pointing back at the bulb, at the bulb's height),
// 850 px away; the void deck wall at x 1640. The shadow on the wall: the round rim projected from the bulb (a circle).
const RIDE = { bx: 300, by: 520, g: coneG([1150, 520, 0], [-1, 0, 0], 105, 250), sx: 1640, fl: 960, scrH: 860, scrY: 90, scrW: 150, wz: 200, scrS: 50, wall: 1 };
// 24 WIDE: the dark room from the side: the torch on its stand, the hat tip on, the wall; the rays; the trio small by the torch
function shotRideWide(t) { return rig17(t, { ...RIDE, bgc: "#151A3E", fan: [.3, .7], outer: [.06, .94] })
  + stageCast("momo", 470, 960, 230, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 650, 960, 240, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("pip", 820, 960, 225, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const rayPt = () => [RIDE.bx + 10, RIDE.by];
// 25 MED: the trio on three rays near the bulb, the hat tip on ahead at the right: Pip's and Basil's rays aim at its sloping sides, Momo's
// passes just above its round edge
const OR_B = [-80, 560], OR_G = coneG([1610, 560, 0], [-1, 0, 0], 185, 380);
function shotOnRays(t) { const beam = (a, h) => `<g transform="translate(${OR_B[0]} ${OR_B[1]}) rotate(${n2(a * 180 / Math.PI)})">${beamP(t, 0, 2400, 0, h, { speed: 900, op: .85 })}</g>`;
  const at = (a, x) => [x, OR_B[1] + Math.tan(a) * (x - OR_B[0])], A = { momo: -.135, pip: -.045, basil: .05 };
  const [px, py] = at(A.pip, 880), [bx, by] = at(A.basil, 480), [mx, my] = at(A.momo, 1180);
  return `<rect width="1920" height="1080" fill="#151A3E"/><circle cx="${OR_B[0]}" cy="${OR_B[1]}" r="260" fill="url(#e13Warm)"/>` + beam(A.momo, 30) + beam(A.pip, 30) + beam(A.basil, 30)
    + hatP(t, OR_G, {})
    + stageCast("momo", mx, my + 14, 240, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", bx, by + 14, 270, t, { poses: [[0, "pointing"]], look: 3 })
    + stageCast("pip", px, py + 14, 250, t, { look: 3, poses: [[0, "thinking"], [LB("r102") + .1, "surprised"]] })
    + chip(t, MK("rsmall") - .2, 1500, 930, "the TIP", 50, "#fff", "#1F5FD0"); }
// 26 TWO: the hat close and big (tip to the left): Basil's ray lands on the upper sloping side, Pip's on the lower one (BONK!)
const BK_G = coneG([1330, 560, 0], [-1, 0, 0], 290, 560);
function shotBonk(t) { const hit = gapCut("r102", "r103") + .4, sil = coneSil(BK_G), hb = hitCone(sil, [-60, 440], [2000, 440]), hp = hitCone(sil, [-60, 690], [2000, 690]);
  const L = (x) => lerp(-60, x, clamp((t - hit + .7) / .7));
  let s = `<rect width="1920" height="1080" fill="#4A2A78"/><circle cx="1330" cy="560" r="520" fill="#6A3D9A" opacity=".55"/>` + hatP(t, BK_G, {}) + beamP(t, -60, L(hb[0]), 440, 38, { speed: 900 }) + beamP(t, -60, L(hp[0]), 690, 38, { speed: 900 });
  if (t >= hit) for (const h of [hb, hp]) s += `<circle cx="${n2(h[0])}" cy="${n2(h[1])}" r="${n2(60 * (1 - clamp((t - hit) / .6)) + 24)}" fill="#FFF3C0" opacity="${n2(.8 - .5 * clamp((t - hit) / .6))}"/>`;
  return s + stageCast("basil", hb[0] - 190, 440 + 14, 280, t, { look: 3, poses: [[0, "surprised"], ...waveOnce(LB("r103") + .1)] }) + stageCast("pip", hp[0] - 440, 690 + 14, 250, t, { look: 3, poses: [[0, "surprised"]] })
    + sfxWord(t, hit + .05, 1470, 890, "BONK!", { size: 76, d: .9, rot: 8 }) + say("r103", 460, 200, t, { maxW: 520 }); }
// 27 WIDE: the side view: rays all round the tip land on the sloping sides and stop there (sparks); only the edge rays go on to the wall
const RING = { bx: 260, by: 540, g: coneG([1000, 540, 0], [-1, 0, 0], 170, 400), sx: 1640, fl: 980, scrH: 900, scrY: 90, scrW: 150, wz: 200, scrS: 50, wall: 1 };
function shotRing(t) { const t0 = gapCut("r103", "r104");
  return rig17(t, { ...RING, bgc: "#1B2350", fan: [.08, .2, .32, .44, .56, .68, .8, .92], sparks: 1, rays: clamp((t - t0) / 1.4) })
    + chip(t, MK("rround") - .2, 760, 1010, "rays all round the tip", 48, "#fff") + chip(t, MK("rblocked") - .2, 1150, 200, "BLOCKED by the sloping sides", 48, "#fff", "#9E1328"); }
// 28 WIDE: the wall face on: the round shadow; Momo lands just outside its rim (DING!)
const RWL = [880, 560, 1.75];
function shotLand(t) { const land = gapCut("r104", "r105") + .25, sh = stdShadow("tip", RWL[0], RWL[1], RWL[2]), rr = 110 * 1.215 * RWL[2];
  return litWall(t, { cx: RWL[0], cy: RWL[1], r: 620, floor: 1080, nolamp: 1, shadow: sh.svg })
    + `<circle cx="${n2(RWL[0] + rr * .72 + 60)}" cy="${n2(RWL[1] + rr * .72 + 50)}" r="${n2(30 + 4 * Math.sin(t * 6))}" fill="#FFF8D0" opacity=".9"/>`
    + stageCast("momo", RWL[0] + rr * .72 + 80, RWL[1] + rr * .72 + 190, 230, t, { look: -2, poses: [[0, "surprised"], [LB("r105") + .1, "cheer"], [LB("r105") + 1.1, "pointing"]] })
    + sfxWord(t, land, 1420, 820, "DING!", { size: 92, d: .9, rot: 6 }) + say("r105", 1470, 470, t, { maxW: 560 }); }
// 29 WIDE: the side view: only the rays past the round edge reach the wall; the shadow between them, traced: a circle
function shotCircleWall(t) { const t0 = gapCut("r105", "r106");
  return rig17(t, { ...RIDE, bgc: "#22184A", outer: [.02, .98], trace: clamp((t - MK("rcircle") + .2) / .9) })
    + chip(t, MK("rpast") - .2, 760, 1010, "only rays PAST THE ROUND EDGE", 48, "#fff", "#1F5FD0") + chip(t, MK("rcircle") - .1, 1330, 170, "a CIRCLE", 56, P.sun); }
// 30 MED: back to size at the void deck wall: the hat tip to Pip's torch, its round shadow on the wall; POP!
// 30 MED (the small world, v4 + the kit): the trio small at the wall by the round shadow (Momo landed there; Pip and Basil slid down off
// the hat's sides to join him); Pip: "A circle! Not a dot! POP!" (the kit's POP! back follows his "POP!")
function shotTrioWall(t) { const sh = stdShadow("tip", 700, 470, 1.5), gy = 800;
  const glow = (x) => `<ellipse cx="${n2(x)}" cy="${n2(gy + 4)}" rx="90" ry="16" fill="#FFF8D0" opacity=".55"/>`;
  return litWall(t, { cx: 760, cy: 500, r: 620, floor: 1080, nolamp: 1, shadow: sh.svg }) + glow(1100) + glow(1400) + glow(1700)
    + stageCast("momo", 1100, gy, 300, t, { flip: true, look: -2, poses: [[0, "pointing"]] })
    + stageCast("pip", 1400, gy, 290, t, { flip: true, look: -2, achieved: true, poses: [[0, "pointing"], [LB("r107") + .05, "cheer"]], jump: [[LA("r107") + .1, 14]] })
    + stageCast("basil", 1700, gy, 305, t, { flip: true, look: -2, poses: [[0, "surprised"]] }); }
// 31 WIDE (the POP! back's destination): back to size at the void deck wall: Basil holds the hat up on its stick, tip to the torch, its
// round shadow on the wall; Momo and Pip at full size (the kit lands them)
const popDst = (t) => wallWide(t, { ax: "tip", mp: [[0, "pointing"]], pp: [[0, "cheer"], [MK("popmove") + TRX.dur(TRS, "pop") + .6, "sit"]], po: { achieved: true } });

const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the torch, the hat tip on and the wall from the side; the trio (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "rig"], scene: "ride", label: "WIDE: the torch, the hat tip on and the wall from the side, the rays; the trio (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! in (the transition kit, ../transitions.js: the trio shrink and dive into the light rays at the bulb) */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotOnRays, at: rayPt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio dive into the light rays at the bulb` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on three rays, the hat's tip ahead", away: 1, render: (t) => shotOnRays(t) + say("r102", 620, 150, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "TWO", subj: ["basil", "pip"], scene: "ride", label: "TWO-SHOT: Basil's and Pip's rays land on the sloping sides (BONK!)", away: 1, render: (t) => shotBonk(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["ring-of-rays"], scene: "ride", label: "WIDE: rays all round the tip stop on the hat's sides; only the edge rays reach the wall", away: 1, render: (t) => shotRing(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["land", "momo"], scene: "ride", label: "WIDE: Momo lands on the wall just outside the round shadow (DING!)", away: 1, render: (t) => shotLand(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["circle-wall"], scene: "ride", label: "WIDE: only rays past the round edge reach the wall; the round shadow traced", away: 1, render: (t) => shotCircleWall(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "basil", "pip", "small-wall"], scene: "ride", label: "MEDIUM: the trio small at the wall by the round shadow; Pip: A circle! Not a dot! POP!", away: 1, render: (t) => shotTrioWall(t) + say("r107", 1400, 330, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the wall */
  TRX.shot("pop", TRS, MK("popmove"), { src: shotTrioWall, dst: popDst, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the void deck wall` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "show"], scene: "ride", label: "WIDE: back to size at the wall, Basil's hat tip to the torch, its round shadow", away: 1, render: (t) => popDst(t) + HUD(t) },
];
