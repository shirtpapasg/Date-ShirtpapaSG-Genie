// s2.js: P5 EP23 Explained "Which Spoon Lights the Bulb?" (10 Dec 2026): ZOOM IN! (the circuit tester big: a battery, a bulb and wires, with a
// gap (CIRCUIT TESTER pops), each part lit as it is said; a nail clipped into the gap: the bulb lights, the flow dashes run round; the trio by
// a big tester and the canteen spoon tray: ZOOM IN! (the dive into the gap, MOVE 1); the steel spoon: the bulb lights up; a copper wire, an iron
// nail, a paper clip: each lights it; the plastic spoon: dark, and a rubber band, a wooden stick, a cloth strip and a glass marble: all dark
// (PLASTIC pops); Pip: only the metal ones light it! (METAL pops); the conductors sorted together, lit (ELECTRICAL CONDUCTOR pops)) and THE RIDE
// (the Spark Zap shrink into the steel spoon in the gap (MOVE 2); the trio ride a gold flow dash along the steel (WHOOSH!; Momo: the spoon is
// like a bridge!); the whole loop lit, the dashes round it: CLOSED CIRCUIT; the steel spoon out, the plastic spoon in (CLUNK!): every dash
// stops at once: OPEN; inside the plastic: the dash stuck, grey (ELECTRICAL INSULATOR pops); Basil and Pip by the plastic wall: No way
// through. Noted.; Pip: time to go! (they wave); the Spark Zap POP! back to the stage).
// Electricity drawn as the textbook does: flow dashes ONLY in a closed circuit, stopping everywhere at once when the circuit opens; no sparks,
// no flames; nobody touches a socket. Camera moves: the two.
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electricity

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: a warm cream ground: the circuit tester big, each part lit as it is said (BATTERY, BULB, WIRES, GAP); CIRCUIT TESTER pops
const ZT = { x: 820, y: 600, k: .95 };
function shotParts(t) { const h = (m) => clamp((t - MK(m) + .15) / .3);
  return softGround("#FFF1DC", "#FFFFFF", 151) + TF(ZT.x, ZT.y, ZT.k, tester523(t, { hi: { batt: h("zbatt"), bulb: h("zbulb"), wires: h("zwires") * (1 - h("zgap")), gap: h("zgap") } }))
    + chipA(t, MK("zbatt") - .1, 300, 980, "BATTERY", 46, "#fff", "#2F5F88") + chipA(t, MK("zbulb") - .1, 1180, 190, "BULB", 46, "#fff", "#2F5F88")
    + chipA(t, MK("zwires") - .1, 1420, 560, "WIRES", 46, "#fff", "#2F5F88") + chipA(t, MK("zgap") - .1, 1320, 950, "GAP", 52, P.sun); }
// 16 INSERT: a deep blue ground: an iron nail clipped into the gap: the bulb lights, the flow dashes run round: LIGHTS = FLOWS
function shotClip(t) { const c = clamp((t - MK("zclip") + .1) / .4), on = clamp((t - MK("zlights") + .15) / .3);
  return softGround("#173A6A", "#24508A", 161) + TF(860, 600, .95, tester523(t, { halo: 1, obj: "nail", loose: 1 - c, lit: on, flow: on > .5 ? 1 : 0 }))
    + sfxWord(t, MK("zclip") + .2, 1400, 900, "CLIP!", { size: 64, d: 1.2, rot: 8 })
    + chipA(t, MK("zlights") - .1, 1480, 340, "BULB LIGHTS", 46, P.sun) + chipA(t, MK("zflows") - .1, 1480, 460, "ELECTRICITY FLOWS", 42, "#fff", "#7A4A00"); }
