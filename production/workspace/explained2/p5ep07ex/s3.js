// s3.js: P5 EP7 Explained: SIDE BY SIDE (seeds or spores: the MANGO TREE (flowers, seeds) vs a FERN on a rain tree trunk (no flowers); the
// fern close, red-traced: NO FLOWERS, NO SEEDS; Momo: then how?; the underside of a frond: rows of brown dots red-traced: SPORES; a puff of spores
// on the wind, MOSS on a damp wall; Basil: seeds or spores; MARK SENTENCE CARD 1 (Momo)), SPOT THE MISTAKE (Pip's MY NOTES easel, THREE
// statements, the mistake on line 1: "Seed dispersal happens before fertilisation."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring
// (5 s, music at 10 %); "before" struck through in red, "after fertilisation." written under it in green (Heart says why); Pip shy through the
// whole fix, Momo and Basil arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the buddies nothing on a buddy's mistake), THE
// ANSWER (card 1 POLLINATION AND FERTILISATION; the loop: POLLINATION ✓, FERTILISATION ✓, SEED DISPERSAL now, GERMINATION next; YOU +1, Pip +1;
// Momo; Basil; MARK SENTENCE CARD 2 (Basil)), THE PAYOFF (Basil plants a real mango seed in his pot, the old flower set aside on the plate
// (PAT-PAT!)), THE CLOSE, the KEY-WORD SHELF and the shot list.
// 1.23 is one long sentence: it is voiced as two lines (n106 + n106b, m102 + m102b) so every line stays under 8 s; the strip and the card show
// the one sentence, lit word by word across both lines (the merged timeline entries n106all / m102all, drawn only by this file).
const mergeLine57 = (a, b, id) => { const A = TL.lines[a], B = TL.lines[b]; TL.lines[id] = { ...A, text: A.text + " " + B.text, words: [...A.words, ...B.words], end: B.end, dur: +(B.end - A.t).toFixed(3) }; };
mergeLine57("n106", "n106b", "n106all"); mergeLine57("m102", "m102b", "m102all");
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// the two grounds (1920 x 1300 worlds): the mango tree in the school garden (flowers, young mangoes) | the rain tree trunk with its fern
const mangoSide = (t) => `<rect width="1920" height="1300" fill="url(#e57Sky)"/><rect y="980" width="1920" height="320" fill="url(#e57Lawn)"/>` + TF(960, 1200, 1.15, mangoTree57(t, { flowers: 1, fruit: 1, fk: .7, mk: 90 }));
const fernSide = (t) => rainTrunk57(380, 1160) + `<rect x="0" width="380" height="1300" fill="#BFE0C8"/><rect x="1540" width="380" height="1300" fill="#BFE0C8"/>` + TF(960, 760, 1.5, fern57(t));
// 31: side by side: MANGO TREE (FLOWERS, SEEDS) vs FERN on a rain tree trunk (NO FLOWERS)
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 300, 880, 600, mangoSide(t), "sbs57a") + panel(980, 300, 880, 600, fernSide(t), "sbs57b")
  + chip(t, SCN.side.t0 + .1, 560, 150, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("smango") - .1, 500, 990, "MANGO TREE: flowers, seeds", 40, P.sun, P.ink) + chip(t, MK("kwfern") + 2.4, 1420, 990, "FERN: NO flowers", 40, "#fff", "#2F7A3A"); }
// 32: the fern close (the trunk, a sunlit green ground): a red trace round its fronds; NO FLOWERS, NO SEEDS
function shotFernClose(t) { const a = LA("s102") + .2; return rainTrunk57(-200, 2400) + `<rect width="1920" height="1080" fill="#F6FFE0" opacity=".1"/>` + TF(860, 700, 2.0, fern57(t))
  + (t > a ? redTrace(`M${300} 640 C 300 120, 1420 120, 1420 640 C 1300 820, 420 820, 300 640Z`, clamp((t - a) / 1.0), 9, 1) : "")
  + chip(t, MK("snoflow") - .1, 330, 900, "NO FLOWERS", 54, "#fff", "#C2410C") + chip(t, MK("snoseed") - .1, 1440, 900, "NO SEEDS", 54, "#fff", "#C2410C"); }
