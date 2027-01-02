// s1.js: P5 EP4 Explained "Fertilisation in Plants: Where Do Seeds Come From?" (1 Dec 2026): THE COLD OPEN (an HDB corridor by day: Basil
// plucks a white chilli flower off his potted chilli plant (his plain POINTING painting, the flower in his curled fingers, a little paper bag
// marked SEEDS in his other paw); WHERE DO SEEDS COME FROM? and PLUCK! from the first frame; "Pollinated! The seeds come first, so I'll collect
// them now. Obviously."; Pip and Momo have come in (a cut: no walk poses); Pip: "Basil, what are you doing?"; Momo: a chilli is coming!; Pip:
// is it ready?; Heart arrives: the welcome + "Let's investigate!"), THE PICK (a chilli flower, pollinated, not fertilised: 1 NO CHILLI: IT
// WITHERS, 2 A CHILLI WITH SEEDS, 3 SEEDS, BUT NO CHILLI), THE LOCK-IN and THE PICKS (Pip 1, Momo 2, Basil 3; Momo says hers first).
// HOW BASIL HOLDS THE FLOWER (plain paintings only, as EP20-22, P4 EP1-2 and P5 EP1/EP3's held props): his POINTING painting's curled fingers
// (sprite px 588, 258 of spr/basil_pointing.png) pinch the picked flower by its stalk, the SEEDS bag hangs from his lower paw (px 370, 418);
// in the wide his THINKING painting holds the flower at his chin, peering into it (px 452, 218), the bag in the lower paw (452, 398); drawn
// inside the painting's own transform (lib.js buddy0 o.held, p5e04art.js heldFlower54), so they move with him. He stands on the corridor floor
// beside the pot; his size and place are solved from the flower's spot on the plant and the floor line (basilPick below), never by eye.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP3 Explained's s1.js; the corridor is P4 EP2's (ep02art.js BG.cor02), the chilli plant and the cards are p5e04art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a plain label line from a chip to a point (no arrowhead), drawn with the chip
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
// Basil picking the flower: his pointing painting standing ON the floor (feet at feetY), the flower in his curled fingers AT the target (tx, ty):
// his size is solved from the two (never by eye); returns the cast
const BSPR = { ax: 337.0, ay: 611.2, bh: 593.2, fing: [588, 258] };
function basilPick(tx, ty, feetY, t, o = {}) { const s0 = (feetY - ty) / (BSPR.ay - BSPR.fing[1]), h = s0 * BSPR.bh / (SIZE_K.basil || 1), fx = tx - (BSPR.fing[0] - BSPR.ax) * s0;
  return stageCast("basil", fx, feetY, h, t, { poses: [[0, "pointing"]], held: o.held || heldFlower54({}), keepPose: true, noreact: true, look: 0, ...o.cast }); }
const flowerSpot = (px, py, k, i) => [px + k * (FL54[i][0] + 12), py + k * (FL54[i][1] + 30)];   // where the picked flower's stalk was (screen)

