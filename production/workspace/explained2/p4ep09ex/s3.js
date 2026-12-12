// s3.js: P4 EP9 Explained: SIDE BY SIDE (the same 200 ml of water in a tall glass and a wide bowl: SAME VOLUME, DIFFERENT SHAPE (red
// traces); the two syringes after the push: the air plunger in (COMPRESSED), the water plunger where it was (NOT COMPRESSED); a bicycle tyre
// being pumped (HISS-HISS!): more air goes into a tyre already full of air, because air can be compressed), THE ANSWER (card 1, the air;
// the score: YOU +1, Basil +1), THE WORDS THAT EARN MARKS (the P3 Mark Sentence cards: Pip, Momo, Basil, Pip read them), THE CLOSE (tell someone at home, the key-word read-along, "Now you
// know!", the end-screen time). Then THE KEY-WORD SHELF (top right, under the score pill: the teacher, 29 Nov, for EP9 on: "remember to
// also placed the keywords on the top right corner. these are the spelling words found in the video and spelling bee"), the shot list
// (stageShots) and window.THUMB.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 35: the trio at a table with the tall glass and the wide bowl (the game stage)
function shotSideWide(t) { return bg("stage") + `<rect x="420" y="860" width="800" height="28" rx="10" fill="#C9A36B" stroke="${P.ink}" stroke-width="6"/><path d="M480 888 V1080 M1160 888 V1080" stroke="${P.ink}" stroke-width="12"/>`
  + TF(620, 862, .7, tallGlassE9(t, { fill: 1 })) + TF(990, 862, .7, bowlE9(t, { fill: 1 }))
  + stageCast("momo", 190, 1060, 380, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("pip", 1400, 1070, 350, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1720, 1080, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 })
  + chip(t, MK("sfirst") - .1, 820, 560, "first, the water", 46, "#fff"); }
// 36: side by side: the tall glass and the wide bowl, each with 200 ml: SAME VOLUME, DIFFERENT SHAPE (red traces round both)
function shotSameVol(t) { const a = MK("stall") - .2, b = MK("swide") - .2, sm = MK("same") - .2;
  return plainBackdrop({ c0: "#EEF9FF", c1: "#B9DDF2" }) + divider + TF(480, 930, 1.45, tallGlassE9(t, { fill: 1, trace: clamp((t - a) / .7), k: 1.45 })) + TF(1440, 900, 1.6, bowlE9(t, { fill: 1, trace: clamp((t - b) / .8), k: 1.6 }))
    + chip(t, a, 480, 1000, "tall glass: 200 mℓ", 46, "#fff", "#1D5E93") + chip(t, b, 1440, 1000, "wide bowl: 200 mℓ", 46, "#fff", "#1D5E93")
    + chip(t, sm, 1120, 380, "SAME VOLUME", 64) + chip(t, sm + .6, 1120, 510, "DIFFERENT SHAPE", 56, "#fff", "#9E1328"); }
// 37: side by side: the two syringes after the push: the air plunger in, the water plunger where it was (red traces on both plungers)
function shotAfterPush(t) { const a = MK("after") - .3, pu = eio(clamp((t - a) / 1.0)), tr = clamp((t - a - 1.0) / .6);
  return plainBackdrop({ c0: "#FFF6EC", c1: "#F2D2B4" }) + syrHand(t, 960, 420, 1.2, .9 * pu, { sealTrace: tr }) + syrHand(t, 960, 790, 1.2, 0, { water: true, sealTrace: tr })
    + chip(t, a + 1.0, 1700, 490, "COMPRESSED", 50) + chip(t, a + 1.2, 1690, 790, "NOT COMPRESSED", 42, "#fff", "#1D5E93")
    + chip(t, LA("s103") - .1, 860, 160, "after the push", 46, "#fff"); }
