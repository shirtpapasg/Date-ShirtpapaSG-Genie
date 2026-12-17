// s3.js: P4 EP15 Explained: SIDE BY SIDE (three shadows from one torch, each in the side view: the WOODEN BOARD blocks all the light, a
// DARK SHADOW (opaque); TRACING PAPER lets some light through, a FAINT SHADOW (translucent); CLEAR GLASS lets most light through, a VERY
// FAINT SHADOW (transparent); Pip: even glass makes a tiny shadow; a torch through a STRAIGHT TUBE (light comes out) vs a BENT TUBE (none);
// light travels in STRAIGHT LINES, it can't follow the bend), MARK SENTENCE CARDS 2 and 3, SPOT THE MISTAKE (v2, 30 Nov: Basil's MY NOTES
// easel, one mistake: "A shadow forms on the same side as the torch."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); "on
// the same side as the torch" struck through in red, "behind the object, away from the torch." written under it in green (Momo says why),
// the little drawing's shadow slides to the far side; Basil shy through the whole fix, Pip and Momo arms crossed; the cream MARK SENTENCE
// strip (Pip reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1; the board's dark shadow beside the two
// fainter ones; YOU +1, Basil +1; Momo: thin and floppy doesn't mean dark; Basil's shadow dragon again, ROAR!; MARK SENTENCE CARD 4), THE
// CLOSE (tell someone at home, the key-word read-along of six, "Now you know!", the end-screen time).
// Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 33: the trio at the wall, the board, the paper and the glass in a row on a bench, their three shadows on the wall behind them
function rowWide(t, o = {}) { let s = litWall(t, { cx: 960, cy: 470, r: 620, floor: 900, lampX: 1400 });
  s += `<rect x="440" y="800" width="1040" height="34" rx="10" fill="#7A5232" stroke="${P.ink}" stroke-width="6"/><path d="M500 834 V900 M1420 834 V900" stroke="#5B3C22" stroke-width="18"/>`;
  [["wood", 620], ["paper", 960], ["glass", 1300]].forEach(([k, x]) => { s += frontShadow(t, x, 806, .62, k, { trace: o.trace && o.trace[k] }); });
  return s + stageCast("momo", 230, 1060, 350, t, { poses: o.mp || [[0, "pointing"]], look: 3 }) + stageCast("pip", 1570, 1060, 315, t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -3 }) + stageCast("basil", 1765, 1060, 305, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3 }); }
// 34-36: each object in the side view (torch, object, screen); the shadow's edge traced as Heart names it; its name and the small bracketed term
const SIDE3 = { wood: ["WOODEN BOARD", "(opaque)", "DARK SHADOW", "kwopq", "sdark", "#262D60"], paper: ["TRACING PAPER", "(translucent)", "FAINT SHADOW", "kwtrl", "sfaint", "#1F4E5E"], glass: ["CLEAR GLASS", "(transparent)", "VERY FAINT SHADOW", "kwtrp", "svfaint", "#4A2D63"] };
function shotSide(t, kind) { const [nm, term, shw, k0, k1, bgc] = SIDE3[kind], a = MK(k0) - .1, b = MK(k1) - .15;
  return sideRig(t, { kind, rays: clamp((t - a) / 1.0), trace: clamp((t - b) / .7), bgc })
    + chip(t, a, 1000, 860, nm, 52, "#fff") + (t >= a ? LAB(TF(1000, 935, spring(t, a, .4), T(0, 14, term, 44, "#FFF6DA", { w: 700, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))) : "")
    + chip(t, b, 1565, 1000, shw, 50, P.sun); }
// 37: a close-up of Pip, the clear glass and its very faint shadow on the wall beside him
function shotPipGlass(t) { return litWall(t, { cx: 600, cy: 470, r: 470, floor: 960, lampX: 1300 }) + frontShadow(t, 560, 900, .95, "glass")
  + stageCast("pip", 1350, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "surprised"], [LB("s105") + .2, "pointing"]] }) + say("s105", 900, 180, t, { maxW: 560 }); }