// 17 WIDE: the stage: a big tester on a table at the right, the canteen spoon tray beside it; the trio at the left; ZOOM IN!
const BT = { x: 1240, y: 760, k: .62 };                    // the big tester's middle on the table
const BGAP = () => tAt523(BT.x, BT.y, BT.k, GAP523[0], GAP523[1]);
const table523 = () => `<rect x="${BT.x - 470}" y="${BT.y + 196}" width="940" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/><rect x="${BT.x - 430}" y="${BT.y + 236}" width="26" height="120" fill="#7E4F27"/><rect x="${BT.x + 404}" y="${BT.y + 236}" width="26" height="120" fill="#7E4F27"/>`;
function shotTestWide(t, o = {}) { const s = bg("daystage") + table523() + TF(BT.x, BT.y, BT.k, tester523(t, o.tester || {})) + TF(1610, BT.y + 150, .36, spoonTray523(o.trayO || {}));
  if (o.bare) return s;
  return s + stageCast("pip", 170, 1040, 300, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) }) + stageCast("momo", 420, 1045, 315, t, { poses: o.mp || [[0, "surprised"]], look: 3 })
    + stageCast("basil", 680, 1050, 330, t, { poses: o.bp || [[0, "thinking"]], look: 3 }); }
// 18 INSERT (after the dive): the steel spoon in the gap: the bulb lights up (a pale ground)
function shotSteel(t, o = {}) { const on = 1;   /* fix 12 Dec: the spoon is clipped in from the first frame, so the bulb is lit from the first frame (it waited for "up") */
  return softGround("#EAF4FF", "#FFFFFF", 181) + TF(860, 600, .95, tester523(t, { obj: "steel", lit: on, flow: on > .5 ? 1 : 0 }))
    + (o.bare ? "" : chipA(t, MK("zsteel") - .1, 1460, 940, "STEEL SPOON", 48, "#fff", "#4A525C") + sfxWord(t, MK("zup") - .3, 1450, 300, "GLOW!", { size: 76, d: 1.2, rot: -6 })); }
// 19 INSERT: a deep navy ground: three small testers side by side: a copper wire, an iron nail, a paper clip: each bulb lights as it is said
function shotThree(t) { const ks = ["copper", "nail", "clip"], ms = ["zcopper", "ziron", "zpaper"], nm = ["COPPER WIRE", "IRON NAIL", "PAPER CLIP"];
  return softGround("#141E46", "#22306A", 191) + ks.map((k, i) => { const on = clamp((t - MK(ms[i]) + .1) / .3), x = 330 + i * 630;
    return TF(x + 20, 560, .56, tester523(t, { obj: k, lit: on, flow: on > .5 ? 1 : 0 })) + chipA(t, MK(ms[i]) - .1, x, 900, nm[i], 40, "#fff", "#7A3A14"); }).join("")
    + chipA(t, MK("ztoo") - .1, 960, 1010, "THEY LIGHT IT TOO!", 46, P.sun); }
// 20 INSERT: a pale grey ground: the plastic spoon in the gap: dark; a tray of four more (rubber band, wooden stick, cloth strip, glass
// marble), a dark bulb beside each: ALL DARK (PLASTIC pops)
function shotDark(t) { const ks = ["band", "stick", "cloth", "marble"], ms = ["zrub", "zwood", "zcloth", "zglass"];
  let s = softGround("#EEF0F4", "#FFFFFF", 201) + TF(560, 560, .78, tester523(t, { obj: "plastic", lit: 0 })) + chipA(t, MK("zdark") - .1, 560, 960, "DARK", 52, "#fff", "#2B2B33");
  ks.forEach((k, i) => { const a = clamp((t - MK(ms[i]) + .15) / .3), y = 330 + i * 160;
    if (a > 0) s += OP(a, TF(1230 + (i % 2) * 430, 470 + Math.floor(i / 2) * 320, .36, tester523(t, { obj: k, lit: 0 }))); });   /* fix 12 Dec: each in its own small tester (no bulb without a circuit) */
  return s + chipA(t, MK("zall") - .1, 1400, 1010, "ALL DARK", 50, P.sun); }
