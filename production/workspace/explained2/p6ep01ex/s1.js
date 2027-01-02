// s1.js: P6 EP1 Explained "Energy for Life: Life Processes, Sugar, Calories | Why Does a Mould Need Food?" (10 Dec 2026): THE COLD OPEN (the class
// SCIENCE CORNER by day: Pip on the sill counter lifts the bread out of the mould's covered dish with his tongs, the lid set down beside it, a
// pellet just dropped in the hamster's bowl (PLOP!), the hamster running on its wheel (WHIRR!): "Food for the hamster: it runs! None for the
// mould: it never moves!"; DOES A MOULD NEED FOOD? from the first frame; Momo and Basil have come in (a cut: no walk poses); Momo: Pip, what are
// you doing?; Basil: bread out means more room to spread; Momo: that mould keeps getting bigger!; Heart arrives), THE PICK (two covered dishes
// of the same mould, 1 g and 4 g of bread; a 4-DAY clock: WHICH MOULD COVERS MORE AREA?; 1 BOTH THE SAME, 2 THE 4 g DISH, 3 THE 1 g DISH),
// THE LOCK-IN and THE PICKS (Pip 1, Basil 3, Momo 2). No key word pops before the ZOOM IN!.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Pip's tongs are held only in his sitting (talking) painting (p6e01art.js heldTongs601), so he keeps them while he speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP21 Explained's s1.js (its helpers, the lock-in card and the score bar); the corner, the hamster and the dishes are p6e01art.js.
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
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE SCIENCE CORNER (BG.corner601) ---------------------------------------------------------------- */
// the props stand on the sill counter (world y SILL601): the cage, the mould's dish (its lid set down beside it), the potted plant (later)
const CAGEX = 1150, DISHX = 1540, PLANTX = 1420, PLANTK = .62, HPW = 300;           // HPW = Pip's height in the world, standing on the counter
const PIPX = DISHX + (TIP601[0] - 517.5) * HPW / 606.8 + 14;          // Pip stands so his tongs' tips are over the dish (flipped: facing left)
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen, through the same (clamped) camera as stageBG
const castW = (who, c, z, sp, wx, wy, wh, t, o = {}) => { const [x, y] = W2S(c, z, sp, wx, wy); return stageCast(who, x, y, wh * stageCam(c, z, sp)[0], t, o); };
const cornerProps = (t, o = {}) => o.plant ? TF(PLANTX, SILL601, PLANTK, potPlant02(t, {})) : TF(CAGEX, SILL601, 1, cage601(t, { mode: o.mode || "run", pellet: o.pellet === undefined ? -1 : o.pellet }))
  + TF(DISHX, SILL601 + 2, 1, dish601(t, { R: 104, lid: o.lid === undefined ? 0 : o.lid, fresh: !!o.fresh }));
