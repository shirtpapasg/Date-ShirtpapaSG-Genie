// s1.js: P5 EP17 Explained "Inhaled and Exhaled Air: Limewater, Carbon Dioxide | What's in the Air You Breathe Out?" (3 Dec 2026): THE COLD
// OPEN (a void deck birthday party: Basil blows up a party balloon (WHOOOSH!), a bunch of tied balloons beside him: "Balloons full of extra
// oxygen. The lungs make extra. Obviously."; WHAT'S IN THE AIR YOU BREATHE OUT? from the first frame; Momo and Pip have come in (a cut: no walk
// poses); Momo: what are you doing?; Pip: none left?; Momo: two very different ideas; Heart arrives), THE PICK (a pupil's head in profile: IN
// arrow INHALED AIR, OUT arrow EXHALED AIR (both pop); the OUT breath: OXYGEN?; 1 NONE AT ALL, 2 YES, BUT LESS, 3 YES, AND MORE), THE LOCK-IN
// and THE PICKS (Pip 1, Basil 3, Momo 2). No key word in the cold open.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// PROPS: Basil's balloon is held in the paws of his SITTING (talking) painting (lib.js o.held, p5e17art.js heldBalloon517), so while he holds it
// he stays in that painting (noreact) and his mouth moves on his lines. No painting blows a balloon: in the first frame the balloon swells in his
// paws (WHOOOSH!), then he speaks (his cheeks cannot puff: the plain painting is kept, never redrawn).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP16 Explained's s1.js (its helpers, the lock-in card and the score bar); the party, the balloons, the cards are p5e17art.js.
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
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const tableTop = (y, c = "#C8955E") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#7E4F27" stroke-width="8"/>`;
const grassStrip = (y, c = "#6CC24A") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="${c}"/><path d="M0 ${y} H1920" stroke="#4FA23A" stroke-width="8"/>` + [...Array(48)].map((_, i) => `<path d="M${i * 41 + 8} ${y + 30 + 40 * hash(i, 4)} l7 -24 l7 24" fill="#4FA23A"/>`).join("");

// Basil holding a balloon (his sitting, talking painting; noreact so no reaction pose swaps it away)
const basilBal = (x, y, h, t, o = {}) => stageCast("basil", x, y, h, t, { poses: [[0, "sit"]], noreact: true, held: heldBalloon517({ grow: o.grow, col: o.col }), ...(o.cast || {}) });

/* ---------------------------------------------------------------- THE PARTY (BG.party517: the void deck, vdp4, dressed for a birthday) ---------------------------------------------------------------- */
const GY = 900;                                             // the buddies' feet on the void deck floor
const partyW = () => bg("party517");
// the party wide: Pip and Momo have come in at the left; Basil at the right with a balloon, the bunch of tied balloons beside him
function partyWide(t, o = {}) { let s = partyW() + TF(o.bunchX || 1620, GY + 20, .78, balloonBunch517(t, 1, { tag: o.tag || 0 }));
  if (o.pip !== 0) s += stageCast("pip", o.px || 330, GY, 330, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 640, GY, 340, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  if (o.basil !== 0) s += basilBal(o.bx || 1250, GY + 20, 380, t, { grow: o.grow, cast: { flip: true, look: -3, ...(o.bo || {}) } });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the party soft behind; Basil big, a party balloon in his paws swelling (WHOOOSH!), the bunch of tied
// balloons beside him; WHAT'S IN THE AIR / YOU BREATHE OUT?
const grow0 = (t) => .35 + .65 * eo(clamp((t - .05) / .8));   // half blown up at frame 0, then it swells (WHOOOSH!) before he speaks
function openFirst(t) { return stageBG("party517", [1100, 640], 1.7, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".1"/>`
    + TF(1690, 1080, 1.05, balloonBunch517(t, 1, {})) + basilBal(1180, 1075, 720, t, { grow: grow0, cast: { flip: true, look: -2 } }); }
