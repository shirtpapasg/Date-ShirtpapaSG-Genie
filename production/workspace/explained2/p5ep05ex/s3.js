// s3.js: P5 EP5 Explained: SIDE BY SIDE (UNDER THE PARENT: seedlings crowded in its shade vs SPREAD OUT: seedlings far apart in the sun; the
// crowd traced: COMPETITION for LIGHT, MINERAL SALTS, WATER, SPACE; Momo: more of everything!; the berries: dotted bird flight paths, seedlings
// pop up far apart (PLOP!); Basil: scattered, not a ring; MARK SENTENCE CARD 4 (cards 1-3 sit in s2's beats)), SPOT THE MISTAKE (Momo's MY
// NOTES easel, one mistake: "Seeds are dispersed so that they can germinate."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s);
// "so that they can germinate." struck through in red, "to reduce competition." written under it in green (Heart says why); Momo shy through
// the whole fix, Pip and Basil arms crossed; the cream MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake),
// THE ANSWER (card 3 SCATTERED; the field from above: young plants scattered, some far away; YOU +1, Momo +1; Pip; Basil), THE PAYOFF (across
// the park, far from the berry tree: a young berry tree by the bench where a bulbul perches (TWEET!)), THE CLOSE, the KEY-WORD SHELF and the
// shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// the two grounds: under the parent (its shade, crowded) and spread out (open lawn in the sun)
const underSet = (t, o = {}) => `<rect width="1920" height="1300" fill="#BFE3F5"/><rect y="700" width="1920" height="600" fill="url(#e55Lawn)"/>` + TF(960, 900, o.k || 1.25, crowd55(t));
const spreadSet = (t) => `<rect width="1920" height="1300" fill="#9FDBFF"/><circle cx="1650" cy="180" r="100" fill="#FFE36A"/><rect y="700" width="1920" height="600" fill="url(#e55Lawn)"/>` + TF(960, 900, 1.2, spread55(t));
// 37: side by side: UNDER THE PARENT vs SPREAD OUT
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 470, 880, 560, underSet(t), "sbs55a") + panel(980, 470, 880, 560, spreadSet(t), "sbs55b")
  + chip(t, SCN.side.t0 + .1, 640, 300, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("sunder") - .1, 500, 980, "UNDER THE PARENT", 46, "#fff", "#1E3A1A") + chip(t, MK("stravel") - .1, 1420, 980, "SPREAD OUT", 46, "#fff", "#2F7A3A"); }
// 38: UNDER THE PARENT close: a red trace round the crowd of seedlings in the shade; the four needs pop: LIGHT · MINERAL SALTS · WATER · SPACE
const NEEDS55 = [["light", "LIGHT", "slight", 1220], ["salts", "MINERAL SALTS", "smin", 1500], ["water", "WATER", "swater", 1780], ["space", "SPACE", "sspace", 1640]];
function shotCrowd(t) { const a = MK("scrowd") + .2, K = 1.05, X = 600, Y = 930;
  let s = `<rect width="1920" height="1080" fill="#D6ECD0"/><rect y="760" width="1920" height="320" fill="url(#e55Lawn)"/>` + TF(X, Y, K, crowd55(t));
  s += t > a ? TF(X, Y, K, redTrace(ell53(-10, 46, 300, 52), clamp((t - a) / .8), 8, K)) : "";
  s += chip(t, a + .1, 640, 160, "CROWDED in the shade", 46, "#fff", "#1E3A1A") + chip(t, MK("kwcomp") + 2.2, 1460, 580, "they COMPETE for:", 44, "#fff", P.ink);
  NEEDS55.forEach(([k, lab, m, x], i) => { const t0 = MK(m) - .1, y = i < 2 ? 720 : 950, xx = 1300 + (i % 2) * 330; if (t < t0) return; s += LAB(TF(xx, y, spring(t, t0, .4), `<g filter="url(#dropS)"><circle r="78" fill="#fff" stroke="${P.ink}" stroke-width="6"/></g>` + needIcon55(k) + tpill(0, 108, lab, 30, P.sun, P.ink, { w: 700 }))); });
  return s; }
