// s3.js: P5 EP15 Explained: SIDE BY SIDE (two starfruit branches, NO RING | THIN RING, the ring red-traced; the ring close: the orange
// food-carrying tubes cut at the ring, the blue water-carrying tubes running on (FOOD-CARRYING TUBES: REMOVED · WATER-CARRYING TUBES: STAY);
// the food dots piling up just above the ring and going into the fruits there), MARK SENTENCE CARD 1 (Momo), THIRTY DAYS LATER (the two fruits
// measured with a ruler: 46 MM | 56 MM), Basil: the food stays up there, MARK SENTENCE CARD 2 (Basil), the DEEP CUT (the blue path stops at
// the cut; the leaves above droop and curl, still green: WILT pops; its fruit 40 MM), SPOT THE MISTAKE (Basil's MY NOTES easel, THREE
// statements, the mistake on LINE 3: "Food and water travel in the same tubes."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s,
// music at 10 %); "the same tubes" struck through in red, "Food and water travel in separate tubes." written under it in green; Basil shy
// through the fix (his mouth still moves on his own line: no keepPose on a speaker), Pip and Momo arms crossed; the cream MARK SENTENCE strip
// (Pip reads it: 3.9); YOU +1, the buddies nothing on a buddy's mistake), MARK SENTENCE CARD 3 (Basil), THE ANSWER (card 2 LACK FOOD; the
// young tree: the food dots stop at the ring, the roots paler, the water dots still rise; YOU +1, Basil +1; Pip: got it), MARK SENTENCE CARD
// 4 (Pip), THE PAYOFF (in the park Momo clips a plastic tree guard round another young tree's trunk (CLICK!): "So THAT's how!"), THE CLOSE,
// the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 29: side by side (a sky ground, a lawn): two starfruit branches: NO RING | THIN RING (the ring a pale band of bare wood, red-traced)
const SB = { y: 960, k: .95, a: 620, b: 1300 };
function shotSides(t, o = {}) { const ry = SB.y + SB.k * BR515.ry, rw = SB.k * 30, r = MK("sthin") - .1;
  const s = `<rect width="1920" height="1080" fill="url(#e514Sky)"/>` + grassStrip(SB.y - 5, "#7CC45E") + TF(SB.a, SB.y, SB.k, branch515(t, { ph: .3 })) + TF(SB.b, SB.y, SB.k, branch515(t, { ring: 1, ph: 1.1 }));
  if (o.bare) return s;
  return s + LAB(redTrace(`M${n2(SB.b - rw - 16)} ${n2(ry + 12)} h${n2(2 * rw + 32)} v${n2(-SB.k * BR515.rh - 26)} h${n2(-2 * rw - 32)}Z`, clamp((t - r) / .7), 8))
    + chipA(t, MK("snor") - .1, SB.a, 1020, "NO RING", 50, "#fff", "#1F7A3A") + chipA(t, r, SB.b, 1020, "THIN RING", 50, P.sun)
    + chipA(t, MK("sthin") + .5, 1640, 800, "BARK REMOVED", 38, "#fff", "#5A361C") + leadA(t, MK("sthin") + .5, 1500, 800, SB.b + rw + 18, ry - 14)
    + chipA(t, MK("sside") - .1, 960, 120, "SIDE BY SIDE", 46, "#fff", "#2F5F88"); }
// 30: the ring close (a deep plum ground): the orange food-carrying tubes cut at the ring, the blue water-carrying tubes running on; the ring
// red-traced; FOOD-CARRYING TUBES: REMOVED · WATER-CARRYING TUBES: STAY
const RC5 = { x: 700, y: 540, k: .94 };
function shotRingClose(t) { const f = MK("sfood") - .1, w = MK("swater") - .1, W = RC5.k * 310, H = RC5.k * 56;
  return softGround("#3A1E46", "#5A3466", 301) + `<g filter="url(#dropS)">${TF(RC5.x, RC5.y, RC5.k, ringClose515(t, {}))}</g>`
    + LAB(redTrace(`M${n2(RC5.x - W)} ${n2(RC5.y - H)} H${n2(RC5.x + W)} V${n2(RC5.y + H)} H${n2(RC5.x - W)}Z`, clamp((t - LA("s102") - .2) / .7), 8))
    + chipA(t, LA("s102") + .3, 1300, 560, "THE RING", 46, P.sun) + leadA(t, LA("s102") + .3, 1190, 560, RC5.x + W + 6, RC5.y)
    + chipA(t, f, 1370, 700, "FOOD-CARRYING TUBES: REMOVED", 36, "#fff", FOOD515.dk) + leadA(t, f, 1100, 700, RC5.x + RC5.k * 190, RC5.y - RC5.k * 80)
    + chipA(t, w, 1370, 840, "WATER-CARRYING TUBES: STAY", 36, "#fff", WAT515.dk) + leadA(t, w, 1120, 840, RC5.x + RC5.k * 150, RC5.y + RC5.k * 20); }
