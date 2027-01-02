// s3.js: P5 EP20 Explained: SIDE BY SIDE (two round panels: a plant's tubes cut across | a blood vessel cut across; the two kinds of tube
// along their length: WATER AND MINERAL SALTS | FOOD (red-traced in turn); one blood vessel: EVERYTHING TOGETHER, ONE KIND OF TUBE; Basil: two
// kinds of tubes, or one kind, noted; both glowing: THE SAME JOB: SUBSTANCES TO EVERY PART), SPOT THE MISTAKE (Momo's MY NOTES easel by the
// park connector, THREE statements, the mistake on LINE 2: "A plant's tubes are blood vessels, like ours."; SPOT THE MISTAKE? CROSS YOUR
// ARMS!; the arms-crossed ring (5 s, music at 10 %); "blood vessels, like ours." struck through in red, "A plant's tubes are water-carrying
// tubes and food-carrying tubes." in green under it; Momo shy through the fix (her mouth still moves on her own line: no keepPose on a
// speaker); Basil reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 3 lights: THE
// ANSWER; the heart: PUMP | the tembusu: NO PUMP; the tembusu cut away: water travelling up to the top leaves, red-traced: NO HEART AT ALL;
// the score (YOU +1, Momo +1); Pip: no pump at all?), THE PAYOFF (the park: Pip's stethoscope on his own chest (THUMP-THUMP!), then on the
// quiet tree), the MARK SENTENCE cards (2), THE CLOSE, the KEY-WORD SHELF and the shot list.
const COL2 = [440, 1080];   /* both columns left of the key-word shelf (top right) */
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 27: two round panels on a cream ground: A PLANT'S TUBES (the twig section) | YOUR BLOOD VESSELS (a blood vessel cut across); SIDE BY SIDE
const PY2 = 560, PR2 = 290;
function shotTwoSections(t) { return softGround("#FFF6E4", "#FFFFFF", 271)
    + roundPanel(COL2[0], PY2, PR2, `<rect x="${COL2[0] - PR2}" y="${PY2 - PR2}" width="${2 * PR2}" height="${2 * PR2}" fill="#E4F1FF"/>` + TF(COL2[0], PY2, 1, stemCut515(t, 230, {})), "#E4F1FF", "ts520a")
    + roundPanel(COL2[1], PY2, PR2, `<rect x="${COL2[1] - PR2}" y="${PY2 - PR2}" width="${2 * PR2}" height="${2 * PR2}" fill="#FFEAF0"/>` + TF(COL2[1], PY2, 1, bvCross520(t, 230, {})), "#FFEAF0", "ts520b")
    + chipA(t, MK("sside") - .1, 760, 150, "SIDE BY SIDE", 46, P.sun)
    + chipA(t, MK("splant") - .1, COL2[0], 940, "A PLANT'S TUBES", 44, "#fff", "#2E7A28") + chipA(t, MK("sves") - .1, COL2[1], 940, "YOUR BLOOD VESSELS", 42, "#fff", RED519); }
// 28: a plant's two kinds of tube along their length (the blue tube: water and mineral salts going up; the orange tube: food going down),
// each red-traced as it is said: SEPARATE TUBES
function shotTwoTubes(t, h = 1) { const a = clamp((t - MK("swater") + .1) / .6), b = clamp((t - MK("sfood") + .1) / .6);
  return `<rect width="1920" height="1080" fill="#EAF6E4"/>` + tubeLong515(t, "water", 560, 360) + tubeLong515(t, "food", 1100, 360)
    + LAB(redTrace("M370 1050 V30 H750 V1050Z", a, 8) + redTrace("M910 1050 V30 H1290 V1050Z", b, 8))
    + chipA(t, MK("swater") - .1, 560, 860, "WATER AND MINERAL SALTS", 36, "#fff", WAT515.dk) + chipA(t, MK("sfood") - .1, 1100, 860, "FOOD", 46, "#fff", FOOD515.dk)
    + chipA(t, SCN.side.t0, 830, 160, "SEPARATE TUBES", 46, P.sun) + (h ? host("momo", 1660, 1080, 400, t, "s102b", "thinking", "cheer", { flip: true }) : ""); }
