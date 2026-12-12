// s1.js: P5 EP9 Explained "Melting, Freezing, Boiling: Why Won't the Thermometer Budge?" (3 Dec 2026): THE COLD OPEN (a void deck birthday
// party: a glass jug of ice water on the party table, ice cubes still floating, a lab thermometer in it (its reading hidden by a "?" tag),
// ONE HOUR LATER; Pip dips his can of drink in for one second and whips it out (DUNK! ZIP!); WHY WON'T THE THERMOMETER BUDGE? from the first
// frame; "Quick dip only! Ice water is colder than zero. My drink would freeze solid!"; Basil and Momo have come in (a cut: no walk poses);
// Basil: "Pip, what are you doing?"; Momo: "that water must be warm!"; Basil: "Two buddies, two guesses. Hmm."; Heart arrives: the welcome +
// "Let's investigate!"), THE PICK (ice cubes still floating in Pip's party jug after an hour: the thermometer reads? 1 BELOW 0 °C, 2 ABOUT
// 30 °C, 3 0 °C), THE LOCK-IN and THE PICKS (Pip 1, Momo 2, Basil 3).
// THE BUDDIES ARE PET-SIZED: at the party they stand ON the long party table, among the cake, the cups and the jug (the void deck soft behind).
// PIP'S ACTION: his TALKING painting (so his mouth moves on his line: teacher, 3 Dec) right behind the jug, the can held in his paws (lib.js
// buddy0 o.held, drawn inside the painting), dipped into the ice water for one second and whipped out. No items; never keepPose on a speaker.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP8 Explained's s1.js; the void deck is the baked vdv2 (P4), the party, the jug and the cards are p5e09art.js.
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
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h59(i, seed) * 1650)}" cy="${n2(120 + h59(i, seed + 1) * 840)}" r="${n2(70 + 60 * h59(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;

/* ---------------------------------------------------------------- THE PARTY (the vdv2 void deck + the party dressing; the long party table) ---------------------------------------------------------------- */
// the void deck behind (world wp at screen sp, zoom z, blur), the bunting / banner / balloons drawn through the same camera
const partyBG = (wp, z, blur = 0, sp = [960, 540]) => stageBG("vdv2", wp, z, sp, { blur, world: () => partyDecor59(window._T || 0) });
// the long party table's top, seen from a little above, filling the frame from y ty down (the buddies stand on it); its back edge a line
const tableTop = (ty, o = {}) => `<path d="M-20 ${ty} H1940 V1100 H-20Z" fill="url(#e59Cloth)"/><path d="M-20 ${ty} H1940" stroke="${INK59}" stroke-width="6"/>`
  + [...Array(9)].map((_, i) => `<path d="M${-60 + i * 260} ${ty} L${-300 + i * 300} 1100" stroke="#F4BCD2" stroke-width="10" opacity=".55"/>`).join("") + `<rect y="${ty}" width="1920" height="40" fill="#E9A9C2" opacity=".25"/>`;
// the jug of ice water on the table at (x, y) scale k, its thermometer (o.hide: the "?" tag; o.T), drawn back / what is inside / front
function jugAt(t, x, y, k, o = {}) { const j = jug59(t, { ice: o.ice === undefined ? 4 : o.ice, melt: o.melt }), tx = x + 78 * k, ty = y - 50 * k, tk = .34 * k; return TF(x, y, k, j.back) + (o.inside ? o.inside : "")
  + thermoIn59(t, tx, ty, tk, { T: o.T === undefined ? 0 : o.T, trace: o.trace, lit: o.lit }) + TF(x, y, k, j.front) + (o.hide ? qTag59(t, tx, ty, tk) : ""); }
// the party WIDE: the table top from y 860, the cake and the cups at the back, the jug by Pip; o.pip / o.momo / o.basil (0 = not drawn)
const JUGW = [700, 1012, .66];
function partyWide(t, o = {}) { let s = partyBG([960, 540], 1.0, 0) + tableTop(860) + TF(1060, 900, .8, cake59(t)) + TF(1340, 896, .9, cups59());
  if (o.pip !== 0) s += stageCast("pip", o.px || 560, 1010, 330, t, { poses: o.pp || [[0, "sit"]], look: 3, held: o.held === false ? null : heldCan59({ dip: o.dip, cold: o.cold }), ...(o.po || {}) });
  s += jugAt(t, JUGW[0], JUGW[1], JUGW[2], { hide: o.hide !== false, T: 0 });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 1290, 1050, 340, t, { flip: true, poses: o.mp || [[0, "surprised"]], look: -3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1620, 1056, 360, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the party soft behind; Pip big on the table right behind the jug, the can in his paws dipped into the ice water
// (DUNK!) and whipped out (ZIP!); the thermometer in the jug, its reading hidden by "?"; ONE HOUR LATER; WHY WON'T THE / THERMOMETER BUDGE?
const OPEN59 = { px: 520, py: 1010, ph: 640, jug: [568, 1030, 1.0] };
const DIP0 = -.25;   // the first dip is already under way in the first frame
const dipAt = () => MK("odip") - .25;
function openFirst(t) { const dip = t < dipAt() - .05 ? DIP0 : dipAt();
  return partyBG([760, 520], 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>` + tableTop(960) + TF(1180, 980, 1.2, cake59(t))
    + stageCast("pip", OPEN59.px, OPEN59.py, OPEN59.ph, t, { poses: [[0, "sit"]], look: 2, held: heldCan59({ dip }) })
    + jugAt(t, OPEN59.jug[0], OPEN59.jug[1], OPEN59.jug[2], { hide: true })
    + TF(1560, 880, .82, hourCard59(t)); }
const hookBig = (t) => slamV2("WHY WON'T THE", 110, 76, "#fff", clamp((t + .25) / .3), 1290) + slamV2("THERMOMETER BUDGE?", 224, 80, P.sun, clamp((t + .15) / .3), 1290);
const hookWords = () => T(960, 80, "WHY WON'T THE THERMOMETER BUDGE?", 48, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip dips his can into the ice water; the big words, DUNK! and ZIP! from frame 0 */
  { t0: 0, kind: "INS", subj: ["pip", "party-jug"], scene: "hook", label: "INSERT (the first frame): a void deck birthday party; Pip dips his can into a jug of ice water (ice still floating, a thermometer in it, its reading hidden by ?); ONE HOUR LATER; WHY WON'T THE THERMOMETER BUDGE?, DUNK! ZIP!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.15, 960, 600, "DUNK!", { size: 64, d: 1.1, rot: -7 }) + sfxWord(t, DIP0 + 1.05, 990, 500, "ZIP!", { size: 66, d: 1.2, rot: 8 })
      + sfxWord(t, dipAt() + .05, 960, 600, "DUNK!", { size: 60, d: 1.0, rot: -7 }) + sfxWord(t, dipAt() + 1.05, 990, 500, "ZIP!", { size: 62, d: 1.1, rot: 8 })
      + say("o001", 1380, 600, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Basil and Momo have come in (a cut: no walk or run poses); Pip busy with his can and the jug */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "party-jug"], scene: "hook", label: "WIDE: Basil and Momo have come in, standing on the party table; Pip busy with his can and the jug",
    render: (t) => partyWide(t, { dip: LA("o002") - .4, mp: [[0, "surprised"]], bp: [[0, "surprised"]] }) + hookWords() + say("o002", 1400, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (sure it must be warm) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: Freeze? After an hour at a party, that water must be warm! (sure)",
    render: (t) => partyBG([1500, 700], 2.0, 6) + `<rect width="1920" height="1080" fill="#FFE2C0" opacity=".16"/>` + tableTop(1010) + stageCast("momo", 1280, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("o003") + .1, "sit"]] })
      + sfxWord(t, MK("owarm") + .1, 330, 640, "PHEW!", { size: 60, d: 1.4, rot: -6 }) + say("o003", 620, 320, t, { maxW: 640 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil (one eyebrow up, thinking after his line) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil: Two buddies, two guesses. Hmm. (thinking)",
    render: (t) => partyBG([420, 640], 2.0, 6) + `<rect width="1920" height="1080" fill="#D8ECFF" opacity=".14"/>` + tableTop(1010) + stageCast("basil", 620, 1400, 1180, t, { look: 2, poses: [[0, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1320, 330, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the party table, the jug and the thermometer; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "party-jug"], scene: "welcome", label: "WIDE: Heart arrives: the trio on the party table by the jug and the thermometer",
    render: (t) => { const w0 = LA("h005") + .05; return partyWide(t, { held: false, pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["BELOW 0 °C", ""], ["ABOUT 30 °C", ""], ["0 °C", ""]];
function x2fixCard(t, n, o = {}) { const col = ["#2F6FA8", "#C2410C", "#1F7A3A"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80)">${cardPic59(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Ice still floating: what does it read?";
// 7 INSERT: the party jug on the table, ice cubes floating (a turquoise party ground of its own), the cake soft behind; ONE HOUR LATER
function shotJugParty(t) { return partyBG([1000, 560], 1.6, 4) + `<rect width="1920" height="1080" fill="#1E6A8A" opacity=".25"/>` + tableTop(900)
  + TF(1500, 950, 1.1, cups59()) + jugAt(t, 760, 1000, 1.45, { hide: true }) + (t > MK("lhour") - .3 ? TF(1420, 560, spring(t, MK("lhour") - .3, .45), hourCard59(t)) : "")
  + chipA(t, MK("lice") - .1, 760, 240, "ICE CUBES still floating", 46, "#fff", "#2F6FA8") + leadA(t, MK("lice") + .1, 760, 290, 700, 560); }
// 8 INSERT: the thermometer close in the jug (a deep blue ground), its reading hidden by "?"; the question
function shotThermoQ(t) { const th = thClose(t, 1180, 600, 30, 0, { span: 6, level: 0 });
  return softGround("#173A6A", "#2F5F9A", 31) + jugAt(t, 520, 1030, 1.45, { hide: true, ice: 4 }) + LAB(th.svg)
    + TF(th.bx + th.bw / 2 + 40, 600, 1.8, `<g transform="rotate(${n2(3 * Math.sin(t * 1.6))})"><g filter="url(#dropS)"><rect x="-90" y="-120" width="180" height="210" rx="26" fill="#FFD34D" stroke="${INK59}" stroke-width="8"/></g>` + T(0, 58, "?", 170, INK59) + `</g>`)
    + chipA(t, MK("lthermo") - .1, 1180, 980, "a LAB THERMOMETER", 48, P.sun) + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: Pip's party jug, ice cubes still floating; ONE HOUR LATER */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["party-jug", "hour-card"], scene: "pick", label: "INSERT: the glass jug of water on the party table, ice cubes still floating; ONE HOUR LATER", render: (t) => shotJugParty(t) + HUD(t) },
  /* 8 INSERT: a lab thermometer in the jug, its reading hidden by ? */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["thermometer-q"], scene: "pick", label: "INSERT: a lab thermometer dipped into the jug, its reading hidden by a ?", render: (t) => shotThermoQ(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 BELOW 0 °C, 2 ABOUT 30 °C, 3 0 °C), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LB("p101") + .3, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 900, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (an hour at a warm party? Thirty!)",
    render: (t) => bg("stage") + TF(1560, 660, .55, x2fixCard(t, 2)) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LB("p102") + .2, "sit"]] }) + say("p102", 1200, 300, t, { maxW: 640 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (zero: there is still ice in it. Obviously.)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("basil", 1240, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 700, 300, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the jug, its thermometer hidden by ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.95)">${cardPic59(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 430, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 3). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
