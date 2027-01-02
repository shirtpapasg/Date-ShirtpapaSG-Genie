// s2.js: P6 EP7 Explained: ZOOM IN! (the trio round the wound-up toy in the void deck: ZOOM IN! (MOVE 1: the dive through the toy's clear
// back to its coiled spring, red-traced); Momo (a coiled spring, wound tight); Basil's guess (full of kinetic energy: GREY); is anything
// moving? Pip (the spring and the wheels are still); Basil (so no kinetic energy); Pip's guess (no energy at all: GREY); THE TEST (the toy
// held up, the key let go for a moment: the spring loosens a little, the wheels spin: WHIRR!); nobody pushed the wheels; Pip (the energy came
// from the spring); Basil (stored all along); STORED ENERGY = POTENTIAL ENERGY; the two springs, LOOSE and WOUND TIGHT; STATE; card 1 (Basil);
// Basil's question (position?) held), THE THREE IN A ROW (the bench: the wound spring, a coil spring with a ball, a rubber band; Basil's guess
// (no coil, no stored energy: GREY); the loose band drops the paper ball, the stretched band sends it flying into the empty box (away from
// everyone); the pressed spring is let go and its ball jumps up; WOUND, PULLED, PRESSED: we changed their shapes; STRETCHED, COMPRESSED:
// ELASTIC POTENTIAL ENERGY; a battery and a durian tree as dark outlines: no spring, no band?) and THE RIDE INTO A BATTERY (the Spark Zap
// shrink into the battery (MOVE 2); the chemical chips; no spring; the switch closes, the lamp lights; the chemicals were storing it:
// CHEMICAL POTENTIAL ENERGY; food, petrol, natural gas; the car, the pupil playing, the stove; FUELS; energy in chemicals; the wave; the POP!).
const TRS = "zap";   // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the README's style for P6 Ch 2 (energy)
const zCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "zoom_spring" });
const bCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "springs_row" });
const rCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "ride_battery", away: 1 });
const PAW = (x, y, k = 1, rot = 0) => `<g transform="translate(${n2(x)} ${n2(y)}) rotate(${rot}) scale(${k})"><ellipse cx="0" cy="0" rx="80" ry="34" fill="#F7C9A8" stroke="${P.ink}" stroke-width="6"/>${[-44, -16, 14, 42].map((dx) => `<ellipse cx="${dx}" cy="26" rx="15" ry="20" fill="#F7C9A8" stroke="${P.ink}" stroke-width="5"/>`).join("")}</g>`;

/* ---------------------------------------------------------------- ZOOM IN: the spring inside the toy ---------------------------------------------------------------- */
// the dive goes into the toy's clear back panel (the deck wide's identity camera)
const zoomAt = () => [TOYW[0] - 70 * TOYK, TOYW[1] - 118 * TOYK];
// the cutaway: the toy big on a pale floor, its clear back showing the coiled spring; the spring red-traced, SPRING
const SPX = 960 - 70 * 3.2 + 80, SPY = 930 - 118 * 3.2;
function shotSpring(t, o = {}) { const t0 = MK("move") + .7;
  let s = softGround("#E8F4FF", "#FFFFFF", 171) + `<rect x="0" y="930" width="1920" height="150" fill="#DCCFB2"/><path d="M0 930 H1920" stroke="#BDB2A0" stroke-width="6"/>`
    + TF(1040, 930, 3.2, toy707(t, { key: 540, glow: o.glow ? .6 + .3 * Math.sin(t * 3) : 0 }));
  if (o.bare) return s;
  s += redTrace(ringTrace(SPX, SPY, 190), clamp((t - t0 - .2) / .6), 12) + chipA(t, t0 + .5, SPX, SPY - 250, "SPRING", 50, "#fff", TRACE_RED);
  if (o.ask) s += askChip(t, MK(o.ask[0]) - .1, 1380, 200, o.ask[1]);
  if (o.pe) s += chipA(t, MK("zse") - .1, 1420, 160, "STORED ENERGY", 48, "#fff", "#2F6FD6") + chipA(t, MK("zpe") - .1, 1420, 290, "= POTENTIAL ENERGY", 48, P.sun);
  return s; }
