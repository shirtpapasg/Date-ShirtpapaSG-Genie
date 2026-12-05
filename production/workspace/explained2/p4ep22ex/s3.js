// s3.js: P4 EP22 Explained: SIDE BY SIDE (coloured water in a test tube with a thin glass tube: BEFORE | IN HOT WATER, the level higher,
// red traces at each level; a road joint: COOL DAY (a wider gap) | HOT DAY (a narrower gap), the gap red-traced; a road with no gap,
// cracked (CRACKS; Basil the host); CHANGE IN THE STATE OF MATTER over three boxes ICE · WATER · STEAM; MARK SENTENCE CARD 2 straight after
// it; ICE -> WATER -> STEAM, each step HEAT GAINED (an ice cube melting on a plate; MELT pops); STEAM -> WATER -> ICE, each step HEAT LOST
// (Momo the host); MARK SENTENCE CARD 3), SPOT THE MISTAKE (Pip's MY NOTES easel, one mistake: "Roads have gaps so they can contract on hot
// days."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); "contract" struck through in red, "expand" written under it in
// green (Basil says why); Pip shy through the whole fix, Basil and Momo arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1,
// the buddies nothing on a buddy's mistake), THE ANSWER (card 2; the lid in the hot water grows a little, red-traced, a small gap at the
// glass; YOU +1, Pip +1; Momo opens her kaya jar with a cloth (TWIST!); Basil: "I'll allow it"), MARK SENTENCE CARD 4, THE PAYOFF (back at
// the Help Desk: Basil's own stuck jam jar lid-down in a shallow bowl of hot tap water, heat lines into the lid; then Basil close, the jar
// open, its lid in a cloth between his paws (POP!): "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: BEFORE | IN HOT WATER: two test tubes of coloured water, each with a thin glass tube; the right one stands in a beaker of hot water,
// its level rising; red traces at each level
function shotTubes(t) { const a = LA("s101") + .4, u = eio(clamp((t - a) / 2.2)), y = 1000, k = .95;
  const lvl = (x, lv, t0) => { const yy = y + tubeLevelY(lv) * k; return t > t0 ? redTrace(`M${x - 50} ${n2(yy)} H${x + 50}`, clamp((t - t0) / .5), 9) : ""; };
  return `<rect width="1920" height="1080" fill="#FFF8EC"/><rect x="980" y="0" width="940" height="1080" fill="#FFE9D6"/>`
    + TF(490, y, k, tubeE22(t, { level: 0 })) + lvl(490, 0, a + .2)
    + TF(1430, y + 20, k, `<path d="M-200 -330 V-20 Q-200 0 -180 0 H180 Q200 0 200 -20 V-330" fill="#EAF6FD" opacity=".5"/>`) + TF(1430, y, k, tubeE22(t, { level: u }))
    + TF(1430, y + 20, k, `<rect x="-196" y="-300" width="392" height="296" fill="url(#e22Hot)" opacity=".6"/><path d="M-200 -330 V-20 Q-200 0 -180 0 H180 Q200 0 200 -20 V-330" fill="none" stroke="#5E95B8" stroke-width="8"/>${T(0, -40, "HOT WATER", 34, "#C2410C", { read: 1 })}`)
    + lvl(1430, u, a + 2.3)
    + chip(t, MK("sside") - .1, 490, 240, "BEFORE", 52, "#fff", P.ink) + chip(t, MK("sside") + .2, 1260, 240, "IN HOT WATER", 52, "#fff", "#C2410C")
    + chip(t, MK("sliq") - .1, 960, 1030, "the LIQUID EXPANDS: the level rises", 42, P.sun) + divider; }
// 33: COOL DAY | HOT DAY: a road joint, the gap wider on the cool day, narrower on the hot day (the road expands); the gap red-traced
function shotRoads(t) { const a = MK("sroads") - .2, gT = clamp((t - MK("sgaps") + .1) / .6);
  const panel = (x, day, g, id) => `<clipPath id="${id}"><rect x="${x - 450}" y="150" width="900" height="890" rx="30"/></clipPath><g clip-path="url(#${id})"><rect x="${x - 450}" y="150" width="900" height="890" fill="${day === "hot" ? "#FFD8A8" : "#CFE6F7"}"/>`
    + (day === "hot" ? `<circle cx="${x - 260}" cy="360" r="80" fill="${P.sun}" stroke="#E8A400" stroke-width="8"/>` + heatOut19(t, x - 260, 360, [-30, 0, 30], 100, 170, { w: 10, amp: 6, wl: 26 })
      : `<g transform="translate(${x - 200} 340)"><ellipse cx="0" cy="0" rx="110" ry="46" fill="#fff"/><ellipse cx="-60" cy="-20" rx="60" ry="44" fill="#fff"/><ellipse cx="50" cy="-30" rx="70" ry="50" fill="#fff"/></g>`)
    + TF(x, 700, 1.25, roadE22(t, { gap: g })) + `</g>` + (gT > 0 ? TF(x, 700, 1.25, redTrace(gapTrace(g), gT, 10)) : "");
  return `<rect width="1920" height="1080" fill="#2E2457"/>` + panel(490, "cool", 90, "e22r1") + panel(1430, "hot", 30, "e22r2")
    + chip(t, a, 640, 240, "COOL DAY", 50, "#fff", "#2F6FA8") + chip(t, MK("shot") - .1, 1300, 240, "HOT DAY", 50, "#fff", "#C2410C")
    + chip(t, MK("sgaps") + .1, 490, 960, "a wider gap", 42, "#fff") + chip(t, MK("sgaps") + .4, 1430, 960, "the road EXPANDS: a narrower gap", 40, P.sun) + divider; }
