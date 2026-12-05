// s1.js: P5 EP3 Explained "Flower Parts and Pollination: What Job Is This Bee Doing?" (1 Dec 2026): THE COLD OPEN (the school garden by
// day: Momo sets a little dish of sugar water at the foot of a maize plant (her plain POINTING painting, the dish in her paw), a hand-written
// BEES WELCOME! sign beside it; in the next bed a honeybee dusted in yellow sits on a lily; WHAT JOB IS THIS BEE DOING? and BZZ? from the
// first frame; "A sweet snack for the bees! Bees visit every flower, so they'll come here too."; Basil and Pip have come in (a cut: no walk
// poses); Basil: "Momo, what are you doing?"; Pip hopeful (butterflies?); Basil: tiny dull flowers? Hmm.; Heart arrives: the welcome + "Let's
// investigate!"), THE PICK (Momo's maize: tiny dull flowers, no scent, no nectar, yellow tips dangling: 1 BY BEES, 2 BY WIND, 3 BY
// BUTTERFLIES), THE LOCK-IN and THE PICKS (Momo 1, Basil 2, Pip 3).
// HOW MOMO HOLDS THE DISH (plain paintings only, as EP20-22, P4 EP1-2 and P5 EP1's held props): her POINTING painting's curled paw (sprite px
// 474, 296 of spr/momo_pointing.png) holds the little dish level under it, drawn inside the painting's own transform (lib.js buddy0 o.held,
// p5e03art.js heldDish53), so it moves with her; she stands on the paving in front of the raised bed and sets the dish on its soil at the foot
// of the maize. Placed from the dish's own point (momoDish below), never by eye.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP1 Explained's s1.js; the garden props, the maize, the lilies, the bee and the cards are p5e03art.js; the garden is gardenv2.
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
// Momo setting the dish down: her pointing painting standing ON the paving (feet at feetY), the dish's rim centre placed AT the target point
// (tx, ty): her size is solved from the two (never by eye); returns the cast. o.lean (the dish tipped a little), o.cast (more stageCast options)
const MSPR = { ax: 264.7, ay: 623.2, bh: 605.2, dish: [474, 330] };
function momoDish(tx, ty, feetY, t, o = {}) { const s0 = (feetY - ty) / (MSPR.ay - MSPR.dish[1]), h = s0 * MSPR.bh / (SIZE_K.momo || 1), fx = tx - (MSPR.dish[0] - MSPR.ax) * s0;
  return stageCast("momo", fx, feetY, h, t, { poses: [[0, "pointing"]], held: heldDish53({ lean: o.lean || 0 }), keepPose: true, noreact: true, look: 0, ...o.cast }); }

/* ---------------------------------------------------------------- THE SCHOOL GARDEN (BG.gardenv2 + the beds) ---------------------------------------------------------------- */
// world = gardenv2's own coordinates (the camera as stageCam): the raised bed with three maize plants (the main one at x 850), the BEES WELCOME!
// sign, the dish at the main maize's foot; the lily bed at the right, two lilies, the honeybee on the left one
const GW = { bed: [760, 760, 900], maize: [[540, 752, .48, 1.3], [1110, 752, .44, 2.2], [850, 748, .58, 0]], dish: [800, 742], sign: [1015, 752, .46],
  lbed: [1520, 800, 500], lilies: [[1430, 506, .42, 0], [1610, 520, .4, 1.5]], bee: [1436, 448, .27] };
function gardenWorld(t, o = {}) { let s = "";
  s += TF(GW.lbed[0], GW.lbed[1], 1, bed53(GW.lbed[2], { h: 130 })) + GW.lilies.map(([x, y, k, ph]) => TF(x, y, k, lily53(t, { ph, dust: 1, stemL: (GW.lbed[1] - y) / k + 10 }))).join("");
  if (o.bee !== false) s += `<g transform="translate(${GW.bee[0]} ${n2(GW.bee[1] + 3 * Math.sin(t * 7))}) scale(${GW.bee[2]}) rotate(-8)">${bee53(t, { dust: 10, dustR: 9, legs: "land" })}</g>`;
  s += TF(GW.bed[0], GW.bed[1], 1, bed53(GW.bed[2]));
  for (const [x, y, k, ph] of GW.maize) s += TF(x, y, k, maize53(t + ph, { breeze: o.breeze === undefined ? .35 : o.breeze, puff: x === 850 ? o.puff : 0 }));
  s += TF(GW.sign[0], GW.sign[1], GW.sign[2], sign53(t));
  if (o.dish) s += TF(GW.dish[0], GW.dish[1], 1, dish53(t));
  return s; }
