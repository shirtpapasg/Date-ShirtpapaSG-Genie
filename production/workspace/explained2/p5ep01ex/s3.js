// s3.js: P5 EP1 Explained: SIDE BY SIDE (the reserve with NO YOUNG BORN vs YOUNG BORN, a year counter 0 -> 10 on each; the old deer fade gently
// out of view, 8 -> 5 -> 2; spotted fawns appear, 8 -> 8 -> 9; Basil: continuity!; MARK SENTENCE CARD 3; a drawn family (no names): Mum's
// DIMPLES, Dad's ATTACHED EARLOBES, the daughter has both: FROM MUM, FROM DAD; Momo: from both parents!; MARK SENTENCE CARD 4), SPOT THE
// MISTAKE (Pip's MY NOTES easel, one mistake: "A young one gets all its characteristics from its mother."; SPOT THE MISTAKE? CROSS YOUR
// ARMS!; the arms-crossed ring (5 s); struck through in red, "A young one gets its characteristics from both its parents." written under it
// in green (Heart says why); Pip shy through the whole fix, Momo and Basil arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1,
// the buddies nothing on a buddy's mistake), THE ANSWER (card 3; the reserve with no young: 2 left, the clock full; YOU +1, Pip +1; Momo; Basil:
// noted), THE PAYOFF (back at the guppy tank: one small pinch of food (PLINK!); tiny newborn guppies dart beside the adults), THE CLOSE, the
// KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// the reserve in a panel (x0, y0, w, h): o.mode "no" (the old deer fade, 8 -> 5 -> 2) or "yes" (fawns appear, 8 -> 8 -> 9); yr 0..10
const FADE_ORDER = [3, 0, 6, 5, 1, 7];   // the deer that fade, in turn (8 -> 5 by year 5, -> 2 by year 10)
function reservePanel(t, x0, y0, w, h, yr, mode, o = {}) { const id = e22id("rp51"), k = w / 1920;
  const fade = (i) => { const j = FADE_ORDER.indexOf(i); if (mode !== "no" || j < 0) return 1; const due = j < 3 ? (j + 1) * 1.6 : 5 + (j - 2) * 1.6; return 1 - clamp((yr - due + .8) / .8); };
  const fawnN = mode === "yes" ? Math.min(3, Math.floor(yr / 2.6)) : 0, fawnOp = 1;
  let s = `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0 + h - 1080 * k}) scale(${n2(k)})">${reserve51(t)}${herd51(t, 8, { sc: .82, fade, fawns: fawnN, fawnOp })}</g></g>`;
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`;
  return s; }
const deerN = (yr, mode) => mode === "no" ? (yr < 1.6 ? 8 : yr < 3.2 ? 7 : yr < 4.8 ? 6 : yr < 6.6 ? 5 : yr < 8.2 ? 4 : yr < 9.8 ? 3 : 2) : (yr < 5 ? 8 : yr < 9.5 ? 8 : 9);
// 36: side by side: NO YOUNG BORN vs YOUNG BORN, a year counter 0 -> 10 on each (the panels low: the key-word shelf is at the top right)
function shotSide(t) { const a = MK("sno") - .1, yr = clamp((t - LA("s101") - .6) / 4.2) * 10;
  let s = `<rect width="1920" height="1080" fill="#2A3A58"/>` + reservePanel(t, 50, 560, 900, 500, yr, "no") + reservePanel(t, 970, 560, 900, 500, yr, "yes");
  s += TF(860, 680, .5, yearClock51(yr)) + TF(1780, 680, .5, yearClock51(yr));
  return s + chip(t, SCN.side.t0 + .1, 700, 300, "SIDE BY SIDE: TEN YEARS", 52, P.sun) + chip(t, a, 260, 470, "NO YOUNG BORN", 46, "#fff", "#C2410C") + chip(t, MK("swith") - .1, 1170, 470, "YOUNG BORN", 46, "#fff", "#2E8B3A")
    + LAB(TF(200, 1000, .8, deerCount51(deerN(yr, "no"), { size: 50 }))) + LAB(TF(1120, 1000, .8, deerCount51(deerN(yr, "yes"), { size: 50 }))); }
// the big reserve shots: the clock and the count at the top left, the chips across the middle top (the key-word shelf is at the top right)
const resChips = (t, title, tcol, n, c1, c2, o = {}) => chip(t, o.t0 || SCN.side.t0, 960, 170, title, 50, "#fff", tcol) + LAB(TF(560, 330, 1.15, deerCount51(n)))
  + (o.trace !== undefined && t > o.trace ? TF(560, 330, 1.15, redTrace("M-150 -50 H150 V50 H-150Z", clamp((t - o.trace) / .6), 7, 1.15)) : "") + (c1 || "") + (c2 || "");
// 37: NO YOUNG BORN big: the old deer fade gently out of view, 8 -> 5 -> 2 (a red trace on the number)
function shotNoYoung(t) { const a = LA("s102") - .3, yr = clamp((t - a) / 4.8) * 10, n = deerN(yr, "no");
  return reservePanel(t, 0, 0, 1920, 1080, yr, "no") + TF(230, 330, .95, yearClock51(yr))
    + resChips(t, "NO YOUNG BORN", "#C2410C", n, chip(t, MK("sold") - .1, 1060, 300, "old deer grow old", 42, "#fff", P.ink), chip(t, MK("sstop") - .1, 1060, 400, "and STOP LIVING", 42, P.sun), { trace: MK("sone") }); }
// 38: YOUNG BORN: the reserve in a big panel on a deep green (a different picture from the NO YOUNG BORN insert before it): spotted fawns appear
// beside the adults, 8 -> 8 -> 9; the clock, the count and the chips in the column at the right (below the key-word shelf); Momo hosts
function shotYoung(t) { const a = LA("s103") - .3, yr = clamp((t - a) / 2.8) * 10, n = deerN(yr, "yes");
  return `<rect width="1920" height="1080" fill="#21473A"/><g opacity=".15">${[0, 1, 2, 3].map((i) => `<circle cx="${1500 + i * 120}" cy="${200 + 260 * i}" r="${110 + 30 * i}" fill="#fff"/>`).join("")}</g>`
    + reservePanel(t, 50, 300, 1200, 675, yr, "yes") + chip(t, SCN.side.t0, 650, 220, "YOUNG BORN", 54, "#fff", "#2E8B3A")
    + `<rect x="1290" y="580" width="220" height="250" rx="30" fill="#FFF8E6" opacity=".92"/>` + TF(1400, 700, .8, yearClock51(yr)) + LAB(TF(1680, 700, 1.0, deerCount51(n))) + chip(t, MK("sfawns") - .1, 1580, 880, "FAWNS: their young", 42, P.sun) + chip(t, MK("sfull") - .1, 1580, 980, "the reserve stays full", 40, "#fff", P.ink)
    + stageCast("momo", 190, 1075, 330, t, { look: 3, poses: [[0, "pointing"], [LB("s103") + .1, "sit"]] }) + say("s103", 560, 560, t, { maxW: 520 }); }
// 39: Basil close, pleased (the reserve blurred behind): continuity!
function shotBasilCont(t) { return `<g filter="url(#stB6)">${reservePanel(t, 0, 0, 1920, 1080, 10, "yes")}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".2"/>`
  + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "sit"], [MK("scont") - .1, "cheer"], [MK("scont") + 1.2, "sit"]], achieved: true }) + say("s104", 640, 280, t, { maxW: 600 }); }
// 42: a drawn family: MUM (dimples) and DAD (attached earlobes), big; red traces round Mum's dimples and Dad's earlobes; an ear close-up circle
const FAM = { mum: [450, 900, 1.6], dad: [1130, 900, 1.6] };
function famDim(t, x, y, k, t0) { return t > t0 ? TF(x, y, k, redTrace(ellD(-58, -82, 20, 15) + " " + ellD(58, -82, 20, 15), clamp((t - t0) / .6), 6, k)) : ""; }
function famLobe(t, x, y, k, t0) { return t > t0 ? TF(x, y, k, redTrace(ellD(-124, -104, 24, 22) + " " + ellD(124, -104, 24, 22), clamp((t - t0) / .6), 6, k)) : ""; }
function shotFamily(t) { const a = MK("sdimples") - .2, b = MK("searlobes") - .5, [mx, my, mk] = FAM.mum, [dx, dy, dk] = FAM.dad;
  let s = `<rect width="1920" height="1080" fill="#FFF2DC"/><rect x="80" y="300" width="740" height="780" rx="30" fill="#FDE3EA"/><rect x="800" y="300" width="660" height="780" rx="30" fill="#DDEBFF"/>`
    + TF(mx, my, mk, person51(t, { who: "mum", dimples: 1, lobe: "free" })) + TF(dx, dy, dk, person51(t, { who: "dad", lobe: "attached" }));
  s += famDim(t, mx, my, mk, a) + famLobe(t, dx, dy, dk, b);
  s += chip(t, MK("sfamily") - .2, 450, 230, "MUM", 54, "#fff", "#C2185B") + chip(t, MK("sfamily") - .2, 1130, 230, "DAD", 54, "#fff", "#1F5FD0");
  s += partTag(t, a + .3, 300, 1000, "DIMPLES", "", "#C2410C", mx - 58 * mk, my - 82 * mk, { size: 50 });
  s += t > b + .2 ? LAB(TF(1680, 830, spring(t, b + .2, .4), earClose51({ lobe: "attached", R: 170 }) + (t > b + .5 ? redTrace(lobeD51(true), clamp((t - b - .5) / .5), 7) : ""))) : "";
  s += partTag(t, b + .6, 1640, 600, "ATTACHED EARLOBES", "", "#C2410C", dx + 124 * dk, dy - 104 * dk, { size: 40 });
  return s; }
// 43: MUM · DAUGHTER · DAD: the same two features red-traced on the daughter; FROM MUM, FROM DAD
function shotDaughter(t) { const a = MK("sdimples2") - .2, b = MK("searlobes2") - .5;
  let s = `<rect width="1920" height="1080" fill="#FFF8E6"/>` + TF(320, 960, 1.0, person51(t, { who: "mum", dimples: 1, lobe: "free" })) + TF(1600, 960, 1.0, person51(t, { who: "dad", lobe: "attached" }))
    + `<rect x="640" y="260" width="640" height="820" rx="30" fill="#FFF0B8"/>` + TF(960, 960, 1.45, person51(t, { who: "girl", dimples: 1, lobe: "attached" }));
  s += famDim(t, 960, 960, 1.45, a) + famLobe(t, 960, 960, 1.45, b) + famDim(t, 320, 960, 1.0, a) + famLobe(t, 1600, 960, 1.0, b);
  return s + chip(t, LA("s106") - .2, 960, 200, "THEIR DAUGHTER", 50, "#fff", "#B26A00") + chip(t, a + .4, 320, 560, "FROM MUM", 46, P.sun) + chip(t, b + .5, 1600, 590, "FROM DAD", 46, P.sun)
    + chip(t, a + .3, 960, 1030, "DIMPLES AND ATTACHED EARLOBES", 38, "#fff", "#C2410C"); }
// 44: Momo close, bright (the family blurred behind): from both parents!
function shotMomoBoth(t) { return `<g filter="url(#stB6)">${shotDaughter(LA("s106") + 6)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".3"/>`
  + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [MK("sboth") + .4, "sit"]] }) + say("s107", 1320, 300, t, { maxW: 600 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["reserves-side"], scene: "side", label: "INSERT: side by side: NO YOUNG BORN vs YOUNG BORN, a year counter 0 -> 10 on each", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["no-young"], scene: "side", label: "INSERT: NO YOUNG BORN: the old deer fade gently out of view: 8 -> 5 -> 2 (red trace on the number)", render: (t) => shotNoYoung(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["young-born", "momo"], scene: "side", label: "INSERT: YOUNG BORN: spotted fawns appear beside the adults: 8 -> 8 -> 9 (labels)", render: (t) => shotYoung(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil pleased: so reproducing keeps the deer going. Continuity!", render: (t) => shotBasilCont(t) + HUD(t) },
];
const SH_SIDE2 = () => [
  { t0: gapCut("m103", "s105"), kind: "INS", subj: ["family-mum-dad"], scene: "side", label: "INSERT: a drawn family: MUM, DAD; red traces round Mum's dimples and Dad's earlobes (DIMPLES, ATTACHED EARLOBES)", render: (t) => shotFamily(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["family-daughter"], scene: "side", label: "INSERT: MUM · DAUGHTER · DAD, the same two features red-traced; FROM MUM, FROM DAD", render: (t) => shotDaughter(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: some from Mum, some from Dad. From both parents! (bright)", render: (t) => shotMomoBoth(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelP51(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="42" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#5B3FD6", { a: "start", ls: 4 })
    + [["1", "All living things are made up", "of cells."], ["2", "A young one gets all its", "characteristics from its mother."]].map(([n, a, b], i) => { const y = 360 + i * 190;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 72, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 260, 1080, 300, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 760], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 32, keys, x }) + OP(a, TF(x - tw(L.text, 32, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("all its characteristics from its mother.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -190, "A young one gets") + row(-470, -130, "all its characteristics from its mother.", "#8E86A8") + `<path d="M-476 -146 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -40, "A young one gets its characteristics", "#1F8A4C", 46) + row(-470, 26, "from both its parents.", "#1F8A4C", 46) + T(430, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelP51(t, { lit: noteLit(t) })) + stageCast("pip", 470, 1350, 880, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a small panda cub); Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelP51(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1092, 300, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'all its characteristics from its mother.' struck through in red; the green rewrite under it (Heart says why); Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelP51(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(1340, 770, .76, fixedCard())) + stageCast("pip", 520, 1500, 1020, t, { look: 2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easelP51(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["characteristics", "passed", "parents", "offspring."], 960)
      + stageCast("momo", 230, 900, 350, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + stageCast("basil", 1700, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 700, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelP51(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 56: the reserve with no young: 2 deer left, the 10-YEAR clock full
function shotAnsReserve(t, o = {}) { let s = reservePanel(t, 0, 0, 1920, 1080, 10, "no") + TF(230, 330, .95, yearClock51(10));
  if (o.bare) return s;
  return s + resChips(t, "NO YOUNG BORN", "#C2410C", 2, chip(t, MK("aold") - .1, 1060, 300, "old deer stop living", 42, "#fff", P.ink), chip(t, MK("ano") - .1, 1060, 400, "NO YOUNG to take their place", 40, P.sun), { t0: SCN.answer.t0 }); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (fewer and fewer) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["reserve-2"], scene: "answer", label: "INSERT: the NO YOUNG BORN reserve: 2 deer left, the 10-YEAR clock full", render: (t) => shotAnsReserve(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 370, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo realising: nobody took them away... but no young came!",
    render: (t) => `<g filter="url(#stB6)">${shotAnsReserve(t, { bare: 1 })}</g>` + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [MK("acame") - .5, "surprised"]] }) + say("a104", 1320, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: grass doesn't make deer. Noted. (oops)",
    render: (t) => bg("stage") + stageCast("basil", 1280, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("anoted") - .3, "oops"]], keepPose: true }) + say("a105", 640, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back at the guppy tank (the same desk and tank): Basil, his pointing painting, drops ONE small pinch of food (PLINK!); a few flakes on the
   water; tiny newborn guppies dart beside the adults (guppies give birth to live young); "So THAT's how! A pinch of food is plenty. New guppies
   come from their parents!" One medium shot (the script's shot 60). */
const PAYT = { x: 1290, y: 1002, k: 1.6 };
function shotPayoff(t) { const { x, y, k } = PAYT, d = MK("ypinch") + .5, pinch = clamp((t - d - .5) / .3), fry = clamp((t - LA("y101") - 1.2) / .6), FT = [604, 248];
  const tx = x - 100 * k, ty = y - 250 * k - 60, s0 = (y - ty) / (BSPR.ay - FT[1]), h = s0 * BSPR.bh / (SIZE_K.basil || 1), bx = tx - (FT[0] - BSPR.ax) * s0, fallTo = FT[1] + (y + TANKWY51 * k - ty) / s0;
  let s = deskCU(900, 760, 2.2, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/><rect x="0" y="${y - 8}" width="1920" height="90" fill="#E9E2D3"/><path d="M0 ${y - 8} H1920" stroke="#A39B8C" stroke-width="6"/>`
    + TF(x, y, k, tank51(t, { pinch, fry, fryS: 2.1 }));
  s += stageCast("basil", bx, y + 2, h, t, { poses: [[0, "pointing"], [LA("y101") + .1, "sit"], [MK("ynew") - .2, "cheer"], [MK("ynew") + 1.1, "sit"]], held: heldPinch51({ drop: d, fallTo }), keepPose: true, noreact: true, achieved: true, look: 0 });
  const fp = [x + 40 * k, y - 85 * k];
  return s + chipA(t, MK("ypinch2") - .1, 1560, 600, "ONE PINCH is plenty", 42, P.sun)
    + (t >= MK("ynew") - .1 ? LAB(`<path d="M${n2(fp[0])} ${n2(fp[1])} L1640 690" stroke="${P.ink}" stroke-width="5"/><circle cx="${n2(fp[0])}" cy="${n2(fp[1])}" r="8" fill="${P.ink}"/>`) : "")
    + chipA(t, MK("ynew") - .1, 1640, 700, "NEWBORN GUPPIES", 40, "#fff", "#1F5FD0") + say("y101", 640, 230, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "tank-pinch"], scene: "payoff", label: "WIDE (the payoff): back at the Help Desk: Basil drops ONE small pinch of food into the guppy tank (PLINK!); Pip and Momo watching",
    render: (t) => deskWide(t, { pinch: MK("ypinch") + .5, flakes: 0, mp: [[0, "sit"]], pp: [[0, "thinking"]] }) + sfxWord(t, MK("ypinch") + .95, 1190, 590, "PLINK!", { size: 54, d: 1.0, rot: 7 }) + LOGO(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "tank-fry"], scene: "payoff", label: "MEDIUM (the payoff): back at the guppy tank: Basil drops one small pinch of food (PLINK!); tiny newborn guppies dart beside the adults", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Basil pops big into his teal disc
   and says "Say it with me!", then the card alone, read by Basil (lib.js markCard), held about 2.5 s. Card 1 in the ride after Heart's
   "Cells! ...", card 2 after the ride, card 3 in the side by side after Basil's "Continuity!", card 4 after the side by side. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [7], bgc: "#2F7A3A", size: 64, set: "cells" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [1, 4, 5, 6, 7], bgc: "#1F4E8A", size: 66, others: ["momo", "pip"], set: "leaf" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [2, 6], bgc: "#7A4A22", size: 60, set: "reserve" },
  { sid: "m4s", id: "m104", who: "basil", disc: P.basil, keyAt: [2, 7, 10], bgc: "#8A2F5A", size: 56, others: ["momo", "pip"], set: "family" }];
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: why living things reproduce";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "cells" ? shotCells(t, { bare: 1, k: .7, glow: .4 }) : m.set === "leaf" ? leafFloor(t, { glow: .3 }) : m.set === "reserve" ? reservePanel(t, 0, 0, 1920, 1080, 10, "yes") : shotDaughter(LA("s106") + 6)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "ride", "side", "side"];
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
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_microscope", "hk_basic_unit_of_life"), kind: "MED", subj: ["kw-2", "pip", "momo"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, 5)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("momo", 250, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_continuity", "hk_characteristics"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (6, 7, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P5 spelling list 1 (TheOneApp spell-words.js: cell, microscope, basic
   unit of life, reproduce, continuity, characteristics, offspring), spelt the same. The shelf fills in the order first said: REPRODUCE (h005,
   Heart's welcome, a wide), OFFSPRING (z103), CONTINUITY (z105), CHARACTERISTICS (z108), CELL (r105), BASIC UNIT OF LIFE (r107), MICROSCOPE
   (r108); the read-along (script.py KEYWORDS) is in the script's order (lib.js stands the pills in the order Heart reads them). Each pops where
   the shot keeps a space free (o.at), with the chime. */
[["REPRODUCE", "kwrepro", { at: [1130, 215], size: 84 }], ["OFFSPRING", "kwoffspring", { at: [1440, 420], size: 92 }], ["CONTINUITY", "kwcontinuity", { at: [960, 210], size: 92 }],
 ["CHARACTERISTICS", "kwcharacteristics", { at: [1610, 640], size: 52 }], ["CELL", "kwcell", { at: [1340, 700], size: 100 }], ["BASIC UNIT OF LIFE", "kwbasic", { at: [960, 560], size: 72 }], ["MICROSCOPE", "kwmicroscope", { at: [960, 440], size: 88 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_reproduce", "hk_offspring", "hk_continuity", "hk_characteristics", "hk_cell", "hk_basic_unit_of_life", "hk_microscope");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 108, max: 1.45 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_RIDE2(), ...msCard(1, MK("card2") + .05),
  ...SH_SIDE(), ...msCard(2, MK("card3") + .05), ...SH_SIDE2(), ...msCard(3, MK("card4") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
