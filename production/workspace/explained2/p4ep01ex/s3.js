// s3.js: P4 EP1 Explained: SIDE BY SIDE (three panels BICYCLE · HUMAN BODY · PLANT, each red-traced and labelled; the human body panel big:
// a see-through child (ep5art.js bodyE5: never a buddy), the heart, the lungs, the bones, the muscles and the food tube lighting one by one,
// no system names; MARK SENTENCE CARD 3 straight after it; the plant panel big: the rain tree with its roots, ROOTS · STEM (TRUNK) · LEAVES;
// WITHOUT A BELL | WITHOUT BRAKES (two bikes with no rider); Momo beside the bell-less bike (STILL MOVES · LESS SAFE); Pip beside the
// brakeless bike (CANNOT STOP SAFELY; "No brakes? Push it, don't ride it.")), SPOT THE MISTAKE (Pip's MY NOTES easel, one mistake: "When one
// part stops working, the whole system always stops."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); "always stops"
// struck through in red, "is likely to be affected" written under it in green (Momo says why: the bell); Pip shy through the whole fix,
// Momo and Basil arms crossed; the cream MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER
// (card 3; Momo's upside-down bike, chain off: the pedals spin round (WHIRR!), the back wheel stays still, the empty path where the chain
// should run red-traced from the front gear to the back gear; YOU +1, Pip +1; Basil: spun freely; Momo: her bell can't do the chain's job),
// MARK SENTENCE CARD 4, THE PAYOFF (back at the bay: Momo hooks the chain onto the back gear, then the front gear; then the close: she has
// turned a pedal, the back wheel spins (WHIRRR!), "Fixing a chain? Ask an adult to help."), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
const divider3 = (x) => `<path d="M${x} 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// 34: three panels: BICYCLE · HUMAN BODY · PLANT, each red-traced round its panel and labelled as it is named
function shotThree(t) { const P3 = [["BICYCLE", "sbike", "#2F6FD6"], ["HUMAN BODY", "sbody", "#C2283F"], ["PLANT", "splant", "#2E8B3A"]], xs = [320, 900, 1480], W = 270, Y0 = 420, Y1 = 1040;
  let s = `<rect width="1920" height="1080" fill="#FFF8EC"/>`;
  s += [0, 1, 2].map((i) => `<rect x="${xs[i] - W}" y="${Y0}" width="${2 * W}" height="${Y1 - Y0}" rx="30" fill="${["#E6F0FF", "#FFE9EC", "#E5F6E2"][i]}"/>`).join("");
  s += TF(320, 900, .62, bikeE01(t, { chain: 1, crank: .6 })) + TF(900, 1030, .54, bodyE5(t, { base: .7 })) + TF(1480, 940, .27, rainTreeP4(0, 0, 1));
  s += P3.map(([lab, mk, col], i) => { const a = MK(mk) - .15, x0 = xs[i] - W, x1 = xs[i] + W; return (t > a ? redTrace(`M${x0} ${Y0 + 30} Q${x0} ${Y0} ${x0 + 30} ${Y0} H${x1 - 30} Q${x1} ${Y0} ${x1} ${Y0 + 30} V${Y1 - 30} Q${x1} ${Y1} ${x1 - 30} ${Y1} H${x0 + 30} Q${x0} ${Y1} ${x0} ${Y1 - 30}Z`, clamp((t - a) / .6), 8) : "")
    + chip(t, a, xs[i], Y0 + 60, lab, 46, "#fff", col); }).join("");
  return s + chip(t, MK("sside") - .1, 760, 300, "SIDE BY SIDE: three SYSTEMS", 46, P.sun); }
// 35: the human body big (a deep blue backdrop): the heart, the lungs, the bones, the muscles and the food tube light one by one (no names)
const BODY_ORDER = [["circ", "smany", 0], ["resp", "smany", .6], ["skel", "srun", -.2], ["musc", "srun", .3], ["dig", "seat", 0]];
function shotBody(t) { const lit = {}; for (const [k, mk, d] of BODY_ORDER) lit[k] = clamp((t - MK(mk) - d) / .5); const x = 960, y = 1050, k = 1.0;
  return `<rect width="1920" height="1080" fill="#1E3F7A"/><g opacity=".15">${[0, 1, 2, 3].map((i) => `<circle cx="${250 + i * 480}" cy="${400 + 180 * (i % 2)}" r="${200}" fill="#fff"/>`).join("")}</g>`
    + TF(x, y, k, bodyE5(t, { lit, base: .35 })) + chip(t, LA("s102") + .2, 420, 300, "THE HUMAN BODY", 50, "#fff", "#C2283F")
    + chip(t, MK("smany") - .1, 420, 420, "MANY SYSTEMS", 48, P.sun) + chip(t, MK("srun") - .1, 1480, 560, "run", 46, "#fff", P.ink) + chip(t, MK("seat") - .1, 1480, 680, "eat", 46, "#fff", P.ink) + chip(t, MK("sbreathe") - .1, 1480, 800, "breathe", 46, "#fff", P.ink); }
