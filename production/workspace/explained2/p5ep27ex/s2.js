// s2.js: P5 EP27 Explained: ZOOM IN! (two bulbs in series on a wooden board, both lit; the flow dashes run along the one path through both
// bulbs (ONE PATH); the trio by the board on its stand: now unscrew one bulb, ZOOM IN! (the dive onto the bulb holder, MOVE 1); the bulb
// lifts out of its holder, the empty holder ringed in red: A GAP (OPEN CIRCUIT pops); every dash stops, the other bulb goes dark: BULBS
// LEFT LIT: 0; Pip: one out, all out!; a fused bulb back in its holder: its broken filament ringed: A GAP) and THE RIDE (the Spark Zap
// shrink onto the battery of a parallel board (MOVE 2); the trio tiny on a glowing flow dash at a fork in the line (WHOOSH!; Momo: two paths
// again!); the dashes along each separate path, through each bulb (GLOW!); the other bulb lifts out, its path's dashes stop, the gap ringed;
// our path still lit (CLOSED CIRCUIT pops); Basil and Pip at a corner; the trio wave; the Spark Zap POP! back to the stage). Flow dashes ONLY
// in a closed path. Camera moves: the two.
const TRS = "zap";    // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the theme map's style for electricity (no tint)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
const serAt = (t, x, y, k, o = {}) => TF(x, y, k, series527(t, o));
// 15 INSERT: a cream ground: the series board big, both bulbs lit, the dashes running round: TWO BULBS, BOTH LIT, IN SERIES
const S15 = { x: 960, y: 610, k: 1.0 };
function shotSer2(t) { const X = (x) => S15.x + x * S15.k, Y = (y) => S15.y + y * S15.k;
  return softGround("#FFF4E0", "#FFFFFF", 151) + serAt(t, S15.x, S15.y, S15.k, { flow: 1 })
    + chipA(t, MK("ztwo") - .1, X(0), Y(-560), "TWO BULBS", 48, "#fff", "#8A5A1E") + chipA(t, MK("zboth") - .1, 1690, 520, "BOTH LIT", 48, P.sun)
    + chipA(t, LA("z101") + .4, 260, 520, "IN SERIES", 46, "#fff", "#C2410C"); }
// 16 INSERT: a deep teal ground: the same board; the one path traced in red round the loop (out of the battery, through both bulbs, back):
// ELECTRICITY FLOWS, ONE PATH, THROUGH BOTH BULBS
const S16 = { x: 960, y: 600, k: .92 };
// 12 Dec fix: the trace goes up through each bulb's filament (SER527.loop), not along the holders
const SER_LOOP = () => pl527(SER527.loop());
function shotSerPath(t) { const u = clamp((t - MK("zone") + .2) / 1.4);
  return softGround("#0F4A5A", "#1E6A7A", 161) + serAt(t, S16.x, S16.y, S16.k, { flow: 1 }) + LAB(TF(S16.x, S16.y, S16.k, redTrace(SER_LOOP(), u, 10)))
    + chipA(t, MK("zflows") - .1, 960, 980, "ELECTRICITY FLOWS", 48, P.sun) + chipA(t, MK("zone") - .1, 1660, 300, "ONE PATH", 50, "#fff", "#C2183A")
    + chipA(t, MK("zboth2") - .1, 270, 300, "THROUGH BOTH BULBS", 40, "#fff", "#8A5A1E"); }
