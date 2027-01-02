// s3.js: P4 EP12 Explained: SIDE BY SIDE (BALL 50 g vs PANCAKE 50 g, the displays red-traced: the same mass, a different shape; Momo's
// own test, 45 g: she squashed it AND pinched a piece off (the gap red-traced, the piece beside it): two things changed, ✗ not a fair test;
// a plasticine cube and a wooden cube of the SAME size (3 cm, red outlines): about 45 g and about 15 g (BOING!), Basil's "...Hypothesis
// changed."), SPOT THE MISTAKE (v2, 30 Nov: Basil's MY NOTES easel, one mistake: "A hypothesis is a wild guess."; SPOT THE MISTAKE? CROSS YOUR
// ARMS!; the arms-crossed ring (5 s); "a wild guess" struck through in red, "what you think will happen, based on what you already know"
// written under it in green; Basil shy through the whole fix, Pip and Momo arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU
// +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1, the same; YOU +1, Basil +1; Momo changes her hypothesis; EVIDENCE),
// THE MARK SENTENCE CARDS (v3, 30 Nov: SPREAD through the episode: msCard(i) makes each card's two shots, placed by s2.js / here straight
// after the beat that showed its idea), THE CLOSE (tell someone at home, the key-word read-along of six, "Now you know!", the end-screen
// time). Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
const balOn = (t, x, y, k, rd, on, o = {}) => TF(x, y, k, ebalE10(t, { read: rd, on, trace: o.trace, k }));
// 31: side by side: BALL 50 g vs PANCAKE 50 g (both displays red-traced)
function shotBallPan(t) { const b = MK("sball") - .1, p = MK("span") - .1, K = 1.12;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + divider + balOn(t, 500, 900, K, "50", ballP(t, { r: 92 }), { trace: { digits: clamp((t - b) / .7) } }) + balOn(t, 1420, 900, K, "50", pancakeP(t, { r: 92, id: "s1" }), { trace: { digits: clamp((t - p) / .7) } })
    + chip(t, b, 500, 1010, "BALL: 50 g", 52, "#fff") + chip(t, p, 1420, 1010, "PANCAKE: 50 g", 52, "#fff"); }
// 32: SAME MASS, DIFFERENT SHAPE: the two big on their own, each outline red-traced
function shotSameMass(t) { const m = MK("smass") - .2, d = MK("sshape") - .2;
  return plainBackdrop({ c0: "#2F6474", c1: "#123844" }) + TF(520, 760, 1.7, ballP(t, { r: 92 })) + TF(1400, 720, 1.15, pancakeP(t, { r: 92, id: "s2", trace: clamp((t - d) / .8), k: 1.15 }))
    + TF(520, 760, 1.7, redTrace(`M${-92 * 1.03 - 12} ${-92 * .97} a${92 * 1.03 + 12} ${92 * .97 + 12} 0 1 0 ${2 * (92 * 1.03 + 12)} 0 a${92 * 1.03 + 12} ${92 * .97 + 12} 0 1 0 ${-2 * (92 * 1.03 + 12)} 0`, clamp((t - d) / .8), 10, 1.7))
    + chip(t, m, 960, 170, "SAME MASS: 50 g", 66) + chip(t, d, 960, 960, "DIFFERENT SHAPE", 62, "#fff", "#9E1328"); }
// 33: Momo shows her balance: 45 g (proud); her pancake on the pan
function shotMomo45(t) { const r = MK("s45") - .1;
  return stageBG("vd3", [700, 760], 2.0, [960, 540], { blur: 4 }) + `<rect x="-20" y="900" width="1960" height="200" fill="url(#e12Desk)"/>`
    + balOn(t, 520, 960, 1.2, t > r ? "45" : "", pancakeP(t, { r: 92, id: "m1", bite: 1 }), { trace: { digits: clamp((t - r - .1) / .6) } })
    + stageCast("momo", 1380, 1430, 1250, t, { flip: true, look: -3, achieved: true, poses: [[0, "pointing"], [LB("s103") + .1, "cheer"], [LB("s103") + 1.3, "pointing"]] }) + say("s103", 760, 230, t, { maxW: 700 }); }