// 21 CLOSE-UP: Pip big at the left (only the metal ones light it!); a panel of the four metal objects, each with a lit bulb (a deep green ground)
function shotPipMetal(t) { const ks = ["steel", "copper", "nail", "clip"];
  return softGround("#1E5A3A", "#2E7A4E", 211) + `<g filter="url(#drop)"><rect x="1010" y="380" width="760" height="560" rx="30" fill="#FFF8EA"/></g>`
    + ks.map((k, i) => TF(1210 + (i % 2) * 370, 535 + Math.floor(i / 2) * 270, .33, tester523(t, { obj: k }))).join("")   /* fix 12 Dec: each metal lights a bulb in its own small tester */
    + stageCast("pip", 520, 1420, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("z107") - .15, "sit"], [LB("z107") + .1, "cheer"]] }) + say("z107", 1180, 210, t, { maxW: 560 }); }
// 22 INSERT: a warm sand ground: the metal objects sorted together under a big lit bulb: CURRENT FLOWS THROUGH (ELECTRICAL CONDUCTOR pops)
function shotConductors(t) { const ks = ["steel", "copper", "nail", "clip", "foil"].slice(0, 4);
  let s = softGround("#FBE6C4", "#FFFFFF", 221) + TF(960, 330, .5, tester523(t, { obj: "steel" })) + `<path d="M260 700 H1660" stroke="#A9703C" stroke-width="30" stroke-linecap="round"/>`;   /* fix 12 Dec: the lit bulb in a tester, not floating */
  ks.forEach((k, i) => { s += TF(360 + i * 400, 620, .95, OBJ523[k].draw(), -10); });
  return s + chipA(t, MK("zcurrent") - .1, 960, 840, "ELECTRIC CURRENT FLOWS THROUGH", 44, "#fff", "#7A4A00"); }
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the circuit tester, each part lit (CIRCUIT TESTER pops) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["tester-parts"], scene: "zoom", label: "INSERT: the circuit tester big: a battery, a bulb and wires, with a gap; each part lit as it is said (CIRCUIT TESTER pops)", render: (t) => shotParts(t) + HUD(t) },
  /* 16 INSERT: a nail clipped into the gap: the bulb lights, the dashes run round */
  { t0: kwCut("z101", "z102", "kwct"), kind: "INS", subj: ["tester-clip"], scene: "zoom", label: "INSERT: an iron nail clipped into the gap (CLIP!): the bulb lights, the flow dashes run round the loop: BULB LIGHTS, ELECTRICITY FLOWS", render: (t) => shotClip(t) + HUD(t) },
  /* 17 WIDE: the trio by the big tester and the canteen spoon tray; Heart: Let's test the canteen spoons. ZOOM IN! */
  { t0: gapCut("z102", "z103"), kind: "WIDE", subj: ["pip", "momo", "basil", "tester-table"], scene: "zoom", label: "WIDE: the stage: the trio by a big circuit tester on a table and the canteen spoon tray; Heart: Let's test the canteen spoons. ZOOM IN!", render: (t) => shotTestWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the tester's gap */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["tester-gap"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the tester's gap",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [gx, gy] = BGAP();
      return zoomThrough(u, gx, gy, shotTestWide(t, { bare: 1 }), shotSteel(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["tester-steel"], scene: "zoom", label: "INSERT: the steel spoon in the gap: the bulb lights up, the dashes run round (GLOW!)", render: (t) => shotSteel(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["testers-three"], scene: "zoom", label: "INSERT: three small testers: a copper wire, an iron nail, a paper clip: each bulb lights as it is said", render: (t) => shotThree(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["tester-plastic", "dark-four"], scene: "zoom", label: "INSERT: the plastic spoon in the gap: DARK; a rubber band, a wooden stick, a cloth strip, a glass marble: ALL DARK (PLASTIC pops)", render: (t) => shotDark(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["pip", "metals"], scene: "zoom", label: "CLOSE-UP: Pip: Um... only the metal ones light it! (the four metal objects beside him, each bulb lit; METAL pops)", render: (t) => shotPipMetal(t) + HUD(t) },
  { t0: kwCut("z107", "z108", "kwmet"), kind: "INS", subj: ["conductors"], scene: "zoom", label: "INSERT: the metal objects together under a big lit bulb: ELECTRIC CURRENT FLOWS THROUGH (ELECTRICAL CONDUCTOR pops)", render: (t) => shotConductors(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 25 WIDE: the stage: the big tester with the steel spoon in its gap (lit, the dashes running); the trio
function shotRideWide(t) { return shotTestWide(t, { tester: { obj: "steel" }, trayO: { steel: 0 }, pp: [[0, "pointing"]], mp: [[0, "surprised"]], bp: [[0, "surprised"]] }); }
// drawn nearest the shrink point last-first: the kit sends the riders in that order
const ridePt = () => BGAP();
function crew(t, x, y, h, o = {}) { const bob = o.still ? 0 : 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], look: o.look || 0 })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], look: o.look || 0 })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], look: o.look || 0, ...(o.bo || {}) }); }
// 26 MED: inside the steel spoon: the trio ride a gold flow dash along the silver bridge (WHOOSH!); Momo: the spoon is like a bridge!
function shotBridge(t, o = {}) { const base = micro523(t) + TF(0, 760, 1, spoonBridge523(t, {})); if (o.bare) return base; const dx = 20 * Math.sin(t * 1.6);
  return base + TF(960 + dx, 700, 1, dash523(520)) + crew(t, 960 + dx, 676, 270, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .2, 1540, 330, "WHOOSH!", { size: 72, d: 1.2, rot: 8 }) + say("r102", 960, 220, t, { maxW: 560 }); }
