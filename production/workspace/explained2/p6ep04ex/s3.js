// s3.js: P6 EP4 Explained: SIDE BY SIDE (two beakers of the same water plant, a lamp near one and far from the other, joined by plain lines to
// their labels; the near beaker big: bubbles streaming (BLOOP-BLOOP!), its counter running fast (OXYGEN pops); the far beaker: a few bubbles,
// the longer distance red-traced; the same plant with more carbon dioxide in the water: more bubbles (MORE CARBON DIOXIDE); Momo counting),
// SPOT THE MISTAKE (Basil's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "The bubbles from the water plant are
// carbon dioxide."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "carbon dioxide." struck through in red,
// "The bubbles from the water plant are oxygen." in green under it, the doodle's tag turning to OXYGEN; Basil shy through the fix (his mouth
// still moves on his own line: no keepPose on a speaker); Momo reads the cream MARK SENTENCE strip (1.12); YOU +1, the buddies nothing on a
// buddy's mistake), THE ANSWER (card 3 lights: THE ANSWER; the tested leaf: the uncovered ends blue-black, red-traced; the middle band brown,
// red-traced: BROWN; the trio round the tested leaf on the lab tray: PROOF!; the score (YOU +1, Basil +1); Pip: no light, no starch), THE
// PAYOFF (the same windowsill: Pip unclips the black paper (CLIP!) and the pot is turned so the leaf faces the sun: "So THAT's how! Leaves need
// light to make food. Off comes the sunhat!"), the MARK SENTENCE cards (2), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* fix pass (12 Dec, teacher: "no buddy ever frozen"): a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance (the lean
   eases one way and back) and a small nod-hop every 2-3 s at a time of its own. Spread into a stageCast's options: { ...idleBud604(t, 3, -2) } */
const idleBud604 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// a bubble count that runs with the time (rate a second, from t0)
const bubN = (t, t0, rate) => Math.max(0, Math.floor((t - t0) * rate));
// a lamp drawn facing right (o: lamp604's options) or mirrored to face left
const lampAt = (t, x, y, o = {}, mir = false) => `<g transform="translate(${x} ${y})${mir ? " scale(-1 1)" : ""}">${lamp604(t, o)}</g>`;
// 34: the side by side on a cream ground: two beakers of the same water plant, a lamp near the left one, a lamp far from the right one: labels
function shotSide(t) { return softGround("#FFF6E4", "#FFFFFF", 341) + `<path d="M0 930 H1920" stroke="#D9C9A8" stroke-width="6"/>`
    + lampAt(t, 150, 930, { ang: 30, reach: 260, h: 300 }) + TF(560, 930, .95, beakerPlant604(t, { rate: 5 }))
    + lampAt(t, 980, 930, { ang: 18, reach: 380, h: 300 }) + TF(1600, 930, .95, beakerPlant604(t, { rate: 1.5 }))
    + leadA(t, MK("snear") - .1, 560, 230, 560, 470) + chipA(t, MK("snear") - .1, 560, 200, "LAMP NEAR", 48, P.sun) + leadA(t, MK("sfar") - .1, 1600, 230, 1600, 470) + chipA(t, MK("sfar") - .1, 1600, 200, "LAMP FAR", 48, "#fff", "#2B2147")
    + chipA(t, MK("sside") - .1, 1060, 1010, "SIDE BY SIDE: THE SAME WATER PLANT", 40, "#fff", "#2E7A28"); }
// 35: the near beaker big on a pale blue ground, the lamp close at its left: bubbles streaming (BLOOP-BLOOP!), the counter running fast (OXYGEN pops)
function shotNear(t) { const t0 = gapCut("s101", "s102");
  return softGround("#E4F3FF", "#FFFFFF", 351) + lampAt(t, 260, 1010, { ang: 28, reach: 300, h: 420 }) + TF(960, 1010, 1.45, beakerPlant604(t, { rate: 7 }))
    + sfxWord(t, LA("s102") + .3, 1240, 420, "BLOOP-BLOOP!", { size: 64, d: 1.6, rot: 7 }) + TF(1640, 640, 1, counter604(18 + bubN(t, t0, 4.2)))
    + chipA(t, MK("snear2") - .1, 420, 190, "LAMP NEAR", 48, P.sun) + chipA(t, MK("slots") - .1, 1640, 470, "LOTS OF BUBBLES", 40, "#fff", "#1F6FB0"); }
