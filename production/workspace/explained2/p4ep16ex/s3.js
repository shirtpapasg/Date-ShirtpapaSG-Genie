// s3.js: P4 EP16 Explained: SIDE BY SIDE (TORCH FAR: SMALL SHADOW vs TORCH NEAR: BIG SHADOW, each in the side view with the two distance
// bars, the shadows traced; INCREASES pops; Pip: far away, it decreases; SCREEN NEAR vs SCREEN FAR; Momo: further away, bigger; Basil: if I
// move my paws?; the paws slide from near the screen to near the torch, the shadow grows: CLOSER TO THE TORCH · FURTHER FROM THE SCREEN),
// MARK SENTENCE CARD 3, SPOT THE MISTAKE (Pip's MY NOTES easel, one mistake: "To make the shadow bigger, move the screen closer to the
// object."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); "closer to the object." struck through in red, "further away
// from the object." written under it in green (Momo says why), the little screen slides away from the ball; Pip shy through the whole fix,
// Momo and Basil arms crossed; the cream MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake), THE
// ANSWER (card 3; the giant shadow with the torch close, the short bar traced; YOU +1, Pip +1; Momo: paws near the wall make it smaller;
// Basil's GIANT dragon, ROAR!; MARK SENTENCE CARD 4), THE CLOSE (tell someone at home, the key-word read-along of five, "Now you know!").
// Then THE KEY-WORD SHELF, the shot list (stageShots) and window.THUMB.
// EVERY SHADOW here is drawn to the ray geometry (ep16art.js rig16): its height = the paws' height x (bulb to screen) / (bulb to paws).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// a side view in a panel (a rig16 drawn at k in the box (x, y, w, h)); the rig's own frame units are 1920 x 1080
function rigPanel(t, box, k, R, o = {}) { const [x, y, w, h] = box, id = "rp" + box.join("_");
  return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})">${TF(x - (o.lx || 0) * k, y - (o.ly || 0) * k, k, rig16(t, { ...R, k, bx0: -400, bw: 2800, ...o.rig }))}</g>`
    + `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="26" fill="none" stroke="#fff" stroke-width="7"/>`; }
// the torch far / near (the screen and the paws stay put): x 1.73 and x 2.6
const TFAR = { bx: 240, by: 480, ox: 900, oh: 200, sx: 1380, fl: 800, scrH: 620 }, TNEAR = { ...TFAR, bx: 600 };
// the screen near / far (the torch and the paws stay put): x 1.6 and x 2.36
const SNEAR = { bx: 300, by: 480, ox: 800, oh: 200, sx: 1100, fl: 800, scrH: 620 }, SFAR = { ...SNEAR, sx: 1480 };
// 33: TORCH FAR: SMALL SHADOW | TORCH NEAR: BIG SHADOW, side by side (never overlapped); the distance bars; each shadow traced
function shotTorchPair(t) { const a = MK("sfar") - .2, b = MK("snear") - .2, BX = [[80, 430, 800, 410], [1040, 430, 800, 410]], k = .47, ly = 100;
  return `<rect width="1920" height="1080" fill="#3B2A6E"/>` + rigPanel(t, BX[0], k, TFAR, { lx: -60, ly, rig: { bgc: "#232A5C", trace: clamp((t - a - .3) / .7), bars: { u1: 1, u2: 1 }, barY: 900 } })
    + rigPanel(t, BX[1], k, TNEAR, { lx: -60, ly, rig: { bgc: "#232A5C", trace: clamp((t - b - .3) / .7), bars: { u1: 1, u2: 1, hi1: pulse(t, b + .6, .2, 2.5) }, barY: 900 } })
    + chip(t, a - .4, 480, 370, "TORCH FAR", 54, "#fff", "#1F2A5E") + chip(t, b - .4, 1380, 370, "TORCH NEAR", 54, "#fff", "#9E1328")
    + chip(t, a, 480, 920, "SMALL SHADOW", 52, "#fff") + chip(t, b, 1440, 920, "BIG SHADOW", 56, P.sun); }
