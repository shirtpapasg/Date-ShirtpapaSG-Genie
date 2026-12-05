// s1.js: P4 EP21 Explained "Conductors of Heat: Why a Plastic Handle?" (30 Nov 2026, script v6): THE COLD OPEN (a kitchen at home; Pip, a
// small chinchilla, sits ON the kitchen table beside a mug of hot Milo (poured by an adult before the scene: no kettle, no stove) and stirs
// it with a metal teaspoon, a plastic spoon pushed aside; WHY DOES A POT HAVE A PLASTIC HANDLE? and CLINK-CLINK! from the first frame;
// "Metal spoon for hot Milo. Plastic melts easily, so it would get hot fast!"; Basil and Momo have come in (a cut: no walk poses); Basil:
// "Pip, what are you doing?"; Momo agrees with her own wood idea; Basil doubts; Heart arrives: the welcome + "Let's investigate!"), THE PICK
// (three rods of the same size in hot water, a wax blob on each: on which rod will the wax melt first? 1 METAL, 2 PLASTIC, 3 WOOD; METAL and
// PLASTIC pop), THE LOCK-IN and THE PICKS (Basil 1, Pip 2, Momo 3).
// HOW PIP HOLDS THE SPOON (plain paintings only): Pip's SITTING (talking) painting has both paws curled in front of his tummy; his paw on the
// viewer's right is a small fist at sprite pixel (612, 425) of spr/pip_sit_closed.png. The spoon's handle starts in that fist and its bowl
// circles in the mug that stands on the table at his side (stir21); the mug is drawn after him, the spoon between the mug's back and front,
// so the near rim hides the bowl in the drink. A Pip with the spoon keeps his sitting painting (keepPose + noreact) and never hops.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP20 Explained's s1.js; the Help Desk by day is P4 EP11's (bg vd3 + deskV3); the kitchen, the mug, the spoons, the rods and
// the cards are ep21art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a point of a buddy's painting (pose p; sprite pixels px, py) on the screen, the buddy drawn at (x, y) height h (no flip, no look)
function sprPt(who, x, y, h, px, py, pose = "sit_closed") { const S = SPR[`${who}_${pose}`], s = h * (SIZE_K[who] || 1) / S.bh; return [x + (px - S.ax) * s, y + (py - S.ay) * s]; }
const PIPFIST = [612, 425];
// Pip on the kitchen table with the mug of Milo at his side, stirring with a spoon (kind) held in his fist; o: stageCast options, o.stir
function pipStir(t, x, y, h, kind, o = {}) { const [fx, fy] = sprPt("pip", x, y, h, ...PIPFIST), k = h * .25 / MUG21.h, mx = fx + h * .07, my = y + h * .015, v = miloMug21(t);
  const rimY = my - MUG21.h * k, rx = MUG21.w / 2 * k;
  return stageCast("pip", x, y, h, t, { poses: [[0, "sit"]], keepPose: true, noreact: true, look: 0, ...(o.po || {}) })
    + TF(mx, my, k, v.back) + stir21(t, fx, fy, mx, rimY + 20 * k, rx, kind, h * .022, o.stir === undefined ? 1 : o.stir) + TF(mx, my, k, v.front); }
const mugTop = (x, y, h) => { const [fx] = sprPt("pip", x, y, h, ...PIPFIST), k = h * .25 / MUG21.h; return [fx + h * .07, y + h * .015 - MUG21.h * k]; };

/* ---------------------------------------------------------------- THE KITCHEN (the cold open, the payoff, the close) ---------------------------------------------------------------- */
const KTOP = 830;   // the table's back edge in the kitchen wide
const kitchenBG = (z = 1, cx = 960, cy = 540, blur = 0) => `<g${blur ? ` filter="url(#stB${blur})"` : ""}>${TF(960 - cx * z, 540 - cy * z, z, kitchen21(window._T || 0))}</g>`;
// the kitchen wide: the table top; Pip at the left stirring his Milo (kind), a spoon pushed aside on the table; Momo and Basil at the right
function kitchenWide(t, o = {}) { let s = kitchenBG() + tableTop21(KTOP);
  s += o.saucer ? TF(o.saucer[0], o.saucer[1], .8, saucer21("metal")) : spoon21(170, 1010, 360, 990, o.aside || "plastic", 13);
  s += pipStir(t, o.px || 500, 1000, o.ph || 420, o.kind || "metal", { po: o.po || {} });
  if (!o.noOthers) { s += stageCast("momo", o.mx || 1180, 1010, 400, t, { flip: true, look: -3, poses: o.mp || [[0, "sit"]], ...(o.mo || {}) }) + stageCast("basil", o.bx || 1520, 1010, 420, t, { flip: true, look: -3, poses: o.bp || [[0, "sit"]], ...(o.bo || {}) }); }
  return s; }

