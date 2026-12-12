// s2.js: P6 EP3 Explained: ZOOM IN! (the trio by the potted sapling in the school garden: ZOOM IN on a leaf! (the dive into one green leaf,
// MOVE 1); the leaf close, its green glowing (CHLOROPHYLL pops): GREEN SUBSTANCE; light rays reaching the leaf, trapped in the green
// (PHOTOSYNTHESIS pops): TRAPS LIGHT, MAKES FOOD; card 1 (Momo); the leaf turned over: rows of tiny openings, one red-traced (TINY OPENINGS
// pops); Momo: tiny doors!; one tiny opening close: a CARBON DIOXIDE arrow in, an OXYGEN arrow out (both pop)) and THE RIDE UP THE STEM (the
// Flow Rush shrink into the sapling's soil, the roots and up the stem (MOVE 2, tint water: the README's P6 Ch 1 style); the trio on a water
// drop rising up the stem (WHOOSH!; Basil: going up with the water!); inside the leaf: the water arrives along a vein, CARBON DIOXIDE drifts in
// through a tiny opening; the green glows, SUGAR chips form, OXYGEN drifts out (FIZZ!); a sugar chip glowing: THE PLANT'S FOOD, oxygen out into
// the air; Pip and Momo by a sugar chip (Pip: made from water, air and light?); the trio wave (Basil: time to go!); the Flow Rush POP! back to
// the garden; card 2 (Pip)). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the README's style for P6 Ch 1 (a FLAG: TRANSITIONS.md has no P6 theme yet)
const TRT = "water";  // its tint: "water" (the ride goes up the stem with the water)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the garden (a closer angle than the welcome): Basil at the left of the sapling, Pip and Momo at the right; ZOOM IN on a leaf!
const ZC = [1180, 720], ZZ = 1.3, ZS = [960, 600];
const leafScr = () => W2S(ZC, ZZ, ZS, POT603[0] + SAPLEAF603[0] * SAPK, POT603[1] + SAPLEAF603[1] * SAPK);   // the leaf the dive goes into (the screen)
function shotSapWide(t, o = {}) { const P0 = (w) => W2S(ZC, ZZ, ZS, ...w), s = gdn(ZC, ZZ, ZS) + gProps(ZC, ZZ, ZS, t, { sap: { heap: 1, sun: o.sun || 0 }, bag: false });
  if (o.bare) return s;
  return s + stageCast("basil", ...P0(BAS), 380 * ZZ, t, { poses: [[0, "thinking"]], look: 3 })
    + stageCast("momo", ...P0([1450, 1016]), 370 * ZZ, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("pip", ...P0([1660, 1018]), 350 * ZZ, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
// 16 INSERT: a pale cream ground: one big leaf, its green glowing (CHLOROPHYLL pops): GREEN SUBSTANCE (a chip on a plain line)
function shotLeafGlow(t, o = {}) { const g = o.bare ? .6 : clamp((t - MK("zgreen") + .2) / .8);
  return softGround("#FFF8E0", "#FFFFFF", 161) + TF(900, 560, 1, leaf603(t, { L: 1250, glow: g }))
    + (o.bare ? "" : leadA(t, MK("kwchl") + 2.4, 1500, 880, 1180, 640) + chipA(t, MK("kwchl") + 2.4, 1500, 900, "GREEN SUBSTANCE: CHLOROPHYLL", 40, "#fff", "#2E7A28")); }
// 17 INSERT: a deep blue ground: light rays reaching the leaf, caught in the green (soft glints) (PHOTOSYNTHESIS pops): TRAPS LIGHT, MAKES FOOD
function shotLeafRays(t) { const r = clamp((t - LA("z103") + .3) / .6), tr = clamp((t - MK("ztrap") + .1) / .6);
  return softGround("#16324A", "#24506E", 171) + sunTex603(300, 150, 100, t, { halo: .6 }) + TF(1060, 660, .82, leaf603(t, { L: 1250, glow: .7, rays: r, trap: tr }))
    + chipA(t, MK("ztrap") - .1, 560, 990, "TRAPS LIGHT", 48, P.sun) + chipA(t, MK("zfood") - .1, 1320, 990, "SO THE LEAF CAN MAKE FOOD", 40, "#fff", "#2E7A28"); }
// 20 INSERT: a pale lilac ground: the leaf turned over (its paler underside): rows of tiny openings; one ringed in red (TINY OPENINGS pops)
const OPX = [1180, 470];   // the opening ringed (screen), on the leaf's underside
function shotUnder(t) { const turn = clamp((t - MK("zturn") + .1) / .5), r = clamp((t - MK("kwtiny") - .1) / .7);
  const leaf = turn < .5 ? leaf603(t, { L: 1250, glow: .4 }) : leaf603(t, { L: 1250, under: 1 });
  return softGround("#EFE8FA", "#FFFFFF", 201) + `<g transform="translate(900 560) scale(${n2(Math.max(.02, Math.abs(1 - 2 * turn)))} 1)">${leaf}</g>`
    + (turn >= 1 ? TF(OPX[0], OPX[1], 1, tinyOpenA603(0, 0, 1.6, 20, .6 + .4 * Math.sin(t * 1.6))) + LAB(redTrace(ringTrace(OPX[0], OPX[1], 105), r, 9)) : "")
    + leadA(t, MK("kwtiny") + 2.4, 1500, 860, OPX[0] + 70, OPX[1] + 80) + chipA(t, MK("kwtiny") + 2.4, 1500, 880, "TINY OPENINGS", 48, "#fff", "#5A3A8A"); }
// 21 CLOSE-UP: Momo (delighted: tiny doors!), one tiny opening close in a round panel beside her (a deep teal ground)
function shotMomoDoors(t) { return softGround("#0F4A5A", "#1E6A7A", 211) + roundPanel(1350, 650, 270, `<rect x="1080" y="380" width="540" height="540" fill="#86C66A"/>` + tinyOpenA603(1350, 650, 3.6, 0, .65 + .35 * Math.sin(t * 1.5)), "#86C66A", "md603")
    + stageCast("momo", 600, 1430, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("z105") - .15, "sit"], [LB("z105") + .1, "cheer"]] }) + say("z105", 1060, 170, t, { maxW: 520 }); }
