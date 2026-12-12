// s2.js: P5 EP17 Explained: ZOOM IN! (the party: a cool window pane on a stand, fogged where Pip breathed on it, his finger smiley in the fog;
// the dive onto the fog (MOVE 1); the fog close: the warm breath (a dotted path: water vapour cannot be seen) loses heat to the cooler glass
// (heat lines), tiny water droplets bead on it, a magnifier on them (WATER VAPOUR pops); Pip: my breath has water vapour in it?; a clear tube of
// limewater in a rack (LIMEWATER, CLOUDY, CARBON DIOXIDE pop; FOR TESTING ONLY); a pupil's hand blowing gently out through a straw (BLUB-BLUB!;
// BLOW OUT ONLY); the tube turns milky white: CLOUDY, CARBON DIOXIDE) and THE RIDE ON A BREATH IN AND OUT (the Flow Rush shrink into the
// nostril of a model head on a stand at the party; down the windpipe with the breath (WHOOSH!; Momo: in through the nose, down the windpipe!);
// one tiny blood vessel beside the air in the lungs: SOME OF THE OXYGEN goes INTO THE BLOOD (a green stream and arrow); CARBON DIOXIDE comes OUT
// OF THE BLOOD, INTO THE AIR (a purple stream and arrow, never dots); Basil and Pip in the busy lung; up the windpipe and out (FWOOSH!: MORE
// CARBON DIOXIDE, MORE WATER VAPOUR); the sky outside the nose (Pip: bye, breath!); the Flow Rush POP! back to the party). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems (P5 EP15-21)
const TRT = "water";  // its tint: the pale blue "water" tint reads as air here (as P5 EP16)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const tubeTrace517 = "M-74 -600 V-60 A74 74 0 0 0 74 -60 V-600Z";   // a red trace round a test tube (tube517 units)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the party: the cool window pane on its stand (fogged, Pip's smiley in the fog); Pip points at it; Momo; Basil with his balloon
const PANE517 = { x: 1250, y: GY + 5, k: .62 };   /* kept out of the shelf corner (top right to y 460) */
function zoomSrc(t) { return partyW() + TF(1730, GY + 20, .55, balloonBunch517(t, 1, {})) + TF(PANE517.x, PANE517.y, PANE517.k, pane517(t, { fog: 1, smile: 1 }))
  /* fix 12 Dec (audit pattern C): the trio react through Heart's line (pose changes, glances, a hop), never frozen */
  + basilBal(330, GY + 20, 380, t, { cast: { look: 3 + 2 * Math.sin(t * 1.1), jump: [[SCN.zoom.t0 + 2.7, 14]] } }) + stageCast("momo", 640, GY, 340, t, { poses: [[0, "surprised"], [SCN.zoom.t0 + 1.6, "thinking"], [SCN.zoom.t0 + 3.4, "pointing"]], look: 3 })
  + stageCast("pip", 930, GY, 330, t, { poses: [[0, "pointing"], [SCN.zoom.t0 + 2.3, "surprised"]], look: 3, jump: [[SCN.zoom.t0 + 3.9, 12]] }); }
