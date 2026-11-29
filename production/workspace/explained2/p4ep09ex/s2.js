// s2.js: P4 EP9 Explained: ZOOM IN! (Dr Binocs style: one thing big on a plain backdrop at a time, red-traced and labelled: SOLID (a
// wooden block in a cup, then in a box: its outline the same; DEFINITE SHAPE and DEFINITE VOLUME; definite = fixed), LIQUID (200 ml poured
// from a tall glass into a wide bowl: still 200 ml, a new shape), GAS (the air from a small balloon let into a big box: a soft glow, a
// picture of the invisible air, spreads to fill the whole box)) and THE RIDE INTO THE SYRINGE OF AIR (The Magic School Bus: shrink into the
// barrel; the air all round the trio; the plunger slides in (CREAK!): the same air in a smaller space, COMPRESSED; let go: it springs back
// (BOING!); next door, the syringe of water: the plunger will not move (CLUNK!): NOT COMPRESSED; POP!).
// Camera moves: the two of the episode (the ZOOM IN! dive onto the desk, the shrink into the air syringe).
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the desk with the two syringes (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskSyr(t, { lit: o.lit }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
// the screen point of the desk top's centre (the ZOOM IN! dive) and of the air syringe's barrel (the shrink)
const deskTop = () => camPt(ZC, [DK.x, DK.y - 10]);
const airBarrel = () => camPt(ZC, [SYA[0], SYA[1]]);

// 14: SOLID · LIQUID · GAS (three chips, each with its picture)
function shotStates(t) { const a = MK("solid") - .2, b = MK("liquid") - .2, c = MK("gas") - .2;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + LAB(TF(960, 150, 1, tpill(0, 0, "THREE STATES OF MATTER", 56, "#fff", P.ink, { w: 700 })))
    + OP(clamp((t - a) / .3), TF(400, 700, 1.2, blockE8(200)))   /* SOLID, LIQUID, GAS: the key-word pops below each (s3.js KW) */
    + OP(clamp((t - b) / .3), TF(960, 720, 1.5, glassE8(t, 1)))
    + OP(clamp((t - c) / .3), TF(1520, 770, 1.1, balloonE9(t, 1), 90)); }
// 15: SOLID: the wooden block in a cup, then in a box (a red trace round its outline in both: unchanged)
const BLK = 100;
function shotSolid(t) { const bx = MK("inbox") - .2, k = MK("keeps") - .2, u = clamp((t - k) / .8);
  const cup = TF(560, 860, 2.2, cupE8(t, {}) + TF(-16, -CUP.bt, 1, blockE8(BLK)) + (u > 0 ? redTrace(blockOutline(BLK, -16, -CUP.bt), u, 10, 2.2) : ""));
  const box = OP(clamp((t - bx) / .3), TF(1360, 880, 2.2, boxBack9(240, 70, 70) + TF(-10, -20, 1, blockE8(BLK)) + boxFront9(240, 70, 70) + (u > 0 ? redTrace(blockOutline(BLK, -10, -20), u, 10, 2.2) : "")));
  return plainBackdrop({ c0: "#FFFBE6", c1: "#F2E2A6" }) + divider + cup + box + chip(t, LA("z103"), 960, 120, "SOLID: a wooden block", 54) + chip(t, MK("incup") - .2, 560, 990, "in a cup", 46, "#fff") + chip(t, bx, 1360, 990, "in a box", 46, "#fff")
    + chip(t, k + .3, 1500, 300, "it keeps its shape", 46, "#fff", "#9E1328"); }
// 16: DEFINITE SHAPE · DEFINITE VOLUME (the block big; its outline traced; the space it takes up, dashed)
function shotDefinite(t) { const s_ = MK("dshape") - .3, v = MK("dvol") - .3, S = 300;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + LAB(TF(960, 140, 1, tpill(0, 0, "A SOLID has", 60, "#fff", P.ink, { w: 700 })))
    + TF(520, 760, 1, blockE8(S) + redTrace(blockOutline(S), clamp((t - s_) / .8), 12))
    + TF(1380, 760, 1, `<path d="${blockOutline(S)}" fill="#fff" fill-opacity=".35" stroke="${P.ink}" stroke-width="7" stroke-dasharray="22 16"/>` + OP(clamp((t - v) / .4), blockE8(S)))
    + chip(t, v + .5, 1100, 300, "the space it takes up", 42, "#fff") + `<path d="M960 260 V960" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".3"/>`; }
// 18: definite = FIXED: the block lifted from the cup into the box (CLONK!), its red outline the same all the way
function shotFixed(t) { const f = MK("fixed") - .1, u = clamp((t - f) / 1.0), e = eio(u), p0 = [560 - 16 * 2, 860 - CUP.bt * 2], p1 = [1360 - 10 * 2, 880 - 20 * 2];
  const x = lerp(p0[0], p1[0], e), y = lerp(p0[1], p1[1], e) - 380 * Math.sin(Math.PI * e), blk = TF(x, y, 2, blockE8(BLK) + redTrace(blockOutline(BLK), 1, 10, 2), 10 * Math.sin(Math.PI * e));
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + TF(560, 860, 2, cupE8(t, {})) + TF(1360, 880, 2, boxBack9(240, 70, 70)) + (u < .85 ? blk : "") + TF(1360, 880, 2, (u >= .85 ? TF(-10, -20, 1, blockE8(BLK) + redTrace(blockOutline(BLK), 1, 10, 2)) : "") + boxFront9(240, 70, 70)) + (u < .85 ? "" : "")
    + sfxWord(t, f + 1.0, 1440, 560, "CLONK!", { size: 92, d: .9, rot: 8, col: "#FFB347" })
    + chip(t, f, 960, 130, "DEFINITE = FIXED", 64) + chip(t, MK("change") - .2, 960, 1000, "the same shape, the same volume", 46, "#fff"); }
// 19: LIQUID: 200 ml poured from a tall glass into a wide bowl (GLUG-GLUG!)
function shotPour(t) { const t0 = MK("hundred") - .1, u = clamp((t - t0) / 3.2);
  return plainBackdrop({ c0: "#FFF3EA", c1: "#F2C9A8" }) + pourE9(t, u, 1250, 960, 520, 960, 1.25) + chip(t, LA("z107"), 960, 110, "LIQUID: water", 54)
    + (u < .25 ? chip(t, MK("hundred") - .2, 520, 330, "200 mℓ", 52, "#fff", "#1D5E93") : "") + chip(t, MK("wide") - .2, 1250, 1010, "a wide bowl", 46, "#fff")
    + sfxWord(t, t0 + 1.3, 1480, 640, "GLUG-GLUG!", { size: 84, d: 1.0, rot: 7, col: "#9FD8FF" }); }
// 20: the water in the bowl: still 200 ml (a red trace round the water), a new shape
function shotBowl(t) { const v = MK("lvol") - .3, s_ = MK("lshape") - .3;
  return plainBackdrop({ c0: "#F4F0FF", c1: "#CFC4F0" }) + TF(1040, 900, 2.1, bowlE9(t, { fill: 1, trace: clamp((t - v) / .8), k: 2.1 })) + TF(300, 920, .95, tallGlassE9(t, { fill: 0 }))
    + LAB(TF(300, 980, 1, tpill(0, 0, "empty now", 38, "#fff", P.ink, { w: 600 }))) + chip(t, v, 860, 170, "DEFINITE VOLUME: still 200 mℓ", 56) + chip(t, s_, 860, 310, "NO DEFINITE SHAPE", 56, "#fff", "#9E1328"); }
// 22: GAS: the air from a small balloon let into a big box (a soft glow: a picture of the invisible air) (FWOOSH!)
const BOXP = [1080, 860, 1.25];
function shotBalloon(t) { const t0 = MK("bigbox") - .1, u = clamp((t - t0) / 2.4), e = eo(u), mx = BOXP[0] + BOXP[2] * (-CB.w / 2 - 60), my = BOXP[1] + BOXP[2] * (-CB.h / 2);
  return plainBackdrop({ c0: "#F6FBEA", c1: "#D6E8B0" }) + TF(BOXP[0], BOXP[1], BOXP[2], clearBoxE9(t, { glow: e, R: lerp(30, 980, e), gx: -CB.w / 2, gy: -CB.h / 2 }))
    + TF(mx, my, BOXP[2], balloonE9(t, 1 - e)) + chip(t, LA("z110"), 960, 110, "GAS: air", 54) + chip(t, MK("balloon") - .2, 360, 260, "a small balloon", 44, "#fff")
    + sfxWord(t, t0 + .4, 1420, 560, "FWOOSH!", { size: 88, d: .95, rot: 6 })
    + chip(t, t0 + .8, 1080, 1010, "the glow shows the air (air is invisible)", 40, "#fff"); }
// 23: the glow fills the whole box (a red trace round the box): no definite shape, no definite volume, it fills its container
function shotBoxFull(t) { const s_ = MK("gshape") - .3, v = MK("gvol") - .3, f = MK("gfill") - .3, K = 1.5, X = 900, Y = 930;
  return plainBackdrop({ c0: "#FFF0F2", c1: "#F2C4CC" }) + TF(X, Y, K, clearBoxE9(t, { glow: 1, full: .6 + .3 * Math.sin(t * 2), trace: clamp((t - f) / .9), k: K })) + TF(X + K * (-CB.w / 2 - 60), Y + K * (-CB.h / 2), K, balloonE9(t, 0))
    + chip(t, s_, 520, 1010, "NO DEFINITE SHAPE", 50, "#fff", "#9E1328") + chip(t, v, 1340, 1010, "NO DEFINITE VOLUME", 50, "#fff", "#9E1328") + chip(t, f, 900, 80, "it spreads out to fill its container", 44); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 13 WIDE (the zoom opens on its wide): the trio round the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the Help Desk; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the desk */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["desk"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the desk",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskTop();
      return zoomThrough(u, lx, ly, deskSrc(t), shotStates(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["states"], scene: "zoom", label: "INSERT: SOLID · LIQUID · GAS (three chips on a plain backdrop)", render: (t) => shotStates(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .9), kind: "INS", subj: ["solid"], scene: "zoom", label: "INSERT: SOLID: the block in a cup, then in a box (red trace round its outline, unchanged)", render: (t) => shotSolid(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["definite"], scene: "zoom", label: "INSERT: DEFINITE SHAPE · DEFINITE VOLUME (chips)", render: (t) => shotDefinite(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .9), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT does definite mean?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "thinking"], [LB("z105") + .05, "surprised"], [LB("z105") + .8, "sit"]] }) + say("z105", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["fixed"], scene: "zoom", label: "INSERT: the block moves from cup to box, its red outline the same (CLONK!)", render: (t) => shotFixed(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["pour"], scene: "zoom", label: "INSERT: LIQUID: 200 ml poured from a tall glass into a wide bowl (GLUG-GLUG!)", render: (t) => shotPour(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["bowl"], scene: "zoom", label: "INSERT: the water in the bowl: still 200 ml (red trace round the water)", render: (t) => shotBowl(t) + HUD(t) },
  { t0: gapCut("z108", "z109", .9), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: it takes the shape of its container!",
    render: (t) => zoomCU(t, "pip", 1300, 1430, 1170, { flip: true, look: -5, wx: 700, achieved: true, poses: [[0, "thinking"], [W1("z109")[2].a - .05, "pointing"], [LB("z109") + .1, "cheer"], [LB("z109") + 1.1, "sit"]] }) + say("z109", 640, 220, t, { maxW: 720 }) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["balloon"], scene: "zoom", label: "INSERT: GAS: the air spreads from a small balloon to fill a big box (FWOOSH!)", render: (t) => shotBalloon(t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "INS", subj: ["box-full"], scene: "zoom", label: "INSERT: the glow fills the whole box (red trace round the box)", render: (t) => shotBoxFull(t) + HUD(t) },
  { t0: gapCut("z111", "z112"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: a gas fills any container!",
    render: (t) => zoomCU(t, "basil", 1150, 1310, 1150, { flip: true, look: -2, poses: [[0, "pointing"], [LB("z112") + .1, "arms_crossed"]] }) + say("z112", 620, 240, t, { maxW: 720 }) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the trio standing on the barrel's floor (screen x of each; h the body height; through o.view like barrelE9)
function barCast(t, o = {}) { const v = o.view, X = o.xs || { momo: 1000, pip: 1250, basil: 1500 }, h = o.h || 300; let s = "";
  for (const who of o.cast || ["momo", "pip", "basil"]) { const [sx, sy] = apPt([X[who], BR.floor + 6], v), z = v ? v[0] : 1;
    s += stageCast(who, sx, sy, h * z, t, { flip: who === "basil" || (who === "pip" && o.pipflip), look: who === "momo" ? 3 : who === "basil" ? -3 : 0, poses: (o.poses || {})[who] || [[0, "sit"]], jump: (o.jump || {})[who], achieved: (o.ach || {})[who] }); }
  return s; }
// the plunger's wall over the ride: pushed in on "pushed" (slow, CREAK!), held, let go on "springs" (back fast with a bounce)
const WALL0 = 180, WALL1 = 760;
const wallAt = (t) => { const p = MK("pushed"), sp = MK("springs") - .1; if (t < sp) return lerp(WALL0, WALL1, eio(clamp((t - p) / 2.2)));
  const u = clamp((t - sp) / .45); return lerp(WALL1, WALL0, eo(u)) + (t > sp + .45 ? 30 * Math.exp(-(t - sp - .45) * 5) * Math.sin((t - sp - .45) * 18) : 0); };
// 26: on the barrel's floor (the medium), the air all round them
const onBarrel = (t, o = {}) => barrelE9(t, { view: o.view || [1.25, 1140, 600], wall: WALL0, lit: 1 }) + barCast(t, { view: o.view || [1.25, 1140, 600], h: 300, poses: o.poses, xs: { momo: 1010, pip: 1250, basil: 1490 } });
// 27: the plunger wall slides in towards the trio (CREAK!)
function shotPush(t) { const w = wallAt(t), p = MK("pushed");
  return barrelE9(t, { wall: w, lit: 1 }) + barCast(t, { h: 280, xs: { momo: 1080, pip: 1310, basil: 1540 }, poses: { momo: [[0, "sit"], [p + .6, "surprised"]], pip: [[0, "sit"], [p + .8, "surprised"]], basil: [[0, "sit"], [p + 1.0, "worried"]] } })
    + chip(t, MK("fills") - .2, 1000, 200, "the air fills the whole syringe", 46, "#fff") + sfxWord(t, p + .3, 560, 560, "CREAK!", { size: 92, d: 1.0, rot: -7, col: "#FFB347" }); }
// 29: COMPRESSED: the same air in a smaller space (a red trace on the plunger's new place; a label)
function shotCompressed(t) { const sq = MK("squashed") - .2, c = MK("compressed") - .3;
  return barrelE9(t, { wall: WALL1, lit: 1.4, trace: clamp((t - sq) / .6) }) + `<rect width="1920" height="1080" fill="#FFB86B" opacity=".12"/>`
    + barCast(t, { h: 280, xs: { momo: 1060, pip: 1300, basil: 1540 }, poses: { momo: [[0, "surprised"]], pip: [[0, "thinking"]], basil: [[0, "worried"]] } })
    + chip(t, sq, 1000, 200, "the same air, a smaller space", 46, "#fff") + LAB(partTag(t, c, 400, 560, "COMPRESSED", "the plunger pushed in", "#C4170F", WALL1 + 14, 560, { size: 60 })); }
// 31: let go: the plunger springs back (BOING!)
function shotSpring(t) { const s_ = MK("springs") - .1;
  return barrelE9(t, { view: [1.08, 960, 560], wall: wallAt(t), lit: 1 }) + barCast(t, { view: [1.08, 960, 560], h: 280, xs: { momo: 1060, pip: 1300, basil: 1540 }, ach: { momo: true, pip: true, basil: true },
    poses: { momo: [[0, "surprised"], [s_ + .6, "cheer"], [s_ + 1.8, "sit"]], pip: [[0, "surprised"], [s_ + .7, "cheer"], [s_ + 1.9, "sit"]], basil: [[0, "worried"], [s_ + .8, "cheer"], [s_ + 2.0, "sit"]] } })
    + sfxWord(t, s_ + .15, 520, 300, "BOING!", { size: 100, d: .9, rot: -8 }); }
// 32: next door: the syringe of water, huge; the trio tiny on the desk outside it (a peek, not inside the water)
const bigDesk = (t, tint) => `<rect width="1920" height="1080" fill="${tint || "#DCEBF5"}"/>` + `<g filter="url(#stB6)">${CAM(bg("vd3"), 1.6, 960, 300)}</g>` + `<rect width="1920" height="1080" fill="#EAF4FB" opacity=".35"/>`
  + `<path d="M0 760 H1920 V1080 H0Z" fill="#C9A36B"/><path d="M0 760 H1920" stroke="${P.ink}" stroke-width="6"/><path d="M0 800 H1920" stroke="#E2C493" stroke-width="10" opacity=".6"/>`;
function shotNextDoor(t) { return bigDesk(t) + TF(1060, 520, 1.6, syrE9(t, { water: true })) + chip(t, MK("rwater") - .2, 960, 160, "the syringe of water", 50, "#fff", "#1D5E93")
  + barCast(t, { h: 230, xs: { momo: 420, pip: 640, basil: 860 }, view: [1, 960, 540 + (BR.floor + 6 - 1000)], poses: { momo: [[0, "pointing"]], pip: [[0, "thinking"]], basil: [[0, "thinking"]] } }); }
// 33: the hand pushes the water syringe's plunger: it does not move (CLUNK!); Pip in front
function shotStuck(t) { const p = LA("r109") - .3, sh = t > p && t < p + .5 ? 3 * Math.sin((t - p) * 60) : 0;
  return bigDesk(t, "#D6F0E8") + `<rect width="1920" height="1080" fill="#BFE8D8" opacity=".35"/>` + TF(1250 + sh, 400, 1.5, syrE9(t, { water: true })) + TF(1250 + 1.5 * (syrThumbX(0) - 22) + sh, 400, 1, handE9(1.35, { press: 1 }))
    + sfxWord(t, p, 780, 310, "CLUNK!", { size: 96, d: .9, rot: 8, col: "#FFB347" }) + stageCast("pip", 1450, 1240, 600, t, { flip: true, look: -3, poses: [[0, "surprised"], [W1("r109")[2].a, "pointing"]] }) + say("r109", 900, 800, t); }
// 34: NOT COMPRESSED (a label on the water syringe, close), POP! on the word
function shotNotComp(t) { const c = MK("cannot") - .3;
  return plainBackdrop({ c0: "#EAF4FF", c1: "#9CC6EA" }) + TF(900, 560, 2.5, syrE9(t, { water: true, sealTrace: clamp((t - c) / .6), k: 2.5 }))
    + LAB(partTag(t, c, 560, 190, "NOT COMPRESSED", "the plunger stays put", "#1D5E93", 900 + 2.5 * (sealX(0) - 20), 560 - 2.5 * SY.r, { size: 60 }))
    + chip(t, c + .8, 760, 960, "water cannot be compressed like air", 44, "#fff", "#1D5E93") + sfxWord(t, MK("pop") - .05, 1620, 920, "POP!", { size: 110, d: .85 }); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the trio at the desk; the air syringe glows */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the air syringe on the desk, glowing", render: (t) => deskSrc(t, { lit: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! through the cap into the barrel of air */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["barrel"], scene: "ride", label: "MOVE 2/2: SHRINK! into the syringe of air",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = airBarrel();
      return zoomThrough(u, lx, ly, deskSrc(t, { lit: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), onBarrel(MK("shrinkmove") + .9)) + sfxWord(t, MK("shrinkmove") + .02, 420, 260, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: inside the barrel, the trio in the air (Pip: roomy)",
    render: (t) => onBarrel(t, { poses: { pip: [[0, "surprised"], [W1("r102")[3].a, "thinking"]], momo: [[0, "surprised"]], basil: [[0, "thinking"]] } }) + say("r102", 640, 330, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["wall"], scene: "ride", label: "WIDE: the plunger wall slides towards the trio (CREAK!)", render: (t) => shotPush(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Momo and Basil squeezed together in the smaller space",
    render: (t) => `<g filter="url(#stB4)">${barrelE9(t, { view: [1.7, 900, 620], wall: WALL1, lit: 1 })}</g>` + stageCast("momo", 800, 1180, 720, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 1330, 1170, 700, t, { flip: true, look: -3, poses: [[0, "worried"]] })
      + say("r104", 1450, 200, t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["compressed"], scene: "ride", label: "WIDE: COMPRESSED (label; red trace on the plunger's new place)", render: (t) => shotCompressed(t) + HUD(t) },
  { t0: gapCut("r105", "r106", .9), kind: "CU", subj: ["basil"], scene: "ride", label: "CLOSE-UP: Basil: let go! (paws up, then down)",
    render: (t) => `<g filter="url(#stB6)">${barrelE9(t, { view: [2.2, 1100, 560], wall: WALL1, lit: 1 })}</g>` + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".2"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "surprised"], [LB("r106") - .3, "worried"]] }) + say("r106", 620, 260, t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["spring"], scene: "ride", label: "WIDE: the plunger springs back out (BOING!)", render: (t) => shotSpring(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["water-syringe"], scene: "ride", label: "WIDE: the water syringe, the trio on the outside of the glass (a peek)", render: (t) => shotNextDoor(t) + HUD(t) },
  { t0: gapCut("r108", "r109"), kind: "MED", subj: ["pip", "stuck"], scene: "ride", label: "MEDIUM: the plunger stays put (CLUNK!) (Pip: it won't move!)", render: (t) => shotStuck(t) + HUD(t) },
  { t0: gapCut("r109", "r110"), kind: "INS", subj: ["not-compressed"], scene: "ride", label: "INSERT: NOT COMPRESSED (label), POP! back to size", render: (t) => shotNotComp(t) + HUD(t) },
];