// 38: the plant big (a sky backdrop): the rain tree with its roots showing; ROOTS · STEM (TRUNK) · LEAVES lit and labelled
function shotPlant(t) { const x = 860, y = 880, k = .62;
  return `<rect width="1920" height="1080" fill="#BFE6FF"/><rect x="0" y="${y - 20}" width="1920" height="${1100 - y}" fill="#7A5A3C"/><rect x="0" y="${y - 30}" width="1920" height="16" fill="#6DB548"/>`
    + `<path d="M${x - 40} ${y} Q${x - 160} ${y + 50} ${x - 280} ${y + 140} M${x + 40} ${y} Q${x + 180} ${y + 60} ${x + 300} ${y + 130} M${x} ${y + 10} Q${x - 24} ${y + 90} ${x - 16} ${y + 170} M${x - 24} ${y + 10} Q${x - 100} ${y + 100} ${x - 130} ${y + 180} M${x + 24} ${y + 10} Q${x + 90} ${y + 90} ${x + 140} ${y + 170}" stroke="#C9A27A" stroke-width="14" fill="none" stroke-linecap="round"/>`
    + TF(x, y, k, rainTreeP4(0, 0, 1))
    + (t > MK("sroots") - .1 ? redTrace(`M${x - 280} ${y + 140} Q${x - 160} ${y + 50} ${x - 40} ${y} M${x + 40} ${y} Q${x + 180} ${y + 60} ${x + 300} ${y + 130}`, clamp((t - MK("sroots") + .1) / .5), 8) : "")
    + (t > MK("sstem") - .1 ? redTrace(`M${n2(x - 64 * k)} ${y} L${n2(x - 36 * k)} ${n2(y - 290 * k)} M${n2(x + 64 * k)} ${y} L${n2(x + 36 * k)} ${n2(y - 290 * k)}`, clamp((t - MK("sstem") + .1) / .4), 8) : "")
    + (t > MK("sleaves") - .1 ? redTrace(`M${n2(x - 900 * k)} ${n2(y - 330 * k)} Q${n2(x - 760 * k)} ${n2(y - 700 * k)} ${n2(x - 300 * k)} ${n2(y - 790 * k)} Q${x} ${n2(y - 850 * k)} ${n2(x + 300 * k)} ${n2(y - 790 * k)} Q${n2(x + 760 * k)} ${n2(y - 700 * k)} ${n2(x + 900 * k)} ${n2(y - 330 * k)}`, clamp((t - MK("sleaves") + .1) / .6), 8) : "")
    + partTag(t, MK("sroots") - .1, 300, 960, "ROOTS", "", "#8A5A2B", x - 250, y + 120, { size: 48 })
    + partTag(t, MK("sstem") - .1, 1440, 760, "STEM (TRUNK)", "", "#6B4A33", n2(x + 50 * k), n2(y - 150 * k), { size: 46 })
    + partTag(t, MK("sleaves") - .1, 1500, 540, "LEAVES", "", "#2E8B3A", n2(x + 560 * k), n2(y - 640 * k), { size: 48 })
    + chip(t, LA("s103") + .2, 620, 150, "A PLANT is a system too", 44, P.sun) + chip(t, MK("sjob") - .1, 1300, 990, "each part has a JOB", 42, "#fff", P.ink); }
// 39: WITHOUT A BELL | WITHOUT BRAKES: two bikes with no rider (a dark purple backdrop)
function shotTwoBikes(t) { const a = LA("s104");
  return `<rect width="1920" height="1080" fill="#2E2457"/><rect x="40" y="420" width="900" height="620" rx="30" fill="#3E3275"/><rect x="980" y="420" width="900" height="620" rx="30" fill="#3E3275"/>`
    + TF(490, 990, .9, noBellBike01(t)) + TF(1430, 990, .9, noBrakeBike01(t)) + chip(t, a, 490, 480, "WITHOUT A BELL", 48, "#fff", "#5B3FD6") + chip(t, a + .3, 1430, 480, "WITHOUT BRAKES", 48, "#fff", "#C2410C")
    + chip(t, MK("sstops") - .1, 700, 300, "one part STOPS WORKING", 48, P.sun) + `<path d="M960 440 V1020" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`; }
