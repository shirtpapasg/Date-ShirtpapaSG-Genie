// s1.js: P6 EP4 Explained "Starch and the Iodine Test: Blue-Black, Light | Can a Leaf Prove It Made Food? | P6 EP4" (10 Dec 2026):
// THE COLD OPEN (the classroom windowsill by day: Pip, sitting on the sill beside a potted plant, has just clipped a strip of black paper over
// the middle of one leaf, like a little sunhat (CLIP!): "A sunhat for this leaf! Um... shade helps it make more food."; CAN A LEAF PROVE IT MADE
// FOOD? from the first frame; Momo and Basil have come in (a cut: no walk poses); Momo: Pip, what are you doing?; Basil (a claw on his chin):
// leaves love light. I think.; Momo: will the whole leaf still make food?; Heart arrives), THE PICK (a plant kept in a dark cupboard for two
// days: NO STARCH; one leaf half covered with black paper under a bright lamp all day; a dropper of iodine solution over the leaf: WHICH PART
// TURNS BLUE-BLACK?; 1 THE COVERED PART, 2 THE WHOLE LEAF, 3 ONLY THE UNCOVERED PARTS), THE LOCK-IN and THE PICKS (Pip 1, Momo 2, Basil 3).
// No key word is said in the cold open (the first, STARCH, pops in the pick: l102).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Pip holds nothing (the buddies wear and hold no items: noitems.js): the black paper is part of the plant's art (plant604 o.band), clipped on
// with CLIP! at the first frame and unclipped in the payoff.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines.
// Built on P6 EP3 Explained's s1.js (its helpers, the lock-in card and the score bar); the classroom is P5 EP6's (BG.class56, cupboard56); the
// plant, the paper, the lamp, the clock, the dropper and the card pictures are p6e04art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
// a cut after a line with a key-word pop: late enough for the pop to hold 2.0 s and land on the shelf first, still before the next line
const kwCut = (a, b, mk) => Math.min(LA(b) - .04, Math.max(gapCut(a, b), MK(mk) - .05 + KWHOLD + .5 + .1));
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
/* fix pass (teacher: every chip 40 px inside the frame): a chip is kept whole inside the margin, whatever x, y it was given */
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => { if (t < t0) return ""; const hw = (tw(txt, size, 700) + size * 1.5) / 2, hh = size * 1.75 / 2;
  return LAB(TF(clamp(x, 40 + hw, 1880 - hw), clamp(y, 40 + hh, 1040 - hh), spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 }))); };
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h604(i, seed) * 1650)}" cy="${n2(120 + h604(i, seed + 1) * 840)}" r="${n2(70 + 60 * h604(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE CLASSROOM WINDOWSILL (BG.class56) ---------------------------------------------------------------- */
// the classroom through a camera: world point c at screen sp, zoom z; the potted plant is a world prop drawn through the same camera
const cls = (c, z, sp, o = {}) => stageBG("class56", c, z, sp, o);
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };
/* fix pass 12 Dec (audit: the Sun in the window was a flat icon): a textured, glowing Sun (sunTex604) over the window's Sun (P5 EP6's outside56:
   at the window's x + .84 w, y + .16 h), kept inside the window's upper panes; drawn only where the room is sharp (not the blurred backdrops) */
const winSun = (c, z, sp, t) => { const W = WIN56, k = stageCam(c, z, sp)[0], [x, y] = W2S(c, z, sp, W.x + W.w * .84, W.y + W.h * .16), [x0, y0] = W2S(c, z, sp, W.x + 13, W.y + 13), [x1, y1] = W2S(c, z, sp, W.x + W.w - 13, W.y + W.h * .42);
  return `<clipPath id="wsun604"><rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(x1 - x0)}" height="${n2(y1 - y0)}"/></clipPath><g clip-path="url(#wsun604)">${sunTex604(x, y, W.h * .09 / .8 * k, t, { halo: .4 })}</g>`; };   // a world point -> the screen, through the same (clamped) camera as stageBG
// the potted plant on the sill (o: plant604's options)
const cProps = (c, z, sp, t, o = {}) => stageFG(stageCam(c, z, sp), TF(POT604[0], POT604[1], 1, plant604(t, o)));
// the paper strip: on (band 1) from the first frames of the cold open; CLIP! at the first frame
const BANDON = (t) => clamp(.9 + t / .25);
const PIPH = 290;   // Pip sitting on the sill (world height)
// where the others stand on the classroom floor (world): Basil and Momo have come in at the left
const BASW = [600, 1012], MOMW = [840, 1016];

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): close on Pip on the windowsill and the potted plant, the black paper strip clipped over the middle of the
// leaf held out toward him; CAN A LEAF / PROVE IT MADE FOOD? big at the top; CLIP! by the paper
const OPC = [1380, 640], OPZ = 1.7, OPS = [960, 600];
function openFirst(t) { const [x, y] = W2S(OPC, OPZ, OPS, ...PIPS604);
  return cls(OPC, OPZ, OPS) + winSun(OPC, OPZ, OPS, t) + cProps(OPC, OPZ, OPS, t, { band: BANDON(t) }) + stageCast("pip", x, y, PIPH * OPZ, t, { poses: [[0, "pointing"], [LA("o001") - .15, "sit"]], look: 3, noreact: true }); }
const paperScr = (c, z, sp) => { const [mx, my] = leafMid604(1); return W2S(c, z, sp, POT604[0] + mx, POT604[1] + my); };
const hookBig = (t) => slamV2("CAN A LEAF", 112, 84, "#fff", clamp((t + .25) / .3), 700) + slamV2("PROVE IT MADE FOOD?", 222, 88, P.sun, clamp((t + .15) / .3), 700);
/* fix pass (teacher: every word 40 px inside the frame): the top question, hook words, lock-in cards and LOCK IT IN! moved in from the edges */
const hookWords = () => T(960, 92, "CAN A LEAF PROVE IT MADE FOOD?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the classroom wide: Pip on the sill by the plant (the paper on its leaf), Basil and Momo on the floor at the left
const WIDEC = [960, 640], WIDEZ = 1, WIDES = [960, 640];
function classWide(t, o = {}) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w);
  let s = cls(WIDEC, WIDEZ, WIDES) + winSun(WIDEC, WIDEZ, WIDES, t) + cProps(WIDEC, WIDEZ, WIDES, t, o.plant || { band: 1 });
  s += stageCast("pip", ...P0(o.pipw || PIPS604), PIPH, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  s += stageCast("basil", ...P0(o.basw || BASW), 380, t, { poses: o.bp || [[0, "sit"]], look: 3, ...(o.bo || {}) });
  s += stageCast("momo", ...P0(o.momw || MOMW), 370, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  return s; }
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip on the windowsill by the potted plant, the black paper strip just clipped over the middle of a leaf (CLIP!); the big words */
  { t0: 0, kind: "INS", subj: ["pip", "plant"], scene: "hook", label: "INSERT (the first frame): the classroom windowsill: Pip clips a strip of black paper over the middle of a leaf on a potted plant, like a little sunhat (CLIP!): A sunhat for this leaf! Um... shade helps it make more food.; CAN A LEAF PROVE IT MADE FOOD?",
    render: (t) => { const [px, py] = paperScr(OPC, OPZ, OPS); return openFirst(t) + hookBig(t) + sfxWord(t, -.2, px + 40, py - 190, "CLIP!", { size: 70, d: 1.2, rot: -8 }) + say("o001", 1480, 420, t, { maxW: 560 }) + LOGO(t); } },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip on the sill by his plant */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "plant"], scene: "hook", label: "WIDE: the classroom: Momo and Basil have come in; Pip on the windowsill by the potted plant, the black paper on its leaf; Momo: Pip, what are you doing?",
    render: (t) => classWide(t, { pp: [[0, "sit"]], mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 760, 420, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (a claw on his chin: leaves love light), the sunny window in a round panel beside him (a deep green ground) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil", "window"], scene: "hook", label: "CLOSE-UP: Basil: Shade? Leaves love light. I think. (a claw on his chin; the sunny leaf in a round panel; a deep green ground)",
    render: (t) => softGround("#1E5A3A", "#3E8A5A", 31) + roundPanel(1400, 650, 280, `<rect x="1120" y="370" width="560" height="560" fill="#FFF6C8"/>` + sunTex604(1560, 470, 72, t, { halo: .5 }) /* fix pass: the Sun turns and glows (was a still disc) */ + TF(1360, 700, 1, leaf604(t, { L: 480, glow: .8, rays: .8 })), "#FFF6C8", "bc604")
      + stageCast("basil", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 1080, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (curious: the whole leaf?), the paper-banded leaf in a round panel beside her (a deep blue ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "leaf"], scene: "hook", label: "CLOSE-UP: Momo: Ooh, will the whole leaf still make food? (curious; the leaf with its paper sunhat in a round panel; a deep blue ground)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 41) + roundPanel(560, 650, 270, `<rect x="290" y="380" width="540" height="540" fill="#E6F2FF"/>` + TF(560, 660, 1, leaf604(t, { L: 470, band: 1 })), "#E6F2FF", "mc604")
      + stageCast("momo", 1340, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "surprised"]] }) + say("o004", 860, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the potted plant on the sill (another angle: closer, lower); Heart arrives (Momo and Basil wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "plant"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the potted plant on the windowsill (Momo and Basil wave; Pip by his plant)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1130, 800], z = 1.3, sp = [960, 640], P0 = (w) => W2S(c, z, sp, ...w);
      return cls(c, z, sp) + winSun(c, z, sp, t) + cProps(c, z, sp, t, { band: 1 }) + stageCast("pip", ...P0(PIPS604), PIPH * z, t, { poses: [[0, "sit"]], look: 3, jump: [[MK("hinv"), 10]] })
        + stageCast("basil", ...P0([BASW[0], BASW[1]]), 380 * z, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 })
        + stageCast("momo", ...P0([MOMW[0] + 20, MOMW[1]]), 370 * z, t, { poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: 3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["THE COVERED", "PART"], ["THE WHOLE", "LEAF"], ["ONLY THE", "UNCOVERED PARTS"]];
const CARDC = ["#5A4A8A", "#2E8A3A", "#2F6FD6"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -70) scale(.9)">${cardPic604(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// fix pass 12 Dec (audit: still answer cards): o.bob(n) a small up-and-down per card, o.shine(n) 0..1 a light sweeping across a card
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + (o.bob ? o.bob(n) : 0), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })
  + (o.shine && o.shine(n) > 0 && o.shine(n) < 1 ? `<clipPath id="shn${n}"><rect x="-230" y="-250" width="460" height="500" rx="34"/></clipPath><g clip-path="url(#shn${n})"><path d="M${n2(-420 + 840 * o.shine(n))} -260 l120 0 l-200 520 l-120 0Z" fill="#fff" opacity=".45"/></g>` : ""))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "Which part turns blue-black?";
