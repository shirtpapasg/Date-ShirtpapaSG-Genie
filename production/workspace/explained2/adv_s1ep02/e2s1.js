// e2s1.js: TheOneApp, ADVENTURE S1 EP2 "The Nature Trail Mix-Up" (2 Dec 2026): THE SETS, THE COLD OPEN, THE TITLE and ACT 1 "Green Means
// Plant?" (9:00 A.M.), line for line from the full script v1 (vault Plans/videos/Adventure/s1_ep02_script.md). Staged shots (../kit/stage.js);
// cuts only in the gaps between lines; nothing frozen; comic sound-words in the air; every wrong sign carries its orange ? from its first
// frame (the review note), GLITCH's rules their big ? from the counter-example (advbase.js, EP_RULES below). WALK shots (the cut-out
// puppet walk) are shots of their own: the style changes only on a cut.
window.CLOCKPILL = "TRAIL WALK AT 4:00 P.M.";
window.DEFSET = "gd";
window.EP_RULES = () => [
  { id: "r1", txt: "RULE 1 · GREEN = PLANT", q: RQ("c10"), beat: MK("coin1"), right: "COMPARE SAME AND DIFFERENT" },
  { id: "r2", txt: "RULE 2 · ONE THING THE SAME = SAME GROUP", q: RQ("a102"), beat: MK("coin1"), right: "COMPARE SAME AND DIFFERENT" },
  { id: "r3", txt: "RULE 3 · IT GROWS FROM THE GROUND = PLANT", q: RQ("b03"), beat: LA("a226") + .5, right: "THE MUSHROOM IS A FUNGUS" },
  { id: "r4", txt: "RULE 4 · IF I CANNOT SEE IT, IT IS NOT THERE", q: RQ("d02"), beat: MK("coin3"), right: "SOME LIVING THINGS ARE TOO TINY TO SEE" },
];
/* ================================================================ THE TRAIL (gardenv2) ================================================================ */
// where the log is: by the pond -> in the sun (GLITCH, after a134) -> in the shade under the rain tree (the MUSIC ONLY carry, mont2)
const logAt = (t) => t < LB("a134") ? "pond" : t < MK("mont2") + 3.2 ? "sun" : "shade";
const signsWrong = (t) => t < MK("mont1") + 4;                 // GLITCH's trail signs until the trio fix them in the re-sort montage
const gdLogDry = (t) => logAt(t) === "sun" ? clamp((t - LB("a134")) / 3) : t < MK("mont2") + 5 ? .6 : 0;
const soilSignOn = (t) => t >= MK("riip") && t < MK("mont3") + 4.6;  // NOTHING LIVING HERE on the soil bed (act break 2 to the crate montage)
const mapFour = (t) => t >= MK("mont4") + 1.6;
function gdTrail(t, o = {}) { let s = "";
  s += TF(960, 380, .78, trailBanner());
  s += TF(1640, 960, .74, rainTree(t));
  if (!o.nopond) s += TF(380, 1010, .9, pondP(t)); s += TF(110, 960, .5, hibiscus(t));
  s += TF(1180, 930, .5, leafyPlant(t)) + TF(1180 + 30, 930 - 120, .32, grasshopper(t, { flip: true }));
  s += TF(1420, 960, .5, redLeafPlant(t));
  s += TF(840, 905, .55, trailMap(t, { four: mapFour(t), q: !mapFour(t) }));
  const la = logAt(t), lx = la === "pond" ? 640 : la === "sun" ? 1000 : 1500, ly = la === "shade" ? 985 : 990;
  if (!o.nolog) s += TF(lx, ly, .62, logP(t, { dry: gdLogDry(t) }));
  if (signsWrong(t)) { s += TF(1180, 900, .5, trailSign(t, "PLANT", "#2FA84F", { q: 1, qk: .7 })) + TF(1420, 990, .5, trailSign(t, "NOT A PLANT", "#E36A12", { q: 1, qk: .7 })) + TF(380, 975, .5, trailSign(t, "NOTHING LIVING HERE", "#9AA0A8", { q: 1, qk: .7 })); }
  if (la !== "shade" && t < LA("a226")) s += TF(lx + 120, ly - 10, .45, trailSign(t, la === "sun" ? "PLANT · NEEDS SUN" : "PLANT", "#2FA84F", { q: 1, qk: .7 }));
  if (o.soil || soilSignOn(t)) s += TF(1240, 1030, .6, `<rect x="-200" y="-40" width="400" height="60" rx="14" fill="#6E4A2E" ${OL(6)}/>`) + (soilSignOn(t) ? TF(1240, 1000, .5, trailSign(t, "NOTHING LIVING HERE", "#9AA0A8", { q: 1, qk: .7 })) : "");
  s += TF(240, 1060, .5, arrowSign("TRAIL", 1));
  return s; }
// the void deck (Uncle Lim's stone table)
function vdLim(t, o = {}) { return TF(980, 900, .7, stoneTable()) + TF(980, 900 - .7 * 196, .7 * .5, kopiRow(t, { chip: 1 })); }
window.SETPROPS = { gd: (t, o) => gdTrail(t, o || {}), vd: (t, o) => vdLim(t, o || {}) };
const GDP = { M: 560, P: 860, B: 1160, G: 1500, Y: 1040, H: 340, GH: 220 };
// the trail WIDE with the cast (o.only, o.poses, o.flip, o.g)
function gdWorld(t, c, o = {}) { const on = (w) => !o.only || o.only.includes(w), P_ = o.poses || {}, F = o.flip || {};
  let s = setBG(t, "gd", c, { blur: o.blur, props: () => gdTrail(t, o) });
  if (on("momo")) s += budW(c, "momo", o.mx || GDP.M, GDP.Y, GDP.H, t, { poses: P_.momo || [[0, "sit"]], flip: F.momo, look: 3, ...(o.mo || {}) });
  if (on("pip")) s += budW(c, "pip", o.px || GDP.P, GDP.Y + 4, GDP.H * .97, t, { poses: P_.pip || [[0, "sit"]], flip: F.pip, ...(o.po || {}) });
  if (on("basil")) s += budW(c, "basil", o.bx || GDP.B, GDP.Y, GDP.H, t, { poses: P_.basil || [[0, "sit"]], flip: F.basil === undefined ? true : F.basil, look: -3, ...(o.bo || {}) });
  if (on("glitch")) s += g3W(c, o.gx || GDP.G, GDP.Y, GDP.GH, t, { flip: true, ...(o.g || {}) });
  return s + (o.over || ""); }
const gdCU = (t, wx, wy = 760, z = 2.0, blur = 6, o = {}) => setCU(t, "gd", wx, wy, z, blur, o);
const vdCU = (t, wx, wy = 760, z = 2.0, blur = 6) => setCU(t, "vd", wx, wy, z, blur);