// 34: Momo's pancake close, a bite-sized piece missing (the gap red-traced), the piece lying beside it
function shotPiece(t) { const p = MK("piece") - .2, K = 2.1;
  return plainBackdrop({ c0: "#FFF0F0", c1: "#F2C4C4" }) + TF(780, 760, K, pancakeP(t, { r: 92, id: "m2", bite: 1, biteTrace: clamp((t - p) / .7), k: K }))
    + TF(1300, 900, 2.0, pieceP(1, { trace: clamp((t - p - .5) / .6), k: 2.0 })) + chip(t, p + .3, 1140, 1010, "the piece pinched off", 44, "#fff", "#9E1328") + chip(t, LA("s104"), 560, 1010, "Momo's pancake: 45 g", 46, "#fff")
    + stageCast("pip", 1610, 1100, 420, t, { flip: true, look: -3, poses: [[0, "thinking"], [LB("s104") + .1, "pointing"]] }); }
// 35: TWO THINGS CHANGED: ✗ NOT A FAIR TEST (the two changes listed)
function shotTwo(t) { const w = MK("two") - .2, n = MK("notfair") - .3;
  return plainBackdrop({ c0: "#5A2350", c1: "#24102A" }) + TF(520, 720, 1.45, pancakeP(t, { r: 92, id: "m3", bite: 1 })) + TF(560, 930, 1.6, pieceP(1))
    + chip(t, w, 1300, 470, "1. the shape", 52, "#fff") + chip(t, w + .4, 1300, 600, "2. a piece taken off", 52, "#fff")
    + chip(t, w + .1, 960, 200, "TWO THINGS CHANGED", 66) + chip(t, n, 1300, 800, "✗ not a fair test", 60, "#fff", "#9E1328"); }
// 36: side by side: a PLASTICINE CUBE and a WOODEN CUBE, the same size (red outlines; 3 cm marked on each)
function shotCubes(t) { const c = MK("cubes") - .2, s = MK("size") - .2;
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + divider + TF(520, 840, 1.6, cubeP(1, { trace: clamp((t - s) / .8), dims: clamp((t - s - .6) / .3), k: 1.6 })) + TF(1330, 840, 1.6, cubeP(1, { wood: 1, trace: clamp((t - s - .2) / .8), dims: clamp((t - s - .8) / .3), k: 1.6 }))
    + chip(t, c, 520, 1035, "PLASTICINE CUBE", 50, "#fff", "#1F8A4C") + chip(t, MK("wood") - .2, 1330, 1035, "WOODEN CUBE", 50, "#fff", "#8A5A2A") + chip(t, s + 1.1, 960, 170, "the same size", 56); }
