// s3.js: P5 EP3 Explained: SIDE BY SIDE (an ORCHID at the Singapore Botanic Gardens with a sunbird vs GRASS FLOWERS on the school field; the
// orchid lit: COLOURFUL PETALS, SCENT, NECTAR; the grass lit: DULL, NO SCENT, NO NECTAR; Momo: their ANTHERS HANG OUT; the FEATHERY STIGMAS
// catch the LIGHT POLLEN; Pip: like the maize flowers?), SPOT THE MISTAKE (Basil's MY NOTES easel, one mistake: "Pollination is when pollen
// grains move from the stigma to the anther."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s); struck through in red, "...
// are transferred from the anther to the stigma." written under it in green (Heart says why); Basil shy through the whole fix, Pip and Momo arms
// crossed; the cream MARK SENTENCE strip (Pip reads it); YOU +1, the buddies nothing on a buddy's mistake; MARK SENTENCE CARD 4), THE ANSWER
// (card 2 BY WIND; the maize tassel again: DULL, NO SCENT, NO NECTAR, ANTHERS HANG OUT, the silks below; YOU +1, Basil +1; Momo; Basil), THE
// PAYOFF (the garden: a breeze sways the tassel, a puff of pollen drifts down to the silks (WHOOSH!); Momo takes her dish away), THE CLOSE,
// the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// the orchid's set (the Botanic Gardens: soft greens) and the grass's set (the school field: sky and turf), each drawn into a panel or full frame
const orchidSet = (t, o = {}) => `<rect width="1920" height="1080" fill="#DDF0D2"/><g filter="url(#stB8)">${[[200, 300, 260], [1700, 250, 300], [600, 900, 280], [1500, 950, 320]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#9CCB7E" opacity=".7"/>`).join("")}</g>`;
const fieldSet = (t) => `<rect width="1920" height="1080" fill="url(#e53Sky)"/><rect y="760" width="1920" height="320" fill="#86C25A"/><g transform="translate(960 1080)">${turf53(t, 1960, 90, 120, "#5FA33A")}</g>`;
function panel(x0, y0, w, h, inner, id) { return `<clipPath id="${id}"><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${x0} ${y0}) scale(${n2(w / 1920)})">${inner}</g></g><rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="26" fill="none" stroke="${P.ink}" stroke-width="6"/>`; }
const orchidPic = (t, o = {}) => orchidSet(t) + TF(760, 560, 1.0, orchid53(t, o)) + TF(1120, 470, .9, sunbird53(t));
const grassPic = (t, o = {}) => fieldSet(t) + [[560, 1120, 1.3, 0], [940, 1130, 1.38, 1.2], [1320, 1120, 1.26, 2.4]].map(([x, y, k, ph]) => TF(x, y, k, grass53(t, { ph, drift: o.drift }))).join("");
// 37: side by side: ORCHID (a sunbird beside it) vs GRASS FLOWERS (on the school field); the panels low (the key-word shelf is at the top right)
function shotSide(t) { return `<rect width="1920" height="1080" fill="#2A3A58"/>` + panel(60, 470, 880, 560, orchidPic(t, { scent: 1 }), "sbs53a") + panel(980, 470, 880, 560, grassPic(t), "sbs53b")
  + chip(t, SCN.side.t0 + .1, 760, 260, "SIDE BY SIDE", 56, P.sun) + chip(t, MK("sorchid") - .1, 500, 400, "ORCHID", 50, "#fff", "#A63FB0") + chip(t, MK("sgrass") - .1, 1300, 400, "GRASS FLOWERS", 46, "#fff", "#2E6B1C")
  + chip(t, MK("sorchid") + .3, 500, 990, "Singapore Botanic Gardens", 34, "#fff", P.ink) + chip(t, MK("sgrass") + .3, 1420, 990, "the school field", 34, "#fff", P.ink); }
// the main orchid flower's petal outlines (for the red trace), in the orchid set's screen units
function orchidPetalsD(x, y, k) { const pet = (a, L, w) => { const r = a * Math.PI / 180, ux = Math.cos(r), uy = Math.sin(r), px = -uy, py = ux, P_ = (u, v) => [x + k * (ux * u + px * v), y + k * (uy * u + py * v)];
  return smooth53([P_(0, 0), P_(L * .4, w), P_(L, w * .3), P_(L * 1.04, 0), P_(L, -w * .3), P_(L * .4, -w)], true); };
  return [pet(-90, 150, 46), pet(150, 140, 42), pet(30, 140, 42), pet(-20, 140, 66), pet(200, 140, 66)].join(" "); }
