// s3.js: P5 EP24 Explained: SIDE BY SIDE (a real bench circuit and its neat circuit diagram, joined by plain lines (CIRCUIT DIAGRAM pops);
// each real part lights with its symbol in turn, red-traced: battery, bulb, switch; Mark Sentence card 1 (Pip); a curly real wire straightens
// into a ruled line with square corners; real parts slide from a tray onto a board, following the diagram one symbol at a time (CLICK!); Momo:
// a map for wires! (the map turning into the diagram beside her); card 2 (Momo)), SPOT THE MISTAKE (Basil's MY NOTES easel, THREE statements,
// the mistake on LINE 2: "A circuit diagram must look like a picture of the real parts."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed
// ring (5 s, music at 10 %); "must look like a picture of the real parts" struck through in red, "A circuit diagram uses circuit symbols, not
// pictures." in green under it, the shaded doodle turning into neat symbols; Basil shy through the fix (his mouth still moves on his own line:
// no keepPose on a speaker); Pip reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2
// lights: THE ANSWER; the pick's diagram, the open switch ringed in red, no dashes anywhere, the bulb dark: OPEN: A GAP; the switch closes
// (CLICK!), the dashes run round, the bulb glows (GLOW!): CLOSED; the score (YOU +1, Basil +1); Pip: a gap means no light at all; card 3
// (Pip)), SAFE HANDS (the yellow ⚠ SAFE HANDS badge: BATTERIES ONLY with a tick, a wall socket with a cross: NEVER TOUCH; Momo by a dripping
// tap: water and electricity don't mix!), THE PAYOFF (the Help Desk: Momo's board close: the switch closes (CLICK!), the bulb glows (GLOW!);
// then Momo beside her lit circuit: "So THAT's how! Close the switch, close the gap. It lights!"), the MARK SENTENCE cards (3), THE CLOSE,
// the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 30: a real bench circuit (closed, the bulb lit) and its neat circuit diagram, joined by plain lines (CIRCUIT DIAGRAM pops)
const SB = { rx: 520, ry: 560, rk: .78, dx: 1440, dy: 560, dk: .62 };
const rcPt = (p, x, y, k) => [x + p[0] * k, y + p[1] * k];
function shotRealDiag(t) { const j = LA("s101") + 1.2, [bx, by] = rcPt(RC524.bat, SB.rx, SB.ry, SB.rk), [lx, ly] = rcPt([RC524.bulb[0], RC524.bulb[1] - 150], SB.rx, SB.ry, SB.rk), [sx, sy] = rcPt(RC524.sw, SB.rx, SB.ry, SB.rk);
  const [Bx, By] = rcPt(DG524.bat, SB.dx, SB.dy, SB.dk), [Lx, Ly] = rcPt(DG524.bulb, SB.dx, SB.dy, SB.dk), [Sx, Sy] = rcPt(DG524.sw, SB.dx, SB.dy, SB.dk);
  const ln = (t0, a, b, c, d, via) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .3), `<path d="M${n2(a)} ${n2(b)} ${via ? `V${via} H${n2(c)} ` : ""}L${n2(c)} ${n2(d)}" fill="none" stroke="${P.ink}" stroke-width="5" stroke-dasharray="2 12" stroke-linecap="round" opacity=".6"/>`));
  return softGround("#FFF6E4", "#FFFFFF", 301) + TF(SB.rx, SB.ry, SB.rk, realCircuit524(t, { open: 0 })) + TF(SB.dx, SB.dy, SB.dk, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 0, lit: 1 }))
    + ln(j, bx, by - 60 * SB.rk, Bx, By - 50, 250) + ln(j + .3, lx + 70, ly, Lx - 40, Ly) + ln(j + .6, sx + 140 * SB.rk, sy, Sx - 70, Sy)
    + chipA(t, MK("sreal") - .1, SB.rx, 900, "REAL CIRCUIT", 46, "#fff", "#8A5A1E") + chipA(t, MK("kwdiag") + 2.4, SB.dx, 900, "CIRCUIT DIAGRAM", 46, P.sun); }
