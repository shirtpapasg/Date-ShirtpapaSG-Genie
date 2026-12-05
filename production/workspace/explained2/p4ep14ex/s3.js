// s3.js: P4 EP14 Explained: SIDE BY SIDE (two paths: LAMP -> EYE (DIRECTLY) vs LAMP -> BOOK -> EYE (REFLECTED LIGHT); the SUN (a source
// of light) vs the MOON (reflects the Sun's light); Basil: the Moon just bounces it; a school bag at night, a torch shone on it (CLICK!);
// SHINY STRIP vs DULL CLOTH (red traces); shiny surfaces reflect MORE light into our eyes), MARK SENTENCE CARDS 2 and 3, SPOT THE MISTAKE
// (v2, 30 Nov: Momo's MY NOTES easel, one mistake: "The dull cloth reflects no light at all."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the
// arms-crossed ring (5 s); "no light at all" struck through in red, "less light" written above it in green (Pip says why); Momo shy through
// the whole fix, Pip and Basil arms crossed; the cream MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's
// mistake), THE ANSWER (card 2; the path lamp -> book -> eye red-traced; YOU +1, Momo +1; Basil: so I'm not a torch; Pip: no light, we see
// nothing; MARK SENTENCE CARD 4), THE CLOSE (tell someone at home, the key-word read-along of six, "Now you know!", the end-screen time).
// Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 35: two paths, side by side: DIRECTLY (lamp -> eye) | REFLECTED LIGHT (lamp -> book -> eye), each ray drawn as Heart names it
function shotTwoPaths(t) { const a = MK("slamp") - .2, b = MK("sbook") - .2;
  const L1 = [250, 860, .8], E1 = [700, 560, .85], L2 = [1090, 860, .7], B2 = [1440, 900, .8], E2 = [1760, 600, .8];
  const [b1x, b1y] = bulb(...L1), [i1x, i1y] = eyeIn(...E1), [b2x, b2y] = bulb(...L2), [i2x, i2y] = eyeIn(...E2), face = [B2[0] - 10, B2[1] - 190 * B2[2]];
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + divider
    + TF(...L1, lampP(t, { on: 1 })) + TF(...E1, eyeP(t, { lit: clamp((t - a - .9) / .3) * .8 })) + rayP([[b1x + 50, b1y], [i1x - 10, i1y]], clamp((t - a) / .9))
    + TF(...L2, lampP(t, { on: 1 })) + TF(...B2, bookP(t)) + TF(...E2, eyeP(t, { lit: clamp((t - b - 1.1) / .3) * .8, ph: .8 }))
    + rayP([[b2x + 40, b2y], face, [i2x - 8, i2y]], clamp((t - b) / 1.1))
    + chip(t, a, 480, 980, "DIRECTLY", 58, "#fff", "#1F5FD0") + chip(t, b, 1440, 1000, "REFLECTED LIGHT", 58, "#fff", "#C2410C"); }
// 36: the SUN (a source of light) vs the MOON (it reflects the Sun's light: a sunbeam reaching it from the left), each red-traced
function shotSunMoon(t) { const a = MK("ssun") - .1, b = MK("smoon") - .1;
  return plainBackdrop({ c0: "#2A2266", c1: "#0F0B2E" }) + divider.replace(P.ink, "#fff") + TF(480, 560, 1.15, sunP(t, 130))
    + beamP(t, 990, 1210, 620, 70, { speed: 300 }) + moonSide(1380, 620, 190)
    + TF(480, 560, 1, redTrace(`M-170 0 a170 170 0 1 0 340 0 a170 170 0 1 0 -340 0`, clamp((t - a) / .6), 10))
    + TF(1380, 620, 1, redTrace(`M-210 0 a210 210 0 1 0 420 0 a210 210 0 1 0 -420 0`, clamp((t - b) / .6), 10))
    + chip(t, a, 480, 920, "SUN: a source of light", 52, "#fff", "#C2410C") + chip(t, b, 1380, 920, "MOON: reflects light", 52, "#fff", "#1F5FD0"); }
