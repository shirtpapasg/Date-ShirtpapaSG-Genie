// s3.js: P4 EP5 Explained: SIDE BY SIDE (an arm: BONES vs MUSCLES, zoom + red trace + label; Basil sitting vs after one lap of the void
// deck: two meters, BREATHING and HEARTBEAT, slow vs fast), THE ANSWER (card 1, all five; the systems light up one by one; the score:
// YOU +1, Momo +1), THE WORDS THAT EARN MARKS (Momo reads), THE CLOSE (tell someone at home, the key-word read-along, "Now you know!",
// the end-screen time). Then the shot list is assembled (stageShots) and window.THUMB (the thumbnail) is defined.

/* ---------------------------------------------------------------- side by side: the arm ---------------------------------------------------------------- */
// the big arm on a board (world, vd3): the trio round it
const ARMB = { x: 960, y: 620, k: 1 };
function armBoard(t, bend) { return `<g filter="url(#drop)"><rect x="-330" y="-300" width="660" height="560" rx="30" fill="#FFFDF6" stroke="${INK5}" stroke-width="10"/></g><rect x="-20" y="260" width="40" height="300" fill="#8A6A44" stroke="${INK5}" stroke-width="6"/>`
  + TF(-60, -150, .52, armE5(t, bend)) + T(0, -258, "BONES AND MUSCLES", 36, INK5, { ls: 2 }); }