// 31: the food piles up (a warm cream ground): the thin-ring branch big, the food dots piling up just above the ring and flowing into the fruits
// there; CAN'T PASS THE RING · INTO THE FRUITS ABOVE IT
const PB = { x: 900, y: 1120, k: 1.45 };
function shotPile(t) { const p = clamp((t - LA("s103")) / 2.4), a = MK("spass") - .1, f = MK("sfruits") - .1, ry = PB.y + PB.k * BR515.ry;
  return softGround("#FFF1DA", "#FFFFFF", 311) + TF(PB.x, PB.y, PB.k, branch515(t, { ring: 1, food: 1, pile: p, ph: .7 }))
    + chipA(t, a, 1440, 880, "CAN'T PASS THE RING", 44, "#fff", TRACE_RED) + leadA(t, a, 1210, 880, PB.x + 40, ry - 30)
    + chipA(t, f, 1440, 560, "INTO THE FRUITS ABOVE IT", 40, P.sun) + leadA(t, f, 1180, 560, PB.x + PB.k * 64 + 50, PB.y - PB.k * 344)
    + chipA(t, LA("s103") + .1, 420, 220, "FOOD FROM THE LEAVES", 40, "#fff", FOOD515.dk); }
// 34: THIRTY DAYS LATER (a pale mint ground): the clock card; the two fruits measured with a ruler, the bigger one red-traced: 46 MM | 56 MM
const PXMM = 6.2;
function shotThirty(t, o = {}) { const c = SCN.side.t0, k0 = LA("s104") - .25, A = MK("s46") - .1, B = MK("s56") - .1, fa = 46 * PXMM, fb = 56 * PXMM, ya = 330, yb = 330;
  let s = softGround("#E4F6EC", "#FFFFFF", 341) + `<path d="M140 250 H1780" stroke="#7A4A2A" stroke-width="22" stroke-linecap="round"/>`
    + TF(560, 250, 1, starfruit515(fa, {})) + TF(1330, 250, 1, starfruit515(fb, {}));
  if (o.bare) return s;
  s += OP(clamp((t - k0) / .3), TF(960, 118, .9 * spring(t, k0, .4), clock515(t, k0)))
    + TF(560 - fa / 2, 900, 1, ruler515(60, PXMM)) + TF(1330 - fb / 2, 900, 1, ruler515(60, PXMM))
    + `<path d="M${560 - fa / 2} 300 V890 M${560 + fa / 2} 300 V890 M${1330 - fb / 2} 300 V890 M${1330 + fb / 2} 300 V890" stroke="${P.ink}" stroke-width="3" stroke-dasharray="10 9" opacity=".5"/>`
    + chipA(t, A, 560, 1010, "NO RING: 46 MM", 44, "#fff", "#1F7A3A") + chipA(t, B, 1330, 1010, "THIN RING: 56 MM", 44, P.sun)
    + LAB(redTrace(`M${n2(1330 - fb / 2 - 20)} 270 H${n2(1330 + fb / 2 + 20)} V${n2(280 + fb * 1.55 + 40)} H${n2(1330 - fb / 2 - 20)}Z`, clamp((t - B - .2) / .7), 8));
  return s; }
// 35 CU: Basil (pointing up; his talking painting on his line), the big fruit beside him (a deep blue ground)
function shotBasilBig(t) { return softGround("#1E3A6A", "#2E5490", 351) + `<path d="M960 330 H1560" stroke="#7A4A2A" stroke-width="20" stroke-linecap="round"/>` + TF(1300, 330, 1.0, starfruit515(56 * PXMM * .8, {}))
  + stageCast("basil", 700, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "pointing"]] }) + say("s105", 1020, 820, t, { maxW: 560 })
  + chipA(t, LA("s105") + .4, 1440, 1000, "BIGGER FRUIT", 46, P.sun); }
