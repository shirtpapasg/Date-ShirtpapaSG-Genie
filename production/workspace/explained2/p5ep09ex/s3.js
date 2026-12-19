// s3.js: P5 EP9 Explained: SIDE BY SIDE (ICE GAINS HEAT (lines pointing in) | WATER LOSES HEAT to the freezer (lines pointing out), a
// thermometer at 0 °C in each; the freezer close: ice forming, FREEZING; Momo: the melting point and the freezing point!; LOW FLAME vs HIGH
// FLAME (beakers on wire gauze and tripods over lab burners, goggles on the bench, ASK AN ADULT; LOW FLAME 10 MIN · HIGH FLAME 5 MIN; both
// thermometers red-traced at 100 °C; BOILING POINT: 100 °C); Basil: sooner, never hotter; the boiling beaker close: the clear gap just above the
// water red-traced, STEAM (CANNOT BE SEEN); the white mist higher up: TINY WATER DROPLETS), SPOT THE MISTAKE (Basil's MY NOTES easel, THREE
// statements, the mistake on line 2: "Ice loses heat and melts at 0 °C."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s,
// music at 10 %); "loses heat" struck through in red, "Ice gains heat and melts at 0 °C." written under it in green (Heart says why); Basil shy
// through the whole fix (his mouth still moves on his own line: no keepPose on a speaker), Pip and Momo arms crossed; the cream MARK SENTENCE
// strip (Pip reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 3 0 °C; the party jug at 0 °C, ICE STILL
// MELTING; YOU +1, Basil +1; Momo: noted; MARK SENTENCE CARD 4 (Momo)), THE PAYOFF (back at the party: Pip leaves his can standing in the ice
// water, the thermometer red-traced at 0 °C, TICK... DING!; then Pip with his cold drink), THE CLOSE, the KEY-WORD SHELF and the shot list.
// MARK SENTENCE CARDS 1 (Pip, after the ZOOM IN!), 2 (Basil, after the ride) and 3 (Basil, after the side by side).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// the melting panel world (1920 x 1080): the ice rig, lines pointing IN; the freezing panel world: the freezer, lines pointing OUT
const meltWorld = (t) => softGround("#FFE2C8", "#FFF4E6", 121) + `<rect y="980" width="1920" height="100" fill="#C8955E"/>` + TF(1020, 1010, 1.0, iceRig59(t, { T: 0, melt: .3 }))
  + heatIn19(t, 1020, 1010 - (TPH59 + 14 + 170), [180, 215, 325, 0, 145, 35], 230, 470, { w: 18 });
const freezeWorld = (t, f = .4) => softGround("#D8ECFA", "#FFFFFF", 131) + `<rect y="980" width="1920" height="100" fill="#9DB0C4"/>` + TF(960, 1020, 1.25, freezer59(t, { f, T: 0 }))
  + heatOut19(t, 960, 1020 - 230 * 1.25, [200, 240, 300, 340, 160, 20], 330, 560, { w: 18 });
// 35: side by side: ICE GAINS HEAT (lines in) | WATER LOSES HEAT (lines out), a thermometer at 0 °C in each
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 320, 690, 388, meltWorld(t), "sbs59a") + panel(790, 320, 690, 388, freezeWorld(t, .3), "sbs59b")
  + chip(t, SCN.side.t0 + .1, 760, 150, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("smelt") - .1, 405, 790, "ICE GAINS HEAT", 40, "#fff", "#C2410C") + chip(t, MK("sfreezer") - .1, 1135, 790, "WATER LOSES HEAT", 40, "#fff", "#2F6FA8")
  + chip(t, MK("sfreezer") + .5, 760, 940, "both at 0 °C", 48, P.sun); }
