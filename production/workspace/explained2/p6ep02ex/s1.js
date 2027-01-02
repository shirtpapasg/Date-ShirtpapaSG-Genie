// s1.js: P6 EP2 Explained "The Sun: Primary Source, Directly, Indirectly | Does Your Breakfast Run on Sunshine? | P6 EP2" (10 Dec 2026): THE
// COLD OPEN (a breakfast table at home, the blinds pulled shut, the room dim: Momo behind the table with her slice of kaya toast, a soft-boiled
// egg in its cup beside the plate: "Breakfast time! Toast from wheat, an egg from a hen. No sunshine needed!"; DOES BREAKFAST RUN ON SUNSHINE?
// from the first frame (SNAP!); Pip and Basil have come in (a cut: no walk poses); Basil: Momo, what are you doing?; Pip: maybe the egg has
// sunshine in it? Hens sit in the sun.; Basil: Wheat is a plant. Plants and the Sun... hmm.; Heart arrives), THE PICK (the breakfast plate:
// WHEAT → BREAD, HEN → EGG; a soft Sun glow over the plate: WHICH ONE GOT ITS ENERGY FROM THE SUN?; 1 ONLY THE TOAST, 2 ONLY THE EGG, 3 BOTH),
// THE LOCK-IN and THE PICKS (Momo 1, Pip 2, Basil 3). No key word is said in the cold open or the pick (the first is LIGHT, in the ZOOM IN!).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Momo's toast is held only in her sitting (talking) painting (p6e02art.js heldToast602), so she keeps it while she speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP21 Explained's s1.js (its helpers, the lock-in card and the score bar); the room, the table and the breakfast are p6e02art.js.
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

/* ---------------------------------------------------------------- THE BREAKFAST ROOM (BG.kitchen602 + table602) ---------------------------------------------------------------- */
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen, through the same (clamped) camera as stageBG
const ZK = (c, z, sp) => stageCam(c, z, sp)[0];
// the room through a camera (world point c at screen sp, zoom z): the room, then the cast (screen coordinates, from cast(W, k): W(x, y) the
// world -> screen map, k the zoom), then the table IN FRONT of the cast through the same camera. K = { open, sun } the blinds (0 shut)
const DIM = { open: 0, sun: 0 };
function kitchen(t, c, z, sp, cast, K = DIM, o = {}) { window._K602 = K; const C = stageCam(c, z, sp), W = (x, y) => W2S(c, z, sp, x, y);
  return stageBG("kitchen602", c, z, sp, o) + (cast ? cast(W, C[0]) : "") + stageFG(C, table602(t, { toast: false, jarX: o.jarX })) + (o.front ? o.front(W, C[0]) : ""); }   /* o.front: buddies standing in FRONT of the table */
const SEAT = [930, 925];          // Momo behind the plate (world): her paws (and her toast) just above the table top
const TOAST = heldToast602({});
const momoAt = (t, W, k, h, o = {}) => { const [x, y] = W(...SEAT); return stageCast("momo", x, y, h * k, t, { poses: [[0, "sit"]], look: 2, noreact: true, held: TOAST, ...o }); };

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the table close in the dim room: Momo big behind her plate, her slice of kaya toast in her paws, the egg in
// its cup beside her; the blinds shut behind; SNAP! in the air; DOES BREAKFAST / RUN ON SUNSHINE?
const OPC = [930, 760], OPZ = 1.55, OPS = [700, 640];
function openFirst(t) { return kitchen(t, OPC, OPZ, OPS, (W, k) => momoAt(t, W, k, 440, { look: 3 })); }
const hookBig = (t) => slamV2("DOES BREAKFAST", 112, 76, "#fff", clamp((t + .25) / .3), 1330) + slamV2("RUN ON SUNSHINE?", 216, 80, P.sun, clamp((t + .15) / .3), 1330);
/* fix pass (teacher: every word 40 px inside the frame): the top question, hook words, lock-in cards and LOCK IT IN! moved in from the edges */
const hookWords = () => T(960, 92, "DOES BREAKFAST RUN ON SUNSHINE?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// the room wide: Momo behind the table, Pip standing at the left end, Basil at the right end (under the window)
const WIDEC = [960, 600], WIDEZ = 1, WIDES = [960, 600];
function roomWide(t, o = {}) { return kitchen(t, WIDEC, WIDEZ, WIDES, (W, k) => momoAt(t, W, k, 440, o.mo || {})
    + stageCast("pip", ...W(210, 1065), 390 * k, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) })
    + stageCast("basil", ...W(1705, 1070), 400 * k, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) }), o.K || DIM); }
