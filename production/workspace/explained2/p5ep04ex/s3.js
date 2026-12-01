// s3.js: P5 EP4 Explained: SIDE BY SIDE (FLOWER vs A FEW WEEKS LATER; the time-lapse: the petals wither and fall, the OVARY develops into the
// FRUIT (red traces, OVARY -> FRUIT); the chilli cut open: OVULE -> SEED (the seeds red-traced); Momo: the chilli WAS the ovary!; MARK SENTENCE
// CARD 2; plants and humans: FERTILISATION in both (two panels: the male and female reproductive cells fuse), then the compare table
// (POLLINATION, SEED DISPERSAL, PARTS); Pip: the same fertilisation, different parts; MARK SENTENCE CARD 3), SPOT THE MISTAKE (Pip's MY NOTES
// easel, one mistake: "After fertilisation, the ovule develops into a fruit."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s);
// "develops into a fruit." struck through in red, "develops into a seed." written under it in green (Heart says why); Pip shy through the whole
// fix, Momo and Basil arms crossed; the cream MARK SENTENCE strip (Momo reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER
// (card 1 NO CHILLI; the flower withers and drops: NO FERTILISATION: NO FRUIT, NO SEEDS; YOU +1, Pip +1; Momo; Basil), THE PAYOFF (the corridor
// weeks later: red chillies hang where flowers were; Basil holds up half a chilli, cut open by an adult: the seeds inside (TA-DA!)), THE CLOSE,
// the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// a branch of the plant across the top, a flower (u 0) or the young chilli (u 1) hanging from it, the corridor's wall soft behind
const branchSet = (t, u, o = {}) => `<rect width="1920" height="1080" fill="${o.bgc || "#F3E9D6"}"/><g opacity=".5">${[...Array(5)].map((_, i) => `<rect x="${i * 400 + 40}" y="${700 + 20 * (i % 2)}" width="300" height="400" rx="20" fill="#E6D8BE"/>`).join("")}</g>`
  + `<path d="M-60 150 Q600 110 1100 170 Q1500 210 1980 140" stroke="#3E7A2A" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-60 150 Q600 110 1100 170 Q1500 210 1980 140" stroke="#6FB04A" stroke-width="24" fill="none" stroke-linecap="round"/>`
  + TF(300, 130, 2.4, leaf54(120), 30) + TF(1500, 200, 2.2, leaf54(120), -25) + TF(1250, 170, 2.0, leaf54(110), 150) + `<path d="M960 160 Q990 190 980 ${o.top || 250}" stroke="#4E8A35" stroke-width="16" fill="none" stroke-linecap="round"/>`
  + TF(980, o.top || 250, o.k || 3.2, flowerHang54(t, { u, ph: .5, ovaryLit: o.ovaryLit, wither: o.wither, fruit: o.fruit }));
// 31: side by side: FLOWER vs A FEW WEEKS LATER (the young green chilli where the flower was)
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 520, 880, 520, branchSet(t, 0, { k: 4.6, top: 290 }), "sbs54a") + panel(980, 520, 880, 520, branchSet(t, 1, { k: 3.2, top: 290, bgc: "#EEF3DC" }), "sbs54b")
  + chip(t, SCN.side.t0 + .1, 700, 300, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("sflower") - .1, 500, 460, "FLOWER", 50, "#fff", "#3E8E3A") + chip(t, MK("slater") - .1, 1400, 460, "A FEW WEEKS LATER", 44, "#fff", "#C2410C"); }
// 32: the time-lapse on one flower: the petals wither and fall, the ovary swells into the chilli: OVARY -> FRUIT (a red trace round the ovary, then the fruit)
const TLX = { x: 980, top: 210, k: 3.4 };
function shotTimeLapse(t) { const a = LA("s102") - .2, u = .45 * clamp((t - a) / 2.2) + .55 * clamp((t - MK("sovary")) / 2.4), ov = MK("sovary") - .2, fr = MK("kwfruit") + 2.1, X = TLX.x, Y = TLX.top, K = TLX.k;
  const L = lerp(30, 210, eo(clamp((u - .45) / .55))), W = lerp(28, 48, eo(clamp((u - .45) / .55)));
  let s = branchSet(t, u, { top: Y, k: K, ovaryLit: t > ov && t < ov + 1.2 });
  const ovD = ell53(0, L * .5 + 8, W * .75, L * .62), cx = X, cy = Y;
  if (t > ov) s += TF(cx, cy, K, redTrace(ovD, clamp((t - ov) / .6), 8, K));
  return s + chip(t, MK("spetals") - .1, 400, 560, "the petals fall", 46, "#fff", P.ink) + partTag(t, ov + .1, 1320, 560, "OVARY", "", BLACK53, cx + K * W * .75, cy + K * (L * .5 + 8), { size: 56 })
    + chip(t, fr + .2, 1320, 720, "OVARY → FRUIT", 56, P.sun); }
