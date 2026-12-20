// s3.js: P5 EP21 Explained: SIDE BY SIDE (three panels round the jumping pupil, DIGESTIVE · RESPIRATORY · CIRCULATORY, joined by plain lines;
// the digestive system big (DIGESTIVE SYSTEM pops: DIGESTED FOOD → BLOOD), red-traced; the respiratory system big (RESPIRATORY SYSTEM pops:
// OXYGEN IN, CARBON DIOXIDE OUT), red-traced; the circulatory panel lit and red-traced (CIRCULATORY SYSTEM pops: TO AND FROM EVERY PART), then
// all three glow together; Momo: three systems, one team!; SKELETAL and MUSCULAR join the team), SPOT THE MISTAKE (Basil's MY NOTES easel,
// THREE statements, the mistake on LINE 3: "The heart beats faster to pump more air to the muscles."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the
// arms-crossed ring (5 s, music at 10 %); "air" struck through in red, "The heart beats faster to pump more blood to the muscles." in green
// under it; Basil shy through the fix (his mouth still moves on his own line: no keepPose on a speaker); Pip reads the cream MARK SENTENCE
// strip; YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2 lights: THE ANSWER; FLAT vs STEEP HILL, the heartbeat faster on
// the hill; the hill pupil see-through: the heart glowing faster, the blood speeding to the legs; the score (YOU +1, Basil +1); Momo: tired
// legs need more, not less), THE PAYOFF (the top of the hill path: Momo puffing happily on the bench, her pulse racing (THUMP-THUMP-THUMP!)),
// the MARK SENTENCE cards (4), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 34: the team on a cream ground (three panels round the jumping pupil, named): SIDE BY SIDE, A TEAM
const TM = { x: 880, y: 620, k: 1.0 };
function shotTeam(t, o = {}) { return softGround("#FFF6E4", "#FFFFFF", 341) + TF(TM.x, TM.y, TM.k, team521(t, { names: !o.bare }))
    + (o.bare ? "" : chipA(t, MK("sside") - .1, 380, 150, "SIDE BY SIDE", 46, P.sun) + chipA(t, LA("s110") + 2.2, 1450, 990, "THREE SYSTEMS", 44, "#fff", "#2F5F88")); }
// fix 12 Dec (audit): food moving along the gut (gullet, stomach, the coiled intestine), in the digestive icon's own units
const FOODP521 = [[0, -826], [-4, -790], [-6, -700], [-4, -612], [30, -586], [86, -566], [84, -520], [40, -500], [-50, -480], [-52, -458], [0, -470], [52, -468], [40, -446], [-16, -446], [-58, -430], [-24, -418], [40, -420]];
const foodRun521 = (t) => [0, 1, 2, 3, 4].map((i) => { const u = (i / 5 + t * .12) % 1, [x, y] = along515(FOODP521, u); return `<circle cx="${n2(x)}" cy="${n2(y)}" r="7" fill="${FOODC519}" stroke="#8A4A10" stroke-width="2.5" opacity="${n2(Math.min(1, u * 10, (1 - u) * 10))}"/>`; }).join("");
// 35: the digestive system big in a round panel on a deep green ground, red-traced: DIGESTIVE SYSTEM; DIGESTED FOOD → BLOOD (DIGESTIVE SYSTEM pops)
function shotDig(t) { const r = clamp((t - MK("kwdig") - .2) / .7);
  return softGround("#1E6B4A", "#3FA273", 351) + roundPanel(560, 560, 340, `<rect x="220" y="220" width="680" height="680" fill="#FFFDF6"/>` + TF(560, 520, 2.7, sysIcon(t, 1, "dig") + `<g transform="scale(.5) translate(0 607)">${foodRun521(t)}</g>`), "#FFFDF6", "dg521")
    + LAB(redTrace(ringTrace(560, 560, 372), r, 8)) + chipA(t, MK("kwdig") + 2.5, 560, 960, "DIGESTIVE SYSTEM", 46, "#fff", "#0A8F6A")
    + chipA(t, MK("sdf") - .1, 1250, 560, "DIGESTED FOOD", 46, "#fff", FOODC519) + chipA(t, MK("sblood") - .1, 1250, 700, "→ INTO THE BLOOD", 44, "#fff", "#B5162E"); }
