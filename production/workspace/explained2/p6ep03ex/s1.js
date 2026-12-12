// s1.js: P6 EP3 Explained "Photosynthesis: Chlorophyll, Tiny Openings | How Did the Tree Grow Without Eating Soil? | P6 EP3" (10 Dec 2026):
// THE COLD OPEN (the school garden by day: Basil spoons soil from a small trowel into a potted rain tree sapling as if feeding it, a bag of
// GARDEN SOIL beside him: "Lunchtime, little tree! Plants eat soil. More soil, more tree. Obviously."; DO TREES EAT SOIL? and SCOOP! from the
// first frame; Pip and Momo have come in (a cut: no walk poses); Pip: Basil, what are you doing?; Momo: maybe it just drinks lots of water?;
// Pip: never seen a tree chew; Heart arrives), THE PICK (the willow in its pot on a scale for FIVE YEARS; the mass bars: THE TREE short then
// very tall, THE SOIL the same; WHERE DID THE TREE'S FOOD COME FROM?; 1 IT MADE ITS OWN FOOD, 2 IT ATE THE SOIL, 3 FROM THE WATER ONLY),
// THE LOCK-IN and THE PICKS (Basil 2, Momo 3, Pip 1). No key word is said here (the first, CHLOROPHYLL, pops in the zoom).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Basil's trowel (the cold open) and watering can (the payoff) are held only in his sitting (talking) painting (p6e03art.js heldTrowel603,
// heldCan603), so he keeps them while he speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP21 Explained's s1.js (its helpers, the lock-in card and the score bar); the garden, the sapling, the willow and the bars are
// p6e03art.js.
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
/* fix pass (teacher: every chip 40 px inside the frame): a chip is kept whole inside the margin, whatever x, y it was given */
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => { if (t < t0) return ""; const hw = (tw(txt, size, 700) + size * 1.5) / 2, hh = size * 1.75 / 2;
  return LAB(TF(clamp(x, 40 + hw, 1880 - hw), clamp(y, 40 + hh, 1040 - hh), spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 }))); };
const leadA = (t, t0, x0, y0, x1, y1) => t < t0 ? "" : LAB(OP(clamp((t - t0) / .25), `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1)} ${n2(y1)}" stroke="${P.ink}" stroke-width="6" stroke-linecap="round"/><circle cx="${n2(x1)}" cy="${n2(y1)}" r="9" fill="${P.ink}"/>`));
const softGround = (c0, c1, seed = 1) => `<rect width="1920" height="1080" fill="${c0}"/><g opacity=".28">${[...Array(8)].map((_, i) => `<circle cx="${n2(150 + h512(i, seed) * 1650)}" cy="${n2(120 + h512(i, seed + 1) * 840)}" r="${n2(70 + 60 * h512(i, seed + 2))}" fill="${c1}"/>`).join("")}</g>`;
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE SCHOOL GARDEN (BG.garden603) ---------------------------------------------------------------- */
// the garden through a camera: world point c at screen sp, zoom z; the sapling and the soil bag are world props drawn through the same camera
const gdn = (c, z, sp, o = {}) => stageBG("garden603", c, z, sp, o);
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen, through the same (clamped) camera as stageBG
const SAPK = .85;   // the sapling's size in the world (its crown about the buddies' height)
const sapOpen = (t) => ({ heap: clamp(.35 + .045 * t) });   // the cold open: the heap of soil grows with every scoop
// the props through a camera: the potted sapling (o.sap: its options) and the soil bag (o.bag: false to leave it out, or its options; o.bagX)
const gProps = (c, z, sp, t, o = {}) => stageFG(stageCam(c, z, sp), TF(POT603[0], POT603[1], SAPK, sapling603(t, o.sap || {}))
  + (o.bag === false ? "" : TF(o.bagX || BAG603[0], BAG603[1], .9, soilBag603(t, o.bag || {}))));
// Basil's scoop: every 2.4 s the trowel tips over the pot (SCOOP!) and comes back level, its soil gone, then refilled
const SCOOP0 = -.72, SCOOPP = 2.4, SCOOPT = (i) => SCOOP0 + SCOOPP * (i + .72);   // the first frame: the trowel level, heaped with soil, about to tip; SCOOP! at each tip
const scoopPh = (t) => ((t - SCOOP0) % SCOOPP + SCOOPP) % SCOOPP / SCOOPP;
const TROWEL = heldTrowel603({ dx: 85, dy: -215, amax: 28, drop: 34, fall: (t) => { const p = scoopPh(t); return p >= .58 && p < .9 ? (p - .58) / .32 : -1; }, tip: (t) => { const p = scoopPh(t); return p < .45 ? 0 : Math.sin(Math.PI * (p - .45) / .55); }, soil: (t) => { const p = scoopPh(t); return p < .6 ? 1 : p < .9 ? 0 : (p - .9) / .1; } });
// where the buddies stand in the garden (world): Basil to the left of the pot, Pip and Momo to the right of the bag
const BAS = [800, 1012], PIPW = [1560, 1016], MOMW = [1790, 1018];

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): close on Basil and the sapling: Basil (sitting, his trowel of soil tipping over the pot), the bag of GARDEN SOIL
// at the right; DO TREES / EAT SOIL? big at the top right; SCOOP! on each tip
const OPC = [960, 760], OPZ = 1.55, OPS = [740, 620];
function openFirst(t) { const [x, y] = W2S(OPC, OPZ, OPS, ...BAS);
  return gdn(OPC, OPZ, OPS) + gProps(OPC, OPZ, OPS, t, { sap: sapOpen(t) }) + stageCast("basil", x, y, 380 * OPZ, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: TROWEL }); }
