// s2.js: P4 EP11 Explained: ZOOM IN! (Dr Binocs style: one thing big on a plain backdrop at a time, red-traced and labelled: VOLUME (the
// amount of space an object occupies: the rock, its outline traced), the MEASURING CYLINDER (a trace up its side; millilitres, mℓ),
// 1 mℓ = 1 cm³ (a 1 cm cube of wood and the same cube of water), the scale's steps (the marks from 50 to 60 traced one by one: 2 mℓ a
// step, TICK-TICK!), the CURVED SURFACE (read its bottom: traced on the 50 mark), EYE LEVEL (a dotted line from an eye to the bottom of the
// curve), the eye above and below (WOBBLE!)) and THE RIDE ON THE ROCK (The Magic School Bus: shrink onto the rock; down into the water
// (SPLOOSH!); the water moves aside and streams up the gaps; it has nowhere to go but up (GLUG!); fully under, the level stops at 80 (DING!);
// the rock displaces 30 mℓ (POP! back to size)).
// Camera moves: the two of the episode (the ZOOM IN! dive onto the rock, the shrink onto the rock).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the desk with the cylinder and the rock on its stand (a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t, { lit: o.lit }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
// the screen point of the rock on its string over the cylinder (both moves dive there)
const rigRock = () => camPt(ZC, [RIG[0], RIG[1] + RIG[2] * -700]);
const eyeLine = (x1, y1, x2, y2, u = 1, col = P.ink) => u <= 0 ? "" : `<path d="M${n2(x1)} ${n2(y1)} L${n2(lerp(x1, x2, u))} ${n2(lerp(y1, y2, u))}" stroke="${col}" stroke-width="7" stroke-dasharray="4 16" stroke-linecap="round"/>`;

// 15: VOLUME: the rock big on its own, its outline red-traced (the space it occupies); the key word pops at the left (s3.js KW)
function shotVolume(t) { const sp = MK("vspace") - .2, X = 1330, Y = 600, K = 3.4;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + `<path d="M${X} 0 V${Y - K * RK.ry + 20}" stroke="#4A3F2E" stroke-width="6"/>` + TF(X, Y, K, rockE11(1, { seed: 3 }) + redTrace(rockShape(3).d, clamp((t - sp) / 1.0), 10, K))
    + chip(t, sp, 520, 760, "the amount of space", 50, "#fff") + chip(t, MK("occupies") - .2, 520, 880, "an object occupies", 50, "#fff"); }
// 16: the MEASURING CYLINDER (a red trace up its side), the scale in millilitres (mℓ)
function shotCylinder(t) { const X = 1220, Y = 1020, K = 1.5, s0 = MK("kwmc") + .2;
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + TF(X, Y, K, cylE11(t, { v: 50, trace: { side: clamp((t - s0) / 1.0) }, k: K }))
    + chip(t, MK("liquid") - .2, 560, 720, "the volume of a liquid", 50, "#fff", "#1D5E93")
    + LAB(partTag(t, MK("kwml") + .1, 1640, 560, "mℓ", "millilitres", "#C2410C", X + K * (CYL.w - 30), Y + K * (cylY(100) - 24), { size: 64 })); }
// 17: 1 mℓ = 1 cm³: a 1 cm cube of wood (drawn big, its edges marked 1 cm) and the same cube of water
function shotCube(t) { const c = MK("onemil") - .3;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + divider + TF(300, 880, 1.55, cubeE11(1, { dims: 1 })) + TF(1160, 880, 1.55, cubeE11(1, { water: 1 }))
    + chip(t, c, 1360, 1000, "1 mℓ of water", 50, "#fff", "#1D5E93") + chip(t, MK("kwcc") + 2.2, 860, 1000, "1 cm³", 56) + chip(t, MK("kwcc") + 2.4, 960, 170, "1 mℓ = 1 cm³", 70, "#fff"); }
// 18: the scale between 40 and 70, big: the marks from 50 to 60 traced one by one (TICK-TICK!): each small step is 2 mℓ
function shotMarks(t) { const c = MK("step") - .2, X = 900, K = 3.6, Y = 560 + K * -cylY(55);
  return plainBackdrop({ c0: "#F4F0FF", c1: "#CFC4F0" }) + TF(X, Y, K, cylE11(t, { v: 46, trace: { marks: clamp((t - MK("count") + .1) / 1.8) }, k: K }))
    + chip(t, c, 1560, 470, "each small step:", 50, "#fff") + chip(t, c + .2, 1560, 590, "2 mℓ", 70)
    + sfxWord(t, MK("count") + .1, 1480, 860, "TICK-TICK!", { size: 64, d: 1.6, rot: -6, col: "#BFF3FF" }); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });
