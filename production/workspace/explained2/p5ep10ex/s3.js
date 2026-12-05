// s3.js: P5 EP10 Explained: SIDE BY SIDE (WARM LID | COLD LID over the same hot water; under each lid close: ABOUT 8 · ABOUT 30 droplets,
// red-traced; Momo: colder surface, more droplets!; the cold lid close: wiggly heat arrows from below into the lid, LOWER TEMPERATURE, MORE
// HEAT LOST; hot soup at the kopitiam: the clear gap just above it red-traced, WATER VAPOUR (CANNOT BE SEEN); the white mist higher up red-
// traced: MIST: TINY WATER DROPLETS; Basil: mist you can see), SPOT THE MISTAKE (Pip's MY NOTES easel, THREE statements, the mistake on line 1:
// "The droplets on the cold beaker leaked out through the glass."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at
// 10 %); "leaked out through the glass." struck through in red, "came from water vapour in the air." written under it in green (Heart says
// why); Pip shy through the whole fix (his mouth still moves on his own line: no keepPose on a speaker), Momo and Basil arms crossed; the cream
// MARK SENTENCE strip (Momo reads it: 2.9); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1 ONLY ON THE COLD BOTTLE; the
// two bottles: droplets on the cold one only, COOLER THAN THE AIR / AS WARM AS THE AIR; YOU +1, Pip +1; Momo: got it; Basil: noted; MARK
// SENTENCE CARD 3 (Basil)), THE PAYOFF (back at the kopitiam table: droplets only on the cold can, Momo slides both napkins under it, PLIP!;
// then Momo by the can: "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
// MARK SENTENCE CARDS 1 (Basil, after the ride) and 2 (Basil, after the side by side).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// the two panel worlds (1920 x 1080): the same hot water under a warm lid (a peach room) / a cold lid with ice on it (an ice-blue room)
const lidWorld = (t, cold, d) => softGround(cold ? "#D8ECFA" : "#FFE2C8", "#FFFFFF", cold ? 211 : 201) + `<rect y="940" width="1920" height="140" fill="#C8955E"/>` + TF(960, 990, 2.3, lidBeaker510(t, { cold, n: cold ? 30 : 8, d }));
// 32: side by side: WARM LID | COLD LID over the same hot water
function shotLids(t) { const d = clamp((t - SCN.side.t0 - .5) / 3);
  return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(50, 430, 840, 472, lidWorld(t, 0, d), "sbs510a") + panel(1030, 430, 840, 472, lidWorld(t, 1, d), "sbs510b")
    + chip(t, SCN.side.t0 + .1, 760, 160, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("swarm") - .1, 470, 970, "WARM LID", 46, "#fff", "#C2410C") + chip(t, MK("scold") - .1, 1450, 970, "COLD LID", 46, "#fff", "#2F6FA8")
    + chip(t, MK("swarm") + .6, 760, 300, "the same hot water under each", 44, P.sun); }
// 33: under each lid close (a dark slate ground): the droplets red-traced: WARM LID ABOUT 8 · COLD LID ABOUT 30
function shotCounts(t) { const k = 1.85, by = 1060, top = by - 300 * k, a = MK("s8") - .3, b = MK("s30") - .3;
  const tr = (cx, u) => u > 0 ? redTrace(`M${n2(cx - 132 * k)} ${n2(top + 4)} H${n2(cx + 132 * k)} V${n2(top + 70)} H${n2(cx - 132 * k)}Z`, u, 8, 1) : "";
  return softGround("#26303E", "#3A4656", 221) + TF(520, by, k, lidBeaker510(t, { cold: 0, n: 8 })) + TF(1200, by, k, lidBeaker510(t, { cold: 1, n: 30 }))
    + tr(520, clamp((t - a) / .7)) + tr(1200, clamp((t - b) / .7))
    + chip(t, a + .2, 520, 160, "WARM LID: ABOUT 8", 46, "#fff", "#C2410C") + chip(t, b + .2, 1150, 150, "COLD LID: ABOUT 30", 46, "#fff", "#2F6FA8"); }
// 34 CU: Momo counting it out (her talking painting on her line, pointing after; a mint ground of her own)
function shotMomoMore(t) { return softGround("#1F6A5A", "#3F9A7A", 231) + TF(480, 1000, 1.3, lidBeaker510(t, { cold: 1, n: 30 }))
  + stageCast("momo", 1340, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("s103") + .1, "pointing"]] })
  + chip(t, MK("smore") - .1, 480, 220, "COLDER SURFACE: MORE DROPLETS", 40, "#fff", "#2F6FA8") + say("s103", 1000, 260, t, { maxW: 560 }); }