const hookBig = (t) => slamV2("WHAT'S IN THE AIR", 112, 80, "#fff", clamp((t + .25) / .3), 820) + slamV2("YOU BREATHE OUT?", 222, 80, P.sun, clamp((t + .15) / .3), 820);
const hookWords = () => T(960, 70, "WHAT'S IN THE AIR YOU BREATHE OUT?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil big with a balloon swelling in his paws (WHOOOSH!); the bunch; the big words */
  { t0: 0, kind: "INS", subj: ["basil", "balloons"], scene: "hook", label: "INSERT (the first frame): a void deck birthday party; Basil big, a party balloon swelling in his paws (WHOOOSH!), a bunch of tied balloons beside him: Balloons full of extra oxygen. The lungs make extra. Obviously.; WHAT'S IN THE AIR YOU BREATHE OUT?",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .05, 560, 640, "WHOOOSH!", { size: 66, d: 1.2, rot: -8 }) + say("o001", 470, 470, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Momo and Pip have come in (a cut: no walk or run poses); Basil with his balloon by the bunch */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["pip", "momo", "basil", "party"], scene: "hook", label: "WIDE: the void deck party: Momo and Pip have come in; Basil with his balloon by the bunch; Momo: Basil, what are you doing?",
    render: (t) => partyWide(t, { pp: [[0, "surprised"]], mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]] }) + hookWords() + say("o002", 760, 360, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (worried: we used it all up? none left?), the party soft behind */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: Um... I thought we used up all the oxygen. None left? (worried)",
    render: (t) => stageBG("party517", [420, 560], 2.2, [960, 560], { blur: 7 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".12"/>`
      + stageCast("pip", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 1200, 260, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (thinking: two very different ideas), a balloon-pink ground (another ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: Hmm. Two very different ideas. (thinking; a pink ground with balloons)",
    render: (t) => softGround("#F7C1D2", "#FFE3EC", 41) + TF(380, 1000, .9, balloonBunch517(t, 1, { n: 4 }))
      + stageCast("momo", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 760, 240, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the party by the round table (another angle); Heart arrives (Pip and Momo wave, Basil hops) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "party"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the party by the cake table and the bunch of balloons",
    render: (t) => { const w0 = LA("h005") + .05; return stageBG("party517", [900, 760], 1.3, [960, 600]) + TF(1700, 1050, .7, balloonBunch517(t, 1, {}))
      + stageCast("pip", 420, 1010, 400, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 })
      + stageCast("momo", 820, 1010, 410, t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 3, jump: [[MK("hinv"), 12]] }) + basilBal(1260, 1030, 430, t, { cast: { flip: true, look: -3, jump: [[w0 + .8, 14]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["NONE", "AT ALL"], ["YES, BUT", "LESS"], ["YES, AND", "MORE"]];
const CARDC = ["#2F6FD6", "#0A8F6A", "#7A5FB0"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic517(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 56), "#fff") + T(0, 212, l2, fit(l2, 56), "#fff") : T(0, 190, l1, fit(l1, 72), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Is there any oxygen in exhaled air?";
// the breath arrows at a head in profile (head516: facing right, the nostril near (214, -342) in its units): IN (blue, into the nose) and OUT
// (orange, out of the nose); the air itself is clear (arrows only)
const IN_C = "#2F6FD6", OUT_C = "#E8731A";
const fatArrow517 = (x0, y0, x1, y1, col, a = 1, w = 34) => { if (a <= .02) return ""; const L = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0) * 180 / Math.PI, l = L * a;
  return `<g transform="translate(${n2(x0)} ${n2(y0)}) rotate(${n2(ang)})"><path d="M0 ${-w / 2} H${n2(Math.max(0, l - w * 1.4))} V${-w * 1.1} L${n2(l)} 0 L${n2(Math.max(0, l - w * 1.4))} ${w * 1.1} V${w / 2} H0Z" fill="${col}" stroke="${P.ink}" stroke-width="8" stroke-linejoin="round"/></g>`; };
// 7 INSERT: a pupil's head in profile (a pale sky ground): INHALED AIR (the IN arrow, on "inhaled"), EXHALED AIR (the OUT arrow, on "exhaled")
function shotBreath(t) { const a = clamp((t - MK("kwin") + .3) / .5), b = clamp((t - MK("lout") + .1) / .5);
  return plainBackdrop({ c0: "#F4FAFF", c1: "#CFE3F4" }) + TF(620, 1060, 1.65, head516(t, {}))
    + fatArrow517(1500, 360, 1010, 470, IN_C, a) + fatArrow517(1010, 560, 1500, 680, OUT_C, b)
    + chipA(t, MK("kwin") - .1, 1250, 330, "IN", 50, IN_C, "#fff") + chipA(t, MK("lout") - .1, 1250, 720, "OUT", 50, OUT_C, "#fff") }
// 8 INSERT: the OUT breath close (a deep navy ground): the head big at the left, the OUT arrow big, OXYGEN? on it
function shotOutQ(t) { return softGround("#1E2A5A", "#2E3E7E", 81) + TF(330, 1320, 2.4, head516(t, {})) + fatArrow517(860, 520, 1640, 600, OUT_C, 1, 60)
    + chipA(t, LA("l103") + .1, 1240, 760, "EXHALED AIR", 48, "#fff", OUT_C) + chipA(t, MK("loxy") - .1, 1240, 400, "OXYGEN?", 64, P.sun); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: a pupil's head in profile: the IN arrow (INHALED AIR pops), the OUT arrow (EXHALED AIR pops) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["head-breath"], scene: "pick", label: "INSERT: a pupil's head in profile: an IN arrow (INHALED AIR pops) and an OUT arrow (EXHALED AIR pops); the air itself never drawn (arrows only)", render: (t) => shotBreath(t) + HUD(t) },
  /* 8 INSERT: the OUT breath close: OXYGEN? */
  { t0: kwCut("l102b", "l103", "kwex"), kind: "INS", subj: ["out-breath"], scene: "pick", label: "INSERT: the OUT breath close (a navy ground): EXHALED AIR, OXYGEN? (the question on screen)", render: (t) => shotOutQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 NONE AT ALL, 2 YES, BUT LESS, 3 YES, AND MORE: two oxygen bars IN and OUT on each), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3); Pip says his",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 820, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (more: the lungs make extra. Obviously.)",
    render: (t) => softGround("#6A3A8A", "#9A6AC0", 61) + TF(1560, 660, .55, x2fixCard(t, 3)) + stageCast("basil", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 1160, 300, t, { maxW: 600 }) + HUD(t) },
  /* 14 CLOSE-UP: Momo (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (yes, but less: the body keeps some of it!)",
    render: (t) => softGround("#0A6A4E", "#1E8A6A", 71) + TF(330, 760, .55, x2fixCard(t, 2)) + stageCast("momo", 1290, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "cheer"]] }) + say("p103", 860, 280, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the half blown-up balloon with a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic517(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
