// s1.js: P5 EP27 Explained "One Bulb Out: Series, Parallel, Household Circuits | Why Didn't the Whole Flat Go Dark?" (10 Dec 2026): THE
// COLD OPEN (the void deck Help Desk: one eye bulb of Momo's cardboard toy robot has just fused; the robot stands on the desk, its face turned
// away from us, and Momo has propped up her SUPER EYE SHOW card in front of it; behind her the wall screen shows the HDB flat cut-away at
// night, its kitchen bulb out and the rest lit; WHY DIDN'T THE WHOLE FLAT GO DARK? and PING! from the first frame; Basil and Pip have come in
// (a cut: no walk poses); Basil: Momo, what are you doing?; Pip: its own bulb is fine, it just stays the same?; Heart arrives), THE PICK (the
// robot with its two lit eye bulbs and the series loop drawn over it (SERIES pops); the robot's head close: one eye's filament snaps (FUSES
// pops), THE OTHER EYE? covers the other eye; 1 IT GOES OUT, 2 IT STAYS LIT, 3 IT GETS BRIGHTER), THE LOCK-IN and THE PICKS (Pip 2, Momo 3,
// Basil 1).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP24 Explained's s1.js (its helpers, the lock-in card and the score bar) and P5 EP14's Help Desk (desk514 on vdv2); the robot,
// the show card, the flat and the screen are p5e27art.js.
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

