// s1.js: P5 EP1 Explained "Reproduction: Why Do Living Things Reproduce?" (30 Nov 2026): THE COLD OPEN (the void deck Help Desk by day;
// Basil tips a big scoop of fish food over the class guppy tank, a cloud of flakes landing on the water, adult guppies below (his plain
// POINTING painting, the scoop in his paw); WHY DO LIVING THINGS REPRODUCE? and SHAKA-SHAKA! from the first frame; "Extra food for the
// guppies! More food, more guppies. Obviously."; Pip and Momo have come in (a cut: no walk poses); Pip: "Basil, what are you doing?"; Momo
// delighted (a guppy party!); Pip: can food turn into new guppies?; Heart arrives: the welcome + "Let's investigate!" (REPRODUCE pops)),
// THE PICK (eight deer, ten years, no young born: 1 THE SAME, 2 MORE, 3 FEWER AND FEWER), THE LOCK-IN and THE PICKS (Momo 1, Basil 2, Pip 3).
// HOW BASIL HOLDS THE SCOOP (plain paintings only, as EP20-22, P4 EP1 and EP2's held props): his POINTING painting's curled fingers (sprite
// px 578, 278 of spr/basil_pointing.png) hold the scoop's handle, drawn inside the painting's own transform (lib.js buddy0 o.held,
// p5e01art.js heldScoop51), so it moves with him; the scoop is tipped over the tank and shakes (SHAKA-SHAKA!), flakes pouring from its mouth
// onto the water. Placed from the scoop's mouth (basilScoop below), never by eye.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP2 Explained's s1.js; the tank, the scoop, the deer and the cards are p5e01art.js; the Help Desk is EP10's (vd3 + deskV3).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// Basil tipping the scoop: his pointing painting standing ON the desk top (feet at screen y feetY), the scoop's MOUTH placed AT the target point
// (tx, ty): his size is solved from the two (never by eye); returns the cast. o.pour (flakes falling), o.fallY (the water's screen y), o.shake
const BSPR = { ax: 337.0, ay: 611.2, bh: 593.2 };
function basilScoop(tx, ty, feetY, t, o = {}) { const [mx, my] = scoopMouth51(), s0 = (feetY - ty) / (BSPR.ay - my), h = s0 * BSPR.bh / (SIZE_K.basil || 1), fx = tx - (mx - BSPR.ax) * s0;
  const fallTo = o.fallY === undefined ? undefined : my + (o.fallY - ty) / s0;
  return stageCast("basil", fx, feetY, h, t, { poses: [[0, "pointing"]], held: heldScoop51({ pour: o.pour === undefined ? 1 : o.pour, shake: o.shake === undefined ? 1 : o.shake, fallTo }), keepPose: true, noreact: true, look: 0, ...o.cast }); }

