// s2.js: P5 EP16 Explained: ZOOM IN! (first the whole respiratory system on a plain field: the outline of a head and chest, the nose, the
// windpipe and the two lungs, white arrows showing the way of a breath (RESPIRATORY SYSTEM pops); then the trio on the hilltop, Basil taking
// a deep breath, the dive onto his nose (MOVE 1); the nose lit and red-traced (NOSE pops): AIR IN, FILTERS, WARMS, MOISTENS; Momo: like a tiny
// air cleaner?; the windpipe lit and red-traced (WINDPIPE pops): BETWEEN THE NOSE AND THE LUNGS, the lungs light (LUNGS pops); the two lungs
// lit and red-traced: TWO LUNGS, ONE ON EACH SIDE OF THE CHEST) and THE RIDE ON A BREATH OF AIR (The Magic School Bus: the Flow Rush shrink
// into the nostril of a big model head on the picnic table; inside the nose: the hairs, dust caught on them (SNIFF!; Basil: very tidy);
// swept along on the air (WHOOSH!); MARK SENTENCE CARD 1 (Basil); down the windpipe (WHOOOSH!), into the lungs; the soft spongy lung (SQUISH!;
// Pip: so spongy); MARK SENTENCE CARD 2 (Pip); one tiny blood vessel beside the air: OXYGEN into the blood, CARBON DIOXIDE out (streams and
// arrows, never dots); the way out: up the windpipe and out through the nose; the sky outside the nose (Momo: time to go!); the Flow Rush
// POP! back to the hilltop). Camera moves: the two of the episode.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems (P5 EP15-21)
const TRT = "water";  // its tint: the pale blue "water" tint reads as air here (the "blood" tint is kept for the circulatory system)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 14: the whole respiratory system (a pale blue field): the outline, the nose, the windpipe, the lungs, the breath's white arrows; EVERY BREATH
function shotSystem(t) { const a = clamp((t - LA("z101") - .3) / 1.5);
  return plainBackdrop({ c0: "#F2F8FF", c1: "#C9DDF2" }) + TF(1060, 1040, 1.08, resp516(t, { air: a }))
    + chip(t, MK("zbreath") - .1, 440, 300, "EVERY BREATH", 46, "#fff", "#2F5F88") + leadA(t, MK("zbreath") - .1, 620, 300, 1000, 300); }
// 15 WIDE: the hilltop: the trio by the picnic table; Basil (his jar in his paws) takes a deep breath; Heart: ZOOM IN!
function zoomSrc(t) { return hillW() + stageCast("pip", 420, GY, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 720, GY, 340, t, { poses: [[0, "surprised"]], look: 3 })
  + basilJar(1180, GY + 30, 420, t, { cast: { flip: true, look: -3 } }); }
const zoomPt = () => [1150, GY + 30 - 300];
// 17: the nose close (a warm cream field): the system big, the nose lit and red-traced; AIR IN, FILTERS, WARMS, MOISTENS
const NZ = { x: 700, k: 2.4 }; NZ.y = 470 + 700 * NZ.k;
function shotNose(t, o = {}) { const u = o.bare ? 0 : clamp((t - MK("kwnose") + .1) / .8);
  let s = plainBackdrop({ c0: "#FFF8EC", c1: "#F2DDBD" }) + TF(NZ.x, NZ.y, NZ.k, resp516(t, { lit: { nose: 1 }, dim: .55, air: o.bare ? 0 : clamp((t - MK("zin") + .2) / 1) }) + redTrace(NOSE_TR516, u, 10, NZ.k));
  if (o.bare) return s;
  return s + chip(t, MK("zin") - .1, 1300, 520, "AIR IN", 50, P.sun) + leadA(t, MK("zin") - .1, 1180, 520, 800, 450)
    + chip(t, MK("zfil") - .1, 1300, 650, "FILTERS", 50, "#fff", "#2F5F88") + chip(t, MK("zwarm") - .1, 1300, 780, "WARMS", 50, "#fff", "#C2410C") + chip(t, MK("zmoist") - .1, 1300, 910, "MOISTENS", 50, "#fff", "#1F7A8A"); }
// 18 CU: Momo (curious; her talking painting on her line), a round panel of the nose beside her (a teal ground)
function shotMomoQ(t) { return softGround("#0F5A6A", "#1E7A86", 181) + roundPanel(500, 470, 260, `<rect x="240" y="210" width="520" height="520" fill="#FFF8EC"/>` + TF(500, 470 + 700 * 2.0, 2.0, resp516(t, { lit: { nose: 1 }, dim: .55 })), "#FFF8EC", "mq516")
  + stageCast("momo", 1300, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "thinking"]] }) + say("z104", 820, 860, t, { maxW: 560 }); }