// 17 WIDE: the stage: the series board on a stand at the right; the trio at the left; Heart: now unscrew one bulb. ZOOM IN!
const SB = { x: 1290, y: 560, k: .55 };
const standSer = (t, o = {}) => `<path d="M${SB.x - 200} ${SB.y + 150} L${SB.x - 260} 1060 M${SB.x + 200} ${SB.y + 150} L${SB.x + 260} 1060" stroke="#7E4F27" stroke-width="20" stroke-linecap="round"/>` + serAt(t, SB.x, SB.y, SB.k, { flow: 1, ...o });
function shotBenchWide(t, o = {}) { const s = bg("daystage") + standSer(t);
  if (o.bare) return s;
  return s + stageCast("pip", 170, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 430, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 700, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
const holderPt = () => [SB.x + SER527.glass[0][0] * SB.k, SB.y + (SER527.b[0][1] - 80) * SB.k];
// 18 INSERT (MOVE 1's landing): the left bulb's holder close (a cream ground): the bulb unscrews and lifts away; the empty holder ringed: A
// GAP; every dash stops, the other bulb goes dark; OPEN CIRCUIT (OPEN CIRCUIT pops)
const S18 = { x: 960 + 190 * 1.9, y: 470 + 300 * 1.9, k: 1.9 };
function shotUnscrew(t, o = {}) { const u = clamp((t - MK("move") - .45) / .9), [hx, hy] = [S18.x - 190 * S18.k, S18.y - 228 * S18.k];
  let s = softGround("#FFF6E8", "#FFFFFF", 181) + serAt(t, S18.x, S18.y, S18.k, { flow: 1, out: [u, 0] });
  if (o.bare) return s;
  return s + LAB(redTrace(ringTrace(hx, hy, 130), clamp((t - MK("zgap") + .1) / .5), 9)) + chipA(t, MK("zremove") - .1, 420, 960, "BULB REMOVED", 46, "#fff", "#5A5470")
    + chipA(t, MK("zgap") - .1, hx + 330, hy + 150, "A GAP", 50, P.sun) + chipA(t, MK("kwopen") + 2.4, 1560, 960, "OPEN CIRCUIT", 50, "#fff", "#C2410C")
    + (u > 0 && u < 1 ? sfxWord(t, MK("move") + .5, 360, 260, "TWIST!", { size: 64, d: .9, rot: -8 }) : ""); }
// 19 INSERT: a deep navy ground: the whole board, one holder empty, the other bulb dark, no dashes anywhere: NO CURRENT; BULBS LEFT LIT: 0
const S19 = { x: 960, y: 590, k: .9 };
// 12 Dec: a slow push in (the frame held still for about 6 s); the empty holder's red X pulses
function shotAllOut(t, o = {}) { const k = S19.k * (1 + .045 * eio(clamp((t - MK("zcur") + 1.2) / 7)));
  return softGround("#141C40", "#22306A", 191) + serAt(t, S19.x, S19.y, k, { empty: [1, 0] })
    + chipA(t, MK("zcur") - .1, 960, 180, "NO ELECTRIC CURRENT", 46, "#fff", "#2F6FD6") + LAB(redTrace(ringTrace(S19.x + SER527.glass[1][0] * k, S19.y + SER527.glass[1][1] * k, 92), clamp((t - (o.ring || MK("zout")) + .1) / .5), 8))
    + chipA(t, MK("zout") - .1, 960, 1000, "BULBS LEFT LIT: 0", 50, P.sun); }
// 20 CLOSE-UP: Pip big at the left (one out, all out!), the dark board in a round panel at the right (a warm plum ground)
function shotPipAll(t) { return softGround("#5A1E4A", "#7A2E6A", 201) + roundPanel(1360, 640, 300, `<rect x="1060" y="340" width="600" height="600" fill="#FFF6E8"/>` + serAt(t, 1360, 700, .5, { empty: [1, 0] }), "#FFF6E8", "pa527")
    + chipA(t, MK("zall") - .1, 1360, 1000, "ONE OUT, ALL OUT", 44, P.sun)
    + stageCast("pip", 560, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "oops"]] }) + say("z106", 1000, 190, t, { maxW: 560 }); }
// 21 INSERT: a light mint ground: a fused bulb back in the holder, close: its thin filament broken in two, the break ringed: BROKEN FILAMENT,
// A GAP; the other bulb dark (WHEN A BULB FUSES)
const S21 = { x: 960 + 190 * 1.7, y: 520 + 330 * 1.7, k: 1.7 };
function shotFusedGap(t, o = {}) { if (o.ask) return softGround("#E4F6EC", "#FFFFFF", 213) + serAt(t, 960, 600, .9, { fused: [1, 0] }) + chipA(t, MK("zfuse") - .1, 960, 140, "WHEN A BULB FUSES", 44, "#fff", "#C2410C") + askChip(t, LA("z107") + 1.8, 960, 1000, "WILL THE OTHER BULB LIGHT UP?");
  const gx = S21.x - 190 * S21.k, gy = S21.y - 344 * S21.k;
  return softGround("#E4F6EC", "#FFFFFF", 211) + serAt(t, S21.x, S21.y, S21.k, { fused: [1, 0] })
    + LAB(redTrace(ringTrace(gx, gy, 70), clamp((t - MK("zgap2") + .1) / .5), 8)) + chipA(t, MK("zfuse") - .1, 420, 180, "WHEN A BULB FUSES", 44, "#fff", "#C2410C")
    + chipA(t, MK("zbroken") - .1, 470, 900, "BROKEN FILAMENT", 46, "#fff", "#8A5A1E") + chipA(t, MK("zgap2") - .1, gx + 290, gy - 40, "A GAP", 48, P.sun); }
