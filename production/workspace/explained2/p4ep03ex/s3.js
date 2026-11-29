// s3.js: P4 EP3 "Parts of a Leaf" (Explained): SIDE BY SIDE (parallel vs net veins; straight vs jagged edges: zoom + red trace + label),
// THE ANSWER (the hibiscus matches; the pick's answer; the score), THE WORDS THAT EARN MARKS (Pip reads), THE CLOSE (the P3 ritual: tell
// someone at home, the key-word read-along, "Now you know!", the end-screen time). Then the shot list is assembled (stageShots).

/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// a pandan leaf: a long strap with a pointed tip and veins running side by side (local: base (0,0) -> tip (L,0)); its vein lines for the traces
const PAN = { L: 780, W: 62 }, panOutline = () => { const L = PAN.L, W = PAN.W; return `M0 ${-W} L${L * .82} ${-W * .8} Q${L * .95} ${-W * .4} ${L} 0 Q${L * .95} ${W * .4} ${L * .82} ${W * .8} L0 ${W} Z`; };
const panVeins = () => [-.62, -.31, 0, .31, .62].map((f) => `M0 ${n2(PAN.W * f)} L${n2(PAN.L * .86)} ${n2(PAN.W * f * .55)}`);
const pandanStrap = (o = {}) => `<path d="${panOutline()}" fill="#3F8F2E" stroke="${INK3}" stroke-width="6" stroke-linejoin="round"/>` + panVeins().map((d) => `<path d="${d}" stroke="#2C6A1C" stroke-width="3.5" fill="none"/>`).join("")
  + (o.tr ? panVeins().map((d, i) => redTrace(d, clamp(o.tr * 1.4 - i * .1), 8, 1)).join("") : "");
const NETP = "M-2 0 Q150 -4 291 0 M70 -2 Q110 -40 150 -70 M140 -2 Q185 -36 220 -58 M90 2 Q130 40 170 66 M170 2 Q210 34 240 50";
const MANGO_EDGE = () => leafOutline(400, 58, PROF_MANGO, { wav: 2.2 });
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
function shotPandan(t, tr) { const tL = MK("parv") - .2, u = tr ? clamp((t - tL) / 1.2) : 0;
  let s = plainBackdrop() + divider + TF(120, 600, 1.0, `<g transform="rotate(-8)">${pandanStrap({ tr: u })}</g>`) + leafAt(1220, 600, 2.1, -10, { id: "cm" }, tr ? redTrace(NETP, u, 9, 2.1) : "");
  s += LAB(TF(480, 930, 1, tpill(0, 0, "pandan leaf", 44, "#fff", P.ink, { w: 700 }))) + LAB(TF(1440, 930, 1, tpill(0, 0, "our mystery leaf", 44, "#fff", P.ink, { w: 700 })));
  if (tr) s += LAB(partTag(t, tL + .3, 480, 300, "PARALLEL VEINS", "run side by side", "#C4170F")) + LAB(partTag(t, tL + .6, 1440, 300, "NET VEINS", "split and join", "#C4170F")) + kwChip(t, tL + .9, 480, 170);
  return s; }
const trackInset = () => `<g filter="url(#dropS)"><rect x="-230" y="-150" width="460" height="300" rx="26" fill="#fff" stroke="${P.ink}" stroke-width="7"/></g><clipPath id="tkC"><rect x="-222" y="-142" width="444" height="284" rx="20"/></clipPath><g clip-path="url(#tkC)"><rect x="-230" y="-150" width="460" height="300" fill="#D9573B"/>`
  + [-90, -30, 30, 90].map((y) => `<path d="M-240 ${y} H240" stroke="#fff" stroke-width="8"/>`).join("") + `</g>` + T(0, 200, "running-track lanes", 34, P.ink, { w: 600 });
