// s1.js: P6 EP5 Explained "Respiration: Energy From Food, Oxygen, Carbon Dioxide | Do Plants Rest at Night? | P6 EP5" (10 Dec 2026):
// THE COLD OPEN (the living room at home in the evening: Momo tucks a little blanket round a potted plant on a stool by the dark window, a
// GOODNIGHT, PLANT note in its pot: "Goodnight, plant! No sun, no work. You can rest till morning!"; DO PLANTS / REST AT NIGHT? and YAWN! from
// the first frame; Pip and Basil have come in (a cut: no walk poses); Pip: Momo, what are you doing?; Basil: at night, plants save up energy;
// Pip: do plants ever really stop?; Heart arrives), THE PICK (a potted plant shut in a dark cupboard for TWO DAYS (the clock goes round twice);
// one leaf with its STARCH grains (STARCH pops); 1 STAYS THE SAME, 2 DECREASES, 3 INCREASES), THE LOCK-IN and THE PICKS (Momo 1, Basil 3, Pip 2:
// the script's order).
// MOUTHS: every buddy line is drawn with the speaker's TALKING painting (lib.js swaps it in; never keepPose on a speaker: qa/shot_rules.py).
// Momo's blanket (the cold open, the payoff) is held only in her sitting (talking) painting (p6e05art.js heldBlanket605), so she keeps it
// while she speaks.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes, no items (noitems.js).
// Built on P6 EP3 Explained's s1.js (its helpers, the lock-in card and the score bar); the room, the plant, the cupboard, the clock and the
// leaf are p6e05art.js.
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
/* ---- v2 SOCRATIC (22 Dec 2026): Heart asks on an insert (a blue ask chip), a buddy answers in a close-up beside a round picture; a wrong
   guess in a GREY chip (P5 EP27 v2's act / chipS / cuWith / CU / chipOver / askChip) ---- */
const act = (ids, pre = "thinking", post = "sit", mid = "thinking") => { ids = [].concat(ids); const p = [[0, pre]]; ids.forEach((id, i) => { p.push([LA(id) - .15, "sit"]); p.push([LB(id) + .12, i === ids.length - 1 ? post : mid]); }); return p; };
const chipS = (t, t0, x, y, txt, size = 46, fill = P.sun, ink = P.ink) => { const hw = (tw(txt, size, 700) + size * 1.5) / 2 + 6; return chipA(t, t0, Math.max(40 + hw, Math.min(1880 - hw, x)), Math.max(40 + size, Math.min(1040 - size, y)), txt, size, fill, ink); };
function cuWith(t, who, ids, o) { const L = o.side !== "R", px = L ? 1440 : 500, py = L ? 770 : 480, r = o.r || (L ? 230 : 260);
  return softGround(o.g0, o.g1, o.seed || 7) + roundPanel(px, py, r, o.pic(t, px, py, r), o.pbg || "#FFF8EC", "cw" + (o.seed || 7))
    + (o.over ? o.over(t, px, py, r) : "")
    + stageCast(who, o.cx || (L ? 640 : 1300), 1430, 1170, t, { flip: !L, look: L ? 2 : -2, poses: act(ids, o.pre, o.post, o.mid), jump: o.jump || [] })
    + [].concat(ids).map((id) => say(id, L ? 1180 : 760, L ? 240 : 860, t, { maxW: 600 })).join(""); }
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const fullPic = (fn, cx = 960, cy = 540, z = 1) => (t, px, py, r) => { const k = z * 2.3 * r / 1080; return TF(px - cx * k, py - cy * k, k, fn(t)); };
const objPic = (fn, bgc, k = 1, dy = 0) => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + dy * r / 260, k * r / 260, fn(t));
const CU = (prev, id, who, sub, label, o) => ({ t0: o.t0 !== undefined ? o.t0 : gapCut(prev, id), kind: "CU", subj: [who, sub], scene: o.scene || "zoom",
  label: `CLOSE-UP: ${BNAME[who]} (${label}): ${[].concat(o.ids || id).map((i) => TL.lines[i].text).join(" ")}`, ...(o.away ? { away: 1 } : {}),
  render: (t) => cuWith(t, who, o.ids || id, o) + HUD(t) });