function armWide(t) { const c = stageCam([960, 640], 1.2, [960, 560]), b = .3 + .3 * Math.sin(t * 1.4) ** 2;
  return stageBG("vd3", [960, 640], 1.2, [960, 560]) + CAM(TF(ARMB.x, ARMB.y, ARMB.k, armBoard(t, b)), c[0], c[1], c[2])
    + stageCast("momo", 400, 1060, 400, t, { poses: [[0, "pointing"]], look: 4 }) + stageCast("pip", 1390, 1060, 380, t, { flip: true, poses: [[0, "thinking"]], look: -4 }) + stageCast("basil", 1660, 1070, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
// 41: the arm: BONES (red trace along the bones), SKELETAL SYSTEM
const AZ = { X: 700, Y: 230, K: 1.35 };
function shotBones(t) { const u = clamp((t - MK("bones") + .3) / 1.2), b = .2;
  return plainBackdrop({ c0: "#F7F4EC", c1: "#DCD6C6" }) + TF(AZ.X, AZ.Y, AZ.K, armE5(t, b, { musOp: .3, boneOp: 1 }) + redTrace(armBoneTrace(b), u, 10, AZ.K))
    + LAB(partTag(t, MK("bones") - .1, 1500, 300, "BONES", "skeletal system", "#C4170F", AZ.X + AZ.K * 22, AZ.Y + AZ.K * 200, { size: 60, lsize: 38 }))
    + chip(t, MK("ashape") - .3, 1500, 560, "give the arm its shape", 44, "#fff"); }
// 42: the arm: MUSCLES (red trace along the muscle), MUSCULAR SYSTEM; the arm bends as the muscle pulls
function shotMuscles(t) { const pu = MK("pull") - .1, b = .12 + .42 * eio(clamp((t - pu) / .9)) - .15 * eio(clamp((t - pu - 2.2) / .8)), u = clamp((t - MK("muscles") + .3) / 1.0), g = armGeo(b);
  const MZ = { X: 640, Y: 40, K: 1.9 };
  return plainBackdrop({ c0: "#8E2F3E", c1: "#3E1220" }) + TF(MZ.X, MZ.Y, MZ.K, armE5(t, b, { musOp: 1, boneOp: .35 }) + redTrace(armMusTrace(b), u, 10, MZ.K))
    + LAB(partTag(t, MK("muscles") - .1, 1520, 300, "MUSCLES", "muscular system", "#C4170F", MZ.X + MZ.K * 80, MZ.Y + MZ.K * 230, { size: 60, lsize: 38 }))
    + chip(t, pu - .1, 1520, 560, "they pull", 46, "#fff") + chip(t, MK("moves") - .2, 1520, 680, "and the arm moves", 46); }
/* ---------------------------------------------------------------- resting and running: the meters ---------------------------------------------------------------- */
const meters = (t, lv, o = {}) => TF(o.x || 960, o.y || 600, o.k || 1, TF(-290, 0, 1, meterE5(t, "BREATHING", "lungs", lv, o)) + TF(290, 0, 1, meterE5(t, "HEARTBEAT", "heart", lv, o)));
// 44: BASIL SITTING: the two meters, slow (Basil at the right, on a bench)
function shotSitting(t) { return plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + LAB(TF(700, 180, 1, tpill(0, 0, "BASIL SITTING", 54, "#fff", INK5, { w: 700 }))) + meters(t, .18, { x: 700, y: 640, k: .95 })
  + TF(1580, 1000, 1, benchE5(560)) + stageCast("basil", 1580, 990, 470, t, { flip: true, poses: [[0, "sit"]], eyes: "shut", look: -6 }); }
// 46: Basil runs one lap of the void deck, past the pillars (ZOOM!), facing the way he runs
function shotLap(t) { const a = gapCut("s106", "s107") + .05, u = clamp((t - a) / 2.6), x = lerp(180, 2250, u);
  return stageBG("vd3", [960, 620], 1.05, [960, 560]) + `<g opacity=".5">${[0, 1, 2].map((i) => `<path d="M${n2(x - 260 - i * 60)} ${880 + i * 40} h-180" stroke="#fff" stroke-width="12" stroke-linecap="round"/>`).join("")}</g>`
    + (u > 0 && u < 1 ? [0, 1, 2, 3, 4].map((i) => { const v = ((t * 3 + i * .2) % 1); return `<circle cx="${n2(x - 260 - 200 * v - i * 40)}" cy="${n2(1000 - 30 * v)}" r="${n2(30 + 40 * v)}" fill="#EDE3D2" opacity="${n2(.8 * (1 - v))}"/>`; }).join("") + `<g filter="url(#mblurE5)">${stageCast("basil", x, 1010 - 18 * Math.abs(Math.sin(t * 14)), 420, t, { poses: [[0, "surprised"]], look: 8, nofx: true })}</g>` : "") + sfxWord(t, a + .5, 960, 280, "ZOOM!", { size: 100, d: .9, rot: -8 }) + chip(t, MK("lap") - .2, 960, 980, "one lap of the void deck", 44, "#fff"); }
// 48: side by side: SITTING vs AFTER A LAP (both meters higher; red traces on the needles)
function shotAfterLap(t) { const u = clamp((t - MK("bfast") + .3) / .8), u2 = clamp((t - MK("hfast") + .3) / .8);
  return plainBackdrop({ c0: "#FFF6EE", c1: "#EEDBC8" }) + divider
    + LAB(TF(480, 150, 1, tpill(0, 0, "SITTING", 52, "#fff", INK5, { w: 700 }))) + LAB(TF(1440, 150, 1, tpill(0, 0, "AFTER A LAP", 52, "#fff", "#C4170F", { w: 700 })))
    + TF(480, 0, .78, TF(-275, 640, 1, meterE5(t, "BREATHING", "lungs", .18)) + TF(275, 640, 1, meterE5(t, "HEARTBEAT", "heart", .18)))
    + TF(1440, 0, .78, TF(-275, 640, 1, meterE5(t, "BREATHING", "lungs", lerp(.18, .85, eio(u)), { trace: u })) + TF(275, 640, 1, meterE5(t, "HEARTBEAT", "heart", lerp(.18, .88, eio(u2)), { trace: u2 })))
    + chip(t, MK("bfast") - .1, 1440, 920, "breathes faster", 44) + chip(t, MK("hfast") - .1, 1440, 1020, "heart beats faster", 44); }
// Basil puffing back at the bench: puff clouds from his mouth, his body heaving (no frozen pose)
const puffs = (t, t0, x, y) => { let s = ""; for (let i = 0; i < 3; i++) { const u = ((t - t0) * .9 + i / 3) % 1; if (t < t0) continue; s += `<circle cx="${n2(x - 140 * u)}" cy="${n2(y - 60 * u - 10 * Math.sin(u * 6))}" r="${n2(24 + 30 * u)}" fill="#fff" stroke="#BFD9EE" stroke-width="4" opacity="${n2(.9 * (1 - u))}"/>`; } return s; };
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "side", label: "WIDE: the trio at a big arm diagram", render: (t) => armWide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["arm-bones"], scene: "side", label: "INSERT: the arm: BONES (red trace), SKELETAL SYSTEM", render: (t) => shotBones(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["arm-muscles"], scene: "side", label: "INSERT: the arm: MUSCLES (red trace), MUSCULAR SYSTEM; the arm bends", render: (t) => shotMuscles(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: bones and muscles are a team! (cheer, then paws down)",
    render: (t) => zoomCU(t, "pip", 1300, 1350, 1200, { flip: true, look: -3, achieved: true, poses: [[0, "sit"], [LB("s104") + .05, "cheer"], [LB("s104") + 1.3, "sit"]] }) + say("s104", 640, 220, t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["meters-sitting"], scene: "side", label: "INSERT: BASIL SITTING: two meters, BREATHING slow, HEARTBEAT slow", render: (t) => shotSitting(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: easy. Watch me rest. (eyes shut)",
    render: (t) => stageBG("vd3", [1000, 760], 2.0, [960, 540], { blur: 4 }) + TF(980, 1240, 2.4, benchE5(900)) + stageCast("basil", 1040, 1300, 1120, t, { flip: true, poses: [[0, "sit"]], eyes: t < LB("s106") + .6 ? "shut" : undefined, look: -7 }) + say("s106", 520, 300, t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "WIDE", subj: ["basil-lap"], scene: "side", label: "WIDE: Basil runs one lap past the pillars (ZOOM!)", render: (t) => shotLap(t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil, puffing, back at the bench",
    render: (t) => stageBG("vd3", [1000, 760], 2.0, [960, 540], { blur: 4 }) + TF(980, 1240, 2.4, benchE5(900)) + stageCast("basil", 1040, 1300, 1120, t, { flip: true, poses: [[0, "sit"], [LB("s108") + .05, "oops"]], look: -2, rock: 1.2, jump: [[LA("s108") - .2, 10], [LA("s108") + .6, 10], [LA("s108") + 1.4, 10], [LB("s108") + .3, 8]] })
      + puffs(t, LA("s108") - .1, 700, 640) + say("s108", 520, 300, t) + HUD(t) },
  { t0: gapCut("s108", "s109"), kind: "INS", subj: ["meters-after"], scene: "side", label: "INSERT: side by side: SITTING vs AFTER A LAP (both meters higher; red traces on the needles)", render: (t) => shotAfterLap(t) + HUD(t) },
  { t0: gapCut("s109", "s110"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: the other systems work harder too!", render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, wx: 700 }) + say("s110", 1300, 200, t, { maxW: 640 }) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 51/52: the systems light up one by one at Heart's words
function shotLightUp(t, keys) { const two = keys.length === 2, z = two ? { X: 960, Y: 1640, K: 1.6 } : { X: 960, Y: 1050, K: .98 }, lit = {}; let s = two ? plainBackdrop({ c0: "#FFE9D6", c1: "#E8A57E" }) : plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" });
  const at = { resp: MK("abreathe"), circ: MK("apumps"), skel: MK("askel"), musc: MK("ablink"), dig: MK("adig") };
  for (const k of SYS) lit[k] = clamp((t - at[k] + .25) / .4) * (keys.includes(k) ? 1 : .55);
  const bl = MK("ablink"), bk = t >= bl && t < bl + .3;
  s += bigBody(t, { lit, base: .22, flow: lit.circ, food: lit.dig, blink: bk ? 1 : blinkE5(t) }, z);
  const lab = { resp: [380, 330, "you breathe"], circ: [1540, 330, "your heart pumps"], skel: [1540, 470, "your skeleton holds you up"], musc: [380, 470, "your muscles help you blink"], dig: [380, 610, "your digestive system works"] };
  for (const k of keys) s += chip(t, at[k] - .1, two ? 330 : lab[k][0], lab[k][1], lab[k][2], 38, "#fff");
  if (keys.includes("musc")) s += sfxWord(t, bl, 1480, 640, "BLINK!", { size: 80, d: .75, rot: 6, col: "#9FD8FF" });
  return s; }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (all five) lights up",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("one") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("five")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["light-3"], scene: "answer", label: "INSERT: three systems light up one by one", render: (t) => shotLightUp(t, ["resp", "circ", "skel"]) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["light-2"], scene: "answer", label: "INSERT: the last two light up (BLINK!)", render: (t) => `<g>${shotLightUp(t, ["musc", "dig"])}</g>` + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 560, 360) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: even resting, my skeleton holds me up!",
    render: (t) => sunburst(t) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [LB("a105") + .05, "arms_crossed"]], look: -2 }) + say("a105", 640, 220, t) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip blinks twice (BLINK! BLINK!)",
    render: (t) => { const b0 = LB("a106") + .15, bl = (t >= b0 && t < b0 + .22) || (t >= b0 + .5 && t < b0 + .72);
      return bg("stage") + stageCast("pip", 760, 1340, 1220, t, { poses: [[0, "sit"]], eyes: bl ? "shut" : undefined }) + say("a106", 1350, 220, t) + sfxWord(t, b0, 1420, 520, "BLINK!", { size: 80, d: .45, rot: -6, col: "#9FD8FF" }) + sfxWord(t, b0 + .5, 1500, 700, "BLINK!", { size: 80, d: .5, rot: 6, col: "#9FD8FF" }) + HUD(t); } },
];
/* ---------------------------------------------------------------- the words that earn marks ---------------------------------------------------------------- */
const WSENT = ["m103", "m104", "m105", "m106", "m107"];
function wordsCard(t, x, y, k) { const w = 1240, fs = 39, lh = 50, lines = WSENT.map((id) => wrap(TL.lines[id].text, fs, w - 110, 700, "Atkinson Hyperlegible"));
  const hgt = 120 + lines.reduce((a, l) => a + l.length * lh + 20, 0) + 46, top = -hgt / 2;
  let s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="${top}" width="${w}" height="${hgt}" rx="34" fill="#FFF8EA" stroke="${P.ink}" stroke-width="7"/></g>` + T(0, top + 70, "THE WORDS THAT EARN MARKS", 48, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  let yy = top + 146; lines.forEach((ls, i) => { const id = WSENT[i], L = TL.lines[id], on = t >= L.t - .1, cur = t >= L.t - .1 && t <= L.end + .4;
    if (cur) s += `<rect x="${-w / 2 + 24}" y="${yy - 40}" width="${w - 48}" height="${ls.length * lh + 14}" rx="16" fill="${P.sun}" opacity=".35"/>`;
    ls.forEach((l, j) => { s += T(-w / 2 + 50, yy + j * lh, l, fs, on ? P.ink : "#8A84A6", { a: "start", w: 700, read: true }); }); yy += ls.length * lh + 20; });
  s += T(0, top + hgt - 20, "Primary 4 Science · Systems · Human System: the five systems and their functions", 24, "#6E6890", { w: 600 });
  return TF(x, y, k, s); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Respiratory system", "Circulatory system", "Skeletal system", "Muscular system", "Digestive system"];   /* script.py KEYWORDS */
const kslug = (w) => w.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
function kwBoard(t, y0, idx, gap = 112, size = 54) { let s = ""; idx.forEach((i, j) => { const w = KWS[i], L = TL.lines["hk_" + kslug(w)], lit = L && t >= L.t - .05, cur = L && t >= L.t - .05 && t < L.t + 2.2;
  s += TF(960, y0 + j * gap, cur ? 1.12 : 1, tpill(0, 0, w.toUpperCase(), size, lit ? P.sun : "#4A4380", lit ? P.ink : "#CFC8F0", { w: 700 })); }); return LAB(s); }
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 56 CARD (the words open on the card): Momo big at the left, the card at the right */
  { t0: SCN.words.t0, kind: "CARD", subj: ["words", "momo"], scene: "words", label: "CARD: the words that earn marks, Momo at the left",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1230, 540, .86)) + stageCast("momo", 360, 1260, 700, t, { poses: [[0, "sit"], ...waveOnce(LB("m102") + .05)] }) + say("m102", 380, 300, t) + logo(t) },
  { t0: gapCut("m102", "m103"), kind: "INS", subj: ["words-1", "momo"], scene: "words", label: "INSERT: sentence 1, close (Momo reading, lower left)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1180, 560, 1.06)) + stageCast("momo", 260, 1330, 540, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m103", "m104"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "words", label: "MEDIUM: the trio say it along; sentence 2",
    render: (t) => bg("daystage") + LAB(wordsCard(t, 960, 390, .74)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m104", "m105"), kind: "INS", subj: ["words-3", "momo"], scene: "words", label: "INSERT: sentence 3, close (Momo at the right)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 740, 560, 1.06)) + stageCast("momo", 1660, 1330, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m105", "m106"), kind: "MED", subj: ["basil", "momo", "pip", "w4"], scene: "words", label: "MEDIUM: the trio say it along; sentence 4",
    render: (t) => sunburst(t) + LAB(wordsCard(t, 960, 390, .74)) + stageCast("momo", 400, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m106", "m107"), kind: "INS", subj: ["words-5", "momo"], scene: "words", label: "INSERT: sentence 5, close (Momo reading, lower left)",
    render: (t) => `<rect width="1920" height="1080" fill="#FFF3DC"/>` + LAB(wordsCard(t, 1180, 520, 1.06)) + stageCast("momo", 260, 1330, 540, t, { poses: [[0, "sit"]] }) + logo(t) },
  /* 62 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + homeCast(t) + logo(t) },
  /* the read-along: three shots (1-2 on the board, the trio closer for 3-4, the last word and Well done! close) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + kwBoard(t, 260, [0, 1, 2, 3, 4]) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_respiratory_system", "hk_circulatory_system"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (2, 3)",
    render: (t) => sunburst(t) + kwBoard(t, 170, [1, 2], 130, 62) + stageCast("momo", 380, 1330, 760, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1490, 1330, 760, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_skeletal_system", "hk_muscular_system"), kind: "INS", subj: ["kw-musc"], scene: "kwrecap", label: "INSERT: the key-word read-along: MUSCULAR SYSTEM (the arm bends)",
    render: (t) => plainBackdrop({ c0: "#FFF2EE", c1: "#F2D2C8" }) + TF(560, 260, .95, armE5(t, .3 + .45 * Math.sin(t * 2) ** 2)) + TF(460, 0, 1, kwBoard(t, 540, [3], 0, 72)) + logo(t) },
  { t0: gapCut("uk_muscular_system", "hk_digestive_system"), kind: "CARD", subj: ["kw-3"], scene: "kwrecap", label: "CARD: the key-word read-along, close (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + TF(0, 0, 1, kwBoard(t, 430, [4], 0, 84)) + (t >= LA("h864") - .1 ? slamV2("Well done!", 720, 120, P.sun, clamp((t - LA("h864") + .1) / .18)) : "") + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
];
const homeCast = (t) => { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = "";
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], look: -4 }); }
  s += CAM(deskW(t) + deskBody(t, { blink: blinkE5(t, 2) }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)], look: -4 }); }
  return s; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail (P3 style: one big picture, 2-3 words, the P4 Science chip): window.THUMB() draws it into the page (1920x1080; saved at 1280x720) */
window.THUMB = () => { const z = { X: 1330, Y: 1250, K: 1.22 };
  const s = `<defs><radialGradient id="thG" cx=".66" cy=".5" r=".75"><stop offset="0" stop-color="#FFE2E6"/><stop offset=".55" stop-color="#F28BA0"/><stop offset="1" stop-color="#A3192F"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#thG)"/>`
  + `<ellipse cx="1330" cy="560" rx="620" ry="520" fill="#FFF6D0" opacity=".45" filter="url(#b60)"/>` + TF(z.X, z.Y, z.K, bodyE5(1.3, { lit: { resp: 1, circ: 1, skel: .25, musc: .3, dig: 1 }, base: .2, flow: 1, food: 1 }))
  + TF(500, 380, 1, `<g transform="rotate(-6)">${T(0, 0, "5 SYSTEMS", 180, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="44" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "5 SYSTEMS", 180, "#fff", { ls: 6 })}</g>`)
  + TF(520, 610, 1, `<g transform="rotate(-6)">${T(0, 0, "IN YOU!", 200, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="44" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "IN YOU!", 200, P.sun, { ls: 6 })}</g>`)
  + TF(330, 830, 1, tpill(0, 0, "P4 Science", 56, "#fff", P.ink, { w: 700 })) + TF(60, 60, 1.6, logo(0, 0, 0, 1));
  document.getElementById("dyn").innerHTML = s; };
