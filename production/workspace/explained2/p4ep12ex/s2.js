// s2.js: P4 EP12 Explained: ZOOM IN! (Dr Binocs style: the scientist's plan big on a plain backdrop, one step at a time, lit and labelled:
// the plan board (three empty boxes; "Scientists don't just guess"), 1 HYPOTHESIS (what you think will happen, based on what you already
// know), Basil's hypothesis, MARK SENTENCE CARD 1, 2 FAIR TEST · VARIABLE, CHANGED: THE SHAPE (the ball and the pancake, each outline
// red-traced), KEPT THE SAME (the same plasticine, the same balance), MARK SENTENCE CARD 2, 3 MEASURED: THE RESULT (the mass: the display
// red-traced), Momo's "But WHY?", the plain line from CHANGED to MEASURED, MARK SENTENCE CARD 3) and THE RIDE ON THE PLASTICINE (The Magic
// School Bus: shrink onto the ball; a rolling pin comes down (SQUASH!); the trio slide outwards as it spreads (WHEEE!); the whole pancake,
// nothing falls off, nothing is added; onto the balance pan (BEEP!), 50 g (POP! back to size); card 4 comes after the answer, s3.js).
// Camera moves: the two of the episode (the ZOOM IN! dive onto the ball, the shrink onto the ball). The Mark Sentence card shots are made
// in s3.js (msCard(i): the card flies in, the reader's "Say it with me!", then the card read).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the desk with the balance and the plasticine (a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t, { lit: o.lit }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
// the screen point of the ball on the desk (both moves dive there)
const deskBall = () => camPt(ZC, [DBALL[0], DBALL[1] - 30]);
const deskBal = () => camPt(ZC, [DBAL[0], DBAL[1] - 20]);   // the ZOOM IN! dive: onto the balance at the desk's left (the iris clear of every face)
// one box of the plan, big on its own (i 0..2), with its title and picture (the board's box drawn at k)
const planBox = (t, i, x, y, k) => TF(x, y, k, `<g transform="translate(${-PBX[i]} -50)">${planBoard(t, { only: i, show: [0, 1, 2].map((j) => j === i ? 1 : 0), lit: [0, 1, 2].map((j) => j === i ? .8 + .2 * Math.sin(t * 4) : 0) })}</g>`);

// 14: the plan board, three empty boxes ("Scientists don't just guess. They plan a test.")
function shotBoard(t) { const g = MK("guess") - .2, pl = MK("plan") - .2;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + TF(960, 610, .95, planBoard(t, {}))
    + chip(t, g, 520, 150, "✗ just a guess", 48, "#fff", "#9E1328") + chip(t, pl, 1180, 150, "✓ plan a test", 48, "#fff", "#1F8A4C"); }
// 15: STEP 1: HYPOTHESIS (box 1 big, lit; the key word pops at the left, s3.js KW)
function shotHyp(t) { const th = MK("think") - .2, kn = MK("know") - .2;
  return plainBackdrop({ c0: "#FFF1E6", c1: "#F6CBA8" }) + planBox(t, 0, 1330, 560, 1.15)
    + chip(t, th, 520, 700, "what you think will happen", 46, "#fff", "#C2410C") + chip(t, kn, 520, 830, "based on what you already know", 44, "#fff"); }