// 34: TORCH NEAR alone, close: the big shadow traced; the short bar 1 glows; SHADOW SIZE INCREASES (INCREASES pops)
function shotNear(t) { const a = MK("scloser") - .2, b = MK("kwinc") - .2;
  return rig16(t, { ...TNEAR, bgc: "#4A1F4F", trace: clamp((t - b) / .8), bars: { u1: 1, u2: 1, hi1: pulse(t, a, .2, 2.5) } })
    + chip(t, a, 760, 990, "the source of light closer", 48, "#fff", "#9E1328") + chip(t, b + .4, 1380, 1010, "SHADOW SIZE INCREASES", 46, P.sun); }
// 35: a close-up of Pip, the torch on its stand beside him (far back: a small shadow behind him, blurred)
function shotPipFar(t) { return `<g filter="url(#stB4)">${rig16(t, { ...TFAR, bgc: "#232A5C" })}</g><rect width="1920" height="1080" fill="#0B0D26" opacity=".25"/>`
  + stageCast("pip", 1250, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LB("s103") - .6, "pointing"], [LB("s103") + .3, "sit"]] }) + say("s103", 640, 200, t, { maxW: 620 })
  + chip(t, LB("s103") - .9, 520, 960, "torch far: the shadow DECREASES", 46, "#fff", "#1F2A5E"); }
// 36: SCREEN NEAR vs SCREEN FAR (the torch kept still): the shadows traced, the screen-side bar glowing
function shotScreenPair(t) { const a = MK("still") - .3, b = MK("sscr") - .2, BX = [[80, 430, 800, 410], [1040, 430, 800, 410]], k = .47, ly = 100;
  return `<rect width="1920" height="1080" fill="#1F4E5E"/>` + rigPanel(t, BX[0], k, SNEAR, { lx: -40, ly, rig: { bgc: "#1B3A4A", trace: clamp((t - b - .4) / .7), bars: { u1: 1, u2: 1, hi2: pulse(t, b + .3, .2, 2.5) }, barY: 900 } })
    + rigPanel(t, BX[1], k, SFAR, { lx: -40, ly, rig: { bgc: "#1B3A4A", trace: clamp((t - b - .8) / .7), bars: { u1: 1, u2: 1, hi2: pulse(t, b + .7, .2, 2.5) }, barY: 900 } })
    + chip(t, a - .5, 480, 370, "SCREEN NEAR", 54, "#fff", "#1F2A5E") + chip(t, a - .2, 1380, 370, "SCREEN FAR", 54, "#fff", "#9E1328")
    + chip(t, b + .4, 480, 920, "smaller shadow", 50, "#fff") + chip(t, b + .8, 1440, 920, "bigger shadow", 54, P.sun); }
// 37: Momo (delighted) points at the far screen's big shadow (the far panel blurred behind her)
function shotMomoFar(t) { return `<g filter="url(#stB4)">${rig16(t, { ...SFAR, bgc: "#1B3A4A" })}</g>`
  + stageCast("momo", 620, 1420, 1180, t, { look: 2, achieved: true, poses: [[0, "pointing"], [LB("s105") + .1, "cheer"], [LB("s105") + 1.1, "pointing"]] }) + say("s105", 1240, 220, t, { maxW: 600 }); }
// 38: Basil (thinking), paws up: "And if I move my paws instead?" (the lit wall behind, blurred, his small dragon on it)
function shotBasilQ(t) { return `<g filter="url(#stB4)">${litWall(t, { cx: 700, cy: 430, r: 470, floor: 980, lampX: 1300, shadow: dragonOn(t, 700, 400, .24, DR_TINY) })}</g>`
  + stageCast("basil", 1300, 1330, 1130, t, { flip: true, look: -2, poses: [[0, "thinking"], [LB("s106") + .1, "pointing"]] }) + say("s106", 640, 220, t, { maxW: 600 }); }
