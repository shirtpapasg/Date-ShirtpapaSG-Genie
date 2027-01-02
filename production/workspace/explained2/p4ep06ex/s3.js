// s3.js: P4 EP6 Explained: SIDE BY SIDE (the neck: two tubes, GULLET vs WINDPIPE, zoom + red trace + label, never overlapped; a crumb
// heading for the wrong tube (UH-OH!); why we chew: one big cube (24 outside squares) vs the same cube cut into 8 small cubes (48), CHOP!,
// the juices coat every small cube), THE ANSWER (card 3, the mouth; card 1 digestion continues, card 2 no digestion; the score: YOU +1,
// Basil +1; Momo chews her chicken rice, MUNCH!), THE WORDS THAT EARN MARKS (Pip reads), THE CLOSE (tell someone at home, the key-word
// read-along, "Now you know!", the end-screen time). Then the shot list is assembled (stageShots) and window.THUMB (the thumbnail).

/* ---------------------------------------------------------------- side by side: the two tubes ---------------------------------------------------------------- */
// 36: the neck, side view: the two tubes lit (the throat at the top, the gullet behind, the windpipe in front)
function shotNeck(t) { const z = { X: 900, Y: 1640, K: 3.0 }, g = .55 + .45 * Math.sin(t * 3);
  return plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { gullet: g, wind: 1 - g * .6 }, base: .75, blink: blinkE6(t) }))
    + chip(t, MK("tubes") - .1, 1500, 860, "two tubes, side by side", 46, "#fff"); }
// 37: GULLET vs WINDPIPE (a red trace along each, a label on each; food goes down the gullet, air down the windpipe)
function shotTubes(t) { const z = { X: 840, Y: 2180, K: 4.4 }, gu = clamp((t - MK("sgul") + .3) / 1.0), wu = clamp((t - MK("swind") + .3) / 1.0), fu = (t * .35) % 1;
  let air = ""; if (t > MK("swind") - .3) for (let i = 0; i < 4; i++) { const v = ((t - MK("swind")) * .5 + i / 4) % 1, y = lerp(-420, -280, v); air += `<circle cx="64" cy="${n2(y)}" r="${n2(4 + 2 * Math.sin(v * Math.PI))}" fill="#fff" stroke="#56738E" stroke-width="1.2" opacity="${n2(.9 * Math.sin(v * Math.PI))}"/>`; }
  return plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { gullet: gu * .6, wind: wu * .6 }, base: .8, food: t > MK("sgul") - .3 ? lerp(.36, .62, fu) : -1 }) + air + redTrace(GUL_TRACE, gu, 12, z.K) + redTrace(WIND_TRACE, wu, 12, z.K))
    + LAB(partTag(t, MK("sgul") - .1, 400, 360, "GULLET", "carries food to the stomach", "#C4170F", ...zpt([-6, -330], z), { size: 58, lsize: 34 }))
    + LAB(partTag(t, MK("swind") - .1, 1530, 520, "WINDPIPE", "the tube for air", "#1D5E93", ...zpt([84, -330], z), { size: 58, lsize: 34 })); }
// 39: a crumb heads for the windpipe: UH-OH! (a red ✗ chip: food must not go down the windpipe)
function shotWrong(t) { const z = { X: 760, Y: 3140, K: 6.4 }, t0 = LA("s104") - .1, u = clamp((t - t0) / 1.6), p = [lerp(26, 60, eio(u)), lerp(-468, -392, eio(u))], sh = t > t0 + 1.6 ? 6 * Math.sin(t * 40) * Math.exp(-(t - t0 - 1.6) * 3) : 0;
  return plainBackdrop({ c0: "#FFF0F0", c1: "#F2C9C9" }) + TF(z.X + sh, z.Y, z.K, sideE6(t, { lit: { wind: .4 + .4 * Math.sin(t * 6) }, base: .8 }) + bolusE6(p[0], p[1], .26, t))
    + sfxWord(t, t0 + 1.2, 1420, 700, "UH-OH!", { size: 100, d: .9, rot: -6, col: "#FF6B6B" }) + chip(t, MK("wrong") - .1, 1400, 940, "✗ food in the windpipe", 50, "#fff", "#C4170F"); }