const springPic = (glow) => objPic((t) => TF(0, 0, 1, spiral707(170, 1, { glow: glow ? .6 + .3 * Math.sin(t * 3) : 0 })), "#E8F6FF", 1);
const toyPic2 = (o = {}) => objPic((t) => `<rect x="-300" y="120" width="600" height="200" fill="#DCCFB2"/>` + TF(0, 122, 1.15, toy707(t, { key: 540, ...o })), "#FFF0D8", 1);
const spinToyPic = objPic((t) => TF(0, 40, 1.15, toy707(t, { key: 440 + 40 * Math.sin(t * 2), wind: .85, rot: t * 900 })) + PAW(-40, -200, .8), "#FFF0D8", 1);
// THE TEST: the toy held up off the floor by a paw, the key let go for a moment: the spring loosens a little, the wheels spin (WHIRR!)
const TESTA = () => MK("zkey") + .15, TESTD = () => LB("z103") + .9 - TESTA();
const testU = (t) => clamp((t - TESTA()) / TESTD());
function shotTest(t, o = {}) { const u = testU(t), sp = u > 0 && u < 1 ? 1 : 0;
  return softGround("#FFF3DC", "#FFFFFF", 181) + `<rect x="0" y="960" width="1920" height="120" fill="#DCCFB2"/>`
    + `<ellipse cx="960" cy="964" rx="300" ry="20" fill="${P.ink}" opacity=".12"/>`
    + TF(960, 760, 2.4, toy707(t, { key: 540 - 160 * u, wind: 1 - .15 * u, rot: 1500 * eo(u), glow: sp * .5 })) + PAW(960 - 40 * 2.4, 760 - 196 * 2.4, 1.6)
    + (sp ? [0, 1, 2].map((i) => `<path d="M${-330 + 960 - i * 20} ${n2(700 + i * 40)} h-120" stroke="#9AA6B4" stroke-width="9" stroke-linecap="round" opacity=".7"/>`).join("") : "")
    + chipA(t, MK("zhold") - .1, 480, 220, "HOLD IT UP", 46, "#fff", "#2F6FD6") + chipA(t, MK("zkey") - .1, 1440, 220, "LET THE KEY GO", 46, P.sun)
    + sfxWord(t, TESTA() + .1, 1500, 560, "WHIRR!", { size: 80, d: 1.1, rot: 6 }) + (o.ask ? askChip(t, MK(o.ask[0]) - .1, 960, 120, o.ask[1]) : ""); }
// the two springs side by side: LOOSE and WOUND TIGHT
function shotTwoSprings(t, o = {}) { const g = o.glow ? .5 + .3 * Math.sin(t * 3) : 0;
  return softGround("#E4ECFF", "#FFFFFF", 191) + roundPanel(600, 560, 290, `<rect x="310" y="270" width="580" height="580" fill="#F4F8FF"/>` + TF(600, 560, 1, spiral707(230, .05)), "#F4F8FF", "ts1")
    + roundPanel(1320, 560, 290, `<rect x="1030" y="270" width="580" height="580" fill="#F4F8FF"/>` + TF(1320, 560, 1, spiral707(230, 1, { glow: g })), "#F4F8FF", "ts2")
    + chipA(t, MK("zcompare") - .1, 600, 930, "BEFORE: LOOSE", 46, "#fff", "#8E86A8") + chipA(t, MK("zcompare") + .3, 1320, 930, "NOW: WOUND TIGHT", 46, P.sun)
    + (o.ask ? askChip(t, MK(o.ask[0]) - .1, 960, 130, o.ask[1]) : "") + (o.state ? chipA(t, MK("zstate") - .1, 960, 130, "THE WAY IT IS = ITS STATE", 48, "#fff", "#1F8A4C") : ""); }