const chipOver = (mk, txt, size = 44, fill = P.sun, ink = P.ink) => (t, px, py, r) => chipS(t, (typeof mk === "number" ? mk : MK(mk)) - .1, px, py - (r + 50), txt, size, fill, ink);
const GREY = "#8E86A8";   // a buddy's guess that the test will prove wrong
const askChip = (t, t0, x, y, txt, size = 44) => chipS(t, t0, x, y, txt, size, "#fff", "#2F6FD6");
// P6 EP5's round pictures
const nightPic = (o = {}) => (t, px, py, r) => nightPanelArt(t, px, py, r, { blanket: o.blanket || 0, spark: typeof o.spark === "function" ? o.spark(t) : o.spark || 0 });
const leafPic = (o = {}, bgc = "#FFF4E0") => objPic((t) => starchLeaf605(t, { L: 440, ...(typeof o === "function" ? o(t) : o) }), bgc, 1);
// a leaf made pale and tested with iodine: k 0..1 the dark blue (much starch) spreading
const blueLeaf = (t, L, k) => starchLeaf605(t, { L, n: 0, pale: 1 }) + (k > .02 ? OP(k, `<ellipse cx="${n2(L * .04)}" cy="${n2(L * .02)}" rx="${n2(L * .3)}" ry="${n2(L * .14)}" fill="#1F2A80" opacity=".9"/><ellipse cx="${n2(L * .02)}" cy="0" rx="${n2(L * .18)}" ry="${n2(L * .08)}" fill="#141B5A" opacity=".7"/>`) : "");
const plantPic = (o = {}, bgc = "#CFEAFF") => objPic((t) => potPlant605(t, typeof o === "function" ? o(t) : o), bgc, .78, 215);
const catPic = (beat = 1) => objPic((t) => TF(0, 150, 1.05, catSit605(t)) + (beat ? heartBeat(t, 0, 20, 1) : ""), "#1A2350", 1);
// a red heart beating on the cat's chest (about one beat a second)
const heartBeat = (t, x, y, k = 1) => { const b = 1 + .18 * Math.max(0, Math.sin(t * 6.6)) ** 6; return TF(x, y, k * b, `<path d="M0 26 C-40 0 -44 -30 -22 -34 C-10 -36 -2 -28 0 -20 C2 -28 10 -36 22 -34 C44 -30 40 0 0 26Z" fill="#E1251B" stroke="#fff" stroke-width="5"/>`); };
// a small night sky in a round panel (the plant under the Moon and stars)
const nightPanelArt = (t, x, y, r, o = {}) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#1A2350"/>` + stars605(x - r, y - r, 2 * r, r, 12, t, 9) + moon605(x + r * .45, y - r * .5, r * .14)
  + `<path d="M${x - r} ${y + r * .62} Q${x} ${y + r * .5} ${x + r} ${y + r * .62} V${y + r} H${x - r}Z" fill="#1E3A2A"/>` + TF(x - (o.dx || 0), y + r * .66, o.k || r / 560, potPlant605(t, { dark: .5, blanket: o.blanket || 0 }))
  + (o.spark ? OP(o.spark, sparks605(x - (o.dx || 0), y - r * .05, r * .42, t, 5, r / 330, 2)) : "");

/* ---------------------------------------------------------------- THE LIVING ROOM (BG.room605) ---------------------------------------------------------------- */
// the room through a camera: world point c at screen sp, zoom z; window._K605.day 0 the evening, 1 the next morning (the BG is drawn live)
const room = (c, z, sp, day = 0, o = {}) => { window._K605 = { day }; return stageBG("room605", c, z, sp, o); };
const W2S = (c, z, sp, x, y) => { const C = stageCam(c, z, sp); return [C[0] * x - (C[0] - 1) * C[1], C[0] * y - (C[0] - 1) * C[2]]; };   // a world point -> the screen, through the same (clamped) camera as stageBG
// the props through a camera: the stool with the potted plant (o.plant: its options; o.sill: the plant on the sill instead) and the cupboard (o.cup)
const PLK = 1;   // the plant's size in the world (its top about the buddies' heads)
const rProps = (c, z, sp, t, o = {}) => { const at = o.sill ? SILL605 : [STOOL605[0], STOOL605[1] - STOOLH605];
  return stageFG(stageCam(c, z, sp), (o.cup ? TF(CUP605[0], CUP605[1], 1, cupboard605(t, o.cup)) : "") + (o.sill ? "" : TF(STOOL605[0], STOOL605[1], 1, stool605()))
    + (o.plant === false ? "" : TF(at[0], at[1], PLK, potPlant605(t, o.plant || {})))); };