// 33 CU: Momo curious, the rain tree trunk soft behind (no magnifier: no items)
function shotMomoHow(t) { return `<g filter="url(#stB6)">${rainTrunk57(-200, 1300)}<rect x="1100" width="820" height="1080" fill="#BFE0C8"/>${TF(700, 500, 1.4, fern57(t))}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".08"/>`
  + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("s103", 620, 300, t, { maxW: 620 }); }
// 34: the underside of a frond (a deep green ground): the frond across the frame, rows of brown dots along its side veins; one row red-traced; SPORES
const FU57 = { x: 120, y: 560, L: 1640, W: 560 };
function shotUnder(t) { const a = MK("sdots") - .1, F = FU57, i = 6, y = -F.L * i / 13, wv = F.W * .42 * Math.sin(Math.PI * i / 13);
  // the traced row: the dots of side vein i on the upper side (the frond lies along +x after the rotation: its -y becomes +x)
  const p0 = [F.x - y + wv * .8 * .25, F.y - wv * .25], p1 = [F.x - y + wv * .8 * .85, F.y - wv * .85], cx = (p0[0] + p1[0]) / 2, cy = (p0[1] + p1[1]) / 2;
  return softGround("#1E4A2E", "#3E7A4A", 131) + TF(F.x, F.y, 1, `<g transform="rotate(90)">${frond57(F.L, F.W, { sori: true, under: true })}</g>`)
    + (t > a ? TF(cx, cy, 1, redTrace(ell53(0, 0, 150, 70), clamp((t - a) / .7), 8, 1), -45) : "")
    + chip(t, MK("sunder") - .1, 420, 140, "UNDER the leaf", 50, "#fff", "#1E4A2E") + chip(t, a + .5, 420, 920, "brown dots", 46, P.sun); }
// 35: a puff of tiny spores drifts away on the wind from a frond at the left; moss on a damp wall at the right (MOSS)
function shotSpores(t) { const p0 = LA("s105") - .2, u = clamp((t - p0) / 3.5);
  return `<rect width="1920" height="1080" fill="url(#e57Wall)"/>` + [...Array(6)].map((_, i) => `<path d="M${200 + i * 300} 0 V1080" stroke="#8E8A80" stroke-width="5" opacity=".5"/>`).join("") + `<path d="M0 680 Q500 640 1000 700 T1920 690" stroke="#7E7A6E" stroke-width="40" fill="none" opacity=".25"/>`
    + `<rect y="960" width="1920" height="120" fill="#7A7468"/>` + TF(1000, 960, 1.0, moss57(t, 900)) + TF(1060, 960, 1.6, `<g transform="translate(-300 0)">${moss57(t + 1, 560)}</g>`)
    + TF(-40, 420, 1, `<g transform="rotate(70)">${frond57(760, 300, { sori: true, under: true })}</g>`)
    + TF(560, 470, 1.5, spores57(t, u, 70)) + [...Array(4)].map((_, i) => `<path d="M${n2(400 + i * 200 + (t * 160) % 300)} ${260 + i * 70} q60 -20 120 0" stroke="#fff" stroke-width="7" fill="none" opacity=".7"/>`).join("")
    + chip(t, MK("swind") - .1, 900, 160, "carried by the WIND", 46, "#fff", "#1F6FB0") + partTag(t, MK("smoss") - .1, 1340, 560, "MOSS", "spores too", "#2F7A3A", 1300, 880, { size: 54 }); }