// 19: Pip peers at the water's edge: the cylinder big beside him, its curved surface at his eye
const pipPeer = (t) => TF(560, 560 + 3.0 * 284, 3.0, cylE11(t, { v: 50, lvlLit: .35 + .25 * Math.sin(t * 4) }));
// 20: the CURVED SURFACE: the water climbs the glass; the bottom of the curve on the 50 mark (a red trace)
function shotCurve(t) { const X = 960, K = 5.0, Y = 620 + K * 284, b = MK("bottom") - .1;
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + TF(X, Y, K, cylE11(t, { v: 50, trace: { men: clamp((t - b) / .6) }, k: K }))
    + LAB(partTag(t, MK("curved") - .2, 470, 300, "CURVED SURFACE", "the water climbs the glass", "#1D5E93", X - K * (CYL.w - 8), Y + K * (cylY(50) - MEN + 4), { size: 54 }))
    + chip(t, b + .3, 1480, 860, "read the BOTTOM of the curve", 46, "#fff", "#9E1328"); }
// 21: EYE LEVEL: an eye level with the water, a dotted line from it to the bottom of the curve
function shotEyeLevel(t) { const X = 1150, K = 3.2, Y = 600 + K * 284, e = MK("eye") - .2, ex = 300, ey = 600;
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + TF(X, Y, K, cylE11(t, { v: 50, trace: { men: 1 }, k: K }))
    + eyeLine(ex + 80, ey, X, ey, clamp((t - e - .3) / .6)) + TF(ex, ey, 1.4 * spring(t, e, .4), eyeE11(t, 1))
    + chip(t, MK("withwater") - .2, 640, 960, "level with the water", 46, "#fff"); }
