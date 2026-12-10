// s2.js: P6 EP1 Explained: ZOOM IN! (the trio by the two covered dishes on the stage: ZOOM IN! (the dive towards the mould dish, MOVE 1); three
// chips light in turn: MOVING (the hamster on its wheel), GROWING (a seedling), REPRODUCING (a hen and her chicks) (LIFE PROCESSES and
// REPRODUCING pop); the three chips joined by plain lines to one sun-yellow ENERGY chip (ENERGY pops); Basil: the hamster needs energy to run;
// the mould close from the top, its threads spreading over the bread (a time-lapse; the patch red-traced): GROWING; Pip: grows with no moving?;
// the patch spreads to a new spot: REPRODUCING; the trio by a potted plant on the sunny windowsill (SUGAR and PHOTOSYNTHESIS pop)) and THE RIDE
// (the Flow Rush shrink into a leaf (MOVE 2, tint water); the trio tiny in a water drop riding the stream (WHOOSH!; Momo: so green!); light
// pours in, water flows in, carbon dioxide drifts in through a tiny opening: LIGHT · WATER · CARBON DIOXIDE; the three meet and SUGAR forms;
// the sugar streams to a new bud and a flower: TO GROW, TO REPRODUCE; Basil and Pip by a sugar piece; Pip: time to go! (they wave); the Flow
// Rush POP! back to the windowsill). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush (the P6-new README's proposed style for Ch 1, FLAG 5)
const TRT = "water";  // its tint: "water" (the ride follows the water stream into a leaf)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the stage: a small table at the right with the two covered dishes (1 g, 4 g; lids on); the trio at the left; ZOOM IN!
const TBL = { x: 1300, y: 860 }, DPT = [TBL.x - 200, TBL.y - 30];
function shotDishWide(t, o = {}) { const s = bg("daystage") + `<rect x="${TBL.x - 400}" y="${TBL.y}" width="800" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/><path d="M${TBL.x - 340} ${TBL.y + 40} V1080 M${TBL.x + 340} ${TBL.y + 40} V1080" stroke="#7E4F27" stroke-width="22"/>`
    + TF(TBL.x - 200, TBL.y, 1.15, dish601(t, { R: 110, lid: 1, label: "1 g" })) + TF(TBL.x + 200, TBL.y, 1.15, dish601(t, { R: 110, lid: 1, label: "4 g" }));
  if (o.bare) return s;
  return s + stageCast("pip", 170, 1040, 320, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 430, 1045, 335, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 700, 1050, 350, t, { poses: [[0, "thinking"]], look: 3 }); }
// 16 INSERT: the three life-process chips on a warm cream ground, lighting in turn (LIFE PROCESSES and REPRODUCING pop)
const LCX = [330, 800, 1270], LCY = 450;
function shotChips(t, o = {}) { const at = o.bare ? [-9, -9, -9] : [MK("zmove") - .1, MK("zgrow") - .1, MK("kwrep") - .1];
  return softGround("#FFF4E0", "#FFFFFF", 161) + ["move", "grow", "rep"].map((k, i) => { const u = o.bare ? 1 : clamp((t - at[i]) / .3); return TF(LCX[i], LCY - 20 * pulse(t, at[i], .02, .3), .95 + .05 * u, lifeChip601(t, k, { lit: u, label: ["MOVING", "GROWING", "REPRODUCING"][i], g: k === "grow" ? clamp((t - at[1]) / 2) : 1 })); }).join(""); }
// 17 INSERT: the three chips small at the top joined by plain lines to one sun-yellow ENERGY chip (ENERGY pops; the chip shows once it lands)
function shotHub(t) { const xs = [380, 800, 1220], y = 330, hx = 800, hy = 820, a = MK("kwen") - .05;
  return softGround("#FFF0C8", "#FFFFFF", 171) + xs.map((x, i) => `<path d="M${x} ${y + 120} L${hx} ${hy - 50}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round" opacity="${n2(clamp((t - a + .6) / .3))}"/>`).join("")
    + xs.map((x, i) => TF(x, y, .62, lifeChip601(t, ["move", "grow", "rep"][i], {}))).join("")
    + (t >= a ? TF(hx, hy, spring(t, a, .45), `<circle r="120" fill="url(#e601Sun)" opacity=".5"/>` + tpill(0, 0, "ENERGY", 64, P.sun, P.ink, { w: 700 })) : "") }