// Basil's question, pinned up to wait for the durians
function shotHoldQ(t) { const a = gapCut("z105", "z105b"), k = spring(t, a, .5);
  return softGround("#2A1E5A", "#3E2E7A", 201) + TF(960, 540, k, `<g transform="rotate(-3)"><g filter="url(#drop)"><rect x="-520" y="-230" width="1040" height="460" rx="30" fill="#FFF8EA"/></g>`
    + `<circle cx="0" cy="-206" r="22" fill="${TRACE_RED}" stroke="${P.ink}" stroke-width="5"/>` + T(0, -110, "BASIL'S QUESTION", 46, "#6A4FB8", { ls: 3 })
    + T(0, -10, "HOW CAN BEING SOMEWHERE", 54, P.ink) + T(0, 70, "STORE ENERGY?", 54, P.ink) + T(0, 170, "(HOLD ON TO IT!)", 40, "#1F8A4C") + `</g>`); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio round the toy; Heart: Let's find out. ZOOM IN! */
  { t0: SCN.zoom_spring.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "toy"], scene: "zoom_spring", label: "WIDE: the void deck: the trio round the wound-up toy car; Heart: Let's find out. ZOOM IN!",
    render: (t) => deckWide(t, { pp: [[0, "pointing"]], bp: [[0, "thinking"]], mp: [[0, "cheer"]] }) + HUD(t) },
  /* MOVE 1 of 2: the dive through the toy's clear back to its spring */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["toy"], scene: "zoom_spring", label: "MOVE 1/2: ZOOM IN! through the toy's clear back to its coiled spring",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomAt();
      return zoomThrough(u, lx, ly, deckWide(t, { pp: [[0, "pointing"]], bp: [[0, "thinking"]], mp: [[0, "cheer"]] }), shotSpring(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["spring"], scene: "zoom_spring", label: "INSERT: the toy big, its clear back showing the coiled spring, red-traced: SPRING; WHAT DO YOU NOTICE?", render: (t) => shotSpring(t, { ask: ["zlook", "WHAT DO YOU NOTICE?"] }) + HUD(t) },
  zCU("z102", "z102b", "momo", "coiled-spring", "the coiled spring", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 701, pic: springPic(0), pbg: "#E8F6FF", pre: "surprised", post: "cheer", over: chipOver2(["zspring", "A COILED SPRING!", 46, P.sun], ["ztight", "WOUND UP TIGHT", 42, "#fff", "#2F6FD6"]) }),
  zCU("z102b", "z102c", "basil", "ke-guess", "the toy car", { g0: "#123A2C", g1: "#1E5A44", seed: 703, pic: toyPic2(), pre: "arms_crossed", post: "arms_crossed", over: chipOver("zfull", "FULL OF KINETIC ENERGY?", 42, "#fff", GREY) }),
  { t0: gapCut("z102c", "z102d"), kind: "INS", subj: ["spring-ask"], scene: "zoom_spring", label: "INSERT: the spring in the toy again: IS ANYTHING MOVING?", render: (t) => shotSpring(t, { ask: ["zmoving", "IS ANYTHING MOVING?"] }) + HUD(t) },
  zCU("z102d", "z102e", "pip", "all-still", "the toy standing still", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 705, pic: toyPic2(), pre: "thinking", post: "thinking", over: chipOver2(["zstill", "THE SPRING IS STILL", 42, "#fff", "#2B2147"], ["zwheels", "THE WHEELS ARE STILL", 40, "#fff", "#2B2147"]) }),
  zCU("z102e", "z102f", "basil", "no-ke", "the empty KINETIC ENERGY bar", { g0: "#26324A", g1: "#34425E", seed: 707, pic: objPic((t) => TF(0, 160, .7, keBar606(t, { v: 0, h: 380 })), "#EAF6DC", 1), pre: "thinking", post: "arms_crossed", over: chipOver("znone", "NOT MOVING: NO KINETIC ENERGY", 38, "#fff", "#2B2147") }),
  zCU("z102f", "z102g", "pip", "none-guess", "the toy car", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 709, pic: toyPic2(), pre: "cheer", post: "cheer", over: chipOver("zright", "SO NO ENERGY AT ALL?", 44, "#fff", GREY) }),
  /* THE TEST: the toy held up, the key let go for a moment */
  { t0: gapCut("z102g", "z103"), kind: "INS", subj: ["test"], scene: "zoom_spring", label: "INSERT: THE TEST: a paw holds the toy up off the floor; the key let go for a moment: the spring loosens a little, the wheels spin (WHIRR!)", render: (t) => shotTest(t) + HUD(t) },
  zCU("z103", "z103b", "momo", "wheels-spin", "the toy, its wheels spinning", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 711, pic: spinToyPic, pre: "surprised", post: "cheer", over: chipOver2(["zloosens", "THE SPRING LOOSENS", 42, "#fff", "#2F6FD6"], ["zspin", "THE WHEELS SPIN!", 44, P.sun]) }),
  { t0: gapCut("z103b", "z103c"), kind: "INS", subj: ["test-ask"], scene: "zoom_spring", label: "INSERT: the toy held up again, still: DID ANYONE PUSH THE WHEELS?", render: (t) => shotTest(t, { ask: ["zpush", "DID ANYONE PUSH THE WHEELS?"] }) + HUD(t) },
  zCU("z103c", "z103d", "pip", "from-spring", "the spring glowing", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 713, pic: springPic(1), pbg: "#E8F6FF", pre: "thinking", post: "surprised", over: chipOver("zcame", "THE ENERGY CAME FROM THE SPRING!", 38, P.sun) }),
  zCU("z103d", "z103e", "basil", "stored", "the spring glowing", { g0: "#123A2C", g1: "#1E5A44", seed: 715, pic: springPic(1), pbg: "#E8F6FF", pre: "thinking", post: "arms_crossed", over: chipOver2(["zalong", "IN THERE ALL ALONG", 42, "#fff", "#2B2147"], ["zstored", "STORED!", 50, P.sun]) }),
  { t0: gapCut("z103e", "z103f"), kind: "INS", subj: ["spring-pe"], scene: "zoom_spring", label: "INSERT: the spring in the toy, glowing: STORED ENERGY = POTENTIAL ENERGY", render: (t) => shotSpring(t, { glow: 1, pe: 1 }) + HUD(t) },
  /* CONCEPT state */
  { t0: gapCut("z103f", "z104"), kind: "INS", subj: ["two-springs"], scene: "zoom_spring", label: "INSERT: two springs side by side: BEFORE: LOOSE, NOW: WOUND TIGHT; WHAT CHANGED?", render: (t) => shotTwoSprings(t, { ask: ["zchanged", "WHAT CHANGED WHEN PIP WOUND IT UP?"] }) + HUD(t) },
  zCU("z104", "z104b", "momo", "loose-tight", "the two springs", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 717, pic: fullPic((t) => shotTwoSprings(t), 960, 560, .55), pbg: "#E4ECFF", pre: "thinking", post: "cheer", over: chipOver2(["zloose", "BEFORE: LOOSE", 44, "#fff", "#8E86A8"], ["zwound", "NOW: WOUND TIGHT!", 44, P.sun]) }),
  zCU("z104b", "z104c", "basil", "because-state", "the wound spring", { g0: "#26324A", g1: "#34425E", seed: 719, pic: springPic(1), pbg: "#E8F6FF", pre: "thinking", post: "arms_crossed", over: chipOver("zbecause", "STORED BECAUSE OF THE WAY IT IS NOW", 34, P.sun) }),
  { t0: gapCut("z104c", "z104d"), kind: "INS", subj: ["two-springs-state"], scene: "zoom_spring", label: "INSERT: the two springs, the wound one glowing: THE WAY IT IS = ITS STATE", render: (t) => shotTwoSprings(t, { glow: 1, state: 1 }) + HUD(t) },
  /* card 1 (Basil) here: s3.js msCard(0). Basil's question; Heart: hold on to it; Pip: energy can wait inside things? */
  zCU("m101b", "z105", "basil", "position-q", "a big question mark", { g0: "#26324A", g1: "#34425E", seed: 721, pic: objPic(() => T(0, 90, "?", 300, "#6A4FB8"), "#FFF8EA", 1), pre: "thinking", post: "thinking", over: chipOver2(["zposition", "STATE, YES. BUT POSITION?", 40, "#fff", "#2F6FD6"], [MK("zposition") + .6, "HOW CAN BEING SOMEWHERE STORE ENERGY?", 32, "#fff", "#2B2147"]) }),
  { t0: gapCut("z105", "z105b"), kind: "CARD", subj: ["question-card"], scene: "zoom_spring", label: "CARD: Basil's question pinned up: HOW CAN BEING SOMEWHERE STORE ENERGY? (HOLD ON TO IT!)", render: (t) => shotHoldQ(t) + HUD(t) },
  zCU("z105b", "z106", "pip", "wait-inside", "the spring glowing in the toy", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 723, pic: toyPic2({ glow: .7 }), pre: "thinking", post: "cheer", over: chipOver("zinside", "ENERGY CAN WAIT INSIDE THINGS?", 40, P.sun) }),
];

