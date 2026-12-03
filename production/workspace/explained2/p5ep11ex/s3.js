// s3.js: P5 EP11 Explained: SIDE BY SIDE (AB 2.4, a fair test on wet paper towels: two identical towels on frames with clips, each on an
// electronic balance; the three variable chips word for word; NEAR A LAMP 6.5 G vs FURTHER AWAY 3.5 G (10 MIN, ASK AN ADULT); MARK SENTENCE
// CARD 2 (Pip); FLAT 6.0 G vs FOLDED 3.0 G; Momo: a larger exposed surface area! (EXPOSED SURFACE AREA pops); A FAN (WHIRR!) 7.5 G vs NO FAN
// 3.5 G; Basil: warmer, wider, windier! (RATE OF EVAPORATION pops); MARK SENTENCE CARD 3 (Basil)), SPOT THE MISTAKE (Momo's MY NOTES easel in
// the corridor, THREE statements, the mistake on line 2: "Water can only evaporate when it boils."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the
// arms-crossed ring (5 s, music at 10 %); "only" and "when it boils." struck through in red, "Water can evaporate at any temperature." written
// under it in green (Heart says why); Momo shy through the whole fix (her mouth still moves on her own line: no keepPose on a speaker), Pip and
// Basil arms crossed; the cream MARK SENTENCE strip (Basil reads it: 2.11); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card
// 3 THE WIDE PLATE; a time-lapse: the plate dry first, the glass still holds water, LARGER EXPOSED SURFACE AREA; YOU +1, Momo +1; Pip: not the
// same time; Basil: noted; MARK SENTENCE CARD 4 (Basil)), THE PAYOFF (back in the corridor: Basil's towel spread flat on the pole in the
// breeze, FLAP!, then dry; Basil: "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
// MARK SENTENCE CARD 1 (Pip) sits in the ride (s2.js SH_RIDE / SH_RIDE2).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// one test station (origin the balance's foot): the electronic balance with the towel frame standing on its pan; the reading (o.read) appears
// at o.rt and is red-traced; o.lamp / o.fan beside it (o.side -1: at its left, 1: at its right; o.far: further away)
function station(t, o = {}) { const rd = o.rt === undefined || t < o.rt ? "--" : o.read, tr = o.rt === undefined ? 0 : clamp((t - o.rt) / .6);
  return ebalE10(t, { read: rd, on: TF(0, 0, 1, towelRig511(t, { wet: o.wet === undefined ? 1 : o.wet, fold: o.fold, sway: o.sway || 0, ph: o.ph || 0 })), trace: { digits: tr } }); }
const divider = (x = 960, y0 = 200, y1 = 1080) => `<path d="M${x} ${y0} V${y1}" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 16" opacity=".7"/>`;
const lostChip = (t, t0, x, y, g) => chip(t, t0 + .3, x, y, `LOST ${g} G`, 46, "#fff", "#C2410C");
// 30: side by side: two identical wet paper towels on frames with clips, each on an electronic balance (a pale blue lab ground); A FAIR TEST;
// TWO WET PAPER TOWELS; SAME SIZE AND TYPE (both towels red-traced)
function shotFair(t) { const k = .82, by = 1010, a = MK("ssize") - .3, top = by + (-176 - 400) * k;
  const tr = (cx) => t > a ? redTrace(`M${n2(cx - 110 * k)} ${n2(top - 10)} H${n2(cx + 110 * k)} V${n2(top + 290 * k)} H${n2(cx - 110 * k)}Z`, clamp((t - a) / .7), 8, 1) : "";
  return softGround("#DCEBF8", "#FFFFFF", 201) + benchTop(980) + TF(1000, by, k, station(t, {})) + TF(1500, by, k, station(t, { ph: 1 })) + tr(1000) + tr(1500)
    + chip(t, MK("sfair") - .1, 440, 300, "A FAIR TEST", 56, P.sun) + chip(t, MK("stwo") - .1, 440, 440, "TWO WET PAPER TOWELS", 42, "#fff", "#2F6FA8") + chip(t, MK("ssize") - .1, 440, 560, "SAME SIZE AND TYPE", 42, "#fff", "#1F7A3A"); }