// 38: one more test: a STRAIGHT TUBE and a BENT TUBE side by side, a torch at the open end of each (switched on as Heart names them)
function shotTubes(t) { const a = MK("stube") - .1, b = MK("btube") - .1;
  return plainBackdrop({ c0: "#FFF6E4", c1: "#EED7AE" }) + `<path d="M0 560 H1920" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".3"/>`
    + TF(440, 330, .8, tubeP(t, "straight", { on: t >= a })) + TF(560, 940, .8, tubeP(t, "bent", { on: t >= b }))
    + chip(t, a, 760, 170, "STRAIGHT TUBE", 54, "#fff", "#1F5FD0") + chip(t, b, 1250, 900, "BENT TUBE", 54, "#fff", "#C2410C")
    + sfxWord(t, a + .05, 210, 470, "CLICK!", { size: 76, d: .8, rot: -6 }); }
// 39: the light: out of the straight tube onto a card; none out of the bent one (its card stays dark); red traces along each tube
function shotTubesLight(t) { const a = MK("sout") - .2, b = MK("snone") - .2;
  return plainBackdrop({ c0: "#1E2A5A", c1: "#0E1534" }) + `<path d="M0 520 H1920" stroke="#fff" stroke-width="4" stroke-dasharray="12 14" opacity=".3"/>`
    + TF(300, 300, .9, tubeP(t, "straight", { on: 1, out: clamp((t - a) / .4) })) + TF(300, 300, .9, redTrace(TUBE_C.straight, clamp((t - a) / .6), 10, .9))
    + TF(700, 920, .9, tubeP(t, "bent", { on: 1 })) + TF(700, 920, .9, redTrace(TUBE_C.bent, clamp((t - b) / .7), 10, .9))
    + chip(t, a + .4, 1110, 455, "light comes out", 50, "#fff", "#1F8A4C") + chip(t, b + .5, 1340, 985, "no light comes out", 50, "#fff", "#9E1328")
    + stageCast("momo", 1770, 1085, 320, t, { flip: true, look: -3, poses: [[0, "pointing"], [LB("s107") + .1, "thinking"]] }); }