// 7 INSERT: a dark ground: the plant in the open classroom cupboard, in the dark (dimmed); the clock runs round twice: DAY 1, DAY 2; NO STARCH
/* fix pass 12 Dec (audit: the clock turned 2 hours, the doors stood open "in the dark", the shot went still): the doors swing shut on "dark",
   the clock runs two whole days (its hour hand round four times, the face going day / night) while they are shut, and they swing open
   again on "no starch"; after that the clock ticks on and the plant breathes */
function shotDark(t) { const c0 = MK("ldark") - .25, c1 = MK("lno") - .55, u = clamp((t - c0 - .55) / (c1 - c0 - .6)),
    door = t < c1 ? 1 - eio(clamp((t - c0) / .5)) : eio(clamp((t - c1) / .55));
  return softGround("#15122A", "#262046", 71) + TF(640, 1010, 1, cupboard56({ open: door, inner: TF(0, 0, .5 * (1 + .015 * Math.sin(t * 1.6)), plant604(t, { dim: 1 })) }))
    + TF(1420, 470, .95, dayClock604(t, { u, after: Math.max(0, t - c1) })) + chipA(t, MK("ldark") - .1, 640, 150, "IN THE DARK", 46, "#fff", "#2B2147") + chipA(t, MK("lno") - .1, 1420, 740, "NO STARCH", 50, P.sun); }
