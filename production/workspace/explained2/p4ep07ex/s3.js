// s3.js: P4 EP7 Explained: SIDE BY SIDE (SMALL INTESTINE vs LARGE INTESTINE: narrow and long vs wide and shorter, red traces across each
// width; DIGESTED FOOD (absorbed into the blood in the small intestine) vs UNDIGESTED FOOD (moves on; the large intestine absorbs its
// water); the whole digestive system as one tube, lit part by part, then red-traced in order with a label each), THE ANSWER (card 2, the
// small intestine; card 1 breaks food down, card 3 absorbs water; the score: YOU +1, Pip +1), THE WORDS THAT EARN MARKS (Basil reads),
// THE CLOSE (tell someone at home, the key-word read-along, "Now you know!", the end-screen time). Then the shot list is assembled
// (stageShots) and window.THUMB (the thumbnail).

/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// a big board on the game stage with the belly of the front view (the two intestines lit)
function boardE7(t, x, y, k) { const z = { X: 0, Y: 2.1 * 490, K: 2.1 }, g = .6 + .4 * Math.sin(t * 3);
  return TF(x, y, k, `<g filter="url(#drop)"><rect x="-420" y="-330" width="840" height="660" rx="34" fill="#FFFDF6" stroke="${P.ink}" stroke-width="10"/></g><clipPath id="bdE7"><rect x="-404" y="-314" width="808" height="628" rx="26"/></clipPath>`
    + `<g clip-path="url(#bdE7)"><rect x="-404" y="-314" width="808" height="628" fill="#EAF4FB"/>${TF(z.X, z.Y, z.K, frontE7(t, { lit: { small: g, large: 1 - g * .6 }, base: .8, blink: blinkE7(t) }))}</g>`
    + `<rect x="-30" y="330" width="60" height="140" fill="#7E8B96"/>`); }
// 37: SMALL INTESTINE vs LARGE INTESTINE: a narrow, long tube and a wide, shorter tube; a red line across each width
function shotWidths(t) { const sn = MK("snarrow") - .2, sw = MK("swide") - .2;
  let narrow = []; for (let i = 0; i <= 160; i++) { const f = i / 160; narrow.push([90 + 800 * f, 600 + 120 * Math.sin(f * Math.PI * 2 * 3.5) + 6 * Math.sin(t * 2 + f * 8)]); }
  const [mx, my] = [90 + 800 * (1.25 / 3.5), 600 + 120], wide = `M1130 600 H1690`;
  return plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + divider + tubeD(plD(narrow), 34, SI_COL, { edge: 7 }) + tubeD(wide, 170, LI_COL, { edge: 12 })
    + [1230, 1330, 1430, 1530, 1630].map((x) => `<path d="M${x} 530 V670" stroke="${LI_COL.o}" stroke-width="5" opacity=".5"/>`).join("")
    + redTrace(`M${mx} ${my - 34} V${my + 34}`, clamp((t - sn) / .6), 10) + redTrace(`M1410 485 V715`, clamp((t - sw) / .6), 12)
    + LAB(partTag(t, sn, 480, 200, "SMALL INTESTINE", "narrow and long", "#C4170F", mx, my - 40, { size: 50, lsize: 36 }))
    + LAB(partTag(t, sw, 1410, 200, "LARGE INTESTINE", "wide and shorter", "#C4170F", 1410, 480, { size: 50, lsize: 36 })); }