// 36: the far beaker on a dusk-blue ground, the lamp far at the left; a few bubbles, the longer distance red-traced: LAMP FAR
function shotFar(t) { const t0 = gapCut("s102", "s103"), r = clamp((t - MK("sfar2") + .05) / .7);
  return softGround("#2A3A6A", "#3E5A8A", 361) + lampAt(t, 160, 1010, { ang: 12, reach: 760, h: 380 }) + TF(1360, 1010, 1.3, beakerPlant604(t, { rate: 1.2 }))
    + LAB(redTrace("M330 620 H1150", r, 9)) + TF(1720, 640, 1, counter604(4 + bubN(t, t0, .9)))
    + chipA(t, MK("sfar2") - .1, 740, 540, "LAMP FAR", 48, "#fff", "#2B2147") + chipA(t, MK("sfewer") - .1, 1720, 470, "FEWER BUBBLES", 40, "#fff", "#1F6FB0")
    + chipA(t, MK("sslower") - .1, 600, 180, "LESS LIGHT: SLOWER", 44, P.sun); }
// 37: the same plant on a pale green ground with more carbon dioxide in the water: more bubbles (MORE CARBON DIOXIDE); the counter jumps
function shotCO2(t) { const t0 = gapCut("s103", "s104"), co = clamp((t - MK("smore") + .2) / .6);
  return softGround("#E8F6E0", "#FFFFFF", 371) + lampAt(t, 380, 1010, { ang: 28, reach: 300, h: 420 }) + TF(1040, 1010, 1.45, beakerPlant604(t, { rate: 4 + 6 * co, co }))
    + TF(1640, 640, 1, counter604(20 + bubN(t, t0, 3 + 5 * co))) + chipA(t, MK("smore") - .1, 520, 180, "MORE CARBON DIOXIDE", 46, "#fff", "#5A4A8A")
    + chipA(t, MK("smoreb") - .1, 1640, 470, "MORE BUBBLES", 40, "#fff", "#1F6FB0"); }