// 27 WIDE: the whole loop lit (a night ground): the dashes running round, through the steel, across the gap: CLOSED CIRCUIT
function shotLoop(t) { return softGround("#101A3A", "#1C2A5A", 271) + TF(900, 590, .95, tester523(t, { halo: 1, obj: "steel", speed: 1.4 }))
    + chipA(t, MK("rflows") - .1, 1480, 240, "THROUGH THE STEEL", 42, "#fff", "#4A525C") + chipA(t, MK("rgap") - .1, 1480, 360, "ACROSS THE GAP", 42, "#fff", "#4A525C")
    + chipA(t, MK("rclosed") - .1, 960, 1000, "CLOSED CIRCUIT", 52, P.sun); }
// 28 INSERT: a pale blue ground: the steel spoon slides out, the plastic spoon in (CLUNK!): every dash stops at once, grey: OPEN
function shotSwap(t) { const ts = MK("rswap") - .1, out = clamp((t - ts) / .45), inn = clamp((t - ts - .55) / .45), frozen = ts * 140;
  const mid = (k) => (tips523(k)[0] + tips523(k)[1]) / 2, lift = (k, u) => TF(mid(k), GAP523[1] - 300 * u, 1, OBJ523[k].draw());
  let tester;
  // closed: lit, flowing; then fix 12 Dec: every dash stops at once, then fades away (no frozen grey dashes left on the open circuit)
  const dA = 1 - clamp((t - ts - .35) / .5);
  if (t < ts) tester = tester523(t, { obj: "steel" });
  else if (t < ts + .55) tester = tester523(t, { obj: null, still: frozen, lit: 0, dashA: dA }) + (out < 1 ? lift("steel", eio(out)) : "");   // the steel out: every dash stops at once
  else if (inn < 1) tester = tester523(t, { obj: null, still: frozen, lit: 0, dashA: dA }) + lift("plastic", 1 - eio(inn));  // the plastic in
  else tester = tester523(t, { obj: "plastic", still: frozen, lit: 0, dashA: dA });
  return softGround("#E4F1FF", "#FFFFFF", 281) + TF(860, 600, .95, tester) + sfxWord(t, ts + 1.0, 1440, 840, "CLUNK!", { size: 70, d: 1.2, rot: -8 })
    + chipA(t, MK("rstops") - .1, 1460, 250, "THE FLOW STOPS", 46, "#fff", "#2B2B33") + chipA(t, MK("rstops") + .5, 1460, 370, "EVERYWHERE AT ONCE", 40, P.sun); }