/* v2 SOCRATIC (22 Dec 2026): the zoom worked out by the buddies: Pip's "half and half" tested by watching the dashes (z102-z102d); Momo's
   "brighter" tested by unscrewing a bulb (z102e-z104d: OPEN CIRCUIT); Pip's "as far as the gap" tested along the whole path (z105-z106); Momo's
   "the holder is full, so no gap" tested by looking at the fused bulb's filament (z107-z107e) */
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the series board, both bulbs lit */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["series-board"], scene: "zoom", label: "INSERT: two bulbs in series on a wooden board, both lit, the flow dashes running round: TWO BULBS, BOTH LIT, IN SERIES", render: (t) => shotSer2(t) + HUD(t) },
  { t0: gapCut("z101", "z102"), kind: "INS", subj: ["series-path"], scene: "zoom", label: "INSERT: the same board on a teal ground, the dashes running: ELECTRICITY FLOWS; HOW DOES IT FLOW?", render: (t) => shotSerPath(t) + askChip(t, LA("z102") + 1.2, 960, 120, "HOW DOES IT FLOW?") + HUD(t) },
  CU("z102", "z102b", "pip", "half-guess", "the series board, the dashes running", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 801, pic: serPic({ flow: 1 }), pre: "thinking", post: "thinking", over: chipOver(LA("z102b") + 1.2, "HALF AND HALF?", 46, "#fff", GREY) }),
  CU("z102b", "z102c", "momo", "same-dashes", "the board, the same dashes through both bulbs", { g0: "#5A1E36", g1: "#7A2E4E", seed: 803, pic: serPic({ flow: 1 }), pre: "surprised", post: "cheer", over: chipOver(LA("z102c") + 1.4, "THE SAME DASHES!", 46, P.sun) }),
  CU("z102c", "z102d", "basil", "one-path-both", "the board, its one loop traced in red", { side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 805, pic: serTracePic(LA("z102d") + .3, 2.4), pre: "thinking", post: "arms_crossed", over: chipOver("zone", "ONE PATH, THROUGH BOTH BULBS", 38, "#fff", "#C2183A") }),
  { t0: gapCut("z102d", "z102e"), kind: "INS", subj: ["series-board-ask"], scene: "zoom", label: "INSERT: the series board, both lit: TAKE ONE BULB AWAY?", render: (t) => shotSer2(t) + askChip(t, LA("z102e") + .2, 960, 980, "TAKE ONE BULB AWAY?") + HUD(t) },
  CU("z102e", "z102f", "momo", "brighter-guess", "one bulb glowing", { side: "R", g0: "#6A2E14", g1: "#8A4422", seed: 807, pic: serPic({ flow: 1 }), pre: "thinking", post: "cheer", over: chipOver(LA("z102f") + .9, "BRIGHTER?", 48, "#fff", GREY) }),
  /* 17 WIDE: the trio by the board on its stand; Heart: Let's test it. Unscrew one bulb. ZOOM IN! */
  { t0: gapCut("z102f", "z103"), kind: "WIDE", subj: ["pip", "momo", "basil", "series-board"], scene: "zoom", label: "WIDE: the trio by the series board on its stand; Heart: Let's test it. Unscrew one bulb. ZOOM IN!", render: (t) => shotBenchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the bulb holder */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["bulb-holder"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto one bulb in its holder",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, ...holderPt(), shotBenchWide(t, { bare: 1 }), shotUnscrew(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["bulb-removed"], scene: "zoom", label: "INSERT: the bulb unscrews and lifts out of its holder (TWIST!): BULB REMOVED; Heart: What did removing the bulb leave?", render: (t) => shotUnscrew(t) + HUD(t) },
  CU("z104", "z104b", "pip", "a-gap", "the empty holder", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 809, pic: serPic({ empty: [1, 0] }), pre: "thinking", post: "surprised", over: chipOver("zgap", "A GAP!", 52, P.sun) }),
  CU("z104b", "z104c", "basil", "not-complete", "the empty holder, the path broken", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 811, pic: serPic({ empty: [1, 0] }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("z104c") + .8, "NOT COMPLETE", 48, "#fff", "#C2410C") }),
  { t0: gapCut("z104c", "z104d"), kind: "INS", subj: ["bulb-gap-named"], scene: "zoom", label: "INSERT: the empty holder ringed in red: A GAP; OPEN CIRCUIT (OPEN CIRCUIT pops)", render: (t) => shotUnscrew(t) + HUD(t) },
  { t0: kwCut("z104d", "z105", "kwopen"), kind: "INS", subj: ["series-dark-ask"], scene: "zoom", label: "INSERT: the whole board: one holder empty, the other bulb dark: WHERE DOES IT FLOW NOW?", render: (t) => shotAllOut(t) + askChip(t, LA("z105") + .4, 960, 180, "WHERE DOES IT FLOW NOW?") + HUD(t) },
  CU("z105", "z105b", "pip", "up-to-gap-guess", "the board with a gap", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 813, pic: serPic({ empty: [1, 0] }), pre: "thinking", post: "thinking", over: chipOver(LA("z105b") + 1.0, "UP TO THE GAP?", 46, "#fff", GREY) }),
  { t0: gapCut("z105b", "z105c"), kind: "INS", subj: ["series-dark"], scene: "zoom", label: "INSERT: the whole board: one holder empty, no dashes anywhere: NO ELECTRIC CURRENT", render: (t) => shotAllOut(t) + HUD(t) },
  CU("z105c", "z105d", "momo", "nothing-flows", "the dark board, no dashes", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 815, pic: serPic({ empty: [1, 0] }), pre: "thinking", post: "surprised", over: chipOver("zany", "NOTHING FLOWS ANYWHERE!", 40, P.sun) }),
  CU("z105d", "z105e", "basil", "whole-path", "the dark board", { side: "R", g0: "#1A2350", g1: "#2A3570", seed: 817, pic: serPic({ empty: [1, 0] }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("z105e") + 1.4, "ONE GAP STOPS THE WHOLE PATH", 36, "#fff", "#C2183A") }),
  { t0: gapCut("z105e", "z105f"), kind: "INS", subj: ["other-bulb-ask"], scene: "zoom", label: "INSERT: the dark board, the other bulb ringed: AND THE OTHER BULB?", render: (t) => shotAllOut(t, { ring: LA("z105f") + .3 }) + HUD(t) },
  CU("z105f", "z105g", "momo", "went-out-too", "the other bulb, dark", { side: "R", g0: "#5A1E4A", g1: "#7A2E6A", seed: 819, pic: serPic({ empty: [1, 0] }), pre: "surprised", post: "surprised", over: chipOver("zout", "IT WENT OUT TOO!", 46, P.sun) }),
  { t0: gapCut("z105g", "z106"), kind: "CU", subj: ["pip", "series-dark"], scene: "zoom", label: "CLOSE-UP: Pip: Um... one out, all out! (the dark board in a round panel beside him)", render: (t) => shotPipAll(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["fused-in"], scene: "zoom", label: "INSERT: a fused bulb back in the holder: WHEN A BULB FUSES; WILL THE OTHER BULB LIGHT UP?", render: (t) => shotFusedGap(t, { ask: 1 }) + HUD(t) },
  CU("z107", "z107b", "momo", "no-gap-guess", "the holder full again", { g0: "#6A2E14", g1: "#8A4422", seed: 821, pic: serPic({ fused: [1, 0] }), pre: "thinking", post: "cheer", over: chipOver(LA("z107b") + 1.4, "NO GAP?", 50, "#fff", GREY) }),
  { t0: gapCut("z107b", "z107c"), kind: "INS", subj: ["fused-gap"], scene: "zoom", label: "INSERT: the fused bulb close: its thin filament broken, the break ringed: BROKEN FILAMENT, A GAP", render: (t) => shotFusedGap(t) + HUD(t) },
  CU("z107c", "z107d", "pip", "gap-too", "the broken filament", { side: "R", g0: "#14304A", g1: "#22486A", seed: 823, pic: bulbPic({ fused: 1 }), pre: "thinking", post: "surprised", over: chipOver("zgap2", "A GAP TOO!", 50, P.sun) }),
  CU("z107d", "z107e", "basil", "opens-circuit", "the fused bulb in the series board", { g0: "#123A2C", g1: "#1E5A44", seed: 825, pic: serPic({ fused: [1, 0] }), pre: "thinking", post: "arms_crossed", over: chipOver(LA("z107e") + 1.6, "IT OPENS THE CIRCUIT", 42, "#fff", "#C2410C") }),
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 22 WIDE: the stage: the parallel board on a stand at the right (two branches, a bulb on each, both lit); the trio at the left
const RB27 = { x: 1290, y: 540, k: .5 };
const parAt = (t, x, y, k, o = {}) => TF(x, y, k, parallel527(t, o));
const rbBoard = (t, o = {}) => `<path d="M${RB27.x - 180} ${RB27.y + 170} L${RB27.x - 240} 1060 M${RB27.x + 180} ${RB27.y + 170} L${RB27.x + 240} 1060" stroke="#7E4F27" stroke-width="20" stroke-linecap="round"/>` + parAt(t, RB27.x, RB27.y, RB27.k, { flow: 1, ...o });
function shotRideWide(t) { return bg("daystage") + rbBoard(t)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [RB27.x + PAR527.bat[0] * RB27.k, RB27.y + PAR527.bat[1] * RB27.k];   // the battery
// a drawn line, close: a thick ink line across the frame at y, the flow dashes running along it (speed px/s; dir 1 = to the right)
// 12 Dec fix: a solid line with round beads of light moving along it (the old long dashes read as a broken line)
const flowD = (d, t, w, speed, dir) => { const off = n2(-dir * ((t * speed) % 200)), da = `stroke-dasharray="0.01 199.99" stroke-dashoffset="${off}"`;
  return `<path d="${d}" stroke="${INK527}" stroke-width="${w}" fill="none" stroke-linejoin="round"/><path d="${d}" stroke="#FFF6B0" stroke-width="${n2(w * .88)}" fill="none" ${da} stroke-linecap="round" opacity=".55"/>`
    + `<path d="${d}" stroke="#FFC21A" stroke-width="${n2(w * .58)}" fill="none" ${da} stroke-linecap="round"/><path d="${d}" stroke="#FFFBE0" stroke-width="${n2(w * .24)}" fill="none" ${da} stroke-linecap="round" opacity=".9"/>`; };
const bigLine = (t, y, w = 64, speed = 520, dir = 1) => flowD(`M-120 ${y} H2040`, t, w, speed, dir);
// the glowing dash the riders stand on (origin its middle top)
const dashRaft = (x, y, w) => `<g transform="translate(${n2(x)} ${n2(y)})"><rect x="${-w / 2 - 18}" y="-26" width="${w + 36}" height="52" rx="26" fill="#FFF6B0" opacity=".6"/><rect x="${-w / 2}" y="-16" width="${w}" height="32" rx="16" fill="#FFC21A" stroke="${INK527}" stroke-width="5"/></g>`;
function crew(t, x, y, h, o = {}) { const bob = 5 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]], ...(o.po || {}) })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]], ...(o.mo || {}) })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
const speedLines = (t, n = 16, c = "#C9D8EA") => [...Array(n)].map((_, i) => { const y = 120 + (i * 61) % 840, x = 2000 - ((t * (900 + 300 * hash(i, 3)) + 400 * hash(i, 7) * 6) % 2400); return `<path d="M${n2(x)} ${y} h${n2(140 + 160 * hash(i, 5))}" stroke="${c}" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }).join("");
const paperG = (c = "#FFFDF6") => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".5">${[...Array(32)].map((_, i) => `<path d="M${30 + i * 60} 0 V1080" stroke="#D8E6F2" stroke-width="2"/>`).join("")}${[...Array(18)].map((_, i) => `<path d="M0 ${30 + i * 60} H1920" stroke="#D8E6F2" stroke-width="2"/>`).join("")}</g>`;
// 23 MED: the trio tiny on a glowing flow dash riding a drawn line that forks ahead (one path up, one straight on): TWO PATHS (WHOOSH!)
function shotRush(t, o = {}) { const base = paperG() + speedLines(t) + flowD("M1340 860 V-120", t, 70, 600, 1) + bigLine(t, 860, 70, 700, -1) + dot527(1340, 860, 44); if (o.bare) return base;
  return base + dashRaft(860, 826, 560) + crew(t, 860, 816, 290, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + chipA(t, MK("rpaths") - .1, 1560, 560, "TWO PATHS", 50, P.sun)
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 1420, 300, "WHOOSH!", { size: 64, d: 1.1, rot: -6 }) + say("r102", 820, 200, t, { maxW: 560 }); }
// the riders' path round OUR branch of the ladder (out of +, up the right rail, through our bulb, down the left rail, back to −)
// 12 Dec fix: up through our bulb's filament (PAR527.path), not along its holder
const OURPATH = () => PAR527.path(0);
const polyAt = (pts, u) => { const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])), L = seg.reduce((a, b) => a + b, 0); let d = clamp(u) * L;
  for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const f = seg[i] ? Math.min(1, d / seg[i]) : 0; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; } d -= seg[i]; } return pts[0]; };