/* ---------------------------------------------------------------- THE THREE IN A ROW (the bench) ---------------------------------------------------------------- */
// the bench test's clock: the loose band drops the ball (a), the band is stretched (b) and let go (c): the ball flies into the box
const BA = () => MK("zlband") + .2, BB = () => MK("zsband") + .1, BC = () => LB("z107c") + .05;
const bandState = (t) => t < BA() ? { loose: 0 } : t < BB() ? { loose: clamp((t - BA()) / .6) } : t < BC() ? { pull: clamp((t - BB()) / .8) } : { fly: clamp((t - BC()) / .9) };
const PA = () => MK("zpress") + .1, PC = () => LB("z107e") + .05;
const coilState = (t) => t < PA() ? {} : t < PC() ? { press: clamp((t - PA()) / .5) } : { press: 1 - clamp((t - PC()) / .12), jump: clamp((t - PC()) / .8) };
// the done state (everything tested): the band's ball in the box, the coil's ball back on top
const DONE = { fly: 1 };
const benchAt = (t, x, y, k, o = {}) => TF(x, y, k, bench707(t, o));
const benchBG = (seed) => `<g filter="url(#stB4)">${deck([960, 640], 1, [960, 640])}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".25"/>`;
// the wide: the bench at the right, the trio standing at its left end (the box and the ball's flight at the far right, away from everyone)
function benchWide(t, o = {}) { return benchBG() + benchAt(t, 1270, 820, .6, o.b || DONE)
  + stageCast("pip", 200, 1064, 320, t, { poses: o.pp || [[0, "thinking"]], look: 3 }) + stageCast("momo", 390, 1066, 330, t, { poses: o.mp || [[0, "cheer"]], look: 3 })
  + stageCast("basil", 590, 1062, 340, t, { poses: o.bp || [[0, "arms_crossed"]], look: 3 }); }
// the band and the box close (the band at the left, the box at the right)
function shotBand(t) { const st = bandState(t);
  return softGround("#FFF3DC", "#FFFFFF", 211) + benchAt(t, 960 - 425 * 1.5, 860, 1.5, st)
    + chipA(t, MK("zlband") - .1, 420, 200, "A LOOSE BAND", 46, "#fff", "#8E86A8") + chipA(t, MK("zsband") - .1, 900, 200, "A STRETCHED BAND", 46, P.sun)
    + sfxWord(t, BA() + .5, 560, 760, "PLOP.", { size: 56, d: .8, rot: -4 }) + sfxWord(t, BC() + .05, 1100, 360, "FWIP!", { size: 80, d: 1, rot: 8 }); }
// the coil spring with the ball on top, close
function shotCoil(t) { const st = coilState(t);
  return softGround("#E4F3FF", "#FFFFFF", 221) + benchAt(t, 960 + 230 * 1.6, 900, 1.6, { ...st, fly: 1 })
    + chipA(t, MK("zpress") - .1, 1460, 240, "PRESS IT DOWN", 46, "#fff", "#2F6FD6") + chipA(t, MK("zlet") - .1, 1460, 360, "LET GO!", 46, P.sun)
    + sfxWord(t, PC() + .05, 1250, 300, "BOING!", { size: 84, d: 1, rot: -6 }); }
// the whole bench, the three labelled
function shotBench(t, o = {}) { let s = softGround("#F2ECFF", "#FFFFFF", 231) + benchAt(t, 960, 800, 1.05, { fly: 1, glowS: o.glow, glowC: o.glow });
  const xs = [960 + BENCH707.spr * 1.05, 960 + BENCH707.coil * 1.05, 960 + BENCH707.band * 1.05];
  if (o.labs) s += chipA(t, o.labs[0], xs[0], 330, "WOUND", 46, P.sun) + chipA(t, o.labs[1], xs[1], 330, o.tb ? "COMPRESSED" : "PRESSED", 44, "#fff", "#2F6FD6") + chipA(t, o.labs[2], xs[2], 330, o.tb ? "STRETCHED" : "PULLED", 44, "#fff", "#1F8A4C");
  if (o.ask) s += askChip(t, MK(o.ask[0]) - .1, 960, 130, o.ask[1]);
  return s; }
