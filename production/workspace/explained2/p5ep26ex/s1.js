// s1.js: P5 EP26 Explained "Bulbs in Series and Parallel: Dimmer, Separate Paths | Why Are These Bulbs Dim?" (10 Dec 2026): THE COLD OPEN
// (the void deck Help Desk: Pip pushes a third little lamp away from his cardboard model house, shaking his head; two lamps glow inside it;
// on the desk the class's two-bulb series circuit, both bulbs dim, beside a two-bulb parallel circuit, both bright; WHY ARE THESE BULBS DIM?
// and NOPE! from the first frame; Momo and Basil have come in (a cut: no walk poses); Momo: Pip, what are you doing?; Basil: the battery
// gives up; Momo: the house needs a kitchen light; Heart arrives), THE PICK (the model house, its wiring: each lamp on its own branch from one
// battery; a third lamp clips in on a new branch: THE FIRST TWO?; 1 DIMMER, 2 JUST AS BRIGHT, 3 THEY GO OUT), THE LOCK-IN and THE PICKS (Pip 1,
// Momo 2, Basil 3). DIMMER pops in the pick (l104 "Dimmer, just as bright, or do they go out?").
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P5 EP24 Explained's s1.js (its helpers, the lock-in card and the score bar) and P5 EP14's Help Desk (desk514 on vdv2); the model
// house, the bench circuits and the lamps are p5e26art.js.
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
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // v2 (as EP20): a speech bubble keeps off the picture
/* ---- v2 SOCRATIC helpers (P5 EP20 v2's): act, chipS, host, cuWith; the round pictures in the close-ups ---- */
// the poses of a buddy who speaks the lines ids in a shot: a pre pose first, the talking painting just before each line (lib.js lip-syncs
// it), a reaction pose after it (never a still pose with a moving mouth)
const act = (ids, pre = "thinking", post = "sit", mid = "thinking") => { ids = [].concat(ids); const p = [[0, pre]]; ids.forEach((id, i) => { p.push([LA(id) - .15, "sit"]); p.push([LB(id) + .12, i === ids.length - 1 ? post : mid]); }); return p; };
// a label that can never leave the frame (a 40 px margin on every side)
const chipS = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = P.ink) => { const hw = (tw(txt, size, 700) + size * 1.5) / 2 + 6; return chipA(t, t0, Math.max(40 + hw, Math.min(1880 - hw, x)), Math.max(40 + size, Math.min(1040 - size, y)), txt, size, fill, ink); };
// a host: a buddy at the side of an insert, who says the lines ids
const host = (who, x, y, h, t, ids, pre, post, o = {}) => stageCast(who, x, y, h, t, { poses: act(ids, pre, post), look: o.flip ? -3 : 3, ...o });
// a close-up of the speaker with a round picture of what they are looking at beside them. side "L": the buddy at the left, the picture at
// the right; "R": the buddy at the right, the picture at the left
function cuWith(t, who, ids, o) { const L = o.side !== "R", px = L ? 1440 : 500, py = L ? 770 : 480, r = o.r || (L ? 230 : 260);
  return softGround(o.g0, o.g1, o.seed || 7) + roundPanel(px, py, r, o.pic(t, px, py, r), o.pbg || "#FFF8EC", "cw" + (o.seed || 7))
    + (o.over ? o.over(t, px, py, r) : "")
    + stageCast(who, o.cx || (L ? 640 : 1300), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
// a round picture: a full-frame drawing fn(t) (1920 x 1080 units), centred on (cx, cy), filling the circle (z > 1 closer)
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const fullPic = (fn, cx = 960, cy = 540, z = 1) => (t, px, py, r) => { const k = z * 2.3 * r / 1080; return TF(px - cx * k, py - cy * k, k, fn(t)); };
// a drawing in its own units (centred on its origin) scaled by k * r / 260, over a plain ground
const objPic = (fn, bgc, k = 1, dy = 0) => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + dy * r / 260, k * r / 260, fn(t));
const withHost = (t, base, who, ids, x, y, h, o = {}) => base + host(who, x, y, h, t, ids, o.pre || "thinking", o.post || "sit", { flip: !!o.flip }) + [].concat(ids).map((id) => say(id, o.bx || 960, o.by || 200, t, { maxW: 600 })).join("");
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;

/* ---------------------------------------------------------------- THE VOID DECK HELP DESK (BG.vdv2; at zoom 1 the world IS the screen) ---------------------------------------------------------------- */
const deskStrip = (y) => `<rect x="0" y="${y - 8}" width="1920" height="${1088 - y}" fill="#E9E2D3"/><path d="M0 ${y - 8} H1920" stroke="#A39B8C" stroke-width="6"/><rect x="0" y="${y + 40}" width="1920" height="${Math.max(0, 1040 - y)}" fill="#2E8C85"/><path d="M0 ${y + 40} H1920" stroke="${P.ink}" stroke-width="5"/>`;
const DK = { x: 960, y: 740, k: 1.25 };                    // the desk (desk514: deskV3 with the plain SCIENCE HELP DESK sign); its top at DK.y
const deskTop = DK.y + 6;
// a bench circuit board propped up on the desk, facing us: its foot at (x, y), scale k (art = seriesBoard526 / parallelBoard526)
const propBoard = (x, y, k, art) => `<g transform="translate(${n2(x)} ${n2(y - 320 * k * .86)}) scale(${n2(k)} ${n2(k * .86)})">${art}</g>`
  + `<path d="M${n2(x - 420 * k)} ${n2(y)} H${n2(x + 420 * k)}" stroke="#7E4F27" stroke-width="${n2(Math.max(4, 14 * k))}" stroke-linecap="round"/>`;
const serProp = (t, x, y, k) => propBoard(x, y, k, seriesBoard526(t, { n: 2 })), parProp = (t, x, y, k) => propBoard(x, y, k, parallelBoard526(t, { n: 2 }));
// the model house on the desk: its foot at (x, y), scale k; o.lamps as house526; the third lamp loose on the desk at o.lx (or none)
const houseAt = (t, x, y, k, o = {}) => TF(x, y, k, house526(t, { lamps: o.lamps || [1, 1, null], wires: o.wires, trace: o.trace }));
function deskWorld(t, o = {}) { return TF(DK.x, DK.y, DK.k, desk514(t, {})) + serProp(t, 1180, deskTop, .2) + parProp(t, 1330, deskTop, .2)
    + houseAt(t, 930, deskTop, .3, { lamps: o.lamps }) + (o.lx ? TF(o.lx, deskTop, .55, lampLoose526(t, {})) : ""); }
const deskW = () => stageBG("vdv2", [960, 540], 1, [960, 540]);
const deskCU = (wx, wy = 640, z = 2.0, blur = 6, o = {}) => stageBG("vdv2", [wx, wy], z, [960, 560], { blur });
// the Help Desk wide: Pip on the desk top at the left of the house, Momo on the floor at the left, Basil on the floor at the right
function deskWide(t, o = {}) { let s = deskW() + deskWorld(t, { lx: o.lx === undefined ? 1070 : o.lx, lamps: o.lamps });
  if (o.pip !== 0) s += stageCast("pip", o.px || 700, deskTop, 230, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });
  if (o.momo !== 0) s += stageCast("momo", o.mx || 400, 1046, 360, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) });
  if (o.basil !== 0) s += stageCast("basil", o.bx || 1620, 1046, 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): the void deck soft behind; the desk top along the bottom; Pip's model house big on the desk (two lamps glowing,