// 22 INSERT: one tiny opening close (its own green ground): a CARBON DIOXIDE arrow in, an OXYGEN arrow out (CARBON DIOXIDE and OXYGEN pop)
function shotGases(t) { const co = clamp((t - MK("kwco2") - .1) / .8), ox = clamp((t - MK("kwox") - .1) / .8);
  return opening603(t, { co, ox }) + chipA(t, MK("zin") - .1, 400, 1010, "CARBON DIOXIDE: IN", 44, "#fff", COC518) + chipA(t, MK("zout") - .1, 1520, 1010, "OXYGEN: OUT", 46, "#fff", OXC518); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio by the sapling; Heart: Let's find out. ZOOM IN on a leaf! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "sapling"], scene: "zoom", label: "WIDE: the trio by the potted sapling in the garden; Heart: Let's find out. ZOOM IN on a leaf!", render: (t) => shotSapWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into one green leaf */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into one green leaf",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = leafScr();
      return zoomThrough(u, lx, ly, shotSapWide(t, { bare: 1 }), shotLeafGlow(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["leaf-glow"], scene: "zoom", label: "INSERT: the leaf close, its green glowing (CHLOROPHYLL pops): GREEN SUBSTANCE: CHLOROPHYLL", render: (t) => shotLeafGlow(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwchl"), kind: "INS", subj: ["leaf-rays"], scene: "zoom", label: "INSERT: light rays reaching the leaf, trapped in the green (a soft glow; PHOTOSYNTHESIS pops): TRAPS LIGHT, SO THE LEAF CAN MAKE FOOD", render: (t) => shotLeafRays(t) + HUD(t) },
  /* card 1 (Momo) here: s3.js msCard(0) */
  { t0: gapCut("m101b", "z104"), kind: "INS", subj: ["leaf-under"], scene: "zoom", label: "INSERT: the leaf turned over: its underside, rows of tiny openings, one ringed in red (TINY OPENINGS pops)", render: (t) => shotUnder(t) + HUD(t) },
  { t0: kwCut("z104", "z105", "kwtiny"), kind: "CU", subj: ["momo", "opening"], scene: "zoom", label: "CLOSE-UP: Momo: Ooh! Tiny doors! (delighted; one tiny opening close in a round panel)", render: (t) => shotMomoDoors(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["opening-gases"], scene: "zoom", label: "INSERT: one tiny opening close: a CARBON DIOXIDE arrow pointing in, an OXYGEN arrow pointing out (CARBON DIOXIDE and OXYGEN pop)", render: (t) => shotGases(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the garden: the sapling big in its pot at the right, the trio in a row at its left (Basil nearest); the shrink goes into the soil at
// the foot of the trunk (all three on one side, so no one hops across a face still standing: face_cover_scan)
const RC3 = [900, 800], RZ = 1.25, RS = [960, 640];
const soilScr = () => W2S(RC3, RZ, RS, POT603[0], POT603[1] - (POTH603 + 14) * SAPK);
function shotRideWide(t, o = {}) { const P0 = (w) => W2S(RC3, RZ, RS, ...w);
  return gdn(RC3, RZ, RS) + gProps(RC3, RZ, RS, t, { sap: { heap: o.back ? 0 : 1 }, bag: false })
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", ...P0([810, 1012]), 380 * RZ, t, { poses: o.bp || [[0, "surprised"]], look: 3, ...(o.bo || {}) })
    + stageCast("momo", ...P0([570, 1016]), 370 * RZ, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) })
    + stageCast("pip", ...P0([340, 1018]), 350 * RZ, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) }); }
// the riders on a clear water drop (the drop's film behind them, its rim in front)
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7), rx = h * 1.55, ry = h * .62, cy = y - h * .38;
  return dropBack02(n2(x), n2(cy), n2(rx), n2(ry))
    + stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) })
    + dropFront02(n2(x), n2(cy), n2(rx), n2(ry)); }
// 24 MED: inside the stem: the trio on a water drop rising (the walls rushing down past them); Basil: going up with the water!
function shotStem(t, o = {}) { const base = rideStem02(t, {}); if (o.bare) return base; const dx = 18 * Math.sin(t * 1.4);
  return base + crew(t, 960 + dx, 860, 300, { bp: [[0, "surprised"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + chipA(t, MK("rup") + .2, 960, 160, "UP THE STEM", 48, "#fff", "#1F6FB0") + say("r102", 1260, 330, t, { maxW: 460 }); }
// 25 WIDE: inside the leaf: the water arrives along a vein (the riders small on their drop); CARBON DIOXIDE drifts in through a tiny opening
function shotLeafIn(t) { const u = clamp((t - gapCut("r102", "r103")) / 4), x = lerp(260, 620, eio(u));
  return rideLeafIn603(t, { water: 1, co: clamp((t - MK("rco2") + .3) / .6) }) + crew(t, x, 930, 110, {})
    + chipA(t, MK("rwater") - .1, 560, 760, "WATER: FROM THE ROOTS", 42, "#fff", "#1F6FB0") + chipA(t, MK("rco2") - .1, 1380, 380, "CARBON DIOXIDE: FROM THE AIR", 40, "#fff", COC518); }
// 26 WIDE (closer, inside the leaf): the green glows, SUGAR chips form, OXYGEN drifts out through the tiny opening (FIZZ!)
function shotMake(t) { const g = clamp((t - MK("rtrap") + .2) / .6), sg = clamp((t - MK("rsugar") + .2) / 1.6), ox = clamp((t - MK("rox") + .2) / .6);
  return `<g transform="translate(-200 -180) scale(1.2)">${rideLeafIn603(t, { water: 1, co: 1, sugar: sg, ox })}</g>` + OP(g * (.45 + .15 * Math.sin(t * 4)), `<rect width="1920" height="1080" fill="url(#e603Glow)"/>`)
    + sfxWord(t, MK("rox") + .1, 1240, 860, "FIZZ!", { size: 80, d: 1.2, rot: 8 }) + chipA(t, MK("rtrap") - .1, 520, 160, "THE GREEN TRAPS THE LIGHT", 40, P.sun); }
// 27 INSERT: a deep green ground: one SUGAR chip big and glowing (THE PLANT'S FOOD); in a round panel at the right, oxygen drifting out of a
// tiny opening into the air
/* fix pass 12 Dec (audit: the panel empty for 3 s): a steady stream of oxygen leaves the opening from the first frame */
function shotFoodOut(t) { const ox = (ph) => { const u = (t * .45 + ph) % 1; return OP(Math.min(1, 3 * Math.sin(Math.PI * u)), TF(1410 + 40 * Math.sin(u * 6 + ph * 3), lerp(640, 330, u), 1, tag519("OXYGEN", 40))); };
  const sky = `<rect x="1100" y="260" width="620" height="620" fill="#CFEAFF"/><path d="M1100 700 Q1410 650 1720 700 V880 H1100Z" fill="#5FAE40" stroke="#2E7A22" stroke-width="6"/>` + tinyOpenA603(1410, 690, 1.6, 0, .7 + .3 * Math.sin(t * 2)) + ox(0) + ox(.5);
  return softGround("#1E5A2A", "#2E7A3A", 271) + glow519(560, 520, 360, .55 + .2 * Math.sin(t * 4)) + TF(560, 520, 2.6 + .05 * Math.sin(t * 3), sugar603(1))
    + roundPanel(1410, 570, 310, sky, "#CFEAFF", "fo603") + chipA(t, MK("rfood") - .1, 560, 860, "THE PLANT'S FOOD", 50, P.sun) + chipA(t, MK("rout") - .1, 1410, 960, "OXYGEN: OUT INTO THE AIR", 40, "#fff", OXC518); }
// 28 TWO-SHOT: Pip and Momo big inside the leaf beside a sugar chip; Pip amazed: so the food is made from water, air and light?
function shotPipSugar(t) { return `<g filter="url(#stB4)">${rideLeaf02(t, { food: .6 })}</g>` + glow519(1420, 560, 300, .5) + TF(1420, 560 + 10 * Math.sin(t * 2), 2.1, sugar603(1))
    + stageCast("pip", 520, 1080, 560, t, { look: 3, shadow: false, poses: [[0, "surprised"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "surprised"]] })
    + stageCast("momo", 960, 1080, 520, t, { look: 3, shadow: false, noreact: true, poses: [[0, "cheer"]] }) + say("r106", 760, 200, t, { maxW: 560 }); }
// 29 MED: the trio wave goodbye from their drop inside the leaf (2-3 swings); Basil: time to go. Hold on!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = `<g filter="url(#stB6)">${rideLeaf02(t, { food: 1 })}</g>` + `<rect width="1920" height="1080" fill="#1E5A2A" opacity=".25"/>`;
  if (o.bare) return base;
  return base + dropBack02(960, 820, 620, 260) + stageCast("pip", 640, 960, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0)] })
    + stageCast("momo", 960, 960, 340, t, { look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0 + .3)] })
    + stageCast("basil", 1280, 962, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] }) + dropFront02(960, 820, 620, 260) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio in the garden by the sapling
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return shotRideWide(t, { bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the sapling in its pot, the trio round it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["sapling", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the garden: the sapling in its pot, the trio in a row beside it; Heart: Shrink down, everyone, and ride up the stem into the leaf!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the soil at the foot of the trunk */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotStem(t, { bare: 1 }), at: soilScr(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}, water): the trio into the soil at the foot of the trunk, the roots and up the stem` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio tiny on a water drop rising up the stem (WHOOSH!); Basil: Whoa! We're going up with the water!", away: 1, render: (t) => shotStem(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["leaf-inside", "drop"], scene: "ride", label: "WIDE: inside the leaf: the water arrives along a vein (the riders small on their drop); CARBON DIOXIDE drifts in through a tiny opening", away: 1, render: (t) => shotLeafIn(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["leaf-make"], scene: "ride", label: "WIDE (closer): the green glows, SUGAR chips form, OXYGEN drifts out through the tiny opening (FIZZ!)", away: 1, render: (t) => shotMake(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["sugar", "oxygen-out"], scene: "ride", label: "INSERT: a sugar chip glowing: THE PLANT'S FOOD; oxygen drifting out of a tiny opening into the air", away: 1, render: (t) => shotFoodOut(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["pip", "momo", "sugar"], scene: "ride", label: "TWO-SHOT: Pip and Momo beside a sugar chip inside the leaf; Pip: Um... so the food is made from water, air and light?", away: 1, render: (t) => shotPipSugar(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio wave goodbye from their drop inside the leaf; Basil: Time to go. Hold on!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the garden */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [560, 640], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the garden` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "garden-back"], scene: "ride", label: "WIDE: back to size: the trio in the garden by the sapling", render: (t) => shotBackSize(t) + HUD(t) },
];
