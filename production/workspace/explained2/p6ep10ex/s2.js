// s2.js: P6 EP10 Explained: ZOOM IN! (the skateboarder at the top: still; she lets go with no push and rolls down all by herself: stored
// energy; the red height line: GRAVITATIONAL POTENTIAL ENERGY), THE SAND TEST (two identical marbles dropped from 10 cm and 40 cm into sand,
// each held by a catch, no paw near: the higher marble makes the deeper dent; card 1), DOWN THE RAMP (the gravitational potential energy bar
// shrinks while the bar next to it grows: KINETIC ENERGY; changed = CONVERTED; the speed readings 0, 4, 6 m/s: fastest at the bottom),
// UP THE OTHER SIDE (kinetic energy is converted back to gravitational potential energy; why not all the way back?) and THE RIDE (the Spark
// Zap SHRINK onto a wheel of her skateboard on the flat part: the kinetic energy bar drops a little; the rumble: SOUND ENERGY; the wheel
// 2 degrees warmer than a parked wheel in the same sun: HEAT ENERGY; both spread out into the air in every direction; POP! back).
// NO CAMERA MOVES (House Rules, 2 Jan 2027): every shot is a fixed framing; "ZOOM IN!" is a CUT to a closer view with a ZOOM! sound-word.
// The only MOVE shot is the shared Spark Zap shrink (../transitions.js). Each run down or up the ramp is a slow replay timed to its lines,
// so she is always moving (nothing frozen) and the bars follow her height in every frame.
// DRAWING RULES: she is side-on, facing the way she rolls; helmet, knee pads and elbow pads on; the buddies never walk, ride or reach.
const TRS = "zap";
const vp = (c0, z, p) => { const c = VC(c0, z); return [960 + (p[0] - c[0]) * z, 540 + (p[1] - c[1]) * z]; };
const popS = (t, mk, s) => t >= MKT(mk) - .1 ? OP(clamp((t - MKT(mk) + .1) / .2), s) : "";
const RDN = (a, b, o = {}) => (t) => { const s = t < a ? standS(t) : downS(t, a, b - a); return ramp910(t, { ...s, ...(o.nobars ? {} : { bars: barsDown(s, { kq: o.kq, k2: o.k2 }) }), ...(o.x ? o.x(t) : {}) }); };
const RU = (a, b, o = {}) => (t) => { const s = upS(t, a, b - a, 0, o.he || .9); return ramp910(t, { ...s, ...(o.nobars ? {} : { bars: { ...barsUp(s), dy: o.bdy || 0 } }), ...(o.x ? o.x(t) : {}) }); };
const SKV = [560, 380], SKZ = 1.5;                                   // the fixed closer view of her at the top of the ramp
const ovalTrace = (x, y, rx, ry) => `M${x - rx} ${y} a${rx} ${ry} 0 1 1 ${2 * rx} 0 a${rx} ${ry} 0 1 1 ${-2 * rx} 0`;
const topPic = (o = {}) => fullPic((t) => rampTop(t, o), 330, 430, 1.15);
// the ramp wide, the trio standing still in the foreground at the right (they never ride at full size)
const rail910 = () => `<g><path d="M0 948 H1920 M0 992 H1920" stroke="#7C8596" stroke-width="12" stroke-linecap="round"/>${[...Array(13)].map((_, i) => `<path d="M${40 + i * 153} 936 V1040" stroke="#5B6474" stroke-width="16" stroke-linecap="round"/>`).join("")}</g>`;   // the viewing rail: the buddies watch from behind it, clear of the ramp
const rampWide = (t, S, o = {}) => { const X = o.xs || [1250, 1480, 1710]; return ramp910(t, S) + rail910() + stageCast("pip", X[0], 1076, 290, t, { flip: true, poses: o.pp || [[0, "thinking"]], ...idleBud606(t, 31, -3) }) + stageCast("momo", X[1], 1076, 300, t, { flip: true, poses: o.mp || [[0, "cheer"]], ...idleBud606(t, 32, -3) }) + stageCast("basil", X[2], 1076, 300, t, { flip: true, poses: o.bp || [[0, "arms_crossed"]], ...idleBud606(t, 33, -3), ...(o.bo || {}) }); };

/* ================================================================ ZOOM IN! ================================================================ */
const SH_ZOOM = () => [
  { t0: SCN.zoomramp.t0, kind: "WIDE", subj: ["ramp", "pip", "momo", "basil"], scene: "zoomramp", label: "WIDE (the scene opens on its wide): the U-shaped ramp in the park, the skateboarder standing still at the top (helmet, knee pads, elbow pads), the trio in the foreground; Heart: Let's find out. ZOOM IN!",
    render: (t) => rampWide(t, standS(t)) + chipS(t, MK("zoomin") - .1, 960, 160, "ZOOM IN!", 64) + HUD(t) },
  QI("z101", "z102", "her-at-the-top", "zoomramp", VW((t) => rampTop(t), SKV, SKZ), [["ztop", "RIGHT AT THE TOP", "w"], ["zmoving", "IS SHE MOVING?", "a"]], { t0: MK("move"), cx: 1300, y0: 200, note: "a CUT to a closer view (no camera move), ZOOM!", over: (t) => sfxWord(t, MK("move") + .05, 1300, 620, "ZOOM!", { size: 90, d: .9, rot: -6 }) }),
  OB("z102", "z102b", "momo", "standing-still", "zoomramp", VW((t) => rampTop(t), SKV, SKZ), [[LA("z102b") + .6, "STANDING STILL", "w"]], { over: (t) => { const hd = vp(SKV, SKZ, [262, 262]), kn = vp(SKV, SKZ, [262, 400]);
    return popS(t, "zhelmet", lead910(hd[0] + 330, hd[1] - 10, hd[0] + 60, hd[1]) + lab910(hd[0] + 450, hd[1] - 10, "HELMET ON", 44)) + popS(t, "zpads", lead910(kn[0] + 330, kn[1] + 40, kn[0] + 70, kn[1]) + lab910(kn[0] + 560, kn[1] + 40, "KNEE AND ELBOW PADS ON", 44)); } }),
  CXB("z102b", "z102c", "basil", "no-energy-guess", "zoomramp", topPic(), [["znone", "NO ENERGY?", "g"]], { pre: "arms_crossed", post: "arms_crossed" }),
  QI("z102c", "z102d", "lets-go", "zoomramp", RDN(MK("zlets"), LA("z102e") - .3, { nobars: 1 }), [["zlets", "SHE LETS GO, WITH NO PUSH", "w"], [LB("z102d") - .9, "WHAT HAPPENS?", "a"]], { y0: 150 }),
  OB("z102d", "z102e", "pip", "rolls-down", "zoomramp", RDN(LA("z102e") - .3, LB("z102e") + .7, { nobars: 1 }), [["zrolls", "SHE ROLLS DOWN, ALL BY HERSELF", "w"]], { post: "surprised" }),
  CXB("z102e", "z102f", "momo", "stored-energy", "zoomramp", topPic(), [[LA("z102f") + .5, "SHE MUST HAVE ENERGY!", "y"], ["zstored", "STORED UP THERE", "y"]]),
  CXB("z102f", "z102g", "basil", "where-from", "zoomramp", topPic(), [["zwhere", "WHERE DOES IT COME FROM?", "w"]], { side: "R" }),
  QI("z102g", "z102h", "red-line", "zoomramp", (t) => rampTop(t, { line: clamp((t - MK("zline") + .3) / 1.2) }), [["zline", "WHAT DOES THE RED LINE MEASURE?", "a"]], { y0: 170 }),
  OB("z102h", "z102i", "pip", "height-line", "zoomramp", (t) => rampTop(t, { line: 1 }), [["zbecause", "ENERGY BECAUSE SHE IS HIGH UP", "y"]], { over: (t) => popS(t, "zheight", lab910(330, 700, "HER HEIGHT ABOVE THE GROUND", 40, "#fff", RED910)), post: "surprised" }),
  QI("z102i", "z102j", "stored-name", "zoomramp", VW((t) => rampTop(t, { line: 1 }), [600, 470], 1.25), [[LA("z102j") + .9, "STORED ENERGY", "w"]], { cx: 1200, y0: 240 }),
  QI("z102j", "z102k", "gpe-bar", "zoomramp", (t) => rampTop(t, { line: 1, bars: { g: 1, k: 0, k2: false, show: clamp((t - MK("kwgr") + .4) / .4) } }), [[LA("z102k") + 1.0, "FROM HER HEIGHT", "r"]], { t0: kwCut("z102j", "z102k", "kwpe"), y0: 150 }),
];

/* ================================================================ THE SAND TEST ================================================================ */
const sandHeld = (t, o = {}) => sand910(t, { ...o });
const sandDone = (t, o = {}) => sand910(t, { fall: 6 + .0001 * t, hl: [1, 1], ...o });
// after the drop: a little loose sand still trickles down the side of the deep dent (nothing is frozen)
const sandTrickle = (t) => [0, 1, 2, 3].map((i) => { const q = (t * .7 + i / 4) % 1; return `<circle cx="${n2(1320 + (i % 2 ? 44 : -44) * (1 - q * .7))}" cy="${n2(706 + 60 * q)}" r="4" fill="#C9A35E" opacity="${n2(.9 * (1 - q))}"/>`; }).join("");
const sandPic = (done) => fullPic((t) => done ? sandDone(t) + sandTrickle(t) : sandHeld(t, { hl: [1, 1] }) + sandSway(t), 960, 560, .62);
// before the drop: the two marbles rock a little in their catches
const sandSway = (t) => "";
const SH_SAND = () => [
  QI("z102k", "d101", "two-marbles", "sandtest", (t) => sandHeld(t, { labels: false }) + sandGlint(t), [["dmore", "DOES MORE HEIGHT MEAN MORE ENERGY?", "a"], ["dtest", "LET'S TEST TWO MARBLES", "y"]], { t0: SCN.sandtest.t0, y0: 120, note: "the scene opens on the full test" }),
  CXB("d101", "d101b", "momo", "same-energy-guess", "sandtest", fullPic((t) => sandHeld(t, { labels: false }) + sandGlint(t), 960, 520, .62), [["dsame", "THE SAME ENERGY?", "g"]]),
  QI("d101b", "d102", "the-drop", "sandtest", (t) => sandHeld(t, { fall: t >= MK("dropgo") ? t - MK("dropgo") : undefined, hl: [clamp((t - MK("dten") + .1) / .2), clamp((t - MK("dforty") + .1) / .2)] }) + (t < MK("dropgo") ? sandGlint(t) : ""), [["dpaws", "PAWS CLEAR OF THE SAND!", "w"]], { y0: 130, over: (t) => sfxWord(t, MK("dropgo") + .55, 960, 560, "THUD!", { size: 80, d: .8, rot: -5 }) }),
  OB("d102", "d103", "basil", "deeper-dent", "sandtest", VW((t) => sandDone(t) + sandTrickle(t), [960, 600], 1.2), [["ddeep", "A MUCH DEEPER DENT", "w"]], { over: (t) => { const p = vp([960, 600], 1.2, [1320, 730]); return t >= MK("ddeep") - .1 ? redTrace(ringTrace(p[0], p[1], 120), clamp((t - MK("ddeep") + .1) / .6), 10) : ""; }, post: "arms_crossed" }),
  CXB("d103", "d104", "momo", "what-was-different", "sandtest", sandPic(1), [[LA("d104") + .9, "THE SAME MARBLES", "w"], ["ddiff", "WHAT WAS DIFFERENT?", "w"]], { pre: "surprised", post: "thinking" }),
  OB("d104", "d105", "pip", "only-the-height", "sandtest", (t) => sandDone(t) + sandTrickle(t), [["donly", "ONLY THE HEIGHT!", "y"], ["dgpe", "HIGHER UP: MORE GRAVITATIONAL POTENTIAL ENERGY", "p"]], { post: "cheer" }),
];
// before the drop: a glint slides across each marble (nothing is frozen)
function sandGlint(t) { return SD910.xs.map((x, i) => { const y = SD910.top - SD910.hs[i] - 24, q = (t * .5 + i * .37) % 1; return `<circle cx="${n2(x - 12 + 24 * q)}" cy="${n2(y - 10 + 6 * Math.sin(q * 6.28))}" r="5" fill="#fff" opacity="${n2(.9 * Math.sin(q * Math.PI))}"/>`; }).join(""); }

/* ================================================================ DOWN THE RAMP ================================================================ */
const BARQ = [1110, 450], BARG = [810, 450];                          // the two bars' middles (ramp910: the bowl)
const SH_DOWN = () => { const a1 = MK("edown"), b1 = LB("e101b") + .7, a2 = LA("e102") - .4, b2 = LB("e102b") + .7, a3 = LA("e103") - .4, b3 = LB("e103") + 1.2, a4 = LA("e103c") - .6, b4 = LB("e103c") + .7,
  a5 = LA("e104") - .5, b5 = LB("e104b") + .7, a6 = LA("e105") - .4, b6 = LB("e105") + 1.0, a7 = LA("e106") - .5, b7 = LB("e106b") + .7, a8 = LA("e106c") - .5, b8 = LB("e106c") + .7;
  const sp7 = (t) => ({ speeds: [clamp((t - MK("etop") + .1) / .2), clamp((t - MK("ehalf") + .1) / .2), clamp((t - MK("ebottom") + .1) / .2)] });
  return [
  QI("m101", "e101", "down-she-goes", "rampdown", RDN(a1, b1, { kq: 1 }), [["edown", "DOWN SHE GOES!", "w"], ["egpe", "WATCH THIS BAR", "p"]], { t0: SCN.rampdown.t0, y0: 110, cx: 1400, note: "the scene opens on the whole ramp", over: (t) => t >= MK("egpe") - .1 ? redTrace(ovalTrace(BARG[0], BARG[1] + 2, 100, 166), clamp((t - MK("egpe") + .1) / .6), 9) : "" }),
  OB("e101", "e101b", "basil", "bar-shrinking", "rampdown", RDN(a1, b1, { kq: 1 }), [["eshrink", "THE BAR IS SHRINKING", "w"], [LA("e101b") + 2.0, "DISAPPEARING?", "g"]], { pre: "arms_crossed", post: "arms_crossed" }),
  QI("e101b", "e102", "bar-next-to-it", "rampdown", RDN(a2, b2, { kq: 1 }), [["enext", "LOOK AT THE BAR NEXT TO IT", "a"]], { y0: 110, cx: 1400, over: (t) => t >= MK("enext") - .1 ? redTrace(ovalTrace(BARQ[0], BARQ[1] + 2, 100, 166), clamp((t - MK("enext") + .1) / .6), 9) : "" }),
  OB("e102", "e102b", "momo", "bar-growing", "rampdown", RDN(a2, b2, { kq: 1 }), [["egrow", "IT IS GROWING!", "y"], ["eother", "ONE GOES DOWN, THE OTHER GOES UP", "w"]], { cx: 1400 }),
  QI("e102b", "e103", "look-at-her-go", "rampdown", VW(RDN(a3, b3, { nobars: 1 }), [620, 620], 1.3), [["emoving", "WHAT ENERGY DOES A MOVING OBJECT HAVE?", "a"]], { y0: 150, cx: 1100 }),
  CXB("e103", "e103b", "pip", "kinetic-energy", "rampdown", fullPic(RDN(LA("e103b") - .6, LB("e103b") + 3.4, { nobars: 1 }), 560, 640, .85), [], { post: "cheer" }),
  OB("e103b", "e103c", "basil", "changed-into-ke", "rampdown", RDN(a4, b4), [[LA("e103c") + 1.1, "HER ENERGY DID NOT DISAPPEAR", "w"], ["echanged", "IT CHANGED INTO KINETIC ENERGY", "k"]], { t0: kwCut("e103b", "e103c", "kwke"), cx: 1400 }),
  QI("e103c", "e104", "converted-word", "rampdown", RDN(a5, b5), [[LA("e104") + 1.3, "THE TEXTBOOK WORD FOR CHANGED", "w"]], { y0: 110, cx: 1400 }),
  OB("e104", "e104b", "momo", "gpe-to-ke", "rampdown", RDN(a5, b5), [["eall", "GRAVITATIONAL POTENTIAL ENERGY", "p"], ["eke", "IS CONVERTED TO KINETIC ENERGY", "k"]], { t0: kwCut("e104", "e104b", "kwco"), cx: 1400 }),
  QI("e104b", "e105", "where-fastest", "rampdown", RDN(a6, b6, { nobars: 1 }), [["efast", "WHERE IS SHE FASTEST?", "a"]], { y0: 150 }),
  CXB("e105", "e105b", "pip", "near-the-top-guess", "rampdown", topPic(), [[LA("e105b") + .8, "NEAR THE TOP?", "g"], ["esteep", "THE RAMP IS STEEPEST THERE", "w"]]),
  QI("e105b", "e106", "speed-readings", "rampdown", RDN(a7, b7, { nobars: 1, x: sp7 }), [[LA("e106") + .2, "CHECK THE SPEED READINGS", "a"]], { y0: 150, cx: 1200 }),
  OB("e106", "e106b", "basil", "bottom-fastest", "rampdown", RDN(a7, b7, { nobars: 1, x: () => ({ speeds: [1, 1, 1] }) }), [[LB("e106b") - 1.5, "THE BOTTOM IS FASTEST", "y"]], { cx: 1300, over: (t) => [["ezero", 560, 380], ["efour", 250, 790], ["esix", 560, 1000]].map(([m, x, y]) => t >= MK(m) - .05 ? redTrace(`M${x - 150} ${y + 56} H${x + 150}`, clamp((t - MK(m) + .05) / .3), 9) : "").join(""), post: "arms_crossed" }),
  OB("e106b", "e106c", "pip", "speed-increases", "rampdown", RDN(a8, b8, { x: () => ({ speeds: [1, 1, 1] }) }), [["einc", "HER SPEED INCREASES ALL THE WAY DOWN", "w"], ["emost", "MOST KINETIC ENERGY AT THE BOTTOM", "k"]], { left: 1, cx: 1400, pre: "surprised", post: "cheer" }),
  CXB("e106c", "e106d", "momo", "height-into-speed", "rampdown", fullPic(RDN(LA("e106d") - .6, LB("e106d") + 1.2, { nobars: 1 }), 560, 640, .85), [["eturns", "HEIGHT TURNS INTO SPEED!", "y"]]),
]; };

