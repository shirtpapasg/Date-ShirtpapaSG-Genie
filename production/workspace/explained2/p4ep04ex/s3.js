// s3.js: P4 EP4 Explained: SIDE BY SIDE (woody vs non-woody stems; climber vs creeper; storage roots: zoom + red trace + label; the big
// idea), THE ANSWER (card 2, the green stem; the real jobs of cards 1 and 3; a cactus IS a plant; the score), THE WORDS THAT EARN MARKS
// (Basil reads), THE CLOSE (tell someone at home, the key-word read-along, "Now you know!", the end-screen time). Then the shot list is
// assembled (stageShots) and window.THUMB (the thumbnail) is defined.

/* ---------------------------------------------------------------- the void deck garden ---------------------------------------------------------------- */
const GD = { trunk: [250, 930, .74], mint: [700, 930, .78], pole: [1080, 930, .9], box: [1290, 940, .62] };
function gardenWorld(t, o = {}) { let s = `<defs><linearGradient id="gdSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FD3F5"/><stop offset="1" stop-color="#DDF3FF"/></linearGradient></defs><rect x="-700" y="-400" width="3400" height="1900" fill="url(#gdSky)"/>`;
  s += `<rect x="-700" y="560" width="3400" height="140" fill="#9AD07A"/>` + [...Array(12)].map((_, i) => `<ellipse cx="${i * 260 - 60}" cy="590" rx="190" ry="90" fill="#6DB548" opacity=".8"/>`).join("");
  s += `<rect x="1500" y="250" width="700" height="420" fill="#EFE6D6" stroke="#CFC3AD" stroke-width="5"/><rect x="1560" y="300" width="560" height="60" fill="#D9CDB8"/>`;   // the void deck block behind
  s += `<rect x="-700" y="690" width="3400" height="900" fill="#B7DE8A"/><path d="M-700 690 H2700" stroke="#8CBF5E" stroke-width="6"/>`;
  for (let i = 0; i < 40; i++) s += `<path d="M${n2(hash(i, 3) * 2200 - 150)} ${n2(720 + hash(i, 5) * 520)} l6 -18 l6 18" stroke="#7DB24E" stroke-width="4" fill="none"/>`;
  s += `<path d="M${GD.trunk[0] - 30} 300 Q${GD.trunk[0] - 160} 220 ${GD.trunk[0] - 300} 200 M${GD.trunk[0] + 30} 290 Q${GD.trunk[0] + 180} 210 ${GD.trunk[0] + 330} 190" stroke="#6E4628" stroke-width="34" fill="none" stroke-linecap="round"/>`;
  s += TF(GD.trunk[0], GD.trunk[1], GD.trunk[2], rainTrunk()) + `<ellipse cx="${GD.trunk[0] + 40}" cy="140" rx="560" ry="170" fill="#3F8F2E" stroke="#2F6B22" stroke-width="6"/><ellipse cx="${GD.trunk[0] - 220}" cy="190" rx="250" ry="110" fill="#4FA23A"/><ellipse cx="${GD.trunk[0] + 320}" cy="180" rx="280" ry="110" fill="#4FA23A"/><ellipse cx="${GD.trunk[0] + 40}" cy="90" rx="320" ry="110" fill="#5DB548"/>`;
  s += TF(GD.mint[0], GD.mint[1], GD.mint[2], mintPot(t)) + TF(GD.pole[0], GD.pole[1], GD.pole[2], peaPole(t)) + TF(GD.box[0], GD.box[1], GD.box[2], planterBox(t, { open: o.open || 0 }));
  return s; }
const gardenAt = (t, z, wx, wy, sx = 960, sy = 540, o = {}) => `<g data-layer="bg"${o.blur ? ` filter="url(#stB${o.blur})"` : ""}><g transform="translate(${n2(sx - z * wx)} ${n2(sy - z * wy)}) scale(${n2(z)})">${gardenWorld(t, o)}</g></g>`;
const gardenCU = (t, who, x, y, h, o = {}) => gardenAt(t, 1.9, o.wx || 900, 620, 960, 540, { blur: 4 }) + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });
// 42: the rain tree's trunk: WOODY STEM (a red trace up the bark)
function shotTrunk(t) { const K = 1.15, X = 860, Y = 1110, u = clamp((t - MK("woody") + .2) / 1.3);
  return gardenAt(t, 2.6, 1500, 620, 960, 540, { blur: 8 }) + TF(X, Y, K, rainTrunk() + redTrace(trunkLeftEdge, u, 12, K)) + LAB(partTag(t, MK("woody") - .1, 1440, 520, "WOODY STEM", "hard and strong", "#8A4F12", X - K * TRUNK_W * .5, 520)) + kwChip(t, MK("woody") + .3, 1440, 360); }
