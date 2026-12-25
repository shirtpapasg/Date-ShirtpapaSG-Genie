// s1.js: P5 EP7 Explained "Flowering Plants: What Comes First?" (3 Dec 2026): THE COLD OPEN (the school garden under the mango tree: Basil
// plants a tiny mango flower, stalk down, in a pot of soil (PAT-PAT!), a ripe mango on a plate beside the pot; FROM FLOWER TO MANGO: WHAT
// COMES FIRST? from the first frame; "Mango flowers have seeds in them already. Plant one, get a tree. Obviously."; Pip and Momo have come in
// (a cut: no walk poses); Pip: "Basil, what are you doing?"; Momo: "It'll sprout first"; Pip: "can a flower grow like a seed?"; Heart arrives:
// the welcome + "Let's investigate!"), THE PICK (a bird eats a juicy berry and drops its seed in a park far away: to make that seed, what must
// already have happened? 1 POLLINATION AND FERTILISATION, 2 GERMINATION ONLY, 3 NOTHING: SEEDS ARE ALWAYS THERE), THE LOCK-IN and THE PICKS
// (Momo 2, Basil 3, Pip 1).
// BASIL'S ACTION: his plain POINTING painting at his pot, the tiny mango flower stuck stalk-down in the soil right under his paw, little pats
// (hops) with PAT-PAT!: the flower is his plan, planting a flower is the mistake. No held prop, no items.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP6 Explained's s1.js; the garden (BG.garden57), the pot, the plate, the tree and the cards are p5e07art.js.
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