// 31: each real part lights with its symbol in turn, red-traced: battery, bulb, switch (the diagram at the left this time, a blue ground)
const SM = { rx: 1330, ry: 600, rk: .82, dx: 520, dy: 560, dk: .72 };
function shotMatch(t) { const h0 = MK("smatch") - .3, on = (i) => clamp((t - h0 - i * 1.0) / .3) * (i < 2 ? 1 - clamp((t - h0 - (i + 1) * 1.0) / .3) : 1);
  const hl = { bat: on(0), bulb: on(1), sw: on(2) }, rr = (i, x, y, r) => LAB(redTrace(ringTrace(x, y, r), clamp((t - h0 - i * 1.0) / .5), 7));
  const D = (p) => rcPt(p, SM.dx, SM.dy, SM.dk);
  return softGround("#E4EEF8", "#FFFFFF", 311) + TF(SM.dx, SM.dy, SM.dk, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 0, lit: 1, hl })) + TF(SM.rx, SM.ry, SM.rk, realCircuit524(t, { open: 0, hl }))
    + rr(0, ...D(DG524.bat), 110) + rr(1, ...D(DG524.bulb), 70) + rr(2, ...D(DG524.sw), 80)
    + chipA(t, h0, 520, 900, "BATTERY", 40, "#fff", "#C2410C") + chipA(t, h0 + 1.0, 820, 900, "BULB", 40, "#fff", "#8A5A1E") + chipA(t, h0 + 2.0, 1080, 900, "SWITCH", 40, "#fff", "#1F5FA8")
    + chipA(t, MK("sorder") - .1, 1330, 1010, "JOINED IN THE SAME ORDER", 40, P.sun); }
// 33: a curly real wire straightens into a ruled line with square corners, red-traced (a mint ground)
function shotStraight(t) { const u = clamp((t - LA("s103") - .2) / 2.0), tr = clamp((t - MK("scorners") + .1) / .6);
  return softGround("#E4F6EC", "#FFFFFF", 331) + gridPaper(960, 560, 1200, 620) + TF(960, 560, 1, curlyWire524(t, { u })) + LAB(redTrace("M540 336 H1404 V784", tr, 7))
    + chipA(t, MK("sstraight") - .1, 760, 940, "STRAIGHT LINES", 46, "#fff", "#2E7A28") + chipA(t, MK("scorners") - .1, 1260, 940, "NEAT CORNERS", 46, P.sun); }
