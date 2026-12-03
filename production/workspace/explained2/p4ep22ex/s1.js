// s1.js: P4 EP22 Explained "Expansion and Contraction: Open a Stuck Lid" (30 Nov 2026, script v6): THE COLD OPEN (the Help Desk by day;
// Momo's stuck kaya jar stands upside down, its metal lid in a bowl of ice water; Basil holds one more ice cube between his paws (his plain
// sitting painting) and gives the lid an ice bath; HOW CAN HOT WATER OPEN IT? and CLUNK! from the first frame; "Ice bath for the lid! Heat
// makes things shrink, so cold makes them bigger. Obviously."; Momo and Pip have come in (a cut: no walk poses); Momo: "Basil, what are
// you doing? My toast is waiting!"; Pip doubts; Heart arrives: the welcome + "Let's investigate!"), THE PICK (the jar upside down, its
// metal lid in a bowl of HOT water: 1 IT GRIPS TIGHTER, 2 IT GETS LOOSER, 3 IT MELTS A LITTLE), THE LOCK-IN and THE PICKS (Basil 1, Pip
// 2, Momo 3).
// HOW BASIL HOLDS THE ICE CUBE (plain paintings only, as EP20): his SITTING (talking) painting has both paws meeting in front of his tummy
// (sprite pixel (484, 476) of spr/basil_sit_closed.png); the cube is drawn there inside the painting's own transform (lib.js buddy0 o.held,
// ep22art.js heldIceE22), so it moves with him; a Basil holding a prop keeps his sitting painting (keepPose + noreact) and never changes
// pose. The jar stands in the bowl by itself: nobody holds the jar.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP21 Explained's s1.js; the Help Desk by day is P4 EP11's (bg vd3 + deskV3); the jars, the bowls, the toast, the ball and
// ring, the flask and every science picture are ep22art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// Basil holding a prop between his paws (his sitting painting; the prop drawn in the painting): o.held the prop (heldIceE22 / heldLidE22)
const basilHold = (x, y, h, t, held, o = {}) => stageCast("basil", x, y, h, t, { poses: [[0, "sit"]], held, keepPose: true, noreact: true, ...o });