// 8 INSERT: a warm cream ground: the leaf big, its middle band covered by black paper (clipped on as said), under a bright lamp: LIGHT ALL DAY
const LAMPX = [1640, 1000];
function shotLamp(t) { const b = clamp((t - MK("lpaper") + .15) / .35), on = .85 + .15 * pulse(t, MK("llight") - .1, .02, .6);   /* fix pass 12 Dec: the lamp is on from the start of the shot (it brightens on "light") */
  return softGround("#FFF4DA", "#FFFFFF", 81) + TF(760, 600, 1, leaf604(t, { L: 900, band: b, glow: .6 * on, rays: .7 * on }))
    + `<g transform="translate(${LAMPX[0]} ${LAMPX[1]}) scale(-1 1)">${lamp604(t, { beam: on, ang: 22, reach: 640, h: 620 })}</g>`
    + leadA(t, MK("lpaper") + .2, 760, 190, 760, 380) + chipA(t, MK("lpaper") + .2, 760, 170, "BLACK PAPER", 46, "#fff", "#2B2147") + chipA(t, MK("lday") - .1, 1480, 160, "LIGHT ALL DAY", 46, P.sun); }
// 9 INSERT: a pale blue ground: the leaf (the paper off, ready for the test) and a dropper of brown iodine solution over it, a drop falling
/* fix pass 12 Dec (audit: the boil-and-alcohol step was never shown): the three step tiles at the left: BOIL IN WATER, ALCOHOL: GREEN OUT
   (the leaf goes pale here, the green into the alcohol), ADD IODINE; then the drops fall on the pale leaf */