// 34: real parts slide from a tray onto a board, following the diagram one symbol at a time (CLICK!); then the wires join them the same way
const BD24 = { x: 1180, y: 640, k: .66 }, TR34 = { x: 430, y: 880, k: .7 };
function shotBuild(t) { const tb = MK("smatch2") - .2, tj = MK("sjoin"), mv = (i) => eio(clamp((t - tb - i * 1.0) / .6));
  const parts = [["bat", batPair524(), [TR34.x - 290 * TR34.k, TR34.y + 10 * TR34.k], .7 * .8 * .5, RC524.bat],
    ["bulb", bulb524(t, { lit: 0 }), [TR34.x - 50 * TR34.k, TR34.y + 110 * TR34.k], .7 * .62, RC524.bulb],
    ["sw", switch524(t, { open: 0 }), [TR34.x + 330 * TR34.k, TR34.y + 100 * TR34.k], .7 * .55, RC524.sw]];
  let s = softGround("#FFF0DC", "#FFFFFF", 341) + TF(380, 330, .42, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 0, hl: { bat: mv(0) > 0 && mv(1) <= 0 ? 1 : 0, bulb: mv(1) > 0 && mv(2) <= 0 ? 1 : 0, sw: mv(2) > 0 && t < tj ? 1 : 0 } }))
    + TF(TR34.x, TR34.y, TR34.k, tray524(t, { gone: { bat: mv(0) > 0, bulb: mv(1) > 0, sw: mv(2) > 0, wire: t >= tj } }))
    + TF(BD24.x, BD24.y, BD24.k, realCircuit524(t, { open: 0, lit: clamp((t - tj - .5) / .3), wires: t >= tj, parts: { bat: mv(0) >= 1, bulb: mv(1) >= 1, sw: mv(2) >= 1 } }));
  parts.forEach(([k, art, p0, k0, p1], i) => { const u = mv(i); if (u > 0 && u < 1) { const x = lerp(p0[0], BD24.x + p1[0] * BD24.k, u), y = lerp(p0[1], BD24.y + p1[1] * BD24.k, u) - 120 * Math.sin(Math.PI * u); s += TF(x, y, lerp(k0, BD24.k, u), art); } });
  return s + chipA(t, LA("s104") - .2, 380, 640, "MATCH EACH SYMBOL", 40, P.sun) + chipA(t, tj - .1, BD24.x, 1000, "JOIN THEM THE SAME WAY", 42, "#fff", "#1F5FA8")
    + [0, 1, 2].map((i) => sfxWord(t, tb + i * 1.0 + .6, BD24.x - 300 + i * 260, 230, "CLICK!", { size: 50, d: .7, rot: i % 2 ? 8 : -8 })).join(""); }
// 35 CU: Momo (a map for wires!), the train-style map turning into the circuit diagram in a round panel beside her (a deep plum ground)
function shotMomoMap(t) { const m = clamp((t - LA("s105") + .2) / 1.4);
  return softGround("#3A1E4A", "#5A2E6A", 351) + roundPanel(1300, 690, 280, `<rect x="1020" y="410" width="560" height="560" fill="#FFFDF6"/>` + TF(1300, 690, .5, trainMap524(t, { m, open: 0 })), "#FFFDF6", "mm524")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1000, 200, t, { maxW: 520 }); }