// 38: the orchid lit: red traces round the petals; COLOURFUL PETALS, SCENT, NECTAR
function shotOrchid(t) { const a = MK("spetals") - .2, fx = 760 + 60, fy = 560 + 20, k = 1.15;
  return orchidPic(t, { scent: t > MK("sscent") - .2 ? 1 : 0, nectar: t > MK("snectar") - .2 ? 1 : 0 }) + (t > a ? redTrace(orchidPetalsD(fx, fy, k), clamp((t - a) / 1.0), 8) : "")
    + partTag(t, a + .2, 1520, 620, "COLOURFUL PETALS", "", "#A63FB0", fx + 150, fy - 40, { size: 48 }) + chip(t, MK("sscent") - .1, 1520, 760, "SCENT", 52, "#fff", "#C04AA8")
    + partTag(t, MK("snectar") - .1, 1520, 900, "NECTAR", "", "#B7860A", 820, 620, { size: 50 }) + chip(t, LA("s102") - .1, 560, 980, "ANIMAL-POLLINATED", 46, P.sun); }
// 39: the grass flowers lit on a deep green ground (a field panel): DULL, NO SCENT, NO NECTAR
function shotGrass(t) { return `<rect width="1920" height="1080" fill="#1F3A2A"/>` + panel(60, 120, 1240, 900, grassPic(t), "gr53a")
  + chip(t, MK("sdull") - .1, 1600, 560, "DULL", 56, "#fff", P.ink) + chip(t, MK("snoscent") - .1, 1600, 690, "NO SCENT", 50, P.sun) + chip(t, MK("snonectar") - .1, 1600, 820, "NO NECTAR", 50, P.sun)
  + chip(t, LA("s103") - .1, 1600, 960, "WIND-POLLINATED", 40, "#fff", "#1F5FD0"); }
// 40: the grass flowers close: red traces round the dangling anthers; ANTHERS HANG OUT; Momo hosts at the left
const GC = { x: 1080, y: 1250, k: 1.55 };
function shotGrassClose(t) { const { x, y, k } = GC, a = MK("shang") - .2;
  const ad = GR53.anth.map(([ax, ay]) => ell53(ax + 2, ay + 18, 20, 34)).join(" ");
  return fieldSet(t) + TF(x, y, k, grass53(t, { br: .25 })) + (t > a ? TF(x, y, k, redTrace(ad, clamp((t - a) / .8), 7, k)) : "")
    + partTag(t, a + .3, 1560, 760, "ANTHERS HANG OUT", "", "#C2410C", x + k * 72, y + k * -420, { size: 46 })
    + stageCast("momo", 380, 1070, 520, t, { poses: [[0, "pointing"], [LB("s104") + .1, "sit"]], look: 3 }) + say("s104", 560, 300, t, { maxW: 560 }); }
// 41: the feathery stigmas very close, light pollen drifting past: FEATHERY STIGMA, LIGHT POLLEN
const GS = { x: 950, y: 2528, k: 3.4 };
function shotStigmas(t) { const { x, y, k } = GS, a = MK("sfeather") - .2, sd = GR53.stig.map(([sx, sy]) => ell53(sx + (sx < 0 ? -14 : 14), sy - 6, 46, 30)).join(" ");
  let s = `<rect width="1920" height="1080" fill="url(#e53Sky)"/>` + TF(x, y, k, grass53(t, { br: .15 })) + (t > a ? TF(x, y, k, redTrace(sd, clamp((t - a) / .8), 7, k)) : "");
  for (let i = 0; i < 12; i++) { const u = (t * .15 + hash(i, 3)) % 1; s += OP(Math.sin(Math.PI * u), TF(-100 + 2100 * u, 300 + 600 * hash(i, 5) + 40 * Math.sin(t + i), 1, grain53(12 + 6 * hash(i, 7)))); }
  const sp = [x + k * (-44 - 30), y + k * -620];
  return s + partTag(t, a + .3, 400, 820, "FEATHERY STIGMA", "", "#2E6B1C", sp[0], sp[1], { size: 50 }) + chip(t, MK("slight") - .1, 1400, 880, "LIGHT POLLEN", 52, P.sun); }
