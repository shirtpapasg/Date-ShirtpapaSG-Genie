// s3.js: P4 EP18 Explained: SIDE BY SIDE (three bowls, three thermometers: ICED 5 °C · TAP WATER 30 °C · WARM 40 °C, each reading traced;
// the middle bowl alone: both of Basil's paws in it, its thermometer at 30 °C; Basil: one paw said warm, one said cool; SENSE OF TOUCH: A
// ROUGH IDEA | THERMOMETER: THE EXACT TEMPERATURE (SENSE OF TOUCH pops); Momo: ✗ EYE ABOVE | ✓ EYE LEVEL), SPOT THE MISTAKE (Basil's MY
// NOTES easel, one mistake: "Read the thermometer as soon as the bulb goes in."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring
// (5 s); "as soon as the bulb goes in." struck through in red, "when the red liquid stops rising or falling." written under it in green
// (Pip says why); Basil shy through the whole fix, Pip and Momo arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the
// buddies nothing on a buddy's mistake), THE ANSWER (card 1; the iced paw felt WARM, the warm paw felt COOL, one thermometer at 30 °C;
// YOU +1, Basil +1; Pip, then Momo), THE PAYOFF (Pip reads the thermometer in the tap water at eye level: 30 °C, "So THAT's how!"), the
// four MARK SENTENCE CARDS (each ALONE, straight after the beat that shows its idea: never two back to back), THE CLOSE, the KEY-WORD
// SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 35: three bowls, three thermometers (on their stands), each reading traced: ICED 5 °C · TAP WATER 30 °C · WARM 40 °C
function shotThree(t) { const t0 = SCN.side.t0, kinds = ["iced", "tap", "warm"], Ts = [5, 30, 40], xs = [370, 960, 1550], tags = ["ICED", "TAP WATER", "WARM"];
  let s = `<rect width="1920" height="1080" fill="#22305E"/><rect x="0" y="930" width="1920" height="150" fill="#3B4A80"/>`;
  kinds.forEach((kind, i) => { const ti = t0 + .1 + i * .35, k = .95, r = thermoInBowl(t, xs[i], 930, k, { th: { T: Ts[i], trace: { lvl: clamp((t - ti - .9) / .5) } }, tk: .62, left: true }), b = bowlE18(t, { kind, tag: tags[i], ph: i });
    s += TF(xs[i], 930, k, b.back) + r.th + TF(xs[i], 930, k, b.front) + r.stand + chip(t, ti + 1.1, xs[i] + 150, r.levelY - 40, Ts[i] + " °C", 56, i === 1 ? P.sun : "#fff", i === 0 ? "#1F5FD0" : i === 2 ? "#C2410C" : P.ink); });
  return s; }