// 16: Basil's hypothesis: the ball and the pancake small beside him, "=" between them (his thought)
function shotBasilHyp(t) { const u = LA("z104") + .4;
  return stageBG("vd3", [1300, 760], 2.0, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".2"/>`
    + (t > u ? OP(clamp((t - u) / .3), `<g filter="url(#dropS)"><rect x="260" y="560" width="720" height="300" rx="40" fill="#FFFDF6" stroke="${P.basil}" stroke-width="8"/></g>` + TF(420, 790, .95, ballP(t, { r: 70 })) + T(600, 745, "=", 110, P.basil) + TF(800, 800, .6, pancakeP(t, { r: 70, id: "bh" })) + T(620, 640, "MY HYPOTHESIS", 40, "#0F766E", { ls: 3 })) : "")
    + stageCast("basil", 1300, 1330, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"]] }) + say("z104", 640, 250, t, { maxW: 820 }); }
// 17: STEP 2: FAIR TEST · VARIABLE (box 2 big, lit; both key words pop at the left)
function shotFair(t) { return plainBackdrop({ c0: "#EAF2FF", c1: "#B9CEF2" }) + planBox(t, 1, 1330, 560, 1.15) + chip(t, MK("kwvar") + 2.4, 520, 920, "change only ONE", 50, "#fff", "#1F5FD0"); }
// 18: CHANGED: THE SHAPE: the ball and the pancake side by side, each outline red-traced (a variable: a thing that can change)
function shotChanged(t) { const th = MK("thing") - .2, sh = MK("shape") - .2;
  return plainBackdrop({ c0: "#3A2F7A", c1: "#17123A" }) + divider.replace(P.ink, "#fff") + TF(520, 800, 1.6, ballP(t, { r: 92 }) + redTrace(`M${-92 * 1.03 - 12} ${-92 * .97} a${92 * 1.03 + 12} ${92 * .97 + 12} 0 1 0 ${2 * (92 * 1.03 + 12)} 0 a${92 * 1.03 + 12} ${92 * .97 + 12} 0 1 0 ${-2 * (92 * 1.03 + 12)} 0`, clamp((t - sh) / .7), 10, 1.6))
    + TF(1400, 760, 1.05, pancakeP(t, { r: 92, id: "ch", trace: clamp((t - sh - .4) / .7), k: 1.05 }))
    + chip(t, th, 960, 160, "VARIABLE: a thing that can change", 50, "#fff") + chip(t, sh, 960, 300, "CHANGED: THE SHAPE", 60) + chip(t, sh + .2, 520, 960, "ball", 46, "#fff") + chip(t, sh + .5, 1400, 960, "pancake", 46, "#fff"); }
// 19: KEPT THE SAME: the same plasticine, the same balance (chips; the plasticine and the balance)
function shotKept(t) { const k = MK("keep") - .2;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + TF(560, 840, 1.0, ballP(t, { r: 120 })) + TF(1330, 900, 1.05, ebalE10(t, { read: "0" }))
    + chip(t, k, 960, 170, "KEPT THE SAME", 66) + chip(t, MK("kplas") - .2, 560, 960, "the same plasticine", 46, "#fff", "#1F8A4C") + chip(t, MK("kbal") - .2, 1330, 990, "the same balance", 46, "#fff", "#1F8A4C"); }
// 20: STEP 3: MEASURED: THE RESULT (box 3 big, lit) beside the balance's display, red-traced (here, the mass)
function shotResult(t) { const m = MK("zmass") - .2, X = 1300, Y = 1000, K = 1.6;
  return plainBackdrop({ c0: "#2F6474", c1: "#123844" }) + TF(X, Y, K, ebalE10(t, { read: "?", on: pancakeP(t, { r: 92, id: "rs" }), trace: { disp: clamp((t - m) / .7) }, k: K }))
    + chip(t, MK("kwres") + 2.3, 520, 860, "MEASURED: THE MASS", 56) + chip(t, m, 1300, 330, "the result: the mass", 46, "#fff"); }
// 22: the plan whole again: CHANGED (the shape) on box 2, MEASURED (the mass) on box 3, a plain line from one to the other with a bright
// dot running along it from CHANGED to MEASURED (that one change caused the result); no arrowheads
function shotCause(t) { const c = MK("caused") - .3, u = clamp((t - c) / 1.0), K = .82, X = 900, Y = 560, x1 = X, x2 = X + K * 500, yc = Y + K * 300, yb = 1010;
  const d = `M${x1} ${yc + 40} C${x1} ${yb} ${x2} ${yb} ${x2} ${yc + 40}`;
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + TF(X, Y, K, planBoard(t, { show: [1, 1, 1], lit: [0, .7 * clamp((t - LA("z110")) / .3), .7 * u] }))
    + chip(t, LA("z110"), x1, yc, "CHANGED", 40, P.sun) + chip(t, LA("z110") + .2, x2, yc, "MEASURED", 40, P.sun)
    + (u > 0 ? redTrace(d, u, 10) + `<circle cx="${n2(lerp(x1, x2, eio(u)))}" cy="${n2(lerp(yc + 40, yb - 40, Math.sin(Math.PI * eio(u))) )}" r="16" fill="${P.sun}" stroke="${P.ink}" stroke-width="5" opacity="${n2(u < 1 ? 1 : 0)}"/>` : "")
    + chip(t, c + 1.0, 900, 130, "one change caused the result", 50, "#fff", "#9E1328"); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 13 WIDE (the zoom opens on its wide): the trio round the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the desk; Heart: ZOOM IN!", render: (t) => deskSrc(t, { lit: 1 }) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the ball, out onto the plan board */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["plan"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! (through the balance) onto the plan",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskBal();
      return zoomThrough(u, lx, ly, deskSrc(t, { lit: 1 }), shotBoard(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 360, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["plan-board"], scene: "zoom", label: "INSERT: the plan board, three empty boxes (just a guess? plan a test)", render: (t) => shotBoard(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["hypothesis"], scene: "zoom", label: "INSERT: STEP 1 HYPOTHESIS (box 1 lit): what you think will happen, based on what you already know", render: (t) => shotHyp(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil gives his hypothesis (pointing)", render: (t) => shotBasilHyp(t) + HUD(t) },
  ...msCard(0, "z104", "z105"),
  { t0: gapCut("m103", "z105"), kind: "INS", subj: ["fair-test"], scene: "zoom", label: "INSERT: STEP 2 FAIR TEST · VARIABLE (box 2 lit)", render: (t) => shotFair(t) + HUD(t) },
  { t0: gapCut("z105", "z106", .97), kind: "INS", subj: ["changed"], scene: "zoom", label: "INSERT: CHANGED: THE SHAPE (ball and pancake, a red trace round each outline)", render: (t) => shotChanged(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["kept"], scene: "zoom", label: "INSERT: KEPT THE SAME: the same plasticine, the same balance (chips)", render: (t) => shotKept(t) + HUD(t) },
  ...msCard(1, "z107", "z108"),
  { t0: gapCut("m104", "z108"), kind: "INS", subj: ["result"], scene: "zoom", label: "INSERT: STEP 3 MEASURED: THE RESULT, the mass (the display red-traced)", render: (t) => shotResult(t) + HUD(t) },
  { t0: gapCut("z108", "z109", .9), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY change only one thing?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z109") + .05, "surprised"], [LB("z109") + .8, "sit"]] }) + say("z109", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["cause"], scene: "zoom", label: "INSERT: one plain line from CHANGED to MEASURED (one change caused the result)", render: (t) => shotCause(t) + HUD(t) },
  ...msCard(2, "z110", "r101"),
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the squash through the ride: the ball until "Hold on!", the pin presses it to about half (r103's end), the trio slide as it spreads
// (r104), flat by r105
const RIDE_F = () => [[0, 0], [MK("hold") + .35, 0], [LB("r103") + .5, .5], [LB("r104") + .1, .85], [LA("r105") + .5, 1]];
const rideF = (t) => { const K = RIDE_F(); if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i - 1][1], K[i][1], eio((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return 1; };
// the rolling pin (end-on, radius PR): hovering high, then down onto the middle of the blob as it squashes, then up and away (before r105)
const PR = 120;
const pinY = (t) => { const f = rideF(t), top = rideTopY(f, RCX), h0 = MK("hold") + .35, up = LB("r104") + .3;
  if (t < h0) return lerp(-260, top - PR - 60, eio(clamp((t - LA("r102")) / 1.6))) + 8 * Math.sin(t * 3);
  if (t < up) return Math.min(top - PR, lerp(top - PR - 60, top - PR, clamp((t - h0) / .2)));
  return lerp(top - PR, -400, eio(clamp((t - up) / 1.0))); };
const pinRot = (t) => 40 * Math.sin(t * 1.3) + (t > MK("hold") ? (t - MK("hold")) * 160 : 0);
// the riders: where each stands on the blob (a fraction of the half-width: the plasticine carries them outwards as it spreads)
const RU = { momo: -.74, basil: -.5, pip: .62 };
const rideAt = (who, f) => { const x = RCX + RU[who] * rideW(f); return [x, rideTopY(f, x) + 8]; };
function rideScene(t, c, h, poses = {}, o = {}) { const f = o.f === undefined ? rideF(t) : o.f;
  let w = rideBlob(t, f, { streak: o.streak || 0 }); if (o.pin) w += TF(RCX - 40, pinY(t), 1, pinPersp(PR, { rot: pinRot(t) }));
  let s = rideWorld12(t, o.bg || {}) + CAM(w, c[0], c[1], c[2]);
  for (const who of o.cast || ["momo", "basil", "pip"]) { const [x, y] = camPt(c, rideAt(who, f)), dx = (o.slide || {})[who] || 0;
    s += stageCast(who, x + dx, y, h, t, { flip: who === "basil" || RU[who] > 0, look: who === "pip" ? -3 : 3, poses: poses[who] || [[0, "sit"]], achieved: (o.ach || {})[who] }); }
  return s; }
// 24 MED: the trio on top of the ball; a rolling pin hovering above (Pip: a rolling pin?)
const C24 = () => camOn([960, 330], 1.7, 960, 600);
function shotOnBall(t) { return rideScene(t, C24(), 260, { pip: [[0, "surprised"], [W1("r102")[1].a, "worried"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] }, { pin: 1, f: 0, bg: { wp: [1300, 330], z: 2.6 } }); }
// 25 WIDE: the rolling pin comes down on the middle and squashes it (SQUASH!)
function shotSquash(t) { const c = [1, 960, 540], h0 = MK("hold") + .35;
  return rideScene(t, c, 150, { momo: [[0, "surprised"]], pip: [[0, "worried"]], basil: [[0, "surprised"]] }, { pin: 1 })
    + sfxWord(t, h0 + .05, 960, 700, "SQUASH!", { size: 70, d: 1.2, rot: 8 }); }
// 26 TWO: Momo and Basil slide outwards on the spreading plasticine (WHEEE!), streaks running outwards under them
const C26 = () => camOn([680, 700], 1.9, 900, 640);
function shotSlide(t) { const c = C26(), sl = (t - LA("r104"));
  return rideScene(t, c, 330, { momo: [[0, "surprised"], [LB("r104") + .1, "cheer"]], basil: [[0, "surprised"]] }, { cast: ["momo", "basil"], streak: 1, ach: { momo: true }, bg: { wp: [1560, 600], z: 3.2 } })
    + say("r104", 1300, 200, t, { maxW: 700 }) + sfxWord(t, LA("r104") + .3, 1500, 640, "WHEEE!", { size: 92, d: 1.4, rot: -8 }); }
// 27 WIDE: the whole pancake below the trio, every edge in view (nothing falls off, nothing is added)
const C27 = () => camOn([960, 760], 1.05, 960, 640);
function shotWhole(t) { const c = C27(), fa = MK("falls") - .2, ad = MK("added") - .2, W = rideW(1);
  return rideScene(t, c, 150, { momo: [[0, "sit"]], pip: [[0, "thinking"]], basil: [[0, "surprised"]] }, { pin: 1 })
    + redTrace(`M${n2(camPt(c, [RCX - W - 14, RDK])[0])} ${n2(camPt(c, [0, RDK - rideH(1) / 2])[1])} A${n2(c[0] * (W + 14))} ${n2(c[0] * (rideH(1) / 2 + 14))} 0 1 0 ${n2(camPt(c, [RCX + W + 14, RDK])[0])} ${n2(camPt(c, [0, RDK - rideH(1) / 2])[1])} A${n2(c[0] * (W + 14))} ${n2(c[0] * (rideH(1) / 2 + 14))} 0 1 0 ${n2(camPt(c, [RCX - W - 14, RDK])[0])} ${n2(camPt(c, [0, RDK - rideH(1) / 2])[1])}`, clamp((t - fa) / 1.2), 9)
    + chip(t, fa, 560, 330, "✓ nothing falls off", 50, "#fff", "#1F8A4C") + chip(t, ad, 1360, 330, "✓ nothing is added", 50, "#fff", "#1F8A4C"); }
// 28 CU: Basil on the plasticine: every bit is still here!
function shotBasilBit(t) { const c = camOn([700, 800], 3.2, 960, 1000);
  return rideWorld12(t) + CAM(rideBlob(t, 1), c[0], c[1], c[2]) + stageCast("basil", 1180, 1180, 1050, t, { flip: true, look: -2, poses: [[0, "surprised"], [LB("r106") + .1, "pointing"]] }) + say("r106", 560, 300, t, { maxW: 600 }); }
// 29 WIDE / 30 MED: the pancake on the balance pan: the steel pan wide under it, the balance's front below the pan's edge with its display
// (seen from the pan's edge): it lands (BEEP!) and reads 50 g
const PANY = 860;
function panWorld(t, o = {}) { const land = o.land, drop = land === undefined ? 0 : -500 * (1 - eo(clamp((t - land + .6) / .6))) * (t < land ? 1 : 0), shk = land !== undefined ? 8 * pulse(t, land, .02, .25) * Math.sin(t * 60) : 0;
  let w = `<ellipse cx="960" cy="${PANY + 40}" rx="1500" ry="230" fill="#8E99A6" stroke="${P.ink}" stroke-width="10"/><ellipse cx="960" cy="${PANY}" rx="1500" ry="230" fill="url(#e10Steel)" stroke="${P.ink}" stroke-width="10"/><ellipse cx="960" cy="${PANY}" rx="1200" ry="170" fill="none" stroke="#fff" stroke-width="10" opacity=".5"/>`;
  w += `<g transform="translate(0 ${n2(drop + shk - (RDK - PANY) )})">${rideBlob(t, 1)}</g>`;
  return { w, dy: drop + shk - (RDK - PANY) }; }
const panDisplay = (t, rd, x, y, k) => TF(x, y, k, `<rect x="-330" y="-120" width="660" height="240" rx="26" fill="#F1F4F7" stroke="${P.ink}" stroke-width="10"/><rect x="-290" y="-90" width="580" height="180" rx="18" fill="url(#e10Lcd)" stroke="${P.ink}" stroke-width="8"/>`
  + (rd ? `<text x="150" y="52" font-family="Atkinson Hyperlegible" font-weight="700" font-size="150" fill="#7CFFB0" text-anchor="end" letter-spacing="6">${esc(rd)}</text><text x="250" y="52" font-family="Atkinson Hyperlegible" font-weight="700" font-size="110" fill="#7CFFB0" text-anchor="end">g</text>` : ""));
function shotLand(t) { const c = [1, 960, 540], land = LA("r107") + 1.1, pw = panWorld(t, { land }), f = 1;
  let s = stageBG("vd3", [980, 720], 4.0, [960, 300], { blur: 8 }) + CAM(pw.w, c[0], c[1], c[2]);
  for (const who of ["momo", "basil", "pip"]) { const [x, y] = rideAt(who, f); s += stageCast(who, x, y + pw.dy, 150, t, { flip: who === "basil" || RU[who] > 0, look: who === "pip" ? -3 : 3, poses: [[0, "sit"], [land, "surprised"]] }); }
  return s + panDisplay(t, t >= land + .15 ? "50" : "", 330, 1000, .8) + sfxWord(t, land + .1, 1560, 300, "BEEP!", { size: 92, d: 1.0, rot: 8 })
    + (t >= land + .15 ? redTrace(`M60 890 H600 V1110 H60Z`, clamp((t - land - .2) / .6), 9) : ""); }
function shotRead50(t) { const c = camOn([600, 760], 1.8, 1100, 680), pw = panWorld(t, {}), p = MK("pop") + .1;
  let s = stageBG("vd3", [900, 700], 5.0, [960, 300], { blur: 8 }) + CAM(pw.w, c[0], c[1], c[2]);
  for (const [who, wx] of [["momo", 520], ["pip", 700], ["basil", 880]]) { const [x, y] = camPt(c, [wx, rideTopY(1, wx) + 8 + pw.dy]); s += stageCast(who, x, y, 270, t, { flip: who === "basil", look: who === "basil" ? -3 : 3, achieved: true, poses: who === "pip" ? [[0, "pointing"], [LB("r108") + .1, "cheer"], [LB("r108") + 1.4, "sit"]] : [[0, "surprised"], [LA("r108") + .8, "cheer"], [LA("r108") + 2.2, "sit"]] }); }
  return s + panDisplay(t, "50", 400, 930, .95) + say("r108", 1240, 220, t, { maxW: 640 }) + sfxWord(t, p, 400, 360, "POP!", { size: 100, d: .9 }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the trio at the desk; the ball on the board (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the ball on the desk (Heart: shrink!)", away: 1, render: (t) => deskSrc(t, { lit: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the ball */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["ball"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the ball",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = deskBall(), t1 = MK("shrinkmove") + .9;
      return zoomThrough(u, lx, ly, deskSrc(t, { mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), shotOnBall(t1)) + sfxWord(t, MK("shrinkmove") + .02, 420, 300, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on top of the ball, a rolling pin above (Pip: a rolling pin?)", away: 1, render: (t) => shotOnBall(t) + say("r102", 1400, 200, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["squash"], scene: "ride", label: "WIDE: the rolling pin comes down (SQUASH!)", away: 1, render: (t) => shotSquash(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Momo and Basil slide outwards on the spreading plasticine (WHEEE!)", away: 1, render: (t) => shotSlide(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["pancake-whole"], scene: "ride", label: "WIDE: the whole pancake below the trio, every edge in view", away: 1, render: (t) => shotWhole(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "CU", subj: ["basil"], scene: "ride", label: "CLOSE-UP: Basil: every bit is still here!", away: 1, render: (t) => shotBasilBit(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["pan-land"], scene: "ride", label: "WIDE: the pancake lands on the balance pan (BEEP!), the display 50 g", away: 1, render: (t) => shotLand(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: the trio read the display: 50 g (POP! back to size)", away: 1, render: (t) => shotRead50(t) + HUD(t) },
];
