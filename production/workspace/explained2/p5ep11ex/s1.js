// s1.js: P5 EP11 Explained "Evaporation: Temperature, Surface Area, Wind | Where Did the Water in the Laundry Go?" (3 Dec 2026): THE COLD
// OPEN (the HDB corridor by day: Basil's wet towel, rolled up tight, stands on its end on a stool like a tower, dripping (DRIP!); school shirts
// on the laundry poles behind; WHERE DID THE WATER IN THE LAUNDRY GO? from the first frame; "A tall towel tower. Tall things dry faster.
// Obviously."; Momo and Pip have come in (a cut: no walk poses); Momo: "Basil, what are you doing?"; Pip: "Um... rolled or spread out, it's the
// same water. Same time?"; Momo: "Hmm. It still looks very wet."; Heart arrives: the welcome + "Let's investigate!"), THE PICK (the same water
// in a wide plate and in a tall, narrow glass, on one table: which one is dry first? 1 THE TALL GLASS, 2 BOTH AT THE SAME TIME, 3 THE WIDE
// PLATE), THE LOCK-IN and THE PICKS (Basil 1, Pip 2, Momo 3).
// BASIL'S ACTION: his pointing painting at the towel tower before and after his line, his TALKING painting while he speaks (teacher, 3 Dec: a
// buddy never speaks without a moving mouth); the towel and the stool are code art beside him (no held props).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP10 Explained's s1.js; the corridor is ep02art.js (BG.cor02), the towel, the stool, the poles, the plate, the glass and the
// cards are p5e11art.js.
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
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h511(i, seed) * 1650)}" cy="${n2(120 + h511(i, seed + 1) * 840)}" r="${n2(70 + 60 * h511(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const qBadge = (t, x, y, k = 1) => TF(x, y, k, `<g transform="rotate(${n2(4 * Math.sin(t * 1.7))})"><g filter="url(#dropS)"><circle r="56" fill="#FFD34D" stroke="${INK511}" stroke-width="7"/></g>` + T(0, 30, "?", 86, INK511) + `</g>`);

/* ---------------------------------------------------------------- THE HDB CORRIDOR (BG.cor02; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const corW = () => stageBG("cor02", [960, 540], 1, [960, 540]);
const corCU = (wx, wy = 880, z = 2.0, blur = 6) => stageBG("cor02", [wx, wy], z, [960, 560], { blur });
// the stool with the towel tower on it at (x, y) scale k; drips run off the seat's edge (DRIP!)
const towerAt = (t, x, y, k, o = {}) => TF(x, y, k, stool511() + TF(0, -250, 1, towelTower511(t, { puddle: .9 }))
  + [0, 1, 2].map((i) => fallDrop511(-112 + i * 224 / 2 * (i === 1 ? 0 : 1) + (i === 1 ? 104 : 0), -246, o.drip === undefined ? 230 : o.drip, (t * .8 + i * .33) % 1, 9)).join(""));
// the laundry pole stand behind, school shirts hanging wet (o.wet)
const rackAt = (t, x, y, k, wet = 1) => TF(x, y, k, poleRack511(t, { w: 900, h: 560, sk: .78, shirts: [[-260, wet, 0], [20, wet, 1.3], [290, wet * .9, 2.1]] }));
// the corridor WIDE: the rack behind, Basil's towel tower on its stool at the left; Basil by it, Momo and Pip at the right
function corWide(t, o = {}) { let s = corW() + rackAt(t, 1180, 880, .62, o.wet === undefined ? 1 : o.wet) + towerAt(t, 500, 1020, .95);
  if (o.basil !== 0) s += stageCast("basil", o.bx || 840, 1060, 370, t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -3, ...(o.bo || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1320, 1066, 340, t, { flip: true, poses: o.mp || [[0, "surprised"]], look: -3, ...(o.mo || {}) });
  if (o.pip !== 0) s += stageCast("pip", o.px || 1610, 1070, 330, t, { flip: true, poses: o.pp || [[0, "surprised"]], look: -3, ...(o.po || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the corridor soft behind; the stool and Basil's dripping towel tower big at the left; Basil big at the right
// pointing at it; the shirts on the poles soft behind; WHERE DID THE WATER IN / THE LAUNDRY GO?; DRIP!
function openFirst(t) { const m0 = LA("o001") - .15, m1 = LB("o001") + .15;
  return corCU(900, 760, 1.5, 4) + `<g filter="url(#stB3)">${rackAt(t, 1150, 700, .75)}</g>` + towerAt(t, 640, 1090, 1.25)
    + stageCast("basil", 1380, 1110, 640, t, { flip: true, look: -2, poses: [[0, "pointing"], [m0, "sit"], [m1, "pointing"]] }); }
const hookBig = (t) => slamV2("WHERE DID THE WATER IN", 110, 74, "#fff", clamp((t + .25) / .3), 960) + slamV2("THE LAUNDRY GO?", 224, 86, P.sun, clamp((t + .15) / .3), 960);
const hookWords = () => T(960, 140, "WHERE DID THE WATER IN THE LAUNDRY GO?", 42, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil's towel tower dripping on its stool; the big words, DRIP! from frame 0 */
  { t0: 0, kind: "INS", subj: ["basil", "towel-tower"], scene: "hook", label: "INSERT (the first frame): the HDB corridor; Basil's wet towel rolled up tight, standing on its end on a stool like a tower, dripping; shirts on the poles behind; WHERE DID THE WATER IN THE LAUNDRY GO?, DRIP!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.2, 330, 720, "DRIP!", { size: 62, d: 1.4, rot: -7 }) + say("o001", 1300, 400, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Momo and Pip have come in (a cut: no walk or run poses); Basil by the towel tower */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "towel-tower"], scene: "hook", label: "WIDE: Momo and Pip have come in, standing in the corridor; Basil by his towel tower on the stool; the shirts on the poles",
    render: (t) => corWide(t, { mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "surprised"]], pp: [[0, "surprised"]] }) + hookWords() + say("o002", 1220, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (same time?) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: Um... rolled or spread out, it's the same water. Same time? (thinking)",
    render: (t) => corCU(1500, 900, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFE2C0" opacity=".16"/>` + qBadge(t, 500, 330, 1.1)
      + stageCast("pip", 1320, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 760, 560, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo peering at the dripping towel tower */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "towel-tower"], scene: "hook", label: "CLOSE-UP: Momo: Hmm. It still looks very wet. (peering at the dripping towel tower)",
    render: (t) => corCU(400, 800, 2.0, 6) + `<rect width="1920" height="1080" fill="#D8ECFF" opacity=".16"/>` + towerAt(t, 1380, 1260, 1.6)
      + stageCast("momo", 620, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + chipA(t, MK("owet") - .1, 1380, 150, "VERY WET", 50, "#fff", "#2F6FA8") + say("o004", 1000, 300, t, { maxW: 520 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio in the corridor by the towel tower and the laundry poles; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "towel-tower"], scene: "welcome", label: "WIDE: Heart arrives: the trio in the HDB corridor by the towel tower and the laundry poles",
    render: (t) => { const w0 = LA("h005") + .05; return corWide(t, { bx: 900, mx: 1300, px: 1640, pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["THE TALL", "GLASS"], ["BOTH AT THE", "SAME TIME"], ["THE WIDE", "PLATE"]];
function x2fixCard(t, n, o = {}) { const col = ["#2F6FA8", "#C2410C", "#1F7A3A"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic511(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 52), "#fff") + T(0, 212, l2, fit(l2, 52), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Which one is dry first?";
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
// 7 INSERT: a wide dinner plate and a tall, narrow glass on a table (a pale sky ground); the same jug pours 50 ML into each
function shotPour(t) { const a = LA("l102"), u = clamp((t - a) / 2.4), g = MK("lglass") - .3;
  return softGround("#DCEEFB", "#FFFFFF", 31) + tableTop(880) + TF(620, 950, 1.35, plate511(t, { w: t < MK("lplate") ? .2 + .8 * u : 1 })) + TF(1300, 950, 1.35, glass511(t, { w: 1 }))
    + (t < g ? TF(lerp(640, 600, u), 560, 1, jugPour511(t, { len: 330, on: u < 1 ? 1 : 0 })) : TF(1240, 330, 1, jugPour511(t, { len: 140 })))
    + chipA(t, MK("lplate") - .1, 620, 1010, "A WIDE PLATE: 50 ML", 42, "#fff", "#1F7A3A") + chipA(t, MK("lglass") - .1, 1300, 1010, "A TALL GLASS: 50 ML", 42, "#fff", "#2F6FA8"); }
// 8 INSERT: the plate and the glass side by side on one table (a deep teal ground), a clock above them; the question
function shotTableQ(t) { return softGround("#174A5A", "#2F6F7F", 41) + tableTop(920, "#A9703C") + TF(640, 990, 1.45, plate511(t, {})) + TF(1280, 990, 1.45, glass511(t, {}))
  + TF(960, 330, 1.0, `<circle r="110" fill="#FFFDF6" stroke="${P.ink}" stroke-width="10"/>` + [...Array(12)].map((_, i) => `<path d="M${n2(88 * Math.sin(i * Math.PI / 6))} ${n2(-88 * Math.cos(i * Math.PI / 6))} L${n2(98 * Math.sin(i * Math.PI / 6))} ${n2(-98 * Math.cos(i * Math.PI / 6))}" stroke="${P.ink}" stroke-width="6"/>`).join("")
      + `<path d="M0 0 L${n2(60 * Math.sin(t * .8))} ${n2(-60 * Math.cos(t * .8))}" stroke="${P.ink}" stroke-width="9" stroke-linecap="round"/><path d="M0 0 L${n2(80 * Math.sin(t * 4))} ${n2(-80 * Math.cos(t * 4))}" stroke="#C2410C" stroke-width="5" stroke-linecap="round"/><circle r="10" fill="${P.ink}"/>`)
  + chipA(t, MK("ltable") - .1, 960, 560, "THE SAME TABLE", 44, P.sun) + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: a wide plate and a tall, narrow glass; the same jug pours 50 ML into each */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["plate-glass-pour"], scene: "pick", label: "INSERT: a wide dinner plate and a tall narrow glass, the same jug pouring 50 ML into each", render: (t) => shotPour(t) + HUD(t) },
  /* 8 INSERT: the plate and the glass on one table, a clock above them (the question on screen) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["plate-glass-q"], scene: "pick", label: "INSERT: the plate and the glass on one table, a clock above them (the question on screen)", render: (t) => shotTableQ(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE TALL GLASS, 2 BOTH AT THE SAME TIME, 3 THE WIDE PLATE), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (on a deep ocean-blue ground: the lock-in card after it is on the purple stage, so the cut changes the picture; shot_rules (ii) on the video) */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#2B7FA6", c1: "#0C2F45" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "sit"], [LB("p101") + .2, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + say("p101", 700, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (both at the same time)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 2)) + stageCast("pip", 1240, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("p102") + .2, "thinking"]] }) + say("p102", 700, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (the wide plate: the water's all spread out)",
    render: (t) => softGround("#5A4A9A", "#8A7AC8", 51) + TF(1560, 660, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "sit"], [LB("p103") + .2, "pointing"]] }) + say("p103", 1200, 300, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the plate and the glass, a ? on each
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic511(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 420, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
