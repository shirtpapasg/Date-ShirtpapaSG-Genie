// s3.js: P5 EP8 Explained: SIDE BY SIDE (two plots on one graph: PLOT A (no plant C) | PLOT B (plant C) at week 0; the graph, axes NUMBER OF
// PLANTS and TIME (WEEKS): plot A flat at 10 (red-traced), plot B's other plants falling 10, 9, 7, 4, 2 (red-traced point by point), plant C
// rising 0, 3, 8, 15, 22; Pip: opposite ways!; the whole graph, INCREASES / DECREASES; forest restoration: volunteers remove plant C, then
// replant the plants that grew there first, SOME MONTHS LATER they grow back), SPOT THE MISTAKE (Momo's MY NOTES easel, THREE statements,
// the mistake on line 3: "The plants compete for food, water and space."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s,
// music at 10 %); "food," struck through in red, "water, sunlight, mineral salts and space." written under it in green (Heart says why);
// Momo shy through the whole fix (her mouth still moves on her own line: no keepPose on a speaker), Basil and Pip arms crossed; the cream
// MARK SENTENCE strip (Basil reads it); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2 FEWER; plot B at week twelve;
// YOU +1, Momo +1; Pip; Basil; MARK SENTENCE CARD 2 (Pip)), THE PAYOFF (back in the corridor: the seedlings in a row of small pots, one each,
// in the sun; Pip waters them (SPLISH!)), THE CLOSE, the KEY-WORD SHELF and the shot list. MARK SENTENCE CARD 1 (Basil) follows the ZOOM IN!.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
// a plot at week 0 (a 1920 x 1080 world): the same mixed shrubs; o.c a small plant C seedling at its edge
const plotPanel = (t, o = {}) => `<g transform="scale(1.548) translate(-400 -150)"><rect width="1920" height="1080" fill="url(#e58Sky)"/><rect y="560" width="1920" height="520" fill="url(#e58Lawn)"/><path d="M80 640 H1840 L1900 900 H20Z" fill="url(#e58Soil)" stroke="#5E3E22" stroke-width="10"/>`
  + NAT58.map(([x, y, kind, k], i) => TF(x, y + 60, 1.5, nativeShrub58(t, kind, k, { ph: i }))).join("") + (o.c ? TF(1520, 920, 1, seedC58(2.6, t, 2)) : "") + fence58(-100, 2020, 1040) + `</g>`;
// 33: side by side: PLOT A (NO PLANT C) | PLOT B (PLANT C), the same mixed shrubs at week 0
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 300, 690, 520, plotPanel(t, {}), "sbs58a") + panel(790, 300, 690, 520, plotPanel(t, { c: 1 }), "sbs58b")
  + chip(t, SCN.side.t0 + .1, 760, 150, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("splots") - .1, 405, 900, "PLOT A: no plant C", 40, "#fff", COLA58) + chip(t, MK("splots") + .3, 1135, 900, "PLOT B: plant C", 40, "#fff", COLC58)
  + chip(t, MK("sweeks") - .1, 760, 1010, "counted every 3 weeks", 40, P.sun) + chip(t, SCN.side.t0 + .5, 1700, 900, "WEEK 0", 44, "#fff", P.ink); }