// 19: the windpipe (a deep navy field): the system at 1.5, the windpipe lit and red-traced; the lungs light on "lungs"; BETWEEN THE NOSE AND THE LUNGS
const WZ = { x: 860, k: 1.5 }; WZ.y = 540 + 470 * WZ.k;
function shotWind(t) { const u = clamp((t - MK("kwwind") + .1) / .8), l = clamp((t - MK("kwlungs") + .2) / .5);
  return softGround("#16264A", "#24386A", 191) + TF(WZ.x, WZ.y, WZ.k, resp516(t, { lit: { wind: 1, lungs: l }, dim: .6, air: clamp((t - LA("z105") - .5) / 1.2) }) + redTrace(WIND_TR516, u, 10, WZ.k))
    + chip(t, MK("zbetw") - .1, 1560, 640, "BETWEEN THE NOSE AND THE LUNGS", 32, "#fff", "#7A2A3A"); }
// 20: the two lungs (a soft pink field): the chest at 1.7, the lungs lit and red-traced; TWO LUNGS, ONE ON EACH SIDE OF THE CHEST
const LZ = { x: 960, k: 1.7 }; LZ.y = 560 + 270 * LZ.k;
function shotLungs(t) { const u = clamp((t - MK("ztwo") + .1) / 1.0);
  return plainBackdrop({ c0: "#FFF0F3", c1: "#F6C9D3" }) + TF(LZ.x, LZ.y, LZ.k, resp516(t, { lit: { lungs: 1 }, dim: .5 }) + redTrace(LUNGS_TR516, u, 10, LZ.k))
    + chip(t, MK("ztwo") - .1, 330, 330, "TWO LUNGS", 50, P.sun) + chip(t, MK("zeach") - .1, 960, 1000, "ONE ON EACH SIDE OF THE CHEST", 40, "#fff", "#B5455F"); }
