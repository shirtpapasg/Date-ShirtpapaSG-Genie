// s3.js: P5 EP18 Explained: SIDE BY SIDE (three columns: PLANT | FISH | YOU; the PART row in three round panels: TINY OPENINGS | GILLS | LUNGS
// (LUNGS pops); ALL THREE: TAKE IN OXYGEN, GIVE OUT CARBON DIOXIDE (arrows and words)), MARK SENTENCE CARD 1 (Pip: "Plants, fish and humans
// take in oxygen and give out carbon dioxide differently."), Basil: different parts, same job, noted; WATER | AIR (a fish takes in dissolved
// oxygen from water, we take in oxygen from the air), MARK SENTENCE CARD 2 (Basil: "Plants use tiny openings on their leaves, fish use gills,
// and humans use lungs."), SPOT THE MISTAKE (Basil's MY NOTES easel in the kitchen, THREE statements, the mistake on LINE 2: "Plants take in
// only carbon dioxide."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "only carbon dioxide." struck through
// in red, "Plants also take in oxygen and give out carbon dioxide." written under it in green; Basil shy through the fix (his mouth still
// moves on his own line: no keepPose on a speaker), Pip reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's
// mistake), THE ANSWER (card 3 lights: THE ANSWER; the falling line graph AMOUNT OF OXYGEN IN THE WATER against TIME beside the tank of 8
// goldfish; the score (YOU +1, Basil +1); Momo: the water was sharing its oxygen), THE PAYOFF (a short WIDE in the kitchen: most of Momo's
// goldfish now in a big tank with a bubbler (BLUB-BLUB!), two left in the bowl; then the MEDIUM: "So THAT's how! A bigger tank, a bubbler and
// fewer fish each. Happy gills!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 28: three columns on a cream ground: PLANT (a leaf) | FISH (a goldfish) | YOU (the body outline); SIDE BY SIDE
const COLX = [380, 960, 1500];
function shotColumns(t, o = {}) { const s = softGround("#FFF6E4", "#FFFFFF", 281) + [1, 2].map((i) => `<path d="M${(COLX[i - 1] + COLX[i]) / 2} 150 V960" stroke="#E2CFA8" stroke-width="6" stroke-dasharray="4 18" stroke-linecap="round"/>`).join("")
    + TF(COLX[0], 560, 1.3, leafPic518(1), 4 * Math.sin(t * 1.3)) + TF(COLX[1], 560 + 10 * Math.sin(t * 1.7), .95, goldfish518(t, {})) + TF(COLX[2], 900, .62, resp516(t, { air: 1 }));   /* fix 12 Dec (audit pattern D): all three keep moving */
  if (o.bare) return s;
  return s + chipA(t, MK("sside") - .1, 960, 100, "SIDE BY SIDE", 46, P.sun) + chipA(t, MK("splant") - .1, COLX[0], 960, "A PLANT", 50, "#fff", "#3E9A3A")
    + chipA(t, MK("sfish") - .1, COLX[1], 960, "A FISH", 50, "#fff", "#E8650F") + chipA(t, MK("syou") - .1, COLX[2], 960, "YOU", 50, "#fff", "#2F6FD6"); }
