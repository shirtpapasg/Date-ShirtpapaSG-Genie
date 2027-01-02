// s3.js: P4 EP20 Explained: SIDE BY SIDE (the data logger's line graph: the HOT WATER line falls from 60 °C, the COLD WATER line rises from
// 20 °C, both red-traced; they meet at 38 °C and stay level: the flat part traced, SAME TEMPERATURE: NO MORE HEAT FLOW; Momo: only when
// there's a difference; MARK SENTENCE CARD 2 straight after her; SOURCE OF HEAT (pops): the hot tea, heat lines out in all directions;
// THE FLAME (heat lines up into the pot) | HOT TEA (heat lines out into its surroundings); THE SUN over the void deck), MARK SENTENCE CARD 3,
// SPOT THE MISTAKE (Momo's MY NOTES easel, one mistake: "The heat keeps flowing after both reach the same temperature."; SPOT THE MISTAKE?
// CROSS YOUR ARMS!; the arms-crossed ring (5 s); "keeps flowing after" struck through in red, "stops flowing when" written under it in green
// (Pip says why); Momo shy through the whole fix, Pip and Basil arms crossed; the cream MARK SENTENCE strip (Basil reads it); YOU +1, the
// buddies nothing on a buddy's mistake), THE ANSWER (card 3; the paw and the ice, heat lines from the paw into the ice, LOSES HEAT; YOU +1,
// Momo +1; Pip, then Basil), MARK SENTENCE CARD 4, THE PAYOFF (Basil at the Help Desk with a new ice cube: heat lines from his paws into the
// ice, a drop melts off (DRIP!), "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: the data logger's line graph, drawn as Heart says it; both lines red-traced; the logger itself small at the right (dark navy)
function shotGraph(t) { const a = LA("s101") + .1, b = LB("s101") + .4, u = clamp((t - a) / (b - a));
  return `<rect width="1920" height="1080" fill="#1C2A4A"/>` + TF(260, 230, .95, graph20(t, { u, tr: clamp((t - b) / .8), lab: t > a + .5 ? 1 : 0 }))
    + TF(1640, 640, .62, logger20(t, { u })) + chip(t, MK("slog") - .3, 1640, 400, "DATA LOGGER", 44, "#fff", "#3E4450") + chip(t, MK("sgraph") - .2, 1640, 900, "LINE GRAPH", 44, P.sun); }
// 33: the graph close round the meeting point (pale yellow, a different framing): the flat part traced; SAME TEMPERATURE: NO MORE HEAT FLOW
function shotFlat(t) { const a = MK("smeet") - .2, b = MK("sstop") - .3;
  return `<rect width="1920" height="1080" fill="#FFF0B8"/><rect x="0" y="0" width="1920" height="1080" fill="url(#pbD)" opacity=".6"/>` + TF(-260, 120, 1.55, graph20(t, { u: 1, tr: 1, flat: clamp((t - b) / .8), meet: t > a ? 1 : 0 }))
    + chip(t, a + .1, 1450, 760, "SAME TEMPERATURE", 54, P.sun) + chip(t, b + .2, 1450, 880, "NO MORE HEAT FLOW", 50, "#fff", "#1F8A4C"); }
// 34: Momo, close, delighted: only when there's a difference in temperature!
function shotMomoDiff(t) { return deskCU(1300) + stageCast("momo", 680, 1430, 1200, t, { look: 2, achieved: true, poses: [[0, "sit"], [LB("s103") + .1, "cheer"], [LB("s103") + 1.3, "sit"]] })
  + chip(t, MK("sdiff") - .2, 1450, 640, "a DIFFERENCE in temperature", 50, P.sun) + say("s103", 1300, 330, t, { maxW: 620 }); }
// 37: SOURCE OF HEAT: a hot cup of tea on a table, heat lines leaving it outward in all directions (SOURCE OF HEAT pops above)
function shotTea(t) { const a = LA("s104") + .4, cx = 960, ty = 900;
  return `<rect width="1920" height="1080" fill="#FFE9C9"/><rect x="0" y="${ty}" width="1920" height="180" fill="#C98E5C"/><path d="M0 ${ty} H1920" stroke="${P.ink}" stroke-width="8"/>`
    + heatOut19(t, cx, ty - 130, [-168, -138, -108, -78, -48, -18], 210, [430, 470, 470, 470, 470, 430], { u: (t - a) / 1.1, w: 13, amp: 16 }) + heatOut19(t, cx, ty - 10, [35, 145], 200, 250, { u: (t - a - .4) / .8, w: 12, amp: 12 })
    + TF(cx, ty, 1.35, teaCup20(t)) + chip(t, MK("ssurr") - .2, 1580, 980, "SURROUNDINGS", 46, "#fff", "#7A4A2A") + chip(t, MK("kwsrc") + 2.4, 960, 980, "HOT TEA: a SOURCE OF HEAT", 48, P.sun); }