// 18 CLOSE-UP: Basil (easy: a confident grin), the hamster on its wheel in a round panel beside him (a warm orange ground)
function shotBasilRun(t) { return softGround("#8A4A1E", "#B0683A", 181) + roundPanel(1380, 650, 270, `<rect x="1110" y="380" width="540" height="540" fill="#FFF6E4"/>` + TF(1380, 640, 1.5, wheel601(t, 104, { run: true, spin: t * 7 })), "#FFF6E4", "br601")
    + stageCast("basil", 630, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "cheer"]] }) + say("z104", 1080, 200, t, { maxW: 560 }); }
// 19 INSERT: the mould close from the top (the 4 g dish), its fuzzy threads spreading over the bread (a time-lapse: the 4-DAY clock small at
// the left), the patch's edge red-traced: GROWING
function shotThreads(t) { const t0 = gapCut("z104", "z105"), u = clamp((t - t0 - .3) / 4.2), tr = clamp((t - MK("zspread") + .1) / .8);
  return softGround("#E4F3EE", "#FFFFFF", 191) + TF(960, 560, 1.38, dishTop601(t, { grams: 4, r: lerp(48, 92, eio(u)), threads: clamp((t - MK("zthreads") + .2) / 1.2), trace: tr }))
    + TF(250, 330, .7, dayClock601(t, u * .75)) + chipA(t, MK("zspread") + .2, 330, 960, "GROWING", 54, "#fff", "#2FA65A"); }
// 20 CLOSE-UP: Pip thinking (grows with no moving at all?), the mould dish small in a round panel (a deep blue ground)
function shotPipGrow(t) { return softGround("#1E3A6A", "#2E5490", 201) + roundPanel(1360, 660, 260, `<rect x="1100" y="400" width="520" height="520" fill="#F4FBFF"/>` + TF(1360, 660, .78, dishTop601(t, { grams: 4, r: 92 })), "#F4FBFF", "pg601")
    + stageCast("pip", 560, 1420, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "thinking"]] }) + say("z106", 1120, 200, t, { maxW: 560 }); }
// 21 INSERT: the patch spreads to a new spot on the bread (red-traced): REPRODUCING; GROWING beside it
function shotSpot(t) { const sp = clamp((t - MK("zrepro") + .3) / 1.1);
  return softGround("#F0E8FF", "#FFFFFF", 211) + TF(820, 560, 1.38, dishTop601(t, { grams: 4, r: 92, threads: 1, spot: sp }))
    + (sp > .3 ? LAB(TF(820 + 110 * 1.38, 560 + 96 * 1.38, 1, redTrace(patchPath601(34 * 1.38 * 1.25, 7), clamp((sp - .3) / .7), 9))) : "")
    + chipA(t, gapCut("z106", "z107") + .2, 1440, 700, "GROWING", 48, "#fff", "#2FA65A") + chipA(t, MK("zrepro") - .1, 1440, 840, "REPRODUCING", 48, "#fff", "#8B5CF6"); }