// 36: the respiratory system big in a round panel on a deep blue ground, red-traced: OXYGEN IN, CARBON DIOXIDE OUT (RESPIRATORY SYSTEM pops)
function shotResp(t, o = {}) { const r = clamp((t - MK("kwresp") - .2) / .7);
  return softGround(o.g0 || "#163F78", o.g1 || "#2F72B8", 361) + roundPanel(1150, 690, 280, `<rect x="870" y="410" width="560" height="560" fill="#FFFDF6"/>` + TF(1150, 700, 1.25 * (1 + .05 * Math.sin(2 * Math.PI * t / 2.6)), sysIcon(t * 1.4, 1, "resp"))   /* fix 12 Dec: the lungs breathe in and out */, "#FFFDF6", "rs521")
    + LAB(redTrace(ringTrace(1150, 690, 310), r, 8)) + chipA(t, MK("kwresp") + 2.5, 1150, 1030, "RESPIRATORY SYSTEM", 42, "#fff", "#1F7FB0")
    + chipA(t, MK("sox") - .1, 470, 620, "OXYGEN IN", 46, "#fff", OXC519) + chipA(t, MK("sco") - .1, 470, 760, "CARBON DIOXIDE OUT", 40, "#fff", COC519); }
// 37: the team on a deep plum ground: the circulatory panel lit and red-traced (CIRCULATORY SYSTEM pops): TO AND FROM EVERY PART; then all three
// glow together
const TC3 = { x: 860, y: 600, k: .8 };
function shotCirc(t, o = {}) { const [cx, cy] = teamAt521(2, TC3.x, TC3.y, TC3.k), r = clamp((t - MK("kwcirc") - .2) / .7), all = o.all ? clamp((t - LA("s114c") - .6) / .5) : 0;
  return softGround(o.g0 || "#3A1E4A", o.g1 || "#5A2E6A", 371) + TF(TC3.x, TC3.y, TC3.k, team521(t, { lit: 2, all }))
    + LAB(redTrace(ringTrace(cx, cy, 150), r, 8)) + chipA(t, MK("kwcirc") + 2.5, cx, cy + 175, "CIRCULATORY SYSTEM", 36, "#fff", "#B5162E")
    + chipA(t, MK("severy") - .1, 520, 1010, "TO AND FROM EVERY PART", 42, P.sun); }
// 38 CU: Momo (one team!), the team small in a round panel beside her (a deep teal ground)
function shotMomoTeam(t) { return softGround("#0F4A5A", "#1E6A7A", 381) + roundPanel(1250, 690, 250, `<rect x="1000" y="440" width="500" height="500" fill="#FFF6E4"/>` + TF(1250, 720, .36, team521(t, { all: 1 })), "#FFF6E4", "mt521")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1000, 200, t, { maxW: 560 }); }
// 39: the team on a warm gold ground: SKELETAL and MUSCULAR join it
const TS = { x: 880, y: 540, k: .92 };
function shotJoin(t) { const a = gapCut("s105", "s115");
  return softGround("#FFE9B0", "#FFF6DA", 391) + TF(TS.x, TS.y, TS.k, team521(t, { all: 1, sm: 1, smt: Math.max(a + .2, MK("sskel") - .15) }))
    + chipA(t, MK("smove") - .1, 900, 1035, "HELP YOU MOVE", 44, "#fff", "#6A5A35"); }