// 40: side by side: DIGESTED FOOD (into the blood, in the small intestine) vs UNDIGESTED FOOD (moves on; the large intestine absorbs its water)
function shotDigUndig(t) { const ud = MK("sundig") - .2, wa = MK("swater") - .2;
  const L = `<clipPath id="duL"><rect x="40" y="300" width="860" height="484" rx="28"/></clipPath><g clip-path="url(#duL)">${TF(40, 300, .4479, shotAbsorb(t, { ab: SCN.side.t0, bl: SCN.side.t0, wl: SCN.side.t0 - 2, nochip: true, loop: 4.4 }))}</g>`;
  const R = `<clipPath id="duR"><rect x="1020" y="300" width="860" height="484" rx="28"/></clipPath><g clip-path="url(#duR)">${TF(1020, 300, .4479, largeTunnel(t, { drops: clamp((t - wa + .3) / .5) }) + skinE7(t, 960 + 260 * ((t * .2) % 1) - 130, 560, 230, [], { dry: clamp((t - wa) / 3) * .7 }))}</g>`;
  return plainBackdrop({ c0: "#F4F2FF", c1: "#D8D2F0" }) + L + R + `<rect x="40" y="300" width="860" height="484" rx="28" fill="none" stroke="${P.ink}" stroke-width="8"/>` + OP(clamp((t - ud + .3) / .3), `<rect x="1020" y="300" width="860" height="484" rx="28" fill="none" stroke="${P.ink}" stroke-width="8"/>`)
    + LAB(TF(470, 200, 1, tpill(0, 0, "DIGESTED FOOD", 54, "#fff", "#C4170F", { w: 700 }))) + chip(t, SCN.side.t0, 470, 880, "absorbed into the blood", 42, "#fff", "#9E1328")
    + LAB(TF(1450, 200, spring(t, ud, .45), tpill(0, 0, "UNDIGESTED FOOD", 54, "#fff", INK5, { w: 700 }))) + chip(t, wa, 1450, 880, "moves on: its water is absorbed", 40, "#fff", "#1D5E93"); }
// 41: the whole digestive system, from start to end: the food dot travels the whole tube and each part lights as it passes
const PART_U = [["mouth", 0, .02], ["gullet", .02, .1], ["stomach", .1, .17], ["small", .17, .68], ["large", .68, .97], ["end", .97, 1]];
function shotWhole(t) { const a = MK("whole") - .3, u = clamp((t - a) / 3.4), lit = {}; for (const [k, u0, u1] of PART_U) lit[k] = u >= u0 ? (u <= u1 + .04 ? 1 : .55) : 0;
  return plainBackdrop({ c0: "#FFF6E0", c1: "#F2D9A8" }) + TF(960, 1060, 1.04, frontE7(t, { lit, base: .45, food: u, blink: blinkE7(t) })) + chip(t, MK("whole") - .1, 1500, 300, "the whole digestive system", 44, "#fff") + chip(t, MK("send") - .1, 1500, 420, "from start to end", 46); }
