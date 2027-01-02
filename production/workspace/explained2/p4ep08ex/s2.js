// s2.js: P4 EP8 Explained: ZOOM IN! (Dr Binocs style: the thing big on a plain backdrop, one idea at a time, lit, red-traced, labelled:
// MATTER = HAS MASS + OCCUPIES SPACE; two blocks cannot share one space (BONK!); a wooden block and water are matter; the cup under water:
// the water stops near the rim (a red trace along it), AIR is already inside (a red trace round it): the air occupies space, so the water
// cannot get in) and THE RIDE INTO THE AIR IN THE CUP (The Magic School Bus: shrink into the air pocket; the trio stand in a fold of the dry
// tissue, the water surface far below like a wobbly floor; the air takes up the space; the cup tilts (CREAK!), a bubble of air escapes
// under the rim (BLOOP!), the water rushes up to take its space (SPLOOSH!), the tissue gets wet ("Abandon tissue!"), POP! back).
// Camera moves: the two of the episode (the ZOOM IN! dive into the cup, the shrink into the air pocket).
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the tank on the Help Desk (a new angle: a little closer than the welcome); the cup held under
// the water by a rod laid across the tank (a real way to hold it down), so the dive goes into the cup
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + TF(TANKD[0], TANKD[1], TANKD[2], tankE8(t, { cup: true, rod: true, airLit: o.lit ? .5 + .5 * Math.sin(t * 5) : 0 })), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
// the cup in the tank on the desk (world) -> the screen through ZC: the point the dives go into (the air in the cup)
const deskCup = () => camPt(ZC, [TANKD[0], TANKD[1] + TANKD[2] * -330]);
// the tank big on a clean backdrop: origin (X, Y), scale K; the screen point of a tank point
const zpt = (p, z) => [z.X + z.K * p[0], z.Y + z.K * p[1]];
const ZT = { X: 960, Y: 1100, K: 1.45 };                         // the whole tank (the cup in the middle)
const ZR = { X: 960, Y: 540 + 2.6 * 220, K: 2.6 };                 // close on the cup: its rim and the air
// 15: MATTER (the word, big, on a plain backdrop; a block, a glass of water and a ball drift round it)
function shotMatter(t) { const a = MK("matter") - .3;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + TF(330, 900 + 10 * Math.sin(t * 1.3), .9, blockE8(200), -6) + TF(1600, 900 + 10 * Math.sin(t * 1.1 + 1), 1.05, glassE8(t, 1)) + TF(1620, 360 + 8 * Math.sin(t * 1.5), .8, ballE8(t, false, 80))
    + (t >= a ? slamV2("MATTER", 500, 200, P.sun, clamp((t - a) / .2)) : "") + kwChip(t, a + .4, 960, 720); }
// 16: MATTER is anything that HAS MASS and OCCUPIES SPACE (two chips, each with a small picture)
function shotDef(t) { const m = MK("mass") - .2, oc = MK("occupies") - .2;
  const massPic = TF(560, 640, .7, balanceE8(t, 10 * eo(clamp((t - m - .2) / .6)), "", TF(0, 0, .9, blockE8(150)))), spPic = TF(1370, 690, 1, `<rect x="-130" y="-260" width="260" height="260" fill="none" stroke="${P.ink}" stroke-width="6" stroke-dasharray="18 14"/>` + TF(0, 0, 1.3, blockE8(200)) );
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + LAB(TF(960, 150, 1, tpill(0, 0, "MATTER is anything that", 60, "#fff", P.ink, { w: 700 })))
    + OP(clamp((t - m) / .3), massPic) + chip(t, m, 560, 880, "HAS MASS", 64) + OP(clamp((t - oc) / .3), spPic) + chip(t, oc, 1370, 880, "OCCUPIES SPACE", 64) + `<path d="M960 300 V960" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".3"/>`; }
// 18: two blocks try to share one spot: the second slides in and bumps the first aside (BONK!)
function shotBump(t) { const t2 = MK("twothings") - .3, hit = t2 + .7, u = clamp((t - t2) / .7), k = clamp((t - hit) / .6), xb = lerp(1900, 1080, ei(u)) - 240 * eio(k), xa = 840 - 240 * eio(k) + (t > hit ? 8 * wob(t, hit, .4) : 0);
  return plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + `<rect x="0" y="820" width="1920" height="260" fill="#B9CBDB" opacity=".6"/>`
    + `<rect x="700" y="560" width="280" height="260" fill="none" stroke="${P.ink}" stroke-width="6" stroke-dasharray="18 14"/>` + LAB(TF(840, 470, 1, tpill(0, 0, "one space", 40, "#fff", P.ink, { w: 700 })))
    + TF(xa, 820, 1, blockE8(240, {}), -6 * Math.sin(Math.PI * k)) + (t > t2 - .1 ? TF(xb, 820, 1, blockE8(240, { col: "#7FB8E8" })) : "")
    + sfxWord(t, hit, 1220, 300, "BONK!", { size: 104, d: .9, rot: -6, col: "#FFB347" }) + chip(t, MK("takes") - .2, 480, 140, "takes up space", 52) + chip(t, MK("once") - .4, 1300, 990, "not in the same space at once", 44, "#fff"); }