// 38: the DEEP CUT (a slate ground): a third branch cut deep: the blue path stops at the cut; the leaves above droop and curl, still green (WILT
// pops); its fruit 40 MM
const DC = { x: 820, y: 1060, k: 1.1 };
function shotDeep(t) { const d = clamp((t - MK("sgo")) / 1.8), cy = DC.y + DC.k * BR515.ry, a = MK("sdeep") - .1;
  return softGround("#2E3A4A", "#465668", 381) + TF(DC.x, DC.y, DC.k, branch515(t, { len: 760, deep: 1, droop: d, water: 1, fw: 60, ph: .2 }))
    + LAB(redTrace(`M${n2(DC.x - 70)} ${n2(cy + 18)} h140 v${n2(-DC.k * BR515.rh - 46)} h-140Z`, clamp((t - a) / .7), 8))
    + chipA(t, a, 360, 800, "DEEP CUT", 50, "#fff", TRACE_RED) + leadA(t, a, 500, 800, DC.x - 70, cy - 10)
    + chipA(t, MK("sgo") - .1, 420, 940, "WATER-CARRYING TUBES: CUT TOO", 34, "#fff", WAT515.dk)
    + chipA(t, LA("s106") + .2, 1300, 600, "FRUIT: 40 MM", 40, "#fff", "#B88A10") + leadA(t, LA("s106") + .2, 1160, 600, DC.x + DC.k * 64 + 30, DC.y - DC.k * 310)
    + chipA(t, MK("kwwilt") + .2, 900, 120, "THE LEAVES ABOVE: WILT", 40, "#fff", "#1F7A3A"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-branches"], scene: "side", label: "INSERT: side by side: two starfruit branches: NO RING | THIN RING (the ring a pale band of bare wood, red-traced: BARK REMOVED)", render: (t) => shotSides(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["ring-close"], scene: "side", label: "INSERT: the ring close: the orange tubes cut at the ring, the blue running on (red-traced): FOOD-CARRYING TUBES: REMOVED · WATER-CARRYING TUBES: STAY", away: 1, render: (t) => shotRingClose(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["food-piles"], scene: "side", label: "INSERT: the food dots pile up just above the ring and flow into the fruits there: CAN'T PASS THE RING · INTO THE FRUITS ABOVE IT", render: (t) => shotPile(t) + HUD(t) },
  { t0: gapCut("m101", "s104"), kind: "INS", subj: ["fruits-ruler"], scene: "side", label: "INSERT: THIRTY DAYS LATER (the clock): the two fruits measured with a ruler: NO RING: 46 MM | THIN RING: 56 MM (red-traced)", away: 1, render: (t) => shotThirty(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["basil", "big-fruit"], scene: "side", label: "CLOSE-UP: Basil: Bigger fruit. The food stays up there. (pointing up; the big fruit beside him)", render: (t) => shotBasilBig(t) + HUD(t) },
  { t0: gapCut("m102", "s106"), kind: "INS", subj: ["deep-cut"], scene: "side", label: "INSERT: a third branch, DEEP CUT: the water-carrying tubes cut too; the leaves above droop and curl, still green (WILT pops); FRUIT: 40 MM", render: (t) => shotDeep(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the void deck soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 600], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelB515(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM515}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#2E7A4E", { a: "start", ls: 4 })
    + [["1", "The leaves make food for the", "whole plant."], ["2", "Water-carrying tubes carry water", "and mineral salts."], ["3", "Food and water travel in the", "same tubes."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#3E8A5E"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 290, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM515, z = 44, row = (x, y, s, c = INK515, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Food and water travel in ", w0 = "the same tubes", p1 = ".", xa = -510 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-560" y="-280" width="1120" height="520" rx="24" fill="#FFFDF6"/></g>` + row(-510, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(xb, -150, p1)
    + `<path d="M${n2(xa - 6)} -164 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, -30, "Food and water travel in", "#1F8A4C", 50) + row(-510, 40, "separate tubes.", "#1F8A4C", 50) + T(460, 180, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES at the void deck; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelB515(t, { lit: noteLit(t) })) + stageCast("basil", 480, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "thinking"], [LA("n101") - .15, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (water-carrying tubes carry water and mineral salts), then line 3 lit (food and water in the same tubes); Basil small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(860, 1390, .92, easelB515(t, { lit: noteLit(t) })) + stageCast("basil", 1690, 1092, 310, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'the same tubes' struck through in red; 'Food and water travel in separate tubes.' in green under it; Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1150, .78, easelB515(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1760, 1080, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 371) + LAB(TF(1400, 760, .74, fixedCard())) + stageCast("basil", 700, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (confident), Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 790, .42, easelB515(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["separate", "water-carrying", "food-carrying"], 960, 6)
      + stageCast("pip", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("momo", 1500, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 900, 330, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelB515(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 390, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 50: the young tree (a dusk-blue ground, the soil cut away): the orange food dots stop at the ring; the roots paler; the blue water dots still
// rise past the ring
const AT = { x: 760, y: 700, k: .74 };
function shotAnsTree(t, o = {}) { const ry = AT.y + AT.k * RING515.y, s = `<rect width="1920" height="1080" fill="#28406A"/>` + soilCut(AT.y, "#6CC24A") + TF(AT.x, AT.y, AT.k, youngTree515(t, { h: 420, ring: 1, roots: 1, pale: 1, see: 1, food: 1, water: 1, ph: .5 }));
  if (o.bare) return s;
  const f = MK("apass") - .1, r = MK("afood") - .1, w = MK("awater") - .1;
  return s + LAB(redTrace(`M${n2(AT.x - 50)} ${n2(ry + 10)} h100 v${n2(-AT.k * RING515.h - 24)} h-100Z`, clamp((t - f) / .7), 8))
    + chipA(t, f, 1380, 470, "FOOD STOPS AT THE RING", 42, "#fff", FOOD515.dk) + leadA(t, f, 1110, 470, AT.x + 40, ry - 12)
    + chipA(t, r + .6, 1380, 880, "THE ROOTS: LACK FOOD", 42, "#fff", "#7A4A1E") + leadA(t, r + .6, 1130, 880, AT.x + 120, AT.y + 120)
    + chipA(t, w, 1380, 640, "WATER STILL FLOWS UP", 42, "#fff", WAT515.dk) + leadA(t, w, 1140, 640, AT.x + 14, AT.y - 30); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (lack food) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["tree-answer"], scene: "answer", label: "INSERT: the young tree: the orange food dots stop at the ring (red-traced); the roots paler: LACK FOOD; the blue water dots still rise: WATER STILL FLOWS UP", away: 1, render: (t) => shotAnsTree(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip", "tree-card"], scene: "answer", label: "CLOSE-UP: Pip: Um... the water gets past. The food does not. Got it. (oops; the ringed tree picture beside him)",
    render: (t) => softGround("#5A3A1E", "#7A5A3A", 391) + TF(1400, 640, 1.0, `<g filter="url(#drop)"><rect x="-250" y="-250" width="500" height="500" rx="30" fill="#FFFDF6"/></g><clipPath id="ac15"><rect x="-230" y="-230" width="460" height="460" rx="20"/></clipPath><g clip-path="url(#ac15)">${cardPic515(t, 2)}</g>`)
      + stageCast("pip", 600, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a104") - .15, "sit"], [LB("a104") + .15, "oops"]] }) + say("a104", 1060, 200, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   In the park: Momo clips a plastic tree guard round the foot of another young tree's trunk (CLICK!; a short WIDE); then the MEDIUM: Momo
   close beside it: "So THAT's how! A tree guard keeps the bark whole, so food reaches the roots!". */
const GD15 = { x: 1020, y: 960, k: 1.05 };
function shotPayWide(t) { const a = MK("yta"), g = clamp((t - a - .1) / .6);
  return stageBG("park55", [1300, 640], 1.15, [960, 560]) + TF(GD15.x, GD15.y, GD15.k, youngTree515(t, { guard: g, ph: .9 }))
    + stageCast("momo", 720, GD15.y + 4, 400, t, { look: 3, poses: [[0, "pointing"], [a + .7, "cheer"]], achieved: true, jump: [[a + .7, 12]] })
    + stageCast("pip", 330, GD15.y + 4, 360, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 1580, GD15.y + 6, 400, t, { flip: true, look: -3, poses: [[0, "surprised"]] })
    + sfxWord(t, a + .62, 1230, 820, "CLICK!", { size: 64, d: 1.0, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { return stageBG("park55", [1400, 760], 2.0, [960, 560], { blur: 6 }) + grassStrip(1000, "#6CC24A") + TF(1340, 1000, 1.9, youngTree515(t, { guard: 1, ph: .9 }))
    + stageCast("momo", 600, 1004, 560, t, { look: 2, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]], achieved: true })
    + chipA(t, MK("yguard") - .1, 700, 90, "A TREE GUARD", 46, P.sun) + chipA(t, MK("ybark") - .1, 700, 180, "THE BARK STAYS WHOLE", 40, "#fff", "#5A361C") + chipA(t, MK("yroots") - .1, 700, 270, "FOOD REACHES THE ROOTS", 40, "#fff", FOOD515.dk)
    + say("y101", 760, 420, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "tree-guard"], scene: "payoff", label: "WIDE (the payoff): in the park Momo clips a plastic tree guard round the foot of another young tree's trunk (CLICK!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "tree-guard"], scene: "payoff", label: "MEDIUM (the payoff): Momo close beside the guarded tree: So THAT's how! (A TREE GUARD, THE BARK STAYS WHOLE, FOOD REACHES THE ROOTS)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in the beat just
   before): card 1 Momo (3.8a: her idea was that the food piles up at the ring so the roots get extra; she sees it cannot pass the ring), card
   2 Basil (3.8b: "Bigger fruit. The food stays up there."), card 3 Basil (3.6: his notes said the same tubes; "Hmm. Separate tubes. Noted."),
   card 4 Pip (3.7: he picked no water at once; "the water gets past. The food does not. Got it."). */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: P.momo, keyAt: [4, 5, 6, 7, 8, 9], bgc: "#5A2A6A", size: 54, set: "side" },                                   /* Momo: the food cannot pass the ring */
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [5, 6, 7, 8], bgc: "#8A4A1E", size: 60, others: ["pip", "momo"], set: "fruits" },            /* Basil: "Bigger fruit. The food stays up there." */
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [1, 2, 3, 4], bgc: "#1F5A3A", size: 60, set: "easel" },                                      /* Basil: "Hmm. Separate tubes. Noted." */
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [4, 5, 6, 7, 8, 10, 11], bgc: "#2A3A7A", size: 52, others: ["momo", "basil"], set: "tree" }];   /* Pip: "Got it." */
const MSFOOT = "Primary 5 Science · Systems · Plant Transport: food-carrying tubes";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "side" ? shotSides(t, { bare: 1 })
  : m.set === "fruits" ? shotThirty(t, { bare: 1 })
  : m.set === "easel" ? spotBG(t, 900) + TF(960, 1150, .78, easelB515(t, { strike: 1, fix: 1 }))
  : shotAnsTree(t, { bare: 1 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "side", "spot", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_ring", "hk_water_carrying_tubes"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (2, 3)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_food_carrying_tubes", "hk_separate"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (4, 5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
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

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 15 (TheOneApp spell-words.js: ring, water-carrying
   tubes, food-carrying tubes, separate, wilt), spelt the same. Each pops in the order first said: RING (o001, Momo's cold-open line), WATER-
   CARRYING TUBES (z104), FOOD-CARRYING TUBES (z105) and SEPARATE (z107) in the ZOOM IN!, WILT (s106) in the side by side; the read-along
   (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space free (o.at),
   never over a face, never in the shelf corner, with the chime. The shelf shows in the cold open (RING pops there). */
[["RING", "kwring", { at: [330, 930], size: 84 }], ["WATER-CARRYING TUBES", "kwwct", { at: [560, 900], size: 60 }], ["FOOD-CARRYING TUBES", "kwfct", { at: [1250, 960], size: 60 }],
 ["SEPARATE", "kwsep", { at: [960, 930], size: 84 }], ["WILT", "kwwilt", { at: [1420, 880], size: 96 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_ring", "hk_water_carrying_tubes", "hk_food_carrying_tubes", "hk_separate", "hk_wilt");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
window.KWRC = { y0: 250, gap: 130, max: 1.6 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE().slice(0, 3), ...msCard(0, MK("card1") + .05), ...SH_SIDE().slice(3, 5), ...msCard(1, MK("card2") + .05), ...SH_SIDE().slice(5),
  ...SH_SPOT(), ...msCard(2, MK("card3") + .05), ...SH_ANSWER(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