const hookBig = (t) => slamV2("DO TREES", 112, 84, "#fff", clamp((t + .25) / .3), 1540) + slamV2("EAT SOIL?", 222, 96, P.sun, clamp((t + .15) / .3), 1540);
/* fix pass (teacher: every word 40 px inside the frame): the top question, hook words, lock-in cards and LOCK IT IN! moved in from the edges */
const hookWords = () => T(960, 92, "DO TREES EAT SOIL?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const scoopWords = (t, x, y, sz = 54) => [0, 1, 2].map((i) => sfxWord(t, SCOOPT(i) - .1, x + (i % 2) * 60, y - (i % 2) * 30, "SCOOP!", { size: sz, d: 1.1, rot: i % 2 ? 7 : -8 })).join("");
// the garden wide: Basil at the pot (his trowel), the bag, Pip and Momo standing on the lawn at the right
const WIDEC = [960, 640], WIDEZ = 1, WIDES = [960, 640];
function gardenWide(t, o = {}) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w);
  let s = gdn(WIDEC, WIDEZ, WIDES) + gProps(WIDEC, WIDEZ, WIDES, t, { sap: o.sap || sapOpen(t), bag: o.bag, bagX: o.bagX });
  s += stageCast("basil", ...P0(o.bas || BAS), 380, t, { poses: o.bp || [[0, "sit"]], look: 3, noreact: true, held: o.held === undefined ? TROWEL : o.held, ...(o.bo || {}) });
  s += stageCast("pip", ...P0(PIPW), 350, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  s += stageCast("momo", ...P0(MOMW), 370, t, { flip: true, poses: o.mp || [[0, "sit"]], look: -3, ...(o.mo || {}) });
  return s; }
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil big at the potted sapling, tipping his trowel of soil into the pot; the bag of soil; the big words */
  { t0: 0, kind: "INS", subj: ["basil", "sapling"], scene: "hook", label: "INSERT (the first frame): the school garden: Basil spoons soil from a trowel into a potted rain tree sapling as if feeding it, a bag of GARDEN SOIL beside him: Lunchtime, little tree! Plants eat soil. More soil, more tree. Obviously.; DO TREES EAT SOIL? (SCOOP!)",
    render: (t) => openFirst(t) + hookBig(t) + scoopWords(t, 1180, 560) + say("o001", 1380, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Pip and Momo have come in (a cut: no walk or run poses); Basil busy with his trowel */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "pip", "momo", "sapling"], scene: "hook", label: "WIDE: the school garden: Pip and Momo have come in; Basil busy with his trowel at the sapling, the soil bag; Pip: Basil, what are you doing?",
    render: (t) => gardenWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], mp: [[0, "thinking"]] }) + hookWords() + say("o002", 1420, 420, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Momo (curious: just water?), a watering can in a round panel beside her (a deep blue ground) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["momo", "can"], scene: "hook", label: "CLOSE-UP: Momo: Ooh, maybe it just drinks lots of water? (curious; a watering can pouring in a round panel; a deep blue ground)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 31) + roundPanel(1400, 650, 280, `<rect x="1120" y="370" width="560" height="560" fill="#DDF1FF"/>` + TF(1400, 680, 1.05, cardPic02(t, 3)), "#DDF1FF", "mc603")
      + stageCast("momo", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "surprised"]] }) + say("o003", 1080, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (thinking: never seen a tree chew), the garden soft behind him, the sapling with its heap of soil at the right */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "sapling"], scene: "hook", label: "CLOSE-UP: Pip: Um... I've never seen a tree chew. (thinking; the garden soft behind; the sapling and its heap of soil at the right)",
    render: (t) => gdn([1300, 700], 1.6, [1100, 600], { blur: 6 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>` + TF(1500, 1060, 1.15, sapling603(t, { heap: 1 }))
      + stageCast("pip", 580, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1060, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the sapling and the soil bag (another angle: lower, the sapling bigger); Heart arrives (Pip and Momo wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "sapling"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the sapling and the soil bag (Pip and Momo wave; Basil with his trowel)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1240, 820], z = 1.25, sp = [1000, 760], P0 = (w) => W2S(c, z, sp, ...w);
      return gdn(c, z, sp) + gProps(c, z, sp, t, { sap: { heap: 1 } }) + stageCast("basil", ...P0(BAS), 380 * z, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: TROWEL, jump: [[MK("hinv"), 10]] })
        + stageCast("pip", ...P0([PIPW[0] - 40, PIPW[1]]), 350 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: -3 })
        + stageCast("momo", ...P0([MOMW[0] - 60, MOMW[1]]), 370 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["IT MADE ITS", "OWN FOOD"], ["IT ATE", "THE SOIL"], ["FROM THE", "WATER ONLY"]];
const CARDC = ["#2E8A3A", "#8A5A2E", "#2F6FD6"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -70) scale(.9)">${cardPic603(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// fix pass 12 Dec (audit: still answer cards): o.bob(n) a small up-and-down per card, o.shine(n) 0..1 a light sweeping across a card
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + (o.bob ? o.bob(n) : 0), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })
  + (o.shine && o.shine(n) > 0 && o.shine(n) < 1 ? `<clipPath id="shn${n}"><rect x="-230" y="-250" width="460" height="500" rx="34"/></clipPath><g clip-path="url(#shn${n})"><path d="M${n2(-420 + 840 * o.shine(n))} -260 l120 0 l-200 520 l-120 0Z" fill="#fff" opacity=".45"/></g>` : ""))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 1000 px, centred between the logo and the score bar */
const QTXT = "Where did the tree's food come from?";
// 7 INSERT: a pale sky ground: the young willow in its big pot of soil on a platform scale, growing over the line; FIVE YEARS filling in turn
function shotWillow(t) { const g = clamp((t - LA("l102") - .8) / (LB("l102") - LA("l102") - .6));
  return softGround("#E4F3FF", "#FFFFFF", 71) + TF(620, 1060, 1.0, willow603(t, { g: .04 + .96 * eio(g) })) + TF(1420, 470, .95, years603(t, { u: g }))
    + chipA(t, MK("lpot") - .1, 1420, 800, "A POT OF SOIL", 46, "#fff", "#7A4A24") + chipA(t, MK("lwatered") - .1, 1420, 920, "ONLY WATERED", 46, "#fff", "#1F6FB0"); }
// 8 INSERT: a deep navy ground: the mass bars (THE TREE: BEFORE short, AFTER very tall; THE SOIL: the same before and after); the question
function shotBars(t, o = {}) { const tr = o.all ? 1 : clamp((t - MK("ltree") + .1) / 1.4), so = o.all ? 1 : clamp((t - MK("lsoil") + .1) / .5), r = o.all ? 0 : clamp((t - MK("lsoil") - .6) / .7);
  return softGround("#1A2350", "#2A3570", 81) + TF(860, 600, .95, massBars603(t, { tree: tr, soil: so }) + (r > 0 ? LAB(redTrace("M95 -185 H405 V210 H95Z", r, 8 / .95)) : ""))
    + (o.all ? "" : chipA(t, MK("ltree") + .6, 1590, 330, "A LOT MORE MASS", 40, P.sun) + chipA(t, MK("lsoil") + .9, 1590, 780, "HARDLY CHANGED", 40, "#fff", "#5A3A20")); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the willow in its pot on the scale; FIVE YEARS */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["willow", "years"], scene: "pick", label: "INSERT: a young willow in a big pot of soil on a scale, growing; FIVE YEARS filling in turn: A POT OF SOIL, ONLY WATERED", render: (t) => shotWillow(t) + HUD(t) },
  /* 8 INSERT: the mass bars; the question on screen */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["mass-bars"], scene: "pick", label: "INSERT: two pairs of bars: THE TREE (BEFORE short, AFTER very tall) and THE SOIL (the same before and after, red-traced): A LOT MORE MASS, HARDLY CHANGED; WHERE DID THE TREE'S FOOD COME FROM?", render: (t) => shotBars(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 IT MADE ITS OWN FOOD: a sunlit leaf, 2 IT ATE THE SOIL: a heap of soil, 3 FROM THE WATER ONLY: a watering can), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Basil 2, Momo 3 (Basil says his first: the script's order) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Basil 2, Momo 3); Basil says his (it ate the soil)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "arms_crossed"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "cheer"]], look: -3 }) + say("p101", 1240, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (from the water only: it got watered every day!)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 131) + TF(1560, 700, .55, x2fixCard(t, 3)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure, then sure) with card 1 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 1 (it made its own food: the soil stayed the same)",
    render: (t) => softGround("#1E6B3A", "#3FA25A", 141) + TF(360, 720, .55, x2fixCard(t, 1)) + stageCast("pip", 1290, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "pointing"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the willow in its pot and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic603(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 93, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 838, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1700, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