// 19: side by side: a WOODEN BLOCK and a glass of WATER: both MATTER
function shotBlockWater(t) { const w = MK("wooden") - .2, wa = MK("zwater") - .2;
  return plainBackdrop({ c0: "#FFF6E0", c1: "#F2D9A8" }) + divider + TF(480, 820, 1.35, blockE8(240)) + OP(clamp((t - wa + .3) / .3), TF(1440, 860, 1.7, glassE8(t, 1)))
    + chip(t, w, 480, 200, "WOODEN BLOCK", 58, "#fff") + chip(t, w + .5, 480, 960, "MATTER", 60) + chip(t, wa, 1440, 200, "WATER", 58, "#fff") + chip(t, wa + .3, 1440, 960, "MATTER", 60); }
// 21: the cup under water on a plain backdrop (lit)
function shotCup(t) { const a = MK("look") - .3, g = clamp((t - a) / .5) * (.5 + .5 * Math.sin(t * 4));
  return plainBackdrop({ c0: "#F2FAFF", c1: "#CFE6F5" }) + TF(ZT.X, ZT.Y, ZT.K * .82, tankE8(t, { cup: true, airLit: .35 * g, stand: false })) + chip(t, a + .2, 1640, 200, "look closely", 46, "#fff"); }
// 22: close on the cup: the water stops near the rim (a red trace along the inner water surface); something is already inside
function shotLevel(t) { const r = MK("rim") - .4, al = MK("already") - .2;
  const s = TF(ZR.X, ZR.Y, ZR.K, tankE8(t, { cup: true, stand: false, lvlTrace: clamp((t - r) / .6), k: ZR.K }));
  const E = window._E8, lp = zpt([CUP.R - 30, E.lvl], { X: ZR.X, Y: ZR.Y + 0, K: ZR.K });
  return plainBackdrop({ c0: "#F2FAFF", c1: "#CFE6F5" }) + s + LAB(partTag(t, r, 1560, 860, "the water stops", "near the rim", "#C4170F", lp[0] + 20, lp[1], { size: 46, lsize: 36 })) + chip(t, al, 1560, 200, "something is already inside", 44, "#fff"); }