// v2 round pictures for the side-by-side close-ups
const digPic = (t, px, py, r) => picBg("#FFFDF6")(t, px, py, r) + TF(px, py - 40 * r / 340, 2.7 * r / 340, sysIcon(t, 1, "dig") + `<g transform="scale(.5) translate(0 607)">${foodRun521(t)}</g>`);
const respPic = (t, px, py, r) => picBg("#FFFDF6")(t, px, py, r) + TF(px, py + 10 * r / 280, 1.25 * r / 280 * (1 + .05 * Math.sin(2 * Math.PI * t / 2.6)), sysIcon(t * 1.4, 1, "resp"));
const teamPic = (o = {}) => (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + TF(px, py + 30 * r / 250, .36 * r / 250, team521(t, { all: 1, ...o }));
const circPic = (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + (() => { const k = r / 200, [cx, cy] = teamAt521(2, 0, 0, 1); return TF(px - cx * k, py - cy * k, k, team521(t, { lit: 2 })); })();
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["team"], scene: "side", label: "INSERT: side by side: three panels round the jumping pupil (DIGESTIVE, RESPIRATORY, CIRCULATORY), joined by plain lines: SIDE BY SIDE", render: (t) => shotTeam(t) + HUD(t) },
  /* v2 SOCRATIC: each system worked out by the buddies before Heart names it (s111-s111g, s112-s112i, s113-s113g), then the team (s114-s115c) */
  { t0: gapCut("s110", "s111"), kind: "CU", subj: ["basil", "lungs-guess"], scene: "side", label: "CLOSE-UP: Basil (the lungs in a round panel): From the lungs, with the air. Obviously.",
    render: (t) => cuWith(t, "basil", "s111b", { g0: "#3A2A5A", g1: "#54407A", seed: 701, pic: respPic, pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("sair") - .1, px, py - r - 50, "FROM THE AIR?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s111b", "s111c"), kind: "INS", subj: ["digestive"], scene: "side", label: "INSERT: the first system big: food moving along the gut (DIGESTIVE SYSTEM pops later)", render: (t) => shotDig(t) + HUD(t) },
  { t0: gapCut("s111c", "s111d"), kind: "CU", subj: ["momo", "digestive"], scene: "side", label: "CLOSE-UP: Momo (the gut in a round panel): Ooh! Down to the stomach and the intestines. It gets broken down there!",
    render: (t) => cuWith(t, "momo", "s111d", { side: "R", g0: "#1E6B4A", g1: "#3FA273", seed: 703, pic: digPic, pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("sbroken") - .1, px, py + r + 50, "BROKEN DOWN", 46, P.sun) }) + HUD(t) },
  { t0: gapCut("s111d", "s111e"), kind: "CU", subj: ["pip", "digestive"], scene: "side", label: "CLOSE-UP: Pip (the gut in a round panel): Um... it breaks down food, so digested food can enter the blood!",
    render: (t) => cuWith(t, "pip", "s111e", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 705, pic: digPic, pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("sdf") - .1, px, py - r - 50, "DIGESTED FOOD", 44, "#fff", FOODC519) + chipS(t, MK("sblood") - .1, px, py + r + 50, "→ INTO THE BLOOD", 42, "#fff", "#B5162E") }) + HUD(t) },
  { t0: gapCut("s111e", "s111f"), kind: "INS", subj: ["digestive-name"], scene: "side", label: "INSERT: the digestive system big, red-traced (DIGESTIVE SYSTEM pops): DIGESTED FOOD → INTO THE BLOOD", render: (t) => shotDig(t) + HUD(t) },
  { t0: kwCut("s111f", "s111g", "kwdig"), kind: "CU", subj: ["basil", "food-not-air"], scene: "side", label: "CLOSE-UP: Basil (the gut in a round panel): Hmm. From food, not from the air. Noted.",
    render: (t) => cuWith(t, "basil", "s111g", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 707, pic: digPic, pre: "oops", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, LA("s111g") + .6, px, py + r + 50, "FROM FOOD, NOT AIR", 42, P.sun) }) + HUD(t) },
  { t0: gapCut("s111g", "s112"), kind: "INS", subj: ["respiratory"], scene: "side", label: "INSERT: the second system big: the lungs breathing in and out", render: (t) => shotResp(t) + HUD(t) },
  { t0: gapCut("s112", "s112b"), kind: "CU", subj: ["momo", "lungs"], scene: "side", label: "CLOSE-UP: Momo (the lungs in a round panel): Ooh! The lungs!",
    render: (t) => cuWith(t, "momo", "s112b", { g0: "#163F78", g1: "#2F72B8", seed: 709, pic: respPic, pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("slungs") - .1, px, py - r - 50, "THE LUNGS!", 46, P.sun) }) + HUD(t) },
  { t0: gapCut("s112b", "s112c"), kind: "CU", subj: ["pip", "lungs-guess"], scene: "side", label: "CLOSE-UP: Pip (the lungs in a round panel): Um... carbon dioxide?",
    render: (t) => cuWith(t, "pip", "s112d", { side: "R", g0: "#3A4A1E", g1: "#54683A", seed: 711, pic: respPic, pre: "thinking", post: "thinking", cx: 1290,
      over: (t, px, py, r) => chipS(t, LA("s112d") + .5, px, py + r + 50, "TAKE IN CARBON DIOXIDE?", 38, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s112d", "s112e"), kind: "CU", subj: ["basil", "sign"], scene: "side", label: "CLOSE-UP: Basil (the muscle's sign from the ride in a round panel): Oxygen. And carbon dioxide went the other way, out through the lungs.",
    render: (t) => cuWith(t, "basil", "s112f", { g0: "#1E4A3A", g1: "#2E6A54", seed: 713, pic: musclePic(1), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, LA("s112e") + .8, px, py - r - 50, "THE MUSCLE'S SIGN", 42, "#fff", "#2F5F88") }) + HUD(t) },
  { t0: gapCut("s112f", "s112g"), kind: "INS", subj: ["respiratory-io", "momo"], scene: "side", label: "INSERT (Momo the host): the lungs big: OXYGEN IN, CARBON DIOXIDE OUT as Momo says it (RESPIRATORY SYSTEM pops)",
    render: (t) => withHost3(t, shotResp(t), "momo", "s112g", 1720, 1075, 330, { flip: true, pre: "surprised", post: "cheer", bx: 1300, by: 200 }) + HUD(t) },
  { t0: gapCut("s112g", "s112h"), kind: "INS", subj: ["respiratory-io-big", "kw"], scene: "side", label: "INSERT: the lungs big, OXYGEN IN, CARBON DIOXIDE OUT (RESPIRATORY SYSTEM pops, Heart)",
    render: (t) => shotResp(t, { g0: "#FFE3CC", g1: "#FFF8F0" }) + HUD(t) },
  { t0: kwCut("s112h", "s112i", "kwresp"), kind: "CU", subj: ["pip", "in-out"], scene: "side", label: "CLOSE-UP: Pip (the lungs in a round panel): Um... in with oxygen, out with carbon dioxide. Got it.",
    render: (t) => cuWith(t, "pip", "s112i", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 715, pic: respPic, pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, LA("s112i") + .3, px - 120, py - r - 50, "OXYGEN IN", 42, "#fff", OXC519) + chipS(t, LA("s112i") + 1.4, px, py + r + 50, "CARBON DIOXIDE OUT", 40, "#fff", COC519) }) + HUD(t) },
  { t0: gapCut("s112i", "s113"), kind: "INS", subj: ["circulatory"], scene: "side", label: "INSERT: the third system: the circulatory panel lit (the heart and blood vessels)", render: (t) => shotCirc(t) + HUD(t) },
  { t0: gapCut("s113", "s113b"), kind: "CU", subj: ["momo", "makes"], scene: "side", label: "CLOSE-UP: Momo (the circulatory panel in a round panel): Ooh! It makes the oxygen?",
    render: (t) => cuWith(t, "momo", "s113b", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 717, pic: circPic, pre: "thinking", post: "thinking", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("smakes") - .1, px, py + r + 50, "MAKES OXYGEN?", 44, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s113b", "s113c"), kind: "CU", subj: ["basil", "drop"], scene: "side", label: "CLOSE-UP: Basil (the red drop from the ride in a round panel): It carried oxygen and digested food to the muscle.",
    render: (t) => cuWith(t, "basil", "s113d", { g0: "#5A0E20", g1: "#7A1E30", seed: 719, pic: dropPic, pre: "sit", post: "sit",
      over: (t, px, py, r) => chipS(t, MK("scarried") - .1, px, py - r - 50, "TO THE MUSCLE", 44, "#fff", "#B5162E") }) + HUD(t) },
  { t0: gapCut("s113d", "s113e"), kind: "CU", subj: ["pip", "every-part"], scene: "side", label: "CLOSE-UP: Pip (the body outline, its vessels lit, in a round panel): Um... and it carried carbon dioxide away. To and from every part of the body!",
    render: (t) => cuWith(t, "pip", "s113e", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 721, pic: (t, px, py, r) => picBg("#FFF6F4")(t, px, py, r) + TF(px, py + r * .97, r * .0019, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 })), pre: "thinking", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("severy") - .1, px, py + r + 50, "TO AND FROM EVERY PART", 40, P.sun) }) + HUD(t) },
  { t0: gapCut("s113e", "s113f"), kind: "INS", subj: ["circulatory-name"], scene: "side", label: "INSERT: the circulatory panel lit and red-traced (CIRCULATORY SYSTEM pops): TO AND FROM EVERY PART", render: (t) => shotCirc(t) + HUD(t) },
  { t0: kwCut("s113f", "s113g", "kwcirc"), kind: "CU", subj: ["momo", "carries"], scene: "side", label: "CLOSE-UP: Momo (the circulatory panel in a round panel): Ooh. It carries the oxygen. It doesn't make it.",
    render: (t) => cuWith(t, "momo", "s113g", { g0: "#6A2A3A", g1: "#8A3E50", seed: 723, pic: circPic, pre: "oops", post: "cheer",
      over: (t, px, py, r) => chipS(t, LA("s113g") + .5, px, py - r - 50, "CARRIES, NOT MAKES", 42, P.sun) }) + HUD(t) },
  { t0: gapCut("s113g", "s114"), kind: "CU", subj: ["basil", "alone"], scene: "side", label: "CLOSE-UP: Basil (the circulatory panel in a round panel): The circulatory system could. It does all the delivering. Obviously.",
    render: (t) => cuWith(t, "basil", "s114b", { side: "R", g0: "#3A2A5A", g1: "#54407A", seed: 725, pic: circPic, pre: "thinking", post: "arms_crossed", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("salone") - .1, px, py + r + 50, "ONE SYSTEM ALONE?", 42, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("s114b", "s114c"), kind: "INS", subj: ["team-glow"], scene: "side", label: "INSERT: all three panels glow together, joined (Heart)",
    render: (t) => shotCirc(t, { all: 1, g0: "#FFEFD2", g1: "#FFFFFF" }) + HUD(t) },
  { t0: gapCut("s114c", "s114d"), kind: "INS", subj: ["team-glow", "pip"], scene: "side", label: "INSERT (Pip the host): all three panels glow together, joined; Pip: Um... from the other two. Without them, the blood has nothing to deliver.",
    render: (t) => withHost3(t, shotCirc(t, { all: 1 }), "pip", "s114d", 1720, 1075, 340, { flip: true, pre: "thinking", post: "cheer", bx: 1300, by: 200 }) + HUD(t) },
  { t0: gapCut("s114d", "s105"), kind: "CU", subj: ["momo", "team"], scene: "side", label: "CLOSE-UP: Momo: Three systems, one team! (the team in a round panel beside her)", render: (t) => shotMomoTeam(t) + HUD(t) },
  { t0: gapCut("s105", "s115"), kind: "INS", subj: ["team-join", "basil"], scene: "side", label: "INSERT (Basil the host): SKELETAL and MUSCULAR join the team as Basil names them: HELP YOU MOVE",
    render: (t) => withHost3(t, shotJoin(t), "basil", "s115b", 1730, 1075, 360, { flip: true, pre: "thinking", post: "arms_crossed", bx: 1300, by: 200 }) + HUD(t) },
  { t0: gapCut("s115b", "s115c"), kind: "CU", subj: ["momo", "team-all"], scene: "side", label: "CLOSE-UP: Momo (the whole team in a round panel): Ooh! Even more teammates. All our systems work together!",
    render: (t) => cuWith(t, "momo", "s115c", { side: "R", g0: "#5A3A1A", g1: "#7A5430", seed: 727, pic: teamPic({ sm: 1, smt: -9 }), pre: "surprised", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("stog") - .1, px, py + r + 50, "ALL WORK TOGETHER!", 44, P.sun) }) + HUD(t) },
];
const withHost3 = (t, base, who, ids, x, y, h, o = {}) => base + host(who, x, y, h, t, ids, o.pre || "thinking", o.post || "sit", { flip: !!o.flip }) + [].concat(ids).map((id) => say(id, o.bx || 960, o.by || 200, t, { maxW: 600 })).join("");
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the foot of the hill soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("hill521", [wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB521(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + TF(960, 330, 1 + .03 * Math.sin(t * 4.5), `<g transform="translate(-960 -330)">${slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2))}</g>`)   /* fix 12 Dec: the prompt pulses */ + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "The more vigorous an activity,", "the higher the breathing rate."], ["2", "The respiratory system takes in oxygen", "and gives out carbon dioxide."], ["3", "The heart beats faster to pump", "more air to the muscles."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM521}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM521, z = 40, row = (x, y, s, c = INK521, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "The heart beats faster to pump more ", w0 = "air", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -140, p0) + row(xa, -140, w0, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, -10, "The heart beats faster to pump", "#1F8A4C", 46) + row(-520, 60, "more blood to the muscles.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES at the foot of the hill; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelB521(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the respiratory system takes in oxygen and gives out carbon dioxide), then line 3 lit (the heart beats faster to pump more air to the muscles); Basil small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelB521(t, { lit: noteLit(t) })) + stageCast("basil", 1690, 1092, 360, t, { flip: true, look: -4 - 3 * Math.sin(t * 1.4), poses: [[0, "sit"], [LA("n102") - .15, "pointing"], [LA("n102") + 1.6, "sit"], [LA("n102b") - .15, "thinking"]], jump: [[LA("n102") - .12, 12], [LA("n102b") - .12, 12]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  /* v2 SOCRATIC: the fix is Momo's (n110, n110b), from the red drop they rode; Basil shy at the side */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT (Momo the host): 'air' struck through in red; 'The heart beats faster to pump more blood to the muscles.' in green under it; Momo: Line three! We rode a red drop. The heart pumps blood, not air!", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB521(t, { lit: [0, 0, 0], ...fixState(t) })) + host("momo", 1740, 1080, 360, t, "n110", "pointing", "cheer", { flip: true }) + say("n110", 1300, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("n110", "n110b"), kind: "CU", subj: ["momo", "drop"], scene: "spot", label: "CLOSE-UP: Momo (the red drop with OXYGEN and DIGESTED FOOD in a round panel): And the blood carries oxygen and digested food to the muscles.",
    render: (t) => cuWith(t, "momo", "n110b", { side: "R", g0: "#5A0E20", g1: "#7A1E30", seed: 801, pic: fullPic((t) => shotRush(t, { bare: 1 }) + raft(t, 960, 640, 300, { tags: [["OXYGEN", 1], ["DIGESTED FOOD", 1]], tz: 30 }), 960, 620, 1.4), pre: "cheer", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, LA("n110b") + 1.2, px, py + r + 50, "BLOOD, NOT AIR", 46, "#fff", "#B5162E") }) + HUD(t) },
  { t0: gapCut("n110b", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1500, 740, .68, fixedCard())) + stageCast("basil", 610, 1430, 1050, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (confident), Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelB521(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["heart", "pumps", "blood"], 960, 6)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("momo", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 902, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelB521(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1360, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const COL2 = [440, 1080];   /* both columns left of the key-word shelf (top right) */
// 51: FLAT GROUND | STEEP HILL in two round panels on a lilac ground, a heartbeat icon under each (slow | fast, the fast one red-traced)
function shotFlatSteep(t) { const r = clamp((t - MK("asteep") + .1) / .7);
  const flat = `<rect x="${COL2[0] - 290}" y="250" width="580" height="580" fill="#D6EEFF"/><rect x="${COL2[0] - 290}" y="660" width="580" height="200" fill="#7CC25A"/><path d="M${COL2[0] - 290} 664 H${COL2[0] + 290}" stroke="#E6A27E" stroke-width="22"/>` + TF(COL2[0], 664, .95, pupil521(t, "walk", { speed: 5 }));
  const hillP = `<rect x="${COL2[1] - 290}" y="250" width="580" height="580" fill="#D6EEFF"/><path d="M${COL2[1] - 300} 860 L${COL2[1] + 300} 420 V860Z" fill="#7CC25A" stroke="#3E7E30" stroke-width="6"/><path d="M${COL2[1] - 300} 864 L${COL2[1] + 300} 424" stroke="#E6A27E" stroke-width="22"/>` + TF(COL2[1], 640, .95, pupil521(t, "climb", { speed: 4 }));
  return softGround("#EFE8FA", "#FFFFFF", 511) + roundPanel(COL2[0], 540, 290, flat, "#D6EEFF", "fs521a") + roundPanel(COL2[1], 540, 290, hillP, "#D6EEFF", "fs521b")
    + TF(COL2[0], 915, .62, hbIcon521(t, { bpm: 75, w: 380 })) + TF(COL2[1], 915, .62, hbIcon521(t, { bpm: 135, w: 380 })) + LAB(redTrace(`M${COL2[1] - 205} 848 H${COL2[1] + 205} V982 H${COL2[1] - 205}Z`, r, 7))
    + chipA(t, SCN.answer.t0, COL2[0], 190, "FLAT GROUND", 42, "#fff", "#2E7A28") + chipA(t, MK("asteep") - .1, COL2[1], 190, "STEEP HILL", 42, "#fff", "#8A3A1E")
    + chipA(t, LA("a110") + 1.0, 1560, 640, "HEART RATE?", 42, "#fff", "#8E1428"); }
// 52: the hill pupil see-through on a sky ground: the heart glowing faster, the blood speeding to the leg muscles: PUMPS FASTER, MORE QUICKLY
function shotClimbSee(t, o = {}) { const x = 900 + 46 * Math.max(0, t - (o.t0 || gapCut("a111c", "a111d"))), y = slopeY521(x) + 240;   /* fix 12 Dec (audit): he climbs along the slope */
  return `<rect width="1920" height="1080" fill="#DDF0FF"/><g transform="translate(0 240)">${slope521(t, { sky: "#DDF0FF" })}</g>` + TF(x, y + 4, 1, climbSee521(t, { k: 2.1, bpm: 135, flow: 1.6 }))
    + (o.bare ? "" : chipA(t, MK("aheart") - .1, 430, 420, "PUMPS FASTER", 52, P.sun) + chipA(t, MK("adel") - .1, 430, 560, "BLOOD DELIVERS MORE QUICKLY", 36, "#fff", "#B5162E")); }
const flatSteepPic = fullPic((t) => shotFlatSteep(t), 760, 560, 1.0);
const SH_ANSWER = () => [
  /* v2 SOCRATIC: the answer worked out by the buddies (a110-a111f) before Heart gives it (a112) */
  { t0: SCN.answer.t0, kind: "INS", subj: ["flat-steep"], scene: "answer", label: "INSERT: side by side: FLAT GROUND | STEEP HILL, the heartbeat icons (the hill one red-traced): HEART RATE?", render: (t) => shotFlatSteep(t) + HUD(t) },
  { t0: gapCut("a110", "a111"), kind: "CU", subj: ["basil", "flat-steep"], scene: "answer", label: "CLOSE-UP: Basil (FLAT | STEEP in a round panel): Hmm. Walking up a steep hill is harder work. It's more vigorous.",
    render: (t) => cuWith(t, "basil", "a111", { g0: "#3A2A5A", g1: "#54407A", seed: 901, pic: flatSteepPic, pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("avig") - .1, px, py - r - 50, "MORE VIGOROUS", 46, P.sun) }) + HUD(t) },
  { t0: gapCut("a111", "a111b"), kind: "CU", subj: ["momo", "sign"], scene: "answer", label: "CLOSE-UP: Momo (the muscle's sign from the ride in a round panel): Ooh! They need more oxygen and digested food, like the sign said!",
    render: (t) => cuWith(t, "momo", "a111c", { side: "R", g0: "#1E4A3A", g1: "#2E6A54", seed: 903, pic: musclePic(1), pre: "thinking", post: "cheer", cx: 1290,
      over: (t, px, py, r) => chipS(t, MK("aneed") - .1, px, py + r + 50, "NEED MORE", 46, "#fff", "#7A1630") }) + HUD(t) },
  { t0: gapCut("a111c", "a111d"), kind: "INS", subj: ["climb-see", "pip"], scene: "answer", label: "INSERT (Pip the host): the hill pupil outline: the heart glowing faster, red drops speeding to the legs; Pip: Um... the heart beats faster, and red drops rush to the legs!",
    render: (t) => withHost3(t, shotClimbSee(t), "pip", "a111e", 220, 1075, 330, { pre: "thinking", post: "cheer", bx: 700, by: 200 }) + HUD(t) },
  { t0: gapCut("a111e", "a111f"), kind: "CU", subj: ["momo", "heartbeat-fast"], scene: "answer", label: "CLOSE-UP: Momo (a fast heartbeat in a round panel): Ooh! So the blood delivers them more quickly. The heart rate goes up!",
    render: (t) => cuWith(t, "momo", "a111f", { g0: "#6A2A3A", g1: "#8A3E50", seed: 905, pic: heartBeatPic(135), pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, LB("a111f") - 1.3, px, py - r - 50, "HEART RATE GOES UP!", 44, P.sun) }) + HUD(t) },
  { t0: gapCut("a111f", "a112"), kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (higher) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null, kf: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 + .03 * Math.sin(t * 4.5) : 1 + .012 * Math.sin(t * 2 + n) }) + HUD(t) },
  { t0: gapCut("a112", "a104"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo", "heartbeat"], scene: "answer", label: "CLOSE-UP: Momo: Ooh. Tired legs need more, not less. Got it. (oops before her line; a fast heartbeat in a round panel beside her)",
    render: (t) => softGround("#2A3A6A", "#3E4E8E", 541) + roundPanel(1300, 700, 250, `<rect x="1050" y="450" width="500" height="500" fill="#FFF0F3"/>` + TF(1320, 700, .72, hbIcon521(t, { bpm: 135, w: 360 })), "#FFF0F3", "mh521")
      + stageCast("momo", 600, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "cheer"]] }) + say("a105", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   A short WIDE at the top of the hill path (a cut: no walk or run poses): Momo on the top bench, puffing happily, her paws on her wrist, the
   pulse racing (THUMP-THUMP-THUMP!); Pip and Basil on the path just below. Then the MEDIUM: Momo close on the bench: "So THAT's how! Up the
   hill, my heart rate went higher, not lower. Phew!". The pulse is held in her talking painting (the sit paintings), so her mouth moves. */
function shotPayWide(t) { const a = MK("yta"), c = [1500, 520], z = 1.3, sp = [960, 640], [mx, my] = W2S(c, z, sp, ...SEAT("top"));
  return hill(c, z, sp) + stageCast("pip", ...W2S(c, z, sp, 1000, hillY521(1000) + 40), 300, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", ...W2S(c, z, sp, 1210, hillY521(1210) + 40), 310, t, { poses: [[0, "thinking"]], look: 3 })
    + stageCast("momo", mx, my + 22, 320, t, { flip: true, look: -3, poses: [[0, "sit"]], noreact: true, achieved: true, held: PULSE_FAST, jump: [[a + .3, 10], [a + .9, 10]] })
    + sfxWord(t, a + .2, 1300, 780, "THUMP-THUMP-THUMP!", { size: 32, d: 1.5, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const c = [1830, 340], z = 2.1, sp = [1260, 740], [mx, my] = W2S(c, z, sp, ...SEAT("top"));
  return hill(c, z, sp, { blur: 2 }) + stageCast("momo", mx, my + 50, 700, t, { flip: true, look: -3, noreact: true, achieved: true, poses: [[0, "sit"]], held: PULSE_FAST })
    + chipA(t, MK("yhigher") - .1, 520, 880, "HEART RATE: HIGHER", 50, P.sun) + say("y101", 600, 210, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "hill-top"], scene: "payoff", label: "WIDE (the payoff): the top of the hill path: Momo puffing happily on the bench, paws on her wrist (THUMP-THUMP-THUMP!); Pip and Basil on the path just below", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "hill-top"], scene: "payoff", label: "MEDIUM (the payoff): Momo on the bench at the top: So THAT's how! Up the hill, my heart rate went higher, not lower. Phew! (her pulse racing)", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before): card 1 Pip (z107 "the bars keep climbing!": he thought it was the same heart, the same speed, and found the rates go up); card 2
   Basil (r106 "Faster heart. Faster deliveries. Noted.": he learnt why); card 3 Momo (s105 "Three systems, one team!"); card 4 Momo (a105
   "Tired legs need more, not less. Got it.": her pick was wrong). */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [0, 1, 5, 6, 7, 8, 9, 11], bgc: "#2A4A7A", size: 52, others: ["momo", "basil"], set: "screen" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [6, 7, 8, 9, 10], bgc: "#6A3A7A", size: 54, others: ["pip", "momo"], set: "muscle" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [5, 6, 12, 13], bgc: "#2A5A4A", size: 50, others: ["pip", "basil"], set: "hill" },
  { sid: "m4s", id: "m104", who: "momo", disc: P.momo, keyAt: [1, 2, 6, 8, 9], bgc: "#7A3A2A", size: 56, others: ["pip", "basil"], set: "climb" }];
const MSFOOT = "Primary 5 Science · Systems · Respiratory and Circulatory Systems: systems working together";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "screen" ? shotScreenWide(t, { bare: 1 }) : m.set === "muscle" ? rideMuscle519(t, {}) : m.set === "hill" ? stageBG("hill521", [1100, 600], 1.2, [960, 540]) : shotClimbSee(t, { bare: 1 });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "ride", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_breathing_rate", "hk_vigorous"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_digestive_system", "hk_respiratory_system"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (TheOneApp spelling list 21: heart
   rate, breathing rate, vigorous, digestive system, respiratory system, circulatory system), spelt the same. Each pops in the order first said:
   HEART RATE (l103, on the hill question), BREATHING RATE (z102, on the chest), VIGOROUS (z108, on the charts' trend), DIGESTIVE SYSTEM (s102),
   RESPIRATORY SYSTEM (s103), CIRCULATORY SYSTEM (s104); the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines
   in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["HEART RATE", "kwhr", { at: [600, 830], size: 90 }], ["BREATHING RATE", "kwbr", { at: [1220, 300], size: 80 }], ["VIGOROUS", "kwvig", { at: [1000, 250], size: 100 }],
 ["DIGESTIVE SYSTEM", "kwdig", { at: [1260, 840], size: 72 }], ["RESPIRATORY SYSTEM", "kwresp", { at: [520, 300], size: 70 }], ["CIRCULATORY SYSTEM", "kwcirc", { at: [1470, 900], size: 64 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_heart_rate", "hk_breathing_rate", "hk_vigorous", "hk_digestive_system", "hk_respiratory_system", "hk_circulatory_system");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...msCard(1, MK("card2") + .05), ...SH_SIDE(), ...msCard(2, MK("card3") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
