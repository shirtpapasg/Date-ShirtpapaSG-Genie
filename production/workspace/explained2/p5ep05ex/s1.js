// s1.js: P5 EP5 Explained "Seed Dispersal: How Do Seeds Travel Without Legs?" (1 Dec 2026): THE COLD OPEN (the park by the void deck: Pip
// sits right under a tree with small red berries, peering at the ground, an empty pot marked MY TREE beside him, a bulbul eating a berry on a
// branch above; HOW DO SEEDS TRAVEL WITHOUT LEGS? and RUSTLE! from the first frame; "Baby trees grow right under their parent. My little tree
// must be here somewhere!"; Momo and Basil have come in (a cut: no walk poses); Momo: "Pip, what are you doing?"; Basil: a neat ring; Momo:
// any luck?; Heart arrives: the welcome + "Let's investigate!"), THE PICK (bird-eaten berries: where will most of the young plants grow? 1
// RIGHT UNDER THE PARENT, 2 IN A NEAT RING, 3 SCATTERED, SOME FAR AWAY), THE LOCK-IN and THE PICKS (Pip 1, Basil 2, Momo 3).
// PIP'S ACTION: his plain THINKING painting (a paw at his chin, eyes down), sitting on the lawn right under the crown, the empty MY TREE pot
// beside him: he is looking for his little tree under its parent. No held prop, no items.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP4 Explained's s1.js; the park (BG.park55), the berry tree, the bulbul and the cards are p5e05art.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));