const GCAM = { wide: [[960, 640], 1.05, [960, 540]] };
// the garden wide: Momo at the bed (o.mdish: setting the dish; else standing), Pip at the left, Basil at the right
function gardenWide(t, o = {}) { const [wp, z, sp] = o.cam || GCAM.wide, c = stageCam(wp, z, sp), at = (p) => camPt(c, p); let s = stageBG("gardenv2", wp, z, sp);
  s += CAM(gardenWorld(t, { dish: !o.mdish && o.dish !== false, breeze: o.breeze, puff: o.puff, bee: o.bee }), c[0], c[1], c[2]);
  if (o.mdish) { const [dx, dy] = at([GW.dish[0], GW.dish[1] - 8]); s += momoDish(dx + (o.mdx || 0), dy - (o.lift || 0), at([0, 975])[1], t, { lean: o.lean, cast: { look: o.mlook || 0 } }); }
  else if (o.momo !== 0) { const [x, y] = at(o.mxy || [600, 990]); s += stageCast("momo", x, y, 380 * c[0], t, { poses: o.mp || [[0, "sit"]], look: 3 }); }
  if (o.pip !== 0) { const [x, y] = at(o.pxy || [230, 1030]); s += stageCast("pip", x, y, 360 * c[0], t, { poses: o.pp || [[0, "sit"]], look: 4 }); }
  if (o.basil !== 0) { const [x, y] = at(o.bxy || [1280, 1040]); s += stageCast("basil", x, y, 380 * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4, jump: o.bj || [] }); }
  return s; }