// the kitchen dark), the third little lamp being pushed away to the right (NOPE!); behind, propped up, the class's two-bulb series circuit
// (both dim) and a two-bulb parallel circuit (both bright); Pip big at the left; WHY ARE THESE / BULBS DIM?
const OS = 960;
const lampSlide = (t) => 1262 + 56 * eo(clamp((t - .1) / 1.1)) + 6 * Math.sin(t * 9) * (1 - clamp((t - .1) / 1.1));   // 12 Dec: it stays clear of the boards behind
function openFirst(t) { return deskCU(980, 560, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6E8" opacity=".12"/>` + deskStrip(OS)
    + serProp(t, 1620, OS, .36) + parProp(t, 1850, OS, .3)
    + houseAt(t, 960, OS + 6, .64) + TF(lampSlide(t), OS + 6, 1.0, lampLoose526(t, {}))
    + stageCast("pip", 420, 1110, 640, t, { look: 2, poses: [[0, "sit"]] }); }
const hookBig = (t) => slamV2("WHY ARE THESE", 104, 76, "#fff", clamp((t + .25) / .3), 1220) + slamV2("BULBS DIM?", 210, 92, P.sun, clamp((t + .15) / .3), 1220);
const hookWords = () => T(960, 70, "WHY ARE THESE BULBS DIM?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Pip big by his model house, the third lamp pushed away; the boards behind; the big words; NOPE! */
  { t0: 0, kind: "INS", subj: ["pip", "model-house"], scene: "hook", label: "INSERT (the first frame): the void deck Help Desk: Pip pushes a third little lamp away from his cardboard model house (two lamps glow inside it, the kitchen dark); behind, the class's two-bulb series circuit (both dim) and a two-bulb parallel circuit (both bright); WHY ARE THESE BULBS DIM? (NOPE!)",
    render: (t) => openFirst(t) + hookBig(t) + sfxWord(t, -.4, 1420, 640, "NOPE!", { size: 64, d: 1.8, rot: 8 }) + say("o001", 900, 400, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Momo and Basil have come in (a cut: no walk or run poses); Pip busy with the model house on the desk */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "help-desk"], scene: "hook", label: "WIDE: the void deck Help Desk: Momo and Basil have come in; Pip on the desk busy with his model house (two lamps lit), the third lamp beside it, the two bench circuits behind; Momo: Pip, what are you doing?",
    render: (t) => deskWide(t, { pp: [[0, "arms_crossed"]], mp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "surprised"]], bp: [[0, "thinking"]] }) + hookWords() + say("o002", 640, 520, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (arms crossed: the battery gives up), his idea in a round panel beside him (a battery and three dark lamps; a deep blue ground) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil", "dark-lamps"], scene: "hook", label: "CLOSE-UP: Basil: Wise. Too many lamps, and the battery gives up. Obviously. (arms crossed before and after; his idea in a round panel: three dark lamps)",
    render: (t) => softGround("#1E3A6A", "#2E5490", 31) + roundPanel(560, 660, 270, `<rect x="290" y="390" width="540" height="540" fill="#E6EAF2"/>` + TF(560, 660, .8, cardPic526(t, 3)), "#E6EAF2", "ob526")
      + stageCast("basil", 1300, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 760, 160, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (pointing at the dark kitchen), the model house close beside her on the desk */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo", "model-house"], scene: "hook", label: "CLOSE-UP: Momo: Hmm. But the house needs a kitchen light. (pointing at the dark kitchen of the model house beside her)",
    render: (t) => deskCU(1160, 600, 2.2, 6) + deskStrip(1000) + houseAt(t, 1360, 1006, .8)
      + (t >= MK("okitchen") - .1 ? LAB(redTrace(ringTrace(1360, 1006 - 76, 150), clamp((t - MK("okitchen") + .1) / .5), 8)) : "")
      + stageCast("momo", 520, 1420, 1100, t, { look: 2, poses: [[0, "pointing"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "pointing"]] }) + say("o004", 820, 200, t, { maxW: 520 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the Help Desk; Heart arrives (they wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["pip", "basil", "momo", "help-desk"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the Help Desk, the model house, the third lamp and the bench circuits on the desk",
    render: (t) => { const w0 = LA("h005") + .05; return deskWide(t, { pp: [[0, "sit"], ...waveOnce(w0 + .4)], mp: [[0, "sit"], ...waveOnce(w0)], bp: [[0, "sit"], ...waveOnce(w0 + .8)], po: { jump: [[MK("hinv"), 12]] } }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["DIMMER"], ["JUST AS", "BRIGHT"], ["THEY GO", "OUT"]];
const CARDC = ["#C2410C", "#1F5FA8", "#7A3FB8"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -84) scale(.62)">${cardPic526(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// 12 Dec: the cards sway a little (they used to sit still)
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + 4 * Math.sin(t * 1.7 + n * 2.1), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null }), 1.1 * Math.sin(t * 1.3 + n * 1.9))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 70, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };
// squared paper (a diagram's ground; EP24's)
const gridPaper = (x, y, w, h, c = "#FFFDF6") => `<g filter="url(#drop)"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="22" fill="${c}"/></g><g opacity=".5">${[...Array(Math.floor(w / 60))].map((_, i) => `<path d="M${x - w / 2 + 30 + i * 60} ${y - h / 2 + 12} V${y + h / 2 - 12}" stroke="#D8E6F2" stroke-width="2"/>`).join("")}${[...Array(Math.floor(h / 60))].map((_, i) => `<path d="M${x - w / 2 + 12} ${y - h / 2 + 30 + i * 60} H${x + w / 2 - 12}" stroke="#D8E6F2" stroke-width="2"/>`).join("")}</g>`;
const QTXT = "What happens to the first two?";
// 7 INSERT: Pip's model house big (a cream ground), two lamps lit, the wiring overlay: each lamp on its own branch from one battery, each branch
// red-traced in turn: ONE BATTERY, OWN PATH
const PH = { x: 860, y: 1010, k: 1.06 };
function shotPickHouse(t) { const a = MK("lown") - .1, tr = [clamp((t - a) / .9), clamp((t - a - .9) / .9), 0], w = clamp((t - LA("l102") + .2) / .5);
  return softGround("#FFF1DC", "#FFFFFF", 71) + TF(PH.x, PH.y, PH.k, house526(t, { lamps: [1, 1, null], wires: w, trace: tr }))
    + leadA(t, MK("lbat") - .1, 1470, 300, PH.x + 100 * PH.k, PH.y - 610 * PH.k) + chipA(t, MK("lbat") - .1, 1560, 270, "ONE BATTERY", 46, P.sun)
    + leadA(t, a, 1440, 560, PH.x + 300 * PH.k, PH.y - 470 * PH.k) + chipA(t, a, 1580, 560, "OWN PATH", 46, "#fff", "#C2183A")
    + leadA(t, a + .9, 1440, 760, PH.x + 300 * PH.k, PH.y - 300 * PH.k) + chipA(t, a + .9, 1580, 760, "OWN PATH", 46, "#fff", "#1F5FA8"); }
// 8 INSERT: a third lamp clips in on a new branch of its own (CLICK!), in the kitchen; the first two lamps are now hidden under "?" (the
// question: nothing of the answer shown): THE FIRST TWO? (a lilac ground)
const PH8 = { x: 760, y: 1010, k: 1.06 };
function shotThird(t) { const c = MK("lthird") - .1, d = clamp((t - c) / .5), on = d >= 1, k = PH8.k, C = HL526.ceil;
  // the rooms keep their colours but every lamp sits under a "?" (lit .06: no glow shows round the marks): nothing of the answer is shown
  let s = softGround("#EFE8FA", "#FFFFFF", 81) + TF(PH8.x, PH8.y, k, house526(t, { lamps: [.06, .06, on ? .06 : null], wires: on ? clamp((t - c - .5) / .4) : 0, trace: [0, 0, clamp((t - MK("lnew") + .1) / .8)] }));
  if (!on) s += TF(PH8.x, PH8.y + (C[2] + 2) * k - 260 * (1 - eo(d)), k, lampHang526(t, 0));
  s += [0, 1, 2].filter((i) => i < 2 || on).map((i) => TF(PH8.x, PH8.y + (C[i] + 64) * k, 1, `<circle r="66" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/>` + T(0, 28, "?", 84, P.ink))).join("");
  return s + (on ? sfxWord(t, c + .5, 1200, 860, "CLICK!", { size: 70, d: 1.0, rot: -8 }) : "") + chipA(t, MK("lnew") - .1, 1440, 720, "A NEW PATH", 48, "#fff", "#1F9A4C")
    + leadA(t, MK("lnew") - .1, 1300, 720, PH8.x + 300 * k, PH8.y + (C[2] + 8) * k) + chipA(t, LB("l103") - .3, 1440, 420, "THE FIRST TWO?", 50, P.sun); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the model house, two lamps lit, the wiring overlay: each lamp on its own branch from one battery */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["model-house-wiring"], scene: "pick", label: "INSERT: Pip's cardboard model house, two small lamps lit, a wiring overlay: each lamp on its own branch from one battery, each branch red-traced: ONE BATTERY, OWN PATH", render: (t) => shotPickHouse(t) + HUD(t) },
  /* 8 INSERT: the third lamp clips in on a new branch (CLICK!): THE FIRST TWO? (the question on screen) */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["third-lamp"], scene: "pick", label: "INSERT: a third lamp clips in on a new branch of its own in the kitchen (CLICK!); the first two lamps under ? marks; A NEW PATH, THE FIRST TWO?", render: (t) => shotThird(t) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read (DIMMER pops) */
  { t0: gapCut("l103", "l104"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 DIMMER, 2 JUST AS BRIGHT, 3 THEY GO OUT), each lighting as it is read (DIMMER pops)",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 520, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 520 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep green ground) */
  { t0: kwCut("l104", "l105", "kwdim"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E9A5A", c1: "#123F26" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Pip 1, Momo 2, Basil 3 (Pip says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["pip", "basil", "momo"], scene: "picks", label: "WIDE: the picks (Pip 1, Momo 2, Basil 3); Pip says his (dimmer: now they have to share)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("pip", 480, 1050, 370, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "thinking"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "cheer"], [SCN.picks.t0 + 1.4, "pointing"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 760, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Momo (sure) with card 2 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (just as bright! each one has its own road!)",
    render: (t) => softGround("#1E4A8A", "#3A6AB0", 131) + TF(1560, 700, .55, x2fixCard(t, 2)) + stageCast("momo", 640, 1400, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "cheer"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (they go out: the battery gives up. Obviously.)",
    render: (t) => softGround("#5A2A7A", "#7A4A9A", 141) + TF(360, 720, .55, x2fixCard(t, 3)) + stageCast("basil", 1290, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "pointing"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "arms_crossed"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the model house and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV3)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic526(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 64, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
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