/* ================================================================ UP THE OTHER SIDE ================================================================ */
const SH_UP = () => { const a1 = SCN.rampup.t0 - .2, b1 = LB("f101") + 1.0, a2 = LA("f102") - .5, b2 = LB("f102b") + .7, a3 = LA("f102c") - .5, b3 = LB("f102c") + .7, a4 = LA("f103") - .5, b4 = LB("f103b") + .7, a5 = LA("f104") - .6, b5 = LB("f104") + .5;
  const stopX = (t) => ({ dot: 1, stop: clamp((t - MK("fwhy") + .1) / .5) });
  return [
  QI("e106d", "f101", "up-the-other-side", "rampup", RU(a1, b1), [["fup", "UP THE OTHER SIDE", "w"], ["fwhere", "WHERE DOES SHE GET THE ENERGY?", "a"]], { t0: SCN.rampup.t0, y0: 110, cx: 500, note: "the scene opens on the whole ramp" }),
  CXB("f101", "f101b", "momo", "new-energy-guess", "rampup", fullPic(RU(LA("f101b") - .6, LB("f101b") + 1.0, { nobars: 1 }), 1320, 640, .85), [["fnew", "NEW ENERGY FROM THE RAMP?", "g"]]),
  QI("f101b", "f102", "both-bars", "rampup", RU(a2, b2, { bdy: -110 }), [["fbars", "LOOK AT BOTH BARS AGAIN", "a"]], { y0: 110, cx: 400, over: (t) => t >= MK("fbars") - .1 ? redTrace(ovalTrace(BARG[0], BARG[1] - 108, 100, 166), clamp((t - MK("fbars") + .1) / .4), 9) + redTrace(ovalTrace(BARQ[0], BARQ[1] - 108, 100, 166), clamp((t - MK("fbars") - .2) / .4), 9) : "" }),
  OB("f102", "f102b", "basil", "ke-shrinking", "rampup", RU(a2, b2), [["fshrink", "THE KINETIC ENERGY BAR IS SHRINKING", "k"], ["fslow", "SHE IS SLOWING DOWN", "w"]], { cx: 500 }),
  OB("f102b", "f102c", "pip", "gpe-growing", "rampup", RU(a3, b3), [["fgrow", "THE GRAVITATIONAL POTENTIAL ENERGY BAR IS GROWING", "p"], ["fhigher", "SHE IS GETTING HIGHER", "w"]], { left: 1, cx: 500 }),
  CXB("f102c", "f102d", "momo", "her-own-energy", "rampup", fullPic(RU(LA("f102d") - .6, LB("f102d") + 1.0, { nobars: 1 }), 1320, 640, .85), [["fown", "HER OWN ENERGY!", "y"], ["fback", "CHANGING BACK", "y"]], { pre: "surprised", post: "cheer" }),
  QI("f102d", "f103", "converted-back", "rampup", RU(a4, b4, { bdy: -110 }), [["fconv", "CONVERTED BACK", "y"], [LB("f103") - 1.3, "FROM WHAT, TO WHAT?", "a"]], { y0: 110, cx: 420 }),
  OB("f103", "f103b", "basil", "ke-back-to-gpe", "rampup", RU(a4, b4), [["fke", "KINETIC ENERGY IS CONVERTED", "k"], ["fgpe", "BACK TO GRAVITATIONAL POTENTIAL ENERGY", "p"]], { cx: 500, post: "arms_crossed" }),
  OB("f103b", "f104", "pip", "not-all-the-way", "rampup", RU(a5, b5, { nobars: 1, x: stopX }), [["fwhy", "WHY NOT ALL THE WAY BACK?", "w"]], { cx: 600 }),
  CXB("f104", "f104b", "basil", "somewhere-else", "rampup", fullPic((t) => ramp910(t, { x: rampX910(RP910.H * .9, 1), dir: 1, c: .5, lean: 3 * Math.sin(t * 2.2), dot: 1, stop: 1 }), 1450, 470, 1.0), [["felse", "SOME GOES SOMEWHERE ELSE", "w"], [LB("f104b") - 1.2, "BUT WHERE?", "a"]], { pre: "thinking", post: "thinking", nofx: 1 }),
]; };