// the dark ground: the three glowing, ELASTIC POTENTIAL ENERGY
function shotElastic(t) { return softGround("#1A2350", "#2A3570", 241) + benchAt(t, 960, 820, 1, { fly: 1, glowS: .6 + .3 * Math.sin(t * 3), glowC: .6 + .3 * Math.sin(t * 3 + 1) })
  + chipA(t, MK("zepe") - .1, 960, 190, "ELASTIC POTENTIAL ENERGY", 56, P.sun) + chipA(t, LA("z108e") - .2, 960, 320, "STRETCHED, COMPRESSED, WOUND", 40, "#fff", "#2B2147"); }
// no spring, no rubber band: a battery and a durian tree as dark outlines with question marks
function shotOutlines(t) { const q = (x, y, a) => chipA(t, a, x, y, "?", 90, "#fff", "#2B2147");
  return softGround("#1E1838", "#2E2650", 251) + TF(560, 600, 1.1, `<g opacity=".9">${battery707({ L: 420, H: 170 }).replace(/fill="#(F2B233|2B2147)"/g, 'fill="#0E0A1E"')}</g>`)
    + `<g opacity=".95"><rect x="1330" y="520" width="60" height="420" fill="#0E0A1E"/><circle cx="1360" cy="460" r="200" fill="#0E0A1E"/><circle cx="1240" cy="540" r="130" fill="#0E0A1E"/><circle cx="1490" cy="540" r="130" fill="#0E0A1E"/></g>`
    + `<path d="M0 940 H1920" stroke="#3E3666" stroke-width="6"/>` + q(560, 380, MK("zcan") + .3) + q(1360, 200, MK("zcan") + .7)
    + askChip(t, MK("zcan") - .1, 960, 110, "NO SPRING, NO RUBBER BAND?") + chipA(t, MK("zcome") - .1, 960, 1000, "COME AND SEE!", 44, P.sun); }