// 29: one blood vessel cut away on a deep navy ground: all four riders in the red blood together; ONE KIND OF TUBE, EVERYTHING TOGETHER
function shotTogether(t) { const r = clamp((t - MK("sblood") + .1) / .7);
  return softGround("#1E2A5A", "#2E3E7E", 291) + TF(820, 560, 1, vesselCut519(t, 1400, 320, {}))
    + riders519([["DIGESTED FOOD", 1], ["WATER", 1], ["OXYGEN", 1], ["CARBON DIOXIDE", 1]], 820, 560, 32, 14)
    + LAB(redTrace("M300 340 H1340 A220 220 0 0 1 1340 780 H300 A220 220 0 0 1 300 340Z", r, 8))
    + chipA(t, MK("severy") - .1, 820, 920, "EVERYTHING TOGETHER", 46, P.sun) + chipA(t, MK("sblood") + .6, 820, 180, "ONE KIND OF TUBE", 44, "#fff", RED519)
    + host("pip", 1700, 1080, 380, t, "s103b", "thinking", "cheer", { flip: true }); }
// 30 CU: Basil (dry; his talking painting on his line), a cream panel beside him: 2 KINDS (blue, orange) | 1 KIND (red) (a deep plum ground)
function shotBasilKinds(t) { const tube = (x, c) => `<rect x="${x - 26}" y="560" width="52" height="250" rx="26" fill="${c}" stroke="${INK519}" stroke-width="6"/>`;
  return softGround("#5A2A4A", "#7A4A6A", 301) + `<g filter="url(#drop)"><rect x="1060" y="500" width="760" height="420" rx="30" fill="#FFF8EA"/></g>`
    + tube(1220, WAT515.fl) + tube(1300, FOOD515.fl) + tube(1640, RED519) + `<path d="M1440 540 V880" stroke="#E2CFA8" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`
    + OP(ramp(t, MK("stwo") - .1, .2), T(1260, 870, "2 KINDS", 40, INK519)) + OP(ramp(t, MK("sone") - .1, .2), T(1640, 870, "1 KIND", 40, INK519))
    + T(1260, 545, "PLANT", 30, "#2E7A28", { ls: 2 }) + T(1640, 545, "HUMAN", 30, "#7A1630", { ls: 2 })
    + stageCast("basil", 660, 1430, 1170, t, { look: 2, poses: act("s104", "thinking", "arms_crossed") }) + say("s104", 1440, 250, t, { maxW: 560 }); }
// 31: both glowing on a deep green ground (the tembusu cut away | the body outline): THE SAME JOB: SUBSTANCES TO EVERY PART
// o.v: 0 look at both again (WHERE DO THEY END UP?); 1 Pip (host): every part (EVERY PART); 2 Basil (host): the same job
function shotSameJob(t, o = {}) { const v = o.v === undefined ? 2 : o.v, g = .45 + .35 * Math.sin(t * 3);
  return softGround("#0F3A2A", "#1E5A40", 311) + glow519(560, 560, 380, g) + glow519(1180, 560, 380, g)
    + TF(560, 990, 1, tembusu520(t, { H: 640, see: 1, water: 1, food: 1 })) + TF(1180, 1000, .82, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 }))
    + (v === 0 ? TF(860, 140, spring(t, MK("send") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "WHERE DO THEY END UP?", 46, P.sun, P.ink, { w: 700 })) : "")
    + (v === 1 ? chipA(t, MK("spart") - .1, 860, 140, "EVERY PART", 50, "#fff", "#2F5F88") + host("pip", 1700, 1080, 380, t, "s105d", "thinking", "cheer", { flip: true }) : "")
    + (v === 2 ? chipA(t, MK("sboth") - .1, 860, 140, "SUBSTANCES TO EVERY PART", 42, "#fff", "#2F5F88") + chipA(t, MK("sjob") - .1, 860, 1010, "THE SAME JOB!", 56, P.sun) + host("basil", 1700, 1080, 400, t, "s105e", "thinking", "arms_crossed", { flip: true }) : "")
    + [0, 1, 2, 3, 4, 5].map((i) => { const u = ((t * .35) + i / 6) % 1; return OP(.8 * Math.sin(u * Math.PI), wdrop515(560 + 160 * Math.cos(i * 2.1), 900 - 520 * u, 12) + fdot515(1180 + 140 * Math.sin(i * 1.7), 380 + 520 * u, 10)); }).join("") + NOTSCALE520(); }