// 36: the middle bowl alone, close: both of Basil's paws in it (Basil behind it, his sit painting), its thermometer at 30 °C (traced)
const BAS3 = { x: 820, y: 1130, h: 820 };
function shotBothIn(t) { const B = BAS3, pl = sprPt("basil", B.x, B.y, B.h, ...PAW.basil.l), pr = sprPt("basil", B.x, B.y, B.h, ...PAW.basil.r), k = 1.05, bx = (pl[0] + pr[0]) / 2 + 60, by = Math.min(pl[1], pr[1]) - 40 + 150 * k + 10;
  const b = bowlE18(t, { kind: "tap", tag: "TAP WATER", tagY: -54, tagX: -40, ph: 2 }), r = thermoInBowl(t, bx, by, k, { th: { T: 30, trace: { lvl: clamp((t - MK("s30") + .3) / .6) } }, tk: .62, dx: 115 });
  return stageBG("vd3", [1100, 700], 2.0, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#0D3547" opacity=".35"/>` + `<rect x="-20" y="${n2(by - 6)}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/>`
    + TF(bx, by, k, b.back) + stageCast("basil", B.x, B.y, B.h, t, { poses: [[0, "sit"]], noreact: true, shadow: false }) + r.th
    + `<rect x="-20" y="${n2(by + 30)}" width="1960" height="${n2(1100 - by)}" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>` + TF(bx, by, k, b.front)
    + chip(t, MK("ssame") - .2, 1520, 300, "the SAME water", 54, "#fff", "#1F5FD0") + chip(t, MK("s30") - .1, r.cx + 190, r.levelY, "30 °C", 60, P.sun); }
// 37: Basil, close, looks at his two paws (think pose): WARM? | COOL? beside him
function shotBasilPaws(t) { return deskCU(1300) + stageCast("basil", 700, 1390, 1130, t, { look: 2, poses: [[0, "thinking"]] })
  + (t > MK("swarm") - .2 ? TF(1300, 820, spring(t, MK("swarm") - .2, .4), feelIcon("warm", 1.3) + T(0, 140, "WARM", 52, "#fff", { x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` })) : "")
  + (t > MK("scool") - .2 ? TF(1620, 820, spring(t, MK("scool") - .2, .4), feelIcon("cool", 1.3) + T(0, 140, "COOL", 52, "#fff", { x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` })) : "")
  + say("s103", 1000, 230, t, { maxW: 560 }); }
// 38: side by side: SENSE OF TOUCH: A ROUGH IDEA (a paw in the water, WARM? COOL?) | THERMOMETER: THE EXACT TEMPERATURE (30 °C, traced)
function shotTouchVs(t) { const a = MK("srough") - .2, b = MK("sexact") - .2;
  let s = `<rect width="1920" height="1080" fill="#5A2A4A"/><rect x="50" y="410" width="880" height="520" rx="30" fill="#6E3A5E"/><rect x="990" y="410" width="880" height="520" rx="30" fill="#6E3A5E"/>`;
  s += bowlAt(t, 490, 900, .85, { kind: "tap", ph: 1 }, TF(490, 850, 1.0, pawE18({ L: 280 }))) + TF(320, 560, .7, feelIcon("warm")) + TF(660, 560, .7, feelIcon("cool")) + T(490, 590, "?", 90, "#fff", { x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` });
  const r = thermoInBowl(t, 1430, 900, .85, { th: { T: 30, trace: { lvl: clamp((t - b) / .6) } }, tk: .62, left: true }), bb = bowlE18(t, { kind: "tap", ph: 2 });
  s += TF(1430, 900, .85, bb.back) + r.th + TF(1430, 900, .85, bb.front) + r.stand + chip(t, b + .3, 1620, r.levelY, "30 °C", 56, P.sun);
  s += chip(t, a, 490, 980, "A ROUGH IDEA", 54, "#fff", "#9E1328") + chip(t, b, 1430, 980, "THE EXACT TEMPERATURE", 48, P.sun) + chip(t, a, 490, 460, "SENSE OF TOUCH", 50, "#fff", "#9E1328") + chip(t, b - .2, 1430, 460, "THERMOMETER", 50, "#fff", "#1F5FD0");
  return s + divider; }
// 39: side by side: ✗ EYE ABOVE (the sight line slants down: the reading is wrong) | ✓ EYE LEVEL (straight across to the bottom of the curved
// surface: 30 °C); the sight lines traced; Momo small at the right edge
function shotEyes(t) { const a = MK("slevel") - .2, b = MK("sabove") - .2, D = 22;
  let s = `<rect width="1920" height="1080" fill="#1F4A3A"/><rect x="50" y="200" width="880" height="760" rx="30" fill="#2C6450"/><rect x="990" y="200" width="880" height="760" rx="30" fill="#2C6450"/>`;
  const L = thClose(t, 620, 600, D, 30, { span: 14 }), R = thClose(t, 1560, 600, D, 30, { span: 14 });
  s += L.svg + R.svg;
  // left: the eye high at the left, looking down at the level
  s += TF(200, 330, .9, `<g transform="scale(-1 1) rotate(-25)">${eyeE11(t, 1, { look: 14 })}</g>`) + redTrace(`M240 352 L${n2(L.bx)} ${n2(L.Y)}`, clamp((t - b) / .6), 7);
  s += TF(1140, R.Y, .9, `<g transform="scale(-1 1)">${eyeE11(t, 1, { look: 14 })}</g>`) + redTrace(`M1190 ${n2(R.Y)} H${n2(R.bx)}`, clamp((t - a) / .6), 7);
  s += chip(t, b, 490, 900, "✗ EYE ABOVE: wrong", 48, "#fff", "#9E1328") + chip(t, a, 1430, 900, "✓ EYE LEVEL: 30 °C", 48, P.sun);
  return s + divider + stageCast("momo", 1790, 1078, 230, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("s105", 860, 120, t, { maxW: 740, size: 40 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["three-bowls"], scene: "side", label: "INSERT: three bowls, three thermometers: ICED 5 °C · TAP WATER 30 °C · WARM 40 °C (traced)", render: (t) => shotThree(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["middle-30", "basil"], scene: "side", label: "INSERT: the middle bowl, both of Basil's paws in it, its thermometer at 30 °C (traced)", render: (t) => shotBothIn(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil looks at his paws: one said WARM, one said COOL", render: (t) => shotBasilPaws(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["touch-vs"], scene: "side", label: "INSERT: SENSE OF TOUCH: A ROUGH IDEA | THERMOMETER: THE EXACT TEMPERATURE (SENSE OF TOUCH pops)", render: (t) => shotTouchVs(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["eyes", "momo"], scene: "side", label: "INSERT: ✗ EYE ABOVE | ✓ EYE LEVEL (the sight lines traced); Momo says it", render: (t) => shotEyes(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / .9) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easel18(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1430, 470], RR = 230;
  const lines = `<g filter="url(#drop)"><rect x="50" y="240" width="1000" height="480" rx="28" fill="#FFFDF6"/></g>` + T(90, 310, "MY NOTES", 44, "#1F7A5A", { a: "start", ls: 4 })
    + [["1", "Temperature is measured", "in degree Celsius."], ["2", "Read the thermometer", "as soon as the bulb goes in."]].map(([n, a, b], i) => { const y = 400 + i * 170;
      return `<circle cx="118" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(118, y + 13, n, 40, "#fff") + `<text x="170" y="${y + 12}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="48" fill="${P.ink}">${esc(a)}</text><text x="170" y="${y + 74}" font-family="Atkinson Hyperlegible" font-weight="700" font-size="48" fill="${P.ink}">${esc(b)}</text>`; }).join("");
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
const fixedCard = () => { const f = "Atkinson Hyperlegible", w2 = tw("as soon as the bulb goes in.", 46, 700, f), row = (y, s, c = P.ink) => `<text x="-450" y="${y}" font-family="${f}" font-weight="700" font-size="46" fill="${c}">${esc(s)}</text>`;
  return `<g filter="url(#drop)"><rect x="-500" y="-280" width="1000" height="480" rx="24" fill="#FFFDF6"/></g>` + row(-190, "Read the thermometer") + row(-110, "as soon as the bulb goes in.", "#8E86A8")
    + `<path d="M-456 -126 H${n2(-444 + w2)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>` + row(-20, "when the red liquid stops", "#1F8A4C") + row(60, "rising or falling.", "#1F8A4C") + T(400, 140, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1330, 1150, .68, easel18(t, { lit: noteLit(t) })) + stageCast("basil", 500, 1360, 960, t, { look: 3, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit; Basil small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easel18(t, { lit: noteLit(t) })) + stageCast("basil", 1730, 1092, 330, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 300, t, { maxW: 560, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'as soon as the bulb goes in' struck through in red; the green rewrite; Pip says why", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1190, 1250, .92, easel18(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 220, 1080, 320, t, { look: 3, poses: [[0, "pointing"], [LB("n104") + .1, "arms_crossed"]] }) + say("n104", 250, 300, t, { maxW: 380, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(580, 640, .95, fixedCard())) + stageCast("basil", 1320, 1380, 1120, t, { flip: true, look: -2, poses: [[0, "oops"]] }) + say("n105", 760, 150, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Pip arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easel18(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["stop", "rising", "falling"], 960)
      + stageCast("momo", 250, 900, 360, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1500, 900, 350, t, { flip: true, look: -3, poses: [[0, "oops"]] }) + stageCast("pip", 1730, 900, 340, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] })
      + say("n106", 640, 190, t, { maxW: 640, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy",
    render: (t) => bg("stage") + TF(330, 1000, .37, easel18(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 390, t, { poses: [[0, "oops"]], look: 3 }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: the middle bowl, two paws in it (icons): the paw from the ICED bowl (a dashed path from the small iced bowl) feels WARM; the paw from
// the WARM bowl feels COOL; one thermometer at 30 °C
function shotAnswerPaws(t) { const a = MK("afw") - .2, b = MK("afc") - .2, k = 1.3;
  const paws = TF(870, 760, 1.25, pawE18({ L: 300 })) + TF(1050, 760, 1.25, pawE18({ L: 300 }));
  const r = thermoInBowl(t, 960, 980, k, { th: { T: 30 }, tk: .55, dx: 110, stand: false });
  let s = `<rect width="1920" height="1080" fill="#14385A"/>` + bowlAt(t, 960, 980, k, { kind: "tap", tag: "TAP WATER", tagY: -54, tagX: -60, ph: 1 }, paws + r.th)
    + bowlAt(t, 260, 1000, .6, { kind: "iced", tag: "ICED", ph: 2 }) + bowlAt(t, 1660, 1000, .6, { kind: "warm", tag: "WARM", ph: 3 })
    + `<path d="M300 800 Q520 380 860 300" stroke="#9FDBFF" stroke-width="8" stroke-dasharray="20 16" fill="none"/><path d="M1620 800 Q1400 380 1060 300" stroke="#FFB36B" stroke-width="8" stroke-dasharray="20 16" fill="none"/>`;
  s += t > a ? TF(560, 440, spring(t, a, .45), feelIcon("warm", 1.25) + T(0, 130, "feels WARM", 50, "#fff", { x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` })) : "";
  s += t > b ? TF(1360, 460, spring(t, b, .45), feelIcon("cool", 1.25) + T(0, 130, "feels COOL", 50, "#fff", { x: `stroke="${P.ink}" stroke-width="10" paint-order="stroke"` })) : "";
  return s + chip(t, LA("a102") + .2, 1200, r.levelY, "30 °C", 52, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (one warm, one cool) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("one") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("one") + .5] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["answer-paws"], scene: "answer", label: "INSERT: the middle bowl: the iced paw feels WARM, the warm paw feels COOL; one thermometer at 30 °C", render: (t) => shotAnswerPaws(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("momo", 1360, 1040, 380, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: the same water, two different feelings! (oops, then a grin)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#FFD9A0" opacity=".22"/>` + TF(320, 760, .7, x2fixCard(t, 2)) + stageCast("pip", 1300, 1420, 1180, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a104") + .1, "cheer"], [LB("a104") + 1.2, "sit"]], achieved: true }) + say("a104", 600, 700, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: my paws are not thermometers. Noted! (oops)",
    render: (t) => deskCU(1300) + TF(1610, 760, .7, x2fixCard(t, 3)) + stageCast("momo", 680, 1430, 1220, t, { look: 2, poses: [[0, "oops"], [LB("a105") + .1, "pointing"], [LB("a105") + 1.2, "sit"]] }) + say("a105", 1300, 760, t, { maxW: 560 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF (v4) ----------------------------------------------------------------
   Back at the Help Desk and the same bowl of tap water: Pip (behind the desk, his sit painting) lowers the thermometer on its stand into the
   water, bulb fully in and clear of the bowl; the red liquid creeps up to 30 and stops; his eye exactly level with the bottom of its
   curved surface (the dashed sight line); DING! in the gap; the reading red-traced: 30 °C; then "So THAT's how! ..." */
const PAY = { bx: 1180, by: 900, k: 1.55, pip: { x: 640, h: 760 } };
function shotPayoff(t) { const d0 = MK("ydip"), u = eio(clamp((t - d0) / 1.0)), Tn = lerp(28, 30, eio(clamp((t - d0 - .9) / .7)));
  const r = thermoInBowl(t, PAY.bx, PAY.by, PAY.k, { th: { T: Tn, trace: { lvl: clamp((t - MK("yding") - .1) / .5) } }, tk: .62, left: false, bulbY: lerp(-250, -70, u) });
  const b = bowlE18(t, { kind: "tap", tag: "TAP WATER", tagX: -150, ph: 1 });
  // Pip's eye at the level: his sit painting's eye (the nearer one at sprite (612, 232)) on the line y = the reading at 30
  const S = SPR.pip_sit_closed, s0 = PAY.pip.h / S.bh, lvl = PAY.by + (-70 + thY(30) * .62) * PAY.k, py = lvl - (232 - S.ay) * s0, eye = sprPt("pip", PAY.pip.x, py, PAY.pip.h, 612, 232);
  return stageBG("vd3", [960, 700], 1.7, [960, 600], { blur: 3 }) + `<rect x="-20" y="${PAY.by - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/>`
    + stageCast("pip", PAY.pip.x, py, PAY.pip.h, t, { look: 0, poses: [[0, "sit"]], noreact: true, shadow: false, jump: [[MK("yding") + .05, 10]] })
    + `<rect x="-20" y="${PAY.by + 30}" width="1960" height="200" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(PAY.bx, PAY.by, PAY.k, b.back) + r.th + TF(PAY.bx, PAY.by, PAY.k, b.front) + r.stand
    + (t > d0 + 1.4 ? `<path d="M${n2(eye[0] + 40)} ${n2(eye[1])} H${n2(r.cx + (TH.bx - 8) * r.kk)}" stroke="#FFF3B0" stroke-width="6" stroke-dasharray="16 12" opacity=".95"/>` : "")
    + sfxWord(t, d0 + .5, 1580, 760, "SPLOSH!", { size: 80, d: .9, rot: 6, col: "#BFF3FF" }) + sfxWord(t, MK("yding"), 1580, 760, "DING!", { size: 96, d: 1.2, rot: 6 })
    + chip(t, MK("yding") + .1, r.cx + 210, lvl + 100, "30 °C", 64, P.sun) + say("y101", 800, 140, t, { maxW: 760 }) + HUD(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "bowl", "thermometer"], scene: "payoff", label: "WIDE (the payoff): back at the Help Desk, Pip reads the thermometer in the tap water at eye level: 30 °C (DING!)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v3: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over the scene's set (not yet lit) while Pip pops big into his purple
   disc and says "Say it with me!", then the card alone, read by Pip (lib.js markCard), held about 2.5 s. Card 1 after the ZOOM IN!, card 2
   after the ride, card 3 after the side by side, card 4 after the answer: each alone, with a beat between. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: "#8B5CF6", keyAt: [0, 5, 6, 7, 8], bgc: "#2A2266", size: 62, set: "zoom" },
  { sid: "m2s", id: "m102", who: "pip", disc: "#8B5CF6", keyAt: [4, 5, 6, 7, 8, 9], bgc: "#B0451F", size: 60, others: ["momo", "basil"], set: "ride" },
  { sid: "m3s", id: "m103", who: "pip", disc: "#8B5CF6", keyAt: [0, 5, 7, 8], bgc: "#1F6E5A", size: 62, set: "side" },
  { sid: "m4s", id: "m104", who: "pip", disc: "#8B5CF6", keyAt: [1, 2, 3, 6], bgc: "#2F5FA8", size: 60, others: ["momo", "basil"], set: "answer" }];
const MSFOOT = "Primary 4 Science · Energy · Heat: temperature";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "zoom" ? shotStep3(MK("zread") + 1) : m.set === "ride" ? popDst(t) : m.set === "side" ? shotThree(SCN.side.t0 + 4) : shotAnswerPaws(MK("afc") + 1)}</g>`;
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
// the two shots of card i: the intro from t0 (straight after the beat; card 2 after the POP! back's wide), then the card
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
    render: (t) => deskWide(t, { pipBehind: 1, pbx: 1150, th: 1, bj: [[SCN.home.t0 + .4, 14]], bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_thermometer", "hk_degree_celsius"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#E8642A"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_laboratory_thermometer", "hk_sense_of_touch"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the trio read along (5, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P4 spelling list 18 (TheOneApp spell-words.js: five of no. 18's pairs:
   temperature, thermometer, degree Celsius, laboratory thermometer, sense of touch), spelt the same; = script.py KEYWORDS (the read-along),
   in the order first said where the shelf shows: TEMPERATURE (h004, the welcome), THERMOMETER and DEGREE CELSIUS (z103), LABORATORY
   THERMOMETER (z104), SENSE OF TOUCH (s104). Each pops where the shot keeps a space free (o.at), with the chime. */
[["TEMPERATURE", "kwtemp", { at: [900, 190], size: 96 }], ["THERMOMETER", "kwtherm", { at: [440, 300], size: 80 }], ["DEGREE CELSIUS", "kwdeg", { at: [1420, 640], size: 76 }],
 ["LABORATORY THERMOMETER", "kwlab", { at: [760, 200], size: 74 }], ["SENSE OF TOUCH", "kwtouch", { at: [960, 150], size: 84 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_temperature", "hk_thermometer", "hk_degree_celsius", "hk_laboratory_thermometer", "hk_sense_of_touch");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 180, gap: 118, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, gapCut("z109", "m1s")), ...SH_RIDE(), ...msCard(1, Math.max(MK("popmove") + TRX.dur(TRS, "pop") + .8, gapCut("r107", "m2s"))),
  ...SH_SIDE(), ...msCard(2, gapCut("s105", "m3s")), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, gapCut("a105", "m4s")), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