// 39: the paws slide from near the screen to near the torch (the torch and the screen still): bar 1 shrinks, bar 2 grows, the shadow grows
const PSLIDE = { bx: 330, by: 480, oh: 180, sx: 1380, fl: 800, scrH: 640 };
function shotPawSlide(t) { const a = LA("s107") - .1, u = eio(clamp((t - a) / 1.8)), ox = lerp(1180, 760, u), b = MK("pfur") - .2;
  return rig16(t, { ...PSLIDE, ox, bgc: "#2E2A66", trace: t > a + 1.9 ? 1 : 0, bars: { u1: 1, u2: 1, hi1: pulse(t, MK("pcloser") - .1, .2, 1.6), hi2: pulse(t, b, .2, 1.8) } })
    + chip(t, MK("pcloser") - .2, 560, 990, "CLOSER TO THE TORCH", 46, "#fff", "#9E1328") + chip(t, b, 1240, 990, "FURTHER FROM THE SCREEN", 46, "#fff", "#1F2A5E")
    + chip(t, MK("pbig") - .2, 760, 150, "a bigger shadow", 54, P.sun); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["torch-pair"], scene: "side", label: "INSERT: side by side: TORCH FAR: SMALL SHADOW vs TORCH NEAR: BIG SHADOW (the shadows traced, the bars drawn)", render: (t) => shotTorchPair(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["torch-near"], scene: "side", label: "INSERT: TORCH NEAR alone: the big shadow traced; SHADOW SIZE INCREASES (INCREASES pops)", render: (t) => shotNear(t) + HUD(t) },
  { t0: gapCut("s102", "s103", .9), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: with the torch far away, it decreases", render: (t) => shotPipFar(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["screen-pair"], scene: "side", label: "INSERT: side by side: SCREEN NEAR vs SCREEN FAR (the torch kept still; the shadows traced)", render: (t) => shotScreenPair(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo points at the far screen, delighted", render: (t) => shotMomoFar(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil (thinking): and if I move my paws instead?", render: (t) => shotBasilQ(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["paw-slide"], scene: "side", label: "INSERT: the paws slide towards the torch: CLOSER TO THE TORCH · FURTHER FROM THE SCREEN, the shadow grows", render: (t) => shotPawSlide(t) + HUD(t) },
  ...msCard(2, "s107"),
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
// the line Pip reads glows: line 1 through n101, line 2 through n102
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
// 44: SPOT THE MISTAKE? CROSS YOUR ARMS! (the easel small behind; the YOU arms crossed)
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easel16(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
// 45: the arms-crossed ring, big, the two lines of the notes big beside it through the whole countdown; Pip small, worried
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#5B34C9", { a: "start", ls: 4 })
    + [["1", "The size of a shadow depends", "on two distances."], ["2", "To make the shadow bigger, move", "the screen closer to the object."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="48" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 74}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="48" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 300, 1080, 320, t, { look: 2, poses: [[0, "surprised"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the easel set: the void deck wall at night behind (blurred), the easel standing on the floor
const spotBG = (t, wx = 900) => `<g filter="url(#stB4)">${litWall(t, { cx: wx, cy: 430, r: 560, floor: 930, lampX: 200 })}</g>` + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".1"/>`;
// the cream MARK SENTENCE strip (P3 lcStrip: bookCaption, the words lighting as Basil reads them) with its yellow tab
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 40, keys, x }) + OP(a, TF(x - tw(L.text, 40, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up): "To make the shadow bigger, / move the screen / [closer to the object., struck] / further away from the object. ✔"
const fixedCard = () => { const f = "Atkinson Hyperlegible", w2 = tw("closer to the object.", 46, 700, f);
  return `<g filter="url(#drop)"><rect x="-500" y="-280" width="1000" height="470" rx="24" fill="#FFFDF6"/></g>`
    + `<text x="-450" y="-190" font-family="${f}" font-weight="700" font-size="46" fill="${P.ink}">To make the shadow bigger,</text>`
    + `<text x="-450" y="-110" font-family="${f}" font-weight="700" font-size="46" fill="${P.ink}">move the screen</text>`
    + `<text x="-450" y="-30" font-family="${f}" font-weight="700" font-size="46" fill="#8E86A8">closer to the object.</text><path d="M-456 -46 H${n2(-444 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + `<text x="-450" y="60" font-family="${f}" font-weight="700" font-size="46" fill="#1F8A4C">further away from the object.</text>` + T(400, 140, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  /* 42 INSERT (the beat opens on Pip with his easel): MY NOTES; line 1 lights as he reads */
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easel16(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1360, 960, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  /* 43 INSERT: the easel close: line 2 lit (move the screen closer to the object); Pip small at the side */
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1330, .92, easel16(t, { lit: noteLit(t) })) + stageCast("pip", 1760, 1092, 320, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 1500, 560, t, { maxW: 600, size: 40 }) + HUD(t) },
  /* 44 INSERT: the prompt card SPOT THE MISTAKE? CROSS YOUR ARMS! (the shelf slides aside) */
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  /* 45 CARD: the arms-crossed ring (5 s), the two lines big beside it, Pip small and worried */
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  /* 46 INSERT: the strike and the rewrite: "closer to the object." struck through in red, "further away from the object." in green (Momo says why) */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'closer to the object' struck through in red; 'further away from the object' in green; Momo says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1120, 1250, .92, easel16(t, { lit: [0, 0], ...fixState(t) })) + stageCast("momo", 200, 1080, 320, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 270, 430, t, { maxW: 400, size: 40 }) + HUD(t) },
  /* 47 CLOSE-UP: Pip shy (oops), the corrected line beside him */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the green line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(580, 640, .95, fixedCard())) + stageCast("pip", 1360, 1380, 1120, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 160, t, { maxW: 640 }) + HUD(t) },
  /* 48 MEDIUM: the easel, the cream MARK SENTENCE strip under it; Basil reads it (confident), Momo arms crossed, Pip still shy */
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Momo arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easel16(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["further", "away", "increases"], 960)
      + stageCast("basil", 250, 900, 380, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 340, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("momo", 1730, 900, 350, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 620, 190, t, { maxW: 600, size: 38 }) + HUD(t) },
  /* 49 WIDE: the score: YOU +1 (an arms-crossed coin); Pip still shy, the other two arms crossed */
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy",
    render: (t) => bg("stage") + TF(330, 1000, .37, easel16(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("basil", 1160, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: the giant shadow: the torch close to the paws, the short bar (object to source of light) traced; "the closer, the bigger"
const ANEAR = { bx: 640, by: 480, ox: 920, oh: 200, sx: 1380, fl: 800, scrH: 620 };
function shotAnswerRig(t) { const a = MK("acl") - .2, b = MK("abig") - .2;
  return rig16(t, { ...ANEAR, bgc: "#2A2266", trace: clamp((t - b) / .8), bars: { u1: 1, u2: clamp((t - a - 1) / .5), hi1: pulse(t, a, .2, 3.0) } })
    + chip(t, a, 760, 150, "source of light CLOSER", 52, "#fff", "#9E1328") + chip(t, b, 1380, 1010, "BIGGER shadow", 54, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (torch closer to the paws) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("three") + .1] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-rig"], scene: "answer", label: "INSERT: the giant shadow with the torch close; the short torch-to-paws bar traced", render: (t) => shotAnswerRig(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: paws near the wall make it smaller, not bigger! (oops, then a grin)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(420, 330, .7, x2fixCard(t, 2)) + stageCast("momo", 1300, 1420, 1180, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a104") + .1, "pointing"]] }) + say("a104", 640, 220, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil", "dragon"], scene: "answer", label: "CLOSE-UP: Basil makes his GIANT shadow dragon (ROAR!)",
    render: (t) => litWall(t, { cx: 700, cy: 430, r: 520, floor: 1000, lampX: 1250, shadow: dragonOn(t, 660, 450, .19, DR_GIANT, pulse(t, MK("roar") + .05, .05, 1.0)) })
      + stageCast("basil", 1320, 1330, 1120, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("a105") + .1, "arms_crossed"]] }) + say("a105", 980, 130, t, { maxW: 520 })
      + sfxWord(t, MK("roar") + .05, 560, 900, "ROAR!", { size: 104, d: 1.0, rot: -6 }) + HUD(t) },
  ...msCard(3, "a105"),
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3, 30 Nov: SPREAD through the episode) ----------------------------------------------------------------
   One sentence a card in big type, "n of 4" top right, a cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they
   are read, a dotted rule and the footer, "Write it this way in your exam." under it. Each placement (the script v3: cards 1 and 2 at the end
   of the ZOOM IN!, card 3 after the side by side, card 4 after the answer) is two shots per card: the card flies in over the scene's set (not
   yet lit) while Basil pops big into his teal disc at the left and says "Say it with me!" (a bubble; one per card, the brief), then the card
   alone on its own colour, read by Basil (lib.js markCard: the words light up as they are said), held about 2.5 s. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: "#2DB3A0", keyAt: [1, 8, 14, 15, 16], bgc: "#2A2266", size: 60, set: "zoom" },
  { sid: "m2s", id: "m102", who: "basil", disc: "#2DB3A0", keyAt: [5, 11], bgc: "#2F86A8", size: 72, others: ["momo", "pip"], set: "zoom" },
  { sid: "m3s", id: "m103", who: "basil", disc: "#2DB3A0", keyAt: [5, 6, 15], bgc: "#4A1F4F", size: 60, set: "side" },
  { sid: "m4s", id: "m104", who: "basil", disc: "#2DB3A0", keyAt: [7, 16], bgc: "#3C9A5F", size: 60, others: ["momo", "pip"], set: "answer" }];
