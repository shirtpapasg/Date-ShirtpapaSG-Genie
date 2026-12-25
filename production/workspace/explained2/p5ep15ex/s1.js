// s1.js: P5 EP15 Explained "Plant Transport: Food-Carrying Tubes | Why Does a Ringed Branch Grow Bigger Fruit?" (3 Dec 2026): THE COLD OPEN
// (the park by the void deck: a young tree with a thin ring of bark scraped off near the bottom of its trunk (a grass trimmer's mark); Momo
// beside it, a bright party ribbon bow tied just above the ring (TWIRL!): "A party ribbon! The food piles up at this ring, so the roots get
// extra!" (RING pops); WHY DOES A RINGED BRANCH GROW BIGGER FRUIT? from the first frame; Basil and Pip have come in (a cut: no walk poses);
// Pip: the water stops at once?; Heart arrives), THE PICK (a young tree, an adult's gloved hands by a thin pale ring of bare wood near the
// foot of the trunk; the tree cut away: the leaves above, the ring, the roots in the soil with a "?"; 1 EXTRA FOOD, 2 LACK FOOD, 3 NO WATER AT
// ONCE), THE LOCK-IN and THE PICKS (Pip 3, Momo 1, Basil 2).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// PROPS: no prop is held: the ribbon is tied on the trunk, the tree guard stands on the ground (code art, p5e15art.js).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP14 Explained's s1.js (its helpers, the lock-in card and the score bar); the park is P5 EP5's BG.park55, the trees, the
// ribbon, the gloves and the cards are p5e15art.js.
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
const soilCut = (y, c0 = "#6CC24A") => `<rect y="${y}" width="1920" height="${1080 - y}" fill="url(#e515Soil)"/><rect y="${y - 10}" width="1920" height="20" fill="${c0}"/>` + [...Array(48)].map((_, i) => `<path d="M${i * 41 + 8} ${y - 8} l7 -22 l7 22" fill="#4FA23A"/>`).join("");

/* ---------------------------------------------------------------- THE PARK BY THE VOID DECK (BG.park55; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const PT = { x: 760, y: 905, k: .95 };                     // the young tree in the park (its trunk's foot on the lawn)
const parkTree = (t, o = {}) => TF(PT.x, PT.y, PT.k, youngTree515(t, { ring: 1, bow: o.bow === undefined ? 1 : o.bow, ph: .4 }));
const parkW = () => bg("park55");
// the park wide: the young tree, Momo at the trunk (her ribbon on it), Basil and Pip have come in at the right
function parkWide(t, o = {}) { let s = parkW() + parkTree(t, o);
  if (o.momo !== 0) s += stageCast("momo", o.mx || 990, PT.y + 2, 340, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1370, PT.y + 2, 370, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  if (o.pip !== 0) s += stageCast("pip", o.px || 1670, PT.y + 2, 330, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the park soft behind; the lawn along the bottom; the young tree's lower trunk big, the thin pale ring near its
// foot and Momo's party ribbon bow just above it; Momo big beside the trunk; WHY DOES A RINGED BRANCH / GROW BIGGER FRUIT? (TWIRL!)
const OS15 = 1000, OT = { x: 600, k: 1.7 };
function openFirst(t) { return stageBG("park55", [760, 640], 1.8, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>` + grassStrip(OS15)
    + TF(OT.x, OS15 + 6, OT.k, youngTree515(t, { ring: 1, bow: clamp((t + .3) / .9), ph: .4, fruits: [[-170, 150, 70], [-95, 190, 60]] }))   /* quality pass: the fruit the title promises */
    + stageCast("momo", 1090, OS15 + 8, 560, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("o001") - .15, "sit"], [LB("o001") + .15, "cheer"]] }); }
