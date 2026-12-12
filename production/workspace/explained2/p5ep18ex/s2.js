// s2.js: P5 EP18 Explained: ZOOM IN! (the kitchen: a leaf dropped into a beaker of warm water (PLINK!); the beaker close, tiny bubbles on the
// leaf (mostly its underside); the dive onto the leaf (MOVE 1); the leaf surface: TINY OPENINGS (red-traced; pops); one tiny opening close in a
// round panel: an OXYGEN arrow in, a CARBON DIOXIDE arrow out (arrows and words: a gas is never drawn as if seen; CARBON DIOXIDE pops); Momo:
// like tiny doors?; the goldfish side view, the gill cover lifted in a cut-away: GILL COVER, GILLS (pops)) and THE RIDE THROUGH A FISH (the
// Flow Rush shrink at the open mouth of a goldfish in a tank on the counter; in through the mouth (GLUG!; Basil: politely); over the red
// feathery gills (SWOOSH!); one gill close: DISSOLVED OXYGEN from the water into the gill (a green arrow; pops), CARBON DIOXIDE out into the
// water (a purple arrow); Pip and Momo: the oxygen was hiding in the water!; out under the gill cover (WHOOSH!); in the tank outside the fish
// (Momo: bubbly! time to go!, then they wave); the Flow Rush POP! back to the kitchen). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems (P5 EP15-21)
const TRT = "water";  // its tint: the pale blue "water" tint (a fish's water)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ovalTrace = (x, y, rx, ry) => `M${x - rx} ${y} A${rx} ${ry} 0 1 0 ${x + rx} ${y} A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the kitchen counter: a beaker of warm water; a leaf drops in (PLINK!); the trio round it (kept out of the shelf corner)
const BKW18 = { x: 1000, y: GY + 10, k: 1.0 };
const leafDrop = (t) => t < MK("zdrop") - .65 ? -1 : clamp((t - MK("zdrop") + .65) / .7);   /* the leaf appears just above the rim and drops in (PLINK!) */
function shotBeakerWide(t) { return bg("kitchen518") + TF(BKW18.x, BKW18.y, BKW18.k, beaker518(t, { drop: leafDrop(t), bub: 0 }))
    + stageCast("pip", 330, GY, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 620, GY + 5, 350, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 1480, GY + 10, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 })
    + sfxWord(t, MK("zdrop") + .3, 1320, 420, "PLINK!", { size: 60, d: 1.1, rot: 8 }) + chip(t, MK("zwarm") - .1, 1000, 470, "WARM WATER", 44, "#fff", "#C2410C"); }
// 16 INSERT: the beaker close on a pale sun ground: tiny bubbles appear on the leaf (mostly its underside): TINY BUBBLES, WHERE FROM?
const BC = { x: 760, y: 1050, k: 2.0 };
const zoomPt = () => [BC.x - 10 * BC.k, BC.y - 150 * BC.k];
function shotBeakerClose(t, o = {}) { const b = o.bare ? 1 : clamp((t - MK("zbub") + .3) / 1.0);
  const s = plainBackdrop({ c0: "#FFF8E2", c1: "#F6DFA8" }) + TF(BC.x, BC.y, BC.k, beaker518(t, { drop: 1, bub: b }));
  if (o.bare) return s;
  return s + chip(t, MK("zbub") - .1, 1450, 520, "TINY BUBBLES", 52, "#fff", "#2F5F88") + chip(t, MK("zwhere") - .1, 1450, 660, "WHERE FROM?", 52, P.sun)
    + leadA(t, MK("zbub") - .1, 1250, 540, BC.x + 60, BC.y - 150 * BC.k + 60); }
// 17 INSERT: the leaf surface magnified: the cells, the TINY OPENINGS (three red-traced; TINY OPENINGS pops), IN AND OUT
function shotLeaf(t, o = {}) { const s = leafSurf518(t, { bubble: o.bare ? 0 : clamp((t - MK("move") - .8) / 1.2) }); if (o.bare) return s;
  return s + [OPEN518[1], OPEN518[3], OPEN518[4]].map(([x, y], i) => LAB(redTrace(ovalTrace(x, y, 80, 64), clamp((t - MK("kwto") + .1 - i * .25) / .7), 9))).join("")
    + chip(t, MK("zgases") - .1, 1000, 500, "GASES MOVE", 46, "#fff", "#2E6A2A") + chip(t, MK("zin") - .1, 1000, 610, "IN AND OUT", 46, P.sun); }
