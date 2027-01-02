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
function shotPulse(t, o = {}) { const t0 = o.t0 || SCN.zoom.t0, secs = Math.max(0, Math.min(15, t - t0 - .3));
  return softGround("#FFF0D8", "#FFFFFF", 151) + TF(700, 660, 1, wristCount521(t, { bpm: 75 })) + TF(1380, 560, 1.15, stopwatch521(t, secs, {}))
    + chipA(t, SCN.zoom.t0 + .2, 520, 960, "HEART RATE?", 52, "#fff", "#8E1428") + chipA(t, LA("z111c") + .4, 1380, 960, "BEATS A MINUTE", 44, P.sun); }
// 16 INSERT: a pale blue ground: a pupil's chest rising and falling (a breath puff on each breath out), a breath counter: BREATHS A MINUTE
// (v2: the counter and its label come in as Momo says to count the breaths; BREATHING RATE pops on Heart's z112g)
function shotBreath(t, o = {}) { const t0 = o.count ? MK("zbreaths") - .3 : 1e9;
  return softGround("#E4F1FF", "#FFFFFF", 161) + TF(o.count ? 640 : 900, 560, 1, chest521(t, { bps: .35 })) + (o.count ? TF(1320, 620, 1.1, breathCount521(t, t0, { bps: .35 }))
    + chipA(t, MK("zbreaths") - .1, 1320, 880, "BREATHS A MINUTE", 44, P.sun) + chipA(t, MK("kwbr") + 2.4, 640, 1010, "BREATHING RATE", 44, "#fff", "#2F6FD6") : "")
    + (o.q ? chipA(t, LA("z112") + .6, 1500, 300, "WHAT DO YOU NOTICE?", 40, "#fff", "#2F5F88") : ""); }
// v2 round pictures for the zoom close-ups
const wristPic = fullPic((t) => softGround("#FFF0D8", "#FFFFFF", 151) + TF(700, 660, 1, wristCount521(t, { bpm: 75 })), 700, 600, 1.35);
const watchPic = fullPic((t) => softGround("#FFF0D8", "#FFFFFF", 152) + TF(700, 660, 1, wristCount521(t, { bpm: 75 })) + TF(1380, 560, 1.15, stopwatch521(t, (t * 1.3) % 15, {})), 1040, 600, .85);
const chestPic = fullPic((t) => softGround("#E4F1FF", "#FFFFFF", 161) + TF(900, 560, 1, chest521(t, { bps: .35 })), 900, 560, 1.15);
const countPic = fullPic((t) => softGround("#E4F1FF", "#FFFFFF", 162) + TF(640, 560, 1, chest521(t, { bps: .35 })) + TF(1320, 620, 1.1, breathCount521(t, MK("zbreaths") - .3, { bps: .35 })), 980, 600, 1.0);
const heartBeatPic = (bpm, bgc = "#FFF0F3") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py, r / 300, hbIcon521(t, { bpm, w: 420 }));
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
function shotSit(t, o = {}) { return softGround("#FFF4E0", "#FFFFFF", 181) + (o.host ? TF(230, 930, 1.8, actPupil521(t, 0)) + chartPair(t, 0, 470, 970, 900, .7, o) : TF(250, 930, 2.0, actPupil521(t, 0)) + chartPair(t, 0, 560, 1180, 900, CK, o))
    + (o.bare ? "" : chipA(t, MK("zsit") - .1, 300, 1010, "SITTING STILL", 50, "#fff", "#8A5A1E")); }
// 19 INSERT: MARCHING: a pale green ground: the charts at the left, the marching pupil big at the right
function shotMarch(t, o = {}) { const px = o.host ? 1650 : 1620; return softGround("#E4F6E6", "#FFFFFF", 191) + (o.host ? chartPair(t, 1, 80, 620, 900, .75) : chartPair(t, 1, 110, 730, 900, CK)) + TF(px, 960, 2.0, actPupil521(t, 1))
    + chipA(t, MK("zmarch") - .1, px, 1030, "MARCHING", 50, "#fff", "#2E7A28"); }
// 20 INSERT: JUMPING: a pink ground: the heart-rate chart at the left, the breathing-rate chart at the right, the pupil doing jumping jacks big
// in the middle
function shotJump(t, o = {}) { const px = o.host ? 1250 : 960; return softGround("#FDE4EA", "#FFFFFF", 201) + (o.host ? chartPair(t, 2, 60, 560, 930, .7) : chartPair(t, 2, 70, 1330, 930, .7)) + TF(px, 990, 2.2, actPupil521(t, 2))
    + chipA(t, MK("zjump") - .1, px, 200, "JUMPING", 56, P.sun); }