// the graph framed: o.k zoom about (cx, cy), clipped to the left of the shelf (x <= 1480); a ground colour of its own per shot
const graphShot = (t, ground, g, k = 1, cx = 960, cy = 540, extra = "") => `<rect width="1920" height="1080" fill="${ground}"/><clipPath id="gsc58"><rect x="40" y="110" width="1440" height="940" rx="30"/></clipPath><g clip-path="url(#gsc58)"><g transform="translate(${cx} ${cy}) scale(${k}) translate(${-cx} ${-cy})">${graph58(t, { ...g, key: false })}${extra}</g></g>`;
const keyBox = (t) => TF(0, 0, 1, graph58(t, { a: 0, b: 0, c: 0 }).replace(/^[\s\S]*?(<g filter="url\(#dropS\)"><rect x="1470")/, "$1"));
// 34: the graph (a teal ground): plot A, a flat dotted line at 10, red-traced; PLOT A
function shotGraphA(t) { const a0 = LA("s102") + .3, u = clamp((t - a0) / 1.8);
  return graphShot(t, "#1F5A6A", { a: u, b: 0, c: 0 }) + keyBox(t) + (t > MK("sten") - .1 ? redTrace(gLine58(PA58), clamp((t - MK("sten") + .1) / 1.2), 8, 1) : "") + chip(t, MK("sa") - .1, 860, 390, "PLOT A: about 10 plants", 44, "#fff", COLA58); }
// 35: close on plot B's falling line (a deep navy ground, the graph larger): 10, 9, 7, 4, 2, red-traced point by point; OTHER PLANTS
function shotGraphB(t) { const u = clamp((t - MK("s9") + .3) / 1.6);
  return graphShot(t, "#22264E", { a: 1, b: Math.max(.02, u), c: 0, dim: { a: 1 } }, 1.14, 760, 560, u > 0 ? redTrace(gLine58(OTH58), u, 7, 1) : "") + chip(t, MK("sb") - .1, 1040, 230, "PLOT B: the OTHER PLANTS", 46, "#fff", COLB58)
    + [9, 7, 4, 2].map((v, i) => chip(t, MK(["s9", "s7", "s4", "s2"][i]) - .05, 1640, 560 + i * 110, String(v), 54, "#fff", COLB58)).join("") + T(1640, 470, "weeks 3 to 12", 34, "#fff", { w: 700 }); }
// 36: close on the rising line (a deep green ground, framed on the upper half): 0, 3, 8, 15, 22, red-traced; PLANT C; the key beside it
function shotGraphC(t) { const u = clamp((t - MK("sr3") + .3) / 1.6);
  return graphShot(t, "#1E4A2E", { a: 1, b: 1, c: Math.max(.02, u), dim: { a: 1, b: 1 } }, 1.12, 900, 540, u > 0 ? redTrace(gLine58(PCN58), u, 7, 1) : "") + keyBox(t) + chip(t, LA("s104") - .1, 700, 240, "PLANT C", 54, "#fff", COLC58)
    + [3, 8, 15, 22].map((v, i) => chip(t, MK(["sr3", "sr8", "sr15", "sr22"][i]) - .05, 1560 + (i % 2) * 180, 990 - 0 * i + (i < 2 ? 0 : 0), String(v), 50, "#fff", COLC58)).join(""); }
// 37 CU: Pip tracing the two lines in the air (his pointing painting after his line), the graph soft behind
function shotPipOpp(t) { return `<rect width="1920" height="1080" fill="#FFF0D8"/><g filter="url(#stB6)" opacity=".75">${TF(-260, 120, .95, graph58(t, { key: false }))}</g>` + stageCast("pip", 1260, 1420, 1160, t, { flip: true, look: -2, poses: [[0, "thinking"], [LB("s105") + .15, "pointing"]] })
  + say("s105", 600, 260, t, { maxW: 640 }); }
// 38: the whole graph, both lines lit (a plum ground): INCREASES by plant C's line, DECREASES by the other plants' line (INCREASES and DECREASES pop)
function shotGraphBoth(t) { return graphShot(t, "#4A2A5E", { a: 1, b: 1, c: 1 }) + keyBox(t) + chip(t, MK("kwinc") + 2.3, 1230, 200, "INCREASES ↑", 44, "#fff", COLC58) + chip(t, MK("kwdec") + 2.3, 1180, 760, "DECREASES ↓", 44, "#fff", COLB58)
    + (t > MK("kwinc") + 2.3 ? `<path d="${pts58([[GX58(9), GY58(15)], [GX58(12), GY58(22)]])}" stroke="${COLC58}" stroke-width="22" opacity=".35" stroke-linecap="round"/>` : "") + (t > MK("kwdec") + 2.3 ? `<path d="${pts58([[GX58(9), GY58(4)], [GX58(12), GY58(2)]])}" stroke="${COLB58}" stroke-width="22" opacity=".35" stroke-linecap="round"/>` : ""); }