const SH_SIDE1 = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["real-and-diagram"], scene: "side", label: "INSERT: side by side: a real bench circuit (batteries, a bulb, a lever switch, clip wires) and its neat diagram, joined by plain lines: REAL CIRCUIT, CIRCUIT DIAGRAM (CIRCUIT DIAGRAM pops)", away: 1, render: (t) => shotRealDiag(t) + HUD(t) },
  { t0: kwCut("s101", "s102", "kwdiag"), kind: "INS", subj: ["match-parts"], scene: "side", label: "INSERT: each real part lights with its symbol in turn, red-traced: battery, bulb, switch: JOINED IN THE SAME ORDER", away: 1, render: (t) => shotMatch(t) + HUD(t) },
];
const SH_SIDE2 = () => [
  { t0: gapCut("m101", "s103"), kind: "INS", subj: ["curly-wire"], scene: "side", label: "INSERT: a curly real wire straightens into a ruled line with square corners, red-traced: STRAIGHT LINES, NEAT CORNERS", render: (t) => shotStraight(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["build-board"], scene: "side", label: "INSERT: real parts slide from a tray onto a board, following the diagram one symbol at a time (CLICK!); the wires join them the same way", render: (t) => shotBuild(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo", "map"], scene: "side", label: "CLOSE-UP: Momo: A map for wires! (the map turning into the circuit diagram in a round panel beside her)", render: (t) => shotMomoMap(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the void deck soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 640], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;

function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB524(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - Math.min(MK("wrong") + .3, gapCut("n102b", "n103") + .15)) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Each part of a circuit has", "its own symbol."], ["2", "A circuit diagram must look like", "a picture of the real parts."], ["3", "The long line of a battery symbol", "is its positive terminal."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM524}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM524, z = 40, row = (x, y, s, c = INK524, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "A circuit diagram ", w0 = "must look like a picture", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(-520, -96, "of the real parts.", "#8E86A8")
    + `<path d="M${n2(xa - 6)} -162 H${n2(xb + 6)} M-526 -108 H${n2(-520 + tw("of the real parts.", z, 700, f) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, 10, "A circuit diagram uses circuit", "#1F8A4C", 46) + row(-520, 80, "symbols, not pictures.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES at the Help Desk; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelB524(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a circuit diagram must look like a picture of the real parts; the shaded drawing), then line 3 lit (the long line of a battery symbol is its positive terminal); Basil small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelB524(t, { lit: noteLit(t) })) + stageCast("basil", 1760, 1092, 300, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'must look like a picture of the real parts' struck through in red; 'A circuit diagram uses circuit symbols, not pictures.' in green under it; the shaded drawing turns into neat symbols; Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB524(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + (t >= MK("fixw") + 1.0 ? sfxWord(t, MK("fixw") + 1.0, 1500, 420, "SCRIBBLE!", { size: 52, d: 1.0, rot: 6 }) : "") + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("basil", 640, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (confident), Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelB524(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["circuit", "diagram", "symbols", "represent"], 960, 7)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("momo", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 902, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(360, 1000, .42, easelB524(t, { strike: 1, fix: 1 })) + stageCast("basil", 860, 1040, 400, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1170, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1450, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1170, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 47: the pick's diagram (left), the open switch ringed in red, no dashes anywhere, the bulb symbol dark: OPEN: A GAP; NO ELECTRIC CURRENT
const A47 = { x: 760, y: 540, k: .95 };
function shotOpenAns(t) { const r = clamp((t - MK("agap") + .1) / .6);
  return softGround("#FBE6E0", "#FFFFFF", 471) + TF(A47.x, A47.y, A47.k, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 1 }))
    + LAB(redTrace(ringTrace(A47.x + 30 * A47.k, A47.y + (DG524.H - 30) * A47.k, 96), r, 8))
    + chipA(t, MK("aopen") - .1, 1560, 560, "OPEN SWITCH", 46, "#fff", "#C2410C") + chipA(t, MK("agap") - .1, 1560, 700, "A GAP", 50, P.sun)
    + chipA(t, MK("acur") - .1, 1560, 840, "NO ELECTRIC CURRENT", 38, "#fff", "#5A5470"); }
// 48: the same diagram (right, a mint ground): the switch symbol closes (CLICK!), the dashes run round, the bulb glows (GLOW!): CLOSED
const A48 = { x: 1180, y: 540, k: .95 };
function shotCloseAns(t) { const c = clamp((t - MK("aclose") + .05) / .25), lit = clamp((t - MK("alights") + .2) / .4);
  return softGround("#E2F6E8", "#FFFFFF", 481) + TF(A48.x, A48.y, A48.k, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 1 - c, flow: c >= 1 ? 1 : 0, lit, speed: 200 }))
    + (c > 0 ? sfxWord(t, MK("aclose"), 520, 760, "CLICK!", { size: 70, d: 1.0, rot: -8 }) : "") + (lit > 0 ? sfxWord(t, MK("alights") - .1, 1640, 800, "GLOW!", { size: 64, d: 1.1, rot: 8 }) : "")
    + chipA(t, MK("aclose") - .1, 380, 420, "CLOSED", 56, "#fff", "#1F8A4C") + chipA(t, MK("alights") - .1, 380, 560, "IT LIGHTS!", 50, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (no: the open switch) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["open-diagram"], scene: "answer", label: "INSERT: the pick's diagram, the open switch ringed in red, no dashes anywhere, the bulb symbol dark: OPEN SWITCH, A GAP, NO ELECTRIC CURRENT", render: (t) => shotOpenAns(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["close-diagram"], scene: "answer", label: "INSERT: the switch symbol closes (CLICK!), the dashes run round, the bulb glows (GLOW!): CLOSED, IT LIGHTS!", away: 1, render: (t) => shotCloseAns(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3, jump: [[MK("coin") + .2, 10]] }) + stageCast("pip", 860, 1040, 380, t, { poses: [[0, "sit"]], jump: [[MK("coin") + .35, 10]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip", "open-switch"], scene: "answer", label: "CLOSE-UP: Pip: Um... a gap means no light at all. Got it. (oops before his line; the open switch and the dark bulb in a round panel beside him; goggles whole)",
    render: (t) => softGround("#2A3A6A", "#3E5090", 501) + roundPanel(1320, 690, 260, `<rect x="1060" y="430" width="520" height="520" fill="#EEF2F8"/>` + TF(1320, 690, .8, cardPic524(t, 2)), "#EEF2F8", "pa524")
      + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "cheer"]] }) + say("a105", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- SAFE HANDS (README EP22-28) ---------------------------------------------------------------- */
// 53: the yellow ⚠ SAFE HANDS badge: a battery circuit built from a diagram with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER TOUCH)
// fix 12 Dec: the badge is already growing at the cut and its panels fill in with it (it opened blank)
function shotSafe(t) { const s0 = SCN.safe.t0, a = clamp((t - s0 + .1) / .25), b = clamp((t - s0 - .1) / .25);   /* both panels in at the cut, never a blank badge */
  return softGround("#FFF4CC", "#FFFFFF", 531) + TF(960, 560, spring(t, s0 - .2, .45), safe524(t, { a, b })); }
// 54 CU: Momo, serious, beside a dripping tap on a tiled wall (water and electricity don't mix!)
function shotTap(t) { const tiles = `<rect width="1920" height="1080" fill="#DDEEF2"/>` + [...Array(12)].map((_, i) => `<path d="M${i * 170} 0 V1080" stroke="#C3DCE2" stroke-width="5"/>`).join("") + [...Array(7)].map((_, i) => `<path d="M0 ${i * 170} H1920" stroke="#C3DCE2" stroke-width="5"/>`).join("");
  return tiles + TF(1230, 470, 1.4, tap524(t, {})) + chipA(t, MK("fmix") - .1, 1300, 900, "WATER AND ELECTRICITY DON'T MIX", 36, "#fff", "#C2183A")
    + stageCast("momo", 600, 1420, 1150, t, { look: 2, poses: [[0, "arms_crossed"], [LA("f102") - .15, "sit"], [LB("f102") + .1, "pointing"]] }) + say("f102", 1040, 190, t, { maxW: 560 }); }
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-hands"], scene: "safe", label: "INSERT: the yellow ⚠ SAFE HANDS badge: a battery circuit with a tick (BATTERIES ONLY); a wall socket with a cross (NEVER TOUCH)", away: 1, render: (t) => shotSafe(t) + HUD(t) },
  { t0: gapCut("f101", "f102"), kind: "CU", subj: ["momo", "tap"], scene: "safe", label: "CLOSE-UP: Momo, serious, beside a dripping tap: And water and electricity don't mix!", render: (t) => shotTap(t) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The Help Desk again (a cut): an INSERT of Momo's board close: she closes the switch (CLICK!), the bulb glows (GLOW!); then the MEDIUM: Momo
   beside her lit circuit: "So THAT's how! Close the switch, close the gap. It lights!" */
function shotPayBoard(t) { const a = MK("yta") + .5, c = clamp((t - a) / .25), lit = clamp((t - a - .3) / .35);
  return deskCU(980, 560, 2.2, 6) + deskStrip(1010) + standBoard(t, 960, 1010, 1.12, { open: 1 - c, lit })
    + (c > 0 ? sfxWord(t, a, 560, 230, "CLICK!", { size: 70, d: 1.0, rot: -8 }) : "") + (lit > 0 ? sfxWord(t, a + .35, 1500, 220, "GLOW!", { size: 70, d: 1.2, rot: 8 }) : "") + LOGO(t); }
function shotPayoff(t) { return deskCU(1100, 600, 1.8, 6) + deskStrip(990) + standBoard(t, 1330, 990, .66, { open: 0, lit: 1 })
    + stageCast("momo", 580, 1420, 1120, t, { look: 2, achieved: true, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]] })
    + chipA(t, MK("ylights") - .1, 1330, 300, "IT LIGHTS!", 56, P.sun) + say("y101", 1000, 170, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "INS", subj: ["circuit-board", "payoff"], scene: "payoff", label: "INSERT (the payoff): the Help Desk: Momo's board close: the switch closes (CLICK!), the bulb glows (GLOW!)", away: 1, render: (t) => shotPayBoard(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "circuit-board"], scene: "payoff", label: "MEDIUM (the payoff): Momo beside her lit circuit at the Help Desk: So THAT's how! Close the switch, close the gap. It lights!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before; teacher, 1 Dec): card 1 Pip (z106 "that's much faster to draw!": the symbols); card 2 Momo (s105 "A map for wires!"); card 3 Pip
   (a105 "a gap means no light at all. Got it.": his pick was wrong). Never Heart, never back to back. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [1, 2, 11, 12, 13], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "tray" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [1, 2, 6, 7, 9, 10, 11, 12], bgc: "#6A3A7A", size: 52, others: ["pip", "basil"], set: "map" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [1, 2, 4, 5], bgc: "#2A5A4A", size: 60, others: ["momo", "basil"], set: "diagram" }];
const MSFOOT = "Primary 5 Science · Systems · Electrical Systems: circuit diagrams";

const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "tray" ? shotTrayWide(t, { bare: 1 }) : m.set === "map" ? deskW() + TF(960, 520, 1.3, screen524(t, { m: 0 })) : softGround("#E4EEF8", "#FFFFFF", 91) + TF(960, 540, .9, gridPaper(0, 0, 1060, 760) + diagram524(t, { open: 1 }));
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 + .3) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - .15, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] , jump: kwHops(0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] , jump: kwHops(2) }) + logo(t) },
  { t0: gapCut("uk_battery", "hk_closed_circuit"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] , jump: kwHops(1) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] , jump: kwHops(2) }) + logo(t) },
  { t0: gapCut("uk_circuit_diagram", "hk_open_switch"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], look: 3 , jump: kwHops(0) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 , jump: kwHops(1) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 , jump: kwHops(2) })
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
// fix 12 Dec: the read-along buddies hop on each chanted word (staggered), so nobody holds one still pose through the read-along
const kwHops = (k) => TL.order.filter((id) => /^uk_/.test(id)).map((id) => [TL.lines[id].t + .05 + .12 * k, 12]);
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (the P5 spelling list 24: circuit
   symbol, battery, closed circuit, circuit diagram, open switch), spelt the same. Each pops in the order first said: OPEN SWITCH (l104, on the
   cards), CIRCUIT SYMBOL (z101, on the symbols), BATTERY (z103), CLOSED CIRCUIT (r105, the lit loop), CIRCUIT DIAGRAM (s101); the read-along
   (script.py KEYWORDS) reads the comb's order (circuit symbol, battery, closed circuit, circuit diagram, open switch); KWLINE lists the read
   line of each KW in the pop order, so each pill lights as its own word is read. Each pops where the shot keeps a space free (o.at), never over
   a face, never in the shelf corner, with the chime. */
[["OPEN SWITCH", "kwopen", { at: [960, 930], size: 90 }], ["CIRCUIT SYMBOL", "kwsym", { at: [1000, 190], size: 80 }], ["BATTERY", "kwbat", { at: [960, 200], size: 100 }],
 ["CLOSED CIRCUIT", "kwclosed", { at: [900, 950], size: 80 }], ["CIRCUIT DIAGRAM", "kwdiag", { at: [980, 180], size: 76 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_open_switch", "hk_circuit_symbol", "hk_battery", "hk_closed_circuit", "hk_circuit_diagram");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };


{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE1(), ...msCard(0, MK("card1") + .05), ...SH_SIDE2(), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
