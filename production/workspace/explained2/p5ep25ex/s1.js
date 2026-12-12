// s1.js: P5 EP25 Explained "Batteries in Series: Terminals, Brightness | Why Does the Fan Need Two Batteries?" (10 Dec 2026): THE COLD
// OPEN (the void deck Help Desk: Momo lifts one of the two batteries out of her torch and slips a short wire into its place, beaming; the
// pasar malam toy fan beside it; WHY DOES THE FAN NEED TWO BATTERIES? from the first frame (CLICK!); Pip and Basil have come in (a cut: no
// walk poses); Pip: Momo, what are you doing?; Basil: same light, a battery is a battery; Pip: are you sure?; Heart arrives), THE PICK (the
// torch opened: two batteries end to end, one lifts out; a wire fills its place, the bulb still in the loop: THE BULB?; 1 BRIGHTER, 2 THE
// SAME, 3 DIMMER), THE LOCK-IN and THE PICKS (Pip 3, Momo 1, Basil 2). No key word pops in the cold open or the pick.
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP24 Explained's s1.js (its helpers, the lock-in card and the score bar) and P5 EP14's Help Desk (desk514 on vdv2); the torch,
// the fan and the card pictures are p5e25art.js. The torch stays OFF in the cold open (nothing of the answer is shown).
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
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE VOID DECK HELP DESK (BG.vdv2; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
// a cream sheet of paper with a faint grid (for the diagram inserts); x, y its middle, w x h
const gridPaper = (x, y, w, h, c = "#FFFDF6") => `<g filter="url(#drop)"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="22" fill="${c}"/></g><g opacity=".5">${[...Array(Math.floor(w / 60))].map((_, i) => `<path d="M${x - w / 2 + 30 + i * 60} ${y - h / 2 + 12} V${y + h / 2 - 12}" stroke="#D8E6F2" stroke-width="2"/>`).join("")}${[...Array(Math.floor(h / 60))].map((_, i) => `<path d="M${x - w / 2 + 12} ${y - h / 2 + 30 + i * 60} H${x + w / 2 - 12}" stroke="#D8E6F2" stroke-width="2"/>`).join("")}</g>`;
const deskStrip = (y) => `<rect x="0" y="${y - 8}" width="1920" height="${1088 - y}" fill="#E9E2D3"/><path d="M0 ${y - 8} H1920" stroke="#A39B8C" stroke-width="6"/><rect x="0" y="${y + 40}" width="1920" height="${Math.max(0, 1040 - y)}" fill="#2E8C85"/><path d="M0 ${y + 40} H1920" stroke="${P.ink}" stroke-width="5"/>`;
const DK = { x: 960, y: 740, k: 1.25 };                    // the desk (desk514: deskV3 with the plain SCIENCE HELP DESK sign); its top at DK.y
const deskTop = DK.y + 6;
// Momo's torch lying on the desk (its foot on y; torch525's options: out, wire, lit) and the toy fan lying beside it
const deskTorch = (t, x, y, k, o = {}) => TF(x, y - 82 * k, k, torch525(t, o));
const deskFan = (t, x, y, k) => TF(x, y - 64 * k, k, fan525(t, {}), -84);
// 12 Dec fix: once the battery is out it is TAKEN AWAY (gone: no second battery floating over the torch); the one loose battery lies on the desk
function deskWorld(t, o = {}) { const out = o.out === undefined ? 1 : o.out; return TF(DK.x, DK.y, DK.k, desk514(t, {})) + deskTorch(t, 1010, deskTop, .34, { out, gone: out >= 1 ? 1 : 0, wire: o.wire === undefined ? 1 : o.wire, lit: o.lit || 0 })
    + (o.out === 0 ? "" : TF(1200, deskTop - 18, .26, battery525({}), 8)) + deskFan(t, 1330, deskTop, .3); }
const deskW = () => stageBG("vdv2", [960, 540], 1, [960, 540]);
const deskCU = (wx, wy = 640, z = 2.0, blur = 6, o = {}) => stageBG("vdv2", [wx, wy], z, [960, 560], { blur });
// the Help Desk wide: Pip on the desk top at the left of the torch, Momo on the floor at the left, Basil on the floor at the right
function deskWide(t, o = {}) { let s = deskW() + deskWorld(t, o);
  if (o.pip !== 0) s += stageCast("pip", o.px || 760, deskTop, 230, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 420, 1046, 360, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1610, 1046, 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the void deck soft behind; the desk top along the bottom; Momo's torch big on the desk (OFF), the back battery
// lifting out, a short wire coming down into its place; the toy fan lying beside it; Momo big at the left, beaming; WHY DOES THE FAN NEED /
// TWO BATTERIES?; CLICK! in the air
const OS = 950;
const openOut = (t) => .55 + .45 * clamp(t / 1.4), openWire = (t) => lerp(.3, 1, clamp((t - MK("owire") + .2) / .8));
// 12 Dec fix: the battery lifts out (0-1.4 s), then drops and lies on the desk in front of the torch (it no longer hangs frozen in the air)
function openBat(t) { const k = .92, ty = OS - 82 * k, slot = [1110 + TOR525.back * k, ty], up = [1110 + (TOR525.back - 40) * k, ty - 250 * k], rest = [985, OS + 18];
  if (t < 1.4) { const u = eio(clamp(openOut(t))); return TF(lerp(slot[0], up[0], u), lerp(slot[1], up[1], u), .96 * k, battery525({}), -16 * u); }
  const f = clamp((t - 1.4) / .75), fx = eio(f), fy = f * f, b = t > 2.15 ? 7 * Math.exp(-(t - 2.15) * 6) * Math.abs(Math.sin((t - 2.15) * 14)) : 0;
  return TF(lerp(up[0], rest[0], fx), lerp(up[1], rest[1], fy) - b, lerp(.96 * k, .58, fx), battery525({}), lerp(-16, -3, fx)); }
function openFirst(t) { return deskCU(980, 560, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>` + deskStrip(OS)
    + deskFan(t, 1700, OS, .5) + deskTorch(t, 1110, OS, .92, { out: openOut(t), gone: 1, wire: openWire(t) }) + openBat(t)
    + stageCast("momo", 400, 1110, 660, t, { look: 2, poses: [[0, "sit"], [LB("o001") + .1, "cheer"]] }); }
const hookBig = (t) => slamV2("WHY DOES THE FAN NEED", 104, 70, "#fff", clamp((t + .25) / .3), 1180) + slamV2("TWO BATTERIES?", 208, 92, P.sun, clamp((t + .15) / .3), 1180);
const hookWords = () => T(960, 70, "WHY DOES THE FAN NEED TWO BATTERIES?", 44, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo big by her torch (a battery lifting out, a wire coming in); the fan; the big words; CLICK! */
  { t0: 0, kind: "INS", subj: ["momo", "torch"], scene: "hook", label: "INSERT (the first frame): the void deck Help Desk: Momo lifts one of the two batteries out of her torch and slips a short wire into its place, beaming; the pasar malam toy fan beside it; WHY DOES THE FAN NEED TWO BATTERIES? (CLICK!)",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.3, 1420, 470, "CLICK!", { size: 58, d: 1.6, rot: -8 }) + sfxWord(t, MK("owire") + .65, 820, 600, "CLICK!", { size: 52, d: 1.0, rot: 8 }) + say("o001", 860, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in (a cut: no walk or run poses); Momo by the desk, the torch with its wire on it */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "help-desk"], scene: "hook", label: "WIDE: the void deck Help Desk: Pip and Basil have come in; Momo by the desk, her torch on it (a wire in one battery's place, the battery beside it), the toy fan; Pip: Momo, what are you doing?",
    render: (t) => deskWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "surprised"]], mp: [[0, "cheer"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 1000, 400, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (arms crossed: a battery is a battery), the torch close beside him on the desk */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil", "torch"], scene: "hook", label: "CLOSE-UP: Basil: Same light, Momo. A battery is a battery. Obviously. (arms crossed before and after; the torch beside him)",
    render: (t) => deskCU(760, 600, 2.2, 6) + deskStrip(990) + deskTorch(t, 560, 990, .78, { out: 1, gone: 1, wire: 1 }) + TF(400, 1010, .46, battery525({}), -3)
      + stageCast("basil", 1330, 1420, 1100, t, { flip: true, look: -2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 700, 200, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (thinking: are you sure?), a torch and a "?" in a round panel beside him (a deep blue ground) */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "torch-q"], scene: "hook", label: "CLOSE-UP: Pip: Um... are you sure? (thinking; a torch and a ? in a round panel; goggles whole)",
    render: (t) => softGround("#1E3A6A", "#2E5490", 31) + roundPanel(1380, 660, 270, `<rect x="1110" y="390" width="540" height="540" fill="#E6F2FF"/>` + TF(1380, 660, .82, cardPic525(t, 0)), "#E6F2FF", "op525")
      + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1080, 160, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the Help Desk; Heart arrives (they wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "help-desk"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the Help Desk, the torch and the toy fan on the desk",
    render: (t) => { const w0 = LA("h005") + .05; return deskWide(t, { pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], mo: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["BRIGHTER"], ["THE SAME"], ["DIMMER"]];
const CARDC = ["#C2410C", "#1F5FA8", "#7A3FB8"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic525(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// 12 Dec: the cards sway a little (they used to sit still)
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + 4 * Math.sin(t * 1.7 + n * 2.1), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }), 1.1 * Math.sin(t * 1.3 + n * 1.9))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };
const QTXT = "What happens to the bulb?";
// 7 INSERT: the torch opened, big on a pale blue ground: TWO BATTERIES, JOINED IN A LINE (bump to flat end); on "She takes one out" the back
// battery lifts out (the torch stays OFF)
const PT = { x: 900, y: 600, k: 1.45 };
const ptX = (x) => PT.x + x * PT.k, ptY = (y) => PT.y + y * PT.k;
function shotPickTorch(t) { const u = clamp((t - MK("lout") + .2) / .9);
  return softGround("#E4EEF8", "#FFFFFF", 71) + TF(PT.x, PT.y + 5 * Math.sin(t * 1.7), PT.k, torch525(t, { out: u }), .5 * Math.sin(t * 1.1))   // 12 Dec: a gentle float
    + leadA(t, MK("lbat") - .1, ptX(-65), ptY(-190), ptX(-65), ptY(-60)) + chipA(t, MK("lbat") - .1, ptX(-65), ptY(-230), "TWO BATTERIES", 46, P.sun)
    + chipA(t, MK("lline") - .1, ptX(-65), ptY(220), "JOINED IN A LINE", 44, "#fff", "#1F5FA8")
    + (u > 0 ? chipA(t, MK("lout") - .1, 1560, 300, "ONE TAKEN OUT", 44, "#fff", "#C2410C") : ""); }
// 8 INSERT: a wire fills the space where the battery was; the loop traced (the bulb still in it); THE BULB? (a lilac ground)
function shotPickWire(t) { const w = clamp((t - MK("lwire") + .2) / .8), tr = clamp((t - MK("lbulb") + .3) / 1.2), X = (x) => 880 + x * 1.35, Y = (y) => 600 + y * 1.35;
  const loop = `M${n2(X(160))} ${n2(Y(0))} H${n2(X(250))} M${n2(X(190))} ${n2(Y(22))} V${n2(Y(48))} H${n2(X(-312))} V${n2(Y(0))} H${n2(X(160))}`;
  return softGround("#2A1E5A", "#3E2E7A", 81) + TF(880, 600, 1.35, torch525(t, { out: 1, wire: w })) + LAB(OP(.85, redTrace(loop, tr, 7)))
    + chipA(t, MK("lwire") - .1, X(-175), Y(-170), "A WIRE IN ITS PLACE", 44, "#fff", "#C2410C") + leadA(t, MK("lwire") - .1, X(-175), Y(-140), X(-175), Y(-20))
    + TF(1640, 330, 1, t < MK("lbulb") - .1 ? "" : `<circle r="${n2(96 * spring(t, MK("lbulb") - .1, .4))}" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/>` + T(0, 42, "?", n2(128 * spring(t, MK("lbulb") - .1, .4)), P.ink))
    + chipA(t, MK("lbulb") - .1, 1640, 500, "THE BULB?", 52, "#fff", "#7A3FB8"); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the torch opened: two batteries end to end; one lifts out */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["torch-open"], scene: "pick", label: "INSERT: a torch opened: two batteries end to end (TWO BATTERIES, JOINED IN A LINE); the back one lifts out (ONE TAKEN OUT)", render: (t) => shotPickTorch(t) + HUD(t) },
  /* 8 INSERT: a wire fills the space; the bulb still in the loop: THE BULB? (the question on screen) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["torch-wire"], scene: "pick", label: "INSERT: a wire fills the space where the battery was, the loop traced (the bulb still in it); a ? chip THE BULB?", render: (t) => shotPickWire(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 BRIGHTER, 2 THE SAME, 3 DIMMER), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 540, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 540 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3); Pip says his (dimmer: less to work with)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "cheer"], [SCN.picks.t0 + 1.4, "pointing"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: -3 }) + say("p101", 1160, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 1 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 1 (brighter: the torch is lighter now!)",
    render: (t) => softGround("#8A3A1E", "#B0583A", 131) + TF(1560, 700, .55, x2fixCard(t, 1)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (the same: a battery is a battery. Obviously.)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 141) + TF(360, 720, .55, x2fixCard(t, 2)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a bulb and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic525(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 3). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };

