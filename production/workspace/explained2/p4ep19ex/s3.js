// s3.js: P4 EP19 Explained: SIDE BY SIDE (the big mug and the small cup, each with its thermometer: the "?" tags flip to 60 °C and 60 °C,
// each reading red-traced; Pip: the same temperature!; the cooling graph (the cocoa 60 -> ROOM TEMPERATURE 30 °C, the line red-traced);
// the warming graph (the iced drink 5 -> 30 °C); both graphs side by side, LOSES HEAT | GAINS HEAT, Momo says it), SPOT THE MISTAKE (Pip's
// MY NOTES easel, one mistake: "Temperature is a form of energy."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s);
// "Temperature" struck through in red, "Heat" written under it in green (Basil says why); Pip shy through the whole fix, Basil and Momo
// arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2; the
// two cups at 60 °C, the pot behind them; YOU +1, Pip +1; Momo, then Basil), THE PAYOFF (Momo at the Help Desk: a thermometer goes into
// each cup, both stop at 60 (DING!), "So THAT's how!"; then the small cup slides to her), the four MARK SENTENCE CARDS (each ALONE, straight
// after the line or beat that shows its idea: never two back to back), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 36: the two drinks, each with its thermometer on its stand: the "?" tags flip (on "big" and "small"): BIG MUG 60 °C · SMALL CUP 60 °C
function shotTwoCups(t, o = {}) { const fa = o.fa === undefined ? MK("sbig") + .3 : o.fa, fb = o.fb === undefined ? MK("ssmall") + .3 : o.fb, ty = 960, k = 1.55;
  const m = drinkTh(t, mugE19(t), 600, ty, k, { T: 60, dir: -1, foot: 230, bulbY: -90, tk: .5, tag: ["?", fa, "60 °C"], numSize: 24, trace: { lvl: clamp((t - fa - .4) / .5) } });
  const c = drinkTh(t, cupE19(t), 1300, ty, k, { T: 60, dir: -1, foot: 160, bulbY: -55, tk: .5, tag: ["?", fb, "60 °C"], numSize: 24, trace: { lvl: clamp((t - fb - .4) / .5) } });
  return `<rect width="1920" height="1080" fill="#22305E"/><rect x="0" y="${ty}" width="1920" height="${1080 - ty}" fill="#3B4A80"/>` + (o.pot ? TF(1640, ty, .8, potE19()) : "") + m.svg + c.svg
    + chip(t, o.ca === undefined ? MK("sbig") - .2 : o.ca, 600, 1020, "BIG MUG", 48, "#fff", "#1F5FD0") + chip(t, o.cb === undefined ? MK("ssmall") - .2 : o.cb, 1300, 1020, "SMALL CUP", 48, "#fff", "#C2410C"); }
// 37: Pip, close, delighted: sixty and sixty!
function shotPipSame(t) { return deskCU(1300) + stageCast("pip", 700, 1400, 1150, t, { look: 2, achieved: true, poses: [[0, "sit"], [LB("s102") + .1, "cheer"], [LB("s102") + 1.3, "sit"]] })
  + chip(t, MK("s60") - .2, 1450, 560, "60 °C = 60 °C", 64, P.sun) + say("s102", 1260, 300, t, { maxW: 600 }); }
