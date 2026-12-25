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
// v2: THE SHRINK RIDE 1 (inside Momo's sunflower leaf). TRS = the transition style (../transitions.js): Sparkle Warp, the plants / life
// theme's style (TRANSITIONS.md); one style for both rides. The shrink IN is a camera move (2 in the episode: this and the mimosa); the POP!
// back is not.
const TRS = "warp";
// the sparkle ring round the riders (Heart's "Hold on tight!"): stars orbiting an ellipse; back half behind the cast, front half in front
const sparkRing = (t, t0, cx, cy, rx, ry, front) => { if (t < t0) return ""; const a0 = ramp(t, t0, .4); let s = "";
  for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2 + (t - t0) * 2.2, y = cy + Math.sin(a) * ry; if ((Math.sin(a) > 0) !== front) continue; const r = 14 + 6 * Math.sin(t * 7 + i);
    s += TF(cx + Math.cos(a) * rx, y, 1, `<path d="M0 ${-r} L${r * .3} ${-r * .3} L${r} 0 L${r * .3} ${r * .3} L0 ${r} L${-r * .3} ${r * .3} L${-r} 0 L${-r * .3} ${-r * .3} Z" fill="#FFF2A8" stroke="#FFC83A" stroke-width="3" opacity="${n2(a0)}"/>`); }
  return s; };
// the garden WIDE by Momo's sunflower: the trio and GLITCH (drawn through buddy(), so the transition can lift them all out)
function gardenSun(t, o = {}) { const c = VD_WIDE(), dr = o.tall ? 0 : .5;
  return setBG(t, "gd", c, { props: () => "" }) + TF(1720, 1010, 1.5, sunflowerP(t, dr)) + (o.sparkle !== undefined ? sparkRing(t, o.sparkle, 820, 900, 640, 110, false) : "")
    + stageCast("momo", 360, 1040, 330, t, { look: 3, poses: o.mp || [[0, "sit"]] }) + stageCast("pip", 700, 1040, 320, t, { poses: o.pp || [[0, "sit"]] }) + stageCast("basil", 1040, 1040, 330, t, { flip: true, look: -2, poses: o.bp || [[0, "sit"]] })
    + (o.gd ? g3(t, 1420, 1040, 210, { flip: true, faces: [[0, "happy"]], poses: [[0, "idle"]] }) : stageCast("glitch3", 1420, 1040, 210, t, { flip: true, faces: [[0, "happy"]], poses: [[0, "idle"]] })) + (o.sparkle !== undefined ? sparkRing(t, o.sparkle, 820, 900, 640, 110, true) : ""); }
// the ride's WIDE inside the leaf: the riders on the vein floor
function rideLeafWide(t, o = {}) { return leafWorld(t, { light: 1, glow: o.glow === undefined ? .35 : o.glow, dim: o.dim || 0, bubbles: o.bubbles })
  + stageCast("momo", 520, 1000, 300, t, { look: 3, poses: o.mp || [[0, "surprised"]] }) + stageCast("pip", 860, 1000, 290, t, { poses: o.pp || [[0, "sit"]] }) + stageCast("basil", 1200, 1000, 300, t, { flip: true, look: -2, poses: o.bp || [[0, "surprised"]] })
  + (o.gd ? g3(t, 1560, 1000, 200, { flip: true, faces: [[0, o.gface || "surprised"]], poses: [[0, "up"]] }) : stageCast("glitch3", 1560, 1000, 200, t, { flip: true, faces: [[0, o.gface || "surprised"]], poses: [[0, "up"]] })); }