const SH_BENCH = () => [
  /* 1 WIDE (the bench opens on its wide): the trio at the bench's left end; Momo: like a stretched rubber band! */
  { t0: SCN.springs_row.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "bench"], scene: "springs_row", label: "WIDE: the bench: the wound spring, a coil spring with a ball, a rubber band, an empty box; the trio at its left end; Momo: Ooh! Like a stretched rubber band!",
    render: (t) => benchWide(t, { b: { loose: 0 }, mp: [[0, "cheer"], [LA("z107") - .15, "pointing"], [LB("z107") + .1, "cheer"]] }) + say("z107", 700, 330, t, { maxW: 520 }) + HUD(t) },
  bCU("z107", "z107b", "basil", "no-coil-guess", "the rubber band", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 731, pic: objPic((t) => TF(-210, 120, 1, bench707(t, { loose: 0 })), "#FFF3DC", 1.1), pre: "arms_crossed", post: "arms_crossed", over: chipOver("znospring", "NO SPRING, SO NO STORED ENERGY?", 34, "#fff", GREY) }),
  { t0: gapCut("z107b", "z107c"), kind: "INS", subj: ["band-test"], scene: "springs_row", label: "INSERT: THE TEST: the loose band drops the paper ball (PLOP.); the stretched band sends it flying into the empty box (FWIP!)", render: (t) => shotBand(t) + HUD(t) },
  bCU("z107c", "z107d", "pip", "flying", "the ball in the box", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 733, t0: gapCut("z107c", "z107d", .85), pic: objPic((t) => TF(-420, 120, 1, bench707(t, { fly: 1 })), "#FFF3DC", 1.1), pre: "surprised", post: "cheer", over: chipOver2(["znothing", "LOOSE: NOTHING", 42, "#fff", "#8E86A8"], ["zflying", "STRETCHED: FLYING!", 44, P.sun]) }),
  { t0: gapCut("z107d", "z107e"), kind: "INS", subj: ["coil-test"], scene: "springs_row", label: "INSERT: the coil spring pressed down, then let go: the ball on top jumps up (BOING!)", render: (t) => shotCoil(t) + HUD(t) },
  bCU("z107e", "z107f", "momo", "jumps", "the ball jumping", { g0: "#5A1E36", g1: "#7A2E4E", seed: 735, t0: gapCut("z107e", "z107f", .85), pic: objPic((t) => TF(230, 160, .9, bench707(t, { fly: 1, jump: (t * .7) % 1 })), "#E4F3FF", 1), pre: "surprised", post: "cheer", over: chipOver("zjumps", "THE BALL JUMPS RIGHT UP!", 42, P.sun) }),
  { t0: gapCut("z107f", "z108"), kind: "INS", subj: ["bench"], scene: "springs_row", label: "INSERT: the whole bench: WHAT DID WE DO TO EACH ONE?", render: (t) => shotBench(t, { ask: ["zeach", "WHAT DID WE DO TO EACH ONE?"] }) + HUD(t) },
  bCU("z108", "z108b", "pip", "shapes", "the bench", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 737, pic: fullPic((t) => shotBench(t, { labs: [MK("zwone") - .1, MK("zcone") - .1, MK("zpone") - .1] }), 960, 600, .6), pbg: "#F2ECFF", pre: "thinking", post: "cheer", over: chipOver("zshapes", "WE CHANGED THEIR SHAPES!", 42, P.sun) }),
  bCU("z108b", "z108c", "basil", "band-too", "the rubber band", { g0: "#26324A", g1: "#34425E", seed: 739, pic: objPic((t) => TF(-210, 120, 1, bench707(t, { pull: 1 })), "#FFF3DC", 1.1), pre: "thinking", post: "arms_crossed", over: chipOver("ztoo", "A RUBBER BAND STORES ENERGY TOO", 36, P.sun) }),
  { t0: gapCut("z108c", "z108d"), kind: "INS", subj: ["bench-words"], scene: "springs_row", label: "INSERT: the whole bench labelled: WOUND, STRETCHED, COMPRESSED", render: (t) => shotBench(t, { tb: 1, labs: [gapCut("z108c", "z108d") + .2, MK("zcompressed") - .1, MK("zstretched") - .1] }) + HUD(t) },
  { t0: gapCut("z108d", "z108e"), kind: "INS", subj: ["elastic"], scene: "springs_row", label: "INSERT: a dark ground: the three glowing: ELASTIC POTENTIAL ENERGY", render: (t) => shotElastic(t) + HUD(t) },
  bCU("z108e", "z108f", "momo", "the-rule", "the three glowing", { side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 741, pic: fullPic((t) => shotElastic(t), 960, 700, .6), pbg: "#1A2350", pre: "thinking", post: "cheer", over: chipOver2(["zrule", "WOUND, STRETCHED OR COMPRESSED", 36, "#fff", "#2F6FD6"], [LB("z108f") - 1.6, "ELASTIC POTENTIAL ENERGY!", 40, P.sun]) }),
  { t0: gapCut("z108f", "z109"), kind: "INS", subj: ["outlines"], scene: "springs_row", label: "INSERT: a battery and a durian tree as dark outlines with question marks: NO SPRING, NO RUBBER BAND? COME AND SEE!", render: (t) => shotOutlines(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE INTO A BATTERY ---------------------------------------------------------------- */
// the circuit on the bench, scaled down at the right; the trio at the left, Basil nearest the battery (the shrink goes into it)
const CK = .75, CXO = 400, CYO = 200, batScr = () => [CXO + 520 * CK, CYO + 760 * CK];
const RA = () => MK("shrinkmove") + TRX.dur(TRS, "shrink");
function rideWide(t, o = {}) { return softGround("#FFF3DC", "#FFFFFF", 261) + `<rect x="0" y="900" width="1920" height="180" fill="url(#e707Wood)"/><path d="M0 900 H1920" stroke="${P.ink}" stroke-width="6"/>`
  + TF(CXO, CYO, CK, circuit707(t, { closed: 0, lit: 0, glow: o.glow })) + (o.bare ? "" :
    stageCast("basil", 600, 1062, 350, t, { poses: o.bp || [[0, "thinking"]], look: 3, ...(o.bo || {}) })
  + stageCast("momo", 400, 1066, 340, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) })
  + stageCast("pip", 205, 1068, 320, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) })); }
const SWA = () => LB("r103") + .15, litU = (t) => clamp((t - SWA() - .25) / .4);
const inside = (t, o = {}) => inBattery707(t, { closed: o.closed !== undefined ? o.closed : clamp((t - SWA()) / .25), lit: o.lit !== undefined ? o.lit : litU(t) });
// the trio tiny among the chemical chips
function shotInside(t, o = {}) { const base = inside(t, { closed: 0, lit: 0 }); if (o.bare) return base;
  return base + stageCast("pip", 420, 1000, 300, t, { noreact: true, poses: [[0, "surprised"]], look: 2 })
    + stageCast("momo", 700, 1000, 310, t, { poses: [[0, "surprised"], [LA("r102") - .15, "cheer"]], look: 2 })
    + stageCast("basil", 980, 1000, 320, t, { flip: true, noreact: true, poses: [[0, "thinking"]], look: -2 }) + say("r102", 760, 300, t, { maxW: 520 })
    + sfxWord(t, RA() + .2, 1200, 200, "ZAP!", { size: 80, d: 1, rot: 6 }); }
