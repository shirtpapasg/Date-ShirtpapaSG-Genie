// s2.js: P4 EP16 Explained: ZOOM IN! (Dr Binocs style: the torch, Basil's paws and a screen from the side, lit and labelled one at a time:
// SOURCE OF LIGHT · OBJECT · SCREEN (SCREEN pops); the screen is the surface where the shadow forms (its edge traced); TWO DISTANCES, two red
// bars with end ticks: object to source of light (DISTANCE pops), object to screen), MARK SENTENCE CARDS 1 and 2 (s3.js msCard), Momo: but
// WHY?, LIGHT RAYS spread out from the torch in straight lines (LIGHT RAYS pops), and THE RIDE ON THE LIGHT RAYS (The Magic School Bus:
// shrink onto the rays at the bulb; Pip on the top-edge ray, Momo on the bottom-edge ray, Basil's middle ray hits the paws (BONK!); the two
// edge rays spread apart to the wall (ZOOM!); Pip and Momo land at the top and bottom of the shadow (DING!); the torch slides closer
// (WHOOSH!): the edge rays spread wider, the shadow grows; A GIANT dragon! POP! back to size).
// Every shadow is drawn to the ray geometry (ep16art.js rig16 / sizeK): the ride's two set-ups are the hook's and the end's (s1.js DR_TINY,
// DR_GIANT). Camera moves: the two of the episode (the ZOOM IN! dive onto the paws' shadow, the shrink onto the rays at the bulb).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio at the lit wall, Pip's torch on, the tiny dragon on the wall
function wallSrc(t, o = {}) { return wallWide(t, { mp: o.mp || [[0, "pointing"]], bp: o.bp || [[0, "thinking"]], pp: o.pp || [[0, "pointing"]] }); }
const zoomPt = () => [800, 400];   // the ZOOM IN! dive: onto the paws' shadow on the wall (clear of every face)

// THE ZOOM IN! RIG (the side view, ep16art.js rig16): the torch's bulb 510 px from the paws, the screen 520 px behind them (x 2.02)
const ZR = { bx: 400, by: 450, ox: 880, oh: 230, sx: 1360, fl: 800, scrH: 620 };
// 15: SOURCE OF LIGHT · OBJECT · SCREEN, lit and labelled one at a time (plain lines, no arrowheads)
function shotSOS(t) { const r0 = MK("move") + .75, a = MK("zsrc") - .2, b = MK("zobj") - .2, c = MK("kwscr") - .15, [h0, h1] = rigHits(ZR);
  return rig16(t, { ...ZR, rays: clamp((t - r0) / 1.0), bgc: "#252C63", fan: [-.2, .1] })
    + partTag(t, a, 330, 950, "SOURCE OF LIGHT", "", "#C2410C", 400, 490, { size: 48 })
    + partTag(t, b, 880, 950, "OBJECT", "", "#1F6E5E", 880, 575, { size: 52 })
    + partTag(t, c, 1360, 950, "SCREEN", "", "#1F5FD0", 1360, 790, { size: 52 }); }
// 16: SCREEN: closer on the screen board, its edge traced, the shadow on it; "the surface where the shadow forms"
function shotScreen(t) { const a = MK("surface") - .25, b = MK("zforms") - .2, k = 1.3, X = 1210 - k * ZR.sx, Y = 560 - k * ZR.by;
  return `<rect width="1920" height="1080" fill="#30245E"/>` + TF(X, Y, k, rig16(t, { ...ZR, k, bx0: -600, bw: 3000, bgc: "#30245E", traceScr: clamp((t - a) / .8), trace: clamp((t - b) / .8) }))
    + chip(t, a, 560, 200, "the SCREEN: the surface", 52, "#fff", "#1F5FD0") + chip(t, b + .2, 560, 290, "where the shadow forms", 50, P.sun); }
// 17: THE SIZE OF A SHADOW DEPENDS ON TWO DISTANCES: the two red bars with end ticks under the rig
function shotTwoBars(t) { const a = MK("ztwo") - .3;
  return rig16(t, { ...ZR, bgc: "#1E3A5C", bars: { u1: clamp((t - a) / .6), u2: clamp((t - a - .5) / .6) } })
    + chip(t, a - .6, 760, 140, "TWO DISTANCES", 60, P.sun); }
