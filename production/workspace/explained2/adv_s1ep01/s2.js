// s2.js: TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort": ACT BREAK 1 (12:00 NOON: the storeroom, the biscuits) and ACT 2 "The
// Biscuit Garden" (PICK 2: what do these plants need?; the wilting sunflower; water, food (plants make their own food when there is light),
// air; PAUSE & PREDICT: the class's bean test; Uncle Lim; P3 LOG ENTRY 2). Staged shots as s1.js. Science wording from P3-definitions.
const PICK2 = { q: "What do these plants need?", L: [["MORE", "BISCUITS"], ["NOTHING,", "JUST PLANTS"], ["WATER, AIR", "AND LIGHT"]], ic: [(t) => g3Chip(t), () => faceChip("basil"), () => faceChip("momo")] };
// a buddy carrying a box between the paws (the carry pose is not painted yet: the sitting painting, the box drawn in code in the
// painting's own pixels, so it moves with the breathing; keepPose so no other pose swaps the box away). Paws (sprite px): see PAWS.
const PAWS = { basil: [484, 480], pip: [540, 450], momo: [520, 400] };
const heldBox = (who, plant) => (name, t) => { if (!name.includes("_sit")) return ""; const [x, y] = PAWS[who]; return TF(x, y + 120, 1.15, boxC(t, { w: 240, h: 150, open: 1, plant })); };
const carry = (who, X, Y, h, t, plant, o = {}) => stageCast(who, X, Y, h, t, { poses: [[0, "sit"]], held: heldBox(who, plant), keepPose: true, noreact: true, ...o });
const heldThing = (who, svg, dx = 0, dy = 0) => (name, t) => { if (!name.includes("_sit")) return ""; const [x, y] = PAWS[who]; return TF(x + dx, y + dy, 1, svg(t)); };
const SH_A2 = () => [
  // ================= ACT BREAK 1 · 12:00 NOON =================
  { t0: MK("clk2"), kind: "CARD", subj: ["clock"], scene: "clk2", label: "CARD: the clock card 12:00 NOON · TRUCK AT 5:00 P.M. (TICK! TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk2"), 12, "12:00 NOON") + SFX(t, MK("clk2") + .2, 520, 220, "TICK!", { size: 80 }) + SFX(t, MK("clk2") + .9, 620, 900, "TICK!", { size: 80, rot: 6 }) },
  { t0: MK("creak"), kind: "INS", subj: ["storeroom"], scene: "brk1", label: "INSERT: the storeroom door opens (CREAK): dark; the boxed sunflowers and beans drooping, lids taped",
    render: (t) => { const d = clamp((t - MK("creak")) / 1.2), inBox = (x, k, plant) => TF(x, 1010, k, plant + boxC(t, { label: "NON-LIVING", tape: 1, w: 300, h: 190 }));
      return storeroom(t, { door: eo(d) }) + inBox(640, 1.25, TF(0, -60, 1.0, sunflowerP(t, 1))) + inBox(1120, 1.05, TF(0, -60, .9, beanP(t, "dry"))) + inBox(1520, 1.0, TF(0, -60, .8, beanP(t, "pale")))
      + TF(1120, 1010 - 1.05 * 210, 1.0, biscuitPlate(.8)) + SFX(t, MK("creak") + .1, 480, 300, "CREEEAK!", { size: 84, col: "#FFE9A8" }); } },
  { t0: CB("b01"), kind: "CU", subj: ["momo"], scene: "brk1", label: "CLOSE-UP: Momo, worried: The sunflowers are drooping!",
    render: (t) => buCU(t, "momo", { side: "L", set: (t) => storeroom(t, { door: 1 }), poses: [[0, "surprised"]], look: 3 }) },
  { t0: CB("b02"), kind: "MED", subj: ["glitch", "rule3"], scene: "brk1", label: "MEDIUM: GLITCH; header RULE 3 · LIVING THINGS EAT: PLANTS NEED BISCUITS",
    render: (t) => gCU(t, { side: "R", set: (t) => storeroom(t, { door: 1 }), h: 540, y: 1040, x: 1300, g: { poses: [[0, "proud"]], faces: [[0, "proud"]] }, sign: [MK("r3") - .3, "RULE 3 · LIVING THINGS EAT: PLANTS NEED BISCUITS", { k: .95 }], under: TF(520, 900, 1.4, biscuitPlate()) }) },
  // ================= PICK 2 =================
  { t0: SCN.pick2.t0, kind: "WIDE", subj: ["board"], scene: "pick2", label: "WIDE: pick board (DING!): Pick two!",
    render: (t) => bg("stage") + pickBoard(t, PICK2, { slide: 1, t0: SCN.pick2.t0 + .15, id: "p2" }) + SFX(t, MK("pk2"), 1700, 200, "DING!", { size: 84 }) },
  { t0: CB("a202"), kind: "INS", subj: ["question2"], scene: "pick2", label: "INSERT: the question on screen: What do these plants need? (the drooping sunflower)",
    render: (t) => insP(t, TF(1500, 980, .95, sunflowerP(t, 1)) + wordCard(t, LA("a202") - .1, "What do these", { y: 360, x: 820, size: 104, ink: "#fff", col: "#5B3FD9" }) + wordCard(t, LA("a202") + .4, "plants need?", { y: 620, x: 820, size: 104, ink: P.sun, col: "#5B3FD9" }), { c0: "#EDE6FF", c1: "#BFAEFF" }) },
  { t0: CB("a203"), kind: "MED", subj: ["card1", "glitch"], scene: "pick2", label: "MEDIUM: card 1: One: more biscuits! (GLITCH)",
    render: (t) => bg("stage") + TF(620, 600, 1.05, pkCard(t, 1, PICK2.L[0], PICK2.ic[0](t), { glow: .8, id: "q" })) + g3(t, 1380, 1050, 560, { flip: true, faces: [[0, "happy"]], poses: [[0, "up"], [LA("a203") + 1.2, "idle"]] }) },
  { t0: CB("a204"), kind: "MED", subj: ["card2", "basil"], scene: "pick2", label: "MEDIUM: card 2: Two: nothing. They're just plants. (Basil)",
    render: (t) => bg("stage") + TF(1300, 600, 1.05, pkCard(t, 2, PICK2.L[1], PICK2.ic[1](t), { glow: .8, id: "q" })) + stageCast("basil", 560, 1240, 820, t, { look: 3, poses: [[0, "arms_crossed"]] }) },
  { t0: CB("a205"), kind: "MED", subj: ["card3", "momo"], scene: "pick2", label: "MEDIUM: card 3: Three: water, air, and light, so they can make their own food. (Momo)",
    render: (t) => bg("stage") + TF(560, 600, 1.05, pkCard(t, 3, PICK2.L[2], PICK2.ic[2](t), { glow: .8, id: "q" })) + stageCast("momo", 1260, 1240, 780, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) },
  { t0: CB("a206"), kind: "WIDE", subj: ["board", "you"], scene: "pick2", label: "WIDE: the three cards: One, two or three fingers!",
    render: (t) => bg("stage") + qLine(PICK2.q) + pickBoard(t, PICK2, { y: 560, k: .78, lit: [MK("f2a"), MK("f2b"), MK("f2c")], id: "w2" }) + (t >= MK("f2a") - .1 ? TF(1730, 760, spring(t, MK("f2a") - .1, .4) * .62, countHand(t < MK("f2b") ? 1 : t < MK("f2c") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") },
  { t0: SCN.lock2.t0, kind: "CARD", subj: ["lock"], scene: "lock2", label: "CARD: the lock-in (6 s ring, ticking; LOCKED IN!)", render: (t) => lockCard(t, 2, PICK2, TF(960, 470, .55, sunflowerP(t, 1))) },
  // ================= ACT 2 =================
  { t0: SCN.a2.t0, kind: "INS", subj: ["sunflower", "pip"], scene: "a2", label: "INSERT: the drooping sunflower (Pip: Look closely at the sunflower.)",
    render: (t) => gdCU(t, 400, 760, 2.2, 6, { plants: false }) + TF(820, 1010, 1.7, sunflowerP(t, 1)) + stageCast("pip", 1560, 1260, 800, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) },
  { t0: CB("a208"), kind: "CU", subj: ["momo"], scene: "a2", label: "CLOSE-UP: Momo: Is it sad?",
    render: (t) => buCU(t, "momo", { side: "R", set: "gd", poses: [[0, "thinking"]], so: { plants: false } }) },
  { t0: CB("a209"), kind: "INS", subj: ["wilting"], scene: "a2", label: "INSERT: a red trace on the drooping stem; the word card WILTING (It's not sad. It is wilting. It does not have enough water.)",
    render: (t) => { const L = LA("a209"), tr = clamp((t - L - .6) / 1.2); return insP(t, TF(620, 1040, 2.1, sunflowerP(t, 1)) + TF(620, 1040, 2.1, redTrace("M-30 -120 Q-20 -360 30 -200", tr, 12, 2.1)) + wordCard(t, MK("kwWilt") - .1, "WILTING", { x: 1340, y: 420, size: 120 })
      + chipIn(t, LA("a209") + 3.0, 1340, 700, "NOT ENOUGH WATER", 50, "#3A8DFF", "#fff"), { c0: "#E9F5FF", c1: "#BFDDF5" }); } },
  { t0: CB("a210"), kind: "WIDE", subj: ["trio", "carry"], scene: "a2", label: "WIDE: the trio carry the boxes out into the light (code-drawn boxes between their paws): All living things, like plants and animals, need water.",
    render: (t) => { const c = VD_WIDE(), u = clamp((t - LA("a210")) / 4.5); return setBG(t, "gd", c, { props: () => "" }) + carry("momo", 360 + 300 * u, 1040, 340, t, "sun") + carry("pip", 820 + 300 * u, 1040, 330, t, "bean") + carry("basil", 1280 + 300 * u, 1040, 340, t, "mimosa", { flip: true })
      + chipIn(t, LA("a210") + 2.2, 960, 200, "ALL LIVING THINGS NEED WATER", 52, "#3A8DFF", "#fff"); } },
  { t0: CB("a211"), kind: "INS", subj: ["pip-bottle"], scene: "a2", label: "INSERT: Pip drinks from his bottle (GLUG!): We need water to digest food, and to remove waste from our body.",
    render: (t) => gdCU(t, 800, 760, 2.0, 6, { plants: false }) + stageCast("pip", 760, 1300, 980, t, { poses: [[0, "sit"]], held: heldThing("pip", () => `<g transform="rotate(-25)">${bottleP()}</g>`, 0, 40), keepPose: true, noreact: true })
      + SFX(t, MK("glug") + .1, 1400, 460, "GLUG!", { size: 92 }) },
  { t0: CB("a212"), kind: "INS", subj: ["momo-water"], scene: "a2", label: "INSERT: Momo waters the sunflower (SPLOOSH!): And plants need water to make food.",
    render: (t) => gdCU(t, 500, 760, 2.0, 6, { plants: false }) + TF(1320, 1080, 1.6, sunflowerP(t, 1 - .5 * clamp((t - MK("splo1")) / 2))) + stageCast("momo", 560, 1300, 900, t, { poses: [[0, "sit"]], held: heldThing("momo", (tt) => canP(tt, 25, tt >= MK("splo1") - .2 ? 1 : 0), 40, 40), keepPose: true, noreact: true })
      + SFX(t, MK("splo1") + .1, 1320, 360, "SPLOOSH!", { size: 88, col: "#9DDCFF" }) },
  { t0: CB("a213"), kind: "CARD", subj: ["word-food"], scene: "a2", label: "CARD: the word card FOOD = ENERGY (All living things need food too. Food gives living things energy.)",
    render: (t) => insP(t, wordCard(t, LA("a213") + 1.4, "FOOD = ENERGY", { sub: "All living things need food." }) + chipIn(t, LA("a213") + .2, 960, 160, "ALL LIVING THINGS NEED FOOD", 50, "#E36A12", "#fff"), { c0: "#FFF4E0", c1: "#FFD49A" }) },
  { t0: CB("a214"), kind: "CU", subj: ["basil"], scene: "a2", label: "CLOSE-UP: Basil, pointing, triumphant: So the plants DO need biscuits!",
    render: (t) => buCU(t, "basil", { side: "R", set: "gd", poses: [[0, "pointing"]], look: -2 }) },
  { t0: CB("a215"), kind: "CU", subj: ["basil", "deflate"], scene: "a2", label: "CLOSE-UP: Basil deflates (Heart: No biscuits. Plants do not eat.); sad trombone (1 of 3)",
    render: (t) => buCU(t, "basil", { side: "L", set: "gd", h: 1250, y: 1500, poses: [[0, "sit"], [LA("a215") + .6, "worried"]], look: 3 }) + chipIn(t, LA("a215") + 1.2, 1300, 300, "✗ PLANTS EAT", 54, "#fff", "#E1251B") + SFX(t, MK("trom1") + .1, 1320, 620, "WAH-WAH...", { size: 70, d: 1.3 }) },
  { t0: CB("a216"), kind: "INS", subj: ["leaf-light"], scene: "a2", label: "INSERT: sun rays on a leaf; the leaf glows softly (TWINKLE!): Plants make their own food when there is light.",
    render: (t) => insP(t, TF(1000, 560, .95, sunLeaf(t, 1)) + chipIn(t, MK("twink") - .1, 1200, 900, "PLANTS MAKE THEIR OWN FOOD", 50, P.leafDeep, "#fff") + SFX(t, MK("twink") + .1, 1560, 240, "TWINKLE!", { size: 70, col: "#FFF2A8" }), { c0: "#FFFBE6", c1: "#FFE79A" }) },
  { t0: CB("a217"), kind: "CU", subj: ["glitch"], scene: "a2", label: "CLOSE-UP: GLITCH, oops pose: And in the dark storeroom, there was no light!",
    render: (t) => gCU(t, { side: "R", set: "gd", g: { poses: [[0, "out"]], faces: [[0, "oops"]], head: "!" } }) },
  { t0: CB("a218"), kind: "INS", subj: ["lid", "pip"], scene: "a2", label: "INSERT: the taped lid, Pip peels it (RIIIP!): And the lids were taped shut. No air!",
    render: (t) => { const r = MK("riip2"); return gdCU(t, 900, 760, 2.2, 6, { plants: false }) + TF(900, 1080, 2.1, boxC(t, { label: "NON-LIVING", tape: t < r + .2, open: t >= r + .2 ? eo(clamp((t - r - .2) / .4)) : 0, plant: "bean" })) + stageCast("pip", 1600, 1280, 760, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + SFX(t, r + .1, 560, 380, "RIIIP!", { size: 90 }); } },
  { t0: CB("a219"), kind: "MED", subj: ["momo-breath"], scene: "a2", label: "MEDIUM: Momo takes a big breath, cheeks puffed (HAAA!): All living things need air. They breathe in air that contains oxygen.",
    render: (t) => { const h0 = MK("haaa"), puff = ss(h0 - .2, h0 + .4, t) * (1 - ss(h0 + 1.4, h0 + 1.8, t)); return gdCU(t, 1100, 760, 1.6, 4) + stageCast("momo", 900, 1160, 760 * (1 + .05 * puff), t, { poses: [[0, "sit"], [h0 - .2, "surprised"], [h0 + 1.8, "sit"]] })
      + SFX(t, h0 + 1.5, 1380, 420, "HAAA!", { size: 92 }) + chipIn(t, LA("a219") + .4, 1420, 220, "ALL LIVING THINGS NEED AIR", 46, "#2EC4B6", "#fff") + chipIn(t, h0 + .3, 1420, 330, "AIR CONTAINS OXYGEN", 44); } },
  { t0: CB("a220"), kind: "INS", subj: ["lids-open"], scene: "a2", label: "INSERT: the box lids open, leaves lift a little: Without air, plants and animals cannot stay alive.",
    render: (t) => { const u = clamp((t - LA("a220")) / 2.5); return gdCU(t, 900, 760, 2.0, 6, { plants: false }) + TF(560, 1060, 1.5, boxC(t, { open: 1, plant: "bean" })) + TF(1060, 1060, 1.5, boxC(t, { open: 1, plant: "sun" })) + TF(1500, 1060, 1.5, boxC(t, { open: 1, plant: "mimosa" }))
      + [560, 1060, 1500].map((x, i) => `<path d="M${x - 40} ${700 - 30 * u} q20 -30 40 0 t40 0" stroke="#fff" stroke-width="8" fill="none" opacity="${n2(.7 * u)}"/>`).join(""); } },
  // ---- PAUSE & PREDICT 2: the bean test
  { t0: SCN.pp2.t0, kind: "CARD", subj: ["pp"], scene: "pp2", label: "CARD: PAUSE & PREDICT: Let's check! Think about this first.", nologo: true, render: (t) => ppCard(t, SCN.pp2.t0) },
  { t0: CB("a222"), kind: "INS", subj: ["think-beans"], scene: "pp2", label: "INSERT: the 4-s Think! (the question stays on screen): three pots DARK CUPBOARD · NO WATER · WATER AND LIGHT",
    render: (t) => thinkCard(t, MK("think2"), "Three bean plants, one week. Which one stays healthy?", ["DARK CUPBOARD", "NO WATER", "WATER AND LIGHT"].map((lab, i) => TF(260 + i * 450, 960, 2.3, beanP(t, "seed", { label: lab }) + `<path d="M0 -86 C -4 -110 4 -126 0 -140" stroke="${LEAFD}" stroke-width="6" fill="none"/><path d="M0 -140 C -16 -156 -34 -146 -30 -136 C -18 -132 -6 -136 0 -140 Z M0 -140 C 16 -156 34 -146 30 -136 C 18 -132 6 -136 0 -140 Z" fill="${LEAFL}" stroke="${LEAFD}" stroke-width="3"/>`)).join("")) },
  { t0: CB("a223"), kind: "MED", subj: ["pip-clipboard"], scene: "pp2", label: "MEDIUM: Pip holds up a clipboard: Our class did this test. Here are the photos from a week later!",
    render: (t) => gdCU(t, 1100, 760, 1.6, 4) + stageCast("pip", 700, 1160, 740, t, { look: 3, poses: [[0, "pointing"]] }) + TF(1320, 760, 1.2, clipboardP()) + chipIn(t, LA("a223") + 2.2, 1320, 200, "ONE WEEK LATER", 50) },
  { t0: CB("a224"), kind: "INS", subj: ["bean-pale"], scene: "pp2", label: "INSERT: the pale, thin seedling: Momo: The one in the dark cupboard is pale and weak.",
    render: (t) => insP(t, TF(760, 560, 1.25, photoP(`<g transform="translate(0 110) scale(.8)">${beanP(t, "pale")}</g>`, "DARK CUPBOARD", { id: "pa", bg: "#3A3354" })) + stageCast("momo", 1500, 1140, 640, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + chipIn(t, LA("a224") + 1.6, 760, 990, "PALE AND WEAK", 50, "#fff", INK4), { c0: "#F1EEF8", c1: "#CFC8E0" }) },
  { t0: CB("a225"), kind: "INS", subj: ["bean-dry"], scene: "pp2", label: "INSERT: the wilted seedling: Basil: The one with no water is dry and drooping.",
    render: (t) => insP(t, TF(1160, 560, 1.25, photoP(`<g transform="translate(-20 110) scale(.9)">${beanP(t, "dry")}</g>`, "NO WATER", { id: "dr", bg: "#F7E9C8" })) + stageCast("basil", 420, 1140, 640, t, { look: 3, poses: [[0, "thinking"]] }) + chipIn(t, LA("a225") + 1.5, 1160, 990, "DRY AND DROOPING", 50, "#fff", INK4), { c0: "#FFF6E0", c1: "#F0D9A8" }) },
  { t0: CB("a226"), kind: "INS", subj: ["bean-healthy"], scene: "pp2", label: "INSERT: the healthy seedling (DING!): Pip: The one with water and light is green and strong!",
    render: (t) => insP(t, TF(760, 560, 1.25, photoP(`<g transform="translate(0 110) scale(.8)">${beanP(t, "healthy")}</g>`, "WATER AND LIGHT", { id: "he", bg: "#DFF6FF" })) + stageCast("pip", 1500, 1140, 620, t, { flip: true, look: -3, poses: [[0, "cheer"], [LB("a226") + .9, "sit"]], achieved: true }) + chipIn(t, MK("ding2") - .1, 760, 990, "GREEN AND STRONG", 50, P.leafDeep, "#fff") + SFX(t, MK("ding2") + .1, 1240, 260, "DING!", { size: 84 }), { c0: "#ECFFF0", c1: "#BDEBC6" }) },
  { t0: CB("a227"), kind: "INS", subj: ["card3-answer2"], scene: "pp2", label: "INSERT: card 3 glows; score: YOU and Momo +1: Card three! Living things need water, food and air.",
    render: (t) => bg("stage") + TF(330, 470, .5, pkCard(t, 1, PICK2.L[0], PICK2.ic[0](t), { id: "b" })) + TF(330, 850, .5, pkCard(t, 2, PICK2.L[1], PICK2.ic[1](t), { id: "b" })) + TF(1100, 560, 1.1, pkCard(t, 3, PICK2.L[2], PICK2.ic[2](t), { glow: .9, stamp: MK("coin2"), id: "b" }))
      + chipIn(t, MK("coin2") + .8, 1100, 1000, "WATER · FOOD · AIR", 52, P.leafDeep, "#fff") + SFX(t, MK("coin2") + .05, 1700, 300, "DING!", { size: 84 }) },
  { t0: CB("a228"), kind: "CU", subj: ["momo"], scene: "pp2", label: "CLOSE-UP: Momo, cheer pose: We tested it, and we watched what happened.",
    render: (t) => buCU(t, "momo", { side: "L", set: "gd", poses: [[0, "cheer"], [LB("a228") + .6, "sit"]], co: { achieved: true } }) },
  { t0: MK("water") - .05, kind: "WIDE", subj: ["trio", "plants-sun"], scene: "pp2", label: "WIDE: the trio set every plant in the sun, watering cans going (SPLOOSH! SPLOOSH!)",
    render: (t) => { const c = VD_WIDE(); return setBG(t, "gd", c, { props: () => gdProps(t) }) + budW(c, "momo", 440, 1040, 340, t, { poses: [[0, "sit"]], held: heldThing("momo", (tt) => canP(tt, 25, 1), 40, 40), keepPose: true, noreact: true })
      + budW(c, "pip", 900, 1040, 330, t, { poses: [[0, "sit"]], held: heldThing("pip", (tt) => canP(tt, 25, 1), 40, 40), keepPose: true, noreact: true }) + budW(c, "basil", 1300, 1040, 340, t, { flip: true, poses: [[0, "cheer"]], achieved: true })
      + SFX(t, MK("water") + .1, 480, 380, "SPLOOSH!", { size: 80, col: "#9DDCFF" }) + SFX(t, MK("water") + 1.0, 1000, 340, "SPLOOSH!", { size: 80, col: "#9DDCFF", rot: 6 }); } },
  { t0: CB("a229"), kind: "MED", subj: ["lim"], scene: "pp2", label: "MEDIUM: Uncle Lim with his kopi: Wah, who put my money plant in box?",
    render: (t) => gdCU(t, 1200, 740, 1.6, 4) + TF(500, 1080, 1.1, moneyP(t, 0)) + limAt(t, 1150, 1180, 1.25, {}) },
  { t0: CB("a230"), kind: "CU", subj: ["glitch", "droop"], scene: "pp2", label: "CLOSE-UP: GLITCH, drooping: Me. Sorry, Uncle Lim.",
    render: (t) => gCU(t, { side: "L", set: "gd", g: { poses: [[0, "droop"]], faces: [[0, "sad"]] } }) },
  { t0: CB("a231"), kind: "MED", subj: ["lim", "glitch"], scene: "pp2", label: "MEDIUM: Uncle Lim pats GLITCH's head (PAT PAT): Never mind lah. You learning, right?",
    render: (t) => gdCU(t, 1000, 740, 1.6, 4) + limAt(t, 760, 1180, 1.25, { wave: t >= MK("pat1"), flip: 1 }) + g3(t, 1120, 1100, 500, { poses: [[0, "droop"], [LB("a231") - .4, "idle"]], faces: [[0, "sad"], [MK("pat1") + .8, "happy"]], flip: true }) + SFX(t, MK("pat1") + .1, 1180, 420, "PAT PAT", { size: 76 }) },
  { t0: CB("a232"), kind: "CU", subj: ["glitch", "perk"], scene: "pp2", label: "CLOSE-UP: GLITCH perks up: Yes! Show me the data.",
    render: (t) => gCU(t, { side: "R", set: "gd", g: { poses: [[0, "up"], [LA("a232") + 1.2, "idle"]], faces: [[0, "happy"]], hop: [LA("a232")] } }) },
  { t0: CB("a233"), kind: "INS", subj: ["three-photos"], scene: "pp2", label: "INSERT: the three photos side by side: Dark, no water: weak. Water and light: strong.",
    render: (t) => insP(t, TF(390, 520, .9, photoP(`<g transform="translate(0 110) scale(.8)">${beanP(t, "pale")}</g>`, "DARK CUPBOARD", { id: "pa3", bg: "#3A3354", rot: -3 })) + TF(860, 520, .9, photoP(`<g transform="translate(-20 110) scale(.9)">${beanP(t, "dry")}</g>`, "NO WATER", { id: "dr3", bg: "#F7E9C8", rot: 2 }))
      + TF(1330, 520, .9, photoP(`<g transform="translate(0 110) scale(.8)">${beanP(t, "healthy")}</g>`, "WATER AND LIGHT", { id: "he3", bg: "#DFF6FF", rot: -2 })) + chipIn(t, LA("a233") + .3, 620, 900, "WEAK", 56, "#fff", "#E1251B") + chipIn(t, LA("a233") + 2.0, 1330, 900, "STRONG", 56, P.leafDeep, "#fff") + stageCast("pip", 1750, 1120, 420, t, { flip: true, look: -3, poses: [[0, "pointing"]] })) },
  { t0: MK("bzzt2") - .05, kind: "CU", subj: ["glitch-screen"], scene: "pp2", label: "CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored!",
    render: (t) => gCU(t, { side: "L", set: "gd", x: 760, h: 900, y: 1180, g: { bzzt: MK("bzzt2"), faces: [[0, "happy"]] } }) + SFX(t, MK("bzzt2") + .05, 1400, 420, "BZZT!", { size: 96 }) },
  { t0: MK("log2") - .05, kind: "CARD", subj: ["log2"], scene: "pp2", label: "CARD (full frame): P3 LOG · ENTRY 2 · LESSON: LIVING THINGS NEED WATER, FOOD AND AIR · PLANTS MAKE THEIR OWN FOOD WHEN THERE IS LIGHT · BEATEN BY: TEST IT AND WATCH", nologo: true,
    render: (t) => logCardP3(t, MK("log2"), 2, ["LIVING THINGS NEED WATER, FOOD AND AIR.", "PLANTS MAKE THEIR OWN FOOD", "WHEN THERE IS LIGHT."], ["TEST IT AND WATCH"]) },
  { t0: CB("a235"), kind: "MED", subj: ["glitch", "momo", "plate"], scene: "pp2", label: "MEDIUM: GLITCH hands Momo the biscuit plate: No more biscuits. Biscuits are for Momo.",
    render: (t) => gdCU(t, 900, 740, 1.6, 4) + stageCast("momo", 560, 1180, 720, t, { look: 4, poses: [[0, "surprised"]] }) + g3(t, 1320, 1110, 540, { flip: true, poses: [[0, "hold"]], faces: [[0, "happy"]], held: TF(250, 480, 1.3, biscuitPlate()) }) },
  { t0: CB("a236"), kind: "CU", subj: ["momo", "crunch"], scene: "pp2", label: "CLOSE-UP: Momo, cheer, crumbs (CRUNCH!): Best. Lesson. Ever.",
    render: (t) => buCU(t, "momo", { side: "R", set: "gd", poses: [[0, "cheer"], [LB("a236") + .8, "sit"]], co: { achieved: true } }) + SFX(t, MK("crunch") + .2, 560, 420, "CRUNCH!", { size: 92 })
      + [...Array(6)].map((_, i) => { const u = (t * 1.3 + i / 6) % 1; return `<circle cx="${n2(1200 + 40 * Math.sin(i * 2))}" cy="${n2(640 + 200 * u)}" r="7" fill="#E0A458" opacity="${n2(1 - u)}"/>`; }).join("") },
  { t0: CB("a237"), kind: "MED", subj: ["glitch", "zoom"], scene: "pp2", label: "MEDIUM: GLITCH zips off (ZOOM!): Now I will finish the sorting by myself!",
    render: (t) => gCU(t, { side: "L", set: "gd", x: 760, h: 560, y: 1040, g: { poses: [[0, "up"]], faces: [[0, "proud"]], zip: (t - MK("zoom") - .3) / .6, zipDir: 1 } }) + SFX(t, MK("zoom") + .35, 1300, 520, "ZOOM!", { size: 100 }) },
  { t0: CB("a238"), kind: "TWO", subj: ["pip", "basil"], scene: "pp2", label: "TWO-SHOT: Pip and Basil reach after him: GLITCH, wait!",
    render: (t) => gdCU(t, 900, 740, 1.6, 4) + stageCast("pip", 760, 1180, 720, t, { poses: [[0, "pointing"]], look: 6 }) + stageCast("basil", 1240, 1180, 740, t, { poses: [[0, "surprised"]], look: 6 }) },
];