// 39: Momo close, the sunny spread-out lawn soft behind: more of everything!
function shotMomoMore(t) { return `<g filter="url(#stB6)">${spreadSet(t)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".06"/>` + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, achieved: true, poses: [[0, "surprised"], [MK("smore") - .2, "cheer"], [LB("s103") + .5, "sit"]] }) + say("s103", 620, 300, t, { maxW: 620 }); }
// 40: the field from above: bulbuls fly off from the berry tree along dotted paths; the seeds dropped far apart grow into young plants (PLOP!)
function shotPaths(t) { const a = MK("sfly") - .2, d = MK("sdrop") - .3;
  let s = TF(820, 600, .8, fieldTop55(t, { mode: "scatter", paths: a, pop: d, pk: 1.4, w: 2700, h: 1600 }));
  SCAT55.slice(0, 4).forEach(([x, y], i) => { const u = clamp((t - a - i * .2) / 1.6); if (u <= 0 || u >= 1) return; s += TF(820 + x * .8 * u, 600 + y * .8 * u - 120 * Math.sin(u * Math.PI), .8, bulbul55(t, { fly: 1, dir: x < 0 ? -1 : 1 })); });
  return s + chip(t, MK("seat") - .1, 760, 140, "birds EAT the berries", 46, "#fff", P.ink) + chip(t, d + .2, 820, 1000, "the seeds are passed out far apart", 42, P.sun) + sfxWord(t, d + .3, 1500, 760, "PLOP!", { size: 74, d: 1.4, rot: 8 }); }
