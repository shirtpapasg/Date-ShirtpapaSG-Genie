// s3.js: P5 EP6 Explained: SIDE BY SIDE (a fair test on light: TABLE (LIGHT) vs CUPBOARD (DARK), five green beans on damp cotton wool each;
// CONSTANT VARIABLES (KEPT THE SAME): type of seed, amount of water, temperature; CHANGED VARIABLE: light; MEASURED VARIABLE: the number of seeds
// that germinate; A FEW DAYS LATER: both plates germinated (the dark ones pale, longer), red traces; Momo: even in the dark?!; LIGHT NOT NEEDED;
// MARK SENTENCE CARD 2 (card 1 sits after the ride in s2's beats)), SPOT THE MISTAKE (Basil's MY NOTES easel, one mistake: "My fair test changes
// the light and the water."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); "the light and the water." struck through in red,
// "only the light." written under it in green (Heart says why); Basil shy through the whole fix, Pip and Momo arms crossed; the cream MARK
// SENTENCE strip (Pip reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2 ONLY PLATE X; plate X germinated with
// WATER, AIR, WARMTH vs plate Y unchanged, NO WATER; YOU +1, Basil +1; Momo; Pip and a bowl of taugeh; MARK SENTENCE CARD 3), THE PAYOFF (days
// later Momo opens the classroom cupboard: her beans on damp cotton wool, in the dark, have germinated (SPROING!)), THE CLOSE, the KEY-WORD
// SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// the two grounds (1920 x 1300 worlds): the table in the sunny classroom | the shelf inside the dark cupboard
const tableLit = (t, g = 0, o = {}) => outside56(0, 0, 1920, 760) + `<rect width="1920" height="760" fill="none" stroke="#fff" stroke-width="40"/><path d="M0 760 H1920 V1300 H0Z" fill="#CFE3D8"/><path d="M200 0 L1700 0 L1400 1300 L-200 1300Z" fill="#FFF6B8" opacity=".25"/>`
  + TF(960, 930, 1.8, table56(1100)) + TF(960, 840, 3.0, plate56(t, { wet: o.dry ? 0 : 1, g, pale: false }));
const cupDark = (t, g = 0) => `<rect width="1920" height="1300" fill="url(#e56Inside)"/><rect x="0" y="0" width="90" height="1300" fill="url(#e56Steel)"/><rect x="1830" y="0" width="90" height="1300" fill="url(#e56Steel)"/><rect x="90" y="380" width="1740" height="22" fill="#3A3456"/>`
  + `<rect x="90" y="1000" width="1740" height="40" fill="#4A4468"/><rect x="90" y="1040" width="1740" height="260" fill="#221D38"/>` + TF(960, 940, 3.0, plate56(t, { wet: 1, g, pale: true, L: 1.15 }));
// 33: side by side: TABLE (LIGHT) vs CUPBOARD (DARK)
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 330, 880, 600, tableLit(t), "sbs56a") + panel(980, 330, 880, 600, cupDark(t), "sbs56b")
  + chip(t, SCN.side.t0 + .1, 560, 120, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("sfair") - .1, 600, 230, "a FAIR TEST on light", 46, "#fff", P.ink)
  + chip(t, MK("stable") - .1, 500, 990, "TABLE (LIGHT)", 46, P.sun, P.ink) + chip(t, MK("scup") - .1, 1420, 990, "CUPBOARD (DARK)", 46, "#fff", "#2B2147"); }
// 34: CONSTANT VARIABLES (KEPT THE SAME): type of seed, amount of water, temperature, each the same on both plates (cream ground)
const cyl56 = () => `<rect x="-26" y="-80" width="52" height="150" rx="6" fill="#E9F6FF" stroke="#4A88B8" stroke-width="5"/><rect x="-22" y="-10" width="44" height="76" fill="#5FB4EA" opacity=".8"/>` + [-50, -20, 10, 40].map((y) => `<path d="M-26 ${y} h14" stroke="#4A88B8" stroke-width="4"/>`).join("");
const CONST56 = [["TYPE OF SEED", "ss1", (t) => TF(0, 0, 2.2, smallBean56(0, 0, -12, 0, false))], ["AMOUNT OF WATER", "ss2", () => cyl56()], ["TEMPERATURE", "ss3", () => TF(0, -6, 1.1, needIcon56("warmth"))]];
function shotConst(t) { let s = plainBackdrop({ c0: "#FFFBEF", c1: "#EADBB8" }) + chip(t, LA("s102") - .2, 640, 150, "KEPT THE SAME on both plates", 46, "#fff", P.ink);
  CONST56.forEach(([lab, m, ic], i) => { const y = 380 + i * 175, t0 = MK(m) - .1; if (t < t0) return; const k = spring(t, t0, .4);
    s += LAB(TF(330, y, k, `<g filter="url(#dropS)"><circle r="72" fill="#fff" stroke="${P.ink}" stroke-width="5"/></g>` + ic(t)) + TF(490, y, k, T(0, 26, "=", 90, "#2F7A3A")) + TF(650, y, k, `<g filter="url(#dropS)"><circle r="72" fill="#fff" stroke="${P.ink}" stroke-width="5"/></g>` + ic(t)) + TF(1010, y, k, tpill(0, 0, lab, 44, "#2F7A3A", "#fff", { w: 700 }))); });
  return s + chip(t, MK("sonly") - .1, 1560, 620, "only the LIGHT is different", 40, P.sun); }
