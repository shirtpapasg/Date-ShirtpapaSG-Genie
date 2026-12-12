// s3.js: P5 EP26 Explained: SIDE BY SIDE (the series graph and the parallel graph side by side, labelled axes; the series line falls 9, 4, 2,
// red-traced: MORE BULBS, EACH BULB DIMMER; the parallel line stays flat, red-traced: STAYS FLAT (REMAINS THE SAME pops); Momo: down for
// series, flat for parallel! (both graphs in a round panel beside her); card 2 (Momo)), SPOT THE MISTAKE (Momo's MY NOTES easel, THREE
// statements, the mistake on LINE 2: "In series, the first bulb uses up the current, so the next one is dimmer."; SPOT THE MISTAKE? CROSS
// YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "the first bulb uses up the current, so the next one is dimmer." struck through in
// red, "In series, identical bulbs are equally dim." in green under it, the doodle's two bulbs redrawn equally dim; Momo shy through the fix
// (her mouth still moves on her own line: no keepPose on a speaker); Basil reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on
// a buddy's mistake), THE ANSWER (card 2 lights: THE ANSWER; Pip's model house, all three lamps equally bright, each branch red-traced in
// turn: OWN PATH, A NEW PATH, SAME BRIGHTNESS; the score (YOU +1, Momo +1); Pip: no sharing in parallel; card 3 (Pip)), SAFE HANDS (the yellow
// ⚠ SAFE HANDS badge: BATTERIES ONLY with a tick, a wall socket with a cross: NEVER TOUCH; Basil, serious, a watering can kept far from the
// bench: water and electricity don't mix. Ever.), THE PAYOFF (the Help Desk: the model house close: the third lamp clips in on its own path
// in the kitchen (CLICK!), it glows and the first two stay just as bright (GLOW!); then Pip beside his lit house: "So THAT's how! Its own path,
// and all three lamps are just as bright!"), the MARK SENTENCE cards (3), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: the two graphs side by side (a warm ground): SERIES (left), PARALLEL (right)
function shotTwoGraphs(t) { return softGround("#FFF6E4", "#FFFFFF", 321) + TF(500, 520, .82, graph526(t, { kind: "series", col: "#C2410C" })) + TF(1420, 520, .82, graph526(t, { kind: "parallel", col: "#1F9A4C" }))
    + chipA(t, SCN.side.t0 + .4, 500, 900, "SERIES", 48, "#fff", "#C2410C") + chipA(t, SCN.side.t0 + .7, 1420, 900, "PARALLEL", 48, "#fff", "#1F9A4C")
    + chipA(t, MK("sgraphs") - .1, 960, 80, "BRIGHTNESS OF EACH BULB", 38, P.sun); }
// 33: the series graph big (a deep maroon ground: the side-by-side shots must differ enough for the 10 s hold rule), the falling line red-traced on "down": MORE BULBS, EACH BULB DIMMER
function shotSerGraph(t) { const tr = clamp((t - MK("sdown") + .1) / 1.0);
  return softGround("#5A1E2A", "#7A2E3A", 331) + TF(820, 520, 1.08, graph526(t, { kind: "series", col: "#C2410C", trace: tr }))
    + chipA(t, MK("sdown") - .1, 1620, 480, "GOES DOWN", 46, "#fff", "#C2410C") + chipA(t, MK("smore") - .1, 1620, 660, "MORE BULBS", 44, "#fff", "#1F5FA8") + chipA(t, MK("sdim") - .1, 1620, 840, "EACH BULB DIMMER", 38, P.sun); }
// 34: the parallel graph big (a sunny yellow ground), the flat line red-traced on "flat": STAYS FLAT; REMAINS THE SAME (label) after the pop
function shotParGraph(t) { const tr = clamp((t - MK("sflat") + .1) / 1.0);
  return softGround("#FFE49A", "#FFF6D8", 341) + TF(820, 500, 1.0, graph526(t, { kind: "parallel", col: "#1F9A4C", trace: tr }))
    + chipA(t, MK("sflat") - .1, 1620, 480, "STAYS FLAT", 46, "#fff", "#1F9A4C") + chipA(t, MK("kwrem") + 2.4, 1600, 700, "REMAINS THE SAME", 40, P.sun); }
