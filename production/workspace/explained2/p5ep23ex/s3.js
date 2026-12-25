// s3.js: P5 EP23 Explained "Which Spoon Lights the Bulb?" (10 Dec 2026): SIDE BY SIDE (a cut wire end on a table, unplugged: the copper
// strands and the coloured plastic coating joined by plain lines to their labels; the copper lit and red-traced: COPPER, ELECTRICAL CONDUCTOR;
// the coating lit and red-traced: PLASTIC COATING, ELECTRICAL INSULATOR; an unplugged charger, plug and cable red-traced: PLASTIC · RUBBER;
// Momo: metal inside, plastic outside!), SPOT THE MISTAKE (Momo's MY NOTES easel, THREE statements, the mistake on LINE 2: "A shiny object is
// always an electrical conductor."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "A shiny object is
// always" struck through in red, "A metal object is an electrical conductor." in green under it, the marble's bulb going dark; Momo shy through
// the fix (her mouth still moves on her own line: no keepPose on a speaker); Basil reads the cream MARK SENTENCE strip; YOU +1, the buddies
// nothing on a buddy's mistake), THE ANSWER (card 1 lights: THE ANSWER; the foil in the gap, red-traced, the bulb glowing; the eraser and the
// stick in the gap, dark, red-traced; the score (YOU +1, Momo +1); Basil: tyres carry cars, not electricity), SAFE HANDS (the yellow ⚠ SAFE
// HANDS badge: the battery tester with a tick, a wall socket with a cross: NEVER TOUCH; Pip moves a cup of water away), THE PAYOFF (the Help
// Desk: Pip clips the canteen's steel spoon into the gap (CLINK!), the bulb glows (GLOW!)), the MARK SENTENCE cards (3), THE CLOSE, the
// KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side: a real wire ---------------------------------------------------------------- */
// 32: a cream table ground: the cut wire end big, unplugged; plain lines to COPPER STRANDS (inside) and PLASTIC COATING (outside)
const WR = { x: 1060, y: 560, k: 1.0 };
const tableGround = (c0 = "#FFF4E0", top = 700) => `<rect width="1920" height="1080" fill="${c0}"/><rect y="${top}" width="1920" height="${1080 - top}" fill="#D9B98C"/><path d="M0 ${top} H1920" stroke="#A9703C" stroke-width="8"/>`;
function shotWire(t, o = {}) { const s = tableGround("#FFF4E0", 700) + TF(WR.x, WR.y + 110, WR.k, wireEnd523(t, {}));
  if (o.bare) return s;
  return s + leadA(t, MK("sinside") - .1, 1250, 700, 1360, 840) + chipA(t, MK("sinside") - .1, 1400, 880, "INSIDE: ?", 44, "#fff", "#7A3A14")
    + leadA(t, MK("soutside") - .1, 640, 700, 560, 840) + chipA(t, MK("soutside") - .1, 520, 880, "OUTSIDE", 44, "#fff", "#1E4E94")
    + chipA(t, MK("sside") - .1, 520, 200, "SIDE BY SIDE", 46, P.sun); }
// 33: a deep brown ground: the copper strands big, lit and red-traced: COPPER, ELECTRICAL CONDUCTOR, THE CURRENT FLOWS
const WC = { x: 900, y: 560, k: 1.55 };
function shotCopper(t) { const r = clamp((t - MK("scopper") + .1) / .7), on = r;
  return softGround("#3A1E10", "#5A2E18", 331) + TF(WC.x, WC.y, WC.k, wireEnd523(t, { cu: Math.max(on, r) }) + LAB(redTrace(WIRE523.cu, r, 8 / WC.k)))
    + chipA(t, MK("scopper") - .1, 560, 800, "COPPER: A METAL", 46, "#fff", "#7A3A14") + chipA(t, MK("scon") - .1, 1320, 860, "ELECTRICAL CONDUCTOR", 42, P.sun)
    + chipA(t, MK("sflows") - .1, 1320, 980, "THE CURRENT FLOWS THROUGH", 36, "#fff", "#7A4A00"); }
