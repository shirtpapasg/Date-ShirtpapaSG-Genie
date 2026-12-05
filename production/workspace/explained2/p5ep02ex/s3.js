// s3.js: P5 EP2 Explained: SIDE BY SIDE (SPERM (tiny: a head and a long tail) vs EGG (much bigger, round), to scale, red-traced and labelled;
// Momo: the sperm has a tail to swim; the STOMACH (a P4 digestive outline, DIGESTS FOOD) vs the WOMB (the approved female diagram); the WOMB
// lit, WEEKS -> ABOUT 9 MONTHS (no picture of a baby); NOT FERTILISED (the hens' egg under the lamp: no chick) vs FERTILISED (a chick hatches,
// about 21 days); Basil: warmth alone can't), SPOT THE MISTAKE (Momo's MY NOTES easel, one mistake: "The fertilised egg develops in the
// mother's stomach."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); struck through in red, "The fertilised egg develops in the
// womb." written under it in green (Heart says why); Momo shy (a small sheepish smile) through the whole fix, Pip and Basil arms crossed; the
// cream MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake), MARK SENTENCE CARD 5, THE ANSWER (card 1;
// the tray NOT FERTILISED; YOU +1, Momo +1; Pip; Basil: fair), THE PAYOFF (back in the kitchen: Pip switches off the lamp (CLICK!) and the tray
// goes back in the fridge), THE CLOSE, the KEY-WORD SHELF and the shot list. No comic sound-words near the human content (the script).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
const SIDEBG = (t, c0 = "#FFFBF0", c1 = "#EEDDBC") => plainBackdrop({ c0, c1 });
// 39: side by side: SPERM (tiny) vs EGG (much bigger), drawn to scale; red traces round each, labels
const SBE = { x: 1180, y: 660, r: 300 }, SBS = { x: 400, y: 660, k: .8 };
function shotSpermEgg(t, o = {}) { const a = MK("ssperm") - .1, b = MK("segg") - .1, { x, y, r } = SBE;
  let s = SIDEBG(t) + `<rect x="80" y="330" width="680" height="660" rx="30" fill="#E6F1FF"/><rect x="800" y="330" width="760" height="660" rx="30" fill="#FFF0D8"/>` + eggP52(t, x, y, r) + spermP52(t, SBS.x + 80, SBS.y, SBS.k, 0);
  if (o.bare) return s;
  s += t > a ? redTrace(ellD(SBS.x + 80, SBS.y, 34 * SBS.k + 16, 24 * SBS.k + 14), clamp((t - a) / .5), 7) : "";
  s += t > b ? redTrace(ellD(x, y, r * 1.14 + 10, r * 1.14 + 10), clamp((t - b) / .7), 8) : "";
  return s + chip(t, SCN.side.t0 + .1, 820, 230, "SIDE BY SIDE", 56, P.sun) + partTag(t, a + .3, 420, 900, "SPERM", "tiny: a head and a long tail", "#1F5FD0", SBS.x + 70, SBS.y + 26, { size: 50, lsize: 32 })
    + partTag(t, b + .4, 1180, 1010, "EGG", "", "#B26A00", x, y + r * 1.14 + 10, { size: 50 }) + chip(t, b + .6, 1180, 300, "much BIGGER, round", 42, "#fff", P.ink); }
// 40: Momo close, pointing (the sperm and the egg blurred behind): a tail to swim
function shotMomoTail(t) { return `<g filter="url(#stB6)">${shotSpermEgg(t, { bare: 1 })}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".3"/>`
  + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LB("s102") + .2, "sit"]] }) + say("s102", 1320, 300, t, { maxW: 600 }); }