// 29: the PART row in three round panels on a deep navy ground (never the cream look of 28): TINY OPENINGS | GILLS | LUNGS (pops)
const PRY = 520, PRR = 200, PX = [290, 720, 1150];   /* v2: the row moved left: the three buddies stand at the right and say the parts */   /* this shot keeps the shelf on screen (LUNGS lands on it): the row sits left of the shelf corner */
function shotParts(t, o = {}) { const s = softGround("#1E2A5A", "#2E3E7E", 291)
    + roundPanel(PX[0], PRY, PRR, TF(PX[0] - 960 * .42, PRY - 540 * .42, .42, leafSurf518(t, {})), "#6FBF4A", "pa518")
    + roundPanel(PX[1], PRY, PRR, `<rect x="${PX[1] - PRR}" y="${PRY - PRR}" width="${2 * PRR}" height="${2 * PRR}" fill="#BFE6E0"/>` + TF(PX[1] - 44 * 2.1, PRY + 10, 2.1, goldfish518(t, { cut: 1 })), "#BFE6E0", "pb518")
    + roundPanel(PX[2], PRY, PRR, `<rect x="${PX[2] - PRR}" y="${PRY - PRR}" width="${2 * PRR}" height="${2 * PRR}" fill="#FFF0F3"/>` + TF(PX[2], PRY + 270 * 1.05, 1.05, resp516(t, { lit: { lungs: 1 }, dim: .5 })), "#FFF0F3", "pc518");
  if (o.bare) return s;
  return s + chipA(t, MK("sto") - .1, PX[0], 800, "TINY OPENINGS", 44, "#fff", "#3E9A3A") + chipA(t, MK("sgills") - .1, PX[1], 800, "GILLS", 50, "#fff", "#B5162E")
    + chipA(t, SCN.side.t0, PX[0], 260, "PLANT", 40, P.sun) + chipA(t, SCN.side.t0, PX[1], 260, "FISH", 40, P.sun) + chipA(t, SCN.side.t0, PX[2], 260, "YOU", 40, P.sun)
    + host("momo", 1460, 1075, 300, t, "s102b", "thinking", "cheer") + host("pip", 1690, 1075, 290, t, "s102c", "thinking", "pointing", { flip: true }); }