// 34: a pale blue ground: the coating lit and red-traced: PLASTIC COATING, ELECTRICAL INSULATOR, THE CURRENT STAYS INSIDE
const WP = { x: 1260, y: 560, k: 1.15 };
function shotCoat(t, o = {}) { const r = clamp((t - MK("scoat") + .1) / .8);
  return softGround(o.g0 || "#E4F1FF", o.g1 || "#FFFFFF", o.seed || 341) + TF(WP.x, WP.y, WP.k, wireEnd523(t, { coat: r }) + LAB(redTrace(WIRE523.coat, r, 8 / WP.k)))
    + chipA(t, MK("scoat") - .1, 560, 300, "PLASTIC COATING", 48, "#fff", "#1E4E94") + chipA(t, MK("sins") - .1, 560, 830, "ELECTRICAL INSULATOR", 42, P.sun)
    + chipA(t, MK("sstays") - .1, 1060, 960, "THE CURRENT STAYS INSIDE", 38, "#fff", "#2B2B33"); }
// 35: a deep plum ground: an unplugged charger on a table, the plug and the cable red-traced: PLASTIC · RUBBER
const CG = { x: 620, y: 560, k: 1.05 };
function shotCharger(t) { const a = clamp((t - MK("splastic") + .1) / .6), b = clamp((t - MK("srubber") + .1) / .7);
  return softGround("#3A1E4A", "#5A2E6A", 351) + `<rect y="760" width="1920" height="320" fill="#6A4A7A"/><path d="M0 760 H1920" stroke="#2A1438" stroke-width="8"/>`
    + TF(CG.x, CG.y + 120, CG.k, charger523(t, {}) + LAB(redTrace(CHG523.plug, a, 8 / CG.k)) + LAB(redTrace(CHG523.cable, b, 8 / CG.k)))
    + chipA(t, MK("splugs") - .1, 960, 160, "PLUGS AND CABLES (UNPLUGGED)", 40, P.sun) + chipA(t, MK("splastic") - .1, 330, 330, "PLASTIC", 50, "#fff", "#1E4E94")
    + chipA(t, MK("srubber") - .1, 1250, 650, "RUBBER", 50, "#fff", "#2B2B33"); }
// 36 CU: Momo (metal inside, plastic outside!), the wire end in a round panel beside her (a warm peach ground)
function shotMomoWire(t) { return softGround("#FFE2CC", "#FFF4EA", 361) + roundPanel(1200, 770, 240, `<rect x="960" y="530" width="480" height="480" fill="#FFF8EA"/>` + TF(1250, 780, .48, wireEnd523(t, { cu: 1, coat: 1 })), "#FFF8EA", "mw523")
    + stageCast("momo", 600, 1430, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1080, 170, t, { maxW: 560 }); }