// 38 CU: Momo (counting, delighted), the near beaker and its counter in a round panel beside her (a deep teal ground)
function shotMomoCount(t) { const t0 = gapCut("s104", "s105");
  return softGround("#0F4A5A", "#1E6A7A", 381) + roundPanel(1350, 640, 290, `<rect x="1060" y="350" width="580" height="580" fill="#E4F3FF"/>` + TF(1260, 900, .95, beakerPlant604(t, { rate: 6 })) + TF(1500, 480, .7, counter604(30 + bubN(t, t0, 4))), "#E4F3FF", "mc604b")
    + stageCast("momo", 580, 1430, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1040, 170, t, { maxW: 520 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-beakers", "lamps"], scene: "side", label: "INSERT: side by side: two beakers of the same water plant, a lamp near one and far from the other, joined by plain lines to their labels: LAMP NEAR, LAMP FAR", away: 1, render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["near-beaker"], scene: "side", label: "INSERT: the near beaker big: bubbles streaming (BLOOP-BLOOP!), the counter running fast (OXYGEN pops): LAMP NEAR, LOTS OF BUBBLES", render: (t) => shotNear(t) + HUD(t) },
  { t0: kwCut("s102", "s103", "kwox"), kind: "INS", subj: ["far-beaker"], scene: "side", label: "INSERT: the far beaker: a few bubbles, the longer distance red-traced: LAMP FAR, FEWER BUBBLES, LESS LIGHT: SLOWER", render: (t) => shotFar(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["co2-beaker"], scene: "side", label: "INSERT: the same plant with more carbon dioxide in the water: more bubbles: MORE CARBON DIOXIDE, MORE BUBBLES", render: (t) => shotCO2(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo", "counter"], scene: "side", label: "CLOSE-UP: Momo: Ooh! Count the bubbles, and you can see the speed! (counting, delighted; the near beaker and its counter in a round panel)", render: (t) => shotMomoCount(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the classroom soft behind the easel shots
const spotBG = (t, wx = 900) => cls([wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB604(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Iodine solution turns blue-black", "where there is starch."], ["2", "The bubbles from the water plant", "are carbon dioxide."], ["3", "Plants store starch in their leaves,", "stems and roots."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM604}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#2F6FD6", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#2F6FD6"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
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
const fixedCard = () => { const f = FAM604, z = 38, row = (x, y, s, c = INK604, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "The bubbles from the water plant are ", w0 = "carbon dioxide.", xa = -530 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-530, -140, p0) + row(xa, -140, w0, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-530, -10, "The bubbles from the water plant", "#1F8A4C", 46) + row(-530, 64, "are oxygen.", "#1F8A4C", 48) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES in the classroom; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelB604(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the bubbles from the water plant are carbon dioxide; the doodle: a water plant giving off bubbles, CARBON DIOXIDE), then line 3 lit (plants store starch in their leaves, stems and roots); Basil small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelB604(t, { lit: noteLit(t) })) /* fix pass: slow push-in on the easel; Basil fully in frame, idling */ + stageCast("basil", 1735, 1058, 290, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 8, -3) }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'carbon dioxide.' struck through in red; 'The bubbles from the water plant are oxygen.' in green under it; the doodle's tag turns to OXYGEN; Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB604(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1735, 1058, 290, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud604(t, 9, -3) }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#2A2A6A", "#3E3E8A", 431) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("basil", 620, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (confident), Pip arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelB604(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["light", "water", "carbon", "dioxide", "sugar", "oxygen"], 960, 7)
      + stageCast("momo", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("pip", 1420, 900, 290, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 902, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelB604(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("pip", 1360, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: the tested leaf on a white tile (pale; iodine solution on it): the two uncovered ends blue-black, red-traced
function shotTestEnds(t) { const u = clamp((t - gapCut("a101", "a102") - .1) / .6), tr = clamp((t - MK("abb") + .1) / .8);
  return softGround("#EAF0FA", "#FFFFFF", 481) + TF(960, 560, 1.25, testLeaf604(t, { u, trace: "ends", tu: tr }))
    + chipA(t, MK("alight") - .1, 420, 170, "GOT LIGHT", 46, P.sun) + chipA(t, MK("astarch") - .1, 960, 170, "MADE STARCH", 46, "#fff", "#6A5A2A") + leadA(t, MK("abb") - .1, 1560, 600, 1330, 560) + chipA(t, MK("abb") - .1, 1720, 600, "BLUE-BLACK", 46, "#fff", BB604); }   /* fix pass: clear of the key-word shelf, led to a blue-black end */
// 49: the middle band close (a warm ground): it stays brown, red-traced: BROWN, NO LIGHT, NO STARCH
function shotTestMid(t) { const tr = clamp((t - MK("acov") + .1) / .8), u = eio(clamp((t - gapCut("a102", "a103")) / 5.5));   /* fix pass: a slow push-in */
  return softGround("#FFF0DC", "#FFFFFF", 491) + TF(960, 600 - 10 * u, 1.9 + .12 * u, testLeaf604(t, { u: 1, trace: "mid", tu: tr }))
    + chipA(t, MK("acov") - .1, 380, 170, "COVERED: NO LIGHT", 44, "#fff", "#2B2147") + chipA(t, MK("anostarch") - .1, 1500, 990, "NO STARCH", 46, "#fff", "#2B2147") + chipA(t, MK("abrown") - .1, 960, 990, "BROWN", 54, "#fff", BROWN604); }
// 50 WIDE: the trio round the tested leaf on the lab tray, on a classroom table (the stage): PROOF!
function shotProof(t) { return bg("daystage") + TF(960, 820, 1, table56(820)) + TF(960, 760, .62, tray604(1000, 120)) + TF(960, 640, .42, testLeaf604(t, { u: 1 }))
    + stageCast("pip", 330, 1050, 380, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("momo", 1500, 1050, 380, t, { flip: true, look: -3, poses: [[0, "cheer"]] }) + stageCast("basil", 1730, 1050, 390, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
    + chipA(t, MK("aproof") - .1, 960, 300, "PROOF!", 72, P.sun) + chipA(t, MK("aonly") - .1, 960, 420, "FOOD MADE ONLY WHERE THERE WAS LIGHT", 38, "#fff", "#2E7A28"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (only the uncovered parts) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 3 ? 1.6 : 1), shine: (n) => n === 3 ? ((t - MK("a3") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["leaf-ends"], scene: "answer", label: "INSERT: the tested leaf: the two uncovered ends blue-black, red-traced: GOT LIGHT, MADE STARCH, BLUE-BLACK", render: (t) => shotTestEnds(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["leaf-middle"], scene: "answer", label: "INSERT: the middle band close: it stays brown, red-traced: COVERED: NO LIGHT, NO STARCH, BROWN", render: (t) => shotTestMid(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["pip", "momo", "basil", "tested-leaf"], scene: "answer", label: "WIDE: the trio round the tested leaf on the lab tray: PROOF!, FOOD MADE ONLY WHERE THERE WAS LIGHT", render: (t) => shotProof(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, look: -3, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["pip", "tested-leaf"], scene: "answer", label: "CLOSE-UP: Pip: Um... no light, no starch. Got it. (oops before his line, then a small smile; the tested leaf in a round panel beside him)",
    render: (t) => softGround("#3A2A6A", "#5A4A8A", 521) + roundPanel(1330, 660, 270, `<rect x="1060" y="390" width="540" height="540" fill="#EAF0FA"/>` + TF(1330, 660, .52, testLeaf604(t, { u: 1 })), "#EAF0FA", "pt604")
      + stageCast("pip", 640, 1430, 1130, t, { look: 2, poses: [[0, "oops"], [LA("a106") - .15, "sit"], [LB("a106") + .15, "sit"]] }) + say("a106", 1060, 170, t, { maxW: 560 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same windowsill, the same plant, done right (a cut: no walk or run poses): the paper strip comes off the leaf (CLIP!) and the pot is
   turned so the leaf faces the sun, the leaf glowing; Momo and Basil watching. Then the MEDIUM: Pip close at the sunlit plant: "So THAT's how!
   Leaves need light to make food. Off comes the sunhat!". Pip holds nothing (noitems.js): his talking painting while he speaks. */
const payPlant = (t) => { const a = MK("yta"), band = 1 - clamp((t - a - .3) / .35), u = clamp((t - a - .9) / .6), sx = Math.cos(Math.PI * eio(u));
  return `<g transform="scale(${n2(Math.abs(sx) < .04 ? .04 * Math.sign(sx || 1) : sx)} 1)">${plant604(t, { band, sun: clamp((t - a - 1.2) / .8) })}</g>`; };
const payProps = (c, z, sp, t) => stageFG(stageCam(c, z, sp), TF(POT604[0], POT604[1], 1, payPlant(t)));
function shotPayWide(t) { const a = MK("yta"), P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w), [px, py] = paperScr(WIDEC, WIDEZ, WIDES);
  return cls(WIDEC, WIDEZ, WIDES) + winSun(WIDEC, WIDEZ, WIDES, t) + payProps(WIDEC, WIDEZ, WIDES, t) + stageCast("pip", ...P0(PIPS604), PIPH, t, { poses: [[0, "pointing"]], look: 3 })
    + stageCast("basil", ...P0(BASW), 380, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", ...P0(MOMW), 370, t, { poses: [[0, "cheer"]], look: 3 })
    + sfxWord(t, a + .35, px - 40, py - 150, "CLIP!", { size: 60, d: 1.1, rot: -8 }) + LOGO(t); }
function shotPayoff(t) { const c = [1400, 620], z = 1.9, sp = [900, 600], [x, y] = W2S(c, z, sp, ...PIPS604);
  return cls(c, z, sp, { blur: 2 }) + payProps(c, z, sp, t) + stageCast("pip", x, y, PIPH * z, t, { look: 3, noreact: true, achieved: true, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]] })
    + chipA(t, MK("ylight") - .1, 1560, 900, "LEAVES NEED LIGHT", 44, P.sun) + say("y101", 1300, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "plant"], scene: "payoff", label: "WIDE (the payoff): the classroom windowsill: the paper strip comes off the leaf (CLIP!) and the pot is turned so the leaf faces the sun; Momo and Basil watching", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "plant"], scene: "payoff", label: "MEDIUM (the payoff): Pip at the sunlit plant on the sill: So THAT's how! Leaves need light to make food. Off comes the sunhat!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in
   the beat just before; the script and the README: Pip reads the cards): card 1 Pip (his cold-open idea, shade makes more food, is the one
   "in light, a leaf makes sugar" puts right); card 2 Pip (the drop on the slice of sweet potato, the sweet potato he asked about). Both are
   read in two breaths (two voice lines, the second "<id>b"): the card is held whole and its words light across both lines. */
const MSC = [
  { sid: "m1s", id: "m101", id2: "m101b", who: "pip", disc: P.pip, keyAt: [2, 3, 4, 9, 10, 11], bgc: "#3A2A6A", size: 54, others: ["momo", "basil"], set: "sill" },
  { sid: "m2s", id: "m102", id2: "m102b", cf: .85, who: "pip", disc: P.pip, keyAt: [7, 8, 9, 14], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "stall" }];
const MSFOOT = "Primary 6 Science · Energy · Photosynthesis: the starch test";
// a card read in two breaths: its words (both voice lines) under one key, only while the card is drawn (never left in TL.lines)
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "sill" ? cls(WIDEC, WIDEZ, WIDES) + winSun(WIDEC, WIDEZ, WIDES, t) + cProps(WIDEC, WIDEZ, WIDES, t, { band: 1, sun: .6 }) : stall604(t);
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP4 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if one is added to the shared kit, replaces this local chip)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP4", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)], jump: [[SCN.home.t0 + .4, 14]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud604(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_iodine_solution", "hk_blue_black"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#3A5A1E"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#B6E36A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud604(t, 6, 0) }) + stageCast("basil", 1595, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_sugar", "hk_oxygen"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud604(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud604(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP4 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP4 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (the spelling comb P6 no. 4: sugar,
   starch, iodine solution, blue-black, oxygen), spelt the same. Each pops in the order FIRST SAID: STARCH (l102, the dark cupboard), IODINE
   SOLUTION and BLUE-BLACK (l104, the dropper over the leaf), SUGAR (z102, the sunlit leaf), OXYGEN (s102, the near beaker); the read-along
   (script.py KEYWORDS) is in the same order (a note in STATE.md: the script lists sugar first, but sugar is first said after the pick);
   KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf
   corner, with the chime. */
[["STARCH", "kwstarch", { at: [1420, 920], size: 90 }], ["IODINE SOLUTION", "kwiodine", { at: [1440, 920], size: 72 }], ["BLUE-BLACK", "kwblue", { at: [1480, 920], size: 86 }],
 ["SUGAR", "kwsugar", { at: [640, 920], size: 96 }], ["OXYGEN", "kwox", { at: [1560, 820], size: 96 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_starch", "hk_iodine_solution", "hk_blue_black", "hk_sugar", "hk_oxygen");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...msCard(1, MK("card2") + .05), ...SH_RIDE(), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