// 18: bar 1 close: the torch and the paws big, the bar from the bulb to the paws traced; OBJECT TO SOURCE OF LIGHT
function shotBar1(t) { const k = 1.3, X = 960 - k * 640, Y = 470 - k * ZR.by, a = MK("kwdist") - .1, xb = (x) => X + k * x;
  return `<rect width="1920" height="1080" fill="#3A2466"/>` + TF(X, Y, k, rig16(t, { ...ZR, k, bx0: -600, bw: 3000, bgc: "#3A2466" }))
    + `<path d="M${n2(xb(ZR.bx))} ${n2(Y + k * (ZR.by + 40))} V985 M${n2(xb(ZR.ox))} ${n2(Y + k * (ZR.by + ZR.oh / 2 + 6))} V985" stroke="#fff" stroke-width="3" stroke-dasharray="8 10" opacity=".55"/>`
    + bar16(xb(ZR.bx), xb(ZR.ox), 985, clamp((t - a + .3) / .7), { hi: pulse(t, a + .5, .2, 2.4) })
    + chip(t, a + .3, 960, 890, "OBJECT TO SOURCE OF LIGHT", 46, "#fff", "#9E1328"); }
// 19: bar 2 close: the paws and the screen big, the bar from the paws to the screen traced; OBJECT TO SCREEN
function shotBar2(t) { const k = 1.15, X = 960 - k * 1120, Y = 500 - k * ZR.by, a = MK("zdist2") - .3, xb = (x) => X + k * x;
  return `<rect width="1920" height="1080" fill="#1F4A4A"/>` + TF(X, Y, k, rig16(t, { ...ZR, k, bx0: -600, bw: 3000, bgc: "#1F4A4A" }))
    + `<path d="M${n2(xb(ZR.ox))} ${n2(Y + k * (ZR.by + ZR.oh / 2 + 6))} V985 M${n2(xb(ZR.sx))} ${n2(Y + k * (ZR.by + ZR.scrH / 2 + 40))} V985" stroke="#fff" stroke-width="3" stroke-dasharray="8 10" opacity=".55"/>`
    + bar16(xb(ZR.ox), xb(ZR.sx), 985, clamp((t - a) / .7), { hi: pulse(t, a + .7, .2, 2.0) })
    + chip(t, a + .4, 900, 890, "OBJECT TO SCREEN", 50, "#fff", "#9E1328"); }
// 24: LIGHT RAYS spread out from the torch in straight lines: the torch big at the left, its rays fanning out as straight red lines
const TRB = [380, 560, 1.5], bulbT = (x, y, k) => [x + 146 * k, y];
function shotRays(t) { const r0 = MK("kwrays") - .3, [bx, by] = bulbT(...TRB);
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + `<path d="M${bx} ${by - 30} L1920 120 L1920 1000 L${bx} ${by + 30}Z" fill="#FFF0B8" opacity=".45"/>` + TF(...TRB, torchP(t, { on: 1 }))
    + [-.36, -.24, -.12, 0, .12, .24, .36].map((a, i) => rayP([[bx + 10, by], [bx + 10 + 1500 * Math.cos(a), by + 1500 * Math.sin(a)]], clamp((t - r0 - Math.abs(i - 3) * .12) / .9), { w: 10 })).join("")
    + chip(t, MK("zstr") - .2, 1080, 990, "straight lines, spreading out", 52, "#fff", "#C2410C"); }