// 39: forest restoration: volunteers (code art, plain shirts, no logos) pull out plant C; a heap of pulled plant C (RESTORATION pops)
function shotPull(t) { const up = 18 * clamp((t - LA("s107") - 1.5) / 2.5);
  return plotBG(t, [1000, 700], 1.2, { c: 0, fade: .45, fence: false, extra: (tt) => TF(620, 880, 1, `<g transform="rotate(80)">${plantC58(tt, .45, { berries: false })}</g>`) })
  + `<ellipse cx="1380" cy="1012" rx="150" ry="20" fill="#3E2618" opacity=".5"/>` + TF(1380, 1010 - up, 1, plantC58(t, .8, {}))
  + TF(1250, 1060, .95, person58(t, { act: "pull", skin: "#C98A5E", ph: 1 })) + TF(1510, 1060, .92, person58(t, { act: "pull", skin: "#F0C29A", hair: "#5A3A22", flip: true, ph: 2 }))
    + chip(t, MK("sremove") - .1, 460, 980, "remove plant C", 48, "#fff", "#7A3AB8"); }
// 40: they replant young plants of the kinds that grew there first; a card SOME MONTHS LATER: those plants growing back
function shotReplant(t) { const c0 = MK("sfirst") - .3, grow = clamp((t - c0) / 1.2);
  if (t < c0) return plotBG(t, [900, 760], 1.35, { c: 0, fade: .5, fence: false, extra: (tt) => [[700, 880], [1000, 900], [1300, 870]].map(([x, y], i) => TF(x, y, 1, sapling58(tt, 1.1, i))).join("") })
    + `<ellipse cx="990" cy="1004" rx="170" ry="34" fill="url(#e58Soil)" stroke="#3E2618" stroke-width="5"/>` + TF(990, 1004, 1.5, sapling58(t, 1, 3)) + TF(850, 1040, .9, person58(t, { act: "plant", skin: "#8A5A3A" })) + chip(t, MK("sreplant") - .1, 760, 160, "replant the plants that grew there first", 44, P.sun);
  return plotBG(t, [960, 640], 1.0, { c: 0, fade: (i) => lerp(.5, 0, grow) }) + TF(1500, 260, spring(t, c0, .45), `<g filter="url(#drop)"><rect x="-300" y="-70" width="600" height="140" rx="26" fill="#FFFDF4" stroke="${P.ink}" stroke-width="6"/></g>` + T(0, 20, "SOME MONTHS LATER", 50, P.ink, { ls: 2 })).replace("translate(1500 260)", "translate(760 200)")
    + chip(t, c0 + .6, 960, 1010, "the plants that grew there first: back!", 46, "#fff", "#2F7A3A"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["plot-a-vs-b"], scene: "side", label: "INSERT: side by side: PLOT A (NO PLANT C) vs PLOT B (PLANT C), the same mixed shrubs at week 0", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["graph-a"], scene: "side", label: "INSERT: the graph, axes NUMBER OF PLANTS and TIME (WEEKS): plot A flat at 10, red-traced; PLOT A", render: (t) => shotGraphA(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["graph-b"], scene: "side", label: "INSERT: close on plot B's falling line (10, 9, 7, 4, 2), red-traced point by point; OTHER PLANTS", render: (t) => shotGraphB(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["graph-c"], scene: "side", label: "INSERT: close on the rising line (0, 3, 8, 15, 22), red-traced; PLANT C, the key beside it", render: (t) => shotGraphC(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip: Um... two lines, going opposite ways!", render: (t) => shotPipOpp(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["graph-both"], scene: "side", label: "INSERT: the whole graph, both lines lit; INCREASES by plant C's line, DECREASES by the other plants' line", render: (t) => shotGraphBoth(t) + HUD(t) },
  { t0: kwCut("s106", "s107", "kwdec"), kind: "INS", subj: ["volunteers-pull"], scene: "side", label: "INSERT: forest restoration: volunteers (no logos) pull out plant C", render: (t) => shotPull(t) + HUD(t) },
  { t0: kwCut("s107", "s107b", "kwrest"), kind: "INS", subj: ["replant"], scene: "side", label: "INSERT: replanting young plants of the kinds that grew there first; SOME MONTHS LATER: they grow back", render: (t) => shotReplant(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelM58(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#1F7A6A", { a: "start", ls: 4 })
    + [["1", "Plant C's seeds are dispersed", "by animals."], ["2", "Plant C grows well in sunny", "and shaded areas."], ["3", "The plants compete for", "food, water and space."]].map(([n, a, b], i) => { const y = 345 + i * 140;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 62, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 260, 1080, 290, t, { look: 2, poses: [[0, "thinking"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the corridor soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("cor02", [wx, 760], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split })
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Momo's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("food,", z, 700, f), sp = tw(" ", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -170, "The plants compete for") + row(-470, -100, "food,", "#8E86A8") + row(-470 + wb + sp, -100, "water and space.") + `<path d="M-476 -116 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -10, "water, sunlight,", "#1F8A4C", 48) + row(-470, 56, "mineral salts and space.", "#1F8A4C", 48) + T(430, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelM58(t, { lit: noteLit(t) })) + stageCast("momo", 470, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (plant C in sun and shade), then line 3 lit (four little chips); Momo small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelM58(t, { lit: noteLit(t) })) + stageCast("momo", 1700, 1092, 290, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + say("n102b", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", label: "INSERT: 'food,' struck through in red; 'water, sunlight, mineral salts and space.' in green under it (Heart says why); Momo shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelM58(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("momo", 1690, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line; her talking painting while she speaks), the corrected line beside her",
    render: (t) => corCU(1500, 760, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>` + LAB(TF(1450, 770, .64, fixedCard())) + stageCast("momo", 570, 1440, 1080, t, { look: 2, poses: [[0, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "basil", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Basil reads it, Pip arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .42, easelM58(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["faster", "more", "water", "sunlight", "mineral", "salts", "space"], 960, 10)
      + stageCast("basil", 230, 900, 340, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("pip", 1500, 900, 320, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("momo", 1740, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelM58(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 49: plot B at week twelve (a side view): plant C everywhere (22), two small plants that grew there first; the four resource chips by plant C
function shotWeek12(t) { const P22 = [...Array(22)].map((_, i) => [100 + (i % 11) * 172 + (Math.floor(i / 11) ? 86 : 0), 760 + Math.floor(i / 11) * 130 + 20 * h58(i, 97)]);
  let s = `<rect width="1920" height="1080" fill="url(#e58Sky)"/><rect y="600" width="1920" height="480" fill="url(#e58Soil)"/>`;
  P22.forEach(([x, y], i) => { s += TF(x, y, 1, plantC58(t, .4, { ph: i, flowers: i % 3 === 0 })); });   /* 22 plant C */
  [[560, 1060], [1330, 1060]].forEach(([x, y], i) => { s += TF(x, y, 1, nativeShrub58(t, i * 2, .5, {})); });   /* the 2 other plants, small, in front */
  s += chip(t, MK("amore") + .4, 945, 1030, "the 2 other plants", 38, "#fff", "#2F7A3A");
  s += chip(t, SCN.answer.t0 + 1.0, 420, 150, "PLOT B, WEEK 12", 50, "#fff", P.ink) + chip(t, MK("amore") - .1, 860, 260, "22 plant C · 2 other plants", 44, P.sun);
  [["water", "#1F6FB0"], ["light", "#C98A10"], ["salts", "#5B3FD6"], ["space", "#2B2147"]].forEach(([k, col], i) => { const t0 = MK("a4") + i * .25; if (t < t0) return; s += LAB(TF(380 + i * 220, 470, spring(t, t0, .4) * .7, `<g filter="url(#dropS)"><circle r="80" fill="#fff" stroke="${col}" stroke-width="8"/></g>` + TF(0, 0, 1.2, needIcon55(k)))); });
  return s; }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (fewer) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["week12"], scene: "answer", label: "INSERT: plot B at week twelve: 22 plant C, 2 other plants; the four resource chips by plant C", away: 1, render: (t) => shotWeek12(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "momo"], scene: "answer", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1240, 1040, 390, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + coin(t, MK("coin"), 860, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip"], scene: "answer", label: "CLOSE-UP: Pip: Um... so more plants don't always help each other. (thoughtful)",
    render: (t) => softGround("#D8E8F8", "#FFFFFF", 161) + `<g filter="url(#stB6)">${TF(380, 1000, 1, crowdPot58(t, {}))}</g>` + stageCast("pip", 1260, 1430, 1160, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("a104", 620, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: Not enough room for everyone. Noted. (oops)",
    render: (t) => corCU(1500, 820, 2.0, 6) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".1"/>` + stageCast("basil", 1280, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "oops"], [LB("a105") + .1, "thinking"]] }) + say("a105", 620, 300, t, { maxW: 620 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the corridor: the seedlings now in a row of small pots, one each, leaves spread out in the sun by the parapet; Pip waters them
   (SPLISH!; a small watering can in his talking painting's paws, so his mouth moves on his line). A short WIDE, then the MEDIUM. */
const ROW58 = [1560, 1040];
function shotPayWide(t) { const p0 = MK("yplant");
  return corW() + TF(ROW58[0], ROW58[1], .62, potRow58(t, { n: 4, gap: 300, wet: 1 })) + TF(POT58[0], POT58[1], .72, pot57(t, {}))
    + stageCast("pip", 1050, 1030, 330, t, { poses: [[0, "sit"]], look: 3, held: heldCan58({ pour: p0 + .1 }) }) + stageCast("momo", 380, 1066, 340, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 690, 1070, 350, t, { poses: [[0, "thinking"]], look: 3 })
    + sfxWord(t, p0 + .3, 1250, 560, "SPLISH!", { size: 64, d: 1.6, rot: -6 }) + chipA(t, SCN.payoff.t0 + .15, 960, 120, "ONE POT EACH", 56, "#fff", P.ink) + LOGO(t); }
function shotPayoff(t) { return corCU(1700, 900, 1.8, 5) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".14"/>` + `<path d="M820 1080 L1100 700 H1920 V1080Z" fill="#FFF1B8" opacity=".35"/>`
  + TF(1380, 1040, 1.05, potRow58(t, { n: 3, gap: 270 }))
  + stageCast("pip", 560, 1230, 760, t, { look: 2, poses: [[0, "sit"]], jump: [[LB("y101") + .2, 14]], held: heldCan58({}) })
  + [["water", "#1F6FB0"], ["light", "#C98A10"], ["salts", "#5B3FD6"], ["space", "#2B2147"]].map(([k, col], i) => { const t0 = MK("yeach") + .3 + i * .25; return t < t0 ? "" : LAB(TF(1080 + i * 200, 560, spring(t, t0, .4) * .6, `<g filter="url(#dropS)"><circle r="80" fill="#fff" stroke="${col}" stroke-width="8"/></g>` + TF(0, 0, 1.2, needIcon55(k)))); }).join("")
  + chipA(t, MK("yall") - .2, 1380, 420, "for ALL", 46, P.sun) + say("y101", 1300, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "pot-row"], scene: "payoff", label: "WIDE (the payoff): back in the corridor, the seedlings in a row of small pots, one each, in the sun; Pip waters them (SPLISH!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "pot-row"], scene: "payoff", label: "MEDIUM (the payoff): Pip happy by the row of pots, the four needs for each", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while the reader pops big into the disc
   and says "Say it with me!", then the card alone, read by that buddy (lib.js markCard), held about 2.5 s. Card 1 after the ZOOM IN!
   (Basil), card 2 after the answer (Pip). */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [3, 4, 14, 15, 16, 17], bgc: "#1F5A3A", size: 58, set: "plot" },   /* the teacher, 1 Dec: read by the buddy who learnt it (Basil discovered it: "Fast, tough, and everywhere. Wow.") */
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [6, 15], bgc: "#2B2A5E", size: 60, others: ["momo", "basil"], set: "graph" }];   /* Pip: he had it wrong ("more plants, more friends: they help each other") */
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: a new plant moves in";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => m.set === "plot" ? plotBG(t, [1000, 720], 1.3, { c: 0, many: true, blur: 6, fade: .5 }) : `<g filter="url(#stB6)"><rect width="1920" height="1080" fill="#DCEAF6"/>${graph58(t, {})}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "answer"];
// card 2 (1.23, voiced as two lines, about 11 s with its hold) is filmed in two shots: the card with Basil in his disc, then (cut in the gap between
// the two lines) the card larger on a new ground with Basil small in his disc and the other two at the right edge, mouthing along: no shot over 10 s
function msShotB(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return `<rect width="1920" height="1080" fill="#14476A"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${160 + j * 330}" cy="${n2(500 + 300 * Math.cos(j * 1.7))}" r="${120 + 40 * (j % 3)}" fill="#fff"/>`).join("")}</g>`
    + `<circle cx="1660" cy="500" r="190" fill="${m.disc}"/><circle cx="1660" cy="500" r="190" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 1660, 670, 350, t, { flip: true, poses: [[0, "sit"]] })
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 120, y: 200, w: 1300, size: 60, footer: MSFOOT }))
    + LAB(T(800, 1000, "Write it this way in your exam.", 44, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + stageCast(m.others[0], 1560, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1770, 1085, 260, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + HUD(t); }
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) },
  ...(m.split ? [{ t0: gapCut(m.split[0], m.split[1], .5), kind: "CARD", subj: ["mark-" + (i + 1) + "b", m.who, ...m.others], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length} (the second half, the card larger), read by ${BNAME[m.who]}; the other two mouthing along`, render: (t) => msShotB(t, i) }] : [])]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_resources", "hk_mineral_salts"), kind: "MED", subj: ["kw-2", "pip", "momo", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_increases", "hk_decreases"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the new P5 spelling list 8 (TheOneApp spell-words.js: competition,
   resources, mineral salts, increases, decreases, restoration), spelt the same. Each pops where the script's shelf note puts it, in the order
   first said: MINERAL SALTS at Momo's pick (p103), RESOURCES (r107) and COMPETITION (r108) in the ride (those two shots keep the shelf in),
   INCREASES and DECREASES (s106) and RESTORATION (s107) in the side by side; the read-along (script.py KEYWORDS) is in the script's order
   (lib.js stands the pills in the order Heart reads them). Each pops where the shot keeps a space free (o.at), with the chime. */
[["MINERAL SALTS", "kwmin", { at: [1340, 980], size: 74 }], ["RESOURCES", "kwres", { at: [960, 160], size: 84 }], ["COMPETITION", "kwcomp", { at: [1480, 970], size: 80 }],
 ["INCREASES", "kwinc", { at: [760, 300], size: 80 }], ["DECREASES", "kwdec", { at: [760, 560], size: 80 }], ["RESTORATION", "kwrest", { at: [820, 200], size: 84 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_mineral_salts", "hk_resources", "hk_competition", "hk_increases", "hk_decreases", "hk_restoration");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 210, gap: 118, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(),
  ...SH_SPOT(), ...SH_ANSWER(), ...msCard(1, MK("card2") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