// 38: side by side: THE FLAME (heat lines up into the pot of water) | HOT TEA (heat lines out into its surroundings)
function shotTwoSrc(t) { const a = MK("sflame") - .2, b = MK("stea") - .2;
  let s = `<rect width="1920" height="1080" fill="#2E2457"/><rect x="50" y="160" width="880" height="860" rx="30" fill="#3E3275"/><rect x="990" y="160" width="880" height="860" rx="30" fill="#3E3275"/>`;
  s += TF(490, 900, 1, burner20(t, .95)) + TF(490, 860, 1.05, potE19()) + heatLine19(t, 400, 880, 400, 700, { w: 12, amp: 10, u: (t - a) * 1.5 }) + heatLine19(t, 580, 880, 580, 700, { w: 12, amp: 10, ph: 2, u: (t - a) * 1.5 - .1 })
    + chip(t, a, 490, 300, "THE FLAME", 56, P.sun) + (t > a ? LAB(T(490, 990, "heat flows UP into the pot", 38, "#fff", { w: 600 })) : "");
  s += heatOut19(t, 1430, 760, [-160, -125, -90, -55, -20], 170, 300, { w: 12, amp: 12, u: (t - b) / .9 }) + TF(1430, 900, 1.05, teaCup20(t))
    + chip(t, b, 1210, 300, "HOT TEA", 56, P.sun) + (t > b ? LAB(T(1430, 990, "heat flows OUT all round", 38, "#fff", { w: 600 })) : "");
  return s + divider + stageCast("pip", 960, 1084, 280, t, { poses: [[0, "sit"]], jump: [[LB("s105") + .3, 12], [LB("s105") + 1.2, 10]] }); }