// 36: the freezer close (a frosty ground): ice forming from the edges, lines pointing OUT, the thermometer red-traced at 0 °C; FREEZING pops
function shotFreezer(t) { const f = clamp((t - LA("s102")) / 5) * .8 + .1, a = MK("szero") - .2;
  return softGround("#CFE6F8", "#FFFFFF", 141) + `<rect y="960" width="1920" height="120" fill="#9DB0C4"/>` + TF(700, 1010, 1.45, freezer59(t, { f, T: 0, trace: t > a ? { lvl: clamp((t - a) / .6) } : null }))
    + heatOut19(t, 700, 1010 - 230 * 1.45, [200, 240, 300, 340, 160, 20], 360, 560, { w: 14, u: clamp((t - MK("sloses") + .2) / .8) })
    + chip(t, MK("sloses") - .1, 1580, 850, "LOSES HEAT", 52, "#fff", "#2F6FA8") + chip(t, MK("szero") - .1, 1580, 990, "0 °C", 56, "#fff", "#1F7A3A"); }
// 37 CU: Momo counting it out (her talking painting on her line; a mint ground of her own): MELTING POINT · FREEZING POINT, both 0 °C
function shotMomoPoints(t) { return softGround("#1F6A5A", "#3F9A7A", 151) + stageCast("momo", 1300, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("s103") + .1, "pointing"]] })
  + chip(t, MK("smp") - .1, 520, 560, "MELTING POINT: 0 °C", 46, "#fff", "#C2410C") + chip(t, MK("sfp") - .1, 520, 700, "FREEZING POINT: 0 °C", 46, "#fff", "#2F6FA8") + say("s103", 620, 300, t, { maxW: 640 }); }
// 38: LOW FLAME vs HIGH FLAME: two rigs on the bench (a slate ground), goggles on the bench, ASK AN ADULT; the time chips; both thermometers
// red-traced at 100 °C; BOILING POINT: 100 °C (BOILING POINT pops)
function shotFlames(t) { const a = MK("ssooner") - .2, tr = t > a ? { lvl: clamp((t - a) / .6) } : null;
  return softGround("#33404E", "#4A5A6A", 161) + `<rect y="930" width="1920" height="150" fill="#C8955E"/><path d="M0 930 H1920" stroke="#7E4F27" stroke-width="8"/>`
    + TF(470, 980, .82, boilRig59(t, { flame: "low", T: 100, boil: 1, trace: tr })) + TF(1150, 980, .82, boilRig59(t, { flame: "high", T: 100, boil: 1, trace: tr }))
    + TF(1640, 975, .75, goggles59()) + TF(1660, 800, .9, adultBadge59())
    + chip(t, MK("slow") - .1, 470, 170, "LOW FLAME · 10 MIN", 42, "#fff", "#2F6FA8") + chip(t, MK("shigh") - .1, 1150, 170, "HIGH FLAME · 5 MIN", 42, "#fff", "#C2410C")
    + chip(t, a + 2.4, 810, 1030, "BOILING POINT: 100 °C", 44, P.sun); }
// 39 CU: Basil nodding (his talking painting on his line), a big thermometer at 100 °C beside him (a red ground): never hotter than 100
function shotBasilNever(t) { const th = thClose(t, 460, 560, 30, 100, { span: 9, level: 100, lit: 1 });
  return softGround("#8A2A2A", "#B84A4A", 171) + LAB(th.svg) + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("s105") + .1, "arms_crossed"]] })
    + chip(t, MK("snever") - .1, 460, 990, "never above 100 °C", 44, P.sun) + say("s105", 1000, 240, t, { maxW: 560 }); }
// 40: the boiling beaker close (a dark teal ground): the clear gap just above the water, red-traced: STEAM (CANNOT BE SEEN); STEAM pops
function shotSteam(t) { const by = 1060, k = 1.7, top = by - BH59 * k, wl = by + (-230) * k, a = MK("sabove") - .2;
  return softGround("#0E3A44", "#1E5A66", 181) + boilClose59(t, 760, by, k, { mist: .5 })
    + (t > a ? redTrace(`M${n2(760 - 230)} ${n2(wl - 30)} H${n2(760 + 230)} V${n2(top - 150)} H${n2(760 - 230)}Z`, clamp((t - a) / .9), 9, 1) : "")
    + chip(t, MK("kwsteam") + 2.2, 1340, 620, "STEAM: CANNOT BE SEEN", 44, "#fff", "#2F6FA8") + leadA(t, MK("kwsteam") + 2.3, 1080, 620, 960, 620); }