// 35: CHANGED VARIABLE: LIGHT · MEASURED VARIABLE: the number of seeds that germinate (navy ground)
function shotChanged(t) { const c = MK("kwchg"), m = MK("kwmeas");
  return `<rect width="1920" height="1080" fill="#1E2A50"/><g opacity=".12">${[...Array(6)].map((_, i) => `<circle cx="${200 + i * 330}" cy="${n2(560 + 300 * Math.sin(i * 2.1))}" r="${130 + 50 * (i % 3)}" fill="#fff"/>`).join("")}</g>`
    + LAB(TF(330, 580, 1, lightIcon56()) + TF(600, 580, 1, darkIcon56())) + T(330, 720, "TABLE", 34, "#FFE9A0") + T(600, 720, "CUPBOARD", 34, "#C9C2E8")
    + chip(t, c + 2.4, 470, 800, "CHANGED VARIABLE:", 40, P.sun) + chip(t, c + 2.5, 470, 890, "light", 46, "#fff", P.ink)
    + LAB(TF(1330, 680, .8, plate56(t, { wet: 1, g: .85 }))) + chip(t, m + 2.4, 1330, 800, "MEASURED VARIABLE:", 40, "#06D6A0", P.ink) + chip(t, m + 2.5, 1330, 890, "the number of seeds that germinate", 38, "#fff", P.ink); }
// 36: A FEW DAYS LATER: both plates germinated (a warm wooden ground, the plates big; the dark ones pale and longer); red traces round the sprouts
function shotLater(t) { const a = MK("sboth") - .1; let s = `<rect width="1920" height="1080" fill="url(#e56Wood)"/><g opacity=".18">${[...Array(9)].map((_, i) => `<path d="M0 ${120 * i + 40} Q960 ${120 * i + 70} 1920 ${120 * i + 30}" stroke="#7E4F27" stroke-width="6" fill="none"/>`).join("")}</g>`
    + TF(520, 840, 1.5, plate56(t, { wet: 1, g: 1 })) + TF(1240, 840, 1.5, plate56(t, { wet: 1, g: 1, pale: true, L: 1.15 }));
  if (t > a) [[520, 1.5, false], [1240, 1.5, true]].forEach(([x, k, pale]) => { s += TF(x, 840, 1, redTrace(ell53(0, -k * (pale ? 110 : 80), k * 200, k * (pale ? 100 : 74)), clamp((t - a) / .8), 8, 1)); });
  return s + `<g transform="translate(40 60)">${tpill(330, 60, "A FEW DAYS LATER", 54, "#fff", P.ink)}</g>` + chip(t, a + .2, 520, 1020, "TABLE: germinated", 40, P.sun) + chip(t, a + .35, 1240, 1020, "CUPBOARD: germinated", 40, "#fff", "#2B2147"); }
