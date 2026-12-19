// s1.js: P5 EP10 Explained "Condensation: Water Vapour, Cooler Surface | Where Do the Drops on a Cold Can Come From?" (3 Dec 2026): THE COLD
// OPEN (a kopitiam marble table: Momo tucks a paper napkin under each of two drinks, her own steel bottle and Basil's cold can from the fridge
// (SWISH!); WHERE DO THE DROPS ON A COLD CAN COME FROM? from the first frame; "Napkins for everyone! Every bottle on a table drips, so I'm
// ready!"; Pip and Basil have come in (a cut: no walk poses); Pip: "Momo, what are you doing?"; Basil: "Mine is fresh from the fridge. Very
// refreshing."; Pip: "Um... does every bottle really drip?"; Heart arrives: the welcome + "Let's investigate!"), THE PICK (two metal bottles,
// one from the fridge, one on the table all day: where do droplets form outside? 1 ONLY ON THE COLD BOTTLE, 2 ON BOTH BOTTLES, 3 ONLY ON THE
// BOTTLE FROM THE TABLE), THE LOCK-IN and THE PICKS (Momo 2, Basil 3, Pip 1; Pip's reason in its own shot: WATER VAPOUR and LOSES HEAT pop).
// THE BUDDIES ARE PET-SIZED: at the kopitiam they stand ON the marble table top, among the drinks (the kopitiam soft behind).
// MOMO'S ACTION: her pointing painting at the drinks before and after her line, her TALKING painting while she speaks (teacher, 3 Dec: a
// buddy never speaks without a moving mouth); the napkins slide under the drinks as code art (the second already under way in frame 0).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP9 Explained's s1.js; the kopitiam, the drinks, the napkins and the cards are p5e10art.js.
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
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h510(i, seed) * 1650)}" cy="${n2(120 + h510(i, seed + 1) * 840)}" r="${n2(70 + 60 * h510(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const qBadge = (t, x, y, k = 1) => TF(x, y, k, `<g transform="rotate(${n2(4 * Math.sin(t * 1.7))})"><g filter="url(#dropS)"><circle r="56" fill="#FFD34D" stroke="${INK510}" stroke-width="7"/></g>` + T(0, 30, "?", 86, INK510) + `</g>`);

/* ---------------------------------------------------------------- THE KOPITIAM (the marble table; the drinks on their napkins) ---------------------------------------------------------------- */
// the drinks on the table at (x, y) scale k: the napkin, then the drink; o.nap (a time): the napkin slides in from the right under it
const napAt = (t, x, y, k, o = {}) => { const u = o.nap === undefined ? 1 : eo(clamp((t - o.nap) / .55)); return u <= 0 ? "" : TF(x + (1 - u) * 260 * k, y + 6 * k, k, napkin510({ wet: o.wet })); };
const bottleAt = (t, x, y, k, o = {}) => napAt(t, x, y, k, o) + TF(x, y, k, bottle510(t, o));
const canAt = (t, x, y, k, o = {}) => napAt(t, x, y, k, o) + TF(x, y, k, can510(t, o));
// the droplets beading on the cold can while it stands (from the first frame)
const canDrops = (t) => clamp(.18 + t * .035, 0, .75);
// the kopitiam WIDE: the marble top from y 860, the drinks in the middle; o.pip / o.momo / o.basil (0 = not drawn)
const BTL = [760, 1000, .8], CAN = [1000, 1000, .8];
function kopiWide(t, o = {}) { let s = kopiBG510([960, 540], 1.0, 0) + marble510(860) + bottleAt(t, BTL[0], BTL[1], BTL[2], { drops: o.bdrops || 0 }) + canAt(t, CAN[0], CAN[1], CAN[2], { drops: o.cdrops === undefined ? canDrops(t) : o.cdrops, nap: o.nap });
  if (o.pip !== 0) s += stageCast("pip", o.px || 360, 1010, 330, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1300, 1050, 340, t, { flip: true, poses: o.mp || [[0, "pointing"]], look: -3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1640, 1056, 360, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the kopitiam soft behind; Momo big on the marble table beside the two drinks, pointing at them; her bottle on
// its napkin, the second napkin sliding under Basil's cold can (SWISH!, already under way in frame 0); a little stack of napkins by her paw;
// WHERE DO THE DROPS ON / A COLD CAN COME FROM?
const NAP0 = -.3;   // the second napkin is already sliding in the first frame
function openFirst(t) { const m0 = LA("o001") - .15, m1 = LB("o001") + .15;
  return kopiBG510([900, 520], 1.8, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>` + marble510(930)
    + TF(1150, 1000, 1.1, napkin510() + `<g transform="translate(6 -10)">${napkin510()}</g><g transform="translate(-4 -20)">${napkin510()}</g>`)
    + bottleAt(t, 470, 1010, 1.25, {}) + canAt(t, 820, 1010, 1.25, { drops: canDrops(t), nap: NAP0 })
    + stageCast("momo", 1480, 1040, 660, t, { flip: true, look: -2, poses: [[0, "pointing"], [m0, "sit"], [m1, "pointing"]] }); }
const hookBig = (t) => slamV2("WHERE DO THE DROPS ON", 110, 74, "#fff", clamp((t + .25) / .3), 860) + slamV2("A COLD CAN COME FROM?", 224, 80, P.sun, clamp((t + .15) / .3), 860);
const hookWords = () => T(960, 128, "WHERE DO THE DROPS ON A COLD CAN COME FROM?", 42, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo tucks the napkins under the two drinks; the big words, SWISH! from frame 0 */
  { t0: 0, kind: "INS", subj: ["momo", "drinks"], scene: "hook", label: "INSERT (the first frame): a kopitiam marble table; Momo tucks a paper napkin under each of two drinks (her steel bottle, Basil's cold can, the second napkin sliding in); WHERE DO THE DROPS ON A COLD CAN COME FROM?, SWISH!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.2, 1060, 700, "SWISH!", { size: 62, d: 1.2, rot: -7 }) + say("o001", 1380, 360, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in (a cut: no walk or run poses); Momo busy with the napkins */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "drinks"], scene: "hook", label: "WIDE: Pip and Basil have come in, standing on the marble table; Momo by the two drinks on their napkins",
    render: (t) => kopiWide(t, { mp: [[0, "pointing"]], pp: [[0, "surprised"]], bp: [[0, "surprised"]] }) + hookWords() + say("o002", 640, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil with his cold can from the fridge, standing on the table beside him */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil", "can"], scene: "hook", label: "CLOSE-UP: Basil: Mine is fresh from the fridge. Very refreshing. (his cold can on the table beside him)",
    render: (t) => kopiBG510([1500, 600], 2.0, 6) + `<rect width="1920" height="1080" fill="#D8ECFF" opacity=".16"/>` + marble510(1000) + canAt(t, 1400, 1040, 2.0, { drops: canDrops(t), frost: 1 })
      + stageCast("basil", 650, 1400, 1180, t, { look: 2, poses: [[0, "sit"], [LB("o003") + .1, "pointing"]] })
      + chipA(t, MK("ofridge") - .1, 1400, 500, "FROM THE FRIDGE", 46, "#fff", "#2F6FA8") + say("o003", 1220, 230, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (every bottle?) by Momo's dry bottle */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "bottle"], scene: "hook", label: "CLOSE-UP: Pip: Um... does every bottle really drip? (by Momo's bottle on its napkin)",
    render: (t) => kopiBG510([420, 640], 2.0, 6) + `<rect width="1920" height="1080" fill="#FFE2C0" opacity=".16"/>` + marble510(1000) + bottleAt(t, 520, 1040, 1.6, {}) + qBadge(t, 520, 280, 1.1)
      + stageCast("pip", 1320, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 980, 240, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the kopitiam table, the two drinks on their napkins; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "drinks"], scene: "welcome", label: "WIDE: Heart arrives: the trio on the kopitiam table by the two drinks on their napkins",
    render: (t) => { const w0 = LA("h005") + .05; return kopiWide(t, { pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["ONLY ON THE", "COLD BOTTLE"], ["ON BOTH", "BOTTLES"], ["ONLY ON THE BOTTLE", "FROM THE TABLE"]];
function x2fixCard(t, n, o = {}) { const col = ["#2F6FA8", "#C2410C", "#1F7A3A"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic510(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 52), "#fff") + T(0, 212, l2, fit(l2, 52), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Where will droplets form outside?";
// 7 INSERT: two identical steel bottles on a wooden table (a pale sky ground); the FROM THE FRIDGE tag on the left one as it is said
function shotTwoBottles(t) { const tg = MK("lfridge") - .2;
  return softGround("#DCEEFB", "#FFFFFF", 31) + `<rect y="880" width="1920" height="200" fill="#C8955E"/><path d="M0 880 H1920" stroke="#7E4F27" stroke-width="8"/>`
    + TF(700, 940, 1.35, bottle510(t, { tag: t > tg ? 1 : 0, frost: t > tg ? clamp((t - tg) / .5) : 0 })) + TF(1220, 940, 1.35, bottle510(t, {}))
    + chipA(t, MK("ltwo") - .1, 960, 300, "TWO METAL BOTTLES", 50, "#fff", "#2F6FA8") + chipA(t, tg, 700, 1010, "just out of the fridge", 42, P.sun); }
// 8 INSERT: the two bottles close (a deep teal ground), a "?" on each; ON THE TABLE ALL DAY on the right one; the question
function shotBottlesQ(t) { return softGround("#174A5A", "#2F6F7F", 41) + `<rect y="940" width="1920" height="140" fill="#A9703C"/>`
  + TF(560, 1000, 1.55, bottle510(t, { tag: 1, frost: 1 })) + TF(1300, 1000, 1.55, bottle510(t, {})) + qBadge(t, 560, 270, 1.0) + qBadge(t, 1300, 270, 1.0)
  + chipA(t, MK("lday") - .3, 1650, 640, "ON THE TABLE ALL DAY", 40, "#fff", "#C2410C") + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: two identical steel bottles, the FROM THE FRIDGE tag on one */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["two-bottles"], scene: "pick", label: "INSERT: two identical steel bottles on a table; a FROM THE FRIDGE tag on one", render: (t) => shotTwoBottles(t) + HUD(t) },
  /* 8 INSERT: the two bottles close, a ? on each; ON THE TABLE ALL DAY */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["bottles-q"], scene: "pick", label: "INSERT: the two bottles close, a ? on each (the question on screen); ON THE TABLE ALL DAY", render: (t) => shotBottlesQ(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 ONLY ON THE COLD BOTTLE, 2 ON BOTH BOTTLES, 3 ONLY ON THE BOTTLE FROM THE TABLE), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "sit"], [LB("p101") + .2, "pointing"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 1300, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (the table one: it's been sweating all day. Obviously.)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("basil", 1240, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 700, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure, then sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (only the cold one)",
    render: (t) => bg("stage") + TF(1560, 660, .55, x2fixCard(t, 1)) + stageCast("pip", 640, 1430, 1170, t, { look: 2, poses: [[0, "sit"], [LB("p103") + .2, "thinking"]] }) + say("p103", 1200, 300, t, { maxW: 640 }) + HUD(t) },
  /* 15 MEDIUM: Pip's reason by the cold bottle (a lilac ground of its own): WATER VAPOUR and LOSES HEAT pop */
  { t0: gapCut("p103", "p103b"), kind: "MED", subj: ["pip", "cold-bottle"], scene: "picks", label: "MEDIUM: Pip by the cold bottle: The water vapour in the air loses heat to it. (WATER VAPOUR and LOSES HEAT pop)",
    render: (t) => softGround("#5A4A9A", "#8A7AC8", 51) + `<rect y="960" width="1920" height="120" fill="#A9703C"/>` + TF(1120, 1000, 1.5, bottle510(t, { tag: 1, frost: 1 }))
      + stageCast("pip", 420, 1060, 560, t, { look: 2, poses: [[0, "sit"], [LB("p103b") + .2, "pointing"]] }) + say("p103b", 760, 230, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Momo big at the left, bouncing on the ticks); inside the ring: the two bottles, a ? on each
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic510(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("momo", 250, 1076, 430, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
