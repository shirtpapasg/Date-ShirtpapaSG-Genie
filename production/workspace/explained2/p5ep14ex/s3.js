// s3.js: P5 EP14 Explained: SIDE BY SIDE (a celery stalk split in two, one half in a beaker of red water, one in blue: RED HALF | BLUE HALF; the
// leaves close: red veins on one side, blue on the other, each red-traced: NO PURPLE; Basil: no mixing (the split stalk beside him); the fair
// test: FEW LEAVES | MANY LEAVES, each shoot in a jar of 100 ML (CHANGED, MEASURED, KEPT THE SAME); the levels after one day, red-traced: 18 ML
// | 42 ML TAKEN IN; three runs in a table and the AVERAGE row (AVERAGE and RELIABLE pop)), MARK SENTENCE CARD 1 (Pip, after the ZOOM IN!),
// SPOT THE MISTAKE (Momo's MY NOTES easel at the Help Desk, THREE statements, the mistake on LINE 1: "Roots absorb food from the soil."; SPOT
// THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "food" struck through in red, "Roots absorb water and mineral salts
// from the soil." written under it in green (Heart says why: a plant makes its own food in its leaves); Momo shy through the fix (her mouth
// still moves on her own line: no keepPose on a speaker), Basil and Pip arms crossed; the cream MARK SENTENCE strip (Basil reads it: 3.5); YOU
// +1, the buddies nothing on a buddy's mistake), MARK SENTENCE CARD 2 (Momo), THE ANSWER (card 3 PART BLUE, PART RED; the rose part blue,
// part red, each colour traced down to its own half of the stem; YOU +1, Momo +1; Basil: flowers do drink, noted), MARK SENTENCE CARD 3
// (Basil), THE PAYOFF (next morning at the Help Desk: a second white rose in one cup of purple water, its petals purple (TA-DA!): "So THAT's
// how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// the split celery stalk in its two beakers (origin the beakers' feet line, the middle): the red beaker left, the blue right
const splitCel = (t, o = {}) => TF(-120, 0, 1, beaker514({ back: 1 })) + TF(120, 0, 1, beaker514({ back: 1 })) + celery514(t, { split: 1, cols: ["red", "blue"], dx: 120, h: o.h || 560, k: o.k })
  + TF(-120, 0, 1, beaker514({ col: "red" })) + TF(120, 0, 1, beaker514({ col: "blue" }));
// 31: side by side (a navy ground): the split stalk in its two beakers: RED HALF | BLUE HALF
function shotSplitCel(t) { return softGround("#1E2A4A", "#2E3E66", 311) + tableTop(955, "#8A6A4A") + TF(960, 958, 1.1, splitCel(t, { h: 520 }))
  + chip(t, MK("sred") - .2, 560, 800, "RED HALF", 48, "#fff", DYE514.red) + leadA(t, MK("sred") - .2, 700, 800, 830, 840)
  + chip(t, MK("sblue") - .2, 1360, 800, "BLUE HALF", 48, "#fff", DYE514.blue) + leadA(t, MK("sblue") - .2, 1220, 800, 1090, 840)
  + chip(t, MK("sside") - .1, 480, 300, "A CELERY STALK, SPLIT IN TWO", 42, "#fff", "#1F7A3A"); }
// 32: the leaves close (a pale ground): red veins on the left, blue on the right, each side red-traced; NO PURPLE
function shotLeaves(t) { const k = 2.6, y0 = 2206, r = MK("sredt") - .1, b = MK("sbluet") - .1;
  return softGround("#F2F6EE", "#FFFFFF", 321) + TF(960, y0, k, celery514(t, { split: 1, cols: ["red", "blue"], dx: 120, h: 560 }))
    + LAB(hiTrace514("M760 120 A170 210 0 1 0 760 540 A170 210 0 1 0 760 120Z", clamp((t - r) / .7), 9)) + LAB(hiTrace514("M1160 120 A170 210 0 1 1 1160 540 A170 210 0 1 1 1160 120Z", clamp((t - b) / .7), 9))
    + chip(t, r, 300, 600, "RED TUBES", 46, "#fff", DYE514.red) + chip(t, b, 1620, 640, "BLUE TUBES", 46, "#fff", DYE514.blue)
    + chip(t, MK("snop") - .1, 960, 930, "NO PURPLE", 58, P.sun); }