/* ---------------------------------------------------------------- THE HDB CORRIDOR (BG.cor02, P4 EP2's; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const corW = () => stageBG("cor02", [960, 540], 1, [960, 540]);
const corCU = (wx, wy = 880, z = 2.0, blur = 6) => stageBG("cor02", [wx, wy], z, [960, 560], { blur });
const PK = 2;   // the picked flower's spot on the plant (FL54[2])
const plantSt = (pick) => { const a = ["f", "f", "f", "f", "f", "f"]; if (pick) a[PK] = "stub"; return a; };
// chilliPlant54 reads o.state as a string of one character a spot; "s" = the stub
function plantAt(t, x, y, k, o = {}) { const st = (o.state || plantSt(o.pick)).map((c) => c === "stub" ? "s" : c).join(""); return TF(x, y, k, chilliPlant54(t, { ...o, state: st })); }
// the corridor wide: the pot by door 1; Basil beside it (o.bpick: peering into the flower, the bag in his paw; else o.bp poses), Pip and Momo at the right
function corWide(t, o = {}) { let s = corW(); const [px, py] = o.pot || [700, 1000], k = o.pk || .72;
  s += plantAt(t, px, py, k, { pick: o.pick !== false });
  if (o.floorBag) s += TF(px + 210, py + 40, .55, seedsBag54(), -6) + TF(px + 270, py + 30, .5, flowerF54(1), 30);
  if (o.basil !== 0) s += stageCast("basil", o.bx || 330, 1062, 360, t, { poses: o.bp || [[0, "thinking"]], look: 3, held: o.bheld, keepPose: !!o.bheld, noreact: !!o.bheld, jump: o.bj || [] });
  if (o.pip !== 0) s += stageCast("pip", o.px || 1290, 1066, 330, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1580, 1070, 340, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the corridor by door 1 (blurred); the chilli plant big at the right; Basil plucking a white flower off it (the
// stalk's stub left on the branch), the SEEDS bag in his other paw; WHERE DO SEEDS / COME FROM? slammed in by frame 0, PLUCK! in the air
const OPL = { x: 1330, y: 1075, k: .8 };
function openFirst(t) { const [sx, sy] = flowerSpot(OPL.x, OPL.y, OPL.k, PK), pull = 30 * eo(clamp((t + .2) / .6));
  return corCU(560, 900, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>` + plantAt(t, OPL.x, OPL.y, OPL.k, { pick: 1 }) + basilPick(sx - 46 - pull, sy + 34 + pull * .4, 1070, t); }
const hookBig = (t) => slamV2("WHERE DO SEEDS", 110, 70, "#fff", clamp((t + .25) / .3), 1420) + slamV2("COME FROM?", 220, 92, P.sun, clamp((t + .15) / .3), 1420);
const hookWords = () => T(960, 80, "WHERE DO SEEDS COME FROM?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil plucks a white flower off his chilli plant, the SEEDS bag in his paw; the big words and PLUCK! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "chilli-plant-pick"], scene: "hook", label: "INSERT (the first frame): an HDB corridor by day; Basil plucks a white chilli flower off his potted chilli plant, a paper bag marked SEEDS in his other paw; WHERE DO SEEDS COME FROM?, PLUCK!",
    render: (t) => { const [sx, sy] = flowerSpot(OPL.x, OPL.y, OPL.k, PK); return openFirst(t) + hookBig(t) + sfxWord(t, -.12, sx + 150, sy - 70, "PLUCK!", { size: 62, d: 2.4, rot: 8 })
      + say("o001", 1500, 380, t, { maxW: 560 }) + LOGO(t); } },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil peers into the picked flower, the bag in his paw */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "plant"], scene: "hook", label: "WIDE: Pip and Momo have come in; Basil peers into the picked flower, the SEEDS bag in his paw",
    render: (t) => corWide(t, { bx: 380, bp: [[0, "thinking"]], bheld: heldFlower54({}), pp: [[0, "pointing"], [LB("o002") + .2, "sit"]], mp: [[0, "surprised"]] }) + hookWords() + say("o002", 1300, 380, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo excited (a chilli is coming!) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo excited: Ooh! And the pollen landed, so a chilli is coming too!",
    render: (t) => corCU(1500, 900, 2.0, 6) + stageCast("momo", 1300, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "surprised"], [MK("ochilli") - .3, "pointing"]] }) + say("o003", 620, 360, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip unsure (is it ready?) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip unsure: Um... are you sure it's ready?",
    render: (t) => corCU(1250, 900, 2.0, 6) + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1300, 380, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the chilli plant (the picked flower and the bag on the floor); Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "plant"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the chilli plant in the corridor",
    render: (t) => { const w0 = LA("h005") + .05; return corWide(t, { pot: [900, 1000], floorBag: 1, bx: 420, bp: [[0, "sit"], ...waveOnce(w0 + .8)], pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bj: [[MK("hinv"), 12]], px: 1380, mx: 1660 }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 NO CHILLI: IT WITHERS, 2 A CHILLI WITH SEEDS, 3 SEEDS, BUT NO CHILLI (p5e04art.js cardPic54)
const FIXLAB3 = [["NO CHILLI:", "IT WITHERS"], ["A CHILLI", "WITH SEEDS"], ["SEEDS, BUT", "NO CHILLI"]];
function x2fixCard(t, n, o = {}) { const col = ["#7A5230", "#C2410C", "#2F7FD0"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -70)">${cardPic54(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Pollinated, but not fertilised. What next?";
// 7 INSERT: a white chilli flower on the plant, close, against the corridor (blurred): pollen grains on its stigma (POLLINATED), but NO FERTILISATION
function shotFlowerQ(t) { const X = 760, Y = 300, K = 4.2, stg = [X + K * 0, Y + K * 70];
  return corCU(1500, 700, 2.4, 9) + `<rect width="1920" height="1080" fill="#FFF8EC" opacity=".25"/>` + `<path d="M-40 150 Q300 120 ${X - 30} 210 Q${X + 60} 240 ${X + 340} 200" stroke="#3E7A2A" stroke-width="36" fill="none" stroke-linecap="round"/><path d="M-40 150 Q300 120 ${X - 30} 210 Q${X + 60} 240 ${X + 340} 200" stroke="#6FB04A" stroke-width="22" fill="none" stroke-linecap="round"/>`
    + TF(260, 140, 2.2, leaf54(120), 30) + TF(X + 280, 196, 2.0, leaf54(110), -30) + `<path d="M${X - 40} 214 Q${X} 230 ${X} ${Y}" stroke="#4E8A35" stroke-width="18" fill="none" stroke-linecap="round"/>` + TF(X, Y, K, flowerHang54(t, { ph: 1, grains: 4 }))
    + (t > MK("lpoll") - .1 ? `<circle cx="${n2(stg[0])}" cy="${n2(stg[1] + 6)}" r="${n2(44 + 3 * Math.sin(t * 5))}" fill="none" stroke="${TRACE_RED}" stroke-width="8"/>` : "")
    + chipA(t, MK("lpoll") - .1, 1300, 560, "POLLINATED: pollen on the stigma", 40, "#fff", P.ink) + leadA(t, MK("lpoll"), 1300 - 330, 560, stg[0] + 46, stg[1] + 6)
    + chipA(t, MK("kwfert") + 2.4, 1300, 700, "but NO FERTILISATION", 46, P.sun); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: a white chilli flower on the plant, pollen grains on its stigma */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["chilli-flower"], scene: "pick", label: "INSERT: a white chilli flower on the plant, pollen grains on its stigma: POLLINATED, but NO FERTILISATION", render: (t) => shotFlowerQ(t) + HUD(t) },
  /* 8 INSERT: the three cards in a row, each lighting as it is read */
  { t0: gapCut("l102", "l103", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 NO CHILLI: IT WITHERS, 2 A CHILLI WITH SEEDS, 3 SEEDS, BUT NO CHILLI), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l103", "l104", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "pointing"], [LB("p101") - .9, "cheer"]], achieved: true }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 1040, 575, t, { maxW: 560 }) + HUD(t) },
  /* 12 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (seeds first, chilli later)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 3)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("p102") - 1.2, "arms_crossed"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (careful) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (no chilli: pollen landing isn't the last step)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 1)) + stageCast("pip", 1240, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("p3um") + .3, "thinking"]] }) + say("p103", 700, 300, t, { maxW: 760 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a white chilli flower on its branch
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><rect x="${RC[0] - 260}" y="${RC[1] - 260}" width="520" height="520" fill="#F6EFE2"/><path d="M${RC[0] - 260} ${RC[1] - 150} Q${RC[0]} ${RC[1] - 190} ${RC[0] + 260} ${RC[1] - 140}" stroke="#3E7A2A" stroke-width="22" fill="none"/><g transform="translate(${RC[0]} ${RC[1] - 150}) scale(2.2)">${flowerHang54(t, { grains: 3 })}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 1)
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