// 38 / 39: the cooling graph (the cocoa from 60) and the warming graph (the iced drink from 5), each line drawn and red-traced as Heart says it
function shotGraph(t, which) { const id = which === "cool" ? "s103" : "s104", a = LA(id) + .2, b = LB(id) - .3, u = clamp((t - a) / (b - a)), cool = which === "cool";
  // the cooling graph at the left on a dark red; the warming graph at the right on a pale blue, the glass at the left (the two must not
  // read as one held picture: hold_check)
  if (cool) return `<rect width="1920" height="1080" fill="#4A1F2A"/>` + TF(560, 300, 1, graphE19(t, { T0: 60, u, tr: clamp((t - b) / .6), col: "#C2410C", start: 1 }))
    + TF(1560, 900, 1.05, (() => { const m = mugE19(t); return m.back + m.front; })()) + heatOut19(t, 1560, 730, [-150, -90, -30], 80, 230, { w: 10, amp: 10, wl: 40 })
    + chip(t, MK("sloses") - .2, 1560, 1005, "LOSES HEAT", 52, "#fff", "#C2410C") + chip(t, MK("sroom") - .2, 960, 150, "it cools to ROOM TEMPERATURE", 48, P.sun);
  return `<rect width="1920" height="1080" fill="#9FD3EE"/><rect x="0" y="960" width="1920" height="120" fill="#7FB9DA"/>` + TF(930, 440, .88, graphE19(t, { T0: 5, u, tr: clamp((t - b) / .6), col: "#1F5FD0", start: 1 }))
    + TF(400, 930, 1.15, (() => { const g = glassE19(t); return g.back + g.front; })()) + heatIn19(t, 400, 700, [-150, -90, -30], 120, 280, { w: 11, amp: 11, wl: 40 })
    + chip(t, MK("sgains") - .2, 400, 1010, "GAINS HEAT", 52, "#fff", "#1F5FD0") + chip(t, MK("sroom2") - .2, 720, 150, "it warms up to ROOM TEMPERATURE", 48, P.sun); }