// 33 CU: Basil (his talking painting on his line), the split stalk small beside him (a teal ground)
function shotBasilMix(t) { return softGround("#0F5A6A", "#1E7A86", 331) + tableTop(1000, "#7E6040") + TF(1420, 1002, .72, splitCel(t, {}))
  + stageCast("basil", 660, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("s103") - .15, "sit"], [LB("s103") + .1, "arms_crossed"]] }) + say("s103", 1060, 200, t, { maxW: 560 })
  + chip(t, LB("s103") - .4, 1420, 1040, "EACH TUBE: ITS OWN COLOUR", 34, "#fff", "#1F5F95"); }
// the oil label (quality pass: the oil layer that stops the water evaporating, so only what the shoot takes in is measured)
const oilLab514 = (t, a) => t < a ? "" : LAB(OP(clamp((t - a) / .3), `<path d="M900 520 L700 ${962 - 20 - 360 - 8} M940 520 L1124 ${962 - 20 - 360 - 8}" stroke="${P.ink}" stroke-width="5"/>`)) + chip(t, a, 920, 470, "OIL LAYER: STOPS EVAPORATION", 30, "#fff", "#8A6A10");
// 34: the fair test (a pale lilac ground): FEW LEAVES | MANY LEAVES, each shoot in a jar of 100 ML; the variable chips at the top
function shotFair(t) { const f = MK("sfair") - .1;
  return softGround("#ECE6F8", "#FFFFFF", 341) + tableTop(960, "#B9A3D6") + TF(580, 962, 1, jarShoot514(t, { n: 2, ml: 100, oil: 1 })) + TF(1220, 962, 1, jarShoot514(t, { n: 8, ml: 100, ph: 1, oil: 1 })) + oilLab514(t, MK("sfair") + 2.6)
    + chip(t, f, 960, 110, "CHANGED: THE NUMBER OF LEAVES", 40, "#fff", "#C2410C") + chip(t, f + .9, 960, 190, "MEASURED: THE WATER TAKEN IN", 40, "#fff", "#2F6FA8") + chip(t, f + 1.8, 960, 270, "KEPT THE SAME: KIND OF SHOOT, 100 ML, PLACE, TIME", 32, "#fff", "#5E6A78")
    + chip(t, MK("sfew") - .1, 580, 1020, "FEW LEAVES", 44, P.sun) + chip(t, MK("smany") - .1, 1220, 1020, "MANY LEAVES", 44, P.sun); }
// 35: the jars close after one day (a warm ground): the water levels red-traced from the 100 ML line: 18 ML | 42 ML TAKEN IN
function shotJars(t) { const a = LA("s105") - .2, u = eio(clamp((t - a) / 1.6)), A = MK("s18") - .2, B = MK("s42") - .2;
  return softGround("#1E3A5A", "#2E5478", 351) + tableTop(1040, "#6A4A2E") + TF(600, 1042, 1.1, jarShoot514(t, { n: 2, ml: 100 - 18 * u, from: 1, oil: 1, trace: clamp((t - A) / .6) }))
    + TF(1180, 1042, 1.1, jarShoot514(t, { n: 8, ml: 100 - 42 * u, from: 1, oil: 1, trace: clamp((t - B) / .6), ph: 1 }))
    + chip(t, A + .2, 300, 600, "18 ML", 56, "#fff", "#1F5F95") + chip(t, B + .2, 1620, 700, "42 ML", 56, "#fff", "#1F5F95") + chip(t, a, 960, 120, "IN ONE DAY: WATER TAKEN IN", 40, "#fff", "#2F5F88"); }