/* ---------------------------------------------------------------- why we chew: the cube model ---------------------------------------------------------------- */
const cubeCount = (t, t0, x, y, n, d, lab, col = P.ink) => { if (t < t0) return ""; const v = Math.min(n, Math.floor(n * clamp((t - t0) / d)) + (t - t0 >= d ? 0 : 1)); return LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, `${lab}${Math.min(n, v)}${lab ? "" : " squares"}`, 56, "#fff", col, { w: 700 }))); };
// 40: one big cube of food (2 x 2 x 2); its outside squares counted: 24 (6 faces x 4)
function shotCube(t) { const c0 = MK("cube") - .1, s0 = gapCut("s104", "s105");
  return plainBackdrop({ c0: "#FFF8E8", c1: "#EED9B0" }) + TF(760, 0, 1, TF(0, 600, spring(t, s0, .45) || .001, cubeE6(0, 300, 300, 2, { trace: clamp((t - c0 - .6) / 1.6), tw: 10 })))
    + cubeCount(t, c0 + .6, 1460, 420, 24, 1.6, "outside squares: ") + chip(t, c0 + 1.0, 1460, 560, "6 faces × 4 squares", 44, "#fff") + LAB(TF(760, 130, 1, tpill(0, 0, "1 BIG CUBE", 54, "#fff", INK5, { w: 700 }))); }
// 41: side by side: 1 BIG CUBE (24) vs 8 SMALL CUBES (48) (CHOP!)
function shotCut(t) { const cu = MK("cut"), g = 70 * eio(clamp((t - cu) / .6)), co = MK("count") - .1;
  return plainBackdrop({ c0: "#5B4A9E", c1: "#2A2266" }) + divider.replace(P.ink, "#fff") + TF(480, 0, 1, cubeE6(0, 820, 200, 2)) + cubes8(1440, 900, 92, g)
    + LAB(TF(480, 150, 1, tpill(0, 0, "1 BIG CUBE", 50, "#fff", INK5, { w: 700 }))) + LAB(TF(1440, 150, 1, tpill(0, 0, "8 SMALL CUBES", 50, "#fff", "#C4170F", { w: 700 })))
    + LAB(TF(480, 960, 1, tpill(0, 0, "24 squares", 50, P.sun, P.ink, { w: 700 }))) + cubeCount(t, co, 1440, 960, 48, 1.4, "", "#C4170F")
    + sfxWord(t, cu, 1440, 360, "CHOP!", { size: 96, d: .8, rot: 6, col: "#FFB347" }) + (t >= co ? "" : ""); }
