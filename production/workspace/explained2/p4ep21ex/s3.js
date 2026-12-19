// s3.js: P4 EP21 Explained: SIDE BY SIDE (the three rods after the same time: METAL: MOST WAX MELTED · PLASTIC: SOME WAX MELTED · WOOD:
// LEAST WAX MELTED, the wax red-traced; the pot on the stove: heat lines through the metal into the soup (POT: METAL); the handle close,
// red-traced (HANDLE: PLASTIC; Basil the host); MARK SENTENCE CARD 2 straight after Basil; TRAPPED AIR (pops): wool fibres close, the air
// pockets red-traced; WOOLLEN SWEATER | COTTON SWEATER; the polystyrene box of fish at the wet market (Momo the host)), SPOT THE MISTAKE
// (Basil's MY NOTES easel, one mistake: "My woollen sweater gives heat to my body."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed
// ring (5 s); "gives heat to my body" struck through in red, "slows down the heat flowing out of my body" written under it in green (Pip
// says why); Basil shy through the whole fix, Pip and Momo arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the buddies
// nothing on a buddy's mistake), MARK SENTENCE CARD 3, THE ANSWER (card 1; the metal rod, its wax melted; YOU +1, Basil +1; Momo, then
// Pip), MARK SENTENCE CARD 4, THE PAYOFF (back in the kitchen: Pip stirs his hot Milo with the plastic spoon, the metal teaspoon resting on a
// saucer (STIR-STIR!), "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 30: the three rods after the same time (a cream backdrop): the wax most melted on metal, some on plastic, least on wood; each blob
// red-traced as its label pops
function shotResult(t) { const a = LA("s101") + .3, tx = 700, ty = 1050, k = .85, sp = 1.7, NM = [["METAL", "MOST wax melted"], ["PLASTIC", "SOME wax melted"], ["WOOD", "LEAST wax melted"]];
  return plainBackdrop({ c0: "#FFF8EC", c1: "#F3DDB8" }) + TF(tx, ty, k, rodsTank21(t, { wax: [1, .5, .08], sp }))
    + NM.map(([w, l], i) => { const t0 = a + i * .7, [wx, wy] = waxAt21(i, sp), x = tx + wx * k, y = ty + wy * k;
      return (t > t0 ? redTrace(`M${x - 52} ${y + 4} Q${x - 52} ${y - 64} ${x} ${y - 64} Q${x + 52} ${y - 64} ${x + 52} ${y + 4}`, clamp((t - t0) / .5), 8) : "") + partTag(t, t0, x, 250, w, l, ROD21[KINDS21[i]].line, x, y - 72, { size: 42, lsize: 28 }); }).join(""); }
// 31: the pot on the stove (a dark blue kitchen backdrop): heat lines from the flame through the pot's metal base INTO the soup (POT: METAL)
function shotPot(t) { const a = MK("spots") - .3;
  return `<rect width="1920" height="1080" fill="#20365A"/><rect x="0" y="900" width="1920" height="180" fill="#3E4450"/>` + TF(760, 900, 1.15, potStove21(t, { u: clamp((t - a) / 1.0) }))
    + partTag(t, MK("spots") - .1, 440, 260, "POT: METAL", "heat flows to the food QUICKLY", "#3E4450", 560, 560, { size: 50, lsize: 34 }); }