// 41: the STOMACH (a simple digestive outline, the P4 style: ep7art.js frontE7) red-traced, DIGESTS FOOD, vs the female diagram with the WOMB traced
const FEM_SMALL = (t, k, x, y, o = {}) => `<g transform="translate(${n2(x - 70 * k)} ${n2(y - 190 * k)}) scale(${k})">${boardP52(t, "female", { head: o.head, lit: o.lit || {}, trace: o.trace || {} })}</g>`;
function shotStomachWomb(t) { const a = MK("sstomach") - .1, w = LA("s103") + 1.0;
  let s = SIDEBG(t, "#FFF9F2", "#EAD7C0") + `<rect x="60" y="250" width="820" height="810" rx="30" fill="#EAF6EC"/>`;
  s += TF(470, 1080, .86, frontE7(t, { lit: { stomach: t > a ? 1 : 0 }, base: .55, blink: blinkE7(t) }));
  s += t > a ? TF(470, 1080, .86, redTrace(STO7_TRACE, clamp((t - a) / .6), 7, .86)) : "";
  s += FEM_SMALL(t, .62, 990, 470, { lit: { womb: .6 } });
  { const k = .62, ox = 990 - 70 * k, oy = 470 - 190 * k, B = BOARD52, wp = boardMap52(PARTPT52.womb);   /* the womb's red trace at a readable width on the small board, and its label */
    s += t > w ? `<g transform="translate(${n2(ox)} ${n2(oy)}) scale(${k}) translate(${B.x + B.w / 2} ${B.y + B.h / 2}) scale(${B.k}) translate(0 ${-B.cy})">${redTrace(TRACE52.womb, clamp((t - w) / .8), 9, k * B.k)}</g>` : "";
    s += partTag(t, w + .5, 1560, 1000, "WOMB", "", "#B0306A", ox + k * wp[0], oy + k * wp[1], { size: 44 }); }
  const sp = [470 + 80 * .86, 1080 - 606 * .86];
  return s + chip(t, SCN.side.t0, 470, 200, "STOMACH", 54, "#fff", "#C2410C")
    + partTag(t, MK("sdigests") - .1, 815, 650, "DIGESTS FOOD", "", "#C2410C", sp[0] + 30, sp[1], { size: 44 }); }
// 42: the WOMB lit on the female diagram; a time strip WEEKS -> ABOUT 9 MONTHS beside it (no picture of the growing baby)
function shotWombTime(t) { const w = MK("swomb") - .2, wb = diagPt52("womb");
  return SIDEBG(t, "#FFF7FA", "#F0D6E0") + boardP52(t, "female", { lit: { womb: .7 + .3 * Math.sin(t * 2.2) ** 2 }, trace: { womb: 1 } }) + partTag(t, w, 1190, 640, "WOMB", "", "#B0306A", wb[0], wb[1], { size: 54 })
    + chip(t, w + .3, 1460, 780, "the fertilised egg develops here", 38, "#fff", P.ink) + (t > LA("s104") + 1.2 ? LAB(timeStrip52(t, 1030, 950, 850, clamp((t - LA("s104") - 1.2) / 3.0))) : ""); }
// 43: NOT FERTILISED (the hens' egg under the lamp: no chick) vs FERTILISED (a chick hatches, about 21 days: the P3 life cycle)
function shotHensEggs(t, o = {}) { const a = MK("snever") - .1, h = LA("s105") + 1.2;
  let s = `<rect width="1920" height="1080" fill="#3A2E4E"/>` + `<rect x="60" y="440" width="880" height="610" rx="30" fill="#FFF3D8"/><rect x="980" y="440" width="880" height="610" rx="30" fill="#E8F6E4"/>`;
  s += TF(500, 1010, 1.0, strawBed52(600)) + TF(500, 960, 2.4, `<ellipse cx="0" cy="0" rx="30" ry="39" fill="url(#k52Shop)" stroke="#9C7448" stroke-width="4"/><ellipse cx="-10" cy="-15" rx="7" ry="11" fill="#fff" opacity=".6"/>`) + TF(500, 410, .55, heatLamp52(t, 60, 1));
  s += TF(1420, 1010, 1.0, strawBed52(600)) + TF(1420, 940, 2.4, hatching(t - h));
  if (o.bare) return s;
  return s + chip(t, LA("s105") - .1, 500, 520, "NOT FERTILISED", 50, "#fff", "#C2410C") + chip(t, LA("s105") + .2, 1420, 520, "FERTILISED", 50, "#fff", "#2E8B3A")
    + chip(t, MK("smale") - .1, 500, 330, "✗ NO MALE REPRODUCTIVE CELL", 40, "#fff", "#C2410C") + chip(t, a, 500, 640, "no chick", 40, P.sun) + chip(t, h + .4, 1420, 640, "a chick hatches: about 21 days", 36, P.sun); }
