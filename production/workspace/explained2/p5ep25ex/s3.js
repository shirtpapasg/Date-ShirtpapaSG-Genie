// s3.js: P5 EP25 Explained: SIDE BY SIDE (a torch and a TV remote; the torch cut away: two batteries end to end, the join ringed: END TO
// END, BUMP TO FLAT; the remote's battery bay: side by side, the metal strip lit: SIDE BY SIDE, METAL STRIP, the strip joins a bump to a flat
// end; Momo: still in series! (the remote in a round panel); the results table, three runs, the AVERAGE row lights (AVERAGE, RELIABLE pop);
// card 2 (Basil)), SPOT THE MISTAKE (Pip's MY NOTES easel, THREE statements, the mistake on LINE 2: "Batteries work however they are
// turned."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "work however they are turned." struck through in
// red, "Batteries must be joined positive to negative." in green under it, the doodle's bright bulb going dim; three batteries with the middle
// one turned round: AS DIM AS ONE BATTERY; Pip shy through the fix (his mouth still moves on his own line: no keepPose on a speaker); Momo
// reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 3 lights: THE ANSWER; two torches:
// TWO BATTERIES bright, ONE BATTERY AND A WIRE dimmer, the dim bulb ringed; the circuit diagram in standard symbols, one battery and a wire,
// dashes still running round: CLOSED, IT STILL LIGHTS; the score (YOU +1, Pip +1); Basil: one battery is less than two; card 3 (Basil)),
// SAFE HANDS (the yellow ⚠ SAFE HANDS badge: BATTERIES ONLY with a tick, a wall socket with a cross: NEVER THE SOCKETS, a glass of water with
// a cross: DON'T MIX; Momo beside a battery, a wire across its two ends crossed out: NEVER ACROSS THE ENDS), THE PAYOFF (the Help Desk: the
// torch close: the wire out, the battery back in (CLICK!), the torch shines (GLOW!); then Momo beside her bright torch: "So THAT's how! Both
// batteries back in. Two in series, bright!"), the MARK SENTENCE cards (3), THE CLOSE, the KEY-WORD SHELF and the shot list.

/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32 INSERT: a torch (cut away, two batteries end to end) and a TV remote (its bay open, two batteries side by side), labelled
function shotSideBoth(t) { return softGround("#FFF6E4", "#FFFFFF", 321) + TF(620, 560, .95, torch525(t, { lit: 1, flow: 1, beamL: 300 })) + TF(1400, 570, .7, remote525(t, { hl: .45 }))
    + chipA(t, MK("storch") - .1, 620, 820, "TORCH", 50, "#fff", "#2270A8") + chipA(t, MK("sremote") - .1, 1400, 1010, "TV REMOTE", 46, "#fff", "#5A5470"); }
// 33 INSERT: the torch big, cut away: the two batteries end to end, the join ringed red (the front bump to the back flat end): END TO END,
// BUMP TO FLAT; the bump and the flat end glow at the join
const TC = { x: 860, y: 560, k: 1.6 };
function shotTorchJoin(t) { const r = clamp((t - MK("sbump") + .1) / .6), g = pulse(t, MK("sbump") - .1, .05, 2.0), jx = TC.x + (TOR525.back + 112 * .96) * TC.k;
  return softGround("#E6F0FA", "#FFFFFF", 331) + TF(TC.x, TC.y, TC.k, torch525(t, { lit: 1, flow: 1, beamL: 200 })) + glow525(jx, TC.y, 120, .7 * g)
    + LAB(redTrace(ringTrace(jx + 4, TC.y, 96), r, 8)) + chipA(t, MK("send") - .1, 860, 260, "END TO END", 52, "#fff", "#1F5FA8") + chipA(t, MK("sbump") - .1, 860, 900, "BUMP TO FLAT", 48, P.sun); }