// 31: the three variable chips, word for word, on a dark navy board (one towel station small at the right)
function shotVars(t) { const a = LA("s102") - .1, row = (i, t0, head, rest, col) => t < t0 ? "" : LAB(TF(120, 330 + i * 190, 1, OP(clamp((t - t0) / .25),
  `<g filter="url(#dropS)"><rect x="0" y="-62" width="1150" height="${rest ? 150 : 104}" rx="26" fill="#FFFDF6"/></g><rect x="0" y="-62" width="22" height="${rest ? 150 : 104}" rx="10" fill="${col}"/>`
  + `<text x="50" y="8" font-family="Fredoka" font-weight="700" font-size="44" fill="${col}" letter-spacing="2">${esc(head)}</text>` + (rest ? `<text x="50" y="66" font-family="Atkinson Hyperlegible" font-weight="700" font-size="36" fill="${P.ink}">${esc(rest)}</text>` : ""))));
  return softGround("#1E2A4A", "#2E3E66", 211) + chip(t, SCN.side.t0, 640, 170, "ONE VARIABLE AT A TIME", 46, P.sun)
    + row(0, MK("svar") - .1, "CHANGED VARIABLE", "", "#C2410C")
    + row(1, MK("svar") + .5, "MEASURED VARIABLE:", "MASS OF WATER THAT HAS EVAPORATED", "#2F6FA8")
    + row(2, MK("sconst") - .1, "CONSTANT VARIABLES (KEPT THE SAME):", "SIZE AND TYPE OF PAPER TOWEL, AMOUNT OF WATER", "#1F7A3A")
    + TF(1580, 1000, .62, station(t, {})); }
// 32: NEAR A LAMP | FURTHER AWAY (a warm cream lab, split down the middle): the same lamp close to one towel, far from the other; 10 MIN;
// the readings red-traced: LOST 6.5 G vs LOST 3.5 G; ASK AN ADULT
function shotLamp(t) { const k = .8, by = 1010;
  return softGround("#FFF0D6", "#FFFFFF", 221) + benchTop(980) + divider(960, 180)
    + TF(330, by - 40, .9, lamp511(t, { dir: 1 })) + TF(640, by, k, station(t, { read: "6.5", rt: MK("s65") - .2, ph: .4 }))
    + TF(1010, by - 40, .9, lamp511(t, { dir: 1 })) + TF(1640, by, k, station(t, { read: "3.5", rt: MK("s35") - .2, ph: 1.4 }))
    + chip(t, MK("slamp") - .1, 520, 160, "NEAR A LAMP", 46, "#fff", "#C2410C") + chip(t, MK("slamp") + .6, 1250, 160, "FURTHER AWAY", 46, "#fff", "#2F6FA8")
    + lostChip(t, MK("s65") - .2, 640, 300, "6.5") + lostChip(t, MK("s35") - .2, 1300, 300, "3.5") + chip(t, SCN.side.t0, 960, 1040, "10 MIN", 40, P.sun) + TF(120, 160, .62, adultBadge59()); }
// 35: SPREAD FLAT | FOLDED (a mint lab, split): the readings red-traced: LOST 6.0 G vs LOST 3.0 G
function shotFlat(t) { const k = .85, by = 1010;
  return softGround("#DDF3EA", "#FFFFFF", 231) + benchTop(980, "#B9875A") + divider(960, 180)
    + TF(520, by, k, station(t, { read: "6.0", rt: MK("s60") - .2 })) + TF(1420, by, k, station(t, { read: "3.0", rt: MK("s30") - .2, fold: 1, ph: 1 }))
    + chip(t, MK("sflat") - .1, 520, 160, "SPREAD FLAT", 46, "#fff", "#1F7A3A") + chip(t, MK("sfold") - .1, 1220, 160, "FOLDED", 46, "#fff", "#5A4A9A")
    + lostChip(t, MK("s60") - .2, 520, 290, "6.0") + lostChip(t, MK("s30") - .2, 1220, 290, "3.0") + chip(t, SCN.side.t0, 960, 1040, "10 MIN", 40, P.sun); }
// 36 CU: Momo, paws spread (her talking painting on her line, cheer after), a towel spread flat beside her (a coral ground of her own)
function shotMomoArea(t) { return softGround("#C2504A", "#E07A6A", 241) + TF(1460, 1000, .95, towelRig511(t, { wet: .5 }))
  + stageCast("momo", 600, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1100, 180, t, { maxW: 600 }); }
// 37: A FAN | NO FAN (a pale lilac lab, split): the fan facing one towel (WHIRR!), the towel swaying; LOST 7.5 G vs LOST 3.5 G
function shotFan(t) { const k = .8, by = 1010;
  return softGround("#ECE6FA", "#FFFFFF", 251) + benchTop(980, "#C8955E") + divider(960, 180)
    + TF(240, by, .95, fan511(t, { dir: 1 })) + TF(640, by, k, station(t, { read: "7.5", rt: MK("s75") - .2, sway: 14 }))
    + TF(1620, by, k, station(t, { read: "3.5", rt: MK("swo") + .6, ph: 2 }))
    + sfxWord(t, MK("sfan") + .1, 260, 470, "WHIRR!", { size: 56, d: 1.3, rot: -8 })
    + chip(t, MK("sfan") - .1, 560, 160, "A FAN", 46, "#fff", "#2F6FA8") + chip(t, MK("swo") - .1, 1240, 160, "NO FAN", 46, "#fff", "#5A5470")
    + lostChip(t, MK("s75") - .2, 640, 300, "7.5") + lostChip(t, MK("swo") + .6, 1300, 300, "3.5") + chip(t, SCN.side.t0, 960, 1040, "10 MIN", 40, P.sun); }