// a close shot's background: the garden blurred, centred on world point (wx, wy), the beds and plants drawn in it
const gardenCU = (t, wx, wy = 620, z = 2.0, blur = 6, o = {}) => stageBG("gardenv2", [wx, wy], z, [960, 560], { blur, world: () => gardenWorld(t, { dish: o.dish !== false }) });

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the garden closer: Momo on the paving setting the dish on the soil at the main maize's foot, the tassel
// swaying above, the BEES WELCOME! sign; the lily bed with the yellow-dusted bee at the right; WHAT JOB IS THIS BEE DOING? slammed in by frame 0
const OPCAM = [[880, 560], 1.32, [960, 540]];
const openFirst = (t) => gardenWide(t, { cam: OPCAM, mdish: 1, pip: 0, basil: 0, lean: 3 });
const hookBig = (t) => slamV2("WHAT JOB IS", 150, 74, "#fff", clamp((t + .25) / .3), 520) + slamV2("THIS BEE DOING?", 250, 74, P.sun, clamp((t + .15) / .3), 520);
const hookWords = () => T(1060, 70, "WHAT JOB IS THIS BEE DOING?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const beeScr = (cam) => camPt(stageCam(...cam), [GW.bee[0], GW.bee[1]]);
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo sets the dish of sugar water at the maize's foot; the bee on the lily; the big words and BZZ? from frame 0 */
  { t0: 0, kind: "INS", subj: ["momo", "maize-dish", "bee"], scene: "hook", label: "INSERT (the first frame): the school garden by day; Momo sets a little dish of sugar water at the foot of a maize plant (BEES WELCOME! sign); a yellow-dusted bee on a lily in the next bed; WHAT JOB IS THIS BEE DOING?, BZZ?",
    render: (t) => { const [bx, by] = beeScr(OPCAM); return openFirst(t) + hookBig(t) + sfxWord(t, -.12, bx - 70, by - 150, "BZZ?", { size: 52, d: 3.2, rot: 8 })
      + say("o001", 1400, 640, t, { maxW: 560 }) + LOGO(t); } },
  /* 2 WIDE: Basil and Pip have come in (a cut: no walk or run poses); Momo still setting the dish down */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "garden"], scene: "hook", label: "WIDE: Basil and Pip have come in; Momo still setting the dish down by the maize",
    render: (t) => gardenWide(t, { mdish: 1, lean: 3, pxy: [290, 1030], pp: [[0, "surprised"]], bp: [[0, "pointing"], [LB("o002") + .2, "sit"]] }) + hookWords() + say("o002", 1500, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip hopeful (butterflies too?) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip hopeful: Ooh. Maybe butterflies will come too?",
    render: (t) => gardenCU(t, 1500, 560, 2.0, 6) + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "sit"]] }) + say("o003", 1320, 300, t, { maxW: 620 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil doubtful (tiny dull flowers? Hmm.) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil doubtful: For these tiny dull flowers? Hmm.",
    render: (t) => gardenCU(t, 700, 420, 2.0, 6) + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o004", 620, 300, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the garden bed, the maize and the lily; Heart arrives */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "garden"], scene: "welcome", label: "WIDE: welcome: the trio at the school garden bed, the maize plant and the lily (Heart's welcome)",
    render: (t) => { const w0 = LA("h005") + .05; return gardenWide(t, { cam: [[960, 660], 1.1, [960, 560]], pxy: [250, 1030], mxy: [640, 1000], bxy: [1250, 1030], bp: [[0, "sit"], ...waveOnce(w0 + .8)], pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bj: [[MK("hinv"), 12]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 BY BEES, 2 BY WIND, 3 BY BUTTERFLIES (p5e03art.js cardPic53)
const FIXLAB3 = [["BY BEES", ""], ["BY WIND", ""], ["BY", "BUTTERFLIES"]];
function x2fixCard(t, n, o = {}) { const col = ["#2F7FD0", "#3FA34D", "#C2410C"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -70)">${cardPic53(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "How is the maize plant pollinated?";
// 7 INSERT: a maize (corn) field: the big plant in front (its tassel of tiny dull flowers, a young cob with its silks), a row behind
function maizeField(t) { return `<rect width="1920" height="1080" fill="url(#e53Sky)"/><rect y="760" width="1920" height="320" fill="#C9B07A"/>`
  + [...Array(7)].map((_, i) => TF(140 + i * 280, 800, .38, maize53(t + i, { breeze: .5 }))).join("") + `<rect y="930" width="1920" height="150" fill="#A8854E"/>`; }
function shotMaizeQ(t) { const X = 700, Y = 1200, K = 1.02, tas = [X, Y - K * 1000];
  return maizeField(t) + TF(X, Y, K, maize53(t, { breeze: .6 })) + chipA(t, MK("ltiny") - .1, 1260, 260, "TINY DULL FLOWERS", 48, "#fff", P.ink) + leadA(t, MK("ltiny"), 1000, 262, tas[0] + 110, tas[1] - 40)
    + chipA(t, MK("lscent") - .1, 1400, 600, "NO SCENT", 46, P.sun) + chipA(t, MK("lnectar") - .1, 1400, 710, "NO NECTAR", 46, P.sun)
    + chipA(t, MK("lmaize") + .3, 1400, 880, "MAIZE (CORN)", 46, "#fff", "#2E6B1C"); }
// 8 INSERT: the tassel close against the sky: yellow tips (anthers) dangling on thin stalks, swaying
function shotTasselQ(t, o = {}) { if (o.bare) return `<rect width="1920" height="1080" fill="url(#e53Sky)"/>` + TF(900, 560, 1.0, tasselClose53(t, { br: .9 })); return `<rect width="1920" height="1080" fill="url(#e53Sky)"/><g opacity=".5">${[...Array(5)].map((_, i) => `<ellipse cx="${300 + i * 380}" cy="${180 + 40 * (i % 2)}" rx="160" ry="50" fill="#fff"/>`).join("")}</g>`
  + TF(900, 560, 1.0, tasselClose53(t, { br: .9 })) + chipA(t, MK("ltips") - .1, 540, 980, "LITTLE YELLOW TIPS", 48, P.sun) + chipA(t, MK("lbreeze") - .1, 1300, 980, "IN THE BREEZE", 46, "#fff", "#1F5FD0")
    + [0, 1, 2].map((i) => `<path d="M${n2(-200 + ((t * 300 + i * 700) % 2400))} ${380 + i * 230} q60 -30 120 0 t120 0" stroke="#fff" stroke-width="10" fill="none" stroke-linecap="round" opacity=".7"/>`).join(""); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the maize plant in a field */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["maize-field"], scene: "pick", label: "INSERT: a maize (corn) plant in a field: the tassel of tiny dull flowers at the top, a young cob with its silky threads lower down", render: (t) => shotMaizeQ(t) + HUD(t) },
  /* 8 INSERT: the tassel close: yellow anthers dangling on long thin stalks, swaying */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["tassel-close"], scene: "pick", label: "INSERT: the maize tassel close: yellow anthers dangling on long thin stalks, swaying", render: (t) => shotTasselQ(t) + HUD(t) },
  /* 9 INSERT: the three cards in a row, each lighting as it is read */
  { t0: gapCut("l103", "l104", .9), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 BY BEES, 2 BY WIND, 3 BY BUTTERFLIES), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageQ(t, QTXT) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6.5 s) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "basil", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"], [LB("p101") - .9, "cheer"]], achieved: true, look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 560, 575, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (by wind: no colour, no scent, no snack for a bee)",
    render: (t) => bg("stage") + TF(1620, 800, .7, x2fixCard(t, 2)) + stageCast("basil", 700, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LB("p102") - 1.2, "arms_crossed"]] }) + say("p102", 1200, 300, t, { maxW: 700 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (by butterflies)",
    render: (t) => bg("stage") + TF(300, 800, .7, x2fixCard(t, 3)) + stageCast("pip", 1240, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("p3um") + .3, "thinking"]] }) + say("p103", 700, 300, t, { maxW: 760 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the maize tassel against the sky
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><rect x="${RC[0] - 260}" y="${RC[1] - 260}" width="520" height="520" fill="#CDEBFF"/><g transform="translate(${RC[0] - 10} ${RC[1] + 560}) scale(.68)">${maize53(t, { breeze: .5 })}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 2)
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