// 34 INSERT: the remote big, its bay open: the two batteries side by side (one bump up, one bump down); the metal strip glows and is ringed:
// SIDE BY SIDE, METAL STRIP; the strip joins the left bump to the right flat end
const RM = { x: 760, y: 580, k: .92 };
function shotRemote(t) { const h = clamp((t - MK("sstrip") + .1) / .4), r = clamp((t - MK("sstrip") + .1) / .6), b = pulse(t, MK("sbump2") - .1, .05, 1.8);
  return softGround("#EEE8F8", "#FFFFFF", 341) + TF(RM.x, RM.y, RM.k, remote525(t, { hl: h, bhl: { bump: b }, bhl2: { flat: b } }))
    + LAB(redTrace(`M${n2(RM.x - 110 * RM.k)} ${n2(RM.y - 128 * RM.k)} H${n2(RM.x + 110 * RM.k)} V${n2(RM.y - 40 * RM.k)} H${n2(RM.x - 110 * RM.k)}Z`, r, 7))
    + chipA(t, MK("sside2") - .1, 1300, 440, "SIDE BY SIDE", 52, "#fff", "#7A3FB8") + leadA(t, MK("sstrip") - .1, 1100, 620, RM.x + 100 * RM.k, RM.y - 86 * RM.k)
    + chipA(t, MK("sstrip") - .1, 1300, 620, "METAL STRIP", 50, P.sun) + chipA(t, MK("sbump2") - .1, 1300, 800, "BUMP TO FLAT", 46, "#fff", "#1F8A4C"); }
// 35 CU: Momo (side by side, but still in series!), the remote's bay in a round panel beside her (a deep plum ground)
function shotMomoRemote(t) { return softGround("#3A1E4A", "#5A2E6A", 351) + roundPanel(1320, 680, 280, `<rect x="1040" y="400" width="560" height="560" fill="#F4EEFA"/>` + TF(1320, 760, .62, remote525(t, { hl: .7 })), "#F4EEFA", "mr525")
    + stageCast("momo", 580, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "cheer"]] }) + say("s104", 1000, 200, t, { maxW: 520 })
    + chipA(t, LB("s104") - .3, 1320, 1010, "STILL IN SERIES", 44, P.sun); }