// 32: the handle close (a pale violet backdrop): the pot's rim at the left, the long plastic handle across the frame, red-traced; HANDLE:
// PLASTIC; Basil small at the right, the host
function shotHandle(t) { const tr = clamp((t - MK("shandle") + .1) / .7);
  return `<rect width="1920" height="1080" fill="#E9E2FF"/><rect width="1920" height="1080" fill="url(#pbD)" opacity=".4"/>` + TF(-120, 1020, 1.9, potStove21(t, { flame: false }))
    + (tr > 0 ? redTrace(`M${-120 + 290 * 1.9} ${1020 - 280 * 1.9} H${-120 + 670 * 1.9}`, tr, 10) : "")
    + partTag(t, MK("splastic") - .1, 900, 260, "HANDLE: PLASTIC", "stays cool to hold", "#5B3FD6", 1000, 1020 - 250 * 1.9, { size: 52, lsize: 36 })
    + stageCast("basil", 1680, 1080, 420, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("s103", 1420, 300, t, { maxW: 560 }); }
// 35: wool fibres close: the air pockets between them red-traced one by one (TRAPPED AIR pops)
function shotWool(t) { const a = MK("swool") - .2;
  return `<rect width="1920" height="1080" fill="#F2E3CC"/>` + TF(860, 560, .9, woolFibres21(t, { trace: clamp((t - a) / 2.4) }))
    + chip(t, MK("sair") - .2, 620, 1020, "AIR: a poor conductor of heat", 44, "#fff", "#2F6FA8") + chip(t, MK("swool") - .1, 1340, 1020, "WOOL", 50, P.sun); }
// 36: side by side: WOOLLEN SWEATER (more trapped air, two short slow heat lines out) | COTTON SWEATER (less trapped air, more heat lines out)
function shotSweaters(t) { const a = LA("s105") + .2;
  return `<rect width="1920" height="1080" fill="#2E2457"/><rect x="50" y="150" width="880" height="880" rx="30" fill="#3E3275"/><rect x="990" y="150" width="880" height="880" rx="30" fill="#3E3275"/>`
    + TF(490, 560, .8, sweater21(t, "wool", { u: clamp((t - a) / 1.4) })) + TF(1400, 590, .72, sweater21(t, "cotton", { u: clamp((t - a) / 1.4) }))
    + chip(t, MK("swoollen") - .2, 490, 900, "WOOLLEN SWEATER", 50, P.sun) + chip(t, MK("swoollen") + .3, 1430, 900, "COTTON SWEATER", 50, "#fff")
    + (t > MK("sslows") - .1 ? LAB(T(490, 990, "more trapped air: heat flows out SLOWLY", 34, "#fff", { w: 600 })) + LAB(T(1430, 990, "less trapped air: heat flows out faster", 34, "#fff", { w: 600 })) : "") + divider; }
// 37: the wet market: a polystyrene box of fish on ice on a stall (POLYSTYRENE: LOTS OF TRAPPED AIR); Momo small at the left, the host
function shotPoly(t) { return `<rect width="1920" height="1080" fill="#BFE3D2"/><rect x="0" y="0" width="1920" height="140" fill="#E8463A"/>` + [...Array(10)].map((_, i) => `<path d="M${i * 200} 140 q100 70 200 0" fill="#FFFFFF" stroke="#E8463A" stroke-width="6"/>`).join("")
  + `<rect x="0" y="860" width="1920" height="220" fill="#8C9AA6"/><path d="M0 860 H1920" stroke="${P.ink}" stroke-width="7"/>` + TF(1080, 860, 1.05, polyBox21(t))
  + partTag(t, MK("spoly") - .1, 960, 420, "POLYSTYRENE", "lots of trapped air", "#2F6FA8", 1000, 640, { size: 52, lsize: 36 })
  + stageCast("momo", 300, 1060, 420, t, { look: 3, poses: [[0, "pointing"]] }) + say("s106", 560, 340, t, { maxW: 520 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["rods-result"], scene: "side", label: "INSERT: side by side: the three rods after the same time: METAL most wax melted, PLASTIC some, WOOD least (traced)", render: (t) => shotResult(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["pot-stove"], scene: "side", label: "INSERT: the pot on the stove: heat lines through the metal into the soup (POT: METAL)", render: (t) => shotPot(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["handle", "basil"], scene: "side", label: "INSERT: the handle close, red-traced (HANDLE: PLASTIC); Basil the host", render: (t) => shotHandle(t) + HUD(t) },
  { t0: gapCut("m102", "s104"), kind: "INS", subj: ["wool-air"], scene: "side", label: "INSERT: wool fibres big, the trapped air between them red-traced (TRAPPED AIR pops)", render: (t) => shotWool(t) + HUD(t) },
  { t0: gapCut("s104", "s105", .93), kind: "INS", subj: ["sweaters"], scene: "side", label: "INSERT: side by side: WOOLLEN SWEATER (heat flows out slowly) | COTTON SWEATER", render: (t) => shotSweaters(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["poly-box", "momo"], scene: "side", label: "INSERT: a polystyrene box of fish on ice at the wet market; Momo the host", render: (t) => shotPoly(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easel21(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#1F6E5A", { a: "start", ls: 4 })
    + [["1", "Metal is a good conductor", "of heat."], ["2", "My woollen sweater", "gives heat to my body."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 70}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 300, 1080, 330, t, { look: 2, poses: [[0, "worried"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 38, keys, x }) + OP(a, TF(x - tw(L.text, 38, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Basil's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("gives heat to my body", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-500" y="-260" width="1000" height="460" rx="24" fill="#FFFDF6"/></g>` + row(-450, -170, "My woollen sweater") + row(-450, -100, "gives heat to my body", "#8E86A8") + `<path d="M-456 -116 H${n2(-444 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-450, -10, "slows down the heat flowing", "#1F8A4C", 48) + row(-450, 56, "out of my body.", "#1F8A4C", 48) + T(400, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easel21(t, { lit: noteLit(t) })) + stageCast("basil", 480, 1350, 920, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Basil small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easel21(t, { lit: noteLit(t) })) + stageCast("basil", 1730, 1092, 330, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Basil small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'gives heat to my body' struck through in red; the green 'slows down the heat flowing out of my body'; Pip says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1190, 1250, .92, easel21(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 220, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 300, 280, t, { maxW: 440, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(540, 640, .86, fixedCard())) + stageCast("basil", 1320, 1380, 1100, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Pip arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easel21(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["poor", "conductor"], 960)
      + stageCast("momo", 250, 900, 350, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1500, 900, 360, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("pip", 1730, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 640, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy",
    render: (t) => bg("stage") + TF(330, 1000, .37, easel21(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 49: the metal rod (a sky-blue backdrop: not the ZOOM IN!'s), its wax melted and dripping, the heat lines up it; GOOD CONDUCTOR
function shotAnsRod(t) { const x = 760, yb = 1080, L = 640, w = 150, a = LA("a102") - .2;
  return `<rect width="1920" height="1080" fill="#9FD3EE"/><rect x="0" y="940" width="1920" height="140" fill="url(#e21Water)"/>` + TF(x, yb, 1, rod21("metal", L, w)) + TF(x, yb - L, 1, wax21(t, w, 1, { ph: .5 }))
    + [0, 1].map((i) => HL21(t, x - 25 + i * 50, yb - 60, x - 25 + i * 50, yb - L + 60, { w: 14, amp: 10, wl: 46, ph: i * 2, u: clamp((t - a) * 1.4 - i * .1) })).join("")
    + chip(t, MK("agood") - .2, 1360, 420, "METAL: a GOOD CONDUCTOR", 50, "#fff", "#3E4450") + chip(t, MK("aquick") - .2, 1360, 560, "heat flows up QUICKLY", 48, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (metal) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("aone") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("ametal") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-rod"], scene: "answer", label: "INSERT: the metal rod, its wax melted, the heat lines up it", render: (t) => shotAnsRod(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 370, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo with the wooden spoon: that's why stirring spoons are wooden! (oops, then a grin)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFE1C8" opacity=".25"/>` + spoon21(1500, 260, 1640, 860, "wood", 44) + chip(t, MK("aspoons") - .2, 1570, 960, "WOODEN SPOON", 46, "#fff", ROD21.wood.line)
      + stageCast("momo", 700, 1420, 1180, t, { look: 2, poses: [[0, "oops"], [LB("a104") + .1, "cheer"], [LB("a104") + 1.2, "sit"]], achieved: true }) + say("a104", 1180, 300, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip notes it down: melting easily is not the same as letting heat through (oops)",
    render: (t) => deskCU(1300) + TF(1580, 760, .7, x2fixCard(t, 2)) + stageCast("pip", 680, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [MK("anoted") - .1, "thinking"]] }) + say("a105", 1280, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF (v4) ----------------------------------------------------------------
   Back in the kitchen: Pip stirs his hot Milo with the PLASTIC spoon (STIR-STIR!), the metal teaspoon resting on a saucer; a chip: the
   plastic handle stays COOL to hold; "So THAT's how! The plastic spoon stays cool to hold. Heat flows through it slowly!" */
// the payoff opens on the kitchen wide (Pip stirring with the plastic spoon, Momo and Basil watching: STIR-STIR!), then Pip close for his line
// (the first frame's framing, now with the plastic spoon and the metal teaspoon resting on a saucer): a real change of shot, never one long hold
function shotPayoff(t) { const y0 = MK("ystir");
  return kitchenWide(t, { kind: "plastic", saucer: [360, 1030], mp: [[0, "surprised"]], bp: [[0, "sit"]] })
    + sfxWord(t, y0 + .1, 960, 520, "STIR-STIR!", { size: 84, d: 1.4, rot: -6 }) + LOGO(t); }
function shotPayoffCU(t) { const y0 = MK("ystir");
  return openFirst(t, "plastic") + chip(t, LA("y101") + .4, 1420, 860, "plastic handle: COOL to hold", 46, "#fff", "#5B3FD6")
    + say("y101", 1340, 260, t, { maxW: 700 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "milo", "kitchen"], scene: "payoff", label: "WIDE (the payoff): back in the kitchen, Pip stirs his hot Milo with the plastic spoon (STIR-STIR!), Momo and Basil watch", render: (t) => shotPayoff(t) },
  { t0: LA("y101") - .25, kind: "CU", subj: ["pip", "plastic-spoon"], scene: "payoff", label: "CLOSE-UP: Pip stirs with the plastic spoon, the metal teaspoon on a saucer: So THAT's how! The plastic spoon stays cool to hold", render: (t) => shotPayoffCU(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Pip pops big into his purple disc
   and says "Say it with me!", then the card alone, read by Pip (lib.js markCard), held about 2.5 s. Card 1 in the ZOOM IN! straight after
   "Wood is a poor conductor of heat, and so is plastic...", card 2 in the side by side straight after Basil's plastic handle line, card 3
   after the spot-the-mistake fix, card 4 after the answer. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [0, 7, 9], bgc: "#2A2266", size: 58, set: "desk" },
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [2, 3, 13, 14, 15, 16], bgc: "#1F6E5A", size: 58, others: ["momo", "basil"], set: "pot" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [3, 10, 12, 13, 14, 15], bgc: "#B0451F", size: 60, set: "sweaters" },
  { sid: "m4s", id: "m104", who: "pip", disc: P.pip, keyAt: [8, 10, 11, 12, 13], bgc: "#2F5FA8", size: 62, others: ["momo", "basil"], set: "result" }];
const MSFOOT = "Primary 4 Science · Energy · Heat: good and poor conductors of heat";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "desk" ? deskWide(t, {}) : m.set === "pot" ? shotPot(t) : m.set === "sweaters" ? shotSweaters(t) : shotResult(t)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "side", "spot", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// chant fix, 4 Dec 2026 (the 3 Dec rule: a buddy never speaks without a moving mouth; as P5 EP7 and P4 EP4-EP6): the trio SAY "Now you know!"
// (u1305) in their talking paintings (a hop on "Now"); the cheer bursts start when the chant ends (the cheer paintings have no lip-sync mouth)
const nykEnd = () => TL.lines.u1305.end;   // the last word ends
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "kitchen"], scene: "home", label: "WIDE: tell someone at home! (the trio in the kitchen wave, then paws down)",
    render: (t) => kitchenWide(t, { kind: "plastic", saucer: [820, 1040], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)], bo: { jump: [[SCN.home.t0 + .4, 14]] } }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_plastic", "hk_good_conductor_of_heat"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#E8642A"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_poor_conductor_of_heat", "hk_trapped_air"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 1170, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("pip", 1430, 1070, 345, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1690, 1070, 360, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 860, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 430) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio SAY it in their talking paintings, a hop on Now; then cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd()), jump: [[k - .02, 26]] }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd(), .25), jump: [[k + .06, 26]] }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(nykEnd(), .5), jump: [[k + .14, 26]] }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 21 (TheOneApp spell-words.js: metal, plastic, good
   conductor of heat, poor conductor of heat, trapped air: the old no. 21 comb's pairs, verbatim), spelt the same; = script.py KEYWORDS (the
   read-along), in the order first said where the shelf shows: METAL and PLASTIC (l102, over the wax-rod test; the cold open hides the
   shelf), GOOD CONDUCTOR OF HEAT (z104, the metal rod), POOR CONDUCTOR OF HEAT (z105, the wooden and plastic rods), TRAPPED AIR (s104, the
   wool fibres). Each pops where the shot keeps a space free (o.at), with the chime. */
[["METAL", "kwmetal", { at: [400, 250], size: 96 }], ["PLASTIC", "kwplastic", { at: [400, 430], size: 96 }], ["GOOD CONDUCTOR OF HEAT", "kwgood", { at: [960, 300], size: 72 }],
 ["POOR CONDUCTOR OF HEAT", "kwpoor", { at: [890, 560], size: 72 }], ["TRAPPED AIR", "kwtrapped", { at: [960, 290], size: 90 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_metal", "hk_plastic", "hk_good_conductor_of_heat", "hk_poor_conductor_of_heat", "hk_trapped_air");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, gapCut("z105", "m1s")), ...SH_RIDE(),
  ...SH_SIDE(), ...msCard(1, gapCut("s103", "m2s")), ...SH_SPOT(), ...msCard(2, gapCut("n107", "m3s")), ...SH_ANSWER(), ...msCard(3, gapCut("a105", "m4s")), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
