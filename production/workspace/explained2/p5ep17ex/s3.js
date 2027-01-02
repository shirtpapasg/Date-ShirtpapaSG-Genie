// s3.js: P5 EP17 Explained: SIDE BY SIDE (two tubes of limewater in a rack for the same time: BREATH (a straw, a pupil's hand) | ROOM AIR (a
// small hand pump, PSSHH!); then the two red-traced: CLOUDY | ALMOST CLEAR; Basil: more carbon dioxide, noted; two cool mirrors: NO BREATH |
// BREATH (only that one fogs up); the fogged mirror close, the fog fading: MORE WATER VAPOUR THAN THE AIR AROUND IT), MARK SENTENCE CARD 1
// (Basil: "Limewater turns cloudy."), SPOT THE MISTAKE (Momo's MY NOTES easel at the party, THREE statements, the mistake on LINE 3: "Exhaled air
// has less nitrogen than inhaled air."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "less nitrogen than"
// struck through in red, "The amount of nitrogen stays the same." written under it in green; Momo shy through the fix (her mouth still moves on
// her own line: no keepPose on a speaker), Basil reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake), THE
// ANSWER (card 2 lights; two 100-square grids, INHALED AIR | EXHALED AIR: OXYGEN 21 | 16, NITROGEN 78 | 78; the carbon dioxide squares close:
// ABOUT 0.04 | ABOUT 4.4; an MRT window's fog red-traced: WATER VAPOUR → TINY WATER DROPLETS; the score (YOU +1, Momo +1); Pip: so I do breathe
// out some oxygen), MARK SENTENCE CARD 2 (Pip), THE PAYOFF (at the party Basil ties one more balloon to the bunch and hangs a tag on it
// (STICK!): EXHALED AIR · LESS OXYGEN · MORE CARBON DIOXIDE: "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 28: two tubes in a rack (a pale ground): BREATH (a straw, a pupil's hand, BLOW OUT ONLY) | ROOM AIR (the hand pump's tube, PSSHH!); both
// still clear (bubbles in both): SIDE BY SIDE, FOR THE SAME TIME
const R2 = { x: 900, y: 990, k: .95, gap: 640 }, RL517 = R2.x - R2.gap / 2, RR517 = R2.x + R2.gap / 2;
const PUMP517 = [1720, 640];
function shotTubes(t, o = {}) { const sq = Math.max(0, Math.sin(t * 5)), b = o.bare ? 1 : clamp((t - MK("stubes") + .2) / .4);
  const pipe = [(PUMP517[0] - 190 - RR517) / R2.k, (PUMP517[1] - R2.y + 30 * R2.k) / R2.k];
  let s = softGround("#E8F2FB", "#FFFFFF", 281) + TF(R2.x, R2.y, R2.k, rack517(2, R2.gap / R2.k))
    + TF(RL517, R2.y - 30 * R2.k, R2.k, tube517(t, { straw: 1, bub: b }) + TF(7, -820, 1, hand517()))
    + TF(RR517, R2.y - 30 * R2.k, R2.k, tube517(t, { pipe, bub: b })) + TF(R2.x, R2.y, R2.k, rackFront517(2, R2.gap / R2.k))
    + `<g transform="translate(${PUMP517[0]} ${PUMP517[1]}) scale(-1 1)">${pump517(t, { sq: b * sq })}</g>`;
  if (o.bare) return s;
  return s + chipA(t, MK("sside") - .1, 900, 90, "SIDE BY SIDE", 46, P.sun) + chipA(t, MK("stime") - .1, 900, 450, "FOR THE SAME TIME", 40, "#fff", "#2F5F88")
    + chipA(t, MK("stubes") - .1, 260, 620, "BREATH", 50, "#fff", "#C2410C") + chipA(t, MK("stubes") + .2, 1620, 840, "ROOM AIR", 50, "#fff", "#2F5F88")
    + LAB(TF(260, 760, spring(t, SCN.side.t0 + .3, .4) * .8, badge517("BLOW OUT ONLY", "#B5162E")))
    + sfxWord(t, MK("stubes") + .3, 1560, 470, "PSSHH!", { size: 56, d: 1.3, rot: 6 }); }