const wirePic = (o = {}, bgc = "#FFF8EC") => objPic((t) => TF(-60, 0, .62, wireEnd523(t, o)), bgc, 1);
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["wire-end"], scene: "side", label: "INSERT: side by side: a cut wire end on a table (unplugged): INSIDE?, OUTSIDE (plain lines to them)", render: (t) => shotWire(t) + HUD(t) },
  CU("s102", "s102b", "basil", "plastic-guess", "the cut wire end", { scene: "side", side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 751, pic: wirePic({}), pbg: "#FFF8EC", pre: "thinking", post: "arms_crossed", over: chipOver(LA("s102b") + 1.0, "MORE PLASTIC?", 46, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("s102b", "s102c"), kind: "INS", subj: ["copper", "momo"], scene: "side", away: 1, label: "INSERT (Momo the host): the copper strands lit, red-traced: COPPER: A METAL", render: (t) => hostR("momo", "s102d", "thinking", "cheer")(t, shotCopper(t)) + HUD(t) },
  CU("s102d", "s102f", "pip", "copper-conductor", "the copper wire in the lit tester", { scene: "side", t0: gapCut("s102d", "s102e"), g0: "#3A1E10", g1: "#5A2E18", seed: 753, pic: testerPic({ obj: "copper", halo: 1 }), pbg: "#FFF8EC", pre: "thinking", post: "cheer", over: chipOver("scon", "ELECTRICAL CONDUCTOR", 42, P.sun) }),
  { t0: gapCut("s102f", "s103"), kind: "INS", subj: ["coating"], scene: "side", label: "INSERT: the plastic coating lit, red-traced: PLASTIC COATING; Heart: why cover the copper with a coating?", render: (t) => shotCoat(t) + HUD(t) },
  CU("s103", "s103b", "basil", "pretty-guess", "the blue coating of the wire", { scene: "side", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 755, pic: wirePic({ coat: 1 }, "#EEF4FF"), pbg: "#EEF4FF", pre: "thinking", post: "arms_crossed", over: chipOver(LA("s103b") + .8, "TO LOOK PRETTY?", 44, "#fff", "#8E86A8", 1) }),
  { t0: gapCut("s103b", "s103c"), kind: "INS", subj: ["coating", "pip"], scene: "side", label: "INSERT (Pip the host): the plastic coating, red-traced, on a deep blue ground: ELECTRICAL INSULATOR", render: (t) => hostR("pip", "s103d", "thinking", "cheer", 1640, 1220)(t, shotCoat(t, { g0: "#1E3A6A", g1: "#2E4E8A", seed: 343 })) + HUD(t) },
  CU("s103d", "s103f", "momo", "stays-inside", "the wire end, the copper inside the coating", { scene: "side", t0: gapCut("s103d", "s103e"), g0: "#0F4A5A", g1: "#1E6A7A", seed: 757, pic: wirePic({ cu: 1, coat: 1 }), pbg: "#FFF8EC", pre: "thinking", post: "cheer", over: chipOver("sstays", "IT STAYS INSIDE THE WIRE", 40, P.sun) }),
  CU("s103f", "s103h", "basil", "safe-hands", "the coated wire, safe to hold", { scene: "side", side: "R", t0: gapCut("s103f", "s103g"), g0: "#1E3A2E", g1: "#2E5A44", seed: 759, pic: wirePic({ coat: 1 }, "#EAF6EE"), pbg: "#EAF6EE", pre: "thinking", post: "arms_crossed", over: chipOver(LA("s103h") + 2.2, "IT KEEPS US SAFE", 44, "#fff", "#2FA65A", 1) }),
  { t0: gapCut("s103h", "s104"), kind: "INS", subj: ["charger", "pip"], scene: "side", label: "INSERT (Pip the host): an unplugged charger cable and plug on a table, the plastic plug and the rubber cable red-traced: PLASTIC · RUBBER", render: (t) => hostR("pip", "s104b", "thinking", "cheer")(t, shotCharger(t)) + HUD(t) },
  { t0: gapCut("s104b", "s105"), kind: "CU", subj: ["momo", "wire-end"], scene: "side", label: "CLOSE-UP: Momo: Metal inside, plastic outside! (the wire end in a round panel beside her)", render: (t) => shotMomoWire(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const FIXAT = () => LA("n104d") + 1.4;   // v2: Momo writes the fix as she says it
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - FIXAT()) / 1.3) });
// the void deck Help Desk soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 640], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM523(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Materials such as metal are", "electrical conductors."], ["2", "A shiny object is always", "an electrical conductor."], ["3", "The plastic coating of a wire", "is an electrical insulator."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM523}" font-weight="700" font-size="44" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 64, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM523, z = 42, row = (x, y, s, c = INK523, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "A shiny object is always", xb = -520 + tw(p0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -150, p0, "#8E86A8") + row(-520, -92, "an electrical conductor.")
    + `<path d="M-526 -164 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, 20, "A metal object is an", "#1F8A4C", 50) + row(-520, 90, "electrical conductor.", "#1F8A4C", 50) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES by the void deck Help Desk; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelM523(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a shiny object is always an electrical conductor; the shiny marble and a lit bulb), then line 3 lit (the plastic coating of a wire is an electrical insulator); Momo small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelM523(t, { lit: noteLit(t) })) + stageCast("momo", 1760, 1092, 300, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-strike", "pip"], scene: "spot", label: "INSERT (Pip the host): line two of the easel struck through in red; Pip: Um... line two! Look, the glass marble is shiny.", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM523(t, { lit: [0, 0, 0], ...fixState(t) })) + chipA(t, MK("fixw") - .1, 1620, 330, "THE MARBLE IS SHINY", 38, "#fff", "#5E6A78") + host("pip", 1760, 1080, 300, t, "n104", "thinking", "pointing", { flip: true }) + say("n104", 1200, 200, t, { maxW: 600 }) + HUD(t) },
  CU("n104", "n104c", "basil", "marble-dark", "the shiny glass marble in the gap, the bulb dark", { scene: "spot", side: "R", t0: gapCut("n104", "n104b"), g0: "#2A2E3A", g1: "#3A4050", seed: 771, pic: testerPic({ obj: "marble", lit: 0 }), pbg: "#FFF8EC", pre: "thinking", post: "arms_crossed", over: chipOver("ndark", "SHINE IS NO TEST!", 44, P.sun, P.ink, 1) }),
  { t0: gapCut("n104c", "n104d"), kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo writes her own fix: 'A metal object is an electrical conductor.' in green under the struck line; the marble's bulb goes dark", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM523(t, { lit: [0, 0, 0], ...fixState(t) })) + host("momo", 1760, 1080, 300, t, "n104d", "oops", "thinking", { flip: true }) + say("n104d", 1200, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("n104d", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("momo", 640, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "pip", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (confident), Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelM523(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["metal", "allow", "light"], 960, 5)
      + stageCast("basil", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1420, 900, 300, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1740, 902, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelM523(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: a deep navy ground: the foil in the gap, red-traced, the bulb glowing (GLOW!): A METAL, THE CURRENT FLOWS, CLOSED CIRCUIT
const FT = { x: 820, y: 600, k: .95 };
function shotFoil(t, o = {}) { const r = o.bare ? 0 : clamp((t - MK("ametal") + .1) / .7);
  return softGround(o.g0 || "#141E46", o.g1 || "#22306A", o.seed || 481) + TF(FT.x, FT.y, FT.k, tester523(t, { halo: 1, obj: "foil" }) + (r > 0 ? LAB(redTrace(trObj523("foil"), r, 9 / FT.k)) : ""))
    + (o.bare ? "" : sfxWord(t, gapCut("a101e", "a102") + .3, 1180, 220, "GLOW!", { size: 76, d: 1.2, rot: -6 }) + chipA(t, MK("ametal") - .1, 1480, 560, "ALUMINIUM: A METAL", 42, "#fff", "#5E6A78")
      + chipA(t, MK("aflows") - .1, 1480, 690, "THE CURRENT FLOWS", 42, "#fff", "#7A4A00") + chipA(t, MK("aclosed") - .1, 1480, 820, "CLOSED CIRCUIT", 48, P.sun)); }
// 49: a pale ground: two testers side by side: the eraser, then the stick in the gap, the bulb dark both times, each red-traced
function shotTwoDark(t) { const r1 = clamp((t - MK("arub") + .1) / .6), r2 = clamp((t - MK("awood") + .1) / .6), k = .58;
  return softGround("#F2EEE6", "#FFFFFF", 491) + TF(470, 655, k, tester523(t, { obj: "eraser", lit: 0 }) + LAB(redTrace(trObj523("eraser"), r1, 9 / k)))
    + TF(1250, 655, k, tester523(t, { obj: "stick", lit: 0 }) + LAB(redTrace(trObj523("stick"), r2, 9 / k)))
    + chipA(t, MK("arub") - .1, 530, 900, "RUBBER", 46, "#fff", "#C2185B") + chipA(t, MK("awood") - .1, 1310, 900, "WOOD", 46, "#fff", "#9A6A34")
    + chipA(t, MK("arub") + .6, 960, 1000, "ELECTRICAL INSULATORS", 44, "#fff", "#2B2B33") + chipA(t, MK("adark") - .1, 960, 140, "THE BULB STAYS DARK", 42, P.sun); }
// v2: the foil with one end loose (the last puzzle): Basil's guess over a ? on the bulb, then Pip's answer: dark, a gap, OPEN CIRCUIT
const LOOSEAT = () => LA("a106") + 2.2;
function shotLoose(t, o = {}) { const lo = clamp((t - LOOSEAT()) / .5), q = o.reveal ? 0 : 1, [bx, by] = tAt523(FT.x, FT.y, FT.k, 0, -330);
  return softGround(o.g0, o.g1, o.seed) + TF(FT.x, FT.y, FT.k, tester523(t, { obj: "foil", loose: lo, lit: o.reveal ? 0 : 1 - lo, flow: lo > .5 ? 0 : 1 }))
    + (q && lo > .5 ? TF(bx, by, spring(t, LOOSEAT() + .4, .4), `<circle r="120" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/>` + T(0, 50, "?", 150, P.ink)) : "")
    + (o.chips ? o.chips(t) : ""); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the three cards; Heart: So, which one lights the bulb? What should we ask about each object?", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("afoil") + .2] : null }) + HUD(t) },
  CU("a101", "a101b", "momo", "shine-no-test", "the shiny glass marble", { scene: "answer", g0: "#0F4A5A", g1: "#1E6A7A", seed: 781, pic: thingPic("marble", "#EAF6FA", 2.2, 0), pbg: "#EAF6FA", pre: "thinking", post: "oops", over: chipOver(LA("a101b") + 2.2, "SHINE IS NO TEST!", 44, P.sun) }),
  CU("a101b", "a101c", "pip", "is-it-metal", "the aluminium foil", { scene: "answer", side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 783, pic: thingPic("foil", "#F2F4F8", 1.2), pbg: "#F2F4F8", pre: "thinking", post: "thinking", over: chipOver(LA("a101c") + .4, "IS IT METAL?", 48, P.sun, P.ink, 1) }),
  CU("a101c", "a101d", "basil", "bends-guess", "the crinkled foil", { scene: "answer", g0: "#3A2A1A", g1: "#5A4028", seed: 785, pic: thingPic("foil", "#FFF6E4", 1.2, 20), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed", over: chipOver(LA("a101d") + 1.4, "IT BENDS LIKE PAPER?", 40, "#fff", "#8E86A8") }),
  { t0: gapCut("a101d", "a101e"), kind: "INS", subj: ["cards-answer-1"], scene: "answer", label: "INSERT: the cards on a dusk stage: card 1 (aluminium foil) lights up: THE ANSWER", away: 1,
    render: (t) => bg("stage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("afoil") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101e", "a102"), kind: "INS", subj: ["foil-gap", "momo"], scene: "answer", label: "INSERT (Momo the host): the foil in the tester gap, red-traced, the bulb glowing (GLOW!): ALUMINIUM: A METAL, THE CURRENT FLOWS, CLOSED CIRCUIT", render: (t) => hostL("momo", "a102", "surprised", "cheer")(t, shotFoil(t)) + HUD(t) },
  CU("a102", "a102b", "pip", "aluminium", "the lit tester with the foil", { scene: "answer", side: "R", g0: "#2A3A5A", g1: "#3A4E7A", seed: 787, pic: testerPic({ obj: "foil", halo: 1 }), pbg: "#FFF8EC", pre: "thinking", post: "cheer", over: chipOver(LA("a102b") + 1.6, "ALUMINIUM: A CONDUCTOR", 40, P.sun, P.ink, 1) }),
  CU("a102b", "a102c", "basil", "still-metal", "the foil, thin and bendy", { scene: "answer", g0: "#1E3A2E", g1: "#2E5A44", seed: 789, pic: thingPic("foil", "#EEF6EE", 1.2, -20), pbg: "#EEF6EE", pre: "surprised", post: "arms_crossed", over: chipOver(LA("a102c") + 1.6, "STILL A METAL", 46, P.sun) }),
  { t0: gapCut("a102c", "a103"), kind: "INS", subj: ["eraser-stick-dark", "momo"], scene: "answer", label: "INSERT (Momo the host): the eraser and the stick in the gap, the bulb dark both times, red-traced: RUBBER, WOOD", render: (t) => hostR("momo", "a103b", "thinking", "surprised")(t, shotTwoDark(t)) + HUD(t) },
  CU("a103b", "a103c", "pip", "insulators", "the stick in the gap, the bulb dark", { scene: "answer", side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 791, pic: testerPic({ obj: "eraser", lit: 0 }), pbg: "#FFF8EC", pre: "thinking", post: "cheer", over: chipOver(LA("a103c") + 2.6, "ELECTRICAL INSULATORS", 40, "#fff", "#2B2B33", 1) }),
  { t0: gapCut("a103c", "a104"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("basil", 480, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 370, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1240, 1040, 390, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin") - .05, 960, 380, "+1", "YOU and Momo") + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil", "eraser"], scene: "answer", label: "CLOSE-UP: Basil: Hmm. Tyres carry cars, not electricity. Got it. (oops before his line; the eraser and a dark bulb in a round panel beside him)",
    render: (t) => softGround("#6A2A3A", "#8A3E50", 541) + roundPanel(1300, 680, 260, `<rect x="1040" y="420" width="520" height="520" fill="#FFF0F3"/>` + TF(1240, 760, 1.1, OBJ523.eraser.draw(), -8) + TF(1390, 640, .5, bulb523(0)), "#FFF0F3", "be523")
      + stageCast("basil", 640, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "thinking"]] }) + say("a105", 1060, 170, t, { maxW: 620 }) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "INS", subj: ["foil-loose", "basil"], scene: "answer", label: "INSERT (Basil the host): the foil in the tester, one clip comes loose; a big ? over the bulb; Basil: The bulb still lights. Foil is metal. Obviously.",
    render: (t) => hostR("basil", "a106b", "thinking", "arms_crossed")(t, shotLoose(t, { g0: "#FFF2DA", g1: "#FFFFFF", seed: 493, chips: (t) => chipS(t, LOOSEAT() + .3, 1300, 960, "ONE END LOOSE", 44, "#fff", "#C2410C") })) + HUD(t) },
  { t0: gapCut("a106b", "a106c"), kind: "INS", subj: ["tester-gap-recall"], scene: "answer", label: "INSERT: back to the tester from the start, on a deep blue ground: its GAP lit; Heart: Remember our tester at the start. What did the gap do?",
    render: (t) => shotParts(t, { g0: "#14304A", g1: "#22486A", seed: 497 }) + chipS(t, LA("a106c") + .3, 420, 190, "REMEMBER THE GAP?", 50, P.sun) + HUD(t) },
  { t0: gapCut("a106c", "a106d"), kind: "INS", subj: ["foil-loose-dark", "pip"], scene: "answer", label: "INSERT (Pip the host): the loose foil, the bulb dark, the gap ringed: A GAP: OPEN CIRCUIT",
    render: (t) => hostR("pip", "a106d", "thinking", "cheer")(t, shotLoose(t, { reveal: 1, g0: "#E4F1FF", g1: "#FFFFFF", seed: 495, chips: (t) => chipS(t, LA("a106d") + 1.0, 470, 220, "THE BULB STAYS DARK", 42, P.sun) + chipS(t, LA("a106d") + 3.4, 1200, 960, "A GAP: OPEN CIRCUIT", 44, "#fff", "#C2410C") })) + HUD(t) },
];
/* ---------------------------------------------------------------- SAFE HANDS (EP22-EP28) ---------------------------------------------------------------- */
// 54: a deep navy ground: the yellow ⚠ SAFE HANDS badge; the battery circuit tester with a tick (left); a wall socket with a cross: NEVER TOUCH (right)
function shotSafe(t, o = {}) { const t0 = SCN.safe.t0, tk = MK("ftester") - .1, cx = MK("fsocket") - .1;
  return softGround(o.g0 || "#13284A", o.g1 || "#1E3A66", o.seed || 541) + TF(880, 190, spring(t, t0 - .2, .45), safeBadge523())   /* fix 12 Dec: already growing at the cut (it opened blank) */
    + TF(560, 640, .56, tester523(t, { obj: "steel" })) + (t >= tk ? TF(800, 480, spring(t, tk, .4), bigTick523(90)) : "")
    + TF(o.sx || 1400, 690, 1.05, socket523()) + (t >= cx ? TF(o.sx || 1400, 690, spring(t, cx, .4), bigCross523(130)) : "")
    + chipA(t, tk, 560, 960, "A BATTERY TESTER ONLY", 40, "#fff", "#2FA65A") + chipA(t, cx, o.sx || 1400, 960, "NEVER TOUCH A SOCKET", 40, "#fff", "#E1251B"); }
// 55 CU: Pip serious; a cup of water slides away from the bench and its tester (a pale aqua ground): WATER AND ELECTRICITY DON'T MIX
function shotCup(t) { const u = clamp((t - LA("f102") - .2) / 1.0), x = lerp(1250, 1700, eio(u));
  return softGround("#DFF5F2", "#FFFFFF", 551) + deskStrip(900) + TF(1180, 820, .3, tester523(t, {})) + TF(x, 892, 1, cup523())
    + stageCast("pip", 560, 1420, 1140, t, { look: 2, poses: [[0, "thinking"], [LA("f102") - .15, "sit"], [LB("f102") + .1, "thinking"]] }) + say("f102", 1180, 200, t, { maxW: 600 })
    + chipA(t, MK("fmix") - .1, 1400, 1010, "WATER + ELECTRICITY: NEVER", 38, "#fff", "#E1251B"); }
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-badge", "momo"], scene: "safe", label: "INSERT (Momo the host): the yellow ⚠ SAFE HANDS badge: the battery circuit tester with a tick; Momo: Only a battery tester!", render: (t) => hostL("momo", "f101b", "thinking", "cheer")(t, shotSafe(t)) + HUD(t) },
  CU("f101b", "f101c", "basil", "socket", "a wall socket", { scene: "safe", side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 795, pic: objPic(() => TF(0, 0, 1.2, socket523()), "#EEF0F6", 1), pbg: "#EEF0F6", pre: "thinking", post: "thinking", over: (t, px, py, r) => (t >= MK("fsocket") - .1 ? TF(px, py, spring(t, MK("fsocket") - .1, .4), bigCross523(110)) : "") }),
  { t0: gapCut("f101c", "f101d"), kind: "INS", subj: ["safe-badge-cross", "pip"], scene: "safe", label: "INSERT (Pip the host): the SAFE HANDS badge, the tester with a tick, the socket with a cross: NEVER TOUCH A SOCKET; Pip: never test with a socket!", render: (t) => hostR("pip", "f101e", "thinking", "thinking")(t, shotSafe(t, { g0: "#3A1414", g1: "#5A2020", seed: 543, sx: 1240 })) + HUD(t) },
  { t0: gapCut("f101e", "f101f"), kind: "CU", subj: ["pip", "cup"], scene: "safe", label: "CLOSE-UP: Pip, serious: a cup of water slides away from the bench and its tester: Um... and water and electricity don't mix!", render: (t) => shotCup(t) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   A short WIDE back at the void deck Help Desk (a cut: no walk or run poses): Pip on the desk top clips the canteen's steel spoon into the gap
   (CLINK!), the bulb glows (GLOW!), the plastic spoon still on the tray; Momo and Basil on the floor. Then the MEDIUM: Pip close on the desk
   top by the lit tester: "So THAT's how! The steel spoon is metal, so the bulb lights!" (his talking painting while he speaks). */
function payTester(t) { const a = MK("yta"), c = clamp((t - a - .1) / .35), on = clamp((t - a - .5) / .3); return { obj: "steel", loose: 1 - c, lit: on, flow: on > .5 ? 1 : 0 }; }
function shotPayWide(t) { const a = MK("yta");
  return deskWide(t, { tester: payTester(t), trayO: { steel: 0 }, pp: [[0, "pointing"], [a + .9, "cheer"]], po: { achieved: true, jump: [[a + .8, 12]] }, mp: [[0, "surprised"]], bp: [[0, "surprised"]] })
    + sfxWord(t, a + .2, 520, 380, "CLINK!", { size: 48, d: 1.2, rot: -8 }) + sfxWord(t, a + .7, 1260, 300, "GLOW!", { size: 52, d: 1.3, rot: 6 }) + LOGO(t); }
function shotPayoff(t) { return deskCU(900, 600, 2.0, 6) + deskStrip(960) + TF(1250, 730, .66, tester523(t, payTester(t))) + TF(1760, 960, .42, spoonTray523({ steel: 0 }))
    + stageCast("pip", 500, 1430, 1120, t, { look: 2, achieved: true, poses: [[0, "cheer"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]] })
    + say("y101", 820, 150, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "help-desk"], scene: "payoff", label: "WIDE (the payoff): the void deck Help Desk: Pip clips the canteen's steel spoon into the gap (CLINK!); the bulb glows (GLOW!); the plastic spoon on the tray", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "tester-lit"], scene: "payoff", label: "MEDIUM (the payoff): Pip by the lit tester: So THAT's how! The steel spoon is metal, so the bulb lights!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (1 Dec rule: the buddy who LEARNT the fact in the
   beat just before, never Heart): card 1 Basil (r106 "No way through. Noted.": his rubber pick met an insulator); card 2 Momo (s105 "Metal
   inside, plastic outside!"); card 3 Pip (the answer puts his stick pick right: conductors in a closed circuit). The script had Pip read all
   three (the v6 table): changed to the 1 Dec rule, a FLAG in STATE.md. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [3, 4, 5, 6], bgc: "#2A4A7A", size: 58, others: ["pip", "momo"], set: "inside" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [2, 3, 4, 5, 6, 7, 12, 13], bgc: "#6A3A7A", size: 50, others: ["pip", "basil"], set: "wire" },
  { sid: "m3s", id: "m103", who: "pip", disc: P.pip, keyAt: [0, 1, 2, 3, 4, 5, 10, 11], bgc: "#2A5A4A", size: 52, others: ["momo", "basil"], set: "foil" }];
const MSFOOT = "Primary 5 Science · Systems · Electrical Systems: conductors and insulators";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "inside" ? shotBridge(t, { bare: 1 }) : m.set === "wire" ? shotWire(t, { bare: 1 }) : shotFoil(t, { bare: 1 });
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
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] , jump: kwHops(0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] , jump: kwHops(2) }) + logo(t) },
  { t0: gapCut("uk_circuit_tester", "hk_electrical_conductor"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (2, 3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] , jump: kwHops(1) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] , jump: kwHops(2) }) + logo(t) },
  { t0: gapCut("uk_metal", "hk_plastic"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (TheOneApp spelling list 23: circuit
   tester, electrical conductor, electrical insulator, metal, plastic, rubber), spelt the same. Each pops in the order first said: RUBBER
   (l104, on the cards), CIRCUIT TESTER (z101), PLASTIC (z106), METAL (z107, Pip), ELECTRICAL CONDUCTOR (z108), ELECTRICAL INSULATOR (r105);
   the read-along (script.py KEYWORDS) keeps the script's order (lib.js ranks the read-along pills by read time); KWLINE lists the read lines
   in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["RUBBER", "kwrub", { at: [960, 900], size: 96 }], ["CIRCUIT TESTER", "kwct", { at: [760, 330], size: 70 }], ["PLASTIC", "kwpl", { at: [1400, 520], size: 96 }],
 ["METAL", "kwmet", { at: [1390, 1010], size: 90 }], ["ELECTRICAL CONDUCTOR", "kwcon", { at: [960, 900], size: 66 }], ["ELECTRICAL INSULATOR", "kwins", { at: [960, 250], size: 66 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_rubber", "hk_circuit_tester", "hk_plastic", "hk_metal", "hk_electrical_conductor", "hk_electrical_insulator");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
