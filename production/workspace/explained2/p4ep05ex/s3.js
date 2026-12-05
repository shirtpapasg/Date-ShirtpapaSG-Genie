// s3.js: P4 EP5 Explained: SIDE BY SIDE (an arm: BONES vs MUSCLES, zoom + red trace + label; Basil sitting vs after one lap of the void
// deck: two meters, BREATHING and HEARTBEAT, slow vs fast), THE ANSWER (card 1, all five; the systems light up one by one; the score:
// YOU +1, Momo +1), THE WORDS THAT EARN MARKS (v2: the P3 Mark Sentence cards, the buddies read in turn), THE CLOSE (tell someone at home, the key-word read-along, "Now you know!",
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
// v2 (30 Nov 2026): the P3 "Mark Sentence" card (frames/e_mark_sentence.png; SERIES_FORMAT 7; the teacher: "i also do not like the latest 'Say
// it with me' layout. it looks so amazing and well presented while now is just a white sheets"). ONE sentence a card, big type, "n of 5"; the
// cream card with the sun "MARK SENTENCE" tab (lib.js markCard: the words light up as the buddy reads them, the key words highlighted); a dotted
// rule and the footer; "Write it this way in your exam." under it; the reading buddy big in a coloured disc at the left with "Say it with me!".
// Each card is two shots: (A) the buddy close in the disc SAYS "Say it with me!" (with a wave after it), cut in the 0.8 s pause, (B) the card
// while the same buddy reads it (never Heart), held about 1.9 s after the last word. The readers rotate: Pip, Momo, Basil, Pip, Basil.
const MSC = [
  { id: "m103", say: "ws1", who: "pip", size: 70, keys: ["respiratory", "oxygen", "carbon", "dioxide"] },
  { id: "m104", say: "m102", who: "momo", size: 62, keys: ["circulatory", "digested", "food", "oxygen", "waste"] },
  { id: "m105", say: "ws3", who: "basil", size: 66, keys: ["skeletal", "supports", "shape", "protects"] },
  { id: "m106", say: "ws4", who: "pip", size: 70, keys: ["muscular", "skeletal", "move"] },
  { id: "m107", say: "ws5", who: "basil", size: 70, keys: ["digestive", "breaks", "down", "simpler", "substances"] }];
const MS_FOOT = "Primary 4 Science · Systems · Human system: body systems", MSX = 560, MSW = 1180;
const msTint = { pip: ["#D9CCFF", "#9F86F2"], momo: ["#FFD2B8", "#EE9A72"], basil: ["#BFF2E0", "#5FC7A6"] };
const msBG = () => `<defs><radialGradient id="msBg" cx=".62" cy=".45" r=".8"><stop offset="0" stop-color="#5B45C9"/><stop offset=".6" stop-color="#2B1F6B"/><stop offset="1" stop-color="#150F38"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#msBg)"/>`
  + `<g opacity=".35">${[...Array(9)].map((_, i) => `<circle cx="${n2(1100 + Math.cos(i) * 700)}" cy="${n2(520 + Math.sin(i * 1.7) * 420)}" r="${60 + (i % 4) * 34}" fill="#8E7BFF" opacity=".25" filter="url(#b10)"/>`).join("")}</g>`;