// 38: a school bag at night; a torch is switched on and shone on it (CLICK!): the strip blazes, the cloth only a little
const TORCH38 = [250, 640, 1.15];
function shotBagTorch(t) { const on = MK("storch") - .1, u = clamp((t - on) / .2);
  return `<rect width="1920" height="1080" fill="#0C1030"/><rect x="0" y="900" width="1920" height="180" fill="#1A1E40"/>`
    + TF(1180, 960, 1.25, bagP(t, { lit: u })) + TF(TORCH38[0], TORCH38[1], TORCH38[2], `<g transform="rotate(14)">${torchP(t, { on: u > 0, beam: u > 0 ? 720 : 0, beamA: .7 })}</g>`)
    + chip(t, MK("bag") - .2, 1180, 160, "a school bag at night", 50, "#fff") + sfxWord(t, on + .05, 560, 320, "CLICK!", { size: 96, d: .9, rot: -6 }); }
// 39: SHINY STRIP vs DULL CLOTH: the bag close in two panels (the strip | the cloth), each red-traced as Pip names it; Pip small at the right
function shotStripCloth(t) { const a = MK("shiny") - .1, b = MK("dull") - .1, K = 2.3;
  const L = `<clipPath id="scL"><rect x="40" y="170" width="880" height="760" rx="30"/></clipPath><g clip-path="url(#scL)"><rect x="40" y="170" width="880" height="760" fill="#0C1030"/>${TF(480, 520 + 185 * K, K, bagP(t, { lit: 1 }))}${TF(480, 520 + 185 * K, K, redTrace(STRIP_D, clamp((t - a) / .6), 10, K))}</g>`;
  const R = `<clipPath id="scR"><rect x="1000" y="170" width="880" height="760" rx="30"/></clipPath><g clip-path="url(#scR)"><rect x="1000" y="170" width="880" height="760" fill="#0C1030"/>${TF(1440, 600 + 360 * 2.8, 2.8, bagP(t, { lit: 1 }))}${TF(1440, 600 + 360 * 2.8, 2.8, redTrace(CLOTH_D, clamp((t - b) / .6), 10, 2.8))}</g>`;
  return `<rect width="1920" height="1080" fill="#1A1E40"/>` + L + R + `<rect x="40" y="170" width="880" height="760" rx="30" fill="none" stroke="#fff" stroke-width="8"/><rect x="1000" y="170" width="880" height="760" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`
    + chip(t, a, 480, 990, "SHINY STRIP: so bright", 50, "#fff", "#1F5FD0") + chip(t, b, 1300, 990, "DULL CLOTH", 50, "#fff", "#7A5232")
    + stageCast("pip", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "pointing"], [LB("s106") + .1, "thinking"]] }); }
// 40: MORE REFLECTED LIGHT: many rays go from the shiny strip into the eye, only one weak ray from the dull cloth
function shotMoreLight(t) { const a = MK("kwref") - .1, BX = 520, BY = 1010, BK = 1.25, EX = 1520, EY = 620, EK = 1.2, [ix, iy] = eyeIn(EX, EY, EK);
  const sy = BY - 185 * BK, cy = BY - 355 * BK;
  return plainBackdrop({ c0: "#E6E2FF", c1: "#A9A0DE" }) + TF(BX, BY, BK, bagP(t, { lit: 1 })) + TF(EX, EY, EK, eyeP(t, { lit: clamp((t - a - .8) / .3) * .9, ph: 2.2 }))
    + [-120, -40, 40, 120].map((dx, i) => rayP([[BX + dx * BK, sy], [ix - 10, iy + (i - 1.5) * 12]], clamp((t - a - i * .1) / .8))).join("")
    + rayP([[BX + 60 * BK, cy], [ix - 10, iy - 40]], clamp((t - a - .5) / .8), { w: 5, op: .5, hk: .8 })
    + chip(t, a + .9, 1080, 1010, "shiny: MORE reflected light", 50, "#fff", "#1F5FD0") + chip(t, a + 1.3, 1080, 520, "dull: less", 44, "#fff", "#7A5232") + chip(t, MK("easy") - .2, 1560, 850, "easy to see!", 50); }