// 29 INSERT: inside the plastic spoon: the orange wall, the trio's dash stuck and grey, the specks still: NO FLOW (ELECTRICAL INSULATOR pops)
const STILL = 3.1;
function shotStuck(t) { return micro523(t, { still: STILL }) + TF(0, 760, 1, spoonBridge523(t, { mat: "plastic", still: STILL }))
    + TF(960, 700, 1, dash523(520, { still: 1 })) + crew(t, 960, 676, 270, { still: 1, pp: [[0, "surprised"]], mp: [[0, "surprised"]], bp: [[0, "thinking"]] })
    + chipA(t, gapCut("r104", "r105") + .3, 1560, 560, "PLASTIC", 50, "#fff", "#B5520E") + chipA(t, MK("rcannot") - .1, 960, 1010, "CURRENT CANNOT FLOW", 46, "#fff", "#B5520E"); }
// 30 TWO-SHOT: Basil and Pip big on the stuck grey dash in front of the plastic wall (an orange ground); Basil: No way through. Noted.
function shotNoWay(t) { return `<rect width="1920" height="1080" fill="#FF8A2A"/><path d="M0 0 H1920 V220 Q960 150 0 220Z" fill="#FFA65A"/><path d="M0 860 Q960 790 1920 860 V1080 H0Z" fill="#E06E14"/>`
    + `<path d="M-40 300 Q960 240 1960 300" stroke="#FFFFFF" stroke-width="14" fill="none" opacity=".45"/>` + TF(860, 960, 1.6, dash523(700, { still: 1 }))
    + stageCast("pip", 560, 930, 520, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 1050, 934, 560, t, { flip: true, look: -2, shadow: false, poses: [[0, "thinking"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + say("r106", 1320, 240, t, { maxW: 520 }); }
// 31 MED: the trio wave goodbye from the stuck dash (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = micro523(t, { still: STILL }) + TF(0, 820, 1, spoonBridge523(t, { mat: "plastic", still: STILL }));
  if (o.bare) return base;
  return base + TF(1000, 760, 1, dash523(620, { still: 1 })) + stageCast("pip", 700, 736, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 736, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1300, 738, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the big tester (the plastic spoon in its gap: dark, no dashes)
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return shotTestWide(t, { tester: { obj: "plastic" }, trayO: { steel: 0, plastic: 0 }, pp: [[0, "cheer"]], mp: [[0, "cheer"]], bp: [[0, "surprised"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the big tester, the steel spoon in the gap, lit; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["tester-steel", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big tester with the steel spoon in its gap, lit, the dashes running; the trio; Heart: Shrink down, everyone, and ride the electricity through the steel spoon!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio into the steel spoon in the gap */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotBridge(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the steel spoon in the gap` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: inside the steel spoon: the trio ride a gold flow dash along the silver bridge (WHOOSH!); Momo: Ooh! The spoon is like a bridge!", away: 1, render: (t) => shotBridge(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["loop"], scene: "ride", label: "WIDE: the whole loop lit: the dashes running round, through the steel, across the gap: CLOSED CIRCUIT", away: 1, render: (t) => shotLoop(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["swap"], scene: "ride", label: "INSERT: the steel spoon out, the plastic spoon in (CLUNK!): every dash stops at once, grey: THE FLOW STOPS, EVERYWHERE AT ONCE", away: 1, render: (t) => shotSwap(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "MED", subj: ["pip", "momo", "basil", "stuck"], scene: "ride", label: "MEDIUM: inside the plastic spoon: the trio's dash stuck and grey, the specks still: CURRENT CANNOT FLOW (ELECTRICAL INSULATOR pops)", away: 1, render: (t) => shotStuck(t) + HUD(t) },
  { t0: kwCut("r105", "r106", "kwins"), kind: "TWO", subj: ["basil", "pip"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the stuck grey dash before the orange plastic wall; Basil: No way through. Noted.", away: 1, render: (t) => shotNoWay(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "stuck"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the stuck dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big tester, the plastic spoon in its gap, dark", render: (t) => shotBackSize(t) + HUD(t) },
];
