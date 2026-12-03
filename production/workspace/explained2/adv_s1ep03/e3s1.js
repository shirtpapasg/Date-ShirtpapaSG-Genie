// e3s1.js: TheOneApp, ADVENTURE S1 EP3 "The Garden Show Shuffle" (2 Dec 2026): THE SETS, THE COLD OPEN, THE TITLE and ACT 1 "Plant or
// Fungus?" (9:00 A.M.), line for line from the full script v1 (vault Plans/videos/Adventure/s1_ep03_script.md). Staged shots (../kit/stage.js);
// cuts only in the gaps between lines; nothing frozen; comic sound-words in the air; every wrong sign carries its orange ? from its first
// frame (the review note), GLITCH's rules their big ? from the counter-example (advbase.js, EP_RULES below). WALK shots (the cut-out
// puppet walk) are shots of their own: the style changes only on a cut.
window.CLOCKPILL = "JUDGING AT 5:00 P.M.";
window.DEFSET = "gd";
window.EP_RULES = () => [
  { id: "r1", txt: "RULE 1 · SPORES = FUNGUS", q: RQ("c08"), beat: MK("coin1"), right: "A FERN IS A PLANT" },
  { id: "r2", txt: "RULE 2 · NO FLOWERS = NO NEW PLANTS", q: RQ("b02"), beat: LA("a216"), right: "NEW FERNS GROW FROM SPORES" },
  { id: "r3", txt: "RULE 3 · NO FLOWERS TODAY = NON-FLOWERING", q: RQ("d02"), beat: MK("coin3"), right: "ASK: CAN IT FLOWER?" },
  { id: "r4", txt: "RULE 4 · FRUITS ARE SWEET", q: RQ("a307"), beat: LA("a317") + .4, right: "A FRUIT GROWS FROM A FLOWER" },
  { id: "r5", txt: "RULE 5 · NO LEAVES = NOT A PLANT", q: RQ("a326"), beat: MK("needle"), right: "NEEDLE-LIKE LEAVES: STILL A PLANT" },
];
/* ================================================================ THE GARDEN SHOW (gardenv2) ================================================================ */
const fixedT = () => MK("mont4") + 3.0;                        // the plants move to the right beds in the climax montage
const fernOut = (t) => t >= MK("mont1");                        // Fernando and the water clover out of the dark shed
const fernNF = (t) => t >= MK("stomp");                         // Fernando in the NON-FLOWERING bed
function gsProps(t, o = {}) { let s = ""; const fixed = t >= fixedT();
  s += TF(960, 330, .78, `<path d="M-460 -60 Q0 -10 460 -60" stroke="#6B4A2A" stroke-width="6" fill="none"/><rect x="-440" y="-70" width="880" height="130" rx="18" fill="#FFF8EA" ${OL(7)}/><rect x="-440" y="-70" width="880" height="44" rx="18" fill="#E5363A"/><rect x="-440" y="-40" width="880" height="14" fill="#E5363A"/><rect x="-440" y="-70" width="880" height="130" rx="18" fill="none" ${OL(7)}/>` + T(0, 38, "GARDEN SHOW · JUDGING AT 5:00 P.M.", 46, INK4, { ls: 2 }));
  s += TF(1680, 960, .72, rainTree(t)) + (fixed ? "" : TF(1600, 900, .5, trailSign(t, "NON-FLOWERING", "#9B6BDB", { q: 1, qk: .7 })));
  if (!o.nopond) s += TF(330, 1010, .8, pondP(t)) + (fernOut(t) ? TF(260, 990, .32, waterClover(t)) : "") + TF(450, 990, .3, waterHyacinth(t));
  s += TF(640, 950, .62, showBed(t, "FLOWERING PLANTS", "#E5363A")) + TF(1240, 950, .62, showBed(t, "NON-FLOWERING PLANTS", "#9B6BDB"));
  s += TF(560, 880, .35, hibiscus(t));
  if (!fixed) { s += TF(1160, 880, .3, chilliPlant(t, { flower: t >= LA("a309") })) + TF(1320, 885, .3, grassTray(t)); }
  else s += TF(700, 880, .3, chilliPlant(t, {})) + TF(800, 885, .28, grassTray(t)) + TF(470, 880, .28, cactusP(t, { bloom: 1 }));
  if (fernNF(t) && !o.nofern) s += TF(1240, 880, .3, fernando(t));
  if (!fixed) s += TF(130, 1000, .5, rocksPile(t)) + TF(130, 1000 - .5 * 130, .3, cactusP(t, { bud: t >= MK("bud") ? 1 : 0, bloom: t >= MK("bloom") ? 1 : 0 })) + TF(280, 1040, .45, trailSign(t, "ROCKS AND DECORATIONS", "#9AA0A8", { q: 1, qk: .7 }));
  if (!o.nojudge) s += TF(960, 900, .5, judgesTable(t));
  return s; }