// 18 INSERT: one tiny opening close in a round panel (a deep navy ground: never the look of 17): an OXYGEN arrow in, a CARBON DIOXIDE arrow out
const OPK = .72;
function shotOpening(t) { const ox = clamp((t - MK("zoxy") + .2) / .6), co = clamp((t - MK("kwco2") + .2) / .6);
  return softGround("#1E2A5A", "#2E3E7E", 181) + roundPanel(720, 560, 440, TF(720 - 960 * OPK, 560 - 560 * OPK, OPK, opening518(t, { ox, co })), "#4E9A32", "op518")
    + chip(t, MK("zoxy") - .1, 1490, 500, "OXYGEN IN", 50, "#fff", OXC518) + chip(t, MK("kwco2") - .1, 1490, 630, "CARBON DIOXIDE OUT", 42, "#fff", COC518)
    + chip(t, MK("zthrough") - .1, 1490, 760, "THROUGH A TINY OPENING", 36, P.sun); }
// 19 CLOSE-UP: Momo (delighted: tiny doors?), the leaf surface in a round panel beside her (a plum ground)
function shotMomoDoors(t) { return softGround("#5A2A5A", "#7A4A7E", 191) + roundPanel(1380, 600, 300, TF(1380 - 960 * .55, 600 - 540 * .55, .55, leafSurf518(t, {})), "#6FBF4A", "md518")
    + stageCast("momo", 600, 1420, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("z105") - .15, "sit"], [LB("z105") + .1, "cheer"]] }) + say("z105", 1100, 180, t, { maxW: 600 }); }