const chemPic = objPic((t) => [0, 1, 2, 3].map((i) => TF([-90, 90, -60, 80][i], [-80, -60, 90, 80][i], 1.2, chemChip707(t, i))).join(""), "#2A1E4A", 1);
const circPic = (lit) => fullPic((t) => softGround("#FFF3DC", "#FFFFFF", 261) + circuit707(t, { closed: lit, lit }), 1000, 720, .55);
// the three picture chips: FOOD, PETROL, NATURAL GAS (floating in the battery's glow)
function shotFuels(t, o = {}) { const xs = [400, 960, 1520], labs = ["FOOD", "PETROL", "NATURAL GAS"], mk = ["rfood", "rpetrol", "rgas"];
  const pic = [(t) => foodPic707(t), (t) => car707(t, { pump: 1 }), (t) => stove707(t)];
  let s = softGround("#1F7A6E", "#2FA392", 707);   // its own ground (a teal field, not the battery again): a clear change at the cut from the chemicals
  for (let i = 0; i < 3; i++) { const a = MK(mk[i]) - .2; if (t < a) continue; const k = spring(t, a, .5), y = 520 + 14 * Math.sin(t * 1.4 + i * 2);
    s += TF(xs[i], y, k, roundPanel(0, 0, 230, `<rect x="-230" y="-230" width="460" height="460" fill="#FFF8EC"/>` + TF(0, 20, .9, pic[i](t)), "#FFF8EC", "fu" + i)) + chipA(t, a, xs[i], y + 290, labs[i], 44, o.fuels && i > 0 ? P.sun : "#fff", o.fuels && i > 0 ? P.ink : "#2B2147"); }
  if (o.ask) s += askChip(t, MK(o.ask[0]) - .1, 960, 130, o.ask[1]);
  if (o.fuels) s += chipA(t, MK("rfuels") - .1, 1240, 975, "PETROL + NATURAL GAS = FUELS", 42, P.sun);
  return s; }
// the car driving off along a road
function shotCar(t) { const a = gapCut("r104b", "r104c"), u = clamp((t - a - .3) / 2.6), x = lerp(520, 1500, eio(u));
  return softGround("#DDF0FF", "#FFFFFF", 271) + `<rect x="0" y="760" width="1920" height="320" fill="#8E97A4"/><path d="M0 900 H1920" stroke="#fff" stroke-width="10" stroke-dasharray="80 60"/>`
    + TF(x, 800, 1.4, car707(t, { rot: x * 2.4, lines: u > 0 && u < 1 })) + TF(300, 870, 1.2, `<rect x="-44" y="-180" width="88" height="180" rx="10" fill="#E8473B" stroke="${P.ink}" stroke-width="6"/><rect x="-28" y="-160" width="56" height="44" rx="6" fill="#FFF6DE" stroke="${P.ink}" stroke-width="4"/>`)
    + askChip(t, MK("rcar") - .1, 960, 160, "WHAT DOES THE PETROL LET IT DO?") + sfxWord(t, a + .4, 1000, 420, "VROOM!", { size: 72, d: 1, rot: -6 }); }