// 23: the eye moves above, then below the level (WOBBLE!): from there the reading looks wrong
function shotWobble(t) { const X = 1150, K = 3.2, Y = 600 + K * 284, ab = MK("above") - .2, bl = MK("below") - .2, ex = 300, ey0 = 600;
  const ey = t < ab ? ey0 : t < bl ? lerp(ey0, 300, eio(clamp((t - ab) / .5))) : lerp(300, 880, eio(clamp((t - bl) / .7)));
  return plainBackdrop({ c0: "#FFF0F0", c1: "#F2C4C4" }) + TF(X, Y, K, cylE11(t, { v: 50, k: K })) + eyeLine(ex + 80, ey, X, ey0, 1, ey === ey0 ? P.ink : "#9E1328") + TF(ex, ey, 1.4, eyeE11(t, 1))
    + chip(t, ab + .4, 520, 160, "✗ from above", 50, "#fff", "#9E1328") + chip(t, bl + .6, 520, 1010, "✗ from below", 50, "#fff", "#9E1328")
    + sfxWord(t, ab + .1, 1540, 640, "WOBBLE!", { size: 72, d: 1.2, rot: 8 }) + chip(t, MK("soon") - .2, 1580, 960, "compare soon!", 46); }

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio round the cylinder; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the cylinder; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the rock */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["rock"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the rock",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = rigRock();
      return zoomThrough(u, lx, ly, deskSrc(t), shotVolume(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 360, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["volume"], scene: "zoom", label: "INSERT: VOLUME (chip) beside the rock on a plain backdrop (its outline traced)", render: (t) => shotVolume(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .9), kind: "INS", subj: ["cylinder"], scene: "zoom", label: "INSERT: MEASURING CYLINDER (red trace up its side), mℓ", render: (t) => shotCylinder(t) + HUD(t) },
  { t0: gapCut("z103", "z104", .9), kind: "INS", subj: ["cube"], scene: "zoom", label: "INSERT: 1 mℓ = 1 cm³ (a 1 cm cube of wood, the same cube of water)", render: (t) => shotCube(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .9), kind: "INS", subj: ["marks"], scene: "zoom", label: "INSERT: the scale marks between 50 and 60, red-traced one by one (TICK-TICK!)", render: (t) => shotMarks(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip peers at the water's edge (curved!)",
    render: (t) => zoomCU(t, "pip", 1340, 1430, 1170, { flip: true, look: -5, wx: 700, poses: [[0, "thinking"], [MK("curved0") - .1, "surprised"], [LB("z106") + .6, "thinking"]] }, pipPeer(t)) + say("z106", 1300, 230, t, { maxW: 720 }) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["curve"], scene: "zoom", label: "INSERT: CURVED SURFACE: the bottom of the curve on the 50 mark (red trace)", render: (t) => shotCurve(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["eye-level"], scene: "zoom", label: "INSERT: EYE LEVEL (a dotted line from an eye to the bottom of the curve)", render: (t) => shotEyeLevel(t) + HUD(t) },
  { t0: gapCut("z108", "z109", .9), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY at eye level?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z109") + .05, "surprised"], [LB("z109") + .8, "sit"]] }) + say("z109", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["wobble"], scene: "zoom", label: "INSERT: the eye moves above, then below, the level (WOBBLE!)", render: (t) => shotWobble(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the rock's centre (ride world y) through the ride: it waits above the water, sinks in on "Down" (SPLOOSH!), slows as the water rises round
// it, goes fully under by "fully" and on a little deeper (the level stays at 80 once the rock is all under)
const RIDE_CY = () => [[0, 440], [MK("down") - .1, 440], [MK("down") + 1.4, 600], [LB("r104") + .1, 650], [LB("r105") + .1, 700], [LB("r106") + .1, 840], [MK("fully") + .6, 900]];
const rideCy = (t) => { const K = RIDE_CY(); if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], eio((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K[K.length - 1][1]; };
const rideSplash = () => { for (let t = MK("down") - .1; t < MK("down") + 2; t += .02) if (rideCy(t) + RR.ry >= rideY(50)) return t; return MK("down") + .3; };
// the trio standing on the rock's top (world x of each; the cast drawn in screen coordinates at the shot's own size h)
const RX = { momo: 850, pip: 960, basil: 1070 };
function rideCast(t, c, h, poses = {}, o = {}) { let s = ""; const cy = rideCy(t), xs = o.xs || RX;
  for (const who of o.cast || ["momo", "pip", "basil"]) { const [x, y] = camPt(c, [xs[who], rideTop(cy, xs[who])]);
    s += stageCast(who, x, y, h, t, { flip: who === "basil", look: who === "momo" ? 3 : who === "basil" ? -3 : 0, poses: poses[who] || [[0, "sit"]], achieved: (o.ach || {})[who] }); }
  return s; }
const rideSet = (t, c, o = {}) => CAM(rideWorld(t, { v: rideLevel(rideCy(t)), rock: rideCy(t), flow: o.flow }), c[0], c[1], c[2]);
// 25 MED: the trio on top of the rock, the glass and the scale beside them (Pip: waterproof?)
const C25 = () => camOn([1000, 200], 2.2, 820, 860);
function shotOnRock(t) { const c = C25(); return rideSet(t, c) + rideCast(t, c, 330, { pip: [[0, "surprised"], [W1("r102")[1].a, "worried"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] }); }
// 26 WIDE: the rock sinks into the water (SPLOOSH!)
function shotSink(t) { const c = [1, 960, 540], sp = rideSplash();
  return rideSet(t, c) + rideCast(t, c, 130, { momo: [[0, "sit"], [sp, "surprised"]], pip: [[0, "worried"]], basil: [[0, "sit"], [sp + .1, "surprised"]] })
    + splash(t, sp, 700, rideY(50) - 10, 1.4) + splash(t, sp + .05, 1220, rideY(50) - 10, 1.4) + sfxWord(t, sp, 400, 520, "SPLOOSH!", { size: 80, d: 1.1, rot: -8, col: "#BFF3FF" }); }
// 27 TWO: Basil and Momo on the rock, the water swirling aside below them
const C27 = () => camOn([960, 330], 1.6, 960, 560);
function shotSwirl(t) { const c = C27(), cy = rideCy(t);
  const sw = [...Array(6)].map((_, i) => { const a = t * 1.6 + i * 1.05, [x, y] = camPt(c, [960 + Math.cos(a) * (RR.rx + 40), Math.min(1080, rideY(rideLevel(cy)) + 60 + 30 * Math.sin(a * 1.3))]); return `<path d="M${n2(x - 60)} ${n2(y)} q60 -34 120 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".8"/>`; }).join("");
  return rideSet(t, c) + sw + rideCast(t, c, 430, { momo: [[0, "surprised"]], basil: [[0, "surprised"], [W1("r104")[2].a, "pointing"]] }, { cast: ["momo", "basil"], xs: { momo: 870, basil: 1050 } }) + say("r104", 960, 160, t); }
// 28 WIDE: the water flows round the rock and up the gaps (arrows up the sides)
function shotFlow(t) { const c = [1, 960, 540], p = MK("pushes") - .2;
  return rideSet(t, c, { flow: clamp((t - p) / .5) }) + rideCast(t, c, 130, { momo: [[0, "surprised"]], pip: [[0, "thinking"]], basil: [[0, "surprised"]] }) + chip(t, p + .3, 260, 820, "pushed aside", 46, "#fff", "#1D5E93") + chip(t, MK("occ2") - .2, 260, 700, "the rock occupies space", 40, "#fff"); }
// 29 MED: the water level climbs past the trio (GLUG!)
const C29 = () => camOn([1000, 520], 2.0, 820, 760);
function shotRise(t) { const c = C29(), u = MK("up") - .3;
  return rideSet(t, c) + rideCast(t, c, 320, { momo: [[0, "pointing"], [LB("r106") + .4, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] }, { xs: { momo: 815, pip: 965, basil: 1110 } }) + say("r106", 820, 150, t, { maxW: 760 })
    + sfxWord(t, u, 1280, 520, "GLUG!", { size: 96, d: 1.0, rot: 8, col: "#BFF3FF" }); }
// 30 WIDE: the rock fully under; the level stops at 80 (DING!)
function shotStop(t) { const c = [1, 960, 540], d = MK("newlvl") - .1;
  return rideSet(t, c) + rideCast(t, c, 130, { momo: [[0, "surprised"]], pip: [[0, "thinking"], [d, "pointing"]], basil: [[0, "sit"]] })
    + chip(t, MK("fully") - .2, 260, 640, "fully under", 48, "#fff") + (t > d ? `<path d="M${RW.l} ${rideY(80)} H${RW.r}" stroke="${P.sun}" stroke-width="12" opacity="${n2(.5 + .3 * Math.sin(t * 6))}"/>` : "")
    + chip(t, d, 260, 460, "80 mℓ", 64) + sfxWord(t, d + .2, 330, 300, "DING!", { size: 84, d: .9, rot: -6 }); }
// 31 INSERT: back outside: the rock in the cylinder at 80; DISPLACES 30 mℓ (a bracket from 50 to 80), POP! back to size
function shotDisplaced(t) { const X = 1100, Y = 1030, K = 1.55, d = MK("displaces") - .2, y50 = Y + K * cylY(50), y80 = Y + K * cylY(80), bx = X + K * (CYL.w + 40);
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + TF(X, Y, K, cylE11(t, { v: 80, rock: { y: -250 }, strTop: -1000, k: K }))
    + (t > d ? `<path d="M${bx} ${n2(y50)} h24 V${n2(y80)} h-24" stroke="${TRACE_RED}" stroke-width="9" fill="none" stroke-linejoin="round"/>` : "")
    + LAB(partTag(t, d + .3, 1560, 640, "30 mℓ", "of water pushed up", "#9E1328", bx + 24, (y50 + y80) / 2, { size: 64 }))
    + chip(t, LA("r108"), 520, 330, "the rise: from 50 mℓ to 80 mℓ", 44, "#fff") + sfxWord(t, MK("pop") + .2, 560, 860, "POP!", { size: 110, d: .9 }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the trio at the desk; the rock on its string over the cylinder */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the rock on its string over the cylinder (Heart: shrink!)", away: 1, render: (t) => deskSrc(t, { mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the rock */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["rock"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the rock",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = rigRock(), t1 = MK("shrinkmove") + .9;
      return zoomThrough(u, lx, ly, deskSrc(t, { mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), shotOnRock(t1)) + sfxWord(t, MK("shrinkmove") + .02, 420, 300, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on top of the rock (Pip: waterproof?)", away: 1, render: (t) => shotOnRock(t) + say("r102", 700, 230, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["sink"], scene: "ride", label: "WIDE: the rock sinks into the water (SPLOOSH!)", away: 1, render: (t) => shotSink(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Basil and Momo watch the water swirl aside", away: 1, render: (t) => shotSwirl(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["flow"], scene: "ride", label: "WIDE: the water flows round the rock, up the sides (arrows up)", away: 1, render: (t) => shotFlow(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the water level climbs past the trio (GLUG!)", away: 1, render: (t) => shotRise(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["level-80"], scene: "ride", label: "WIDE: the rock fully under; the level stops at 80 (DING!)", away: 1, render: (t) => shotStop(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "INS", subj: ["displaced"], scene: "ride", label: "INSERT: DISPLACES 30 mℓ (label), POP! back to size", render: (t) => shotDisplaced(t) + HUD(t) },
];