/* ================================================================ THE RIDE ON A WHEEL ================================================================ */
const RA = () => MK("shrinkmove") + TRX.dur(TRS, "shrink");
const kev = (t) => .9 - .25 * clamp((t - MK("rke")) / (MK("popmove") - MK("rke")));
const rgs = (t) => clamp((t - MK("rconv") + .2) / .6), ht = (t) => clamp((t - MK("rheat") + .2) / .6);
const wst = (t, o = {}) => ({ ke: o.noke || t < MK("rke") - .4 ? undefined : kev(t), rings: o.norings ? 0 : rgs(t), heat: o.noheat ? 0 : ht(t) });
const rideTrio = (t, o = {}) => stageCast("pip", WH910.trio[0] - 125, WH910.trio[1] + 4, 150, t, { poses: o.pp || [[0, "surprised"]], look: 2, noreact: !o.pp })
  + stageCast("momo", WH910.trio[0], WH910.trio[1] + 4, 156, t, { poses: o.mp || [[0, "cheer"]], noreact: !o.mp })
  + stageCast("basil", WH910.trio[0] + 125, WH910.trio[1] + 4, 160, t, { flip: true, poses: o.bp || [[0, "arms_crossed"]], look: -2, noreact: !o.bp });
const wheelIn = (t, o = {}) => wheel910(t, wst(t, o)) + (o.trio === false ? "" : rideTrio(t, o.trioO || {}));
const WV = [1180, 640], WZ = 1.28;                                    // the fixed closer view of the wheel on the floor (the trio are out of it)
const wheelV = (o = {}) => VW((t) => wheel910(t, wst(t, { noke: 1, ...o })), WV, WZ);
const wheelPic = (o = {}) => fullPic((t) => wheel910(t, wst(t, { noke: 1, ...o })), 1130, 600, .8);
const rideS = (t, t0) => { const x = 835 + 45 * clamp(t - t0, 0, 5.6); return { x, dir: 1, c: .85, spin: x * 2.4, lean: 4 * Math.sin(t * 5) }; };
// the parked skateboard in the same sun (full frame): its wheels still; the sun's rays and a small cloud keep moving
const parkedFull = (t) => `<rect width="1920" height="1080" fill="url(#e910Sky)"/><rect y="807" width="1920" height="273" fill="url(#e910Floor)"/><path d="M0 807 H1920" stroke="#8E8A96" stroke-width="11"/>` + TF(960, 600, 2.3, parked910(t, { nobg: 1 })) + TF(1489, 278, 2.3 * (1 + .06 * Math.sin(t * 3)), `<circle r="52" fill="#FFE27A" opacity=".55"/>`) + TF(300 + 40 * Math.sin(t * .5), 330, 1, `<g opacity=".9"><ellipse cx="0" cy="0" rx="120" ry="40" fill="#fff"/><ellipse cx="-60" cy="-26" rx="60" ry="34" fill="#fff"/><ellipse cx="50" cy="-30" rx="70" ry="40" fill="#fff"/></g>`);
// the two boards side by side: PARKED (wheels still) and ROLLING (our wheel); o.th 0..1 the two thermometers (30 and 32 degrees Celsius)
function twoBoards(t, o = {}) { const k = 858 / 1920;
  let s = `<rect width="1920" height="1080" fill="#EAF4FF"/>` + `<g filter="url(#drop)"><rect x="51" y="290" width="858" height="572" rx="26" fill="#fff"/><rect x="1011" y="290" width="858" height="572" rx="26" fill="#fff"/></g>`
    + `<clipPath id="tbL910"><rect x="51" y="290" width="858" height="572" rx="26"/></clipPath><g clip-path="url(#tbL910)">${TF(480, 576, 1.3, parked910(t))}${TF(739, 394, 1.3 * (1 + .06 * Math.sin(t * 3)), `<circle r="52" fill="#FFE27A" opacity=".5"/>`)}</g>`
    + `<clipPath id="tbR910"><rect x="1011" y="290" width="858" height="572" rx="26"/></clipPath><g clip-path="url(#tbR910)"><rect x="1011" y="290" width="858" height="572" fill="#CFE8FF"/>${TF(1011, 330, k, wheel910(t, { rings: o.rings || 0, heat: o.heat || 0 }))}</g>`
    + `<rect x="51" y="290" width="858" height="572" rx="26" fill="none" stroke="${INK910}" stroke-width="7"/><rect x="1011" y="290" width="858" height="572" rx="26" fill="none" stroke="${INK910}" stroke-width="7"/>`
    + lab910(480, 920, "PARKED: WHEELS STILL", 40) + lab910(1440, 920, "ROLLING", 40);
  if (o.th) s += OP(clamp(o.th), thermT909(800, 760, .5, 30) + thermT909(1770, 760, .5, 32));
  return s; }