/* ---------------------------------------------------------------- THE VOID DECK HELP DESK (BG.vd3, the desk as P4 EP10) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 };
const TANK = { x: 1000, y: 800, k: .55 };                     // the guppy tank on the desk (world vd3)
const TABLET = { x: 1190, y: 800, k: .5 };                 // the tablet on its stand (the ZOOM IN! scenes only)
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
const tankW = (t, o = {}) => TF(TANK.x, TANK.y, TANK.k, tank51(t, o));
// the Help Desk wide (world vd3, the camera as EP10): Basil behind the desk (scooping over the tank: o.scoop), Momo in front at the left,
// Pip in front at the right
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = stageBG("vd3", [960, 700], 1.3, [960, 600]);
  const tankTop = at([TANK.x - 30, TANK.y - 250 * TANK.k - 28]), deskY = at([0, DK.y + 4])[1];
  s += CAM(deskW(t), c[0], c[1], c[2]);
  if (o.scoop) s += basilScoop(tankTop[0], tankTop[1], deskY, t, { pour: o.pour, shake: o.shake, fallY: at([0, TANK.y + TANKWY51 * TANK.k])[1] });
  else if (o.pinch) { const FT = [604, 248], [tx, ty] = at([TANK.x - 40, TANK.y - 250 * TANK.k - 30]), s0 = (deskY - ty) / (BSPR.ay - FT[1]), h = s0 * BSPR.bh / (SIZE_K.basil || 1), wy = at([0, TANK.y + TANKWY51 * TANK.k])[1];
    s += stageCast("basil", tx - (FT[0] - BSPR.ax) * s0, deskY, h, t, { poses: [[0, "pointing"]], held: heldPinch51({ drop: o.pinch, fallTo: FT[1] + (wy - ty) / s0 }), keepPose: true, noreact: true, look: 0 }); }
  else { const [x, y] = at([o.bx || 720, DK.y + 4]); s += stageCast("basil", x, y, 385 * c[0], t, { poses: o.bp || [[0, "sit"]], look: 4, jump: o.bj || [] }); }
  s += CAM(tankW(t, { flakes: o.flakes === undefined ? 1 : o.flakes, pinch: o.pinch ? clamp((t - o.pinch - .5) / .3) : 0 }) + (o.tablet ? TF(TABLET.x, TABLET.y, TABLET.k, tablet51(t)) : ""), c[0], c[1], c[2]);
  if (o.momo !== 0) { const [x, y] = at([420, 1012]); s += stageCast("momo", x, y, 380 * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 }); }
  if (o.pip !== 0) { const [x, y] = at([1545, 1012]); s += stageCast("pip", x, y, 370 * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }
// a close shot's background: the void deck blurred, centred on world point (wx, wy); o.tank draws the tank (blurred) in the world
const deskCU = (wx, wy = 760, z = 2.0, blur = 6, o = {}) => stageBG("vd3", [wx, wy], z, [960, 560], { blur, world: o.tank ? (c) => deskW(0) + tankW(o.t || 0, { flakes: 1 }) : undefined });

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the Help Desk blurred; the desk top along the bottom; the tank big, flakes thick on the water; Basil at the
// left, the scoop's mouth over the water, flakes pouring (SHAKA-SHAKA!); WHY DO LIVING THINGS / REPRODUCE? slammed in by frame 0
const OPT = { x: 1260, y: 1002, k: 1.25 };
function openFirst(t) { const { x, y, k } = OPT;
  return deskCU(900, 760, 2.2, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/><rect x="0" y="${y - 8}" width="1920" height="90" fill="#E9E2D3"/><path d="M0 ${y - 8} H1920" stroke="#A39B8C" stroke-width="6"/>`
    + TF(x, y, k, tank51(t, { flakes: clamp(.45 + t / 4) }))
    + basilScoop(x - 90 * k, y - 250 * k - 40, y + 2, t, { fallY: y + TANKWY51 * k }); }
const hookBig = (t) => slamV2("WHY DO LIVING THINGS", 96, 66, "#fff", clamp((t + .25) / .3), 1180) + slamV2("REPRODUCE?", 206, 100, P.sun, clamp((t + .15) / .3), 1180);
const hookWords = () => T(960, 80, "WHY DO LIVING THINGS REPRODUCE?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil tips the big scoop over the guppy tank; the big words and SHAKA-SHAKA! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "tank-scoop"], scene: "hook", label: "INSERT (the first frame): the void deck Help Desk by day; Basil tips a big scoop of fish food over the class guppy tank; WHY DO LIVING THINGS REPRODUCE?, SHAKA-SHAKA!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1420, 470, "SHAKA-SHAKA!", { size: 46, d: 2.4, rot: 7 }) + sfxWord(t, MK("omore") - .1, 1420, 470, "SHAKA-SHAKA!", { size: 48, d: 1.4, rot: -6 })
      + say("o001", 560, 330, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil still scooping over the tank */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "tank"], scene: "hook", label: "WIDE: Pip and Momo have come in; Basil still tipping the big scoop over the tank",
    render: (t) => deskWide(t, { scoop: 1, pp: [[0, "pointing"], [LB("o002") + .2, "sit"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 1350, 330, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo delighted (a guppy party!) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo delighted: Ooh! A guppy party! More snacks, more friends!",
    render: (t) => deskCU(560, 760, 2.0, 6, { tank: 1, t }) + stageCast("momo", 1300, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "surprised"], [MK("oparty") + .1, "cheer"], [MK("oparty") + 1.3, "sit"]], achieved: true }) + say("o003", 620, 330, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip thinking (can food turn into new guppies?) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip thinking: Um... can food turn into new guppies?",
    render: (t) => deskCU(1300, 760, 2.0, 6, { tank: 1, t }) + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1300, 330, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the Help Desk, the tank between them; Heart arrives (REPRODUCE pops) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "tank"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk, the guppy tank between them (Heart's welcome)",
    render: (t) => { const w0 = LA("h005") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .8)], pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bj: [[MK("hinv"), 12]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 THE SAME, 2 MORE, 3 FEWER AND FEWER (p5e01art.js cardPic51)
const FIXLAB3 = [["THE SAME", ""], ["MORE", ""], ["FEWER AND", "FEWER"]];
function x2fixCard(t, n, o = {}) { const col = ["#2F7FD0", "#3FA34D", "#C2410C"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -70)">${cardPic51(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "After ten years: how many deer?";
// 7 INSERT: the reserve: eight deer on grass inside a fence (8 DEER), LOTS OF GRASS, the 10-YEAR clock running, NO YOUNG BORN
function shotReserveQ(t) { const yr = clamp((t - MK("lten") + .1) / 2.6) * 10;
  return reserve51(t) + herd51(t, 8, { sc: .82 }) + TF(250, 300, .95, yearClock51(yr))
    + chipA(t, MK("leight") - .1, 1450, 330, "8 DEER", 58, "#fff") + chipA(t, MK("lgrass") - .1, 1450, 450, "LOTS OF GRASS", 46, P.sun)
    + chipA(t, MK("lyoung") - .1, 1450, 570, "NO YOUNG BORN", 46, "#fff", "#C2410C"); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the reserve, eight deer, the 10-YEAR clock */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["reserve-8"], scene: "pick", label: "INSERT: the reserve: eight realistic deer on grass inside a fence, a 10-YEAR clock (NO YOUNG BORN)", render: (t) => shotReserveQ(t) + HUD(t) },
  /* 8 INSERT: the three cards in a row, each lighting as it is read */
  { t0: gapCut("l102", "l103", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE SAME, 2 MORE, 3 FEWER AND FEWER), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l103", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 560, 575, t, { maxW: 560 }) + HUD(t) },
  /* 12 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (more: his cold-open idea)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("p102") - 1.2, "arms_crossed"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (thinking it through) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (fewer and fewer: deer grow old)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("pip", 1240, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("p3um") || LA("p103") + 2.4, "thinking"], [LB("p103") - 1.0, "arms_crossed"]] }) + say("p103", 700, 300, t, { maxW: 760 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the reserve's deer
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0] - 330} ${RC[1] - 240}) scale(.34)">${reserve51(t)}${herd51(t, 8, { sc: .82 })}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 3)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