// a round panel: hens pecking in the sunshine (for Pip's close-up)
const henPanel = (t) => `<rect x="1080" y="350" width="600" height="600" fill="#BFE6FF"/>` + sunGlow602(1560, 400, 70, t, { halo: .6 }) + `<path d="M1080 760 Q1380 700 1680 760 V950 H1080Z" fill="#9ED36A"/>`
  + TF(1300, 840, .95, hen602(t, { peck: henPeckAt602(t, .7), grains: 5 })) + TF(1530, 880, .62, hen602(t + .4, { peck: henPeckAt602(t + .4, .9), grains: 4 }));
// a round panel: a wheat plant in the sunshine (for Basil's close-up)
const wheatPanel = (t) => `<rect x="190" y="370" width="600" height="600" fill="#BFE6FF"/>` + sunGlow602(280, 410, 70, t, { halo: .6 }) + `<path d="M190 860 Q490 820 790 860 V970 H190Z" fill="#D9A13A"/>` + TF(520, 930, .55, wheat602(t, {}));
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): the table close in the dim room: Momo big with her kaya toast, the egg beside; the big words */
  { t0: 0, kind: "INS", subj: ["momo", "breakfast"], scene: "hook", label: "INSERT (the first frame): a breakfast table at home, the blinds pulled shut, the room dim: Momo with her slice of kaya toast, a soft-boiled egg in its cup: Breakfast time! Toast from wheat, an egg from a hen. No sunshine needed!; DOES BREAKFAST RUN ON SUNSHINE? (SNAP!)",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, .2, 1480, 420, "SNAP!", { size: 64, d: 1.2, rot: -8 }) + say("o001", 1330, 560, t, { maxW: 600 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in (a cut: no walk or run poses); Momo still busy with her toast */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "breakfast"], scene: "hook", label: "WIDE: the breakfast room, the blinds shut: Pip and Basil have come in; Momo behind the table with her toast; Basil: Momo, what are you doing?",
    render: (t) => roomWide(t, { pp: [[0, "surprised"]], bp: [[0, "thinking"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]] }) + hookWords() + say("o002", 1450, 330, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip (thinking: hens in the sun?), a round panel of hens pecking in the sunshine (the room soft behind) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip", "hens"], scene: "hook", label: "CLOSE-UP: Pip: Um... maybe the egg has sunshine in it? Hens sit in the sun. (thinking; hens in the sunshine in a round panel)",
    render: (t) => (window._K602 = DIM, stageBG("kitchen602", [600, 500], 1.8, [700, 540], { blur: 6 })) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".12"/>` + roundPanel(1380, 650, 290, henPanel(t), "#BFE6FF", "hp602")
      + stageCast("pip", 560, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "thinking"]] }) + say("o003", 1080, 170, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Basil (a claw on his chin: hmm), a round panel of a wheat plant in the sunshine (a deep green ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["basil", "wheat"], scene: "hook", label: "CLOSE-UP: Basil: Wheat is a plant. Plants and the Sun... hmm. (thinking; a wheat plant in the sunshine in a round panel; a deep green ground)",
    render: (t) => softGround("#1E5A3A", "#2E7A4E", 41) + roundPanel(490, 670, 290, wheatPanel(t), "#BFE6FF", "wp602")
      + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 840, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the breakfast table in the dim room (another angle: closer, from the left); Heart arrives (Pip and Basil wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "breakfast"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the breakfast table in the dim room (Pip and Basil wave; Momo with her toast)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1000, 760], z = 1.15, sp = [960, 600];
      return kitchen(t, c, z, sp, (W, k) => momoAt(t, W, k, 440, { jump: [[MK("hinv"), 10]] }), DIM, { front: (W, k) =>
          stageCast("pip", ...W(470, 1200), 420 * k, t, { poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: 3 })
        + stageCast("basil", ...W(1530, 1205), 440 * k, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3, jump: [[w0 + .2, 10]] }) }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["ONLY THE", "TOAST"], ["ONLY THE", "EGG"], ["BOTH"]];
const CARDC = ["#B8742E", "#2F6FD6", "#2E8A3E"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic602(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// fix pass 12 Dec (audit: still answer cards): o.bob(n) a small up-and-down per card, o.shine(n) 0..1 a light sweeping across a card
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + (o.bob ? o.bob(n) : 0), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })
  + (o.shine && o.shine(n) > 0 && o.shine(n) < 1 ? `<clipPath id="shn${n}"><rect x="-230" y="-250" width="460" height="500" rx="34"/></clipPath><g clip-path="url(#shn${n})"><path d="M${n2(-420 + 840 * o.shine(n))} -260 l120 0 l-200 520 l-120 0Z" fill="#fff" opacity=".45"/></g>` : ""))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 800 px, centred between the logo and the score bar */
const QTXT = "Which one got its energy from the Sun?";
// 7 INSERT: the breakfast plate on a cream ground: kaya toast on the plate, the egg in its cup; a wheat plant small at the left, a hen at the
// right; plain-line labels WHEAT → BREAD, HEN → EGG (each as it is said)
function shotPlate(t) { const eg = LA("l102") + (MK("lhen") - LA("l102")) * .78;
  return softGround("#FFF4E0", "#FFFFFF", 71) + `<path d="M0 930 H1920 V1080 H0Z" fill="#F2D3B0"/>` + TF(250, 1000, .62, wheat602(t, {})) + TF(1690, 990, .95, hen602(t, { face: -1, peck: henPeckAt602(t, .5), grains: 5 }))
    + TF(900, 900, 1.55, plate602(1)) + TF(1270, 920, 1.3, egg602(1))
    + leadA(t, MK("lwheat") - .1, 340, 430, 690, 600) + chipA(t, MK("lwheat") - .1, 250, 215, "WHEAT", 50, "#fff", "#8A5A1E")   /* fix pass 12 Dec: the chip above the ear, not over it */ + chipA(t, MK("lbread") - .1, 820, 600, "BREAD", 50, P.sun)
    + leadA(t, MK("lhen") - .1, 1660, 560, 1380, 560) + chipA(t, MK("lhen") - .1, 1700, 560, "HEN", 50, "#fff", "#8A3A1E") + chipA(t, eg - .1, 1270, 560, "EGG", 50, P.sun); }
// 8 INSERT: the plate under a soft Sun glow (top left: never looked at), a big "?" over the toast and the egg (the question on screen)
function shotSunQ(t) { return `<rect width="1920" height="1080" fill="#DDEFFF"/>` + sunGlow602(60, 20, 200, t, { halo: .9 }) + `<path d="M0 860 H1920 V1080 H0Z" fill="url(#e602Ging)"/><path d="M0 860 H1920" stroke="${P.ink}" stroke-width="6"/>`
    + TF(860, 900, 1.6, plate602(1)) + TF(1290, 930, 1.35, egg602(1))
    + (t >= MK("lsun") - .1 ? TF(1080, 360, spring(t, MK("lsun") - .1, .45), `<g filter="url(#dropS)"><circle r="96" fill="${P.sun}" stroke="${P.ink}" stroke-width="9"/></g>` + T(0, 44, "?", 130, P.ink)) : "")
    + chipA(t, MK("lenergy") - .1, 560, 420, "ENERGY?", 52, "#fff", "#C2410C"); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the breakfast plate: WHEAT → BREAD, HEN → EGG */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["plate-labels"], scene: "pick", label: "INSERT: the breakfast plate: kaya toast and a soft-boiled egg; a wheat plant and a hen; plain-line labels WHEAT → BREAD, HEN → EGG", render: (t) => shotPlate(t) + HUD(t) },
  /* 8 INSERT: a soft Sun glow over the plate: ENERGY? and a big "?" (the question on screen) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["sun-plate-q"], scene: "pick", label: "INSERT: a soft Sun glow at the top of the frame over the plate: ENERGY? and a big ? (WHICH ONE GOT ITS ENERGY FROM THE SUN? on screen)", render: (t) => shotSunQ(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 ONLY THE TOAST, 2 ONLY THE EGG, 3 BOTH), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Pip 2, Basil 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "picks", label: "WIDE: the picks (Momo 1, Pip 2, Basil 3); Momo says hers (only the toast)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "cheer"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 800, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (unsure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (only the egg: hens sit in the sunshine?)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 61) + TF(1560, 700, .55, x2fixCard(t, 2)) + stageCast("pip", 640, 1400, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "thinking"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (both: everything goes back to the Sun. Obviously.)",
    render: (t) => softGround("#1E6A3A", "#3A8A50", 71) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Momo big at the left, bouncing on the ticks); inside the ring: the plate, the egg and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic602(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 93, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 838, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1700, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("momo", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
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
