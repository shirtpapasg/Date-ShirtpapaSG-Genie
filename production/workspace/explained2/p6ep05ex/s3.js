// s3.js: P6 EP5 Explained: SIDE BY SIDE (the PHOTOSYNTHESIS and RESPIRATION panels joined to a leaf: WHO, WHEN, TAKES IN; photosynthesis big:
// ONLY PLANTS, ONLY IN LIGHT red-traced; respiration big: PLANTS, ANIMALS, ALL THE TIME red-traced; card 3 (Momo) straight after it; the TAKES
// IN rows lit and traced: CARBON DIOXIDE, OXYGEN; Basil: opposite gases; Momo: so in the day a plant does both?; the DAY and NIGHT table),
// SPOT THE MISTAKE (Pip's MY NOTES easel, THREE statements (teacher, 1 Dec), the mistake on LINE 2: "Respiration is just breathing in and
// out."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "is just breathing in and out" struck through in
// red, "Respiration releases energy from food." in green under it; Pip shy through the fix (his mouth still moves on his own line: no
// keepPose on a speaker); Basil reads the cream MARK SENTENCE strip (1.17); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER
// (card 2 lights: THE ANSWER; the leaf's starch grains, many then few; the iodine drop stays brown: LITTLE OR NO STARCH; the leaf in the
// sunshine again, new starch glowing; the score (YOU +1, Pip +1); Momo: plants never really rest), THE PAYOFF (the same room next morning:
// Momo with the blanket folded in her arms, the plant on the sunny sill: "So THAT's how! You respire all night long. Here's your sunshine for
// the day!"), the MARK SENTENCE cards (3), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* fix pass (12 Dec, teacher: "no buddy ever frozen"): a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance (the lean
   eases one way and back) and a small nod-hop every 2-3 s at a time of its own. Spread into a stageCast's options: { ...idleBud605(t, 3, -2) } */
const idleBud605 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// a row trace inside the panels (panels605's units): a rounded box round one row
const rowBox = (x, y, w = 460, h = 140) => `M${x - w / 2 + 20} ${y - h / 2} H${x + w / 2 - 20} Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y - h / 2 + 20} V${y + h / 2 - 20} Q${x + w / 2} ${y + h / 2} ${x + w / 2 - 20} ${y + h / 2} H${x - w / 2 + 20} Q${x - w / 2} ${y + h / 2} ${x - w / 2} ${y + h / 2 - 20} V${y - h / 2 + 20} Q${x - w / 2} ${y - h / 2} ${x - w / 2 + 20} ${y - h / 2}Z`;
const tr = (t, mk, d = .5) => clamp((t - MK(mk) + .05) / d);
// 31: both panels on a cream ground, joined to a leaf in the middle: SIDE BY SIDE (the TAKES IN rows still dim)
function shotPanels(t) { const a = clamp((t - MK("sphoto") + .2) / .4), b = clamp((t - MK("sresp") + .2) / .4);
  return softGround("#FFF6E4", "#FFFFFF", 311) + panels605(t, { a: .3 + .7 * a, b: .3 + .7 * b, gas: 0 }) + chipA(t, MK("sside") - .1, 960, 1010, "SIDE BY SIDE", 46, P.sun); }
// 32: the PHOTOSYNTHESIS panel big on a deep green ground: ONLY PLANTS, ONLY IN LIGHT, each red-traced as it is said
function shotPh(t) { return softGround("#1E5A2A", "#2E7A3A", 321) + `<g transform="translate(401 -168) scale(1.3)">${panels605(t, { a: 1, gas: 0, only: "ph" })}${LAB(redTrace(rowBox(430, 425), tr(t, "splants"), 7) + redTrace(rowBox(430, 615), tr(t, "slight"), 7))}</g>`; }
// 33: the RESPIRATION panel big on a deep orange ground: PLANTS, ANIMALS, ALL THE TIME, each red-traced
function shotRe(t) { return softGround("#8A3A1A", "#B8582A", 331) + `<g transform="translate(-977 -168) scale(1.3)">${panels605(t, { b: 1, gas: 0, only: "re" })}${LAB(redTrace(rowBox(1490, 425), tr(t, "sanimals"), 7) + redTrace(rowBox(1490, 615), tr(t, "stime"), 7))}</g>`
    + chipA(t, MK("snight") - .1, 960, 1010, "DAY AND NIGHT", 46, P.sun); }