// 34: a road with no gap, pushed up and cracked (CRACKS: the crack red-traced); Basil small at the right, the host
function shotCrack(t) { const tr = clamp((t - MK("scrack") + .1) / .7);
  return `<rect width="1920" height="1080" fill="#FFE3B8"/><circle cx="1240" cy="200" r="90" fill="${P.sun}" stroke="#E8A400" stroke-width="8"/>` + TF(960, 700, 1.1, roadE22(t, { crack: 1 }))
    + (tr > 0 ? TF(960, 700, 1.1, redTrace("M-8 -90 L14 -40 L-10 0 L18 10 L-6 60 L10 140", tr, 9)) : "")
    + chip(t, LA("s103") + .1, 760, 300, "NO GAP", 52, "#fff", P.ink) + partTag(t, MK("scrack") - .1, 420, 380, "CRACKS", "", TRACE_RED, 940, 640, { size: 52 })
    + stageCast("basil", 1660, 1080, 420, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("s103", 1300, 380, t, { maxW: 520 }); }
// 35: the state card: CHANGE IN THE STATE OF MATTER over three boxes ICE · WATER · STEAM (a cream backdrop)
const STX = [380, 960, 1540];
function shotState(t) { return plainBackdrop({ c0: "#FFFBEF", c1: "#E8D9B8" }) + ["ICE", "WATER", "STEAM"].map((k, i) => TF(STX[i], 640, .85, stateBoxE22(t, k, { lit: .45 + .55 * clamp((t - LA("s104") - .2 - i * .3) / .3) }))).join("")
    + chip(t, MK("sstate") - .2, 960, 300, "CHANGE IN THE STATE OF MATTER", 54, P.sun); }
// 38: ICE -> WATER -> STEAM, each step HEAT GAINED (the ice cube melting on its plate; MELT pops) (a warm orange backdrop)
function shotGain(t) { const a = LA("s105"), m = clamp((t - MK("kwmelt") + .2) / 2.0), u1 = clamp((t - a) / .7), u2 = clamp((t - MK("swater")) / .7);
  return `<rect width="1920" height="1080" fill="#F7C9A0"/>` + TF(300, 640, .9, stateBoxE22(t, "ICE", { melt: m })) + TF(960, 640, .9, stateBoxE22(t, "WATER")) + TF(1620, 640, .9, stateBoxE22(t, "STEAM"))
    + TF(630, 640, .7, arrowE22(true, u1)) + TF(1290, 640, .7, arrowE22(true, u2))
    + chip(t, a + .2, 630, 520, "HEAT GAINED", 36, "#fff", HOT22) + chip(t, MK("swater") + .1, 1290, 520, "HEAT GAINED", 36, "#fff", HOT22); }
// 39: STEAM -> WATER -> ICE, each step HEAT LOST (a deep blue backdrop, the boxes in a lower row, the arrows pointing back); Momo the host
function shotLose(t) { const a = MK("ssteam2") - .2, u1 = clamp((t - a) / .7), u2 = clamp((t - MK("sice2") + .3) / .7);
  return `<rect width="1920" height="1080" fill="#1F3F7A"/>` + TF(660, 720, .72, stateBoxE22(t, "STEAM")) + TF(1160, 720, .72, stateBoxE22(t, "WATER")) + TF(1660, 720, .72, stateBoxE22(t, "ICE"))
    + TF(910, 720, .55, arrowE22(false, u1, 1)) + TF(1410, 720, .55, arrowE22(false, u2, 1))
    + chip(t, a + .1, 910, 980, "HEAT LOST", 36, "#fff", COLD22) + chip(t, MK("sice2") - .2, 1410, 980, "HEAT LOST", 36, "#fff", COLD22)
    + stageCast("momo", 230, 1080, 400, t, { look: 3, poses: [[0, "pointing"]] }) + say("s106", 900, 260, t, { maxW: 700 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["tubes"], scene: "side", label: "INSERT: side by side: coloured water in a test tube: BEFORE | IN HOT WATER (the level higher, traced)", render: (t) => shotTubes(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["road-joints"], scene: "side", label: "INSERT: side by side: a road joint on a COOL DAY (a wider gap) | a HOT DAY (a narrower gap), traced", render: (t) => shotRoads(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["road-crack", "basil"], scene: "side", label: "INSERT: a road with no gap, cracked (CRACKS, traced); Basil the host", render: (t) => shotCrack(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["state-boxes"], scene: "side", label: "INSERT: CHANGE IN THE STATE OF MATTER over three boxes: ICE · WATER · STEAM", render: (t) => shotState(t) + HUD(t) },
  { t0: gapCut("m102", "s105"), kind: "INS", subj: ["heat-gained"], scene: "side", label: "INSERT: ICE to WATER to STEAM, each step HEAT GAINED (the ice cube melting; MELT pops)", render: (t) => shotGain(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["heat-lost", "momo"], scene: "side", label: "INSERT: STEAM to WATER to ICE, each step HEAT LOST; Momo the host", render: (t) => shotLose(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelE22(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#5B3FD6", { a: "start", ls: 4 })
    + [["1", "When an object gains heat,", "it expands."], ["2", "Roads have gaps so they can", "contract on hot days."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 70}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 300, 1080, 320, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 38, keys, x }) + OP(a, TF(x - tw(L.text, 38, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("contract", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-500" y="-260" width="1000" height="460" rx="24" fill="#FFFDF6"/></g>` + row(-450, -170, "Roads have gaps so they can") + row(-450, -100, "contract", "#8E86A8") + row(-450 + wb, -100, " on hot days.") + `<path d="M-456 -116 H${n2(-444 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-450, -10, "expand", "#1F8A4C", 56) + T(400, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easelE22(t, { lit: noteLit(t) })) + stageCast("pip", 480, 1350, 900, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelE22(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1092, 310, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'contract' struck through in red; the green 'expand' written under it; Basil says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1140, 1190, .78, easelE22(t, { lit: [0, 0], ...fixState(t) })) + stageCast("basil", 220, 1080, 340, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 300, 280, t, { maxW: 440, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(540, 640, .86, fixedCard())) + stageCast("pip", 1320, 1380, 1080, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easelE22(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["gains", "heat", "expands"], 960)
      + stageCast("momo", 250, 900, 350, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("basil", 1730, 900, 350, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 640, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelE22(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("basil", 1160, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: the lid in the hot water, close (a sky-blue backdrop): heat lines from the water into the lid; the lid grows a little (red-traced),
// a small gap at the glass
function shotAnsLid(t) { const x = 1000, y = 960, k = 1.9, a = MK("agains") - .2, g = eio(clamp((t - MK("aexp") + .2) / 1.0)), ly = y + (-14 - LH22 / 2) * k, lw = LW22 * (1 + .06 * g) * k / 2;
  return `<rect width="1920" height="1080" fill="#BFE3F5"/>` + TF(x, y, k, jarInBowlE22(t, { water: "hot", grow: g, gap: g, hot: clamp((t - a) / 1.5), lines: clamp((t - a) / .8) }))
    + (g > .9 ? redTrace(`M${n2(x - lw - 8)} ${n2(ly - LH22 * k / 2 - 8)} H${n2(x + lw + 8)} V${n2(ly + LH22 * k / 2 + 8)} H${n2(x - lw - 8)}Z`, clamp((t - MK("aexp") - .8) / .7), 9) : "")
    + chip(t, MK("aexp") - .1, 360, 620, "the LID EXPANDS", 50, P.sun) + chip(t, MK("aeasy") - .2, 360, 760, "EASIER TO OPEN", 46, "#fff", "#1F8A4C")
    + chip(t, a, 500, 260, "METAL LID: GAINS HEAT", 44, "#fff", "#C2410C"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (it gets looser) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("atwo") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("aloose") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-lid"], scene: "answer", label: "INSERT: the lid in the hot water grows a little (red-traced), a small gap at the glass", render: (t) => shotAnsLid(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 370, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo", "jar-open"], scene: "answer", label: "CLOSE-UP: Momo has twisted her kaya jar open with a cloth (TWIST!), beaming",
    render: (t) => deskCU(1200) + deskTop(980) + TF(1360, 1010, 1.2, jarE22(t, { open: 1 })) + TF(1700, 940, .8, lidE22({ cloth: 1 })) + TF(1060, 1010, .55, toastE22())
      + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "cheer"], [LB("a104") + .6, "sit"]], achieved: true }) + sfxWord(t, LA("a104") - .25, 1560, 560, "TWIST!", { size: 84, d: 1.3, rot: -8 }) + say("a104", 1200, 260, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: heat makes things expand, not shrink. I'll allow it (oops), the toast beside him",
    render: (t) => deskCU(1250) + deskTop(1000) + TF(480, 1010, .8, toastE22()) + stageCast("basil", 1300, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "oops"], [MK("aallow") - .1, "arms_crossed"]] }) + say("a105", 640, 300, t, { maxW: 640 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF (v4) ----------------------------------------------------------------
   Back at the Help Desk: Basil's own stuck jam jar stands lid-down in a shallow bowl of hot tap water (nobody touching it; heat lines into
   the lid); then Basil close, the jar open beside him, its lid in a cloth between his paws (POP!); "So THAT's how! Lid in hot water, it gains
   heat and expands. My jam jar opens!". A wide, then a close: a real change of shot, never one long hold. */
function shotPayoff(t) { return deskWide(t, { props: "jam", bp: [[0, "pointing"]], mp: [[0, "surprised"]], pp2: [[0, "sit"]] }) + chip(t, MK("ysoak") + .3, 760, 300, "HOT TAP WATER", 44, "#fff", "#C2410C") + LOGO(t); }
function shotPayoffCU(t) { return deskCU(820, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>` + deskTop(900)
    + TF(1120, 1010, 1.3, jarE22(t, { kind: "jam", open: 1 })) + TF(1620, 1010, .8, bowlE22(t, { water: "hot" }).back + bowlE22(t, { water: "hot" }).front)
    + basilHold(470, 1070, 800, t, heldLidE22(), { look: 2 }) + sfxWord(t, LA("y101") - .3, 1500, 520, "POP!", { size: 92, d: 1.3, rot: 8 })
    + chip(t, MK("yexp") - .1, 1450, 680, "the lid EXPANDS: it opens!", 44, P.sun) + say("y101", 1240, 300, t, { maxW: 680 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "jam-jar", "desk"], scene: "payoff", label: "WIDE (the payoff): back at the Help Desk, Basil's jam jar lid-down in a bowl of hot tap water, heat lines into the lid", render: (t) => shotPayoff(t) },
  { t0: LA("y101") - .3, kind: "CU", subj: ["basil", "jam-open"], scene: "payoff", label: "CLOSE-UP: Basil, the jam jar open, its lid in a cloth between his paws (POP!): So THAT's how!", render: (t) => shotPayoffCU(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Basil pops big into his teal disc
   and says "Say it with me!", then the card alone, read by Basil (lib.js markCard), held about 2.5 s. Card 1 after the ride, card 2 in the
   side by side straight after "Heat can also change the state of matter.", card 3 after the ice / water / steam steps, card 4 after the
   answer. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [3, 4, 6], bgc: "#1F5A6E", size: 66, set: "cool" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [5, 6, 7, 8, 9, 10], bgc: "#5A3A8A", size: 62, others: ["pip", "momo"], set: "roads" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [2, 3, 5], bgc: "#B0451F", size: 64, set: "tubes" },
  { sid: "m4s", id: "m104", who: "basil", disc: P.basil, keyAt: [3, 4, 6], bgc: "#2F5FA8", size: 66, others: ["pip", "momo"], set: "lid" }];
const MSFOOT = "Primary 4 Science · Energy · Heat: effects of heat gain and heat loss";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "cool" ? shotCool(t) : m.set === "roads" ? shotRoads(t) : m.set === "tubes" ? shotTubes(t) : shotAnsLid(t)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "side", "side", "answer"];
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
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_expansion", "hk_contract"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#E8642A"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_contraction", "hk_melt"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 22 (TheOneApp spell-words.js: expand, expansion,
   contract, contraction, melt: the old no. 22 comb's pairs, verbatim), spelt the same; = script.py KEYWORDS (the read-along), in the order
   first said: EXPAND (z104, the hot ball stuck on the ring), EXPANSION (z105, the two outlines), CONTRACT and CONTRACTION (z109, the ball
   back to its cold size), MELT (s105, the ice cube melting). Each pops where the shot keeps a space free (o.at), with the chime. */
[["EXPAND", "kwexpand", { at: [480, 560], size: 100 }], ["EXPANSION", "kwexpansion", { at: [520, 560], size: 96 }], ["CONTRACT", "kwcontract", { at: [500, 380], size: 96 }],
 ["CONTRACTION", "kwcontraction", { at: [500, 620], size: 90 }], ["MELT", "kwmelt", { at: [960, 300], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_expand", "hk_expansion", "hk_contract", "hk_contraction", "hk_melt");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05),
  ...SH_SIDE().slice(0, 4), ...msCard(1, gapCut("s104", "m2s")), ...SH_SIDE().slice(4), ...msCard(2, gapCut("s106", "m3s")), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, gapCut("a105", "m4s")), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