// 21 CLOSE-UP: Pip big at the left (the bars keep climbing!), both charts small on a cream panel at the right (a deep blue ground)
function shotPipBars(t, o = {}) { const who = o.who || "pip", ids = o.ids || "z107";
  return softGround(o.g0 || "#1E3A6A", o.g1 || "#2E5490", o.seed || 211) + `<g filter="url(#drop)"><rect x="930" y="520" width="830" height="440" rx="30" fill="#FFF8EA"/></g>` + chartPair(t, 2, 1010, 1400, 880, .4, { all: 1, trend: o.trend })
    + `<rect data-obst="pic" x="930" y="520" width="830" height="440" fill="none" stroke="none"/>` + (o.over ? o.over(t) : "")
    + stageCast(who, who === "basil" ? 600 : 520, who === "basil" ? 1330 : 1420, who === "basil" ? 900 : 1150, t, { look: 2, poses: act(ids, o.pre || "pointing", o.post || "cheer") }) + [].concat(ids).map((id) => say(id, 1180, 230, t, { maxW: 560 })).join(""); }
// 22 INSERT: the two charts together on a deep navy ground, a trend line traced over each: MORE VIGOROUS, HIGHER (VIGOROUS pops)
function shotTrend(t, o = {}) { const a = clamp((t - MK("zhr") + .1) / .8), b = clamp((t - MK("zbr") + .1) / .8);
  return softGround(o.g0 || "#1A2350", o.g1 || "#2A3570", 221) + chartPair(t, 2, 170, 1000, 940, .82, { all: 1, trend: o.noTrend ? [0, 0] : o.bare ? [1, 1] : [a, b] })
    + (o.bare ? "" : chipA(t, MK("kwvig") + 2.4, 960, 1040, "MORE VIGOROUS: HIGHER", 40, P.sun)); }