function shotWaveIn(t, o = {}) { const w0 = LA("r107") + .3, base = `<g filter="url(#stB6)">${inside(t, { closed: 1, lit: 1 })}</g><rect width="1920" height="1080" fill="#141028" opacity=".2"/>`;
  if (o.bare) return base;
  return base + stageCast("pip", 640, 1040, 340, t, { look: 2, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 960, 1040, 350, t, { look: -2, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1280, 1040, 360, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 300, t, { maxW: 520 }); }
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return rideWide(t, { glow: .6, bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 1 WIDE (the ride opens on its wide): the battery on the bench, wired to a switch and a lamp; the trio at the left */
  { t0: SCN.ride_battery.t0, kind: "WIDE", subj: ["battery", "pip", "momo", "basil"], scene: "ride_battery", label: "WIDE: a battery lying still on the bench, copper wires to a switch and a lamp; the trio at the left; WHERE COULD IT BE STORING ENERGY?",
    render: (t) => rideWide(t) + askChip(t, MK("rwhere") - .1, 1100, 180, "WHERE COULD IT BE STORING ENERGY?") + HUD(t) },
  rCU("r101", "r101b", "basil", "spring-guess", "the battery", { side: "R", g0: "#26324A", g1: "#34425E", seed: 751, pic: objPic(() => battery707({ L: 420, H: 170 }), "#FFF3DC", .9), pre: "arms_crossed", post: "arms_crossed", over: chipOver("rtiny", "A TINY WOUND SPRING INSIDE?", 40, "#fff", GREY) }),
  { t0: gapCut("r101b", "r101c"), kind: "WIDE", subj: ["battery-shrink", "pip", "momo", "basil"], scene: "ride_battery", label: "WIDE: the battery circuit, the trio ready; Heart: Shrink down, everyone, and ride into a battery!",
    render: (t) => rideWide(t, { pp: [[0, "cheer"]], mp: [[0, "cheer"]], bp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK into the battery */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: (t) => rideWide(t, { pp: [[0, "cheer"]], mp: [[0, "cheer"]], bp: [[0, "surprised"]] }), dst: (t) => shotInside(t, { bare: 1 }), at: batScr(), scene: "ride_battery", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio zap along the wire into the battery` }),
  { t0: RA(), kind: "MED", subj: ["pip", "momo", "basil", "chemicals"], scene: "ride_battery", label: "MEDIUM: the trio tiny among the glowing chemical chips (ZAP!); Momo: Ooh! It's full of chemicals in here!", away: 1, render: (t) => shotInside(t) + HUD(t) },
  rCU("r102", "r102b", "basil", "no-spring", "the chemical chips", { g0: "#123A2C", g1: "#1E5A44", seed: 753, pic: chemPic, pbg: "#2A1E4A", pre: "thinking", post: "thinking", over: chipOver("rnospring", "NO SPRING ANYWHERE", 44, "#fff", "#2B2147") }),
  { t0: gapCut("r102b", "r103"), kind: "INS", subj: ["switch"], scene: "ride_battery", label: "INSERT: inside the battery, the wire running off to the switch and the lamp: the switch closes, the lamp lights", away: 1,
    render: (t) => inside(t) + askChip(t, MK("rswitch") - .1, 760, 130, "WHAT HAPPENS WHEN THE SWITCH CLOSES?") + sfxWord(t, SWA() + .05, 1560, 860, "CLICK!", { size: 60, d: .8, rot: 6 }) + HUD(t) },
  rCU("r103", "r103b", "momo", "lamp-lights", "the lamp lit", { side: "R", t0: gapCut("r103", "r103b", .8), g0: "#5A2A5A", g1: "#7A3E7A", seed: 755, pic: circPic(1), pbg: "#FFF3DC", pre: "surprised", post: "cheer", over: chipOver("rlamp", "THE LAMP LIGHTS UP!", 46, P.sun) }),
  rCU("r103b", "r103c", "pip", "chem-storing", "the chemical chips glowing", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 757, pic: chemPic, pbg: "#2A1E4A", pre: "thinking", post: "surprised", over: chipOver2(["rneeds", "THE LAMP NEEDS ENERGY", 42, "#fff", "#2F6FD6"], ["rstoring", "THE CHEMICALS WERE STORING IT!", 38, P.sun]) }),
  { t0: gapCut("r103c", "r103d"), kind: "INS", subj: ["chem-pe"], scene: "ride_battery", label: "INSERT: inside the battery, the chips glowing, the lamp lit far off (CHEMICAL POTENTIAL pops)", away: 1, render: (t) => inside(t, { closed: 1, lit: 1 }) + HUD(t) },
  /* CONCEPT food and fuels */
  { t0: kwCut("r103d", "r104", "kwchem"), kind: "INS", subj: ["fuels"], scene: "ride_battery", label: "INSERT: three picture chips float by: FOOD, PETROL, NATURAL GAS: DO THEY STORE ENERGY TOO?", away: 1, render: (t) => shotFuels(t, { ask: ["rfood", "DO THEY STORE ENERGY TOO?"] }) + HUD(t) },
  rCU("r104", "r104b", "pip", "sits-guess", "petrol at the pump", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 759, pic: objPic((t) => TF(60, 0, .8, car707(t, { pump: 1 })), "#DDF0FF", 1), pre: "thinking", post: "thinking", over: chipOver("rsits", "PETROL JUST SITS THERE: MAYBE NOT?", 36, "#fff", GREY) }),
  { t0: gapCut("r104b", "r104c"), kind: "INS", subj: ["car"], scene: "ride_battery", label: "INSERT: a car fills up and drives off along a road (VROOM!): WHAT DOES THE PETROL LET IT DO?", away: 1, render: (t) => shotCar(t) + HUD(t) },
  rCU("r104c", "r104d", "momo", "go-play", "a pupil playing", { g0: "#5A1E36", g1: "#7A2E4E", seed: 761, pic: objPic((t) => foodPic707(t), "#FFE6D2", .9), pre: "surprised", post: "cheer", over: chipOver2(["rgo", "PETROL: THE CAR GOES!", 40, P.sun], ["rplay", "FOOD: JUMPING AND PLAYING!", 38, "#fff", "#1F8A4C"]) }),
  rCU("r104d", "r104e", "pip", "stove", "a gas stove cooking", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 763, pic: objPic((t) => TF(0, 60, 1, stove707(t)), "#FFF3DC", 1), pre: "surprised", post: "cheer", over: chipOver2(["rstove", "NATURAL GAS COOKS FOOD", 40, "#fff", "#2F6FD6"], ["rall", "THEY ALL STORE ENERGY!", 42, P.sun]) }),
  { t0: gapCut("r104e", "r104f"), kind: "INS", subj: ["fuels-named"], scene: "ride_battery", label: "INSERT: the three chips again: PETROL + NATURAL GAS = FUELS; WHERE IS THEIR ENERGY STORED?", away: 1, render: (t) => shotFuels(t, { fuels: 1, ask: ["rfuels", "WHERE IS THEIR ENERGY STORED?"] }) + HUD(t) },
  rCU("r104f", "r104g", "basil", "in-chemicals", "the chemical chips", { g0: "#123A2C", g1: "#1E5A44", seed: 765, pic: chemPic, pbg: "#2A1E4A", pre: "thinking", post: "arms_crossed", over: chipOver2(["rlist", "BATTERIES, FOOD, FUELS", 42, "#fff", "#2B2147"], ["rinchem", "ENERGY IN CHEMICALS", 44, P.sun]) }),
  { t0: gapCut("r104g", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "battery-in"], scene: "ride_battery", label: "MEDIUM: the trio wave goodbye among the chips; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWaveIn(t) + HUD(t) },
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWaveIn(t, { bare: 1 }), dst: shotBackSize, from: [400, 880], scene: "ride_battery", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size by the bench` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "bench-back"], scene: "ride_battery", label: "WIDE: back to size: the trio by the battery circuit", render: (t) => shotBackSize(t) + HUD(t) },
];