// 36: three runs in a table (a mint ground), the AVERAGE row appearing; MORE RELIABLE (AVERAGE and RELIABLE pop low)
function shotTable(t) { const r0 = MK("srep") - .1, rows = t < r0 ? 0 : Math.min(3, 1 + Math.floor((t - r0) / .5)), a = clamp((t - MK("kwavg") + .2) / .5);
  return softGround("#DFF5EA", "#FFFFFF", 361) + TF(510, 280, 1, runTable514(t, { rows, avg: a })) + chip(t, r0, 960, 140, "REPEAT THE EXPERIMENT: 3 RUNS", 40, "#fff", "#1F5F95")
    + chip(t, MK("kwrel") + .4, 960, 800, "A MORE RELIABLE RESULT", 42, "#fff", "#1F7A3A"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["split-celery"], scene: "side", label: "INSERT: side by side: a celery stalk split in two: RED HALF in a beaker of red water | BLUE HALF in blue", render: (t) => shotSplitCel(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["celery-leaves"], scene: "side", label: "INSERT: the leaves close: RED TUBES on one side, BLUE TUBES on the other (each side red-traced): NO PURPLE", away: 1, render: (t) => shotLeaves(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["basil", "split-celery"], scene: "side", label: "CLOSE-UP: Basil: No mixing. Each tube keeps its own colour. (the split stalk beside him)", render: (t) => shotBasilMix(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["fair-test"], scene: "side", label: "INSERT: the fair test: FEW LEAVES | MANY LEAVES, each in a jar of 100 ML; CHANGED: THE NUMBER OF LEAVES; MEASURED: THE WATER TAKEN IN; KEPT THE SAME", render: (t) => shotFair(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["jars-levels"], scene: "side", label: "INSERT: the jars after one day, the levels red-traced from 100 ML: 18 ML | 42 ML", render: (t) => shotJars(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["run-table"], scene: "side", label: "INSERT: three runs in a table, the AVERAGE row appearing (AVERAGE and RELIABLE pop): A MORE RELIABLE RESULT", render: (t) => shotTable(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelM514(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM514}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#B0561E", { a: "start", ls: 4 })
    + [["1", "Roots absorb food from the soil.", ""], ["2", "Water-carrying tubes run through the", "roots, stem and leaves."], ["3", "A plant has a transport system.", ""]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#E2725B"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 270, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the Help Desk soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 600], 1.6, [960, 560], { blur: 4, world: () => deskWorld(t, {}) }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM514, z = 44, row = (x, y, s, c = INK514, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Roots absorb ", w0 = "food", p1 = " from the soil.", xa = -510 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-560" y="-280" width="1120" height="520" rx="24" fill="#FFFDF6"/></g>` + row(-510, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(xb, -150, p1)
    + `<path d="M${n2(xa - 6)} -164 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, -30, "Roots absorb water and", "#1F8A4C", 50) + row(-510, 40, "mineral salts from the soil.", "#1F8A4C", 50) + T(460, 180, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo, shy, beside her easel MY NOTES at the Help Desk; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelM514(t, { lit: noteLit(t) })) + stageCast("momo", 480, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "oops"], [LA("n101") - .15, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the tubes run through the roots, stem and leaves), then line 3 lit (a transport system); Momo small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(860, 1390, .92, easelM514(t, { lit: noteLit(t) })) + stageCast("momo", 1690, 1092, 290, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'food' struck through in red; 'Roots absorb water and mineral salts from the soil.' in green under it (Heart: a plant makes its own food in its leaves); Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1150, .78, easelM514(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1760, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#4A2A5A", "#6A4A7A", 371) + LAB(TF(1400, 760, .74, fixedCard())) + stageCast("momo", 560, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (confident), Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 790, .42, easelM514(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["absorbed", "transported", "water-carrying"], 960, 9)
      + stageCast("basil", 230, 900, 330, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1500, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1740, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelM514(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: the rose (a sky-blue ground) now part blue, part red; each colour traced down to its own half of the stem; BLUE TUBES | RED TUBES
function shotRoseAns(t) { const a = LA("a102") - .3, k = clamp((t - a + 1) / 1.2), tr = clamp((t - MK("aeach") - .3) / 1.4);
  return softGround("#DCEEFB", "#FFFFFF", 381) + tableTop(1010, "#C8955E") + TF(960, 1012, 1.3, roseCups514(t, { k, see: 1, trace: tr }))
    + chip(t, MK("aeach") + .2, 480, 560, "BLUE WATER, BLUE SIDE", 42, "#fff", DYE514.blue) + chip(t, MK("aeach") + .6, 1440, 560, "RED WATER, RED SIDE", 42, "#fff", DYE514.red)
    + chip(t, MK("apet") - .2, 960, 120, "EACH SET OF TUBES: ITS OWN COLOUR", 40, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (part blue, part red) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["rose-answer"], scene: "answer", label: "INSERT: the white rose now part blue, part red, each colour red-traced down to its own half of the stem: EACH SET OF TUBES: ITS OWN COLOUR", away: 1, render: (t) => shotRoseAns(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["basil", "rose"], scene: "answer", label: "CLOSE-UP: Basil: Flowers do drink. Through tubes. Noted. (oops; the rose, part blue, part red, beside him)",
    render: (t) => softGround("#7A3A5A", "#9A5A7A", 391) + tableTop(1000, "#8A5A3A") + TF(1180, 1002, .9, roseCups514(t, { k: 1 }))
      + stageCast("basil", 640, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a104") - .15, "sit"], [LB("a104") + .15, "oops"]] }) + say("a104", 1100, 200, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Next morning at the Help Desk: a second white rose stands in one cup of purple water, its petals turned purple (TA-DA!; a short WIDE); then the
   MEDIUM: Pip close on the desk beside it: "So THAT's how! Mix the colours first. The tubes carry purple water up!". */
function shotPayWide(t) { const a = MK("yta");
  return deskWide(t, { pay: 1, pp: [[0, "surprised"], [a + .3, "cheer"]], po: { achieved: true, jump: [[a + .3, 12]] }, mp: [[0, "surprised"]], bp: [[0, "surprised"]] })
    + chipA(t, SCN.payoff.t0 + .1, 960, 80, "NEXT MORNING", 46, "#fff", "#5E6A78") + sfxWord(t, a + .2, 560, 330, "TA-DA!", { size: 62, d: 1.2, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { return deskCU(900, 600, 2.0, 6, { t, rose: 0, cel: 0 }) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".12"/>` + deskStrip(1000) + TF(1160, 1000, 1.05, roseOneCup514(t, { k: 1 }))
    + stageCast("pip", 600, 1004, 560, t, { look: 2, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]], achieved: true })
    + chipA(t, MK("ymix") - .1, 700, 90, "MIX THE COLOURS FIRST", 44, "#fff", DYE514.purple) + chipA(t, MK("ypurple") - .1, 700, 180, "PURPLE WATER, UP THE TUBES", 40, "#fff", "#2F5F88")
    + say("y101", 760, 200, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "purple-rose"], scene: "payoff", label: "WIDE (the payoff): NEXT MORNING at the Help Desk: a second white rose in one cup of purple water, its petals purple (TA-DA!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "purple-rose"], scene: "payoff", label: "MEDIUM (the payoff): Pip close on the desk beside the purple rose: So THAT's how! (MIX THE COLOURS FIRST, PURPLE WATER, UP THE TUBES)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in the beat just
   before): card 1 Pip (3.1: he asked "like tiny drinking straws?" in the ZOOM IN!), card 2 Momo (3.3: her notes said roots absorb food; "Oops.
   Not food."), card 3 Basil (3.4: he said flowers don't drink; "Flowers do drink. Through tubes. Noted."). */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [7, 16, 17], bgc: "#1F5A3A", size: 56, set: "lens" },                                           /* Pip: "Um... like tiny drinking straws?" */
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [2, 3, 6, 7, 8, 9], bgc: "#5A2A6A", size: 60, others: ["pip", "basil"], set: "easel" },        /* Momo: "Oops. Not food. For once!" */
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [4, 5, 6, 7, 8, 10, 11], bgc: "#8A4A1E", size: 60, set: "rose" }];                          /* Basil: "Flowers do drink. Through tubes. Noted." */
const MSFOOT = "Primary 5 Science · Systems · Plant Transport: water-carrying tubes";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "lens" ? shotLens(t, { bare: 1 })
  : m.set === "easel" ? spotBG(t, 900) + TF(960, 1150, .78, easelM514(t, { strike: 1, fix: 1 }))
  : softGround("#DCEEFB", "#FFFFFF", 381) + tableTop(1010, "#C8955E") + TF(960, 1012, 1.3, roseCups514(t, { k: 1, see: 1 }))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "spot", "answer"];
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
  { t0: gapCut("uk_absorb", "hk_water_carrying_tubes"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (2, 3)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_transport_system", "hk_mineral_salts"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (4, 5, 6, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 14 (TheOneApp spell-words.js: absorb, water-carrying
   tubes, transport system, mineral salts, average, reliable), spelt the same. Each pops in the order first said: ABSORB (z102), WATER-CARRYING
   TUBES and TRANSPORT SYSTEM (z105) and MINERAL SALTS (z105b) in the ZOOM IN!, AVERAGE and RELIABLE (s106) in the side by side; the read-along
   (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space free (o.at),
   never over a face, never in the shelf corner, with the chime. */
[["ABSORB", "kwabs", { at: [1360, 950], size: 84 }], ["WATER-CARRYING TUBES", "kwwct", { at: [1330, 830], size: 60 }], ["TRANSPORT SYSTEM", "kwts", { at: [1330, 960], size: 64 }],
 ["MINERAL SALTS", "kwmin", { at: [960, 960], size: 72 }], ["AVERAGE", "kwavg", { at: [640, 900], size: 84 }], ["RELIABLE", "kwrel", { at: [1280, 920], size: 84 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_absorb", "hk_water_carrying_tubes", "hk_transport_system", "hk_mineral_salts", "hk_average", "hk_reliable");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 250, gap: 130, max: 1.6 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(),
  ...SH_SPOT(), ...msCard(1, MK("card2") + .05), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
