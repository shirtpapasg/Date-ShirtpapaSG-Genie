// s2.js: P5 EP20 Explained: ZOOM IN! (the body outline and the tembusu side by side: both transport SUBSTANCES such as FOOD and WATER TO ALL
// PARTS (SUBSTANCES pops); the trio by a potted sapling on the stage, ZOOM IN! (the dive onto a twig, MOVE 1); the twig cut across: the ring
// of SEPARATE TUBES, blue WATER-CARRYING TUBES and orange FOOD-CARRYING TUBES (SEPARATE TUBES pops); Momo: one kind for water, one for food!;
// a wrist, one blood vessel under the skin lit (BLOOD VESSELS pops); one blood vessel cut away: DIGESTED FOOD, WATER, OXYGEN and CARBON
// DIOXIDE riding together in the red blood) and THE RIDE (the Flow Rush shrink into a blood vessel at the wrist (MOVE 2, tint blood); the
// trio on a red drop among the riders (SPLOOSH!; Basil: crowded in here); THUMP! the heart pumps, the blood surges (a small map: YOU ARE
// HERE); Pip and Momo: a push with every beat!; the blood vessels branching on to every part and back to the heart (WHOOSH!); Momo: time to
// go! (they wave); the Flow Rush POP! back to the stage). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems
const TRT = "blood";  // its tint: "blood" (EP19's precedent: the ride is inside a blood vessel)
const B2S = (B, x, y) => [B.x + x * B.k, B.y + y * B.k];   // a body point -> the screen

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: a warm cream ground: the body outline (left, blood vessels lit, the blood flowing) and the tembusu cut away (right, blue water
// rising, orange food going down): BOTH; FOOD AND WATER; TO ALL PARTS. SUBSTANCES pops in the free space at the top.
const BZ = { x: 520, y: 990, k: .8 }, TZ = { x: 1260, y: 960, H: 600 };
function shotBoth(t, o = {}) { const lit = o.bare ? 1 : clamp((t - MK("zboth") + .3) / .5);
  const s = softGround("#FFF1DE", "#FFFFFF", 151) + TF(BZ.x, BZ.y, BZ.k, body519(t, { dim: .5 * (1 - lit), lit: { heart: 1, vessels: lit }, flow: lit }))
    + TF(TZ.x, TZ.y, 1, tembusu520(t, { H: TZ.H, see: 1, water: lit, food: lit }));
  if (o.bare) return s;
  return s + chipA(t, MK("zboth") - .1, 930, 700, "BOTH", 52, P.sun) + chipA(t, MK("zfood") - .1, 930, 810, "FOOD AND WATER", 40, "#fff", "#2F5F88")
    + chipA(t, MK("zall") - .1, 930, 920, "TO ALL PARTS", 42, "#fff", "#2E7A28") + NOTSCALE520(); }
// 16 WIDE: the stage: a potted sapling on a stand at the right; the trio at the left; Heart: ZOOM IN!
const SAP = { x: 1150, y: 1040, k: 1.3 };
function shotSapWide(t, o = {}) { const s = bg("daystage") + `<rect x="${SAP.x - 220}" y="${SAP.y - 6}" width="440" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(SAP.x, SAP.y - 6, SAP.k, sapling520(t));
  if (o.bare) return s;
  return s + stageCast("pip", 210, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 500, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 800, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }); }
const zoomPt = () => [SAP.x + TWIG520[0] * SAP.k, SAP.y - 6 + TWIG520[1] * SAP.k];
// 17 INSERT: the twig cut across on a sky-blue ground: the ring of tube bundles, each a blue water-carrying tube and an orange food-carrying
// tube; chips WATER-CARRYING TUBES (blue) and FOOD-CARRYING TUBES (orange) with plain lines; a red ring traced round one bundle
const TC = { x: 560, y: 640, r: 300 };
const bundlePt = (i, f = .66) => { const a = (i * 45 + 22.5) * Math.PI / 180; return [TC.x + Math.sin(a) * TC.r * f, TC.y - Math.cos(a) * TC.r * f]; };
function shotTwig(t, o = {}) { const s = softGround("#E4F1FF", "#FFFFFF", 171) + TF(TC.x, TC.y, 1 + .015 * Math.sin(t * 2.2), twigCut520(t, TC.r, {}));
  if (o.bare) return s; const [bx, by] = bundlePt(2), [wx, wy] = bundlePt(2, .58), [fx, fy] = bundlePt(3, .78);
  return s + LAB(redTrace(ringTrace(bx, by, 70), clamp((t - MK("kwsep") - 2.6) / .6), 8))
    + chipA(t, MK("zwat") - .1, 1290, 600, "WATER-CARRYING TUBES", 42, "#fff", WAT515.dk) + leadA(t, MK("zwat") - .1, 1000, 612, wx + 18, wy)
    + chipA(t, MK("zfoodt") - .1, 1290, 740, "FOOD-CARRYING TUBES", 42, "#fff", FOOD515.dk) + leadA(t, MK("zfoodt") - .1, 1030, 752, fx + 22, fy + 8); }
// 18 CLOSE-UP: Momo (delighted: one kind for water, one for food!), the twig section in a round panel beside her (a deep teal ground)
function shotMomoTubes(t) { return softGround("#0F4A5A", "#1E6A7A", 181) + roundPanel(1270, 640, 270, `<rect x="990" y="360" width="560" height="560" fill="#E4F1FF"/>` + TF(1270, 640, 1, stemCut515(t, 220, {})), "#E4F1FF", "mt520")
    + chipA(t, MK("zwater") - .1, 1100, 960, "WATER", 44, "#fff", WAT515.dk) + chipA(t, MK("zfood2") - .1, 1440, 960, "FOOD", 44, "#fff", FOOD515.dk)
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "cheer"]] }) + say("z104", 1000, 170, t, { maxW: 600 }); }
// 19 INSERT: a wrist on a warm sand ground: one blood vessel under the skin, lit (BLOOD VESSELS pops); BLOOD; MANY SUBSTANCES TOGETHER
const WR = { x: 860, y: 600 };
function shotWrist(t) { const L = clamp((t - MK("kwbv") + .3) / .5);
  return softGround("#FFF0D8", "#FFFFFF", 191) + TF(WR.x, WR.y, 1, wrist520(t, { lit: L }))
    + chipA(t, MK("zblood") - .1, 560, 860, "BLOOD", 48, "#fff", RED519) + leadA(t, MK("zblood") - .1, 560, 826, WR.x - 300, WR.y + 22)
    + chipA(t, MK("ztogether") - .1, 1180, 900, "MANY SUBSTANCES TOGETHER", 40, P.sun); }
// 20 INSERT: one blood vessel cut away on a pale pink ground: the red blood flowing; DIGESTED FOOD, WATER, OXYGEN and CARBON DIOXIDE ride in
// it one by one as they are said (words, never dots); ALL IN THE BLOOD
function shotRiders(t) { const a = (mk) => clamp((t - MK(mk) + .2) / .3);
  return softGround("#FFEAF0", "#FFFFFF", 201) + TF(900, 540, 1, vesselCut519(t, 1500, 320, {}))
    + riders519([["DIGESTED FOOD", a("zdf")], ["WATER", a("zwa")], ["OXYGEN", a("zox")], ["CARBON DIOXIDE", a("zco")]], 900, 540, 34, 16)
    + chipA(t, LB("z106") - .6, 900, 900, "ALL IN THE BLOOD", 50, "#fff", RED519); }
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the body outline and the tembusu side by side */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["body-and-tree"], scene: "zoom", label: "INSERT: the body outline (blood vessels lit) and the tembusu cut away (water rising, food going down): BOTH, FOOD AND WATER, TO ALL PARTS (SUBSTANCES pops)", render: (t) => shotBoth(t) + HUD(t) },
  /* 16 WIDE: the trio beside a potted sapling on the stage; Heart: ZOOM IN! */
  { t0: kwCut("z101", "z102", "kwsub"), kind: "WIDE", subj: ["pip", "momo", "basil", "sapling"], scene: "zoom", label: "WIDE: the trio beside a potted sapling on the stage; Heart: So every part gets what it needs. ZOOM IN!", render: (t) => shotSapWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto a twig */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["twig"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto a twig of the sapling",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, shotSapWide(t, { bare: 1 }), shotTwig(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["twig-cut"], scene: "zoom", label: "INSERT: the twig cut across: a ring of tube bundles: WATER-CARRYING TUBES (blue) and FOOD-CARRYING TUBES (orange) (SEPARATE TUBES pops)", away: 1, render: (t) => shotTwig(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwsep"), kind: "CU", subj: ["momo", "twig-section"], scene: "zoom", label: "CLOSE-UP: Momo: Ooh! One kind for water, one for food! (the twig section in a round panel: WATER, FOOD)", render: (t) => shotMomoTubes(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["wrist"], scene: "zoom", label: "INSERT: a wrist: one blood vessel under the skin lit, the blood flowing (BLOOD VESSELS pops): BLOOD, MANY SUBSTANCES TOGETHER", away: 1, render: (t) => shotWrist(t) + HUD(t) },
  { t0: kwCut("z105", "z106", "kwbv"), kind: "INS", subj: ["vessel-riders"], scene: "zoom", label: "INSERT: one blood vessel cut away: DIGESTED FOOD, WATER, OXYGEN and CARBON DIOXIDE ride in the blood together: ALL IN THE BLOOD", away: 1, render: (t) => shotRiders(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the stage: the big body outline on a stand at the right, the blood vessels lit, a glow at the wrist; the trio at the left
const BWR20 = { x: 1200, y: 1030, k: .8 };
const WRISTB = [214, -436];
function shotRideWide(t) { const [gx, gy] = B2S(BWR20, ...WRISTB);
  return bg("daystage") + `<rect x="${BWR20.x - 300}" y="${BWR20.y - 10}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BWR20.x, BWR20.y, BWR20.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 })) + glow519(gx, gy, 70, .6 + .3 * Math.sin(t * 5))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => B2S(BWR20, ...WRISTB);
function raft(t, x, y, r, o = {}) { return TF(x, y, 1, drop519(t, r, { dark: o.dark })) + (o.tags ? riders519(o.tags, x - r * .25, y + r * .18, o.tz || 28, 10) : ""); }
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]] })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]] })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
// the riders drifting round the drop (word tags floating in the blood: the substances ride together)
const FLOATS = [["DIGESTED FOOD", 330, 520], ["WATER", 1560, 430], ["OXYGEN", 300, 930], ["CARBON DIOXIDE", 1500, 960]];
const floaters = (t, a = 1, k = 1) => FLOATS.map(([w, x, y], i) => OP(a, TF(x + 30 * Math.sin(t * 1.3 + i), y + 18 * Math.sin(t * 1.9 + i * 2), k, tag519(w, 30)))).join("");
// 22 MED: inside a blood vessel: the trio on a red drop, crowded by the riders (SPLOOSH!); Basil: crowded in here, everything rides together
function shotCrowd(t, o = {}) { if (o.bare) return rideTube519(t, {}); const dx = 30 * Math.sin(t * 1.3);
  return rideTube519(t, {}) + floaters(t) + raft(t, 980 + dx, 780, 280, {}) + crew(t, 960 + dx, 640, 260, { bp: [[0, "thinking"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "arms_crossed"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 380, 300, "SPLOOSH!", { size: 76, d: 1.2, rot: -8 }) + say("r102", 960, 250, t, { maxW: 560 })
    + chipA(t, MK("rtogether") - .1, 960, 1010, "EVERYTHING RIDES TOGETHER", 38, P.sun); }
// 23 WIDE: THUMP! the heart pumps: the drop surges forward on each beat (the tube rushing on the beat); the small map at the bottom left (the
// heart glowing on the beat, the riders' dot): YOU ARE HERE; THE HEART PUMPS
const THUMPT = () => LA("r103") - 1.02;   /* fix 12 Dec: the THUMP! beat sits in the gap before the line (Heart no longer says it) */
const surge = (t) => { const b = Math.max(0, t - THUMPT() + .1); return b <= 0 ? 0 : 140 * (1 - Math.exp(-b * 3)) + 40 * beat519(t); };
function shotSurge(t) { const s0 = surge(t), sh = 10 * beat519(t) * Math.sin(t * 40);
  return softGround("#4A0F1E", "#6A1A2C", 233) + `<g transform="translate(0 200) scale(1 .66)">${rideTube519(t, { speed: 2 })}</g>` + raft(t, 600 + 1.6 * s0, 560 + sh, 150, { tags: [["DIGESTED FOOD", 1], ["OXYGEN", 1]], tz: 22 }) + crew(t, 588 + 1.6 * s0, 484 + sh, 132, {})
    + sfxWord(t, THUMPT() - .05, 1300, 330, "THUMP!", { size: 92, d: 1.2, rot: 8 }) + chipA(t, MK("rpumps") - .1, 1350, 1000, "THE HEART PUMPS", 46, "#fff", "#7A1630")
    + TF(40, 660, 1, miniMap520(t, { dot: .12 + .02 * Math.sin(t) })); }
// 24 TWO: Pip and Momo big on the drop, jolted forward on each beat (streaks); Pip: a push with every beat!
function shotBeat(t) { const j = 30 * beat519(t);
  return softGround("#7A1E30", "#9A2E40", 241) + streaks518(t, 100, 1000, 1, 20, "#F4A0AC", 700) + TF(980 + j, 960, 1, drop519(t, 320, {}))
    + stageCast("pip", 720 + j, 860, 430, t, { look: 2, noreact: true, shadow: false, poses: [[0, "surprised"], [LA("r104") - .15, "sit"], [LB("r104") + .1, "cheer"]] })
    + stageCast("momo", 1250 + j, 866, 460, t, { flip: true, look: -2, shadow: false, poses: [[0, "surprised"]] })
    + chipA(t, MK("rbeat") - .1, 960, 1010, "A PUSH WITH EVERY BEAT", 42, P.sun) + say("r104", 960, 200, t, { maxW: 560 }); }
// 25 WIDE: the blood vessels branching on (WHOOSH!): the drop small, riding on into a branch; the small map: the way out and back lit
function shotBranch(t) { const u = .12 + .5 * clamp((t - SH_BR) / 4.9), p = along515(u < .5 ? BR520[0] : BR520[1], u < .5 ? u * 2 : (u - .5) * 2);
  return branch520(t, { speed: .5 }) + raft(t, p[0], p[1] - 10, 110, {}) + crew(t, p[0] - 10, p[1] - 70, 95, {})
    + sfxWord(t, SH_BR + .2, 1400, 760, "WHOOSH!", { size: 80, d: 1.3, rot: 8 })
    + chipA(t, MK("revery") - .1, 1400, 640, "TO EVERY PART", 46, P.sun) + chipA(t, MK("rback") - .1, 760, 1000, "AND BACK TO THE HEART", 42, "#fff", "#7A1630")
    + TF(40, 660, 1, miniMap520(t, { loop: clamp((t - MK("revery") + .3) / .6), dot: (t - SH_BR) * .18 })); }
let SH_BR = 0;
// 26 MED: the trio wave goodbye from the drop (2-3 swings); Momo: every part! time to go!
function shotWave(t, o = {}) { const w0 = LB("r106") + .1, base = softGround("#5A0E20", "#7A1E30", 261) + streaks518(t, 100, 1000, -1, 18, "#F4A0AC", 400);
  if (o.bare) return base;
  return base + TF(960, 900, 1, drop519(t, 330, {})) + stageCast("pip", 700, 760, 330, t, { look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("momo", 1010, 760, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "waving"], [LB("r106") + 1.5, "sit"]] })
    + stageCast("basil", 1300, 762, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r106", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the big outline
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + `<rect x="${BWR20.x - 300}" y="${BWR20.y - 10}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(BWR20.x, BWR20.y, BWR20.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 }))
    + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => { SH_BR = gapCut("r104", "r105"); return [
  /* 21 WIDE (the ride opens on its wide): the big body outline, a glow at the wrist; the trio */
  { t0: LA("r101") - .1, kind: "WIDE", subj: ["body-wrist", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big body outline, the blood vessels lit, a glow at the wrist; the trio; Heart: Shrink down, everyone, and ride inside a blood vessel!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a blood vessel at the wrist */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotCrowd(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a blood vessel at the wrist` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop", "riders"], scene: "ride", label: "MEDIUM: the trio on a red drop inside a blood vessel, crowded by the riders (SPLOOSH!); Basil: Crowded in here. Everything rides together.", away: 1, render: (t) => shotCrowd(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["surge", "map"], scene: "ride", label: "WIDE: THUMP! the heart pumps and the drop surges along (the small map: YOU ARE HERE): THE HEART PUMPS", away: 1, render: (t) => shotSurge(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["pip", "momo", "drop"], scene: "ride", label: "TWO-SHOT: Pip and Momo big on the drop, jolted on each beat; Pip: Um... a push with every beat!", away: 1, render: (t) => shotBeat(t) + HUD(t) },
  { t0: SH_BR, kind: "WIDE", subj: ["branching", "map"], scene: "ride", label: "WIDE: the blood vessels branch on (WHOOSH!): TO EVERY PART, AND BACK TO THE HEART (the map: the way out and back lit)", away: 1, render: (t) => shotBranch(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the drop; Momo: Every part! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big body outline", render: (t) => shotBackSize(t) + HUD(t) },
]; };