// 35: the cold lid close (an ice-blue ground): wiggly heat arrows from below INTO the lid; LOWER TEMPERATURE; MORE HEAT LOST
function shotColdLid(t) { const k = 3.0, by = 1540, cx = 900, lidY = by - 300 * k, a = MK("sheat") - .4;
  return softGround("#CFE6F8", "#FFFFFF", 241) + TF(cx, by, k, lidBeaker510(t, { cold: 1, n: 30 }))
    + [-260, -90, 80, 250].map((dx, i) => heatLine19(t, cx + dx, lidY + 300, cx + dx + 10, lidY + 80, { w: 13, u: clamp((t - a) / .8 - i * .12), ph: i, col: "#FF7A1A" })).join("")
    + chip(t, MK("slower") - .1, 1560, 640, "LOWER TEMPERATURE", 42, "#fff", "#2F6FA8") + chip(t, a + .3, 1560, 780, "MORE HEAT LOST", 46, "#fff", "#C2410C"); }
// 36: a bowl of hot soup at the kopitiam (the marble table): the clear gap just above it red-traced: WATER VAPOUR (CANNOT BE SEEN)
function shotSoup(t) { const bx = 760, by = 1010, k = 1.6, surf = by - 150 * k, a = MK("sabove") - .2;
  return kopiBG510([700, 560], 1.6, 6) + `<rect width="1920" height="1080" fill="#2A1A10" opacity=".25"/>` + marble510(900) + TF(bx, by, k, soupBowl510(t, { mist: .6 }))
    + (t > a ? redTrace(`M${bx - 300} ${n2(surf - 50)} H${bx + 300} V${n2(surf - 330)} H${bx - 300}Z`, clamp((t - a) / .8), 9, 1) : "")
    + chip(t, MK("ssoup") - .1, 1450, 900, "HOT SOUP", 50, "#fff", "#B0561E")
    + chip(t, MK("sseen") - .1, 1440, 560, "WATER VAPOUR", 48, P.sun) + chip(t, MK("sseen") + .1, 1440, 660, "(CANNOT BE SEEN)", 40, "#fff", "#C2410C") + leadA(t, MK("sseen"), 1190, 600, bx + 300, n2(surf - 190)); }
// 37: the mist higher up close (an indigo ground, framed higher): the white mist red-traced: MIST: TINY WATER DROPLETS
function shotMist(t) { const a = MK("smist") - .2;
  return softGround("#2A2A5A", "#3E3E7A", 251) + TF(900, 1420, 2.0, soupBowl510(t, { mist: 1 }))
    + (t > a ? redTrace(`M480 140 H1320 V560 H480Z`, clamp((t - a) / .8), 9, 1) : "")
    + chip(t, a + .3, 900, 660, "MIST", 56, "#fff", "#5A5470") + chip(t, MK("stiny") - .1, 900, 780, "TINY WATER DROPLETS", 50, P.sun); }