const plantTop = (c, z, sp, o = {}) => { const at = o.sill ? SILL605 : [STOOL605[0], STOOL605[1] - STOOLH605]; return W2S(c, z, sp, at[0] + PLANTLEAF605[0] * PLK, at[1] + PLANTLEAF605[1] * PLK); };
const TUCK = heldBlanket605({ mode: "tuck" }), FOLDED = heldBlanket605({ mode: "folded" });
const nightPlant = (t) => ({ blanket: clamp(.55 + .45 * clamp((t - .3) / 2.2)), note: 1, dark: .35 });   // the cold open: the blanket tucked a little further
// where the buddies stand in the room (world): Momo at the left of the stool, Pip and Basil at the right of the window
const MOMW = [900, 1012], PIPW = [1470, 1016], BASW = [1700, 1018];

/* ---------------------------------------------------------------- THE COLD OPEN ---------------------------------------------------------------- */
// the first frame (shot 1, INS): close on Momo and the plant: Momo (sitting, a corner of the blanket in her paws) tucking it round the pot,
// the GOODNIGHT, PLANT note; the dark window behind; DO PLANTS / REST AT NIGHT? big at the top right; YAWN! (she yawns for the plant)
const OPC = [1080, 760], OPZ = 1.45, OPS = [800, 640];
function openFirst(t) { const [x, y] = W2S(OPC, OPZ, OPS, ...MOMW);
  return room(OPC, OPZ, OPS, 0) + rProps(OPC, OPZ, OPS, t, { plant: nightPlant(t) }) + stageCast("momo", x, y, 370 * OPZ, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: TUCK }); }
const hookBig = (t) => slamV2("DO PLANTS", 112, 80, "#fff", clamp((t + .25) / .3), 1460) + slamV2("REST AT NIGHT?", 216, 84, P.sun, clamp((t + .15) / .3), 1460);
/* fix pass (teacher: every word 40 px inside the frame): the top question, hook words, lock-in cards and LOCK IT IN! moved in from the edges */
const hookWords = () => T(960, 92, "DO PLANTS REST AT NIGHT?", 46, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
const YAWN = .15;   // YAWN! on the first frame (before Momo's line)
const yawnWord = (t, x, y) => sfxWord(t, YAWN, x, y, "YAWN!", { size: 60, d: 1.2, rot: -7 });
// the room wide: Momo at the plant (her blanket), Pip and Basil standing at the right
const WIDEC = [960, 640], WIDEZ = 1, WIDES = [960, 640];
function roomWide(t, o = {}) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w);
  let s = room(WIDEC, WIDEZ, WIDES, o.day || 0) + rProps(WIDEC, WIDEZ, WIDES, t, { plant: o.plant || nightPlant(t), sill: o.sill, cup: o.cup });
  s += stageCast("momo", ...P0(o.mom || MOMW), 370, t, { poses: o.mp || [[0, "sit"]], look: 3, noreact: true, held: o.held === undefined ? TUCK : o.held, ...(o.mo || {}) });
  s += stageCast("pip", ...P0(PIPW), 350, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3, ...(o.po || {}) });
  s += stageCast("basil", ...P0(BASW), 380, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3, ...(o.bo || {}) });
  return s; }