const rider = (t, X, Y, u, h = 50) => { const [x, y] = polyAt(OURPATH(), u); return dashRaft(X(x), Y(y) - 4, h * 2.4) + crew(t, X(x), Y(y) - 12, h, {}); };
// 24 WIDE: the ladder big on paper, both bulbs lit, dashes along each separate path (GLOW!); the riders on our path
const D24 = { x: 960, y: 650, k: .9 };
function shotEachPath(t) { const X = (x) => D24.x + x * D24.k, Y = (y) => D24.y + y * D24.k, a = LA("r103") - .3, u = .05 + .45 * clamp((t - a) / (LB("r103") - a + .2));
  return paperG("#FFF9EC") + parAt(t, D24.x, D24.y, D24.k, { flow: 1, board: false }) + rider(t, X, Y, u)
    + chipA(t, MK("rflow") - .1, 330, 140, "ELECTRICITY FLOWS", 44, P.sun) + chipA(t, MK("rsep") - .1, 1640, 300, "PATH 2", 46, "#fff", "#2F6FD6") + chipA(t, MK("rsep") + .2, 1640, 650, "PATH 1", 46, "#fff", "#1F8A4C")
    + sfxWord(t, MK("rbulb") + .1, X(-250), Y(-200), "GLOW!", { size: 66, d: 1.2, rot: -8 }); }