// 24 WIDE: the trio by the potted plant on the sunny windowsill (SUGAR and PHOTOSYNTHESIS pop on the wall above them)
const PLC = [1100, 640], PLZ = 1.2, PLS = [1040, 600];
function shotPlantWide(t, o = {}) { const s = corner(t, PLC, PLZ, PLS, { plant: 1 }); if (o.bare) return s;
  return s + stageCast("pip", 300, 1060, 390, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 620, 1066, 400, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 930, 1070, 420, t, { poses: [[0, "thinking"]], look: 3 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio by the two covered dishes; Heart: Let's find out. ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "dishes"], scene: "zoom", label: "WIDE: the trio by the two covered dishes on a table (1 g, 4 g; lids on); Heart: Let's find out. ZOOM IN!", render: (t) => shotDishWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive towards the mould dish */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["dish-dive"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! towards the mould dish (the lid on), into the life processes",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, TBL.x + 200 * 1.15 - 60, TBL.y - 50, shotDishWide(t, { bare: 1 }), shotChips(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["life-chips"], scene: "zoom", label: "INSERT: three chips light in turn: MOVING (the hamster on its wheel), GROWING (a seedling), REPRODUCING (a hen with her chicks) (LIFE PROCESSES and REPRODUCING pop)", render: (t) => shotChips(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwrep"), kind: "INS", subj: ["energy-hub"], scene: "zoom", label: "INSERT: the three chips joined by plain lines to one sun-yellow ENERGY chip (ENERGY pops)", render: (t) => shotHub(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwen"), kind: "CU", subj: ["basil", "wheel"], scene: "zoom", label: "CLOSE-UP: Basil: So the hamster needs energy to run. Easy. (the hamster on its wheel in a round panel)", render: (t) => shotBasilRun(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["mould-threads"], scene: "zoom", label: "INSERT: the mould close from the top: its fuzzy threads spread over the bread (a time-lapse, the 4-DAY clock small), its edge red-traced: GROWING", render: (t) => shotThreads(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["pip", "dish"], scene: "zoom", label: "CLOSE-UP: Pip: Um... so it grows, with no moving at all? (thinking; the dish in a round panel)", render: (t) => shotPipGrow(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["mould-spot"], scene: "zoom", label: "INSERT: the patch spreads to a new spot on the bread (red-traced): GROWING, REPRODUCING", render: (t) => shotSpot(t) + HUD(t) },
  { t0: cardOut("m101", "z108"), kind: "WIDE", subj: ["pip", "momo", "basil", "plant"], scene: "zoom", label: "WIDE: the trio by a potted plant on the sunny windowsill (SUGAR and PHOTOSYNTHESIS pop)", render: (t) => shotPlantWide(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 25 WIDE: the potted plant in the sun on the sill (closer), the trio on the floor in front; the shrink point is a leaf
const RWC = [1300, 625], RWZ = 1.5, RWS = [1180, 560];   // y 625: the SCIENCE banner sits above the frame, clear of the logo
function shotRideWide(t) { return corner(t, RWC, RWZ, RWS, { plant: 1 })
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 900, 1070, 400, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 590, 1065, 380, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 280, 1060, 360, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => W2S(RWC, RWZ, RWS, PLANTX + 60, SILL601 - 300);
// the riders in a clear water drop: the film behind, the trio, the rim and the shine in front
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]] })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]] })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
const raft = (t, x, y, h, o = {}) => dropBack02(x, y - h * .45, h * 1.75, h * .72) + crew(t, x, y, h, o) + dropFront02(x, y - h * .45, h * 1.75, h * .72);
// 26 MED: inside the leaf: the trio tiny in a water drop riding the stream (WHOOSH!); Momo: so green in here!
function shotRush(t, o = {}) { const base = leafIn601(t, { water: 1, light: .5 }) + streaks518(t, 520, 900, 1, 18, "#E8F8FF", 1400); if (o.bare) return base; const dx = 24 * Math.sin(t * 1.6);
  return base + raft(t, 960 + dx, 820, 270, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1500, 300, "WHOOSH!", { size: 70, d: 1.2, rot: 6 }) + say("r102", 960, 200, t, { maxW: 560 }); }
// 27 WIDE: inside the leaf: light pours in (LIGHT), the water stream flows in (WATER), carbon dioxide drifts in through a tiny opening
// (CARBON DIOXIDE); the drop small on the stream
function shotInputs(t) { const L = clamp((t - MK("rlight") + .2) / .6), W = clamp((t - MK("rwater") + .2) / 1.2), C = clamp((t - MK("rco2") + .2) / .8), u = ((t * .08) % 1);
  return leafIn601(t, { light: L, water: W, co2: C }) + (W > .5 ? TF(lerp(200, 1700, u), lerp(930, 520, u), 1, raft(t, 0, 0, 70, {})) : "")
    + partTag(t, MK("rlight") - .1, 420, 220, "LIGHT", "", "#B8860B", 600, 420) + partTag(t, MK("rwater") - .1, 520, 640, "WATER", "", "#1F6FB8", 560, 860)
    + partTag(t, MK("rco2") - .1, 1400, 960, "CARBON DIOXIDE", "", "#5A6A7C", 1420, 760); }
// 28 INSERT: the three meet in the green and a glowing SUGAR forms
function shotMake(t) { const t0 = gapCut("r103", "r104"), m = eio(clamp((t - t0 - .2) / 2.0)), S = clamp((t - MK("rsugar") + .3) / 1.0);
  const tag = (x0, y0, txt, col) => partTag(t, t0, lerp(x0, 760 + (x0 - 760) * .45, m), lerp(y0, 470 + (y0 - 470) * .45, m), txt, "", col);
  return leafIn601(t, { light: .6, sugar: S }) + `<rect width="1920" height="1080" fill="#0E3A12" opacity=".15"/>` + tag(330, 220, "LIGHT", "#B8860B") + tag(330, 800, "WATER", "#1F6FB8") + tag(1230, 800, "CARBON DIOXIDE", "#5A6A7C")
    + chipA(t, MK("rsugar") + .1, 760, 700, "SUGAR", 64, P.sun); }
// 29 WIDE: sugar pieces stream along the leaf towards a new bud and a flower (in a round panel at the right): TO GROW, TO REPRODUCE
function shotFlow(t) { return leafIn601(t, { light: .4, flow: 1 }) + roundPanel(1500, 520, 270, TF(1500, 520, 1, budPanel601(t)), "#E8F6FF", "bp601")
    + chipA(t, MK("rgives") - .1, 560, 900, "ENERGY", 52, P.sun) + chipA(t, MK("rgrow") - .1, 1500, 860, "TO GROW", 46, "#fff", "#2FA65A") + chipA(t, MK("rrepro") - .1, 1500, 970, "TO REPRODUCE", 46, "#fff", "#8B5CF6"); }
// 30 TWO-SHOT: Basil and Pip big beside a glowing sugar piece; Basil: a plant makes its own lunch. Noted.
function shotLunch(t) { return leafIn601(t, { light: .5, water: 1 }) + `<rect width="1920" height="1080" fill="#0E3A12" opacity=".2"/>` + TF(1440, 640, 3.2 + .1 * Math.sin(t * 3), sugar601(1, 1))
    + stageCast("pip", 300, 1000, 440, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 720, 1006, 470, t, { look: 2, shadow: false, poses: [[0, "thinking"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + say("r106", 720, 180, t, { maxW: 520 }); }
// 31 MED: the trio wave goodbye from the drop in the stream (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = leafIn601(t, { water: 1, light: .4 }) + `<rect width="1920" height="1080" fill="#0E3A12" opacity=".15"/>`;
  if (o.bare) return base;
  return base + dropBack02(1000, 640, 560, 330) + stageCast("pip", 700, 860, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 860, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1300, 862, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + dropFront02(1000, 640, 560, 330) + say("r107", 960, 200, t, { maxW: 520 }); }
// back to size: the trio by the plant on the windowsill
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return corner(t, RWC, RWZ, RWS, { plant: 1 }) + stageCast("pip", 280, 1060, 360, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 590, 1065, 380, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 900, 1070, 400, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the potted plant in the sun; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["plant-sill", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the potted plant in the sun on the windowsill; the trio; Heart: Shrink down, everyone, and ride into a leaf!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a leaf */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a leaf of the potted plant` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio tiny in a water drop riding the stream inside the leaf (WHOOSH!); Momo: Ooh! It's so green in here!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["leaf-inputs"], scene: "ride", label: "WIDE: inside the leaf: light pours in, the water stream flows in, carbon dioxide drifts in through a tiny opening: LIGHT · WATER · CARBON DIOXIDE", away: 1, render: (t) => shotInputs(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["sugar-forms"], scene: "ride", label: "INSERT: the three labels meet in the green; a glowing SUGAR forms", away: 1, render: (t) => shotMake(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["sugar-flow", "bud"], scene: "ride", label: "WIDE: sugar pieces stream along the leaf towards a new bud and a flower: ENERGY, TO GROW, TO REPRODUCE", away: 1, render: (t) => shotFlow(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "pip", "sugar"], scene: "ride", label: "TWO-SHOT: Basil and Pip beside a glowing sugar piece; Basil: A plant makes its own lunch. Noted.", away: 1, render: (t) => shotLunch(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio wave goodbye in the water drop; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size by the windowsill */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [1000, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size by the windowsill` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "plant-back"], scene: "ride", label: "WIDE: back to size: the trio by the potted plant on the windowsill", render: (t) => shotBackSize(t) + HUD(t) },
];