// 40: the two graphs side by side, LOSES HEAT under the falling line, GAINS HEAT under the rising one; Momo small at the right
function shotGraphs(t) { return `<rect width="1920" height="1080" fill="#2A5A3A"/>` + TF(170, 260, .78, graphE19(t, { T0: 60, u: 1, tr: 1, col: "#C2410C", start: 1 })) + TF(1010, 260, .78, graphE19(t, { T0: 5, u: 1, tr: 1, col: "#1F5FD0", start: 1 }))
  + chip(t, MK("sdown") - .2, 450, 840, "LOSES HEAT: goes DOWN", 44, "#fff", "#C2410C") + chip(t, MK("sup") - .2, 1290, 840, "GAINS HEAT: goes UP", 44, "#fff", "#1F5FD0") + chip(t, MK("send") - .2, 860, 960, "both end at ROOM TEMPERATURE", 44, P.sun)
  + stageCast("momo", 1790, 1078, 230, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("s105", 860, 120, t, { maxW: 760, size: 40 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-cups"], scene: "side", label: "INSERT: side by side: the ? tags flip: BIG MUG 60 °C · SMALL CUP 60 °C (traced)", render: (t) => shotTwoCups(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip, delighted: sixty and sixty! The same temperature!", render: (t) => shotPipSame(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["graph-cool"], scene: "side", label: "INSERT: the cooling graph: the cocoa 60 °C down to ROOM TEMPERATURE 30 °C (the line traced)", render: (t) => shotGraph(t, "cool") + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["graph-warm"], scene: "side", label: "INSERT: the warming graph: the iced drink 5 °C up to ROOM TEMPERATURE 30 °C (the line traced)", render: (t) => shotGraph(t, "warm") + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CARD", subj: ["graphs", "momo"], scene: "side", label: "CARD: the two graphs side by side: LOSES HEAT | GAINS HEAT; Momo says it", render: (t) => shotGraphs(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easel19(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#5B3FC0", { a: "start", ls: 4 })
    + [["1", "Temperature is a measure of how", "hot or cold something is."], ["2", "Temperature is a form of energy.", ""]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="44" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 70}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="44" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 300, 1080, 320, t, { look: 2, poses: [[0, "surprised"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 38, keys, x }) + OP(a, TF(x - tw(L.text, 38, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", w2 = tw("Temperature", 52, 700, f), row = (x, y, s, c = P.ink, z = 52) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${z}" fill="${c}">${esc(s)}</text>`;
  return `<g filter="url(#drop)"><rect x="-500" y="-240" width="1000" height="400" rx="24" fill="#FFFDF6"/></g>` + row(-440, -120, "Temperature", "#8E86A8") + row(-440 + w2 + tw(" ", 52, 700, f), -120, "is a form of energy.")
    + `<path d="M-446 -138 H${n2(-434 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + row(-400, -20, "Heat", "#1F8A4C", 60) + row(-400 + tw("Heat ", 60, 700, f), -20, "is a form of energy.", "#1F8A4C") + T(400, 110, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easel19(t, { lit: noteLit(t) })) + stageCast("pip", 480, 1350, 920, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easel19(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1092, 320, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'Temperature' struck through in red; the green 'Heat'; Basil says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1190, 1250, .92, easel19(t, { lit: [0, 0], ...fixState(t) })) + stageCast("basil", 220, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 300, 280, t, { maxW: 440, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(580, 640, .95, fixedCard())) + stageCast("pip", 1320, 1380, 1100, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easel19(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["heat", "form", "of", "energy"], 960)
      + stageCast("momo", 250, 900, 360, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 340, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("basil", 1730, 900, 350, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 640, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy",
    render: (t) => bg("stage") + TF(330, 1000, .37, easel19(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("basil", 1160, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (the same) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("two") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("asame") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-cups"], scene: "answer", label: "INSERT: the two cups at 60 °C and 60 °C, the pot behind them",
    render: (t) => shotTwoCups(t, { fa: -9, fb: -9, ca: 1e9, cb: 1e9, pot: 1 }) + chip(t, MK("apot") - .2, 900, 1020, "the SAME pot: the SAME temperature", 46, P.sun) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("basil", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("momo", 1360, 1040, 380, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: small doesn't mean hotter (oops, then a grin)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(320, 760, .7, x2fixCard(t, 3)) + stageCast("momo", 1300, 1430, 1200, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a104") + .1, "cheer"], [LB("a104") + 1.2, "sit"]], achieved: true }) + say("a104", 640, 680, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: I'll allow it (oops), then a hopeful look at the mug",
    render: (t) => deskCU(1300) + TF(1600, 900, 1.2, (() => { const m = mugE19(t); return m.back + m.front; })()) + stageCast("basil", 680, 1430, 1180, t, { look: 2, poses: [[0, "oops"], [MK("acocoa") - .1, "pointing"], [LB("a105") + 1.2, "sit"]] }) + say("a105", 1300, 340, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF (v4) ----------------------------------------------------------------
   Back at the Help Desk with the same two cocoas: Momo behind the desk; a thermometer on its stand lowers into each drink (bulb in), both
   red liquids creep up and stop at 60; DING! in the gap, both readings red-traced: 60 °C · 60 °C; "So THAT's how! ... Any cup will do!";
   then the small cup slides to her (her pointing painting, a paw on its handle: SLIDE!). Hot drinks are never sipped on screen. */
const PAY = { ty: 930, k: 1.2, cup: 880, mug: 1290, momo: { x: 400, y: 1215, h: 740 } };
function shotPayoff(t) { const d0 = MK("ydip"), u = eio(clamp((t - d0) / 1.0)), Tn = lerp(54, 60, eio(clamp((t - d0 - .9) / .7))), lv = clamp((t - MK("yding") - .1) / .5), pt = LB("y101") + .15, M1 = PAY.momo;
  const c = drinkTh(t, cupE19(t, { hs: -1 }), PAY.cup, PAY.ty, PAY.k, { T: Tn, dir: -1, foot: 150, bulbY: lerp(-300, -55, u), tk: .5, numSize: 24, trace: { lvl: lv } });
  const m = drinkTh(t, mugE19(t), PAY.mug, PAY.ty, PAY.k, { T: Tn, dir: -1, foot: 190, bulbY: lerp(-330, -90, u), tk: .5, numSize: 24, trace: { lvl: lv } });
  return stageBG("vd3", [960, 700], 1.7, [960, 600], { blur: 3 }) + `<rect x="-20" y="${PAY.ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/>`
    + stageCast("momo", M1.x, M1.y, M1.h, t, { look: 2, poses: [[0, "sit"], [pt, "pointing"]], shadow: false, jump: [[MK("yding") + .05, 10]] })
    + `<rect x="-20" y="${PAY.ty + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + c.svg + m.svg
    + sfxWord(t, d0 + .5, 1120, 300, "SPLOSH!", { size: 76, d: .9, rot: 6, col: "#FFE27A" }) + sfxWord(t, MK("yding"), 1120, 300, "DING!", { size: 96, d: 1.2, rot: 6 })
    + chip(t, MK("yding") + .1, PAY.cup + 150, c.r.levelY, "60 °C", 54, P.sun) + chip(t, MK("yding") + .25, PAY.mug + 190, m.r.levelY, "60 °C", 54, P.sun)
    + say("y101", 1100, 140, t, { maxW: 760 }) + HUD(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "mug", "cup", "thermometers"], scene: "payoff", label: "WIDE (the payoff): back at the Help Desk, a thermometer in each cup: 60 °C and 60 °C (DING!); Momo: So THAT's how! (then she points at the small cup)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over the scene's set (not yet lit) while Basil pops big into his teal
   disc and says "Say it with me!", then the card alone, read by Basil (lib.js markCard), held about 2.5 s. Card 1 inside the ZOOM IN!
   (straight after "Temperature is a measure of how hot or cold an object is."), card 2 after the ZOOM IN!, card 3 after the ride, card 4
   after the side by side: each alone, with a beat between. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: "#2DB3A0", keyAt: [0, 5, 6, 7, 8], bgc: "#2A2266", size: 62, set: "zoom1" },
  { sid: "m2s", id: "m102", who: "basil", disc: "#2DB3A0", keyAt: [0, 3, 4, 5], bgc: "#B0451F", size: 62, others: ["momo", "pip"], set: "zoom2" },
  { sid: "m3s", id: "m103", who: "basil", disc: "#2DB3A0", keyAt: [3, 4, 7], bgc: "#1F6E5A", size: 66, set: "ride" },
  { sid: "m4s", id: "m104", who: "basil", disc: "#2DB3A0", keyAt: [3, 4, 7], bgc: "#2F5FA8", size: 66, others: ["momo", "pip"], set: "side" }];
const MSFOOT = "Primary 4 Science · Energy · Heat: heat and temperature";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "zoom1" ? deskSrc(t) : m.set === "zoom2" ? shotVs(LB("z108") + .5) : m.set === "ride" ? popDst(t) : shotGraphs(t)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom", "ride", "side"];
// the two shots of card i: the intro from t0 (straight after the beat; card 3 after the POP! back's wide), then the card
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// chant fix, 4 Dec 2026 (the 3 Dec rule: a buddy never speaks without a moving mouth; as P5 EP7 and P4 EP4-EP6): the trio SAY "Now you know!"
// (u1305) in their talking paintings (a hop on "Now"); the cheer bursts start when the chant ends (the cheer paintings have no lip-sync mouth)
const nykEnd = () => TL.lines.u1305.end;   // the last word ends
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => deskWide(t, { momoFront: 1, mx: 1330, px: 1560, bj: [[SCN.home.t0 + .4, 14]], bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp2: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_form_of_energy", "hk_gains_heat"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#E8642A"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_loses_heat", "hk_surroundings"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1170, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1430, 1070, 345, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1690, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 860, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio SAY it in their talking paintings, a hop on Now; then cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd()), jump: [[k - .02, 26]] }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd(), .25), jump: [[k + .06, 26]] }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(nykEnd(), .5), jump: [[k + .14, 26]] }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 19 (TheOneApp spell-words.js: temperature (no. 18's
   pair), form of energy, gains heat, loses heat (no. 19's), surroundings (no. 20's)), spelt the same; = script.py KEYWORDS (the read-along),
   in the order first said where the shelf shows: TEMPERATURE (l103, above the three cards), FORM OF ENERGY (z103), GAINS HEAT (z104), LOSES
   HEAT (z105), SURROUNDINGS (r103, the ride's one shot that keeps the shelf). Each pops where the shot keeps a space free (o.at), with the chime. */
[["TEMPERATURE", "kwtemp", { at: [880, 210], size: 96 }], ["FORM OF ENERGY", "kwform", { at: [960, 200], size: 84 }], ["GAINS HEAT", "kwgain", { at: [560, 400], size: 84 }],
 ["LOSES HEAT", "kwlose", { at: [1360, 300], size: 84 }], ["SURROUNDINGS", "kwsurr", { at: [760, 140], size: 84 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_temperature", "hk_form_of_energy", "hk_gains_heat", "hk_loses_heat", "hk_surroundings");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, gapCut("z102", "m1s")), ...msCard(1, gapCut("z108", "m2s")), ...SH_RIDE(), ...msCard(2, Math.max(MK("popmove") + TRX.dur(TRS, "pop") + .8, gapCut("r108", "m3s"))),
  ...SH_SIDE(), ...msCard(3, gapCut("s105", "m4s")), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