/* ================================================================ THE COLD OPEN ================================================================ */
// Basil in the flower pot: the pot's back, Basil (his plain painting, sitting low), the pot's front, the chest sign with its orange ?
function basilPot(t, x, y, k, o = {}) { return TF(x, y, k, bigPotBack()) + stageCast("basil", x, y - 150 * k, 760 * k, t, { poses: o.poses || [[0, "surprised"]], look: o.look || 0, flip: o.flip, ...(o.co || {}) })
  + TF(x, y, k, bigPotFront()) + (o.sign === false ? "" : TF(x + 10 * k, y - 330 * k, k * .8, chestSign(t, { qk: o.qk || .75 }))); }
const hookWords = (t) => slamV2("IS BASIL", 150, 100, "#fff", clamp((t + .3) / .3), 1380) + slamV2("A PLANT?", 290, 130, P.sun, clamp((t + .2) / .3), 1380);
const SH_COLD = () => [
  { t0: 0, kind: "INS", subj: ["basil-pot"], scene: "cold", label: "INSERT (0:00, the hook): Basil sits in a flower pot, a sign PLANT · WATER DAILY on his chest (its orange ? from frame 0); a watering can sprinkles his head; IS BASIL A PLANT? and SPLOOSH! in frame 0",
    render: (t) => gdCU(t, 400, 820, 2.2, 6) + basilPot(t, 760, 1080, 1.0, { poses: [[0, "surprised"]] }) + TF(1060, 260, 1.0, sprinkle(t)) + hookWords(t) + SFX(t, -.1, 1240, 620, "SPLOOSH!", { size: 92, d: 1.3, rot: 8 }) },
  { t0: CB("c01"), kind: "TWO", subj: ["momo", "pip"], scene: "cold", label: "TWO-SHOT: Momo and Pip stare: Why is Basil sitting in a flower pot?",
    render: (t) => gdCU(t, 700, 800, 1.6, 4) + `<g data-lab="1">${T(960, 84, "IS BASIL A PLANT?", 56, P.sun, { ls: 2, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>` + basilPot(t, 960, 1090, .55, { sign: true, qk: .9 }) + stageCast("momo", 420, 1210, 760, t, { look: 5, poses: [[0, "surprised"]] }) + stageCast("pip", 1530, 1210, 740, t, { flip: true, look: -5, poses: [[0, "thinking"]] }) },
  { t0: CB("c02"), kind: "CU", subj: ["basil"], scene: "cold", label: "CLOSE-UP: Basil, dripping (DRIP.): Leave it to the expert! ...Actually, I have no idea.",
    render: (t) => gdCU(t, 500, 760, 2.2, 6) + TF(960, 1300, 1.25, bigPotBack()) + stageCast("basil", 960, 1250, 1150, t, { poses: [[0, "arms_crossed"], [MK("drip") - .2, "worried"]] }) + TF(960, 1300, 1.25, bigPotFront())
      + [0, 1, 2].map((i) => { const u = ((t * .9) + i / 3) % 1; return `<path d="M${780 + i * 170} ${n2(200 + 260 * u)} q-14 26 0 40 q14 -14 0 -40 Z" fill="#6FB6FF" stroke="#2B6FD0" stroke-width="3" opacity="${n2(1 - u)}"/>`; }).join("") + SFX(t, MK("drip") + .1, 1560, 420, "DRIP.", { size: 70 }) },
  { t0: CB("c03"), kind: "WIDE", subj: ["trail", "banner", "trio"], scene: "cold", label: "WIDE: the garden round the block on Nature Trail Day: the NATURE TRAIL DAY banner, arrow signs along the path (Heart: Good morning!)",
    render: (t) => gdWorld(t, WIDE(), { only: ["momo", "pip"], mx: 1250, px: 1560, poses: { momo: waveOnce(LA("c03") + .3), pip: waveOnce(LA("c03") + .7) }, flip: { pip: true } }) },
  { t0: CB("c04"), kind: "MED", subj: ["pip", "notebook"], scene: "cold", label: "MEDIUM: Pip hugs his fat Nature Notebook; drawings poke out of it: And I'm the trail guide! I've drawn every living thing on the trail.",
    render: (t) => gdCU(t, 900, 780, 1.6, 4) + stageCast("pip", 760, 1180, 780, t, { look: 3, poses: [[0, "cheer"], [LA("c04") + 1.6, "sit"]], achieved: true }) + TF(1240, 900, 1.0 * spring(t, MK("book") - .2, .4), notebook(t)) },
  { t0: CB("c05"), kind: "INS", subj: ["notebook-page", "grandpa-sketch"], scene: "cold", label: "INSERT: a notebook page: Pip's sketch of Grandpa Chinchilla with a big ? (My grandpa's coming. And he asks a LOT of questions.)",
    render: (t) => insP(t, TF(820, 560, 1.4, grandpaSketch(t)) + stageCast("pip", 1560, 1180, 560, t, { flip: true, look: -3, poses: [[0, "thinking"]] }), { c0: "#F2F7FF", c1: "#CFE0F5" }) },
  { t0: CB("c06"), kind: "CU", subj: ["pip", "drawings"], scene: "cold", label: "CLOSE-UP: Pip, thinking; his drawings swirl round him (FLUTTER!): There are millions of living things. How do scientists sort them all?",
    render: (t) => { const f = MK("flutter"); let sw = ""; ["cat", "hibiscus", "grasshopper", "mushroom", "bird", "tree", "worm", "grass"].forEach((k, i) => { if (t < f + i * .15) return; const a = (t - f) * .6 + i * .785; sw += TF(960 + 640 * Math.cos(a), 520 + 300 * Math.sin(a), .5 * spring(t, f + i * .15, .4), picCardE2(k), 12 * Math.sin(a * 2)); });
      return gdCU(t, 900, 760, 2.0, 6) + sw + stageCast("pip", 960, 1420, 1080, t, { poses: [[0, "thinking"]] }) + SFX(t, f + .1, 1560, 220, "FLUTTER!", { size: 72 }); } },
  { t0: CB("c07"), kind: "MED", subj: ["glitch", "signpost"], scene: "cold", label: "MEDIUM: GLITCH v0.3 pops up from behind a signpost (BLIP!): Good question. And GLITCH made the trail signs last night.",
    render: (t) => { const c = cam([1300, 860], 2.0, [960, 600]), up = clamp((t - MK("gpop") + .15) / .35);
      return setBG(t, "gd", c, { blur: 3, props: () => gdTrail(t) }) + (up > 0 ? g3(t, 1000, 1010 + 260 * (1 - eo(up)), 470, { faces: [[0, "surprised"], [MK("gpop") + .5, "happy"]], hop: [MK("gpop") + .3] }) : "")
        + TF(1420, 1180, 1.3, trailSign(t, "PLANT", "#2FA84F", { q: 1, w: 300 })) + SFX(t, MK("gpop") - .05, 1460, 420, "BLIP!", { size: 92 }); } },
  { t0: CB("c08"), kind: "CU", subj: ["glitch"], scene: "cold", label: "CLOSE-UP: GLITCH, happy screen, a tiny hop: Every living thing has a sign now. Helping: one hundred percent!",
    render: (t) => gCU(t, { side: "R", g: { faces: [[0, "happy"]], hop: [MK("ghop") + .1] } }) },
  { t0: MK("reveal") - .05, kind: "WIDE", subj: ["trail", "wrong-signs", "trio", "glitch"], scene: "cold", label: "WIDE (the reveal, WHOOSH): signs everywhere, each wrong one with its orange ?: the grasshopper on a leaf: PLANT · the mushroom log: PLANT · the red-leaf plant: NOT A PLANT · the pond: NOTHING LIVING HERE · the trail map: GREEN THINGS / OTHER THINGS; NATURE TRAIL DAY · WALK AT 4:00 P.M. · MAPS FOR THE WHOLE ESTATE",
    render: (t) => gdWorld(t, WIDE(), { only: ["momo", "pip", "glitch"], mx: 560, px: 860, gx: 1600, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]] }, g: { faces: [[0, "proud"]], poses: [[0, "proud"]] } })
      + chipIn(t, MK("reveal") + .5, 960, 140, "WALK AT 4:00 P.M. · MAPS FOR THE WHOLE ESTATE", 40, "#FFF8EA", INK4) + SFX(t, MK("reveal"), 1160, 520, "WHOOSH!", { size: 100, d: 1.2, rot: -4 }) },
  { t0: CB("c09"), kind: "MED", subj: ["glitch", "rule1"], scene: "cold", label: "MEDIUM: GLITCH beams; his header row lights: RULE 1 · GREEN = PLANT (a small ? on it from its first frame): Easy! Green things are plants. Basil is green. So Basil is a plant!",
    render: (t) => gCU(t, { side: "R", h: 540, y: 1040, x: 1300, g: { faces: [[0, "proud"]], poses: [[0, "point"], [LA("c09") + 3, "proud"]] }, sign: [MK("r1") - .2, "RULE 1 · GREEN = PLANT"], under: basilPot(t, 520, 1100, .5, { qk: 1 }) }) },
  // ---- the COUNTER-EXAMPLE at once (Momo), then the NEW IDEA (Pip); the big orange ? on RULE 1 from Momo's example
  { t0: CB("c10"), kind: "TWO", subj: ["momo", "glitch", "basil-biscuit-inset"], scene: "cold", label: "TWO-SHOT (COUNTER-EXAMPLE): Momo turns to GLITCH at once; an inset: Basil running off with her biscuit (CRUNCH! HUH?!): Wait! Basil is green, but he runs, talks and eats my snacks. No plant does that!",
    render: (t) => gdCU(t, 1400, 780, 1.6, 4) + stageCast("momo", 470, 1200, 760, t, { look: 5, poses: [[0, "surprised"], [LA("c10") + 1.4, "pointing"]] }) + g3(t, 1640, 1100, 400, { flip: true, poses: [[0, "proud"], [RQ("c10"), "out"]], faces: [[0, "proud"], [RQ("c10"), "surprised"]] })
      + inset(t, LA("c10") + .6, 960, 340, 1.0, `<rect x="-300" y="120" width="600" height="80" fill="#C9D6A8"/>` + stageCast("basil", 30 + 120 * Math.sin((t - LA("c10")) * 1.6), 190, 300, t, { poses: [[0, "laughing"]], flip: true, noreact: true, keepPose: true }) + TF(-110 + 120 * Math.sin((t - LA("c10")) * 1.6), 40, 1, `<circle r="26" fill="#E0A458" ${OL(4)}/>`) + [0, 1, 2].map((i) => `<path d="M${n2(130 + 120 * Math.sin((t - LA("c10")) * 1.6) + i * 30)} ${60 + i * 40} h80" stroke="#fff" stroke-width="8" stroke-linecap="round" opacity=".8"/>`).join(""), "#E8F6D8")
      + chipIn(t, LA("c10") + 2.4, 960, 570, "AN ANIMAL!", 44, "#E36A12", "#fff") + ruleTag(t, "r1", CB("c10"), 960, 92) + butWait(t, LA("c10") - .05, 330, 210) + SFX(t, MK("crunch") + .05, 1560, 640, "CRUNCH!", { size: 70 }) + SFX(t, RQ("c10") + .1, 1640, 300, "HUH?!", { size: 70 }) },
  { t0: CB("c11"), kind: "CU", subj: ["pip"], scene: "cold", label: "CLOSE-UP (NEW IDEA): Pip, pointing; GLITCH's RULE 1 gets the big orange ?: So colour isn't the clue. Let's compare: what's the same, and what's different?",
    render: (t) => gdCU(t, 1300, 780, 2.0, 6) + stageCast("pip", 1240, 1420, 1060, t, { flip: true, look: -3, poses: [[0, "thinking"], [LA("c11") + 1.8, "pointing"]] }) + ruleTag(t, "r1", CB("c11"), 700, 100) + ideaTag(t, LA("c11") + 1.8, 620, 330, "SAME? DIFFERENT?", .95) },
  { t0: CB("c12"), kind: "CU", subj: ["basil", "pot"], scene: "cold", label: "CLOSE-UP: Basil climbs out of the pot (PLOP!): And get me out of this pot! We have until four o'clock!",
    render: (t) => { const p = MK("plop"), u = clamp((t - p + .1) / .5); return gdCU(t, 400, 780, 2.2, 6) + TF(1300, 1240, 1.1, bigPotBack()) + TF(1300, 1240, 1.1, bigPotFront())
      + stageCast("basil", lerp(1300, 760, eo(u)), lerp(1120, 1380, eo(u)) - 120 * Math.sin(Math.PI * u), lerp(980, 1100, u), t, { poses: [[0, "worried"], [p + .5, "pointing"]], flip: false }) + SFX(t, p + .1, 1500, 420, "PLOP!", { size: 88 }); } },
];

