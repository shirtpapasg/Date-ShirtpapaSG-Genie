// s3.js: P6 EP1 Explained: SIDE BY SIDE (a plant and the hamster in two round panels, joined by plain lines to PLANT and ANIMAL; the plant
// big, its leaves ringed in red, sugar pieces round them: SUGAR, ITS ENERGY; card 2 (Basil); the hamster at its bowl nibbling a pellet
// (CRUNCH!), the bowl red-traced: ANIMAL, THE FOOD IT EATS; card 3 (Basil); Momo: the mould gets its energy from the bread!; the plant, the
// hamster and the mould dish in a row, each joined to one ENERGY chip), SPOT THE MISTAKE (Momo's MY NOTES easel, THREE statements, the mistake
// on LINE 2: "When I am asleep, I need no energy at all."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "no
// energy at all" struck through in red, "Even when I am asleep, I need energy." in green under it; Momo shy through the fix (her mouth still
// moves on her own line: no keepPose on a speaker); Pip reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake),
// THE ANSWER (card 2 lights: THE ANSWER; the two dishes after four days, about 1.1 and about 4.4 square centimetres, each red-traced; a plate of
// nasi lemak at the canteen stall and a plain snack label, its ENERGY row lit (CALORIES pops); card 4 (Momo); two snack labels, the bigger
// ENERGY number red-traced; the score (YOU +1, Momo +1); Pip: the mould needs food too), THE PAYOFF (the science corner: Pip puts the bread back
// in the mould's dish with his tongs, the lid goes back on: CLICK!), the MARK SENTENCE cards (4), THE CLOSE, the KEY-WORD SHELF and the shot list.
// a cut after a Mark Sentence card: the card holds about 2.6 s after the read, still before the next line
const cardOut = (id, nx) => Math.min(LA(nx) - .3, LB(id) + 2.6);
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: a plant and the hamster in two round panels on a cream ground, joined by plain lines to PLANT and ANIMAL
const COL2 = [480, 1160];   /* both columns left of the key-word shelf (top right) */
const plantPanel = (t, x, y, r, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#E8F6FF"/>` + TF(x, y + r * .78, r / 520, potPlant02(t, {})), "#E8F6FF", id);
const hamPanel = (t, x, y, r, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#FFF4E0"/><rect x="${x - r}" y="${y + r * .35}" width="${2 * r}" height="${r}" fill="#F2DFA8"/>`
  + TF(x - r * .25, y + r * .4, r / 180, hamster601(t, "eat")) + TF(x + r * .5, y + r * .42, r / 300, `<path d="M-52 -30 Q-48 0 0 0 Q48 0 52 -30Z" fill="#E8742A" stroke="${P.ink}" stroke-width="5"/><ellipse cx="0" cy="-30" rx="52" ry="12" fill="#FFB27A" stroke="${P.ink}" stroke-width="4"/>`), "#FFF4E0", id);
const dishPanel = (t, x, y, r, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#F4FBFF"/>` + TF(x, y, r / 330, dishTop601(t, { grams: 4, r: 92, threads: 1 })), "#F4FBFF", id);
function shotPA(t) { return softGround("#FFF6E4", "#FFFFFF", 321) + plantPanel(t, COL2[0], 520, 280, "pa601a") + hamPanel(t, COL2[1], 520, 280, "pa601b")
    + chipA(t, MK("sside") - .1, 820, 150, "SIDE BY SIDE", 46, P.sun) + leadA(t, MK("splant") - .1, COL2[0], 800, COL2[0], 900) + chipA(t, MK("splant") - .1, COL2[0], 940, "PLANT", 52, "#fff", "#2E7A28")
    + leadA(t, MK("sham") - .1, COL2[1], 800, COL2[1], 900) + chipA(t, MK("sham") - .1, COL2[1], 940, "ANIMAL", 52, "#fff", "#C2410C"); }
// 33: the plant big on a deep green ground, its leaves ringed in red, sugar pieces round them: SUGAR, ITS ENERGY; PLANT
function shotPlantSugar(t) { const t0 = gapCut("s101", "s102"), r = clamp((t - MK("sleaves") + .1) / .8), sg = clamp((t - LA("s102") - 1.0) / 1.2);
  return softGround("#1E6B4A", "#3FA273", 331) + `<ellipse cx="700" cy="420" rx="330" ry="300" fill="#FFF6C8" opacity=".25"/>` + TF(700, 1060, 1.15, potPlant02(t, {}))
    + LAB(redTrace(`M700 120 C980 120 1040 420 960 640 C900 760 500 760 440 640 C360 420 420 120 700 120Z`, r, 9))
    + [[520, 300], [880, 280], [960, 520], [450, 540], [700, 200]].map(([x, y], i) => sg > i * .15 ? TF(x, y + 6 * Math.sin(t * 3 + i), .8 * spring(t, t0 + 1.4 + i * .2, .3), sugar601(1, 1)) : "").join("")
    + chipA(t, LA("s102") + 1.0, 1350, 560, "SUGAR", 56, P.sun) + chipA(t, MK("sen") - .1, 1350, 700, "= ITS ENERGY", 48, "#fff", "#2E7A28") + chipA(t, t0 + .2, 1350, 900, "PLANT", 52, "#fff", "#2E7A28"); }
// 36: the hamster at its bowl nibbling a pellet (CRUNCH!), the bowl red-traced: ANIMAL, THE FOOD IT EATS
function shotHamEat(t) { const t0 = cardOut("m102", "s103"), r = clamp((t - MK("seats") + .1) / .8);
  return softGround("#FFE9C8", "#FFFFFF", 361) + `<rect x="0" y="820" width="1920" height="260" fill="#F2DFA8"/>` + TF(620, 860, 3.2, hamster601(t, "eat"))
    + TF(1160, 870, 3, `<path d="M-52 -30 Q-48 0 0 0 Q48 0 52 -30Z" fill="#E8742A" stroke="${P.ink}" stroke-width="5"/><ellipse cx="0" cy="-30" rx="52" ry="12" fill="#FFB27A" stroke="${P.ink}" stroke-width="4"/>` + [[-22, -34], [-4, -38], [16, -33], [30, -37], [6, -30]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="7" fill="#9A6232" stroke="${P.ink}" stroke-width="2.5"/>`).join(""))
    + LAB(redTrace("M970 780 Q980 880 1160 880 Q1340 880 1350 780 Q1250 740 1160 740 Q1070 740 970 780Z", r, 9))
    + sfxWord(t, t0 + .5, 1000, 380, "CRUNCH!", { size: 66, d: 1.3, rot: -6 }) + chipA(t, t0 + .2, 420, 200, "ANIMAL", 52, "#fff", "#C2410C") + chipA(t, MK("seats") - .1, 1160, 1000, "THE FOOD IT EATS", 46, P.sun); }
// 39 CU: Momo (from the bread!), pointing; the mould dish in a round panel beside her (a deep teal ground)
function shotMomoBread(t) { return softGround("#0F4A5A", "#1E6A7A", 391) + dishPanel(t, 1300, 680, 260, "mb601")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "pointing"]] }) + say("s104", 1000, 200, t, { maxW: 560 }); }
// 40 WIDE: the plant, the hamster and the mould dish in a row, each joined by a plain line to one ENERGY chip (a warm gold ground)
function shotAllEnergy(t) { const t0 = gapCut("s104", "s105"), a = MK("sways") - .1, xs = [330, 800, 1270];
  return softGround("#FFE9B0", "#FFF6DA", 401) + xs.map((x) => `<path d="M${x} 600 L800 820" stroke="${P.ink}" stroke-width="6" stroke-linecap="round" opacity="${n2(clamp((t - a) / .3))}"/>`).join("")
    + plantPanel(t, xs[0], 410, 190, "ae601a") + hamPanel(t, xs[1], 410, 190, "ae601b") + dishPanel(t, xs[2], 410, 190, "ae601c")
    + (t >= a ? TF(800, 880, spring(t, a, .45), `<circle r="110" fill="url(#e601Sun)" opacity=".5"/>` + tpill(0, 0, "ENERGY", 60, P.sun, P.ink, { w: 700 })) : "")
    + chipA(t, MK("severy") - .1, 1520, 980, "EVERY ONE NEEDS IT", 40, "#fff", "#7A4A10"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["plant-animal"], scene: "side", label: "INSERT: side by side: a plant and the hamster at its bowl in two round panels, joined by plain lines to PLANT and ANIMAL", render: (t) => shotPA(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["plant-sugar"], scene: "side", label: "INSERT: the plant big, its leaves ringed in red, sugar pieces round them: SUGAR = ITS ENERGY; PLANT", render: (t) => shotPlantSugar(t) + HUD(t) },
  { t0: cardOut("m102", "s103"), kind: "INS", subj: ["hamster-eats"], scene: "side", label: "INSERT: the hamster nibbling a pellet (CRUNCH!), the bowl red-traced: ANIMAL, THE FOOD IT EATS", render: (t) => shotHamEat(t) + HUD(t) },
  { t0: cardOut("m103", "s104"), kind: "CU", subj: ["momo", "dish"], scene: "side", label: "CLOSE-UP: Momo: And the mould gets its energy from the bread! (pointing; the mould dish in a round panel)", render: (t) => shotMomoBread(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["all-energy"], scene: "side", label: "INSERT: the plant, the hamster and the mould dish in a row, each joined to one ENERGY chip: EVERY ONE NEEDS IT", render: (t) => shotAllEnergy(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the science corner soft behind the easel shots
const spotBG = (t, wx = 1200) => stageBG("corner601", [wx, 640], 1.5, [960, 560], { blur: 4, world: () => cornerProps(t, {}) }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM601(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Living things need energy for", "their life processes."], ["2", "When I am asleep, I need", "no energy at all."], ["3", "Plants make sugar by", "photosynthesis."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM601}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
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
const fixedCard = () => { const f = FAM601, z = 40, row = (x, y, s, c = INK601, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "When I am asleep, I need ", w0 = "no energy at all", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -140, p0) + row(xa, -140, w0, "#8E86A8") + row(xb, -140, ".")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, -10, "Even when I am asleep,", "#1F8A4C", 46) + row(-520, 60, "I need energy.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES at the science corner; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelM601(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (when I am asleep, I need no energy at all), then line 3 lit (plants make sugar by photosynthesis); Momo small at the side, reading", away: 1,
    render: (t) => spotBG(t, 900) + TF(EZ.x, EZ.y, EZ.k, easelM601(t, { lit: noteLit(t) })) + stageCast("momo", 1760, 1092, 300, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'no energy at all' struck through in red; 'Even when I am asleep, I need energy.' in green under it; Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1500) + TF(EZ.x, EZ.y, EZ.k, easelM601(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("momo", 640, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "basil", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (confident), Basil arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelM601(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["need", "energy", "life", "processes"], 960, 5)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1740, 902, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "basil", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelM601(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 50: the two dishes after four days on a pale teal ground: about 1.1 cm2 (1 g) and about 4.4 cm2 (4 g), each patch red-traced (bench 1.1A)
const AK = .82;
function shotAfter4(t) { const t0 = gapCut("a101", "a102"), r1 = clamp((t - MK("amore") + .1) / .7), r2 = clamp((t - MK("amore") - .5) / .7);
  return softGround("#E4F3EE", "#FFFFFF", 501) + TF(COL2[0], 520, AK, dishTop601(t, { grams: 1, r: 65, threads: 1, trace: r1 })) + TF(COL2[1], 520, AK, dishTop601(t, { grams: 4, r: 130, threads: 1, trace: r2 }))
    + chipA(t, t0 + .2, 820, 150, "AFTER 4 DAYS", 46, P.sun) + chipA(t, MK("amore") - .1, COL2[0], 860, "1 g: about 1.1 cm²", 42, "#fff", MLD601.d) + chipA(t, MK("amore") + .5, COL2[1], 860, "4 g: about 4.4 cm²", 42, "#fff", MLD601.d)
    + chipA(t, MK("atimes") - .1, 820, 990, "ABOUT 4 TIMES THE AREA", 46, P.sun); }
// 51: a plate of nasi lemak at the school canteen stall (the stall soft behind), then a plain snack label, its ENERGY row lit (CALORIES pops)
const canteenSet = (t) => stageBG("stall", [700, 500], 1.3, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".18"/>`;
function shotCanteen(t) { const lb = MK("ameas") - .2;
  return canteenSet(t) + `<rect x="0" y="760" width="1920" height="320" fill="#C9A27A"/><rect x="0" y="760" width="1920" height="14" fill="#8A6A4A"/>` + TF(540, 830, 1.25, nasi601(t))
    + chipA(t, MK("afood") - .1, 540, 1000, "NASI LEMAK", 46, "#fff", "#2E7A28") + (t >= lb ? TF(1300, 600, .82 * spring(t, lb, .45), label601(t, { cal: 250, name: "SNACK", lit: clamp((t - MK("kwcal") + .1) / .3) })) : ""); }
// 54: two plain snack labels side by side, the bigger ENERGY number red-traced: MORE CALORIES, MORE ENERGY
function shotLabels(t) { const r = clamp((t - MK("acal") + .1) / .8), k = .8;
  return softGround("#FFF0F3", "#FFFFFF", 541) + TF(COL2[0], 560, k, label601(t, { cal: 120, name: "SNACK A", lit: 0 })) + TF(COL2[1], 560, k, label601(t, { cal: 250, name: "SNACK B", lit: clamp((t - MK("acal") + .1) / .3), p: "4 g", f: "12 g", c: "30 g" }) + LAB(redTrace(LABROW601(250), r, 9 / k, k)))
    + chipA(t, MK("aen") - .1, 820, 1010, "MORE CALORIES: MORE ENERGY", 44, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (the 4 g dish) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["after-4-days"], scene: "answer", label: "INSERT: the two dishes after four days: about 1.1 cm² (1 g) and about 4.4 cm² (4 g), each patch red-traced: ABOUT 4 TIMES THE AREA", render: (t) => shotAfter4(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["canteen-label"], scene: "answer", label: "INSERT: a plate of nasi lemak at a school canteen stall, then a plain snack label, its ENERGY row lit (CALORIES pops)", render: (t) => shotCanteen(t) + HUD(t) },
  { t0: cardOut("m104", "a104"), kind: "INS", subj: ["two-labels"], scene: "answer", label: "INSERT: two plain snack labels side by side, the bigger ENERGY number red-traced: MORE CALORIES: MORE ENERGY", render: (t) => shotLabels(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 400, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1240, 1040, 390, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["pip", "dish"], scene: "answer", label: "CLOSE-UP: Pip: Um... the mould needs food too. Got it. (oops, then a small smile; the 4 g dish in a round panel)",
    render: (t) => softGround("#2A3A6A", "#3E5490", 561) + dishPanel(t, 1320, 680, 250, "pd601")
      + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [LA("a106") - .15, "sit"], [LB("a106") + .15, "cheer"]] }) + say("a106", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The science corner again (a cut: the same place and props, so it reads as the same thing done right): a short WIDE (the hamster on its
   wheel: WHIRR!; Pip at the dish, the bread in his tongs), then the MEDIUM: Pip close: "So THAT's how! Moving or not, living things need
   energy. Bread for you, mould!"; on "Bread for you" the bread goes back into the dish, and after the line the lid goes back on (CLICK!).
   The tongs are held in his talking painting (the sit paintings), so his mouth moves. */
const BDROP = () => MK("ybread") + .35, LID = () => LB("y101") + .15;
const payProps = (t) => ({ fresh: t >= BDROP(), lid: clamp((t - LID()) / .4) });
function shotPayWide(t) { const a = MK("yta"), c = [1310, 600], z = 1.35, sp = [1000, 600];
  return corner(t, c, z, sp, payProps(t)) + pipT(t, c, z, sp, { bread: (tt) => tt < BDROP(), jump: [[a + .4, 10]] })
    + sfxWord(t, a + .2, 420, 360, "WHIRR!", { size: 56, d: 1.4, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const c = [1610, 640], z = 2.1, sp = [1240, 640];
  return corner(t, c, z, sp, payProps(t)) + pipT(t, c, z, sp, { bread: (tt) => tt < BDROP() })
    + sfxWord(t, LID() + .3, 520, 820, "CLICK!", { size: 64, d: 1.2, rot: -6 }) + say("y101", 600, 210, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "dish", "cage", "corner"], scene: "payoff", label: "WIDE (the payoff): the science corner again: the hamster on its wheel (WHIRR!); Pip at the mould's dish, the bread in his tongs", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "dish"], scene: "payoff", label: "MEDIUM (the payoff): Pip puts the bread back in the mould's dish with his tongs: So THAT's how! Moving or not, living things need energy. Bread for you, mould!; the lid goes back on (CLICK!)", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before; the script's draft had Basil read all four): card 1 Pip (z106 "so it grows, with no moving at all?": he learnt the mould grows and
   reproduces, so it needs energy); card 2 Basil (r106 "A plant makes its own lunch. Noted."); card 3 Basil (z104 "So the hamster needs energy
   to run. Easy."); card 4 Momo (her pick "A bigger lunch, a bigger mould!", just confirmed). Card 2 and card 3 sit apart (the hamster insert
   between them), as the script places them. */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [2, 3, 11, 12, 13, 14], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "chips" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [3, 8, 9, 10, 11], bgc: "#2A5A3A", size: 52, others: ["pip", "momo"], set: "leaf" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [3, 7, 8, 9, 10], bgc: "#6A3A7A", size: 56, others: ["pip", "momo"], set: "cage" },
  { sid: "m4s", id: "m104", who: "momo", disc: P.momo, keyAt: [7, 8, 9], bgc: "#7A3A2A", size: 56, others: ["pip", "basil"], set: "canteen" }];
const MSFOOT = "Primary 6 Science · Energy · Photosynthesis: energy for life processes";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "chips" ? shotChips(t, { bare: 1 }) : m.set === "leaf" ? leafIn601(t, { light: .6, sugar: 1 }) : m.set === "cage" ? corner(t, [1240, 560], 1.9, [960, 600]) : canteenSet(t);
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
const MSC_SCENE = ["zoom", "side", "side", "answer"];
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
  { t0: gapCut("uk_life_processes", "hk_reproducing"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_photosynthesis", "hk_sugar"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the six key words of the script (the P6 comb no. 1: energy, life
   processes, reproducing, photosynthesis, sugar, calories), spelt the same, each in its comb slot (k.i = the comb order = the read-along order
   of script.py KEYWORDS; KWLINE[i] = the read-along line of slot i). Each pops when first said: LIFE PROCESSES and REPRODUCING (z102, on the
   life-process chips), ENERGY (z103, on the ENERGY chip), SUGAR and PHOTOSYNTHESIS (z108, on the windowsill wall), CALORIES (a103, at the
   canteen). Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["ENERGY", "kwen", { at: [800, 830], size: 110 }], ["LIFE PROCESSES", "kwlp", { at: [560, 900], size: 76 }], ["REPRODUCING", "kwrep", { at: [1150, 900], size: 76 }],
 ["PHOTOSYNTHESIS", "kwphot", { at: [820, 500], size: 72 }], ["SUGAR", "kwsug", { at: [520, 250], size: 86 }], ["CALORIES", "kwcal", { at: [560, 330], size: 96 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_energy", "hk_life_processes", "hk_reproducing", "hk_photosynthesis", "hk_sugar", "hk_calories");   // KWLINE[i] = the read-along line of KW[i] (the comb order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...msCard(2, MK("card3") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