// 36 INSERT: the results table: three runs for 1, 2 and 3 batteries appear as the test is repeated, then the AVERAGE row lights (2, 5, 8)
// (AVERAGE and RELIABLE pop at the right)
const TBL = { x: 700, y: 560, k: .95 };
function shotTable(t) { const rows = [0, 1, 2].reduce((a, i) => a + clamp((t - MK("srepeat") + .1 - i * .45) / .3), 0), av = clamp((t - MK("kwavg") + .1) / .4);
  return softGround("#E4F4EC", "#FFFFFF", 361) + TF(TBL.x, TBL.y, TBL.k, table525(t, { rows, avg: av })) + chipA(t, MK("srepeat") - .1, TBL.x, 150, "REPEAT THE TEST", 48, "#fff", "#1F8A4C"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["torch-and-remote"], scene: "side", label: "INSERT: side by side: a torch (cut away, two batteries end to end) and a TV remote (its bay open, two batteries side by side): TORCH, TV REMOTE", render: (t) => shotSideBoth(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["torch-join"], scene: "side", label: "INSERT: the torch big, cut away: two batteries end to end, the join ringed red: END TO END, BUMP TO FLAT", render: (t) => shotTorchJoin(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["remote-bay"], scene: "side", label: "INSERT: the remote's bay: two batteries side by side, the metal strip lit and ringed: SIDE BY SIDE, METAL STRIP, BUMP TO FLAT", render: (t) => shotRemote(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["momo", "remote"], scene: "side", label: "CLOSE-UP: Momo: Side by side, but still in series! (the remote's bay in a round panel beside her)", render: (t) => shotMomoRemote(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["results-table"], scene: "side", label: "INSERT: the results table: three runs for 1, 2 and 3 batteries, then the AVERAGE row lights (2, 5, 8): REPEAT THE TEST (AVERAGE, RELIABLE pop)", render: (t) => shotTable(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the void deck soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 640], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP525(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "The greater the number of batteries", "in series, the brighter the bulb."], ["2", "Batteries work however", "they are turned."], ["3", "The flat end of a battery is", "its negative terminal."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM525}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 290, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM525, z = 42, row = (x, y, s, c = INK525, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Batteries ", w0 = "work however", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(-520, -96, "they are turned.", "#8E86A8")
    + `<path d="M${n2(xa - 6)} -162 H${n2(xb + 6)} M-526 -108 H${n2(-520 + tw("they are turned.", z, 700, f) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, 10, "Batteries must be joined", "#1F8A4C", 48) + row(-520, 80, "positive to negative.", "#1F8A4C", 48) + T(470, 180, "✔", 64, "#1F8A4C"); };
// the fix's panel: three batteries with the middle one turned round, the bulb only as bright as one battery makes it: AS DIM AS ONE BATTERY
function flipPanel(t, a) { return OP(a, `<g filter="url(#drop)"><rect x="-330" y="-250" width="660" height="500" rx="30" fill="#FFF6E4"/></g>` + TF(0, -10, .6, bench525(t, { n: 3, flip: 1, flow: 1, gap: 64, speed: 120, board: false }))
    + TF(-80 * .6 + (-BR525(3) + 14 + 115 + 230 - 0) * .6, -10 - 170 * .6, 1, `<circle r="70" fill="none" stroke="${TRACE_RED}" stroke-width="8"/>`)); }
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES at the Help Desk; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelP525(t, { lit: noteLit(t) }), .5 * Math.sin(t * 1.2)) + stageCast("pip", 430, 1350, 800, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (batteries work however they are turned; three batteries, the middle one turned round, a bright bulb), then line 3 lit (the flat end of a battery is its negative terminal); Pip small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelP525(t, { lit: noteLit(t) }), .5 * Math.sin(t * 1.2)) + stageCast("pip", 1760, 1092, 290, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'work however they are turned.' struck through in red; 'Batteries must be joined positive to negative.' in green under it; the doodle's bright bulb goes dim; a panel: three batteries, the middle one turned round: AS DIM AS ONE BATTERY; Pip shy at the side", away: 1,
    render: (t) => { const a = clamp((t - MK("ndim") + .2) / .4); return spotBG(t, 1300) + TF(640, EZ.y, .8, easelP525(t, { lit: [0, 0, 0], ...fixState(t) })) + TF(1580, 560, .95, flipPanel(t, a))
      + chipA(t, MK("ndim") - .1, 1580, 250, "AS DIM AS ONE BATTERY", 38, "#fff", "#C2410C") + stageCast("pip", 1790, 1080, 280, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + (t >= MK("fixw") + 1.0 ? sfxWord(t, MK("fixw") + 1.0, 1300, 790, "SCRIBBLE!", { size: 52, d: 1.0, rot: 6 }) : "") + HUD(t); } },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("pip", 620, 1430, 1120, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (confident), Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelP525(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["series", "joined", "positive", "terminal", "negative"], 960, 6)
      + stageCast("momo", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 320, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 902, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelP525(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48 INSERT: two torches, one above the other: TWO BATTERIES (bright, its dashes close together) and ONE BATTERY AND A WIRE (dimmer, its
// dashes further apart); the dim bulb ringed red: FEWER BATTERIES, LESS ELECTRIC CURRENT
function shotTwoTorch(t) { const r = clamp((t - MK("adim2") + .1) / .6), k = .95, X2 = 760, Y1 = 330, Y2 = 760;
  return softGround("#E8EEF8", "#FFFFFF", 481) + TF(X2, Y1, k, torch525(t, { lit: 1, flow: 1, gap: 36, speed: 220, beamL: 520 })) + TF(X2, Y2, k, torch525(t, { lit: .3, wire: 1, gone: 1, flow: 1, gap: 72, speed: 110, beamL: 520 }))
    + LAB(redTrace(ringTrace(X2 + TOR525.bulb * k, Y2, 76), r, 8))
    + TF(330, Y1 - 150, 1, tpill(0, 0, "TWO BATTERIES", 36, "#fff", "#1F5FA8", { w: 700 })) + TF(400, Y2 - 150, 1, tpill(0, 0, "ONE BATTERY AND A WIRE", 36, "#fff", "#C2410C", { w: 700 }))
    + chipA(t, MK("afewer") - .1, 1560, 560, "FEWER BATTERIES", 40, "#fff", "#5A5470") + chipA(t, MK("aless") - .1, 1560, 960, "LESS ELECTRIC CURRENT", 36, P.sun); }
// 49 INSERT: the circuit diagram in standard symbols: one battery, the other's place a plain wire (marked red), the bulb symbol softly lit,
// the dashes still running round: CLOSED; IT STILL LIGHTS
const A49 = { x: 860, y: 560, k: 1.3 };
function shotOneDiag(t) { const tr = clamp((t - MK("aclosed") + .2) / 1.2), W = (320 + 56) * A49.k + 30, H = (180 + 68) * A49.k + 26;   // 12 Dec: the red loop runs fully OUTSIDE the bulb and battery symbols
  return softGround("#E2F6E8", "#FFFFFF", 491) + gridPaper(A49.x, A49.y, 1160, 790) + TF(A49.x, A49.y, A49.k, diag525(t, { n: 1, lit: .3, flow: 1, gap: 72, speed: 110, wireMark: 1 }))
    + LAB(OP(.85, redTrace(`M${n2(A49.x - W)} ${n2(A49.y - H)} H${n2(A49.x + W)} V${n2(A49.y + H)} H${n2(A49.x - W)}Z`, tr, 7)))
    + chipA(t, MK("aclosed") - .1, 1640, 590, "CLOSED", 56, "#fff", "#1F8A4C") + chipA(t, MK("alights") - .1, 1640, 750, "IT STILL LIGHTS", 42, P.sun)
    + chipA(t, LB("a103") - .6, 1640, 900, "LESS BRIGHTLY", 42, "#fff", "#5A7AB0"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (dimmer) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["two-torches"], scene: "answer", label: "INSERT: two torches: TWO BATTERIES (bright, dashes close together) and ONE BATTERY AND A WIRE (dimmer, dashes further apart), the dim bulb ringed: FEWER BATTERIES, LESS ELECTRIC CURRENT", render: (t) => shotTwoTorch(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["one-battery-diagram"], scene: "answer", label: "INSERT: the circuit diagram in standard symbols: one battery, a plain wire in the other's place, the bulb softly lit, the dashes still running round: CLOSED, IT STILL LIGHTS, LESS BRIGHTLY", render: (t) => shotOneDiag(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 400, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil", "dim-bulb"], scene: "answer", label: "CLOSE-UP: Basil: Hmm. One battery is less than two. Got it. (oops before his line; card 3's dim bulb in a round panel beside him)",
    render: (t) => softGround("#2A3A6A", "#3E5090", 501) + roundPanel(1320, 690, 260, `<rect x="1060" y="430" width="520" height="520" fill="#F0ECF8"/>` + TF(1320, 690, .8, cardPic525(t, 3)), "#F0ECF8", "pa525")
      + stageCast("basil", 600, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "thinking"]] }) + say("a105", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- SAFE HANDS (README EP22-28) ---------------------------------------------------------------- */
// 53: the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER THE SOCKETS); a glass of
// water with a cross (DON'T MIX)
// 12 Dec: the first panel fills as the badge opens (no blank card)
function shotSafe(t) { const a = clamp((t - Math.min(MK("fbat") - .3, SCN.safe.t0 - .3)) / .4), b = clamp((t - MK("fsock") + .3) / .4), c = clamp((t - MK("fwater") + .3) / .4);
  return softGround("#FFF4CC", "#FFFFFF", 531) + TF(960, 560, spring(t, SCN.safe.t0, .45), safe525(t, { a, b, c })); }
// 54 CU: Momo, serious, beside a battery with a wire straight across its two ends, crossed out: NEVER ACROSS THE ENDS
function shotShort(t) { const x = clamp((t - MK("fends") + .1) / .4);
  return softGround("#4A1E2A", "#6A2E3A", 541) + TF(1360, 560, .9, shortWire525(t, { x })) + chipA(t, MK("fends") - .1, 1360, 940, "NEVER ACROSS THE ENDS", 40, "#fff", "#C2183A")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "arms_crossed"], [LA("f102") - .15, "sit"], [LB("f102") + .1, "pointing"]] }) + say("f102", 1000, 150, t, { maxW: 560 }); }
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-hands"], scene: "safe", label: "INSERT: the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER THE SOCKETS); a glass of water with a cross (DON'T MIX)", away: 1, render: (t) => shotSafe(t) + HUD(t) },
  { t0: gapCut("f101", "f102"), kind: "CU", subj: ["momo", "short-wire"], scene: "safe", label: "CLOSE-UP: Momo, serious, beside a battery, a wire straight across its two ends crossed out: And never join a wire straight across a battery's two ends!", render: (t) => shotShort(t) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The Help Desk again (a cut): an INSERT of Momo's torch close: the wire lifts out, the battery drops back in (CLICK!), the torch shines
   (GLOW!); then the MEDIUM: Momo beside her bright torch: "So THAT's how! Both batteries back in. Two in series, bright!" */
const payU = (t) => { const a = MK("yta"); return { wire: 1 - clamp((t - a - .2) / .45), out: 1 - clamp((t - a - .65) / .55), lit: clamp((t - a - 1.3) / .3) }; };
function shotPayTorch(t) { const a = MK("yta"), u = payU(t);
  return deskCU(980, 560, 2.2, 6) + deskStrip(1010) + deskTorch(t, 760, 1010, .95, { ...u, beamL: 820 })
    + (u.out < .05 ? sfxWord(t, a + 1.2, 520, 240, "CLICK!", { size: 70, d: 1.0, rot: -8 }) : "") + (u.lit > 0 ? sfxWord(t, a + 1.35, 1500, 220, "GLOW!", { size: 70, d: 1.2, rot: 8 }) : "") + LOGO(t); }
function shotPayoff(t) { return deskCU(1100, 600, 1.8, 6) + deskStrip(990) + deskTorch(t, 1260, 990, .62, { lit: 1, beamL: 700 })
    + stageCast("momo", 560, 1420, 1120, t, { look: 2, achieved: true, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]] })
    + chipA(t, MK("ytwo") - .1, 1340, 760, "TWO IN SERIES: BRIGHT!", 46, P.sun) + say("y101", 1000, 150, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "INS", subj: ["torch", "payoff"], scene: "payoff", label: "INSERT (the payoff): the Help Desk: Momo's torch close: the wire lifts out, the battery drops back in (CLICK!), the torch shines (GLOW!)", away: 1, render: (t) => shotPayTorch(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "torch"], scene: "payoff", label: "MEDIUM (the payoff): Momo beside her bright torch at the Help Desk: So THAT's how! Both batteries back in. Two in series, bright!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before; teacher, 1 Dec): card 1 Pip (z108 "more batteries, brighter bulb!"); card 2 Basil (the table: he notes results); card 3 Basil
   (a105 "One battery is less than two. Got it.": his pick was wrong). Never Heart, never back to back. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [1, 3, 5, 12, 14], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "bench" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [0, 4, 9], bgc: "#1E5A4A", size: 56, others: ["pip", "momo"], set: "remote" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [2, 4, 7, 11, 13, 17], bgc: "#5A3A7A", size: 48, others: ["pip", "momo"], set: "torch" }];
const MSFOOT = "Primary 5 Science · Systems · Series and Parallel Circuits: batteries in series";

const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "bench" ? shotBenchWide(t, { bare: 1 }) : m.set === "remote" ? softGround("#EEE8F8", "#FFFFFF", 92) + TF(960, 560, .85, remote525(t, { hl: .6 })) : softGround("#E4EEF8", "#FFFFFF", 91) + TF(900, 540, 1.3, torch525(t, { lit: .3, wire: 1, gone: 1, flow: 1, gap: 72, speed: 110, beamL: 500 }));
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1 series, 2 positive terminal)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_positive_terminal", "hk_negative_terminal"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3 negative terminal, 4 brightness)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_brightness", "hk_reliable"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5 reliable, 6 average, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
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

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (series, positive terminal, negative
   terminal, brightness, reliable, average), spelt the same. Each pops in the order first said: SERIES (z101, over the battery row), POSITIVE
   TERMINAL (z103, over the standing battery), NEGATIVE TERMINAL (z104, over the flat end), BRIGHTNESS (z107, over the graph), AVERAGE then
   RELIABLE (s105, beside the table: the order they are said); the read-along (script.py KEYWORDS) reads the comb's order (series, positive
   terminal, negative terminal, brightness, reliable, average); KWLINE lists the read line of each KW in the pop order, so each pill lights
   as its own word is read. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["SERIES", "kwser", { at: [960, 200], size: 100 }], ["POSITIVE TERMINAL", "kwpos", { at: [960, 190], size: 80 }], ["NEGATIVE TERMINAL", "kwneg", { at: [960, 180], size: 76 }],
 ["BRIGHTNESS", "kwbright", { at: [960, 170], size: 90 }], ["AVERAGE", "kwavg", { at: [1540, 520], size: 80 }], ["RELIABLE", "kwrel", { at: [1540, 820], size: 80 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_series", "hk_positive_terminal", "hk_negative_terminal", "hk_brightness", "hk_average", "hk_reliable");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };


{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