// 38 CU: Basil nodding (his talking painting on his line), a small soup bowl with its mist beside him (a warm orange ground)
function shotBasilMist(t) { return softGround("#B0561E", "#D9783A", 261) + TF(480, 1010, 1.1, soupBowl510(t, { mist: 1 }))
  + stageCast("basil", 1260, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("s107") + .1, "arms_crossed"]] })
  + chip(t, MK("scan") - .1, 480, 160, "MIST: you can see it", 42, "#fff", "#5A5470") + say("s107", 960, 240, t, { maxW: 560 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["lids-side"], scene: "side", label: "INSERT: side by side: WARM LID vs COLD LID, each over a beaker of the same hot water", render: (t) => shotLids(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["lid-counts"], scene: "side", label: "INSERT: under each lid close, the droplets red-traced: WARM LID ABOUT 8 · COLD LID ABOUT 30", render: (t) => shotCounts(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: Colder surface, more droplets!", render: (t) => shotMomoMore(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["cold-lid-heat"], scene: "side", label: "INSERT: the cold lid close: wiggly heat arrows from below into the lid; LOWER TEMPERATURE; MORE HEAT LOST", render: (t) => shotColdLid(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["soup-gap"], scene: "side", label: "INSERT: a bowl of hot soup: the clear gap just above it red-traced: WATER VAPOUR (CANNOT BE SEEN)", render: (t) => shotSoup(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["soup-mist"], scene: "side", label: "INSERT: the white mist higher up, red-traced: MIST: TINY WATER DROPLETS", render: (t) => shotMist(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: So mist is water you can see. Water vapour, you cannot.", render: (t) => shotBasilMist(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelP510(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM510}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#B0561E", { a: "start", ls: 4 })
    + [["1", "The droplets on the cold beaker", "leaked out through the glass."], ["2", "Water vapour in the air", "cannot be seen."], ["3", "Condensation is a change in state", "from gas to liquid."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 270, t, { look: 2, poses: [[0, "worried"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the kopitiam soft behind the easel shots
const spotBG = (t, wx = 900) => kopiBG510([wx, 600], 1.6, 4) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM510, z = 40, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, b1 = "leaked out through the glass.", wb = tw(b1, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-540" y="-260" width="1080" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-490, -170, "The droplets on the cold beaker") + row(-490, -112, b1, "#8E86A8") + `<path d="M-496 -126 H${n2(-484 + wb)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-490, -10, "came from water vapour", "#1F8A4C", 48) + row(-490, 56, "in the air.", "#1F8A4C", 48) + T(440, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES at the kopitiam; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelP510(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the dashed outline), then line 3 lit (GAS -> LIQUID); Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelP510(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1092, 280, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'leaked out through the glass.' struck through in red; 'came from water vapour in the air.' in green under it (Heart says why); Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelP510(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("pip", 1720, 1080, 280, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => kopiBG510([1500, 700], 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>` + LAB(TF(1420, 760, .78, fixedCard())) + stageCast("pip", 560, 1430, 1120, t, { look: 2, poses: [[0, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .42, easelP510(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["vapour", "cooler", "outer", "surface"], 960, 8)
      + stageCast("momo", 230, 900, 330, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelP510(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: the two bottles on the table (a soft sky ground): droplets on the cold one only; COOLER THAN THE AIR · AS WARM AS THE AIR
function shotBottlesA(t) { const a = MK("asurf") - .2;
  return softGround("#DDEEFB", "#FFFFFF", 271) + `<rect y="900" width="1920" height="180" fill="#C8955E"/><path d="M0 900 H1920" stroke="#7E4F27" stroke-width="8"/>`
    + TF(620, 960, 1.4, bottle510(t, { tag: 1, frost: 1, drops: clamp((t - LA("a102") + .5) / 2.0) })) + TF(1260, 960, 1.4, bottle510(t, {}))
    + sfxWord(t, LA("a102") - .2, 380, 560, "PLIP!", { size: 54, d: 1.0, rot: -8 })
    + chip(t, a, 620, 1010, "COOLER THAN THE AIR", 42, "#fff", "#2F6FA8") + chip(t, a + .5, 1260, 1010, "AS WARM AS THE AIR", 42, "#fff", "#C2410C"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (only on the cold bottle) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["bottles-answer"], scene: "answer", label: "INSERT: the two bottles: droplets on the cold one only; COOLER THAN THE AIR · AS WARM AS THE AIR", away: 1, render: (t) => shotBottlesA(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1240, 1040, 370, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: Not every bottle drips. Got it. (her dry bottle by her)",
    render: (t) => kopiBG510([1500, 700], 2.0, 6) + `<rect width="1920" height="1080" fill="#DDEFFF" opacity=".16"/>` + marble510(1000) + bottleAt(t, 420, 1040, 1.5, {})
      + stageCast("momo", 1300, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("a104") + .15, "thinking"]] }) + say("a104", 760, 300, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: Cans don't sweat. Water vapour condenses. Noted. (oops after)",
    render: (t) => softGround("#1F4A7A", "#2F6AA0", 281) + TF(1450, 1000, 1.7, can510(t, { drops: .9 }))
      + stageCast("basil", 660, 1400, 1180, t, { look: 2, poses: [[0, "sit"], [LB("a105") + .15, "oops"]] }) + say("a105", 1150, 260, t, { maxW: 640 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back at the kopitiam table: droplets bead only on Basil's cold can (her bottle stays dry); Momo slides both napkins under the can (a short
   WIDE: SWISH! PLIP!); then the MEDIUM: Momo by the can on its two napkins, her dry bottle on the bare marble: "So THAT's how!". */
function shotPayWide(t) { const p0 = MK("ycan"), u = eo(clamp((t - p0 - .2) / .7));
  return kopiBG510([960, 540], 1.0, 0) + marble510(860) + TF(lerp(BTL[0], CAN[0] - 14, u), BTL[1] + 6 * BTL[2] - 6 * u, BTL[2], napkin510()) + TF(BTL[0], BTL[1], BTL[2], bottle510(t, {}))
    + canAt(t, CAN[0], CAN[1], CAN[2], { drops: .95, wet: .8 })
    + stageCast("pip", 360, 1010, 330, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 1300, 1050, 340, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("basil", 1640, 1056, 360, t, { flip: true, poses: [[0, "thinking"]], look: -3 })
    + sfxWord(t, p0 + .2, 870, 760, "SWISH!", { size: 54, d: 1.0, rot: -6 }) + sfxWord(t, p0 + 1.0, 1180, 560, "PLIP!", { size: 58, d: 1.0, rot: 6 }) + LOGO(t); }
function shotPayoff(t) { return kopiBG510([1300, 700], 1.8, 5) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".14"/>` + marble510(1000)
  + TF(420, 1050, 1.5, bottle510(t, {})) + TF(1000, 1056, 1.5, napkin510() + `<g transform="translate(8 -10)">${napkin510({ wet: .8 })}</g>`) + TF(1000, 1040, 1.5, can510(t, { drops: .95 }))
  + stageCast("momo", 1480, 1240, 760, t, { flip: true, look: -2, poses: [[0, "sit"]], jump: [[LB("y101") + .2, 14]] })
  + chipA(t, MK("yonly") - .2, 760, 300, "only the cold one gets droplets", 42, "#fff", "#2F6FA8") + say("y101", 1100, 160, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "can-napkins"], scene: "payoff", label: "WIDE (the payoff): back at the kopitiam table: droplets only on the cold can; Momo slides both napkins under it (SWISH! PLIP!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "can-napkins"], scene: "payoff", label: "MEDIUM (the payoff): Momo by the cold can on its two napkins, her own bottle dry", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while the reader pops big into the disc
   and says "Say it with me!", then the card alone, read by that buddy (lib.js markCard), held about 2.5 s. The readers (teacher, 1 Dec: the
   buddy who LEARNT the fact in the beat just before): card 1 Basil, card 2 Basil, card 3 Basil (see script.py). */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [1, 2, 3, 4, 8, 9], bgc: "#1F4A7A", size: 62, set: "can" },                               /* Basil: "Drops out of nowhere! Well, out of the air." (he had it wrong: sweating) */
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [0, 5, 6, 7], bgc: "#5A2A6A", size: 66, others: ["pip", "momo"], set: "soup" },          /* Basil: "So mist is water you can see. Water vapour, you cannot." */
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [4, 11, 12, 13], bgc: "#2B4A3A", size: 58, set: "bottles" }];                            /* Basil: "Cans don't sweat. Water vapour condenses. Noted." (he had it wrong) */
const MSFOOT = "Primary 5 Science · Cycles · Water: condensation";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => m.set === "can" ? `<g filter="url(#stB6)">${softGround("#0F5A6A", "#1E7A86", 191)}${canWall510(t, 1100, { drops: [300, 520, 740].map((y, i) => [1300 + 80 * i, y, 40, -9]) })}</g>`
  : m.set === "soup" ? `<g filter="url(#stB6)">${kopiBG510([700, 560], 1.6, 0)}${marble510(900)}${TF(960, 1010, 1.6, soupBowl510(t, { mist: 1 }))}</g>`
  : `<g filter="url(#stB6)">${softGround("#DDEEFB", "#FFFFFF", 271)}<rect y="900" width="1920" height="180" fill="#C8955E"/>${TF(700, 960, 1.4, bottle510(t, { tag: 1, frost: 1, drops: 1 }))}${TF(1260, 960, 1.4, bottle510(t, {}))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "side", "answer"];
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
  { t0: gapCut("uk_cooler_surface", "hk_loses_heat"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_condensation", "hk_water_droplets"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 10 (TheOneApp spell-words.js: water vapour, cooler
   surface, loses heat, condensation, water droplets), spelt the same. Each pops where the script's shelf note puts it, in the order first said:
   WATER VAPOUR and LOSES HEAT at Pip's pick (p103b: the picks scene keeps the shelf in for it here, SHELF_HIDE.picks = 0), COOLER SURFACE
   (r104), WATER DROPLETS (r105) and CONDENSATION (r107) in the ride (those shots keep the shelf in); the read-along (script.py KEYWORDS) is in
   the script's order (lib.js stands the pills in the order Heart reads them). Each pops where the shot keeps a space free (o.at), with the chime. */
[["WATER VAPOUR", "kwvap", { at: [1260, 330], size: 76 }], ["LOSES HEAT", "kwloses", { at: [1260, 800], size: 80 }], ["COOLER SURFACE", "kwcool", { at: [700, 180], size: 72 }],
 ["WATER DROPLETS", "kwdrop", { at: [480, 560], size: 70 }], ["CONDENSATION", "kwcond", { at: [700, 180], size: 76 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_water_vapour", "hk_loses_heat", "hk_cooler_surface", "hk_water_droplets", "hk_condensation");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1; SHELF_HIDE.picks = 0;
window.KWRC = { y0: 250, gap: 130, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_SIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