function shotMangoEdge(t) { const tS = MK("straight") - .3, u = clamp((t - tS) / 1.6);
  return plainBackdrop({ c0: "#E6F1FF", c1: "#A9C6E8" }) + TF(330, 560, 2.95, `<g transform="rotate(-6)">${mangoLeaf({ id: "me" })}${redTrace(MANGO_EDGE(), u, 11, 2.95)}</g>`) + LAB(partTag(t, tS + .5, 960, 880, "STRAIGHT EDGE", "smooth all the way round", "#C4170F")) + kwChip(t, tS + .8, 960, 740); }
function shotJagged(t) { const tJ = MK("jagged") - .3, u = clamp((t - tJ) / 1.6);
  return plainBackdrop() + leafAt(560, 540, 3.2, -6, { id: "mj" }, redTrace(EDGE_D(), u, 11, 3.2)) + LAB(partTag(t, tJ + .5, 960, 920, "JAGGED EDGE", "tiny teeth, like a saw", "#C4170F")) + kwChip(t, tJ + .8, 960, 780); }
const shotBothEdges = (t) => plainBackdrop({ c0: "#F4ECFF", c1: "#C9B6E6" }) + divider + TF(80, 520, 1.85, `<g transform="rotate(-6)">${mangoLeaf({ id: "mb" })}${redTrace(MANGO_EDGE(), 1, 9, 1.85)}</g>`) + leafAt(1140, 540, 2.2, -6, { id: "jb" }, redTrace(EDGE_D(), 1, 9, 2.2))
  + LAB(TF(480, 900, 1, tpill(0, 0, "mango: STRAIGHT EDGE", 44, "#fff", P.ink, { w: 700 }))) + LAB(TF(1440, 900, 1, tpill(0, 0, "ours: JAGGED EDGE", 44, "#fff", P.ink, { w: 700 })));

/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const HEDGEP = [1760, 740];   // a hibiscus leaf on the hedge (world, vd3)
const tick = (x, y, k = 1) => TF(x, y, k, `<circle r="34" fill="${P.leaf}" stroke="#fff" stroke-width="6"/><path d="M-15 1 L-3 13 L16 -11" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
function shotMatch(t) { const [a, b, c] = [MK("t1"), MK("t2"), MK("t3")];
  let s = plainBackdrop() + `<path d="M960 120 V640" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>` + leafAt(230, 360, 1.95, -6, { id: "ma" }) + leafAt(1130, 360, 1.95, -6, { id: "mh", noMark: true });
  s += LAB(TF(480, 650, 1, tpill(0, 0, "our mystery leaf", 42, "#fff", P.ink, { w: 700 }))) + LAB(TF(1440, 650, 1, tpill(0, 0, "a hibiscus leaf", 42, "#fff", P.ink, { w: 700 })));
  [["net veins", a, 760], ["jagged edge", b, 860], ["oval, pointed tip", c, 960]].forEach(([txt, tt, y]) => { if (t >= tt - .05) s += LAB(TF(700, y, spring(t, tt - .05, .4), tick(-210, 0, .9) + tpill(70, 0, txt, 42, "#fff", P.ink, { w: 700 }))); });
  return s + stageCast("basil", 1600, 1310, 600, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const weakClues = (t) => plainBackdrop() + divider + TF(480, 470, 1.6, swatchFan(1.2)) + T(480, 780, "most leaves are green", 46, P.ink, { w: 600 })
  + TF(1300, 380, 1.1, `<g transform="rotate(-8)">${mangoLeaf({ id: "wb" })}</g>`) + TF(1340, 600, .75, `<g transform="rotate(-8)">${mangoLeaf({ id: "ws", young: true })}</g>`) + T(1440, 780, "one plant, many sizes", 46, P.ink, { w: 600 })
  + (t >= LA("a103") - .1 ? LAB(TF(960, 930, spring(t, LA("a103") - .1, .4), tpill(0, 0, "colour and size: WEAK CLUES", 52, P.sun, P.ink, { w: 700 }))) : "");

/* ---------------------------------------------------------------- the words that earn marks ---------------------------------------------------------------- */
const WSENT = ["m103", "m104", "m105"];
function wordsCard(t, x, y, k, focus) { const w = 1100, lines = WSENT.map((id) => wrap(TL.lines[id].text, 44, w - 90, 700));
  let s = `<g filter="url(#drop)"><rect x="${-w / 2}" y="-330" width="${w}" height="660" rx="34" fill="#FFF8EA" stroke="${P.ink}" stroke-width="7"/></g>` + T(0, -260, "THE WORDS THAT EARN MARKS", 50, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` });
  let yy = -170; lines.forEach((ls, i) => { const id = WSENT[i], L = TL.lines[id], on = t >= L.t - .1, cur = t >= L.t - .1 && t <= L.end + .4;
    if (cur) s += `<rect x="${-w / 2 + 24}" y="${yy - 46}" width="${w - 48}" height="${ls.length * 58 + 22}" rx="16" fill="${P.sun}" opacity=".35"/>`;
    ls.forEach((l, j) => { s += T(-w / 2 + 50, yy + j * 58, l, 44, on ? P.ink : "#8A84A6", { a: "start", w: 700, read: true }); }); yy += ls.length * 58 + 40; });
  s += T(0, 300, "Primary 4 Science · Systems · Plant System: parts of a leaf", 26, "#6E6890", { w: 600 });
  return TF(x, y, k, s); }