// 29: the two tubes after the same time (a deep navy ground: never the pale look of 28), red-traced: CLOUDY | ALMOST CLEAR
function shotResult(t) { const m = clamp((t - MK("sbreath") + .1) / .9), trL = clamp((t - MK("scloudy") + .1) / .7), trR = clamp((t - MK("sclear") + .1) / .7);
  return softGround("#1E2A4A", "#2E3E6A", 291) + TF(R2.x, R2.y, R2.k, rack517(2, R2.gap / R2.k))
    + TF(RL517, R2.y - 30 * R2.k, R2.k, tube517(t, { milk: m }) + redTrace(tubeTrace517, trL, 9, R2.k)) + TF(RR517, R2.y - 30 * R2.k, R2.k, tube517(t, { milk: .08 }) + redTrace(tubeTrace517, trR, 9, R2.k))
    + TF(R2.x, R2.y, R2.k, rackFront517(2, R2.gap / R2.k))
    + chipA(t, SCN.side.t0, RL517, 170, "BREATH", 46, "#fff", "#C2410C") + chipA(t, SCN.side.t0, RR517, 170, "ROOM AIR", 46, "#fff", "#2F5F88")
    + chipA(t, MK("scloudy") - .1, RL517 - 330, 640, "CLOUDY", 56, "#fff", "#5E5E68") + chipA(t, MK("sclear") - .1, RR517 + 340, 640, "ALMOST CLEAR", 44, P.sun); }
// 30 CU: Basil (dry; his talking painting on his line), the cloudy tube in a round panel beside him (a deep plum ground)
function shotBasilNoted(t) { return softGround("#5A2A4A", "#7A4A6A", 301) + roundPanel(1450, 640, 230, `<rect x="1220" y="410" width="460" height="460" fill="#1E2A4A"/>` + TF(1450, 640 + 330 * .7, .7, tube517(t, { milk: 1 })), "#1E2A4A", "bn517")
  + stageCast("basil", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("s103") - .15, "sit"], [LB("s103") + .1, "arms_crossed"]] }) + say("s103", 1060, 170, t, { maxW: 560 })
  + chipA(t, MK("smore") - .1, 1450, 960, "MORE CARBON DIOXIDE", 42, "#fff", GAS517.c); }
// 31: two cool mirrors (a teal ground): NO BREATH | BREATH; only the one breathed on fogs up (the breath a dotted path: it cannot be seen)
const MR = { y: 470, r: 210, xl: 520, xr: 1300 };
function shotMirrors(t, o = {}) { const f = o.bare ? 1 : clamp((t - MK("sbreathe") - .3) / 1.2);
  let s = softGround("#0F5A6A", "#1E7A86", 311) + TF(MR.xl, MR.y, 1, mirror517(t, MR.r, {})) + TF(MR.xr, MR.y, 1, mirror517(t, MR.r, { fog: f }));
  if (o.bare) return s;
  const br = clamp((t - MK("sbreathe") + .2) / .5);
  if (br > .02) s += OP(br * (1 - clamp((t - MK("sfogs") - 1) / .5)), `<path d="M1700 1000 Q1560 760 ${MR.xr + 120} ${MR.y + 120}" stroke="#FFE3C9" stroke-width="10" fill="none" stroke-dasharray="4 28" stroke-linecap="round" stroke-dashoffset="${n2(-t * 60)}"/>`);
  return s + chipA(t, MK("smirrors") - .1, 960, 90, "TWO COOL MIRRORS", 44, P.sun) + chipA(t, MK("smirrors") + .3, MR.xl, 1000, "NO BREATH", 46, "#fff", "#2F5F88") + chipA(t, MK("sbreathe") - .1, MR.xr, 1000, "BREATH", 46, "#fff", "#C2410C")
    + chipA(t, MK("sfogs") - .1, MR.xr + 330, 820, "FOGS UP", 44, "#fff", "#1F7A8A"); }
