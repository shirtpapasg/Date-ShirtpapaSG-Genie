// s1.js: P4 EP1 Explained "Systems: Does Every Part of a Bike Matter?" (30 Nov 2026): THE COLD OPEN (the void deck bicycle bay by day;
// Momo's bike stands upside down on its saddle and handlebars on a mat, its chain hanging loose off the gears; Momo polishes the bell with a
// cloth (her plain POINTING painting, the cloth drawn at her paw); DOES EVERY PART OF A BIKE MATTER? and SQUEAK-SQUEAK! from the first frame;
// "Chain slipped off? No problem! The pedals turn the wheel anyway. Shiny bell first!"; Pip and Basil have come in (a cut: no walk poses);
// Pip: "Momo, what are you doing?"; Basil: "Fewer bits to clean. Smart!"; Pip doubts; Heart arrives: the welcome + "Let's investigate!"),
// THE PICK (Momo's bike upside down, its chain off; she turns the pedals: 1 BACK WHEEL SPINS, 2 PEDALS GET STUCK, 3 PEDALS SPIN, WHEEL
// STILL), THE LOCK-IN and THE PICKS (Pip 3, Basil 2, Momo 1).
// HOW MOMO HOLDS THE CLOTH (plain paintings only, as EP20-22's held props): her POINTING painting's raised paw (sprite px 490, 255 of
// spr/momo_pointing.png) holds the cloth, drawn inside the painting's own transform (lib.js buddy0 o.held, ep01art.js heldClothE01), so it
// moves with her; the cloth rubs in a small circle (polishing). She stands in front of the mat, her paw on the bell of the upside-down bike.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P4 EP22 Explained's s1.js; the void deck with its bicycle bay is the old P4 EP1's set (bg vdp4); the bike is artp4.js's true bike
// (ep01art.js: upside down, recoloured blue).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// Momo polishing (her pointing painting, the cloth at her paw)
const momoPolish = (x, y, h, t, o = {}) => stageCast("momo", x, y, h, t, { poses: [[0, "pointing"]], held: heldClothE01(o), keepPose: true, noreact: true, look: 2, ...o });
// where Momo's pointing paw is, for a Momo of height h standing at (x, y) (not flipped): sprite (490, 255) - anchor (264.7, 623.2)
const momoPaw = (x, y, h) => { const s = h * (SIZE_K.momo || 1) / 605.2; return [x + 227 * s, y - 361 * s]; };

/* ---------------------------------------------------------------- THE BICYCLE BAY (world vdp4, the old P4 EP1's void deck) ---------------------------------------------------------------- */
// the mat and the upside-down bike stand on the footpath in front of the bicycle rack (world units)
const BY = { x: 1330, y: 990, k: .74 };
const bikeW = (t, o = {}) => TF(BY.x, BY.y, BY.k, matE01(1000) + bikeUD01(t, { chain: 0, ...o }));
// the bay wide: the bike on its mat; Momo at the bell (left of the bike), Pip and Basil at the right
const WCAM = [[1250, 760], 1.22, [960, 560]];
function bayWide(t, o = {}) { const c = stageCam(...WCAM), at = (p) => camPt(c, p); let s = stageBG("vdp4", ...WCAM);
  s += CAM(bikeW(t, o.bike || {}), c[0], c[1], c[2]);
  if (o.momo !== 0) { if (o.polish) { const b = udPt([BELL01[0] + 22, BELL01[1]]), [bx, by] = at([BY.x + BY.k * b[0], BY.y + BY.k * b[1]]), h = 330 * c[0], k = h * (SIZE_K.momo || 1) / 605.2; s += momoPolish(bx - 227 * k, by + 361 * k, h, t); }
    else { const [x, y] = at([o.mx || 900, 1068]); s += stageCast("momo", x, y, 330 * c[0], t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) }); } }
  { const [x, y] = at([o.px || 1640, 1070]); s += stageCast("pip", x, y, 320 * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) }); }
  { const [x, y] = at([o.bx || 1850, 1072]); s += stageCast("basil", x, y, 340 * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, jump: o.bj || [], ...(o.bo || {}) }); }
  return s; }