// 42: Pip close, thinking (the maize tassel blurred behind): like those dangling maize flowers?
function shotPipMaize(t) { return `<g filter="url(#stB6)">${shotTasselQ(t, { bare: 1 })}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".2"/>` + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "thinking"]] }) + say("s106", 1250, 620, t, { maxW: 560 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["orchid-grass-side"], scene: "side", label: "INSERT: side by side: ORCHID (a sunbird beside it) vs GRASS FLOWERS (on the school field)", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["orchid-lit"], scene: "side", label: "INSERT: the orchid lit: red traces round the petals; COLOURFUL PETALS, SCENT, NECTAR (labels)", render: (t) => shotOrchid(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["grass-lit"], scene: "side", label: "INSERT: the grass flowers lit: DULL, NO SCENT, NO NECTAR (labels)", render: (t) => shotGrass(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["grass-anthers", "momo"], scene: "side", label: "INSERT: the grass flowers close: red traces round the dangling anthers; ANTHERS HANG OUT; Momo hosts", render: (t) => shotGrassClose(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["feathery-stigmas"], scene: "side", label: "INSERT: the feathery stigmas red-traced, light pollen drifting past; FEATHERY STIGMA, LIGHT POLLEN", render: (t) => shotStigmas(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["pip"], scene: "side", label: "CLOSE-UP: Pip thinking: Um... like those dangling maize flowers?", render: (t) => shotPipMaize(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelB53(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1480, 470], RR = 220;
  const fam = "Atkinson Hyperlegible", tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${fam}" font-weight="700" font-size="42" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="200" width="1080" height="560" rx="28" fill="#FFFDF6"/></g>` + T(80, 270, "MY NOTES", 44, "#5B3FD6", { a: "start", ls: 4 })
    + [["1", "The stamen is the male part", "of a flower."], ["2", "Pollination is when pollen grains", "move from the stigma to the anther."]].map(([n, a, b], i) => { const y = 360 + i * 190;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + tx(160, y + 72, b); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .8, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 240, RC[1] - 190, 1.1) + T(RC[0], RC[1] + RR + 120, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 260, 1080, 300, t, { look: 2, poses: [[0, "thinking"]], jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
const spotBG = (t, wx = 900) => stageBG("gardenv2", [wx, 700], 1.6, [960, 540], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function markStrip(t, id, y, keys, x = 960) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return "";
  return LAB(bookCaption(t, id, L.text, y, { size: 30, keys, x }) + OP(a, TF(x - tw(L.text, 30, 700, "Atkinson Hyperlegible") / 2 + 60, y - 52, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Basil's close-up)
const fixedCard = () => { const f = "Atkinson Hyperlegible", z = 44, row = (x, y, s, c = P.ink, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`, wb = tw("move from the stigma to the anther.", z, 700, f);
  return `<g filter="url(#drop)"><rect x="-520" y="-260" width="1040" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-470, -190, "Pollination is when pollen grains") + row(-470, -130, "move from the stigma to the anther.", "#8E86A8") + `<path d="M-476 -146 H${n2(-464 + wb)}" stroke="${TRACE_RED}" stroke-width="9" stroke-linecap="round"/>`
    + row(-470, -40, "are transferred from the anther", "#1F8A4C", 46) + row(-470, 26, "to the stigma.", "#1F8A4C", 46) + T(430, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelB53(t, { lit: noteLit(t) })) + stageCast("basil", 470, 1350, 880, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LB("n101") + .1, "sit"]] }) + say("n101", 640, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-line2", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a small bee between two flowers); Basil small at the side",
    render: (t) => spotBG(t, 800) + TF(860, 1390, .92, easelB53(t, { lit: noteLit(t) })) + stageCast("basil", 1730, 1092, 300, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 250, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), both lines of the notes big beside it; Basil small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'move from the stigma to the anther.' struck through in red; the green rewrite under it (Heart says why); Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelB53(t, { lit: [0, 0], ...fixState(t) })) + stageCast("basil", 1760, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops), the corrected line beside him",
    render: (t) => spotBG(t, 1300) + LAB(TF(1340, 770, .76, fixedCard())) + stageCast("basil", 520, 1500, 1020, t, { look: 2, poses: [[0, "oops"]], keepPose: true }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(990, 830, .52, easelB53(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 985, ["pollination", "transferred", "anther", "stigma."], 960)
      + stageCast("pip", 230, 900, 340, t, { look: 3, poses: [[0, "pointing"]] }) + stageCast("momo", 1430, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1760, 900, 330, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 190, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelB53(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("pip", 1540, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 54: the maize tassel again: DULL, NO SCENT, NO NECTAR, ANTHERS HANG OUT; the silks on the cob below
const AMZ53 = { x: 640, y: 1420, k: 1.28 };
function shotAnsMaize(t, o = {}) { const { x, y, k } = AMZ53; let s = `<rect width="1920" height="1080" fill="url(#e53Sky)"/>` + TF(x, y, k, maize53(t, { breeze: .7 }));
  if (o.bare) return s;
  const tas = [x + 60, y - 1000 * k + 20], sil = [x + k * MAIZE53.silk[0], y + k * MAIZE53.silk[1]];
  return s + chip(t, MK("acolour") - .1, 1250, 240, "DULL: no colour", 46, "#fff", P.ink) + chip(t, MK("ascent") - .1, 1250, 350, "NO SCENT", 46, P.sun) + chip(t, MK("anectar") - .1, 1250, 460, "NO NECTAR", 46, P.sun)
    + partTag(t, MK("ahang") - .1, 1300, 640, "ANTHERS HANG OUT", "", "#C2410C", tas[0] + 120, tas[1] + 60, { size: 46 }) + partTag(t, MK("ahang") + .7, 1300, 880, "SILKS", "on the young cob", "#2E6B1C", sil[0], sil[1], { size: 50 }); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (by wind) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["maize-answer"], scene: "answer", label: "INSERT: the maize tassel again: DULL, NO SCENT, NO NECTAR, ANTHERS HANG OUT (labels); the silks on the cob below", render: (t) => shotAnsMaize(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 560, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 370, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 390, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]], look: -3 }) + coin(t, MK("coin"), 1360, 360) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["momo"], scene: "answer", label: "CLOSE-UP: Momo nodding: not every flower is for bees. Got it!",
    render: (t) => `<g filter="url(#stB6)">${shotAnsMaize(t, { bare: 1 })}</g>` + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [MK("agot") - .3, "sit"]] }) + say("a104", 1320, 300, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil"], scene: "answer", label: "CLOSE-UP: Basil: wind, as I said (a small grin, still a little sheepish)",
    render: (t) => bg("stage") + stageCast("basil", 1280, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "arms_crossed"], [MK("anotes") - .4, "oops"]], keepPose: true }) + say("a105", 640, 300, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the school garden (the same beds, maize and lilies): a breeze sways the maize tassel; a puff of yellow pollen drifts down to the silks
   on the cob (WHOOSH!); Momo, her plain pointing painting, takes her dish of sugar water away, happy: "So THAT's how! The breeze carries the
   pollen grains to the silks. No snack needed!" A short WIDE, then the MEDIUM (the script's shot 58). */
const puffU = (t) => clamp((t - MK("ybreeze") - .2) / 3.5);
function shotPayWide(t) { const wp = [960, 640], z = 1.05, sp = [960, 540], c = stageCam(wp, z, sp), at = (p) => camPt(c, p), [mx, my] = at([560, 990]);
  return gardenWide(t, { momo: 0, dish: false, breeze: 1.2, puff: puffU(t), bxy: [1280, 1040], pp: [[0, "surprised"]], bp: [[0, "sit"]] })
    + stageCast("momo", mx, my, 380 * c[0], t, { poses: [[0, "pointing"]], held: heldDish53({}), keepPose: true, noreact: true, look: 4 })
    + sfxWord(t, MK("ybreeze") + .2, 700, 300, "WHOOSH!", { size: 64, d: 1.6, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const wp = [880, 470], z = 1.6, sp = [1150, 540], c = stageCam(wp, z, sp), at = (p) => camPt(c, p), sil = at([GW.maize[2][0] + MAIZE53.silk[0] * GW.maize[2][2], GW.maize[2][1] + MAIZE53.silk[1] * GW.maize[2][2]]);
  return stageBG("gardenv2", wp, z, sp, { blur: 2 }) + CAM(gardenWorld(t, { dish: false, breeze: 1.2, puff: puffU(t), bee: false }), c[0], c[1], c[2])
    + stageCast("momo", 480, 1080, 620, t, { poses: [[0, "pointing"]], held: heldDish53({}), keepPose: true, noreact: true, look: 3 })
    + chipA(t, MK("ybreeze2") - .1, 1060, 210, "THE BREEZE", 46, "#fff", "#1F5FD0") + leadA(t, MK("ysilks") - .1, 1060, 520, sil[0] + 20, sil[1] + 30) + chipA(t, MK("ysilks") - .1, 1060, 520, "SILKS", 50, P.sun)
    + say("y101", 560, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "garden-breeze"], scene: "payoff", label: "WIDE (the payoff): back in the school garden: a breeze sways the maize tassel, pollen drifts down to the silks (WHOOSH!); Momo lifts her dish away", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "maize-puff"], scene: "payoff", label: "MEDIUM (the payoff): Momo takes her dish away, happy; the puff of yellow pollen drifts down to the silks on the cob", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; two shots per card: the card flies in over its own set (not yet lit) while Momo pops big into her coral disc
   and says "Say it with me!", then the card alone, read by Momo (lib.js markCard), held about 2.5 s. Card 1 in the ZOOM IN! after the stamen
   line, card 2 after the ZOOM IN!, card 3 after the ride, card 4 after the spot the mistake. */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: P.momo, keyAt: [1, 4, 5], bgc: "#1F4E8A", size: 64, set: "lily" },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [1, 4, 5], bgc: "#2F7A3A", size: 64, others: ["pip", "basil"], set: "pistil" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [0, 6, 9, 12], bgc: "#7A4A22", size: 54, set: "two" },
  { sid: "m4s", id: "m104", who: "momo", disc: P.momo, keyAt: [1, 3, 4], bgc: "#8A2F5A", size: 68, others: ["pip", "basil"], set: "easel" }];
const MSFOOT = "Primary 5 Science · Cycles · Reproduction: flower parts and pollination";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "lily" ? cutOnTile(t) : m.set === "pistil" ? shotOvary(t - 30) : m.set === "two" ? twoLilies(t) : bg("stage") + TF(960, 1180, .85, easelB53(t, { strike: 1, fix: 1 }))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "zoom", "ride", "spot"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of 4 flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of 4, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_anther", "hk_pistil"), kind: "MED", subj: ["kw-2", "pip", "momo"], scene: "kwrecap", label: "MEDIUM: the trio read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("momo", 250, 1230, 580, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1670, 1230, 560, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_stigma", "hk_pollen_grains"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? slamV2("Well done!", 1000, 96, "#fff", clamp((t - LA("h864") + .1) / .18), 960) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio cheer in bursts, then wave)",
    render: (t) => { const k = LA("h1305"); return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { keepPose: true, achieved: true, poses: cheerBursts(k) }) + stageCast("pip", 960, 1080, 455, t, { keepPose: true, achieved: true, poses: cheerBursts(k, .25) }) + stageCast("basil", 1400, 1080, 470, t, { keepPose: true, achieved: true, flip: true, poses: cheerBursts(k, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY P5 spelling list 3 (TheOneApp spell-words.js: stamen, anther, pistil,
   stigma, pollen grains, pollination), spelt the same. The shelf fills in the order first said: STAMEN (z102), ANTHER (z103), POLLEN GRAINS
   (z104), PISTIL (z106), STIGMA (z106), POLLINATION (r107); the read-along (script.py KEYWORDS) is in the script's order (lib.js stands the
   pills in the order Heart reads them). Each pops where the shot keeps a space free (o.at), with the chime. */
[["STAMEN", "kwstamen", { at: [1500, 600], size: 100 }], ["ANTHER", "kwanther", { at: [1460, 560], size: 100 }], ["POLLEN GRAINS", "kwpollen", { at: [1340, 600], size: 76 }],
 ["PISTIL", "kwpistil", { at: [1520, 500], size: 92 }], ["STIGMA", "kwstigma", { at: [1520, 820], size: 92 }], ["POLLINATION", "kwpollination", { at: [960, 640], size: 92 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_stamen", "hk_anther", "hk_pollen_grains", "hk_pistil", "hk_stigma", "hk_pollination");
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 170, gap: 108, max: 1.45 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_ZOOM2(), ...msCard(1, MK("card2") + .05), ...SH_RIDE(), ...msCard(2, MK("card3") + .05),
  ...SH_SIDE(), ...SH_SPOT(), ...msCard(3, MK("card4") + .05), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
