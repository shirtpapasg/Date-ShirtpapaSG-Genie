// s2.js: P4 EP10 Explained: ZOOM IN! (Dr Binocs style: one thing big on a plain backdrop at a time, red-traced and labelled: MASS (the
// amount of matter in an object), GRAMS and KILOGRAMS (an apple, a 1 kg bag of rice: 1 kg = 1000 g), the ELECTRONIC BALANCE (the display),
// rule 1 (it must show zero; a ZERO ERROR: 5 g with nothing on it; the TARE / ZERO button sets it back to 0, BEEP!), rule 2 (the apple set
// down gently in the middle of the pan), rule 3 (wait until the number stops changing: 150 g, DING!)) and THE RIDE INTO THE BALL (The Magic
// School Bus: shrink into the pump; the piston comes down (PSHHH!); through the valve (WHOOSH!); inside the ball with the air already there;
// another push (PSHHH!), crowded; the skin firms up: MORE AIR, MORE MASS; out before the next push: POP!).
// Camera moves: the two of the episode (the ZOOM IN! dive onto the balance, the shrink into the pump).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the desk with the balance, the ball and the pump (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t, { lit: o.lit }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
// the screen point of the balance's display (the ZOOM IN! dive) and of the pump's barrel (the shrink)
const rigDisp = () => camPt(ZC, [RIG[0] + RIG[2] * -83, RIG[1] + RIG[2] * -70]);
const rigPump = () => camPt(ZC, [RIG[0] + RIG[2] * 430, RIG[1] + RIG[2] * -200]);

// 14: MASS: the balance with the ball (600 g) at the right; the key word pops at the left (s3.js KW), then what it means
function shotMass(t) { const m = MK("matter") - .2;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + TF(1330, 960, 1.45, ebalE10(t, { read: "600", on: ballE10(t, { r: 120, soft: .6 }), k: 1.45 }))
    + chip(t, m, 520, 760, "the amount of matter", 50, "#fff") + chip(t, MK("object") - .2, 520, 880, "in an object", 50, "#fff"); }
// 15: GRAMS (g) and KILOGRAMS (kg): an apple (150 g) and a 1 kg bag of rice (1000 g) on two balances; 1 kg = 1000 g
function shotUnits(t) { const g = MK("kwgram") - .1, kg = MK("kilo") - .2, th = MK("thousand") - .2;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + divider + TF(500, 860, 1.05, ebalE10(t, { read: "150", on: appleE10(1.3) })) + TF(1420, 860, 1.05, ebalE10(t, { read: "1000", on: riceBag(1.1) }))
    + chip(t, g, 500, 960, "GRAMS (g)", 58) + chip(t, kg, 1420, 960, "KILOGRAMS (kg)", 58) + chip(t, th, 960, 160, "1 kg = 1000 g", 70, "#fff"); }
// 16: the ELECTRONIC BALANCE (a red trace round the display: it shows the mass as a number)
function shotBalance(t) { const n = MK("number") - .3;
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + TF(1120, 1050, 1.45, ebalE10(t, { read: "600", on: ballE10(t, { r: 120, soft: .6 }), trace: { disp: clamp((t - n) / .8) }, k: 1.45 }))
    + LAB(partTag(t, n + .2, 420, 600, "DISPLAY", "the mass as a number", "#1F5FD0", 1120 + 1.45 * -238, 1050 + 1.45 * -90, { size: 54 })); }
// 17: rule 1: the empty pan, the display 0 g (a red trace round the 0)
function shotZero(t) { const z = MK("zero1") - .3;
  return plainBackdrop({ c0: "#F4F0FF", c1: "#CFC4F0" }) + TF(1040, 1080, 2.6, ebalE10(t, { read: "0", trace: { digits: clamp((t - z) / .7) }, k: 2.6 }))
    + chip(t, MK("rule1") - .2, 520, 200, "RULE 1", 64) + chip(t, z, 520, 330, "start at zero", 52, "#fff"); }