// 40: Momo beside the bell-less bike (a warm backdrop), the bike rolling on (STILL MOVES · LESS SAFE)
function shotNoBell(t) { const cr = (t - LA("s105")) * 1.4, sh = BK.r1 * cr;
  return `<rect width="1920" height="1080" fill="#FFD9A8"/><rect x="0" y="960" width="1920" height="120" fill="#D2CABB"/><path d="M0 960 H1920" stroke="#A39B8C" stroke-width="6"/>`
    + TF(1230, 960, 1.35, MB01(bikeP4(t, { chain: 1, crank: cr, sh, bell: 0, brakes: 1, stand: false, blur: .5 })))
    + `<path d="M520 640 h-120 M540 720 h-160 M520 800 h-120" stroke="${P.ink}" stroke-width="10" stroke-linecap="round" opacity=".3" transform="translate(180 0)"/>`
    + stageCast("momo", 300, 1050, 430, t, { look: 3, poses: [[0, "pointing"], [LB("s105") - .6, "sit"]] })
    + chip(t, MK("smoves") - .1, 1180, 260, "STILL MOVES", 50, "#fff", "#1F8A4C") + chip(t, MK("ssafe") - .1, 1180, 370, "LESS SAFE", 50, "#fff", "#C2410C") + say("s105", 700, 300, t, { maxW: 560 }); }
