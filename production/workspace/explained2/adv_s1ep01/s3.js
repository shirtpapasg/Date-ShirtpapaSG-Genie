// s3.js: TheOneApp, ADVENTURE S1 EP1 "The Great Void Deck Sort": ACT BREAK 2 (3:30 P.M.: the mimosa folds, the SMALL STONES tray), ACT 3
// "Grow, Respond, Reproduce" (PICK 3 on the mimosa; respond: the mimosa re-opens, the money plant grows towards light, Momo shuts her eyes;
// grow: the height chart and the photo row; reproduce: seeds, spores, young born alive, eggs; extinct; P3 LOG ENTRY 3), THE CLIMAX (4:55
// P.M., the truck; PICK 4, the viewer's pick: the robot dog, check every clue), MISSION COMPLETE, THE CLOSE (Adventure's decided ending: the
// stamp, a buddy's recap, "Science wins again!", "Adventure complete!", the Learn-it-for-your-exam card; no "Now you know!", no Mark Sentence
// card), the like and subscribe beat (../subscribe_end.js), the blooper and GLITCH's sting. Then the whole shot list and the frame wrapper.
const PICK3 = { q: "The mimosa folded its leaves. What does that tell us?", L: [["IT IS", "BROKEN"], ["IT IS", "SHY"], ["IT RESPONDED", "TO A CHANGE"]], ic: [(t) => g3Chip(t), () => faceChip("basil"), () => faceChip("pip")] };
const PICK4 = { q: "Is the robot dog living or non-living?", L: [["LIVING:", "IT MOVES"], ["LIVING:", "IT RESPONDS"], ["CHECK EVERY", "CLUE"]], ic: [(t) => `<g transform="translate(0 70) scale(.62)">${toyDog(t, { sticker: false })}</g>`, (t) => `<g transform="translate(0 70) scale(.62)">${toyDog(t, { sticker: false, sit: 1 })}</g>`, () => `<g transform="scale(.42)">${checkCard(0)}</g>`] };
// the mimosa's fold through the act break and Act 3: folds at the tap (fwip), opens again after "a few minutes" (fwoop)
// v2: at the void deck it folds at GLITCH's tap (fwip) and is open again by Act 3 ("the leaves re-open after a few minutes"; the picks and
// the lock-in pass first); the shrunk-down ride has its own fold (mimFoldAt in adv1v2.js)
const mimFold = (t) => t < MK("fwip") ? 0 : t < SCN.pick3.t0 ? eo(clamp((t - MK("fwip")) / .6)) : 0;
// the void deck by the mimosa (Act 3's WIDE): the trio and GLITCH drawn through buddy(), so the SHRINK can lift them out
const MIMC = () => cam([700, 780], 1.3, [960, 560]);
function voidMim(t, o = {}) { const c = MIMC(), bw = (who, x, h, oo) => { const [X, Y] = camPt(c, [x, 1040]); return stageCast(who, X, Y, h * c[0], t, oo); };
  return setBG(t, "vd", c, { props: () => vdProps(t, { fold: 0 }) }) + W_(c, TF(500, 1000, .9, mimosaP(t, 0))) + (o.sparkle !== undefined ? sparkRing(t, o.sparkle, 900, 980, 820, 120, false) : "")
    + bw("momo", 200, 330, { poses: o.mp || [[0, "sit"]], look: 4 }) + bw("pip", 700, 320, { flip: true, poses: o.pp || [[0, "sit"]] }) + bw("basil", 945, 330, { flip: true, poses: o.bp || [[0, "sit"]] })
    + (o.gd ? g3(t, ...camPt(c, [1318, 1040]), 200 * c[0], { flip: true, faces: [[0, "happy"]], poses: [[0, "idle"]] }) : bw("glitch3", 1318, 200, { flip: true, faces: [[0, "happy"]], poses: [[0, "idle"]] })) + (o.sparkle !== undefined ? sparkRing(t, o.sparkle, 900, 980, 820, 120, true) : ""); }
// the ride's WIDE on the mimosa leaf: the riders on the midrib (fold: (i) -> 0..1 for each leaflet pair)
function rideMimWide(t, o = {}) { const f = o.fold || (() => 0), dk = o.dark === undefined ? 0 : o.dark;
  return mimWorld(t, { fold: f, dark: dk }) + stageCast("momo", 560, 1010, 290, t, { look: 3, poses: o.mp || [[0, "sit"]], ...(o.mo || {}) }) + stageCast("pip", 820, 1010, 280, t, { poses: o.pp || [[0, "sit"]] })
    + stageCast("basil", 1080, 1010, 290, t, { flip: true, look: -2, poses: o.bp || [[0, "sit"]] }) + (o.noG ? "" : o.gd ? g3(t, 1400, 1010, 190, { flip: true, faces: [[0, o.gface || "happy"]], poses: [[0, o.gpose || "idle"]], head: o.ghead }) : stageCast("glitch3", 1400, 1010, 190, t, { flip: true, faces: [[0, o.gface || "happy"]], poses: [[0, o.gpose || "idle"]], head: o.ghead })); }
