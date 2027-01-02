// s3.js: P4 EP13 Explained: SIDE BY SIDE (the sorting board NATURAL | MAN-MADE; SUN vs LAMP, LIGHTNING vs TORCH (red traces); the column
// labels light up (Momo); FIREFLY vs CANDLE FLAME; the dark-box test: two closed boxes, a peep hole each; through the holes: the firefly
// glows (SOURCE OF LIGHT), the mirror cannot be seen at all (NOT A SOURCE OF LIGHT); Basil: just borrowing light), MARK SENTENCE CARDS 3
// and 4, SPOT THE MISTAKE (v2, 30 Nov: Pip's MY NOTES easel, one mistake: "A shiny spoon is a source of light."; SPOT THE MISTAKE? CROSS
// YOUR ARMS!; the arms-crossed ring (5 s); "is" struck through in red, "is not" written above it in green; Pip shy through the whole fix,
// Momo and Basil arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER
// (card 3, a firefly; the Moon and the mirror: not sources of light; YOU +1, Pip +1; Momo: the Moon isn't?; the Moon lit by the Sun from the
// side; MARK SENTENCE CARD 5), THE CLOSE (tell someone at home, the key-word read-along of six, "Now you know!", the end-screen time). Then
// THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// the sorting board (origin = its middle, about 1300 x 700): two columns NATURAL | MAN-MADE; o.lit [2] lights the headings; o.items
function sortBoard(t, o = {}) { const lit = o.lit || [0, 0];
  let s = `<g filter="url(#drop)"><rect x="-660" y="-360" width="1320" height="720" rx="30" fill="#FFFDF6" stroke="#8A5A36" stroke-width="16"/></g><path d="M0 -330 V330" stroke="${P.ink}" stroke-width="6" stroke-dasharray="14 14" opacity=".45"/>`;
  [["NATURAL", -330, "#1F8A4C"], ["MAN-MADE", 330, "#C2410C"]].forEach(([w, x, col], i) => { s += `<rect x="${x - 270}" y="-330" width="540" height="110" rx="24" fill="${lit[i] > .05 ? P.sun : "#EFE6D2"}" stroke="${col}" stroke-width="${n2(6 + 6 * lit[i])}"/>` + T(x, -252, w, 66, col, { ls: 3 }); });
  return s + (o.items || ""); }
const sideBoard = (t, x, y, k, o) => TF(x, y, k, sortBoard(t, o));
// the board's six small pictures (board units): Sun, lightning, firefly | lamp, torch, candle
const boardItems = (t) => TF(-450, -40, .5, sunP(t, 90)) + TF(-200, -10, .42, boltP(t, {})) + TF(-330, 190, .38, fireflyP(t, { lit: .8 + .2 * Math.sin(t * 3) }))
  + TF(200, 60, .4, lampP(t)) + TF(460, -40, .5, torchP(t, { on: 1, beam: 60 })) + TF(400, 280, .4, candleP(t));
// 37: SUN vs LAMP, LIGHTNING vs TORCH: a 2 x 2 grid, natural at the left, man-made at the right, each red-traced as Heart names it
function shotPairs(t) { const a = MK("ssun") - .1, b = MK("slamp") - .1, c = MK("slit") - .1, d = MK("storch") - .1;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + divider
    + TF(480, 360, .95, sunP(t, 100)) + TF(1440, 500, .62, lampP(t)) + TF(480, 820, .75, boltP(t, {})) + TF(1400, 840, .9, torchP(t, { on: 1, beam: 140, beamA: .6 }))
    + TF(480, 360, 1, redTrace(`M-160 0 a160 160 0 1 0 320 0 a160 160 0 1 0 -320 0`, clamp((t - a) / .6), 10))
    + TF(1440, 500, .62, redTrace(LAMP_D, clamp((t - b) / .6), 10, .62))
    + TF(480, 820, .75, redTrace(BOLT_D, clamp((t - c) / .6), 10, .75))
    + TF(1400, 840, .9, redTrace(TORCH_D, clamp((t - d) / .6), 10, .9))
    + chip(t, a, 760, 360, "the Sun", 48, "#fff", "#1F8A4C") + chip(t, b, 1170, 360, "a lamp", 48, "#fff", "#C2410C") + chip(t, c, 760, 820, "lightning", 48, "#fff", "#1F8A4C") + chip(t, d, 1170, 700, "a torch", 48, "#fff", "#C2410C"); }