// 19: a ZERO ERROR: the empty pan reads 5 g; a finger presses TARE / ZERO (BEEP!): 0 g
function shotTare(t) { const p = MK("tare") + .35, pr = clamp((t - p) / .12) * (1 - clamp((t - p - .45) / .15)), rd = t < p + .06 ? "5" : "0", X = 980, Y = 1030, K = 2.1;
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + TF(X, Y, K, ebalE10(t, { read: rd, press: pr, trace: { digits: t < p ? clamp((t - MK("kwze") - 2.2) / .5) : 0 }, k: K }))
    + (t > MK("tare") - .5 ? TF(X + K * EB.btn[0], Y + K * (EB.btn[1] - EB.btn[2]) - 6, 1, fingerE10(1.3, { press: pr })) : "")
    + chip(t, MK("kwze") + 2.2, 520, 220, "5 g with nothing on it", 48, "#fff", "#9E1328")
    + LAB(partTag(t, MK("tare") - .2, 1620, 560, "TARE / ZERO", "the button", "#1F5FD0", X + K * (EB.btn[0] + 36), Y + K * EB.btn[1], { size: 50 }))
    + sfxWord(t, p, 380, 640, "BEEP!", { size: 92, d: .85, rot: 8, col: "#7CFFB0" }) + chip(t, MK("zero2") - .1, 1020, 1030, "back to 0 g", 46, "#fff"); }
// 20: rule 2: the apple set down gently in the middle of the pan (a red trace round the pan's middle)
function shotGently(t) { const g = MK("gently") - .3, u = eio(clamp((t - g) / 1.2)), md = MK("middle") - .2, X = 960, Y = 1010, K = 1.9;
  return plainBackdrop({ c0: "#F6FBEA", c1: "#D6E8B0" }) + TF(X, Y, K, ebalE10(t, { read: u < 1 ? "0" : "", flick: u >= 1, trace: { pan: clamp((t - md) / .7) }, k: K }))
    + TF(X, Y + K * (EB.pan + 4) - 360 * (1 - u), K, appleE10(1.15))
    + chip(t, MK("rule2") - .2, 420, 200, "RULE 2", 64) + chip(t, g + .2, 420, 330, "gently", 52, "#fff") + chip(t, md, 1480, 450, "in the middle", 52, "#fff"); }
// 21: rule 3: the digits flicker, then settle: 150 g (TICK-TICK... DING!)
function shotSettle(t) { const s_ = MK("stops") + .3, X = 1220, Y = 1080, K = 2.3;
  return plainBackdrop({ c0: "#3A3F7A", c1: "#171A3E" }) + TF(X, Y, K, ebalE10(t, { read: "150", flick: t < s_, on: appleE10(1.15), trace: { digits: clamp((t - s_ - .3) / .6) }, k: K }))
    + chip(t, MK("rule3") - .2, 420, 200, "RULE 3", 64) + chip(t, MK("stops") - .2, 420, 330, "wait until it stops", 50, "#fff") + chip(t, MK("readit") - .2, 420, 460, "then read it: 150 g", 50, "#fff")
    + sfxWord(t, LA("z109") + .3, 420, 700, "TICK-TICK...", { size: 70, d: 1.4, rot: -6, col: "#BFF3FF" }) + sfxWord(t, s_, 400, 800, "DING!", { size: 96, d: .9, rot: 6 }); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });
// Pip's three rules on his paw: three chips pop as he says them
const ruleChips = (t) => [["1  zero first", "pz"], ["2  middle of the pan", "pm"], ["3  then wait", "pw"]].map(([s, k], i) => chip(t, MK(k) - .15, 520, 420 + i * 130, s, 52, i === 0 ? P.sun : "#fff")).join("");