const MSFOOT = "Primary 4 Science · Energy · Light: the size of a shadow";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
const msSet = (t, m) => m.set === "zoom" ? `<g filter="url(#stB6)">${rig16(t, { ...ZR, bgc: "#252C63" })}</g>` : m.set === "side" ? `<g filter="url(#stB6)">${litWall(t, { cx: 820, cy: 430, r: 520, floor: 940, lampX: 1300, shadow: dragonOn(t, 820, 430, .2, DR_GIANT) })}</g>` : `<g filter="url(#stB6)">${bg("daystage")}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// the card flies in over the set (not yet lit); Basil pops big into the teal disc at the left: "Say it with me!"
function msIntro(t, i) { const m = MSC[i], S = TL.lines[m.sid], t0 = gapCut(MSC_PREV[i], m.sid, .5), R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_PREV = ["z106", "m101", "s107", "a105"];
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
    render: (t) => wallWide(t, { shadow: dragonOn(t, 820, 430, .16, DR_GIANT), bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); three shots (1-2, the trio closer for 3-4, then 5 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_screen", "hk_distance"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#2DB3A0"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + logo(t) },
  { t0: gapCut("uk_light_rays", "hk_increases"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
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
// The words: EXACTLY the 16B spelling list (TheOneApp spell-words.js 16B = five of no. 16's pairs: size, screen, distance, light rays,
// increases), spelt the same; = script.py KEYWORDS (the read-along), in the order first said: SIZE in the welcome (h004), SCREEN (z102),
// DISTANCE (z105), LIGHT RAYS (z108), INCREASES (s102).
[["SIZE", "kwsize", { at: [960, 170], size: 110 }], ["SCREEN", "kwscr", { at: [800, 170], size: 100 }], ["DISTANCE", "kwdist", { at: [960, 180], size: 100 }],
 ["LIGHT RAYS", "kwrays", { at: [1000, 170], size: 96 }], ["INCREASES", "kwinc", { at: [760, 170], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_size", "hk_screen", "hk_distance", "hk_light_rays", "hk_increases");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 2.0 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, "z106"), ...msCard(1, "m101"), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut (EP12/EP13 left them flying for a moment after a cut): its hold is shortened if
// it must be; window.KWLAND lists the hold of each, for the checks
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