// 34: both panels again, the TAKES IN rows lit and red-traced: CARBON DIOXIDE (photosynthesis), OXYGEN (respiration)
function shotGasRows(t) { const g = clamp((t - MK("sco2") + .2) / .4);
  return softGround("#EAF2FA", "#FFFFFF", 341) + panels605(t, { gas: g }) + LAB(redTrace(rowBox(430, 795), tr(t, "sco2"), 7) + redTrace(rowBox(1490, 795), tr(t, "sox"), 7)); }
// 35 CU: Basil (opposite gases: arms crossed, a nod), the two gas arrows in a round panel (a deep blue ground)
function shotBasilGas(t) { const inner = `<rect x="1090" y="400" width="540" height="540" fill="#FFF6E4"/>` + T(1360, 520, "PHOTOSYNTHESIS", 30, "#2E6A1C") + TF(1360, 590, 1, tag519("CARBON DIOXIDE", 30))
    + T(1360, 690, "↔", 70, INK605) + T(1360, 780, "RESPIRATION", 30, "#A0441A") + TF(1360, 850, 1, tag519("OXYGEN", 32));
  return softGround("#163F78", "#2F72B8", 351) + roundPanel(1360, 670, 270, inner, "#FFF6E4", "bg605")
    + stageCast("basil", 650, 1430, 1170, t, { look: 2, nofx: true, poses: [[0, "thinking"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "arms_crossed"]], jump: [[LB("s105") + .3, 8]] })   /* fix pass: no pose-swap sparkle ring (at this size it landed on RESPIRATION) */ + say("s105", 1060, 170, t, { maxW: 520 }); }
// 36 CU: Momo (curious: so in the day, a plant does both?), the plant in the sunshine in a round panel (a deep teal ground)
function shotMomoBoth(t) { const inner = `<rect x="1080" y="380" width="560" height="560" fill="#CFEAFF"/><circle cx="1500" cy="470" r="120" fill="url(#e605Sun)"/>` + TF(1500, 470, .8, sunIcon605(1))
    + `<path d="M1080 860 Q1360 820 1640 860 V940 H1080Z" fill="#7CC25A"/>` + TF(1330, 880, .62, potPlant605(t, { sun: 1 }));
  return softGround("#0F4A5A", "#1E6A7A", 361) + roundPanel(1360, 660, 280, inner, "#CFEAFF", "mb605")
    + stageCast("momo", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("s106") - .15, "sit"], [LB("s106") + .1, "surprised"]] }) + say("s106", 1060, 170, t, { maxW: 520 }); }