const SH_ZOOM = () => [
  /* 13 WIDE (the zoom opens on its wide): the trio round the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the balance; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the balance */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["balance"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the balance",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = rigDisp();
      return zoomThrough(u, lx, ly, deskSrc(t), shotMass(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["mass"], scene: "zoom", label: "INSERT: MASS (chip) beside the balance on a plain backdrop", render: (t) => shotMass(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .9), kind: "INS", subj: ["units"], scene: "zoom", label: "INSERT: GRAMS (g) · KILOGRAMS (kg) · 1 kg = 1000 g (an apple, a bag of rice)", render: (t) => shotUnits(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["balance"], scene: "zoom", label: "INSERT: ELECTRONIC BALANCE (red trace round the display)", render: (t) => shotBalance(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .9), kind: "INS", subj: ["zero"], scene: "zoom", label: "INSERT: rule 1: the empty pan, the display 0 g (red trace round the 0)", render: (t) => shotZero(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT if it doesn't show zero?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z106") + .05, "surprised"], [LB("z106") + .8, "sit"]] }) + say("z106", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["tare"], scene: "zoom", label: "INSERT: ZERO ERROR: the empty pan shows 5 g; a finger presses TARE / ZERO: 0 g (BEEP!)", render: (t) => shotTare(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["gently"], scene: "zoom", label: "INSERT: rule 2: the apple set down gently in the middle (red trace round the pan's middle)", render: (t) => shotGently(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["settle"], scene: "zoom", label: "INSERT: rule 3: the digits flicker, then settle: 150 g (TICK-TICK... DING!)", render: (t) => shotSettle(t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip counts the three rules",
    render: (t) => zoomCU(t, "pip", 1300, 1430, 1170, { flip: true, look: -5, wx: 700, achieved: true, poses: [[0, "thinking"], [MK("pz") - .1, "pointing"], [LB("z110") - .5, "cheer"], [LB("z110") + .7, "sit"]] }, ruleChips(t)) + say("z110", 640, 220, t, { maxW: 720 }) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the trio standing in a ride set (screen x of each; y their feet; h the body height)
function rideCast(t, xs, ys, h, poses = {}, o = {}) { let s = "";
  for (const who of o.cast || ["momo", "pip", "basil"]) s += stageCast(who, xs[who], ys[who], h, t, { flip: who === "basil", look: who === "momo" ? 3 : who === "basil" ? -3 : 0, poses: poses[who] || [[0, "sit"]], jump: (o.jump || {})[who], achieved: (o.ach || {})[who] });
  return s; }
const PX = { momo: 680, pip: 960, basil: 1240 }, PY = { momo: PFLOOR + 20, pip: PFLOOR + 26, basil: PFLOOR + 20 };
// the piston over the ride: down on "push" (PSHHH!)
const pistAt = (t) => lerp(150, 470, eio(clamp((t - MK("push") - .1) / 1.4)));
function shotPumpDown(t) { const p = MK("push");
  return pumpInside(t, { pist: pistAt(t), lit: 1 + .5 * clamp((t - p) / 1.4) }) + rideCast(t, { momo: 700, pip: 960, basil: 1220 }, PY, 300, { momo: [[0, "sit"], [p + .4, "surprised"]], pip: [[0, "sit"], [p + .5, "surprised"]], basil: [[0, "sit"], [p + .6, "surprised"]] })
    + sfxWord(t, p + .2, 1500, 700, "PSHHH!", { size: 92, d: 1.1, rot: 7, col: "#BFF3FF" }) + chip(t, p + .9, 960, 620, "the air is pushed down the pump", 44, "#fff"); }
// 26: Basil and Momo shoot through the valve's tube (WHOOSH!), facing the way they go (right), a speed blur behind them
function shotValve(t) { const t0 = gapCut("r103", "r104"), u = clamp((t - t0) / 3.0), dx = lerp(-120, 160, u);
  const blur = (x, y, h) => [1, 2, 3].map((i) => `<rect x="${n2(x - h * .35 - i * 90)}" y="${n2(y - h * (.3 + .12 * i))}" width="${n2(140 - 20 * i)}" height="16" rx="8" fill="#fff" opacity="${n2(.7 - .15 * i)}"/>`).join("");
  return valveTube(t) + blur(700 + dx, 830, 560) + blur(1250 + dx, 830, 560)
    + stageCast("momo", 700 + dx, 830, 520, t, { look: 3, poses: [[0, "surprised"]], rock: 2 }) + stageCast("basil", 1250 + dx, 830, 540, t, { flip: true, look: 3, achieved: true, poses: [[0, "surprised"], [W1("r104")[3].a, "cheer"], [W1("r104")[3].a + 1.2, "surprised"]] })
    + sfxWord(t, MK("valve") + .2, 1000, 215, "WHOOSH!", { size: 80, d: 1.0, rot: -7 }) + say("r104", 640, 360, t); }
// inside the ball: the trio on its bottom (y on the curve)
const BX = { momo: 700, pip: 960, basil: 1220 }, BY = { momo: bFloorAt(700) + 6, pip: bFloorAt(960) + 8, basil: bFloorAt(1220) + 6 };
function shotInBall(t) { return ballInside(t, { air: .45 }) + rideCast(t, BX, BY, 290, { momo: [[0, "surprised"], [LA("r105") + 1.6, "sit"]], pip: [[0, "thinking"]], basil: [[0, "sit"]] })
  + chip(t, MK("already") - .2, 960, 280, "the air already in the ball", 46, "#fff"); }
function shotPuff(t) { const a = MK("another") - .3;
  return ballInside(t, { air: .45 + .3 * clamp((t - a) / 1.6), puff: a }) + `<rect width="1920" height="1080" fill="#FFF6D8" opacity=".38"/>` + rideCast(t, { momo: 500, pip: 960, basil: 1420 }, { momo: 1250, pip: 1256, basil: 1250 }, 640, { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "worried"]] })
    + sfxWord(t, a + .1, 1400, 270, "PSHHH!", { size: 84, d: 1.0, rot: 6, col: "#BFF3FF" }) + say("r106", 560, 280, t); }
function shotFirm(t) { const f = MK("adds") - .3, m = MK("hasmass") - .3;
  return ballInside(t, { air: .8, firm: clamp((t - f) / 1.4) }) + `<rect width="1920" height="1080" fill="#7A1E06" opacity=".38"/>` + rideCast(t, BX, BY, 290, { momo: [[0, "surprised"]], pip: [[0, "thinking"], [m + .3, "pointing"]], basil: [[0, "thinking"]] })
    + chip(t, f + .2, 960, 260, "MORE AIR", 66) + chip(t, m, 960, 400, "MORE MASS", 66, "#fff", "#9E1328"); }
function shotBye(t) { const w = LA("r108") + .2;
  return `<g filter="url(#stB4)">${ballInside(t, { air: .85, firm: 1 })}</g><rect width="1920" height="1080" fill="#FFE7B0" opacity=".42"/>` + rideCast(t, { momo: 560, pip: 960, basil: 1360 }, { momo: 1240, pip: 1246, basil: 1240 }, 600, { momo: [[0, "sit"], ...waveOnce(w)], pip: [[0, "sit"], ...waveOnce(w + .3)], basil: [[0, "sit"], ...waveOnce(w + .15)] })
    + say("r108", 960, 230, t) + sfxWord(t, MK("pop") + .25, 1440, 560, "POP!", { size: 100, d: .85 }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the trio at the desk; the pump */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the pump on the desk (Heart: shrink down)", render: (t) => deskSrc(t, { mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! into the pump */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["pump"], scene: "ride", label: "MOVE 2/2: SHRINK! into the pump",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = rigPump();
      return zoomThrough(u, lx, ly, deskSrc(t, { mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), pumpInside(MK("shrinkmove") + .9) + rideCast(MK("shrinkmove") + .9, PX, PY, 380, {})) + sfxWord(t, MK("shrinkmove") + .02, 420, 260, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio inside the pump, the air glowing round them (Pip: hold on!)",
    render: (t) => CAM(pumpInside(t, { lit: 1 }), 1.6, 960, 760) + rideCast(t, { momo: 560, pip: 960, basil: 1360 }, { momo: 1200, pip: 1210, basil: 1200 }, 640, { pip: [[0, "surprised"], [W1("r102")[1].a, "worried"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] }) + say("r102", 960, 250, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["piston"], scene: "ride", label: "WIDE: the piston comes down (PSHHH!)", render: (t) => shotPumpDown(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Basil and Momo shoot through the valve (WHOOSH!)", render: (t) => shotValve(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["ball-inside"], scene: "ride", label: "WIDE: inside the ball, the trio in the glowing air", render: (t) => shotInBall(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: more air pours in round the trio (PSHHH!)", render: (t) => shotPuff(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["firm"], scene: "ride", label: "WIDE: the ball's skin firms up: MORE AIR, MORE MASS", render: (t) => shotFirm(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the air (POP! back to size)", render: (t) => shotBye(t) + HUD(t) },
];