// 32: the fogged mirror close (a warm sand ground: another ground again), the fog fading from its edges: MORE WATER VAPOUR THAN THE AIR AROUND IT
function shotFogMirror(t) { const fd = clamp((t - LA("s105") - .5) / 3.2);
  return softGround("#F2D9B0", "#FFF3DE", 321) + TF(720, 500, 1, mirror517(t, 330, { fog: 1, fade: fd })) + LAB(redTrace("M390 500 A330 330 0 1 0 1050 500 A330 330 0 1 0 390 500Z", clamp((t - MK("smwv") + .1) / .8), 9))
    + chipA(t, LA("s105") + .1, 1450, 500, "TINY WATER DROPLETS", 40, "#fff", "#2F5F88") + chipA(t, MK("smwv") - .1, 1450, 640, "MORE WATER VAPOUR", 46, "#fff", "#1F7A8A") + chipA(t, MK("smwv") + .5, 1450, 760, "THAN THE AIR AROUND IT", 38, P.sun); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-tubes"], scene: "side", label: "INSERT: side by side: two tubes of limewater in a rack for the same time: BREATH (a straw, a pupil's hand; BLOW OUT ONLY) | ROOM AIR (a small hand pump, PSSHH!), both still clear", away: 1, render: (t) => shotTubes(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["two-results"], scene: "side", label: "INSERT: the two tubes after the same time, red-traced: BREATH: CLOUDY | ROOM AIR: ALMOST CLEAR", away: 1, render: (t) => shotResult(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["basil", "tube"], scene: "side", label: "CLOSE-UP: Basil: So exhaled air has more carbon dioxide. Noted. (the cloudy tube beside him: MORE CARBON DIOXIDE)", render: (t) => shotBasilNoted(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["two-mirrors"], scene: "side", label: "INSERT: two cool mirrors: NO BREATH | BREATH: only the one breathed on fogs up (FOGS UP)", away: 1, render: (t) => shotMirrors(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["fog-mirror"], scene: "side", label: "INSERT: the fogged mirror close, red-traced, the fog fading: TINY WATER DROPLETS, MORE WATER VAPOUR, THAN THE AIR AROUND IT", away: 1, render: (t) => shotFogMirror(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the party soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("party517", [wx, 600], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM517(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 560], RR517 = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM517}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "Exhaled air has more water vapour", "than inhaled air."], ["2", "Limewater turns cloudy with", "carbon dioxide."], ["3", "Exhaled air has less nitrogen than", "inhaled air."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR517 - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR517, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR517 + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 280, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM517, z = 44, row = (x, y, s, c = INK517, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Exhaled air has ", w0 = "less nitrogen than", xa = -510 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-560" y="-280" width="1120" height="560" rx="24" fill="#FFFDF6"/></g>` + row(-510, -170, p0) + row(xa, -170, w0, "#8E86A8") + row(-510, -110, "inhaled air.")
    + `<path d="M${n2(xa - 6)} -184 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, 10, "The amount of nitrogen", "#1F8A4C", 50) + row(-510, 80, "stays the same.", "#1F8A4C", 50) + T(460, 200, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES at the party; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1270, 1220, .62, easelM517(t, { lit: noteLit(t) })) + stageCast("momo", 540, 1350, 840, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (limewater turns cloudy with carbon dioxide), then line 3 lit (exhaled air has less nitrogen than inhaled air); Momo small at the side, reading",
    /* fix 12 Dec (audit pattern A): the whole board in frame (line 3, the mistake, was below the frame); Momo bigger, leaning to each line she reads, a hop on each, a pointer at the lit line */
    render: (t) => spotBG(t, 600) + TF(840, 1250, .85, easelM517(t, { lit: noteLit(t), ptr: 1 })) + stageCast("momo", 1715, 1080, 430, t, { flip: true, look: -4 - 3 * Math.sin(t * 1.4), poses: [[0, "sit"]], jump: [[LA("n102") - .12, 12], [LA("n102b") - .12, 12]] }) + say("n102", 880, 200, t, { maxW: 640, size: 40 }) + say("n102b", 880, 200, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'less nitrogen than' struck through in red; 'The amount of nitrogen stays the same.' in green under it; Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(900, 1180, .8, easelM517(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1740, 1080, 330, t, { flip: true, look: -3 - 2 * Math.sin(t * 1.2), poses: [[0, "oops"]], keepPose: true, jump: [[MK("strike") + .1, 10]] }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 371) + LAB(TF(1480, 770, .66, fixedCard())) + stageCast("momo", 600, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "momo", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (sure), Pip thinking, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .4, easelM517(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["nitrogen,", "different", "amounts", "inhaled", "exhaled"], 960, 7)
      + stageCast("basil", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1500, 900, 300, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + stageCast("momo", 1740, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1010, .35, easelM517(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 44: two 100-square grids (a mint ground): INHALED AIR | EXHALED AIR; the oxygen squares red-traced: OXYGEN 21 | 16; NITROGEN 78 | 78
const GI = { c: 56, y: 230, xl: 200, xr: 1010 };
const oxTrace = (x, c) => `M${x - 8} ${GI.y + 7 * c - 8} h${10 * c + 16} v${3 * c + 16} h${-10 * c - 16}Z`;
function shotGrids(t, o = {}) { const u = o.bare ? 1 : clamp((t - LA("a102") + .3) / 1.2), hl = null, c = GI.c;
  const s = softGround("#E4F4EE", "#FFFFFF", 441) + TF(GI.xl, GI.y, 1, gridIO517(t, c, "in", { u, hl, pulse: o.bare ? null : "o" })) + TF(GI.xr, GI.y, 1, gridIO517(t, c, "out", { u, hl, pulse: o.bare ? null : "o", morph: o.bare ? 1 : clamp((t - MK("a16") + .9) / 1.1) }));
  if (o.bare) return s;
  return s + chipA(t, SCN.answer.t0, GI.xl + 5 * c, 150, "INHALED AIR", 44, "#fff", "#2F6FD6") + chipA(t, SCN.answer.t0, GI.xr + 5 * c, 150, "EXHALED AIR", 44, "#fff", "#E8731A")
    + LAB(redTrace(oxTrace(GI.xl, c), clamp((t - MK("a21") + .1) / .6), 8)) + LAB(redTrace(oxTrace(GI.xr, c), clamp((t - MK("a16") + .1) / .6), 8))
    + chipA(t, MK("a21") - .1, GI.xl + 5 * c, 880, "OXYGEN: ABOUT 21 IN 100", 40, GAS517.o, "#fff") + chipA(t, MK("a16") - .1, GI.xr + 5 * c, 880, "OXYGEN: ABOUT 16 IN 100", 40, GAS517.o, "#fff")
    + chipA(t, LA("a102") + .8, 960, 1000, "NITROGEN: 78 | 78", 40, "#fff", GAS517.n); }
// 45: the carbon dioxide squares close (a deep navy ground: never the pale look of 44): the last two rows of each grid big, red-traced: ABOUT
// 0.04 IN 100 | ABOUT 4.4 IN 100 (spoken: "about four")
const GC = { c: 116, y: 480, xl: 140, xr: 1040 };
function shotCO2Sq(t) { const c = GC.c, clip = (id, x) => `<clipPath id="${id}"><rect x="${x - 10}" y="${GC.y - 10}" width="${6 * c + 20}" height="${2 * c + 20}" rx="16"/></clipPath>`;
  const part = (id, x, kind) => clip(id, x) + `<g clip-path="url(#${id})">${TF(x - 4 * c, GC.y - 8 * c, 1, gridIO517(t, c, kind, { hl: "c", pulse: "c" }))}</g><rect x="${x - 10}" y="${GC.y - 10}" width="${6 * c + 20}" height="${2 * c + 20}" rx="16" fill="none" stroke="#fff" stroke-width="6"/>`;
  return softGround("#1E2A4E", "#2E3E6E", 451) + part("gcl517", GC.xl, "in") + part("gcr517", GC.xr, "out")
    + chipA(t, SCN.answer.t0, GC.xl + 3 * c, 400, "INHALED AIR", 40, "#fff", "#2F6FD6") + chipA(t, SCN.answer.t0, GC.xr + 3 * c, 400, "EXHALED AIR", 40, "#fff", "#E8731A")
    + LAB(redTrace(`M${GC.xl + 5 * c - 8} ${GC.y + c - 8} h${c + 16} v${c + 16} h${-c - 16}Z`, clamp((t - MK("aco2") + .1) / .6), 8))
    + LAB(redTrace(`M${GC.xr - 8} ${GC.y + c - 8} h${4 * c + 16} v${c + 16} h${-4 * c - 16}Z`, clamp((t - MK("a4") + .1) / .6), 8))
    + chipA(t, MK("aco2") - .1, GC.xl + 3 * c, 820, "CARBON DIOXIDE: ABOUT 0.04 IN 100", 34, "#fff", GAS517.c) + chipA(t, MK("a4") - .1, GC.xr + 3 * c, 820, "ABOUT 4.4 IN 100", 40, "#fff", GAS517.c)
    + chipA(t, MK("aup") - .1, 960, 960, "GOES UP", 46, P.sun); }
// 46: a cool MRT window's fog, red-traced (a train interior): THE FOG: TINY WATER DROPLETS · FROM THE WATER VAPOUR IN YOUR BREATH
function shotTrainFog(t, o = {}) { const s = mrt517(t, { fog: 1 }); if (o.bare) return s;
  return s + LAB(redTrace("M640 480 A320 230 0 1 0 1280 480 A320 230 0 1 0 640 480Z", clamp((t - MK("afog") + .1) / .7), 9))
    + chipA(t, MK("afog") - .1, 620, 960, "THE FOG: TINY WATER DROPLETS", 38, "#fff", "#2F5F88") + chipA(t, MK("awv") - .1, 1330, 1010, "WATER VAPOUR IN YOUR BREATH", 36, "#fff", "#1F7A8A"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (yes, but less) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101b", "a102"), kind: "INS", subj: ["two-grids"], scene: "answer", label: "INSERT: two 100-square grids, INHALED AIR | EXHALED AIR; the oxygen squares red-traced: OXYGEN ABOUT 21 IN 100 | ABOUT 16 IN 100; NITROGEN 78 | 78", away: 1, render: (t) => shotGrids(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["co2-squares"], scene: "answer", label: "INSERT: the carbon dioxide squares close, red-traced: ABOUT 0.04 IN 100 | ABOUT 4.4 IN 100: GOES UP", away: 1, render: (t) => shotCO2Sq(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "INS", subj: ["train-fog"], scene: "answer", label: "INSERT: a cool MRT window's fog, red-traced: THE FOG: TINY WATER DROPLETS, WATER VAPOUR IN YOUR BREATH", away: 1, render: (t) => shotTrainFog(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 400, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["pip", "card-2"], scene: "answer", label: "CLOSE-UP: Pip: Um... so I do breathe out some oxygen. Phew. (card 2's picture beside him)",
    render: (t) => softGround("#2A4A7A", "#3E64A0", 481) + TF(1450, 720, .62, x2fixCard(t, 2))
      + stageCast("pip", 620, 1430, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("a106") - .15, "sit"], [LB("a106") + .15, "cheer"]] }) + say("a106", 1060, 150, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   At the party: Basil ties one more balloon to the bunch and hangs a tag on it (STICK!; a short WIDE); then the MEDIUM: Basil close by the
   tagged bunch: "So THAT's how! My balloons hold exhaled air: less oxygen, more carbon dioxide!". */
const tagOn = (t) => clamp((t - MK("yta") - .3) / .5);
// Basil holds one more balloon (his sitting, talking painting) until he ties it to the bunch (STICK!)
const tiedBalloon517 = (t0) => { const h = heldBalloon517({ col: BAL517[0] }); return (name, t) => t < t0 ? h(name, t) : ""; };
function shotPayWide(t) { const a = MK("yta");
  return stageBG("party517", [1100, 640], 1.15, [960, 560]) + TF(1420, 1040, .74, balloonBunch517(t, 1, { tag: tagOn(t), add: clamp((t - a - .6) / .35) })) + stageCast("pip", 380, 1000, 380, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("momo", 740, 1000, 390, t, { look: 3, poses: [[0, "surprised"], [a + .9, "cheer"]] })
    + stageCast("basil", 1100, 1030, 430, t, { poses: [[0, "sit"]], noreact: true, held: tiedBalloon517(a + .6), look: 3, achieved: true, jump: [[a + .8, 12]] })
    + sfxWord(t, a + .6, 1420, 560, "STICK!", { size: 64, d: 1.0, rot: -6 }) + LOGO(t); }
// the MEDIUM: the tagged bunch big at the left (its tag readable: EXHALED AIR, LESS OXYGEN, MORE CARBON DIOXIDE), Basil at the right, proud
function shotPayoff(t) { return stageBG("party517", [1500, 700], 2.0, [960, 560], { blur: 6 }) + TF(470, 1080, 1.25, balloonBunch517(t, 1, { tag: 1, add: 1 }))
    + stageCast("basil", 1260, 1090, 820, t, { flip: true, look: -2, achieved: true, poses: [[0, "sit"]] })
    + say("y101", 1200, 190, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "balloon-tag"], scene: "payoff", label: "WIDE (the payoff): at the party Basil ties one more balloon to the bunch and hangs a tag on it (STICK!): EXHALED AIR · LESS OXYGEN · MORE CARBON DIOXIDE", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "balloon-tag"], scene: "payoff", label: "MEDIUM (the payoff): Basil close by the tagged bunch (the tag: EXHALED AIR, LESS OXYGEN, MORE CARBON DIOXIDE): So THAT's how!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just before): card 1
   Basil (5.4: the side by side: "So exhaled air has more carbon dioxide. Noted."), card 2 Pip (5.4: "so I do breathe out some oxygen. Phew."). */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [0, 2], bgc: "#2A4A6A", size: 72, others: ["pip", "momo"], set: "tubes" },        /* Basil: the side by side (more carbon dioxide) */
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [0, 1, 3, 4, 5, 6, 8, 9], bgc: "#6A3A7A", size: 54, others: ["momo", "basil"], set: "grids" }];   /* Pip: "so I do breathe out some oxygen" */
const MSFOOT = "Primary 5 Science · Systems · Respiratory and Circulatory Systems: inhaled and exhaled air";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "tubes" ? shotTubes(t, { bare: 1 }) : shotGrids(t, { bare: 1 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "answer"];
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
  { t0: gapCut("uk_exhaled_air", "hk_water_vapour"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_limewater", "hk_cloudy"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 230, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1480, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1730, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (TheOneApp spelling list 17: inhaled
   air, exhaled air, water vapour, limewater, cloudy, carbon dioxide), spelt the same. Each pops in the order first said: INHALED AIR (l102) and
   EXHALED AIR (l102b) in the pick, WATER VAPOUR (z102) on the fog, LIMEWATER, CLOUDY and CARBON DIOXIDE (z104b) on the clear tube (the tube
   stays clear: only the words pop); the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order. Each
   pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. No key word in the cold open. */
[["INHALED AIR", "kwin", { at: [1250, 900], size: 70 }], ["EXHALED AIR", "kwex", { at: [1250, 900], size: 70 }], ["WATER VAPOUR", "kwwv", { at: [560, 200], size: 66 }],
 ["LIMEWATER", "kwlime", { at: [480, 240], size: 72 }], ["CLOUDY", "kwcloud", { at: [480, 560], size: 80 }], ["CARBON DIOXIDE", "kwco2", { at: [480, 860], size: 62 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_inhaled_air", "hk_exhaled_air", "hk_water_vapour", "hk_limewater", "hk_cloudy", "hk_carbon_dioxide");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
window.KWRC = { y0: 230, gap: 118, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...msCard(0, MK("card1") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(1, MK("card2") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