/* ---------------------------------------------------------------- THE VOID DECK HELP DESK (BG.vdv2; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const deskStrip = (y) => `<rect x="0" y="${y - 8}" width="1920" height="${1088 - y}" fill="#E9E2D3"/><path d="M0 ${y - 8} H1920" stroke="#A39B8C" stroke-width="6"/><rect x="0" y="${y + 40}" width="1920" height="${Math.max(0, 1040 - y)}" fill="#2E8C85"/><path d="M0 ${y + 40} H1920" stroke="${P.ink}" stroke-width="5"/>`;
const DK = { x: 960, y: 740, k: 1.25 };                    // the desk (desk514: deskV3 with the plain SCIENCE HELP DESK sign); its top at DK.y
const deskTop = DK.y + 6;
const SCRW = { x: 1500, y: 330, k: .45 };                  // the wall screen (the flat at night) in the Help Desk wide
// the robot on the desk (o.front: facing us, as in the payoff; else its back) and the SUPER EYE SHOW card propped in front of it
function deskWorld(t, o = {}) { return TF(SCRW.x, SCRW.y, SCRW.k, screen527(t, {})) + TF(DK.x, DK.y, DK.k, desk514(t, {}))
    + TF(1030, deskTop, .36, o.front ? robot527(t, { eyes: o.eyes || [0, 1], fused: o.fused || [0, 0] }) : robot527(t, { back: 1 })) + (o.front ? "" : TF(1210, deskTop + 4, .42, showCard527(t))); }
const deskW = () => stageBG("vdv2", [960, 540], 1, [960, 540]);
const deskCU = (wx, wy = 640, z = 2.0, blur = 6, o = {}) => stageBG("vdv2", [wx, wy], z, [960, 560], { blur });
// the Help Desk wide: Pip on the desk top at the left of the robot, Momo on the floor at the left, Basil on the floor at the right
function deskWide(t, o = {}) { let s = deskW() + deskWorld(t, o);
  if (o.pip !== 0) s += stageCast("pip", o.px || 760, deskTop, 230, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 420, 1046, 360, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1610, 1046, 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the void deck soft behind; the desk top along the bottom; the robot big on the desk, its back to us; the
// SUPER EYE SHOW card propped in front of it; the wall screen with the flat (kitchen dark); Momo big at the left; WHY DIDN'T THE WHOLE / FLAT GO DARK?
const OS = 950;
function openFirst(t) { return deskCU(980, 560, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>` + TF(1630, 500, .56, screen527(t, {})) + deskStrip(OS)
    + TF(1120, OS, .8, robot527(t, { back: 1 })) + TF(1440, OS + 30, .78, showCard527(t))
    + stageCast("momo", 450, 1110, 660, t, { look: 2, poses: [[0, "sit"]] }); }
const hookBig = (t) => slamV2("WHY DIDN'T THE WHOLE", 104, 70, "#fff", clamp((t + .25) / .3), 1150) + slamV2("FLAT GO DARK?", 208, 86, P.sun, clamp((t + .15) / .3), 1150);
const hookWords = () => T(960, 70, "WHY DIDN'T THE WHOLE FLAT GO DARK?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo big by her robot (its back to us) and the SUPER EYE SHOW card; the flat on the screen; the big words; PING! */
  { t0: 0, kind: "INS", subj: ["momo", "robot"], scene: "hook", label: "INSERT (the first frame): the void deck Help Desk: Momo props up a SUPER EYE SHOW card in front of her cardboard toy robot (its face turned away from us), one eye bulb just fused; the HDB flat cut-away on the screen behind, its kitchen bulb out and the rest lit; WHY DIDN'T THE WHOLE FLAT GO DARK? (PING!)",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .15, 1290, 470, "PING!", { size: 58, d: 1.6, rot: -8 }) + say("o001", 900, 400, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Basil and Pip have come in (a cut: no walk or run poses); Momo by the desk, the robot and the card on it */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "help-desk"], scene: "hook", label: "WIDE: the void deck Help Desk: Basil and Pip have come in; Momo busy with the robot and the show card on the desk, the flat on the screen; Basil: Momo, what are you doing?",
    render: (t) => deskWide(t, { pp: [[0, "surprised"]], mp: [[0, "pointing"]], bp: [[0, "thinking"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]] }) + hookWords() + say("o002", 1340, 520, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (thinking: stays the same?), the robot's head in a round panel beside him: the fused eye, the other eye lit as before (his idea) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip", "robot-head"], scene: "hook", label: "CLOSE-UP: Pip: Um... its own bulb is fine. It just stays the same? (thinking; his idea in a round panel: the other eye lit as before; goggles whole)",
    render: (t) => softGround("#1E3A6A", "#2E5490", 31) + roundPanel(1380, 660, 270, `<rect x="1110" y="390" width="540" height="540" fill="#E6EEF8"/>` + TF(1380, 650, .8, cardPic527(t, 2)), "#E6EEF8", "op527")
      + T(1380, 1000, "STAYS THE SAME?", 44, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })
      + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 1080, 160, t, { maxW: 560 }) + LOGO(t) },
  /* 4 WIDE (the welcome): the trio at the Help Desk; Heart arrives (they wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "help-desk"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk, the robot and the flat on the screen (Heart's welcome)",
    render: (t) => { const w0 = LA("h005") + .05; return deskWide(t, { pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], mo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["IT GOES", "OUT"], ["IT STAYS", "LIT"], ["IT GETS", "BRIGHTER"]];
const CARDC = ["#C2410C", "#1F5FA8", "#7A3FB8"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic527(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// 12 Dec: the cards sway a little (they used to sit still)
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + 4 * Math.sin(t * 1.7 + n * 2.1), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }), 1.1 * Math.sin(t * 1.3 + n * 1.9))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };
const QTXT = "What happens to the other eye?";
// 6 INSERT: Momo's toy robot big on a cream ground, both eyes lit, the series loop drawn over it (the battery in its chest, one loop through
// both eyes), dashes running round: TWO EYE BULBS, IN SERIES, ONE LOOP (SERIES pops at the right)
const PR = { x: 820, y: 1010, k: 1.42 };
function shotPickRobot(t) { const X = (x) => PR.x + x * PR.k, Y = (y) => PR.y + y * PR.k, lp = clamp((t - MK("kwseries") + .3) / .6);
  return softGround("#FFF4E0", "#FFFFFF", 61) + TF(PR.x, PR.y, PR.k, robot527(t, { loop: lp > .02 ? 1 : 0, flow: lp, eyes: [1, 1] }))
    + leadA(t, MK("leyes") - .1, X(150), Y(-560), X(80), Y(-490)) + chipA(t, MK("leyes") - .1, X(300), Y(-600), "TWO EYE BULBS", 44, "#fff", "#8A5A1E")
    + chipA(t, MK("kwseries") + 2.4, X(330), Y(-200), "ONE LOOP", 46, "#fff", "#C2410C") + chipA(t, LA("l102") + .2, 380, 300, "MOMO'S ROBOT", 42, P.sun); }
// 7 INSERT: the robot's head close on a deep navy ground: both eyes lit; on "fuses" the left eye's thin filament snaps (a small gap in it,
// ringed in red) and that eye goes dark; a big "?" covers the other eye: THE OTHER EYE? (the question on screen; FUSES pops)
const PH = { x: 760, y: 600, k: 2.5 };
function shotFuse(t) { const f0 = MK("kwfuses") - .05, fz = clamp((t - f0) / .45), q = spring(t, f0 + .5, .4), [ex, ey] = RH527.eyes[0], gx = PH.x + ex * PH.k, gy = PH.y + (ey + 6) * PH.k;
  return softGround("#18224A", "#26346A", 71) + TF(PH.x, PH.y, PH.k, robotHead527(t, { eyes: [1 - fz, 1], fused: [fz, 0] }))
    + LAB(redTrace(ringTrace(gx, gy, 66), clamp((t - MK("lbreak") + .1) / .5), 8)) + chipA(t, MK("lfil") - .1, 360, 920, "THIN FILAMENT", 46, "#fff", "#8A5A1E")
    + (q > .02 ? TF(PH.x + RH527.eyes[1][0] * PH.k, PH.y + RH527.eyes[1][1] * PH.k, q, `<circle r="120" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/>` + T(0, 52, "?", 150, P.ink)) : "")
    + chipA(t, f0 + .6, 1500, 840, "THE OTHER EYE?", 54, "#fff", "#7A3FB8"); }
const SH_PICK = () => [
  /* 5 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 6 INSERT: the robot, two lit eye bulbs, the series loop over it (SERIES pops) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["robot-series"], scene: "pick", label: "INSERT: Momo's cardboard toy robot, two lit bulb eyes, a series overlay: one loop from a battery in its chest through both eyes: TWO EYE BULBS, ONE LOOP (SERIES pops)", render: (t) => shotPickRobot(t) + HUD(t) },
  /* 7 INSERT: one eye bulb close: its filament snaps (FUSES pops); THE OTHER EYE? */
  { t0: kwCut("l102", "l103", "kwseries"), kind: "INS", subj: ["eye-fuses"], scene: "pick", label: "INSERT: the robot's head close: one eye bulb's thin filament snaps, a small gap in it (ringed in red), that eye dark; a ? covers the other eye: THE OTHER EYE? (FUSES pops)", render: (t) => shotFuse(t) + HUD(t) },
  /* 8 INSERT: the three cards, each lighting as it is read */
  { t0: kwCut("l103", "l104", "kwfuses"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 IT GOES OUT, 2 IT STAYS LIT, 3 IT GETS BRIGHTER), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 520, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 520 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3); Pip says his (it stays lit)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "cheer"], [SCN.picks.t0 + 1.4, "pointing"]], look: -3 }) + say("p101", 1200, 560, t, { maxW: 560 }) + HUD(t) },
  /* 12 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (brighter: it gets the other eye's share!)",
    render: (t) => softGround("#6A2A7A", "#8A4A9A", 131) + TF(1560, 700, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 1 (it goes out: one path, one gap. Obviously.)",
    render: (t) => softGround("#8A3A1E", "#B0583A", 141) + TF(360, 720, .55, x2fixCard(t, 1)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the robot head and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic527(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 1). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