// 44: Basil close, thinking (the two eggs blurred behind): warmth alone can't
function shotBasilWarm(t) { return `<g filter="url(#stB6)">${shotHensEggs(LA("s105") + 4, { bare: 1 })}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".25"/>`
  + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("s106", 640, 280, t, { maxW: 600 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["sperm-egg"], scene: "side", label: "INSERT: side by side: SPERM (tiny: a head and a long tail) vs EGG (much bigger, round), drawn to scale (labels; red traces round each)", render: (t) => shotSpermEgg(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: the sperm has a tail to swim. The egg doesn't. (pointing, calm)", render: (t) => shotMomoTail(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["stomach-womb"], scene: "side", label: "INSERT: side by side: a simple digestive-system outline with the STOMACH red-traced, DIGESTS FOOD, vs the female diagram with the WOMB red-traced", render: (t) => shotStomachWomb(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["womb-time"], scene: "side", label: "INSERT: the WOMB lit on the female diagram; a time strip WEEKS -> ABOUT 9 MONTHS beside it (no picture of the growing baby)", render: (t) => shotWombTime(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["hens-eggs"], scene: "side", label: "INSERT: side by side: NOT FERTILISED (the hens' egg under the lamp: no chick) vs FERTILISED (a chick hatches, about 21 days)", render: (t) => shotHensEggs(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: so warmth alone can't make a chick. Size neither. (thinking)", render: (t) => shotBasilWarm(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelM52(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="42" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#FF7A2F", { a: "start", ls: 4 })
    + [["1", "Testes produce sperms, and", "ovaries produce eggs."], ["2", "The fertilised egg develops", "in the mother's stomach."]].map(([n, a, b], i) => { const y = 360 + i * 190;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 72, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 260, 1080, 300, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 760], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 32, keys, x }) + OP(a, TF(x - tw(L.text, 32, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("in the mother's stomach.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -190, "The fertilised egg develops") + row(-470, -130, "in the mother's stomach.", "#8E86A8") + `<path d="M-476 -146 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -40, "The fertilised egg develops", "#1F8A4C", 46) + row(-470, 26, "in the womb.", "#1F8A4C", 46) + T(430, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelM52(t, { lit: noteLit(t) })) + stageCast("momo", 470, 1350, 880, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a small stomach); Momo small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelM52(t, { lit: noteLit(t) })) + stageCast("momo", 1730, 1092, 300, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Momo small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'in the mother's stomach.' struck through in red; the green rewrite under it (Heart says why); Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelM52(t, { lit: [0, 0], ...fixState(t) })) + stageCast("momo", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops: a small sheepish smile), the corrected line beside her",
    render: (t) => spotBG(t, 1300) + LAB(TF(1340, 770, .76, fixedCard())) + stageCast("momo", 520, 1500, 1020, t, { look: 2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo still shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easelM52(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["Fertilisation", "sperm", "fuses", "egg."], 960)
      + stageCast("basil", 230, 900, 350, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1440, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + stageCast("pip", 1740, 900, 300, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 700, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelM52(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 56: the tray of eggs under the lamp: NOT FERTILISED
function shotAnsTray(t, o = {}) { const s = shotWarm(t, { bare: 1 }); if (o.bare) return s;
  return s + chip(t, SCN.answer.t0 + .2, 520, 330, "NOT FERTILISED", 60, "#fff", "#C2410C") + chip(t, MK("awarm") - .2, 520, 450, "no chick, however warm", 46, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (no chicks) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["tray-not-fertilised"], scene: "answer", label: "INSERT: the tray of eggs under the lamp, NOT FERTILISED (label)", render: (t) => shotAnsTray(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 370, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 560, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: warm isn't enough. The egg must be fertilised first. (nodding)",
    render: (t) => `<g filter="url(#stB6)">${shotAnsTray(t, { bare: 1 })}</g>` + stageCast("pip", 640, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [MK("afirst") - .6, "sit"]], jump: [[MK("afirst") - .3, 8], [MK("afirst") + .2, 8]] }) + say("a104", 1320, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: and big isn't enough either. Fair. (a small shrug)",
    render: (t) => bg("stage") + stageCast("basil", 1280, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("afair") - .3, "sit"]] }) + say("a105", 640, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the kitchen (the same counter, tray and lamp): a short WIDE (Pip at the lamp; it switches off, CLICK!), then the MEDIUM (the script's
   shot 60): the fridge open, the tray slides onto its shelf; Pip on the counter beside it, a calm smile: "So THAT's how! No rooster, no
   fertilisation, no chick. Back in the fridge!" */
const YOFF = () => MK("yoff") + .35;
function shotPayWide(t) { const off = clamp((t - YOFF()) / .12);
  return stageBG("kitchen52", [960, 540], 1, [960, 540]) + TF(KC.note[0], KC.note[1], KC.note[2], note52()) + TF(KC.tray[0], KC.tray[1], KC.tray[2], tray52(t, { warm: 1 - off })) + TF(KC.lamp[0], KC.lamp[1], KC.lamp[2], lamp52(t, { on: 1 - off }))
    + stageCast("pip", 1010, KC.pip[1], 300, t, { poses: [[0, "pointing"]], look: 3, keepPose: true, noreact: true })
    + stageCast("momo", 580, 1060, 360, t, { poses: [[0, "sit"]], look: 4 }) + stageCast("basil", 200, 1060, 350, t, { poses: [[0, "thinking"]], look: 4 })
    + sfxWord(t, YOFF(), 1530, 555, "CLICK!", { size: 50, d: 1.0, rot: 7 }) + LOGO(t); }
function shotPayoff(t) { const a = LA("y101") - .4, u = clamp((t - a) / 1.3);
  return stageBG("kitchen52", [700, 620], 1.6, [960, 560], { blur: 4, world: () => TF(KC.lamp[0], KC.lamp[1], KC.lamp[2], lamp52(t, { on: 0 })) }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>`
    + fridgeOpen52(t, 120, 90, 700, 940, { tray: u }) + `<rect x="820" y="986" width="1100" height="94" fill="url(#k52Top)"/><path d="M820 986 H1920" stroke="#A39B8C" stroke-width="6"/>`
    + stageCast("pip", 1180, 990, 640, t, { flip: true, look: -3, poses: [[0, "pointing"], [MK("yfridge") - .2, "cheer"], [MK("yfridge") + 1.0, "sit"]], achieved: true })
    + say("y101", 1300, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "lamp-off"], scene: "payoff", label: "WIDE (the payoff): back in the kitchen: Pip switches off the lamp (CLICK!); Momo and Basil watching", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "fridge-tray"], scene: "payoff", label: "MEDIUM (the payoff): the fridge open, the tray of eggs back on its shelf; Pip beside it, a calm smile", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 5", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Pip pops big into his purple disc
   and says "Say it with me!", then the card alone, read by Pip (lib.js markCard), held about 2.5 s. Card 1 after Heart's "The testes produce
   sperms...", card 2 after Basil's summary, card 3 in the ride after "But only one sperm fuses with the egg.", card 4 after the ride, card 5
   after the spot the mistake. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [0, 2], bgc: "#1F4E8A", size: 80, set: "cells" },
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [0, 2], bgc: "#7A2F5A", size: 80, others: ["momo", "basil"], set: "male" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [6, 9, 12], bgc: "#5A3A8A", size: 48, set: "micro" },
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [4], bgc: "#2F6A7A", size: 72, others: ["momo", "basil"], set: "fert" },
  { sid: "m5s", id: "m105", who: "pip", disc: P.pip, keyAt: [1, 2, 6], bgc: "#7A4A22", size: 66, set: "easel" }];
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: reproduction in humans";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "cells" ? shotTwoCells(MK("move") + 4, { bare: 1 }) : m.set === "male" ? shotDiagC(LA("z103") + 4, "male", "testes", LA("z103") + 1) : m.set === "micro" ? microBG52(t, { floor: false }) + eggP52(t, 1300, 420, 380) : m.set === "fert" ? shotFert(t, { bare: 1 }) : `${spotBG(t, 1000)}${TF(990, 1100, .7, easelM52(t, { strike: 1, fix: 1 }))}`}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom", "ride", "ride", "spot"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_sperm", "hk_ovaries"), kind: "MED", subj: ["kw-2", "pip", "momo"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("momo", 250, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_egg", "hk_fertilisation"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 1000, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 960) : "") + logo(t) },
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P5 spelling list 2 (TheOneApp spell-words.js: testes, sperm, ovaries,
   egg, fertilisation, womb), spelt the same. The shelf fills in the order first said: TESTES and SPERM (z104), OVARIES and EGG (z106), WOMB
   (z108), FERTILISATION (r106); the read-along (script.py KEYWORDS) is in the script's order (lib.js stands the pills in the order Heart reads
   them). Each pops where the shot keeps a space free (o.at), with the chime; no pop crosses a face or a label. */
[["TESTES", "kwtestes", { at: [1200, 380], size: 96 }], ["SPERM", "kwsperm", { at: [1180, 420], size: 96 }], ["OVARIES", "kwovaries", { at: [1190, 300], size: 96 }],
 ["EGG", "kwegg", { at: [1190, 240], size: 100 }], ["WOMB", "kwwomb", { at: [1190, 280], size: 100 }], ["FERTILISATION", "kwfert", { at: [1250, 250], size: 72 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_testes", "hk_sperm", "hk_ovaries", "hk_egg", "hk_womb", "hk_fertilisation");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 108, max: 1.45 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_ZOOM2(), ...msCard(1, MK("card2") + .05), ...SH_ZOOM3(),
  ...SH_RIDE(), ...msCard(2, MK("card3") + .05), ...SH_RIDE2(), ...msCard(3, MK("card4") + .05), ...SH_SIDE(), ...SH_SPOT(), ...msCard(4, MK("card5") + .05),
  ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