/* ---------------------------------------------------------------- THE SCHOOL GARDEN (BG.garden57; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const gardenW = () => stageBG("garden57", [960, 540], 1, [960, 540]);
const gardenCU = (wx, wy = 700, z = 2.0, blur = 6) => stageBG("garden57", [wx, wy], z, [960, 560], { blur });
const POT57 = [780, 1010], PLATE57 = [1000, 1020];
const pats = (t0, n = 3, d = .45) => [...Array(n)].map((_, i) => [t0 + i * d, 8]);
// the garden wide: Basil at his pot (the flower in it), the plate with the ripe mango; Pip and Momo come in at the right
function gardenWide(t, o = {}) { let s = gardenW() + TF(POT57[0], POT57[1], .62, pot57(t, { flower: o.flower !== false, seed: o.seed })) + TF(PLATE57[0], PLATE57[1], .5, plate57(t, { mango: o.mango !== false, flower: o.oldFlower }));
  if (o.basil !== 0) s += stageCast("basil", o.bx || 560, 1066, o.bh || 370, t, { poses: o.bp || [[0, "pointing"]], look: 2, ...(o.bo || {}) });
  if (o.pip !== 0) s += stageCast("pip", o.px || 1300, 1060, 330, t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -2, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1580, 1064, o.mh || 360, t, { flip: true, poses: o.mp || [[0, "surprised"]], look: -2, ...(o.mo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the garden soft behind; a crisp strip of lawn; Basil big at the left, his pointing paw at the pot, the tiny
// mango flower stuck stalk-down in its soil; the plate with the ripe mango beside the pot; FROM FLOWER TO MANGO: / WHAT COMES FIRST? slammed in
// by frame 0, PAT-PAT! from frame 0
function openFirst(t) { return stageBG("garden57", [700, 640], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF6E0" opacity=".1"/>`
  + `<path d="M0 860 Q960 830 1920 860 V1080 H0Z" fill="url(#e57Lawn)"/>` + [...Array(18)].map((_, i) => `<path d="M${40 + i * 110} ${n2(900 + 120 * h57(i, 21))} l-8 -22 m8 22 l8 -20" stroke="#3E8A36" stroke-width="5" fill="none"/>`).join("")
  + TF(1040, 1010, 1.25, pot57(t, { flower: 1, fk: .6 })) + TF(1560, 960, 1.05, plate57(t, { mango: 1 }))
  // REDO 3 Dec (teacher, the live copy at 0:07: "Basil mouth not moving as he speaks"): he pats with his pointing paw until his line, then
  // turns to us in his TALKING painting (lip-sync + blinks) for the whole line and the rest of the shot; the flower stays stuck in the soil
  + stageCast("basil", 560, 1230, 780, t, { poses: [[0, "pointing"], [TL.lines.o001.t - .04, "sit"]], look: 2, keepPose: true, jump: pats(0, 3, .5).concat(pats(2.6, 3, .5)) }); }
const hookBig = (t) => slamV2("FROM FLOWER TO MANGO:", 110, 76, "#fff", clamp((t + .25) / .3), 1100) + slamV2("WHAT COMES FIRST?", 230, 100, P.sun, clamp((t + .15) / .3), 1100);
const hookWords = () => T(960, 80, "FROM FLOWER TO MANGO: WHAT COMES FIRST?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil at his pot, the tiny mango flower stuck stalk-down in the soil, the ripe mango on a plate; the big words and PAT-PAT! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "pot", "flower"], scene: "hook", label: "INSERT (the first frame): the school garden under the mango tree; Basil plants a tiny mango flower, stalk down, in a pot of soil (PAT-PAT!); a ripe mango on a plate beside the pot; FROM FLOWER TO MANGO: WHAT COMES FIRST?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1300, 470, "PAT-PAT!", { size: 64, d: 2.4, rot: -8 }) + say("o001", 1400, 640, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil busy with the pot and the tiny flower */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "pot"], scene: "hook", label: "WIDE: Pip and Momo have come in; Basil busy with the pot and the tiny mango flower",
    render: (t) => gardenWide(t, { bp: [[0, "pointing"]], bo: { jump: pats(LA("o002") - .2, 2, .45) }, pp: [[0, "surprised"], [LB("o002") + .2, "thinking"]] }) + hookWords() + say("o002", 1280, 430, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (excited): it'll sprout first! */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: Ooh! It'll sprout first, and then make the seeds! (excited)",
    render: (t) => gardenCU(1500, 760, 2.0, 6) + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, achieved: true, poses: [[0, "surprised"], [MK("osprout") - .3, "cheer"], [LB("o003") + .2, "sit"]] }) + say("o003", 620, 320, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (thinking): can a flower grow like a seed? */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: Um... can a flower grow like a seed? (thinking)",
    render: (t) => gardenCU(300, 560, 2.0, 6) + stageCast("pip", 620, 1430, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1320, 330, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the mango tree, the pot and the plate; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "pot"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the mango tree, the pot and the plate",
    render: (t) => { const w0 = LA("h005") + .05; return gardenWide(t, { bx: 560, bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] }, px: 1290, pp: [[0, "sit"], ...waveOnce(w0 + .4)], mx: 1570, mp: [[0, "sit"], ...waveOnce(w0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["POLLINATION AND", "FERTILISATION"], ["GERMINATION", "ONLY"], ["NOTHING: SEEDS", "ARE ALWAYS THERE"]];
function x2fixCard(t, n, o = {}) { const col = ["#C2410C", "#3A2F8A", "#2F7A3A"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic57(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "What must already have happened?";
// 7 INSERT: the park: a bulbul eats a juicy berry on a small berry tree; its seed dropped on the grass far away (a dotted flight line)
function shotBird(t) { const d0 = MK("ldrops") - .1, u = clamp((t - d0) / 1.2);
  return stageBG("park55", [1100, 600], 1.3, [960, 560], { blur: 2 }) + TF(470, 1000, 1.05, berryTree55(t, {}) + TF(BT55.perch[0], BT55.perch[1], 1.1, bulbul55(t, { eat: t < d0, berry: t < d0 && Math.sin(t * 5) > .2 })))
    + (u > 0 ? `<path d="M${n2(640)} 380 Q1100 ${n2(160)} 1520 860" stroke="#fff" stroke-width="8" stroke-dasharray="18 18" fill="none" opacity=".9" pathLength="1" stroke-dashoffset="0"/>` + TF(lerp(640, 1520, u), lerp(380, 860, u) - 260 * Math.sin(u * Math.PI), .9, bulbul55(t, { fly: 1 })) : "")
    + (t > d0 + .6 ? TF(1540, 940, 1, berrySeed57(16)) : "")
    + chipA(t, MK("lberry") - .1, 470, 170, "a JUICY BERRY", 52, "#fff", "#C2410C") + chipA(t, d0 + .6, 1540, 1020, "its SEED, dropped", 44, P.sun) + chipA(t, MK("lpark") + .1, 1320, 300, "in a park, FAR AWAY", 46, "#fff", "#1F6FB0"); }
// 8 INSERT: the seed on the park grass, close (a low view; the question on screen)
function shotSeedGrass(t) { return `<rect width="1920" height="1080" fill="#BFE6FF"/><rect y="0" width="1920" height="1080" fill="url(#e57Sky)" opacity=".6"/>` + TF(1500, 300, 1.4, `<g fill="#fff" opacity=".9"><ellipse cx="0" cy="0" rx="110" ry="44"/><ellipse cx="70" cy="-24" rx="70" ry="44"/></g>`)
  + `<path d="M0 700 Q960 640 1920 700 V1080 H0Z" fill="url(#e57Lawn)"/>` + [...Array(40)].map((_, i) => { const x = h57(i, 31) * 1920, y = 720 + h57(i, 32) * 340, L = 40 + 60 * h57(i, 33); return `<path d="M${n2(x)} ${n2(y)} q${n2(-10 + 20 * h57(i, 34))} ${n2(-L * .6)} ${n2(-14 + 28 * h57(i, 35))} ${n2(-L)}" stroke="${i % 2 ? "#3E8A36" : "#5FA544"}" stroke-width="8" fill="none" stroke-linecap="round"/>`; }).join("")
  + TF(960, 800, 1, berrySeed57(80)) + chipA(t, LA("l103") + .3, 960, 1000, "THAT SEED", 50, "#fff", P.ink) + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: a bulbul eats a juicy berry; its seed dropped in a park far away */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["bulbul", "berry", "seed-far"], scene: "pick", label: "INSERT: a bulbul eats a small red berry; then its seed on the park grass, far away", render: (t) => shotBird(t) + HUD(t) },
  /* 8 INSERT: the seed on the grass, close; the question */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["seed-grass"], scene: "pick", label: "INSERT: the seed on the grass, close (the question on screen)", render: (t) => shotSeedGrass(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 POLLINATION AND FERTILISATION, 2 GERMINATION ONLY, 3 NOTHING: SEEDS ARE ALWAYS THERE), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "pointing"], [MK("p1sprout") - .3, "cheer"], [LB("p101") + .3, "sit"]], achieved: true }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 1300, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (seeds are always there. Obviously.)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("basil", 1240, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("p2obv") - .2, "arms_crossed"]] }) + say("p102", 700, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure, then sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (a seed comes from a fertilised ovule: pollination, then fertilisation)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 1)) + stageCast("pip", 700, 1420, 1160, t, { look: 2, poses: [[0, "thinking"], [MK("p3so") - .2, "pointing"]] }) + say("p103", 1200, 300, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Basil big at the left, bouncing on the ticks); inside the ring: the bulbul with its berry, the seed far away
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic57(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("basil", 250, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 1). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