const hookBig = (t) => slamV2("WHY DOES A RINGED BRANCH", 112, 74, "#fff", clamp((t + .25) / .3), 1010) + slamV2("GROW BIGGER FRUIT?", 222, 88, P.sun, clamp((t + .15) / .3), 1010);
const hookWords = () => T(1000, 80, "WHY DOES A RINGED BRANCH GROW BIGGER FRUIT?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): the young tree's ringed trunk, Momo's ribbon bow; Momo; the big words; TWIRL! */
  { t0: 0, kind: "INS", subj: ["momo", "ringed-tree"], scene: "hook", label: "INSERT (the first frame): the park by the void deck; a young tree with a thin ring of bark scraped off near the bottom of its trunk; Momo beside it, a party ribbon bow tied just above the ring; WHY DOES A RINGED BRANCH GROW BIGGER FRUIT? (TWIRL!)",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .2, 430, 470, "TWIRL!", { size: 56, d: 1.4, rot: -8 }) + say("o001", 1480, 520, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Basil and Pip have come in (a cut: no walk or run poses); Momo at the tree, her ribbon on the trunk */
  { t0: kwCut("o001", "o002", "kwring"), kind: "WIDE", subj: ["momo", "basil", "pip", "park-tree"], scene: "hook", label: "WIDE: the park by the void deck: Basil and Pip have come in; Momo at the young tree, her ribbon bow on the trunk just above the ring",
    render: (t) => parkWide(t, { mp: [[0, "cheer"]], bp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], pp: [[0, "surprised"]] }) + hookWords() + say("o002", 1370, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (worried: the water stops at once?), the ringed trunk beside him */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip", "ringed-trunk"], scene: "hook", label: "CLOSE-UP: Pip: Um... a cut like that? The water stops at once, surely? (the ringed trunk beside him)",
    render: (t) => stageBG("park55", [1300, 700], 2.2, [960, 560], { blur: 7 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".12"/>` + grassStrip(1010, "#5FB548") + TF(1450, 1016, 1.5, youngTree515(t, { ring: 1, bow: 1, ph: .4 }))
      + stageCast("pip", 640, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "surprised"]] }) + say("o003", 1060, 220, t, { maxW: 560 }) + LOGO(t) },
  /* 4 WIDE (the welcome): the trio at the young tree, seen from the path (another angle); Heart arrives (they wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "park-tree"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the young tree in the park (seen from the path)",
    render: (t) => { const w0 = LA("h005") + .05; return stageBG("park55", [1100, 640], 1.25, [960, 560]) + TF(1360, 990, 1.2, youngTree515(t, { ring: 1, bow: 1, ph: .4 }))
      + stageCast("pip", 380, 1000, 400, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 }) + stageCast("momo", 760, 1000, 410, t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 3, jump: [[MK("hinv"), 12]] }) + stageCast("basil", 1080, 1000, 430, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3 }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["EXTRA", "FOOD"], ["LACK", "FOOD"], ["NO WATER", "AT ONCE"]];
function x2fixCard(t, n, o = {}) { const col = ["#C2410C", "#7A3FB8", "#1F6FB8"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.78)">${cardPic515(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 52), "#fff") + T(0, 212, l2, fit(l2, 52), "#fff") : T(0, 190, l1, fit(l1, 76), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y, k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }))).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "What happens to the roots?";
// 6 INSERT: a young tree (a lilac ground, a lawn strip): an adult's gloved hands by the thin pale ring of bare wood near the foot of the trunk;
// the ring red-traced; A THIN RING OF BARK, REMOVED
const RT6 = { x: 900, y: 990, k: 1.05 };
// quality pass: the adult's arms reach in from the bottom corners; the left hand peels a strip of bark off the ring, then both hands rest
// with a small sway (local units of the gloves at scale .8; the gloves' origin is just above the ring)
function peelOf515(t) { const p = clamp((t - LA("l102") - .1) / 1.7), e = p * p * (3 - 2 * p), sw = Math.sin(t * 1.9);
  return { peel: e, L: [-60 * e + 4 * sw, 18 * e + 3 * Math.sin(t * 2.3), -6 * e], R: [3 * Math.sin(t * 1.6 + 1), 2 * sw, 0], arms: [[-560, 760], [620, 760]] }; }
function shotRing(t) { const a = MK("lring") - .2, ry = RT6.y + RT6.k * RING515.y, w = RT6.k * 32;
  return softGround("#E9E0FA", "#FFFFFF", 33) + grassStrip(985, "#7CC45E") + TF(RT6.x, RT6.y, RT6.k, youngTree515(t, { ring: 1, ph: .2 }))
    + TF(RT6.x, ry - 10, .8, gloves515(t, peelOf515(t)))   /* quality pass: arms from the frame edge, peeling a strip of bark */
    + LAB(redTrace(`M${n2(RT6.x - w - 14)} ${n2(ry - 20)} h${n2(2 * w + 28)} v${n2(RT6.k * RING515.h + 34)} h${n2(-2 * w - 28)}Z`, clamp((t - a) / .7), 9))
    + chipA(t, a + .2, 1500, 700, "A THIN RING OF BARK, REMOVED", 40, P.sun) + leadA(t, a + .2, 1230, 700, RT6.x + 40, ry - 16)
    + chipA(t, MK("ltrunk") - .1, 1430, 880, "NEAR THE BOTTOM OF THE TRUNK", 34, "#fff", "#5A361C"); }
// 7 INSERT: the tree cut away (a sky ground, the soil cut away): the leaves above, the ring, the roots below with a "?"
const RT7 = { x: 820, y: 640, k: .78 };
function shotCutaway(t) { const q = t >= MK("lroots") - .3;
  return `<rect width="1920" height="1080" fill="url(#e514Sky)"/>` + soilCut(RT7.y, "#6CC24A") + TF(RT7.x, RT7.y, RT7.k, youngTree515(t, { h: 420, ring: 1, roots: 1, q: q ? 1 : 0, ph: .6 }))
    + chipA(t, MK("lleaves") - .1, 1300, 230, "LEAVES, ABOVE THE RING", 40, "#fff", "#1F7A3A") + leadA(t, MK("lleaves") - .1, 1060, 230, 960, 250)
    + chipA(t, MK("lleaves") + .4, 1300, 560, "THE RING", 42, P.sun) + leadA(t, MK("lleaves") + .4, 1160, 560, RT7.x + 30, RT7.y + RT7.k * RING515.y - 8)
    + chipA(t, MK("lroots") - .1, 1300, 880, "THE ROOTS", 42, "#fff", "#7A4A1E") + leadA(t, MK("lroots") - .1, 1140, 880, 990, 820)
    + chipA(t, MK("lweeks") - .1, 380, 980, "AFTER SOME WEEKS", 40, "#fff", "#5E6A78")
    + (t >= MK("lroots") - .2 ? stageQ(t, QTXT) : ""); }
const SH_PICK = () => [
  /* 5 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 6 INSERT: a young tree; an adult's gloved hands; a thin pale ring of bare wood near the foot of the trunk */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["ringed-tree"], scene: "pick", label: "INSERT: a young tree; an adult's gloved hands (no face, no tool); a thin pale ring of bare wood near the bottom of the trunk (red trace, A THIN RING OF BARK, REMOVED)", render: (t) => shotRing(t) + HUD(t) },
  /* 7 INSERT: the tree cut away: leaves above, the ring, the roots in the soil below; a ? on the roots */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["tree-cutaway"], scene: "pick", label: "INSERT: the tree cut away: LEAVES, ABOVE THE RING; THE RING; THE ROOTS in the soil with a ? (What happens to the roots?)", render: (t) => shotCutaway(t) + HUD(t) },
  /* 8 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 EXTRA FOOD, 2 LACK FOOD, 3 NO WATER AT ONCE), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 600, .9, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .9, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3); Pip says his",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: -3 }) + say("p101", 1160, 575, t, { maxW: 600 }) + HUD(t) },
  /* 12 CLOSE-UP: Momo (sure) with card 1 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 1 (extra food: the food piles up at the ring, right by the roots)",
    render: (t) => softGround("#B0561E", "#D07A3E", 61) + TF(1560, 660, .55, x2fixCard(t, 1)) + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1180, 300, t, { maxW: 640 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (lack food: the food can't get past. Obviously.)",
    render: (t) => softGround("#5A4A9A", "#8A7AC8", 71) + TF(330, 760, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 860, 280, t, { maxW: 640 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the split rose in its cups, a ?
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.8)">${cardPic515(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 420, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
