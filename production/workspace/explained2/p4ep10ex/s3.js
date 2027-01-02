// s3.js: P4 EP10 Explained: SIDE BY SIDE (the soft ball 600 g and the pumped ball 604 g: red traces on the digits; 604 g - 600 g = 4 g,
// MASS BY SUBTRACTION; a beaker of water 350 g, the empty beaker 100 g: the water 250 g; the zero error: the apple reads 155 g, zeroed it
// reads 150 g), SPOT THE MISTAKE (v2, 30 Nov: Pip's MY NOTES easel, one mistake: "250 mℓ" for a mass; SPOT THE MISTAKE? CROSS YOUR ARMS!;
// the arms-crossed ring (5 s); "250 mℓ" struck through in red, "250 g" written under it in green; Pip shy through the whole fix, Momo and
// Basil arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2,
// more; YOU +1, Pip +1), THE WORDS THAT EARN MARKS (the P3 Mark Sentence cards, all read by Basil), THE CLOSE (tell someone at home, the
// key-word read-along, "Now you know!", the end-screen time). Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
const ballOn = (t, soft) => ballE10(t, { r: 120, soft });
// 31: side by side: SOFT BALL 600 g vs PUMPED BALL 604 g (a red trace round each reading)
function shotTwoBalls(t) { const a = MK("soft") - .2, b = MK("pumped") - .2;
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + divider + TF(480, 900, 1.15, ebalE10(t, { read: "600", on: ballOn(t, .6), trace: { digits: clamp((t - a) / .7) }, k: 1.15 })) + TF(1440, 900, 1.15, ebalE10(t, { read: "604", on: ballOn(t, 0), trace: { digits: clamp((t - b) / .7) }, k: 1.15 }))
    + chip(t, LA("s101"), 960, 120, "side by side", 50, "#fff") + chip(t, a, 480, 990, "SOFT BALL: 600 g", 52, "#fff") + chip(t, b, 1440, 990, "PUMPED BALL: 604 g", 52); }
// 33: 604 g - 600 g = 4 g: MASS BY SUBTRACTION (the two balls small, the sum big)
function shotSubtract(t) { const s_ = MK("subtract") - .2, ad = MK("sadded") - .3;
  return plainBackdrop({ c0: "#EAF7E4", c1: "#A9D49A" }) + TF(400, 820, .9, ebalE10(t, { read: "604", on: ballOn(t, 0) })) + TF(1520, 820, .9, ebalE10(t, { read: "600", on: ballOn(t, .6) }))
    + chip(t, LA("s103") - .1, 960, 160, "the mass of the air we added", 50, "#fff") + chip(t, s_, 960, 520, "604 g − 600 g = 4 g", 76) + chip(t, s_ + .6, 960, 960, "MASS BY SUBTRACTION", 60, "#fff", "#9E1328")
    + chip(t, ad, 400, 900, "pumped", 44, "#fff") + chip(t, ad + .2, 1520, 900, "soft", 44, "#fff"); }
// 35: a beaker of water on the balance: 350 g
function shotBeaker(t) { const b = MK("beaker") - .2, r = MK("r350") - .2;
  return plainBackdrop({ c0: "#2F6474", c1: "#123844" }) + TF(980, 1010, 1.7, ebalE10(t, { read: "350", flick: t < r, on: TF(0, 0, 1, beakerE10(t, { fill: .7 })), trace: { digits: clamp((t - r) / .7) }, k: 1.7 }))
    + chip(t, LA("s105") - .1, 960, 120, "a liquid: weigh it in a container", 48, "#fff") + chip(t, b, 420, 520, "a beaker of water", 50, "#fff", "#1D5E93") + chip(t, r, 420, 650, "350 g", 64); }
// 36: side by side: EMPTY 100 g vs FULL 350 g: the water 250 g (red traces)
function shotWater(t) { const e = MK("empty") - .2, w = MK("r250") - .2;
  return plainBackdrop({ c0: "#EEF7FF", c1: "#BCD6EE" }) + divider + TF(480, 880, 1.1, ebalE10(t, { read: "100", on: beakerE10(t, { fill: 0 }), trace: { digits: clamp((t - e) / .7) }, k: 1.1 })) + TF(1440, 880, 1.1, ebalE10(t, { read: "350", on: beakerE10(t, { fill: .7 }), trace: { digits: clamp((t - w + .3) / .7) }, k: 1.1 }))
    + chip(t, e, 480, 975, "EMPTY: 100 g", 52, "#fff") + chip(t, LA("s106"), 1440, 975, "WITH WATER: 350 g", 52, "#fff", "#1D5E93") + chip(t, w, 960, 170, "350 g − 100 g = 250 g", 70) + chip(t, w + .7, 960, 300, "THE WATER: 250 g", 56, "#fff", "#9E1328"); }