const corner = (t, c, z, sp, o = {}) => stageBG("corner601", c, z, sp, { blur: o.blur, world: () => cornerProps(t, o) });
// Pip on the counter with his tongs (o.bread(t): the bread in the tips); always his sitting (talking) painting, so the tongs stay in his paw
const pipT = (t, c, z, sp, o = {}) => castW("pip", c, z, sp, PIPX, SILL601 + 4, HPW, t, { flip: true, look: -2, noreact: true, poses: [[0, "sit"]], held: heldTongs601({ bread: o.bread || (() => true) }), jump: o.jump || [] });

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the corner close: Pip lifting the bread out with his tongs, the dish, the cage (the hamster running, a pellet
// just in the bowl: PLOP!); DOES A MOULD / NEED FOOD?
const OPC = [1470, 600], OPZ = 1.7, OPS = [1000, 610];
const hookBig = (t) => slamV2("DOES A MOULD", 112, 84, "#fff", clamp((t + .25) / .3), 700) + slamV2("NEED FOOD?", 222, 96, P.sun, clamp((t + .15) / .3), 700);
const hookWords = () => T(700, 70, "DOES A MOULD NEED FOOD?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the corner wide: Pip at the dish on the counter; Momo and Basil on the floor in front (they have come in)
const WIDEC = [960, 600], WIDEZ = 1, WIDES = [960, 600];
function cornerWide(t, o = {}) { let s = corner(t, WIDEC, WIDEZ, WIDES);
  s += pipT(t, WIDEC, WIDEZ, WIDES);
  s += stageCast("momo", o.mx || 620, 1062, 360, t, { flip: false, look: 3, poses: o.mp || [[0, "sit"]], ...(o.mo || {}) });
  s += stageCast("basil", o.bx || 900, 1066, 380, t, { look: 3, poses: o.bp || [[0, "sit"]], ...(o.bo || {}) });
  return s; }
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip lifting the bread out with his tongs, the dish (lid beside it), the hamster on its wheel; the big words */
  { t0: 0, kind: "INS", subj: ["pip", "dish", "cage"], scene: "hook", label: "INSERT (the first frame): the class science corner: Pip lifts the bread out of the mould's covered dish with tongs (the lid set down beside it), a pellet just dropped in the hamster's bowl (PLOP!), the hamster running on its wheel; DOES A MOULD NEED FOOD?; Pip: Food for the hamster: it runs! None for the mould: it never moves!",
    render: (t) => corner(t, OPC, OPZ, OPS) + pipT(t, OPC, OPZ, OPS) + hookBig(t) + sfxWord(t, -.35, 560, 560, "PLOP!", { size: 60, d: 1.6, rot: -8 }) + sfxWord(t, 2.4, 330, 470, "WHIRR!", { size: 54, d: 1.4, rot: 6 })
      + say("o001", 760, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip busy at the dish on the counter */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "basil", "pip", "corner"], scene: "hook", label: "WIDE: the science corner: Momo and Basil have come in (already standing there); Pip busy at the dish with his tongs; Momo: Pip, what are you doing?",
    render: (t) => cornerWide(t, { mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 760, 520, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (sure: more room to spread), arms crossed, the corner soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: Bread out means more room to spread. Obviously. (arms crossed before and after; the science corner soft behind)",
    render: (t) => corner(t, [1300, 560], 1.6, [1180, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>`
      + stageCast("basil", 650, 1430, 1170, t, { look: 2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 1260, 300, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (curious, pointing: getting bigger!), the mould's dish from the top in a round panel beside her, its patch spreading (a teal ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "dish-top"], scene: "hook", label: "CLOSE-UP: Momo: Ooh, but that mould keeps getting bigger! (pointing; the dish from the top in a round panel, the patch spreading; a teal ground)",
    render: (t) => { const u = clamp((t - gapCut("o003", "o004") - .3) / 3.5);
      return softGround("#0F5A6A", "#1E7A86", 41) + roundPanel(1380, 640, 290, `<rect x="1090" y="350" width="580" height="580" fill="#F4FBFF"/>` + TF(1380, 640, .9, dishTop601(t, { grams: 1, r: lerp(34, 52, u) })), "#F4FBFF", "sp601")
        + stageCast("momo", 600, 1430, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "pointing"]] }) + say("o004", 1080, 160, t, { maxW: 560 }) + LOGO(t); } },
  /* 5 WIDE (the welcome): the trio at the science corner, another angle (lower, closer); Heart arrives (Momo and Basil wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["momo", "basil", "pip", "corner"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the science corner, the mould's dish and the hamster (Momo and Basil wave; Pip at the dish)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1200, 720], z = 1.25, sp = [1060, 640];
      return corner(t, c, z, sp) + pipT(t, c, z, sp, { jump: [[MK("hinv"), 10]] })
        + stageCast("momo", 420, 1075, 420, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 })
        + stageCast("basil", 760, 1080, 440, t, { poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: 3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["BOTH", "THE SAME"], ["THE 4 g", "DISH"], ["THE 1 g", "DISH"]];
const CARDC = ["#5A5470", "#1F7F74", "#C2410C"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic601(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "After four days, which mould covers more area?";
// 7 INSERT: two covered dishes of the same mould, from the top, side by side on a pale lab-bench ground: 1 g OF BREAD, 4 g OF BREAD
const DX2 = [560, 1260];
function shotTwoDishes(t, o = {}) { const t0 = o.t0 === undefined ? gapCut("l101", "l102") : o.t0;
  return softGround("#E6F4F1", "#FFFFFF", 71) + TF(DX2[0], 560, .78, dishTop601(t, { grams: 1, r: 40 })) + TF(DX2[1], 560, .78, dishTop601(t, { grams: 4, r: 40 }))
    + (o.bare ? "" : chipA(t, t0 + .3, 910, 170, "THE SAME MOULD", 46, "#fff", MLD601.d) + chipA(t, MK("lone") - .1, DX2[0], 900, "1 g OF BREAD", 50, P.sun) + chipA(t, MK("lfour") - .1, DX2[1], 900, "4 g OF BREAD", 50, P.sun)); }
// 8 INSERT: the 4-DAY clock over the two dishes (the patches kept the same: nothing gives the answer away); WHICH MOULD COVERS MORE AREA?
function shotClock(t) { const t0 = gapCut("l102", "l103"), u = clamp((t - t0 - .2) / 3.2), q = (x) => TF(x + 150, 380, 1 + .06 * Math.sin(t * 4), `<circle r="50" fill="${P.sun}" stroke="${P.ink}" stroke-width="7"/>` + T(0, 24, "?", 70, P.ink));
  return softGround("#EFE8FA", "#FFFFFF", 81) + TF(470, 600, .62, dishTop601(t, { grams: 1, r: 40 })) + TF(1450, 600, .62, dishTop601(t, { grams: 4, r: 40 })) + q(470) + q(1450)
    + TF(960, 480, 1.1, dayClock601(t, u)) + chipA(t, MK("larea") - .1, 960, 960, "WHICH MOULD COVERS MORE AREA?", 46, P.sun); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the two covered dishes, 1 g and 4 g */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["two-dishes"], scene: "pick", label: "INSERT: two covered Petri dishes side by side (from the top), the same small blue-green mould patch on bread in each: THE SAME MOULD, 1 g OF BREAD, 4 g OF BREAD", render: (t) => shotTwoDishes(t) + HUD(t) },
  /* 8 INSERT: the 4-DAY clock over the two dishes; the question on screen */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["clock", "dishes-q"], scene: "pick", label: "INSERT: a 4-DAY clock over the two dishes (DAY 1 to DAY 4): WHICH MOULD COVERS MORE AREA?", render: (t) => shotClock(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 BOTH THE SAME, 2 THE 4 g DISH, 3 THE 1 g DISH), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3); Pip says his (both the same: a mould never moves)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "cheer"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 760, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (the 1 g dish: less bread, more room to spread. Obviously.)",
    render: (t) => softGround("#8A3A1E", "#B0583A", 61) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 780, 300, t, { maxW: 600 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (the 4 g dish: a bigger lunch, a bigger mould!)",
    render: (t) => softGround("#15524A", "#2A7A6E", 71) + TF(1560, 700, .55, x2fixCard(t, 2)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "cheer"]] }) + say("p103", 1140, 300, t, { maxW: 620 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the two dishes and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic601(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