// 43: side by side: WOODY STEM (the rain tree) vs NON-WOODY STEM (mint: soft, green, bends; a red trace on one stem)
function shotWoodyMint(t) { const u = clamp((t - MK("nonwoody") + .2) / 1.0), mK = 1.25, bend = 40 + 26 * Math.sin(t * 1.6 + 0);
  return plainBackdrop({ c0: "#F3FBEA", c1: "#D2E9BC" }) + divider + `<clipPath id="wmL"><rect x="0" y="0" width="958" height="1080"/></clipPath><g clip-path="url(#wmL)">${TF(480, 1080, .9, rainTrunk())}</g>`
    + TF(1440, 1010, mK, mintPot(t) + redTrace(mintStem(0, 360, bend), u, 10, mK))
    + LAB(TF(480, 960, 1, tpill(0, 0, "WOODY STEM", 52, "#fff", "#8A4F12", { w: 700 }))) + chip(t, MK("nonwoody") - .1, 1440, 200, "NON-WOODY STEM", 52, "#fff", "#2E7D1F")
    + chip(t, MK("bends") - .2, 1440, 300, "soft, green, bends", 40, "#fff"); }
// 46: CLIMBER: the butterfly pea's stem coils round the pole (a red trace along the coil)
function shotClimber(t) { const K = 1.3, u = clamp((t - MK("coils") + .3) / 1.6);
  return plainBackdrop({ c0: "#EEF6FF", c1: "#C6DDF2" }) + TF(760, 1060, K, peaPole(t) + redTrace(coilD(), u, 10, K)) + LAB(partTag(t, MK("climber") - .1, 1440, 560, "CLIMBER", "its stem coils around the pole", "#C4170F", 760 + 44 * K, 1060 - 300 * K)) + kwChip(t, MK("climber") + .3, 1440, 400); }
// 47: the climber's leaves up in the sun (lit): higher up, more light
function shotSun(t) { const K = 1.55;
  return `<defs><radialGradient id="snG" cx=".85" cy=".1" r=".9"><stop offset="0" stop-color="#FFF4B0"/><stop offset=".4" stop-color="#BFE7FF"/><stop offset="1" stop-color="#8FC8EE"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#snG)"/>`
    + `<g transform="translate(1700 130)">${[...Array(12)].map((_, i) => `<path d="M${n2(120 * Math.cos(i * Math.PI / 6 + t * .3))} ${n2(120 * Math.sin(i * Math.PI / 6 + t * .3))} L${n2(190 * Math.cos(i * Math.PI / 6 + t * .3))} ${n2(190 * Math.sin(i * Math.PI / 6 + t * .3))}" stroke="#FFC93A" stroke-width="14" stroke-linecap="round"/>`).join("")}<circle r="96" fill="#FFD24A" stroke="#E89A1A" stroke-width="8"/></g>`
    + TF(880, 1640, K, peaPole(t, { sun: 1 })) + chip(t, MK("light") - .3, 760, 140, "climbs higher to get enough light", 46, "#fff") + chip(t, MK("light") + .5, 760, 250, "to make food", 46); }
// 49: CREEPER: the sweet potato plant creeps along the ground (a red trace along the trailing stem)
function shotCreeper(t) { const K = 1.75, u = clamp((t - MK("creeps") + .3) / 1.6);
  return plainBackdrop({ c0: "#FAF4E6", c1: "#E5D6B4" }) + `<rect y="770" width="1920" height="310" fill="#C9A46A"/><path d="M0 770 H1920" stroke="#8E6234" stroke-width="6"/>` + TF(170, 790, K, creeperPlant(t) + redTrace(creepD(), u, 10, K))
    + LAB(partTag(t, MK("creeper") - .1, 960, 940, "CREEPER", "creeps along the ground", "#C4170F", 170 + K * 450, 790 - 16)) + kwChip(t, MK("creeper") + .3, 960, 160); }