// 38 CU: Basil counting it off (his talking painting on his line); WARMER · WIDER · WINDIER pop one by one at the left (a deep green ground)
function shotBasilW(t) { return softGround("#1F5A3A", "#2F7A52", 261)
  + chip(t, MK("swarm") - .05, 400, 300, "WARMER", 56, "#fff", "#C2410C") + chip(t, MK("swide") - .05, 400, 430, "WIDER", 56, "#fff", "#1F7A3A") + chip(t, MK("swind") - .05, 400, 560, "WINDIER", 56, "#fff", "#2F6FA8")
  + stageCast("basil", 1290, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("s107") - .15, "sit"], [LB("s107") + .1, "arms_crossed"]] }) + say("s107", 900, 180, t, { maxW: 600 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["fair-test"], scene: "side", label: "INSERT: side by side: two identical wet paper towels on frames with clips, each on an electronic balance; A FAIR TEST (both towels red-traced: SAME SIZE AND TYPE)", render: (t) => shotFair(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["variables"], scene: "side", label: "INSERT: the variable chips word for word: CHANGED VARIABLE · MEASURED VARIABLE: MASS OF WATER THAT HAS EVAPORATED · CONSTANT VARIABLES (KEPT THE SAME): SIZE AND TYPE OF PAPER TOWEL, AMOUNT OF WATER", render: (t) => shotVars(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["lamp-test"], scene: "side", label: "INSERT: NEAR A LAMP vs FURTHER AWAY; 10 MIN; the readings red-traced: LOST 6.5 G vs LOST 3.5 G; ASK AN ADULT", render: (t) => shotLamp(t) + HUD(t) },
];
const SH_SIDE2 = () => [
  { t0: gapCut("m102", "s104"), kind: "INS", subj: ["flat-test"], scene: "side", label: "INSERT: SPREAD FLAT vs FOLDED; the readings red-traced: LOST 6.0 G vs LOST 3.0 G", render: (t) => shotFlat(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: Spread out, a larger exposed surface area! (EXPOSED SURFACE AREA pops)", render: (t) => shotMomoArea(t) + HUD(t) },
  { t0: kwCut("s105", "s106", "kwarea"), kind: "INS", subj: ["fan-test"], scene: "side", label: "INSERT: A FAN (WHIRR!) vs NO FAN; the readings red-traced: LOST 7.5 G vs LOST 3.5 G", render: (t) => shotFan(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: Warmer, wider, windier: a higher rate of evaporation! (RATE OF EVAPORATION pops)", render: (t) => shotBasilW(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelM511(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM511}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#B0561E", { a: "start", ls: 4 })
    + [["1", "When there is wind, water", "evaporates faster."], ["2", "Water can only evaporate", "when it boils."], ["3", "When the surrounding temperature is", "higher, water evaporates faster."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 270, t, { look: 2, poses: [[0, "worried"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the corridor soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("cor02", [wx, 640], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM511, z = 40, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Water can ", w0 = "only", p1 = " evaporate ", w1 = "when it boils.", X = (s) => -490 + tw(s, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-540" y="-260" width="1080" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-490, -150, p0) + row(X(p0), -150, w0, "#8E86A8") + row(X(p0 + w0), -150, p1) + row(X(p0 + w0 + p1), -150, w1, "#8E86A8")
    + `<path d="M${n2(X(p0) - 6)} -164 H${n2(X(p0 + w0) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/><path d="M${n2(X(p0 + w0 + p1) - 6)} -164 H${n2(X(p0 + w0 + p1 + w1) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-490, -40, "Water can evaporate", "#1F8A4C", 48) + row(-490, 30, "at any temperature.", "#1F8A4C", 48) + T(440, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES in the corridor; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelM511(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the boiling beaker), then line 3 lit (the thermometer); Momo small at the side",
    render: (t) => spotBG(t, 600) + TF(860, 1390, .92, easelM511(t, { lit: noteLit(t) })) + stageCast("momo", 1730, 1092, 280, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'only' and 'when it boils.' struck through in red; 'Water can evaporate at any temperature.' in green under it (Heart says why); Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelM511(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1720, 1080, 280, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#4A2A5A", "#6A4A7A", 271) + LAB(TF(1420, 760, .78, fixedCard())) + stageCast("momo", 560, 1430, 1120, t, { look: 2, poses: [[0, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .42, easelM511(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["exposed", "surface", "area", "any", "temperature"], 960, 9)
      + stageCast("basil", 230, 900, 340, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1500, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1740, 900, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelM511(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 50: a time-lapse (a lilac ground): the clock spins; the plate dries first (DING!), the glass still holds water; SAME WATER, SAME TABLE;
// LARGER EXPOSED SURFACE AREA (the plate's water red-traced as it goes)
function shotLapse(t) { const a = SCN.answer.t0, t0 = gapCut("a101", "a102"), u = clamp((t - t0 - .3) / 3.2), dry = t0 + .3 + 3.2, r = MK("alarger") - .2;
  return softGround("#5A4A9A", "#7A6AB8", 281) + tableTop(900, "#A9703C") + TF(600, 970, 1.5, plate511(t, { w: 1 - u })) + TF(1250, 970, 1.5, glass511(t, { w: 1 - .15 * u }))
    + TF(960, 300, .8, `<circle r="110" fill="#FFFDF6" stroke="${P.ink}" stroke-width="10"/><path d="M0 0 L${n2(60 * Math.sin(u * 30))} ${n2(-60 * Math.cos(u * 30))}" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${n2(80 * Math.sin(u * 2.4))} ${n2(-80 * Math.cos(u * 2.4))}" stroke="#C2410C" stroke-width="6" stroke-linecap="round"/><circle r="10" fill="${P.ink}"/>`)
    + sfxWord(t, dry, 380, 720, "DING!", { size: 60, d: 1.2, rot: -6 }) + chip(t, dry + .1, 600, 1030, "DRY!", 46, "#fff", "#1F7A3A")
    + chip(t, MK("asame") - .1, 960, 140, "SAME WATER, SAME TABLE", 44, P.sun) + chip(t, r, 760, 470, "LARGER EXPOSED SURFACE AREA", 44, "#fff", "#1F7A3A")
    + (t > r ? redTrace(`M330 880 Q600 800 870 880 Q600 960 330 880Z`, clamp((t - r) / .7), 8, 1) : ""); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (the wide plate) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["plate-glass-lapse"], scene: "answer", label: "INSERT: a time-lapse: the plate dries first (DING!), the glass still holds water; SAME WATER, SAME TABLE; LARGER EXPOSED SURFACE AREA", away: 1, render: (t) => shotLapse(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: Um... the same amount of water, but not the same time. (the dry plate and the glass by him)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 291) + tableTop(960, "#A9703C") + TF(1300, 1010, 1.0, plate511(t, { w: 0 })) + TF(1680, 1010, 1.0, glass511(t, { w: .85 }))
      + stageCast("pip", 600, 1430, 1170, t, { look: 2, poses: [[0, "sit"], [LB("a104") + .15, "thinking"]] }) + chip(t, MK("atime") - .1, 1440, 620, "NOT THE SAME TIME", 46, P.sun) + say("a104", 760, 160, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: Tall doesn't mean fast. Noted. (his towel tower beside him; oops after)",
    render: (t) => corCU(500, 760, 2.0, 7) + `<rect width="1920" height="1080" fill="#2A1A40" opacity=".3"/>` + towerAt(t, 1480, 1180, 1.1, { drip: 0 })
      + stageCast("basil", 660, 1400, 1180, t, { look: 2, poses: [[0, "sit"], [LB("a105") + .15, "oops"]] }) + say("a105", 1150, 200, t, { maxW: 640 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the corridor: Basil's towel spread flat on the laundry pole in the breeze (a short WIDE: FLAP!); then the MEDIUM: the towel dry,
   Basil happy by it: "So THAT's how! Spread out in the breeze, and it's dry by lunch!". */
const PAYW = [880, 300, .95];
function shotPayWide(t) { const p0 = MK("ytowel");
  return corW() + rackAt(t, 1520, 900, .5, 0) + TF(PAYW[0], PAYW[1], PAYW[2], towelHung511(t, { wet: 1, flap: p0 - .3 }))
    + stageCast("pip", 300, 1040, 330, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 540, 1046, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 1280, 1060, 370, t, { flip: true, poses: [[0, "pointing"]], look: -3 })
    + sfxWord(t, p0 + .1, 1330, 660, "FLAP!", { size: 60, d: 1.2, rot: 8 }) + LOGO(t); }
function shotPayoff(t) { return corCU(820, 600, 1.7, 5) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".14"/>` + TF(620, 170, 1.25, towelHung511(t, { wet: 0, flap: 0 }))
  + stageCast("basil", 1480, 1240, 760, t, { flip: true, look: -2, poses: [[0, "sit"]], jump: [[LB("y101") + .2, 14]] })
  + chipA(t, MK("ylunch") - .2, 620, 900, "DRY BY LUNCH!", 48, "#fff", "#1F7A3A") + say("y101", 1100, 160, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "towel-spread"], scene: "payoff", label: "WIDE (the payoff): back in the corridor: Basil's towel spread flat on the laundry pole in the breeze (FLAP!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "towel-dry"], scene: "payoff", label: "MEDIUM (the payoff): Basil by his towel, spread out and dry: So THAT's how!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while the reader pops big into the disc
   and says "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT
   the fact in the beat just before): card 1 Pip, card 2 Pip, card 3 Basil, card 4 Basil (see script.py and STATE.md). */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [3, 5, 6, 7, 9], bgc: "#2F5E8A", size: 66, set: "gust" },                                     /* Pip: "the puddle's edge is moving in!" (he asked, then saw the gust) */
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [2, 3, 5, 13], bgc: "#8A4A1E", size: 62, others: ["momo", "basil"], set: "lamp" },         /* Pip: he had "same water, same time" (no factor) */
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [0, 1, 2, 3, 5, 11, 12, 13], bgc: "#2B4A3A", size: 56, set: "fan" },                   /* Basil: "Warmer, wider, windier" (he discovered the three) */
  { sid: "m4s", id: "m104", who: "basil", disc: P.basil, keyAt: [2, 3, 4, 6], bgc: "#3A2A6A", size: 62, others: ["pip", "momo"], set: "plate" }];   /* Basil: "Tall doesn't mean fast. Noted." (he had it wrong) */
const MSFOOT = "Primary 5 Science · Cycles · Water: evaporation";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => m.set === "gust" ? `<g filter="url(#stB6)">${field511(t, { hz: 360, gust: 1 })}${puddle511(t, 960, 900, 1500, 420, { gust: 1 })}</g>`
  : m.set === "lamp" ? `<g filter="url(#stB6)">${softGround("#FFE0B0", "#FFFFFF", 301)}${benchTop(980)}${TF(500, 970, .9, lamp511(t, { dir: 1 }))}${TF(980, 1010, .8, station(t, {}))}</g>`
  : m.set === "fan" ? `<g filter="url(#stB6)">${softGround("#DDEBF8", "#FFFFFF", 311)}${benchTop(980)}${[480, 960, 1440].map((x, i) => TF(x, 1010, .7, station(t, { ph: i }))).join("")}</g>`
  : `<g filter="url(#stB6)">${softGround("#E6DEFA", "#FFFFFF", 321)}${tableTop(900, "#A9703C")}${TF(700, 970, 1.5, plate511(t, { w: 0 }))}${TF(1300, 970, 1.5, glass511(t, { w: .85 }))}</g>`;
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
  { t0: gapCut("uk_surface", "hk_temperature"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_rate_of_evaporation", "hk_exposed_surface_area"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 11 (TheOneApp spell-words.js: evaporation, surface,
   temperature, rate of evaporation, exposed surface area, wind), spelt the same. Each pops where the script's shelf note puts it, in the order
   first said: EVAPORATION (z102), TEMPERATURE and SURFACE (z104) in the ZOOM IN!, WIND (r105) in the ride, EXPOSED SURFACE AREA (s105) and RATE
   OF EVAPORATION (s107) in the side by side (those shots keep the shelf in); the read-along (script.py KEYWORDS) is in the script's order
   (lib.js stands the pills in the order Heart reads them); KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space
   free (o.at), with the chime. */
[["EVAPORATION", "kwevap", { at: [760, 200], size: 76 }], ["TEMPERATURE", "kwtemp", { at: [620, 170], size: 72 }], ["SURFACE", "kwsurf", { at: [560, 330], size: 80 }],
 ["WIND", "kwwind", { at: [560, 300], size: 90 }], ["EXPOSED SURFACE AREA", "kwarea", { at: [1340, 820], size: 60 }], ["RATE OF EVAPORATION", "kwrate", { at: [500, 860], size: 56 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_evaporation", "hk_temperature", "hk_surface", "hk_wind", "hk_exposed_surface_area", "hk_rate_of_evaporation");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 250, gap: 130, max: 1.6 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_RIDE2(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_SIDE2(), ...msCard(2, MK("card3") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, MK("card4") + .06), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