// 43: the juices coat every small cube (red traces round the new faces): more surfaces for the digestive juices
function shotCoat(t) { const su = MK("surfaces") - .2, ju = MK("sjuice") - .2, tr = clamp((t - su) / 1.2), jc = clamp((t - ju) / .8);
  let drops = ""; for (let i = 0; i < 10; i++) { const v = ((t * .6 + hash(i, 3)) % 1), x = 700 + hash(i, 5) * 520; if (t > ju - .4) drops += `<path d="M${n2(x)} ${n2(120 + 500 * v - 22)} q12 18 0 26 q-12 -8 0 -26Z" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="3" opacity="${n2(1 - v)}"/>`; }
  return plainBackdrop({ c0: "#F0FAFF", c1: "#C4E2F2" }) + cubes8(1000, 960, 120, 0, { flat: 1, juice: jc, trace: tr, tw: 7 }) + drops
    + chip(t, su, 400, 300, "smaller pieces", 46, "#fff") + chip(t, su + .5, 400, 420, "more surfaces", 50) + chip(t, ju, 1520, 300, "for the digestive juices", 40, "#fff", "#1D5E93"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["neck"], scene: "side", label: "INSERT: the neck, side view: two tubes (lit)", render: (t) => shotNeck(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["tubes"], scene: "side", label: "INSERT: GULLET vs WINDPIPE (red trace along each, labels)", render: (t) => shotTubes(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: never talk or laugh with food in your mouth!",
    render: (t) => zoomCU(t, "pip", 1300, 1350, 1200, { flip: true, look: -3, poses: [[0, "sit"], [W1("s103")[1].a - .05, "pointing"], [LB("s103") + .4, "sit"]] }) + say("s103", 640, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["wrong-tube"], scene: "side", label: "INSERT: a crumb heading for the windpipe, a red ✗ chip (UH-OH!)", render: (t) => shotWrong(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["cube"], scene: "side", label: "INSERT: one big cube; its outside squares counted: 24", render: (t) => shotCube(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["cubes"], scene: "side", label: "INSERT: side by side: 1 BIG CUBE (24) vs 8 SMALL CUBES (48) (CHOP!)", render: (t) => shotCut(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: forty-eight!",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, wx: 700, achieved: true, poses: [[0, "surprised"], [LB("s107") + .05, "cheer"], [LB("s107") + 1.4, "sit"]] }) + say("s107", 600, 220, t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["coat"], scene: "side", label: "INSERT: juices coat every small cube (red traces round the new faces)", render: (t) => shotCoat(t) + HUD(t) },
  { t0: gapCut("s108", "s109"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: so chewing makes digestion faster!",
    render: (t) => stageBG("vd3", [1000, 760], 2.0, [960, 540], { blur: 4 }) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, achieved: true, poses: [[0, "pointing"], [LB("s109") + .05, "cheer"], [LB("s109") + 1.2, "sit"]] }) + say("s109", 620, 240, t) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (the mouth) lights up",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("amouth")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["cards-notes"], scene: "answer", label: "INSERT: card 1 (stomach): DIGESTION CONTINUES; card 2 (gullet): NO DIGESTION",
    render: (t) => plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + cards3(t, [400, 960, 1520], 430, .72, { glow: (n) => n === 3 ? .8 : 0,
      note: (n) => n === 3 ? ["DIGESTION BEGINS", MK("asal") - .1, P.sun] : n === 1 ? ["DIGESTION CONTINUES", MK("acont") - .1, "#fff"] : ["NO DIGESTION", MK("acont") + .5, "#fff"] }) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: -3 }) + coin(t, MK("coin"), 1360, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: so the stomach isn't the start! (surprised)",
    render: (t) => bg("daystage") + stageCast("momo", 1240, 1430, 1250, t, { look: -2, poses: [[0, "surprised"], [LB("a104") + .2, "sit"]] }) + say("a104", 600, 240, t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: mouth first. Obviously. (arms crossed)",
    render: (t) => sunburst(t) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [W1("a105")[2].a - .1, "arms_crossed"]], look: -2 }) + say("a105", 640, 260, t) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "TWO", subj: ["momo", "pip"], scene: "answer", label: "TWO-SHOT: Momo chews her chicken rice, Pip gives a thumbs-up (MUNCH!)",
    render: (t) => { const a = LA("a106"); return stageBG("vd3", [760, 720], 1.7, [960, 560], { blur: 3 }) + stageCast("momo", 640, 1180, 720, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 8], [a + .5, 8], [a + .9, 8]] }) + heldPlate(t, 640, 930, .62, clamp((t - a) / 1.4))
      + stageCast("pip", 1340, 1180, 690, t, { flip: true, achieved: true, poses: [[0, "sit"], [a + .3, "cheer"], [a + 1.6, "sit"]], look: -6 }) + say("a106", 980, 220, t) + sfxWord(t, LB("a106") + .02, 1000, 520, "MUNCH!", { size: 92, d: .8, rot: -6, col: "#FFB347" }) + HUD(t); } },
];
/* ---------------------------------------------------------------- the words that earn marks ---------------------------------------------------------------- */
const WSENT = ["m103", "m104", "m105", "m106", "m107"];
function wordsCard(t, x, y, k) { const w = 1240, fs = 39, lh = 50, lines = WSENT.map((id) => wrap(TL.lines[id].text, fs, w - 110, 700, "Atkinson Hyperlegible"));
  const hgt = 120 + lines.reduce((a, l) => a + l.length * lh + 20, 0) + 46, top = -hgt / 2;
  let s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="${top}" width="${w}" height="${hgt}" rx="34" fill="#FFF8EA" stroke="${P.ink}" stroke-width="7"/></g>` + T(0, top + 70, "THE WORDS THAT EARN MARKS", 48, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  let yy = top + 146; lines.forEach((ls, i) => { const id = WSENT[i], L = TL.lines[id], on = t >= L.t - .1, cur = t >= L.t - .1 && t <= L.end + .4;
    if (cur) s += `<rect x="${-w / 2 + 24}" y="${yy - 40}" width="${w - 48}" height="${ls.length * lh + 14}" rx="16" fill="${P.sun}" opacity=".35"/>`;
    ls.forEach((l, j) => { s += T(-w / 2 + 50, yy + j * lh, l, fs, on ? P.ink : "#8A84A6", { a: "start", w: 700, read: true }); }); yy += ls.length * lh + 20; });
  s += T(0, top + hgt - 20, "Primary 4 Science · Human System (Digestive System): the mouth, the gullet and the stomach", 24, "#6E6890", { w: 600 });
  return TF(x, y, k, s); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Digestion", "Saliva", "Gullet", "Stomach"];   /* script.py KEYWORDS */
const kslug = (w) => w.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
function kwBoard(t, y0, idx, gap = 112, size = 54) { let s = ""; idx.forEach((i, j) => { const w = KWS[i], L = TL.lines["hk_" + kslug(w)], lit = L && t >= L.t - .05, cur = L && t >= L.t - .05 && t < L.t + 2.2;
  s += TF(960, y0 + j * gap, cur ? 1.12 : 1, tpill(0, 0, w.toUpperCase(), size, lit ? P.sun : "#4A4380", lit ? P.ink : "#CFC8F0", { w: 700 })); }); return LAB(s); }
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// 60 fps re-render, 4 Dec 2026 (the 3 Dec rule: a buddy never speaks without a moving mouth; as P5 EP7): the trio SAY "Now you know!" (u1305)
// in their talking paintings (a hop on "Now"); the cheer bursts start when the chant ends (the cheer paintings have no lip-sync mouth)
const nykEnd = () => TL.lines.u1305.end;   // the last word ends
const SH_END = () => [
  /* 51 CARD (the words open on the card): Pip big at the left, the card at the right */
  { t0: SCN.words.t0, kind: "CARD", subj: ["words", "pip"], scene: "words", label: "CARD: the words that earn marks, Pip at the left",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1230, 540, .86)) + stageCast("pip", 360, 1260, 680, t, { poses: [[0, "sit"], ...waveOnce(LB("m102") + .05)] }) + say("m102", 380, 300, t) + logo(t) },
  { t0: gapCut("m102", "m103"), kind: "INS", subj: ["words-1", "pip"], scene: "words", label: "INSERT: sentence 1, close (Pip reading, lower left)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1180, 560, 1.06)) + stageCast("pip", 260, 1330, 520, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m103", "m104"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "words", label: "MEDIUM: the trio say it along; sentence 2",
    render: (t) => bg("daystage") + LAB(wordsCard(t, 960, 390, .74)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m104", "m105"), kind: "INS", subj: ["words-3", "pip"], scene: "words", label: "INSERT: sentence 3, close (Pip at the right)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 740, 560, 1.06)) + stageCast("pip", 1660, 1330, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m105", "m106"), kind: "MED", subj: ["basil", "momo", "pip", "w4"], scene: "words", label: "MEDIUM: the trio say it along; sentence 4",
    render: (t) => sunburst(t) + LAB(wordsCard(t, 960, 390, .74)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m106", "m107"), kind: "INS", subj: ["words-5", "pip"], scene: "words", label: "INSERT: sentence 5, close (Pip reading, lower left)",
    render: (t) => `<rect width="1920" height="1080" fill="#FFF3DC"/>` + LAB(wordsCard(t, 1180, 520, 1.06)) + stageCast("pip", 260, 1330, 520, t, { poses: [[0, "sit"]] }) + logo(t) },
  /* 57 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { plate: "desk", ph: 2, bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: two shots (1-2 on the board, the trio closer for 3-4 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + kwBoard(t, 330, [0, 1, 2, 3], 130, 60) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_saliva", "hk_gullet"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + kwBoard(t, 150, [2, 3], 130, 66) + stageCast("momo", 380, 1330, 700, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1330, 680, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1490, 1330, 700, t, { flip: true, poses: [[0, "sit"]] })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 420, 110, P.sun, clamp((t - LA("h864") + .1) / .18)) : "") + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio SAY it in their talking paintings, a hop on Now; then cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd()), jump: [[k - .02, 26]] }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd(), .25), jump: [[k + .06, 26]] }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(nykEnd(), .5), jump: [[k + .14, 26]] }) + logo(t); } },
];
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail (P3 style: one big picture, 2-3 words, the P4 Science chip): window.THUMB() draws it into the page (1920x1080; saved at 1280x720) */
window.THUMB = () => { const z = { X: 1240, Y: 1180, K: 1.5 };
  const s = `<defs><radialGradient id="thG" cx=".66" cy=".5" r=".75"><stop offset="0" stop-color="#FFF1DA"/><stop offset=".55" stop-color="#F7B27A"/><stop offset="1" stop-color="#B4482A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#thG)"/>`
  + `<ellipse cx="1330" cy="520" rx="620" ry="520" fill="#FFF6D0" opacity=".5" filter="url(#b60)"/>` + TF(z.X, z.Y, z.K, sideE6(1.3, { lit: { mouth: .7, teeth: .6, saliva: .8, gullet: 1, stomach: 1 }, base: .6, open: 1 }))
  + TF(1240 + 1.5 * 250, 1180 - 1.5 * 476, .95, `<g transform="rotate(-8)">${spoonE6(1)}</g>`)
  + TF(500, 380, 1, `<g transform="rotate(-6)">${T(0, 0, "DIGESTION", 160, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="40" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "DIGESTION", 160, "#fff", { ls: 6 })}</g>`)
  + TF(520, 600, 1, `<g transform="rotate(-6)">${T(0, 0, "STARTS HERE?", 130, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="36" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "STARTS HERE?", 130, P.sun, { ls: 4 })}</g>`)
  + TF(330, 830, 1, tpill(0, 0, "P4 Science", 56, "#fff", P.ink, { w: 700 })) + TF(60, 60, 1.6, logo(0, 0, 0, 1));
  document.getElementById("dyn").innerHTML = s; };