// 20 INSERT: the goldfish side view on a pale aqua ground; the gill cover lifted in a cut-away: GILL COVER, GILLS (pops)
const GF = { x: 840, y: 600, k: 2.0 };
function shotFishCut(t) { const cut = clamp((t - MK("zcover") + .3) / .8);
  return plainBackdrop({ c0: "#EAF8F6", c1: "#BFE6E0" }) + TF(GF.x, GF.y, GF.k, goldfish518(t, { cut }))
    + chip(t, MK("zfish") - .1, 840, 170, "A GOLDFISH", 48, "#fff", "#E8650F")
    + chip(t, MK("zcover") - .1, 1500, 360 + 120, "GILL COVER", 46, P.sun) + leadA(t, MK("zcover") - .1, 1330, 490, GF.x + 95 * GF.k, GF.y - 50 * GF.k)
    + leadA(t, MK("kwgills") - .1, 1330, 860, GF.x + 44 * GF.k, GF.y + 20 * GF.k); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the kitchen counter: a leaf dropped into a beaker of warm water (PLINK!) */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "beaker"], scene: "zoom", label: "WIDE: the kitchen counter: a leaf dropped into a beaker of warm water (PLINK!); the trio round it; Heart: First, a plant. Drop a leaf into warm water.", render: (t) => shotBeakerWide(t) + HUD(t) },
  /* 16 INSERT: the beaker close: tiny bubbles on the leaf */
  { t0: gapCut("z101", "z102"), kind: "INS", subj: ["beaker-bubbles"], scene: "zoom", label: "INSERT: the beaker close (a pale sun ground): tiny bubbles appear on the leaf, mostly its underside: TINY BUBBLES, WHERE FROM?; Heart: ZOOM IN!", render: (t) => shotBeakerClose(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the leaf */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["leaf"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the leaf",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, shotBeakerClose(t, { bare: 1 }), shotLeaf(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["leaf-surface"], scene: "zoom", label: "INSERT: the leaf surface magnified: the cells and the TINY OPENINGS (three red-traced; TINY OPENINGS pops), a bubble at one: GASES MOVE IN AND OUT", away: 1, render: (t) => shotLeaf(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwto"), kind: "INS", subj: ["one-opening"], scene: "zoom", label: "INSERT: one tiny opening close in a round panel (a navy ground): an OXYGEN arrow in, a CARBON DIOXIDE arrow out (CARBON DIOXIDE pops): THROUGH A TINY OPENING", away: 1, render: (t) => shotOpening(t) + HUD(t) },
  { t0: kwCut("z104", "z105", "kwco2"), kind: "CU", subj: ["momo", "leaf-surface"], scene: "zoom", label: "CLOSE-UP: Momo: Ooh! Like tiny doors on a leaf? (the leaf surface in a round panel beside her)", render: (t) => shotMomoDoors(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["goldfish-gills"], scene: "zoom", label: "INSERT: a goldfish side view, the gill cover lifted in a cut-away: the red feathery gills under it: A GOLDFISH, GILL COVER (GILLS pops)", away: 1, render: (t) => shotFishCut(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the kitchen: a goldfish tank on the counter, one big goldfish in it, its mouth open; the trio at the left
const TNK18 = { x: 1270, y: GY + 10, w: 760, h: 500 }, BIGF = { x: 1210, y: GY + 10 - 260, k: .56 };
const tankWithFish = (t, o = {}) => TF(TNK18.x, TNK18.y, 1, tank518(t, TNK18.w, TNK18.h, { n: 0 })) + TF(BIGF.x, BIGF.y, BIGF.k, goldfish518(t, { open: .7 }));
function shotRideWide(t) { return bg("kitchen518") + tankWithFish(t)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 720, GY + 10, 350, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 450, GY + 5, 330, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, GY, 310, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [BIGF.x + 168 * BIGF.k, BIGF.y];
// 22 MED: in through the open mouth (GLUG!): the trio sliding in; Basil says it
function shotMouth(t, o = {}) { if (o.bare) return rideMouth518(t); const bob = 8 * Math.sin(t * 9);
  return rideMouth518(t) + stageCast("pip", 660, 820 + bob, 280, t, { noreact: true, shadow: false, poses: [[0, "surprised"]] })
    + stageCast("momo", 960, 820 - bob, 290, t, { noreact: true, shadow: false, poses: [[0, "cheer"]] })
    + stageCast("basil", 1260, 820 + bob, 310, t, { shadow: false, flip: true, poses: [[0, "thinking"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "arms_crossed"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 520, 330, "GLUG!", { size: 76, d: 1.2, rot: -8 }) + say("r102", 960, 230, t, { maxW: 560 })
    + chip(t, MK("rmouth") - .1, 960, 930, "IN THROUGH THE MOUTH", 42, "#fff", "#2F5F88"); }
// 23 WIDE: over the red feathery gills (SWOOSH!): the trio riding the water over the arches: RED AND FEATHERY
function shotGills(t) { const bob = 10 * Math.sin(t * 8);
  return rideGills518(t) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 700 + i * 260, 560 + bob * (i % 2 ? 1 : -1), 230, t, { noreact: true, shadow: false, flip: w === "basil", poses: [[0, i === 1 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, LA("r103") + .1, 960, 810, "SWOOSH!", { size: 72, d: 1.3, rot: -8 }) + chip(t, MK("rflows") - .1, 960, 160, "THE WATER FLOWS OVER THE GILLS", 40, "#fff", "#2F5F88")
    + chip(t, MK("rred") - .1, 960, 760, "RED AND FEATHERY", 48, "#fff", "#B5162E"); }
// 24 INSERT: one gill close (a deep water ground): DISSOLVED OXYGEN from the water into the gill (a green arrow; pops), CARBON DIOXIDE out of
// the gill into the water (a purple arrow): arrows and words only
function shotSwap(t) { const ox = clamp((t - MK("kwdo") + .2) / .6), co = clamp((t - MK("rco2") + .2) / .6);
  return rideSwap518(t, { ox, co }) + chip(t, MK("kwdo") - .1, 300, 330, "OXYGEN", 48, "#fff", OXC518) + chip(t, MK("rwater") - .1, 300, 450, "FROM THE WATER", 38, P.sun)
    + chip(t, MK("rco2") - .1, 1590, 560, "CARBON DIOXIDE", 44, "#fff", COC518) + chip(t, MK("rinto") - .1, 1590, 680, "INTO THE WATER", 38, P.sun); }
// 25 TWO: Pip (amazed: the oxygen was hiding in the water!) and Momo, on a blue water ground with streaks (not the gill)
function shotHide(t) { return `<rect width="1920" height="1080" fill="#1E5A8A"/>` + streaks518(t, 80, 1000, 1, 24, "#BFE6FF", 300)
    + stageCast("pip", 620, 1400, 1080, t, { look: 2, poses: [[0, "surprised"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "cheer"]] })
    + stageCast("momo", 1460, 1180, 640, t, { flip: true, look: -2, poses: [[0, "surprised"]], jump: [[LB("r105") + .1, 14]] }) + say("r105", 1150, 200, t, { maxW: 600 }); }
// 26 WIDE: out under the gill cover (WHOOSH!): the trio shooting out into the bright tank water
function shotCover(t) { const u = clamp((t - LA("r106")) / 2.4);
  return rideCover518(t) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, lerp(760, 1260, u) + i * 150, lerp(880, 940, u) - (i % 2) * 30, 200, t, { noreact: true, shadow: false, flip: false, poses: [[0, i === 1 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, LA("r106") + .1, 540, 780, "WHOOSH!", { size: 76, d: 1.3, rot: -8 }) + chip(t, MK("rcover") - .1, 700, 200, "OUT UNDER THE GILL COVER", 44, "#fff", "#C2530A"); }
// 27 MED: in the tank outside the fish: the trio on the gravel; Momo: bubbly! time to go! (then they wave)
function shotTankIn(t, o = {}) { if (o.bare) return rideTank518(t); const w0 = LB("r107") + .1;
  return rideTank518(t) + stageCast("pip", 820, 960, 330, t, { look: -2, poses: [[0, "sit"], ...waveOnce(w0 - .3)] })
    + stageCast("momo", 1150, 960, 340, t, { flip: true, look: -2, poses: [[0, "cheer"], [LA("r107") - .15, "sit"], [LB("r107") + .1, "waving"], [LB("r107") + 1.5, "sit"]] })
    + stageCast("basil", 1460, 962, 360, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r107", 1150, 300, t, { maxW: 520 }); }
// back to size: the trio at the kitchen counter by the tank
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("kitchen518") + tankWithFish(t) + stageCast("pip", 190, GY, 310, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 450, GY + 5, 330, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 720, GY + 10, 350, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
const SH_RIDE = () => [
  /* 21 WIDE (the ride opens on its wide): a goldfish tank on the kitchen counter; the trio */
  { t0: LA("r101") - .1, kind: "WIDE", subj: ["fish-tank", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the kitchen: a goldfish tank on the counter, one big goldfish in it, its mouth open; the trio; Heart: Shrink down, everyone, and ride the water through a fish!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the fish's open mouth */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotMouth(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the goldfish's open mouth` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "mouth"], scene: "ride", label: "MEDIUM: in through the open mouth (GLUG!): the trio sliding in; Basil: In through the mouth. Politely.", away: 1, render: (t) => shotMouth(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["gills-ride"], scene: "ride", label: "WIDE: over the red feathery gills (SWOOSH!): the trio riding the water over the gill arches: THE WATER FLOWS OVER THE GILLS, RED AND FEATHERY", away: 1, render: (t) => shotGills(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["gill-swap"], scene: "ride", label: "INSERT: one gill close: DISSOLVED OXYGEN from the water into the gill (a green arrow; pops); CARBON DIOXIDE out into the water (a purple arrow)", away: 1, render: (t) => shotSwap(t) + HUD(t) },
  { t0: gapCut("r104b", "r105"), kind: "TWO", subj: ["pip", "momo"], scene: "ride", label: "TWO-SHOT: Pip: Um... the oxygen was hiding in the water! (Momo beside him; a blue water ground)", away: 1, render: (t) => shotHide(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["gill-cover-out"], scene: "ride", label: "WIDE: out under the gill cover (WHOOSH!): the trio shooting out into the bright tank water", away: 1, render: (t) => shotCover(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "tank-inside"], scene: "ride", label: "MEDIUM: in the tank outside the fish: the trio on the gravel; Momo: Bubbly! Time to go! (then they wave)", away: 1, render: (t) => shotTankIn(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the kitchen */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotTankIn(t, { bare: 1 }), dst: shotBack, from: [1150, 700], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the kitchen` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "kitchen-back"], scene: "ride", label: "WIDE: back to size: the trio at the kitchen counter by the goldfish tank", render: (t) => shotBack(t) + HUD(t) },
];