// 33: the chilli cut open on a chopping board: OVULE -> SEED (red traces round the seeds)
function shotChilliCut(t) { const a = MK("sseed") - .3, P_ = seedPts54(1100).slice(0, 8), CX = 790, CY = 700;
  let s = `<rect width="1920" height="1080" fill="#EAD9BE"/><g filter="url(#drop)"><rect x="140" y="430" width="1300" height="540" rx="60" fill="#D9A867"/></g><rect x="140" y="430" width="1300" height="540" rx="60" fill="none" stroke="#9A6A34" stroke-width="8"/>`
    + [...Array(5)].map((_, i) => `<path d="M200 ${500 + i * 100} Q790 ${480 + i * 100} 1380 ${505 + i * 100}" stroke="#C99A58" stroke-width="4" fill="none" opacity=".6"/>`).join("") + TF(CX, CY, 1, chilliCut54(1100, { lit: t > a }));
  if (t > a) s += TF(CX, CY, 1, redTrace(P_.map(([x, y]) => ell53(x, y, 34, 28)).join(" "), clamp((t - a) / 1.0), 8));
  return s + partTag(t, MK("sovule") + .1, 620, 260, "OVULE → SEED", "", "#C2410C", CX + P_[2][0], CY + P_[2][1] - 26, { size: 56 }) + chip(t, MK("sinside") - .1, 1300, 1020, "the seeds are INSIDE the fruit", 42, "#fff", P.ink); }