/* ---------------------------------------------------------------- THE HELP DESK BY DAY (world vd3, P4 EP11's desk) ---------------------------------------------------------------- */
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
const TANKX = 900, TANKK = .48;
// the Help Desk wide: the wax-rod test (the trough of hot water, three rods) on the desk; Basil at the left, Pip at the right, Momo in front
const WCAM = [[960, 700], 1.3, [960, 600]];
function deskWide(t, o = {}) { const c = stageCam(...WCAM), at = (p) => camPt(c, p); let s = stageBG("vd3", ...WCAM);
  s += CAM(deskW(t) + (o.noTank ? "" : TF(TANKX, DK.y, TANKK, rodsTank21(t, { wax: o.wax || [0, 0, 0] }))), c[0], c[1], c[2]);
  { const [x, y] = at([o.bx || 520, 1010]); s += stageCast("basil", x, y, 390 * c[0], t, { poses: o.bp || [[0, "sit"]], look: 3, jump: o.bj || [], ...(o.bo || {}) }); }
  { const [x, y] = at([o.px || 1530, 1012]); s += stageCast("pip", x, y, 370 * c[0], t, { flip: true, poses: o.pp2 || [[0, "sit"]], look: -3, jump: o.pj || [] }); }
  if (o.momoFront !== 0) { const [x, y] = at([o.mx || 1290, 1030]); s += stageCast("momo", x, y, 360 * c[0], t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) }); }
  return s; }
