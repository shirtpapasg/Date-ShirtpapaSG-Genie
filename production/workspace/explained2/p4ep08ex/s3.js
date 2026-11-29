// s3.js: P4 EP8 Explained: SIDE BY SIDE (does air have mass? a two-pan balance, a FLAT BALL and the same kind of ball PUMPED full of air:
// the pumped ball's side goes down (CLUNK!, a red trace on the tilted beam): the air inside has mass, air is matter; then a torch, a book
// and its shadow: the book has mass and occupies space, the shadow and the light do not (NOT MATTER; a shadow on a balance pan leaves the
// beam level)), THE ANSWER (card 3, it stays dry; the cup again, the air red-traced; the score: YOU +1, Momo +1), THE WORDS THAT EARN
// MARKS (Momo reads), THE CLOSE (tell someone at home, the key-word read-along, "Now you know!", the end-screen time). Then the shot list
// is assembled (stageShots) and window.THUMB (the thumbnail).
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// the balance on the game stage (screen units): origin at its base; pans: L, R (svg on the pan); tilt (deg)
const balAt = (t, x, y, k, tilt, L, R, o = {}) => TF(x, y, k, balanceE8(t, tilt, L, R, { ...o, k }));
const TIP = (t) => 9 * eo(clamp((t - LA("s103") + .6) / .7)) + (t > LA("s103") + .1 ? 1.2 * wob(t, LA("s103") + .1, .5) : 0);
// 35: the trio at a two-pan balance (empty pans), two balls on a little table beside it
function shotBalWide(t) { return bg("stage") + balAt(t, 640, 980, .8, 0, "", "") + `<rect x="1020" y="900" width="300" height="24" rx="8" fill="#C9A36B" stroke="${P.ink}" stroke-width="6"/><path d="M1050 924 V1060 M1290 924 V1060" stroke="${P.ink}" stroke-width="10"/>`
  + TF(1100, 900, .7, ballE8(t, true)) + TF(1240, 900, .7, ballE8(t, false))
  + stageCast("momo", 170, 1060, 380, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("pip", 1470, 1070, 350, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1740, 1080, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + chip(t, MK("balance") - .1, 640, 130, "a balance", 48, "#fff"); }
// 36: side by side: a FLAT BALL and the same kind of ball PUMPED full of air (labels)
function shotBalls(t) { const f = MK("flat") - .2, p = MK("pumped") - .2, pu = eo(clamp((t - p) / .8));
  return plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + divider + TF(480, 760, 2.2, ballE8(t, true)) + TF(1440, 760, 1.6 + .6 * pu, ballE8(t, false))
    + (pu > 0 && pu < 1 ? TF(1660, 760, 1, `<path d="M0 0 V-120 M-30 -120 H30" stroke="${P.ink}" stroke-width="10"/>`) : "")
    + chip(t, f, 480, 900, "FLAT BALL", 58, "#fff") + chip(t, p, 1440, 940, "PUMPED BALL", 58, "#fff") + chip(t, p + .6, 1440, 160, "pumped full of air", 46); }
// 37: the balance tips to the pumped ball (a red trace on the tilted beam) (CLUNK!); Momo at the side
function shotTip(t) { const a = LA("s103") - .6, tl = TIP(t);
  return plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + balAt(t, 1020, 1040, 1.3, tl, TF(0, 0, .75, ballE8(t, true)), TF(0, 0, .75, ballE8(t, false)), { trace: clamp((t - a - .9) / .5) })
    + sfxWord(t, a + .7, 1380, 330, "CLUNK!", { size: 92, d: .9, rot: 6, col: "#FFB347" })
    + LAB(TF(560, 210, spring(t, a + .3, .45), tpill(0, 0, "FLAT", 46, "#fff", P.ink, { w: 700 }))) + LAB(TF(1480, 210, spring(t, a + .3, .45), tpill(0, 0, "PUMPED", 46, "#fff", P.ink, { w: 700 })))
    + stageCast("momo", 200, 1110, 400, t, { look: 3, achieved: true, poses: [[0, "pointing"], [LB("s103") + .1, "cheer"], [LB("s103") + 1.1, "sit"]] }); }
// 38: AIR HAS MASS (the pumped ball big, the air inside shown as a soft glow; chips)
function shotAirMass(t) { const m = MK("hasmass") - .2, mt = MK("ismatter") - .2;
  return plainBackdrop({ c0: "#FFFBEA", c1: "#F2E4B8" }) + TF(620, 900, 3.2, ballE8(t, false)) + `<circle cx="620" cy="644" r="${n2(190 + 6 * Math.sin(t * 3))}" fill="#FFF3A0" opacity="${n2(.35 * clamp((t - m + .4) / .4))}"/>`
    + LAB(TF(620, 644, spring(t, m - .3, .45), tpill(0, 0, "air inside", 44, "#fff", P.ink, { w: 700 })))
    + chip(t, m, 1380, 420, "AIR HAS MASS", 66) + chip(t, mt, 1380, 600, "AIR IS MATTER", 66) + kwChip(t, mt + .3, 1380, 760); }
// the torch, the book on a little table and its shadow on the wall (screen units); o.book, o.shadow, o.light: red traces 0..1
const TOR = [330, 630], BOOKP = [1080, 740], SHK = 1.67, SHX = 1580;   // the torch's bulb, the book's base (on a little box), the shadow's scale, the wall x
const shY = (y) => TOR[1] + (y - TOR[1]) * SHK, BOOKW = 150, BOOKH = 210;
function torchScene(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#5B5F86"/><rect x="0" y="0" width="1920" height="840" fill="#E9E2D0"/><rect x="0" y="830" width="1920" height="250" fill="#8A6A4A"/>`;
  s += `<rect x="1300" y="60" width="580" height="780" fill="#F4EEDD" stroke="${P.ink}" stroke-width="6" opacity=".7"/>`;   // the wall the shadow falls on
  s += TF(TOR[0] - 180, TOR[1], 1.2, torchE8(t, { on: true, L: 1050, sp: 430 }));
  // the shadow on the wall: the book's shape, larger (it is further from the torch); and the little box's shadow under it
  const sy0 = shY(BOOKP[1] - BOOKH), sy1 = shY(BOOKP[1]), sw = BOOKW * SHK;
  s += `<rect x="${n2(SHX - sw / 2)}" y="${n2(sy0)}" width="${n2(sw)}" height="${n2(sy1 - sy0)}" rx="10" fill="#2B2147" opacity=".6"/><rect x="${n2(SHX - 200 * SHK / 2)}" y="${n2(sy1)}" width="${n2(200 * SHK)}" height="${n2(840 - sy1)}" fill="#2B2147" opacity=".6"/>`;
  s += `<rect x="${BOOKP[0] - 100}" y="${BOOKP[1]}" width="200" height="${830 - BOOKP[1]}" fill="#B8906A" stroke="${P.ink}" stroke-width="6"/>` + TF(BOOKP[0], BOOKP[1], 1, bookE8(BOOKW, BOOKH));
  if (o.book) s += redTrace(`M${BOOKP[0] - BOOKW / 2 - 8} ${BOOKP[1]} V${BOOKP[1] - BOOKH - 8} H${BOOKP[0] + BOOKW / 2 + 8} V${BOOKP[1]}Z`, o.book, 10);
  if (o.shadow) s += redTrace(`M${n2(SHX - sw / 2 - 8)} ${n2(sy1)} V${n2(sy0 - 8)} H${n2(SHX + sw / 2 + 8)} V${n2(sy1)}Z`, o.shadow, 10);
  if (o.light) s += redTrace(`M${TOR[0]} ${TOR[1] - 30} L${TOR[0] + 870} ${TOR[1] - 420} M${TOR[0]} ${TOR[1] + 30} L${TOR[0] + 870} ${TOR[1] + 420}`, o.light, 10);
  return s; }
// 39: a torch shines on a book; its shadow on the wall
function shotTorch(t) { const b = MK("book") - .2, sh = MK("shadow") - .2;
  return torchScene(t) + chip(t, b, BOOKP[0], 960, "a book", 50, "#fff") + chip(t, sh, SHX, 160, "its shadow", 50, "#fff") + chip(t, b - .2, 300, 470, "a torch", 44, "#fff"); }
// 40: side by side: BOOK: MATTER (red trace) vs SHADOW and LIGHT: NOT MATTER (red traces)
function shotNotMatter(t) { const m = MK("bmass") - .3, sh = MK("sshadow") - .2, li = MK("light") - .2;
  // closer on the book and its shadow than the shot before (the same set): the picture scaled 1.3 about (1150, 560), a cooler light
  return `<g transform="translate(960 540) scale(1.3) translate(-1150 -560)">${torchScene(t, { book: clamp((t - m) / .8), shadow: clamp((t - sh) / .8), light: clamp((t - li) / .6) })}</g><rect width="1920" height="1080" fill="#5B6FB0" opacity=".16"/>`
    + chip(t, m, 960 + 1.3 * (BOOKP[0] - 1150), 1000, "BOOK: MATTER", 52) + chip(t, sh, 1340, 150, "SHADOW: NOT MATTER", 48, "#fff", "#9E1328") + chip(t, li, 420, 300, "LIGHT: NOT MATTER", 48, "#fff", "#9E1328"); }
// 41: Basil and his shadow on the wall behind him (a dark, faint copy of his own painting, under .3 opacity: not a second Basil)
const shadowOf = (t, who, x, y, h, o) => `<g opacity=".26" filter="url(#e8Shadow)">${stageCast(who, x, y, h, t, o)}</g>`;
window.XDEFSE4C = ((prev) => () => (prev ? prev() : "") + `<filter id="e8Shadow" x="-10%" y="-10%" width="120%" height="120%"><feColorMatrix type="matrix" values="0 0 0 0 .1 0 0 0 0 .08 0 0 0 0 .2 0 0 0 1 0"/><feGaussianBlur stdDeviation="6"/></filter>`)(window.XDEFSE4C);
// 42: light and shadows have no mass: a torch's light on one pan, a book's shadow on the other: the beam stays level
function shotNoMass(t) { const nm = MK("nomass") - .2, ns = MK("nospace") - .2, X = 1060, Y = 1040, K = 1.25, Lp = [X - BAL.arm * K, Y - (BAL.post - BAL.hang) * K], Rp = [X + BAL.arm * K, Y - (BAL.post - BAL.hang) * K], Tc = [300, 190];
  // the torch high on the left shines down on both pans; a book on a clamp stand (between the torch and the LEFT pan) blocks part of the beam
  const bk = [Tc[0] + .6 * (Lp[0] - Tc[0]), Tc[1] + .6 * (Lp[1] - Tc[1])];
  let s = plainBackdrop({ c0: "#F4F2FF", c1: "#D8D2F0" });
  const ang = Math.atan2(((Lp[1] + Rp[1]) / 2) - Tc[1], ((Lp[0] + Rp[0]) / 2) - Tc[0]) * 180 / Math.PI;
  s += TF(Tc[0], Tc[1], 1, torchE8(t, { on: true, L: 1100, sp: 420 }), ang);
  // the shadow wedge behind the book (no light there): a backdrop-coloured wedge from the book down to the left pan
  s += `<path d="M${n2(bk[0] - 40)} ${n2(bk[1] - 20)} L${n2(Lp[0] - 140)} ${n2(Lp[1] + 10)} L${n2(Lp[0] + 140)} ${n2(Lp[1] + 10)} L${n2(bk[0] + 40)} ${n2(bk[1] + 30)}Z" fill="#E4E0F4" opacity=".85"/>`;
  s += `<path d="M${n2(bk[0])} ${n2(bk[1])} H200 V1060" stroke="#7E8B96" stroke-width="12" fill="none"/><rect x="150" y="1040" width="110" height="30" rx="8" fill="#7E8B96"/>` + TF(bk[0], bk[1] + 70, .62, bookE8(BOOKW, BOOKH), 0);
  s += balAt(t, X, Y, K, 0, `<ellipse cx="0" cy="8" rx="120" ry="22" fill="#2B2147" opacity=".55"/>`, `<ellipse cx="0" cy="8" rx="120" ry="22" fill="#FFF3A0" opacity=".95"/>`, { trace: clamp((t - nm) / .6) });
  return s + chip(t, LA("s108"), Lp[0], 930, "shadow", 44, "#fff") + chip(t, LA("s108") + .3, Rp[0], 930, "light", 44, "#fff") + chip(t, nm, 1180, 140, "NO MASS: the beam stays level", 50) + chip(t, ns, 1180, 260, "they take up no space", 44, "#fff"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "side", label: "WIDE: the trio at a two-pan balance, two balls", render: (t) => shotBalWide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["balls"], scene: "side", label: "INSERT: side by side: FLAT BALL vs PUMPED BALL (labels)", render: (t) => shotBalls(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["tip", "momo"], scene: "side", label: "INSERT: the balance tips to the pumped ball (red trace on the tilted beam) (CLUNK!), Momo at the side", render: (t) => shotTip(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["air-mass"], scene: "side", label: "INSERT: AIR HAS MASS (chip)", render: (t) => shotAirMass(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["torch"], scene: "side", label: "INSERT: a torch shines on a book; its shadow on the wall", render: (t) => shotTorch(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["not-matter"], scene: "side", label: "INSERT: side by side: BOOK: MATTER vs SHADOW and LIGHT: NOT MATTER (red traces)", render: (t) => shotNotMatter(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil and his shadow (surprised)",
    render: (t) => { const po = { flip: true, look: -2, poses: [[0, "surprised"], [W1("s107")[4].a, "pointing"], [LB("s107") + .1, "surprised"]] };
      return `<rect width="1920" height="1080" fill="#E9E2D0"/><rect x="0" y="0" width="1920" height="1080" fill="url(#e8Beam)" opacity=".5"/>` + shadowOf(t, "basil", 1420, 1250, 1100, po) + stageCast("basil", 1050, 1310, 1150, t, po) + say("s107", 560, 240, t, { maxW: 700 }) + HUD(t); } },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["no-mass"], scene: "side", label: "INSERT: light and a shadow on the balance pans: the beam stays level", render: (t) => shotNoMass(t) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (stays dry) lights up",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("adry")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["cup-again"], scene: "answer", label: "INSERT: the cup again, the air pocket red-traced",
    render: (t) => { const a = MK("aocc") - .3, s = TF(ZR.X, ZR.Y, ZR.K, tankE8(t, { cup: true, stand: false, airLit: .5 + .3 * Math.sin(t * 4), airTrace: clamp((t - a) / 1.0), k: ZR.K }));
      return plainBackdrop({ c0: "#F2FAFF", c1: "#CFE6F5" }) + s + chip(t, a, 1560, 300, "the air occupies space", 46) + chip(t, MK("cannot") - .2, 1560, 990, "the water cannot fill the cup", 42, "#fff", "#1D5E93") + chip(t, gapCut("a101", "a102"), 380, 300, "the tissue stays dry", 44, "#fff") + HUD(t); } },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 560, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 960, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: so air isn't nothing. It's matter!",
    render: (t) => sunburst(t) + stageCast("pip", 700, 1400, 1200, t, { look: 3, achieved: true, poses: [[0, "thinking"], [W1("a104")[4].a - .05, "pointing"], [LB("a104") + .1, "cheer"], [LB("a104") + 1.1, "sit"]] }) + say("a104", 1360, 240, t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: I knew something was in there (oops)",
    render: (t) => bg("daystage") + stageCast("basil", 1150, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [W1("a105")[1].a - .1, "oops"], [LB("a105") + .5, "arms_crossed"]], look: -2 }) + say("a105", 640, 260, t) + HUD(t) },
];
/* ---------------------------------------------------------------- the words that earn marks ---------------------------------------------------------------- */
const WSENT = ["m103", "m104", "m105", "m106"];
function wordsCard(t, x, y, k) { const w = 1240, fs = 39, lh = 50, lines = WSENT.map((id) => wrap(TL.lines[id].text, fs, w - 110, 700, "Atkinson Hyperlegible"));
  const hgt = 120 + lines.reduce((a, l) => a + l.length * lh + 20, 0) + 46, top = -hgt / 2;
  let s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="${top}" width="${w}" height="${hgt}" rx="34" fill="#FFF8EA" stroke="${P.ink}" stroke-width="7"/></g>` + T(0, top + 70, "THE WORDS THAT EARN MARKS", 48, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  let yy = top + 146; lines.forEach((ls, i) => { const id = WSENT[i], L = TL.lines[id], on = t >= L.t - .1, cur = t >= L.t - .1 && t <= L.end + .4;
    if (cur) s += `<rect x="${-w / 2 + 24}" y="${yy - 40}" width="${w - 48}" height="${ls.length * lh + 14}" rx="16" fill="${P.sun}" opacity=".35"/>`;
    ls.forEach((l, j) => { s += T(-w / 2 + 50, yy + j * lh, l, fs, on ? P.ink : "#8A84A6", { a: "start", w: 700, read: true }); }); yy += ls.length * lh + 20; });
  s += T(0, top + hgt - 20, "Primary 4 Science · Matter: matter has mass and occupies space", 24, "#6E6890", { w: 600 });
  return TF(x, y, k, s); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Matter", "Mass", "Occupies space", "Air"];   /* script.py KEYWORDS */
const kslug = (w) => w.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
function kwBoard(t, y0, idx, gap = 112, size = 54) { let s = ""; idx.forEach((i, j) => { const w = KWS[i], L = TL.lines["hk_" + kslug(w)], lit = L && t >= L.t - .05, cur = L && t >= L.t - .05 && t < L.t + 2.2;
  s += TF(960, y0 + j * gap, cur ? 1.12 : 1, tpill(0, 0, w.toUpperCase(), size, lit ? P.sun : "#4A4380", lit ? P.ink : "#CFC8F0", { w: 700 })); }); return LAB(s); }
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 48 CARD (the words open on the card): Momo big at the left, the card at the right */
  { t0: SCN.words.t0, kind: "CARD", subj: ["words", "momo"], scene: "words", label: "CARD: the words that earn marks, Momo at the left",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1230, 540, .9)) + stageCast("momo", 400, 1260, 700, t, { poses: [[0, "sit"], ...waveOnce(LB("m102") + .05)] }) + say("m102", 380, 300, t) + logo(t) },
  { t0: gapCut("m102", "m103"), kind: "INS", subj: ["words-1", "momo"], scene: "words", label: "INSERT: sentence 1, close (Momo reading, lower left)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/><g opacity=".25">${[...Array(6)].map((_, i) => `<circle cx="${200 + i * 320}" cy="${n2(540 + 300 * Math.sin(i * 1.7))}" r="${120 + 40 * (i % 3)}" fill="#8B5CF6"/>`).join("")}</g>` + LAB(wordsCard(t, 1180, 520, 1.12)) + stageCast("momo", 300, 1270, 540, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m103", "m104"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "words", label: "MEDIUM: the trio say it along; sentence 2",
    render: (t) => bg("daystage") + LAB(wordsCard(t, 960, 380, .8)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m104", "m105"), kind: "INS", subj: ["words-3", "momo"], scene: "words", label: "INSERT: sentence 3, close (Momo at the right)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 740, 520, 1.12)) + stageCast("momo", 1620, 1270, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m105", "m106"), kind: "MED", subj: ["basil", "momo", "pip", "w4"], scene: "words", label: "MEDIUM: the trio say it along; sentence 4",
    render: (t) => sunburst(t) + LAB(wordsCard(t, 960, 380, .8)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"], [LB("m106") + .1, "cheer"], [LB("m106") + 1.1, "sit"]], achieved: true }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  /* 57 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: two shots (1-2 on the board, the trio closer for 3-4 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + kwBoard(t, 330, [0, 1, 2, 3], 130, 60) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_mass", "hk_occupies_space"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + kwBoard(t, 150, [2, 3], 130, 66) + stageCast("momo", 380, 1330, 700, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1330, 680, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1490, 1330, 700, t, { flip: true, poses: [[0, "sit"]] })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 420, 110, P.sun, clamp((t - LA("h864") + .1) / .18)) : "") + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
];
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail (P3 style: one big picture, 2-3 words, the P4 Science chip): window.THUMB() draws it into the page (1920x1080; saved at 1280x720) */
window.THUMB = () => {
  const s = `<defs><radialGradient id="thG" cx=".66" cy=".5" r=".75"><stop offset="0" stop-color="#F2FBFF"/><stop offset=".55" stop-color="#8FCDF0"/><stop offset="1" stop-color="#1F5FA0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#thG)"/>`
  + `<ellipse cx="1330" cy="560" rx="560" ry="500" fill="#FFFFFF" opacity=".45" filter="url(#b60)"/>` + TF(1330, 1120, 1.3, tankE8(1.3, { cup: true, airLit: .55, stand: false }))
  + TF(540, 380, 1, `<g transform="rotate(-6)">${T(0, 0, "IS AIR", 170, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="40" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "IS AIR", 170, "#fff", { ls: 6 })}</g>`)
  + TF(560, 610, 1, `<g transform="rotate(-6)">${T(0, 0, "MATTER?", 150, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="36" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "MATTER?", 150, P.sun, { ls: 4 })}</g>`)
  + TF(330, 840, 1, tpill(0, 0, "P4 Science", 56, "#fff", P.ink, { w: 700 })) + TF(60, 60, 1.6, logo(0, 0, 0, 1));
  document.getElementById("dyn").innerHTML = s; };