// 39: FIREFLY (natural) vs CANDLE FLAME (man-made), red traces
function shotFFCandle(t) { const a = MK("sff") - .1, b = MK("scan") - .1;
  return plainBackdrop({ c0: "#2F6474", c1: "#123844" }) + divider.replace(P.ink, "#fff")
    + TF(500, 640, 1.5, `<g transform="rotate(-6)">${leafP(400)}</g>`) + TF(510, 560, 1.0, fireflyP(t, { lit: .8 + .2 * Math.sin(t * 3) }))
    + TF(1420, 900, 1.25, candleP(t))
    + redTrace(`M${510 - 260} 570 a260 130 0 1 0 520 0 a260 130 0 1 0 -520 0`, clamp((t - a) / .6), 10)
    + redTrace(`M${1420} ${n2(900 - 1.25 * 272)} C${1420 - 46} ${n2(900 - 1.25 * 284)} ${1420 - 46} ${n2(900 - 1.25 * 340)} ${1420} ${n2(900 - 1.25 * 400)} C${1420 + 46} ${n2(900 - 1.25 * 340)} ${1420 + 46} ${n2(900 - 1.25 * 284)} ${1420} ${n2(900 - 1.25 * 272)}Z`, clamp((t - b) / .6), 10)
    + chip(t, a, 500, 940, "FIREFLY: natural", 52, "#fff", "#1F8A4C") + chip(t, b, 1420, 1000, "CANDLE FLAME: man-made", 48, "#fff", "#C2410C"); }
// 40: the dark-box test: two closed boxes, a peep hole each (box 1 a firefly, box 2 a mirror)
function shotBoxes(t) { const bx = MK("box") - .2, a = MK("bff") - .1, b = MK("bmir") - .1;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + `<rect x="0" y="880" width="1920" height="200" fill="#C9A570"/>`
    + TF(520, 760, 1.15, darkBox(t)) + TF(1400, 760, 1.15, darkBox(t))
    + chip(t, bx, 960, 170, "THE DARK BOX TEST", 64) + chip(t, a, 520, 990, "inside: a firefly", 48, "#fff") + chip(t, b, 1400, 990, "inside: a mirror", 48, "#fff"); }