/* ---------------------------------------------------------------- THE PARK (BG.park55; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const parkW = () => stageBG("park55", [960, 540], 1, [960, 540]);
const parkCU = (wx, wy = 860, z = 2.0, blur = 6) => stageBG("park55", [wx, wy], z, [960, 560], { blur });
// the berry tree with the bulbul on its perch (x, y = the trunk's foot; k scale)
const treeBird = (t, x, y, k, o = {}) => TF(x, y, k, berryTree55(t, o) + (o.bird === false ? "" : TF(BT55.perch[0], BT55.perch[1], 1.1, bulbul55(t, { eat: o.eat !== false, berry: o.eat !== false && Math.sin(t * 5) > .2, dir: o.bdir || 1 }))));
// the park wide: the berry tree, Pip under it with the empty pot; Momo and Basil standing at the sides
function parkWide(t, o = {}) { const tx = o.tx || 960; let s = parkW() + treeBird(t, tx, 1000, o.tk || .95, {});
  s += TF(tx - 230, 1040, .62, pot55());
  if (o.pip !== 0) s += stageCast("pip", o.px || tx + 30, 1046, o.ph || 300, t, { poses: o.pp || [[0, "thinking"]], look: o.pl === undefined ? 0 : o.pl, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 380, 1060, 330, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1560, 1056, 350, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the park (soft behind); the berry tree big at the right, a bulbul eating a berry on its branch; Pip sitting
// right under it peering at the ground, the empty MY TREE pot beside him; HOW DO SEEDS / TRAVEL WITHOUT LEGS? slammed in by frame 0, RUSTLE!
const OT = { x: 1400, y: 1070, k: 1.18 };
function openFirst(t) { return parkCU(1100, 860, 1.5, 5) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>` + treeBird(t, OT.x, OT.y, OT.k, {})
  + TF(740, 1060, .9, pot55()) + stageCast("pip", 1180, 1066, 470, t, { poses: [[0, "thinking"]], look: -1, keepPose: true }); }
const hookBig = (t) => slamV2("HOW DO SEEDS", 120, 76, "#fff", clamp((t + .25) / .3), 520) + slamV2("TRAVEL WITHOUT", 230, 76, P.sun, clamp((t + .2) / .3), 520) + slamV2("LEGS?", 350, 100, P.sun, clamp((t + .15) / .3), 520);
const hookWords = () => T(960, 80, "HOW DO SEEDS TRAVEL WITHOUT LEGS?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip sits right under the berry tree peering at the ground, the empty MY TREE pot beside him; the big words and RUSTLE! from frame 0 */
  { t0: 0, kind: "INS", subj: ["pip", "berry-tree", "pot"], scene: "hook", label: "INSERT (the first frame): the park by the void deck; Pip sits right under a berry tree peering at the ground, an empty pot marked MY TREE beside him, a bulbul eating a berry; HOW DO SEEDS TRAVEL WITHOUT LEGS?, RUSTLE!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1640, 170, "RUSTLE!", { size: 58, d: 2.4, rot: 8 })
      + say("o001", 560, 560, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip busy under the tree by the empty pot */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "berry-tree"], scene: "hook", label: "WIDE: Momo and Basil have come in; Pip busy under the berry tree by the empty MY TREE pot",
    render: (t) => parkWide(t, { mp: [[0, "pointing"], [LB("o002") + .2, "sit"]], bp: [[0, "arms_crossed"]] }) + hookWords() + say("o002", 560, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (arms crossed): trees are tidy */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: check in a neat ring round the trunk. Trees are tidy. (arms crossed)",
    render: (t) => parkCU(1500, 820, 2.0, 6) + stageCast("basil", 1240, 1430, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("otidy") - .3, "arms_crossed"]] }) + say("o003", 620, 360, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo puzzled: any luck so far? */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo puzzled: Hmm. Any luck so far?",
    render: (t) => parkCU(300, 820, 2.0, 6) + stageCast("momo", 640, 1420, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1300, 380, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the berry tree in the park; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "berry-tree"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the berry tree in the park",
    render: (t) => { const w0 = LA("h005") + .05; return parkWide(t, { tx: 1000, px: 1000, pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], mx: 420, bx: 1580, bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["RIGHT UNDER", "THE PARENT"], ["IN A", "NEAT RING"], ["SCATTERED,", "SOME FAR AWAY"]];
function x2fixCard(t, n, o = {}) { const col = ["#7A5230", "#C2410C", "#2F7FD0"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic55(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Where will most young plants grow?";
// 7 INSERT: the berry tree close against the sky, the bulbul eating a berry; an inset: a berry cut in half, its tiny seeds inside
const cutBerry = () => `<circle r="120" fill="url(#e55Berry)" stroke="#7A0E0A" stroke-width="8"/><circle r="96" fill="#F26A55"/><circle r="70" fill="#F79A80"/>` + [...Array(9)].map((_, i) => `<ellipse cx="${n2(42 * Math.cos(i * .7))}" cy="${n2(42 * Math.sin(i * .7))}" rx="11" ry="7" transform="rotate(${n2(i * 40)} ${n2(42 * Math.cos(i * .7))} ${n2(42 * Math.sin(i * .7))})" fill="#FFF0C8" stroke="#8A5A20" stroke-width="3"/>`).join("");
function shotBerryQ(t) { return `<rect width="1920" height="1080" fill="url(#e55Sky)"/><rect y="860" width="1920" height="220" fill="url(#e55Lawn)"/>` + treeBird(t, 760, 1240, 1.75, { bigBerry: 1 })
  + chipA(t, MK("lbirds") + .3, 1420, 560, "small, sweet, red berries", 44, "#fff", P.ink)
  + (t >= MK("lseeds") - .2 ? LAB(TF(1460, 800, spring(t, MK("lseeds") - .2, .4), `<g filter="url(#drop)"><circle r="150" fill="#FFFDF6"/></g>` + cutBerry())) + chipA(t, MK("lseeds"), 1460, 1000, "tiny SEEDS inside", 44, P.sun) : ""); }
// 8 INSERT: the tree from above on a plain field; the question; "?" marks round it
function shotTopQ(t) { return TF(960, 600, 1, fieldTop55(t, { mode: "" })) + [[560, 440], [1230, 400], [700, 860], [1300, 820]].map(([x, y], i) => TF(x, y + 8 * Math.sin(t * 3 + i), spring(t, LA("l103") + .2 + i * .15, .4), T(0, 30, "?", 110, "#fff", { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` }))).join("")
  + chipA(t, LA("l103"), 960, 240, "the PARENT TREE", 46, "#fff", P.ink) + leadA(t, LA("l103") + .1, 960, 270, 960, 420); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the berry tree, a bulbul eating a berry; a berry cut open: its tiny seeds */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["berry-tree-bird"], scene: "pick", label: "INSERT: a tree with small red berries, a bulbul on a branch eating one; a berry cut open: tiny seeds inside", render: (t) => shotBerryQ(t) + HUD(t) },
  /* 8 INSERT: the tree from above on a plain field (the question) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["field-top"], scene: "pick", label: "INSERT: the tree from above on a plain field: where will most young plants grow?", render: (t) => shotTopQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three map cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three map cards (1 RIGHT UNDER THE PARENT, 2 IN A NEAT RING, 3 SCATTERED, SOME FAR AWAY), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [MK("p1um") + .2, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + say("p101", 1040, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (a neat ring: trees are tidy)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("p102") - 1.2, "arms_crossed"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (excited) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (birds fly everywhere, the seeds go with them)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1420, 1160, t, { flip: true, look: -2, achieved: true, poses: [[0, "pointing"], [MK("p3fly") + .2, "cheer"], [LB("p103") + .2, "sit"]] }) + say("p103", 700, 300, t, { maxW: 760 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the berry tree from above
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.6)">${fieldTop55(t, { mode: "", w: 900, h: 900 })}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 3). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