// 34: Momo close, the cut chilli blurred behind: so the chilli WAS the ovary!
function shotMomoWas(t) { return `<g filter="url(#stB6)">${branchSet(t, 1, { top: 200, k: 3.2 })}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".15"/>` + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"], [MK("swas") + .2, "cheer"], [LB("s104") + .5, "sit"]], achieved: true }) + say("s104", 620, 300, t, { maxW: 620 }); }
// 37: plants and humans: two panels, the same two cells fusing in each: FERTILISATION in both
function fuseIcon(t, t0, x, y, k) { const u = clamp((t - t0) / 1.4); return TF(x - 90 * (1 - eo(u)), y, k, maleCell54(40)) + TF(x + 90 * (1 - eo(u)), y, k, femaleCell54(48)) + (u >= 1 ? TF(x, y, k, `<circle r="${n2(60 + 30 * Math.sin(t * 3))}" fill="none" stroke="#FFE36A" stroke-width="6" opacity=".7"/><circle r="50" fill="url(#e54Fused)" stroke="#9A6A08" stroke-width="4"/>`) : ""); }
function shotBoth(t) { const a = LA("s105");
  return `<rect width="1920" height="1080" fill="#20324E"/>` + `<g filter="url(#drop)"><rect x="60" y="420" width="760" height="600" rx="30" fill="#EAF6E0"/><rect x="880" y="520" width="760" height="500" rx="30" fill="#FDEBDD"/></g>`
    + chip(t, MK("splants") - .1, 440, 490, "FLOWERING PLANTS", 50, "#fff", "#3E8E3A") + chip(t, MK("shumans") - .1, 1260, 590, "HUMANS", 54, "#fff", "#C2410C")
    + TF(250, 760, 1.0, flowerF54(3.0)) + fuseIcon(t, MK("sfuses") - .3, 570, 760, 1.3) + TF(1060, 800, .9, `<circle cy="-110" r="62" fill="#F2C9A0" stroke="${P.ink}" stroke-width="6"/><path d="M-90 120 Q-90 -30 0 -30 Q90 -30 90 120Z" fill="#6A8FD0" stroke="${P.ink}" stroke-width="6"/>`) + fuseIcon(t, MK("sfuses") - .1, 1400, 790, 1.3)
    + chip(t, MK("sfuses") + .6, 440, 950, "FERTILISATION", 48, P.sun) + chip(t, MK("sfuses") + .8, 1260, 950, "FERTILISATION", 48, P.sun) + chip(t, a, 760, 280, "in both: male + female reproductive cells fuse", 42, "#fff", P.ink); }
// 38: the compare table builds: FERTILISATION (the same), POLLINATION, SEED DISPERSAL, PARTS
function shotTable(t) { const a = SCN.side.t0, rows = [1, 1, ramp(t, MK("spoll") - .2, .3), ramp(t, MK("sdisp") - .2, .3), ramp(t, LB("s106") - .3, .3)];
  return plainBackdrop({ c0: "#FFF7E6", c1: "#EFD9AE" }) + TF(110, 480, .9, table54(t, { rows })); }
// 39: Pip close, the table blurred behind: the same fertilisation, different parts
function shotPipParts(t) { return `<g filter="url(#stB6)">${plainBackdrop({ c0: "#FFF7E6", c1: "#EFD9AE" }) + TF(110, 480, .9, table54(t, { rows: [1, 1, 1, 1, 1] }))}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".2"/>`
  + stageCast("pip", 1260, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("ssame") - .2, "pointing"], [LB("s107") + .2, "sit"]] }) + chip(t, MK("ssame") - .1, 560, 640, "SAME: fertilisation", 46, "#fff", "#1F6B2A") + chip(t, MK("sparts") - .1, 560, 780, "DIFFERENT: parts", 46, "#fff", "#C2410C") + say("s107", 640, 300, t, { maxW: 700 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["flower-vs-chilli"], scene: "side", label: "INSERT: side by side: FLOWER (the white chilli flower) vs A FEW WEEKS LATER (a young green chilli where the flower was)", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["time-lapse"], scene: "side", label: "INSERT: the time-lapse: the petals drop; the ovary swells into the chilli; OVARY -> FRUIT (red trace round the ovary, then the fruit)", render: (t) => shotTimeLapse(t) + HUD(t) },
  { t0: gapCut("s102", "s103", .9), kind: "INS", subj: ["chilli-cut"], scene: "side", label: "INSERT: the chilli cut open on a chopping board: OVULE -> SEED (red traces round the seeds)", render: (t) => shotChilliCut(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo amazed: so the chilli WAS the ovary!", render: (t) => shotMomoWas(t) + HUD(t) },
];
const SH_SIDE2 = () => [
  { t0: gapCut("m102", "s105"), kind: "INS", subj: ["plants-humans"], scene: "side", label: "INSERT: FLOWERING PLANTS | HUMANS: in both, a male reproductive cell fuses with a female one: FERTILISATION", render: (t) => shotBoth(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["table"], scene: "side", label: "INSERT: the compare table: FERTILISATION (the same); POLLINATION: YES | NO; SEED DISPERSAL: YES | NO; PARTS", render: (t) => shotTable(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip nodding: the same fertilisation, different parts", render: (t) => shotPipParts(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelP54(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#5B3FD6", { a: "start", ls: 4 })
    + [["1", "Fertilisation occurs when the male and", "female reproductive cells fuse."], ["2", "After fertilisation, the ovule", "develops into a fruit."]].map(([n, a, b], i) => { const y = 360 + i * 190;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 72, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 260, 1080, 290, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("cor02", [wx, 760], 1.6, [960, 540], { blur: 5 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 30, keys, x }) + OP(a, TF(x - tw(L.text, 30, 700, "Atkinson Hyperlegible") / 2 + 60, y - 52, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Pip's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 46, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("develops into a fruit.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, "After fertilisation, the ovule") + row(-470, -100, "develops into a fruit.", "#8E86A8") + `<path d="M-476 -116 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, 0, "develops into a seed.", "#1F8A4C", 50) + T(430, 120, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelP54(t, { lit: noteLit(t) })) + stageCast("pip", 470, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (an ovule and a small chilli); Pip small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelP54(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1092, 290, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Pip small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'develops into a fruit.' struck through in red; 'develops into a seed.' in green under it (Heart says why); Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelP54(t, { lit: [0, 0], ...fixState(t) })) + stageCast("pip", 1760, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(1340, 770, .76, fixedCard())) + stageCast("pip", 520, 1440, 1100, t, { look: 2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(900, 830, .52, easelP54(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["ovule", "seed", "ovary", "fruit."], 960)
      + stageCast("momo", 230, 900, 340, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("basil", 1430, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1760, 900, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 190, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelP54(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 360, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51: the flower withers gently and drops: NO FERTILISATION: NO FRUIT, NO SEEDS
function shotWither(t, o = {}) { const a = LA("a101") + .3, w = clamp((t - a) / 3.0), d = clamp((t - LA("a102") - .2) / 1.2), Y = 250 + 900 * d * d;
  let s = `<rect width="1920" height="1080" fill="#F3E9D6"/><path d="M-60 150 Q600 110 1100 170 Q1500 210 1980 140" stroke="#3E7A2A" stroke-width="40" fill="none" stroke-linecap="round"/><path d="M-60 150 Q600 110 1100 170 Q1500 210 1980 140" stroke="#6FB04A" stroke-width="24" fill="none" stroke-linecap="round"/>`
    + TF(300, 130, 2.4, leaf54(120), 30) + TF(1500, 200, 2.2, leaf54(120), -25) + `<path d="M960 160 Q990 190 980 ${d > 0 ? 220 : 250}" stroke="#4E8A35" stroke-width="16" fill="none" stroke-linecap="round"/>`
    + `<ellipse cx="980" cy="1020" rx="260" ry="26" fill="${P.ink}" opacity=".12"/>` + TF(980 + 60 * d, Math.min(Y, 960), 3.0, flowerHang54(t, { wither: w, fruit: false, ph: .3 }), 120 * d);
  if (o.bare) return s;
  return s + chip(t, MK("awither") - .1, 1400, 580, "IT WITHERS", 54, "#fff", "#7A5230") + chip(t, MK("anofert") - .1, 1400, 720, "NO FERTILISATION:", 46, P.sun) + chip(t, MK("anoseed") - .1, 1400, 840, "NO FRUIT, NO SEEDS", 46, "#fff", P.ink); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (no chilli: it withers) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["flower-withers"], scene: "answer", label: "INSERT: the chilli flower withers gently and drops; NO FERTILISATION: NO FRUIT, NO SEEDS (labels)", render: (t) => shotWither(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1360, 1040, 370, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: -3 }) + coin(t, MK("coin"), 1360, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo realising: pollination isn't enough",
    render: (t) => `<g filter="url(#stB6)">${shotWither(LA("a102") + 2, { bare: 1 })}</g>` + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [MK("aneeds") - .3, "pointing"]] }) + say("a104", 1320, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: seeds first, chilli later... was wrong. Noted. (oops)",
    render: (t) => bg("stage") + stageCast("basil", 1280, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [MK("anoted") - .6, "oops"]], keepPose: true }) + say("a105", 640, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The corridor weeks later (the same pot, the same plant): red chillies hang where the flowers were; Basil, his plain pointing painting, holds
   up half of a chilli that an adult cut open for him (the seeds inside), the other half on a plate on the stool (TA-DA!): "So THAT's how! I
   waited. Fertilised, then a chilli, with the seeds inside!" A short WIDE, then the MEDIUM (the script's shot 55). */
const PAYST = "rrrgrr";
function shotPayWide(t) { return corW() + TF(700, 1000, .72, chilliPlant54(t, { state: PAYST })) + stageCast("basil", 330, 1062, 360, t, { poses: [[0, "pointing"]], held: heldHalf54(), keepPose: true, noreact: true, look: 3, jump: [[MK("ytada") + .1, 14]] })
  + stageCast("pip", 1290, 1066, 330, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("momo", 1580, 1070, 340, t, { flip: true, poses: [[0, "surprised"], [MK("ytada") + .1, "cheer"], [MK("ytada") + 1.1, "sit"]], achieved: true, look: -3 })
  + sfxWord(t, MK("ytada") + .1, 700, 300, "TA-DA!", { size: 70, d: 1.5, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { return corCU(700, 820, 1.8, 5) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>` + TF(1250, 1170, .84, chilliPlant54(t, { state: PAYST }))
  + `<rect x="840" y="900" width="300" height="24" rx="8" fill="#B9824C" stroke="#5A3A1E" stroke-width="5"/><path d="M870 924 L860 1080 M1110 924 L1120 1080" stroke="#8A5A30" stroke-width="16" stroke-linecap="round"/>` + TF(990, 890, .9, plate02() + TF(0, -14, 1, chilliCut54(220)))
  + stageCast("basil", 380, 1080, 640, t, { poses: [[0, "pointing"]], held: heldHalf54(), keepPose: true, noreact: true, look: 3 })
  + chipA(t, MK("ywaited") - .1, 1010, 330, "WEEKS LATER", 44, "#fff", P.ink) + chipA(t, MK("yseeds") - .1, 1010, 450, "the SEEDS, inside!", 48, P.sun) + say("y101", 560, 160, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "corridor-chillies"], scene: "payoff", label: "WIDE (the payoff): the corridor weeks later: red chillies hang where the flowers were; Basil holds up half a chilli, cut open (TA-DA!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "chilli-seeds"], scene: "payoff", label: "MEDIUM (the payoff): Basil happy, holding up the cut chilli, the seeds inside; the other half on a plate on the stool", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Basil pops big into his teal disc
   and says "Say it with me!", then the card alone, read by Basil (lib.js markCard), held about 2.5 s. Card 1 after the ride, card 2 in the side
   by side straight after Momo's "So the chilli WAS the ovary!", card 3 after the side by side. */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [0, 8], bgc: "#1F4E8A", size: 64, set: "ovules" },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [3, 7, 10, 14], bgc: "#2F7A3A", size: 56, others: ["pip", "momo"], set: "chilli" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [3, 10, 11, 12, 13, 14], bgc: "#7A4A22", size: 54, set: "table" }];
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: fertilisation in plants";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "ovules" ? ovaryRoom(t, { fert: () => 1 }) : m.set === "chilli" ? shotChilliCut(LB("s103") + 2) : plainBackdrop({ c0: "#FFF7E6", c1: "#EFD9AE" }) + TF(110, 480, .9, table54(t, { rows: [1, 1, 1, 1, 1] }))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "side", "side"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 3 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 3, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_ovule", "hk_ovary"), kind: "MED", subj: ["kw-2", "pip", "momo"], scene: "kwrecap", label: "MEDIUM: Momo and Pip read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("momo", 250, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_male_reproductive_cell", "hk_female_reproductive_cell"), kind: "MED", subj: ["kw-2b", "basil", "pip"], scene: "kwrecap", label: "MEDIUM: Basil and Pip read along (5)",
    render: (t) => `<rect width="1920" height="1080" fill="#5A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#F0A030"/>`).join("")}</g>`
      + stageCast("basil", 380, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_female_reproductive_cell", "hk_seed"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (6, 7, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P5 spelling list 4 (TheOneApp spell-words.js: fertilisation, ovule, ovary,
   male reproductive cell, female reproductive cell, seed, fruit), spelt the same. Each pops where the script's shelf note puts it, in the order
   first said there: FERTILISATION (l102), OVARY and OVULE (z103), MALE and FEMALE REPRODUCTIVE CELL (z104), SEED (r106), FRUIT (s102); the
   read-along (script.py KEYWORDS) is in the script's order (lib.js stands the pills in the order Heart reads them). Each pops where the shot
   keeps a space free (o.at), with the chime. */
[["FERTILISATION", "kwfert", { at: [1200, 860], size: 84 }], ["OVARY", "kwovary", { at: [1560, 330], size: 96 }], ["OVULE", "kwovule", { at: [1560, 760], size: 96 }],
 ["MALE REPRODUCTIVE CELL", "kwmale", { at: [520, 950], size: 56 }], ["FEMALE REPRODUCTIVE CELL", "kwfemale", { at: [1340, 950], size: 56 }], ["SEED", "kwseed", { at: [960, 980], size: 100 }], ["FRUIT", "kwfruit", { at: [1500, 900], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_fertilisation", "hk_ovary", "hk_ovule", "hk_male_reproductive_cell", "hk_female_reproductive_cell", "hk_seed", "hk_fruit");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 108, max: 1.45 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...SH_SIDE2(), ...msCard(2, MK("card3") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
