// s1.js: P5 EP8 Explained "A New Plant Moves In: Where Did the Other Plants Go?" (3 Dec 2026): THE COLD OPEN (an HDB corridor by day: Pip
// squeezes one more seedling into a small pot already crammed with seedlings (SQUISH!); WHERE DID THE OTHER PLANTS GO? from the first frame;
// "One more! More plants, more friends. They help each other grow!"; Momo and Basil have come in (a cut: no walk poses); Momo: "Pip, what are
// you doing?"; Basil: "There's room for everyone"; Momo: "That pot looks very crowded"; Heart arrives: the welcome + "Let's investigate!"),
// THE PICK (a fast-growing new plant moves into a patch of land: twelve weeks later, the plants that were there first? 1 MORE: THEY HELP EACH
// OTHER, 2 FEWER, 3 THE SAME), THE LOCK-IN and THE PICKS (Pip 1, Basil 3, Momo 2).
// PIP'S ACTION: his TALKING painting (so his mouth moves on his line: teacher, 3 Dec) right behind the crammed pot, the one more seedling held
// in his two paws (lib.js buddy0 o.held, drawn inside the painting), its root ball pushed down into the soil between the others (little
// dips, SQUISH!). No items; never keepPose on a speaking buddy.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP7 Explained's s1.js; the corridor is ep02art.js (BG.cor02), the pots, the plot and the cards are p5e08art.js.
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