const msDisc = (who, x, y, r) => `<defs><radialGradient id="msD_${who}" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="${msTint[who][0]}"/><stop offset="1" stop-color="${msTint[who][1]}"/></radialGradient></defs><circle cx="${x}" cy="${y}" r="${r}" fill="url(#msD_${who})"/>`;
const msTab = (x, y, k, n) => TF(x, y, k, `<g filter="url(#dropS)"><rect x="0" y="-33" width="${n2(tw("MARK SENTENCE", 34, 700, "Fredoka", 3) + 110)}" height="66" rx="33" fill="url(#gSun)"/></g><g transform="translate(38 0)"><circle r="20" fill="${P.ink}"/><path d="M-9 0 L-2 7 L10 -7" fill="none" stroke="${P.sun}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>${T(72, 12, "MARK SENTENCE", 34, P.ink, { a: "start", ls: 3 })}` + T(16, 96, n, 36, "#DDD3FF", { a: "start", w: 600 }));
// a drawn "Say it with me!" bubble on the card shot (the line itself was said on the shot before)
const msBubble = (x, y) => `<g filter="url(#dropS)"><rect x="${x - 190}" y="${y - 48}" width="380" height="96" rx="48" fill="#fff"/><path d="M${x + 70} ${y + 40} L${x + 110} ${y + 92} L${x + 120} ${y + 40}Z" fill="#fff"/></g>` + T(x, y + 15, "Say it with me!", 42, P.ink, { w: 700 });
function msCardH(c) { const L = TL.lines[c.id], size = c.size, sp = tw(" ", size, 700, "Atkinson Hyperlegible"); let n = 1, cx = 0;
  L.text.split(" ").forEach((w) => { const ww = tw(w, size, 700, "Atkinson Hyperlegible"); if (cx + ww > MSW - 130 && cx > 0) { n++; cx = 0; } cx += ww + sp; });
  return n * size * 1.36 + 210; }
// (A) the buddy close in the disc: "Say it with me!", then a wave
function msSay(t, k) { const c = MSC[k], L = TL.lines[c.say];
  return msBG() + msDisc(c.who, 700, 540, 420) + stageCast(c.who, 700, 990, 760, t, { poses: [[0, "sit"], ...waveOnce(L.end + .05)], look: 3 })
    + msTab(1180, 700, 1.15, `${k + 1} of ${MSC.length}`) + say(c.say, 1440, 330, t) + HUD(t); }
// (B) the card while the buddy reads it
function msCard(t, k, t0) { const c = MSC[k], L = TL.lines[c.id], Hc = msCardH(c), y0 = Math.max(170, 515 - Hc / 2);
  return msBG() + `<ellipse cx="1120" cy="560" rx="760" ry="360" fill="#FFE9A8" opacity=".14" filter="url(#b10)"/>`
    + markCard(t, { id: c.id, text: L.text, keys: c.keys, n: `${k + 1} of ${MSC.length}`, t0, x: MSX, y: y0, w: MSW, size: c.size, footer: MS_FOOT })
    + msDisc(c.who, 300, 735, 245) + stageCast(c.who, 300, 975, 440, t, { poses: [[0, "sit"], [L.end + .2, "cheer"], [L.end + 1.3, "sit"]], look: 3 }) + msBubble(330, 330)
    + T(MSX + MSW / 2, Math.min(1040, y0 + Hc + 86), "Write it this way in your exam.", 36, "#DDD3FF", { w: 500 }) + HUD(t); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Respiratory system", "Circulatory system", "Skeletal system", "Muscular system", "Digestive system"];   /* script.py KEYWORDS */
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
  /* the words that earn marks (v2): five Mark Sentence cards, each (A) the reader says "Say it with me!", (B) the card as they read it */
  ...MSC.flatMap((c, k) => { const tA = k === 0 ? SCN.words.t0 : gapCut(MSC[k - 1].id, c.say, .8), tB = gapCut(c.say, c.id);
    return [{ t0: tA, kind: "CARD", subj: ["say-" + (k + 1), c.who], scene: "words", label: `CARD: ${c.who} in the disc: Say it with me! (Mark Sentence ${k + 1} of 5)`, render: (t) => msSay(t, k) },
      { t0: tB, kind: "CARD", subj: ["mark-" + (k + 1), c.who], scene: "words", label: `CARD: Mark Sentence ${k + 1} of 5, ${c.who} reads it`, render: (t) => msCard(t, k, tB + .05) }]; }),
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
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio SAY it in their talking paintings, a hop on Now; then cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd()), jump: [[k - .02, 26]] }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(nykEnd(), .25), jump: [[k + .06, 26]] }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(nykEnd(), .5), jump: [[k + .14, 26]] }) + logo(t); } },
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