// 35 CU: Momo (down for series, flat for parallel!), both graphs small in a round panel beside her (a deep plum ground)
function shotMomoGraphs(t) { return softGround("#3A1E4A", "#5A2E6A", 351) + roundPanel(1320, 680, 290, `<rect x="1030" y="390" width="580" height="580" fill="#FFF6E4"/>` + TF(1320, 560, .36, graph526(t, { kind: "series", col: "#C2410C" })) + TF(1320, 820, .36, graph526(t, { kind: "parallel", col: "#1F9A4C" })), "#FFF6E4", "mg526")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "cheer"]] }) + say("s104", 1000, 180, t, { maxW: 520 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-graphs"], scene: "side", label: "INSERT: side by side: the series graph and the parallel graph (brightness score up the side, number of bulbs along the bottom): SERIES, PARALLEL", render: (t) => shotTwoGraphs(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["series-graph-big"], scene: "side", label: "INSERT: the series graph, the line going down 9, 4, 2, red-traced: GOES DOWN, MORE BULBS, EACH BULB DIMMER", render: (t) => shotSerGraph(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["parallel-graph-big"], scene: "side", label: "INSERT: the parallel graph, the line flat at 9, red-traced: STAYS FLAT, REMAINS THE SAME (REMAINS THE SAME pops)", render: (t) => shotParGraph(t) + HUD(t) },
  { t0: kwCut("s103", "s104", "kwrem"), kind: "CU", subj: ["momo", "graphs"], scene: "side", label: "CLOSE-UP: Momo: Down for series, flat for parallel! (both graphs in a round panel beside her)", render: (t) => shotMomoGraphs(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .6), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the void deck soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 640], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;

function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM526(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "In parallel, each bulb has", "its own path."], ["2", "In series, the first bulb uses up the", "current, so the next one is dimmer."], ["3", "In series, the bulbs are joined", "one after another."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM526}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM526, z = 40, row = (x, y, s, c = INK526, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "In series, ", w0 = "the first bulb uses up the current,", w1 = "so the next one is dimmer.", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(-520, -96, w1, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -162 H${n2(xb + 6)} M-526 -108 H${n2(-520 + tw(w1, z, 700, f) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, 10, "In series, identical bulbs", "#1F8A4C", 46) + row(-520, 80, "are equally dim.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES at the Help Desk; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelM526(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (in series, the first bulb uses up the current, so the next one is dimmer; the doodle: the first bulb bright, the second dim), then line 3 lit (in series, the bulbs are joined one after another); Momo small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelM526(t, { lit: noteLit(t) })) + stageCast("momo", 1760, 1092, 300, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'the first bulb uses up the current, so the next one is dimmer.' struck through in red; 'In series, identical bulbs are equally dim.' in green under it; the doodle's two bulbs redrawn equally dim; Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM526(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + (t >= MK("fixw") + 1.0 ? sfxWord(t, MK("fixw") + 1.0, 1560, 250, "SCRIBBLE!", { size: 52, d: 1.0, rot: 6 }) : "") + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("momo", 640, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (confident), Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelM526(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["series", "circuit", "one", "path", "electric", "current"], 960, 8)
      + stageCast("basil", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1420, 900, 290, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1740, 902, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelM526(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 390, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 47: Pip's model house big (a warm ground), all three lamps equally bright; each branch red-traced in turn on "own": OWN PATH; the kitchen's
// new branch ringed: A NEW PATH; SAME BRIGHTNESS
const A47 = { x: 760, y: 1010, k: 1.06 };
function shotHouseAns(t) { const a = MK("aown") - .1, tr = [0, 1, 2].map((i) => clamp((t - a - i * .7) / .7)), r = clamp((t - MK("anew") + .1) / .6), k = A47.k;
  return softGround("#FFF1DC", "#FFFFFF", 471) + TF(A47.x, A47.y, k, house526(t, { lamps: [1, 1, 1], trace: tr }))
    + LAB(redTrace(ringTrace(A47.x, A47.y + (HL526.ceil[2] + 70) * k, 120), r, 8))
    + chipA(t, a, 1560, 500, "OWN PATH", 50, "#fff", "#C2183A") + chipA(t, MK("anew") - .1, 1560, 860, "A NEW PATH", 46, "#fff", "#1F9A4C")
    + chipA(t, MK("achange") - .1, 1560, 680, "SAME BRIGHTNESS", 42, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (just as bright) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["house-answer"], scene: "answer", label: "INSERT: Pip's model house, all three lamps equally bright, each branch red-traced in turn: OWN PATH, SAME BRIGHTNESS; the kitchen's new branch ringed: A NEW PATH", render: (t) => shotHouseAns(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1440, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + coin(t, MK("coin"), 960, 420) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip", "bright-lamps"], scene: "answer", label: "CLOSE-UP: Pip: Um... no sharing in parallel. Got it. (oops before his line; three equally bright lamps in a round panel beside him)",
    render: (t) => softGround("#2A3A6A", "#3E5090", 501) + roundPanel(1320, 690, 260, `<rect x="1060" y="430" width="520" height="520" fill="#FFF8DA"/>` + TF(1320, 690, .8, cardPic526(t, 2)), "#FFF8DA", "pa526")
      + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [LA("a104") - .15, "sit"], [LB("a104") + .15, "cheer"]] }) + say("a104", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- SAFE HANDS (README EP22-28) ---------------------------------------------------------------- */
// 53: the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER TOUCH)
// 12 Dec: the first panel fills as the badge opens (no blank card)
function shotSafe(t) { const a = clamp((t - Math.min(MK("fbat") - .3, SCN.safe.t0 - .3)) / .4), b = clamp((t - MK("fsock") + .3) / .4);
  return softGround("#FFF4CC", "#FFFFFF", 531) + TF(960, 560, spring(t, SCN.safe.t0, .45), safe526(t, { a, b })); }
// 54 CU: Basil, serious, at the left; a watering can kept far away on the floor; the bench circuit on its table at the right; KEEP APART
function shotCan(t) { const tiles = `<rect width="1920" height="1080" fill="#E6F0E8"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170} 0 V1080" stroke="#CFE0D2" stroke-width="5"/>`).join("") + `<rect y="900" width="1920" height="180" fill="#C9B79A"/>`;
  return tiles + TF(1080, 960, .9, wateringCan526()) + `<rect x="1450" y="620" width="440" height="30" rx="10" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/><path d="M1490 650 V1000 M1850 650 V1000" stroke="#7E4F27" stroke-width="18" stroke-linecap="round"/>`
    + TF(1670, 500, .4, parallelBoard526(t, { n: 2 })) + `<path d="M1260 760 H1420" stroke="${TRACE_RED}" stroke-width="10" stroke-dasharray="4 18" stroke-linecap="round"/>`
    + chipA(t, MK("fwater") - .1, 1340, 700, "KEEP APART", 40, "#fff", "#1F5FA8") + chipA(t, MK("fmix") - .1, 1250, 1015, "WATER AND ELECTRICITY DON'T MIX", 30, "#fff", "#C2183A")
    + stageCast("basil", 620, 1420, 1150, t, { look: 2, poses: [[0, "arms_crossed"], [LA("f102") - .15, "sit"], [LB("f102") + .1, "arms_crossed"]] }) + say("f102", 1000, 300, t, { maxW: 520 }); }
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-hands"], scene: "safe", label: "INSERT: the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER TOUCH)", away: 1, render: (t) => shotSafe(t) + HUD(t) },
  { t0: gapCut("f101", "f102"), kind: "CU", subj: ["basil", "watering-can"], scene: "safe", label: "CLOSE-UP: Basil, serious, a watering can kept far from the bench circuit: And water and electricity don't mix. Ever.", render: (t) => shotCan(t) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The Help Desk again (a cut): an INSERT of the model house close: the third lamp clips in on its own path in the kitchen (CLICK!), it glows and
   the first two stay just as bright (GLOW!); then the MEDIUM: Pip beside his lit house: "So THAT's how! Its own path, and all three lamps are
   just as bright!" */
const PY = { x: 960, y: 1010, k: .98 };
function shotPayHouse(t) { const a = MK("yta") + .2, d = clamp((t - a) / .5), on = d >= 1, lit = clamp((t - a - .6) / .35), C = HL526.ceil, k = PY.k;
  let s = deskCU(980, 560, 2.2, 6) + deskStrip(PY.y) + TF(PY.x, PY.y + 6, k, house526(t, { lamps: [1, 1, on ? lit : null], wires: on ? .6 * clamp((t - a - .5) / .3) * (1 - lit) : 0 }));
  if (!on) s += TF(PY.x, PY.y + 6 + (C[2] + 2) * k - 300 * (1 - eo(d)), k, lampHang526(t, 0));
  return s + (on ? sfxWord(t, a + .5, 520, 300, "CLICK!", { size: 70, d: 1.0, rot: -8 }) : "") + (lit > 0 ? sfxWord(t, a + .6, 1440, 260, "GLOW!", { size: 70, d: 1.2, rot: 8 }) : "")
    + chipA(t, a + 1.0, 1520, 860, "JUST AS BRIGHT", 46, P.sun) + LOGO(t); }
function shotPayoff(t) { return deskCU(1100, 600, 1.8, 6) + deskStrip(990) + houseAt(t, 1360, 996, .66, { lamps: [1, 1, 1] })
    + stageCast("pip", 580, 1420, 1120, t, { look: 2, achieved: true, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]] })
    + chipA(t, MK("yown") - .1, 1360, 140, "ITS OWN PATH", 50, "#fff", "#1F9A4C") + say("y101", 1000, 300, t, { maxW: 560 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "INS", subj: ["model-house", "payoff"], scene: "payoff", label: "INSERT (the payoff): the Help Desk: the model house close: the third lamp clips in on its own path in the kitchen (CLICK!), all three glow (GLOW!): JUST AS BRIGHT", away: 1, render: (t) => shotPayHouse(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "model-house"], scene: "payoff", label: "MEDIUM (the payoff): Pip beside his lit model house at the Help Desk: So THAT's how! Its own path, and all three lamps are just as bright!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before; teacher, 1 Dec): card 1 Pip (z107 "they're all getting dimmer!": he learnt series has one path, each bulb dimmer); card 2 Momo (s104
   "Down for series, flat for parallel!"); card 3 Pip (a104 "no sharing in parallel. Got it.": his pick was wrong). Never Heart, never back to
   back. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [2, 3, 6, 7, 8, 11, 12], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "bench" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [1, 3, 5, 7, 8, 10, 11, 12], bgc: "#6A3A7A", size: 50, others: ["pip", "basil"], set: "graphs" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [1, 2, 5, 6, 8, 10, 11, 12, 13, 14], bgc: "#2A5A4A", size: 50, others: ["momo", "basil"], set: "house" }];
const MSFOOT = "Primary 5 Science · Systems · Series and Parallel Circuits: bulbs in series and in parallel";

const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "bench" ? shotBenchWide(t, { bare: 1 }) : m.set === "graphs" ? shotTwoGraphs(SCN.side.t0) : deskW() + houseAt(t, 960, 1000, .9, { lamps: [1, 1, 1] });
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
const MSC_SCENE = ["zoom", "side", "answer"];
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
  { t0: gapCut("uk_dimmer", "hk_parallel"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1110, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1110, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },   // 12 Dec: raised 120 px (they were cut off at the bottom)
  { t0: gapCut("uk_separate_path", "hk_remains_the_same"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (the README's shelf for EP25-28,
   Series and Parallel Circuits: series, dimmer, parallel, separate path, remains the same), spelt the same. Each pops in the order first said:
   DIMMER (l104, on the cards), SERIES (z101, on the bench circuit), PARALLEL (r101, the ladder board), SEPARATE PATH (r103, the branches),
   REMAINS THE SAME (s103, the flat line); the read-along (script.py KEYWORDS) reads the comb's order (series, dimmer, parallel, separate path,
   remains the same); KWLINE lists the read line of each KW in the pop order, so each pill lights as its own word is read. Each pops where the
   shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["DIMMER", "kwdim", { at: [960, 930], size: 96 }], ["SERIES", "kwser", { at: [940, 990], size: 96 }], ["PARALLEL", "kwpar", { at: [560, 200], size: 96 }],
 ["SEPARATE PATH", "kwsep", { at: [880, 1000], size: 80 }], ["REMAINS THE SAME", "kwrem", { at: [900, 980], size: 76 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_dimmer", "hk_series", "hk_parallel", "hk_separate_path", "hk_remains_the_same");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };


{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