// 41: through the peep holes, side by side: the firefly glows (SOURCE OF LIGHT, red-traced); the mirror cannot be seen (NOT A SOURCE)
function shotPeep(t) { const g = MK("glows") - .1, sn = MK("seen") - .2;
  return plainBackdrop({ c0: "#3A2F7A", c1: "#17123A" }) + divider.replace(P.ink, "#fff") + TF(480, 520, 1, peepView(t, "ff", 250)) + TF(1260, 520, 1, peepView(t, "mir", 250))
    + TF(480, 520, 1, redTrace(`M-150 -40 a150 120 0 1 0 300 0 a150 120 0 1 0 -300 0`, clamp((t - g) / .6), 10))
    + chip(t, g, 480, 880, "FIREFLY: SOURCE OF LIGHT", 46, "#fff", "#1F8A4C") + chip(t, sn, 1260, 880, "MIRROR: NOT A SOURCE", 46, "#fff", "#9E1328")
    + chip(t, sn + .3, 1260, 990, "nothing to see", 40, P.sun)
    + stageCast("pip", 1760, 1080, 340, t, { flip: true, look: -3, poses: [[0, "pointing"], [LB("s106") + .1, "thinking"]] }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["board", "basil", "momo", "pip"], scene: "side", label: "WIDE: the trio at a sorting board with two columns",
    render: (t) => bg("stage") + sideBoard(t, 960, 450, .78, {}) + stageCast("momo", 300, 1060, 360, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 1600, 1060, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("pip", 960, 1080, 300, t, { poses: [[0, "sit"]] }) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["pairs"], scene: "side", label: "INSERT: side by side: SUN vs LAMP, LIGHTNING vs TORCH (red traces)", render: (t) => shotPairs(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["board-labels", "momo"], scene: "side", label: "INSERT: NATURAL vs MAN-MADE (the column labels light up; Momo points)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFE3C2" opacity=".25"/>` + sideBoard(t, 1010, 540, .85, { lit: [ramp(t, MK("snat") - .1, .2), ramp(t, MK("sman") - .1, .2)], items: boardItems(t) })
      + stageCast("momo", 260, 1080, 400, t, { look: 3, poses: [[0, "pointing"]] }) + say("s103", 330, 330, t, { maxW: 480 }) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["firefly-candle"], scene: "side", label: "INSERT: side by side: FIREFLY (natural) vs CANDLE FLAME (man-made)", render: (t) => shotFFCandle(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["boxes"], scene: "side", label: "INSERT: two closed dark boxes, a peep hole each", render: (t) => shotBoxes(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["peep", "pip"], scene: "side", label: "INSERT: side by side: FIREFLY: SOURCE OF LIGHT vs MIRROR: NOT A SOURCE (red traces)", render: (t) => shotPeep(t) + say("s106", 960, 170, t, { maxW: 900 }) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: just borrowing light (oops)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(470, 900, 1.0, mirrorP(t, {})) + stageCast("basil", 1250, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("s107", 620, 220, t, { maxW: 640 }) + HUD(t) },
  ...msCard(2, "s107"),
  ...msCard(3, "m103"),
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
// the line Pip reads glows: line 1 through n101, line 2 through n102
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 48: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1150, .9, easelE13(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 49: the arms-crossed ring, big, the two lines of the notes big beside it through the whole countdown; Pip small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="70" y="250" width="960" height="460" rx="28" fill="#FFFDF6"/></g>` + T(110, 320, "MY NOTES", 44, "#5B3FC4", { a: "start", ls: 4 })
    + [["1", "Light is a form", "of energy."], ["2", "A shiny spoon is a", "source of light."]].map(([n, a, b], i) => { const y = 410 + i * 160;
      return `<circle cx="140" cy="${y - 2}" r="30" fill="#7C5CE0"/>` + T(140, y + 13, n, 40, "#fff") + `<text x="200" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(a)}</text><text x="200" y="${y + 76}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 300, 1080, 320, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck at night behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => nightBG([wx, 760], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Momo reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 50, keys, x }) + OP(a, TF(x - tw(L.text, 50, 700, "Atkinson Hyperlegible") / 2 + 60, y - 62, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up): "A shiny spoon [is struck] is not a source of light."
const fixedCard = () => { const f = "Atkinson Hyperlegible", w1 = tw("A shiny spoon ", 52, 700, f), w2 = tw("is", 52, 700, f);
  return `<g filter="url(#drop)"><rect x="-470" y="-190" width="940" height="320" rx="24" fill="#FFFDF6"/></g>`
    + `<text x="-420" y="-10" font-family="${f}" font-weight="700" font-size="52" fill="${P.ink}">A shiny spoon</text><text x="${n2(-420 + w1)}" y="-10" font-family="${f}" font-weight="700" font-size="52" fill="#8E86A8">is</text>`
    + `<path d="M${n2(-426 + w1)} -26 H${n2(-414 + w1 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + `<text x="${n2(-420 + w1 + w2 / 2)}" y="-90" text-anchor="middle" font-family="${f}" font-weight="700" font-size="52" fill="#1F8A4C">is not</text>`
    + `<text x="-420" y="80" font-family="${f}" font-weight="700" font-size="52" fill="${P.ink}">a source of light.</text>` + T(400, 70, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  /* 46 CLOSE-UP (the beat opens on Pip with his easel): MY NOTES; line 1 lights as he reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1380, 1100, .72, easelE13(t, { lit: noteLit(t) })) + stageCast("pip", 480, 1360, 960, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 700, 200, t, { maxW: 680 }) + HUD(t) },
  /* 47 INSERT: the easel close: line 2 lit (a shiny spoon is a source of light); Pip small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Pip small at the side",
    render: (t) => spotBG(t, 1200) + TF(1080, 1290, 1.08, easelE13(t, { lit: noteLit(t) })) + stageCast("pip", 235, 1092, 340, t, { look: 3, poses: [[0, "thinking"]] }) + say("n102", 700, 160, t, { maxW: 1000, size: 40 }) + HUD(t) },
  /* 48 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 49 CARD: the arms-crossed ring (5 s), the two lines big beside it, Pip small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 50 INSERT: the strike and the rewrite: "is" struck through in red, "is not" written above it in green (Heart says why) */
  { t0: MK("bells") + 1.0, kind: "INS", subj: ["easel-fix"], scene: "spot", label: "INSERT: is struck through in red; is not written above it in green", away: 1,
    render: (t) => spotBG(t, 1300) + TF(960, 1300, 1.18, easelE13(t, { lit: [0, 0], ...fixState(t) })) + HUD(t) },
  /* 51 CLOSE-UP: Pip shy (oops), the corrected line beside him */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the green line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(540, 640, 1, fixedCard())) + stageCast("pip", 1350, 1330, 1100, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 180, t, { maxW: 640 }) + HUD(t) },
  /* 52 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Momo reads it (confident), Basil arms crossed, Pip still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .56, easelE13(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["source", "of", "light", "own", "light."], 960)
      + stageCast("momo", 250, 900, 390, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1480, 900, 350, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("basil", 1700, 900, 370, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 560, 250, t, { maxW: 600 }) + HUD(t) },
  /* 53 WIDE: the score: YOU +1 (an arms-crossed coin); Pip still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy",
    render: (t) => bg("stage") + TF(330, 1000, .4, easelE13(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("momo", 1160, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 58: the Moon, the Sun's light reaching it from the side (the Moon's sunlit side bright, its far side dark)
function shotMoonSun(t) { const s0 = MK("asun") - .3, u = clamp((t - s0) / .8);
  let s = `<rect width="1920" height="1080" fill="url(#e13Sky)"/>`; for (let i = 0; i < 50; i++) s += `<circle cx="${n2(hash(i, 71) * 1920)}" cy="${n2(hash(i, 73) * 1080)}" r="${n2(1.5 + 2 * hash(i, 75))}" fill="#fff" opacity=".5"/>`;
  s += TF(80, 540, 1.6, sunP(t, 110)) + `<path d="M260 470 L${n2(lerp(260, 1080, u))} ${n2(lerp(470, 440, u))} L${n2(lerp(260, 1080, u))} ${n2(lerp(610, 640, u))} L260 610Z" fill="#FFF3B0" opacity=".35"/>`;
  s += TF(1300, 540, 1, moonP(210, { glow: 0 })) + `<clipPath id="mnS"><circle cx="1300" cy="540" r="210"/></clipPath><g clip-path="url(#mnS)"><rect x="1360" y="300" width="300" height="500" fill="#0B1238" opacity="${n2(.6 * (1 - .4 * u))}"/></g>`;
  return s + chip(t, s0 + .3, 700, 860, "light from the Sun", 52, "#fff") + chip(t, MK("next") - .2, 1300, 880, "next time!", 50); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (a firefly) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("aff")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["moon-mirror"], scene: "answer", label: "INSERT: cards 1 and 2: NOT A SOURCE OF LIGHT",
    render: (t) => plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + TF(620, 520, 1.0, x2fixCard(t, 1, { note: ["not a source of light", MK("amoon") - .1, "#fff", "#9E1328", 44] })) + TF(1300, 520, 1.0, x2fixCard(t, 2, { note: ["not a source of light", MK("amir") - .1, "#fff", "#9E1328", 44] }))
      + chip(t, MK("amir") + .4, 960, 120, "no light of their own", 52) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: the Moon isn't a source of light? (surprised)",
    render: (t) => sunburst(t) + stageCast("momo", 700, 1430, 1250, t, { look: 2, poses: [[0, "surprised"], [LB("a104") + .2, "thinking"]] }) + say("a104", 1260, 400, t, { maxW: 620 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "INS", subj: ["moon-sun"], scene: "answer", label: "INSERT: the Moon, a sunbeam reaching it from the side", render: (t) => shotMoonSun(t) + HUD(t) },
  ...msCard(4, "a105"),
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3, 30 Nov: SPREAD through the episode) ----------------------------------------------------------------
   One sentence a card in big type, "n of 5" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it. Each placement (the script v3: cards 1 and 2 at the end
   of ZOOM IN!, cards 3 and 4 after the side by side, card 5 after the answer) is two shots per card: the card flies in over the scene's set
   (not yet lit) while Basil pops big into his teal disc at the left and says "Say it with me!" (a bubble; one per card, the brief), then the
   card alone on its own colour, read by Basil (lib.js markCard: the words light up as they are said), held about 2.5 s. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: "#2DB3A0", keyAt: [3, 4, 5], bgc: "#2A2266", size: 80, set: "zoom" },
  { sid: "m2s", id: "m102", who: "basil", disc: "#2DB3A0", keyAt: [1, 2, 3, 6, 7, 8], bgc: "#2F86A8", size: 72, others: ["momo", "pip"], set: "zoom" },
  { sid: "m3s", id: "m103", who: "basil", disc: "#2DB3A0", keyAt: [8, 9], bgc: "#4A1F4F", size: 62, set: "side" },
  { sid: "m4s", id: "m104", who: "basil", disc: "#2DB3A0", keyAt: [9, 10], bgc: "#3C9A5F", size: 62, others: ["momo", "pip"], set: "side" },
  { sid: "m5s", id: "m105", who: "basil", disc: "#2DB3A0", keyAt: [6, 7, 8, 9], bgc: "#B8430F", size: 70, set: "answer" }];
const MSFOOT = "Primary 4 Science · Energy · Light: sources of light";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 480, t, { poses, jump });
const msSet = (t, m) => m.set === "zoom" ? nightBG([960, 700], 1.3, [960, 600], { blur: 6 }) : m.set === "side" ? `<g filter="url(#stB6)">${bg("stage")}${TF(960, 450, .78, sortBoard(t, { items: boardItems(t) }))}</g>` : `<g filter="url(#stB6)">${bg("daystage")}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 230, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the card flies in over the set (not yet lit); Basil pops big into the teal disc at the left: "Say it with me!"
function msIntro(t, i) { const m = MSC[i], S = TL.lines[m.sid], t0 = gapCut(MSC_PREV[i], m.sid, .5), R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_PREV = ["z109", "m101", "s107", "m103", "a105"];
// the two shots of card i (placed by the shot lists straight after the line prev)
const msCard = (i, prev) => { const m = MSC[i]; return [
  { t0: gapCut(prev, m.sid, .5), kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: m.set, label: `CARD: Mark Sentence card ${i + 1} of 5 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: m.set, label: `CARD: MARK SENTENCE ${i + 1} of 5, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 61 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5-6 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_firefly", "hk_energy"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_natural", "hk_lightning"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, 6, Well done!)",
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
// lib.js shelf(): top right, under the score pill; sun-yellow pills stacking downwards. Each key word pops LARGE where it is said (o.at: the
// spot the shot keeps free for it, no dimming), with the "term" chime (sound_cues.js), holds KWHOLD = 2.0 s, then flies to the shelf. The
// shelf slides aside in the hook, the lock-in, the picks and the countdowns (SHELF_HIDE), and in every MOVE and full-frame CARD shot (the
// Mark Sentence cards included) and the away shots (the ride, the spot-the-mistake prompt, the answer card) (SHELF_AWAY below); in the
// read-along (scene kwrecap) the shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 13B spelling list (TheOneApp spell-words.js 13B: source of light, firefly, energy, natural, lightning, man-made),
// spelt the same; = script.py KEYWORDS (the read-along), in the order they are first said and pop.
[["SOURCE OF LIGHT", "kwsrc", { at: [560, 380], size: 90 }], ["FIREFLY", "kwff", { at: [960, 250], size: 96 }], ["ENERGY", "kwen", { at: [520, 330], size: 110 }], ["NATURAL", "kwnat", { at: [700, 300], size: 110 }], ["LIGHTNING", "kwlit", { at: [760, 230], size: 96 }], ["MAN-MADE", "kwman", { at: [700, 250], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_source_of_light", "hk_firefly", "hk_energy", "hk_natural", "hk_lightning", "hk_man_made");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 88, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