// 25 INSERT: a lilac paper: the other bulb lifts out of its holder; that path's dashes stop, its gap ringed: TAKEN OUT, A GAP
const D25 = { x: 960, y: 700, k: .98 };
function shotTaken(t) { const u = clamp((t - MK("rtaken") + .3) / .9), gx = D25.x, gy = D25.y + (PAR527.y[1] - 10) * D25.k;
  return softGround("#ECE4F8", "#FFFFFF", 251) + parAt(t, D25.x, D25.y, D25.k, { flow: 1, out: [0, u] })
    + LAB(redTrace(ringTrace(gx, gy, 120), clamp((t - MK("rgap") + .1) / .5), 9)) + chipA(t, MK("rtaken") - .1, 1660, 160, "TAKEN OUT", 48, "#fff", "#5A5470")
    + chipA(t, MK("rgap") - .1, 260, gy, "A GAP", 50, P.sun); }
// 26 INSERT: a deep navy ground: the ladder, the other holder empty, OUR path still lit, its dashes still running, traced: OUR PATH; CLOSED
// CIRCUIT (CLOSED CIRCUIT pops); OUR BULB: LIT
const D26 = { x: 960, y: 660, k: .9 };
// 12 Dec: the trace thinner (the beads show either side of it) and a slow push in
function shotOurLit(t, o = {}) { const k = D26.k * (1 + .04 * eio(clamp((t - (o.late ? LA("r105") : MK("rour")) + .6) / 5))), X = (x) => D26.x + x * k, Y = (y) => D26.y + y * D26.k, d = pl527(OURPATH());
  return softGround("#1A2350", "#2A3570", 261) + parAt(t, D26.x, D26.y, k, { flow: 1, empty: [0, 1] }) + LAB(TF(D26.x, D26.y, k, redTrace(d, clamp((t - MK("rour") + .2) / 1.2), 6)))
    + chipA(t, MK("rour") - .1, 280, Y(-120), "OUR PATH", 48, "#fff", "#1F8A4C") + chipA(t, MK("rlit") - .1, 1640, Y(-120), "OUR BULB: LIT", 44, P.sun)
    + chipA(t, MK("kwclosed") + 2.4, 960, 1020, "CLOSED CIRCUIT", 50, "#fff", "#1F8A4C"); }