// 38: the two on balances: about 45 g and about 15 g (the displays traced; BOING!)
function shotCubeMass(t) { const a = MK("c45") - .1, b = MK("c15") - .1, m = MK("made") - .2, K = 1.12;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + divider + balOn(t, 500, 880, K, "45", TF(-40, 0, .62, cubeP(1)), { trace: { digits: clamp((t - a) / .6) } }) + balOn(t, 1420, 880, K, "15", TF(-40, 0, .62, cubeP(1, { wood: 1 })), { trace: { digits: clamp((t - b) / .6) } })
    + chip(t, a, 500, 990, "about 45 g", 54, "#fff", "#1F8A4C") + chip(t, b, 1420, 990, "about 15 g", 54, "#fff", "#8A5A2A")
    + chip(t, m, 960, 170, "What it's made of matters!", 60) + sfxWord(t, b + .25, 960, 420, "BOING!", { size: 90, d: 1.0, rot: 8 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["ball-pancake"], scene: "side", label: "INSERT: side by side: BALL 50 g vs PANCAKE 50 g (red traces on both displays)", render: (t) => shotBallPan(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["same-mass"], scene: "side", label: "INSERT: SAME MASS, DIFFERENT SHAPE (labels; red outlines)", render: (t) => shotSameMass(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo shows her balance: 45 g (proud)", render: (t) => shotMomo45(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["piece"], scene: "side", label: "INSERT: Momo's pancake, a bite-sized piece missing (red trace round the gap), the piece beside it", render: (t) => shotPiece(t) + say("s104", 1300, 330, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["two-changed"], scene: "side", label: "INSERT: TWO THINGS CHANGED: ✗ not a fair test (chips)", render: (t) => shotTwo(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["cubes"], scene: "side", label: "INSERT: side by side: PLASTICINE CUBE vs WOODEN CUBE (red traces: the same size)", render: (t) => shotCubes(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: same size, same mass (arms crossed)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#BFE6A8" opacity=".25"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "arms_crossed"]] }) + say("s107", 620, 260, t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["cube-mass"], scene: "side", label: "INSERT: the two displays: about 45 g vs about 15 g (BOING!)", render: (t) => shotCubeMass(t) + HUD(t) },
  { t0: gapCut("s108", "s109"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: ...hypothesis changed (oops)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(470, 860, .9, cubeP(1, { wood: 1 })) + stageCast("basil", 1250, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("s109", 600, 300, t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
// the line Basil reads glows: line 1 through n101, line 2 through n102; both soft through the countdown
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 41: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1150, .9, easelE12(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 42: the arms-crossed ring, big (half the frame), the two lines of the notes big beside it through the whole countdown; Basil small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="70" y="250" width="960" height="460" rx="28" fill="#FFFDF6"/></g>` + T(110, 320, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "A hypothesis is", "a wild guess."], ["2", "In a fair test, change", "only one variable."]].map(([n, a, b], i) => { const y = 410 + i * 160;
      return `<circle cx="140" cy="${y - 2}" r="30" fill="${P.basil}"/>` + T(140, y + 13, n, 40, "#fff") + `<text x="200" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(a)}</text><text x="200" y="${y + 76}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 300, 1080, 330, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 760], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".2"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Momo reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 50, keys, x }) + OP(a, TF(x - tw(L.text, 50, 700, "Atkinson Hyperlegible") / 2 + 60, y - 62, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
const SH_SPOT = () => [
  /* 40 INSERT (the beat opens on Basil with his easel): MY NOTES; line 1 lights as he reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1400, 1100, .72, easelE12(t, { lit: noteLit(t) })) + stageCast("basil", 500, 1360, 1000, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 700, 200, t, { maxW: 680 }) + HUD(t) },
  /* 41 INSERT: the easel close: line 2 lit (in a fair test, change only one variable); Basil small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Basil small at the side",
    render: (t) => spotBG(t, 1200) + TF(1080, 1290, 1.08, easelE12(t, { lit: noteLit(t) })) + stageCast("basil", 235, 1092, 370, t, { look: 3, poses: [[0, "thinking"]] }) + say("n102", 700, 160, t, { maxW: 1000, size: 40 }) + HUD(t) },
  /* 42 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 43 CARD: the arms-crossed ring (5 s), the two lines big beside it, Basil small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 44 INSERT: the strike and the rewrite: "a wild guess" struck through in red, the green rewrite under it (Heart says why) */
  { t0: MK("bells") + 1.0, kind: "INS", subj: ["easel-fix"], scene: "spot", label: "INSERT: a wild guess struck through in red; what you think will happen, based on what you already know, under it in green", away: 1,
    render: (t) => spotBG(t, 1300) + TF(960, 1300, 1.18, easelE12(t, { lit: [0, 0], ...fixState(t) })) + HUD(t) },
  /* 45 CLOSE-UP: Basil shy (oops), the green rewrite beside him */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops), the green line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(520, 640, 1, `<g filter="url(#drop)"><rect x="-430" y="-170" width="860" height="300" rx="24" fill="#FFFDF6"/></g><text x="-380" y="-96" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="#8E86A8">a wild guess</text><path d="M-386 -112 H-90" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
        + `<text x="-380" y="-10" font-family="Atkinson Hyperlegible" font-weight="700" font-size="46" fill="#1F8A4C">what you think will happen,</text><text x="-380" y="60" font-family="Atkinson Hyperlegible" font-weight="700" font-size="46" fill="#1F8A4C">based on what you already know.</text>` + T(330, -90, "✔", 64, "#1F8A4C")))
      + stageCast("basil", 1300, 1330, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 160, t, { maxW: 640 }) + HUD(t) },
  /* 46 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Momo reads it (confident), Pip arms crossed, Basil still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Pip arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .56, easelE12(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["hypothesis", "think", "already", "know."], 960)
      + stageCast("momo", 250, 900, 390, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1560, 900, 400, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("pip", 1780, 900, 370, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 560, 250, t, { maxW: 600 }) + HUD(t) },
  /* 47 WIDE: the score: YOU +1 (an arms-crossed coin); Basil still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy",
    render: (t) => bg("stage") + TF(330, 1000, .4, easelE12(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("momo", 1160, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("pip", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (the same) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("one") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("same")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["ball-pancake-50"], scene: "answer", label: "INSERT: the ball and the pancake, 50 g each (nothing added, nothing taken away)",
    render: (t) => plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + balOn(t, 620, 820, .95, "50", ballP(t, { r: 92 })) + balOn(t, 1300, 820, .95, "50", pancakeP(t, { r: 92, id: "a2" }))
      + chip(t, MK("aadd") - .2, 960, 170, "nothing added · nothing taken away", 52, "#fff") + chip(t, MK("ashape") - .2, 960, 960, "only the shape changed", 56) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 380, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: my hypothesis was wrong, so I change it!",
    render: (t) => sunburst(t) + stageCast("momo", 700, 1430, 1250, t, { look: 2, achieved: true, poses: [[0, "pointing"], [LB("a104") + .1, "cheer"], [LB("a104") + 1.3, "sit"]] }) + say("a104", 1260, 400, t, { maxW: 620 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "WIDE", subj: ["momo", "pip", "basil", "balances"], scene: "answer", label: "WIDE: the trio round the two balances (EVIDENCE)",
    render: (t) => bg("daystage") + `<rect x="0" y="880" width="1920" height="200" fill="url(#e12Desk)"/>` + stageCast("momo", 250, 910, 360, t, { look: 3, poses: [[0, "sit"]] }) + stageCast("basil", 560, 900, 380, t, { look: 3, poses: [[0, "sit"]] }) + balOn(t, 960, 980, .6, "50", ballP(t, { r: 92 })) + balOn(t, 1330, 980, .6, "50", pancakeP(t, { r: 92, id: "a5" }))
      + stageCast("pip", 1680, 910, 350, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + HUD(t) },
  ...msCard(3, "a105"),
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3, 30 Nov: SPREAD through the episode) ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it. Each card sits straight after the beat that showed its
   idea (card 1 HYPOTHESIS after Basil's hypothesis; card 2 FAIR TEST after KEPT THE SAME; card 3 MEASURE THE RESULT at the end of ZOOM IN!;
   card 4 SHAPE AND MASS after the answer: the later of the two beats that show it, the House Rules) and is two shots: the card flies in over the scene's set (not yet lit) while its reader
   pops big into a coloured disc at the left and says "Say it with me!" (a bubble), then the card alone on its own colour, read by that buddy
   (lib.js markCard: the words light up as they are said), held about 2.5 s. All four read by Pip (the script's reader: one buddy, one purple disc). */
const MSC = [
  { sid: "m1s", id: "m103", who: "pip", disc: "#A78BFA", keys: ["hypothesis"], bgc: "#2A2266", size: 68, set: "zoom" },
  { sid: "m2s", id: "m104", who: "pip", disc: "#A78BFA", keyAt: [2, 3, 7, 8], bgc: "#2F86A8", size: 64, others: ["momo", "basil"], set: "zoom" },
  { sid: "m3s", id: "m105", who: "pip", disc: "#A78BFA", keyAt: [2, 3, 4], bgc: "#4A1F4F", size: 80, set: "zoom" },
  { sid: "m4s", id: "m106", who: "pip", disc: "#A78BFA", keyAt: [6, 7, 8, 9, 10], bgc: "#3C9A5F", size: 66, others: ["momo", "basil"], set: "answer" }];
const MSFOOT = "Primary 4 Science · Cycles · Matter: hypothesis and fair test";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
const msSet = (t, m) => m.set === "ride" ? rideWorld12(t) + CAM(rideBlob(t, 1), 1.05, 960, 640) : stageBG("vd3", [960, 700], 1.3, [960, 600], { blur: 6 });
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the card flies in over the set (not yet lit); the reader pops big into the coloured disc at the left: "Say it with me!"
function msIntro(t, i) { const m = MSC[i], S = TL.lines[m.sid], t0 = gapCut(MSC_PREV[i], m.sid, .5), R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_PREV = ["z104", "z107", "z110", "a105"];
// the two shots of card i (placed by the shot lists straight after the line prev)
const msCard = (i, prev) => { const m = MSC[i]; return [
  { t0: gapCut(prev, m.sid, .5), kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: m.set, label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: m.set, label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 57 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5-6 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_hypothesis", "hk_fair_test"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_variable", "hk_result"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, 6, Well done!)",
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
// The words: EXACTLY the 12B spelling list (TheOneApp spell-words.js 12B: mass, hypothesis, fair test, variable, result, evidence), spelt
// the same; = script.py KEYWORDS (the read-along), in the order they pop.
[["MASS", "kwmass", { at: [520, 520], size: 110 }], ["HYPOTHESIS", "kwhyp", { at: [560, 470], size: 100 }], ["FAIR TEST", "kwfair", { at: [540, 320], size: 96 }], ["VARIABLE", "kwvar", { at: [540, 640], size: 96 }], ["RESULT", "kwres", { at: [520, 560], size: 110 }], ["EVIDENCE", "kwev", { at: [960, 380], size: 110 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_mass", "hk_hypothesis", "hk_fair_test", "hk_variable", "hk_result", "hk_evidence");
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