// a close-up of Basil, the Sun and the Moon small beside him
function shotBasilSM(t) { return bg("daystage") + `<rect width="1920" height="1080" fill="#1A1440" opacity=".25"/>` + TF(380, 330, .75, sunP(t, 100)) + moonSide(720, 360, 90)
  + stageCast("basil", 1250, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("s104") + .1, "arms_crossed"]] }) + say("s104", 560, 720, t, { maxW: 640 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "desk"], scene: "side", label: "WIDE: the trio at the desk, the lamp and the book",
    render: (t) => deskWide(t, { mp: [[0, "pointing"]], pp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["two-paths"], scene: "side", label: "INSERT: side by side: DIRECTLY vs REFLECTED LIGHT (two red ray paths)", render: (t) => shotTwoPaths(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["sun-moon"], scene: "side", label: "INSERT: side by side: SUN: SOURCE OF LIGHT vs MOON: REFLECTS LIGHT (red traces)", render: (t) => shotSunMoon(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: the Moon just bounces it! (pointing)", render: (t) => shotBasilSM(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["bag-torch"], scene: "side", label: "INSERT: a school bag with a shiny strip at night, a torch shone on it (CLICK!)", render: (t) => shotBagTorch(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["strip-cloth", "pip"], scene: "side", label: "INSERT: side by side: SHINY STRIP vs DULL CLOTH (red traces); Pip", render: (t) => shotStripCloth(t) + say("s106", 960, 1000, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["more-light"], scene: "side", label: "INSERT: MORE REFLECTED LIGHT: many rays from the strip, few from the cloth", render: (t) => shotMoreLight(t) + HUD(t) },
  ...msCard(1, "s107"),
  ...msCard(2, "m102"),
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
// the line Momo reads glows: line 1 through n101, line 2 through n102
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 46: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1150, .9, easelE14(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 47: the arms-crossed ring, big, the two lines of the notes big beside it through the whole countdown; Momo small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="70" y="250" width="960" height="460" rx="28" fill="#FFFDF6"/></g>` + T(110, 320, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "The Moon reflects light", "from the Sun."], ["2", "The dull cloth reflects", "no light at all."]].map(([n, a, b], i) => { const y = 410 + i * 160;
      return `<circle cx="140" cy="${y - 2}" r="30" fill="#E8613C"/>` + T(140, y + 13, n, 40, "#fff") + `<text x="200" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(a)}</text><text x="200" y="${y + 76}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="50" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 300, 1080, 320, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck at night behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => nightBG([wx, 760], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Basil reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 46, keys, x }) + OP(a, TF(x - tw(L.text, 46, 700, "Atkinson Hyperlegible") / 2 + 60, y - 58, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up): "The dull cloth reflects [no light at all, struck] / less light. ✔"
const fixedCard = () => { const f = "Atkinson Hyperlegible", w2 = tw("no light at all", 52, 700, f);
  return `<g filter="url(#drop)"><rect x="-470" y="-230" width="940" height="400" rx="24" fill="#FFFDF6"/></g>`
    + `<text x="-420" y="-130" font-family="${f}" font-weight="700" font-size="52" fill="${P.ink}">The dull cloth reflects</text>`
    + `<text x="-420" y="-30" font-family="${f}" font-weight="700" font-size="52" fill="#8E86A8">no light at all</text><path d="M-426 -46 H${n2(-414 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + `<text x="-420" y="80" font-family="${f}" font-weight="700" font-size="52" fill="#1F8A4C">less light.</text>` + T(360, 70, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  /* 44 INSERT (the beat opens on Momo with her easel): MY NOTES; line 1 lights as she reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1380, 1100, .72, easelE14(t, { lit: noteLit(t) })) + stageCast("momo", 480, 1360, 960, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 720, 200, t, { maxW: 680 }) + HUD(t) },
  /* 45 INSERT: the easel close: line 2 lit (the dull cloth reflects no light at all); Momo small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Momo small at the side",
    render: (t) => spotBG(t, 1200) + TF(1080, 1290, 1.08, easelE14(t, { lit: noteLit(t) })) + stageCast("momo", 235, 1092, 340, t, { look: 3, poses: [[0, "thinking"]] }) + say("n102", 700, 160, t, { maxW: 1000, size: 40 }) + HUD(t) },
  /* 46 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 47 CARD: the arms-crossed ring (5 s), the two lines big beside it, Momo small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 48 INSERT: the strike and the rewrite: "no light at all" struck through in red, "less light" written above it in green (Pip says why) */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: no light at all struck through in red; less light written above it in green; Pip says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1160, 1300, 1.0, easelE14(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 210, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 250, 470, t, { maxW: 380, size: 40 }) + HUD(t) },
  /* 49 CLOSE-UP: Momo shy (oops), the corrected line beside her */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops), the green line beside her",
    render: (t) => spotBG(t, 1300) + LAB(TF(560, 640, 1, fixedCard())) + stageCast("momo", 1370, 1400, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 160, t, { maxW: 640 }) + HUD(t) },
  /* 50 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Basil reads it (confident), Pip arms crossed, Momo still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .56, easelE14(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["reflect"], 960)
      + stageCast("basil", 250, 900, 390, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1480, 900, 350, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("pip", 1700, 900, 340, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 560, 250, t, { maxW: 600 }) + HUD(t) },
  /* 51 WIDE: the score: YOU +1 (an arms-crossed coin); Momo still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy",
    render: (t) => bg("stage") + TF(330, 1000, .4, easelE14(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 53: the whole path, red-traced as Heart says it: the lamp's light -> the book -> into our eyes (the eye lights)
function shotAnswerPath(t) { const a = MK("alamp") - .2, b = MK("abook") - .2, LX = 330, LY = 900, LK = 1.05, BX = 980, BY = 980, BK = 1.25, EX = 1560, EY = 600, EK = 1.25;
  const [bx, by] = bulb(LX, LY, LK), face = [BX - 10, BY - 190 * BK], [ix, iy] = eyeIn(EX, EY, EK), u1 = clamp((t - a) / .8), u2 = clamp((t - b) / .9);
  return plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + TF(LX, LY, LK, lampP(t, { on: 1 })) + TF(BX, BY, BK, bookP(t)) + TF(EX, EY, EK, eyeP(t, { lit: clamp((t - b - .9) / .3) * (.7 + .3 * Math.sin(t * 4)), ph: 1.7 }))
    + rayP([[bx + 60, by], face], u1) + (u1 >= 1 ? rayP([face, [ix - 10, iy]], u2) : "")
    + chip(t, a, 330, 990, "the lamp", 48, "#fff") + chip(t, b, 980, 1030, "reflected by the book", 48, "#fff", "#C2410C") + chip(t, MK("aeyes") - .2, 1560, 860, "into our eyes", 52, "#fff", "#1F8A4C"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (light bounces into eyes) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("two") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("two") + .1] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-path"], scene: "answer", label: "INSERT: the ray lamp -> book -> eye, red-traced", render: (t) => shotAnswerPath(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("basil", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 380, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: so I'm not a torch (oops)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(430, 620, 1.2, torchP(t, { on: 1, beam: 200, beamA: .6 })) + stageCast("basil", 1250, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("a104", 620, 260, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: with no light at all, we see nothing",
    render: (t) => nightBG([600, 700], 2.0, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#05040C" opacity=".45"/>` + TF(1480, 820, .9, darkBox(t)) + stageCast("pip", 640, 1400, 1180, t, { look: 3, poses: [[0, "thinking"], [LB("a105") + .1, "sit"]] }) + say("a105", 1300, 300, t, { maxW: 600 }) + HUD(t) },
  ...msCard(3, "a105"),
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3, 30 Nov: SPREAD through the episode) ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it. Each placement (the script v3: card 1 after the ride,
   cards 2 and 3 after the side by side, card 4 after the answer) is two shots per card: the card flies in over the scene's set (not yet
   lit) while Momo pops big into her coral disc at the left and says "Say it with me!" (a bubble; one per card, the brief), then the card
   alone on its own colour, read by Momo (lib.js markCard: the words light up as they are said), held about 2.5 s. */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: "#F26B5B", keyAt: [8, 9, 10], bgc: "#2A2266", size: 72, set: "ride" },
  { sid: "m2s", id: "m102", who: "momo", disc: "#F26B5B", keyAt: [10], bgc: "#2F86A8", size: 70, others: ["pip", "basil"], set: "side" },
  { sid: "m3s", id: "m103", who: "momo", disc: "#F26B5B", keyAt: [9, 10, 11, 12, 13], bgc: "#4A1F4F", size: 62, set: "side" },
  { sid: "m4s", id: "m104", who: "momo", disc: "#F26B5B", keyAt: [2], bgc: "#3C9A5F", size: 72, others: ["pip", "basil"], set: "answer" }];
const MSFOOT = "Primary 4 Science · Energy · Light: how we see";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 480, t, { poses, jump });
const msSet = (t, m) => m.set === "ride" ? nightBG([1000, 760], 1.7, [960, 560], { blur: 6 }) : m.set === "side" ? `<g filter="url(#stB6)">${plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" })}${TF(1180, 960, 1.0, bagP(t, { lit: 1 }))}</g>` : `<g filter="url(#stB6)">${bg("daystage")}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the card flies in over the set (not yet lit); Momo pops big into the coral disc at the left: "Say it with me!"
function msIntro(t, i) { const m = MSC[i], S = TL.lines[m.sid], t0 = gapCut(MSC_PREV[i], m.sid, .5), R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_PREV = ["r109", "s107", "m102", "a105"];
// the two shots of card i (placed by the shot lists straight after the line prev)
const msCard = (i, prev) => { const m = MSC[i]; return [
  { t0: gapCut(prev, m.sid, .5), kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: m.set === "ride" ? "ride" : m.set, label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: m.set, label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 59 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5-6 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_directly", "hk_reflected_light"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_moon", "hk_sunlight"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, 6, Well done!)",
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
// Mark Sentence cards included) and the away shots (the ride, the spot-the-mistake prompt and fix, the answer card) (SHELF_AWAY below); in
// the read-along (scene kwrecap) the shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 14B spelling list (TheOneApp spell-words.js 14B: source of light, directly, reflected light, Moon, sunlight,
// reflect), spelt the same; = script.py KEYWORDS (the read-along), in the order they are first said and pop.
[["SOURCE OF LIGHT", "kwsrc", { at: [1300, 330], size: 80 }], ["DIRECTLY", "kwdir", { at: [960, 250], size: 100 }], ["REFLECTED LIGHT", "kwrl", { at: [1000, 230], size: 84 }], ["MOON", "kwmoon", { at: [600, 580], size: 120 }], ["SUNLIGHT", "kwsun", { at: [960, 260], size: 100 }], ["REFLECT", "kwref", { at: [1080, 240], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_source_of_light", "hk_directly", "hk_reflected_light", "hk_moon", "hk_sunlight", "hk_reflect");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 88, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, "r109"), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// EP12/EP13 left each pop still flying for under a second after a cut: here every key-word pop lands on the shelf BEFORE the next cut (its
// hold is shortened if it must be; window.KWLAND lists the hold of each, for the checks)
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