// 40: inside the bent tube: a straight red ray from the torch reaches the bend and stops at the tube's wall: it can't follow the bend
function shotBend(t) { const a = MK("sstr") - .2, b = MK("sbend") - .2, X = 420, Y = 780, K = 1.25;
  return plainBackdrop({ c0: "#FFF1E6", c1: "#F6CBA8" }) + TF(X, Y, K, tubeP(t, "bent", { on: 1, nocard: 1 }))
    + `<path d="M${X + 300 * K} ${Y} Q${X + 380 * K} ${Y} ${X + 380 * K} ${Y - 80 * K}" stroke="#3A2A1A" stroke-width="20" fill="none" opacity=".35"/>`
    + rayP([[X + 10, Y], [X + 425 * K, Y]], clamp((t - a) / .9), { w: 12 })
    + (t >= a + .9 ? `<circle cx="${n2(X + 430 * K)}" cy="${Y}" r="${n2(26 + 6 * Math.sin(t * 8))}" fill="#FFF3C0" opacity=".85"/>` : "")
    + chip(t, a, 860, 170, "light travels in STRAIGHT LINES", 52, "#fff", "#1F5FD0") + chip(t, b, 1420, 960, "it can't follow the bend", 52); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "row"], scene: "side", label: "WIDE: the trio at the wall, the board, the paper and the glass in a row, their shadows", render: (t) => rowWide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["side-wood"], scene: "side", label: "INSERT: WOODEN BOARD: DARK SHADOW (opaque), the shadow traced", render: (t) => shotSide(t, "wood") + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["side-paper"], scene: "side", label: "INSERT: TRACING PAPER: FAINT SHADOW (translucent), the shadow traced", render: (t) => shotSide(t, "paper") + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["side-glass"], scene: "side", label: "INSERT: CLEAR GLASS: VERY FAINT SHADOW (transparent), the shadow traced", render: (t) => shotSide(t, "glass") + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: so even glass makes a tiny shadow!", render: (t) => shotPipGlass(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["tubes"], scene: "side", label: "INSERT: side by side: STRAIGHT TUBE vs BENT TUBE, a torch at each", render: (t) => shotTubes(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["tubes-light", "momo"], scene: "side", label: "INSERT: light out of the straight tube; none from the bent one (red traces along each tube)", render: (t) => shotTubesLight(t) + say("s107", 1560, 640, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["bend"], scene: "side", label: "INSERT: STRAIGHT LINES: the ray cannot follow the bend", render: (t) => shotBend(t) + HUD(t) },
  ...msCard(1, "s108"),
  ...msCard(2, "m102"),
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
// the line Basil reads glows: line 1 through n101, line 2 through n102
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 46: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1150, .9, easelE15(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 47: the arms-crossed ring, big, the two lines of the notes big beside it through the whole countdown; Basil small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="70" y="250" width="960" height="460" rx="28" fill="#FFFDF6"/></g>` + T(110, 320, "MY NOTES", 44, "#2E7D32", { a: "start", ls: 4 })
    + [["1", "Light travels in", "straight lines."], ["2", "A shadow forms on the", "same side as the torch."]].map(([n, a, b], i) => { const y = 410 + i * 160;
      return `<circle cx="140" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(140, y + 13, n, 40, "#fff") + `<text x="200" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(a)}</text><text x="200" y="${y + 76}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 300, 1080, 330, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck wall at night behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => `<g filter="url(#stB4)">${litWall(t, { cx: wx, cy: 430, r: 560, floor: 930, lampX: 200 })}</g>` + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".1"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Pip reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 42, keys, x }) + OP(a, TF(x - tw(L.text, 42, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Basil's close-up): "A shadow forms / [on the same side as the torch, struck] / behind the object, away from the torch. ✔"
const fixedCard = () => { const f = "Atkinson Hyperlegible", w2 = tw("on the same side as the torch.", 46, 700, f);
  return `<g filter="url(#drop)"><rect x="-500" y="-250" width="1000" height="430" rx="24" fill="#FFFDF6"/></g>`
    + `<text x="-450" y="-150" font-family="${f}" font-weight="700" font-size="46" fill="${P.ink}">A shadow forms</text>`
    + `<text x="-450" y="-60" font-family="${f}" font-weight="700" font-size="46" fill="#8E86A8">on the same side as the torch.</text><path d="M-456 -76 H${n2(-444 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + `<text x="-450" y="40" font-family="${f}" font-weight="700" font-size="46" fill="#1F8A4C">behind the object,</text><text x="-450" y="110" font-family="${f}" font-weight="700" font-size="46" fill="#1F8A4C">away from the torch.</text>` + T(400, 100, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  /* 44 INSERT (the beat opens on Basil with his easel): MY NOTES; line 1 lights as he reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1380, 1100, .72, easelE15(t, { lit: noteLit(t) })) + stageCast("basil", 520, 1360, 980, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 720, 200, t, { maxW: 680 }) + HUD(t) },
  /* 45 INSERT: the easel close: line 2 lit (a shadow forms on the same side as the torch); Basil small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Basil small at the side",
    render: (t) => spotBG(t, 1200) + TF(1080, 1330, 1.08, easelE15(t, { lit: noteLit(t) })) + stageCast("basil", 235, 1092, 340, t, { look: 3, poses: [[0, "pointing"]] }) + say("n102", 700, 160, t, { maxW: 1000, size: 40 }) + HUD(t) },
  /* 46 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 47 CARD: the arms-crossed ring (5 s), the two lines big beside it, Basil small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 48 INSERT: the strike and the rewrite: line 2's second row struck through in red, "behind the object, away from the torch." in green (Momo says why) */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'on the same side as the torch' struck through in red; 'behind the object, away from the torch' in green; Momo says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1160, 1280, 1.0, easelE15(t, { lit: [0, 0], ...fixState(t) })) + stageCast("momo", 210, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 260, 450, t, { maxW: 400, size: 40 }) + HUD(t) },
  /* 49 CLOSE-UP: Basil shy (oops), the corrected line beside him */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops), the green line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(580, 640, .95, fixedCard())) + stageCast("basil", 1340, 1360, 1120, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 160, t, { maxW: 640 }) + HUD(t) },
  /* 50 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Pip reads it (confident), Momo arms crossed, Basil still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .56, easelE15(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["completely", "partially", "blocked"], 960)
      + stageCast("pip", 250, 900, 380, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1490, 900, 360, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("momo", 1720, 900, 350, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 600, 200, t, { maxW: 560 }) + HUD(t) },
  /* 51 WIDE: the score: YOU +1 (an arms-crossed coin); Basil still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy",
    render: (t) => bg("stage") + TF(330, 1000, .4, easelE15(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 390, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 53: the three shadows in a row (front view, closer): the board's dark shadow beside the paper's faint one and the glass's very faint one
function shotRowAnswer(t) { const a = MK("ablocks") - .2, b = MK("ashadow") - .2;
  let s = litWall(t, { cx: 960, cy: 500, r: 700, floor: 940, nolamp: 1 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".06"/>`;
  [["wood", 420], ["paper", 960], ["glass", 1500]].forEach(([k, x]) => { s += frontShadow(t, x, 900, .85, k, { trace: k === "wood" ? clamp((t - b) / .8) : 0 }); });
  return s + chip(t, a, 460, 1010, "dark", 54, P.sun) + chip(t, a + .4, 1000, 1010, "faint", 50, "#fff") + chip(t, a + .7, 1540, 1010, "very faint", 50, "#fff"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (the wooden board) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("one") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("one") + .1] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-row"], scene: "answer", label: "INSERT: the board's dark shadow beside the two fainter ones", render: (t) => shotRowAnswer(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 380, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: so thin and floppy doesn't mean dark! (oops)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(430, 860, .9, boardP(t, "paper")) + stageCast("momo", 1300, 1420, 1180, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("a104", 640, 220, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil", "lizard"], scene: "answer", label: "CLOSE-UP: Basil makes his shadow dragon again (ROAR!)",
    render: (t) => litWall(t, { cx: 700, cy: 450, r: 440, floor: 1000, lampX: 1250, shadow: TF(720, 450, .8, shLizard(t, SHC, pulse(t, LB("a105") + .05, .05, .9))) })
      + stageCast("basil", 1330, 1330, 1120, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("a105") + .1, "arms_crossed"]] }) + say("a105", 900, 150, t, { maxW: 560 })
      + sfxWord(t, LB("a105") + .05, 560, 800, "ROAR!", { size: 104, d: 1.0, rot: -6 }) + HUD(t) },
  ...msCard(3, "a105"),
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3, 30 Nov: SPREAD through the episode) ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it. Each placement (the script v3: card 1 after the ZOOM
   IN!, cards 2 and 3 after the side by side, card 4 after the answer) is two shots per card: the card flies in over the scene's set (not yet
   lit) while Pip pops big into his purple disc at the left and says "Say it with me!" (a bubble; one per card, the brief), then the card
   alone on its own colour, read by Pip (lib.js markCard: the words light up as they are said), held about 2.5 s. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: "#8B5CF6", keyAt: [7, 8, 9, 10], bgc: "#2A2266", size: 62, set: "zoom" },
  { sid: "m2s", id: "m102", who: "pip", disc: "#8B5CF6", keyAt: [3, 4], bgc: "#2F86A8", size: 80, others: ["momo", "basil"], set: "side" },
  { sid: "m3s", id: "m103", who: "pip", disc: "#8B5CF6", keyAt: [9, 10], bgc: "#4A1F4F", size: 66, set: "side" },
  { sid: "m4s", id: "m104", who: "pip", disc: "#8B5CF6", keyAt: [9, 10], bgc: "#3C9A5F", size: 66, others: ["momo", "basil"], set: "answer" }];
const MSFOOT = "Primary 4 Science · Energy · Light: shadows";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
const msSet = (t, m) => m.set === "zoom" ? `<g filter="url(#stB6)">${litWall(t, { cx: 960, cy: 470, r: 600, floor: 960, lampX: 300, shadow: TF(900, 420, .8, shPaw()) })}</g>` : m.set === "side" ? `<g filter="url(#stB6)">${plainBackdrop({ c0: "#2C3570", c1: "#161C44" })}${TF(400, 560, .9, tubeP(t, "straight", { on: 1, out: 1 }))}</g>` : `<g filter="url(#stB6)">${bg("daystage")}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the card flies in over the set (not yet lit); Pip pops big into the purple disc at the left: "Say it with me!"
function msIntro(t, i) { const m = MSC[i], S = TL.lines[m.sid], t0 = gapCut(MSC_PREV[i], m.sid, .5), R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_PREV = ["z109", "s108", "m102", "a105"];
// the two shots of card i (placed by the shot lists straight after the line prev)
const msCard = (i, prev) => { const m = MSC[i]; return [
  { t0: gapCut(prev, m.sid, .5), kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: m.set, label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: m.set, label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 59 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => wallWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5-6 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_straight_lines", "hk_blocked"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_opaque", "hk_translucent"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#B8430F"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1170, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1430, 1070, 345, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1690, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 860, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
];
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };


/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ---------------------------------------------------------------- */
// lib.js shelf(): top right, under the score pill; sun-yellow pills stacking downwards. Each key word pops LARGE where it is said or shown
// (o.at: the spot the shot keeps free for it, no dimming), with the "term" chime (sound_cues.js), holds KWHOLD = 2.0 s, then flies to the
// shelf. The shelf slides aside in the hook, the lock-in, the picks and the countdowns (SHELF_HIDE), and in every MOVE and full-frame CARD
// shot (the Mark Sentence cards included) and the away shots (the ride, the spot-the-mistake prompt and fix, the answer card) (SHELF_AWAY
// below); in the read-along (scene kwrecap) the shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 15B spelling list (TheOneApp spell-words.js 15B = no. 15's six pairs: shadow, straight lines, blocked, opaque,
// translucent, transparent), spelt the same; = script.py KEYWORDS (the read-along), in the order first said or shown: SHADOW at the pick
// ("the darkest shadow": the shelf is hidden in the hook), STRAIGHT LINES (z102), BLOCKED (z107), and OPAQUE, TRANSLUCENT, TRANSPARENT as
// their small bracketed labels appear in the side by side (s102-s104).
[["SHADOW", "kwshadow", { at: [960, 250], size: 110 }], ["STRAIGHT LINES", "kwstr", { at: [1000, 165], size: 88 }], ["BLOCKED", "kwblk", { at: [960, 150], size: 100 }],
 ["OPAQUE", "kwopq", { at: [800, 190], size: 100 }], ["TRANSLUCENT", "kwtrl", { at: [800, 190], size: 96 }], ["TRANSPARENT", "kwtrp", { at: [800, 190], size: 96 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_shadow", "hk_straight_lines", "hk_blocked", "hk_opaque", "hk_translucent", "hk_transparent");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 88, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, "z109"), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut (EP12/EP13 left them flying for a moment after a cut): its hold is shortened if
// it must be; window.KWLAND lists the hold of each, for the checks
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