// 41: Basil close (oops) on the game stage: scattered, not a ring
function shotBasilRing(t) { return bg("daystage") + stageCast("basil", 640, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [MK("shmm") - .6, "oops"]], keepPose: true }) + TF(1460, 760, .7, x2fixCard(t, 2)) + say("s105", 1300, 300, t, { maxW: 600 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["under-vs-spread"], scene: "side", label: "INSERT: side by side: UNDER THE PARENT (seedlings crowded in its shade) vs SPREAD OUT (seedlings far apart, in the sun)", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["crowd-needs"], scene: "side", label: "INSERT: UNDER THE PARENT close: red trace round the crowd of seedlings; LIGHT, MINERAL SALTS, WATER, SPACE (labels)", render: (t) => shotCrowd(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo bright: spread out, each one gets more of everything!", render: (t) => shotMomoMore(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["flight-paths"], scene: "side", label: "INSERT: dotted flight paths from the tree; seedlings pop up far apart (PLOP!)", render: (t) => shotPaths(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: scattered, not a ring (oops)", render: (t) => shotBasilRing(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelM55(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#C2417A", { a: "start", ls: 4 })
    + [["1", "Seeds can be dispersed by wind,", "water, animals and splitting."], ["2", "Seeds are dispersed", "so that they can germinate."]].map(([n, a, b], i) => { const y = 360 + i * 190;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 72, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 260, 1080, 290, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("park55", [wx, 760], 1.6, [960, 540], { blur: 5 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 30, keys, x }) + OP(a, TF(x - tw(L.text, 30, 700, "Atkinson Hyperlegible") / 2 + 60, y - 52, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("so that they can germinate.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, "Seeds are dispersed") + row(-470, -100, "so that they can germinate.", "#8E86A8") + `<path d="M-476 -116 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, 0, "to reduce competition.", "#1F8A4C", 50) + T(430, 120, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelM55(t, { lit: noteLit(t) })) + stageCast("momo", 470, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a small parent tree); Momo small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelM55(t, { lit: noteLit(t) })) + stageCast("momo", 1730, 1092, 290, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Momo small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'so that they can germinate.' struck through in red; 'to reduce competition.' in green under it (Heart says why); Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelM55(t, { lit: [0, 0], ...fixState(t) })) + stageCast("momo", 1760, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops), the corrected line beside her",
    render: (t) => spotBG(t, 1300) + LAB(TF(1340, 770, .76, fixedCard())) + stageCast("momo", 520, 1440, 1100, t, { look: 2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 860, .46, easelM55(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["reduce", "competition", "light,", "mineral", "salts,", "water", "space."], 960)
      + stageCast("basil", 230, 900, 340, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1530, 900, 320, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1790, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 190, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelM55(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 53: the field from above: young plants scattered, some far from the parent (they pop up one by one)
function shotScatter(t, o = {}) { const a = LA("a102") - .2; return TF(820, 600, .8, fieldTop55(t, { mode: "scatter", pop: o.bare ? -99 : a, pk: 1.45, w: 2700, h: 1600 }))
  + (o.bare ? "" : chip(t, MK("acarry") - .1, 760, 140, "birds CARRY the seeds", 46, "#fff", P.ink) + chip(t, MK("aplaces") - .1, 820, 1000, "many different places", 46, P.sun)); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (scattered, some far away) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["field-scatter"], scene: "answer", label: "INSERT: the field from above: young plants scattered, some far from the parent", render: (t) => shotScatter(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 560, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1360, 1040, 380, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: -3 }) + coin(t, MK("coin"), 1360, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip grinning: not straight down, they hitch a ride!",
    render: (t) => `<g filter="url(#stB6)">${skySet(t, { ground: 860, drift: 40 })}</g>` + TF(1500, 600 + 20 * Math.sin(t * 2), .9, bulbul55(t, { fly: 1, dir: -1 })) + stageCast("pip", 640, 1430, 1160, t, { look: 2, achieved: true, poses: [[0, "pointing"], [MK("aride") - .3, "cheer"], [LB("a104") + .4, "sit"]] }) + say("a104", 1320, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: trees are not tidy. Noted. (oops)",
    render: (t) => bg("stage") + stageCast("basil", 1280, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("anoted") - .6, "oops"]], keepPose: true }) + say("a105", 640, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Across the park, far from the berry tree (small in the distance): the bench where the birds perch, a bulbul on its back rail (TWEET!), and by
   the bench a young berry tree growing; Pip, his plain pointing painting, sits beside it with his MY TREE pot: "So THAT's how! A young berry
   tree, far away, right by the birds' favourite bench!" A short WIDE, then the MEDIUM (the script's shot 57). */
function payWorld(t, o = {}) { const bx = o.bx || 1180; return TF(o.tx || 260, o.ty || 700, o.tk || .38, berryTree55(t, {})) + TF(bx, o.by || 1000, o.bk || 1, bench55())
  + TF(bx + 120 * (o.bk || 1), (o.by || 1000) - 214 * (o.bk || 1), (o.bk || 1) * 1.1, bulbul55(t, { dir: -1, eat: 0 })) + TF(bx - 330 * (o.bk || 1), (o.by || 1000) + 20, (o.bk || 1) * 1.6, seedling55(1.3, { t })); }
function shotPayWide(t) { return parkW() + payWorld(t, { bx: 1150, by: 1000, bk: .8 }) + TF(680, 1040, .5, pot55())
  + stageCast("pip", 820, 1046, 300, t, { poses: [[0, "pointing"]], look: 3, jump: [[MK("ytweet") + .1, 14]] }) + stageCast("momo", 300, 1060, 320, t, { poses: [[0, "surprised"], [MK("ytweet") + .2, "cheer"], [MK("ytweet") + 1.2, "sit"]], achieved: true, look: 3 }) + stageCast("basil", 1700, 1056, 340, t, { flip: true, poses: [[0, "surprised"]], look: -3 })
  + sfxWord(t, MK("ytweet") + .1, 1300, 520, "TWEET!", { size: 70, d: 1.5, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { return parkCU(1300, 800, 1.6, 5) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>` + TF(1720, 730, .26, berryTree55(t, {}))
  + TF(1250, 1030, 1.15, bench55()) + TF(1388, 784, 1.3, bulbul55(t, { dir: -1 })) + TF(860, 1040, 2.3, seedling55(1.3, { t })) + TF(1040, 1060, .7, pot55())
  + stageCast("pip", 470, 1080, 620, t, { poses: [[0, "pointing"]], look: 3 })
  + chipA(t, MK("yfar") - .1, 1700, 870, "FAR from the parent tree", 34, "#fff", P.ink) + chipA(t, MK("ybench") - .1, 1250, 640, "the birds' bench", 42, P.sun) + say("y101", 560, 160, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "bench-seedling"], scene: "payoff", label: "WIDE (the payoff): across the park, far from the berry tree: a bulbul on the bench (TWEET!), a young berry tree by it; Pip points at it", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "seedling"], scene: "payoff", label: "MEDIUM (the payoff): Pip happy beside the young berry tree by the bench where the bulbul perches; the parent tree far off", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Pip pops big into his purple disc
   and says "Say it with me!", then the card alone, read by Pip (lib.js markCard), held about 2.5 s. Card 1 in the ZOOM IN! straight after "Its
   fibrous husk traps air, so it floats.", card 2 after Basil's "Four ways.", card 3 after the ride, card 4 after the side by side. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [4, 5, 7, 8], bgc: "#7A4A22", size: 62, set: "husk" },
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [5, 6, 7, 9, 10, 12], bgc: "#1F4E8A", size: 58, others: ["basil", "momo"], set: "four" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [4, 9], bgc: "#2F7A3A", size: 58, set: "field" },
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [4, 5, 12, 13, 14, 15, 17], bgc: "#5A2266", size: 52, others: ["basil", "momo"], set: "side" }];
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: seed dispersal";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "husk" ? plainBackdrop({ c0: "#FFF4DE", c1: "#E8C98E" }) + TF(1300, 560, 1, coconutHalf55(400)) : m.set === "four" ? plainBackdrop({ c0: "#EEF4FF", c1: "#BCD0F0" }) + fruits4_55(t) : m.set === "field" ? openField(t) + `<g transform="translate(1300 900) scale(1 .34)">${angsanaFruit55(330)}</g>` : `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 470, 880, 560, underSet(t), "msu55") + panel(980, 470, 880, 560, spreadSet(t), "mss55")}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom", "ride", "side"];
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
  { t0: gapCut("uk_competition", "hk_wing_like"), kind: "MED", subj: ["kw-2", "pip", "momo"], scene: "kwrecap", label: "MEDIUM: Momo and Pip read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("momo", 250, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_fibrous_husk", "hk_hooks"), kind: "MED", subj: ["kw-2b", "basil", "pip"], scene: "kwrecap", label: "MEDIUM: Basil and Pip read along (5)",
    render: (t) => `<rect width="1920" height="1080" fill="#5A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#F0A030"/>`).join("")}</g>`
      + stageCast("basil", 380, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_hooks", "hk_explosive_action"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (6, 7, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P5 spelling list 5 (TheOneApp spell-words.js: seed dispersal, competition,
   wing-like, fibrous husk, hooks, explosive action, splitting), spelt the same. Each pops where the script's shelf note puts it, in the order
   first said there: SEED DISPERSAL (z102), WING-LIKE (z103), FIBROUS HUSK (z104), HOOKS (z107), SPLITTING and EXPLOSIVE ACTION (z108),
   COMPETITION (s102); the read-along (script.py KEYWORDS) is in the script's order (lib.js stands the pills in the order Heart reads them).
   Each pops where the shot keeps a space free (o.at), with the chime. */
[["SEED DISPERSAL", "kwdisp", { at: [760, 290], size: 84 }], ["WING-LIKE", "kwwing", { at: [1460, 470], size: 90 }], ["FIBROUS HUSK", "kwhusk", { at: [1460, 470], size: 84 }],
 ["HOOKS", "kwhooks", { at: [820, 950], size: 96 }], ["SPLITTING", "kwsplit", { at: [1400, 560], size: 90 }], ["EXPLOSIVE ACTION", "kwexpl", { at: [760, 960], size: 76 }], ["COMPETITION", "kwcomp", { at: [640, 420], size: 90 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_seed_dispersal", "hk_wing_like", "hk_fibrous_husk", "hk_hooks", "hk_splitting", "hk_explosive_action", "hk_competition");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 108, max: 1.45 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_ZOOM2(), ...msCard(1, MK("card2") + .05), ...SH_RIDE(), ...msCard(2, MK("card3") + .05),
  ...SH_SIDE(), ...msCard(3, MK("card4") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