const SH_ZOOM = () => [
  /* 14 INSERT (the zoom opens on a full-frame insert): the whole respiratory system (RESPIRATORY SYSTEM pops) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["resp-system"], scene: "zoom", label: "INSERT: the whole respiratory system: the outline of a head and chest, the nose, the windpipe, the two lungs, the white arrows of a breath (EVERY BREATH; RESPIRATORY SYSTEM pops)", render: (t) => shotSystem(t) + HUD(t) },
  /* 15 WIDE: the hilltop: the trio by the table; Basil takes a deep breath; Heart: ZOOM IN! */
  { t0: kwCut("z101", "z102", "kwresp"), kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop"], scene: "zoom", label: "WIDE: the hilltop: the trio by the picnic table, Basil with his jar (a deep breath); Heart: Let's look at each part. ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto Basil's nose, then the nose diagram */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["nose"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the nose",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotNose(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["nose"], scene: "zoom", label: "INSERT: the nose lit and red-traced (NOSE pops): AIR IN, FILTERS, WARMS, MOISTENS", render: (t) => shotNose(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["momo", "nose"], scene: "zoom", label: "CLOSE-UP: Momo: Ooh! Like a tiny air cleaner? (curious; a round panel of the nose beside her); Heart: A bit like that!", render: (t) => shotMomoQ(t) + HUD(t) },
  { t0: gapCut("z104b", "z105"), kind: "INS", subj: ["windpipe"], scene: "zoom", label: "INSERT: the windpipe lit and red-traced (WINDPIPE pops): BETWEEN THE NOSE AND THE LUNGS; the lungs light (LUNGS pops)", render: (t) => shotWind(t) + HUD(t) },
  { t0: kwCut("z105", "z106", "kwlungs"), kind: "INS", subj: ["lungs"], scene: "zoom", label: "INSERT: the two lungs lit and red-traced: TWO LUNGS, ONE ON EACH SIDE OF THE CHEST", render: (t) => shotLungs(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the hilltop: a big model head (in profile) stands on the picnic table, Basil's jar put down beside it; the trio on the lawn at the left
const MH = { x: 1200, y: HILL516.ty - 6, k: .8 };   // the model head (kept out of the shelf corner: top right to y 560)
function shotRideWide(t) { return hillW() + TF(MH.x, MH.y, MH.k, head516(t, {})) + jarOnTable(t, 1470)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 860, GY, 360, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 580, GY, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 300, GY, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [MH.x + MH.k * 214, MH.y - MH.k * 342];
// 23 MED: inside the nose: the trio on the nostril floor among the hairs, dust caught on them (SNIFF! as they land); Basil: very tidy
function shotInNose(t, o = {}) { if (o.bare) return rideNose516(t, { clear: 1, streak: false });
  return rideNose516(t, { clear: 1, streak: false }) + stageCast("pip", 560, 905, 380, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 880, 905, 390, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 1260, 905, 420, t, { flip: true, look: -3, poses: [[0, "thinking"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "arms_crossed"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 640, 250, "SNIFF!", { size: 62, d: 1.2, rot: -6 })
    + chip(t, MK("rhairs") - .1, 330, 330, "NOSE HAIRS", 54, "#fff", "#4A2E24") + chip(t, MK("rdust") - .1, 330, 460, "DUST, CAUGHT", 54, "#fff", "#5E5E68") + say("r102", 1260, 300, t, { maxW: 560 }); }
// 24 WIDE: swept along on the air (WHOOSH!), deeper in the nostril (darker, white air streaks: never the look of shot 23): the trio small, tumbling right through; AIR ENTERS THROUGH THE NOSE
function shotSwept(t) { const a = LA("r103") - .3, u = clamp((t - a) / 2.4), x = lerp(380, 1500, eio(u)), bob = 14 * Math.sin(t * 7);
  return rideNose516(t, {}) + `<rect width="1920" height="1080" fill="#3A0E1A" opacity=".5"/>` + [0, 1, 2, 3, 4, 5].map((i) => { const u = (t * .9 + i / 6) % 1, y = 300 + i * 95; return `<path d="M${n2(-300 + u * 2400)} ${y} h${n2(260 + 120 * (i % 3))}" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${n2(.55 * Math.sin(u * Math.PI))}"/>`; }).join("")
    + ["pip", "momo", "basil"].map((w, i) => stageCast(w, x + (i - 1) * 170, 640 + bob * (i % 2 ? 1 : -1) + 30 * i, 220, t, { noreact: true, shadow: false, flip: w === "basil", poses: [[0, i === 1 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, a + .1, 1300, 300, "WHOOSH!", { size: 76, d: 1.3, rot: -8 }) + chip(t, MK("renters") - .1, 960, 980, "AIR ENTERS THROUGH THE NOSE", 44, P.sun); }
// 26 WIDE: down the windpipe (WHOOOSH!): the rings rushing past; the trio sliding down; the way splits into the two lungs; WINDPIPE, INTO THE LUNGS
function shotDownPipe(t) { const f = t >= MK("rlungs") - .3, bob = 8 * Math.sin(t * 9);
  return rideWind516(t, { fork: f }) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 720 + i * 240, 960 + bob * (i % 2 ? 1 : -1), 260, t, { noreact: true, shadow: false, flip: w === "basil", poses: [[0, i === 0 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, LA("r104") - .1, 500, 300, "WHOOOSH!", { size: 72, d: 1.3, rot: -8 }) + chip(t, MK("rwind") - .1, 1500, 240, "WINDPIPE", 50, "#fff", "#7A2A3A") + chip(t, MK("rlungs") - .1, 1500, 360, "INTO THE LUNGS", 44, P.sun); }
// 27 MED: the soft spongy lung (SQUISH!): the trio bouncing on its soft floor; Pip: so spongy
function shotLung(t, o = {}) { const sq = (tt) => .6 * Math.sin(tt * 5) * (tt > SCN.ride.t0 ? 1 : 0); if (o.bare) return rideLung516(t, { squish: sq });
  const a = gapCut("r104", "r105");
  return rideLung516(t, { squish: sq }) + stageCast("momo", 560, 860, 360, t, { look: 3, poses: [[0, "cheer"]], jump: [[a + .2, 26], [a + 1.0, 22], [a + 1.8, 22]] }) + stageCast("pip", 960, 860, 350, t, { look: 3, poses: [[0, "surprised"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "surprised"]] })
    + stageCast("basil", 1360, 860, 380, t, { flip: true, look: -3, poses: [[0, "surprised"]], jump: [[a + .5, 20], [a + 1.4, 20]] })
    + sfxWord(t, a + .15, 1600, 330, "SQUISH!", { size: 64, d: 1.2, rot: 6 }) + say("r105", 960, 250, t, { maxW: 560 }); }
// 29 WIDE: one tiny blood vessel beside the air (the trio small on the vessel): OXYGEN into the blood, CARBON DIOXIDE out
function shotVessel(t, o = {}) { const ox = clamp((t - MK("roxy") + .2) / .6), co = clamp((t - MK("rco2") + .2) / .6);
  if (o.bare) return rideVessel516(t, { ox: 1, co: 1 });
  return rideVessel516(t, { ox, co }) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 1420 + i * 170, VES516.y + 6, 200, t, { noreact: true, flip: true, look: -3, poses: [[0, i === 1 ? "pointing" : "surprised"]] })).join("")
    + chip(t, LA("r106") + .1, 380, 150, "IN THE LUNGS", 44, "#fff", "#B5455F") + chip(t, MK("roxy") - .1, 330, 560, "OXYGEN", 50, "#fff", GAS516.o) + leadA(t, MK("roxy") - .1, 450, 560, 560, 560)
    + chip(t, MK("rblood") - .1, 560, 1010, "INTO THE BLOOD", 46, "#fff", "#B5162E") + chip(t, MK("rco2") - .1, 1250, 150, "CARBON DIOXIDE", 46, "#fff", GAS516.c) + chip(t, MK("rremoved") - .1, 1250, 260, "REMOVED", 44, P.sun); }
// 30: the way out (a dusk ground): the head in profile big, the way out lit (BREATHE OUT, UP THE WINDPIPE, OUT THROUGH THE NOSE)
function shotWayOut(t) { return softGround("#3A2A6A", "#5A4A8A", 301) + TF(760, 1090, 1.55, head516(t, { lit: 1, out: 1 }))
    + chip(t, MK("rout") - .1, 1500, 300, "BREATHE OUT", 50, P.sun) + chip(t, MK("rup") - .1, 1500, 680, "UP THE WINDPIPE", 44, "#fff", "#7A2A3A") + leadA(t, MK("rup") - .1, 1290, 680, 720, 860)
    + chip(t, MK("rnose2") - .1, 1500, 480, "OUT THROUGH THE NOSE", 44, "#fff", "#2F5F88") + leadA(t, MK("rnose2") - .1, 1250, 480, 1100, 560); }
// 31 MED: outside the nose: the sky; the trio on the giant nose's top, waving goodbye; Momo: Wheee! Time to go!
function shotBye(t, o = {}) { if (o.bare) return rideSky516(t);
  const w0 = LB("r108") + .1;
  return rideSky516(t) + stageCast("pip", 520, 900, 350, t, { look: 2, poses: [[0, "sit"], ...waveOnce(w0 - .3)] }) + stageCast("momo", 900, 900, 360, t, { poses: [[0, "cheer"], [LA("r108") - .15, "sit"], [LB("r108") + .1, "waving"], [LB("r108") + 1.5, "sit"]] })
    + stageCast("basil", 1280, 902, 380, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r108", 900, 220, t, { maxW: 520 }); }
// back to size: the trio on the hilltop by the picnic table again (the model head, the jar on the table)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return hillW() + TF(MH.x, MH.y, MH.k, head516(t, {})) + jarOnTable(t, 1470)
    + stageCast("pip", 380, GY, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true }) + stageCast("momo", 660, GY, 340, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 940, GY, 370, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
const SH_RIDE = () => [
  /* 21 WIDE (the ride opens on its wide): the model head on the picnic table; the trio on the lawn */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["model-head", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the hilltop: a big model head in profile on the picnic table, Basil's jar put down beside it; the trio on the lawn; Heart: Shrink down, everyone, and ride a breath of air in!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the nostril */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotInNose(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the nostril` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "in-nose"], scene: "ride", label: "MEDIUM: inside the nose: the trio among the nose hairs, grey dust caught on them (SNIFF!); Basil: Nose hairs. Catching dust. Very tidy.", away: 1, render: (t) => shotInNose(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["swept"], scene: "ride", label: "WIDE: swept along on the air (WHOOSH!): the trio small, tumbling through the nostril: AIR ENTERS THROUGH THE NOSE", away: 1, render: (t) => shotSwept(t) + HUD(t) },
];
const SH_RIDE2 = () => [
  { t0: gapCut("m101", "r104"), kind: "WIDE", subj: ["down-windpipe"], scene: "ride", label: "WIDE: down the windpipe (WHOOOSH!): the rings rushing past, the trio sliding down; the way splits in two: WINDPIPE, INTO THE LUNGS", away: 1, render: (t) => shotDownPipe(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "MED", subj: ["pip", "momo", "basil", "lung"], scene: "ride", label: "MEDIUM: the soft spongy lung (SQUISH!): the trio bouncing; Pip: Um... it's so spongy in here!", away: 1, render: (t) => shotLung(t) + HUD(t) },
];
const SH_RIDE3 = () => [
  { t0: gapCut("m102", "r106"), kind: "WIDE", subj: ["vessel"], scene: "ride", label: "WIDE: one tiny blood vessel (red) beside the air in the lungs: OXYGEN goes INTO THE BLOOD (a green stream and arrow), CARBON DIOXIDE comes out: REMOVED (a purple stream and arrow); the trio small on the vessel", away: 1, render: (t) => shotVessel(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "INS", subj: ["way-out"], scene: "ride", label: "INSERT: the head in profile: the way out lit: BREATHE OUT, UP THE WINDPIPE, OUT THROUGH THE NOSE", away: 1, render: (t) => shotWayOut(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["pip", "momo", "basil", "sky"], scene: "ride", label: "MEDIUM: outside the nose: the trio on the giant nose's top in the sky, waving; Momo: Wheee! Time to go!", away: 1, render: (t) => shotBye(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the hilltop */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [960, 700], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the hilltop` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop-back"], scene: "ride", label: "WIDE: back to size: the trio on the hilltop by the picnic table", render: (t) => shotBack(t) + HUD(t) },
];