// 37 CU: Momo surprised, the dark cupboard soft behind
function shotMomoDark(t) { return `<g filter="url(#stB6)">${cupDark(t, 1).replace('height="1300"', 'height="1080"')}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".05"/>`
  + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"]] }) + say("s105", 620, 300, t, { maxW: 620 }); }
// 38: the cupboard plate close (dark ground): all five germinated, pale, longer shoots; LIGHT NOT NEEDED
function shotNoLight(t) { const a = MK("sneed") - .1; return `<rect width="1920" height="1080" fill="url(#e56Inside)"/><rect x="0" y="880" width="1920" height="200" fill="#221D38"/><path d="M0 880 H1920" stroke="#4A4468" stroke-width="20"/>`
  + TF(760, 860, 2.0, plate56(t, { wet: 1, g: 1, pale: true, L: 1.2 })) + chip(t, LA("s106") - .1, 760, 150, "even in the DARK: all five germinated", 42, "#fff", "#2B2147")
  + partTag(t, a, 1500, 640, "LIGHT NOT NEEDED", "for germination", "#C2410C", 1010, 660, { size: 50 }) + chip(t, LA("s106") + .6, 1500, 880, "pale, LONGER shoots", 38, P.sun); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["table-vs-cupboard"], scene: "side", label: "INSERT: side by side: TABLE (LIGHT) vs CUPBOARD (DARK): five green beans on damp cotton wool on each plate", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["constant"], scene: "side", label: "INSERT: CONSTANT VARIABLES (KEPT THE SAME): TYPE OF SEED · AMOUNT OF WATER · TEMPERATURE (chips)", render: (t) => shotConst(t) + HUD(t) },
  { t0: kwCut("s102", "s103", "kwconst"), kind: "INS", subj: ["changed-measured"], scene: "side", label: "INSERT: CHANGED VARIABLE: LIGHT · MEASURED VARIABLE: NUMBER OF SEEDS THAT GERMINATE (chips)", render: (t) => shotChanged(t) + HUD(t) },
  { t0: kwCut("s103", "s104", "kwmeas"), kind: "INS", subj: ["few-days-later"], scene: "side", label: "INSERT: A FEW DAYS LATER: both plates have germinated (red traces round the roots and shoots)", render: (t) => shotLater(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: even in the dark cupboard?! (surprised)", render: (t) => shotMomoDark(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["dark-plate"], scene: "side", label: "INSERT: the cupboard plate close: pale, longer shoots, all five germinated; LIGHT NOT NEEDED (label)", render: (t) => shotNoLight(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelB56(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#1F7A6A", { a: "start", ls: 4 })
    + [["1", "Seeds germinate when water,", "air and warmth are present."], ["2", "My fair test changes", "the light and the water."], ["3", "Light is not needed for the", "germination of seeds."]].map(([n, a, b], i) => { const y = 345 + i * 140;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 62, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 260, 1080, 300, t, { look: 2, poses: [[0, "worried"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("class56", [wx, 640], 1.6, [960, 540], { blur: 5 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 30, keys, x }) + OP(a, TF(x - tw(L.text, 30, 700, "Atkinson Hyperlegible") / 2 + 60, y - 52, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Basil's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("the light and the water.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, "My fair test changes") + row(-470, -100, "the light and the water.", "#8E86A8") + `<path d="M-476 -116 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, 0, "only the light.", "#1F8A4C", 50) + T(430, 120, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelB56(t, { lit: noteLit(t) })) + stageCast("basil", 470, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (two small plates: one dry on the table, one damp in a cupboard), then line 3 lit (a dark cupboard with sprouts); Basil small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelB56(t, { lit: noteLit(t) })) + stageCast("basil", 1700, 1092, 300, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + say("n102b", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'the light and the water.' struck through in red; 'only the light.' in green under it (Heart says why); Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelB56(t, { lit: [0, 0], ...fixState(t) })) + stageCast("basil", 1690, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops), the corrected line beside him",
    render: (t) => classCU(260, 560, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>` + LAB(TF(1450, 770, .64, fixedCard())) + stageCast("basil", 570, 1440, 1080, t, { look: 2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 860, .46, easelB56(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["only", "one", "variable", "changed."], 960)
      + stageCast("pip", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1470, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1720, 900, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 190, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelB56(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 50: side by side: PLATE X germinated (in the cupboard: WATER ✓ AIR ✓ WARMTH ✓) vs PLATE Y unchanged (on the sunny sill, dry: NO WATER)
const sillLit = (t) => outside56(0, 0, 1920, 900) + `<rect width="1920" height="900" fill="none" stroke="#fff" stroke-width="40"/><path d="M0 860 H1920 V1300 H0Z" fill="url(#e56Sill)"/><path d="M0 860 H1920" stroke="#B89A66" stroke-width="10"/>` + TF(960, 1000, 2.2, plate56(t, { wet: 0, tag: "Y" }));
const cupX = (t) => cupDark(t, 1) + TF(1530, 520, 2.2, `<path d="M0 -10 V-110" stroke="#8A6A3A" stroke-width="6"/><g transform="translate(0 -150)"><rect x="-46" y="-42" width="92" height="84" rx="14" fill="#fff" stroke="${INK56}" stroke-width="6"/>${T(0, 22, "X", 64, "#3A2F8A")}</g>`);
function shotXY(t) { const ax = MK("ax") - .1, ay = MK("ay") - .1;
  return `<rect width="960" height="1080" fill="url(#e56Inside)"/><rect x="0" y="0" width="50" height="1080" fill="url(#e56Steel)"/><rect x="50" y="220" width="910" height="16" fill="#3A3456"/><rect x="50" y="790" width="910" height="30" fill="#4A4468"/><rect x="50" y="820" width="910" height="260" fill="#221D38"/>`
    + TF(470, 690, 1.55, plate56(t, { wet: 1, g: 1, pale: true, L: 1.1, tag: "X" }))
    + `<clipPath id="ans56b"><rect x="960" width="960" height="1080"/></clipPath><g clip-path="url(#ans56b)">${outside56(960, 0, 960, 760)}<rect x="960" width="960" height="760" fill="none" stroke="#fff" stroke-width="30"/><path d="M960 700 H1920 V1080 H960Z" fill="url(#e56Sill)"/><path d="M960 700 H1920" stroke="#B89A66" stroke-width="8"/><path d="M1100 0 L1800 0 L1700 1080 L960 1080Z" fill="#FFF6B8" opacity=".2"/></g>`
    + TF(1460, 700, 1.55, plate56(t, { wet: 0, tag: "Y", tagL: 1 })) + `<path d="M960 0 V1080" stroke="${P.ink}" stroke-width="12"/>`
    + chip(t, LA("a102") - .1, 480, 880, "PLATE X: germinated", 46, "#fff", "#2F7A3A") + chip(t, ax, 480, 980, "WATER ✓  AIR ✓  WARMTH ✓", 40, P.sun)
    + chip(t, ay, 1440, 880, "PLATE Y: unchanged", 46, "#fff", "#C2410C") + chip(t, MK("anow") - .1, 1440, 980, "light, but NO WATER", 40, "#fff", "#C2410C"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (only plate X) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["x-vs-y"], scene: "answer", label: "INSERT: side by side: PLATE X germinated (WATER ✓ AIR ✓ WARMTH ✓) vs PLATE Y unchanged (NO WATER)", render: (t) => shotXY(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 370, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 390, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: -3 }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: sunshine isn't on the list. Water is! (realising)",
    render: (t) => `<g filter="url(#stB6)">${outside56(0, 0, 1920, 1080)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".1"/>` + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("awater") - .3, "pointing"]] }) + say("a104", 620, 300, t, { maxW: 620 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip", "taugeh"], scene: "answer", label: "CLOSE-UP: Pip pleased beside a bowl of taugeh: and the taugeh grew in the dark. It all fits.",
    render: (t) => `<rect width="1920" height="1080" fill="#E6F2DA"/><g opacity=".45">${[...Array(8)].map((_, i) => `<circle cx="${n2(200 + h56x(i, 41) * 1600)}" cy="${n2(120 + h56x(i, 42) * 600)}" r="${n2(70 + 50 * h56x(i, 43))}" fill="#fff"/>`).join("")}</g><rect y="900" width="1920" height="180" fill="url(#e56Wood)"/><path d="M0 900 H1920" stroke="#7E4F27" stroke-width="8"/>`
      + LAB(TF(1400, 820, 1.15, taugeh56(t))) + chipA(t, LA("a105") + .6, 1400, 1012, "TAUGEH: grown in the dark", 42, "#fff", P.ink)
      + stageCast("pip", 560, 1430, 1160, t, { look: 2, achieved: true, poses: [[0, "pointing"], [MK("afits") - .3, "cheer"], [LB("a105") + .4, "sit"]] }) + say("a105", 1300, 260, t, { maxW: 620 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Days later, in the same classroom: Momo opens the classroom cupboard; inside, in the dark, her plate now on DAMP cotton wool: the beans have
   germinated, little roots and pale shoots (SPROING!). A short WIDE, then the MEDIUM (the script's shot 56). */
const payPlate = (t, g) => TF(0, -10, .62, plate56(t, { wet: 1, g, pale: true, L: 1.1 }));
function shotPayWide(t) { const u = clamp((t - SCN.payoff.t0 - .1) / .6), g = clamp((t - MK("ysprout")) / .5);
  return classW() + TF(200, 990, 1, cupboard56({ open: u, inner: payPlate(t, .4 + .6 * g) })) + TF(1700, 776, .4, bottle56())
    + stageCast("momo", 640, 1064, 380, t, { flip: true, poses: [[0, "surprised"], [MK("ysprout") + .2, "cheer"], [MK("ysprout") + 1.3, "sit"]], achieved: true, look: -3 })
    + stageCast("pip", 1080, 1060, 330, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1330, 1062, 360, t, { flip: true, poses: [[0, "surprised"]], look: -3 })
    + chipA(t, SCN.payoff.t0 + .15, 960, 120, "DAYS LATER", 54, "#fff", P.ink) + sfxWord(t, MK("ysprout") + .1, 640, 330, "SPROING!", { size: 72, d: 1.5, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { return classCU(300, 700, 1.8, 5) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".08"/>` + TF(560, 1240, 1.35, cupboard56({ open: 1, inner: payPlate(t, 1) }))
  + stageCast("momo", 1300, 1200, 720, t, { flip: true, achieved: true, poses: [[0, "cheer"], [LA("y101") + 1.6, "pointing"]], look: -2 })
  + chipA(t, MK("ywater") - .1, 560, 160, "DAMP cotton wool, in the DARK", 40, "#fff", P.ink) + chipA(t, MK("ysun") - .1, 560, 250, "germinated!", 46, P.sun) + say("y101", 1300, 180, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "cupboard"], scene: "payoff", label: "WIDE (the payoff): days later, Momo opens the classroom cupboard: her beans have germinated in the dark (SPROING!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "cupboard-plate"], scene: "payoff", label: "MEDIUM (the payoff): Momo happy at the open cupboard: her plate on damp cotton wool, the beans germinated, roots and shoots", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Momo pops big into her coral disc
   and says "Say it with me!", then the card alone, read by Momo (lib.js markCard), held about 2.5 s. Card 1 after the ride, card 2 after the
   side by side, card 3 after the answer. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [0, 4, 5], bgc: "#7A5A12", size: 60, set: "leaves" },   /* the teacher, 1 Dec: read by the buddy who learnt it (Pip saw the seed leaves shrink) */
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [0, 1, 2, 3, 6], bgc: "#2B2A5E", size: 64, others: ["pip", "basil"], set: "dark" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [1, 3, 4, 6], bgc: "#1F5A3A", size: 60, set: "xy" }];
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: germination";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "leaves" ? seedLeaves(t, { cast: false }) : m.set === "dark" ? `<rect width="1920" height="1080" fill="url(#e56Wood)"/>` + TF(1000, 840, 1.5, plate56(t, { wet: 1, g: 1 })) + TF(1600, 840, 1.5, plate56(t, { wet: 1, g: 1, pale: true, L: 1.15 })) : `<rect width="1920" height="1080" fill="#3A2A58"/>` + panel(60, 300, 880, 600, cupX(t), "msx56") + panel(980, 300, 880, 600, sillLit(t), "msy56")}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 3 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 3, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_warmth", "hk_changed_variable"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_measured_variable", "hk_constant_variables"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P5 spelling list 6 (TheOneApp spell-words.js: germination, warmth,
   changed variable, measured variable, constant variables, seed leaves), spelt the same. Each pops where the script's shelf note puts it, in
   the order first said there: GERMINATION (z102), WARMTH (z106), SEED LEAVES (r103, in the ride: that shot keeps the shelf in so the pill
   lands), CONSTANT VARIABLES (s102), CHANGED VARIABLE and MEASURED VARIABLE (s103); the read-along (script.py KEYWORDS) is in the script's
   order (lib.js stands the pills in the order Heart reads them). Each pops where the shot keeps a space free (o.at), with the chime. */
[["GERMINATION", "kwgerm", { at: [900, 960], size: 84 }], ["WARMTH", "kwwarm", { at: [1440, 880], size: 84 }], ["SEED LEAVES", "kwseed", { at: [960, 200], size: 84 }],
 ["CONSTANT VARIABLES", "kwconst", { at: [960, 960], size: 70 }], ["CHANGED VARIABLE", "kwchg", { at: [620, 300], size: 70 }], ["MEASURED VARIABLE", "kwmeas", { at: [1000, 960], size: 70 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_germination", "hk_warmth", "hk_seed_leaves", "hk_constant_variables", "hk_changed_variable", "hk_measured_variable");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 210, gap: 118, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_SIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