// v2: a host (a buddy at the side of an insert) who says the lines ids, with the bubble
const withHost = (t, base, who, ids, x, y, h, o = {}) => base + host(who, x, y, h, t, ids, o.pre || "thinking", o.post || "sit", { flip: !!o.flip }) + [].concat(ids).map((id) => say(id, o.bx || 960, o.by || 200, t, { maxW: 600 })).join("");
const SH_ZOOM = () => [
  /* v2 SOCRATIC (20 Dec 2026): the pulse, heart rate and breathing rate worked out by the buddies (z110-z112g), then the bars read aloud by
     Momo, Basil and Momo (z120-z122), Pip (z107), and the two charts (z114-z114g: Basil's "hardly moves" tested, VIGOROUS) */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["wrist-pulse"], scene: "zoom", label: "INSERT: a wrist, two fingers on the pulse (a red ring beats), a stopwatch: HEART RATE?", render: (t) => shotPulse(t) + HUD(t) },
  { t0: gapCut("z110", "z110b"), kind: "CU", subj: ["momo", "wrist"], scene: "zoom", label: "CLOSE-UP: Momo (the wrist in a round panel): Ooh! Something pushes up under the skin. Again and again!",
    render: (t) => cuWith(t, "momo", "z110b", { g0: "#6A2A3A", g1: "#8A3E50", seed: 501, pic: wristPic, pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zpush") - .1, px, py - r - 50, "PUSH... PUSH... PUSH!", 42, "#fff", "#8E1428") }) + HUD(t) },
  { t0: gapCut("z110b", "z110c"), kind: "CU", subj: ["pip", "wrist"], scene: "zoom", label: "CLOSE-UP: Pip (the wrist in a round panel): Um... is that the heart? All the way down at the wrist?",
    render: (t) => cuWith(t, "pip", "z110c", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 503, pic: wristPic, pre: "thinking", post: "surprised", cx: 1290,
      over: (t, px, py, r) => chipS(t, LA("z110c") + .8, px, py + r + 50, "THE HEART? AT THE WRIST?", 38, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z110c", "z110d"), kind: "CU", subj: ["basil", "heartbeat"], scene: "zoom", label: "CLOSE-UP: Basil (a heartbeat line in a round panel): A pulse. One push for every heartbeat. Obviously.",
    render: (t) => cuWith(t, "basil", "z110d", { g0: "#1E4A3A", g1: "#2E6A54", seed: 505, pic: heartBeatPic(75), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("zpulse") - .1, px, py - r - 50, "A PULSE", 50, P.sun) + chipS(t, LB("z110d") - .9, px, py + r + 50, "ONE PUSH = ONE HEARTBEAT", 38, "#fff", "#8E1428") }) + HUD(t) },
  { t0: gapCut("z110d", "z111"), kind: "CU", subj: ["basil", "heart-hard"], scene: "zoom", label: "CLOSE-UP: Basil (a big heartbeat in a round panel): How hard the heart beats. Big, strong beats. Obviously.",
    render: (t) => cuWith(t, "basil", "z111b", { side: "R", g0: "#3A2A5A", g1: "#54407A", seed: 507, pic: heartBeatPic(60, "#FFF6E4"), pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zhard") - .1, px, py + r + 50, "HOW HARD?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z111b", "z111c"), kind: "INS", subj: ["wrist-words"], scene: "zoom", label: "INSERT: the wrist and the stopwatch again: BEATS A MINUTE comes in next to the wrist", render: (t) => shotPulse(t, { t0: LA("z111c") - .4 }) + HUD(t) },
  { t0: gapCut("z111c", "z111d"), kind: "CU", subj: ["momo", "stopwatch"], scene: "zoom", label: "CLOSE-UP: Momo (the wrist and the stopwatch in a round panel): Ooh! Beats a minute. It's counting the beats, not how hard they are!",
    render: (t) => cuWith(t, "momo", "z111d", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 509, pic: watchPic, pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zbeats") - .1, px, py - r - 50, "BEATS A MINUTE", 44, P.sun) + chipS(t, LB("z111d") - 1.2, px, py + r + 50, "COUNTING, NOT HOW HARD", 38, "#fff", "#2F5F88") }) + HUD(t) },
  { t0: gapCut("z111d", "z111e"), kind: "CU", subj: ["pip", "stopwatch"], scene: "zoom", label: "CLOSE-UP: Pip (the stopwatch in a round panel): Um... so heart rate is how many times your heart beats in a minute!",
    render: (t) => cuWith(t, "pip", "z111e", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 511, pic: watchPic, pre: "thinking", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zhowmany") - .1, px, py + r + 50, "HOW MANY BEATS IN A MINUTE", 36, P.sun) }) + HUD(t) },
  { t0: gapCut("z111e", "z111f"), kind: "CU", subj: ["basil", "heartbeat-count"], scene: "zoom", label: "CLOSE-UP: Basil (a heartbeat line in a round panel, HEART RATE under it): Not how hard. How many. Noted.",
    render: (t) => cuWith(t, "basil", "z111g", { g0: "#1A4A6A", g1: "#2A6A8E", seed: 513, pic: heartBeatPic(75), pre: "sit", post: "sit",
      over: (t, px, py, r) => chipS(t, MK("zhrname") - .1, px, py - r - 50, "HEART RATE", 50, "#fff", "#8E1428") + chipS(t, LA("z111g") + .6, px, py + r + 50, "HOW MANY, NOT HOW HARD", 38, P.sun) }) + HUD(t) },
  { t0: gapCut("z111g", "z112"), kind: "INS", subj: ["chest"], scene: "zoom", label: "INSERT: a pupil's chest rising and falling: WHAT DO YOU NOTICE?", render: (t) => shotBreath(t, { q: 1 }) + HUD(t) },
  { t0: gapCut("z112", "z112b"), kind: "CU", subj: ["momo", "chest"], scene: "zoom", label: "CLOSE-UP: Momo (the chest in a round panel): Ooh! It rises as we breathe in, and falls as we breathe out!",
    render: (t) => cuWith(t, "momo", "z112b", { side: "R", g0: "#1E3A6A", g1: "#2E5490", seed: 515, pic: chestPic, pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zrises") - .1, px - 150, py + r + 50, "RISES", 44, "#fff", "#1F7FB0") + chipS(t, MK("zfalls") - .1, px + 150, py + r + 50, "FALLS", 44, "#fff", "#5A5470") }) + HUD(t) },
  { t0: gapCut("z112b", "z112c"), kind: "CU", subj: ["pip", "chest-big"], scene: "zoom", label: "CLOSE-UP: Pip (the chest in a round panel): Um... measure how big each breath is?",
    render: (t) => cuWith(t, "pip", "z112d", { g0: "#3A4A1E", g1: "#54683A", seed: 517, pic: chestPic, pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("zbig") - .1, px, py - r - 50, "HOW BIG?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z112d", "z112e"), kind: "INS", subj: ["wrist-again"], scene: "zoom", label: "INSERT: back to the wrist and the stopwatch: BEATS A MINUTE (what we counted there)", render: (t) => shotPulse(t, { t0: LA("z112e") - .4 }) + HUD(t) },
  { t0: gapCut("z112e", "z112f"), kind: "CU", subj: ["momo", "breath-count"], scene: "zoom", label: "CLOSE-UP: Momo (the chest and a breath counter in a round panel): Ooh! The beats in a minute. So count how many breaths you take in a minute!",
    render: (t) => cuWith(t, "momo", "z112f", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 519, pic: countPic, pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zbreaths") - .1, px, py + r + 50, "BREATHS A MINUTE", 42, P.sun) }) + HUD(t) },
  { t0: gapCut("z112f", "z112g"), kind: "INS", subj: ["chest-breath"], scene: "zoom", label: "INSERT: the chest and the breath counter: BREATHS A MINUTE (BREATHING RATE pops)", render: (t) => shotBreath(t, { count: 1 }) + HUD(t) },
  { t0: kwCut("z112g", "z103", "kwbr"), kind: "WIDE", subj: ["pip", "momo", "basil", "screen"], scene: "zoom", label: "WIDE: the trio by a screen of three pupils sitting, marching and jumping; Heart: Let's measure both. ZOOM IN!", render: (t) => shotScreenWide(t) + HUD(t) },
  { t0: MK("move") - .05, kind: "MOVE", subj: ["readings"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the screen's readings",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, SCR.x, SCR.y, shotScreenWide(t, { bare: 1 }), shotSit(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["charts-empty", "pupil-sit"], scene: "zoom", label: "INSERT: two bar charts with labelled axes (HEART RATE, BREATHING RATE), empty; the sitting pupil", render: (t) => shotSit(t) + HUD(t) },
  { t0: gapCut("z113", "z113b"), kind: "CU", subj: ["pip", "screen"], scene: "zoom", label: "CLOSE-UP: Pip (the three pupils in a round panel): Um... no. Same hearts, same heart rate, surely?",
    render: (t) => cuWith(t, "pip", "z113b", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 521, pic: fullPic((t) => shotScreenWide(t, { bare: 1 }), SCR.x, SCR.y - 30, 1.0), pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zsamehr") - .1, px, py + r + 50, "SAME HEART RATE?", 44, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z113b", "z113c"), kind: "INS", subj: ["charts-sitting", "pupil-sit", "momo"], scene: "zoom", label: "INSERT (Momo the host): SITTING STILL: the sitting bars rise: 75 and 20, red-traced; Momo reads them",
    render: (t) => withHost(t, shotSit(t, { host: 1 }), "momo", "z120", 1730, 1075, 380, { flip: true, pre: "pointing", post: "cheer", bx: 1300, by: 200 }) + HUD(t) },
  { t0: gapCut("z120", "z121"), kind: "INS", subj: ["charts-marching", "pupil-march", "basil"], scene: "zoom", label: "INSERT (Basil the host): MARCHING: the marching bars rise: 105 and 30, red-traced; Basil reads them",
    render: (t) => withHost(t, shotMarch(t, { host: 1 }), "basil", "z121", 1300, 1075, 400, { pre: "pointing", post: "arms_crossed", bx: 900, by: 200 }) + HUD(t) },
  { t0: gapCut("z121", "z122"), kind: "INS", subj: ["charts-jumping", "pupil-jump", "momo"], scene: "zoom", label: "INSERT (Momo the host): JUMPING: the jumping bars rise: 140 and 45, red-traced; Momo reads them",
    render: (t) => withHost(t, shotJump(t, { host: 1 }), "momo", "z122", 1700, 1075, 340, { flip: true, pre: "surprised", post: "cheer", bx: 960, by: 330 }) + HUD(t) },
  { t0: gapCut("z122", "z107"), kind: "CU", subj: ["pip", "charts"], scene: "zoom", label: "CLOSE-UP: Pip: Um... the bars keep climbing! (both charts beside him)", render: (t) => shotPipBars(t) + HUD(t) },
  { t0: gapCut("z107", "z114"), kind: "INS", subj: ["charts-both"], scene: "zoom", label: "INSERT: the two charts together: WHAT DO THE LINES DO?", render: (t) => shotTrend(t, { bare: 1, noTrend: 1 }) + chipS(t, LA("z114") + .8, 700, 130, "WHAT DO THE LINES DO?", 40, "#fff", "#2F5F88") + HUD(t) },
  { t0: gapCut("z114", "z114b"), kind: "CU", subj: ["basil", "charts"], scene: "zoom", label: "CLOSE-UP: Basil (both charts beside him): The heart line shoots up. The breathing line hardly moves. Obviously.",
    render: (t) => shotPipBars(t, { who: "basil", ids: "z114b", pre: "pointing", post: "arms_crossed", g0: "#1E4A3A", g1: "#2E6A54", seed: 523, over: (t) => chipS(t, MK("zhardly") - .1, 1345, 460, "HARDLY MOVES?", 44, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("z114b", "z114c"), kind: "CU", subj: ["momo", "chart-br"], scene: "zoom", label: "CLOSE-UP: Momo (the breathing chart in a round panel): Ooh! Twenty, then thirty, then forty-five. It more than doubles!",
    render: (t) => cuWith(t, "momo", "z114d", { side: "R", g0: "#163F78", g1: "#2F72B8", seed: 525, pic: fullPic((t) => softGround("#FFF8EA", "#FFFFFF", 9) + TF(700, 860, 1, chart521(t, { kind: "br", u: [1, 1, 1], hl: -1 })), 960, 600, 1.05), pre: "sit", post: "sit", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("zdouble") - .1, px, py + r + 50, "MORE THAN DOUBLES!", 42, P.sun) }) + HUD(t) },
  { t0: gapCut("z114d", "z114e"), kind: "CU", subj: ["basil", "both-climb"], scene: "zoom", label: "CLOSE-UP: Basil (both charts in a round panel): Hmm. Both lines climb. I was wrong.",
    render: (t) => cuWith(t, "basil", "z114e", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 527, pic: fullPic((t) => shotTrend(t, { bare: 1 }), 960, 620, .72), pre: "oops", post: "thinking",
      over: (t, px, py, r) => chipS(t, LA("z114e") + .5, px, py - r - 50, "BOTH LINES CLIMB", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("z114e", "z114f"), kind: "INS", subj: ["charts-trend", "pip"], scene: "zoom", label: "INSERT (Pip the host): the two charts together, a trend line traced over each as Pip says it (VIGOROUS pops): MORE VIGOROUS: HIGHER",
    render: (t) => withHost(t, shotTrend(t), "pip", "z114f", 1720, 1075, 300, { flip: true, pre: "pointing", post: "cheer", bx: 960, by: 200 }) + HUD(t) },
  { t0: gapCut("z114f", "z114g"), kind: "INS", subj: ["charts-trend-big", "vigorous"], scene: "zoom", label: "INSERT: the two charts big, both trend lines drawn: VIGOROUS pops (Heart)",
    render: (t) => shotTrend(t, { g0: "#CFE3FF", g1: "#F2F8FF" }) + HUD(t) },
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
  const who = o.who || "momo", ids = o.ids || "r102", P0 = act(ids, o.pre || "cheer", o.post || "cheer");
  return base + raft(t, 980 + dx, 800, 280, {}) + crew(t, 960 + dx, 660, 270, { mp: who === "momo" ? P0 : [[0, "cheer"]], pp: who === "pip" ? P0 : undefined, bp: who === "basil" ? P0 : undefined })
    + (o.over ? o.over(t) : "") + [].concat(ids).map((id) => say(id, 960, 240, t, { maxW: 560 })).join(""); }
// 27 WIDE: a leg muscle glowing (working hard); the drop small in the vessel below; NEEDS MORE: OXYGEN, DIGESTED FOOD
function shotMuscle(t, o = {}) { const g = .45 + .3 * Math.sin(t * 6);
  return rideMuscle519(t, {}) + glow519(960, 250, 560, g) + raft(t, 1250 + 20 * Math.sin(t), 820, 130, {}) + crew(t, 1240 + 20 * Math.sin(t), 755, 110, {})
    + (o.q ? chipA(t, LA("r112") + 1.2, 560, 820, "WORKING OR RESTING?", 44, "#fff", "#2F5F88") : "")
    + (o.sign ? chipA(t, LA("r112c") + .3, 560, 690, "NEEDS MORE:", 52, P.sun) + (t >= LA("r112c") + .55 ? TF(470, 820, spring(t, LA("r112c") + .55, .4), tag519("OXYGEN", 44)) : "")
    + (t >= LA("r112c") + .8 ? TF(560, 940, spring(t, LA("r112c") + .8, .4), tag519("DIGESTED FOOD", 44)) : "") : ""); }
// 28 WIDE: the lungs big on a soft pink ground, filling and emptying fast (PUFF-PUFF!): OXYGEN tags in, CARBON DIOXIDE tags out; the drop
// passing in the blood vessel below
const LUNG = { x: 880, y: 600, k: 2.2 };
// fix 12 Dec (audit): the windpipe, branching into both lungs (the lungs were two floating blobs), in the lungs' own units
const WPIPE521 = (() => { const d = "M0 -900 V-760 M0 -760 Q-4 -744 -36 -716 M0 -760 Q4 -744 36 -716"; let r = ""; for (let y = -884; y <= -776; y += 18) r += `M-12 ${y} H12 `;
  return `<path d="${d}" stroke="#B5455F" stroke-width="30" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#F6C2CD" stroke-width="19" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${r}" stroke="#D98497" stroke-width="5" stroke-linecap="round"/>`; })();
function shotLungs(t, o = {}) { const bp = .9, br = Math.sin(2 * Math.PI * t / bp), sc = 1 + .07 * br, inA = clamp((t - MK("rin") + .2) / .3), outA = clamp((t - MK("rout") + .2) / .3);
  let s = softGround("#FBD3DC", "#FFFFFF", 281) + `<path d="M-40 990 H1960" stroke="#8E1428" stroke-width="110"/><path d="M-40 990 H1960" stroke="url(#e519Blood)" stroke-width="86"/>`
    + TF(LUNG.x, LUNG.y, LUNG.k * sc, `<g transform="translate(0 650)">${WPIPE521}${bdLungs(t * 3.5, {})}</g>`);
  const u = ((t * .9) % 1), dx = ((t - SCN.ride.t0) * 260) % 2300 - 200;
  if (o.bare) return s;
  s += raft(t, dx, 985, 70, {});
  if (inA > 0) for (let i = 0; i < 2; i++) { const v = (u + i * .5) % 1; s += OP(inA * Math.sin(Math.PI * v), TF(lerp(300, 640, v) + 30 * i, lerp(150, 400, v), 1, tag519("OXYGEN", 36))); }
  if (outA > 0) for (let i = 0; i < 2; i++) { const v = (u + .25 + i * .5) % 1; s += OP(outA * Math.sin(Math.PI * v), TF(lerp(1150, 1480, v) + 30 * i, lerp(420, 150, v), 1, tag519("CARBON DIOXIDE", 34))); }
  return s + sfxWord(t, LA("r113c") + .5, 1400, 600, "PUFF-PUFF!", { size: 52, d: 1.4, rot: 8 })
    + chipA(t, MK("rin") - .1, 330, 720, "OXYGEN IN", 44, "#fff", "#1F7FB0") + chipA(t, MK("rout") - .1, o.host ? 1400 : 1530, 800, "CARBON DIOXIDE OUT", 40, "#fff", "#5A5470")
    + chipA(t, MK("rbreathe") - .1, 880, 890, "BREATHE FASTER?", 46, P.sun); }
// 29 WIDE: the heart beating fast (THUMP-THUMP!), the drop shooting along the blood vessel (ZOOM!): PUMPS FASTER, MORE QUICKLY
function shotFastHeart(t, o = {}) { const tt = t * 1.9, t0 = o.t0 || LA("r114c") - .3, x = ((t - t0) * 700) % 1500 - 260;
  return rideHeart519(tt, {}) + streaks518(t, 250, 420, 1, 10, "#FFFFFF", 1600) + raft(t, x, 330, 110, { tags: [["OXYGEN", 1], ["DIGESTED FOOD", 1]], tz: 18 }) + crew(t, x - 10, 268, 92, { mp: [[0, "surprised"]] })
    + sfxWord(t, t0 + .25, 1000, 600, "THUMP-THUMP!", { size: 58, d: 1.4, rot: 8 }) + sfxWord(t, MK("rdel") - .2, 560, 640, "ZOOM!", { size: 80, d: 1.0, rot: -6 })
    + chipA(t, MK("rheart") - .1, 1420, 960, "PUMPS FASTER", 50, P.sun) + chipA(t, MK("rquick") - .1, 600, 900, "MORE QUICKLY", 46, "#fff", "#7A1630"); }
// 30 TWO-SHOT: Basil and Pip big on the drop by the working muscle: OXYGEN and DIGESTED FOOD hop off into the muscle, CARBON DIOXIDE hops on
function shotHop(t) { const t0 = gapCut("r114e", "r106"), off = (k, d) => clamp((t - t0 - k) / d), a = off(.4, 1.1), b = off(.9, 1.1), c = off(1.6, 1.2);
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
// v2 round pictures for the ride close-ups
const musclePic = (sign) => { const f = musclePic0(sign); return sign ? f : (t, px, py, r) => f(t, px, py, r) + tpill(px, py + .55 * r, "LEG MUSCLE", Math.round(.15 * r), P.sun, P.ink, { w: 700 }); };
const musclePic0 = (sign) => fullPic((t) => rideMuscle519(t, {}) + glow519(960, 250, 560, .45 + .3 * Math.sin(t * 6)) + (sign ? TF(560, 690, 1, tpill(0, 0, "NEEDS MORE:", 52, P.sun, P.ink, { w: 700 })) + TF(470, 820, 1, tag519("OXYGEN", 44)) + TF(560, 940, 1, tag519("DIGESTED FOOD", 44)) : ""), sign ? 760 : 960, sign ? 600 : 420, sign ? .75 : .6);
const lungPic = (k = 1) => fullPic((t) => shotLungs(t, { bare: 1 }), LUNG.x, LUNG.y - 60, k);
const fastHeartPic = (t, px, py, r) => picBg("#FFF0F3")(t, px, py, r) + TF(px, py + 10, 1.15 * r / 240, heart519(t * 1.9, 1));
const dropPic = (t, px, py, r) => picBg("#FFF0F0")(t, px, py, r) + raft(t, px, py - .12 * r, .5 * r, { tags: [["OXYGEN", 1], ["DIGESTED FOOD", 1]], tz: Math.round(.09 * r) });
const foodPic = (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + TF(px, py, r / 260, tag519("DIGESTED FOOD", 40)) + TF(px, py + r * .45, r / 260, tag519("OXYGEN?", 36));
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the big body outline, a glow on the thigh; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["body-thigh", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big body outline, the blood vessels lit, a glow on the thigh (a working leg muscle); the trio; Heart: Shrink down, everyone, and ride the blood to a working muscle!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a blood vessel in the thigh */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a blood vessel in the thigh` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio on a red drop rushing along inside a blood vessel (WHOOSH!); Momo: Ooh! Everything is going so fast!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  /* v2 SOCRATIC: the ride worked out by the buddies: Basil's "air" tested by the drop (r111-r111e), Momo's "need less" by the muscle's sign
     (r112-r112f), Pip's "from the digested food" by the lungs (r113-r113g), Momo's "slower" by the heart and the drop (r114-r114e) */
  { t0: gapCut("r102", "r111"), kind: "CU", subj: ["basil", "heart"], scene: "ride", label: "CLOSE-UP: Basil (the heart in a round panel): Air, of course. Muscles need air. Obviously.", away: 1,
    render: (t) => cuWith(t, "basil", "r111b", { g0: "#5A0E20", g1: "#7A1E30", seed: 601, pic: fastHeartPic, pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rair") - .1, px, py - r - 50, "AIR?", 50, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("r111b", "r111c"), kind: "MED", subj: ["pip", "momo", "basil", "drop-look"], scene: "ride", label: "MEDIUM: the trio on the red drop: LOOK DOWN; Pip: Um... a red drop. We're riding in the blood!", away: 1,
    render: (t) => shotRush(t, { who: "pip", ids: "r111d", pre: "surprised", post: "pointing", over: (t) => chipS(t, MK("rblood") - .1, 960, 1010, "WE'RE IN THE BLOOD!", 46, "#fff", "#B5162E") }) + HUD(t) },
  { t0: gapCut("r111d", "r111e"), kind: "CU", subj: ["basil", "drop"], scene: "ride", label: "CLOSE-UP: Basil (the red drop in a round panel): Hmm. So the heart pumps blood, not air. Noted.", away: 1,
    render: (t) => cuWith(t, "basil", "r111e", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 603, pic: dropPic, pre: "oops", post: "thinking", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("rnotair") - .1, px, py + r + 50, "BLOOD, NOT AIR", 46, "#fff", "#B5162E") }) + HUD(t) },
  { t0: gapCut("r111e", "r112"), kind: "WIDE", subj: ["muscle"], scene: "ride", label: "WIDE: a leg muscle glowing, the drop small below: WORKING OR RESTING?", away: 1, render: (t) => shotMuscle(t, { q: 1 }) + HUD(t) },
  { t0: gapCut("r112", "r112b"), kind: "CU", subj: ["momo", "muscle"], scene: "ride", label: "CLOSE-UP: Momo (the glowing muscle in a round panel): Resting! Tired legs rest, so they need less.", away: 1,
    render: (t) => cuWith(t, "momo", "r112b", { g0: "#6A2A3A", g1: "#8A3E50", seed: 605, pic: musclePic(0), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("rless") - .1, px, py - r - 50, "NEED LESS?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("r112b", "r112c"), kind: "WIDE", subj: ["muscle-sign"], scene: "ride", label: "WIDE: the glowing muscle; the sign comes in: NEEDS MORE: OXYGEN, DIGESTED FOOD", away: 1, render: (t) => shotMuscle(t, { sign: 1 }) + HUD(t) },
  { t0: gapCut("r112c", "r112d"), kind: "CU", subj: ["pip", "sign"], scene: "ride", label: "CLOSE-UP: Pip (the muscle's sign in a round panel): Um... it says: needs more oxygen and digested food.", away: 1,
    render: (t) => cuWith(t, "pip", "r112d", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 607, pic: musclePic(1), pre: "pointing", post: "surprised", cx: 1290 }) + HUD(t) },
  { t0: gapCut("r112d", "r112e"), kind: "CU", subj: ["basil", "sign"], scene: "ride", label: "CLOSE-UP: Basil (the muscle's sign in a round panel): More, not less! A working muscle needs more oxygen and more digested food.", away: 1,
    render: (t) => cuWith(t, "basil", "r112e", { g0: "#1E4A3A", g1: "#2E6A54", seed: 609, pic: musclePic(1), pre: "surprised", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rmore") - .1, px, py - r - 50, "MORE, NOT LESS!", 46, P.sun) }) + HUD(t) },
  { t0: gapCut("r112e", "r112f"), kind: "CU", subj: ["momo", "tired"], scene: "ride", label: "CLOSE-UP: Momo (the glowing muscle in a round panel): Ooh. More? Even when the legs feel tired?", away: 1,
    render: (t) => cuWith(t, "momo", "r112f", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 611, pic: musclePic(0), pre: "oops", post: "thinking", cx: 1290,
      over: (t, px, py, r) => chipS(t, LA("r112f") + .9, px, py + r + 50, "EVEN WHEN TIRED?", 44, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("r112f", "r113"), kind: "CU", subj: ["pip", "food"], scene: "ride", label: "CLOSE-UP: Pip (DIGESTED FOOD in a round panel): Um... from the digested food?", away: 1,
    render: (t) => cuWith(t, "pip", "r113b", { g0: "#3A4A1E", g1: "#54683A", seed: 613, pic: foodPic, pre: "thinking", post: "thinking" }) + HUD(t) },
  { t0: gapCut("r113b", "r113c"), kind: "WIDE", subj: ["lungs"], scene: "ride", label: "WIDE: the lungs filling and emptying fast (PUFF-PUFF!)", away: 1, render: (t) => shotLungs(t) + HUD(t) },
  { t0: gapCut("r113c", "r113d"), kind: "CU", subj: ["momo", "lungs"], scene: "ride", label: "CLOSE-UP: Momo (the lungs in a round panel): Ooh! They fill and empty, faster and faster!", away: 1,
    render: (t) => cuWith(t, "momo", "r113d", { side: "R", g0: "#1E3A6A", g1: "#2E5490", seed: 615, pic: lungPic(1.1), pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("rfill") - .1, px, py + r + 50, "FASTER AND FASTER!", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("r113d", "r113e"), kind: "CU", subj: ["basil", "lungs"], scene: "ride", label: "CLOSE-UP: Basil (the lungs in a round panel): So we breathe faster, to take in more oxygen.", away: 1,
    render: (t) => cuWith(t, "basil", "r113e", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 617, pic: lungPic(1.1), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rin") - .1, px, py - r - 50, "MORE OXYGEN IN", 46, "#fff", "#1F7FB0") }) + HUD(t) },
  { t0: gapCut("r113e", "r113f"), kind: "WIDE", subj: ["lungs-out"], scene: "ride", label: "WIDE: the lungs filling and emptying fast: OXYGEN IN; then CARBON DIOXIDE OUT as Pip says it", away: 1,
    render: (t) => withHost(t, shotLungs(t, { host: 1 }), "pip", "r113g", 1800, 1075, 280, { flip: true, pre: "thinking", post: "cheer", bx: 1300, by: 200 }) + HUD(t) },
  { t0: gapCut("r113g", "r114"), kind: "CU", subj: ["momo", "heart-q"], scene: "ride", label: "CLOSE-UP: Momo (the heart in a round panel): Ooh! Slower, to save its strength?", away: 1,
    render: (t) => cuWith(t, "momo", "r114b", { g0: "#5A0E20", g1: "#7A1E30", seed: 619, pic: fastHeartPic, pre: "sit", post: "sit",
      over: (t, px, py, r) => chipS(t, MK("rslower") - .1, px, py - r - 50, "SLOWER?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("r114b", "r114c"), kind: "WIDE", subj: ["heart-fast", "drop"], scene: "ride", label: "WIDE: the heart beating fast (THUMP-THUMP!), the drop shooting along the blood vessel (ZOOM!)", away: 1, render: (t) => shotFastHeart(t) + HUD(t) },
  { t0: gapCut("r114c", "r114d"), kind: "CU", subj: ["pip", "heart-fast"], scene: "ride", label: "CLOSE-UP: Pip (the fast heart in a round panel): Um... the heart beats faster, and our drop shoots to the muscle!", away: 1,
    render: (t) => cuWith(t, "pip", "r114d", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 621, pic: fastHeartPic, pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("rbeats") - .1, px, py + r + 50, "BEATS FASTER!", 46, P.sun) }) + HUD(t) },
  { t0: gapCut("r114d", "r114e"), kind: "CU", subj: ["momo", "deliver"], scene: "ride", label: "CLOSE-UP: Momo (the drop with OXYGEN and DIGESTED FOOD in a round panel): Ooh! So the blood delivers oxygen and digested food more quickly!", away: 1,
    render: (t) => cuWith(t, "momo", "r114e", { g0: "#1A4A6A", g1: "#2A6A8E", seed: 623, pic: dropPic, pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("rquick") - .1, px, py - r - 50, "MORE QUICKLY!", 46, "#fff", "#7A1630") }) + HUD(t) },
  { t0: gapCut("r114e", "r106"), kind: "TWO", subj: ["basil", "pip", "muscle"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the drop by the working muscle: OXYGEN and DIGESTED FOOD hop off, CARBON DIOXIDE hops on; Basil: Faster heart. Faster deliveries. Noted.", away: 1, render: (t) => shotHop(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the drop; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big body outline", render: (t) => shotBackSize(t) + HUD(t) },
];