const zoomPt = () => [PANE517.x, PANE517.y - 560 * PANE517.k];
// 16: the fog close (the cooler glass at the right; the warm breath coming in, dotted; heat lines into the glass; droplets beading; a magnifier)
const MAG517 = { x: 1380, y: 600, r: 170 };   /* kept out of the shelf corner */
function shotFog(t, o = {}) { const d = o.bare ? 1 : clamp((t - MK("zdrop") + .5) / 1.2), h = o.bare ? 0 : clamp((t - MK("zheat") + .2) / 1.0), M = MAG517;
  let s = fogClose517(t, { gx: 1120, d, heat: h });
  if (o.bare) return s;
  s += `<clipPath id="mag517"><circle cx="${M.x}" cy="${M.y}" r="${M.r}"/></clipPath><g clip-path="url(#mag517)"><rect x="${M.x - M.r}" y="${M.y - M.r}" width="${2 * M.r}" height="${2 * M.r}" fill="url(#e517Glass)"/>`
    + [[-70, -60, 46], [50, -80, 38], [-10, 40, 54], [90, 60, 34], [-90, 90, 30]].map(([x, y, r], i) => drop510(M.x + x, M.y + y, r, clamp(d * 1.5 - i * .1))).join("") + `</g>`
    + `<path d="M${M.x + M.r * .7} ${M.y + M.r * .7} L${M.x + M.r * 1.35} ${M.y + M.r * 1.35}" stroke="#5A361C" stroke-width="34" stroke-linecap="round"/><circle cx="${M.x}" cy="${M.y}" r="${M.r}" fill="none" stroke="${INK517}" stroke-width="16"/>`;
  return s + chip(t, MK("zdrop") - .1, 1300, 860, "TINY WATER DROPLETS", 44, "#fff", "#2F5F88")
    + chip(t, MK("kwwv") + 2.6, 480, 320, "WATER VAPOUR: CANNOT BE SEEN", 38, "#fff", "#1F7A8A")
    + chip(t, MK("zheat") - .1, 600, 860, "LOSES HEAT", 46, "#fff", "#C2410C") + chip(t, MK("zglass") - .1, 1650, 980, "COOLER GLASS", 44, P.sun)
    + chip(t, MK("zcond") - .1, 1300, 960, "CONDENSED", 44, "#fff", "#2E6A54"); }
// 17 CU: Pip (curious; his talking painting on his line), the fogged pane with his smiley in a round panel beside him (a plum ground)
function shotPipQ(t) { return softGround("#4A2A5A", "#6A4A7E", 171) + roundPanel(1350, 640, 280, `<rect x="1070" y="360" width="560" height="560" fill="#E6F2FA"/>` + TF(1350, 640 + 560 * .9, .9, pane517(t, { fog: 1, smile: 1 })), "#E6F2FA", "pq517")
  + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("z103") - .15, "sit"], [LB("z103") + .1, "thinking"]] }) + say("z103", 1080, 960, t, { maxW: 620 }) + say("z104", 1080, 960, t, { maxW: 400 }); }
// 18: a clear tube of limewater in a rack (a pale ground), lit and red-traced: A CLEAR LIQUID, FOR TESTING ONLY, LIMEWATER (label)
const TB1 = { x: 960, y: 980, k: 1.15 };
function shotLime(t, o = {}) { const tr = o.bare ? 0 : clamp((t - MK("kwlime") + .1) / .8);
  let s = plainBackdrop({ c0: "#F6FBFF", c1: "#D5E8F5" }) + glowAt516(TB1.x, TB1.y - 400, 300, .45) + TF(TB1.x, TB1.y + 20, TB1.k, rack517(1, 0)) + TF(TB1.x, TB1.y - 30 * TB1.k, TB1.k, tube517(t, {}) + redTrace(tubeTrace517, tr, 9, TB1.k)) + TF(TB1.x, TB1.y + 20, TB1.k, rackFront517(1, 0));
  if (o.bare) return s;
  return s + chip(t, MK("zclear") - .1, 1450, 560, "A CLEAR LIQUID", 46, "#fff", "#2F5F88") + LAB(OP(ramp(t, SCN.zoom.t0, .1) * spring(t, gapCut("z104", "z104b") + .3, .4), TF(1450, 740, 1, badge517("FOR TESTING ONLY", "#C2410C"))))
    + chip(t, MK("kwlime") + 2.6, 1450, 900, "LIMEWATER", 52, P.sun); }
// 19: a pupil's hand, a straw in the limewater, bubbles (BLUB-BLUB!) on a warm orange ground: BLOW OUT ONLY (whenever a straw is in limewater)
const TB2 = { x: 900, y: 1040, k: 1.0 };
function shotBlow(t) { const b = clamp((t - LA("z105") - .2) / .4);
  return softGround("#F08A3C", "#FFC58A", 191) + TF(TB2.x, TB2.y, TB2.k, tube517(t, { straw: 1, bub: b }) + TF(7, -820, 1, hand517()))
    + sfxWord(t, MK("zstraw") + .1, 1330, 420, "BLUB-BLUB!", { size: 56, d: 1.3, rot: 6 })
    + chip(t, MK("zblow") - .1, 400, 560, "BLOW GENTLY", 46, "#fff", "#2F5F88") + LAB(TF(1400, 800, spring(t, gapCut("z104b", "z105") + .2, .4), badge517("BLOW OUT ONLY", "#B5162E")))
    + LAB(TF(400, 900, spring(t, gapCut("z104b", "z105") + .4, .4), badge517("FOR TESTING ONLY", "#C2410C"))); }