window.SETPROPS = { gd: (t, o) => gsProps(t, o || {}), vd: (t, o) => "" };
const GSP = { M: 560, P: 860, B: 1160, G: 1500, Y: 1040, H: 340, GH: 220 };
function gsWorld(t, c, o = {}) { const on = (w) => !o.only || o.only.includes(w), P_ = o.poses || {}, F = o.flip || {};
  let s = setBG(t, "gd", c, { blur: o.blur, props: () => gsProps(t, o) });
  if (on("momo")) s += budW(c, "momo", o.mx || GSP.M, GSP.Y, GSP.H, t, { poses: P_.momo || [[0, "sit"]], flip: F.momo, look: 3, ...(o.mo || {}) });
  if (on("pip")) s += budW(c, "pip", o.px || GSP.P, GSP.Y + 4, GSP.H * .97, t, { poses: P_.pip || [[0, "sit"]], flip: F.pip, ...(o.po || {}) });
  if (on("basil")) s += budW(c, "basil", o.bx || GSP.B, GSP.Y, GSP.H, t, { poses: P_.basil || [[0, "sit"]], flip: F.basil === undefined ? true : F.basil, look: -3, ...(o.bo || {}) });
  if (on("glitch")) s += g3W(c, o.gx || GSP.G, GSP.Y, GSP.GH, t, { flip: true, ...(o.g || {}) });
  return s + (o.over || ""); }