/* ---------------------------------------------------------------- THE HDB CORRIDOR (BG.cor02; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const corW = () => stageBG("cor02", [960, 540], 1, [960, 540]);
const corCU = (wx, wy = 880, z = 2.0, blur = 6) => stageBG("cor02", [wx, wy], z, [960, 560], { blur });
const POT58 = [600, 1000];
const dips = (t0, n = 3, d = .5) => [...Array(n)].map((_, i) => t0 + i * d);
// the corridor wide: the crammed pot by door 1, Pip right behind it holding the one more seedling; Momo and Basil at the right
function corWide(t, o = {}) { let s = corW();
  if (o.pip !== 0) s += stageCast("pip", o.px || 520, o.py || 952, 330, t, { poses: o.pp || [[0, "sit"]], look: 3, held: o.held === false ? null : heldSeedling58({ dip: o.dip }), ...(o.po || {}) });
  s += TF(POT58[0], POT58[1], .72, crowdPot58(t, { squish: o.dip }));
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1290, 1066, 340, t, { flip: true, poses: o.mp || [[0, "surprised"]], look: -3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1590, 1070, 360, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the corridor by door 1 (blurred); the crammed pot big; Pip right behind it, the one more seedling in his paws
// pushed down between the others; WHERE DID THE / OTHER PLANTS GO? slammed in by frame 0, SQUISH! from frame 0
const OPEN58 = { px: 740, py: 990, ph: 720, pot: [940, 1112], pk: 1.25 };
function openFirst(t) { return corCU(560, 900, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>`
  + stageCast("pip", OPEN58.px, OPEN58.py, OPEN58.ph, t, { poses: [[0, "sit"]], look: 2, held: heldSeedling58({ dip: .1 }) })
  + TF(OPEN58.pot[0], OPEN58.pot[1], OPEN58.pk, crowdPot58(t, { squish: .1 })); }
const hookBig = (t) => slamV2("WHERE DID THE", 110, 76, "#fff", clamp((t + .25) / .3), 1380) + slamV2("OTHER PLANTS GO?", 226, 96, P.sun, clamp((t + .15) / .3), 1380);
const hookWords = () => T(960, 80, "WHERE DID THE OTHER PLANTS GO?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip squeezes one more seedling into the crammed pot; the big words and SQUISH! from frame 0 */
  { t0: 0, kind: "INS", subj: ["pip", "crowded-pot"], scene: "hook", label: "INSERT (the first frame): an HDB corridor by day; Pip squeezes one more seedling into a small pot crammed with seedlings, leaves overlapping; WHERE DID THE OTHER PLANTS GO?, SQUISH!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 1560, 560, "SQUISH!", { size: 66, d: 2.4, rot: 7 }) + say("o001", 1400, 640, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip busy with the crammed pot */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "crowded-pot"], scene: "hook", label: "WIDE: Momo and Basil have come in; Pip busy with the crammed pot",
    render: (t) => corWide(t, { dip: LA("o002") - .3, mp: [[0, "surprised"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 1280, 430, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (sure, arms crossed after his line): there's room for everyone */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: Don't worry. There's room for everyone. Obviously. (arms crossed)",
    render: (t) => corCU(1500, 900, 2.0, 6) + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "arms_crossed"]] }) + say("o003", 620, 320, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (thinking): that pot looks very crowded */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: Hmm. That pot looks very crowded. (thinking)",
    render: (t) => corCU(700, 900, 2.0, 6) + stageCast("momo", 620, 1430, 1170, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1320, 330, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the crammed pot; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "crowded-pot"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the crammed pot in the corridor",
    render: (t) => { const w0 = LA("h005") + .05; return corWide(t, { held: false, pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["MORE: THEY HELP", "EACH OTHER"], ["FEWER", ""], ["THE SAME", ""]];
function x2fixCard(t, n, o = {}) { const col = ["#2F7A3A", "#C2410C", "#3A2F8A"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic58(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "12 weeks later: more, fewer or the same?";
// the plot (world units: BG.plot58 at zoom z, the plants drawn through the same camera)
const plotBG = (t, wp, z, o = {}) => stageBG("plot58", wp, z, [960, 540], { blur: o.blur, world: () => plotPlants58(t, o) + (o.fence !== false ? fence58() : "") + (o.extra ? o.extra(t) : "") });
// 7 INSERT: the plot of mixed shrubs and ferns; one new leafy shrub (plant C) with small white flowers at its edge
function shotPlotNew(t) { return plotBG(t, [1200, 760], 1.35, { c: 1, ck: .75 }) + chipA(t, MK("lnew") - .1, 1180, 330, "a FAST-GROWING NEW PLANT", 46, "#fff", "#7A3AB8") + leadA(t, MK("lnew") + .1, 1260, 380, 1560, 520)
  + chipA(t, MK("lland") - .1, 640, 980, "the plants that grew here first", 42, P.sun); }
// 8 INSERT: TWELVE WEEKS LATER: the plot soft behind, a big calendar card, a "?" over the plants that were there first
function shotLater(t) { const c0 = LA("l103") - .2;
  return plotBG(t, [900, 700], 1.15, { c: 1, ck: .75, blur: 6 }) + `<rect width="1920" height="1080" fill="#1A1440" opacity=".35"/>`
    + TF(560, 520, spring(t, c0, .45), `<g filter="url(#drop)"><rect x="-260" y="-230" width="520" height="460" rx="30" fill="#FFFDF4"/></g><rect x="-260" y="-230" width="520" height="110" rx="30" fill="#C2410C"/><rect x="-260" y="-150" width="520" height="30" fill="#C2410C"/>`
      + T(0, -150, "WEEK", 54, "#fff", { ls: 4 }) + T(0, 70, "12", 220, P.ink) + T(0, 180, "12 WEEKS LATER", 44, "#C2410C", { ls: 2 }))
    + (t > MK("lfirst") - .2 ? TF(1300, 560, spring(t, MK("lfirst") - .2, .4) * (1 + .04 * Math.sin(t * 5)), T(0, 70, "?", 260, "#FFD34D", { x: `stroke="${P.ink}" stroke-width="14" paint-order="stroke"` })) : "") + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: a plot of mixed shrubs and ferns; one new leafy shrub with small white flowers at its edge */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["plot", "plant-c-edge"], scene: "pick", label: "INSERT: a plot of mixed shrubs and ferns; one new leafy shrub with small white flowers at its edge", render: (t) => shotPlotNew(t) + HUD(t) },
  /* 8 INSERT: TWELVE WEEKS LATER; a "?" over the plants that were there first */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["later-card"], scene: "pick", label: "INSERT: a card 12 WEEKS LATER over the plot (soft), a ? over the plants that were there first", render: (t) => shotLater(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 MORE: THEY HELP EACH OTHER, 2 FEWER, 3 THE SAME), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 430, 1330, 740, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 930, 1330, 720, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LB("p101") + .3, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 900, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (the same: there's room for everyone. Obviously.)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("basil", 1240, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 700, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 2; MINERAL SALTS pops */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (fewer: the new plant grabs the water and the mineral salts); MINERAL SALTS pops",
    render: (t) => bg("stage") + TF(1560, 660, .55, x2fixCard(t, 2)) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LB("p103") + .2, "sit"]] }) + say("p103", 1200, 300, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the plot, plant C at its edge, a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic58(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 430, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