// 36 CU: Basil nodding: seeds or spores (two chips)
function shotBasilSS(t) { return softGround("#FFF0C8", "#FFFFFF", 141) + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("sspores") - .2, "pointing"]] })
  + chip(t, MK("sseeds") - .1, 420, 600, "SEEDS", 60, P.sun) + chip(t, MK("sspores") - .1, 420, 760, "or SPORES", 60, "#fff", "#7A4A22") + say("s106", 620, 280, t, { maxW: 620 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["mango-vs-fern"], scene: "side", label: "INSERT: side by side: MANGO TREE (FLOWERS, SEEDS) vs FERN on a rain tree trunk (NO FLOWERS)", render: (t) => shotSide(t) + HUD(t) },
  { t0: kwCut("s101", "s102", "kwfern"), kind: "INS", subj: ["fern-close"], scene: "side", label: "INSERT: the fern close: a red trace round its fronds; NO FLOWERS, NO SEEDS (labels)", render: (t) => shotFernClose(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: then how does it make new ferns? (curious)", render: (t) => shotMomoHow(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["frond-under"], scene: "side", label: "INSERT: the underside of a frond: rows of brown dots red-traced; SPORES", render: (t) => shotUnder(t) + HUD(t) },
  { t0: kwCut("s104", "s105", "kwspore"), kind: "INS", subj: ["spores-moss"], scene: "side", label: "INSERT: a puff of tiny spores drifts away on the wind; moss on a damp wall beside it; MOSS (label)", render: (t) => shotSpores(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: so plants reproduce from seeds, or from spores (nodding)", render: (t) => shotBasilSS(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelP57(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#1F7A6A", { a: "start", ls: 4 })
    + [["1", "Seed dispersal happens", "before fertilisation."], ["2", "Ferns and mosses reproduce", "from spores."], ["3", "The ovule develops", "into a seed."]].map(([n, a, b], i) => { const y = 345 + i * 140;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 62, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 260, 1080, 290, t, { look: 2, poses: [[0, "thinking"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the garden soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("garden57", [wx, 640], 1.6, [960, 540], { blur: 5 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip for 1.23 (two strips, one per voiced line, under the yellow tab)
function markStrip2(t, ids, y, keys, x = 960) { const L = TL.lines[ids[0]], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34;
  return LAB(bookCaption(t, ids[0], TL.lines[ids[0]].text, y, { size: z, keys, x }) + bookCaption(t, ids[1], TL.lines[ids[1]].text, y + 64, { size: z, keys, x })
    + OP(a, TF(x - tw(TL.lines[ids[0]].text, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("before", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, "Seed dispersal happens") + row(-470, -100, "before", "#8E86A8") + row(-470 + wb + 14, -100, "fertilisation.") + `<path d="M-476 -116 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, 0, "after fertilisation.", "#1F8A4C", 50) + T(430, 120, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelP57(t, { lit: noteLit(t) })) + stageCast("pip", 470, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a fern frond with brown dots), then line 3 lit (an ovule, then a seed); Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelP57(t, { lit: noteLit(t) })) + stageCast("pip", 1700, 1092, 290, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + say("n102b", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'before' struck through in red; 'after fertilisation.' in green under it (Heart says why); Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelP57(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("pip", 1690, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  /* REDO 3 Dec (a buddy never speaks without a moving mouth): Pip SAYS "Oops. Fertilisation first..." here, so his talking painting (lip-sync);
     shy (oops) again in the shots either side */
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip says oops (his talking painting), the corrected line beside him",
    render: (t) => gardenCU(1700, 620, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>` + LAB(TF(1450, 770, .64, fixedCard())) + stageCast("pip", 570, 1440, 1080, t, { look: 2, poses: [[0, "sit"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .42, easelP57(t, { strike: 1, fix: 1 })) + markStrip2(t, ["n106", "n106b"], 930, ["pollination,", "fertilisation,", "seed", "dispersal", "germination."], 960)
      + stageCast("momo", 230, 900, 330, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 900, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + say("n106b", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106b", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelP57(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: the loop on a warm ground: POLLINATION ✓, FERTILISATION ✓, SEED DISPERSAL now (the bulbul), GERMINATION next
function shotAnsLoop(t) { const a = LA("a102") - .1, st = [t > a ? "done" : null, t > a + .3 ? "done" : null, t > MK("abird") - .1 ? "now" : null, t > MK("anow") ? "next" : null];
  return softGround("#FFE2C8", "#FFFFFF", 151) + TF(960, 560, 1, loop57(t, { R: 330, pk: .9, lk: .9, state: st, lit: [0, 0, t > MK("abird") - .1 ? 1 : 0, 0] }))
    + (t > MK("abird") - .1 ? TF(1500, 820, .9, bulbul55(t, { fly: 1, dir: -1 })) : "") + chip(t, MK("aboth") - .1, 420, 140, "a seed forms only after BOTH", 44, "#fff", P.ink); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (pollination and fertilisation) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["loop-answer"], scene: "answer", label: "INSERT: the loop: POLLINATION and FERTILISATION ticked, SEED DISPERSAL lit (now), GERMINATION next", away: 1, render: (t) => shotAnsLoop(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 370, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1240, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 860, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: so germination comes last. Next stop, sprouting! (bright)",
    render: (t) => softGround("#D8F0B8", "#FFFFFF", 161) + TF(1620, 900, 1.2, seed57(t, 80, { r: .8, h: .7, lv: 1 })) + `<rect x="1300" y="960" width="620" height="120" fill="url(#e57Soil)"/>` + stageCast("momo", 640, 1430, 1170, t, { look: 2, achieved: true, poses: [[0, "pointing"], [MK("alast") + .2, "cheer"], [LB("a104") + .3, "sit"]] }) + say("a104", 1300, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: seeds aren't always there. They're made. Noted. (oops)",
    render: (t) => gardenCU(1300, 700, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".1"/>` + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "oops"], [MK("anoted") - .1, "thinking"]] }) + say("a105", 620, 300, t, { maxW: 620 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back under the mango tree: Basil plants a REAL mango seed (from the mango he ate) in his pot (PAT-PAT!), the old flower set aside on the
   plate. A short WIDE, then the MEDIUM (the script's shot 54). */
function shotPayWide(t) { const p0 = MK("yplant");
  return gardenWide(t, { flower: false, seed: 1, mango: false, oldFlower: 1, bx: 560, bp: [[0, "pointing"]], bo: { jump: pats(p0, 3, .45) }, px: 1290, pp: [[0, "surprised"]], mx: 1570, mp: [[0, "thinking"]] })
    + sfxWord(t, p0 + .05, 780, 520, "PAT-PAT!", { size: 64, d: 1.6, rot: -6 }) + chipA(t, SCN.payoff.t0 + .15, 960, 120, "A REAL MANGO SEED", 54, "#fff", P.ink) + LOGO(t); }
function shotPayoff(t) { return stageBG("garden57", [700, 640], 1.6, [960, 540], { blur: 4 }) + `<path d="M0 860 Q960 830 1920 860 V1080 H0Z" fill="url(#e57Lawn)"/>`
  + TF(1040, 1010, 1.25, pot57(t, { seed: 1 })) + TF(1560, 960, 1.05, plate57(t, { flower: 1 }))
  + stageCast("basil", 560, 1230, 780, t, { achieved: true, poses: [[0, "cheer"], [LA("y101") + 1.6, "pointing"]], look: 2, jump: pats(MK("yplant2") - .1, 2, .4) })
  + chipA(t, MK("ymango") - .1, 1560, 820, "the old flower: set aside", 38, "#fff", P.ink) + chipA(t, MK("yseed") - .1, 1300, 520, "a SEED, made after fertilisation", 38, P.sun) + say("y101", 1300, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "pot-seed"], scene: "payoff", label: "WIDE (the payoff): back under the mango tree, Basil plants a real mango seed in his pot (PAT-PAT!), the old flower set aside on the plate", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "pot-seed"], scene: "payoff", label: "MEDIUM (the payoff): Basil happy at his pot, the mango seed planted, the old flower set aside", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while the reader pops big into the disc
   and says "Say it with me!", then the card alone, read by that buddy (lib.js markCard), held about 2.5 s. Card 1 after the side by side
   (Momo), card 2 after the answer (Basil). */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: P.momo, keyAt: [4, 6, 9], bgc: "#1F5A3A", size: 60, set: "fern" },   /* the teacher, 1 Dec: read by the buddy who learnt it (Momo asked: then how does it make new ferns?) */
  { sid: "m2s", id: "m102all", who: "basil", disc: P.basil, keyAt: [11, 12, 13, 14, 16], bgc: "#2B2A5E", size: 54, others: ["pip", "momo"], set: "loop", split: ["m102", "m102b"] }];   /* Basil: he had it wrong ("seeds are always there") */
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: the four processes, seeds and spores";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "fern" ? rainTrunk57(-200, 1300) + `<rect x="1100" width="820" height="1080" fill="#BFE0C8"/>` + TF(1300, 600, 1.4, fern57(t)) : softGround("#FFE2C8", "#FFFFFF", 171) + TF(960, 560, 1, loop57(t, { R: 330, pk: .9, lk: .9 }))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "answer"];
// card 2 (1.23, voiced as two lines, about 11 s with its hold) is filmed in two shots: the card with Basil in his disc, then (cut in the gap between
// the two lines) the card larger on a new ground with Basil small in his disc and the other two at the right edge, mouthing along: no shot over 10 s
function msShotB(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return `<rect width="1920" height="1080" fill="#14476A"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${160 + j * 330}" cy="${n2(500 + 300 * Math.cos(j * 1.7))}" r="${120 + 40 * (j % 3)}" fill="#fff"/>`).join("")}</g>`
    + `<circle cx="1660" cy="500" r="190" fill="${m.disc}"/><circle cx="1660" cy="500" r="190" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 1660, 670, 350, t, { flip: true, poses: [[0, "sit"]] })
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 120, y: 200, w: 1300, size: 60, footer: MSFOOT }))
    + LAB(T(800, 1000, "Write it this way in your exam.", 44, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + stageCast(m.others[0], 1560, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1770, 1085, 260, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + HUD(t); }
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) },
  ...(m.split ? [{ t0: gapCut(m.split[0], m.split[1], .5), kind: "CARD", subj: ["mark-" + (i + 1) + "b", m.who, ...m.others], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length} (the second half, the card larger), read by ${BNAME[m.who]}; the other two mouthing along`, render: (t) => msShotB(t, i) }] : [])]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// REDO 3 Dec (a buddy never speaks without a moving mouth): the trio SAY "Now you know!" in their talking paintings (a hop on "Now"), and the
// cheer bursts the moment the chant ends (the cheer paintings have no lip-sync mouth)
const nykEnd = () => TL.lines.u1305.end;   // the last word ends (.dur includes the tail)
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_fertilisation", "hk_seed_dispersal"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_germination", "hk_spores"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd()), jump: [[k - .02, 26]] }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd(), .12), jump: [[k + .06, 26]] }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(nykEnd(), .24), jump: [[k + .14, 26]] }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the new P5 spelling list 7 (TheOneApp spell-words.js: pollination,
   fertilisation, seed dispersal, germination, spores, fern), spelt the same. Each pops where the script's shelf note puts it, in the order
   first said there: the four processes in the ZOOM IN! (POLLINATION z102, FERTILISATION z103, SEED DISPERSAL z106, GERMINATION z107), then
   FERN (s101) and SPORES (s104) in the side by side; the read-along (script.py KEYWORDS) is in the script's order (lib.js stands the pills in
   the order Heart reads them). Each pops where the shot keeps a space free (o.at), with the chime. */
[["POLLINATION", "kwpoll", { at: [860, 930], size: 84 }], ["FERTILISATION", "kwfert", { at: [1250, 210], size: 80 }], ["SEED DISPERSAL", "kwdisp", { at: [960, 880], size: 80 }],
 ["GERMINATION", "kwgerm", { at: [960, 160], size: 84 }], ["FERN", "kwfern", { at: [960, 220], size: 90 }], ["SPORES", "kwspore", { at: [960, 920], size: 90 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_pollination", "hk_fertilisation", "hk_seed_dispersal", "hk_germination", "hk_fern", "hk_spores");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 210, gap: 118, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...msCard(0, MK("card1") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...msCard(1, MK("card2") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
