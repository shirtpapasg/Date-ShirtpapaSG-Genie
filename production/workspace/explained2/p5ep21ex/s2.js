// s2.js: P5 EP21 Explained: ZOOM IN! (a wrist, two fingers on the pulse, a stopwatch: HEART RATE, BEATS A MINUTE; a pupil's chest rising and
// falling, a breath counter (BREATHING RATE pops): BREATHS A MINUTE; the trio by a screen of three pupils sitting, marching and jumping: ZOOM
// IN! (the dive onto the readings, MOVE 1); two bar charts (heart rate, breathing rate) with labelled axes: the SITTING bars rise (75, 20),
// the MARCHING bars (105, 30), the JUMPING bars (140, 45), each red-traced; Pip: the bars keep climbing!; the two charts with a trend line over
// each (VIGOROUS pops)) and THE RIDE (the Flow Rush shrink into a working leg muscle's blood vessel (MOVE 2, tint blood); the trio on a red
// drop rushing along (WHOOSH!; Momo: so fast!); a leg muscle glowing: NEEDS MORE: OXYGEN, DIGESTED FOOD; the lungs filling and emptying faster
// (PUFF-PUFF!): OXYGEN IN, CARBON DIOXIDE OUT; the heart beating faster (THUMP-THUMP!) and the drop shooting along (ZOOM!); Basil and Pip by
// the muscle: OXYGEN and DIGESTED FOOD hop off, CARBON DIOXIDE hops on; Pip: time to go! (they wave); the Flow Rush POP! back to the stage).
// Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems
const TRT = "blood";  // its tint: "blood" (the ride is inside a blood vessel)
const B2S = (B, x, y) => [B.x + x * B.k, B.y + y * B.k];   // a body point -> the screen

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 INSERT: a warm sand ground: a wrist (palm up), two fingers on the pulse (a red ring beats under them); a stopwatch counting: HEART RATE
// (label), BEATS A MINUTE (chip)
function shotPulse(t) { const t0 = SCN.zoom.t0, secs = Math.max(0, Math.min(15, t - t0 - .3));
  return softGround("#FFF0D8", "#FFFFFF", 151) + TF(700, 660, 1, wristCount521(t, { bpm: 75 })) + TF(1380, 560, 1.15, stopwatch521(t, secs, {}))
    + chipA(t, t0 + .2, 520, 960, "HEART RATE", 52, "#fff", "#8E1428") + chipA(t, MK("zbeats") - .1, 1380, 960, "BEATS A MINUTE", 44, P.sun); }
// 16 INSERT: a pale blue ground: a pupil's chest rising and falling (a breath puff on each breath out), a breath counter: BREATHS A MINUTE
// (BREATHING RATE pops)
function shotBreath(t) { const t0 = gapCut("z101", "z102");
  return softGround("#E4F1FF", "#FFFFFF", 161) + TF(640, 560, 1, chest521(t, { bps: .35 })) + TF(1320, 620, 1.1, breathCount521(t, t0, { bps: .35 }))
    + chipA(t, MK("zbreaths") - .1, 1320, 880, "BREATHS A MINUTE", 44, P.sun); }