// the point the ZOOM IN! dives to (the rods' bottom ends in the hot water, in the zoom wide)
const zoomPt = () => { const c = stageCam(...WCAM); return camPt(c, [TANKX, DK.y - 120 * TANKK]); };
// the close-ups' background: the Help Desk, blurred (depth of field)
const deskCU = (wx, z = 2.0, blur = 4) => stageBG("vd3", [wx, 700], z, [960, 560], { blur });

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the kitchen close (blurred), Pip big on the table stirring his hot Milo with the metal teaspoon, the plastic
// spoon pushed aside on the table; WHY DOES A POT HAVE A PLASTIC HANDLE? slammed in by frame 0, CLINK-CLINK! in the air from frame 0
const OPEN1 = { x: 560, y: 1040, h: 860 };
function openFirst(t, kind = "metal") { return kitchenBG(1.6, 760, 640, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>` + tableTop21(880)
  + (kind === "metal" ? spoon21(980, 1050, 1270, 1000, "plastic", 20) : TF(1180, 1030, 1.1, saucer21("metal"))) + pipStir(t, OPEN1.x, OPEN1.y, OPEN1.h, kind); }
const hookBig = (t) => slamV2("WHY DOES A POT HAVE", 100, 70, "#fff", clamp((t + .25) / .3), 1350) + slamV2("A PLASTIC HANDLE?", 210, 92, P.sun, clamp((t + .15) / .3), 1350);
const hookWords = () => T(960, 80, "WHY DOES A POT HAVE A PLASTIC HANDLE?", 50, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip stirs his hot Milo with a metal teaspoon; WHY DOES A POT HAVE A PLASTIC HANDLE? and CLINK-CLINK! from frame 0 */
  { t0: 0, kind: "INS", subj: ["pip", "milo"], scene: "hook", label: "INSERT (the first frame): Pip on the kitchen table stirs his hot Milo with a metal teaspoon, a plastic spoon pushed aside; WHY DOES A POT HAVE A PLASTIC HANDLE?, CLINK-CLINK!",
    render: (t) => { const [mx, my] = mugTop(OPEN1.x, OPEN1.y, OPEN1.h); return openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1240, 470, "CLINK-CLINK!", { size: 78, d: 2.0, rot: -7 }) + sfxWord(t, MK("ometal") + .2, 1240, 470, "CLINK-CLINK!", { size: 72, d: 1.2, rot: 6 })
      + say("o001", 1360, 640, t, { maxW: 640 }) + LOGO(t); } },
  /* 2 WIDE: Basil and Momo have come in, standing on the table (a cut: no walk or run poses); Pip busy stirring */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "basil", "momo", "kitchen"], scene: "hook", label: "WIDE: Basil and Momo have come in; Pip on the kitchen table stirring his Milo with the metal teaspoon",
    render: (t) => kitchenWide(t, { mp: [[0, "surprised"]], bp: [[0, "sit"], [LB("o002") + .1, "pointing"], [LB("o002") + 1.2, "sit"]] }) + hookWords() + say("o002", 1300, 340, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo, sure of herself: "Good thinking! And never wood. Wood burns in a campfire!" */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo, sure of herself: never wood, wood burns in a campfire!",
    render: (t) => kitchenBG(2.0, 1300, 560, 6) + tableTop21(1000) + stageCast("momo", 620, 1420, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("o003") + .1, "cheer"], [LB("o003") + 1.3, "sit"]], achieved: true }) + say("o003", 1320, 380, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil, doubtful (his thinking painting): "Hmm. Interesting choice." */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil, doubtful: Hmm. Interesting choice.",
    render: (t) => kitchenBG(2.0, 500, 560, 6) + tableTop21(1000) + stageCast("basil", 1300, 1420, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o004", 620, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the kitchen table, the mug and the two spoons; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "kitchen"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the kitchen table, the mug and the two spoons",
    render: (t) => { const w0 = LA("h004") + .05; return kitchenWide(t, { mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 METAL, 2 PLASTIC, 3 WOOD (ep21art.js cardPic21: the rod in hot water, its wax blob)
const FIXLAB3 = [["METAL", ""], ["PLASTIC", ""], ["WOOD", ""]];
function x3fixPic(t, n) { return cardPic21(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#7B5CF6", "#D9822B"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], o.note[4] || 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Which wax melts first?";
// 7 MEDIUM: the wax-rod test big on the desk (three rods of the SAME size in hot water, a wax blob on each), the rod names as Heart says
// them; Pip beside it (no goggles); METAL and PLASTIC pop above the rods (the shelf shows)
function shotRodsQ(t) { const tx = 860, ty = 1010, k = 1.0;
  return deskCU(900, 2.2, 6) + `<rect width="1920" height="1080" fill="#FFF3E2" opacity=".25"/>` + `<rect x="-20" y="${ty - 6}" width="1960" height="40" rx="8" fill="#E9E2D4" stroke="#A39B8C" stroke-width="5"/><rect x="-20" y="${ty + 30}" width="1960" height="80" fill="#2E8C85" stroke="${P.ink}" stroke-width="5"/>`
    + TF(tx, ty, k, rodsTank21(t, { tags: 0, water: 1 }))
    + [["METAL", "kwmetal"], ["PLASTIC", "kwplastic"], ["WOOD", "lwood"]].map(([w, m], i) => chipA(t, MK(m) - .1, tx + RX21[i] * k, ty - 150 * k, w, 40, "#fff", ROD21[KINDS21[i]].line)).join("")
    + chipA(t, MK("lsame") - .1, 1560, 640, "SAME SIZE", 46, P.sun)
    + stageCast("pip", 1560, 1012, 360, t, { flip: true, look: -3, poses: [[0, "thinking"]] }); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: the three rods in the hot water, a wax blob on each; METAL and PLASTIC pop; Pip beside it */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["rods", "pip"], scene: "pick", label: "MEDIUM: three rods of the same size (metal, plastic, wood) stand in hot water, a blob of wax on each; Pip beside it", render: (t) => shotRodsQ(t) + HUD(t) },
  /* 8 INSERT: the three cards in a row, each lighting in turn */
  { t0: gapCut("l102", "l103", .93), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 METAL, 2 PLASTIC, 3 WOOD), each lighting in turn",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("lwax") - .1, MK("lwax") + .6, MK("lmelt") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 640, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 640 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l103", "l104", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 12 CLOSE-UP: Pip (sure, his cold-open idea) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (plastic: it melts easily)",
    render: (t) => bg("stage") + TF(1610, 760, .7, x2fixCard(t, 2)) + stageCast("pip", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"]] }) + say("p102", 1300, 740, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (wood: it burns in a campfire)",
    render: (t) => bg("stage") + TF(320, 760, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { flip: true, achieved: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .1, "cheer"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 620, 740, t, { maxW: 820 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the three rods in the hot water
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#FFF3E2"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 190, .36, rodsTank21(t, {}))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 1)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