/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const KWS = ["Leaf blade", "Leaf stalk", "Net veins", "Parallel veins"];
function kwBoard(t, y0) { let s = ""; KWS.forEach((w, i) => { const id = "hk_" + w.toLowerCase().replace(/ /g, "_"), L = TL.lines[id], lit = L && t >= L.t - .05, cur = L && t >= L.t - .05 && t < L.t + 2.2;
  s += TF(960, y0 + i * 120, cur ? 1.12 : 1, tpill(0, 0, w.toUpperCase(), 58, lit ? P.sun : "#4A4380", lit ? P.ink : "#CFC8F0", { w: 700 })); }); return LAB(s); }
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
// buddies cheering in short bursts (never a raised arm held still): cheer, back to sit, then a wave, etc.
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];

const SH_SIDE = () => [
  { t0: SCN.compare.t0, kind: "INS", subj: ["pandan-vs-ours"], scene: "compare", label: "INSERT: a pandan leaf beside ours (side by side)", render: (t) => shotPandan(t, false) + HUD(t) },
  { t0: gapCut("v101", "v102"), kind: "CU", subj: ["momo"], scene: "compare", label: "CLOSE-UP: Momo: like lanes on a running track!", render: (t) => zoomCU(t, "momo", 1300, 1400, 1250, { look: -2, lx: -520 }, LAB(TF(480, 380, spring(t, LA("v102") + .6, .4), trackInset()))) + say("v102", 1300, 200, t) + HUD(t) },
  { t0: gapCut("v102", "v103"), kind: "INS", subj: ["parallel-vs-net"], scene: "compare", label: "INSERT: PARALLEL VEINS vs NET VEINS (red traces)", render: (t) => shotPandan(t, true) + HUD(t) },
  { t0: gapCut("v103", "e101"), kind: "CU", subj: ["basil"], scene: "compare", label: "CLOSE-UP: Basil: a mango leaf has net veins too", render: (t) => zoomCU(t, "basil", 1280, 1540, 1150, { flip: true, look: -2, lx: -200 }) + say("e101", 640, 200, t) + HUD(t) },
  { t0: gapCut("e101", "e102"), kind: "INS", subj: ["mango-edge"], scene: "compare", label: "INSERT: the mango leaf: STRAIGHT EDGE (red trace)", render: (t) => shotMangoEdge(t) + HUD(t) },
  { t0: gapCut("e102", "e103"), kind: "INS", subj: ["jagged-edge"], scene: "compare", label: "INSERT: our leaf: JAGGED EDGE (red trace)", render: (t) => shotJagged(t) + HUD(t) },
  { t0: MK("both") - .05, kind: "INS", subj: ["both-edges"], scene: "compare", label: "INSERT: both edges side by side", render: (t) => shotBothEdges(t) + HUD(t) },
  { t0: gapCut("e103", "e104", .92), kind: "CU", subj: ["pip"], scene: "compare", label: "CLOSE-UP: Pip: one part at a time, side by side!", render: (t) => zoomCU(t, "pip", 1260, 1350, 1200, { flip: true, look: -2, lx: -200, poses: [[0, "sit"], [LB("e104") + .05, "pointing"]] }) + say("e104", 640, 200, t) + HUD(t) },
];
const SH_ANSWER = () => [
  /* M1 MEDIUM (the match opens on the hedge): a hibiscus leaf on the hedge, ringed */
  { t0: SCN.match.t0, kind: "WIDE", subj: ["hedge"], scene: "match", label: "WIDE: the hibiscus hedge; one leaf ringed",
    render: (t) => stageBG("vd3", HEDGEP, 1.6, [960, 560]) + LAB(`<circle cx="960" cy="560" r="${n2(150 + 8 * Math.sin(t * 4))}" fill="none" stroke="${TRACE_RED}" stroke-width="10"/>`) + LAB(TF(960, 860, spring(t, SCN.match.t0 + .6, .4), tpill(0, 0, "a leaf from the hibiscus hedge", 44, "#fff", P.ink, { w: 700 }))) + HUD(t) },
  { t0: gapCut("x101", "x102"), kind: "INS", subj: ["match", "basil"], scene: "match", label: "INSERT + Basil: side by side, three ticks (veins, edge, shape)", render: (t) => shotMatch(t) + say("x102", 1400, 220, t) + HUD(t) },
  { t0: gapCut("x102", "x103"), kind: "CU", subj: ["momo"], scene: "match", label: "CLOSE-UP: Momo: the hibiscus dropped it!",
    render: (t) => stageBG("vd3", HEDGEP, 2.0, [700, 540], { blur: 4 }) + stageCast("momo", 1260, 1400, 1250, t, { poses: [[0, "sit"], [LB("x103") + .05, "cheer"], [LB("x103") + 1.4, "sit"]], look: -2 }) + say("x103", 640, 200, t) + HUD(t) },
  /* A1 INSERT (the answer opens on the cards): card 3 glows: THEIR PARTS */
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (their parts)",
    render: (t) => bg("daystage") + stageQ(t, "What can tell two leaves apart?") + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("three") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("three")] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["weak-clues"], scene: "answer", label: "INSERT: colour and size are weak clues", render: (t) => weakClues(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, nofx: true, poses: [[0, "sit"], ...detSwing(MK("coin"), "det_cheer", 2, .42, "det_happy")], look: -3 }) + coin(t, MK("coin"), 960, 360) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo: next time, I'm reading the parts!", render: (t) => bg("stage") + stageCast("momo", 1240, 1400, 1250, t, { poses: [[0, "sit"]], look: -2 }) + say("a105", 640, 200, t) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: Detective Basil reads every part",
    render: (t) => bg("stage") + stageCast("basil", 700, 1530, 1150, t, { flip: false, poses: [[0, "sit"], [LB("a106") + .05, "det_happy"]], look: 2 }) + say("a106", 1350, 200, t) + HUD(t) },
];
const SH_END = () => [
  /* W1 CARD (the words open on the card): Pip big at the left, the card at the right */
  { t0: SCN.words.t0, kind: "CARD", subj: ["words", "pip"], scene: "words", label: "CARD: the words that earn marks, Pip at the left",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1180, 520, .98, -1)) + stageCast("pip", 330, 1260, 760, t, { poses: [[0, "sit"], [LB("m102") + .05, "waving"], [LB("m102") + 1.0, "sit"]] }) + say("m102", 330, 360, t) + logo(t) },
  { t0: gapCut("m102", "m103"), kind: "INS", subj: ["words-1", "pip"], scene: "words", label: "INSERT: sentence 1, close (Pip reading, lower left)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 1040, 470, 1.25, 0)) + stageCast("pip", 290, 1330, 600, t, { poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m103", "m104"), kind: "MED", subj: ["pip", "momo", "basil"], scene: "words", label: "MEDIUM: the trio say it along; sentence 2",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 960, 420, .82, 1)) + stageCast("momo", 400, 1140, 360, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1140, 350, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1520, 1140, 360, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("m104", "m105"), kind: "INS", subj: ["words-3", "pip"], scene: "words", label: "INSERT: sentence 3, close (Pip at the right)",
    render: (t) => plainBackdrop() + LAB(wordsCard(t, 880, 470, 1.25, 2)) + stageCast("pip", 1640, 1330, 600, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  /* H1 WIDE: tell someone at home (Momo waves: a moving wave) */
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "home", label: "WIDE: tell someone at home!",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + homeCast(t) + logo(t) },
  /* the read-along: two shots (the key words, then the trio closer saying them) */
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + kwBoard(t, 280) + stageCast("momo", 380, 1060, 330, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1540, 1060, 330, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_leaf_stalk", "hk_net_veins"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4, Well done!)",
    render: (t) => sunburst(t) + kwBoard(t, 120) + stageCast("momo", 420, 1330, 760, t, { poses: [[0, "sit"]] }) + stageCast("pip", 960, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1500, 1330, 760, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  /* "Say it with us!" ... "Now you know!" and the end-screen time (cheers in short bursts, then waves) */
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .15, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { flip: true, nofx: true, poses: [[0, "sit"], ...detSwing(k + .5, "det_cheer", 2), ...detSwing(k + 2.6, "det_wave", 2)] }) + logo(t); } },
];
const homeCast = (t) => { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = "";
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskLeaf(.5), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"]], look: -4 }); }
  return s; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

// lines shown another way (the words card; the chanted read-along) are marked as said, so lib.js autoSay never draws a bubble for them
const SHOWN = ["m103", "m104", "m105", "uk_leaf_blade", "uk_leaf_stalk", "uk_net_veins", "uk_parallel_veins", "u1300", "u1305"];
{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles: autoSay never draws one (a lingering page landed on the riders in the next shot)
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...SH_SIDE(), ...SH_ANSWER(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);

/* the thumbnail (P3 style: one big object, 2-3 words): window.THUMB() draws it into the page (1920x1080; saved at 1280x720) */
window.THUMB = () => { const s = `<defs><radialGradient id="thG" cx=".62" cy=".52" r=".75"><stop offset="0" stop-color="#3FA48D"/><stop offset=".55" stop-color="#17504A"/><stop offset="1" stop-color="#0B1E22"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#thG)"/>`
  + `<ellipse cx="1240" cy="560" rx="760" ry="420" fill="#FFF6B0" opacity=".2" filter="url(#b60)"/>` + TF(1260, 600, 3.6, `<g transform="rotate(-24) translate(-150 0)">${hibLeaf({ id: "th", glow: 1 })}</g>`)
  + TF(470, 400, 1, `<g transform="rotate(-6)">${T(0, 0, "LEAF", 210, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="44" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "LEAF", 210, "#fff", { ls: 6 })}</g>`)
  + TF(500, 630, 1, `<g transform="rotate(-6)">${T(0, 0, "PARTS!", 210, P.ink, { ls: 6, x: `stroke="${P.ink}" stroke-width="44" stroke-linejoin="round" paint-order="stroke"` })}${T(0, -8, "PARTS!", 210, P.sun, { ls: 6 })}</g>`)
  + TF(330, 830, 1, tpill(0, 0, "P4 Science", 56, "#fff", P.ink, { w: 700 })) + TF(60, 60, 1.6, logo(0, 0, 0, 1));
  document.getElementById("dyn").innerHTML = s; };