// 27 TWO-SHOT: Basil and Pip big on the dash at a corner of our path, our bulb glowing up the line (Basil arms crossed: noted)
// 12 Dec fix: the bulb stands IN the upright line (turned so both its screws sit on the line, the line cut at each screw), the flow going
// up the line, into the lower screw, up through the filament and out of the upper screw (it used to sit across an unbroken line)
const CB27 = { x: 1400 - 24 * 2, y: 430, k: 2 };
function shotCorner(t) { const k = CB27.k, yb = CB27.y + 96 * k, yt = CB27.y - 96 * k;
  return paperG("#FFFDF6") + flowD(`M-120 880 H1400 V${n2(yb)}`, t, 70, 520, 1) + flowD(`M1400 ${n2(yt)} V-120`, t, 70, 520, 1) + TF(CB27.x, CB27.y, k, bulb527(t, { lit: 1, flow: { dir: -1, speed: 230 } }), 90)
    + dashRaft(820, 846, 760) + stageCast("pip", 560, 836, 430, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 1010, 840, 460, t, { flip: true, look: 2, shadow: false, poses: [[0, "pointing"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + chipA(t, MK("rnoted") - .1, 1660, 960, "STILL CLOSED", 44, P.sun) + say("r106", 760, 200, t, { maxW: 520 }); }
// 28 MED: the trio wave goodbye from the dash (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = softGround("#2A1E5A", "#3E2E7A", 281) + speedLines(t, 12, "#5A4E9A") + bigLine(t, 860, 70, 500, 1);
  if (o.bare) return base;
  return base + dashRaft(1000, 826, 620) + stageCast("pip", 720, 816, 320, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 816, 330, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1290, 818, 350, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the parallel board (the other holder empty, our bulb lit)
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + rbBoard(t, { empty: [0, 1] })
    + stageCast("pip", 170, 1040, 305, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 430, 1045, 325, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 700, 1050, 340, t, { poses: [[0, "surprised"]], look: 3 }); }
// v2 (r100c): the new circuit big on squared paper, both bulbs lit, the dashes running: WHAT DO YOU NOTICE?
function shotParBig(t, o = {}) { const id = o.id || "r100c";   // o.id: the line it opens on; o.name: the PARALLEL chip (r100f); o.ask: the question
  return (o.dark ? softGround("#1E2A5A", "#2E3E7A", 241) : paperG(o.bg || "#FFF9EC")) + parAt(t, 960, 660, .86, { flow: 1, board: !!o.dark }) + (o.name ? chipA(t, MK("kwpar") - .1, 330, 140, "IN PARALLEL", 46, "#fff", "#1E8C82")
    : chipA(t, LA(id) + .2, 330, 140, o.ask ? "ELECTRICITY FLOWS" : "ONE BATTERY, TWO BULBS", 40, "#fff", "#8A5A1E") + askChip(t, LA(id) + (o.ask ? .4 : 1.6), 1560, 140, o.ask || "WHAT DO YOU NOTICE?")); }
const rideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "ride", away: 1, ...o });
/* v2 SOCRATIC (22 Dec 2026): the ride worked out by the buddies: Basil's "one path again" tested by tracing the wire (r100-r100f: PARALLEL);
   Basil's "it has to choose" tested by the dashes (r103-r103d); Basil's "one gap, all dark" tested along our own path (r104-r106b: CLOSED CIRCUIT) */
const SH_RIDE = () => [
  /* 22 WIDE (the ride opens on its wide): the parallel board; the trio */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["parallel-board", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: a new circuit on a stand (one battery, two bulbs, each on its own branch); the trio; Heart: Here's a new circuit. What is different?", render: (t) => shotRideWide(t) + HUD(t) },
  rideCU("r100", "r100b", "basil", "one-path-guess", "the new circuit in a round panel", { side: "R", g0: "#3A2A1A", g1: "#5A4028", seed: 851, pic: parPic({ flow: 1 }), pre: "arms_crossed", post: "arms_crossed", away: 0, over: chipOver(LA("r100b") + 1.0, "ONE PATH AGAIN?", 44, "#fff", GREY) }),
  { t0: gapCut("r100b", "r100c"), kind: "INS", subj: ["parallel-big"], scene: "ride", label: "INSERT: the new circuit big on squared paper, the dashes running: ONE BATTERY, TWO BULBS; WHAT DO YOU NOTICE?", render: (t) => shotParBig(t) + HUD(t) },
  rideCU("r100c", "r100d", "pip", "it-splits", "the circuit, its two branches", { g0: "#2A3A5A", g1: "#3A4E7A", seed: 853, pic: parPic({ flow: 1 }), pre: "thinking", post: "cheer", away: 0, over: chipOver(LA("r100d") + 1.0, "IT SPLITS!", 50, P.sun) }),
  rideCU("r100d", "r100e", "momo", "two-paths", "the circuit, two separate paths", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 855, pic: parPic({ flow: 1 }), pre: "surprised", post: "cheer", away: 0, over: chipOver(LA("r100e") + 1.0, "TWO SEPARATE PATHS!", 42, P.sun) }),
  { t0: gapCut("r100e", "r100f"), kind: "INS", subj: ["parallel-named"], scene: "ride", label: "INSERT: the new circuit big on squared paper (a mint ground): IN PARALLEL (PARALLEL pops)", render: (t) => shotParBig(t, { name: 1, bg: "#EAF8F2" }) + HUD(t) },
  { t0: gapCut("r100f", "r101"), kind: "WIDE", subj: ["parallel-board-shrink", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the trio by the board; Heart: Shrink down, everyone, and ride a parallel circuit!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio onto the board's battery */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto the parallel board's battery` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio tiny on a glowing flow dash, the line forking ahead (WHOOSH!): TWO PATHS; Momo: Ooh! Two paths, right ahead!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "INS", subj: ["parallel-which-way"], scene: "ride", label: "INSERT: the circuit big on squared paper, the dashes running: ELECTRICITY FLOWS; WHICH WAY?", away: 1, render: (t) => shotParBig(t, { id: "r103", ask: "WHICH WAY?", dark: 1 })   /* a navy ground: the rush before it is on paper too */ + HUD(t) },
  rideCU("r103", "r103b", "basil", "choose-guess", "the ladder, one branch only", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 857, pic: parPic({ flow: 1 }), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("r103b") + 1.0, "ONE PATH ONLY?", 46, "#fff", GREY) }),
  rideCU("r103b", "r103c", "pip", "both-paths", "the ladder, dashes on both branches", { g0: "#14304A", g1: "#22486A", seed: 859, pic: parPic({ flow: 1 }), pre: "surprised", post: "cheer", over: chipOver(LA("r103c") + 1.6, "DASHES ON BOTH PATHS!", 42, P.sun) }),
  { t0: gapCut("r103c", "r103d"), kind: "WIDE", subj: ["parallel-paths-each", "momo"], scene: "ride", label: "WIDE: the ladder big, the dashes along each separate path, through each bulb (GLOW!): PATH 1, PATH 2; Momo hosts: So it flows along each separate path!", away: 1,
    render: (t) => withHost(t, shotEachPath(t), "momo", "r103d", 1700, 1090, 360, { pre: "surprised", post: "cheer", flip: true, bx: 1300, by: 200 }) + HUD(t) },
  { t0: gapCut("r103d", "r104"), kind: "INS", subj: ["other-bulb-out"], scene: "ride", label: "INSERT: the other bulb lifts out of its holder: TAKEN OUT; Heart: Watch its path.", away: 1, render: (t) => shotTaken(t) + HUD(t) },
  rideCU("r104", "r104b", "momo", "its-gap", "the other branch, a gap, no dashes", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 861, pic: parPic({ flow: 1, empty: [0, 1] }), pre: "surprised", post: "surprised", over: chipOver("rgap", "A GAP: ITS DASHES STOPPED", 38, P.sun) }),
  { t0: gapCut("r104b", "r104c"), kind: "INS", subj: ["other-bulb-gap"], scene: "ride", label: "INSERT: the other branch's gap ringed: A GAP; Heart: So what will happen to our bulb?", away: 1, render: (t) => shotTaken(t) + askChip(t, LA("r104c") + .6, 1560, 960, "OUR BULB?", 48) + HUD(t) },
  rideCU("r104c", "r104d", "basil", "all-dark-guess", "the ladder, one bulb taken out", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 863, pic: parPic({ flow: 1, empty: [0, 1] }), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("r104d") + 1.0, "ALL DARK?", 50, "#fff", GREY) }),
  { t0: gapCut("r104d", "r104e"), kind: "INS", subj: ["our-path"], scene: "ride", label: "INSERT: our path traced in red, its dashes still running: OUR PATH", away: 1, render: (t) => shotOurLit(t) + HUD(t) },
  rideCU("r104e", "r104f", "pip", "still-lit", "our bulb, still lit", { g0: "#123A2C", g1: "#1E5A44", seed: 865, pic: parPic({ flow: 1, empty: [0, 1] }), pre: "surprised", post: "cheer", over: chipOver("rlit", "OUR BULB: STILL LIT!", 44, P.sun) }),
  rideCU("r104f", "r104g", "basil", "no-gap", "our path, complete", { side: "R", g0: "#1A2350", g1: "#2A3570", seed: 867, pic: parPic({ flow: 1, empty: [0, 1] }), pre: "thinking", post: "thinking", over: chipOver(LA("r104g") + 1.2, "NO GAP IN OUR PATH", 42, "#fff", "#1F8A4C") }),
  { t0: gapCut("r104g", "r105"), kind: "INS", subj: ["our-path-lit"], scene: "ride", label: "INSERT: our path still lit, its dashes still running, traced in red: OUR PATH, OUR BULB: LIT; CLOSED CIRCUIT (CLOSED CIRCUIT pops)", away: 1, render: (t) => shotOurLit(t, { late: 1 }) + HUD(t) },
  { t0: kwCut("r105", "r106", "kwclosed"), kind: "TWO", subj: ["basil", "pip", "corner"], scene: "ride", label: "TWO-SHOT: Basil and Pip on the dash at a corner, our bulb glowing up the line; Basil: Our path, still closed. Noted.", away: 1, render: (t) => shotCorner(t) + HUD(t) },
  rideCU("r106", "r106b", "momo", "not-all-out", "the ladder: one out, the other lit", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 869, pic: parPic({ flow: 1, empty: [0, 1] }), pre: "thinking", post: "cheer", over: chipOver(LA("r106b") + 1.4, "ONE OUT IS NOT ALL OUT!", 40, P.sun) }),
  { t0: gapCut("r106b", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "dash"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the dash; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the parallel board (the other holder empty, our bulb still lit)", render: (t) => shotBackSize(t) + HUD(t) },
];