// 20: the tube turns milky white (a deep navy ground), red-traced: CLOUDY; CARBON DIOXIDE; the straw still in (BLOW OUT ONLY)
const TB3 = { x: 760, y: 1040, k: 1.05 };
function shotCloudy(t) { const m = clamp((t - MK("zturns") + .1) / .9), tr = clamp((t - MK("zcloudy") + .1) / .7);
  return softGround("#1E2A5A", "#2E3E7E", 201) + TF(TB3.x, TB3.y, TB3.k, tube517(t, { straw: 1, milk: m, bub: 1 - m * .6 }) + redTrace(tubeTrace517, tr, 9, TB3.k))
    + chip(t, MK("zcloudy") - .1, 1350, 560, "CLOUDY", 60, "#fff", "#5E5E68") + leadA(t, MK("zcloudy") - .1, 1180, 580, TB3.x + 90, 830)
    + chip(t, MK("zco2") - .1, 1350, 700, "CARBON DIOXIDE", 50, "#fff", GAS517.c) + chip(t, MK("zco2") + .4, 1350, 820, "IN EXHALED AIR", 44, P.sun)
    + LAB(TF(1350, 960, 1, badge517("BLOW OUT ONLY", "#B5162E"))); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the party: the fogged pane with Pip's smiley; Heart: the fog on the window. ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "pane"], scene: "zoom", label: "WIDE: the party: a cool window pane on a stand, fogged where Pip breathed on it, his finger smiley in the fog; Pip points; Heart: First, the fog on the window. ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the fog */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["fog"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the fog",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotFog(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["fog-close"], scene: "zoom", label: "INSERT: the fog close: the warm breath (dotted: water vapour cannot be seen) loses heat to the cooler glass; tiny water droplets bead on it (a magnifier): TINY WATER DROPLETS, LOSES HEAT, COOLER GLASS, CONDENSED (WATER VAPOUR pops)", render: (t) => shotFog(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "CU", subj: ["pip", "pane"], scene: "zoom", label: "CLOSE-UP: Pip: Um... so my breath has water vapour in it? (the fogged pane with his smiley beside him); Heart: It does!", render: (t) => shotPipQ(t) + HUD(t) },
  { t0: gapCut("z104", "z104b"), kind: "INS", subj: ["limewater-clear"], scene: "zoom", label: "INSERT: a clear tube of limewater in a rack, lit, red-traced: A CLEAR LIQUID, FOR TESTING ONLY, LIMEWATER (LIMEWATER, CLOUDY, CARBON DIOXIDE pop); the limewater stays clear", away: 1, render: (t) => shotLime(t) + HUD(t) },
  { t0: gapCut("z104b", "z105"), kind: "INS", subj: ["straw-blow"], scene: "zoom", label: "INSERT: a pupil's hand, a straw in the limewater, bubbles (BLUB-BLUB!): BLOW GENTLY, BLOW OUT ONLY, FOR TESTING ONLY", away: 1, render: (t) => shotBlow(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["limewater-cloudy"], scene: "zoom", label: "INSERT: the limewater turns milky white, red-traced: CLOUDY, CARBON DIOXIDE, IN EXHALED AIR (BLOW OUT ONLY)", away: 1, render: (t) => shotCloudy(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the party: a big model head (in profile) on a stand; Basil's balloon tied to the bunch; the trio at the left
const MH = { x: 1250, y: GY + 5, k: .85 };   // the model head (kept out of the shelf corner: top right to y 460)
const headStand517 = (t) => `<rect x="-110" y="-30" width="220" height="30" rx="10" fill="#8A5A30" stroke="#5A361C" stroke-width="5"/>` + TF(0, -30, 1, head516(t, {}));
function shotRideWide(t) { return partyW() + TF(1730, GY + 20, .55, balloonBunch517(t, 1, {})) + TF(MH.x, MH.y, MH.k, headStand517(t))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 900, GY, 360, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 620, GY, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 340, GY, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [MH.x + MH.k * 214, MH.y - MH.k * (30 + 342)];
// 22 MED: in through the nose and down the windpipe (WHOOSH!): the rings rushing past; the trio sliding down; Momo says it
function shotDown(t, o = {}) { if (o.bare) return rideWind516(t, {}); const bob = 8 * Math.sin(t * 9);
  return rideWind516(t, {}) + stageCast("pip", 640, 960 + bob, 300, t, { noreact: true, shadow: false, poses: [[0, "surprised"]] })
    + stageCast("momo", 960, 960 - bob, 320, t, { shadow: false, poses: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + stageCast("basil", 1280, 960 + bob, 320, t, { noreact: true, shadow: false, flip: true, poses: [[0, "surprised"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 420, 300, "WHOOSH!", { size: 72, d: 1.3, rot: -8 }) + say("r102", 960, 200, t, { maxW: 600 })
    + chip(t, MK("rnose") - .1, 380, 640, "IN THROUGH THE NOSE", 40, "#fff", "#2F5F88") + chip(t, MK("rwind") - .1, 1540, 640, "DOWN THE WINDPIPE", 40, "#fff", "#7A2A3A"); }
// 23 WIDE: one tiny blood vessel beside the air in the lungs (the trio small on the vessel): SOME OF THE OXYGEN goes INTO THE BLOOD
function shotVessel(t, o = {}) { const ox = o.bare ? 1 : clamp((t - MK("roxy") + .2) / .6);
  if (o.bare) return rideVessel516(t, { ox: 1, co: 1 });
  return rideVessel516(t, { ox, co: 0 }) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 1420 + i * 170, VES516.y + 6, 200, t, { flip: true, look: -3 + 2 * Math.sin(t * 1.3 + i), poses: [[0, i === 1 ? "pointing" : "surprised"], [LA("r103") + .6 + i * .5, i === 1 ? "surprised" : "pointing"]], jump: [[MK("rblood") + i * .2, 10]] })).join("")
    + chip(t, LA("r103") + .1, 1400, 470, "IN THE LUNGS", 44, "#fff", "#B5455F") + chip(t, MK("roxy") - .1, 330, 560, "SOME OF THE OXYGEN", 40, "#fff", GAS516.o)
    + chip(t, MK("rblood") - .1, 560, 1010, "INTO THE BLOOD", 46, "#fff", "#B5162E"); }
// 24: carbon dioxide comes out of the blood, into the air (a round panel of the vessel on a pale blue ground: never the look of shot 23)
function shotCO2Out(t) { const co = clamp((t - MK("rco2") + .2) / .6), k = .8;
  return softGround("#E6F0FA", "#FFFFFF", 241) + roundPanel(720, 540, 400, TF(720 - (VES516.sx + 160) * k, 540 - (VES516.y - 120) * k, k, rideVessel516(t, { ox: 1, co })), "#5A1E3A", "co517")
    + chip(t, MK("rco2") - .1, 1450, 560, "CARBON DIOXIDE", 48, "#fff", GAS516.c) + chip(t, MK("rout") - .1, 1450, 690, "OUT OF THE BLOOD", 44, "#fff", "#B5162E")
    + chip(t, MK("rair") - .1, 1450, 820, "INTO THE AIR", 46, P.sun); }
// 25 TWO: Basil and Pip in the busy lung (SQUISH! floor): Basil: busy in here
function shotLung(t, o = {}) { const sq = (tt) => .6 * Math.sin(tt * 5) * (tt > SCN.ride.t0 ? 1 : 0); if (o.bare) return rideLung516(t, { squish: sq });
  return rideLung516(t, { squish: sq }) + stageCast("pip", 640, 880, 480, t, { look: 3, poses: [[0, "surprised"]], jump: [[LA("r105") + .3, 18], [LA("r105") + 1.3, 16]] })
    + stageCast("basil", 1220, 880, 520, t, { flip: true, look: -3, poses: [[0, "thinking"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "arms_crossed"]] }) + say("r105", 1000, 220, t, { maxW: 560 }); }
// 26 WIDE: up the windpipe and out with the breath (FWOOSH!): MORE CARBON DIOXIDE, MORE WATER VAPOUR
function shotUp(t) { const bob = 10 * Math.sin(t * 8);
  return rideWind516(t, { up: 1 }) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 700 + i * 260, 760 + bob * (i % 2 ? 1 : -1), 250, t, { noreact: true, shadow: false, flip: w === "basil", poses: [[0, i === 1 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, LA("r106") + .1, 400, 300, "FWOOSH!", { size: 76, d: 1.3, rot: -8 }) + chip(t, MK("rmco2") - .1, 960, 900, "MORE CARBON DIOXIDE", 46, "#fff", GAS516.c) + chip(t, MK("rmwv") - .1, 960, 1010, "MORE WATER VAPOUR", 46, "#fff", "#1F7A8A"); }
// 27 MED: outside the nose: the sky; the trio on the giant nose's top; Pip: bye, breath! (then they wave)
function shotBye(t, o = {}) { if (o.bare) return rideSky516(t);
  const w0 = LB("r107") + .1;
  return rideSky516(t) + stageCast("momo", 520, 900, 360, t, { look: 2, poses: [[0, "sit"], ...waveOnce(w0 - .3)] }) + stageCast("pip", 900, 900, 350, t, { poses: [[0, "cheer"], [LA("r107") - .15, "sit"], [LB("r107") + .1, "waving"], [LB("r107") + 1.5, "sit"]] })
    + stageCast("basil", 1280, 902, 380, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r107", 900, 220, t, { maxW: 520 }); }
// back to size: the trio at the party by the model head again
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return partyW() + TF(1730, GY + 20, .55, balloonBunch517(t, 1, {})) + TF(MH.x, MH.y, MH.k, headStand517(t))
    + stageCast("pip", 380, GY, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true }) + stageCast("momo", 660, GY, 340, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 940, GY, 370, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
const SH_RIDE = () => [
  /* 21 WIDE (the ride opens on its wide): the model head on its stand at the party; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["model-head", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the party: a big model head in profile on a stand, Basil's balloon tied to the bunch; the trio; Heart: Shrink down, everyone, and ride a breath in and out again!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the nostril */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotDown(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the nostril` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "windpipe"], scene: "ride", label: "MEDIUM: in through the nose, down the windpipe (WHOOSH!): the trio sliding down; Momo: In through the nose, down the windpipe!", away: 1, render: (t) => shotDown(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["vessel-oxygen"], scene: "ride", label: "WIDE: one tiny blood vessel (red) beside the air in the lungs: SOME OF THE OXYGEN goes INTO THE BLOOD (a green stream and arrow); the trio small on the vessel", away: 1, render: (t) => shotVessel(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["vessel-co2"], scene: "ride", label: "INSERT: a round panel of the vessel (a pale ground): CARBON DIOXIDE comes OUT OF THE BLOOD, INTO THE AIR (a purple stream and arrow)", away: 1, render: (t) => shotCO2Out(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["basil", "pip", "lung"], scene: "ride", label: "TWO-SHOT: Basil and Pip in the busy spongy lung: Basil: Busy in here. Very busy.", away: 1, render: (t) => shotLung(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["up-windpipe"], scene: "ride", label: "WIDE: up the windpipe and out with the breath (FWOOSH!): MORE CARBON DIOXIDE, MORE WATER VAPOUR", away: 1, render: (t) => shotUp(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "sky"], scene: "ride", label: "MEDIUM: outside the nose: the trio on the giant nose's top in the sky; Pip: Um... bye, breath! Time to go! (then they wave)", away: 1, render: (t) => shotBye(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size at the party */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [960, 700], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size at the party` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "party-back"], scene: "ride", label: "WIDE: back to size: the trio at the party by the model head", render: (t) => shotBack(t) + HUD(t) },
];