// 37: the zero error: the apple reads 155 g (a red trace round the reading: 5 g too many)
function shotZeroErr(t) { const z = MK("r155") - .2;
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + TF(1200, 1080, 2.3, ebalE10(t, { read: "155", on: appleE10(1.15), trace: { digits: clamp((t - z) / .7) }, k: 2.3 }))
    + chip(t, MK("ze2") - .2, 480, 220, "a ZERO ERROR of 5 g", 54, "#fff", "#9E1328") + chip(t, z, 480, 360, "the apple reads 155 g", 50, "#fff"); }
// 38: side by side: 155 g (ZERO ERROR) vs 150 g (ZEROED); Pip between them, the host
function shotZeroed(t) { const r = MK("really") - .2;
  return plainBackdrop({ c0: "#F4F0FF", c1: "#CFC4F0" }) + TF(400, 720, .95, ebalE10(t, { read: "155", on: appleE10(1.15), trace: { digits: 1 }, k: .95 })) + TF(1520, 720, .95, ebalE10(t, { read: "150", on: appleE10(1.15), trace: { digits: clamp((t - r) / .7) }, k: .95 }))
    + chip(t, SCN.side.t0, 400, 820, "ZERO ERROR: 155 g", 46, "#fff", "#9E1328") + chip(t, r, 1520, 820, "ZEROED: 150 g", 46, "#fff", "#1F8A4C") + chip(t, MK("check") - .2, 960, 160, "always check for zero", 50)
    + stageCast("pip", 960, 1090, 440, t, { look: 0, poses: [[0, "thinking"], [r, "pointing"], [MK("check"), "sit"]] }) + say("s108", 960, 420, t, { maxW: 760 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-balls"], scene: "side", label: "INSERT: side by side: SOFT BALL 600 g vs PUMPED BALL 604 g (red traces on the digits)", render: (t) => shotTwoBalls(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: it went up! (surprised)",
    render: (t) => stageBG("vd3", [400, 720], 2.0, [960, 540], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFE3C8" opacity=".25"/>` + stageCast("momo", 700, 1430, 1250, t, { look: 2, poses: [[0, "pointing"], [W1("s102")[4].a, "surprised"], [LB("s102") + .9, "sit"]] }) + say("s102", 1300, 420, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["subtract"], scene: "side", label: "INSERT: 604 g − 600 g = 4 g (MASS BY SUBTRACTION)", render: (t) => shotSubtract(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: four grams of air!",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#BFE6A8" opacity=".25"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "surprised"], [W1("s104")[4].a - .1, "pointing"]] }) + say("s104", 620, 260, t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["beaker"], scene: "side", label: "INSERT: a beaker of water on the balance: 350 g", render: (t) => shotBeaker(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["water"], scene: "side", label: "INSERT: side by side: EMPTY 100 g vs WITH WATER 350 g: THE WATER 250 g (red traces)", render: (t) => shotWater(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["zero-error"], scene: "side", label: "INSERT: the 5 g zero error: the apple reads 155 g (red trace round the reading)", render: (t) => shotZeroErr(t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["zeroed", "pip"], scene: "side", label: "INSERT: side by side: 155 g (ZERO ERROR) vs 150 g (ZEROED); Pip the host", render: (t) => shotZeroed(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
// the line Pip reads glows: line 1 through n101, line 2 through n102; both soft through the countdown
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("strike") - .6) / .9) });
// 41: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1150, .9, easelE10(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 42: the arms-crossed ring, big (half the frame), the two lines of the notes big beside it through the whole countdown; Pip small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="70" y="250" width="960" height="460" rx="28" fill="#FFFDF6"/></g>` + T(110, 320, "MY NOTES", 44, "#6B4FD0", { a: "start", ls: 4 })
    + [["1", "Mass is the amount of matter", "in an object."], ["2", "The water in the beaker has", "a mass of 250 mℓ."]].map(([n, a, b], i) => { const y = 410 + i * 160;
      return `<circle cx="140" cy="${y - 2}" r="30" fill="${P.pip}"/>` + T(140, y + 13, n, 40, "#fff") + `<text x="200" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(a)}</text><text x="200" y="${y + 76}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 300, 1080, 330, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 760], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".2"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Momo reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 50, keys, x }) + OP(a, TF(x - tw(L.text, 50, 700, "Atkinson Hyperlegible") / 2 + 60, y - 62, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
const SH_SPOT = () => [
  /* 39 CLOSE-UP (the beat opens on Pip with his easel): MY NOTES; line 1 lights as he reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1270, 1110, .88, easelE10(t, { lit: noteLit(t) })) + stageCast("pip", 370, 1330, 960, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 700, 200, t, { maxW: 680 }) + HUD(t) },
  /* 40 INSERT: the easel close: line 2 lit (250 mℓ); Pip small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a mass of 250 mℓ); Pip small at the side",
    render: (t) => spotBG(t, 1200) + TF(1070, 1235, 1.1, easelE10(t, { lit: noteLit(t) })) + stageCast("pip", 140, 1092, 390, t, { look: 3, poses: [[0, "thinking"]] }) + say("n102", 620, 150, t, { maxW: 900, size: 40 }) + HUD(t) },
  /* 41 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 42 CARD: the arms-crossed ring (5 s), the two lines big beside it, Pip small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 43 INSERT: the strike and the rewrite: 250 mℓ struck through in red, 250 g under it in green (a scribble, a soft chime) */
  { t0: MK("bells") + 1.0, kind: "INS", subj: ["easel-fix"], scene: "spot", label: "INSERT: 250 mℓ struck through in red; 250 g written under it in green",
    render: (t) => spotBG(t, 1200) + TF(960, 1235, 1.16, easelE10(t, { lit: [0, 0], ...fixState(t) })) + chip(t, MK("vol") - .2, 960, 160, "millilitres (mℓ): for VOLUME (next time)", 46, "#fff") + HUD(t) },
  /* 44 CLOSE-UP: Pip shy (oops), the green rewrite beside him */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the green line beside him",
    render: (t) => spotBG(t, 600) + LAB(TF(1420, 640, 1, `<g filter="url(#drop)"><rect x="-330" y="-110" width="660" height="220" rx="24" fill="#FFFDF6"/></g><text x="-250" y="-10" font-family="Atkinson Hyperlegible" font-weight="700" font-size="58" fill="#8E86A8">250 mℓ</text><path d="M-258 -30 H-40" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/><text x="-250" y="76" font-family="Atkinson Hyperlegible" font-weight="700" font-size="64" fill="#1F8A4C">250 g</text>` + T(170, 76, "✔", 70, "#1F8A4C")))
      + stageCast("pip", 640, 1400, 1180, t, { look: 2, poses: [[0, "oops"]] }) + say("n105", 1060, 380, t, { maxW: 480 }) + HUD(t) },
  /* 45 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Momo reads it (confident), Basil arms crossed, Pip still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "basil", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(800, 860, .62, easelE10(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 980, ["grams", "kilograms"], 800)
      + stageCast("pip", 140, 1080, 420, t, { look: 3, poses: [[0, "oops"]] }) + stageCast("momo", 1470, 1080, 430, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1690, 1080, 430, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 1450, 420, t, { maxW: 440 }) + HUD(t) },
  /* 46 WIDE: the score: YOU +1 (an arms-crossed coin); Pip still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy",
    render: (t) => bg("stage") + TF(330, 1000, .4, easelE10(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 390, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("momo", 1160, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (more) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("two") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("more")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["pumped"], scene: "answer", label: "INSERT: the pumped ball, 604 g: air has mass",
    render: (t) => plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + TF(1200, 1040, 1.7, ebalE10(t, { read: "604", on: ballOn(t, 0), trace: { digits: clamp((t - MK("added") + .2) / .7) }, k: 1.7 }))
      + chip(t, MK("added") - .2, 480, 400, "we added air", 56, "#fff") + chip(t, MK("added") + .9, 480, 540, "AIR HAS MASS", 66) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: air is light, but it still has mass!",
    render: (t) => sunburst(t) + stageCast("momo", 1240, 1430, 1250, t, { look: -2, poses: [[0, "oops"], [W1("a104")[3].a - .1, "pointing"], [LB("a104") + .5, "sit"]] }) + say("a104", 600, 240, t, { maxW: 720 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: I'll allow it (oops)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("a105", 620, 260, t) + HUD(t) },
];
/* ---------------------------------------------------------------- the words that earn marks: the P3 MARK SENTENCE cards ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it; Basil big in his teal disc at the left says "Say it
   with me!" (a bubble) once, then reads all four (lib.js markCard: the words light up as he says them). Card 1 first flies in over the set
   (not yet lit) with Heart's line and his "Say it with me!"; each card is its own CARD shot with its own background colour. */
const MSC = [
  { id: "m103", keys: ["mass", "matter"], bgc: "#2A2266", size: 70 },
  { id: "m104", keys: ["grams", "kilograms", "balance"], bgc: "#2F86A8", size: 64, others: 1 },
  { id: "m105", keys: ["electronic", "balance", "zero"], bgc: "#4A1F4F", size: 64 },
  { id: "m106", keys: ["air", "has", "mass"], keyAt: [0, 1, 2], bgc: "#3C9A5F", size: 60, others: 1 }];
const DISC = "#5CC8B8", MSFOOT = "Primary 4 Science · Cycles · Matter: measuring mass";
const msT0 = (i) => i === 0 ? gapCut("m102b", "m103", .5) : gapCut(MSC[i - 1].id, MSC[i].id, .5);
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBasil = (t, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${DISC}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast("basil", 300, 930, 470, t, { poses, jump });
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = msT0(i);
  return msDeco(i, m.bgc) + msBasil(t, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast("momo", 1600, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast("pip", 1780, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// 52: the card flies in over the set (1 of 4, not yet lit); Basil pops big into his teal disc at the left: "Say it with me!"
function msIntro(t) { const S = TL.lines.m102b, t0 = SCN.words.t0, R = TL.lines.m103;
  return stageBG("vd3", [960, 700], 1.3, [960, 600], { blur: 6 }) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBasil(t, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: "m103", text: R.text, keys: MSC[0].keys, n: `1 of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: MSC[0].size, footer: MSFOOT })) + say("m102b", 330, 330, t, { size: 44 }) + HUD(t); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 52 CARD: card 1 flies in over the set; Basil: "Say it with me!" */
  { t0: SCN.words.t0, kind: "CARD", subj: ["mark-intro", "basil"], scene: "words", label: "CARD: the Mark Sentence card flies in over the set (1 of 4, not yet lit); Basil in his disc: Say it with me!", render: (t) => msIntro(t) },
  /* 53-56 CARD: the four MARK SENTENCE cards, one a shot, all read by Basil */
  ...MSC.map((m, i) => ({ t0: msT0(i), kind: "CARD", subj: ["mark-" + (i + 1), "basil"], scene: "words", label: `CARD: MARK SENTENCE ${i + 1} of 4, read by Basil`, render: (t) => msShot(t, i) })),
  /* 57 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); two shots (1-2, then the trio closer for 3-4 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_gram", "hk_electronic_balance"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 660, 88, P.sun, clamp((t - LA("h864") + .1) / .18)) : "") + logo(t) },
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
// shelf slides aside in the cold open, the lock-in, the picks, the ride and the words cards (SHELF_HIDE), and in every MOVE and full-frame
// CARD shot and the away shots (the spot-the-mistake prompt, the answer cards) (SHELF_AWAY below); in the read-along (scene kwrecap) the
// shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 10B spelling list (TheOneApp spell-words.js 10B: mass, gram, electronic balance, zero error), spelt the same;
// = script.py KEYWORDS (the read-along). The script's "GRAMS" is shown as GRAM, the list's word (the coordinator, 30 Nov).
[["MASS", "kwmass", { at: [520, 520], size: 110 }], ["GRAM", "kwgram", { at: [960, 430], size: 100 }], ["ELECTRONIC BALANCE", "kweb", { at: [800, 250], size: 70 }], ["ZERO ERROR", "kwze", { at: [560, 250], size: 80 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_mass", "hk_gram", "hk_electronic_balance", "hk_zero_error");
SHELF_HIDE.hook = 1; SHELF_HIDE.ride = 1;
window.KWRC = { y0: 180, gap: 112, max: 1.8 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