const gsCU = (t, wx, wy = 760, z = 2.0, blur = 6, o = {}) => setCU(t, "gd", wx, wy, z, blur, o);
// the corridor with Uncle Lim's papaya plant (the void deck's corridor, blurred)
const papayaSet = (t, o = {}) => setCU(t, "vd", 1500, 560, 1.6, 4) + TF(o.px || 1300, 1080, o.pk || 1.25, papayaPlant(t, o));
// the shed, with Fernando and the water clover inside (o.door)
const shedFern = (t, o = {}) => shedSet(t, { door: o.door === undefined ? .4 : o.door }) + TF(1080, 960, 1.4, logP(t, {})) + TF(o.fx || 700, 980, o.fk || 1.25, fernando(t, { tag: o.tag === false ? "" : trailSign(t, "FUNGI", "#B0703A", { q: 1, qk: .8 }) })) + TF(1500, 980, .7, potT(160, 100, "#8B6F5A") + TF(0, -100, .9, waterClover(t)) + TF(110, -40, .7, trailSign(t, "FUNGI", "#B0703A", { q: 1, qk: .8 })));
/* ================================================================ THE COLD OPEN ================================================================ */
const hookWords = (t) => slamV2("IS IT A", 150, 100, "#fff", clamp((t + .3) / .3), 1380) + slamV2("FUNGUS?", 290, 130, P.sun, clamp((t + .2) / .3), 1380);
const SH_COLD = () => [
  { t0: 0, kind: "INS", subj: ["shed", "fern-fungi-sign"], scene: "cold", label: "INSERT (0:00, the hook): the dark shed (CREAK!); Basil's bird's nest fern sits beside EP2's mushroom log; a sign on its pot FUNGI with its orange ? from frame 0; IS IT A FUNGUS?",
    render: (t) => shedFern(t, { door: clamp((t + .2) / 1.2) * .5 }) + hookWords(t) + SFX(t, -.1, 520, 560, "CREAK!", { size: 88, d: 1.3, col: "#FFE9A8" }) },
  { t0: CB("c01"), kind: "CU", subj: ["basil", "doorway"], scene: "cold", label: "CLOSE-UP: Basil in the doorway, shocked: Fernando? What are you doing in the mushroom shed?",
    render: (t) => shedSet(t, { door: 1 }) + `<rect x="0" y="0" width="760" height="1080" fill="#FFF3C8" opacity=".35"/>` + stageCast("basil", 620, 1430, 1120, t, { poses: [[0, "surprised"]], look: 3 }) },
  { t0: CB("c02"), kind: "TWO", subj: ["momo", "pip"], scene: "cold", label: "TWO-SHOT: Momo and Pip behind him: Who's Fernando?",
    render: (t) => gsCU(t, 300, 800, 1.6, 4) + stageCast("momo", 560, 1200, 760, t, { look: 4, poses: [[0, "thinking"]] }) + stageCast("pip", 1360, 1200, 740, t, { flip: true, look: -4, poses: [[0, "sit"]] }) },
  { t0: CB("c03"), kind: "MED", subj: ["basil", "hug-pot"], scene: "cold", label: "MEDIUM: Basil hugs the pot (SQUEEZE!; the hug pose is not painted: his painting beside the pot, leaning in): My bird's nest fern! He's in the Garden Show today. Best fern in the estate!",
    render: (t) => shedSet(t, { door: 1 }) + stageCast("basil", 640, 1200, 780, t, { look: 6, poses: [[0, "cheer"]], achieved: true }) + TF(1200, 1040, 1.3, fernando(t)) + SFX(t, MK("squeeze") + .1, 1500, 360, "SQUEEZE!", { size: 76 }) },
  { t0: CB("c04"), kind: "WIDE", subj: ["show-lawn", "beds", "judges-table"], scene: "cold", label: "WIDE: the lawn by the void deck; two show beds, FLOWERING PLANTS and NON-FLOWERING PLANTS; a judges' table, rosettes (Heart: Good morning! The estate's Garden Show is at five.)",
    render: (t) => gsWorld(t, WIDE(), { only: ["momo", "pip"], mx: 1060, px: 1380, poses: { momo: waveOnce(LA("c04") + .3), pip: waveOnce(LA("c04") + .7) }, flip: { pip: true } }) },
  { t0: CB("c05"), kind: "MED", subj: ["glitch", "planter"], scene: "cold", label: "MEDIUM: GLITCH v0.3 pops up from behind a planter (BLIP!): And GLITCH set up the whole show. By himself.",
    render: (t) => { const c = cam([1240, 860], 2.0, [960, 600]), up = clamp((t - MK("gpop") + .15) / .35);
      return setBG(t, "gd", c, { blur: 3, props: () => gsProps(t) }) + (up > 0 ? g3(t, 980, 1010 + 260 * (1 - eo(up)), 470, { faces: [[0, "surprised"], [MK("gpop") + .5, "happy"]], hop: [MK("gpop") + .3] }) : "")
        + TF(980, 1240, 1.1, `<rect x="-330" y="-200" width="660" height="200" rx="20" fill="#B9854A" ${OL(8)}/>`) + SFX(t, MK("gpop") - .05, 1460, 420, "BLIP!", { size: 92 }); } },
  { t0: CB("c06"), kind: "CU", subj: ["glitch"], scene: "cold", label: "CLOSE-UP: GLITCH, happy screen, a tiny hop: Every plant in the estate, sorted! Helping: one hundred percent!",
    render: (t) => gCU(t, { side: "R", g: { faces: [[0, "happy"]], hop: [MK("ghop") + .1] } }) },
  { t0: MK("reveal") - .05, kind: "WIDE", subj: ["show", "wrong-signs", "trio", "glitch"], scene: "cold", label: "WIDE (the reveal, WHOOSH): the chilli plant (red chillies) and the grass tray in the NON-FLOWERING bed; a NON-FLOWERING sign round the rain tree; the cactus on a pile marked ROCKS AND DECORATIONS; each wrong sign with its orange ?; the FLOWERING bed holds one hibiscus; GARDEN SHOW · JUDGING AT 5:00 P.M.",
    render: (t) => gsWorld(t, WIDE(), { only: ["momo", "pip", "glitch"], mx: 1020, px: 1320, gx: 1820, nofern: 1, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]] }, flip: { pip: true }, g: { faces: [[0, "proud"]], poses: [[0, "proud"]] } })
      + TF(1180, 880 - 160, .5 * spring(t, MK("reveal") + .5, .4), chipIn(t, -9, 0, 0, "NON-FLOWERING?", 40, "#9B6BDB", "#fff") + qBadge(t, -9, 200, -10, .6)) + SFX(t, MK("reveal"), 760, 560, "WHOOSH!", { size: 100, d: 1.2, rot: -4 }) },
  { t0: CB("c07"), kind: "MED", subj: ["glitch", "rule1"], scene: "cold", label: "MEDIUM: GLITCH beams; his header row lights: RULE 1 · SPORES = FUNGUS (a small ? on it from its first frame): My log says fungi reproduce by spores. The fern has spores. So it's a fungus!",
    render: (t) => gCU(t, { side: "R", h: 540, y: 1040, x: 1320, set: (tt) => zoomBlur(shedFern(tt, {}), 800, 700, 1.5, 6), g: { faces: [[0, "proud"]], poses: [[0, "point"], [LA("c07") + 3, "proud"]] }, sign: [MK("r1") - .2, "RULE 1 · SPORES = FUNGUS"], under: TF(560, 1060, 1.0, fernando(t, { tag: trailSign(t, "FUNGI", "#B0703A", { q: 1, qk: .8 }) })) }) },
  // ---- the COUNTER-EXAMPLE at once (Pip), then the NEW IDEA (Momo)
  { t0: CB("c08"), kind: "TWO", subj: ["pip", "glitch", "fish-inset"], scene: "cold", label: "TWO-SHOT (COUNTER-EXAMPLE): Pip turns to GLITCH at once; an inset: Basil beside a fish picture, red trace on both sets of scales (HUH?!); the big orange ? on RULE 1: Basil has scales, and so does a fish. That doesn't make Basil a fish!",
    render: (t) => zoomBlur(shedSet(t, { door: 1 }), 900, 700, 1.4, 6) + stageCast("pip", 460, 1200, 760, t, { look: 5, poses: [[0, "surprised"], [LA("c08") + 1.2, "pointing"]] }) + g3(t, 1660, 1100, 420, { flip: true, poses: [[0, "proud"], [RQ("c08"), "out"]], faces: [[0, "proud"], [RQ("c08"), "surprised"]] })
      + inset(t, LA("c08") + .5, 980, 340, 1.0, TF(130, 30, .55, fishPic()) + stageCast("basil", -170, 190, 300, t, { poses: [[0, "arms_crossed"]], noreact: true, keepPose: true }) + (t >= LA("c08") + 1.4 ? redTrace("M-200 -80 q20 20 0 40 M-170 -60 q20 20 0 40 M60 10 q16 16 0 32 M110 10 q16 16 0 32", clamp((t - LA("c08") - 1.4) / .8), 6) : ""), "#E8F6FF")
      + chipIn(t, LA("c08") + 2.6, 980, 570, "SCALES ≠ A FISH", 44, "#3A8DFF", "#fff") + ruleTag(t, "r1", CB("c08"), 960, 92) + butWait(t, LA("c08") - .05, 330, 210) + SFX(t, RQ("c08") + .1, 1640, 300, "HUH?!", { size: 70 }) },
  { t0: CB("c09"), kind: "CU", subj: ["momo"], scene: "cold", label: "CLOSE-UP (NEW IDEA): Momo, pointing; GLITCH's RULE 1 gets the big orange ?: So check another clue. Does Fernando make his own food, like plants do?",
    render: (t) => buCU(t, "momo", { side: "R", set: (tt) => zoomBlur(shedSet(tt, { door: 1 }), 600, 700, 1.6, 6), poses: [[0, "thinking"], [LA("c09") + 1.6, "pointing"]], look: -3, extra: ruleTag(t, "r1", CB("c09"), 700, 100) + ideaTag(t, LA("c09") + 1.6, 620, 330, "ANOTHER CLUE: FOOD?", .9) }) },
  { t0: CB("c10"), kind: "CU", subj: ["basil", "worried-pot"], scene: "cold", label: "CLOSE-UP: Basil, worried, hugging the pot (his painting beside it): But he never has flowers. What if he's not even a real plant? (his worry tag carries an orange ?)",
    render: (t) => buCU(t, "basil", { side: "L", set: (tt) => zoomBlur(shedSet(tt, { door: 1 }), 1200, 700, 1.6, 6), poses: [[0, "worried"]], look: 3, extra: TF(1420, 1080, 1.1, fernando(t)) + (t >= LA("c10") + 1.6 ? `<g data-lab="1">${TF(1380, 300, spring(t, LA("c10") + 1.6, .4), tpill(0, 0, "NOT A REAL PLANT?", 44, "#fff", INK4, { w: 700 }) + qBadge(t, LA("c10") + 1.6, 260, 0, .7))}</g>` : "") }) },
  { t0: CB("c11"), kind: "INS", subj: ["moss-patch", "momo"], scene: "cold", label: "INSERT (COUNTER-EXAMPLE): EP2's moss patch, its MOSS · PLANT sign; the orange ? on Basil's worry: The moss on the wall had no flowers. And it's a plant, remember?",
    render: (t) => insP(t, `<rect x="0" y="0" width="1920" height="1080" fill="#D9D3C4"/>` + TF(760, 600, 2.2, mossPatch(t, 1)) + TF(760, 1000, 1.2, trailSign(t, "MOSS · PLANT", "#2FA84F", { w: 360 })) + `<g data-lab="1">${TF(760, 140, 1, tpill(0, 0, "NOT A REAL PLANT?", 44, "#fff", INK4, { w: 700 }) + qBadge(t, CB("c11"), 260, 0, 1.2))}</g>` + butWait(t, LA("c11") - .05, 330, 300, .9)
      + chipIn(t, LA("c11") + 1.6, 940, 230, "NO FLOWERS · STILL A PLANT", 46, P.leafDeep, "#fff") + stageCast("momo", 1600, 1200, 680, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#EEF2EA", c1: "#C9D3BE" }) },
  { t0: CB("c12"), kind: "CU", subj: ["basil", "question"], scene: "cold", label: "CLOSE-UP: Basil, his question (leads into the title): Then how does Fernando make new ferns? No flowers. No seeds.",
    render: (t) => buCU(t, "basil", { side: "R", set: (tt) => zoomBlur(shedSet(tt, { door: 1 }), 600, 700, 1.6, 6), poses: [[0, "thinking"]], look: -3, extra: TF(500, 1080, 1.0, fernando(t)) + chipIn(t, LA("c12") + .8, 560, 220, "NEW FERNS: HOW?", 52, "#5B3FD9", "#fff") }) },
  { t0: CB("c13"), kind: "CU", subj: ["pip", "clipboard", "gulp"], scene: "cold", label: "CLOSE-UP: Pip, clipboard, gulp (GULP!): Let me check my list! Judging at five. We have eight hours.",
    render: (t) => buCU(t, "pip", { side: "L", set: "gd", poses: [[0, "pointing"], [MK("gulp") - .3, "surprised"]], extra: TF(1400, 760, .9, clipboardP("JUDGING 5:00")) + SFX(t, MK("gulp") + .05, 1400, 300, "GULP!", { size: 88 }) }) },
];
/* ================================================================ THE TITLE ================================================================ */
function titleCard(t) { const t0 = MK("title"), k1 = clamp((t - t0 - .05) / .16), k2 = clamp((t - t0 - .4) / .16);
  return `<g filter="url(#b10)">${gsWorld(t, WIDE(), { only: [] })}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + TF(960, 760, 2.4 * spring(t, t0 - .1, .4), rosette("", "#E5363A"))
    + slamV2("THE GARDEN SHOW", 640, 104, "#fff", k1) + slamV2("SHUFFLE!", 800, 150, P.sun, k2)
    + advCard(t, t0 + .9, 960, 170, .92, { ep: 3 }) + seasonTag(t, t0 + 1.3); }
const SH_TITLE = () => [{ t0: MK("title"), kind: "CARD", subj: ["title"], scene: "title", label: "CARD: THE GARDEN SHOW SHUFFLE! stamped on a show rosette; the TheOneApp, Adventure card (EP3, SEASON 1)", render: (t) => titleCard(t) }];
/* ================================================================ ACT 1 · "Plant or Fungus?" (9:00 A.M.) ================================================================ */
const PICK1 = { q: "Is Fernando a plant or a fungus?", L: [["A FUNGUS:", "HE HAS SPORES"], ["A GIANT", "GREEN HAT"], ["A PLANT: CHECK", "MORE THAN ONE CLUE"]], ic: [(t) => g3Chip(t), () => faceChip("momo"), () => faceChip("pip")], wrong: [1] };
SCORE4.push([MK("coin1") - .05, 1, 1, 0, 0], [MK("coin2") - .05, 2, 2, 0, 0], [MK("coin3") - .05, 3, 2, 1, 0], [MK("coin4") - .05, 4, 2, 1, 0]);
const SCOREWIN = () => [[SCN.pick1.t0, MK("coin1") + 3.5], [SCN.pick2.t0, MK("coin2") + 3.5], [SCN.pick3.t0, MK("coin3") + 3.5], [SCN.pick4.t0, MK("coin4") + 3.5]];
const PAWS = { basil: [484, 480], pip: [540, 450], momo: [520, 400] };
const heldThing = (who, svg, dx = 0, dy = 0) => (name, t) => { if (!name.includes("_sit")) return ""; const [x, y] = PAWS[who]; return TF(x + dx, y + dy, 1, svg(t)); };
const SH_A1 = () => [
  { t0: MK("clk1"), kind: "CARD", subj: ["clock"], scene: "clk1", label: "CARD: the clock card 9:00 A.M. · JUDGING AT 5:00 P.M. (TICK!)", nologo: true,
    render: (t) => clockCard(t, MK("clk1"), 9, "9:00 A.M.") + SFX(t, MK("clk1") + .2, 560, 220, "TICK!", { size: 84 }) },
  // ---- PICK 1
  { t0: SCN.pick1.t0, kind: "WIDE", subj: ["board"], scene: "pick1", label: "WIDE: the pick board slides in (DING!): Let's help GLITCH. Pick one! Is Fernando a plant or a fungus?", render: (t) => pkBoardShot(t, PICK1, 1, { q: t >= MK("q1") - .1 }) },
  { t0: CB("a102"), kind: "MED", subj: ["card1", "glitch"], scene: "pick1", label: "MEDIUM: card 1, GLITCH's icon (the orange ? already on it): One: a fungus. He has spores!", render: (t) => pkCardShot(t, PICK1, 1, "glitch", "R", [[0, "up"], [LA("a102") + 1.2, "idle"]]) },
  { t0: CB("a103"), kind: "MED", subj: ["card2", "momo", "fern-hat"], scene: "pick1", label: "MEDIUM: card 2; Momo wears the fern like a hat for one beat (a fern drawn over her head, never over her face): Two: a giant green hat!",
    render: (t) => pkCardShot(t, PICK1, 2, "momo", "L", [[0, "cheer"]], { extra: (t >= LA("a103") + .3 && t < LA("a103") + 1.6) ? TF(560, 1240 - 800 * .98 + 40, .55, `<g transform="rotate(${n2(6 * Math.sin(t * 8))})">${fernando(t, { nopot: 1 })}</g>`) : "" }) },
  { t0: CB("a104"), kind: "MED", subj: ["card3", "pip"], scene: "pick1", label: "MEDIUM: card 3, Pip's icon: Three: a plant. Check more than one clue!", render: (t) => pkCardShot(t, PICK1, 3, "pip", "R", [[0, "pointing"]]) },
  { t0: CB("a105"), kind: "WIDE", subj: ["board", "you"], scene: "pick1", label: "WIDE: the three cards; Show me one, two or three fingers! (the YOU hand counts)", render: (t) => pkFingers(t, PICK1, 1) },
  { t0: SCN.lock1.t0, kind: "CARD", subj: ["lock"], scene: "lock1", label: "CARD: the lock-in (6.5 s ring, ticking; music down to 10%; LOCKED IN!)", render: (t) => lockCard(t, 1, PICK1, TF(960, 440, .45, fernando(t))) },
  // ---- MUSIC ONLY (about 7 s): WALK: the trio carry Fernando and the water clover out of the dark shed into the sun; Basil polishes the leaves
  { t0: MK("mont1"), kind: "WIDE", subj: ["walk-carry", "fern", "clover"], scene: "a1", label: "WIDE (MUSIC ONLY, WALK): the trio carry Fernando and the water clover pot out of the dark shed into the sun, the pots between their paws (the cut-out puppet walk; feet planted, steps out of phase)",
    render: (t) => { const m = MK("mont1") - .1, xb = walkX("basil", 330, 480, t, m), xp = walkX("pip", 800, 460, t, m), xm = walkX("momo", -260, 460, t, m);
      return setBG(t, "gd", walkCam(700), { props: () => gsProps(t, { nopond: 1, nojudge: 1 }) }) + `<rect x="-40" y="0" width="330" height="1080" fill="#2A1E16" ${OL(8)}/><rect x="-40" y="0" width="330" height="1080" fill="#FFF3C8" opacity=".08"/>`
        + walker("momo", -260, 1045, 460, t, m, { ph: .7 }) + TF(xm + 170, 790 + 4 * Math.sin(t * 14), .5, potT(160, 100, "#8B6F5A") + TF(0, -100, .9, waterClover(t)))
        + walker("basil", 330, 1045, 480, t, m, { ph: .37 }) + TF((xb + xp) / 2 + 60, 830 + 4 * Math.sin(t * 13), .62, fernando(t)) + walker("pip", 800, 1045, 460, t, m, { ph: 0 }) + SFX(t, m + .5, 1500, 300, "HUP!", { size: 70 }); } },
  { t0: MK("mont1") + 3.6, kind: "INS", subj: ["basil-polish", "glitch-can"], scene: "a1", label: "INSERT (MUSIC ONLY): in the sun, Basil polishes Fernando's leaves with his elbow (SQUEAK!); GLITCH follows with a tiny watering can",
    render: (t) => { const m = MK("mont1") + 3.8; return gsCU(t, 900, 820, 2.0, 6) + TF(900, 1060, 1.5, fernando(t, { gloss: 1 })) + stageCast("basil", 420, 1280, 820, t, { look: 4, rock: 4, poses: [[0, "sit"], [m + .3, "pointing"], [m + 1.6, "cheer"]], achieved: true })
      + g3(t, 1560, 1080, 420, { flip: true, poses: [[0, "hold"]], faces: [[0, "happy"]], held: TF(300, 520, .5, canP(t, -20, t > m + 1 ? 1 : 0)) }) + SFX(t, m + .35, 1060, 360, "SQUEAK!", { size: 76 }); } },
  // ---- PAUSE & PREDICT 1
  { t0: SCN.pp1.t0, kind: "CARD", subj: ["pp"], scene: "pp1", label: "CARD: PAUSE & PREDICT: Let's check! Think about this first.", nologo: true, render: (t) => ppCard(t, SCN.pp1.t0) },
  { t0: CB("a107"), kind: "INS", subj: ["think-fern-mushroom"], scene: "pp1", label: "INSERT: the 4-s Think! (the fern and the mushroom side by side, the question on screen)",
    render: (t) => thinkCard(t, MK("think1"), "Both make spores. What else could we compare?", TF(560, 940, 1.0, fernando(t)) + TF(1080, 940, .9, logP(t, {}))) },
  { t0: CB("a108"), kind: "MED", subj: ["pip", "clipboard"], scene: "pp1", label: "MEDIUM: Pip with the clipboard: Let me check my list! Clue one: leaves, stems and roots.",
    render: (t) => gsCU(t, 900, 800, 1.6, 4) + stageCast("pip", 640, 1180, 780, t, { look: 3, poses: [[0, "pointing"]] }) + TF(1260, 760, .95, clipboardP("CLUE 1: LEAVES, STEMS, ROOTS")) },
  { t0: CB("a109"), kind: "INS", subj: ["fern-roots", "mushroom-cap"], scene: "pp1", label: "INSERT: the fern tipped gently from its pot (roots), red trace on leaves, stem, roots; beside it the mushroom, cap and stalk (Momo)",
    render: (t) => insP(t, TF(600, 760, 1.2, fernando(t)) + `<rect x="430" y="760" width="340" height="190" rx="16" fill="#8A5E3E" ${OL(6)}/>` + [[-60, 150], [0, 170], [60, 150], [-110, 110], [110, 110]].map(([x, y]) => `<path d="M600 766 Q${600 + x * .5} ${766 + y * .5} ${600 + x} ${766 + y}" stroke="#F1E2C2" stroke-width="6" fill="none"/>`).join("")
      + [["LEAVES", "fl", 300, 260, 520, 420], ["STEM", "fs", 300, 700, 590, 690], ["ROOTS", "fr", 300, 920, 560, 880]].filter(([, m]) => t >= MK(m) - .1).map(([L, , x, y, px, py]) => plainLab(x, y, L, "#E1251B", px, py, 44)).join("")
      + TF(1260, 860, 1.0, `<rect x="-14" y="-110" width="28" height="110" fill="#F4E7D2" ${OL(5)}/><path d="M-120 -100 Q0 -260 120 -100 Z" fill="#C8702E" ${OL(6)}/>`) + (t >= MK("cap") - .1 ? plainLab(1500, 600, "CAP · STALK", "#B0703A", 1300, 700, 44) : "")
      + stageCast("momo", 1720, 1180, 480, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#EEFBEF", c1: "#BFE8C4" }) },
  { t0: CB("a110"), kind: "INS", subj: ["fern-sun", "food-star"], scene: "pp1", label: "INSERT: sunlight on the fronds; a small food-star icon (TWINKLE!) (Basil: Clue two: food. Fernando makes his own food when there is light.)",
    render: (t) => insP(t, `<g opacity=".5">${[0, 1, 2, 3].map((i) => `<path d="M${300 + i * 260} -20 L${200 + i * 260} 1100 L${360 + i * 260} 1100 Z" fill="#FFF2A8"/>`).join("")}</g>` + TF(820, 1000, 1.6, fernando(t)) + (t >= MK("food1") - .1 ? TF(1300, 380, spring(t, MK("food1") - .1, .4) * 1.4, `<path d="M0 -60 L18 -18 L62 -18 L26 10 L40 54 L0 28 L-40 54 L-26 10 L-62 -18 L-18 -18 Z" fill="#FFC83A" ${OL(6)}/>`) : "")
      + chipIn(t, MK("food1") + .3, 1300, 520, "OWN FOOD, WITH LIGHT", 44, P.leafDeep, "#fff") + stageCast("basil", 1590, 1180, 520, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + SFX(t, MK("food1"), 1600, 240, "TWINKLE!", { size: 66 }), { c0: "#FFFBE0", c1: "#FFE58A" }) },
  { t0: CB("a111"), kind: "INS", subj: ["log-threads", "pip"], scene: "pp1", label: "INSERT: EP2's log and its white threads (Pip: The mushroom can't. It gets its food from the log.)",
    render: (t) => zoomBlur(logWorld(t, {}), 960, 640, 1.2, 2) + chipIn(t, LA("a111") + 1.2, 760, 160, "FOOD FROM THE LOG", 50, "#B0703A", "#fff") + stageCast("pip", 1640, 1220, 640, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) },
  { t0: CB("a112"), kind: "INS", subj: ["card3-answer"], scene: "pp1", label: "INSERT: card 3 glows; score bar: YOU and Pip +1 (DING!): Card three! Fernando is a plant. Spores alone don't make a fungus.",
    render: (t) => pkAnswer(t, PICK1, MK("coin1"), { extra: chipIn(t, MK("coin1") + .3, 1100, 1010, "✓ SPORES ALONE DON'T MAKE A FUNGUS", 40, P.leafDeep, "#fff") }) },
  { t0: CB("a113"), kind: "CU", subj: ["glitch", "oops"], scene: "pp1", label: "CLOSE-UP: GLITCH, oops pose, screen ?: Oh! So one clue is not enough?",
    render: (t) => gCU(t, { side: "R", g: { poses: [[0, "out"]], faces: [[0, "oops"]], head: "?" } }) },
  { t0: CB("a114"), kind: "CU", subj: ["basil", "kiss-pot"], scene: "pp1", label: "CLOSE-UP: Basil kisses the pot (MWAH!): Fernando, you're a plant! A real one!",
    render: (t) => buCU(t, "basil", { side: "L", poses: [[0, "cheer"]], co: { achieved: true }, extra: TF(1420, 1080, 1.1, fernando(t)) + SFX(t, MK("mwah") + .1, 1300, 360, "MWAH!", { size: 84, col: "#FFB8D0" }) }) },
  { t0: CB("a115"), kind: "WIDE", subj: ["two-beds-glow"], scene: "pp1", label: "WIDE: the two show beds glow in turn (SHING! SHING!) (Heart: Plants can be classified into two groups: flowering plants and non-flowering plants.)",
    render: (t) => { const c = cam([940, 900], 1.6, [960, 600]); return setBG(t, "gd", c, { props: () => gsProps(t, { nojudge: 1 }) }) + W_(c, `<ellipse cx="640" cy="900" rx="${n2(240 * pulse(t, MK("bedF"), .02, 1.4))}" ry="60" fill="#FFF2A8" opacity=".6"/><ellipse cx="1240" cy="900" rx="${n2(240 * pulse(t, MK("bedN"), .02, 1.4))}" ry="60" fill="#FFF2A8" opacity=".6"/>`)
      + SFX(t, MK("bedF") + .05, 520, 300, "SHING!", { size: 70 }) + SFX(t, MK("bedN") + .05, 1400, 300, "SHING!", { size: 70, rot: 6 }) + chipIn(t, LA("a115") + .2, 960, 120, "TWO GROUPS OF PLANTS", 56, "#5B3FD9", "#fff"); } },
  { t0: CB("a116"), kind: "INS", subj: ["hibiscus-flower", "pip"], scene: "pp1", label: "INSERT: the red hibiscus, red trace on the flower (Pip: Flowering plants bear flowers. Like the hibiscus.)",
    render: (t) => insP(t, TF(760, 980, 1.6, hibiscus(t)) + `<circle cx="${760 - 100 * 1.6 * .95}" cy="${980 - 260 * 1.6}" r="80" fill="none" stroke="#E1251B" stroke-width="10" stroke-dasharray="${n2(500 * clamp((t - LA("a116") - .4) / .8))} 600"/>` + chipIn(t, LA("a116") + .6, 760, 140, "FLOWERING PLANTS BEAR FLOWERS", 48, "#E5363A", "#fff") + stageCast("pip", 1640, 1180, 600, t, { flip: true, look: -3, poses: [[0, "pointing"]] }), { c0: "#FFF4F0", c1: "#FFD2C8" }) },
  { t0: CB("a117"), kind: "INS", subj: ["sunflowers", "momo"], scene: "pp1", label: "INSERT: EP1's sunflowers, tall in their pots (Momo: And my sunflowers from last week. Flowering!)",
    render: (t) => gsCU(t, 600, 800, 2.2, 6) + TF(560, 1060, 1.5, sunflowerP(t, 0)) + TF(940, 1060, 1.35, sunflowerP(t + 1.3, 0)) + stageCast("momo", 1560, 1240, 760, t, { flip: true, look: -3, poses: [[0, "cheer"]], achieved: true }) + chipIn(t, LA("a117") + 2.0, 760, 160, "FLOWERING!", 52, "#E5363A", "#fff") },
  { t0: CB("a118"), kind: "MED", subj: ["basil", "fern", "nf-bed"], scene: "pp1", label: "MEDIUM: Basil marches Fernando to the NON-FLOWERING bed (STOMP STOMP.): Fernando never has flowers. So he goes in the non-flowering bed!",
    render: (t) => { const c = cam([1240, 880], 1.9, [960, 620]), s0 = MK("stomp"), u = clamp((t - s0) / 1.0); return setBG(t, "gd", c, { props: () => gsProps(t, { nofern: 1, nojudge: 1 }) }) + stageCast("basil", lerp(420, 640, u), 1240, 800, t, { look: 3, poses: [[0, "pointing"]], jump: [[s0 + .2, 14], [s0 + .6, 14]] }) + TF(lerp(760, 1060, eo(u)), 1100 - (u < 1 ? 60 * Math.sin(Math.PI * u) : 0), 1.0, fernando(t)) + SFX(t, s0 + .2, 1500, 340, "STOMP STOMP", { size: 64 }); } },
  { t0: CB("a119"), kind: "WIDE", subj: ["two-beds"], scene: "pp1", label: "WIDE: the two beds side by side (Heart: And he's still a plant. There are different types of plants.)",
    render: (t) => { const c = cam([940, 900], 1.6, [960, 600]); return setBG(t, "gd", c, { props: () => gsProps(t, { nojudge: 1 }) }) + chipIn(t, LA("a119") + 1.8, 960, 120, "DIFFERENT TYPES OF PLANTS", 56, P.leafDeep, "#fff"); } },
  { t0: CB("a120"), kind: "CU", subj: ["momo", "cheer"], scene: "pp1", label: "CLOSE-UP: Momo, cheer (EP1's word; SPARKLE!): Some with flowers, some without. Diversity!",
    render: (t) => buCU(t, "momo", { side: "R", poses: [[0, "sit"], [MK("div") - .2, "cheer"]], co: { achieved: true }, extra: SFX(t, MK("div") + .1, 560, 320, "SPARKLE!", { size: 76, col: "#FFF2A8" }) }) },
  { t0: CB("a121"), kind: "MED", subj: ["glitch", "curious"], scene: "pp1", label: "MEDIUM: GLITCH, curious: Show me how you know.", render: (t) => gCU(t, { side: "L", h: 540, y: 1040, x: 640, g: { faces: [[0, "curious"]] } }) },
  { t0: CB("a122"), kind: "TWO", subj: ["pip", "glitch", "clipboard-ticks"], scene: "pp1", label: "TWO-SHOT: Pip shows the clipboard, two ✓: We checked more than one clue. Leaves, stems and roots. And he makes his own food.",
    render: (t) => gsCU(t, 900, 800, 1.5, 4) + stageCast("pip", 460, 1180, 700, t, { look: 3, poses: [[0, "pointing"]] }) + TF(960, 560, .7, clipboardP("MORE THAN ONE CLUE")) + markIn(t, LA("a122") + 1.6, 900, 520, .8, true) + markIn(t, LA("a122") + 3.6, 900, 620, .8, true) + g3(t, 1540, 1100, 420, { flip: true, faces: [[0, "curious"]] }) },
  { t0: MK("bzzt1") - .05, kind: "CU", subj: ["glitch-screen"], scene: "pp1", label: "CLOSE-UP: GLITCH's screen flickers (BZZT!, 2.5 flashes a second): Updating! Lesson stored!",
    render: (t) => gCU(t, { side: "R", x: 1180, h: 880, y: 1180, g: { bzzt: MK("bzzt1"), faces: [[0, "happy"]] } }) + SFX(t, MK("bzzt1") + .05, 520, 420, "BZZT!", { size: 96 }) },
  { t0: MK("log1") - .05, kind: "CARD", subj: ["log7"], scene: "pp1", label: "CARD (full frame): P3 LOG · ENTRY 7 · LESSON: SPORES ALONE DO NOT MAKE A FUNGUS · A FERN MAKES ITS OWN FOOD, SO IT IS A PLANT · PLANTS ARE FLOWERING OR NON-FLOWERING · BEATEN BY: CHECK MORE THAN ONE CLUE", nologo: true,
    render: (t) => logCardP3(t, MK("log1"), 7, ["SPORES ALONE DO NOT MAKE A FUNGUS.", "A FERN MAKES ITS OWN FOOD: A PLANT.", "PLANTS: FLOWERING OR NON-FLOWERING."], ["CHECK MORE THAN ONE CLUE"]) },
  // ---- (B-PLOT) Uncle Lim fans his green papaya with a newspaper (on screen only for his own lines)
  { t0: CB("l01"), kind: "WIDE", subj: ["lim", "papaya"], scene: "pp1", label: "WIDE (B-PLOT cutaway): Uncle Lim at his corridor papaya plant, one big green papaya; he fans it with a newspaper (FLAP FLAP.): Papaya, ripen faster lah! The show is at five o'clock!",
    render: (t) => papayaSet(t, { px: 1240, pk: 1.15 }) + limAt(t, 620, 1180, 1.0, {}) + TF(820, 560, 1.0, newspaper(t)) + SFX(t, MK("fan") + .1, 1000, 300, "FLAP FLAP.", { size: 66 }) },
  { t0: CB("l02"), kind: "MED", subj: ["lim", "pat-papaya"], scene: "pp1", label: "MEDIUM (B-PLOT): Uncle Lim pats the papaya: Tasting table needs one ripe papaya. Please lah.",
    render: (t) => setCU(t, "vd", 1500, 500, 2.2, 6) + TF(1260, 1500, 2.0, papayaPlant(t)) + limAt(t, 700, 1400, 1.35, { wave: Math.floor((t - LA("l02")) / .5) % 2 === 0 }) },
  { t0: CB("a124"), kind: "CU", subj: ["basil", "worried", "fern"], scene: "pp1", label: "CLOSE-UP: Basil, worried, beside his fern: But Fernando has no flowers and no seeds. How does he make new ferns?",
    render: (t) => buCU(t, "basil", { side: "L", poses: [[0, "worried"]], extra: TF(1420, 1080, 1.1, fernando(t)) + chipIn(t, LA("a124") + 3.0, 1400, 240, "NEW FERNS: HOW?", 52, "#5B3FD9", "#fff") }) },
];