const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Momo big at the plant by the dark window, tucking the blanket round its pot; the big words */
  { t0: 0, kind: "INS", subj: ["momo", "plant"], scene: "hook", label: "INSERT (the first frame): evening at home: Momo tucks a little blanket round a potted plant by a dark window, a GOODNIGHT, PLANT note in the pot: Goodnight, plant! No sun, no work. You can rest till morning!; DO PLANTS REST AT NIGHT? (YAWN!)",
    render: (t) => openFirst(t) + hookBig(t) + yawnWord(t, 300, 330) + say("o001", 1450, 470, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: Pip and Basil have come in (a cut: no walk or run poses); Momo busy with her blanket */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["momo", "pip", "basil", "plant"], scene: "hook", label: "WIDE: the living room in the evening: Pip and Basil have come in; Momo tucking the blanket round the plant on its stool by the dark window; Pip: Momo, what are you doing?",
    render: (t) => roomWide(t, { pp: [[0, "surprised"], [LA("o002") - .15, "sit"], [LB("o002") + .1, "thinking"]], bp: [[0, "arms_crossed"]] }) + hookWords() + say("o002", 1440, 400, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil (sure: plants save up energy at night), the plant under the Moon in a round panel beside him (a deep navy ground) */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["basil", "night-plant"], scene: "hook", label: "CLOSE-UP: Basil: At night, plants save up energy. Obviously. (arms crossed; a plant under the Moon and stars in a round panel; a deep navy ground)",
    render: (t) => softGround("#1A2350", "#2A3570", 31) + roundPanel(1400, 650, 280, nightPanelArt(t, 1400, 650, 280, { blanket: 1 }), "#1A2350", "bc605")
      + stageCast("basil", 620, 1430, 1170, t, { look: 2, poses: [[0, "arms_crossed"], [LA("o003") - .15, "sit"], [LB("o003") + .1, "arms_crossed"]] }) + say("o003", 1080, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Pip (thinking: do plants ever really stop?), the room soft behind him, the blanketed plant at the right */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["pip", "plant"], scene: "hook", label: "CLOSE-UP: Pip: Um... do plants ever really stop? (thinking; the room soft behind; the blanketed plant on its stool at the right)",
    render: (t) => room([1300, 700], 1.6, [1100, 600], 0, { blur: 6 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".12"/>` + TF(1540, 1060, 1.05, potPlant605(t, { blanket: 1, note: 1, dark: .35 }))
      + stageCast("pip", 580, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("o004") - .15, "sit"], [LB("o004") + .1, "thinking"]] }) + say("o004", 1060, 170, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio round the plant (another angle: lower, the plant bigger); Heart arrives (Pip and Basil wave) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "plant"], scene: "welcome", label: "WIDE: Heart arrives: the trio round the blanketed plant by the dark window (Pip and Basil wave; Momo with her blanket)",
    render: (t) => { const w0 = LA("h005") + .05, c = [1260, 820], z = 1.2, sp = [1000, 760], P0 = (w) => W2S(c, z, sp, ...w);
      return room(c, z, sp, 0) + rProps(c, z, sp, t, { plant: { blanket: 1, note: 1, dark: .35 } }) + stageCast("momo", ...P0(MOMW), 370 * z, t, { poses: [[0, "sit"]], look: 3, noreact: true, held: TUCK, jump: [[MK("hinv"), 10]] })
        + stageCast("pip", ...P0([PIPW[0] - 40, PIPW[1]]), 350 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .4)], look: -3 })
        + stageCast("basil", ...P0([BASW[0] - 60, BASW[1]]), 380 * z, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .8)], look: -3, jump: [[w0 + .2, 10]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
const FIXLAB3 = [["STAYS", "THE SAME"], ["DECREASES"], ["INCREASES"]];
const CARDC = ["#2F6FD6", "#D9622B", "#2E8A3A"];
function x2fixCard(t, n, o = {}) { const col = CARDC[n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><g transform="translate(0 -80) scale(.74)">${cardPic605(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1, 50), "#fff") + T(0, 212, l2, fit(l2, 50), "#fff") : T(0, 190, l1, fit(l1, 64), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
// fix pass 12 Dec (audit: still answer cards): o.bob(n) a small up-and-down per card, o.shine(n) 0..1 a light sweeping across a card
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => TF(xs[n - 1], y + (o.bob ? o.bob(n) : 0), k, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })
  + (o.shine && o.shine(n) > 0 && o.shine(n) < 1 ? `<clipPath id="shn${n}"><rect x="-230" y="-250" width="460" height="500" rx="34"/></clipPath><g clip-path="url(#shn${n})"><path d="M${n2(-420 + 840 * o.shine(n))} -260 l120 0 l-200 520 l-120 0Z" fill="#fff" opacity=".45"/></g>` : ""))).join("");
const stageQ = (t, txt) => { const z = Math.min(50, 50 * 800 / tw(txt, 50, 700)); return DHUD(T(tw(txt, 50, 700) > 800 ? 870 : 960, 97, txt, z, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` })); };   /* the long question shrinks to 800 px, centred between the logo and the score bar */
const QTXT = "What happens to the starch in its leaves?";
// 7 INSERT: a pale blue ground: the potted plant goes into the cupboard and the doors shut (IN THE DARK); the 2 DAYS clock goes round twice
function shotCupboard(t) { const sh = clamp((t - MK("ldark") + .2) / .7), u = clamp((t - MK("ltwo") + .1) / (LB("l102") - MK("ltwo") + 1.2));
  return softGround("#E6F0FA", "#FFFFFF", 71) + TF(620, 1000, 1.25, cupboard605(t, { open: 1 - sh, plant: 1 })) + TF(1420, 430, 1.05, dayClock605(t, { u }))
    + chipA(t, MK("lplant") - .1, 620, 150, "A POTTED PLANT", 46, "#fff", "#2E6A1C") + chipA(t, MK("ldark") - .1, 1420, 820, "IN THE DARK", 48, "#1A2350", "#fff"); }
// 8 INSERT: a warm cream ground: one leaf of the plant, full of starch grains (STARCH pops); the question
function shotStarch(t) { const r = clamp((t - MK("kwstarch") - .2) / .7);
  return softGround("#FFF4E0", "#FFFFFF", 81) + TF(900, 600, 1, starchLeaf605(t, { L: 1100, n: 1, glow: .3 }))
    + LAB(redTrace(ringTrace(1060, 560, 150), r, 8)) + leadA(t, MK("kwstarch") + 2.4, 1560, 860, 1160, 650) + chipA(t, MK("kwstarch") + 2.4, 1560, 880, "STORED IN THE LEAF", 44, P.sun); }
// v2: a leaf in the sunshine making food (its grains glowing), and the pale sunny-day leaf under the iodine dropper (nothing dropped yet)
function shotSunLeaf(t) { return `<rect width="1920" height="1080" fill="#CFEAFF"/>` + sunTex605(250, 240, 120, t, { halo: .7 }) + TF(980, 560, 1, starchLeaf605(t, { L: 1000, n: 1, glow: .45 + .15 * Math.sin(t * 2) })) + sparks605(980, 560, 380, t, 5, 1, 3)
    + chipA(t, LA("l102b") - .1, 1500, 160, "A SUNNY DAY", 46, P.sun); }
function shotSunTest(t) { return iodine605(t, { drop: 0, pale: 1 }) + chipA(t, LA("l102d") + .2, 470, 170, "A LEAF FROM A SUNNY DAY", 40, P.sun) + chipA(t, LA("l102d") + 1.2, 1480, 170, "IODINE SOLUTION", 44, "#fff", "#8A5A00"); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["pip", "momo", "basil"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the plant in the cupboard, the doors shut; 2 DAYS */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cupboard", "clock"], scene: "pick", label: "INSERT: a potted plant inside a cupboard, the doors shutting: A POTTED PLANT, IN THE DARK; the 2 DAYS clock going round twice (the Moon and the Sun taking turns)", render: (t) => shotCupboard(t) + HUD(t) },
  /* v2: Heart asks (a sunny leaf making food); Momo guesses (grey); Heart asks about iodine; Pip answers (dark blue: food is stored) */
  { t0: gapCut("l102", "l102b"), kind: "INS", subj: ["sunny-leaf"], scene: "pick", label: "INSERT: a leaf in the sunshine making food, its grains glowing: ALL USED STRAIGHT AWAY?", render: (t) => shotSunLeaf(t) + askChip(t, LA("l102b") + 1.0, 960, 1000, "ALL USED STRAIGHT AWAY?") + HUD(t) },
  CU("l102b", "l102c", "momo", "all-gone-guess", "a leaf full of starch grains", { scene: "pick", g0: "#5A1E36", g1: "#7A2E4E", seed: 601, pic: leafPic({ n: 1, glow: .3 }, "#CFEAFF"), pre: "thinking", post: "cheer", over: chipOver(LA("l102c") + 1.4, "ALL GONE BY BEDTIME?", 42, "#fff", GREY) }),
  { t0: gapCut("l102c", "l102d"), kind: "INS", subj: ["iodine-sunny"], scene: "pick", label: "INSERT: a leaf from a sunny day made pale, the iodine dropper above it: WHAT WOULD IODINE SHOW?", render: (t) => shotSunTest(t) + askChip(t, LA("l102d") + 1.6, 1500, 1000, "WHAT WOULD IODINE SHOW?") + HUD(t) },
  CU("l102d", "l102e", "pip", "dark-blue", "the pale leaf turning dark blue", { scene: "pick", side: "R", g0: "#14304A", g1: "#22486A", seed: 603, pic: objPic((t) => blueLeaf(t, 440, clamp((t - LA("l102e") - .6) / .8)), "#EAF2F6", 1), pre: "thinking", post: "surprised", over: chipOver(LA("l102e") + 2.4, "SOME FOOD IS STORED!", 42, P.sun) }),
  /* 8 INSERT: one leaf full of starch grains; the question on screen */
  { t0: gapCut("l102e", "l103"), kind: "INS", subj: ["starch-leaf"], scene: "pick", label: "INSERT: one leaf of the plant, full of starch grains, a few ringed in red (STARCH pops): STORED IN THE LEAF; WHAT HAPPENS TO THE STARCH IN ITS LEAVES?", render: (t) => shotStarch(t) + stageQ(t, QTXT) + HUD(t) },
  /* 9 INSERT: the three cards, each lighting as it is read */
  { t0: kwCut("l103", "l104", "kwstarch"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 STAYS THE SAME: a full leaf, =; 2 DECREASES: a few grains, a down arrow; 3 INCREASES: more grains, an up arrow), each lighting as it is read",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + [1, 2, 3].map((n) => { const ti = [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1][n - 1], x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 560, .86, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 560 - 18 * pulse(t, ti, .02, .25), .86, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("")
      + stageQ(t, QTXT) + HUD(t) },
  /* 10 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three (a deep blue ground) */
  { t0: gapCut("l104", "l105"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => plainBackdrop({ c0: "#3E6ABA", c1: "#12285F" }) + stageQ(t, QTXT) + stageCast("pip", 430, 1330, 720, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 930, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 740, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 11 CARD: THE LOCK-IN (6 s ring) */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 12 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Pip 2, Basil 3 (Momo says hers first: the script's order) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "picks", label: "WIDE: the picks (Momo 1, Pip 2, Basil 3); Momo says hers (it stays the same: the plant is resting)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"], [LA("p101") - .15, "sit"], [LB("p101") + .2, "cheer"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 390, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 760, 560, t, { maxW: 560 }) + HUD(t) },
  /* 13 CLOSE-UP: Basil (sure) with card 3 */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (it increases: plants save up in the dark)",
    render: (t) => softGround("#2E5A2A", "#3E7A3A", 131) + TF(1560, 700, .55, x2fixCard(t, 3)) + stageCast("basil", 640, 1430, 1180, t, { look: 2, poses: [[0, "pointing"], [LA("p102") - .15, "sit"], [LB("p102") + .2, "arms_crossed"]] }) + say("p102", 1140, 300, t, { maxW: 620 }) + HUD(t) },
  /* 14 CLOSE-UP: Pip (unsure, then sure) with card 2 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (it decreases: plants still need energy)",
    render: (t) => softGround("#8A3A1A", "#B8582A", 141) + TF(360, 720, .55, x2fixCard(t, 2)) + stageCast("pip", 1290, 1430, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("p103") - .15, "sit"], [LB("p103") + .2, "pointing"]] }) + say("p103", 780, 300, t, { maxW: 600 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: the shut cupboard and a "?"
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV5"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><g clip-path="url(#lkV5)"><g transform="translate(${RC[0]} ${RC[1]}) scale(.62)">${cardPic605(t, 0)}</g></g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(905, 93, QTXT, Math.min(46, 46 * 1000 / tw(QTXT, 46, 600)), "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 838, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1700, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 250, 1076, 400, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (shown only from the pick to the answer). The score: YOU +1 for the crossed arms (the spot the
// mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 2). SCORE4 rows: [t, YOU, Pip, Momo, Basil]
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