// 23: AIR: a red trace round the air in the cup (it glows); the air occupies space, so the water can't get in
const ZA = { X: 1000, Y: 540 + 3.3 * 300, K: 3.3 };
function shotAir(t) { const a = MK("air") - .2, oc = MK("zocc") - .2;
  const s = TF(ZA.X, ZA.Y, ZA.K, tankE8(t, { cup: true, stand: false, airLit: clamp((t - a) / .4) * (.6 + .3 * Math.sin(t * 4)), airTrace: clamp((t - a) / 1.0), k: ZA.K }));
  const E = window._E8, ap = zpt([-CUP.R + 40, E.lvl - 90], ZA);
  return plainBackdrop({ c0: "#FFFBEA", c1: "#F2E4B8" }) + s + `<rect width="1920" height="1080" fill="#FFD866" opacity=".22"/>` + LAB(partTag(t, a, 330, 420, "AIR", "", "#C4170F", ap[0], ap[1], { size: 72 })) + kwChip(t, a + .4, 330, 260)
    + chip(t, oc, 1600, 330, "AIR OCCUPIES SPACE", 50) + chip(t, oc + .9, 1600, 990, "the water can't get in", 44, "#fff"); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio round the tank on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the tank; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the cup */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["cup"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the cup",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskCup();
      return zoomThrough(u, lx, ly, deskSrc(t), shotMatter(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["matter-word"], scene: "zoom", label: "INSERT: the word MATTER on a plain backdrop", render: (t) => shotMatter(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["matter-def"], scene: "zoom", label: "INSERT: MATTER: HAS MASS + OCCUPIES SPACE (two chips)", render: (t) => shotDef(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT does occupies space mean?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z104") + .05, "surprised"], [LB("z104") + .8, "sit"]] }) + say("z104", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["bump"], scene: "zoom", label: "INSERT: two blocks try to share one spot; one bumps the other aside (BONK!)", render: (t) => shotBump(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["block-water"], scene: "zoom", label: "INSERT: side by side: a WOODEN BLOCK and a glass of WATER, both MATTER", render: (t) => shotBlockWater(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: you can't even see it! (arms crossed)",
    render: (t) => zoomCU(t, "basil", 1150, 1310, 1150, { flip: true, look: -2, poses: [[0, "thinking"], [W1("z107")[1].a, "arms_crossed"]] }) + say("z107", 620, 240, t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["cup"], scene: "zoom", label: "INSERT: the cup under water on a plain backdrop (lit)", render: (t) => shotCup(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["level"], scene: "zoom", label: "INSERT: the water level inside the cup (red trace along it)", render: (t) => shotLevel(t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["air"], scene: "zoom", label: "INSERT: AIR (red trace round the air in the cup), AIR OCCUPIES SPACE", render: (t) => shotAir(t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: so the tissue stays dry!",
    render: (t) => zoomCU(t, "pip", 1300, 1430, 1170, { flip: true, look: -5, wx: 700, achieved: true, poses: [[0, "thinking"], [W1("z111")[3].a - .05, "pointing"], [LB("z111") + .1, "cheer"], [LB("z111") + 1.1, "sit"]] }) + say("z111", 640, 220, t) + HUD(t) },
  { t0: gapCut("z111", "z112"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but does air have mass too?",
    render: (t) => stageBG("vd3", [400, 720], 2.0, [960, 540], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFE3C8" opacity=".25"/>` + stageCast("momo", 700, 1430, 1250, t, { look: 2, poses: [[0, "thinking"]] }) + say("z112", 1360, 240, t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the trio standing in the tissue fold (set coordinates -> screen through the view, turned with the cup by ang)
function hamCast(t, o = {}) { const v = o.view, ang = o.ang || 0, a = ang * Math.PI / 180, h = o.h || 300, X = o.xs || { momo: 720, pip: 960, basil: 1200 };
  let s = ""; for (const who of o.cast || ["momo", "pip", "basil"]) { const x = X[who], p0 = [x, hamFeet(x, o.wet || 0)], q = rot8([p0[0] - 960, p0[1] - 540], a), [sx, sy] = apPt([960 + q[0], 540 + q[1]], v), z = v ? v[0] : 1;
    s += `<g transform="rotate(${n2(ang)} ${n2(sx)} ${n2(sy)})">${stageCast(who, sx, sy, h * z, t, { flip: who === "basil" || (who === "pip" && o.pipflip), look: who === "momo" ? 3 : who === "basil" ? -3 : 0, poses: (o.poses || {})[who] || [[0, "sit"]], jump: (o.jump || {})[who] })}</g>`; }
  return s; }
// 27: on the dry tissue inside the air pocket (the medium)
const onTissue = (t, o = {}) => airPocket(t, { view: o.view || [1.25, 960, 560], wet: o.wet || 0, rise: o.rise || 0, top: o.top }) + hamCast(t, { view: o.view || [1.25, 960, 560], h: 300, poses: o.poses, wet: o.wet || 0, jump: o.jump });
// 28: looking down: the trio small on the fold at the top, the water surface far below like a wobbly floor
function shotFloor(t) { const v = [.72, 960, 640], d = MK("down") - .2;
  return airPocket(t, { view: v, floor: 1150 }) + hamCast(t, { view: v, h: 300, poses: { pip: [[0, "surprised"]], momo: [[0, "thinking"]], basil: [[0, "thinking"]] } })
    + chip(t, d + .3, 960, 1000, "the water: a wobbly floor", 44, "#fff", "#1D5E93"); }
// 30: AIR fills the cup round the trio (it glows; a label)
function shotAirFill(t) { const v = [.8, 960, 600], a = MK("rtakes") - .3;
  return airPocket(t, { view: v, lit: clamp((t - a) / .4) * (.6 + .3 * Math.sin(t * 4)), floor: 1100 }) + hamCast(t, { view: v, h: 300, poses: { momo: [[0, "cheer"], [a + 1.3, "sit"]] } })
    + LAB(partTag(t, a, 960, 860, "AIR", "takes up this space", "#C4170F", 1240, 760, { size: 60, lsize: 38 })) + chip(t, MK("stays") - .2, 1560, 200, "the water stays out", 44, "#fff", "#1D5E93"); }
// 31: the cup tips: the whole cup turns, the water stays level and the air pocket slides (CREAK!)
const TILT = (t) => 13 * eio(clamp((t - MK("tilt") - .2) / 1.2));
function shotTilt(t) { const v = [1.08, 960, 520], ang = TILT(t);
  return airPocket(t, { view: v, ang, floor: 1100 }) + hamCast(t, { view: v, ang, h: 300, poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]], basil: [[0, "sit"], [MK("tilt") + .6, "surprised"]] } })
    + `<rect width="1920" height="1080" fill="#3A5FA0" opacity=".18"/>` + sfxWord(t, MK("tilt") + .3, 1500, 860, "CREAK!", { size: 92, d: .9, rot: 8, col: "#FFB347" }); }
// 32: down at the raised rim: a big bubble of air slips out under it (BLOOP!); Momo points at it
function shotBubble(t) { const v = [.85, 760, 700], a = LA("r107") - .3, u = clamp((t - a) / 1.8);
  return airPocket(t, { view: v, ang: 13, floor: 962, rimY: 1120, bub: u }) + hamCast(t, { view: v, ang: 13, h: 300, cast: ["momo", "pip"], poses: { momo: [[0, "surprised"], [W1("r107")[1].a, "pointing"]], pip: [[0, "surprised"]] } })
    + sfxWord(t, a + .5, 520, 300, "BLOOP!", { size: 96, d: .9, rot: -6, col: "#9FD8FF" }); }
// 33: the water rushes up into the cup to take the air's space (SPLOOSH!); the tissue starts to get wet
function shotRush(t) { const v = [.8, 960, 600], a = MK("leaves") - .2, u = clamp((t - a) / 1.6), wet = clamp((t - a - 1.0) / 1.0) * .6;
  return airPocket(t, { view: v, ang: 13 * (1 - eio(u)), floor: 1100, top: 720, rise: u, wet }) + hamCast(t, { view: v, ang: 13 * (1 - eio(u)), h: 300, wet, poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + sfxWord(t, a + .45, 1540, 300, "SPLOOSH!", { size: 92, d: .9, rot: 6, col: "#9FD8FF" }) + chip(t, MK("wtakes") - .2, 960, 120, "the water takes its space", 46, "#fff", "#1D5E93"); }
const SH_RIDE = () => [
  /* 26 WIDE (the ride opens on its wide): the trio at the desk; the air in the cup under the water glows */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the cup under water on the desk, the air in it glowing", render: (t) => deskSrc(t, { lit: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! into the air pocket */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["air-pocket"], scene: "ride", label: "MOVE 2/2: SHRINK! into the air in the cup",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = deskCup();
      return zoomThrough(u, lx, ly, deskSrc(t, { lit: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), onTissue(MK("shrinkmove") + .9)) + sfxWord(t, MK("shrinkmove") + .02, 420, 260, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on the dry tissue inside the air pocket (Pip: inside the bubble?)",
    render: (t) => onTissue(t, { poses: { pip: [[0, "surprised"], [W1("r102")[3].a, "thinking"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] } }) + say("r102", 1460, 200, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["floor"], scene: "ride", label: "WIDE: below the trio, the water surface like a wobbly floor", render: (t) => shotFloor(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo peer down at the water",
    render: (t) => { const v = [2.0, 960, 560]; return `<g filter="url(#stB4)">${airPocket(t, { view: [1.4, 960, 700], floor: 1000 })}</g>` + stageCast("momo", 620, 1180, 720, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 1220, 1170, 700, t, { flip: true, look: -3, poses: [[0, "pointing"], [LB("r104") + .1, "surprised"]] })
      + say("r104", 1450, 200, t) + HUD(t); } },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["air-fill"], scene: "ride", label: "WIDE: AIR fills the cup round the trio (lit, label)", render: (t) => shotAirFill(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["tilt"], scene: "ride", label: "WIDE: the cup tips; the air pocket slides sideways (CREAK!)", render: (t) => shotTilt(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "pip", "bubble"], scene: "ride", label: "MEDIUM: a big air bubble slips out under the rim (BLOOP!)", render: (t) => shotBubble(t) + say("r107", 1500, 200, t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["rush"], scene: "ride", label: "WIDE: the water rushes up into the cup (SPLOOSH!)", render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r108", "r109"), kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio hop off the wet tissue (Pip: Abandon tissue!)",
    render: (t) => { const j = W1("r109")[4].a; return onTissue(t, { wet: 1, rise: 1, top: 700, poses: { pip: [[0, "surprised"], [j - .05, "pointing"]], momo: [[0, "surprised"]], basil: [[0, "surprised"]] }, jump: { momo: [[j + .1, 30]], basil: [[j + .25, 30]], pip: [[LB("r109") + .05, 26]] } }) + say("r109", 1460, 200, t) + HUD(t); } },
  /* POP! back to full size at the desk (in the gap after Pip's line) */
  { t0: MK("pop") - .02, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: POP! back to full size at the Help Desk",
    render: (t) => { const p = MK("pop") + .05; return deskWide(t, { mp: [[0, "surprised"]], bp: [[0, "surprised"]], pp: [[0, "surprised"]] }) + sfxWord(t, p + .02, 960, 200, "POP!", { size: 110, d: .85 }) + HUD(t); } },
];
