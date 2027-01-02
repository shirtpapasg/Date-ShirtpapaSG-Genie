// s1.js: P4 EP2 Explained "Plant System: Where Does a Plant Get Its Food?" (30 Nov 2026): THE COLD OPEN (an HDB corridor by day; Basil
// presses a biscuit into the soil of his potted sweet basil plant by his door, in the shade (his plain POINTING painting, leaning in, the
// biscuit in his paw); WHERE DOES A PLANT GET ITS FOOD? and SQUISH! from the first frame; "Lunch for my basil plant! It eats from the soil,
// so... one biscuit!"; Pip and Momo have come in (a cut: no walk poses); Pip: "Basil, what are you doing?"; Momo doubts; Pip: thirsty?;
// Heart arrives: the welcome + "Let's investigate!"), THE PICK (1 IT MAKES ITS OWN, 2 FROM THE SOIL, 3 THE WATER WE GIVE IT), THE LOCK-IN
// and THE PICKS (Momo 1, Basil 2, Pip 3).
// HOW BASIL HOLDS THE BISCUIT (plain paintings only, as EP20-22 and EP1's held props): his POINTING painting's curled fingers (sprite px 575,
// 262 of spr/basil_pointing.png) hold the biscuit, drawn inside the painting's own transform (lib.js buddy0 o.held, ep02art.js
// heldBiscuit02), so it moves with him; he LEANS in (the painting tilted 16 degrees, rocking 3 degrees: pressing) with the biscuit at the
// soil, and a lump of soil and the pot's rim are drawn again in front of it, so it reads as pushed in. Placed from the biscuit's point
// (basilPress below), never by eye.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP1 Explained's s1.js; the corridor, the plant, the pot and the props are ep02art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// Basil pressing the biscuit in: his pointing painting leant in by `lean` degrees, rocking a little (a press), the biscuit (sprite px 590, 292)
// placed AT the target point (tx, ty); returns the cast
const BSPR = { ax: 337.0, ay: 611.2, bh: 593.2, bis: [596, 300] };
function basilPress(tx, ty, h, t, o = {}) { const lean = o.lean === undefined ? 16 : o.lean, s0 = h * (SIZE_K.basil || 1) / BSPR.bh, a = lean * Math.PI / 180, vx = (BSPR.bis[0] - BSPR.ax) * s0, vy = (BSPR.bis[1] - BSPR.ay) * s0;
  const fx = tx - (vx * Math.cos(a) - vy * Math.sin(a)), fy = ty - (vx * Math.sin(a) + vy * Math.cos(a)), rock = o.still ? 0 : 3 * Math.max(0, Math.sin(t * 5.2));
  return stageCast("basil", fx, fy, h, t, { poses: [[0, "pointing"]], held: heldBiscuit02(o), keepPose: true, noreact: true, look: lean + rock, ...o.cast }); }
// the soil lump and the pot's rim drawn again IN FRONT of the biscuit (pot local units, origin = the pot's base): the biscuit reads pushed in
const potFront02 = (bx) => `<path d="M${bx - 70} ${-POTH + 4} Q${bx - 34} ${-POTH - 16} ${bx} ${-POTH - 6} Q${bx + 36} ${-POTH - 18} ${bx + 72} ${-POTH + 2} Q${bx} ${-POTH + 22} ${bx - 70} ${-POTH + 4}Z" fill="#5A3D25"/>`
  + [[-44, -4], [32, -10], [-14, -12], [56, -2]].map(([x, y]) => `<circle cx="${bx + x}" cy="${-POTH + y}" r="8" fill="#3A2616"/>`).join("") + potLip02();
// the pot at (px, py) scale k with Basil pressing the biscuit at local x = bx of the soil
function pressGroup(t, px, py, k, h, bx = -100, o = {}) { const tx = px + k * bx, ty = py + k * (-POTH - 2);
  return TF(px, py, k, potPlant02(t, {})) + basilPress(tx, ty, h, t, o) + TF(px, py, k, potFront02(bx)); }

