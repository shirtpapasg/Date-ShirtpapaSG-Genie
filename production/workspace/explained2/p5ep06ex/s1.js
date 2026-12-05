// s1.js: P5 EP6 Explained "Germination: Can a Seed Grow in the Dark?" (1 Dec 2026): THE COLD OPEN (the classroom by day: Momo sets a plate of
// green bean seeds on DRY cotton wool on the sunniest windowsill, her water bottle capped beside it; CAN A SEED GROW IN THE DARK? and GLEAM!
// from the first frame; "Sunshine, sunshine! Seeds need the Sun to grow, so they get the sunniest spot!"; Basil and Pip have come in (a cut: no
// walk poses); Basil: "Momo, what are you doing?"; Pip: "seeds are seeds"; Basil: "In the sunniest spot?"; Heart arrives: the welcome +
// "Let's investigate!"), THE PICK (plate X: damp cotton wool, a dark cupboard, room temperature; plate Y, Momo's: dry cotton wool, a sunny
// windowsill: which seeds start to grow? 1 ONLY PLATE Y, 2 ONLY PLATE X, 3 BOTH PLATES), THE LOCK-IN and THE PICKS (Momo 1, Pip 3, Basil 2).
// MOMO'S ACTION: her plain POINTING painting beside the sunny windowsill, her paw at the plate she has just set there (dry cotton wool, five
// green beans), the capped water bottle beside it: the sun is her plan, the dry cotton is the mistake. No held prop, no items.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP5 Explained's s1.js; the classroom (BG.class56), the plates, the cupboard and the cards are p5e06art.js.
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