// 39: a bicycle tyre being pumped (HISS-HISS!): more air goes into a tyre already full of air: COMPRESSED AIR
function shotTyre(t) { const p = MK("pump") - .2, st = t > p ? .5 + .5 * Math.cos((t - p) * Math.PI * 1.6) : 1, W = [1180, 560], R = 330, PU = [520, 1020];
  const wheel = TF(W[0], W[1], 1, wheelE9(t, R, { trace: clamp((t - MK("full") + .2) / .8) })), v = window._E9V || [0, 0], vx = W[0] + v[0], vy = W[1] + v[1];
  const hose = `<path d="M${PU[0] + 30} ${PU[1] - 60} C${PU[0] + 220} ${PU[1] - 20} ${vx - 160} ${vy + 140} ${vx} ${vy + 30}" stroke="#2A2A30" stroke-width="16" fill="none" stroke-linecap="round"/>`;
  return plainBackdrop({ c0: "#F3FFEF", c1: "#C2E6B6" }) + `<rect x="0" y="1020" width="1920" height="60" fill="#B9A58A"/>` + wheel + hose + TF(PU[0], PU[1], 1.15, pumpE9(t, st))
    + sfxWord(t, p + .5, 340, 270, "HISS-HISS!", { size: 78, d: 1.1, rot: -6, col: "#BFF3FF" })
    + chip(t, MK("tyre") - .2, 1000, 130, "a tyre already full of air", 46, "#fff") + LAB(partTag(t, MK("full") + .2, 1640, 960, "COMPRESSED AIR", "more air goes in", "#C4170F", W[0] + R * .7, W[1] + R * .7, { size: 52 })); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "side", label: "WIDE: the trio at the tall glass and the wide bowl", render: (t) => shotSideWide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["same-volume"], scene: "side", label: "INSERT: SAME VOLUME (200 ml), DIFFERENT SHAPE (red traces round both)", render: (t) => shotSameVol(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["after-push"], scene: "side", label: "INSERT: the two syringes after the push: COMPRESSED vs NOT COMPRESSED (red traces on both plungers)", render: (t) => shotAfterPush(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: the water one didn't!",
    render: (t) => stageBG("vd3", [400, 720], 2.0, [960, 540], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFE3C8" opacity=".25"/>` + stageCast("momo", 700, 1430, 1250, t, { look: 2, achieved: true, poses: [[0, "pointing"], [LB("s104") + .1, "surprised"], [LB("s104") + .9, "sit"]] }) + say("s104", 1360, 240, t, { maxW: 720 }) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["tyre"], scene: "side", label: "INSERT: a bicycle tyre being pumped (HISS-HISS!), COMPRESSED AIR (label)", render: (t) => shotTyre(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: told you. Tyres! (arms crossed)",
    render: (t) => bg("daystage") + `<rect width="1920" height="1080" fill="#BFE6A8" opacity=".25"/>` + stageCast("basil", 1150, 1310, 1150, t, { flip: true, look: -2, poses: [[0, "pointing"], [W1("s106")[2].a - .1, "arms_crossed"]] }) + say("s106", 620, 260, t) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (air) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("one") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("aair")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["cards-result"], scene: "answer", label: "INSERT: cards 2 and 3 with their real result: WATER: NOT COMPRESSED",
    render: (t) => plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + chip(t, MK("acomp") - .3, 960, 140, "A GAS CAN BE COMPRESSED", 56)
      + TF(620, 560, .85, x2fixCard(t, 2, { note: ["WATER: NOT COMPRESSED", MK("akeeps") - .3, "#fff", "#1D5E93"] })) + TF(1300, 560, .85, x2fixCard(t, 3, { note: ["only the air goes in", MK("akeeps") + .2] })) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1040, 400, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("pip", 1360, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: water's not squishy after all! (oops)",
    render: (t) => sunburst(t) + stageCast("momo", 1240, 1430, 1250, t, { look: -2, poses: [[0, "sit"], [W1("a104")[1].a - .1, "oops"], [LB("a104") + .5, "sit"]] }) + say("a104", 600, 240, t, { maxW: 720 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["pip", "block"], scene: "answer", label: "CLOSE-UP: Pip taps the wooden block (TOK!)",
    render: (t) => { const k = MK("kept"); return bg("daystage") + `<rect x="120" y="880" width="700" height="30" rx="10" fill="#C9A36B" stroke="${P.ink}" stroke-width="6"/>` + TF(440, 882, 1.6, blockE8(200))
      + stageCast("pip", 1180, 1400, 1180, t, { flip: true, look: -3, poses: [[0, "sit"], [k - .25, "pointing"], [LB("a105") + .3, "sit"]] }) + sfxWord(t, k - .05, 480, 450, "TOK!", { size: 96, d: .8, rot: -8 }) + say("a105", 560, 220, t, { maxW: 720 }) + HUD(t); } },
];
/* ---------------------------------------------------------------- the words that earn marks: the P3 MARK SENTENCE cards ----------------------------------------------------------------
   (the teacher, 29 Nov, EP9: "i also do not like the latest 'Say it with me' layout. it looks so amazing and well presented while now is just a
   white sheets"; the picture: ../frames/e_mark_sentence.png; SERIES_FORMAT.md 7): ONE sentence a card in big type, "n of 4" top right, a cream card
   with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as they are read, a dotted rule and the footer, "Write it this way in your
   exam." under it; the reading buddy big in a coloured disc at the left says "Say it with me!" (a bubble), then reads the card (lib.js
   markCard: the words light up as the buddy says them). The reader rotates: Pip, Momo, Basil, Pip. One card a shot (each under 10 s). */
const MSC = [
  { say: "m102", id: "m103", who: "pip", keys: ["solid", "definite", "shape", "volume."], disc: "#F5B98A", bgc: "#2A2266", size: 68 },
  { say: "m102m", id: "m104", who: "momo", keys: ["liquid", "definite", "volume", "shape."], disc: "#F2A7B8", bgc: "#173F55", size: 58 },
  { say: "m102b", id: "m105", who: "basil", keys: ["gas", "definite", "shape", "volume."], disc: "#A8DDB0", bgc: "#4A1F4F", size: 68 },
  { say: "m102p", id: "m106", who: "pip", keys: ["gas"], disc: "#F5B98A", bgc: "#1E3A6E", size: 76 }];
const msT0 = (i) => i === 0 ? SCN.words.t0 : gapCut(MSC[i - 1].id, MSC[i].say);
function msShot(t, i) { const m = MSC[i], S = TL.lines[m.say], R = TL.lines[m.id], t0 = msT0(i);
  const deco = `<rect width="1920" height="1080" fill="${m.bgc}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
  const poses = [[0, "sit"], [S.end + .1, "pointing"], [R.t - .12, "sit"]];
  return deco + `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>`
    + stageCast(m.who, 300, 930, 470, t, { poses, jump: [[S.t - .1, 20]] })
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, n: `${i + 1} of ${MSC.length}`, t0: t0 + .1, x: 640, y: 210, w: 1120, size: m.size, footer: "Primary 4 Science · Cycles · Matter: states of matter" }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#E4DEFF", { w: 600 })) + say(m.say, 330, 330, t, { size: 44 }) + HUD(t); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Solid", "Liquid", "Gas", "Definite shape", "Definite volume"];   /* script.py KEYWORDS */
const kslug = (w) => w.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  /* 46-49 CARD: the four MARK SENTENCE cards, one a shot (Pip, Momo, Basil, Pip read them) */
  ...MSC.map((m, i) => ({ t0: msT0(i), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: "words", label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${m.who}`, render: (t) => msShot(t, i) })),
  /* 51 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => deskWide(t, { bp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], mp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], pp: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + logo(t) },
  /* the read-along: the key-word SHELF itself comes to the centre and grows (lib.js shelf, window.KWRC); two shots (1-2, then the trio closer for 3-4 and Well done!) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 250, 1060, 320, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1670, 1060, 320, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_liquid", "hk_gas"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, 5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#8B5CF6"/>`).join("")}</g>`
      + stageCast("momo", 380, 1410, 680, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1410, 660, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1530, 1410, 680, t, { flip: true, poses: [[0, "sit"]] })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 705, 92, P.sun, clamp((t - LA("h864") + .1) / .18)) : "") + logo(t) },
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

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ---------------------------------------------------------------- */
// lib.js shelf(): top right, under the score pill; sun-yellow pills stacking downwards. Each key word pops LARGE where it is said (o.at: the
// spot the shot keeps free for it, no dimming), with the "term" chime (sound_cues.js), holds KWHOLD = 2.0 s, then flies to the shelf. The
// shelf slides aside in the cold open (scene hook), the lock-in, the picks and the words card (SHELF_HIDE), and in every MOVE and full-frame
// CARD shot and the answer cards (SHELF_AWAY below); in the read-along (scene kwrecap) the shelf itself comes to the centre (window.KWRC).
// The words: EXACTLY the 9B spelling list (TheOneApp spell-words.js 9B: solid, liquid, gas, definite shape, definite volume; the coordinator, 29 Nov: a key word that is not in the spelling list gets no pill), spelt the same; = script.py KEYWORDS (the read-along).
[["SOLID", "solid", { at: [400, 870], size: 70 }], ["LIQUID", "liquid", { at: [960, 870], size: 70 }], ["GAS", "gas", { at: [1520, 870], size: 70 }], ["DEFINITE SHAPE", "kwds", { at: [540, 905], size: 72 }], ["DEFINITE VOLUME", "kwdv", { at: [1400, 905], size: 72 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_solid", "hk_liquid", "hk_gas", "hk_definite_shape", "hk_definite_volume");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 200, gap: 96, max: 1.6 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail: see thumb.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