/* ---------------------------------------------------------------- THE HDB CORRIDOR (BG.cor02; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const corW = () => stageBG("cor02", [960, 540], 1, [960, 540]);
// the close shots' background: the corridor, blurred (depth of field), centred on world point (wx, wy)
const corCU = (wx, wy = 880, z = 2.0, blur = 6) => stageBG("cor02", [wx, wy], z, [960, 560], { blur });
// the corridor wide: the pot by door 1 in the shade, Basil pressing the biscuit in (o.press) or standing (o.bp); Pip and Momo at the right
function corWide(t, o = {}) { let s = corW(); const [px, py] = o.pot || POT_SHADE, k = .72;
  if (o.press) s += pressGroup(t, px, py, k, 360, -100);
  else { s += TF(px, py, k, potPlant02(t, { biscuit: o.noBiscuit ? 0 : [-100, 1] })); s += stageCast("basil", o.bx || 330, 1062, 360, t, { poses: o.bp || [[0, "sit"]], look: 3, jump: o.bj || [], ...(o.bo || {}) }); }
  if (o.packet !== false) s += TF(o.pkx || 900, 1050, .7, packet02());
  if (o.pip !== 0) s += stageCast("pip", o.px || 1290, 1066, 330, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1580, 1070, 340, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the corridor by door 1 (blurred); the pot big; Basil leaning in, pressing the biscuit into the soil; the open
// packet beside it; WHERE DOES A PLANT / GET ITS FOOD? slammed in by frame 0, SQUISH! in the air from frame 0
function openFirst(t) { return corCU(560, 900, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>` + pressGroup(t, 1110, 1040, 1.02, 600, -104) + TF(1560, 1050, 1.0, packet02()); }
const hookBig = (t) => slamV2("WHERE DOES A PLANT", 96, 66, "#fff", clamp((t + .25) / .3), 1350) + slamV2("GET ITS FOOD?", 204, 92, P.sun, clamp((t + .15) / .3), 1350);
const hookWords = () => T(960, 80, "WHERE DOES A PLANT GET ITS FOOD?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil presses a biscuit into the soil of his basil plant; the big words and SQUISH! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "plant-biscuit"], scene: "hook", label: "INSERT (the first frame): an HDB corridor by day; Basil presses a biscuit into the soil of his potted basil plant; WHERE DOES A PLANT GET ITS FOOD?, SQUISH!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1430, 700, "SQUISH!", { size: 62, d: 2.2, rot: 7 }) + sfxWord(t, MK("obiscuit") - .1, 1430, 700, "SQUISH!", { size: 70, d: 1.2, rot: -6 })
      + say("o001", 440, 330, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil still pressing the biscuit in */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "plant"], scene: "hook", label: "WIDE: Pip and Momo have come in; Basil still pressing the biscuit into the soil",
    render: (t) => corWide(t, { press: 1, pp: [[0, "pointing"], [LB("o002") + .2, "sit"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 1300, 380, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo doubts (her thinking painting) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo doubts: A biscuit? Do plants even eat biscuits?",
    render: (t) => corCU(1500, 900, 2.0, 6) + stageCast("momo", 1300, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o003", 620, 360, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip puzzled (surprised, then thinking) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip puzzled: Hmm... maybe it's thirsty, not hungry?",
    render: (t) => corCU(1250, 900, 2.0, 6) + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "surprised"], [MK("othirsty") - .3, "thinking"]] }) + say("o004", 1300, 380, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the pot; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "plant"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the basil plant in the corridor",
    render: (t) => { const w0 = LA("h005") + .05; return corWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .8)], pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 IT MAKES ITS OWN, 2 FROM THE SOIL, 3 THE WATER WE GIVE IT (ep02art.js cardPic02)
const FIXLAB3 = [["IT MAKES", "ITS OWN"], ["FROM", "THE SOIL"], ["THE WATER", "WE GIVE IT"]];
function x2fixCard(t, n, o = {}) { const col = ["#3FA34D", "#8A5A2B", "#2F7FD0"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -70)">${cardPic02(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Where does its food come from?";
// 7 MEDIUM: the basil plant in its pot, the biscuit half-buried in its soil, a "?" over it; Basil beside it (thinking)
function shotPlantQ(t) { const px = 1060, py = 1030, k = 1.05;
  return corCU(700, 900, 2.2, 6) + `<rect width="1920" height="1080" fill="#FFF3E2" opacity=".2"/>` + TF(px, py, k, potPlant02(t, { biscuit: [-100, 1] }))
    + stageCast("basil", 480, 1060, 560, t, { poses: [[0, "thinking"]], look: 3 })
    + chipA(t, MK("lneeds") - .1, 1560, 520, "it NEEDS FOOD", 46, P.sun)
    + (t >= MK("lwhere") - .1 ? TF(1440, 330, spring(t, MK("lwhere") - .1, .45), T(0, 70, "?", 220, P.sun, { x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : ""); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: the basil plant, the biscuit half-buried, a ? */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["plant-biscuit", "basil"], scene: "pick", label: "MEDIUM: the basil plant in its pot, the biscuit half-buried in the soil, a ? over the plant; Basil beside it", render: (t) => shotPlantQ(t) + HUD(t) },
  /* 8 INSERT: the three cards in a row, 1 and 2 lighting as they are read */
  { t0: gapCut("l102", "l103", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 IT MAKES ITS OWN, 2 FROM THE SOIL, 3 THE WATER WE GIVE IT), 1 and 2 lighting as they are read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, 1e9][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 640, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 640 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: card 3 lights up, big, beside the other two (small, at the left) */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["card3"], scene: "pick", label: "INSERT: card 3 (THE WATER WE GIVE IT) lights up, big, the other two small beside it",
    render: (t) => plainBackdrop({ c0: "#E8F2FF", c1: "#9CC3EC" }) + TF(330, 400, .5, x2fixCard(t, 1)) + TF(330, 800, .5, x2fixCard(t, 2)) + TF(1150, 600, 1.25, x2fixCard(t, 3, { glow: t >= MK("c3") - .1 ? .9 : 0 })) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 560, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (from the soil: his cold-open idea)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("p102") - 1.2, "arms_crossed"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (the water we give it: plants drink water all day)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("pip", 1240, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("p103") - 1.0, "arms_crossed"]] }) + say("p103", 700, 300, t, { maxW: 760 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the basil plant, the biscuit in its soil
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#EAF4FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 190, .5, potPlant02(t, { biscuit: [-100, 1] }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 1)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