/* ================================================================ THE TITLE ================================================================ */
function titleCard(t) { const t0 = MK("title"), k1 = clamp((t - t0 - .05) / .16), k2 = clamp((t - t0 - .4) / .16);
  return `<g filter="url(#b10)">${gdWorld(t, WIDE(), { only: [] })}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + TF(960, 1120, spring(t, t0 - .1, .4), `<rect x="-30" y="-300" width="60" height="300" fill="#8A6A4A" ${OL(7)}/><rect x="-620" y="-640" width="1240" height="380" rx="40" fill="#43BF6C" ${OL(10)}/><rect x="-590" y="-610" width="1180" height="320" rx="28" fill="none" stroke="#7ED46F" stroke-width="6"/>`)
    + slamV2("THE NATURE TRAIL", 640, 104, "#fff", k1) + slamV2("MIX-UP!", 800, 150, P.sun, k2)
    + advCard(t, t0 + .9, 960, 170, .92, { ep: 2 }) + seasonTag(t, t0 + 1.3); }
const SH_TITLE = () => [{ t0: MK("title"), kind: "CARD", subj: ["title"], scene: "title", label: "CARD: THE NATURE TRAIL MIX-UP! stamped on a trail sign; the TheOneApp, Adventure card (EP2, SEASON 1)", render: (t) => titleCard(t) }];

/* ================================================================ ACT 1 · "Green Means Plant?" (9:00 A.M.) ================================================================ */
const PICK1 = { q: "How do scientists sort living things?", L: [["BY", "COLOUR"], ["BY HOW COOL", "THEY LOOK"], ["SAME AND", "DIFFERENT"]], ic: [(t) => g3Chip(t), () => faceChip("basil"), () => faceChip("pip")], wrong: [1] };
SCORE4.push([MK("coin1") - .05, 1, 1, 0, 0], [MK("coin2") - .05, 2, 2, 0, 0], [MK("coin3") - .05, 3, 2, 1, 0], [MK("coin4") - .05, 4, 2, 1, 0]);
const SCOREWIN = () => [[SCN.pick1.t0, MK("coin1") + 3.5], [SCN.pick2.t0, MK("coin2") + 3.5], [SCN.pick3.t0, MK("coin3") + 3.5], [SCN.pick4.t0, MK("coin4") + 3.5]];
const SH_A1 = () => [
  { t0: MK("clk1"), kind: "CARD", subj: ["clock"], scene: "clk1", label: "CARD: the clock card 9:00 A.M. · TRAIL WALK AT 4:00 P.M. (TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk1"), 9, "9:00 A.M.") + SFX(t, MK("clk1") + .2, 560, 220, "TICK!", { size: 84 }) },
  // ---- WALK (the cut-out puppet walk, version B): the trio walk onto the trail, steps out of phase
  { t0: MK("walk1"), kind: "WIDE", subj: ["trio-walk", "trail"], scene: "a1", label: "WIDE (WALK): the trio walk onto the nature trail at 9:00 (the cut-out puppet walk; feet planted, steps out of phase)",
    render: (t) => { const w = MK("walk1"); return setBG(t, "gd", walkCam(900), { props: () => gdTrail(t, { nopond: 1 }) }) + walker("basil", 1090, 1045, 480, t, w - .2, { ph: .37 }) + walker("momo", 620, 1045, 470, t, w - .2, { ph: .7 }) + walker("pip", 150, 1045, 460, t, w - .2, { ph: 0 }); } },
  { t0: CB("a101"), kind: "MED", subj: ["glitch", "rule2"], scene: "a1", label: "MEDIUM: GLITCH points; header RULE 2 · ONE THING THE SAME = SAME GROUP (small print: Look. Do not pick.): But I did compare! The grasshopper and the leaf are both green. Same group!",
    render: (t) => gCU(t, { side: "R", h: 520, y: 1040, x: 1360, g: { faces: [[0, "proud"]], poses: [[0, "point"]] }, sign: [MK("r2") - .3, "RULE 2 · ONE THING THE SAME = SAME GROUP", { k: .85 }], under: TF(560, 1000, 1.3, leafyPlant(t)) + TF(600, 1000 - 1.3 * 140, .9, grasshopper(t, { flip: true })) }), small: "Look. Do not pick." },
  { t0: CB("a102"), kind: "INS", subj: ["basil", "bottle", "rain-tree"], scene: "a1", label: "INSERT (COUNTER-EXAMPLE): Basil drinks from his bottle under the rain tree (GLUG!); the orange ? on RULE 2: I need water, and so does the rain tree. But I'm not a tree!",
    render: (t) => gdCU(t, 1640, 640, 1.9, 6) + TF(1280, 1240, 1.2, rainTree(t)) + stageCast("basil", 560, 1300, 900, t, { look: 3, poses: [[0, "sit"]], held: heldThing("basil", () => `<g transform="translate(80 -60) rotate(-30)">${bottleP()}</g>`), keepPose: true, noreact: true })
      + ruleTag(t, "r2", CB("a102"), 1180, 100) + butWait(t, LA("a102") - .05, 1180, 220, .9) + SFX(t, MK("glug") + .05, 1520, 620, "GLUG!", { size: 80 }) + chipIn(t, LA("a102") + 2.6, 1300, 380, "NOT A TREE!", 46, "#E36A12", "#fff") },
  { t0: CB("a103"), kind: "INS", subj: ["grasshopper", "leaf", "momo"], scene: "a1", label: "INSERT (NEW IDEA): the grasshopper on its leaf, red trace on the legs: So look for what's different too. The grasshopper has legs. The leaf doesn't!",
    render: (t) => insP(t, TF(760, 760, 2.2, `<path d="M-200 0 C -120 -90 120 -90 200 0 C 120 40 -120 40 -200 0 Z" fill="${LEAFG}" stroke="${LEAFD}" stroke-width="5"/>`) + TF(760, 640, 2.4, grasshopper(t, { flip: true }))
      + `<g transform="translate(760 640) scale(-2.4 2.4)">${redTrace("M-20 -20 L-60 -70 L-90 0 M-30 -20 L-70 -80 L-110 -4 M10 -18 L0 0", clamp((t - MK("legs") + .2) / .8), 6)}</g>` + chipIn(t, MK("legs"), 760, 300, "LEGS", 56, "#E1251B", "#fff") + chipIn(t, MK("legs") + 1.3, 760, 950, "THE LEAF: NO LEGS", 44)
      + stageCast("momo", 1600, 1180, 620, t, { flip: true, look: -3, poses: [[0, "thinking"], [MK("legs") - .3, "pointing"]] }) + ideaTag(t, LA("a103") + .4, 760, 150, "WHAT'S DIFFERENT?", .85), { c0: "#EEFBEF", c1: "#BFE8C4" }) },
  { t0: CB("a104"), kind: "INS", subj: ["red-leaf-plant", "pip"], scene: "a1", label: "INSERT: the red-leaf plant; its NOT A PLANT sign gets the big orange ? (RULE 1 again): And this plant has red leaves. It's still a plant!",
    render: (t) => gdCU(t, 1420, 860, 2.4, 6) + TF(760, 1060, 1.6, redLeafPlant(t)) + TF(1100, 1060, 1.3, trailSign(t, "NOT A PLANT", "#E36A12", { q: 1, qt: LA("a104") + 1.2, qk: .7 })) + stageCast("pip", 1600, 1270, 780, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + chipIn(t, LA("a104") + 1.8, 760, 260, "STILL A PLANT", 50, P.leafDeep, "#fff") },
  // ---- PICK 1
  { t0: SCN.pick1.t0, kind: "WIDE", subj: ["board"], scene: "pick1", label: "WIDE: the pick board slides in (DING!): Let's help GLITCH. Pick one! How do scientists sort living things? (the question on screen from 'How')",
    render: (t) => pkBoardShot(t, PICK1, 1, { q: t >= MK("q1") - .1 }) },
  { t0: CB("a106"), kind: "MED", subj: ["card1", "glitch"], scene: "pick1", label: "MEDIUM: card 1, GLITCH's icon (the orange ? already on it): One: by colour!", render: (t) => pkCardShot(t, PICK1, 1, "glitch", "R", [[0, "up"], [LA("a106") + 1.0, "idle"]]) },
  { t0: CB("a107"), kind: "MED", subj: ["card2", "basil"], scene: "pick1", label: "MEDIUM: card 2, Basil's icon; Basil poses: Two: by how cool they look!", render: (t) => pkCardShot(t, PICK1, 2, "basil", "L", [[0, "arms_crossed"], [LA("a107") + .6, "cheer"]]) },
  { t0: CB("a108"), kind: "MED", subj: ["card3", "pip"], scene: "pick1", label: "MEDIUM: card 3, Pip's icon: Three: compare them. Find what is the same and what is different.", render: (t) => pkCardShot(t, PICK1, 3, "pip", "R", [[0, "pointing"]]) },
  { t0: CB("a109"), kind: "WIDE", subj: ["board", "you"], scene: "pick1", label: "WIDE: the three cards; Show me one, two or three fingers! (the YOU hand counts)", render: (t) => pkFingers(t, PICK1, 1) },
  { t0: SCN.lock1.t0, kind: "CARD", subj: ["lock"], scene: "lock1", label: "CARD: the lock-in (6.5 s ring, ticking; music down to 10%; LOCKED IN!)", render: (t) => lockCard(t, 1, PICK1, TF(960, 420, .7, grasshopper(t, { flip: true }))) },
  // ---- PAUSE & PREDICT 1
  { t0: SCN.pp1.t0, kind: "CARD", subj: ["pp"], scene: "pp1", label: "CARD: PAUSE & PREDICT: Let's check! Think about this first.", nologo: true, render: (t) => ppCard(t, SCN.pp1.t0) },
  { t0: CB("a111"), kind: "INS", subj: ["think-grasshopper"], scene: "pp1", label: "INSERT: the 4-s Think! (the question stays on screen): a green grasshopper sits on a green plant. Same group, or different groups?",
    render: (t) => thinkCard(t, MK("think1"), "A green grasshopper on a green plant: same group, or different groups?", TF(760, 900, 1.5, leafyPlant(t)) + TF(800, 900 - 1.5 * 150, 1.1, grasshopper(t, { flip: true }))) },
  { t0: CB("a112"), kind: "INS", subj: ["same-board", "pip"], scene: "pp1", label: "INSERT: the two-column board SAME / DIFFERENT; SAME fills (TAP!) (Pip: Same: they are both green, and they are both living things.)",
    render: (t) => insP(t, TF(860, 560, .9, sameDiff(t, SDROWS1())) + stageCast("pip", 1700, 1150, 520, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + SFX(t, MK("tapS") + .1, 1620, 260, "TAP!", { size: 72 }), { c0: "#F2EEFF", c1: "#D8CCFF" }) },
  { t0: CB("a113"), kind: "INS", subj: ["grasshopper-hop", "momo"], scene: "pp1", label: "INSERT: DIFFERENT fills; the grasshopper hops to the next leaf (BOING!) (Momo: Different: the grasshopper has a head, a body and legs. Off it hops!)",
    render: (t) => { const h = MK("hop"), u = clamp((t - h) / .7); return gdCU(t, 1180, 820, 2.6, 6) + TF(560, 1000, 1.3, leafyPlant(t)) + TF(1260, 1000, 1.1, leafyPlant(t + 2)) + TF(lerp(600, 1290, eo(u)), lerp(800, 840, u) - 260 * Math.sin(Math.PI * u), 1.0, grasshopper(t, { flip: true }))
      + chipIn(t, LA("a113") + 1.0, 600, 260, "HEAD · BODY · LEGS", 46, "#E36A12", "#fff") + stageCast("momo", 1680, 1220, 560, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + SFX(t, h + .1, 960, 380, "BOING!", { size: 84 }); } },
  { t0: CB("a114"), kind: "INS", subj: ["plant-cutaway", "basil"], scene: "pp1", label: "INSERT: DIFFERENT fills; red trace on the leaves, stem and roots (a cut-away of the pot) (Basil: And the plant has leaves, a stem and roots. It stays in the soil.)",
    render: (t) => insP(t, TF(820, 700, 1.5, leafyPlant(t, { roots: 1 })) + [["LEAVES", "tr1", 520, 300], ["STEM", "tr2", 1160, 520], ["ROOTS", "tr3", 1160, 880]].map(([L, m, x, y]) => plainLab(x, y, L, "#E1251B", x < 820 ? 700 : 830, y < 600 ? (L === "LEAVES" ? 420 : 560) : 900, 44)).filter((_, i) => t >= MK(["tr1", "tr2", "tr3"][i]) - .1).join("")
      + stageCast("basil", 1600, 1180, 540, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#EEFBEF", c1: "#BFE8C4" }) },
  { t0: CB("a115"), kind: "INS", subj: ["card3-answer"], scene: "pp1", label: "INSERT: card 3 glows; score bar: YOU and Pip +1 (DING!); RULES 1 and 2 crossed out, the right idea in green: Card three! Same colour, but very different. They belong to different groups.",
    render: (t) => pkAnswer(t, PICK1, MK("coin1"), { extra: chipIn(t, MK("coin1") + .3, 1100, 1010, "✓ COMPARE SAME AND DIFFERENT", 44, P.leafDeep, "#fff") }) },
  { t0: CB("a116"), kind: "CU", subj: ["glitch", "oops"], scene: "pp1", label: "CLOSE-UP: GLITCH, oops pose, screen ?: Oh! So one thing the same is not enough?",
    render: (t) => gCU(t, { side: "R", g: { poses: [[0, "out"]], faces: [[0, "oops"]], head: "?" } }) },
  { t0: CB("a117"), kind: "INS", subj: ["word-comparing", "pip"], scene: "pp1", label: "INSERT: the word card COMPARING, Pip beside it: Looking for what is the same and what is different is called comparing.",
    render: (t) => insP(t, wordCard(t, MK("kwComp") - .15, "COMPARING", { x: 780, y: 440, size: 130, sub: "looking for what is the same and what is different" }) + TF(780, 820, .5, sameDiff(t, SDROWS1())) + stageCast("pip", 1700, 1120, 540, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#FFF8E0", c1: "#FFD86A" }) },
  { t0: CB("a118"), kind: "CARD", subj: ["word-classification"], scene: "pp1", label: "CARD: the word card CLASSIFICATION (SHING!) (Heart: The grouping of living things based on their similarities and differences is called classification.)",
    render: (t) => insP(t, [["hibiscus", 230], ["tree", 480], ["grass", 730], ["grasshopper", 1190], ["cat", 1440], ["bird", 1690]].map(([k, x], i) => TF(x, 780 - (i % 2) * 30, .68 * spring(t, LA("a118") + i * .2, .4), picCardE2(k), (i % 2 ? 5 : -5))).join("")
      + chipIn(t, LA("a118") + .2, 480, 1000, "SIMILARITIES", 44, "#2FA84F", "#fff") + chipIn(t, LA("a118") + 1.2, 1440, 1000, "DIFFERENCES", 44, "#E36A12", "#fff") + wordCard(t, MK("kwClass") - .1, "CLASSIFICATION", { y: 380, size: 120, sub: "grouping living things by how they are the same and different" }) + SFX(t, MK("kwClass") + .3, 1640, 180, "SHING!", { size: 72 }), { c0: "#EEFBEF", c1: "#9FDCAA" }) },
  { t0: CB("a119"), kind: "CU", subj: ["glitch", "tilt"], scene: "pp1", label: "CLOSE-UP: GLITCH, head tilted: But why group them at all?",
    render: (t) => gCU(t, { side: "L", x: 700, g: { poses: [[0, "idle"]], faces: [[0, "curious"]] } }) },
  { t0: CB("a120"), kind: "INS", subj: ["notebook-flap", "pip"], scene: "pp1", label: "INSERT: Pip flips his notebook; pages flap everywhere (FLAP FLAP!): Let me check my list! Three hundred drawings, and I can't find a single one.",
    render: (t) => { const f = MK("flap"); let pg = ""; for (let i = 0; i < 10; i++) { const u = clamp((t - f - i * .12) / 1.6); if (u <= 0) continue; pg += TF(760 + (i % 5 - 2) * 260 * u + 60 * Math.sin(t * 3 + i), 600 - 420 * u + 90 * Math.sin(i), .42, picCardE2(["cat", "hibiscus", "grasshopper", "bird", "mushroom", "tree", "worm", "grass", "plant", "cat"][i]), 120 * u * (i % 2 ? 1 : -1)); }
      return gdCU(t, 900, 760, 2.2, 6) + TF(760, 1000, 1.4, notebook(t)) + pg + stageCast("pip", 1560, 1280, 820, t, { flip: true, look: -3, poses: [[0, "surprised"]] }) + SFX(t, f + .2, 1100, 260, "FLAP FLAP!", { size: 76 }); } },
  { t0: CB("a121"), kind: "MED", subj: ["momo", "piles"], scene: "pp1", label: "MEDIUM: Momo stacks Pip's drawings into neat piles: Scientists have millions. Grouping them lets them study one group at a time.",
    render: (t) => gdCU(t, 700, 780, 1.6, 4) + stageCast("momo", 560, 1180, 760, t, { look: 4, poses: [[0, "sit"], [LA("a121") + 2.2, "pointing"]] }) + [["hibiscus", 1060], ["cat", 1340], ["mushroom", 1620]].map(([k, x], i) => [0, 1, 2].map((j) => t < LA("a121") + .4 + i * .7 + j * .2 ? "" : TF(x + j * 4, 940 - j * 26, .58, picCardE2(k), -3 + j * 3)).join("")).join("") },
  { t0: CB("a122"), kind: "WIDE", subj: ["four-crates"], scene: "pp1", label: "WIDE: four big crates slide in, one by one, each with a ?: PLANTS · ANIMALS · FUNGI · BACTERIA (THUNK! x4) (Heart: Living things can be classified into four main groups...)",
    render: (t) => insP(t, ["PLANTS", "ANIMALS", "FUNGI", "BACTERIA"].map((n, i) => { const s0 = LA("a122") + .1 + i * .18, m = MK("cr" + (i + 1)) - .1; return t < s0 ? "" : TF(lerp(2300, 330 + i * 420, eo(clamp((t - s0) / .35))), 900 - 40 * pulse(t, m, .02, .35), 1.05 * (1 + .12 * pulse(t, m, .02, .35)), crateP(t, n)); }).join("")
      + chipIn(t, LA("a122") + .1, 960, 200, "FOUR MAIN GROUPS", 64, "#5B3FD9", "#fff") + ["cr1", "cr2", "cr3", "cr4"].map((m, i) => SFX(t, MK(m) + .05, 330 + i * 420, 420, "THUNK!", { size: 56, d: .6 })).join(""), { c0: "#FFF8E0", c1: "#F2D9A0" }) },
  { t0: CB("a123"), kind: "CU", subj: ["basil", "blank"], scene: "pp1", label: "CLOSE-UP: Basil, chest out, then a blank face; rimshot (BA-DUM TSS!): Fungi? Bacteria? Leave it to the expert. ...What are those?",
    render: (t) => buCU(t, "basil", { side: "R", poses: [[0, "arms_crossed"], [LA("a123") + 3.4, "worried"]] }) + SFX(t, MK("rim1") + .02, 560, 520, "BA-DUM TSS!", { size: 70 }) },
  { t0: CB("a124"), kind: "INS", subj: ["crates-open"], scene: "pp1", label: "INSERT: the PLANTS and ANIMALS crates open (Heart: We'll meet them today. First, plants and animals.)",
    render: (t) => insP(t, TF(620, 960, 1.4, crateP(t, "PLANTS", { icon: LA("a124") + 1.6 })) + TF(1300, 960, 1.4, crateP(t, "ANIMALS", { icon: LA("a124") + 2.2 })) + TF(560, 260, .6, crateP(t, "FUNGI")) + TF(1360, 260, .6, crateP(t, "BACTERIA")), { c0: "#FFF8E0", c1: "#F2D9A0" }) },
  // ---- MUSIC ONLY (about 8 s): cards into the crates; Basil swaps PLANT for ANIMAL; the mushroom card set aside; GLITCH copies, a beat behind
  { t0: MK("mont1"), kind: "WIDE", subj: ["trio", "crates", "cards"], scene: "pp1", label: "WIDE (MUSIC ONLY): Pip and Momo drop picture cards into the crates: hibiscus, rain tree, grass -> PLANTS; cat, grasshopper, bird -> ANIMALS; GLITCH copies them, a beat behind",
    render: (t) => { const m = MK("mont1"), c = cam([960, 800], 1.15, [960, 560]), drop = (k, x0, x1, t1) => { const u = clamp((t - t1) / .6); return t < t1 || u >= 1 ? "" : TF(x1, lerp(-160, 860, ei(u)), .5, picCardE2(k), 20 * u); };
      return setBG(t, "gd", c, { blur: 2, props: () => gdTrail(t) }) + TF(700, 1000, .9, crateP(t, "PLANTS", { icon: -9, fill: ["hibiscus", "tree", "grass"].filter((_, i) => t >= m + .6 + i * .7) })) + TF(1220, 1000, .9, crateP(t, "ANIMALS", { icon: -9, fill: ["cat", "grasshopper", "bird"].filter((_, i) => t >= m + .9 + i * .7) }))
        + stageCast("pip", 330, 1050, 420, t, { poses: [[0, "pointing"], [m + 1.6, "cheer"], [m + 2.8, "sit"]], achieved: true }) + stageCast("momo", 1460, 1050, 420, t, { flip: true, poses: [[0, "pointing"]], jump: [[m + 1.2, 16]] })
        + ["hibiscus", "tree", "grass"].map((k, i) => drop(k, 420, 700, m + .1 + i * .7)).join("") + ["cat", "grasshopper", "bird"].map((k, i) => drop(k, 1500, 1220, m + .4 + i * .7)).join("")
        + g3(t, 1830, 1060, 190, { flip: true, poses: [[0, "hold"], [m + 1.8, "up"]], faces: [[0, "happy"]], hop: [m + 1.9] }) + SFX(t, m + .8, 700, 340, "PLONK!", { size: 70 }) + SFX(t, m + 2.0, 1240, 320, "PLONK!", { size: 70, rot: 6 }); } },
  { t0: MK("mont1") + 2.9, kind: "INS", subj: ["basil", "sign-swap"], scene: "pp1", label: "INSERT (MUSIC ONLY): Basil peels off his PLANT sign (RIIIP!) and swaps it for ANIMAL",
    render: (t) => { const p = MK("mont1") + 3.3, u = clamp((t - p) / .5), sw = t >= p + .9; return gdCU(t, 700, 780, 2.0, 6) + stageCast("basil", 820, 1400, 1060, t, { poses: [[0, "sit"], [p - .1, "pointing"], [p + 1.4, "cheer"]], achieved: true })
      + (sw ? TF(820, 1010, .9 * spring(t, p + .9, .35), `<path d="M-120 -150 L0 -260 L120 -150" stroke="#6B4A2A" stroke-width="5" fill="none"/><rect x="-170" y="-150" width="340" height="150" rx="16" fill="#FFF8EA" ${OL(7)}/>${T(0, -58, "ANIMAL", 60, "#E36A12", { ls: 3 })}`) : TF(820 + 500 * eo(u), 1010 + 260 * eo(u), .9, chestSign(t, { qk: .75 }), 50 * u))
      + SFX(t, p + .05, 1400, 380, "RIIIP!", { size: 84 }); } },
  { t0: MK("mont1") + 5.4, kind: "INS", subj: ["mushroom-card", "basil"], scene: "pp1", label: "INSERT (MUSIC ONLY): Basil holds up the mushroom card, frowns, and sets it aside; GLITCH copies him, a beat behind",
    render: (t) => { const p = MK("mont1") + 5.6, u = clamp((t - p - 1.1) / .5); return insP(t, TF(560, 900, 1.0, crateP(t, "PLANTS", { icon: -9 })) + TF(1100, 900, 1.0, crateP(t, "ANIMALS", { icon: -9 })) + TF(lerp(840, 840, u), lerp(420, 760, eo(u)), .9, picCardE2("mushroom"), 20 * u)
      + chipIn(t, p + .3, 840, 160, "HMM?", 56, "#fff", INK4) + stageCast("basil", 1560, 1160, 560, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + g3(t, 260, 1060, 300, { poses: [[0, "idle"], [p + 1.2, "hold"]], faces: [[0, "curious"]] }), { c0: "#FFF8E0", c1: "#F2D9A0" }); } },
  { t0: CB("a125"), kind: "TWO", subj: ["momo", "pip", "crates"], scene: "pp1", label: "TWO-SHOT: Momo and Pip at the crates: So plants and animals. What's the same?",
    render: (t) => gdCU(t, 960, 800, 1.5, 4) + TF(960, 1060, .9, crateP(t, "PLANTS", { icon: -9 })) + stageCast("momo", 420, 1200, 740, t, { look: 4, poses: [[0, "thinking"]] }) + stageCast("pip", 1500, 1200, 720, t, { flip: true, look: -4, poses: [[0, "sit"]] }) },
  { t0: CB("a126"), kind: "INS", subj: ["same-column"], scene: "pp1", label: "INSERT: the SAME column: EP1's checklist icons (Pip: Both are living. Both need water, food and air. Both grow, respond and reproduce.)",
    render: (t) => insP(t, chipIn(t, LA("a126") - .1, 760, 170, "PLANTS AND ANIMALS: THE SAME", 54, "#2FA84F", "#fff") + TF(760, 560, 1, checkSix(t, LA("a126") + .5)) + stageCast("pip", 1640, 1150, 520, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#EEFBEF", c1: "#BFE8C4" }) },
  { t0: CB("a127"), kind: "CU", subj: ["basil", "limbs"], scene: "pp1", label: "CLOSE-UP: Basil wiggles all four legs (WIGGLE!): Different! Animals usually have a head, a body and limbs. Like me.",
    render: (t) => buCU(t, "basil", { side: "L", poses: [[0, "pointing"], [MK("wiggle") - .1, "cheer"]], co: { jump: [[MK("wiggle"), 20], [MK("wiggle") + .4, 16]], achieved: true }, extra: chipIn(t, LA("a127") + 1.4, 1360, 300, "HEAD · BODY · LIMBS", 50, "#E36A12", "#fff") + SFX(t, MK("wiggle") + .1, 1360, 600, "WIGGLE!", { size: 76 }) }) },
  { t0: CB("a128"), kind: "INS", subj: ["hibiscus-trace", "momo"], scene: "pp1", label: "INSERT: the hibiscus, red trace on leaves, stem and roots (Momo: And plants usually have leaves, stems and roots. Like the hibiscus.)",
    render: (t) => insP(t, TF(760, 860, 1.4, hibiscus(t)) + `<rect x="560" y="860" width="400" height="160" rx="14" fill="#8A5E3E" ${OL(6)}/>` + [[-60, 140], [0, 150], [60, 130]].map(([x, y]) => `<path d="M760 866 Q${760 + x * .5} ${866 + y * .5} ${760 + x * 2} ${866 + y}" stroke="#F1E2C2" stroke-width="7" fill="none"/>`).join("")
      + [["LEAVES", "h1", 300, 420, 560, 520], ["STEM", "h2", 1180, 620, 780, 720], ["ROOTS", "h3", 1180, 960, 860, 960]].filter(([, m]) => t >= MK(m) - .1).map(([L, , x, y, px, py]) => plainLab(x, y, L, "#E1251B", px, py, 44)).join("")
      + stageCast("momo", 1680, 1180, 560, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#EEFBEF", c1: "#BFE8C4" }) },
  { t0: CB("a129"), kind: "INS", subj: ["hibiscus-sun", "food-star"], scene: "pp1", label: "INSERT: sunlight on the hibiscus leaves; a small food-star icon (TWINKLE!) (Heart: And plants are able to make their own food when there is light.)",
    render: (t) => insP(t, `<g opacity=".5">${[0, 1, 2, 3].map((i) => `<path d="M${300 + i * 260} -20 L${200 + i * 260} 1100 L${360 + i * 260} 1100 Z" fill="#FFF2A8"/>`).join("")}</g>` + TF(860, 960, 1.6, hibiscus(t)) + (t >= MK("food1") - .1 ? TF(1300, 380, spring(t, MK("food1") - .1, .4) * 1.4, `<path d="M0 -60 L18 -18 L62 -18 L26 10 L40 54 L0 28 L-40 54 L-26 10 L-62 -18 L-18 -18 Z" fill="#FFC83A" ${OL(6)}/>`) : "")
      + chipIn(t, MK("food1") + .3, 1300, 520, "OWN FOOD, WITH LIGHT", 44, P.leafDeep, "#fff") + SFX(t, MK("food1"), 1600, 240, "TWINKLE!", { size: 66 }), { c0: "#FFFBE0", c1: "#FFE58A" }) },
  { t0: CB("a130"), kind: "MED", subj: ["glitch", "curious"], scene: "pp1", label: "MEDIUM: GLITCH, curious: Show me how you know.",
    render: (t) => gCU(t, { side: "L", h: 540, y: 1040, x: 640, g: { faces: [[0, "curious"]], poses: [[0, "idle"]] } }) },
  { t0: CB("a131"), kind: "TWO", subj: ["pip", "glitch", "board"], scene: "pp1", label: "TWO-SHOT: Pip shows the SAME / DIFFERENT board: We compared. Same AND different. Not just the colour.",
    render: (t) => gdCU(t, 900, 780, 1.5, 4) + stageCast("pip", 480, 1180, 700, t, { look: 3, poses: [[0, "pointing"]] }) + TF(960, 480, .34, sameDiff(t, SDROWS1())) + g3(t, 1520, 1100, 420, { flip: true, faces: [[0, "curious"]] }) },
  { t0: MK("bzzt1") - .05, kind: "CU", subj: ["glitch-screen"], scene: "pp1", label: "CLOSE-UP: GLITCH's screen flickers (BZZT!, 2.5 flashes a second): Updating! Lesson stored!",
    render: (t) => gCU(t, { side: "R", x: 1180, h: 880, y: 1180, g: { bzzt: MK("bzzt1"), faces: [[0, "happy"]] } }) + SFX(t, MK("bzzt1") + .05, 520, 420, "BZZT!", { size: 96 }) },
  { t0: MK("log1") - .05, kind: "CARD", subj: ["log4"], scene: "pp1", label: "CARD (full frame): P3 LOG · ENTRY 4 · LESSON: COMPARE WHAT IS THE SAME AND WHAT IS DIFFERENT, NOT JUST THE COLOUR · BEATEN BY: COMPARE SAME AND DIFFERENT", nologo: true,
    render: (t) => logCardP3(t, MK("log1"), 4, ["COMPARE WHAT IS THE SAME", "AND WHAT IS DIFFERENT,", "NOT JUST THE COLOUR"], ["COMPARE SAME AND DIFFERENT"]) },
  // ---- (B-PLOT) Uncle Lim at the stone table: four kopi cups, all the same (on screen only for his own lines)
  { t0: CB("l01"), kind: "WIDE", subj: ["lim", "kopi-cups"], scene: "pp1", label: "WIDE (B-PLOT cutaway): Uncle Lim at the stone table; four kopi cups in a row, all the same: Eh, which one is my kopi?",
    render: (t) => { const c = cam([980, 760], 1.35, [960, 560]); return setBG(t, "vd", c, { props: () => vdLim(t) }) + limAt(t, 1420, 1130, .95, { flip: 1 }); } },
  { t0: CB("l02"), kind: "INS", subj: ["lim-sniff", "cups"], scene: "pp1", label: "INSERT (B-PLOT): Uncle Lim sniffs each cup (SNIFF SNIFF): Same cup, same colour, same smell. Aiyoh.",
    render: (t) => vdCU(t, 980, 700, 2.4, 6) + limAt(t, 1620, 1260, 1.05, { flip: 1 }) + TF(860, 1420, 2.0, stoneTable()) + TF(860, 1020, 1.0, kopiRow(t, { lift: Math.floor((t - LA("l02")) / .9) % 4 })) + SFX(t, MK("sniff") + .1, 700, 360, "SNIFF SNIFF", { size: 66 }) },
  { t0: CB("a133"), kind: "TWO", subj: ["momo", "pip"], scene: "pp1", label: "TWO-SHOT: Momo and Pip look round: Wait. Where's the mushroom log? It was by the pond.",
    render: (t) => gdCU(t, 500, 820, 1.6, 4) + stageCast("momo", 560, 1200, 760, t, { look: 4, poses: [[0, "surprised"]] }) + stageCast("pip", 1360, 1200, 740, t, { flip: true, look: -6, poses: [[0, "thinking"]] }) + chipIn(t, LA("a133") + 1.6, 960, 260, "THE LOG?", 50) },
  { t0: CB("a134"), kind: "MED", subj: ["glitch", "proud"], scene: "pp1", label: "MEDIUM: GLITCH, proud, points off: I took it somewhere sunny!",
    render: (t) => gCU(t, { side: "L", x: 700, h: 540, y: 1040, g: { poses: [[0, "point"]], faces: [[0, "proud"]] } }) },
  { t0: CB("a135"), kind: "CU", subj: ["basil", "gulp"], scene: "pp1", label: "CLOSE-UP: Basil, worried (GULP!): Sunny? Uh oh.",
    render: (t) => buCU(t, "basil", { side: "R", poses: [[0, "worried"]] }) + SFX(t, MK("gulp2") + .05, 560, 520, "GULP!", { size: 92 }) },
];
// the SAME / DIFFERENT rows of the grasshopper and the plant (pick 1's answer)
const SDROWS1 = () => [["S", "BOTH GREEN", MK("tapS") - .1], ["S", "BOTH LIVING", MK("tapS") + 1.2], ["D", "HEAD, BODY, LEGS", LA("a113") + 1.0], ["D", "HOPS AWAY", MK("hop")], ["D", "LEAVES, STEM, ROOTS", MK("tr1")], ["D", "STAYS IN THE SOIL", LA("a114") + 2.6]];