// two sections side by side in one round panel (the twig section, a blood vessel cut across)
const twoPic = (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + TF(px - r * .45, py, 1, stemCut515(t, r * .4, {})) + TF(px + r * .45, py, 1, bvCross520(t, r * .4, {}));
const SD = (t0, kind, subj, label, render) => ({ t0, kind, subj, scene: "side", label, render: (t) => render(t) + HUD(t) });
const SH_SIDE = () => [
  SD(SCN.side.t0, "INS", ["two-sections"], "INSERT: side by side: two round panels: A PLANT'S TUBES (the twig section) | YOUR BLOOD VESSELS (a blood vessel cut across)", (t) => shotTwoSections(t)),
  SD(gapCut("s101", "s102"), "INS", ["two-tubes", "momo"], "INSERT: a plant's two kinds of tube along their length, red-traced in turn: WATER AND MINERAL SALTS (blue, up) | FOOD (orange): SEPARATE TUBES; Momo (host): Water and mineral salts in one kind. Food in the other.", (t) => shotTwoTubes(t)),
  SD(gapCut("s102b", "s103"), "INS", ["together", "pip"], "INSERT: one blood vessel cut away: DIGESTED FOOD, WATER, OXYGEN and CARBON DIOXIDE together in the blood (red-traced): EVERYTHING TOGETHER; Pip (host): Um... everything together, in the blood.", (t) => shotTogether(t)),
  SD(gapCut("s103b", "s104"), "CU", ["basil", "kinds"], "CLOSE-UP: Basil: Two kinds of tubes, or one kind. Noted. (a panel beside him: PLANT 2 KINDS | HUMAN 1 KIND)", (t) => shotBasilKinds(t)),
  SD(gapCut("s104", "s105"), "CU", ["momo", "two-sections"], "CLOSE-UP: Momo (the two sections in a round panel): Heart: Different tubes. So, different jobs?; Momo: Ooh! Yes! Different tubes, different jobs!",
    (t) => cuWith(t, "momo", "s105b", { g0: "#6A3A2A", g1: "#8A5A40", seed: 281, pic: twoPic, pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("sdiff") - .1, px, py - r - 50, "DIFFERENT TUBES", 42) + chipS(t, MK("sjobs") - .1, px, py + r + 50, "DIFFERENT JOBS?", 44, "#fff", "#8E86A8") })),
  SD(gapCut("s105b", "s105c"), "INS", ["same-job"], "INSERT: the tembusu cut away and the body outline, both glowing, food and water travelling: WHERE DO THEY END UP?", (t) => shotSameJob(t, { v: 0 })),
  SD(gapCut("s105c", "s105d"), "CU", ["pip", "same-job"], "CLOSE-UP: Pip (the tembusu and the body side by side in a round panel, food and water reaching every part): Um... in every part. Of the plant, and of the body.: EVERY PART",
    (t) => cuWith(t, "pip", "s105d", { side: "R", g0: "#1E4A3A", g1: "#2E6A50", seed: 287, pic: bothPic("#EAF7EC"), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("spart") - .1, px, py + r + 50, "EVERY PART", 48, "#fff", "#2F5F88") })),
  SD(gapCut("s105d", "s105e"), "INS", ["same-job", "basil"], "INSERT: the two glowing; Basil (host): Hmm. Both carry substances to every part. The same job!: SUBSTANCES TO EVERY PART, THE SAME JOB!", (t) => shotSameJob(t, { v: 2 })),
  SD(gapCut("m101", "s106"), "CU", ["momo", "tree-tubes"], "CLOSE-UP: Momo (the tembusu cut away in a round panel, both tubes flowing): Ooh. Different tubes, but the same job!",
    (t) => cuWith(t, "momo", "s106", { side: "R", g0: "#0F3A2A", g1: "#1E5A40", seed: 283, pic: treePic({ see: 1, water: 1, food: 1 }), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("ssame") - .1, px, py + r + 50, "THE SAME JOB!", 48) })),
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the park soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("park520", [wx, 640], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM520(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + TF(960, 330, 1 + .03 * Math.sin(t * 4.5), `<g transform="translate(-960 -330)">${slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2))}</g>`)   /* fix 12 Dec: the prompt pulses */ + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Plants and humans both transport", "food and water."], ["2", "A plant's tubes are blood vessels,", "like ours."], ["3", "Blood carries digested food, water,", "oxygen and carbon dioxide."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM520}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 290, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Momo's close-up)
const fixedCard = () => { const f = FAM520, z = 40, row = (x, y, s, c = INK520, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "A plant's tubes are ", w0 = "blood vessels, like ours.", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -140, p0) + row(xa, -140, w0, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, -10, "A plant's tubes are water-carrying", "#1F8A4C", 46) + row(-520, 60, "tubes and food-carrying tubes.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES by the park connector; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1270, 1220, .62, easelM520(t, { lit: noteLit(t) })) + stageCast("momo", 520, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a plant's tubes are blood vessels, like ours), then line 3 lit (blood carries digested food, water, oxygen and carbon dioxide); Momo small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(840, 1250, .85, easelM520(t, { lit: noteLit(t), ptr: 1 })) + stageCast("momo", 1715, 1080, 430, t, { flip: true, look: -4 - 3 * Math.sin(t * 1.4), poses: [[0, "sit"]], jump: [[LA("n102") - .12, 12], [LA("n102b") - .12, 12]] }) + say("n102", 880, 200, t, { maxW: 640, size: 40 }) + say("n102b", 880, 200, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'blood vessels, like ours.' struck through in red; 'A plant's tubes are water-carrying tubes and food-carrying tubes.' in green under it; Pip (host) says the fix; Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1010, 1170, .7, easelM520(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1740, 1080, 330, t, { flip: true, look: -3 - 2 * Math.sin(t * 1.2), poses: [[0, "oops"]], keepPose: true, jump: [[MK("strike") + .1, 10]] })
      + host("pip", 200, 1080, 380, t, "n104", "thinking", "pointing") + `<rect data-obst="pic" x="500" y="420" width="1030" height="540" fill="none"/>` + say("n104", 420, 250, t, { maxW: 820, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 371) + LAB(TF(1450, 760, .74, fixedCard())) + stageCast("momo", 580, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 200, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "momo", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (sure), Pip thinking, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelM520(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["transport", "substances", "food-carrying", "water-carrying"], 960, 9)
      + stageCast("basil", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("pip", 1420, 900, 300, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + stageCast("momo", 1740, 902, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelM520(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
  { t0: gapCut("n107", "n108"), kind: "CU", subj: ["momo", "vessel"], scene: "spot", label: "CLOSE-UP: Momo (a blood vessel cut away in a round panel): Heart: So, Momo, whose tubes are blood vessels?; Momo: Ours! In humans, the blood vessels carry the substances.",
    render: (t) => cuWith(t, "momo", "n108b", { g0: "#2A5A4A", g1: "#3E7A64", seed: 381, pic: vesPic(["DIGESTED FOOD", "WATER", "OXYGEN", "CARBON DIOXIDE"]), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("nwhose") - .1, px, py - r - 50, "WHOSE TUBES?", 44) + chipS(t, MK("nours") - .1, px, py + r + 50, "OURS: BLOOD VESSELS", 42, "#fff", RED519) }) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 2: the heart (PUMP) in a round panel | the tembusu (NO PUMP) in a round panel, on a lilac ground
// o.v: 0 which one has a pump? (no chips yet: PUMP? on each); 1 Momo (host): the heart pumps (THE HEART: PUMP); 2 Pip (host): the plant has none
function shotPumpNoPump(t, o = {}) { const v = o.v === undefined ? 2 : o.v; return softGround("#EFE8FA", "#FFFFFF", 421)
    + roundPanel(COL2[0], 540, 300, `<rect x="${COL2[0] - 300}" y="240" width="600" height="600" fill="#FFF0F3"/>` + TF(COL2[0], 560, 1.3, heart519(t, 1)), "#FFF0F3", "pn520a")
    + roundPanel(COL2[1], 540, 300, `<rect x="${COL2[1] - 300}" y="240" width="600" height="600" fill="#EAF6EA"/>` + TF(COL2[1] + 20, 820, 1, tembusu520(t, { H: 470 })), "#EAF6EA", "pn520b")
    + (v ? chipA(t, MK("aheart") - .1, COL2[0], 910, "THE HEART: PUMP", 44, P.sun) : "") + (v === 2 ? chipA(t, MK("anopump") - .1, COL2[1], 910, "THE PLANT: NO PUMP", 42, "#D9D9E3", "#5A5470") : "")
    + chipA(t, MK("aplant") - .1, COL2[1], 170, "A PLANT", 40, "#fff", "#2E7A28") + chipA(t, SCN.answer.t0, COL2[0], 170, "YOU", 40, "#fff", "#7A1630")
    + (v === 0 ? pq(t, MK("apump") - .1, COL2[0], 910, 0) + pq(t, MK("atemb") - .1, COL2[1], 910, 1.6) : "")
    + (v === 1 ? host("momo", 1700, 1080, 400, t, "a101b", "thinking", "cheer", { flip: true }) : v === 2 ? host("pip", 1700, 1080, 380, t, "a102c", "thinking", "cheer", { flip: true }) : ""); }
// 3: the tembusu tall and cut away on a sky ground: water travelling UP its water-carrying tubes to the top leaves (red-traced): NO HEART AT ALL
const TA = { x: 760, y: 1030, H: 880 };
function shotUpTree(t) { const H = TA.H, tip = [TA.x - H * .1, TA.y - H * .8 - H * .3 * .75], u = clamp((t - MK("aup") + .1) / 2.0);
  return `<rect width="1920" height="1080" fill="#D6ECFF"/>` + `<rect y="${TA.y}" width="1920" height="${1080 - TA.y}" fill="#8FC76A"/>` + TF(TA.x, TA.y, 1, tembusu520(t, { H, see: 1, water: 1, food: .4, foodA: .5 }))
    + LAB(redTrace(`M${TA.x + 60} ${TA.y - 20} V${TA.y - H * .58} L${tip[0] + 60} ${tip[1] + 10}`, u, 8))
    + chipA(t, MK("awct") - .1, 1300, 640, "WATER-CARRYING TUBES", 40, "#fff", WAT515.dk) + chipA(t, MK("atop") - .1, 1300, 230, "UP TO THE TOP LEAVES", 40, P.sun)
    + chipA(t, MK("anoheart") - .1, 1300, 860, "NO HEART AT ALL", 46, "#fff", "#5A5470") + TF(1300, 420, spring(t, MK("awct") + .4, .4) * (t < MK("aup") ? 1 : 0), tpill(0, 0, "WHAT DOES THE WATER DO?", 36, P.sun, P.ink, { w: 700 }))
    + host("basil", 1730, 1080, 380, t, "a102b", "thinking", "pointing", { flip: true }); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["pump-nopump"], scene: "answer", label: "INSERT: the heart | the tembusu, two round panels, a PUMP? chip under each; Heart: So, which one has a pump?", away: 1, render: (t) => shotPumpNoPump(t, { v: 0 }) + HUD(t) },
  { t0: gapCut("a101", "a101b"), kind: "INS", subj: ["pump-nopump", "momo"], scene: "answer", label: "INSERT: the heart (THE HEART: PUMP) | the tembusu; Momo (host): The heart pumps our blood. We felt every push!", away: 1, render: (t) => shotPumpNoPump(t, { v: 1 }) + HUD(t) },
  { t0: gapCut("a101b", "a101c"), kind: "CU", subj: ["pip", "tree"], scene: "answer", label: "CLOSE-UP: Pip (the tall tembusu in a round panel): Um... but the tembusu is so tall. Surely it needs a pump?",
    render: (t) => cuWith(t, "pip", "a101c", { side: "R", g0: "#2A4A7A", g1: "#3E64A0", seed: 431, pic: treePic({}), pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("atall") - .1, px, py + r + 50, "SURELY A PUMP?", 46, "#fff", "#8E86A8") }) + HUD(t) },
  { t0: gapCut("a101c", "a102"), kind: "INS", subj: ["up-tree", "basil"], scene: "answer", label: "INSERT: the tembusu cut away: water travels up its water-carrying tubes to the top leaves (red-traced); Basil (host): It rises up to the top leaves. And no heart anywhere!: NO HEART AT ALL", away: 1, render: (t) => shotUpTree(t) + HUD(t) },
  { t0: gapCut("a102b", "a102c"), kind: "INS", subj: ["pump-nopump", "pip"], scene: "answer", label: "INSERT: THE HEART: PUMP | THE PLANT: NO PUMP; Pip (host): Um... so a plant's transport system has no pump. Only the human has one!", away: 1, render: (t) => shotPumpNoPump(t, { v: 2 }) + HUD(t) },
  { t0: gapCut("a102c", "a102d"), kind: "CU", subj: ["basil", "heart"], scene: "answer", label: "CLOSE-UP: Basil (the beating heart in a round panel): And I picked neither. Hmm. Our heart is a pump. Noted.",
    render: (t) => cuWith(t, "basil", "a102d", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 433, pic: heartPic(1.2), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("aneither") - .1, px, py - r - 50, "NEITHER? OOPS", 40, "#fff", "#8E86A8") + chipS(t, LB("a102d") - .7, px, py + r + 50, "OUR HEART IS A PUMP", 42) }) + HUD(t) },
  { t0: gapCut("a102d", "a103"), kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (only the human) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("basil", 480, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("momo", 1240, 1040, 390, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip", "tree-panel"], scene: "answer", label: "CLOSE-UP: Pip: Um... no pump at all? Trees are amazing. (the tembusu in a round panel beside him)",
    render: (t) => softGround("#2A4A7A", "#3E64A0", 441) + roundPanel(1300, 640, 280, `<rect x="1020" y="360" width="560" height="560" fill="#D6ECFF"/>` + TF(1320, 880, 1, tembusu520(t, { H: 420 })), "#D6ECFF", "pt520")
      + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "thinking"]] }) + say("a105", 1080, 170, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   A short WIDE in the park: Pip by the tembusu with his toy stethoscope on his own chest (THUMP-THUMP!), Momo and Basil watching; then the
   MEDIUM: Pip close by the trunk: "So THAT's how! Thump-thump: my heart is a pump. The tree is quiet. No pump!": the chestpiece on his chest,
   then (on "The tree") pressed to the quiet trunk. The stethoscope is held in his talking painting (the sit paintings), so his mouth moves. */
const CHEST = [560, 470];
function shotPayWide(t) { const a = MK("yta"), c = [1000, 820], z = 1.1, sp = [960, 860];
  return park(c, z, sp) + stageCast("momo", 240, 1060, 380, t, { poses: [[0, "thinking"], [a + .9, "surprised"]], look: 3 }) + stageCast("basil", 570, 1066, 400, t, { poses: [[0, "arms_crossed"]], look: 3 })
    + stageCast("pip", 880, 1070, 420, t, { poses: [[0, "sit"]], look: 3, noreact: true, achieved: true, held: heldSteth520({ cp: CHEST, onChest: true }), jump: [[a + .3, 10], [a + .8, 10]] })
    + sfxWord(t, a + .3, 1000, 380, "THUMP-THUMP!", { size: 56, d: 1.4, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const c = [1200, 860], z = 1.9, sp = [1100, 760], ey = 930, ex = W2S(c, z, sp, TREE520.x - trunkHalf(ey), ey)[0], sy = W2S(c, z, sp, 0, ey)[1], [px, py] = pipAtTrunk(ex, sy, 760);
  const mv = (tt) => eio(clamp((tt - MK("ytree") + .3) / .5)), cp = (tt) => { const k = mv(tt); return [lerp(CHEST[0], 740, k), lerp(CHEST[1], 430, k)]; };
  return park(c, z, sp, { blur: 2 }) + stageCast("pip", px, py, 760, t, { look: 3, noreact: true, achieved: true, poses: [[0, "sit"]], held: heldSteth520({ cp, onChest: (tt) => mv(tt) < .5 }) })
    + chipA(t, MK("ynopump") - .1, 1500, 900, "NO PUMP!", 52, "#D9D9E3", "#5A5470") + say("y101", 620, 190, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "tembusu"], scene: "payoff", label: "WIDE (the payoff): the park: Pip by the tembusu, his toy stethoscope on his own chest (THUMP-THUMP!); Momo and Basil watching", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "tembusu"], scene: "payoff", label: "MEDIUM (the payoff): Pip by the trunk: So THAT's how! Thump-thump: my heart is a pump. The tree is quiet. No pump! (the stethoscope on his chest, then on the quiet trunk)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before): card 1 Basil (s104 "Two kinds of tubes, or one kind. Noted." and the same job: he thought blood just flows by itself, and learnt
   that plants and humans both transport substances); card 2 Momo (her notes' mistake: she learnt which tubes are blood vessels). */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [1, 2, 10, 12, 15, 17], bgc: "#6A3A7A", size: 48, others: ["pip", "momo"], set: "twig" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [1, 7, 8, 11, 12], bgc: "#2A5A4A", size: 56, others: ["pip", "basil"], set: "branch" }];
const MSFOOT = "Primary 5 Science · Systems · Respiratory and Circulatory Systems: transport in plants and humans";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "twig" ? shotTwig(t, { bare: 1 }) : branch520(t, { speed: .3 });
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
const MSC_SCENE = ["side", "spot"];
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
  { t0: gapCut("uk_transport", "hk_substances"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_separate_tubes", "hk_blood_vessels"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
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

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (TheOneApp spelling list 20: pump,
   transport, substances, separate tubes, blood vessels), spelt the same. Each pops in the order first said: PUMP (o001, Pip's cold-open
   line "I'm listening for its pump!", on the first frame), TRANSPORT (l102, on the two systems), SUBSTANCES (z101, on the body and the
   tree), SEPARATE TUBES (z103, on the twig cut across), BLOOD VESSELS (z105, on the wrist); the read-along (script.py KEYWORDS) is in the
   same order; KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, never in
   the shelf corner, with the chime. */
[["PUMP", "kwpump", { at: [1480, 820], size: 110 }], ["TRANSPORT", "kwtransport", { at: [920, 140], size: 84 }], ["SUBSTANCES", "kwsub", { at: [880, 150], size: 80 }],
 ["SEPARATE TUBES", "kwsep", { at: [1240, 930], size: 76 }], ["BLOOD VESSELS", "kwbv", { at: [900, 230], size: 86 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_pump", "hk_transport", "hk_substances", "hk_separate_tubes", "hk_blood_vessels");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 210, gap: 110, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...msCard(0, MK("card1") + .05), ...SH_SPOT(), ...msCard(1, MK("card2") + .05), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