const MIMF = () => mimFoldAt(MK("fwip3"), MK("fwoop"));
// the recycling things (cans and bottles) in an open box
const recycleBox = (t) => boxC(t, { open: 1, label: "RECYCLING" }) + [[-60, -180, "#C9D6E3"], [0, -190, "#E5484D"], [60, -176, "#9DDCFF"]].map(([x, y, c], i) => i === 2 ? TF(x, y + 30, .8, bottleP()) : `<rect x="${x - 22}" y="${y}" width="44" height="70" rx="8" fill="${c}" ${OL(5)}/>`).join("");
const SH_A3 = () => [
  // ================= ACT BREAK 2 · 3:30 P.M. =================
  { t0: MK("clk3"), kind: "CARD", subj: ["clock"], scene: "clk3", label: "CARD: the clock card 3:30 P.M. · TRUCK AT 5:00 P.M. (TICK! TICK! TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk3"), 15.5, "3:30 P.M.") + [0, .6, 1.2].map((d, i) => SFX(t, MK("clk3") + .2 + d, [520, 620, 300][i], [220, 900, 560][i], "TICK!", { size: 76, rot: [-6, 6, -3][i] })).join("") },
  { t0: MK("fwip") - .3, kind: "INS", subj: ["mimosa-tap"], scene: "brk2", label: "INSERT: GLITCH taps the mimosa; its leaves fold inwards and droop (FWIP!)",
    render: (t) => vdCU(t, 420, 800, 2.2, 6, { fold: 1 }) + TF(760, 1080, 2.2, mimosaP(t, mimFold(t))) + g3(t, 1440, 1100, 420, { flip: true, poses: [[0, "point"]], faces: [[0, "curious"], [MK("fwip") + .4, "surprised"]] }) + SFX(t, MK("fwip") + .05, 1100, 360, "FWIP!", { size: 92 }) },
  { t0: CB("d01"), kind: "CU", subj: ["glitch", "rule4"], scene: "brk2", label: "CLOSE-UP: GLITCH; header RULE 4 · IT FOLDS = BROKEN: It folded up! It is broken! To the truck!",
    render: (t) => gCU(t, { side: "R", x: 1300, h: 640, y: 1060, so: { fold: 1 }, g: { poses: [[0, "out"]], faces: [[0, "surprised"]] }, sign: [MK("r4") - .2, "RULE 4 · IT FOLDS = BROKEN"] }) },
  { t0: CB("d01b"), kind: "TWO", subj: ["pip", "glitch", "cup-inset"], scene: "brk2", label: "TWO-SHOT (v3 COUNTER-EXAMPLE): Pip and GLITCH; an inset: Pip's paw jumps back from a steaming cup (YIPE!); the orange ? on RULE 4: When I touch a hot cup, my paw jumps back. That doesn't mean I'm broken!",
    render: (t) => vdCU(t, 1300, 780, 1.6, 4, { fold: 1 }) + stageCast("pip", 430, 1200, 760, t, { look: 5, poses: [[0, "pointing"], [LB("d01b") - 1.6, "cheer"]], achieved: true }) + g3(t, 1620, 1100, 460, { flip: true, poses: [[0, "out"]], faces: [[0, "surprised"]] })
      + inset(t, LA("d01b") + .3, 1010, 350, 1.0, hotCup(t, MK("yipe") - .4), "#FFF4E0") + butWait(t, LA("d01b") - .05, 300, 120) + SFX(t, MK("yipe") - .35, 1350, 560, "YIPE!", { size: 72 }) },
  { t0: CB("d01c"), kind: "CU", subj: ["momo"], scene: "brk2", label: "CLOSE-UP (v3 NEW IDEA): Momo: Maybe the mimosa folded because something touched it. Let's watch!",
    render: (t) => buCU(t, "momo", { side: "L", so: { fold: 1 }, poses: [[0, "thinking"], [LA("d01c") + 2.4, "pointing"]], look: 3, extra: ruleTag(t, "r4", CB("d01c"), 1260, 90) + ideaTag(t, LA("d01c") + 1.4, 1250, 330, "SOMETHING TOUCHED IT?", .85) }) },
  { t0: CB("d02"), kind: "INS", subj: ["seed-tray", "basil"], scene: "brk2", label: "INSERT: a seed tray, label SMALL STONES; header RULE 5 · A SEED IS A SMALL STONE (Basil: And why are these seeds marked \"small stones\"?)",
    render: (t) => vdCU(t, 1300, 800, 2.4, 6) + TF(860, 1020, 1.6, seedTray("SMALL STONES")) + stageCast("basil", 1540, 1270, 720, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + g3Sign(t, MK("r5") - .2, 860, 300, "RULE 5 · A SEED IS A SMALL STONE", { k: .95 }) },
  { t0: CB("d03"), kind: "CU", subj: ["momo", "pebble-seed"], scene: "brk2", label: "CLOSE-UP (v3 COUNTER-EXAMPLE): Momo; an inset: a pebble in a pot (nothing) beside a bean seedling; the orange ? on RULE 5: A stone never grows. Plant a seed, and a little plant comes up!",
    render: (t) => vdCU(t, 1300, 780, 2.0, 6, { fold: 1 }) + stageCast("momo", 1380, 1420, 1060, t, { flip: true, look: -3, poses: [[0, "sit"], [MK("seedl") - .2, "pointing"]] }) + inset(t, LA("d03") + .3, 600, 560, .9, TF(0, 0, 1, pebbleVsSeed(t)), "#EAF6E4")
      + ruleTag(t, "r5", CB("d03"), 640, 90) + butWait(t, LA("d03") - .05, 600, 250, .9) },
  // ================= PICK 3 =================
  { t0: SCN.pick3.t0, kind: "WIDE", subj: ["board"], scene: "pick3", label: "WIDE: pick board (DING!): Pick three! The mimosa folded its leaves. What does that tell us? (the question on screen)",
    render: (t) => bg("stage") + (t >= LA("a301") + 1.0 ? qLine(PICK3.q) : "") + pickBoard(t, PICK3, { slide: 1, t0: SCN.pick3.t0 + .15, id: "p3" }) + SFX(t, MK("pk3"), 1700, 200, "DING!", { size: 84 }) },
  { t0: CB("a303"), kind: "MED", subj: ["card1", "glitch"], scene: "pick3", label: "MEDIUM: card 1: One: it is broken. (GLITCH)",
    render: (t) => bg("stage") + TF(620, 600, 1.05, pkCard(t, 1, PICK3.L[0], PICK3.ic[0](t), { glow: .8, id: "r" })) + g3(t, 1380, 1050, 560, { flip: true, faces: [[0, "happy"]], poses: [[0, "point"]] }) },
  { t0: CB("a304"), kind: "MED", subj: ["card2", "basil"], scene: "pick3", label: "MEDIUM: card 2: Two: it is shy. (Basil)",
    render: (t) => bg("stage") + TF(1300, 600, 1.05, pkCard(t, 2, PICK3.L[1], PICK3.ic[1](t), { glow: .8, id: "r" })) + stageCast("basil", 560, 1240, 820, t, { look: 3, poses: [[0, "thinking"]] }) },
  { t0: CB("a305"), kind: "MED", subj: ["card3", "pip"], scene: "pick3", label: "MEDIUM: card 3: Three: it responded to a change, like a living thing does. (Pip)",
    render: (t) => bg("stage") + TF(620, 600, 1.05, pkCard(t, 3, PICK3.L[2], PICK3.ic[2](t), { glow: .8, id: "r" })) + stageCast("pip", 1380, 1240, 800, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) },
  { t0: CB("a306"), kind: "WIDE", subj: ["board", "you"], scene: "pick3", label: "WIDE: the three cards: One, two or three fingers!",
    render: (t) => bg("stage") + qLine(PICK3.q) + pickBoard(t, PICK3, { y: 560, k: .78, lit: [MK("f3a"), MK("f3b"), MK("f3c")], id: "w3" }) + (t >= MK("f3a") - .1 ? TF(1730, 760, spring(t, MK("f3a") - .1, .4) * .62, countHand(t < MK("f3b") ? 1 : t < MK("f3c") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") },
  { t0: SCN.lock3.t0, kind: "CARD", subj: ["lock"], scene: "lock3", label: "CARD: the lock-in (6 s ring, ticking; LOCKED IN!)", render: (t) => lockCard(t, 3, PICK3, TF(960, 470, .5, mimosaP(t, 1))) },
  // ================= ACT 3 =================
  { t0: SCN.a3.t0, kind: "WIDE", subj: ["trio", "glitch", "mimosa", "sparkle"], scene: "a3", label: "WIDE: by the mimosa, open again; Basil grins at Heart's sparkle (TWINKLE!): Leave it to the expert. Let's look up close!",
    render: (t) => voidMim(t, { sparkle: LA("a3n1") + .8, bp: [[0, "laughing"]] }) + SFX(t, LA("a3n1") + 1.0, 1500, 280, "TWINKLE!", { size: 66, col: "#FFF2A8" }) },
  // ---- MOVE 2 (camera move 2 of 2): THE SHRINK onto a mimosa leaf (Sparkle Warp; WHOOSH!)
  TRX.shot("shrink", TRS, MK("shrinkmove2"), { src: (t) => voidMim(t, { bp: [[0, "laughing"]] }), dst: (t) => rideMimWide(t, {}), at: camPt(MIMC(), [450, 840]), word: "WHOOSH!", scene: "a3", hud: false, label: "MOVE 2 (camera move 2 of 2): THE SHRINK: down onto a mimosa leaf; the leaflets tower round them like green walls (Sparkle Warp; WHOOSH!)" }),
  { t0: MK("shrinkmove2") + TRX.dur(TRS, "shrink"), kind: "WIDE", subj: ["mimosa-leaf", "trio", "glitch"], scene: "ride2", label: "WIDE (the ride): the trio and GLITCH on the mimosa leaf, the leaflets like green walls: Don't touch anything.",
    render: (t) => rideMimWide(t, { pp: [[0, "pointing"]], mp: [[0, "surprised"]] }) },
  { t0: CB("a3n3"), kind: "CU", subj: ["basil", "leaflet"], scene: "ride2", label: "CLOSE-UP: Basil pokes a leaflet (BOOP.): What, this?",
    render: (t) => mimCU(t, {}, 500, 760) + `<rect width="1920" height="1080" fill="#fff" opacity=".1"/>` + TF(1340, 1000, 1, `<g transform="rotate(${n2(-70 + 3 * Math.sin(t * 2) - 8 * pulse(t, MK("boop") + .1, .02, .4))})"><path d="M0 0 C 200 -160 640 -150 760 0 C 640 150 200 160 0 0 Z" fill="#7ED46F" stroke="#2E8A44" stroke-width="9"/><path d="M0 0 L720 0" stroke="#2E8A44" stroke-width="7"/></g>`)
      + stageCast("basil", 700, 1420, 1100, t, { look: 4, poses: [[0, "sit"], [LA("a3n3") - .1, "pointing"]] }) + SFX(t, MK("boop") + .15, 1160, 300, "BOOP.", { size: 72 }) },
  { t0: MK("fwip3") - .05, kind: "WIDE", subj: ["leaflets-fold", "trio", "glitch"], scene: "ride2", label: "WIDE: the leaflets fold inwards one by one and close over them like a green roof (FWIP! FWIP! FWIP!)",
    render: (t) => { const f = MIMF()(t), d = clamp((t - MK("fwip3")) / 2); return rideMimWide(t, { fold: f, dark: d, mp: [[0, "surprised"]], pp: [[0, "surprised"]], bp: [[0, "worried"]], gface: "surprised" })
      + [0, .55, 1.1].map((dd, i) => SFX(t, MK("fwip3") + dd, [420, 1500, 960][i], [300, 260, 180][i], "FWIP!", { size: 76, d: .6, rot: [-6, 6, -2][i] })).join(""); } },
  { t0: CB("a3n4"), kind: "CU", subj: ["momo"], scene: "ride2", label: "CLOSE-UP: Momo, surprised, under the green roof: We're trapped!",
    render: (t) => mimCU(t, { fold: () => 1, dark: 1 }, 1300, 700) + stageCast("momo", 640, 1420, 1100, t, { look: 3, poses: [[0, "surprised"]] }) },
  { t0: CB("a309"), kind: "INS", subj: ["mimosa-trace"], scene: "ride2", label: "INSERT: a red trace on the folded leaflets: The mimosa folds its leaves to protect itself from harm.",
    render: (t) => { const L = LA("a309"); return insP(t, TF(960, 560, 3.2, mimFrond(220, -10, 1, 3.2, true)) + TF(960, 560, 3.2, `<g transform="rotate(-10)">${redTrace("M20 0 L200 0", clamp((t - L - .3) / 1), 12, 3.2)}</g>`)
      + chipIn(t, L + 1.0, 960, 200, "THE LEAFLETS FOLD", 52, "#fff", INK4) + chipIn(t, L + 2.2, 960, 900, "TO PROTECT ITSELF FROM HARM", 50, P.leafDeep, "#fff"), { c0: "#EEFBEF", c1: "#C2E8C8" }); } },
  { t0: CB("a3n5"), kind: "CU", subj: ["pip"], scene: "ride2", label: "CLOSE-UP: Pip, worried: So how do we get out?",
    render: (t) => mimCU(t, { fold: () => 1, dark: 1 }, 600, 700) + stageCast("pip", 1240, 1420, 1080, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) },
  { t0: CB("a310"), kind: "CARD", subj: ["word-respond"], scene: "ride2", label: "CARD: the word card RESPOND TO CHANGES (Living things respond to changes. And the leaves re-open after a few minutes.)",
    render: (t) => insP(t, TF(960, 900, 2.6, mimFrond(220, -10, 1, 2.6, true)) + wordCard(t, CB("a310") + .02, "RESPOND TO CHANGES", { size: 120, y: 420 }), { c0: "#EEFBEF", c1: "#9FDCAA" }) + chipIn(t, LA("a310") + 2.6, 960, 820, "THE LEAVES RE-OPEN AFTER A FEW MINUTES", 46, P.leafDeep, "#fff") },
  // ---- MUSIC ONLY (about 6 s, no words): they wait
  { t0: MK("wait3") - .05, kind: "WIDE", subj: ["waiting", "trio", "glitch"], scene: "ride2", label: "WIDE (MUSIC ONLY): they wait under the green roof: Momo taps her foot, Basil whistles, GLITCH counts 1...; A FEW MINUTES LATER (TICK-TOCK)",
    render: (t) => { const w = MK("wait3"); return rideMimWide(t, { fold: () => 1, dark: 1, mo: { jump: [0, 1, 2, 3, 4].map((i) => [w + .2 + i * .6, 8]) }, mp: [[0, "arms_crossed"]], bp: [[0, "sit"]], gpose: "idle", ghead: "1..." })
      + [0, 1, 2].map((i) => { const u = ((t - w) * .7 + i / 3) % 1; return t < w ? "" : `<text x="${n2(1150 + 60 * u + 20 * Math.sin(u * 9))}" y="${n2(700 - 200 * u)}" font-family="Fredoka" font-weight="700" font-size="${n2(44 + 20 * u)}" fill="#FFF2A8" stroke="${INK4}" stroke-width="7" paint-order="stroke" opacity="${n2(Math.sin(Math.PI * u))}">♪</text>`; }).join("")
      + laterCap(t, w + .3, "A FEW MINUTES LATER") + SFX(t, w + 1.2, 420, 420, "TICK-TOCK", { size: 66, d: 1.4 }); } },
  { t0: MK("wait3") + 3.3, kind: "CU", subj: ["glitch", "counting"], scene: "ride2", label: "CLOSE-UP (MUSIC ONLY): GLITCH counts on his screen: 2... 3...",
    render: (t) => { const w = MK("wait3") + 3.3; return mimCU(t, { fold: () => 1, dark: 1 }, 500, 700) + g3(t, 1180, 1060, 700, { flip: true, poses: [[0, "idle"]], faces: [[0, "happy"]], head: t < w + 1.4 ? "2..." : "3..." }) + SFX(t, w + .3, 500, 380, "TICK...", { size: 60 }) + SFX(t, w + 1.7, 560, 640, "TOCK...", { size: 60, rot: 6 }); } },
  { t0: MK("fwoop") - .05, kind: "WIDE", subj: ["leaflets-open", "trio", "glitch"], scene: "ride2", label: "WIDE: the leaflets open; sunlight floods in (FWOOP!)",
    render: (t) => { const f = MIMF()(t), d = 1 - clamp((t - MK("fwoop")) / 1); return rideMimWide(t, { fold: f, dark: d, mp: [[0, "surprised"]], pp: [[0, "surprised"]], bp: [[0, "surprised"]], gface: "surprised" }) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity="${n2(.25 * pulse(t, MK("fwoop") + .5, .2, 1.2))}"/>` + SFX(t, MK("fwoop") + .3, 1500, 300, "FWOOP!", { size: 92 }); } },
  { t0: CB("a308"), kind: "CU", subj: ["momo"], scene: "ride2", label: "CLOSE-UP: Momo, cheer: It opened again! It's not broken!",
    render: (t) => mimCU(t, {}, 1400, 700) + stageCast("momo", 680, 1420, 1100, t, { look: 3, poses: [[0, "cheer"], [LB("a308") + .6, "sit"]], achieved: true }) + ruleTag(t, "r4", CB("a308") + .02, 1000, 150, { k: .8 }) },
  { t0: CB("a311"), kind: "INS", subj: ["card3-answer3"], scene: "ride2", label: "INSERT: card 3; score: YOU and Pip +1 (DING!): Card three!",
    render: (t) => bg("stage") + TF(330, 470, .5, pkCard(t, 1, PICK3.L[0], PICK3.ic[0](t), { id: "c" })) + TF(330, 850, .5, pkCard(t, 2, PICK3.L[1], PICK3.ic[1](t), { id: "c" })) + TF(1100, 600, 1.15, pkCard(t, 3, PICK3.L[2], PICK3.ic[2](t), { glow: .9, stamp: MK("coin3"), id: "c" })) + SFX(t, MK("coin3") + .05, 1700, 300, "DING!", { size: 84 }) },
  // ---- POP! back (not a camera move): full size, by the mimosa
  TRX.shot("pop", TRS, MK("popmove2"), { src: (t) => rideMimWide(t, { noG: 1 }), dst: (t) => voidMim(t, { mp: [[0, "cheer"]], gd: 1 }), scene: "ride2", hud: false, label: "POP! back (Sparkle Warp; not a camera move): the riders burst out of the mimosa leaf, full size" }),
  { t0: CB("a312"), kind: "INS", subj: ["window-plant", "pip"], scene: "a3b", label: "INSERT: the potted plant by the window bends towards the light (Pip: And the potted plant by the window leans towards the light.)",
    render: (t) => vdCU(t, 300, 640, 2.0, 6) + `<rect x="0" y="0" width="700" height="1080" fill="#FFF3B0" opacity=".3"/>` + TF(1000, 1080, 2.0, leanPlant(t, 1)) + stageCast("pip", 1600, 1260, 760, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + chipIn(t, LA("a312") + 2.0, 360, 200, "THE WINDOW", 46) },
  { t0: CB("a313"), kind: "INS", subj: ["plant-arrow"], scene: "a3b", label: "INSERT: an arrow along the stem, to the sun: The plant grows towards sunlight. It is responding to light.",
    render: (t) => { const L = LA("a313"), u = clamp((t - L - .4) / 1.4); return insP(t, `<g transform="translate(1600 220)"><circle r="110" fill="#FFD23A" ${OL(8)}/>${[...Array(12)].map((_, i) => `<path d="M0 -140 V-180" stroke="#FFB800" stroke-width="12" stroke-linecap="round" transform="rotate(${i * 30 + t * 10})"/>`).join("")}</g>`
      + TF(700, 1040, 2.0, `<g transform="scale(-1 1)">${leanPlant(t, 1)}</g>`) + `<path d="M700 800 Q900 560 1400 330" stroke="#E1251B" stroke-width="16" fill="none" stroke-linecap="round" pathLength="1" stroke-dasharray="${n2(u)} 2"/>` + (u >= 1 ? `<path d="M1370 320 L1420 320 L1400 368" stroke="#E1251B" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : "")
      + chipIn(t, L + 2.4, 1220, 760, "IT GROWS TOWARDS LIGHT", 50, P.leafDeep, "#fff"), { c0: "#FFFBE6", c1: "#FFE79A" }); } },
  { t0: MK("shing") - .05, kind: "CU", subj: ["momo-bright"], scene: "a3", label: "CLOSE-UP: the sun comes out from a cloud (SHING!); Momo squeezes her eyes shut",
    render: (t) => { const s0 = MK("shing"), u = clamp((t - s0) / .5); return gdCU(t, 900, 700, 1.8, 6) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity="${n2(.45 * u)}"/>` + `<g transform="translate(1560 200)"><circle r="${n2(100 + 20 * u)}" fill="#FFD23A" ${OL(8)}/></g><ellipse cx="${n2(1500 - 300 * u)}" cy="200" rx="200" ry="70" fill="#fff" opacity=".95"/>`
      + stageCast("momo", 700, 1430, 1150, t, { poses: [[0, "sit"]], co: {}, eyes: t >= s0 + .2 ? "shut" : undefined }) + SFX(t, s0 + .05, 1300, 520, "SHING!", { size: 96, col: "#FFF2A8" }); } },
  { t0: CB("a314"), kind: "CU", subj: ["momo-eyes"], scene: "a3", label: "CLOSE-UP: Momo, eyes shut: Too bright!",
    render: (t) => gdCU(t, 1100, 700, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".4"/>` + stageCast("momo", 1240, 1450, 1200, t, { flip: true, poses: [[0, "sit"]], eyes: "shut" }) },
  { t0: CB("a315"), kind: "MED", subj: ["momo-open"], scene: "a3b", label: "MEDIUM: Momo opens her eyes again (Heart: Shutting our eyes in bright light keeps too much light out, and keeps our eyes safe.)",
    render: (t) => gdCU(t, 900, 720, 1.6, 4) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".2"/>` + stageCast("momo", 760, 1160, 760, t, { poses: [[0, "sit"]], eyes: t < LA("a315") + 2.6 ? "shut" : undefined, look: 2 }) + chipIn(t, LA("a315") + 1.2, 1360, 360, "IT KEEPS TOO MUCH LIGHT OUT", 44, "#2EC4B6", "#fff") + chipIn(t, LA("a315") + 3.6, 1360, 480, "IT KEEPS OUR EYES SAFE", 44) },
  { t0: CB("a317"), kind: "INS", subj: ["glitch", "toydog", "clap"], scene: "a3", label: "INSERT: GLITCH claps, the toy dog sits (CLAP! WHIRR!): Is the robot dog living? It sits when I clap!",
    render: (t) => { const cl = MK("clap"), sit = eo(clamp((t - cl - .2) / .4)); return gdCU(t, 900, 760, 2.0, 6, { plants: false }) + TF(620, 1060, 1.9, toyDog(t, { sticker: false, sit })) + g3(t, 1420, 1080, 480, { flip: true, poses: [[0, "idle"], [cl - .15, "hold"], [cl + .3, "up"]], faces: [[0, "happy"]] })
      + SFX(t, cl + .02, 1420, 360, "CLAP!", { size: 88 }) + SFX(t, cl + .35, 620, 420, "WHIRR!", { size: 76, rot: 6 }); } },
  { t0: CB("a317b"), kind: "INS", subj: ["toy-car", "basil", "toydog"], scene: "a3", label: "INSERT (v3 COUNTER-EXAMPLE): Basil pushes a toy car; it rolls and stops (VROOM...); the orange ? on the robot dog: A toy car moves when I push it. That doesn't make it alive!",
    render: (t) => { const p = MK("push"), u = clamp((t - p) / 1.6), d = 560 * eo(u); return plainBackdrop({ c0: "#FFF6E0", c1: "#F2D29A" }) + `<rect y="1000" width="1920" height="80" fill="#E2BF85"/>` + TF(1460, 1060, 1.1, toyDog(t, { sticker: false, sit: 1 })) + qBadge(t, RQ("a317b"), 1460, 640, .9) + TF(700 + d * .9, 1060, 1.1, toyCar(d * .9))
      + stageCast("basil", 420, 1230, 680, t, { look: 3, poses: [[0, "sit"], [p - .2, "pointing"], [p + 1.4, "arms_crossed"]] }) + butWait(t, LA("a317b") - .05, 960, 150, .9) + SFX(t, p + .25, 900, 380, "VROOM...", { size: 66 }); } },
  { t0: CB("a318"), kind: "TWO", subj: ["pip", "glitch"], scene: "a3b", label: "TWO-SHOT: Pip and GLITCH: Let me check my list. There are more clues first.",
    render: (t) => gdCU(t, 900, 740, 1.6, 4) + stageCast("pip", 560, 1180, 720, t, { look: 4, poses: [[0, "sit"]], held: heldThing("pip", () => TF(0, 0, .62, clipboardP("MY LIST")), 0, 190), keepPose: true, noreact: true }) + g3(t, 1380, 1110, 430, { flip: true, faces: [[0, "curious"]] }) },
  { t0: CB("a319"), kind: "WIDE", subj: ["height-chart"], scene: "a3", label: "WIDE: the kindergarten's height chart on the wall (Heart: Living things also grow.)",
    render: (t) => { const c = cam([600, 760], 1.25, [960, 560]); return setBG(t, "vd", c, { props: () => vdProps(t) }) + W_(c, TF(420, 902, .6, heightChart(t))) + budW(c, "momo", 720, 1040, 340, t, { flip: true, poses: [[0, "pointing"]] }) + budW(c, "pip", 960, 1040, 330, t, { flip: true, poses: [[0, "sit"]] }) + budW(c, "basil", 1180, 1040, 340, t, { flip: true, poses: [[0, "sit"]] }); } },
  { t0: CB("a320"), kind: "INS", subj: ["chart-marks", "momo"], scene: "a3", label: "INSERT: two marks on the height chart: The kindergarten kids were this short in January. Now they're this tall!",
    render: (t) => vdCU(t, 420, 600, 2.0, 6) + TF(700, 1060, 1.3, heightChart(t, { mark1: spring(t, MK("hShort") - .1, .4), mark2: spring(t, MK("hTall") - .1, .4) })) + stageCast("momo", 1480, 1260, 780, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) },
  { t0: CB("a321"), kind: "INS", subj: ["grow-row"], scene: "a3", label: "INSERT: a row of photos: seed, seedling, young plant with leaves, plant with flowers (bigger, and more complex)",
    render: (t) => insP(t, TF(960, 520, 1, growRow(t, LA("a321") - .2)) + chipIn(t, MK("gr1") - .1, 640, 900, "BIGGER", 56, "#3A8DFF", "#fff") + chipIn(t, MK("gr2") - .1, 1280, 900, "MORE COMPLEX", 56, P.leafDeep, "#fff"), { c0: "#EEFBEF", c1: "#C2E8C8" }) },
  { t0: CB("a322"), kind: "CU", subj: ["basil"], scene: "a3", label: "CLOSE-UP: Basil, proud: More complex. Like me. Every day.",
    render: (t) => buCU(t, "basil", { side: "R", poses: [[0, "arms_crossed"]] }) },
  { t0: CB("a323"), kind: "CU", subj: ["basil", "side-eye"], scene: "a3", label: "CLOSE-UP: Basil, side-eye (Heart: Basil is the same size as yesterday.); rimshot",
    render: (t) => buCU(t, "basil", { side: "L", h: 1250, y: 1500, poses: [[0, "sit"]], look: 6, co: { mouth: 0 } }) + SFX(t, MK("rim2") + .02, 1340, 520, "BA-DUM TSS!", { size: 76 }) },
  { t0: CB("a325"), kind: "MED", subj: ["basil", "tray"], scene: "a3", label: "MEDIUM: Basil holds up the seed tray: Now, these \"small stones\".",
    render: (t) => vdCU(t, 1200, 760, 1.6, 4) + stageCast("basil", 820, 1160, 760, t, { poses: [[0, "sit"]], held: heldThing("basil", () => `<g transform="scale(1.25)">${seedTray("SMALL STONES")}</g>`, 0, -20), keepPose: true, noreact: true }) },
  { t0: CB("a326"), kind: "TWO", subj: ["momo", "basil", "pot"], scene: "a3", label: "TWO-SHOT: Momo and Basil plant seeds in a pot (sitting stand-in) (PAT PAT): Those are seeds! Let's plant them.",
    render: (t) => gdCU(t, 900, 760, 1.7, 4, { plants: false }) + stageCast("momo", 520, 1180, 720, t, { look: 4, poses: [[0, "pointing"], [MK("pat2"), "sit"]] }) + TF(960, 990, 1.3, shootPot(t, 0)) + stageCast("basil", 1420, 1180, 740, t, { flip: true, look: -4, poses: [[0, "sit"]] })
      + SFX(t, MK("pat2") + .3, 960, 560, "PAT PAT", { size: 72 }) + `<g data-lab="1">${T(960, 1050, "Planting seeds? Wash your hands after.", 30, "#fff", { x: `stroke="${INK4}" stroke-width="8" paint-order="stroke"` })}</g>` },
  { t0: MK("lapse") - .05, kind: "INS", subj: ["timelapse"], scene: "a3", label: "INSERT: ONE WEEK LATER (speeded up): time-lapse, the shoots push up (POP! POP!)",
    render: (t) => { const u = clamp((t - MK("lapse") - .3) / 2.4); return gdCU(t, 900, 760, 2.0, 6, { plants: false }) + TF(960, 990, 2.0, shootPot(t, u)) + laterCap(t, MK("lapse"), "ONE WEEK LATER", { small: "(speeded up)" })
      + SFX(t, MK("lapse") + 1.0, 560, 560, "POP!", { size: 84 }) + SFX(t, MK("lapse") + 1.7, 1380, 520, "POP!", { size: 84, rot: 6 }); } },
  { t0: CB("a327"), kind: "CU", subj: ["pip"], scene: "a3", label: "CLOSE-UP: Pip, pointing: A stone would never do that!",
    render: (t) => buCU(t, "pip", { side: "R", set: "gd", poses: [[0, "pointing"]], so: { plants: false }, extra: ruleTag(t, "r5", CB("a327") + .02, 760, 150, { k: .8 }) }) },
  { t0: CB("a328"), kind: "INS", subj: ["word-repro", "seeds-spores"], scene: "a3b", label: "INSERT: REPRODUCE; the seeds, then the underside of a fern leaf, tiny brown dots, red trace: Some plants reproduce by producing seeds. Other plants, like this fern, reproduce through spores.",
    render: (t) => { const sp = MK("spores"), f = ramp(t, sp - 1.6, .5); return insP(t, wordCard(t, MK("kwRepro") - .15, "REPRODUCE", { y: 250, size: 110 }) + `<g opacity="${n2(1 - f)}">${TF(560, 1010, 1.4, shootPot(t, 1)) + TF(1360, 990, 1.4, seedTray("SEEDS", { labCol: P.leafDeep }))}</g>`
      + (f > 0 ? `<g opacity="${n2(f)}">${TF(900, 660, 1.2, fernUnder(t))}<circle cx="${n2(900 + 1.2 * (-460 + 115 * 3 + 27))}" cy="${n2(660 - 1.2 * 70)}" r="${n2(64 * clamp((t - sp + .3) / .5))}" fill="none" stroke="#E1251B" stroke-width="12"/></g>` : "")
      + OP(1 - f, chipIn(t, LA("a328") + 1.6, 960, 560, "SOME PLANTS: SEEDS", 48, P.leafDeep, "#fff")) + chipIn(t, sp - .1, 960, 1000, "OTHER PLANTS: SPORES", 52, "#8A4E22", "#fff"), { c0: "#EEFBEF", c1: "#9FDCAA" }); } },
  { t0: CB("a330"), kind: "CU", subj: ["momo"], scene: "a3", label: "CLOSE-UP: Momo: And animals?",
    render: (t) => buCU(t, "momo", { side: "L", set: "gd", poses: [[0, "thinking"]], so: { plants: false } }) },
  { t0: CB("a331"), kind: "INS", subj: ["book"], scene: "a3b", label: "INSERT: a picture-book page: a cat with kittens; the page turns: a hen, eggs, a chick hatching (CRACK!): Some animals give birth to their young alive. Others lay eggs, and their young hatch.",
    render: (t) => { const tn = MK("turn") - .3; return insP(t, (t < tn ? TF(960, 560, 1.15, bookPage(t, "cat")) + chipIn(t, LA("a331") + 1.4, 960, 980, "YOUNG BORN ALIVE", 52, "#E36A12", "#fff")
      : TF(960, 560, 1.15 * (t < tn + .25 ? Math.max(.05, Math.abs(Math.cos((t - tn) / .25 * Math.PI))) : 1), bookPage(t, t < tn + .125 ? "cat" : "hen", clamp((t - MK("crack") + .5) / 1.2))) + chipIn(t, tn + .4, 960, 980, "EGGS", 52, "#E36A12", "#fff"))
      + SFX(t, MK("crack") + .1, 1620, 600, "CRACK!", { size: 80 }), { c0: "#FFF4E0", c1: "#F5D3A8" }); } },
  { t0: CB("a334"), kind: "INS", subj: ["extinct"], scene: "a3", label: "INSERT: a museum sign with a dodo outline: EXTINCT (Living things that cannot survive become extinct. That means they all die out.)",
    render: (t) => insP(t, OP(ramp(t, CB("a334") + .02, .3), TF(960, 560, 1.15, extinctSign())), { c0: "#EDEAF2", c1: "#C9C2D8" }) },
  { t0: CB("a335"), kind: "CU", subj: ["pip"], scene: "a3", label: "CLOSE-UP: Pip, thinking: That's why reproducing is so important.",
    render: (t) => buCU(t, "pip", { side: "L", set: "gd", poses: [[0, "thinking"]], so: { plants: false } }) },
  { t0: CB("a336"), kind: "MED", subj: ["glitch", "surprised"], scene: "a3b", label: "MEDIUM: GLITCH, surprised: So seeds are living things too! Not stones!",
    render: (t) => gCU(t, { side: "R", set: "gd", h: 560, y: 1040, x: 1260, g: { poses: [[0, "out"]], faces: [[0, "surprised"]] }, under: TF(560, 1000, 1.1, shootPot(t, 1)) }) },
  { t0: CB("a337"), kind: "CARD", subj: ["three-words"], scene: "a3", label: "CARD: the three words with icons: GROW · RESPOND TO CHANGES · REPRODUCE",
    render: (t) => insP(t, TF(960, 580, 1, threeWords(t, [MK("w3a") - .1, MK("w3b") - .1, MK("w3c") - .1])) + chipIn(t, LA("a337") - .1, 960, 140, "LIVING THINGS...", 56, P.leafDeep, "#fff"), { c0: "#EEFBEF", c1: "#9FDCAA" }) },
  { t0: MK("bzzt3") - .05, kind: "CU", subj: ["glitch-screen"], scene: "a3", label: "CLOSE-UP: GLITCH's screen (BZZT!): Updating! Lesson stored!",
    render: (t) => gCU(t, { side: "R", set: "gd", x: 1180, h: 720, y: 1080, g: { bzzt: MK("bzzt3"), faces: [[0, "happy"]] } }) + SFX(t, MK("bzzt3") + .05, 520, 420, "BZZT!", { size: 96 }) },
  { t0: MK("log3") - .05, kind: "CARD", subj: ["log3"], scene: "a3", label: "CARD (full frame): P3 LOG · ENTRY 3 · LESSON: LIVING THINGS GROW, RESPOND TO CHANGES AND REPRODUCE · BEATEN BY: CHECK EVERY CLUE", nologo: true,
    render: (t) => logCardP3(t, MK("log3"), 3, ["LIVING THINGS GROW,", "RESPOND TO CHANGES", "AND REPRODUCE."], ["CHECK EVERY CLUE"]) },
  // ---- (B-PLOT) Uncle Lim waving at the street (on screen only for his own line)
  { t0: CB("l05"), kind: "WIDE", subj: ["lim", "street"], scene: "a3b", label: "WIDE (B-PLOT cutaway): Uncle Lim at the kerb, waving at the street: Truck uncle, wait ah! My money plant still missing!",
    render: (t) => kerb(t) + limAt(t, 900, 1120, 1.0, { wave: Math.floor((t - LA("l05")) / .45) % 2 === 0, flip: 1 }) },
  { t0: MK("truck") - .05, kind: "WIDE", subj: ["truck"], scene: "a3", label: "WIDE: the recycling truck reverses into the void deck (BEEP! BEEP! BEEP!)",
    render: (t) => { const u = clamp((t - MK("truck")) / 2.4), c = VD_WIDE(); return setBG(t, "vd", c, { props: () => vdProps(t) }) + TF(2500 - 900 * eo(u), 1070, .95, truckP(t, { rev: 1, moving: u < 1 }))
      + [0, .7, 1.4].map((d, i) => SFX(t, MK("truck") + d, [700, 960, 1220][i], [300, 260, 300][i], "BEEP!", { size: 80, d: .65, rot: [-6, 4, -3][i] })).join(""); } },
  { t0: MK("clk4"), kind: "CARD", subj: ["clock"], scene: "clk4", label: "CARD: the clock card 4:55 P.M. (TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk4"), 16 + 55 / 60, "4:55 P.M.", { urgent: 1 }) + SFX(t, MK("clk4") + .2, 560, 220, "TICK!", { size: 84 }) },
  { t0: CB("a341"), kind: "CU", subj: ["basil"], scene: "clk4", label: "CLOSE-UP: Basil, worried: The truck! It's early!",
    render: (t) => buCU(t, "basil", { side: "R", poses: [[0, "worried"]] }) },
  { t0: CB("a342"), kind: "MED", subj: ["glitch", "toydog"], scene: "clk4", label: "MEDIUM: GLITCH hugs the toy dog: Quick! The robot dog sits when I clap. Is it living?",
    render: (t) => gCU(t, { side: "L", x: 820, h: 560, y: 1040, g: { poses: [[0, "hold"]], faces: [[0, "oops"]], held: TF(262, 560, .55, toyDog(t, { sticker: false })) } }) },
  // ================= THE CLIMAX: PICK 4, the viewer's pick =================
  { t0: SCN.pick4.t0, kind: "WIDE", subj: ["trio", "you-pick"], scene: "pick4", label: "WIDE: the trio turn to camera: You pick! (DING!): Pick four! This time, you decide. Is the robot dog living or non-living?",
    render: (t) => stageWide(t, { q: t >= LA("x01") + 2.6 ? PICK4.q : "", mp: [[0, "pointing"]], pp: [[0, "pointing"]], bp: [[0, "pointing"]], gp: [[0, "point"]], gf: [[0, "happy"]], under: chipIn(t, MK("pk4") + .2, 960, 330, "YOU PICK!", 90, P.sun, INK4) }) + SFX(t, MK("pk4"), 1700, 220, "DING!", { size: 84 }) },
  { t0: CB("x03"), kind: "WIDE", subj: ["board4"], scene: "pick4", label: "WIDE: cards 1-3: One: living, it moves. Two: living, it responds. Three: check every clue.",
    render: (t) => plainBackdrop({ c0: "#F1ECFF", c1: "#B9A8F2" }) + qLine(PICK4.q) + pickBoard(t, PICK4, { y: 600, k: .85, slide: 1, t0: CB("x03") - .3, lit: [MK("c4a"), MK("c4b"), MK("c4c")], id: "p4" }) },
  { t0: CB("x04"), kind: "MED", subj: ["trio", "you"], scene: "pick4", label: "MEDIUM: the trio to the viewer; the YOU hand counts: One, two or three fingers!",
    render: (t) => bg("stage") + qLine(PICK4.q) + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f4a") - .1 ? TF(1720, 600, spring(t, MK("f4a") - .1, .4) * .8, countHand(t < MK("f4b") ? 1 : t < MK("f4c") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") },
  { t0: SCN.lock4.t0, kind: "CARD", subj: ["lock"], scene: "lock4", label: "CARD: the lock-in (6 s ring, ticking; LOCKED IN!)", render: (t) => lockCard(t, 4, PICK4, TF(960, 440, .8, toyDog(t, { sticker: false }))) },
  { t0: SCN.clim.t0, kind: "INS", subj: ["checklist", "pip"], scene: "clim", label: "INSERT: Pip with the big checklist: NEEDS water · food · air / CAN grow · respond · reproduce: Card three! Let me check my list!",
    render: (t) => insP(t, TF(840, 560, .9, checkCard(t)) + stageCast("pip", 1700, 1130, 520, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#F2EEFF", c1: "#D8CCFF" }) },
  { t0: CB("x06"), kind: "INS", subj: ["bowl-full"], scene: "clim", label: "INSERT: the toy's water bowl, still full; a ✗ (Momo: Does it need water?)",
    render: (t) => vdCU(t, 400, 820, 2.4, 6) + TF(820, 1060, 1.5, toyDog(t, { sticker: false })) + TF(1320, 1060, 1.6, bowlA1()) + chipIn(t, LA("x06") + .6, 1320, 680, "STILL FULL", 48) + markIn(t, LB("x06") + .1, 1580, 560, 2.2) + stageCast("momo", 260, 1240, 620, t, { look: 3, poses: [[0, "thinking"]] }) },
  { t0: CB("x07"), kind: "INS", subj: ["battery"], scene: "clim", label: "INSERT: a battery icon ✗ (Basil: Does it need food? It needs batteries. That's not food.)",
    render: (t) => insP(t, TF(800, 620, 1.6, batteryP()) + markIn(t, LB("x07") + .05, 1140, 420, 2.2) + chipIn(t, MK("batt") - .1, 800, 180, "BATTERIES ≠ FOOD", 54, "#fff", INK4) + stageCast("basil", 1560, 1140, 640, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }), { c0: "#FFF8E0", c1: "#F5DE9A" }) },
  { t0: CB("x08"), kind: "INS", subj: ["photo-lastyear"], scene: "clim", label: "INSERT: the toy beside last year's photo: the same size ✗ (Pip: Does it grow?)",
    render: (t) => insP(t, TF(520, 540, 1.0, photoP(`<g transform="translate(0 110) scale(.8)">${toyDog(t, { sticker: false, wag: 0 })}</g>`, "LAST YEAR", { id: "ly", bg: "#F3EEE2", rot: -3 })) + TF(1100, 860, 1.25, toyDog(t, { sticker: false })) + chipIn(t, LA("x08") + .4, 1100, 260, "THE SAME SIZE", 50)
      + markIn(t, LB("x08") + .1, 1440, 560, 2.0) + stageCast("pip", 1700, 1130, 380, t, { flip: true, look: -3, poses: [[0, "thinking"]] }), { c0: "#F2EEFF", c1: "#D8CCFF" }) },
  { t0: CB("x09"), kind: "INS", subj: ["one-dog"], scene: "clim", label: "INSERT: one toy dog, no puppies; a ✗ (CRICKET CHIRP) (Momo: Can it reproduce?)",
    render: (t) => vdCU(t, 1000, 820, 2.2, 6) + TF(960, 1060, 1.6, toyDog(t, { sticker: false })) + chipIn(t, MK("cricket"), 960, 260, "NO PUPPIES", 56, "#fff", INK4) + markIn(t, MK("cricket") + .1, 1460, 520, 2.2) + SFX(t, MK("cricket") + .2, 600, 420, "CHIRP... CHIRP...", { size: 60, d: 1.2 }) + stageCast("momo", 260, 1240, 620, t, { look: 3, poses: [[0, "thinking"]] }) },
  { t0: CB("x10"), kind: "CARD", subj: ["word-nonliving"], scene: "clim", label: "CARD: the toy sits only when its batteries make it; the word card NON-LIVING; score: YOU +1 (DING!) (It moves only when its batteries make it move. The robot dog is non-living.)",
    render: (t) => insP(t, TF(960, 1020, 1.4, toyDog(t, { sticker: t >= MK("coin4") ? "NON-LIVING" : false, stickerCol: "#E36A12", sit: .5 + .5 * Math.sin((t - LA("x10")) * 3), wag: .6 })) + TF(1520, 860, 1.3, batteryP()) + chipIn(t, LA("x10") + .5, 960, 320, "IT MOVES ONLY WHEN ITS BATTERIES MAKE IT MOVE", 46, "#fff", INK4) + wordCard(t, MK("coin4") - .2, "NON-LIVING", { y: 580 }) + (t >= MK("coin4") - .3 ? ruleTag(t, "dog", MK("coin4") - .3, 960, 150, { k: .8 }) : "") + SFX(t, MK("coin4") + .05, 1700, 500, "DING!", { size: 84 }), { c0: "#FFF1E4", c1: "#FFD2AE" }) },
  { t0: CB("x12"), kind: "MED", subj: ["glitch", "methods"], scene: "clim", label: "MEDIUM: GLITCH counts the three methods on his screen ✓ ✓ ✓: Same and different. Test it and watch. Check every clue!",
    render: (t) => gCU(t, { side: "R", x: 1360, h: 600, y: 1050, g: { poses: [[0, "up"]], faces: [[0, "proud"]], head: t >= MK("t3") ? "✓ ✓ ✓" : t >= MK("t2") ? "✓ ✓" : t >= MK("t1") ? "✓" : "" } })
      + [["SORT BY SAME AND DIFFERENT", "t1"], ["TEST IT AND WATCH", "t2"], ["CHECK EVERY CLUE", "t3"]].map(([s, m], i) => t < MK(m) - .1 ? "" : `<g data-lab="1">${TF(560, 330 + i * 170, spring(t, MK(m) - .1, .4), tpill(0, 0, s, 46, "#fff", P.leafDeep, { w: 700 }) + tickA1(-tw(s, 46, 700) / 2 - 80, 0, .9))}</g>`).join("") },
  // ---- MUSIC ONLY (about 7 s, no words): load ONLY the cans, bottles and the broken fan; the last box: Uncle Lim's money plant
  { t0: MK("mont4") - .05, kind: "WIDE", subj: ["trio", "glitch", "truck", "loading"], scene: "clim", label: "WIDE (MUSIC ONLY): the trio and GLITCH load ONLY the cans, bottles and the broken fan on the truck (CLANK! CLUNK!)",
    render: (t) => { const m = MK("mont4"), c = VD_WIDE(), u = clamp((t - m) / 2.6); return setBG(t, "vd", c, { props: () => vdProps(t) }) + TF(1790, 1070, .95, truckP(t, {}))
      + carry("momo", 360 + 160 * u, 1040, 330, t, "") + carry("pip", 700 + 160 * u, 1040, 320, t, "") + TF(1000, 1040, .5, recycleBox(t)) + budW(c, "basil", 1150, 1040, 330, t, { flip: true, poses: [[0, "sit"]], held: heldThing("basil", () => TF(0, 30, .5, fanP(t, { broken: 1, sticker: false }))), keepPose: true, noreact: true })
      + SFX(t, m + .5, 1500, 360, "CLANK!", { size: 84 }) + SFX(t, m + 1.7, 1760, 300, "CLUNK!", { size: 84, rot: 6 }); } },
  { t0: MK("mont4") + 3.0, kind: "INS", subj: ["glitch", "last-box"], scene: "clim", label: "INSERT (MUSIC ONLY): GLITCH lifts the last taped box and peeks in (RIIIP!)",
    render: (t) => { const m = MK("mont4") + 3.0, op = t >= m + .9; return vdCU(t, 1900, 800, 2.2, 6) + TF(760, 1060, 1.9, boxC(t, { label: "NON-LIVING", tape: !op, open: op ? eo(clamp((t - m - .9) / .4)) : 0 })) + g3(t, 1380, 1080, 520, { flip: true, poses: [[0, "hold"], [m + 1.0, "idle"]], faces: [[0, "curious"], [m + 1.2, "surprised"]], head: t >= m + 1.2 ? "!" : undefined }) + SFX(t, m + .85, 760, 420, "RIIIP!", { size: 80 }); } },
  { t0: MK("mont4") + 5.1, kind: "INS", subj: ["money-plant", "glitch"], scene: "clim", label: "INSERT (MUSIC ONLY): GLITCH pulls out Uncle Lim's money plant in its bottle (TA-DA!)",
    render: (t) => { const m = MK("mont4") + 5.1, u = eo(clamp((t - m - .1) / .6)); return plainBackdrop({ c0: "#FFF8D8", c1: "#F2C96A" }) + TF(560, 1080, 1.8, boxC(t, { label: "NON-LIVING", open: 1 })) + TF(lerp(560, 960, u), lerp(980, 760, u), 1.5, moneyP(t, 0)) + g3(t, 1500, 1080, 600, { flip: true, poses: [[0, "up"]], faces: [[0, "surprised"], [m + .7, "happy"]] }) + SFX(t, m + .6, 1080, 260, "TA-DA!", { size: 76 }); } },
  { t0: CB("x13"), kind: "MED", subj: ["lim", "money-plant"], scene: "clim", label: "MEDIUM: Uncle Lim hugs his money plant's bottle: Wah! My money plant!",
    render: (t) => vdCU(t, 1500, 760, 1.4, 3) + limAt(t, 820, 1180, 1.25, {}) + TF(820, 1010, 1.05, moneyP(t, 0)) + SFX(t, LA("x13") + .2, 1400, 380, "WAH!", { size: 84 }) },
  { t0: CB("x14"), kind: "CU", subj: ["glitch", "droop"], scene: "clim", label: "CLOSE-UP: GLITCH, drooping: Sorry, Uncle Lim. I'm still learning.",
    render: (t) => gCU(t, { side: "L", g: { poses: [[0, "droop"]], faces: [[0, "sad"]] } }) },
  { t0: CB("x15"), kind: "MED", subj: ["lim", "glitch", "truck"], scene: "clim", label: "MEDIUM: Uncle Lim pats GLITCH's head (PAT PAT) and waves the truck off (VROOM!): Never mind lah. Learning is good. Truck uncle, can go already!",
    render: (t) => { const v = MK("vroom"), u = clamp((t - v - .1) / 1.8); return vdCU(t, 1500, 760, 1.4, 3) + (u < 1 ? TF(1650 - 1500 * ei(u), 1080, .8, truckP(t, { moving: u > 0 })) : "") + limAt(t, 640, 1180, 1.25, { wave: t >= v - .4, flip: 1 }) + g3(t, 1060, 1100, 480, { poses: [[0, "droop"], [MK("pat1") + .4, "idle"]], faces: [[0, "sad"], [MK("pat1") + .5, "happy"]], flip: true })
      + SFX(t, MK("pat1") - .3, 1060, 400, "PAT PAT", { size: 70 }) + SFX(t, v + .2, 1500, 420, "VROOM!", { size: 92 }); } },
  { t0: CB("x16"), kind: "WIDE", subj: ["voiddeck-sun", "sunflowers"], scene: "clim", label: "WIDE: the void deck in the sun, every plant out, the sunflowers upright (SPARKLE!): And my sunflowers are standing tall! Just in time for the show!",
    render: (t) => vdWorld(t, VD_WIDE(), { sun: 1, poses: { momo: cheerOnce(MK("safe")), pip: cheerOnce(MK("safe") + .2), basil: cheerOnce(MK("safe") + .4) }, mo: { achieved: true }, po: { achieved: true }, bo: { achieved: true }, g: { poses: [[0, "up"]], faces: [[0, "happy"]], hop: [MK("safe") + .3] } })
      + `<rect width="1920" height="1080" fill="#FFF3B0" opacity=".12"/>` + SFX(t, MK("safe") + .2, 960, 300, "SPARKLE!", { size: 84, col: "#FFF2A8" }) },
  // ================= MISSION COMPLETE + THE CLOSE (Adventure's decided ending) =================
  { t0: MK("stamp"), kind: "INS", subj: ["stamp"], scene: "mission", label: "INSERT: the stamp on the Clean-Up Day sheet: MISSION COMPLETE! WE WON WITH: SORT BY SAME AND DIFFERENT · TEST IT AND WATCH · CHECK EVERY CLUE (THUNK!)",
    render: (t) => insP(t, TF(960, 560, 1.15, missionSheet(t, MK("stamp") + .6)) + SFX(t, MK("stamp") + .62, 1660, 220, "THUNK!", { size: 88 }), { c0: "#EAFBEA", c1: "#BFE8C4" }) },
  { t0: CB("m01"), kind: "MED", subj: ["momo", "recap"], scene: "mission", label: "MEDIUM: Momo, cheer: Living things need water, food and air. And they grow, respond, and reproduce!",
    render: (t) => vdCU(t, 900, 740, 1.6, 4) + stageCast("momo", 760, 1160, 760, t, { poses: [[0, "sit"], [LB("m01") + .1, "cheer"]], achieved: true, look: 2 }) },
  { t0: CB("m02"), kind: "WIDE", subj: ["trio", "glitch", "cheer"], scene: "mission", label: "WIDE: the trio cheer; GLITCH hops: Science wins again!",
    render: (t) => vdWorld(t, VD_WIDE(), { gx: 1680, poses: { momo: cheerOnce(LA("m02") - .1, 1.6), pip: cheerOnce(LA("m02"), 1.6), basil: cheerOnce(LA("m02") + .1, 1.6) }, mo: { achieved: true }, po: { achieved: true }, bo: { achieved: true }, g: { poses: [[0, "up"]], faces: [[0, "happy"]], hop: [LA("m02"), LA("m02") + .5] } }) },
  { t0: CB("m03"), kind: "WIDE", subj: ["trio", "garden"], scene: "mission", label: "WIDE: Adventure complete! (the garden in the sun, the trio wave)",
    render: (t) => { const c = VD_WIDE(); return setBG(t, "gd", c, { props: () => gdProps(t) }) + budW(c, "momo", 600, 1040, 360, t, { poses: [[0, "sit"], ...waveOnce(LA("m03"))] }) + budW(c, "pip", 960, 1040, 350, t, { poses: [[0, "sit"], ...waveOnce(LA("m03") + .2)] }) + budW(c, "basil", 1320, 1040, 360, t, { flip: true, poses: [[0, "sit"], ...waveOnce(LA("m03") + .4)] }); } },
  { t0: MK("exam") - .05, kind: "CARD", subj: ["exam-card"], scene: "mission", label: "CARD: Learn it for your exam: TheOneApp, Explained · P3 EP1-EP3",
    render: (t) => insP(t, OP(ramp(t, MK("exam") - .03, .3), TF(960, 540, 1, `<rect x="-700" y="-260" width="1400" height="520" rx="40" fill="#FFF8EA" ${OL(10)} filter="url(#drop)"/>` + T(0, -120, "Learn it for your exam:", 70, INK4) + `<g transform="translate(0 30)"><rect x="-470" y="-66" width="940" height="132" rx="66" fill="${INK4}"/>${T(0, 22, "TheOneApp, <tspan fill=\"#FFC83A\">Explained</tspan>", 72, "#fff")}</g>` + T(0, 190, "P3 EP1-EP3", 66, "#5B3FD9", { ls: 3 }))), { c0: "#FFF4D6", c1: "#F0C77A" }) },
  { t0: CB("m04"), kind: "INS", subj: ["teaser"], scene: "mission", label: "INSERT (teaser): GLITCH holding a mushroom in the PLANTS box (Next time: millions of living things, only four groups! Can GLITCH sort them?)",
    render: (t) => insP(t, chipIn(t, LA("m04") - .1, 960, 140, "NEXT TIME", 64, "#E5484D", "#fff") + TF(700, 980, 1.5, boxC(t, { label: "PLANTS", labInk: P.leafDeep, open: 1 })) + g3(t, 1260, 1000, 520, { flip: true, poses: [[0, "hold"]], faces: [[0, "happy"]], held: TF(250, 560, 1.1, `<rect x="-14" y="-60" width="28" height="60" fill="#F4E7D2" ${OL(4)}/><path d="M-60 -52 Q0 -128 60 -52 Z" fill="#C8702E" ${OL(5)}/>`) })
      + chipIn(t, LA("m04") + 3.4, 960, 290, "4 GROUPS?", 56), { c0: "#EDE6FF", c1: "#BFAEFF" }) },
  SUBX.shot(SCN.sub.t0, { scene: "sub", like: MK("klike") - .55, bell: MK("klike") + .7, sub: MK("klike") + 1.95 }),
  // ================= BLOOPER + STING =================
  { t0: SCN.blooper.t0, kind: "INS", subj: ["lens"], scene: "blooper", label: "INSERT (blooper): GLITCH sticks a LIVING sticker on the lens: Is the camera living?",
    render: (t) => { const s = MK("stick") + .3, u = clamp((t - s) / .3); return lensP(t) + g3(t, 1460, 1200, 820, { flip: true, poses: [[0, "point"]], faces: [[0, "curious"]] }) + (t >= s ? OP(clamp(u * 3), TF(760, 540, 1.6, sticker("LIVING"))) : "")
      + `<g data-lab="1">${tpill(300, 170, "BLOOPER", 48, "#E5484D", "#fff")}</g>` + SFX(t, s + .05, 640, 820, "SLAP!", { size: 76 }); } },
  { t0: CB("z02"), kind: "CU", subj: ["pip", "deadpan"], scene: "blooper", label: "CLOSE-UP: Pip, deadpan: No.",
    render: (t) => buCU(t, "pip", { side: "L", poses: [[0, "sit"]] }) },
  { t0: CB("z03"), kind: "CU", subj: ["basil", "asleep"], scene: "blooper", label: "CLOSE-UP: Basil asleep on a bench (SNORE.) (GLITCH: Is Basil living?)",
    render: (t) => vdCU(t, 900, 760, 2.0, 6) + TF(960, 1150, 1.8, benchP()) + stageCast("basil", 960, 1150 - 1.8 * 150, 820, t, { poses: [[0, "sit"]], eyes: "shut", keepPose: true }) + SFX(t, MK("snore") + .4, 1420, 360, "SNORE...", { size: 70, d: 1.6 }) + g3(t, 220, 1080, 400, { poses: [[0, "point"]], faces: [[0, "curious"]] })
      + [0, 1, 2].map((i) => { const u = ((t * .6) + i / 3) % 1; return `<text x="${n2(1200 + 80 * u)}" y="${n2(560 - 200 * u)}" font-family="Fredoka" font-weight="700" font-size="${n2(40 + 30 * u)}" fill="#fff" stroke="${INK4}" stroke-width="8" paint-order="stroke" opacity="${n2(1 - u)}">z</text>`; }).join("") },
  { t0: CB("z04"), kind: "CU", subj: ["momo"], scene: "blooper", label: "CLOSE-UP: Momo: ...Let me check my list. (rimshot)",
    render: (t) => buCU(t, "momo", { side: "R", poses: [[0, "arms_crossed"]] }) + SFX(t, MK("rim3") + .02, 560, 860, "BA-DUM TSS!", { size: 56 }) },
  { t0: MK("dock"), kind: "WIDE", subj: ["glitch", "dock"], scene: "sting", label: "WIDE: GLITCH alone at his little charging dock at dusk; three log cards glow in turn",
    render: (t) => { const d = MK("dock"); return setBG(t, "vd", VD_WIDE(), { props: () => vdProps(t) }) + `<rect width="1920" height="1080" fill="#3A2466" opacity=".55"/><rect width="1920" height="1080" fill="#FF8A5C" opacity=".12"/>`
      + TF(960, 1040, 1.0, dockP(t)) + g3(t, 960, 1010, 300, { poses: [[0, "idle"]], faces: [[0, "happy"]] })
      + [1, 2, 3].map((n) => { const g = pulse(t, d + .4 + (n - 1) * .7, .05, 1.0); return TF(560 + (n - 1) * 400, 300, .9, `<rect x="-160" y="-70" width="320" height="140" rx="20" fill="#10313A" stroke="${G3.trim}" stroke-width="${n2(6 + 8 * g)}" opacity="${n2(.55 + .45 * g)}"/>${T(0, -10, "P3 LOG", 36, "#FFE27A")}${T(0, 40, "ENTRY " + n, 40, "#E8FFF9")}`); }).join("")
; } },
];

/* ================================================================ THE WHOLE EPISODE ================================================================ */
// every frame: the shot, the speaker's bubble (bubble_layout.js places it by the speaker), the corner logo, the score bar (from each pick
// to its answer), the GLITCH v0.3 stand-in tag when he is in the frame
{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; window._G3ON = false;
    const { i, s } = stageAt(t); let out = r0(t); if (!s) return out;
    if (!s.nobub) for (const id of TL.order) { const L = TL.lines[id]; if (L.who === "heart" || L.who === "chant") continue; if (L.t >= s.t0 - .15 && L.t < s.t1 && t >= L.t - .05 && t <= L.end + .8) out += say(id, s.bx || 960, s.by || 230, t, { maxW: 620 }); }
    const sw = SCOREWIN().some(([a, b]) => t >= a && t < b) && !s.nologo && s.kind !== "CARD" && !(s.subj[0] || "").startsWith("think") && !(s.subj[0] || "").startsWith("question");
    out += (s.nologo ? "" : logo(t)) + (sw ? scoreboard(t) : "") + (window._G3ON ? g3Tag() : "");
    if (t >= MK("black")) out += `<rect width="1920" height="1080" fill="#000" opacity="${n2(clamp((t - MK("black")) / .8))}"/>`;   // the cut to black at the end
    return out; }; }
stageShots([...SH_COLD(), ...SH_TITLE(), ...SH_A1(), ...SH_A2(), ...SH_A3()]);
STAGE.shots.forEach((s, i) => { s.t1 = i + 1 < STAGE.shots.length ? STAGE.shots[i + 1].t0 : TL.END; });
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
window.THUMB = () => {};