// v2: Basil's close-up (the lungs in a round panel): and I use my lungs (LUNGS pops beside him)
function shotBasilLungs(t) { return cuWith(t, "basil", "s102d", { g0: "#2A2A5A", g1: "#3E3E7E", seed: 381, pic: (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="#FFF0F3"/>` + TF(px, py + 270 * 1.05, 1.05, resp516(t, { lit: { lungs: 1 }, dim: .5 })), pbg: "#FFF0F3", pre: "arms_crossed", post: "arms_crossed" }); }
// 30: ALL THREE on a mint ground: each takes in oxygen (a green arrow in) and gives out carbon dioxide (a purple arrow out); words, no dots
function shotAllThree(t) { const a = clamp((t - MK("sall") + .2) / .5), b = clamp((t - MK("sall") - .4) / .5);
  return softGround("#DFF5EA", "#FFFFFF", 301) + TF(COLX[0], 600, .9, leafPic518(1), 4 * Math.sin(t * 1.3)) + TF(COLX[1], 600 + 8 * Math.sin(t * 1.7), .62, goldfish518(t, {})) + TF(COLX[2], 820, .42, resp516(t, { air: 1 }))
    + COLX.map((x) => arrow518(x - 230, 360, x - 90, 470, OXC518, a, 30) + arrow518(x + 90, 470, x + 230, 360, COC518, b, 30) + flow518(x - 230, 360, x - 90, 470, t, a, 30) + flow518(x + 90, 470, x + 230, 360, t, b, 30)).join("")
    + chipA(t, MK("sall") - .1, 960, 170, "ALL THREE", 50, P.sun) + chipA(t, MK("soxy") - .1, 500, 930, "TAKE IN OXYGEN", 44, "#fff", OXC518)
    + chipA(t, MK("sco2") - .1, 1420, 930, "GIVE OUT CARBON DIOXIDE", 40, "#fff", COC518) + host("pip", 960, 1075, 290, t, "s103b", "thinking", "cheer"); }
// 31 CU: Basil (dry; his talking painting on his line), the three parts small in a cream panel beside him (a deep plum ground)
function shotBasilJob(t) { return softGround("#5A2A4A", "#7A4A6A", 311) + `<g filter="url(#drop)"><rect x="1060" y="420" width="760" height="420" rx="30" fill="#FFF8EA"/></g>`
    + TF(1190, 620, .55, leafPic518(1), 4 * Math.sin(t * 1.3)) + TF(1440, 620, .36, goldfish518(t, { cut: 1 })) + TF(1690, 760, .3, resp516(t, { lit: { lungs: 1 }, dim: .5 }))
    + T(1190, 800, "LEAF", 30, INK518) + T(1440, 800, "GILLS", 30, INK518) + T(1690, 800, "LUNGS", 30, INK518)
    + stageCast("basil", 660, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "arms_crossed"]] }) + say("s104", 1440, 220, t, { maxW: 560 })
    + chipA(t, MK("sjob") - .1, 1440, 940, "SAME JOB", 48, P.sun); }
// 32: WATER | AIR: a goldfish in water (left, blue) and the body outline in the air (right, sky): OXYGEN FROM THE WATER | FROM THE AIR
function shotWaterAir(t) { return `<rect width="960" height="1080" fill="url(#e518Deep)"/><rect x="960" width="960" height="1080" fill="#DDF1FF"/>` + streaks518(t, 120, 900, 1, 10, "#FFFFFF", 120)
    + `<path d="M960 0 V1080" stroke="#fff" stroke-width="12"/>` + `<rect x="0" y="960" width="960" height="120" fill="#D9B98E"/>`
    /* fix 12 Dec (audit): the water ripples (light bands drift), the fish swims on the spot, the arrows flow */
    + `<g opacity=".18">${[0, 1, 2, 3, 4].map((i) => `<path d="M-40 ${n2(200 + i * 160 + 14 * Math.sin(t * 1.1 + i))} Q240 ${n2(160 + i * 160 + 30 * Math.sin(t * 1.4 + i * 2))} 480 ${n2(200 + i * 160)} T955 ${n2(200 + i * 160 + 14 * Math.sin(t * 1.2 + i))}" stroke="#FFFFFF" stroke-width="14" fill="none"/>`).join("")}</g>`
    + TF(480 + 14 * Math.sin(t * .9), 560 + 10 * Math.sin(t * 1.6), 1.15, goldfish518(t, {})) + arrow518(860, 300, 720, 500, OXC518, clamp((t - MK("swater") + .2) / .5), 30) + flow518(860, 300, 720, 500, t, clamp((t - MK("swater") + .2) / .5), 30)
    + TF(1440, 1000, .72, resp516(t, { air: clamp((t - MK("sair") + .2) / .8) })) + arrow518(1110, 330, 1390, 480, OXC518, clamp((t - MK("sair") + .2) / .5), 30) + flow518(1110, 330, 1390, 480, t, clamp((t - MK("sair") + .2) / .5), 30)
    + chipA(t, SCN.side.t0, 480, 120, "WATER", 50, "#fff", "#2F5F88") + chipA(t, SCN.side.t0, 1380, 120, "AIR", 50, "#fff", "#2F6FD6")
    + chipA(t, MK("swater") - .1, 560, 900, "OXYGEN FROM THE WATER", 38, "#fff", OXC518) + chipA(t, MK("sair") - .1, 1440, 240, "OXYGEN FROM THE AIR", 38, "#fff", OXC518)
    + host("momo", 170, 1075, 290, t, "s105b", "thinking", "cheer") + host("basil", 1720, 1075, 300, t, "s105c", "thinking", "arms_crossed", { flip: true }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["three-columns"], scene: "side", label: "INSERT: side by side: three columns: A PLANT (a leaf) | A FISH (a goldfish) | YOU (the body outline)", render: (t) => shotColumns(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["three-parts"], scene: "side", label: "INSERT: the parts in three round panels; Heart asks which part each uses; Momo: tiny openings, Pip: gills, Basil: lungs (LUNGS pops)", render: (t) => shotParts(t) + HUD(t) },
  { t0: gapCut("s102c", "s102d"), kind: "CU", subj: ["basil", "lungs"], scene: "side", label: "CLOSE-UP: Basil: and I use my lungs (LUNGS pops beside him)", render: (t) => shotBasilLungs(t) + HUD(t) },
  { t0: kwCut("s102d", "s103", "kwlungs"), kind: "INS", subj: ["all-three", "pip"], scene: "side", away: 1, label: "INSERT: ALL THREE with their arrows; Heart asks what they take in and give out; Pip (host): all three take in oxygen and give out carbon dioxide", render: (t) => shotAllThree(t) + HUD(t) },
  { t0: gapCut("m101", "s104"), kind: "CU", subj: ["basil", "parts"], scene: "side", label: "CLOSE-UP: Basil: Different parts. Same job. Noted. (the three parts beside him: SAME JOB)", render: (t) => shotBasilJob(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["water-air"], scene: "side", label: "INSERT: WATER | AIR; Heart asks where each gets its oxygen; Momo (host): the fish, from the water; Basil (host): we, from the air", away: 1, render: (t) => shotWaterAir(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the kitchen soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("kitchen518", [wx, 600], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB518(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 560], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM518}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + [["1", "A fish takes in oxygen through", "its gills."], ["2", "Plants take in only carbon dioxide.", ""], ["3", "We take in oxygen from the air", "through our lungs."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 290, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM518, z = 44, row = (x, y, s, c = INK518, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Plants take in ", w0 = "only carbon dioxide.", xa = -510 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-560" y="-250" width="1120" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-510, -140, p0) + row(xa, -140, w0, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -154 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, -10, "Plants also take in oxygen", "#1F8A4C", 50) + row(-510, 60, "and give out carbon dioxide.", "#1F8A4C", 50) + T(460, 180, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES in the kitchen; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1270, 1220, .62, easelB518(t, { lit: noteLit(t) })) + stageCast("basil", 540, 1350, 840, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (plants take in only carbon dioxide), then line 3 lit (we take in oxygen from the air through our lungs); Basil small at the side, reading",
    /* fix 12 Dec (audit pattern A): the whole board in frame (line 3 was below the frame); Basil bigger, leaning to each line, a hop on each, a pointer at the lit line */
    render: (t) => spotBG(t, 600) + TF(840, 1250, .85, easelB518(t, { lit: noteLit(t), ptr: 1 })) + stageCast("basil", 1680, 1080, 430, t, { flip: true, look: -4 - 3 * Math.sin(t * 1.4), poses: [[0, "sit"]], jump: [[LA("n102") - .12, 12], [LA("n102b") - .12, 12]] }) + say("n102", 880, 200, t, { maxW: 640, size: 40 }) + say("n102b", 880, 200, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: Momo fixes line 2 from what they saw at the leaf: 'only carbon dioxide.' struck through in red; 'Plants also take in oxygen and give out carbon dioxide.' in green under it; Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(960, 1180, .8, easelB518(t, { lit: [0, 0, 0], ...fixState(t) })) + host("momo", 200, 1075, 360, t, "n104", "thinking", "pointing") + say("n104", 700, 170, t, { maxW: 700, size: 40 }) + stageCast("basil", 1740, 1080, 340, t, { flip: true, look: -3 - 2 * Math.sin(t * 1.2), poses: [[0, "oops"]], keepPose: true, jump: [[MK("strike") + .1, 10]] }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 371) + LAB(TF(1480, 760, .66, fixedCard())) + stageCast("basil", 600, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 200, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "basil", "momo", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (sure), Momo thinking, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .4, easelB518(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["oxygen", "carbon", "dioxide", "differently."], 960, 7)
      + stageCast("pip", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("momo", 1500, 900, 310, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + stageCast("basil", 1740, 902, 330, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1010, .35, easelB518(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 42: the falling line graph (a pale ground) beside the tank of 8 goldfish: EVERY GOLDFISH TAKES IN OXYGEN; MORE FISH TAKE IN MORE
function shotGraph(t) { const u = clamp((t - MK("aline") + .1) / 3.0), G = .85;
  return softGround("#EEF6FF", "#FFFFFF", 421) + TF(200, 760, G, graph518(t, 820, 520, { u })) + TF(1480, 760, .85, tank518(t, 640, 420, { n: 8, fk: .3 }))
    + chipA(t, SCN.answer.t0, 1480, 812, "8 GOLDFISH, NO BUBBLER", 32, "#fff", "#B5162E") + chipA(t, MK("aevery") - .1, 1480, 210, "EVERY GOLDFISH", 44, "#fff", "#E8650F")
    + chipA(t, MK("agills") - .1, 1480, 310, "TAKES IN OXYGEN", 40, "#fff", OXC518) + chipA(t, MK("amore") - .1, 620, 130, "MORE FISH TAKE IN MORE", 42, P.sun)
    + LAB(redTrace(`M${200 + 820 * .9 * G} ${760 - 520 * .18 * G} m-50 0 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0`, clamp((t - MK("adec") + .1) / .6), 8))
    + host("momo", 1180, 1075, 270, t, "a102", "thinking", "surprised"); }
// v2: Pip's close-up (the falling line in a round panel): more fish take in more, the oxygen decreases
function shotPipDec(t) { const g = .42; return cuWith(t, "pip", "a102b", { g0: "#2A4A7A", g1: "#3E64A0", seed: 431, pbg: "#FFFFFF", pre: "thinking", post: "cheer",
  pic: (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="#FFFFFF"/>` + TF(px - 410 * g, py + 130 * g, g, graph518(t, 820, 520, { u: 1 })),
  over: (t, px, py, r) => LAB(redTrace(`M${px - 410 * g + 820 * .9 * g} ${py + 130 * g - 520 * .18 * g} m-34 0 a34 34 0 1 0 68 0 a34 34 0 1 0 -68 0`, clamp((t - MK("adec") + .1) / .6), 7)) + chipS(t, MK("amore") - .1, px, py - r - 50, "MORE FISH TAKE IN MORE", 40, P.sun) }); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["graph-tank"], scene: "answer", label: "INSERT (Momo and Pip the hosts: it goes down; more fish take in more: it decreases): the line graph AMOUNT OF OXYGEN IN THE WATER against TIME, the line falling, beside the tank of 8 goldfish: EVERY GOLDFISH TAKES IN OXYGEN; MORE FISH TAKE IN MORE", away: 1, render: (t) => shotGraph(t) + HUD(t) },
  { t0: gapCut("a102", "a102b"), kind: "CU", subj: ["pip", "graph"], scene: "answer", label: "CLOSE-UP: Pip: more fish take in more: the oxygen decreases (the falling line circled)", render: (t) => shotPipDec(t) + HUD(t) },
  { t0: gapCut("a102b", "a103"), kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer card: card 3 (decreases) lights up: THE ANSWER (after Momo and Pip worked it out)", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null }) + HUD(t) },
  { t0: gapCut("a103", "a103b"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103b", "a104"), kind: "CU", subj: ["momo", "card-3"], scene: "answer", label: "CLOSE-UP: Momo: Ooh. The water was sharing its oxygen. (card 3's picture beside her)",
    render: (t) => softGround("#2A4A7A", "#3E64A0", 441) + TF(1450, 720, .62, x2fixCard(t, 3))
      + stageCast("momo", 620, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("a104") - .15, "sit"], [LB("a104") + .15, "cheer"]] }) + say("a104", 1080, 170, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   A short WIDE in the kitchen: most of Momo's goldfish now in a big tank with a bubbler (BLUB-BLUB!), two left in the bowl, Momo with a small
   fish net; then the MEDIUM: Momo close by the tank: "So THAT's how! A bigger tank, a bubbler and fewer fish each. Happy gills!". */
function shotPayWide(t) { const a = MK("yta");
  return bg("kitchen518") + TF(170, GY + 10, 1, bowl518(t, 85, { n: 2 })) + TF(1110, GY + 10, 1, tank518(t, 760, 500, { n: 6, bubbler: 1, fk: .32 }))
    + stageCast("momo", 390, GY + 10, 360, t, { poses: [[0, "sit"]], noreact: true, held: heldNet518({ fish: 0 }), look: 3, achieved: true, jump: [[a + .5, 12]] })
    + stageCast("pip", 1590, GY, 290, t, { flip: true, look: -3, poses: [[0, "surprised"], [a + .8, "cheer"]] }) + stageCast("basil", 1760, GY + 10, 300, t, { flip: true, look: -3, poses: [[0, "thinking"]] })
    + sfxWord(t, a + .3, 1100, 330, "BLUB-BLUB!", { size: 60, d: 1.2, rot: -6 }) + LOGO(t); }
// the MEDIUM: the big tank with its bubbler big at the left, Momo at the right, happy
function shotPayoff(t) { return stageBG("kitchen518", [1300, 700], 1.8, [960, 560], { blur: 6 }) + TF(720, 1080, 1.15, tank518(t, 820, 560, { n: 5, bubbler: 1, fk: .32 }))
    + stageCast("momo", 1400, 1090, 820, t, { flip: true, look: -2, achieved: true, poses: [[0, "sit"]] })
    + say("y101", 1280, 190, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "tank-bubbler"], scene: "payoff", label: "WIDE (the payoff): the kitchen: most of Momo's goldfish now in a big tank with a bubbler (BLUB-BLUB!), two left in the bowl; Momo with a small fish net", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "tank-bubbler"], scene: "payoff", label: "MEDIUM (the payoff): Momo close by the big tank with its bubbler: So THAT's how! A bigger tank, a bubbler and fewer fish each. Happy gills!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just before): card 1
   Pip (4.7: the ride just before: "Um... the oxygen was hiding in the water!"), card 2 Basil ("Different parts. Same job. Noted."). */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [6, 10, 11, 12], bgc: "#2A4A6A", size: 54, others: ["momo", "basil"], set: "columns" },        /* Pip: the ride (the oxygen was hiding in the water) */
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [2, 3, 9, 13], bgc: "#6A3A7A", size: 54, others: ["pip", "momo"], set: "parts" }];   /* Basil: "Different parts. Same job. Noted." */
const MSFOOT = "Primary 5 Science · Systems · Respiratory and Circulatory Systems: plants, fish and humans";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "columns" ? shotColumns(t, { bare: 1 }) : shotParts(t, { bare: 1 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["side", "side"];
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
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_tiny_openings", "hk_carbon_dioxide"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (2, 3)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_gills", "hk_dissolved_oxygen"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (4, 5, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (TheOneApp spelling list 18: tiny
   openings, carbon dioxide, gills, dissolved oxygen, lungs), spelt the same. Each pops in the order first said: TINY OPENINGS (z103) on the
   leaf surface, CARBON DIOXIDE (z104) on the tiny opening close, GILLS (z106) on the goldfish cut-away, DISSOLVED OXYGEN (r104) on the gill
   close, LUNGS (s102) on the parts row; the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order.
   Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. No key word in the cold
   open, the pick or the payoff. */
[["TINY OPENINGS", "kwto", { at: [960, 970], size: 66 }], ["CARBON DIOXIDE", "kwco2", { at: [1380, 920], size: 56 }], ["GILLS", "kwgills", { at: [1150, 900], size: 76 }],
 ["DISSOLVED OXYGEN", "kwdo", { at: [960, 300], size: 60 }], ["LUNGS", "kwlungs", { at: [1440, 450], size: 80 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_tiny_openings", "hk_carbon_dioxide", "hk_gills", "hk_dissolved_oxygen", "hk_lungs");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
window.KWRC = { y0: 230, gap: 118, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE().slice(0, 3), ...msCard(0, MK("card1") + .05), ...SH_SIDE().slice(3), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