// the close-ups' background: the bay, blurred (depth of field)
const bayCU = (wx, z = 2.0, blur = 6) => stageBG("vdp4", [wx, 760], z, [960, 520], { blur });
// a footpath floor for the close shots (from y down to the bottom edge)
const floorTop = (y) => `<rect x="-40" y="${y}" width="2000" height="${1110 - y}" fill="#D2CABB"/><path d="M-40 ${y} H1960" stroke="#A39B8C" stroke-width="6"/>` + [...Array(9)].map((_, i) => `<path d="M${-40 + i * 260} ${y} l${-60 + i * 6} ${1110 - y}" stroke="#B9B0A0" stroke-width="3" opacity=".7"/>`).join("");

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the bay close (blurred); Momo's bike big, upside down on its mat, the chain hanging loose off the gears;
// Momo in front of it, her paw (with the cloth) on the bell; DOES EVERY PART OF A BIKE MATTER? slammed in by frame 0, SQUEAK-SQUEAK! in the air
const OF = { x: 1180, y: 770, k: 1.25, mh: 520 };
function openFirst(t) { const bell = udPt([BELL01[0] + 22, BELL01[1]]), bx = OF.x + OF.k * bell[0], by = OF.y + OF.k * bell[1], mh = OF.mh, s = mh * (SIZE_K.momo || 1) / 605.2;
  return bayCU(1500, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".15"/>` + floorTop(700)
    + TF(OF.x, OF.y, OF.k, matE01(1000) + bikeUD01(t, { chain: 0, shine: .9 }))
    + momoPolish(bx - 227 * s, by + 361 * s, mh, t); }
const hookBig = (t) => slamV2("DOES EVERY PART", 96, 70, "#fff", clamp((t + .25) / .3), 1340) + slamV2("OF A BIKE MATTER?", 204, 90, P.sun, clamp((t + .15) / .3), 1340);
const hookWords = () => T(960, 80, "DOES EVERY PART OF A BIKE MATTER?", 50, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo polishes the bell of her upside-down bike, its chain hanging off; the big words and SQUEAK-SQUEAK! from frame 0 */
  { t0: 0, kind: "INS", subj: ["momo", "bike-chain-off"], scene: "hook", label: "INSERT (the first frame): Momo polishes the bell of her upside-down bike, its chain hanging loose off the gears; DOES EVERY PART OF A BIKE MATTER?, SQUEAK-SQUEAK!",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.12, 400, 320, "SQUEAK-SQUEAK!", { size: 50, d: 2.2, rot: -7 }) + sfxWord(t, MK("obell") - .1, 400, 320, "SQUEAK!", { size: 60, d: 1.2, rot: 6 })
      + say("o001", 1300, 470, t, { maxW: 640 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in (a cut: no walk or run poses); Momo still polishing, the chain dangling */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "bike"], scene: "hook", label: "WIDE: Pip and Basil have come in; Momo still polishing the bell, the chain dangling",
    render: (t) => bayWide(t, { polish: 1, pp: [[0, "pointing"], [LB("o002") + .2, "sit"]], bp: [[0, "surprised"]] }) + hookWords() + say("o002", 1350, 330, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil, delighted: a short fist pump, then down */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil, delighted: Fewer bits to clean. Smart! (a short fist pump)",
    render: (t) => bayCU(1750, 2.0, 6) + floorTop(1000) + stageCast("basil", 1260, 1420, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [MK("osmart") - .1, "cheer"], [MK("osmart") + 1.1, "sit"]], achieved: true }) + say("o003", 600, 380, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip doubts: one paw on his chin (his thinking painting, no goggles) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip doubts: Hmm. Can a bike go without its chain?",
    render: (t) => bayCU(1100, 2.0, 6) + floorTop(1000) + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("o004", 1300, 380, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the upside-down bike; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "bike"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the upside-down bike at the bicycle bay",
    render: (t) => { const w0 = LA("h005") + .05; return bayWide(t, { mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + .4)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], bo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 BACK WHEEL SPINS, 2 PEDALS GET STUCK, 3 PEDALS SPIN, WHEEL STILL (ep01art.js cardPicE01)
const FIXLAB3 = [["BACK WHEEL", "SPINS"], ["PEDALS", "GET STUCK"], ["PEDALS SPIN,", "WHEEL STILL"]];
function x3fixPic(t, n) { return cardPicE01(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#7B5CF6", "#D9822B"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "She turns the pedals. What happens?";
// 7 MEDIUM: Momo's bike upside down on its mat, its chain off the gears; Momo's paw on a pedal (her pointing painting)
function shotBikeQ(t) { const x = 1160, y = 900, k = 1.15, ped = udPt([BK.BB[0] + BK.crank * Math.cos(.6), BK.BB[1] + BK.crank * Math.sin(.6)]), px = x + k * ped[0], py = y + k * ped[1], mh = 560, s = mh * (SIZE_K.momo || 1) / 605.2;
  return bayCU(1500, 2.2, 6) + `<rect width="1920" height="1080" fill="#FFF3E2" opacity=".2"/>` + floorTop(800)
    + TF(x, y, k, matE01(1000) + bikeUD01(t, { chain: 0, crank: .6 }))
    + chipA(t, MK("lupside") - .1, 1500, 200, "UPSIDE DOWN", 46, P.sun) + chipA(t, MK("lchain") - .1, 1500, 330, "CHAIN OFF", 46, "#fff", "#C2410C")
    + stageCast("momo", px - 227 * s, py + 361 * s, mh, t, { poses: [[0, "pointing"]], look: 2 }); }
// 8 INSERT: the pedal and the back wheel close (a deep blue backdrop), a "?" over the back wheel
function shotPedalQ(t) { const x = 980, y = 1180, k = 2.2, rw = udPt(BK.RA), a = clamp((t - MK("lturns") + .1) / .6);
  return `<rect width="1920" height="1080" fill="#1F3A6E"/><rect x="0" y="1010" width="1920" height="70" fill="#2B4A35"/>` + TF(x, y, k, bikeUD01(t, { chain: 0, crank: .6 + 1.4 * eio(a) }))
    + (t >= MK("lwhat") - .1 ? TF(x + k * rw[0], y + k * rw[1], spring(t, MK("lwhat") - .1, .45), T(0, 70, "?", 220, P.sun, { x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "")
    + chipA(t, MK("lturns") - .1, 420, 860, "she TURNS THE PEDALS", 46, "#fff", P.ink); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: Momo's bike upside down, its chain off; Momo's paw on a pedal */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["bike-chain-off", "momo"], scene: "pick", label: "MEDIUM: Momo's bike upside down on its mat, its chain off the gears; Momo's paw on a pedal", render: (t) => shotBikeQ(t) + HUD(t) },
  /* 8 INSERT: the pedal and the back wheel, a ? over the back wheel */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["pedal-wheel"], scene: "pick", label: "INSERT: the pedal and the back wheel close, a ? over the back wheel", render: (t) => shotPedalQ(t) + HUD(t) },
  /* 9 INSERT: the three cards in a row, 1 and 2 lighting as they are read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 BACK WHEEL SPINS, 2 PEDALS GET STUCK, 3 PEDALS SPIN, WHEEL STILL), 1 and 2 lighting as they are read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, 1e9][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 640, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 640 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 INSERT: card 3 lights up, big, beside the other two (small, at the left) */
  { t0: gapCut("l104", "l105"), kind: "INS", subj: ["card3"], scene: "pick", label: "INSERT: card 3 (PEDALS SPIN, WHEEL STILL) lights up, big, the other two small beside it",
    render: (t) => plainBackdrop({ c0: "#E8F2FF", c1: "#9CC3EC" }) + TF(330, 400, .5, x2fixCard(t, 1)) + TF(330, 800, .5, x2fixCard(t, 2)) + TF(1150, 600, 1.25, x2fixCard(t, 3, { glow: t >= MK("c3") - .1 ? .9 : 0 })) + HUD(t) },
  /* 11 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l105", "l106", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 12 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 13 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: -3 }) + say("p101", 1100, 600, t, { maxW: 640 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (the pedals get stuck: everything jams)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("p102") - 1.2, "arms_crossed"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 15 CLOSE-UP: Momo (sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 1 (the back wheel spins: the pedals turn the wheel)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 1)) + stageCast("momo", 1240, 1430, 1250, t, { flip: true, achieved: true, look: -2, poses: [[0, "pointing"], [LB("p103") + .1, "cheer"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 700, 300, t, { maxW: 820 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: Momo's bike upside down, chain off
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#EAF4FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 120, .42, matE01(900) + bikeUD01(t, { chain: 0 }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 3)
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