// a buddy's reaction close-up: back at the lit wall (blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => `<g filter="url(#stB4)">${litWall(t, { cx: o.wx || 980, cy: 430, r: 470, floor: 980, lampX: 1300, shadow: dragonOn(t, o.wx || 980, 400, .24, DR_TINY) })}</g>` + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio at the lit wall, Pip's torch on; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio at the lit wall, the torch; Heart: ZOOM IN!", render: (t) => wallSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the paws' shadow, out onto the side view of the torch, the paws and the screen */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["rig"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the paws' shadow",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, wallSrc(t), shotSOS(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 620, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["sos"], scene: "zoom", label: "INSERT: SOURCE OF LIGHT · OBJECT · SCREEN, lit and labelled one at a time (SCREEN pops)", render: (t) => shotSOS(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .92), kind: "INS", subj: ["screen"], scene: "zoom", label: "INSERT: the SCREEN: the surface where the shadow forms (its edge traced)", render: (t) => shotScreen(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["two-bars"], scene: "zoom", label: "INSERT: TWO DISTANCES: two red bars with end ticks", render: (t) => shotTwoBars(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["bar1"], scene: "zoom", label: "INSERT: bar 1 traced: OBJECT TO SOURCE OF LIGHT (DISTANCE pops)", render: (t) => shotBar1(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["bar2"], scene: "zoom", label: "INSERT: bar 2 traced: OBJECT TO SCREEN", render: (t) => shotBar2(t) + HUD(t) },
  /* (cards 1 and 2: s3.js msCard) then Momo's question and the rays */
  { t0: gapCut("m102", "z107"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY does a distance change the size? (thinking)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { look: -2, wx: 700, poses: [[0, "thinking"], [LB("z107") + .05, "surprised"], [LB("z107") + .9, "sit"]] }) + say("z107", 640, 220, t, { maxW: 680 }) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["light-rays"], scene: "zoom", label: "INSERT: LIGHT RAYS spread out from the torch in straight lines (LIGHT RAYS pops)", render: (t) => shotRays(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// THE RIDE'S SET-UPS (frame units, 560 px = 1 m): the wall at x 1700, Basil's paws 0.4 m from it; the torch's bulb 2.4 m from the wall (far: the
// hook's tiny dragon, x 1.2) and then 0.7 m (near: the giant dragon, x 2.33). The edge rays from the bulb past the top and bottom of the paws.
const RIDE_FAR = { bx: 356, by: 520, ox: 1476, oh: 250, sx: 1700, fl: 960, scrH: 880, scrW: 90, scrS: 50, wall: 1 }, RIDE_NEAR = { ...RIDE_FAR, bx: 1308 };
const rideAt = (o, f, edge) => { const [h0, h1] = rigHits(o), y = edge === "top" ? h0 : h1; return [o.bx + (o.sx - o.bx) * f, o.by + (y - o.by) * f]; };   // a point f of the way along an edge ray
// 25 WIDE: the dark room from the side: the torch far back on its stand, Basil's paws, the wall; the rays fanning; the trio small by the torch
function shotRideWide(t) { return rig16(t, { ...RIDE_FAR, bgc: "#151A3E", fan: [-.25, 0, .25], outer: [.08, .92] })
  + stageCast("momo", 470, 960, 230, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 650, 960, 240, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("pip", 820, 960, 225, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const rayPt = () => [RIDE_FAR.bx + 10, RIDE_FAR.by];
// 26 MED: the trio on three rays near the bulb: Pip on the ray past the top of the paws, Basil on a middle ray, Momo on the ray past the bottom
function shotOnRays(t) { const B = [-80, 600], A = { top: -.2, mid: 0, bot: .2 }, beam = (a, h) => `<g transform="translate(${B[0]} ${B[1]}) rotate(${n2(a * 180 / Math.PI)})">${beamP(t, 0, 2400, 0, h, { speed: 900, op: .85 })}</g>`;
  const at = (a, x) => [x, B[1] + Math.tan(a) * (x - B[0])];
  const [px, py] = at(A.top, 1150), [bx, by] = at(A.mid, 700), [mx, my] = at(A.bot, 1080);
  return `<rect width="1920" height="1080" fill="#151A3E"/><circle cx="${B[0]}" cy="${B[1]}" r="260" fill="url(#e13Warm)"/>` + beam(A.top, 34) + beam(A.mid, 30) + beam(A.bot, 34)
    + stageCast("momo", mx, my + 14, 300, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", bx, by + 14, 320, t, { poses: [[0, "pointing"]], look: 3 })
    + stageCast("pip", px, py + 14, 290, t, { flip: true, look: -3, poses: [[0, "thinking"], [LB("r102") + .1, "pointing"]] })
    + chip(t, MK("rtop") - .2, 1500, 600, "past the TOP of the paws", 46, "#fff", "#1F5FD0"); }
// 27 TWO: Basil's ray stops dead at the paws (huge, at the right: BONK!); Basil waves from the paw's edge; Momo's ray passes under the paws
const PAWR = [1300, 470, .9], PAWR_X = () => PAWR[0] - DR.topX * PAWR[2] - 212 * PAWR[2];   // the back of the paws at the ray's height
function shotBonk(t) { const hit = gapCut("r102", "r103") + .4, L = lerp(0, PAWR_X(), clamp((t - hit + .7) / .7));
  let s = `<rect width="1920" height="1080" fill="#151A3E"/>` + beamP(t, -60, 1980, 1000, 60, { speed: 900, op: .8 }) + `<g opacity=".95">${beamP(t, -60, L, 520, 40, { speed: 900, head: L > PAWR_X() - 2 })}</g>`
    + TF(PAWR[0] - DR.topX * PAWR[2], PAWR[1] - DR.cy * PAWR[2], PAWR[2], pawsP(t, { k: PAWR[2], gap: "#151A3E" }));
  if (t >= hit) s += `<circle cx="${n2(PAWR_X())}" cy="520" r="${n2(60 * (1 - clamp((t - hit) / .6)) + 24)}" fill="#FFF3C0" opacity="${n2(.8 - .5 * clamp((t - hit) / .6))}"/>`;
  return s + stageCast("basil", 940, 556, 330, t, { look: 3, poses: [[0, "surprised"], ...waveOnce(LB("r103") + .1)] }) + stageCast("momo", 560, 1036, 330, t, { look: 3, poses: [[0, "surprised"]] })
    + sfxWord(t, hit + .05, 1440, 840, "BONK!", { size: 84, d: .9, rot: 8 }) + say("r103", 460, 300, t, { maxW: 520 }); }
// 28 WIDE: the side view: the two edge rays skim past the top and the bottom of the paws and spread apart to the wall; Pip and Momo ride them
function shotSpread(t) { const t0 = gapCut("r103", "r104"), f = lerp(.55, .97, eio(clamp((t - t0) / 3.6)));
  const [px, py] = rideAt(RIDE_FAR, f, "top"), [mx, my] = rideAt(RIDE_FAR, f, "bot");
  return rig16(t, { ...RIDE_FAR, bgc: "#151A3E", fan: [0] }) + stageCast("pip", px, py + 4, 120, t, { look: -3, poses: [[0, "pointing"]] }) + stageCast("momo", mx, my + 4, 120, t, { look: 3, poses: [[0, "surprised"]] })
    + stageCast("basil", RIDE_FAR.ox - 140, RIDE_FAR.by + 4, 110, t, { poses: [[0, "sit"]], look: 3 })
    + sfxWord(t, t0 + .3, 560, 250, "ZOOM!", { size: 92, d: 1.0, rot: -6 }) + chip(t, MK("rmiss") - .2, 820, 1020, "just miss the paws", 48, "#fff") + chip(t, MK("rspread") - .2, 1350, 120, "spread apart", 52); }
// 29 WIDE: the wall face on: the dragon shadow (the paws' outline, x 1.2), Pip at its top edge, Momo at its bottom edge (DING!); the edge traced
const WALLK = .42, WC = [900, 540];
const wallShadowShot = (t, K, o) => { const s = WALLK * K, top = WC[1] + (DR.top - DR.cy) * s, bot = WC[1] + (DR.bot - DR.cy) * s, tx = WC[0] + DR.topX * s;
  return litWall(t, { cx: WC[0] + 20, cy: WC[1], r: 600, floor: 1080, nolamp: 1, shadow: TF(WC[0], WC[1] - DR.cy * s, s, shDragon(t, SHC, 0, { arms: false })) })
    + TF(WC[0], WC[1] - DR.cy * s, s, redTrace(DRAGON_D, clamp(o.trace), 10, s))
    + `<circle cx="${n2(tx)}" cy="${n2(top)}" r="${n2(26 + 4 * Math.sin(t * 6))}" fill="#FFF8D0" opacity=".9"/><circle cx="${n2(WC[0] - 80 * s)}" cy="${n2(bot)}" r="${n2(26 + 4 * Math.sin(t * 6 + 1))}" fill="#FFF8D0" opacity=".9"/>`
    + `<path d="M${n2(WC[0] - 360 * s - 60)} ${n2(top)} V${n2(bot)}" stroke="#fff" stroke-width="6" stroke-dasharray="14 12"/><path d="M${n2(WC[0] - 360 * s - 84)} ${n2(top)} h48 M${n2(WC[0] - 360 * s - 84)} ${n2(bot)} h48" stroke="#fff" stroke-width="6"/>`
    + stageCast("pip", tx, top + 4, 190, t, { look: -2, poses: o.pp || [[0, "pointing"]] }) + stageCast("momo", WC[0] - 80 * s, bot + 210, 200, t, { look: 2, poses: o.mp || [[0, "surprised"]] }); };
function shotLand(t) { const land = gapCut("r104", "r105") + .25;
  return wallShadowShot(t, sizeK(RIDE_FAR.bx, RIDE_FAR.ox, RIDE_FAR.sx), { trace: (t - MK("rpatch") + .3) / .9, mp: [[0, "surprised"], [LB("r105") + .1, "pointing"]] })
    + sfxWord(t, land, 1350, 260, "DING!", { size: 92, d: .9, rot: 6 }) + say("r105", 1480, 560, t, { maxW: 560 }) + chip(t, MK("rshadow") - .2, 1480, 960, "the SHADOW", 56, P.sun); }
// 30 INS: the torch slides closer on its stand (WHOOSH!): the two edge rays tilt wider apart, the shadow on the wall grows (all from the geometry)
function shotSlide(t) { const u = eio(clamp((t - MK("rcloser") + .2) / 1.6)), R = { ...RIDE_FAR, bx: lerp(RIDE_FAR.bx, RIDE_NEAR.bx, u) };
  return rig16(t, { ...R, bgc: "#1B1F48" })
    + sfxWord(t, MK("rcloser") + .1, 780, 340, "WHOOSH!", { size: 92, d: 1.0, rot: -6 }) + chip(t, MK("rcloser") - .1, 760, 1020, "the torch moves closer", 48, "#fff"); }
// 31 WIDE: the wall face on: Pip and Momo far apart, the shadow big between them (x 2.33), red-traced
function shotBigWall(t) { return wallShadowShot(t, sizeK(RIDE_NEAR.bx, RIDE_NEAR.ox, RIDE_NEAR.sx), { trace: (t - MK("rbig") + .2) / .9, pp: [[0, "pointing"], [LB("r107") + .1, "cheer"], [LB("r107") + 1.1, "pointing"]] })
  + say("r107", 1420, 640, t, { maxW: 520 }) + chip(t, MK("rwider") - .2, 1440, 960, "a BIGGER shadow", 56, P.sun); }
// 32 MED: back to size at the void deck wall: Pip's torch close to Basil's paws, the GIANT dragon on the wall behind them; POP!
function shotPopBack(t) { const p = MK("pop") + .05;
  return litWall(t, { cx: 820, cy: 420, r: 520, floor: 940, lampX: 1300, shadow: dragonOn(t, 820, 430, .2, DR_GIANT, .4 * pulse(t, LA("r108"), .1, 1.2)) })
    + stageCast("momo", 400, 1060, 380, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 1380, 1060, 370, t, { flip: true, poses: [[0, "pointing"]], look: -3 })
    + stageCast("basil", 1050, 1060, 400, t, { flip: true, look: -3, achieved: true, poses: [[0, "pointing"], [LB("r108") + .1, "cheer"], [LB("r108") + 1.2, "sit"]], jump: [[gapCut("r107", "r108") + .1, 16]] })
    + say("r108", 1450, 360, t, { maxW: 480 }) + sfxWord(t, p, 600, 820, "POP!", { size: 100, d: .9 }); }

const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the dark room from the side, the torch far back, the paws, the wall; the trio small (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "rig"], scene: "ride", label: "WIDE: the torch, the paws and the wall from the side, the rays fanning; the trio (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the rays at the bulb */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["rays"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the light rays at the bulb",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = rayPt(), t1 = MK("shrinkmove") + .9;
      return zoomThrough(u, lx, ly, shotRideWide(t), shotOnRays(t1)) + sfxWord(t, MK("shrinkmove") + .02, 1480, 800, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on three rays: Pip on the top-edge ray, Basil a middle ray, Momo the bottom-edge ray", away: 1, render: (t) => shotOnRays(t) + say("r102", 620, 150, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil's ray stops dead at the paws (BONK!); Momo's passes under them", away: 1, render: (t) => shotBonk(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["spread", "pip", "momo"], scene: "ride", label: "WIDE: the two edge rays skim past the paws and spread apart to the wall (ZOOM!)", away: 1, render: (t) => shotSpread(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["land", "pip", "momo"], scene: "ride", label: "WIDE: Pip and Momo land at the top and bottom of the shadow (DING!), its edge traced", away: 1, render: (t) => shotLand(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "INS", subj: ["slide"], scene: "ride", label: "INSERT: the torch slides closer (WHOOSH!); the edge rays tilt wider apart, the shadow grows", away: 1, render: (t) => shotSlide(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["bigwall", "pip", "momo"], scene: "ride", label: "WIDE: Pip and Momo far apart on the wall, the big shadow between them, traced", away: 1, render: (t) => shotBigWall(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: back to size by the GIANT dragon shadow (POP!)", away: 1, render: (t) => shotPopBack(t) + HUD(t) },
];