// 41: Pip beside the brakeless bike (a cool blue backdrop), the cable hanging loose (CANNOT STOP SAFELY; the small print)
function shotNoBrake(t) { return `<rect width="1920" height="1080" fill="#BFD8F2"/><rect x="0" y="960" width="1920" height="120" fill="#AFC6D8"/>`
    + TF(700, 960, 1.35, noBrakeBike01(t)) + stageCast("pip", 1620, 1050, 420, t, { flip: true, look: -3, poses: [[0, "pointing"]] })
    + chip(t, MK("sbrakes") - .1, 700, 250, "NO BRAKES", 50, "#fff", "#C2410C") + chip(t, MK("sstop") - .1, 700, 360, "CANNOT STOP SAFELY", 48, P.sun)
    + LAB(T(700, 1040, "No brakes? Push it, don't ride it.", 36, P.ink, { w: 600 })) + say("s106", 1240, 420, t, { maxW: 520 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["three-systems"], scene: "side", label: "INSERT: side by side: BICYCLE · HUMAN BODY · PLANT, three panels, each red-traced and labelled", render: (t) => shotThree(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["human-body"], scene: "side", label: "INSERT: the human body panel big: the heart, lungs, bones, muscles and food tube lighting one by one (no system names)", render: (t) => shotBody(t) + HUD(t) },
  { t0: gapCut("m103", "s103"), kind: "INS", subj: ["plant"], scene: "side", label: "INSERT: the plant big: the rain tree, ROOTS · STEM (TRUNK) · LEAVES lit and labelled", render: (t) => shotPlant(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["two-bikes"], scene: "side", label: "INSERT: side by side: WITHOUT A BELL | WITHOUT BRAKES, two bikes with no rider", render: (t) => shotTwoBikes(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "MED", subj: ["momo", "no-bell"], scene: "side", label: "MEDIUM: Momo beside the bike with no bell: STILL MOVES · LESS SAFE", render: (t) => shotNoBell(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "MED", subj: ["pip", "no-brakes"], scene: "side", label: "MEDIUM: Pip beside the bike with no brakes (the cable hanging loose): CANNOT STOP SAFELY", render: (t) => shotNoBrake(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelE01(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#5B3FD6", { a: "start", ls: 4 })
    + [["1", "A system is made up of", "different parts."], ["2", "When one part stops working,", "the whole system always stops."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 70}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 300, 1080, 320, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vdp4", [wx, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 36, keys, x }) + OP(a, TF(x - tw(L.text, 36, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, pre = "the whole system ", wp = tw(pre, z, 700, f), wb = tw("always stops", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="460" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, "When one part stops working,") + row(-470, -100, pre) + row(-470 + wp, -100, "always stops", "#8E86A8") + `<path d="M${n2(-476 + wp)} -116 H${n2(-464 + wp + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -10, "is likely to be affected.", "#1F8A4C", 52) + T(430, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easelE01(t, { lit: noteLit(t) })) + stageCast("pip", 480, 1350, 900, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelE01(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1092, 310, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'always stops' struck through in red; the green 'is likely to be affected' written under it; Momo says why (the bell)", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1140, 1190, .78, easelE01(t, { lit: [0, 0], ...fixState(t) })) + stageCast("momo", 220, 1080, 340, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 300, 280, t, { maxW: 440, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(560, 640, .84, fixedCard())) + stageCast("pip", 1340, 1380, 1080, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Momo arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easelE01(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["likely", "affected"], 960)
      + stageCast("basil", 250, 900, 360, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("momo", 1730, 900, 340, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 700, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelE01(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("basil", 1160, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: Momo's upside-down bike, chain off, close (a sky-blue backdrop): the pedals spin round (WHIRR!), the back wheel stays still (STAYS
// STILL); the empty path where the chain should run red-traced from the front gear to the back gear
function shotAnsBike(t, o = {}) { const x = 940, y = 1030, k = 1.6, a = MK("aspin") - .3, cr = .6 + Math.max(0, t - a) * 7 * ss(a, a + .5, t), rw = udPt(BK.RA), fg = udPt(BK.BB), pd = Math.min(1, Math.max(0, t - a) * 2);
  const P2t = udPt(BIKELOOP.P2t), P1t = udPt(BIKELOOP.P1t), P1b = udPt(BIKELOOP.P1b), P2b = udPt(BIKELOOP.P2b), sp = (p) => `${n2(x + k * p[0])} ${n2(y + k * p[1])}`;
  let s = `<rect width="1920" height="1080" fill="#BFE3F5"/><rect x="0" y="${y + 20}" width="1920" height="${1080 - y}" fill="#D2CABB"/>` + TF(x, y, k, matE01(1000) + bikeUD01(t, { chain: 0, crank: cr, pedalBlur: .6 * pd }));
  if (o.bare) return s;
  s += t > MK("achain") - .1 ? redTrace(`M${sp(P2t)} L${sp(P1t)} M${sp(P1b)} L${sp(P2b)}`, clamp((t - MK("achain") + .1) / .8), 9) : "";
  s += chip(t, MK("aspin") - .1, 430, 260, "the PEDALS SPIN", 48, P.sun) + chip(t, MK("astill") - .1, 1150, 300, "the back wheel STAYS STILL", 44, "#fff", "#C2410C")
    + LAB(t > MK("astill") - .1 ? `<path d="M1150 330 L${n2(x + k * rw[0])} ${n2(y + k * (rw[1] - 120))}" stroke="${P.ink}" stroke-width="5" opacity="${n2(clamp((t - MK("astill") + .1) / .3))}"/>` : "")
    + chip(t, MK("ajoins") - .2, 1500, 760, "the CHAIN joins them", 46, "#fff", TRACE_RED)
    + sfxWord(t, MK("aspin") + .1, 420, 520, "WHIRR!", { size: 84, d: 1.3, rot: -7 });
  return s; }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (pedals spin, wheel still) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("athree") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-bike"], scene: "answer", label: "INSERT: Momo's upside-down bike, chain off: the pedals spin (WHIRR!), the back wheel stays still; the chain's empty path red-traced", render: (t) => shotAnsBike(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 370, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: and nothing got stuck. The pedals spun freely! (oops, then a grin)",
    render: (t) => bayCU(1700) + floorTop(1000) + stageCast("basil", 1300, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "oops"], [MK("afreely") - .2, "laughing"]] }) + say("a104", 640, 300, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: my shiny bell can't do the chain's job! (oops, then a grin)",
    render: (t) => bayCU(1150) + floorTop(1000) + stageCast("momo", 600, 1430, 1180, t, { look: 2, poses: [[0, "oops"], [MK("ajob") - .1, "sit"]] }) + say("a105", 1260, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back at the bicycle bay: Momo hooks the chain onto the back gear, then along to the front gear (the bay wide, her pointing paw at the back
   gear); then the close: she has turned a pedal and the back wheel spins (WHIRRR!): "So THAT's how! Chain on, and the back wheel spins. Every
   part has a job!". A wide, then a close: a real change of shot, never one long hold. */
const hookU = (t) => clamp((t - MK("yhook") - .1) / 1.6);
function shotPayoff(t) { const c = stageCam(...WCAM), g = udPt(BK.RA), [gx, gy] = camPt(c, [BY.x + BY.k * g[0], BY.y + BY.k * (g[1] + 34)]), h = 330 * c[0], k = h * (SIZE_K.momo || 1) / 605.2, u = hookU(t);
  const px = gx + 30, py = gy + 26, mx = px + 227 * k, my = py + 361 * k;
  return bayWide(t, { bike: { chain: u }, momo: 0, px: 900, bx: 650, pp: [[0, "surprised"]], bp: [[0, "sit"]], po: { flip: false, look: 3 }, bo: { flip: false, look: 3 } })
    + stageCast("momo", mx, my, h, t, { flip: true, poses: [[0, "pointing"]], look: -2, keepPose: true, noreact: true })
    + (u < .98 ? OP(1 - ramp(t, MK("yhook") + 1.5, .25), chainAlong([[px, py], [lerp(px, gx, .5), lerp(py, gy, .5) + 30], [gx, gy]], 9.4 * BY.k * c[0], 7 * BY.k * c[0] + 2)) : "")
    + chipA(t, MK("yhook") + .3, 760, 260, "the CHAIN goes back on", 46, P.sun) + LOGO(t); }
function shotPayoffCU(t) { const x = 1080, y = 900, k = 1.25, a = LA("y101") - .2, cr = .6 + Math.max(0, t - a) * 3.2 * ss(a, a + .5, t), rw = udPt(BK.RA);
  return bayCU(1500, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>` + floorTop(780)
    + TF(x, y, k, matE01(1000) + bikeUD01(t, { chain: 1, crank: cr, blur: clamp((t - a) / 1.2) * .8 }))
    + stageCast("momo", 330, 1080, 520, t, { look: 3, achieved: true, poses: [[0, "pointing"], [MK("yspins") - .1, "cheer"], [MK("yspins") + 1.2, "sit"]] })
    + sfxWord(t, MK("yspins") - .1, 1640, 800, "WHIRRR!", { size: 62, d: 1.4, rot: 8 })
    + chipA(t, MK("ychain") - .1, 1180, 960, "CHAIN ON: the back wheel SPINS", 44, P.sun)
    + LAB(T(1180, 1050, "Fixing a chain? Ask an adult to help.", 34, P.ink, { w: 600 })) + say("y101", 820, 300, t, { maxW: 680 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "bike-chain-on", "bay"], scene: "payoff", label: "WIDE (the payoff): back at the bicycle bay, Momo hooks the chain onto the back gear, then the front gear", render: (t) => shotPayoff(t) },
  { t0: LA("y101") - .3, kind: "CU", subj: ["momo", "wheel-spins"], scene: "payoff", label: "CLOSE-UP: Momo has turned a pedal: the back wheel spins (WHIRRR!): So THAT's how!", render: (t) => shotPayoffCU(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Basil pops big into his teal disc
   and says "Say it with me!", then the card alone, read by Basil (lib.js markCard), held about 2.5 s. Card 1 after the bell line, card 2
   after "We say they interact.", card 3 after the human-body line, card 4 after the answer. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [1, 6, 7, 14], bgc: "#1F5A6E", size: 58, set: "whole" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [6, 11, 12, 13], bgc: "#5A3A8A", size: 58, others: ["pip", "momo"], set: "gear" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [7, 8, 10, 11], bgc: "#B0451F", size: 62, set: "three" },
  { sid: "m4s", id: "m104", who: "basil", disc: P.basil, keyAt: [0, 1, 2, 6, 7, 8, 9, 10], bgc: "#2F5FA8", size: 62, others: ["pip", "momo"], set: "ans" }];
const MSFOOT = "Primary 4 Science · Systems · What is a system?";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "whole" ? shotWhole(t, { bare: 1 }) : m.set === "gear" ? shotGearPull(t, { bare: 1 }) : m.set === "three" ? shotThree(t) : shotAnsBike(t, { bare: 1 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "ride", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_parts", "hk_function"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#E8642A"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_work_together", "hk_interact"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1170, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1430, 1070, 345, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1690, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 860, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 1 (TheOneApp spell-words.js: system, parts, function,
   work together, interact), spelt the same; = script.py KEYWORDS (the read-along), in the order first said: SYSTEM and PARTS (z102, the whole
   bicycle), FUNCTION (z103, the pedals and the front gear), WORK TOGETHER and INTERACT (r108, back to size, the bicycle turning). Each pops
   where the shot keeps a space free (o.at), with the chime. */
[["SYSTEM", "kwsystem", { at: [1000, 240], size: 100 }], ["PARTS", "kwparts", { at: [1000, 240], size: 100 }], ["FUNCTION", "kwfunction", { at: [560, 330], size: 96 }],
 ["WORK TOGETHER", "kwwork", { at: [760, 290], size: 86 }], ["INTERACT", "kwinteract", { at: [760, 290], size: 96 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_system", "hk_parts", "hk_function", "hk_work_together", "hk_interact");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_SIDE().slice(0, 2), ...msCard(2, MK("card3") + .05), ...SH_SIDE().slice(2), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