function shotDrop(t, o = {}) { const d = o.still ? 0 : ((t - LA("l104") - .4) % 1.8 + 1.8) % 1.8 / 1.4, t0 = gapCut("l103", "l104"),
    g = o.still ? 1 : eio(clamp((t - t0 - .75) / .8)), k = o.still ? [1, 1, 1] : [clamp((t - t0) / .3), clamp((t - t0 - .45) / .3), clamp((t - t0 - 1.5) / .3)],
    on = o.still ? 0 : t < t0 + .5 ? 1 : t < t0 + 1.6 ? 2 : 3;
  return softGround("#E6F0FF", "#FFFFFF", 91) + TF(1020, 650, 1, leaf604(t, { L: 760, pale: g })) + TF(1260, 480, 1, dropper604(t, { drop: g > .99 ? Math.min(1, d) : 0, fall: 190 }))
    + TF(215, 590, 1, prepSteps604(t, { k, on, g })); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the plant in the dark cupboard; the clock round twice (DAY 1, DAY 2); NO STARCH (STARCH pops) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cupboard", "clock"], scene: "pick", label: "INSERT: a potted plant in a dark cupboard, the clock running round twice: DAY 1, DAY 2; IN THE DARK, NO STARCH (STARCH pops)", render: (t) => shotDark(t) + HUD(t) },
  /* 8 INSERT: the leaf, its middle band covered by black paper, under a bright lamp */
  { t0: kwCut("l102", "l103", "kwstarch"), kind: "INS", subj: ["leaf-band", "lamp"], scene: "pick", label: "INSERT: the leaf, its middle band covered by black paper, under a bright lamp: BLACK PAPER, LIGHT ALL DAY", render: (t) => shotLamp(t) + HUD(t) },
  /* 9 INSERT: a dropper over the leaf (the paper off); the question on screen (IODINE SOLUTION and BLUE-BLACK pop) */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["leaf-dropper"], scene: "pick", label: "INSERT: a dropper of brown iodine solution over the leaf (the paper off); WHICH PART TURNS BLUE-BLACK? (IODINE SOLUTION and BLUE-BLACK pop)", render: (t) => shotDrop(t) + stageQ(t, QTXT) + HUD(t) },
  /* 10 INSERT: the three cards, each lighting as it is read */
  { t0: kwCut("l104", "l105", "kwblue"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE COVERED PART: the middle blue-black, 2 THE WHOLE LEAF: all blue-black, 3 ONLY THE UNCOVERED PARTS: the ends blue-black), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 11 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l105", "l106"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 12 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 13 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (the script's order); Pip says his */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3); Pip says his (the covered part: it had shade to work in)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "pointing"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "cheer"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 1240, 560, t, { maxW: 560 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (the whole leaf: it is one leaf, so all of it!)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 131) + TF(1560, 700, .55, x2fixCard(t, 2)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 15 CLOSE-UP: Basil (sure: obviously) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (only where the light got in. Obviously.)",
    render: (t) => softGround("#1E6B3A", "#3FA25A", 141) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "arms_crossed"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the leaf with its paper and the dropper
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV4"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV4)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic604(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 93, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 838, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1700, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 3). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