/* ---------------------------------------------------------------- THE CLASSROOM (BG.class56; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const classW = () => stageBG("class56", [960, 540], 1, [960, 540]);
const classCU = (wx, wy = 700, z = 2.0, blur = 6) => stageBG("class56", [wx, wy], z, [960, 560], { blur });
// the sunny windowsill drawn crisp in screen space (y = the sill's top front edge), with the sunbeam across it
const sillCU = (y, x0 = 0, x1 = 1920) => `<path d="M${x0} ${y - 46} H${x1} V${y} H${x0}Z" fill="url(#e56Sill)" stroke="#B89A66" stroke-width="6"/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="40" fill="#C9A877"/><rect x="${x0}" y="${y + 40}" width="${x1 - x0}" height="${1080 - y}" fill="#CFE3D8"/><path d="M${x0} ${y + 40} H${x1}" stroke="#9CBFAE" stroke-width="6"/>`
  + `<path d="M${x0} ${y - 46} H${x1} V${y} H${x0}Z" fill="#FFF6B8" opacity=".25"/>`;
// the classroom wide: Momo at the sill with her plate and bottle; Basil and Pip have come in at the left
function classWide(t, o = {}) { let s = classW() + TF(1490, 772, .5, plate56(t, { wet: 0, tag: o.tag })) + TF(1700, 776, .4, bottle56());
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1240, 1064, o.mh || 380, t, { poses: o.mp || [[0, "pointing"]], look: 2, ...(o.mo || {}) });
  if (o.pip !== 0) s += stageCast("pip", o.px || 880, 1060, 330, t, { poses: o.pp || [[0, "thinking"]], look: 2, ...(o.po || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 620, 1062, 360, t, { poses: o.bp || [[0, "pointing"]], look: 2, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the window and its sun behind (soft); the sunny windowsill crisp across the frame; Momo's plate of beans on DRY
// cotton wool and her capped water bottle on it; Momo big beside it, pointing at the plate, beaming; CAN A SEED / GROW IN / THE DARK? slammed
// in by frame 0, GLEAM! from frame 0
function openFirst(t) { return stageBG("class56", [1420, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF6E0" opacity=".12"/>` + sillCU(760, 0, 1920)
  + TF(1260, 740, 1.05, plate56(t, { wet: 0 })) + TF(1650, 744, .85, bottle56()) + stageCast("momo", 640, 1230, 780, t, { poses: [[0, "pointing"]], look: 2, keepPose: true }); }
const hookBig = (t) => slamV2("CAN A SEED", 120, 80, "#fff", clamp((t + .25) / .3), 600) + slamV2("GROW IN", 230, 80, P.sun, clamp((t + .2) / .3), 600) + slamV2("THE DARK?", 350, 100, P.sun, clamp((t + .15) / .3), 600);
const hookWords = () => T(960, 80, "CAN A SEED GROW IN THE DARK?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo beside the sunny windowsill, pointing at her plate of beans on dry cotton wool, the capped bottle; the big words and GLEAM! from frame 0 */
  { t0: 0, kind: "INS", subj: ["momo", "plate", "windowsill"], scene: "hook", label: "INSERT (the first frame): the classroom by day; Momo beside the sunniest windowsill, pointing at her plate of green bean seeds on DRY cotton wool, her water bottle capped beside it; CAN A SEED GROW IN THE DARK?, GLEAM!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1230, 560, "GLEAM!", { size: 60, d: 2.4, rot: -8 }) + say("o001", 1340, 300, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Basil and Pip have come in (a cut: no walk or run poses); Momo busy at the windowsill with her plate */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "basil", "pip", "windowsill"], scene: "hook", label: "WIDE: Basil and Pip have come in; Momo at the sunny windowsill with her plate of beans on dry cotton wool",
    render: (t) => classWide(t, { mp: [[0, "pointing"], [LA("o002") + .3, "sit"]], bp: [[0, "pointing"], [LB("o002") + .2, "sit"]] }) + hookWords() + say("o002", 700, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (thinking): seeds are seeds, they'll grow anywhere? */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: Um... seeds are seeds. They'll grow anywhere, won't they? (thinking)",
    render: (t) => classCU(820, 760, 2.0, 6) + stageCast("pip", 620, 1430, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("o003", 1320, 330, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil: in the sunniest spot? (thinking, paw at the chin) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: Hmm. In the sunniest spot? (paw at his chin)",
    render: (t) => classCU(1500, 620, 2.0, 6) + stageCast("basil", 1280, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o004", 620, 360, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the classroom windowsill, the plate of seeds; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "windowsill"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the classroom windowsill, Momo's plate of seeds",
    render: (t) => { const w0 = LA("h005") + .05; return classWide(t, { mx: 1230, mp: [[0, "sit"], ...waveOnce(w0)], px: 900, pp: [[0, "sit"], ...waveOnce(w0 + .4)], bx: 610, bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["ONLY", "PLATE Y"], ["ONLY", "PLATE X"], ["BOTH", "PLATES"]];
function x2fixCard(t, n, o = {}) { const col = ["#C2410C", "#3A2F8A", "#2F7A3A"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic56(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Which seeds start to grow?";
// 7 INSERT: PLATE X inside the classroom cupboard (dark): damp cotton wool, five green beans; room temperature
function shotPlateX(t) { return `<rect width="1920" height="1080" fill="url(#e56Inside)"/><rect x="0" y="0" width="70" height="1080" fill="url(#e56Steel)"/><rect x="1850" y="0" width="70" height="1080" fill="url(#e56Steel)"/>`
  + `<rect x="70" y="250" width="1780" height="16" fill="#3A3456"/><rect x="250" y="120" width="90" height="130" fill="#3A3E66"/><rect x="350" y="140" width="70" height="110" fill="#5A3E3E"/>`
  + `<rect x="70" y="840" width="1780" height="30" fill="#4A4468"/><rect x="70" y="870" width="1780" height="210" fill="#221D38"/>`
  + `<ellipse cx="900" cy="760" rx="520" ry="200" fill="#FFF6D0" opacity=".06"/>` + TF(880, 790, 2.2, plate56(t, { wet: 1, tag: "X" }))
  + chipA(t, MK("lx") - .1, 520, 170, "PLATE X", 60, "#fff", "#3A2F8A") + chipA(t, MK("ldamp") - .1, 900, 1000, "DAMP cotton wool", 44, "#fff", "#1F6FB0")
  + chipA(t, MK("ldark") - .1, 760, 380, "in a DARK cupboard", 48, "#2B2147", "#fff") + (t >= MK("lroom") - .1 ? LAB(TF(1620, 700, spring(t, MK("lroom") - .1, .4), `<g filter="url(#dropS)"><circle r="78" fill="#fff" stroke="${P.ink}" stroke-width="6"/></g>` + needIcon56("warmth") + tpill(0, 118, "room temperature", 32, P.sun, P.ink, { w: 700 }))) : ""); }
// 8 INSERT: PLATE Y (Momo's) on the sunny windowsill: dry, cracked cotton wool, five green beans
function shotPlateY(t) { return stageBG("class56", [1450, 560], 1.9, [960, 520], { blur: 3 }) + sillCU(820) + `<path d="M300 0 L1500 0 L1300 820 L0 820Z" fill="#FFF6B8" opacity=".18"/>`
  + TF(880, 800, 2.2, plate56(t, { wet: 0, tag: "Y" })) + chipA(t, MK("ly") - .1, 520, 170, "PLATE Y (Momo's)", 56, "#fff", "#C2410C")
  + chipA(t, MK("ldry") - .1, 900, 990, "DRY cotton wool", 44, "#fff", "#8A5A20") + chipA(t, MK("lsunny") - .1, 760, 380, "a SUNNY windowsill", 48, P.sun, P.ink); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: PLATE X inside a classroom cupboard (dark) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["plate-x"], scene: "pick", label: "INSERT: PLATE X: five green beans on damp cotton wool, inside a classroom cupboard (dark), room temperature", render: (t) => shotPlateX(t) + HUD(t) },
  /* 8 INSERT: PLATE Y on a sunny windowsill */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["plate-y"], scene: "pick", label: "INSERT: PLATE Y (Momo's): five green beans on dry cotton wool, on a sunny windowsill", render: (t) => shotPlateY(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 ONLY PLATE Y, 2 ONLY PLATE X, 3 BOTH PLATES), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"], [MK("p1sun") - .3, "cheer"], [LB("p101") + .3, "sit"]], achieved: true, look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 1040, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (seeds are seeds: both will grow?)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("pip", 1240, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("p2um") - .1, "thinking"]] }) + say("p102", 700, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (plate Y is bone dry. Obviously.)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [MK("p3obv") - .2, "arms_crossed"]] }) + say("p103", 1200, 300, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Momo big at the left, bouncing on the ticks); inside the ring: the two plates (Y sunny and dry, X dark and damp)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic56(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("momo", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