/* ---------------------------------------------------------------- THE HELP DESK BY DAY (world vd3, P4 EP11's desk) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the props on the desk top (world units): o.props "jar" (the kaya jar upside down in the bowl: o.water ice | hot; the toast) | "ring" (the
// ball and ring on its stand) | "jam" (Basil's jam jar lid-down in hot water) | "none"
function deskProps(t, o = {}) { const p = o.props || "jar";
  if (p === "jar") return TF(740, DK.y, .5, jarInBowlE22(t, { water: o.water || "ice" })) + TF(1110, DK.y, .42, toastE22());
  if (p === "jam") return TF(760, DK.y, .5, jarInBowlE22(t, { kind: "jam", water: "hot", lines: 1 })) + TF(1100, DK.y, .5, clothE22());
  if (p === "ring") return TF(960, DK.y, .42, standE22() + ringBackE22(0, -RY22) + chainE22(0, -RY22 - 340, -RY22 - 140 - BALLC) + TF(0, -RY22 - 140, 1, ballE22(BALLC)) + ringFrontE22(0, -RY22));
  return ""; }
// the Help Desk wide: the desk with its props; Basil at the left, Pip at the right, Momo in front
const WCAM = [[960, 700], 1.3, [960, 600]];
function deskWide(t, o = {}) { const c = stageCam(...WCAM), at = (p) => camPt(c, p); let s = stageBG("vd3", ...WCAM);
  s += CAM(deskW(t) + deskProps(t, o), c[0], c[1], c[2]);
  { const [x, y] = at([o.bx || 470, 1010]); s += o.bHeld ? basilHold(x, y, 390 * c[0], t, o.bHeld, { look: 3, jump: o.bj || [] }) : stageCast("basil", x, y, 390 * c[0], t, { poses: o.bp || [[0, "sit"]], look: 3, jump: o.bj || [], ...(o.bo || {}) }); }
  { const [x, y] = at([o.px || 1560, 1012]); s += stageCast("pip", x, y, 370 * c[0], t, { flip: true, poses: o.pp2 || [[0, "sit"]], look: -3, jump: o.pj || [], ...(o.po || {}) }); }
  if (o.momoFront !== 0) { const [x, y] = at([o.mx || 1330, 1030]); s += stageCast("momo", x, y, 360 * c[0], t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) }); }
  return s; }
// the point the ZOOM IN! dives to (the ring on its stand, in the zoom wide)
const zoomPt = () => { const c = stageCam(...WCAM); return camPt(c, [960, DK.y - (RY22 + 60) * .42]); };
// the close-ups' background: the Help Desk, blurred (depth of field)
const deskCU = (wx, z = 2.0, blur = 4) => stageBG("vd3", [wx, 700], z, [960, 560], { blur });
// a desk top for the close shots (a cream counter top from y down to the bottom edge)
const deskTop = (y) => `<rect x="-40" y="${y - 24}" width="2000" height="${1110 - y + 24}" fill="#EFE3CC"/><path d="M-40 ${y - 24} H1960" stroke="#B89D74" stroke-width="8"/><path d="M-40 ${y + 40} H1960" stroke="#D9C7A6" stroke-width="4" opacity=".7"/>`;

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the Help Desk close (blurred); Basil big at the left holding one more ice cube; the kaya jar upside down,
// its metal lid in the bowl of ice water; Momo's plate of toast waiting; HOW CAN HOT WATER / OPEN IT? slammed in by frame 0, CLUNK! in the
// air from frame 0
function openFirst(t) { return deskCU(820, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>` + deskTop(900)
  + TF(1640, 1010, .8, toastE22()) + TF(1130, 1010, 1.0, jarInBowlE22(t, { water: "ice" })) + basilHold(470, 1070, 800, t, heldIceE22(), { look: 2 }); }
const hookBig = (t) => slamV2("HOW CAN HOT WATER", 100, 72, "#fff", clamp((t + .25) / .3), 1300) + slamV2("OPEN IT?", 212, 104, P.sun, clamp((t + .15) / .3), 1300);
const hookWords = () => T(960, 80, "HOW CAN HOT WATER OPEN IT?", 52, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil, an ice cube in his paws, gives the stuck kaya lid an ice bath; HOW CAN HOT WATER OPEN IT? and CLUNK! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "jar"], scene: "hook", label: "INSERT (the first frame): Basil holds an ice cube beside the kaya jar standing upside down, its metal lid in a bowl of ice water; HOW CAN HOT WATER OPEN IT?, CLUNK!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1460, 560, "CLUNK!", { size: 84, d: 2.0, rot: -7 }) + sfxWord(t, MK("oice") + .2, 1460, 560, "CLUNK!", { size: 76, d: 1.2, rot: 6 })
      + say("o001", 1240, 420, t, { maxW: 660 }) + LOGO(t) },
  /* 2 WIDE: Momo and Pip have come in (a cut: no walk or run poses); Basil busy at the jar in the ice water, the cube in his paws */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "desk"], scene: "hook", label: "WIDE: Momo and Pip have come in; Basil at the kaya jar in the bowl of ice water, an ice cube in his paws; Momo's toast",
    render: (t) => deskWide(t, { bHeld: heldIceE22(), mp: [[0, "pointing"], [LB("o002") + .1, "sit"]], pp2: [[0, "surprised"]] }) + hookWords() + say("o002", 1300, 330, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip doubts: "Um... ice? Really?" (his thinking painting, no goggles) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip doubts: Um... ice? Really?",
    render: (t) => deskCU(1300, 2.0, 6) + deskTop(1000) + stageCast("pip", 1280, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o003", 600, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 4 WIDE (the welcome): the trio at the Help Desk, the jar in the ice water and the toast; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "desk"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the Help Desk, the kaya jar in the bowl of ice water, the toast",
    render: (t) => { const w0 = LA("h004") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .8)], mp: [[0, "sit"], ...waveOnce(w0)], pp2: [[0, "sit"], ...waveOnce(w0 + .4)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 IT GRIPS TIGHTER, 2 IT GETS LOOSER, 3 IT MELTS A LITTLE (ep22art.js cardPicE22)
const FIXLAB3 = [["IT GRIPS", "TIGHTER"], ["IT GETS", "LOOSER"], ["IT MELTS", "A LITTLE"]];
function x3fixPic(t, n) { return cardPicE22(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#7B5CF6", "#D9822B"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "What happens to the lid?";
// 6 MEDIUM: the kaya jar upside down in a shallow bowl of HOT water, only its metal lid under the water; nobody touching it; Momo beside it
function shotJarQ(t) { const x = 820, y = 1000, k = 1.55;
  return deskCU(900, 2.2, 6) + `<rect width="1920" height="1080" fill="#FFF3E2" opacity=".25"/>` + deskTop(930)
    + TF(x, y, k, jarInBowlE22(t, { water: "hot", lines: clamp((t - MK("lhot")) / .8) }))
    + chipA(t, MK("lmetal") - .1, 360, 840, "METAL LID", 46, "#fff", "#4E5965") + LAB(`<path d="M${x - 150} ${y - 14 * k - LH22 * k / 2} L470 840" stroke="${P.ink}" stroke-width="4"/>`).repeat(t >= MK("lmetal") - .1 ? 1 : 0)
    + chipA(t, MK("lhot") - .1, 1290, 760, "HOT WATER", 44, "#fff", "#C2410C") + chipA(t, MK("ljar") - .1, 820, 330, "UPSIDE DOWN", 46, P.sun)
    + stageCast("momo", 1560, 1060, 400, t, { flip: true, look: -3, poses: [[0, "thinking"]] }); }
const SH_PICK = () => [
  /* 5 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 6 MEDIUM: the jar upside down, its metal lid in a bowl of hot water; nobody touching it */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["jar-hot", "momo"], scene: "pick", label: "MEDIUM: the kaya jar upside down in a shallow bowl of hot water, only its metal lid under the water; Momo beside it", render: (t) => shotJarQ(t) + HUD(t) },
  /* 7 INSERT: the three cards in a row, 1 and 2 lighting as they are read */
  { t0: gapCut("l102", "l103", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 IT GRIPS TIGHTER, 2 IT GETS LOOSER, 3 IT MELTS A LITTLE), 1 and 2 lighting as they are read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, 1e9][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 640, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 640 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 8 INSERT: card 3 lights up, big, beside the other two (small, at the left) */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["card3"], scene: "pick", label: "INSERT: card 3 (IT MELTS A LITTLE) lights up, big, the other two small beside it",
    render: (t) => plainBackdrop({ c0: "#E8F2FF", c1: "#9CC3EC" }) + TF(330, 400, .5, x2fixCard(t, 1)) + TF(330, 800, .5, x2fixCard(t, 2)) + TF(1150, 600, 1.25, x2fixCard(t, 3, { glow: t >= MK("c3") - .1 ? .9 : 0 })) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 12 CLOSE-UP: Pip (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (it gets looser: metal gets bigger when heated)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("pip", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (it melts a little: soft and gooey)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { flip: true, achieved: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .1, "cheer"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 700, 300, t, { maxW: 820 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the jar in the bowl of hot water
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#FFF3E2"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 150, .62, jarInBowlE22(t, { water: "hot" }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 2)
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