const SH_RIDE = () => { const t0 = SCN.wheelride.t0, at = () => { const x = rideS(MK("shrinkmove") + .8, t0).x; return [x + 50, 888]; };
  const backS = (t) => { const S = rideS(t, MK("popmove") - 1); return { ...S, x: S.x - 150, spin: (S.x - 150) * 2.4 }; };   // she is a little further back, clear of Pip
  const back = (t) => rampWide(t, backS(t), { xs: [1060, 1370, 1740], pp: [[0, "cheer"]], mp: [[0, "cheer"]], bp: [[0, "surprised"]] });   // wider apart here: no face under a neighbour while they burst out
  return [
  { t0, kind: "WIDE", subj: ["ramp-flat", "pip", "momo", "basil"], scene: "wheelride", label: "WIDE (the ride opens on its wide): the ramp, she rolls along the flat part; the trio in the foreground; Heart: Shrink down, everyone, and ride on a wheel of her skateboard!",
    render: (t) => rampWide(t, rideS(t, t0)) + chipS(t, MK("shrink") - .1, 960, 150, "SHRINK DOWN!", 56) + chipS(t, MK("rwheel") - .1, 960, 240, "RIDE ON A WHEEL OF HER SKATEBOARD", 42, "#fff", P.ink) + HUD(t) },
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: (t) => rampWide(t, rideS(t, t0)), dst: (t) => wheelIn(t, { trio: false, noke: 1 }), at: at(), scene: "wheelride", label: `MOVE 1/1: SHRINK! in (${TRX.name(TRS)}): the trio zap onto a wheel of her skateboard` }),
  { t0: RA(), kind: "MED", subj: ["pip", "momo", "basil", "wheel"], scene: "wheelride", away: 1, label: "MEDIUM: on the skateboard: the trio tiny, standing still on the level wheel housing while the giant wheel turns beside them (RUMBLE!); Basil: Whoa! Rumbling along the ramp!",
    render: (t) => wheelIn(t, { noke: 1, trioO: { bp: act("r102", "surprised", "surprised"), pp: [[0, "surprised"]], mp: [[0, "cheer"]] } }) + sfxWord(t, RA() + .3, 1200, 850, "RUMBLE!", { size: 76, d: 1.2, rot: -4 }) + sfxWord(t, MK("rrumb") - .1, 1420, 880, "RUMBLE!", { size: 60, d: 1.1, rot: 5 }) + say("r102", 700, 260, t, { maxW: 520 }) + HUD(t) },
  QI("r102", "r103", "ke-bar", "wheelride", VW((t) => wheelIn(t, { trio: false }) + (t >= MK("rke") - .1 ? redTrace(ovalTrace(1660, 492, 100, 166), clamp((t - MK("rke") + .1) / .6), 9) : ""), WV, WZ), [["rflat", "WE ARE ON THE FLAT PART", "w"], ["rke", "WATCH THE KINETIC ENERGY BAR", "a"]], { y0: 840, cx: 960 }),
  { t0: gapCut("r103", "r103b"), kind: "MED", subj: ["pip", "momo", "basil", "bar-dropping"], scene: "wheelride", away: 1, label: "MEDIUM: on the wheel housing; Pip: Um... she is not going up. But the bar is dropping a little!",
    render: (t) => wheelIn(t, { trioO: { pp: act("r103b", "thinking", "surprised"), mp: [[0, "thinking"]], bp: [[0, "arms_crossed"]] } }) + chipS(t, MK("rdrop") - .1, 1500, 300, "THE BAR IS DROPPING A LITTLE", 38, "#fff", P.ink) + say("r103b", 700, 260, t, { maxW: 560 }) + HUD(t) },
  CXB("r103b", "r103c", "momo", "where-going", "wheelride", wheelPic(), [["rwhere", "WHERE IS THAT ENERGY GOING?", "w"]], { pre: "surprised", post: "thinking" }),
  QI("r103c", "r104", "what-do-you-hear", "wheelride", wheelV(), [["rhear", "WHAT DO YOU HEAR?", "a"]], { y0: 150, over: (t) => sfxWord(t, LA("r104") + .2, 520, 700, "RUMBLE!", { size: 80, d: 1.4, rot: -6 }) }),
  CXB("r104", "r104b", "basil", "just-noise-guess", "wheelride", wheelPic(), [[LA("r104b") + .3, "A RUMBLE", "w"], ["rnoise", "NOISE IS NOT ENERGY?", "g"]], { pre: "arms_crossed", post: "arms_crossed" }),
  QI("r104b", "r105", "parked-board", "wheelride", parkedFull, [["rparked", "THE PARKED SKATEBOARD: DOES IT RUMBLE?", "a"]], { y0: 170 }),
  OB("r105", "r105b", "momo", "only-rolling-rumbles", "wheelride", (t) => twoBoards(t), [["rstill", "ITS WHEELS ARE STILL", "w"], ["rrolling", "ONLY ROLLING WHEELS RUMBLE!", "y"]], { over: (t) => t >= MK("rrolling") - .1 ? sfxWord(t, MK("rrolling"), 1440, 560, "RUMBLE!", { size: 60, d: 1.2, rot: -5 }) : "" }),
  OB("r105b", "r105c", "basil", "ke-to-sound", "wheelride", wheelV(), [["rconv", "SOME KINETIC ENERGY IS CONVERTED", "k"], ["rsound", "TO SOUND", "s"]], { post: "arms_crossed" }),
  QI("r105c", "r105d", "sound-energy", "wheelride", VW((t) => wheelIn(t, { trio: false }), WV, WZ), [["rse", "SOUND ENERGY", "s"]], { y0: 880, cx: 1520 }),
  QI("r105d", "r106", "feel-the-wheel", "wheelride", (t) => wheelIn(t), [["rfeel", "WHAT DO YOU NOTICE?", "a"]], { y0: 60, cx: 900 }),
  CXB("r106", "r106b", "pip", "warm-sun-guess", "wheelride", wheelPic(), [["rwarm", "IT IS WARM", "w"], ["rsun", "FROM THE SUN?", "g"]]),
  QI("r106b", "r107", "two-thermometers", "wheelride", (t) => twoBoards(t, { th: clamp((t - MK("rtherm") + .3) / .3), rings: 1 }), [["rtoo", "IN THE SUN TOO?", "a"], ["rtherm", "COMPARE THE TWO THERMOMETERS", "a"]], { y0: 100 }),
  OB("r107", "r107b", "basil", "thirty-thirty-two", "wheelride", (t) => twoBoards(t, { th: 1, rings: 1 }), [[LA("r107b") + .5, "THE SAME SUN", "w"]], { over: (t) => (t >= MK("rthirty") - .1 ? redTrace(ringTrace(800, 812, 92), clamp((t - MK("rthirty") + .1) / .5), 9) : "") + (t >= MK("rour") - .1 ? redTrace(ringTrace(1770, 812, 92), clamp((t - MK("rour") + .1) / .5), 9) : ""), post: "arms_crossed" }),
  OB("r107b", "r107c", "momo", "ke-to-heat", "wheelride", wheelV(), [["rroll", "IT IS THE ROLLING!", "y"], ["rheat", "SOME KINETIC ENERGY IS CONVERTED TO HEAT", "h"]], { pre: "surprised", post: "cheer" }),
  QI("r107c", "r107d", "heat-energy", "wheelride", (t) => wheelIn(t, { trio: false }), [["rhe", "HEAT ENERGY", "h"]], { y0: 60, cx: 560 }),
  CXB("r107d", "r108", "momo", "catch-it-guess", "wheelride", wheelPic(), [["rcatch", "CATCH THE HEAT AND SOUND?", "g"]]),
  QI("r108", "r108b", "rings-arrows", "wheelride", wheelV(), [["rrings", "LOOK AT THE RINGS", "a"], ["rarrows", "AND THE ARROWS. WHERE DO THEY GO?", "a"]], { y0: 120, cx: 520 }),
  OB("r108b", "r108c", "pip", "into-the-air", "wheelride", (t) => wheelIn(t, { trio: false, noke: 1 }), [["rair", "OUT INTO THE AIR", "w"], ["revery", "IN EVERY DIRECTION", "y"]], { cx: 500 }),
  OB("r108c", "r108d", "basil", "not-useful", "wheelride", wheelV(), [["rlift", "IT CANNOT LIFT HER BACK UP", "w"], ["ruseful", "NOT USEFUL TO HER", "w"]], { left: 1, post: "arms_crossed" }),
  CXB("r108d", "r109", "pip", "lower-each-time", "wheelride", fullPic((t) => ramp910(t, { x: rampX910(RP910.H * .9, 1), dir: 1, c: .5, lean: 3 * Math.sin(t * 2.2), dot: 1, stop: 1 }), 1560, 470, 1.0), [["rlower", "A BIT LOWER EACH TIME?", "w"]]),
  { t0: gapCut("r109", "r110"), kind: "MED", subj: ["pip", "momo", "basil", "time-to-go"], scene: "wheelride", away: 1, label: "MEDIUM: on the wheel housing; Basil: Time to go. Hold on!",
    render: (t) => wheelIn(t, { trioO: { bp: act("r110", "arms_crossed", "surprised"), pp: [[0, "surprised"]], mp: [[0, "cheer"]] } }) + chipS(t, MK("rgo") - .1, 1400, 300, "TIME TO GO!", 50) + say("r110", 700, 260, t, { maxW: 520 }) + HUD(t) },
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => wheelIn(t, { trio: false }), dst: back, from: [WH910.trio[0], WH910.trio[1] - 80], scene: "wheelride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size beside the ramp` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "ramp-back"], scene: "wheelride", label: "WIDE: back to size: the trio beside the ramp; she rolls on", render: (t) => back(t) + HUD(t) },
]; };