// 17 WIDE: the stage: a screen on a stand at the right, three pupils on it (sitting, marching, jumping); the trio at the left; ZOOM IN!
const SCR = { x: 1330, y: 560, k: .78 };
function shotScreenWide(t, o = {}) { const s = bg("daystage") + TF(SCR.x, SCR.y, SCR.k, screen521(t, {}));
  if (o.bare) return s;
  return s + stageCast("pip", 150, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 410, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 680, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
// the charts: both bar charts (heart rate, breathing rate); the bars up to activity i rise in turn as they are said; the bar just said lit and
// red-traced. Each activity's shot is its own layout and ground (the pupil doing it big beside the charts).
const CK = .8;
const barsUp = (t, i) => [0, 1, 2].map((j) => j < i ? 1 : j > i ? 0 : clamp((t - MK(["zsit", "zmarch", "zjump"][i]) + .1) / .7));
function chartPair(t, i, xh, xb, y, k, o = {}) { const u = o.all ? [1, 1, 1] : barsUp(t, i), hl = o.all ? -1 : i, tr = o.all ? 0 : clamp((t - MK(["z75", "z105", "z140"][i]) + .1) / .6), trb = o.all ? 0 : clamp((t - MK(["z20", "z30", "z45"][i]) + .1) / .6);
  return TF(xh, y, k, chart521(t, { kind: "hr", u, hl, trend: o.trend ? o.trend[0] : 0 }) + (tr > 0 ? LAB(redTrace(barTrace521({ kind: "hr" }, i), tr, 9 / k)) : ""))
    + TF(xb, y, k, chart521(t, { kind: "br", u, hl, trend: o.trend ? o.trend[1] : 0 }) + (trb > 0 ? LAB(redTrace(barTrace521({ kind: "br" }, i), trb, 9 / k)) : "")); }
// 18 INSERT: SITTING STILL: a cream ground: the pupil sitting on a chair big at the left; the two charts at the right, the sitting bars rise
function shotSit(t, o = {}) { return softGround("#FFF4E0", "#FFFFFF", 181) + TF(250, 930, 2.0, actPupil521(t, 0)) + chartPair(t, 0, 560, 1180, 900, CK, o)
    + (o.bare ? "" : chipA(t, MK("zsit") - .1, 300, 1010, "SITTING STILL", 50, "#fff", "#8A5A1E")); }
// 19 INSERT: MARCHING: a pale green ground: the charts at the left, the marching pupil big at the right
function shotMarch(t) { return softGround("#E4F6E6", "#FFFFFF", 191) + chartPair(t, 1, 110, 730, 900, CK) + TF(1620, 960, 2.0, actPupil521(t, 1))
    + chipA(t, MK("zmarch") - .1, 1620, 1030, "MARCHING", 50, "#fff", "#2E7A28"); }
// 20 INSERT: JUMPING: a pink ground: the heart-rate chart at the left, the breathing-rate chart at the right, the pupil doing jumping jacks big
// in the middle
function shotJump(t) { return softGround("#FDE4EA", "#FFFFFF", 201) + chartPair(t, 2, 70, 1330, 930, .7) + TF(960, 990, 2.2, actPupil521(t, 2))
    + chipA(t, MK("zjump") - .1, 960, 200, "JUMPING", 56, P.sun); }
// 21 CLOSE-UP: Pip big at the left (the bars keep climbing!), both charts small on a cream panel at the right (a deep blue ground)
function shotPipBars(t) { return softGround("#1E3A6A", "#2E5490", 211) + `<g filter="url(#drop)"><rect x="930" y="520" width="830" height="440" rx="30" fill="#FFF8EA"/></g>` + chartPair(t, 2, 1010, 1400, 880, .4, { all: 1 })
    + stageCast("pip", 520, 1420, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("z107") - .15, "sit"], [LB("z107") + .1, "cheer"]] }) + say("z107", 1180, 230, t, { maxW: 560 }); }