// 40b: the mist higher up (an indigo ground, framed higher): the white mist, labelled TINY WATER DROPLETS; the clear gap below it
function shotMist(t) { return softGround("#2A2A5A", "#3E3E7A", 191) + boilClose59(t, 960, 1560, 1.9, { mist: 1 })
  + chip(t, MK("smist") - .1, 420, 200, "white mist", 46, "#fff", "#5A5470") + chip(t, MK("sdrops") - .3, 420, 320, "TINY WATER DROPLETS", 48, P.sun) + leadA(t, MK("sdrops") - .2, 640, 330, 800, 360)
  + chip(t, MK("smist") + .3, 1380, 760, "clear gap: STEAM", 44, "#fff", "#2F6FA8") + leadA(t, MK("smist") + .4, 1180, 760, 1080, 760); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["melt-vs-freeze"], scene: "side", label: "INSERT: side by side: ICE GAINS HEAT (wiggly lines pointing in) vs WATER LOSES HEAT (pointing out), a thermometer at 0 °C in each", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["freezer"], scene: "side", label: "INSERT: the freezer tray close: ice forming, lines pointing out, the thermometer red-traced at 0 °C; FREEZING", render: (t) => shotFreezer(t) + HUD(t) },
  { t0: kwCut("s102", "s103", "kwfreeze"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: So zero is the melting point, and the freezing point!", render: (t) => shotMomoPoints(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["low-high-flame"], scene: "side", label: "INSERT: LOW FLAME vs HIGH FLAME, beakers on wire gauze and tripods, goggles on the bench, ASK AN ADULT; LOW FLAME 10 MIN · HIGH FLAME 5 MIN; both at 100 °C; BOILING POINT: 100 °C", render: (t) => shotFlames(t) + HUD(t) },
  { t0: kwCut("s104", "s105", "kwbp"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: Sooner, but never hotter than one hundred.", render: (t) => shotBasilNever(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["steam-gap"], scene: "side", label: "INSERT: the boiling beaker close: the clear gap just above the water red-traced: STEAM (CANNOT BE SEEN)", render: (t) => shotSteam(t) + HUD(t) },
  { t0: kwCut("s106", "s106b", "kwsteam"), kind: "INS", subj: ["mist"], scene: "side", label: "INSERT: the white mist higher up: TINY WATER DROPLETS", render: (t) => shotMist(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelB59(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM59}" font-weight="700" font-size="44" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#B0561E", { a: "start", ls: 4 })
    + [["1", "Water boils at 100 °C."], ["2", "Ice loses heat and melts", "at 0 °C."], ["3", "Water loses heat and", "freezes at 0 °C."]].map(([n, a, b], i) => { const y = 350 + i * 140;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 14, a) + (b ? tx(160, y + 66, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 260, 1080, 300, t, { look: 2, poses: [[0, "worried"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the party soft behind the easel shots
const spotBG = (t, wx = 900) => partyBG([wx, 640], 1.6, 4) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM59, z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wa = tw("Ice ", z, 700, f), wb = tw("loses heat", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-240" width="1040" height="420" rx="24" fill="#FFFDF6"/></g>` + row(-470, -140, "Ice ") + row(-470 + wa, -140, "loses heat", "#8E86A8") + row(-470 + wa + wb, -140, " and melts at 0 °C.") + `<path d="M${n2(-476 + wa)} -155 H${n2(-464 + wa + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -30, "Ice gains heat and melts", "#1F8A4C", 50) + row(-470, 40, "at 0 °C.", "#1F8A4C", 50) + T(430, 130, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES at the party; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelB59(t, { lit: noteLit(t) })) + stageCast("basil", 460, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the ice cube), then line 3 lit (the tray); Basil small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelB59(t, { lit: noteLit(t) })) + stageCast("basil", 1720, 1092, 290, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'loses heat' struck through in red; 'Ice gains heat and melts at 0 °C.' in green under it (Heart says why); Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelB59(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1700, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => partyBG([1500, 700], 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>` + LAB(TF(1440, 770, .78, fixedCard())) + stageCast("basil", 580, 1400, 1100, t, { look: 2, poses: [[0, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "momo", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .42, easelB59(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["gains", "heat", "0", "°C."], 960, 10)
      + stageCast("pip", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 900, 330, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelB59(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 52: the party jug close (a soft party ground): the thermometer's reading now shown, red-traced at 0 °C; the tag ICE STILL MELTING: 0 °C
function shotJug0(t) { const a = MK("amelt") - .2, th = thClose(t, 1220, 600, 30, 0, { span: 9, level: 0, lit: 1 });
  return partyBG([1100, 600], 1.8, 6) + `<rect width="1920" height="1080" fill="#FFF0F4" opacity=".2"/>` + tableTop(980) + jugAt(t, 520, 1040, 1.35, { T: 0, ice: 4, melt: .35, lit: 1 })
    + LAB(th.svg) + (t > a ? redTrace(`M${n2(th.bx - 26)} ${n2(th.Y)} H${n2(th.bx + th.bw + 60)}`, clamp((t - a) / .7), 8, 1) : "")
    + chip(t, MK("astay") - .2, 1220, 1000, "ICE STILL MELTING: 0 °C", 48, "#fff", "#1F7A3A"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (0 °C) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["jug-0"], scene: "answer", label: "INSERT: the party jug, the thermometer red-traced at 0 °C; ICE STILL MELTING: 0 °C", away: 1, render: (t) => shotJug0(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 390, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: Thirty was way too warm. Noted, for my next drink. (a cup of iced water on the table by her)",
    render: (t) => partyBG([1500, 700], 2.0, 6) + `<rect width="1920" height="1080" fill="#DDEFFF" opacity=".16"/>` + tableTop(1000) + TF(360, 1040, 1.6, `<path d="M-60 -170 L-48 0 H48 L60 -170Z" fill="#EAF6FD" opacity=".6" stroke="#5E95B8" stroke-width="6"/><path d="M-56 -120 L-48 -4 H48 L56 -120Z" fill="url(#e22Cold)" opacity=".75"/>` + TF(-14, -124, 1, iceCube20(t, 44)) + TF(18, -118, 1, iceCube20(t, 38)))
      + stageCast("momo", 1300, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a104") + .15, "thinking"]] }) + say("a104", 620, 300, t, { maxW: 640 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back at the party: Pip leaves his can standing in the ice water (a short WIDE: TICK... DING!, the thermometer at 0 °C, red-traced); then the
   MEDIUM: Pip with his cold can (little cold drops on it, in his talking painting's paws, so his mouth moves on his line) beside the jug. */
function shotPayWide(t) { const p0 = MK("ycan");
  const inside = TF(JUGW[0] - 40, JUGW[1] - 6, JUGW[2] * .95, can59({}));
  return partyBG([960, 540], 1.0, 0) + tableTop(860) + TF(1060, 900, .8, cake59(t)) + TF(1340, 896, .9, cups59())
    + stageCast("pip", 460, 1010, 330, t, { poses: [[0, "sit"]], look: 3 }) + jugAt(t, JUGW[0], JUGW[1], JUGW[2], { T: 0, inside, lit: t > p0 + .9 ? 1 : 0, trace: t > p0 + .9 ? { lvl: clamp((t - p0 - .9) / .5) } : null })
    + stageCast("momo", 1290, 1050, 340, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1620, 1056, 360, t, { flip: true, poses: [[0, "thinking"]], look: -3 })
    + sfxWord(t, p0 + .1, 1000, 420, "TICK...", { size: 56, d: 1.2, rot: -6 }) + sfxWord(t, p0 + .9, 1080, 330, "DING!", { size: 66, d: 1.3, rot: 6 }) + chipA(t, p0 + .9, JUGW[0] + 190, 700, "0 °C", 50, "#fff", "#1F7A3A") + LOGO(t); }
function shotPayoff(t) { return partyBG([1300, 700], 1.8, 5) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".14"/>` + tableTop(1000)
  + stageCast("pip", 600, 1230, 760, t, { look: 2, poses: [[0, "sit"]], jump: [[LB("y101") + .2, 14]], held: heldCan59({ cold: 1 }) })
  + jugAt(t, 1420, 1110, 1.4, { T: 0, lit: 1 })
  + chipA(t, MK("yzero") - .2, 1200, 580, "0 °C while the ice melts", 44, "#fff", "#1F7A3A") + chipA(t, MK("ycold") - .2, 1200, 470, "a cold drink · no freezing", 44, P.sun) + say("y101", 1100, 160, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "jug-can"], scene: "payoff", label: "WIDE (the payoff): back at the party, Pip's can standing in the ice water; the thermometer red-traced at 0 °C (TICK... DING!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "jug-can"], scene: "payoff", label: "MEDIUM (the payoff): Pip with his cold drink beside the jug at 0 °C", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while the reader pops big into the disc
   and says "Say it with me!", then the card alone, read by that buddy (lib.js markCard), held about 2.5 s. The readers (teacher, 1 Dec: the
   buddy who LEARNT the fact in the beat just before): card 1 Pip, card 2 Basil, card 3 Basil, card 4 Momo. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [0, 1, 2, 8, 9], bgc: "#1F4A7A", size: 64, set: "ice" },                                  /* Pip: "stuck at zero, until the ice is gone!" (he had it wrong: colder than zero) */
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [1, 2, 6, 8, 9], bgc: "#7A2A2A", size: 64, others: ["pip", "momo"], set: "graph" },   /* Basil: "Flat again! Is it broken?" (he asked; the water is boiling) */
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [4, 11, 12, 13], bgc: "#2B4A3A", size: 58, set: "boil" },                             /* Basil: "Sooner, but never hotter than one hundred." (he discovered it) */
  { sid: "m4s", id: "m104", who: "momo", disc: P.momo, keyAt: [4, 11, 12, 13], bgc: "#5A2A6A", size: 58, others: ["pip", "basil"], set: "party" }];   /* Momo: "Thirty was way too warm. Noted" (she had it wrong) */
const MSFOOT = "Primary 5 Science · Cycles · Water: melting, freezing and boiling";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => m.set === "ice" ? `<g filter="url(#stB6)">${classBG([960, 540], 1.0, 0)}${bench(880)}${TF(1180, 960, .78, iceRig59(t, { T: 0 }))}</g>`
  : m.set === "graph" ? `<g filter="url(#stB6)"><rect width="1920" height="1080" fill="#FFF4E8"/>${TF(360, 980, 1.05, graph59(t, { lit: [1, 1] }))}</g>`
  : m.set === "boil" ? `<g filter="url(#stB6)">${softGround("#33404E", "#4A5A6A", 161)}${TF(960, 1000, .9, boilRig59(t, { flame: "high", T: 100, boil: 1 }))}</g>`
  : `<g filter="url(#stB6)">${partyBG([960, 540], 1.0, 0)}${tableTop(860)}${jugAt(t, JUGW[0], JUGW[1], JUGW[2], { T: 0 })}</g>`;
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
  { t0: gapCut("uk_melting", "hk_melting_point"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4, 5)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_boiling", "hk_steam"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (6, 7, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 9 (TheOneApp spell-words.js: water vapour, melting,
   melting point, freezing, boiling, steam, boiling point), spelt the same. Each pops where the script's shelf note puts it, in the order first
   said: WATER VAPOUR (z102), MELTING (z105) and MELTING POINT (z106) in the ZOOM IN!, BOILING (r108) in the ride (that shot keeps the shelf in),
   FREEZING (s102), BOILING POINT (s104) and STEAM (s106) in the side by side; the read-along (script.py KEYWORDS) is in the script's order
   (lib.js stands the pills in the order Heart reads them). Each pops where the shot keeps a space free (o.at), with the chime. */
[["WATER VAPOUR", "kwvap", { at: [1080, 160], size: 76 }], ["MELTING", "kwmelt", { at: [1140, 640], size: 84 }], ["MELTING POINT", "kwmp", { at: [760, 300], size: 76 }],
 ["BOILING", "kwboil", { at: [980, 880], size: 84 }], ["FREEZING", "kwfreeze", { at: [1580, 680], size: 80 }], ["BOILING POINT", "kwbp", { at: [810, 1000], size: 76 }], ["STEAM", "kwsteam", { at: [1440, 640], size: 84 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_water_vapour", "hk_melting", "hk_melting_point", "hk_boiling", "hk_freezing", "hk_boiling_point", "hk_steam");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 210, gap: 112, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...msCard(1, MK("card2") + .05), ...SH_SIDE(), ...msCard(2, MK("card3") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