const SH_A2 = () => [
  // ================= ACT BREAK 1 · 12:00 NOON =================
  { t0: MK("clk2"), kind: "CARD", subj: ["clock"], scene: "clk2", label: "CARD: the clock card 12:00 NOON · TRUCK AT 5:00 P.M. (TICK! TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk2"), 12, "12:00 NOON") + SFX(t, MK("clk2") + .2, 520, 220, "TICK!", { size: 80 }) + SFX(t, MK("clk2") + .9, 620, 900, "TICK!", { size: 80, rot: 6 }) },
  { t0: MK("creak"), kind: "INS", subj: ["storeroom"], scene: "brk1", label: "INSERT: the storeroom door opens (CREAK): dark; the boxed sunflowers and beans drooping, lids taped",
    render: (t) => { const d = clamp((t - MK("creak")) / 1.2), inBox = (x, k, plant) => TF(x, 1010, k, plant + boxC(t, { label: "NON-LIVING", tape: 1, w: 300, h: 190 }));
      return storeroom(t, { door: eo(d) }) + inBox(640, 1.25, TF(0, -60, 1.0, sunflowerP(t, 1))) + inBox(1120, 1.05, TF(0, -60, .9, beanP(t, "dry"))) + inBox(1520, 1.0, TF(0, -60, .8, beanP(t, "pale")))
      + TF(1120, 1010 - 1.05 * 210, 1.0, biscuitPlate(.8)) + SFX(t, MK("creak") + .1, 480, 300, "CREEEAK!", { size: 84, col: "#FFE9A8" }); } },
  { t0: CB("b01"), kind: "CU", subj: ["momo"], scene: "brk1", label: "CLOSE-UP: Momo, worried: My sunflowers are drooping!",
    render: (t) => buCU(t, "momo", { side: "L", set: (t) => storeCU(t, { door: 1 }), poses: [[0, "surprised"]], look: 3 }) },
  { t0: CB("b02"), kind: "MED", subj: ["glitch", "rule3"], scene: "brk1", label: "MEDIUM: GLITCH; header RULE 3 · LIVING THINGS EAT: PLANTS NEED BISCUITS",
    render: (t) => gCU(t, { side: "R", set: (t) => storeroom(t, { door: 1 }), h: 540, y: 1040, x: 1300, g: { poses: [[0, "proud"]], faces: [[0, "proud"]] }, sign: [MK("r3") - .3, "RULE 3 · LIVING THINGS EAT: PLANTS NEED BISCUITS", { k: .95 }], under: TF(520, 900, 1.4, biscuitPlate()) }) },
  { t0: CB("b03"), kind: "TWO", subj: ["momo", "sunflower", "biscuit"], scene: "brk1", label: "TWO-SHOT (v3 COUNTER-EXAMPLE): Momo holds a biscuit to the sunflower; nothing happens (CHIRP... CHIRP...); the orange ? on RULE 3: But plants don't have mouths! Have you ever seen a sunflower chew?",
    render: (t) => storeCU(t, { door: 1 }, 1200, 620, 1.7) + TF(1300, 1040, 1.6, sunflowerP(t, 1)) + stageCast("momo", 560, 1300, 900, t, { look: 4, poses: [[0, "sit"]], held: heldThing("momo", () => `<g transform="translate(150 -40)"><circle r="44" fill="#E0A458" ${OL(6)}/>${[[-14, -10], [12, -14], [0, 12], [18, 10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="5" fill="#9A6230"/>`).join("")}</g>`), keepPose: true, noreact: true })
      + ruleTag(t, "r3", CB("b03"), 960, 90) + butWait(t, LA("b03") - .05, 600, 220, .9) + SFX(t, MK("chirpB") + .1, 1500, 300, "CHIRP... CHIRP...", { size: 56, d: 1.2 }) },
  { t0: CB("b04"), kind: "CU", subj: ["pip"], scene: "brk1", label: "CLOSE-UP (v3 NEW IDEA): Pip, thinking: Maybe plants get what they need another way. Water? Light?",
    render: (t) => buCU(t, "pip", { side: "R", set: (t) => storeCU(t, { door: 1 }, 500, 600), poses: [[0, "thinking"]], look: -3, extra: ruleTag(t, "r3", CB("b04"), 760, 90) + ideaTag(t, LA("b04") + 1.8, 680, 330, "WATER? LIGHT?", .95) }) },
  // ================= PICK 2 =================
  { t0: SCN.pick2.t0, kind: "WIDE", subj: ["board"], scene: "pick2", label: "WIDE: pick board (DING!): Pick two! What do these plants need? (the question on screen)",
    render: (t) => bg("stage") + (t >= LA("a201") + 1.0 ? qLine(PICK2.q) : "") + pickBoard(t, PICK2, { slide: 1, t0: SCN.pick2.t0 + .15, id: "p2" }) + SFX(t, MK("pk2"), 1700, 200, "DING!", { size: 84 }) },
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
  { t0: SCN.a2.t0, kind: "INS", subj: ["sunflower", "momo"], scene: "a2", label: "INSERT: Momo beside the drooping sunflower in the storeroom: Is my sunflower sad?",
    render: (t) => storeroom(t, { door: 1 }) + TF(1180, 1010, 1.7, sunflowerP(t, 1)) + stageCast("momo", 470, 1260, 800, t, { look: 4, poses: [[0, "thinking"]] }) },
  { t0: CB("a209"), kind: "INS", subj: ["wilting"], scene: "a2", label: "INSERT: a red trace on the drooping stem; the word card WILTING (It's not sad. It is wilting. It does not have enough water.)",
    render: (t) => { const L = LA("a209"), tr = clamp((t - L - .6) / 1.2); return insP(t, TF(620, 1040, 2.1, sunflowerP(t, 1)) + TF(620, 1040, 2.1, redTrace("M-30 -120 Q-20 -360 30 -200", tr, 12, 2.1)) + wordCard(t, MK("kwWilt") - .1, "WILTING", { x: 1340, y: 420, size: 120 })
      + chipIn(t, LA("a209") + 3.0, 1340, 700, "NOT ENOUGH WATER", 50, "#3A8DFF", "#fff"), { c0: "#E9F5FF", c1: "#BFDDF5" }); } },
  // ---- MUSIC ONLY (about 7 s, no words): the boxes out into the sun; Momo waters each pot (SPLOOSH!); the sunflower lifts a little
  { t0: MK("mont2"), kind: "WIDE", subj: ["trio", "carry"], scene: "a2", label: "WIDE (MUSIC ONLY): the trio carry the boxes out of the storeroom into the sun (the carry pose is not painted yet: the sitting paintings, code boxes between the paws)",
    render: (t) => { const c = VD_WIDE(), u = clamp((t - MK("mont2")) / 2.8); return setBG(t, "gd", c, { props: () => "" }) + carry("momo", 360 + 300 * u, 1040, 340, t, "sun") + carry("pip", 820 + 300 * u, 1040, 330, t, "bean") + carry("basil", 1280 + 300 * u, 1040, 340, t, "bean", { flip: true })
      + SFX(t, MK("mont2") + .6, 1500, 300, "HUP!", { size: 70 }); } },
  { t0: MK("mont2") + 2.6, kind: "INS", subj: ["momo-water", "pots"], scene: "a2", label: "INSERT (MUSIC ONLY): Momo waters each pot (SPLOOSH! SPLOOSH!)",
    render: (t) => { const m = MK("mont2") + 2.6; return gdCU(t, 500, 760, 2.0, 6, { plants: false }) + TF(1150, 1080, 1.1, beanP(t, "dry")) + TF(1550, 1080, 1.1, beanP(t, t < m + 1.4 ? "dry" : "healthy")) + stageCast("momo", 560, 1300, 900, t, { poses: [[0, "sit"]], held: heldThing("momo", (tt) => canP(tt, 25, 1), 40, 40), keepPose: true, noreact: true })
      + SFX(t, m + .2, 1250, 420, "SPLOOSH!", { size: 64, col: "#9DDCFF" }) + SFX(t, m + 1.2, 1600, 300, "SPLOOSH!", { size: 64, col: "#9DDCFF", rot: 6 }); } },
  { t0: MK("mont2") + 5.0, kind: "INS", subj: ["sunflower-lift"], scene: "a2", label: "INSERT (MUSIC ONLY): in the sun, watered, the sunflower lifts a little",
    render: (t) => { const m = MK("mont2") + 5.0, u = clamp((t - m - .2) / 1.8); return gdCU(t, 1200, 700, 2.2, 6, { plants: false }) + TF(1660, 210, 1, `<circle r="96" fill="#FFD23A" ${OL(8)}/>` + [...Array(12)].map((_, i) => `<path d="M0 -120 V-160" stroke="#FFB800" stroke-width="12" stroke-linecap="round" transform="rotate(${n2(i * 30 + t * 12)})"/>`).join("")) + TF(960, 1040, 1.8, sunflowerP(t, 1 - .5 * eo(u))) + SFX(t, m + 1.0, 1440, 420, "TA-DA!", { size: 66 }); } },
  { t0: CB("a211"), kind: "INS", subj: ["pip-bottle"], scene: "a2", label: "INSERT: Pip drinks from his bottle (GLUG!): All living things need water. We need water to digest food.",
    render: (t) => gdCU(t, 800, 760, 2.0, 6, { plants: false }) + stageCast("pip", 760, 1300, 980, t, { poses: [[0, "sit"]], held: heldThing("pip", () => `<g transform="rotate(-25)">${bottleP()}</g>`, 0, 40), keepPose: true, noreact: true })
      + SFX(t, MK("glug") + .1, 1400, 460, "GLUG!", { size: 92 }) },
  { t0: CB("a212"), kind: "CU", subj: ["momo-can"], scene: "a2", label: "CLOSE-UP: Momo with the watering can: And plants need water to make food.",
    render: (t) => gdCU(t, 1300, 760, 2.0, 6, { plants: false }) + stageCast("momo", 1240, 1420, 1080, t, { flip: true, poses: [[0, "sit"]], held: heldThing("momo", (tt) => canP(tt, 10, 0), 40, 40), keepPose: true, noreact: true }) },
  { t0: CB("a214"), kind: "CU", subj: ["basil"], scene: "a2", label: "CLOSE-UP: Basil, pointing, triumphant: So the plants DO need biscuits! Leave it to the expert!",
    render: (t) => buCU(t, "basil", { side: "R", set: "gd", poses: [[0, "pointing"]], look: -2 }) },
  { t0: CB("a215"), kind: "CU", subj: ["basil", "deflate"], scene: "a2", label: "CLOSE-UP: Basil deflates (Heart: No biscuits. Plants do not eat.); sad trombone (1 of 3)",
    render: (t) => buCU(t, "basil", { side: "L", set: "gd", h: 1250, y: 1500, poses: [[0, "sit"], [LA("a215") + .6, "worried"]], look: 3 }) + ruleTag(t, "r3", LA("a215") - .1, 900, 150, { k: .7 }) + SFX(t, MK("trom1") + .1, 1320, 620, "WAH-WAH...", { size: 70, d: 1.3 }) },
  { t0: CB("a216"), kind: "WIDE", subj: ["trio", "glitch", "sunflower", "sparkle"], scene: "a2", label: "WIDE: a sparkle rings the trio and GLITCH by the sunflower (TWINKLE!): Want to see how a plant gets its food? Hold on tight!",
    render: (t) => gardenSun(t, { sparkle: MK("twink") - .3 }) + SFX(t, MK("twink") + .1, 760, 250, "TWINKLE!", { size: 70, col: "#FFF2A8" }) },
  // ---- MOVE 1 (camera move 1 of 2): THE SHRINK into Momo's sunflower leaf (Sparkle Warp; WHOOSH!)
  TRX.shot("shrink", TRS, MK("shrinkmove1"), { src: (t) => gardenSun(t, {}), dst: (t) => rideLeafWide(t), at: [1700, 720], word: "WHOOSH!", scene: "a2", hud: false, label: "MOVE 1 (camera move 1 of 2): THE SHRINK: the camera dives with the trio and GLITCH into Momo's sunflower leaf (Sparkle Warp, leaf-green tunnel; WHOOSH!)" }),
  { t0: MK("shrinkmove1") + TRX.dur(TRS, "shrink"), kind: "WIDE", subj: ["leaf-inside", "trio", "glitch"], scene: "ride1", label: "WIDE (the ride): a green world, light streaming down through the leaf: We're inside Momo's sunflower leaf!",
    render: (t) => rideLeafWide(t, { pp: [[0, "surprised"], [LA("a2s1") + .4, "pointing"]] }) },
  { t0: CB("a2s2"), kind: "CU", subj: ["light-shafts", "momo"], scene: "ride1", label: "CLOSE-UP: Momo, big, points up at the shafts of sunlight pouring in: Look! The light is pouring in!",
    render: (t) => leafCU(t, { light: 1, glow: .5 * ramp(t, LA("a2s2"), 1.5) }, 600, 500, 1.8) + stageCast("momo", 1240, 1440, 1120, t, { flip: true, look: -2, poses: [[0, "pointing"]] }) },
  { t0: CB("a2s3"), kind: "INS", subj: ["glow", "food-star"], scene: "ride1", label: "INSERT: a soft glow builds where the light lands; a small food-star (TWINKLE!): Plants do not eat, but they can make their own food when there is light.",
    render: (t) => leafWorld(t, { light: 1, glow: .5 + .5 * ramp(t, LA("a2s3"), 2) }) + `<defs><radialGradient id="a2bl" cx=".5" cy=".56" r=".55"><stop offset="0" stop-color="#FFF8C8" stop-opacity=".85"/><stop offset=".55" stop-color="#FFE98A" stop-opacity=".35"/><stop offset="1" stop-color="#2E6B3A" stop-opacity=".55"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#a2bl)"/>` + TF(960, 600, 2.2 * spring(t, LA("a2s3") + .4, .4) * (1 + .06 * Math.sin(t * 6)), `<path d="M0 -62 L16 -20 L60 -18 L26 10 L38 54 L0 30 L-38 54 L-26 10 L-60 -18 L-16 -20 Z" fill="#FFC83A" stroke="${INK4}" stroke-width="7" stroke-linejoin="round"/><circle cx="-12" cy="-4" r="5" fill="${INK4}"/><circle cx="12" cy="-4" r="5" fill="${INK4}"/><path d="M-12 12 Q0 22 12 12" stroke="${INK4}" stroke-width="5" fill="none" stroke-linecap="round"/>`) + chipIn(t, LA("a2s3") + 2.6, 960, 200, "FOOD MADE WHEN THERE IS LIGHT", 50, P.leafDeep, "#fff") + SFX(t, LA("a2s3") + .5, 1400, 520, "TWINKLE!", { size: 66, col: "#FFF2A8" }) },
  { t0: CB("a2s4"), kind: "CARD", subj: ["word-food"], scene: "ride1", label: "CARD: the word card FOOD = ENERGY (All living things need food. Food provides living things with energy.)",
    render: (t) => leafWorld(t, { light: 1, glow: 1, star: -9, sx: 1640, sy: 860 }) + chipIn(t, LA("a2s4") + .1, 960, 170, "ALL LIVING THINGS NEED FOOD", 50, "#E36A12", "#fff") + wordCard(t, LA("a2s4") + 1.6, "FOOD = ENERGY", { y: 560 }) },
  { t0: CB("a217"), kind: "CU", subj: ["glitch"], scene: "ride1", label: "CLOSE-UP: GLITCH, oops pose: In the dark storeroom, there was no light!",
    render: (t) => leafCU(t, { light: 1, glow: .6 }, 1400, 800) + g3(t, 1260, 1060, 720, { flip: true, poses: [[0, "out"]], faces: [[0, "oops"]], head: "!" }) },
  { t0: MK("dim") + .02, kind: "WIDE", subj: ["cloud", "trio", "glitch"], scene: "ride1", label: "WIDE: a cloud passes over: the light dims, the glow fades; the riders look up",
    render: (t) => rideLeafWide(t, { dim: .55 + .45 * ramp(t, MK("dim"), .7), mp: [[0, "surprised"]], pp: [[0, "surprised"]], bp: [[0, "worried"]], gface: "oops" }) + SFX(t, MK("dim") + .2, 1500, 300, "WHOOO...", { size: 66, col: "#DDE8F2" }) },
  { t0: CB("a218"), kind: "MED", subj: ["pip"], scene: "ride1", label: "MEDIUM: Pip gasps for effect, then laughs (still dim): And the lids were taped shut. No air!",
    render: (t) => leafCU(t, { light: 1, dim: 1 }, 500, 760) + stageCast("pip", 760, 1420, 1100, t, { look: 2, poses: [[0, "surprised"], [LB("a218") - .4, "cheer"]], achieved: true }) },
  { t0: CB("a219"), kind: "INS", subj: ["air-bubbles"], scene: "ride1", label: "INSERT: tiny air bubbles drift through the leaf: All living things need air. They breathe in air that contains oxygen.",
    render: (t) => leafCU(t, { light: 1, dim: 1 - ramp(t, LA("a219") + 2.5, 2.5) * .5 }, 960, 400, 1.8) + `<rect width="1920" height="1080" fill="#BFF3FF" opacity=".28"/>` + leafWorld(t, { light: 0, bubbles: MK("bubbles") - 1.2 }).split("<!--B-->")[1] + chipIn(t, LA("a219") + .4, 960, 180, "ALL LIVING THINGS NEED AIR", 50, "#2EC4B6", "#fff") + chipIn(t, MK("bubbles") + 1.2, 960, 300, "AIR CONTAINS OXYGEN", 46) },
  { t0: CB("a220"), kind: "WIDE", subj: ["glow-returns", "trio", "glitch"], scene: "ride1", label: "WIDE: the glow returns as the cloud passes: Without air, plants and animals cannot stay alive.",
    render: (t) => rideLeafWide(t, { dim: 0, glow: .6 + .4 * ramp(t, LA("a220"), 1.4), bubbles: LA("a220") - 3 }) },
  // ---- POP! back (not a camera move): full size, beside the sunflower
  TRX.shot("pop", TRS, MK("popmove1"), { src: (t) => rideLeafWide(t, { glow: 1, gd: 1 }), dst: (t) => gardenSun(t, { after: 1, gd: 1 }), scene: "ride1", hud: false, label: "POP! back (Sparkle Warp; not a camera move): the riders burst out of the leaf, full size, beside the sunflower" }),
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
  // ---- (B-PLOT) Uncle Lim peers into the lift, the letterboxes, a dustbin (on screen only for his own lines)
  { t0: CB("l03"), kind: "WIDE", subj: ["lim", "lift"], scene: "pp2", label: "WIDE (B-PLOT cutaway): Uncle Lim peers into the lift and the letterboxes: Money plant! Where are you?",
    render: (t) => lobby(t) + limAt(t, 1180, 1120, .95, { flip: Math.floor((t - LA("l03")) / 1.2) % 2 === 1 }) },
  { t0: CB("l04"), kind: "MED", subj: ["lim", "dustbin"], scene: "pp2", label: "MEDIUM (B-PLOT): Uncle Lim looks in a dustbin, scratches his head: Last time it never run away one.",
    render: (t) => lobby(t, { cam: 1 }) + limAt(t, 1180, 1250, 1.3, { flip: 1 }) + SFX(t, LA("l04") + .3, 600, 420, "HMM?", { size: 66 }) },
  { t0: CB("a232"), kind: "CU", subj: ["glitch"], scene: "pp2", label: "CLOSE-UP: GLITCH: Show me the data.",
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
  { t0: CB("a236"), kind: "CU", subj: ["momo", "crunch"], scene: "pp2", label: "CLOSE-UP: Momo, cheer, crumbs (CRUNCH!): Snack break! Best. Lesson. Ever.",
    render: (t) => buCU(t, "momo", { side: "R", set: "gd", poses: [[0, "cheer"], [LB("a236") + .8, "sit"]], co: { achieved: true } }) + SFX(t, MK("crunch") + .2, 560, 420, "CRUNCH!", { size: 92 })
      + [...Array(6)].map((_, i) => { const u = (t * 1.3 + i / 6) % 1; return `<circle cx="${n2(1200 + 40 * Math.sin(i * 2))}" cy="${n2(640 + 200 * u)}" r="7" fill="#E0A458" opacity="${n2(1 - u)}"/>`; }).join("") },
  { t0: CB("a237"), kind: "MED", subj: ["glitch", "zoom"], scene: "pp2", label: "MEDIUM: GLITCH zips off after his line (ZOOM!): Now I will finish the sorting by myself! Helping: one hundred percent!",
    render: (t) => gCU(t, { side: "L", set: "gd", x: 760, h: 560, y: 1040, g: { poses: [[0, "up"]], faces: [[0, "proud"]], zip: (t - LB("a237") - .05) / .45, zipDir: 1.7 } }) + SFX(t, LB("a237") + .05, 1300, 520, "ZOOM!", { size: 100 }) },
  { t0: CB("a238"), kind: "TWO", subj: ["pip", "basil"], scene: "pp2", label: "TWO-SHOT: Pip and Basil reach after him: GLITCH, wait!",
    render: (t) => gdCU(t, 900, 740, 1.6, 4) + stageCast("pip", 760, 1180, 720, t, { poses: [[0, "pointing"]], look: 6 }) + stageCast("basil", 1240, 1180, 740, t, { poses: [[0, "surprised"]], look: 6 }) },
];