// 22 INSERT: the two charts together on a deep navy ground, a trend line traced over each: MORE VIGOROUS, HIGHER (VIGOROUS pops)
function shotTrend(t, o = {}) { const a = clamp((t - MK("zhr") + .1) / .8), b = clamp((t - MK("zbr") + .1) / .8);
  return softGround("#1A2350", "#2A3570", 221) + chartPair(t, 2, 170, 1000, 940, .82, { all: 1, trend: o.bare ? [1, 1] : [a, b] })
    + (o.bare ? "" : chipA(t, MK("kwvig") + 2.4, 960, 1040, "MORE VIGOROUS: HIGHER", 40, P.sun)); }
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the wrist, the fingers on the pulse, the stopwatch */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["wrist-pulse"], scene: "zoom", label: "INSERT: a wrist, two fingers on the pulse (a red ring beats), a stopwatch counting: HEART RATE, BEATS A MINUTE", render: (t) => shotPulse(t) + HUD(t) },
  /* 16 INSERT: the chest rising and falling, the breath counter (BREATHING RATE pops) */
  { t0: gapCut("z101", "z102"), kind: "INS", subj: ["chest-breath"], scene: "zoom", label: "INSERT: a pupil's chest rising and falling, a breath counter: BREATHS A MINUTE (BREATHING RATE pops)", render: (t) => shotBreath(t) + HUD(t) },
  /* 17 WIDE: the trio by the screen of three pupils; Heart: Let's measure both. ZOOM IN! */
  { t0: kwCut("z102", "z103", "kwbr"), kind: "WIDE", subj: ["pip", "momo", "basil", "screen"], scene: "zoom", label: "WIDE: the trio by a screen of three pupils sitting, marching and jumping; Heart: Let's measure both. ZOOM IN!", render: (t) => shotScreenWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the readings */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["readings"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the screen's readings",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, SCR.x, SCR.y, shotScreenWide(t, { bare: 1 }), shotSit(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["charts-sitting", "pupil-sit"], scene: "zoom", label: "INSERT: SITTING STILL: two bar charts with labelled axes (HEART RATE, BREATHING RATE), the sitting bars rise: 75 and 20, red-traced", render: (t) => shotSit(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["charts-marching", "pupil-march"], scene: "zoom", label: "INSERT: MARCHING: the marching bars rise: 105 and 30, red-traced", render: (t) => shotMarch(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["charts-jumping", "pupil-jump"], scene: "zoom", label: "INSERT: JUMPING: the jumping bars rise: 140 and 45, red-traced", render: (t) => shotJump(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "CU", subj: ["pip", "charts"], scene: "zoom", label: "CLOSE-UP: Pip: Um... the bars keep climbing! (both charts beside him)", render: (t) => shotPipBars(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["charts-trend"], scene: "zoom", label: "INSERT: the two charts together, a trend line traced over each (VIGOROUS pops): MORE VIGOROUS: HIGHER", render: (t) => shotTrend(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 25 WIDE: the stage: the big body outline on a stand at the right, the blood vessels lit, a glow on the thigh (a working leg muscle); the trio
const BW21 = { x: 1200, y: 1030, k: .8 };
const THIGH = [70, -300];
function shotRideWide(t) { const [gx, gy] = B2S(BW21, ...THIGH);
  return bg("daystage") + `<rect x="${BW21.x - 300}" y="${BW21.y - 10}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BW21.x, BW21.y, BW21.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 })) + glow519(gx, gy, 80, .6 + .3 * Math.sin(t * 5))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => B2S(BW21, ...THIGH);
function raft(t, x, y, r, o = {}) { return TF(x, y, 1, drop519(t, r, { dark: o.dark })) + (o.tags ? riders519(o.tags, x - r * .25, y + r * .18, o.tz || 28, 10) : ""); }
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]] })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]] })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
// 26 MED: inside a blood vessel: the trio on a red drop rushing along (fast streaks; WHOOSH!); Momo: everything is going so fast!
function shotRush(t, o = {}) { const base = rideTube519(t, { speed: 2.6 }) + streaks518(t, 120, 1000, -1, 24, "#F4A0AC", 1500); if (o.bare) return base; const dx = 24 * Math.sin(t * 1.6);
  return base + raft(t, 980 + dx, 800, 280, {}) + crew(t, 960 + dx, 660, 270, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + say("r102", 960, 240, t, { maxW: 560 }); }
// 27 WIDE: a leg muscle glowing (working hard); the drop small in the vessel below; NEEDS MORE: OXYGEN, DIGESTED FOOD
function shotMuscle(t) { const g = .45 + .3 * Math.sin(t * 6);
  return rideMuscle519(t, {}) + glow519(960, 250, 560, g) + raft(t, 1250 + 20 * Math.sin(t), 820, 130, {}) + crew(t, 1240 + 20 * Math.sin(t), 755, 110, {})
    + chipA(t, MK("rneed") - .1, 560, 690, "NEEDS MORE:", 52, P.sun) + (t >= MK("rox") - .1 ? TF(470, 820, spring(t, MK("rox") - .1, .4), tag519("OXYGEN", 44)) : "")
    + (t >= MK("rdf") - .1 ? TF(560, 940, spring(t, MK("rdf") - .1, .4), tag519("DIGESTED FOOD", 44)) : ""); }
// 28 WIDE: the lungs big on a soft pink ground, filling and emptying fast (PUFF-PUFF!): OXYGEN tags in, CARBON DIOXIDE tags out; the drop
// passing in the blood vessel below
const LUNG = { x: 880, y: 600, k: 2.2 };
// fix 12 Dec (audit): the windpipe, branching into both lungs (the lungs were two floating blobs), in the lungs' own units
const WPIPE521 = (() => { const d = "M0 -900 V-760 M0 -760 Q-4 -744 -36 -716 M0 -760 Q4 -744 36 -716"; let r = ""; for (let y = -884; y <= -776; y += 18) r += `M-12 ${y} H12 `;
  return `<path d="${d}" stroke="#B5455F" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#F6C2CD" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${r}" stroke="#D98497" stroke-width="5" stroke-linecap="round"/>`; })();
function shotLungs(t) { const bp = .9, br = Math.sin(2 * Math.PI * t / bp), sc = 1 + .07 * br, inA = clamp((t - MK("rin") + .2) / .3), outA = clamp((t - MK("rout") + .2) / .3);
  let s = softGround("#FBD3DC", "#FFFFFF", 281) + `<path d="M-40 990 H1960" stroke="#8E1428" stroke-width="110"/><path d="M-40 990 H1960" stroke="url(#e519Blood)" stroke-width="86"/>`
    + TF(LUNG.x, LUNG.y, LUNG.k * sc, `<g transform="translate(0 650)">${WPIPE521}${bdLungs(t * 3.5, {})}</g>`);
  const u = ((t * .9) % 1), dx = ((t - SCN.ride.t0) * 260) % 2300 - 200;
  s += raft(t, dx, 985, 70, {});
  if (inA > 0) for (let i = 0; i < 2; i++) { const v = (u + i * .5) % 1; s += OP(inA * Math.sin(Math.PI * v), TF(lerp(300, 640, v) + 30 * i, lerp(150, 400, v), 1, tag519("OXYGEN", 36))); }
  if (outA > 0) for (let i = 0; i < 2; i++) { const v = (u + .25 + i * .5) % 1; s += OP(outA * Math.sin(Math.PI * v), TF(lerp(1150, 1480, v) + 30 * i, lerp(420, 150, v), 1, tag519("CARBON DIOXIDE", 34))); }
  return s + sfxWord(t, gapCut("r103", "r104") + .3, 1560, 600, "PUFF-PUFF!", { size: 64, d: 1.4, rot: 8 })
    + chipA(t, MK("rin") - .1, 330, 720, "OXYGEN IN", 44, "#fff", "#1F7FB0") + chipA(t, MK("rout") - .1, 1530, 800, "CARBON DIOXIDE OUT", 40, "#fff", "#5A5470")
    + chipA(t, MK("rbreathe") - .1, 880, 890, "BREATHE FASTER", 46, P.sun); }
// 29 WIDE: the heart beating fast (THUMP-THUMP!), the drop shooting along the blood vessel (ZOOM!): PUMPS FASTER, MORE QUICKLY
function shotFastHeart(t) { const tt = t * 1.9, t0 = gapCut("r104", "r105"), x = ((t - t0) * 700) % 1500 - 260;
  return rideHeart519(tt, {}) + streaks518(t, 250, 420, 1, 10, "#FFFFFF", 1600) + raft(t, x, 330, 110, { tags: [["OXYGEN", 1], ["DIGESTED FOOD", 1]], tz: 18 }) + crew(t, x - 10, 268, 92, { mp: [[0, "surprised"]] })
    + sfxWord(t, t0 + .25, 1000, 600, "THUMP-THUMP!", { size: 58, d: 1.4, rot: 8 }) + sfxWord(t, MK("rdel") - .2, 560, 640, "ZOOM!", { size: 80, d: 1.0, rot: -6 })
    + chipA(t, MK("rheart") - .1, 1420, 960, "PUMPS FASTER", 50, P.sun) + chipA(t, MK("rquick") - .1, 600, 900, "MORE QUICKLY", 46, "#fff", "#7A1630"); }
// 30 TWO-SHOT: Basil and Pip big on the drop by the working muscle: OXYGEN and DIGESTED FOOD hop off into the muscle, CARBON DIOXIDE hops on
function shotHop(t) { const t0 = gapCut("r105", "r106"), off = (k, d) => clamp((t - t0 - k) / d), a = off(.4, 1.1), b = off(.9, 1.1), c = off(1.6, 1.2);
  const hop = (u, x0, y0, x1, y1) => [lerp(x0, x1, eio(u)), lerp(y0, y1, eio(u)) - 160 * Math.sin(Math.PI * u)];
  const [ox, oy] = hop(a, 820, 900, 1180, 330), [fx, fy] = hop(b, 840, 960, 1420, 520), [cx, cy] = hop(c, 1560, 600, 880, 930);
  return rideMuscle519(t, {}) + glow519(1200, 300, 480, .5 + .25 * Math.sin(t * 6)) + TF(520, 980, 1, drop519(t, 330, {}))
    + TF(ox, oy, 1, tag519("OXYGEN", 36)) + TF(fx, fy, 1, tag519("DIGESTED FOOD", 34)) + (c > 0 ? TF(cx, cy, 1, tag519("CARBON DIOXIDE", 32)) : "")
    + stageCast("pip", 300, 880, 420, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 620, 884, 450, t, { flip: true, look: 2, shadow: false, poses: [[0, "thinking"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + say("r106", 640, 180, t, { maxW: 520 }); }
// 31 MED: the trio wave goodbye from the drop (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = softGround("#5A0E20", "#7A1E30", 311) + streaks518(t, 100, 1000, -1, 18, "#F4A0AC", 400);
  if (o.bare) return base;
  return base + TF(960, 900, 1, drop519(t, 330, {})) + stageCast("pip", 700, 760, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 760, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1300, 762, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the big outline
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + `<rect x="${BW21.x - 300}" y="${BW21.y - 10}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(BW21.x, BW21.y, BW21.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 }))
    + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the big body outline, a glow on the thigh; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["body-thigh", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big body outline, the blood vessels lit, a glow on the thigh (a working leg muscle); the trio; Heart: Shrink down, everyone, and ride the blood to a working muscle!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a blood vessel in the thigh */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a blood vessel in the thigh` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio on a red drop rushing along inside a blood vessel (WHOOSH!); Momo: Ooh! Everything is going so fast!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["muscle"], scene: "ride", label: "WIDE: a leg muscle glowing, the drop small below: NEEDS MORE: OXYGEN, DIGESTED FOOD", away: 1, render: (t) => shotMuscle(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["lungs"], scene: "ride", label: "WIDE: the lungs filling and emptying fast (PUFF-PUFF!): OXYGEN IN, CARBON DIOXIDE OUT, BREATHE FASTER", away: 1, render: (t) => shotLungs(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["heart-fast", "drop"], scene: "ride", label: "WIDE: the heart beating fast (THUMP-THUMP!), the drop shooting along the blood vessel (ZOOM!): PUMPS FASTER, MORE QUICKLY", away: 1, render: (t) => shotFastHeart(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "pip", "muscle"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the drop by the working muscle: OXYGEN and DIGESTED FOOD hop off, CARBON DIOXIDE hops on; Basil: Faster heart. Faster deliveries. Noted.", away: 1, render: (t) => shotHop(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the drop; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big body outline", render: (t) => shotBackSize(t) + HUD(t) },
];