// 42: the five parts, red-traced in order, a label each (on Momo's words)
const Z42 = { X: 800, Y: 540 + 1.75 * 620, K: 1.75 };
function shotFive(t) { const z = Z42, at = (p) => zpt(p, z), tr = (k) => clamp((t - MK(k) + .1) / .5);
  const T5 = [["k1", `M-22 -832 A22 12 0 1 0 22 -832 A22 12 0 1 0 -22 -832`, "MOUTH", 330, 140, FP7.mouth], ["k2", plD(crPts(GUL7, 6)), "GULLET", 330, 380, FP7.gullet], ["k3", STO7_TRACE, "STOMACH", 1430, 250, [100, -620]],
    ["k4", SI7_D, "SMALL INTESTINE", 1430, 560, [40, -458]], ["k5", LI7_D, "LARGE INTESTINE", 330, 800, [-98, -470]]];
  let s = plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }), tags = "", trs = "";
  const lit = {}; [["k1", "mouth"], ["k2", "gullet"], ["k3", "stomach"], ["k4", "small"], ["k5", "large"]].forEach(([m, p]) => { lit[p] = t >= MK(m) - .1 ? .6 : 0; }); lit.end = lit.large;
  for (const [m, d, name, x, y, p] of T5) { trs += redTrace(d, tr(m), 9, z.K); tags += LAB(partTag(t, MK(m) - .1, x, y, name, "", "#C4170F", ...at(p), { size: 50 })); }
  return s + TF(z.X, z.Y, z.K, frontE7(t, { lit, base: .7, blink: blinkE7(t) }) + trs) + tags + stageCast("momo", 1720, 1110, 400, t, { flip: true, look: -3, poses: [[0, "pointing"], [LB("s107") + .1, "cheer"], [LB("s107") + 1.1, "sit"]], achieved: true }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "side", label: "WIDE: the trio at a big diagram of the two intestines",
    render: (t) => bg("stage") + boardE7(t, 840, 470, .85) + stageCast("momo", 240, 1060, 400, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("pip", 1390, 1060, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1690, 1070, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["widths"], scene: "side", label: "INSERT: SMALL INTESTINE vs LARGE INTESTINE (red traces across each width)", render: (t) => shotWidths(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: the names are about how wide they are!",
    render: (t) => stageBG("vd3", [1000, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, achieved: true, poses: [[0, "pointing"], [LB("s103") + .05, "cheer"], [LB("s103") + 1.2, "sit"]] }) + say("s103", 620, 240, t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["digested"], scene: "side", label: "INSERT: DIGESTED FOOD: into the blood (red trace on the wall)",
    render: (t) => shotAbsorb(t, { ab: MK("sdig") - .3, bl: MK("sblood") - .1, wl: MK("sblood") - .3, c1: "DIGESTED FOOD", c2: "into the blood", wall: false, col: "#F7B8A8" }) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["dig-undig"], scene: "side", label: "INSERT: side by side: DIGESTED FOOD vs UNDIGESTED FOOD (labels)", render: (t) => shotDigUndig(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["whole"], scene: "side", label: "INSERT: the full tube, lit part by part", render: (t) => shotWhole(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["five", "momo"], scene: "side", label: "INSERT: the five parts, red-traced in order, a label each (Momo names them, at the side)", render: (t) => shotFive(t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: one long tube, five parts!",
    render: (t) => zoomCU(t, "pip", 1300, 1350, 1200, { flip: true, look: -3, achieved: true, poses: [[0, "sit"], [W1("s108")[1].a - .05, "pointing"], [LB("s108") + .1, "cheer"], [LB("s108") + 1.2, "sit"]] }) + say("s108", 640, 220, t, { maxW: 700 }) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (the small intestine) lights up",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("two") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("asi")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["cards-notes"], scene: "answer", label: "INSERT: card 1 (stomach): BREAKS FOOD DOWN; card 3 (large intestine): ABSORBS WATER",
    render: (t) => plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + cards3(t, [400, 960, 1520], 430, .72, { glow: (n) => n === 2 ? .8 : 0,
      note: (n) => n === 2 ? ["ABSORBED HERE!", SCN.answer.t0, P.sun] : n === 1 ? ["BREAKS FOOD DOWN", MK("asto") - .1, "#fff"] : ["ABSORBS WATER", MK("ali") - .1, "#fff"] }) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: large doesn't mean the biggest job! (oops)",
    render: (t) => bg("daystage") + stageCast("momo", 1240, 1430, 1250, t, { look: -2, poses: [[0, "surprised"], [W1("a104")[2].a, "oops"], [LB("a104") + .5, "sit"]] }) + say("a104", 600, 240, t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: the stomach still did a big job (arms crossed)",
    render: (t) => sunburst(t) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [W1("a105")[1].a - .1, "arms_crossed"]], look: -2 }) + say("a105", 640, 260, t) + HUD(t) },
];
/* ---------------------------------------------------------------- the words that earn marks ---------------------------------------------------------------- */
const WSENT = ["m103", "m104", "m105", "m106"];
function wordsCard(t, x, y, k) { const w = 1240, fs = 39, lh = 50, lines = WSENT.map((id) => wrap(TL.lines[id].text, fs, w - 110, 700, "Atkinson Hyperlegible"));
  const hgt = 120 + lines.reduce((a, l) => a + l.length * lh + 20, 0) + 46, top = -hgt / 2;
  let s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="${top}" width="${w}" height="${hgt}" rx="34" fill="#FFF8EA" stroke="${P.ink}" stroke-width="7"/></g>` + T(0, top + 70, "THE WORDS THAT EARN MARKS", 48, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  let yy = top + 146; lines.forEach((ls, i) => { const id = WSENT[i], L = TL.lines[id], on = t >= L.t - .1, cur = t >= L.t - .1 && t <= L.end + .4;
    if (cur) s += `<rect x="${-w / 2 + 24}" y="${yy - 40}" width="${w - 48}" height="${ls.length * lh + 14}" rx="16" fill="${P.sun}" opacity=".35"/>`;
    ls.forEach((l, j) => { s += T(-w / 2 + 50, yy + j * lh, l, fs, on ? P.ink : "#8A84A6", { a: "start", w: 700, read: true }); }); yy += ls.length * lh + 20; });
  s += T(0, top + hgt - 20, "Primary 4 Science · Human System (Digestive System): the small and large intestines", 24, "#6E6890", { w: 600 });
  return TF(x, y, k, s); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Small intestine", "Large intestine", "Absorbed", "Undigested food"];   /* script.py KEYWORDS */
const kslug = (w) => w.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
function kwBoard(t, y0, idx, gap = 112, size = 54) { let s = ""; idx.forEach((i, j) => { const w = KWS[i], L = TL.lines["hk_" + kslug(w)], lit = L && t >= L.t - .05, cur = L && t >= L.t - .05 && t < L.t + 2.2;
  s += TF(960, y0 + j * gap, cur ? 1.12 : 1, tpill(0, 0, w.toUpperCase(), size, lit ? P.sun : "#4A4380", lit ? P.ink : "#CFC8F0", { w: 700 })); }); return LAB(s); }
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 49 CARD (the words open on the card): Basil big at the left, the card at the right */
  { t0: SCN.words.t0, kind: "CARD", subj: ["words", "basil"], scene: "words", label: "CARD: the words that earn marks, Basil at the left",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1230, 540, .9)) + stageCast("basil", 420, 1240, 680, t, { poses: [[0, "sit"], ...waveOnce(LB("m102") + .05)] }) + say("m102", 380, 300, t) + logo(t) },
  { t0: gapCut("m102", "m103"), kind: "INS", subj: ["words-1", "basil"], scene: "words", label: "INSERT: sentence 1, close (Basil reading, lower left)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/><g opacity=".25">${[...Array(6)].map((_, i) => `<circle cx="${200 + i * 320}" cy="${n2(540 + 300 * Math.sin(i * 1.7))}" r="${120 + 40 * (i % 3)}" fill="#8B5CF6"/>`).join("")}</g>` + LAB(wordsCard(t, 1180, 520, 1.12)) + stageCast("basil", 310, 1250, 520, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m103", "m104"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "words", label: "MEDIUM: the trio say it along; sentence 2",
    render: (t) => bg("daystage") + LAB(wordsCard(t, 960, 380, .8)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m104", "m105"), kind: "INS", subj: ["words-3", "basil"], scene: "words", label: "INSERT: sentence 3, close (Basil at the right)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 740, 520, 1.12)) + stageCast("basil", 1610, 1250, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m105", "m106"), kind: "MED", subj: ["basil", "momo", "pip", "w4"], scene: "words", label: "MEDIUM: the trio say it along; sentence 4",
    render: (t) => sunburst(t) + LAB(wordsCard(t, 960, 380, .8)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"], [LB("m106") + .1, "cheer"], [LB("m106") + 1.1, "sit"]], achieved: true }) + logo(t) },
  /* 57 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { plate: "desk", ph: 2, bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: two shots (1-2 on the board, the trio closer for 3-4 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + kwBoard(t, 330, [0, 1, 2, 3], 130, 60) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_large_intestine", "hk_absorbed"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, Well done!)",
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
window.THUMB = () => { const z = { X: 1330, Y: 540 + 2.9 * 520, K: 2.9 };
  const s = `<defs><radialGradient id="thG" cx=".66" cy=".5" r=".75"><stop offset="0" stop-color="#FFF1DA"/><stop offset=".55" stop-color="#F7B27A"/><stop offset="1" stop-color="#B4482A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#thG)"/>`
  + `<ellipse cx="1330" cy="560" rx="560" ry="500" fill="#FFF6D0" opacity=".5" filter="url(#b60)"/>` + TF(z.X, z.Y, z.K, frontE7(1.3, { lit: { small: 1, large: .8, stomach: .3 }, base: .7, food: .4 }))
  + TF(520, 380, 1, `<g transform="rotate(-6)">${T(0, 0, "SMALL", 170, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="40" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "SMALL", 170, "#fff", { ls: 6 })}</g>`)
  + TF(540, 610, 1, `<g transform="rotate(-6)">${T(0, 0, "OR LARGE?", 140, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="36" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "OR LARGE?", 140, P.sun, { ls: 4 })}</g>`)
  + TF(330, 840, 1, tpill(0, 0, "P4 Science", 56, "#fff", P.ink, { w: 700 })) + TF(60, 60, 1.6, logo(0, 0, 0, 1));
  document.getElementById("dyn").innerHTML = s; };