// 39: the Sun over the void deck, heat lines from it down to the ground (THE SUN); Basil small at the right, the host
function shotSun(t) { const a = LA("s106") - .3;
  return stageBG("vdp4", [960, 700], 1.0, [960, 640]) + `<rect width="1920" height="440" fill="#9FD6F2" opacity=".55"/>` + TF(480, 200, 1.1, sunE17(t, 80))
    + [[600, 330, 780, 900], [500, 360, 480, 930], [380, 320, 200, 900], [700, 280, 1060, 860]].map(([x0, y0, x1, y1], i) => heatLine19(t, x0, y0, x1, y1, { w: 14, amp: 14, ph: i * 1.4, u: (t - a) * 1.3 - i * .1 })).join("")
    + chip(t, MK("ssun") - .2, 230, 330, "THE SUN", 52, P.sun) + stageCast("basil", 1560, 1080, 520, t, { flip: true, look: -3, poses: [[0, "sit"], [LB("s106") + .1, "pointing"]] }) + say("s106", 1300, 250, t, { maxW: 560 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["graph"], scene: "side", label: "INSERT: side by side: the data logger's line graph (HOT WATER falls from 60 °C, COLD WATER rises from 20 °C; both traced)", render: (t) => shotGraph(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["graph-flat"], scene: "side", label: "INSERT: the lines meet at 38 °C and stay level: the flat part traced (SAME TEMPERATURE: NO MORE HEAT FLOW)", render: (t) => shotFlat(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo, delighted: only when there's a difference in temperature!", render: (t) => shotMomoDiff(t) + HUD(t) },
  { t0: gapCut("m102", "s104"), kind: "INS", subj: ["tea-source"], scene: "side", label: "INSERT: SOURCE OF HEAT: a hot cup of tea, heat lines out in all directions (SOURCE OF HEAT pops)", render: (t) => shotTea(t) + HUD(t) },
  { t0: gapCut("s104", "s105", .92), kind: "INS", subj: ["flame-tea"], scene: "side", label: "INSERT: side by side: THE FLAME (heat lines up into the pot) | HOT TEA (heat lines out)", render: (t) => shotTwoSrc(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["sun", "basil"], scene: "side", label: "INSERT: THE SUN over the void deck, heat lines down to the ground; Basil: the biggest one of all", render: (t) => shotSun(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easel20(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "Heat flows from a hotter object", "to a colder object."], ["2", "The heat keeps flowing after both", "reach the same temperature."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 70}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="42" fill="${P.ink}">${esc(b)}</text>`; }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .82, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 250, RC[1] - 200, 1.1) + T(RC[0], RC[1] + RR + 130, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 300, 1080, 320, t, { look: 2, poses: [[0, "surprised"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("vd3", [wx, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 38, keys, x }) + OP(a, TF(x - tw(L.text, 38, 700, "Atkinson Hyperlegible") / 2 + 60, y - 54, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wa = tw("The heat ", z, 700, f), wb = tw("keeps flowing after", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-500" y="-240" width="1000" height="420" rx="24" fill="#FFFDF6"/></g>` + row(-450, -150, "The heat ") + row(-450 + wa, -150, "keeps flowing after", "#8E86A8") + `<path d="M${-456 + wa} -166 H${n2(-444 + wa + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-450, -60, "The heat ", "#1F8A4C", 50) + row(-450 + tw("The heat ", 50, 700, f), -60, "stops flowing when", "#1F8A4C", 50) + row(-450, 10, "both reach the same temperature.", "#1F8A4C", 50) + T(400, 120, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easel20(t, { lit: noteLit(t) })) + stageCast("momo", 480, 1350, 920, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Momo small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easel20(t, { lit: noteLit(t) })) + stageCast("momo", 1730, 1092, 320, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Momo small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'keeps flowing after' struck through in red; the green 'stops flowing when'; Pip says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1190, 1250, .92, easel20(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 220, 1080, 330, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 300, 280, t, { maxW: 440, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops), the corrected line beside her",
    render: (t) => spotBG(t, 1300) + LAB(TF(540, 640, .86, fixedCard())) + stageCast("momo", 1320, 1380, 1100, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 170, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easel20(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["same", "temperature"], 960)
      + stageCast("basil", 250, 900, 360, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1500, 900, 340, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("pip", 1730, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 640, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy",
    render: (t) => bg("stage") + TF(330, 1000, .37, easel20(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: the paw and the ice (a sky-blue backdrop: not the ZOOM IN!'s cream), heat lines from the paw into the ice, LOSES HEAT under the paw
function shotAnsPaw(t) { const px = 1000, py = 760, k = 1.1, s = 240, cx = px + 12, cy = py - s / 2 + 4, a = LA("a102") - .2;
  return `<rect width="1920" height="1080" fill="#9FD3EE"/><rect x="0" y="940" width="1920" height="140" fill="#7FB9DA"/>` + TF(px, py, k, pawUp20()) + TF(cx, cy, 1, iceCube20(t, s)) + TF(px, py, k, pawUp20({ front: 1 }))
    + [[-420, 20, -130, -40], [-260, 70, -80, 30], [200, 40, 130, -10]].map(([x0, y0, x1, y1], i) => heatLine19(t, px + x0, py + y0, cx + x1, cy + y1, { w: 14, amp: 12, wl: 50, ph: i, u: (t - a) * 1.4 - i * .1 })).join("")
    + chip(t, MK("aloses") - .2, 560, 1000, "the paw LOSES HEAT to the ice", 48, "#fff", "#C2410C") + chip(t, MK("awarm") - .2, 560, 200, "WARMER paw", 52, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (heat, paw to ice) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("aice") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-paw"], scene: "answer", label: "INSERT: the paw and the ice, heat lines from the paw into the ice, LOSES HEAT under the paw", render: (t) => shotAnsPaw(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("basil", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 370, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: not from the ice! (oops, then a grin)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#D9C8FF" opacity=".22"/>` + TF(1600, 760, .7, x2fixCard(t, 3)) + stageCast("pip", 700, 1400, 1150, t, { look: 2, poses: [[0, "oops"], [LB("a104") + .1, "cheer"], [LB("a104") + 1.2, "sit"]], achieved: true }) + say("a104", 1280, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil, chin up, the ice melting in his paw: very generous of me",
    render: (t) => deskCU(1300) + basilIce(680, 1430, 1180, t, { look: -3, ice: { melt: .5, ph: .3 }, jump: [[MK("agen") - .1, 10]] }) + say("a105", 1320, 340, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF (v4) ----------------------------------------------------------------
   Back at the Help Desk: Basil holds a new ice cube; orange heat lines grow from his paws INTO the ice (red-traced), a drop melts off
   (DRIP!); "So THAT's how! My warm paw loses heat to the ice. Heat flows, not cold!"; he nods (small hops), happy. */
const PAY = { x: 720, y: 1250, h: 1000 };
function shotPayoff(t) { const l0 = MK("ylines"), u = clamp((t - l0) / 1.0), [ix, iy] = icePt(PAY.x, PAY.y, PAY.h), lv = clamp((t - l0 - 1.0) / .6);
  return deskCU(1100, 2.0, 4) + `<rect x="-20" y="1000" width="1960" height="120" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>` + TF(1580, 1006, 1.05, iceBowl20(t))
    + basilIce(PAY.x, PAY.y, PAY.h, t, { look: 2, ice: { lines: u, ph: .6, trace: lv > 0 ? [lv, PAY.h / SPR.basil_sit_closed.bh] : null }, jump: [[LB("y101") + .15, 12], [LB("y101") + .65, 8]] })
        + sfxWord(t, MK("ydrip"), 1180, 880, "DRIP!", { size: 84, d: 1.1, rot: 6, col: "#CFEFFF" })
    + chip(t, l0 + .6, 1400, 520, "heat flows: PAW to ICE", 50, "#fff", "#C2410C")
    + say("y101", 1340, 200, t, { maxW: 700 }) + HUD(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "ice", "heat-lines", "desk"], scene: "payoff", label: "WIDE (the payoff): back at the Help Desk, Basil with a new ice cube: heat lines flow from his paws into the ice (DRIP!); So THAT's how!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over the scene's set (not yet lit) while Momo pops big into her coral
   disc and says "Say it with me!", then the card alone, read by Momo (lib.js markCard), held about 2.5 s. Card 1 after the ride, card 2 in
   the side by side straight after Momo's "difference in temperature", card 3 after the side by side, card 4 after the answer. */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: P.momo, keyAt: [7, 8, 14, 15], bgc: "#2A2266", size: 58, set: "ride" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [7, 8], bgc: "#1F6E5A", size: 66, others: ["pip", "basil"], set: "momo" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [12, 13, 14], bgc: "#B0451F", size: 62, set: "sun" },
  { sid: "m4s", id: "m104", who: "momo", disc: P.momo, keyAt: [8, 9, 10, 11, 12], bgc: "#2F5FA8", size: 64, others: ["pip", "basil"], set: "basil" }];
const MSFOOT = "Primary 4 Science · Energy · Heat: heat flow";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "ride" ? popDst(t) : m.set === "momo" ? deskWide(t, { momoFront: 1, mx: 1180 }) : m.set === "sun" ? shotTwoSrc(t) : shotAnsPaw(t)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "side", "side", "answer"];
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
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => deskWide(t, { momoFront: 1, mx: 1180, bj: [[SCN.home.t0 + .4, 14], [SCN.home.t0 + 1.0, 10]], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp2: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_higher_temperature", "hk_lower_temperature"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (2, 3)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#E8642A"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_same_temperature", "hk_heat_flow"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (4, 5, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 20 (TheOneApp spell-words.js: higher temperature, lower
   temperature, same temperature, heat flow, source of heat: the old no. 20 comb's pairs, verbatim), spelt the same; = script.py KEYWORDS (the
   read-along), in the order first said where the shelf shows: HIGHER TEMPERATURE and LOWER TEMPERATURE (z102, the ZOOM IN!'s paw and ice),
   SAME TEMPERATURE (z108, over the set-up), HEAT FLOW (r107, the noun, in the ride's one shot that keeps the shelf), SOURCE OF HEAT (s104,
   over the hot tea). Each pops where the shot keeps a space free (o.at), with the chime. */
[["HIGHER TEMPERATURE", "kwhigh", { at: [700, 190], size: 72 }], ["LOWER TEMPERATURE", "kwlow", { at: [1060, 400], size: 72 }], ["SAME TEMPERATURE", "kwsame", { at: [1250, 330], size: 70 }],
 ["HEAT FLOW", "kwflow", { at: [900, 240], size: 90 }], ["SOURCE OF HEAT", "kwsrc", { at: [860, 170], size: 80 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_higher_temperature", "hk_lower_temperature", "hk_same_temperature", "hk_heat_flow", "hk_source_of_heat");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, Math.max(MK("popmove") + TRX.dur(TRS, "pop") + .8, gapCut("r107", "m1s"))),
  ...SH_SIDE(), ...msCard(1, gapCut("s103", "m2s")), ...msCard(2, gapCut("s106", "m3s")), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, gapCut("a105", "m4s")), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