// 50: side by side: CLIMBER vs CREEPER
function shotClimbCreep(t) { return plainBackdrop({ c0: "#F4ECFF", c1: "#D5C6EE" }) + divider + TF(480, 1010, .9, peaPole(t)) + `<rect x="962" y="820" width="958" height="260" fill="#C9A46A"/>` + TF(1010, 840, .95, creeperPlant(t))
  + LAB(TF(700, 200, 1, tpill(0, 0, "CLIMBER", 52, "#fff", P.ink, { w: 700 }))) + LAB(TF(1440, 200, 1, tpill(0, 0, "CREEPER", 52, "#fff", P.ink, { w: 700 })))
  + chip(t, LA("s111") + .6, 1440, 320, "spreads its leaves to the light", 36, "#fff"); }
// 53: STORAGE ROOT: the sweet potato under the soil, thin roots growing out of it (a red trace round it)
function shotStorage(t) { const K = 2.3, X = 520, Y = 560, u = clamp((t - MK("sroot") + .2) / 1.2);
  return `<rect width="1920" height="1080" fill="url(#soilG)"/><rect width="1920" height="170" fill="#BFE7FF"/><path d="M0 170 H1920" stroke="${INK4}" stroke-width="6"/>` + [...Array(40)].map((_, i) => `<circle cx="${n2(hash(i, 3) * 1920)}" cy="${n2(200 + hash(i, 7) * 880)}" r="${n2(6 + 12 * hash(i, 9))}" fill="#5E3E26" opacity=".6"/>`).join("")
    + `<path d="M${X - 60 * K} ${Y} Q${X - 90 * K} 300 ${X - 120 * K} 170" stroke="#7A2E4A" stroke-width="16" fill="none"/>` + TF(X - 140 * K, 150, 1.2, heartLeaf()) + TF(X - 70 * K, 160, 1.1, heartLeaf(), 30)
    + TF(X, Y, K, sweetPotato() + redTrace(spotOutline(), u, 11, K)) + LAB(partTag(t, MK("sroot") - .1, 1500, 760, "STORAGE ROOT", "stores food", "#C4170F", X + K * 200, Y + K * 50)) + kwChip(t, MK("sroot") + .3, 1500, 600)
    + chip(t, MK("stored") - .2, 1300, 960, "food made by the leaves is stored here", 38, "#fff"); }
// 54: side by side: the sweet potato and a carrot, both STORAGE ROOTS (leafy tops on)
function shotTwoRoots(t) { return plainBackdrop({ c0: "#FFF6E8", c1: "#F0D9B4" }) + divider + TF(200, 660, 1.6, `<path d="M-20 0 Q-30 -120 10 -220" stroke="#7A2E4A" stroke-width="8" fill="none"/>` + TF(10, -220, .9, heartLeaf()) + TF(-30, -150, .8, heartLeaf(), -40) + sweetPotato())
  + TF(1440, 420, 1.3, carrotE4()) + LAB(TF(480, 900, 1, tpill(0, 0, "sweet potato", 46, "#fff", P.ink, { w: 700 }))) + LAB(TF(1440, 960, 1, tpill(0, 0, "carrot", 46, "#fff", P.ink, { w: 700 })))
  + chip(t, MK("carrot") - .3, 960, 110, "BOTH ARE STORAGE ROOTS", 54); }
// 56: the big idea: five plants in a row, each part suited to where it lives
function shotBigIdea(t) { const it = [[200, "dry places", (k) => TF(0, 0, .75 * k, cactusE4(t, {}))], [570, "tall and strong", (k) => TF(0, 0, .45 * k, rainTrunk())], [940, "climbs to the light", (k) => TF(0, 0, .52 * k, peaPole(t))], [1330, "spreads to the light", (k) => TF(-180, -20, .4 * k, creeperPlant(t))], [1720, "stores food", (k) => TF(-150, -80, k, sweetPotato())]];
  let s = plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" });
  it.forEach(([x, lab, f], i) => { const k = spring(t, LA("s117") + .3 * i, .45); if (k < .02) return; s += TF(x, 790, 1, f(k)) + LAB(TF(x, 880, k, tpill(0, 0, lab, 34, "#fff", P.ink, { w: 700 }))); });
  return s + chip(t, MK("envs") - .4, 960, 140, "different parts for different environments", 50); }