// 37: the DAY and NIGHT table: DAY, both glowing; NIGHT, only RESPIRATION
function shotDayNight(t) { return dayNight605(t, { day: clamp((t - MK("sinlight") + .2) / .4), night: clamp((t - MK("sdark") + .2) / .4) }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["panels"], scene: "side", label: "INSERT: side by side: the PHOTOSYNTHESIS panel and the RESPIRATION panel joined to a leaf: SIDE BY SIDE", away: 1, render: (t) => shotPanels(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["photo-panel"], scene: "side", label: "INSERT: the PHOTOSYNTHESIS panel big: WHO DOES IT, AND WHEN?", away: 1, render: (t) => shotPh(t) + askChip(t, LA("s102") + .6, 960, 1000, "WHO? AND WHEN?") + HUD(t) },
  CU("s102", "s102b", "momo", "everyone-guess", "the PHOTOSYNTHESIS panel", { scene: "side", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 671, pic: fullPic(shotPh, 960, 560, .9), pbg: "#1E5A2A", pre: "thinking", post: "cheer", over: chipOver(LA("s102b") + .8, "EVERYONE, IN THE SUN?", 42, "#fff", GREY) }),
  { t0: gapCut("s102b", "s102c"), kind: "INS", subj: ["photo-panel-rows"], scene: "side", label: "INSERT: the PHOTOSYNTHESIS panel big: ONLY PLANTS, ONLY IN LIGHT, each red-traced", away: 1, render: (t) => shotPh(t) + askChip(t, LA("s102c") + 1.4, 960, 1000, "ANY ANIMALS?") + HUD(t) },
  CU("s102c", "s102d", "pip", "only-plants", "the PHOTOSYNTHESIS panel, its rows traced", { scene: "side", g0: "#1E5A2A", g1: "#2E7A3A", seed: 673, pic: fullPic(shotPh, 960, 560, .9), pbg: "#1E5A2A", pre: "thinking", post: "surprised", over: chipOver(LA("s102d") + 1.2, "ONLY PLANTS, ONLY IN LIGHT", 38, "#fff", "#2E6A1C") }),
  CU("s102d", "s102e", "momo", "warm-no-food", "the Sun", { scene: "side", side: "R", g0: "#6A2E14", g1: "#8A4422", seed: 675, pic: objPic((t) => TF(0, 0, 2.6, sunIcon605(1, t)), "#CFEAFF", 1), pre: "surprised", post: "cheer", over: chipOver(LA("s102e") + 2.6, "WARM, BUT NO FOOD!", 44, P.sun) }),
  { t0: gapCut("s102e", "s103"), kind: "INS", subj: ["resp-panel"], scene: "side", label: "INSERT: the RESPIRATION panel big: WHO DOES IT, AND WHEN?", away: 1, render: (t) => shotRe(t) + askChip(t, LA("s103") + .8, 960, 1000, "WHO? AND WHEN?") + HUD(t) },
  CU("s103", "s103b", "basil", "night-only-guess", "a plant under the Moon", { scene: "side", g0: "#1A2350", g1: "#2A3570", seed: 677, pic: nightPic({ blanket: 1 }), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("s103b") + 1.6, "PLANTS ONLY AT NIGHT?", 42, "#fff", GREY) }),
  { t0: gapCut("s103b", "s103c"), kind: "INS", subj: ["plant-cat-sparks"], scene: "side", label: "INSERT: the plant and the cat again, each with ENERGY sparks: WHO HAD THEM?", away: 1, render: (t) => shotBoth(t, { bare: 1 }) + askChip(t, LA("s103c") + 1.6, 960, 330, "WHO HAD THEM?") + HUD(t) },
  CU("s103c", "s103d", "pip", "plants-and-animals", "the RESPIRATION panel, its rows traced", { scene: "side", side: "R", g0: "#8A3A1A", g1: "#B8582A", seed: 679, pic: fullPic(shotRe, 960, 560, .9), pbg: "#8A3A1A", pre: "thinking", post: "cheer", over: chipOver(LA("s103d") + 1.4, "PLANTS AND ANIMALS", 42, P.sun) }),
  CU("s103d", "s103e", "momo", "all-the-time", "the RESPIRATION panel, ALL THE TIME traced", { scene: "side", g0: "#5A1E36", g1: "#7A2E4E", seed: 681, pic: fullPic(shotRe, 960, 560, .9), pbg: "#8A3A1A", pre: "surprised", post: "cheer", over: chipOver("snight", "ALL THE TIME, DAY AND NIGHT", 36, P.sun) }),
  CU("s103e", "s103f", "basil", "not-only-night", "a plant with sparks under the Moon", { scene: "side", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 683, pic: nightPic({ spark: 1 }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("s103f") + .9, "NOT ONLY AT NIGHT", 44, "#fff", "#C2410C") }),
  ...msCard(2, MK("card3") + .05),
  { t0: gapCut("m103", "s104"), kind: "INS", subj: ["gas-rows"], scene: "side", label: "INSERT: both panels, the TAKES IN rows: WHICH GAS DOES EACH TAKE IN?", away: 1, render: (t) => shotGasRows(t) + askChip(t, LA("s104") + 1.4, 960, 1000, "WHICH GAS GOES IN?") + HUD(t) },
  CU("s104", "s104b", "pip", "oxygen-both-guess", "both panels", { scene: "side", g0: "#2A1E5A", g1: "#3E2E7A", seed: 685, pic: fullPic(shotGasRows, 960, 600, .9), pbg: "#EAF2FA", pre: "thinking", post: "thinking", over: chipOver(LA("s104b") + .8, "OXYGEN FOR BOTH?", 44, "#fff", GREY) }),
  { t0: gapCut("s104b", "s104c"), kind: "INS", subj: ["gas-rows-traced"], scene: "side", label: "INSERT: both panels: the TAKES IN rows lit and red-traced: CARBON DIOXIDE (photosynthesis), OXYGEN (respiration)", away: 1, render: (t) => shotGasRows(t) + askChip(t, LA("s104c") + 1.6, 960, 1000, "FOLLOW EACH ARROW") + HUD(t) },
  CU("s104c", "s104d", "momo", "takes-in-co2", "the PHOTOSYNTHESIS panel's TAKES IN row", { scene: "side", g0: "#1E5A2A", g1: "#2E7A3A", seed: 687, pic: fullPic(shotGasRows, 430, 700, 1.1), pbg: "#EAF2FA", pre: "thinking", post: "cheer", over: chipOver("sco2", "TAKES IN CARBON DIOXIDE", 38, "#fff", "#2E6A1C") }),
  CU("s104d", "s104e", "pip", "takes-in-oxygen", "the RESPIRATION panel's TAKES IN row", { scene: "side", g0: "#8A3A1A", g1: "#B8582A", seed: 689, pic: fullPic(shotGasRows, 1490, 700, 1.1), pbg: "#EAF2FA", pre: "thinking", post: "surprised", over: chipOver("sox", "TAKES IN OXYGEN", 44, "#fff", "#A0441A") }),
  { t0: gapCut("s104e", "s105"), kind: "CU", subj: ["basil", "gases"], scene: "side", label: "CLOSE-UP: Basil: Opposite gases. Noted. (arms crossed, a nod; the two gases in a round panel)", render: (t) => shotBasilGas(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["momo", "sun-plant"], scene: "side", label: "CLOSE-UP: Momo: Ooh! So in the day, a plant does both? (the plant in the sunshine in a round panel)", render: (t) => shotMomoBoth(t) + HUD(t) },
  CU("s106", "s106b", "basil", "take-turns-guess", "the plant in the sunshine", { scene: "side", side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 691, pic: plantPic({ sun: 1 }), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("s106b") + 1.4, "ONE AT A TIME?", 46, "#fff", GREY) }),
  { t0: gapCut("s106b", "s107"), kind: "INS", subj: ["day-night"], scene: "side", label: "INSERT: the DAY row (PHOTOSYNTHESIS and RESPIRATION both glowing) and the NIGHT row: WHAT DOES THE DAY ROW SHOW?", away: 1, render: (t) => shotDayNight(t) + askChip(t, LA("s107") + 1.6, 1060, 460, "WHAT DOES THE DAY ROW SHOW?", 40) + HUD(t) },
  CU("s107", "s107b", "pip", "both-together", "the DAY row, both glowing", { scene: "side", g0: "#14304A", g1: "#22486A", seed: 693, pic: fullPic(shotDayNight, 1060, 280, .75), pbg: "#CFEAFF", pre: "thinking", post: "cheer", over: chipOver(LA("s107b") + 3.0, "BOTH, TOGETHER!", 46, P.sun) }),
  { t0: gapCut("s107b", "s107c"), kind: "INS", subj: ["day-night-dark"], scene: "side", label: "INSERT: the DAY and NIGHT table: the NIGHT row, only RESPIRATION glowing (PHOTOSYNTHESIS crossed out)", away: 1, render: (t) => shotDayNight(t) + askChip(t, LA("s107c") + .6, 1060, 990, "AND IN THE DARK?") + HUD(t) },
  CU("s107c", "s107d", "basil", "only-respires", "the NIGHT row, only RESPIRATION", { scene: "side", side: "R", g0: "#1A2350", g1: "#2A3570", seed: 695, pic: fullPic(shotDayNight, 1060, 800, .75), pbg: "#1A2350", pre: "thinking", post: "arms_crossed", over: chipOver(LA("s107d") + 1.0, "ONLY RESPIRES", 46, "#fff", "#A0441A") }),
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the room (the next day) soft behind the easel shots
const spotBG = (t, wx = 900) => room([wx, 700], 1.5, [960, 560], 1, { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP605(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 800, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Plants respire all the time,", "day and night."], ["2", "Respiration is just breathing", "in and out."], ["3", "Photosynthesis happens", "only in light."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM605}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#2F6FD6", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#2F6FD6"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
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
const fixedCard = () => { const f = FAM605, z = 38, row = (x, y, s, c = INK605, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Respiration ", w0 = "is just breathing in and out.", xa = -530 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-530, -140, p0) + row(xa, -140, w0, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-530, -10, "Respiration releases energy", "#1F8A4C", 48) + row(-530, 64, "from food.", "#1F8A4C", 48) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES in the room; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelP605(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1350, 800, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (respiration is just breathing in and out; the doodle: a pair of lungs), then line 3 lit (photosynthesis happens only in light); Pip small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelP605(t, { lit: noteLit(t) })) /* fix pass: slow push-in on the easel; Pip fully in frame, idling */ + stageCast("pip", 1735, 1058, 290, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 8, -3) }) + say("n102", 880, 170, t, { maxW: 900, size: 44 }) + say("n102b", 880, 170, t, { maxW: 900, size: 44 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  /* v2: Momo spots it (she hosts the easel close: line 2 struck through); Heart asks; Basil hosts the green rewrite */
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT (Momo the host): 'is just breathing in and out' struck through in red; Momo beside the easel: Line two! The leaf has no lungs, but it respires!", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y - 24 * clamp((t - MK("bells") - .9) / 7), EZ.k * (1 + .03 * eio(clamp((t - MK("bells") - .9) / 7))), easelP605(t, { lit: [0, 0, 0], strike: fixState(t).strike })) + stageCast("momo", 1735, 1058, 300, t, { flip: true, look: -3, poses: act("n104", "pointing", "arms_crossed") }) + say("n104", 880, 170, t, { maxW: 900, size: 42 }) + HUD(t) },
  { t0: gapCut("n104", "n104b"), kind: "INS", subj: ["easel-line2"], scene: "spot", label: "INSERT: line 2 close, struck through: WHAT DOES RESPIRATION REALLY DO?", away: 1,
    render: (t) => spotBG(t, 700) + TF(EZ.x + 120, EZ.y + 260, EZ.k * 1.45, easelP605(t, { lit: [0, 0, 0], strike: 1 })) + askChip(t, LA("n104b") + .6, 960, 980, "WHAT DOES IT REALLY DO?") + HUD(t) },
  { t0: gapCut("n104b", "n104c"), kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT (Basil the host): 'Respiration releases energy from food.' written in green under the struck line; Basil beside the easel", away: 1,
    render: (t) => spotBG(t, 500) + TF(EZ.x + 300, EZ.y - 60, EZ.k * .82, easelP605(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 220, 1058, 340, t, { look: 3, poses: act("n104c", "thinking", "arms_crossed") }) + say("n104c", 1020, 170, t, { maxW: 900, size: 42 }) + HUD(t) },
  { t0: gapCut("n104c", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#2A2A6A", "#3E3E8A", 431) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("pip", 620, 1430, 1130, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["basil", "momo", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it (confident), Momo arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelP605(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["energy", "food", "respiration"], 960, 5)
      + stageCast("basil", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("momo", 1420, 900, 300, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 902, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelP605(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 47: the leaf from the dark cupboard on a deep navy ground: its starch grains, many, then few (each shrinking, ENERGY sparks rising)
/* fix pass 12 Dec (audit: the grains jumped from big to tiny): a night clock runs from the first frame, and the grains shrink one after
   another as it turns (each with its spark), the last ones fading */
function shotFewer(t, o = {}) { const t0 = gapCut("a101b", "a102"), u = clamp((t - t0 - .3) / (MK("astarch") + .6 - t0 - .3));
  return softGround("#1A2350", "#2A3570", 471) + TF(860, 580, 1, starchLeaf605(t, { L: 1060, n: 1 - .45 * clamp(u * 1.4 - .4), dim: .3, shrink: .95 * u }))
    + TF(1660, 640, .62, dayClock605(t, { u: .25 + .25 * u, run: u > 0 && u < 1, label: "IN THE DARK" }))
    + (o.bare ? "" : chipA(t, MK("anofood") - .1, 960, 160, "NO LIGHT: NO NEW FOOD", 44, "#fff", "#1A2350") + chipA(t, MK("astarch") - .1, 960, 1000, "THE STORED STARCH IS USED UP", 42, P.sun)); }
// 48: the iodine test: a drop of iodine solution on the leaf; it stays brown: LITTLE OR NO STARCH
/* fix pass 12 Dec (audit: iodine on a green leaf, the dropper still): first the step tiles (BOIL IN WATER, ALCOHOL: GREEN OUT, the leaf going
   pale), then the drops keep falling and the brown stain spreads */
function shotIodine(t, o = {}) { const t0 = gapCut("a102c", "a103"), D = DROPT(), d = clamp((t - D + .1) / 1.6), nd = Math.max(0, (t - D - 1.5) / 1.3),
    g = eio(clamp((t - t0 - .6) / .5)), k = [clamp((t - t0) / .3), clamp((t - t0 - .45) / .3), clamp((t - MK("aiodine") + .3) / .3)], on = t < t0 + .55 ? 1 : t < MK("aiodine") - .3 ? 2 : 3;
  return iodine605(t, { drop: g > .99 && t >= D - .1 ? d : 0, drips: nd, pale: g }) + TF(195, 600, 1, prepSteps605(t, { k, on, g })) + chipA(t, MK("aiodine") - .1, 470, 170, "IODINE SOLUTION", 44, "#fff", "#8A5A00")
    + (o.bare ? "" : chipA(t, MK("abrown") - .1, 1500, 900, "STAYS BROWN", 50, "#B8862A", "#fff") + chipA(t, MK("abrown") + .6, 1500, 1000, "LITTLE OR NO STARCH", 40, "#fff", INK605)); }
// v2: the first iodine drop falls on Heart's "Watch the drop." (after Momo's dark-blue guess), not on "iodine solution"
const DROPT = () => LA("a103c") + .4;
// 49: back in the sunshine (a sky ground, the Sun): the leaf making food again, new starch grains glowing
function shotBackLight(t, o = {}) { const g = clamp((t - MK("astore") + .3) / .8);
  return `<rect width="1920" height="1080" fill="#CFEAFF"/>` + sunTex605(230, 230, 120, t, { halo: .7 })   /* fix pass: a textured, glowing Sun */
    + TF(860, 600, 1, starchLeaf605(t, { L: 1050, n: .22 + .78 * g, glow: g }))
    + chipA(t, MK("aback") - .1, 760, 150, "BACK IN THE LIGHT", 46, P.sun) + (o.bare ? "" : chipA(t, MK("astore") - .1, 960, 1000, "STARCH STORED AGAIN", 46, "#fff", "#2E6A1C")); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (it decreases) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 2 ? 1.6 : 1), shine: (n) => n === 2 ? ((t - MK("a2") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  CU("a101", "a101b", "momo", "two-decreases", "card 2 stamped THE ANSWER", { scene: "answer", side: "R", g0: "#8A3A1A", g1: "#B8582A", seed: 701, pic: objPic((t) => x2fixCard(t, 2, { stamp: ["THE ANSWER", MK("a2") + .2] }), "#FFF4E6", .72), pre: "thinking", post: "cheer", over: chipOver("adec", "IT DECREASES!", 46, P.sun) }),
  { t0: gapCut("a101b", "a102"), kind: "INS", subj: ["starch-fewer"], scene: "answer", label: "INSERT: the leaf from the dark cupboard: its starch grains, many then few: WHY?", render: (t) => shotFewer(t) + askChip(t, LA("a102") + 2.4, 1500, 1000, "BUT WHY?") + HUD(t) },
  CU("a102", "a102b", "pip", "no-new-food", "the leaf in the dark, its grains shrinking", { scene: "answer", g0: "#1A2350", g1: "#2A3570", seed: 703, pic: fullPic((t) => shotFewer(t, { bare: 1 }), 860, 580, 1), pbg: "#1A2350", pre: "thinking", post: "surprised", over: chipOver("anofood", "NO LIGHT: NO NEW FOOD", 40, "#fff", "#1A2350") }),
  CU("a102b", "a102c", "basil", "starch-used-up", "the grains used up", { scene: "answer", side: "R", g0: "#4A2E1E", g1: "#6A4632", seed: 705, pic: fullPic((t) => shotFewer(t, { bare: 1 }), 860, 580, 1), pbg: "#1A2350", pre: "thinking", post: "arms_crossed", over: chipOver("astarch", "THE STORED STARCH IS USED UP", 36, P.sun) }),
  { t0: gapCut("a102c", "a103"), kind: "INS", subj: ["iodine"], scene: "answer", label: "INSERT: the leaf after two days in the dark made ready for the iodine test (BOIL, ALCOHOL, IODINE): ANY GUESSES?", render: (t) => shotIodine(t) + askChip(t, LA("a103") + 3.2, 1500, 1000, "ANY GUESSES?") + HUD(t) },
  CU("a103", "a103b", "momo", "dark-blue-guess", "the sunny-day leaf, dark blue", { scene: "answer", side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 707, pic: objPic((t) => blueLeaf(t, 440, 1), "#EAF2F6", 1), pre: "surprised", post: "cheer", over: chipOver(LA("a103b") + 1.4, "DARK BLUE?", 50, "#fff", GREY) }),
  { t0: gapCut("a103b", "a103c"), kind: "INS", subj: ["iodine-drop"], scene: "answer", label: "INSERT: iodine solution dropped on the leaf after two days in the dark: WHAT COLOUR?", render: (t) => shotIodine(t) + askChip(t, LA("a103c") + 1.2, 1500, 1000, "WHAT COLOUR?") + HUD(t) },
  CU("a103c", "a103d", "pip", "stays-brown", "the iodine stain, brown", { scene: "answer", g0: "#6A3A1E", g1: "#8A5232", seed: 709, pic: fullPic((t) => shotIodine(t, { bare: 1 }), 900, 600, 1.1), pbg: "#EAF2F6", pre: "thinking", post: "surprised", over: chipOver("abrown", "STAYS BROWN", 48, "#B8862A", "#fff") }),
  CU("a103d", "a103e", "basil", "little-or-no-starch", "a dark blue leaf beside the brown one", { scene: "answer", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 711, pic: objPic((t) => TF(-110, -70, 1, blueLeaf(t, 260, 1)) + TF(110, 90, 1, starchLeaf605(t, { L: 260, n: 0, pale: 1, iodine: 1 })), "#EAF2F6", 1), pre: "thinking", post: "arms_crossed", over: chipOver(LA("a103e") + 2.6, "LITTLE OR NO STARCH", 40, "#fff", INK605) }),
  { t0: gapCut("a103e", "a104"), kind: "INS", subj: ["leaf-sun"], scene: "answer", label: "INSERT: the leaf back in the sunshine: BACK IN THE LIGHT; IS THE STARCH GONE FOR GOOD?", render: (t) => shotBackLight(t) + askChip(t, LA("a104") + 2.2, 960, 1000, "GONE FOR GOOD?") + HUD(t) },
  CU("a104", "a104b", "pip", "used-up-guess", "a leaf with few grains", { scene: "answer", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 713, pic: leafPic({ n: .22 }, "#CFEAFF"), pre: "thinking", post: "thinking", over: chipOver(LA("a104b") + .4, "GONE FOR GOOD?", 46, "#fff", GREY) }),
  { t0: gapCut("a104b", "a104c"), kind: "INS", subj: ["leaf-sun-glow"], scene: "answer", label: "INSERT: the leaf back in the sunshine, new starch grains glowing: STARCH STORED AGAIN", render: (t) => shotBackLight(t, { bare: 1 }) + askChip(t, LA("a104c") + 1.6, 960, 1000, "WHAT DO YOU NOTICE?") + HUD(t) },
  CU("a104c", "a104d", "momo", "glowing", "the leaf in the sunshine, new grains glowing", { scene: "answer", g0: "#1E5A2A", g1: "#2E7A3A", seed: 715, pic: fullPic((t) => shotBackLight(t, { bare: 1 }), 860, 600, 1), pbg: "#CFEAFF", pre: "surprised", post: "cheer", over: chipOver("astore", "STARCH STORED AGAIN", 42, "#fff", "#2E6A1C") }),
  { t0: gapCut("a104d", "a105"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + coin(t, MK("coin"), 860, 420) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["momo", "night-plant"], scene: "answer", label: "CLOSE-UP: Momo: Ooh. Plants never really rest. Got it. (a plant with ENERGY sparks under the Moon in a round panel)",
    render: (t) => softGround("#2A2A6A", "#3E3E8A", 521) + roundPanel(1340, 660, 270, nightPanelArt(t, 1340, 660, 270, { spark: 1 }), "#1A2350", "ma605")
      + stageCast("momo", 620, 1430, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("a106") - .15, "sit"], [LB("a106") + .15, "sit"]] }) + say("a106", 1060, 170, t, { maxW: 560 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same room, the next morning (a cut: no walk or run poses): the blanket folded in Momo's arms, the plant set on the sunny sill, its
   leaves turning to the sunshine; Pip and Basil watching. Then the MEDIUM: Momo close at the sill: "So THAT's how! You respire all night long.
   Here's your sunshine for the day!". The blanket is held in her talking painting, so her mouth moves. */
const MOMPAY = [1010, 1012];
const plantPay = (t) => ({ sun: clamp((t - MK("yta") - .3) / 1.0), lean: -10 * eio(clamp((t - MK("yta") - .3) / 1.4)) });
function shotPayWide(t) { const a = MK("yta");
  return roomWide(t, { day: 1, sill: 1, plant: plantPay(t), held: FOLDED, mom: MOMPAY, mp: [[0, "sit"]], pp: [[0, "surprised"]], bp: [[0, "cheer"]] })
    + sfxWord(t, a + .5, 1300, 300, "SHINE!", { size: 64, d: 1.3, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const c = [1180, 760], z = 1.8, sp = [1000, 640], [mx, my] = W2S(c, z, sp, ...MOMPAY);
  return room(c, z, sp, 1, { blur: 2 }) + rProps(c, z, sp, t, { sill: 1, plant: { sun: 1, lean: -10, starch: clamp((t - LA("y101")) / 2) } })
    + stageCast("momo", mx, my, 370 * z, t, { look: 3, noreact: true, achieved: true, poses: [[0, "sit"]], held: FOLDED })
    + say("y101", 1420, 200, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "plant"], scene: "payoff", label: "WIDE (the payoff): the same room the next morning: the blanket folded in Momo's arms, the plant on the sunny sill turning to the sunshine (SHINE!); Pip and Basil watching", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "plant"], scene: "payoff", label: "MEDIUM (the payoff): Momo at the sunny sill with the folded blanket: So THAT's how! You respire all night long. Here's your sunshine for the day!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in
   the beat just before; the script's draft had Momo read all three): card 1 Pip (his pick reason was "plants still need energy, right?"; he
   asks "so plants do it too?" straight after); card 2 Basil (he learnt "food plus oxygen gives energy" and rode through the leaf: "still
   busy, though"); card 3 Momo (her pick, "the plant is resting", just put right). Cards 1 and 2 are read in two breaths (two voice lines, the
   second "<id>b"): the card is held whole and its words light across both lines. */
const MSC = [
  { sid: "m1s", id: "m101", id2: "m101b", who: "pip", disc: P.pip, keyAt: [1, 9, 10, 12, 14, 19], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "room" },
  { sid: "m2s", id: "m102", id2: "m102b", cf: .85, who: "basil", disc: P.basil, keyAt: [3, 5, 6, 9, 10, 12], bgc: "#6A3A2A", size: 54, others: ["pip", "momo"], set: "ride" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [1, 2, 3, 4], bgc: "#2A5A3A", size: 60, others: ["pip", "basil"], set: "panels" }];
const MSFOOT = "Primary 6 Science · Energy · Photosynthesis: respiration";
// a card read in two breaths: its words (both voice lines) under one key, only while the card is drawn (never left in TL.lines)
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "room" ? room(WIDEC, WIDEZ, WIDES, 0) + rProps(WIDEC, WIDEZ, WIDES, t, { plant: { blanket: 1, note: 1, dark: .35 } }) : m.set === "ride" ? rideNight605(t, { grains: .6, burn: .6 }) : softGround("#FFF6E4", "#FFFFFF", 311) + panels605(t, {});
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "ride", "side"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP5 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if P6 EP1 adds one, replaces this local chip)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP5", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud605(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_respiration", "hk_oxygen"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud605(t, 6, 0) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_carbon_dioxide", "hk_starch"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud605(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud605(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 962, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP5 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP5 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (the spelling comb P6 no. 5:
   life processes, respiration, oxygen, carbon dioxide, starch), spelt the same. Each pops in the order first said: STARCH (l103, in the pick,
   on the starch leaf), LIFE PROCESSES (z102, on the plant and the cat at night), RESPIRATION (z103, on the FOOD chip), OXYGEN and CARBON
   DIOXIDE (z107, on the respiration card); the read-along (script.py KEYWORDS) reads the script's order (life processes first, starch last);
   KWLINE lists the read lines in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf
   corner, with the chime. */
[["STARCH", "kwstarch", { at: [520, 930], size: 100 }], ["LIFE PROCESSES", "kwlife", { at: [960, 230], size: 84 }], ["RESPIRATION", "kwresp", { at: [960, 230], size: 90 }],
 ["OXYGEN", "kwox", { at: [500, 230], size: 96 }], ["CARBON DIOXIDE", "kwco2", { at: [640, 190], size: 80 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_starch", "hk_life_processes", "hk_respiration", "hk_oxygen", "hk_carbon_dioxide");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...msCard(1, MK("card2") + .05), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);   // card 3 (Momo) is inside SH_SIDE, after s103
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