const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "WIDE", subj: ["garden"], scene: "side", label: "WIDE: the void deck garden: the rain tree, a mint pot, a pole, a planter box", render: (t) => gardenAt(t, 1.0, 960, 540) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: plants, line up! (pointing)", render: (t) => gardenCU(t, "basil", 1300, 1320, 1150, { flip: true, look: -2, poses: [[0, "sit"], [LB("s102") + .05, "pointing"]] }) + say("s102", 640, 260, t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["trunk"], scene: "side", label: "INSERT: the rain tree's trunk: WOODY STEM (red trace up the bark)", render: (t) => shotTrunk(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["woody-vs-mint"], scene: "side", label: "INSERT: side by side: WOODY STEM vs NON-WOODY STEM (red trace on the mint)", render: (t) => shotWoodyMint(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: trees and shrubs are woody!", render: (t) => gardenCU(t, "momo", 1240, 1430, 1250, { look: -2, wx: 700 }) + say("s105", 1300, 200, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "WIDE", subj: ["pole-and-box"], scene: "side", label: "WIDE: the pole and the planter box side by side", render: (t) => gardenAt(t, 1.45, 1330, 640) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["climber"], scene: "side", label: "INSERT: CLIMBER (red trace along the stem coiling round the pole)", render: (t) => shotClimber(t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["climber-sun"], scene: "side", label: "INSERT: the climber's leaves up in the sun (lit)", render: (t) => shotSun(t) + HUD(t) },
  { t0: gapCut("s108", "s109"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: this one lies on the ground?", render: (t) => gardenCU(t, "pip", 1260, 1350, 1200, { flip: true, look: -2, wx: 1500, poses: [[0, "sit"], [LB("s109") + .05, "thinking"]] }) + say("s109", 640, 220, t) + HUD(t) },
  { t0: gapCut("s109", "s110"), kind: "INS", subj: ["creeper"], scene: "side", label: "INSERT: CREEPER (red trace along the trailing stem)", render: (t) => shotCreeper(t) + HUD(t) },
  { t0: gapCut("s110", "s111"), kind: "INS", subj: ["climber-vs-creeper"], scene: "side", label: "INSERT: side by side: CLIMBER vs CREEPER", render: (t) => shotClimbCreep(t) + HUD(t) },
  { t0: gapCut("s111", "s112"), kind: "WIDE", subj: ["planter"], scene: "side", label: "WIDE: the planter box opens like a window (SHHHK!)",
    render: (t) => gardenAt(t, 1.6, 1570, 720, 960, 540, { open: clamp((t - MK("open")) / .5) }) + sfxWord(t, MK("open") + .05, 1500, 230, "SHHHK!", { size: 92, d: .8, rot: 6 }) + HUD(t) },
  { t0: gapCut("s112", "s113", .8), kind: "CU", subj: ["momo"], scene: "side", label: "CLOSE-UP: Momo: snack time! (cheer, then paws down)", render: (t) => gardenCU(t, "momo", 1240, 1430, 1250, { look: -2, wx: 1500, achieved: true, poses: [[0, "sit"], [LB("s113") + .05, "cheer"], [LB("s113") + 1.3, "sit"]] }) + say("s113", 1300, 200, t) + HUD(t) },
  { t0: gapCut("s113", "s114"), kind: "INS", subj: ["storage-root"], scene: "side", label: "INSERT: STORAGE ROOT (red trace round the sweet potato, thin roots)", render: (t) => shotStorage(t) + HUD(t) },
  { t0: gapCut("s114", "s115"), kind: "INS", subj: ["two-roots"], scene: "side", label: "INSERT: side by side: SWEET POTATO and CARROT, both STORAGE ROOTS", render: (t) => shotTwoRoots(t) + HUD(t) },
  { t0: gapCut("s115", "s116"), kind: "CU", subj: ["basil"], scene: "side", label: "CLOSE-UP: Basil: roots don't MAKE food... but they store it!", render: (t) => gardenCU(t, "basil", 1300, 1320, 1150, { flip: true, look: -2, wx: 1500 }) + say("s116", 640, 220, t) + HUD(t) },
  { t0: gapCut("s116", "s117"), kind: "INS", subj: ["big-idea"], scene: "side", label: "INSERT: the big idea: cactus, rain tree, climber, creeper, sweet potato", render: (t) => shotBigIdea(t) + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
function shotJobs(t) { return bg("daystage") + stageQ(t, "Their real jobs") + TF(560, 520, .85, x2fixCard(t, 1)) + TF(1360, 520, .85, x2fixCard(t, 3))
  + chip(t, LA("a102") - .1, 560, 900, "leaves that save water", 44, "#fff") + chip(t, MK("roots") - .2, 1360, 900, "take in water", 44, "#fff"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (green stem) lights up",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("two") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("two")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["cards-jobs"], scene: "answer", label: "INSERT: cards 1 and 3, each with its real job", render: (t) => shotJobs(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "answer", label: "WIDE: the cactus on the Help Desk, no plastic leaves, the trio beside it",
    render: (t) => worldW(t, [1, 960, 540], ["basil", "momo", "pip"], { leaves: false }) + chip(t, LA("a103") + 1.3, 960, 250, "A CACTUS IS A PLANT: it makes its own food", 46) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: next time, I'm looking for green!", render: (t) => sunburst(t) + stageCast("momo", 1240, 1430, 1250, t, { poses: [[0, "sit"]], look: -2 }) + say("a105", 640, 200, t) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: I'll check what the roots really do (oops)",
    render: (t) => bg("stage") + stageCast("basil", 700, 1310, 1150, t, { flip: false, poses: [[0, "sit"], [LB("a106") + .05, "oops"]], look: 2 }) + say("a106", 1350, 200, t) + HUD(t) },
];
/* ---------------------------------------------------------------- the words that earn marks ---------------------------------------------------------------- */
const WSENT = ["m103", "m104", "m105", "m106"];
function wordsCard(t, x, y, k) { const w = 1180, fs = 41, lh = 53, lines = WSENT.map((id) => wrap(TL.lines[id].text, fs, w - 110, 700, "Atkinson Hyperlegible"));
  const hgt = 120 + lines.reduce((a, l) => a + l.length * lh + 26, 0) + 50, top = -hgt / 2;
  let s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="${top}" width="${w}" height="${hgt}" rx="34" fill="#FFF8EA" stroke="${P.ink}" stroke-width="7"/></g>` + T(0, top + 70, "THE WORDS THAT EARN MARKS", 48, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  let yy = top + 150; lines.forEach((ls, i) => { const id = WSENT[i], L = TL.lines[id], on = t >= L.t - .1, cur = t >= L.t - .1 && t <= L.end + .4;
    if (cur) s += `<rect x="${-w / 2 + 24}" y="${yy - 42}" width="${w - 48}" height="${ls.length * lh + 16}" rx="16" fill="${P.sun}" opacity=".35"/>`;
    ls.forEach((l, j) => { s += T(-w / 2 + 50, yy + j * lh, l, fs, on ? P.ink : "#8A84A6", { a: "start", w: 700, read: true }); }); yy += ls.length * lh + 26; });
  s += T(0, top + hgt - 22, "Primary 4 Science · Systems · Plant System: why plant parts look different", 24, "#6E6890", { w: 600 });
  return TF(x, y, k, s); }
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Spine-like leaves", "Woody stem", "Climbers", "Storage roots"];   /* script.py KEYWORDS */
const kslug = (w) => w.toLowerCase().replace(/[^a-z]+/g, "_").replace(/^_|_$/g, "");
function kwBoard(t, y0) { let s = ""; KWS.forEach((w, i) => { const L = TL.lines["hk_" + kslug(w)], lit = L && t >= L.t - .05, cur = L && t >= L.t - .05 && t < L.t + 2.2;
  s += TF(960, y0 + i * 120, cur ? 1.12 : 1, tpill(0, 0, w.toUpperCase(), 58, lit ? P.sun : "#4A4380", lit ? P.ink : "#CFC8F0", { w: 700 })); }); return LAB(s); }
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// 60 fps re-render, 4 Dec 2026 (the 3 Dec rule: a buddy never speaks without a moving mouth; as P5 EP7): the trio SAY "Now you know!" (u1305)
// in their talking paintings (a hop on "Now"); the cheer bursts start when the chant ends (the cheer paintings have no lip-sync mouth)
const nykEnd = () => TL.lines.u1305.end;   // the last word ends
const SH_END = () => [
  /* 63 CARD (the words open on the card): Basil big at the left, the card at the right */
  { t0: SCN.words.t0, kind: "CARD", subj: ["words", "basil"], scene: "words", label: "CARD: the words that earn marks, Basil at the left",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1200, 540, .9)) + stageCast("basil", 420, 1260, 720, t, { poses: [[0, "sit"], ...waveOnce(LB("m102") + .05)] }) + say("m102", 420, 300, t) + logo(t) },
  { t0: gapCut("m102", "m103"), kind: "INS", subj: ["words-1", "basil"], scene: "words", label: "INSERT: sentence 1, close (Basil reading, lower left)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1170, 600, 1.12)) + stageCast("basil", 310, 1330, 560, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m103", "m104"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "words", label: "MEDIUM: the trio say it along; sentence 2",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 960, 400, .78)) + stageCast("momo", 400, 1140, 340, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 340, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m104", "m105"), kind: "INS", subj: ["words-3", "basil"], scene: "words", label: "INSERT: sentence 3, close (Basil at the right)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 750, 600, 1.12)) + stageCast("basil", 1620, 1330, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m105", "m106"), kind: "MED", subj: ["basil", "momo", "pip", "w4"], scene: "words", label: "MEDIUM: the trio say it along; sentence 4",
    render: (t) => sunburst(t) + LAB(wordsCard(t, 960, 400, .78)) + stageCast("momo", 400, 1140, 340, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 330, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 340, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  /* 68 WIDE: tell someone at home (the trio wave: 2-3 swings, then paws down) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + homeCast(t) + logo(t) },
  /* the read-along: two shots (the key words, then the trio closer saying them) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + kwBoard(t, 280) + stageCast("momo", 300, 1060, 330, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1060, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_woody_stem", "hk_climbers"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, Well done!)",
    render: (t) => sunburst(t) + kwBoard(t, 120) + stageCast("momo", 380, 1330, 760, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1490, 1330, 760, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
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
  s += CAM(deskW(t) + deskCactus(t, {}), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)], look: -4 }); }
  return s; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail (P3 style: one big object, 2-3 words, the P4 Science chip): window.THUMB() draws it into the page (1920x1080; saved at 1280x720) */
window.THUMB = () => { const z = { X: 1290, Y: 1120, K: 2.0 }, a = AREOLES[SLA], ax = z.X + z.K * a[0], ay = z.Y + z.K * a[1];
  const s = `<defs><radialGradient id="thG" cx=".66" cy=".5" r=".75"><stop offset="0" stop-color="#FFE7A8"/><stop offset=".55" stop-color="#F2B35E"/><stop offset="1" stop-color="#C46A2A"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#thG)"/>`
  + `<ellipse cx="1290" cy="520" rx="640" ry="460" fill="#FFF6D0" opacity=".45" filter="url(#b60)"/>` + TF(z.X, z.Y, z.K, cactusE4(0, { spineHi: .7 })) + redTrace(circD(ax, ay, 120), 1, 14)
  + TF(470, 380, 1, `<g transform="rotate(-6)">${T(0, 0, "CACTUS", 200, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="44" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "CACTUS", 200, "#fff", { ls: 6 })}</g>`)
  + TF(490, 610, 1, `<g transform="rotate(-6)">${T(0, 0, "LEAVES?!", 200, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="44" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "LEAVES?!", 200, "#7CE05A", { ls: 6 })}</g>`)
  + TF(330, 830, 1, tpill(0, 0, "P4 Science", 56, "#fff", P.ink, { w: 700 })) + TF(60, 60, 1.6, logo(0, 0, 0, 1));
  document.getElementById("dyn").innerHTML = s; };
