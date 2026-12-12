// s3.js: P5 EP13 Explained: SIDE BY SIDE (a pond with litter floating on it | a pond cleared of litter, two panels: the litter blocks the
// sunlight (the rays stop at it), the water plants pale; cleared: the rays reach the green plants, a fish; the bench: 3 OUT OF 10 | 8 OUT OF 10;
// Momo: clear the litter and the plants grow well again; litter falls into a pond, the water a little murky (LITTERING and WATER POLLUTION
// pop); a roadside drain with KEEP LITTER OUT, the flow to RESERVOIRS, RIVERS, THE SEA (WATER BODIES pops); Basil bins his sweet wrapper),
// MARK SENTENCE CARD 2 (Basil), SPOT THE MISTAKE (Pip's MY NOTES easel in the washroom, THREE statements, the mistake on LINE 2: "The water
// cycle never stops, so we do not need to save water."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %); "so we
// do not need to save water." struck through in red, "Clean water is limited, so we need to conserve water." written under it in green (Heart
// says why); Pip shy through the fix (his mouth still moves on his own line: no keepPose on a speaker), Momo and Basil arms crossed; the cream
// MARK SENTENCE strip (Momo reads it: 2.18); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1 ABOUT FOUR TIMES AS MUCH;
// two jugs fill: TAP RUNNING 8 LITRES | TAP OFF 2 LITRES; YOU +1, Pip +1; more ways to save: a 5:00 shower timer, a half-flush, a rain barrel;
// WATER CONSERVATION; Basil: noted), MARK SENTENCE CARD 3 (Basil), THE PAYOFF (back in the washroom: Basil turns the tap off (CLICK!) and
// brushes, one cup to rinse: "So THAT's how!"; WATER SAVED!), THE CLOSE, the KEY-WORD SHELF and the shot list.
// MARK SENTENCE CARD 1 (Momo) follows the bench in the ZOOM IN!.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// two panels (screen units); the shelf is away in these shots (away: 1)
const PNL = [[60, 200, 880, 760], [980, 200, 880, 760]];
const panel = (i, inner, col = "#FFFDF6") => { const [x, y, w, h] = PNL[i], id = `pn13_${i}`; return `<g filter="url(#drop)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${col}"/></g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`; };
const pondP = (t, i, o = {}) => TF(PNL[i][0], PNL[i][1], 1, pond513(t, { w: 880, h: 760, sy: o.sy || 250, ...o }));
// 35: side by side (a navy ground): A POND WITH LITTER | CLEARED OF LITTER
function shotSide(t) { const c = MK("scleared") - .3;
  return softGround("#1E2A4A", "#2E3E66", 201) + panel(0, pondP(t, 0, { litter: clamp((t - MK("slitter") + .6) / 1.2), green: 0 })) + panel(1, pondP(t, 1, { litter: 0, fish: 1, green: 1 }))
    + chip(t, MK("slitter") - .4, 500, 150, "A POND WITH LITTER", 44, "#fff", "#7A4A1E") + chip(t, c, 1420, 150, "CLEARED OF LITTER", 44, "#fff", "#1F7A3A"); }
// 36: the littered pond big (full frame): the sun's rays stop at the floating litter; the water plants below get no light (pale)
function shotBlocked(t) { const b = MK("sblocks") - .3;
  return pond513(t, { w: 1920, h: 1080, sy: 400, litter: 1, green: 0, rays: 1 }) + chip(t, b, 1180, 560, "THE LITTER BLOCKS THE SUNLIGHT", 46, "#fff", "#C2410C")
    + chip(t, MK("splants") - .3, 960, 1010, "THE WATER PLANTS NEED IT TO MAKE FOOD", 40, "#fff", "#1F7A3A"); }
// 37: the bench (a deep green ground): the two ponds' plants close: 3 OUT OF 10 | 8 OUT OF 10
function shotPondBench(t) { return softGround("#173F2A", "#24583C", 211) + panel(0, pondP(t, 0, { sy: 60, litter: 1, green: 0 }), "#2F6E5A") + panel(1, pondP(t, 1, { sy: 60, litter: 0, green: 1, fish: 1 }), "#2F6E5A")
  + chip(t, LA("s103"), 960, 120, "ON THE BENCH: PLANT HEALTH", 40, "#fff", "#2F5F88")
  + scoreTag(t, MK("sthree") - .1, 500, 880, 3, "#C2410C") + scoreTag(t, MK("seight") - .1, 1420, 880, 8, "#1F7A3A")
  + chip(t, LA("s103") + .3, 500, 280, "LITTERED POND", 40, "#fff", "#7A4A1E") + chip(t, LA("s103") + .3, 1420, 280, "CLEARED POND", 40, "#fff", "#1F7A3A"); }
// 38 CU: Momo (her talking painting on her line), the cleared pond in a round panel beside her (a sunny ground)
function shotMomoPond(t) { return softGround("#E8A23A", "#F6C46A", 221) + TF(1380, 600, 1, roundPanel(0, 0, 330, TF(-440, -380, 1, pond513(t, { w: 880, h: 760, sy: 250, litter: 0, green: 1, fish: 1 })), "#fff", "mp513"))
  + stageCast("momo", 560, 1430, 1170, t, { look: 2, poses: [[0, "pointing"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "cheer"]] }) + say("s104", 1000, 160, t, { maxW: 560 }); }
// 39: littering (full frame): bottles and bags land on a pond one by one (PLOP!), the water turns a little murky (never sludge); LITTERING
// and WATER POLLUTION pop over the water
function shotLittering(t) { const a = LA("s105") - .6, u = clamp((t - a) / 1.6);
  return pond513(t, { w: 1920, h: 1080, sy: 420, litter: u, green: u > .5 ? 0 : 1, rays: .6 }) + sfxWord(t, LA("s105") - .25, 1100, 290, "PLOP!", { size: 56, d: 1.0, rot: 6 }); }
// 40: a roadside drain (top left): KEEP LITTER OUT on the kerb, rainwater and a bottle running in; dashed arrows down to three water bodies:
// RESERVOIRS, RIVERS, THE SEA (a bottle floating on each); WATER BODIES pops (top right of middle, clear of the shelf corner)
function wbPic(t, k) { const sky = `<rect x="-200" y="-200" width="400" height="170" fill="url(#e512Sky)"/>`, bot = `<g transform="translate(${n2(30 + 12 * Math.sin(t * 1.3 + k.length))} -30) rotate(-10)"><rect x="-40" y="-13" width="70" height="26" rx="12" fill="#CFEFFF" stroke="#4A88B8" stroke-width="4"/><rect x="28" y="-8" width="18" height="16" rx="4" fill="#3AA6E8"/></g>`;
  if (k === "res") return sky + `<path d="M-200 -40 Q-100 -70 0 -50 T200 -50 V-20 H-200Z" fill="#4FA545"/><rect x="-200" y="-30" width="400" height="240" fill="url(#e513Res)"/>` + bot;
  if (k === "river") return sky + `<rect x="-200" y="-40" width="400" height="250" fill="#6DBA5A"/><path d="M-60 -40 Q40 40 -20 110 T60 210 H200 Q120 130 160 60 T60 -40Z" fill="url(#e513Res)"/>` + TF(40, 60, 1, bot);
  return sky + sunDisc512(-120, -140, 30) + `<rect x="-200" y="-30" width="400" height="240" fill="url(#e512Sea)"/>` + [0, 1, 2].map((i) => `<path d="M${n2(-180 + ((t * 30 + i * 140) % 400))} ${20 + i * 50} q20 -8 40 0 t40 0" stroke="#fff" stroke-width="4" fill="none" opacity=".6"/>`).join("") + bot; }
const WB13 = [[420, 830, "res", "RESERVOIRS"], [960, 830, "river", "RIVERS"], [1500, 830, "sea", "THE SEA"]];
function shotDrains(t) { const a = LA("s105b"), r = MK("sres") - .4;
  let s = softGround("#3A4A5A", "#4E6070", 231) + TF(560, 330, .8, drain513(t, { flow: 1, litter: 1 })) + chip(t, MK("sdrains") - .1, 560, 520, "LITTER NEAR DRAINS", 42, "#fff", "#C2410C");
  WB13.forEach(([x, y, k, lab], i) => { const p = r + i * .35; if (t < p) return;
    s += LAB(OP(clamp((t - p) / .3), `<path d="M560 440 Q${n2((560 + x) / 2)} ${n2(560)} ${x} ${y - 150}" stroke="#9FD6F5" stroke-width="8" stroke-dasharray="14 14" fill="none" stroke-dashoffset="${n2(-t * 60)}"/>`))
      + TF(x, y, spring(t, p, .45), roundPanel(0, 0, 130, TF(0, 0, .65, wbPic(t, k)), "#fff", "wb513_" + i)) + chip(t, p + .1, x, y + 175, lab, 38, "#fff", "#1F5F95"); });
  return s; }
// 41 CU: Basil (his talking painting on his line) with a sweet wrapper in his paw (drawn into his painting); after his line it flies into
// the bin beside him (a teal ground)
function shotBasilBin(t) { const e = LB("s106") + .15, u = clamp((t - e) / .5);
  return softGround("#0F5A6A", "#1E7A86", 241) + `<rect y="1000" width="1920" height="80" fill="#7E8B99"/>` + TF(1400, 1005, 1.7, bin02())
    + (u > 0 && u < 1 ? TF(lerp(860, 1400, u), lerp(990, 690, u) - 260 * 4 * u * (1 - u), 1.2, `<g transform="rotate(${n2(u * 360)})">${wrapper513(1)}</g>`) : "")
    + chip(t, MK("sbin") - .1, 1400, 570, "BIN IT!", 56, P.sun)
    + stageCast("basil", 620, 1330, 1150, t, { look: 2, poses: [[0, "sit"], [e + .55, "cheer"]], held: heldWrap513({ gone: t >= e }) }) + say("s106", 1000, 170, t, { maxW: 560 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["side-ponds"], scene: "side", label: "INSERT: side by side: A POND WITH LITTER (bottles and bags floating) | CLEARED OF LITTER (green water plants, a fish)", away: 1, render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["pond-blocked"], scene: "side", label: "INSERT: the littered pond big: THE LITTER BLOCKS THE SUNLIGHT (the rays stop at it); THE WATER PLANTS NEED IT TO MAKE FOOD (pale below)", away: 1, render: (t) => shotBlocked(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["pond-bench"], scene: "side", label: "INSERT: the bench: the plants close: LITTERED POND 3 OUT OF 10 | CLEARED POND 8 OUT OF 10", away: 1, render: (t) => shotPondBench(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["momo", "pond"], scene: "side", label: "CLOSE-UP: Momo: Clear the litter, and the plants grow well again! (the cleared pond in a round panel beside her)", render: (t) => shotMomoPond(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["littering"], scene: "side", label: "INSERT: bottles and bags land on a pond (PLOP!), the water a little murky (LITTERING and WATER POLLUTION pop)", render: (t) => shotLittering(t) + HUD(t) },
  { t0: kwCut("s105", "s105b", "kwpoll"), kind: "INS", subj: ["drain"], scene: "side", label: "INSERT: a roadside drain (KEEP LITTER OUT): LITTER NEAR DRAINS flows on to RESERVOIRS, RIVERS, THE SEA (WATER BODIES pops)", render: (t) => shotDrains(t) + HUD(t) },
  { t0: kwCut("s105b", "s106", "kwbod"), kind: "CU", subj: ["basil", "bin"], scene: "side", label: "CLOSE-UP: Basil: Bin it, never drop it. Noted. (a sweet wrapper in his paw, then into the bin: BIN IT!)", render: (t) => shotBasilBin(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelP513(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM513}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#B0561E", { a: "start", ls: 4 })
    + [["1", "All living things need water to carry", "out life processes."], ["2", "The water cycle never stops, so we do", "not need to save water."], ["3", "Human activities such as littering can", "pollute our water bodies."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 270, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the washroom soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("wash513", [wx, 420], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM513, z = 42, row = (x, y, s, c = INK513, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "The water cycle never stops,", w1 = "so we do not need to save water.";
  return `<g filter="url(#drop)"><rect x="-560" y="-280" width="1120" height="520" rx="24" fill="#FFFDF6"/></g>` + row(-510, -180, p0) + row(-510, -118, w1, "#8E86A8")
    + `<path d="M-516 -132 H${n2(-510 + tw(w1, z, 700, f) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, -10, "Clean water is limited,", "#1F8A4C", 48) + row(-510, 60, "so we need to conserve water.", "#1F8A4C", 48) + T(460, 180, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip, shy, beside his easel MY NOTES in the washroom; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelP513(t, { lit: noteLit(t) })) + stageCast("pip", 480, 1350, 860, t, { look: 3, noreact: true, poses: [[0, "oops"], [LA("n101") - .15, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the water cycle), then line 3 lit (littering); Pip small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(860, 1390, .92, easelP513(t, { lit: noteLit(t) })) + stageCast("pip", 1730, 1056, 290, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'so we do not need to save water.' struck through in red; 'Clean water is limited, so we need to conserve water.' in green under it (Heart says why); Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1150, .78, easelP513(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("pip", 1730, 1056, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#4A2A5A", "#6A4A7A", 271) + LAB(TF(1400, 760, .74, fixedCard())) + stageCast("pip", 560, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it, Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 790, .42, easelP513(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["water", "important", "conserve"], 960, 5)
      + stageCast("momo", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("basil", 1500, 900, 330, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 900, 310, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelP513(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// quality pass (12 Dec, audit: "the jugs fill with no tap pouring"): a tap over each jug; the left one runs the whole time it fills, the right
// one only in four short bursts (turned off between rinses: a quarter of the time), at the same flow, so it ends at 2 litres
const onFrac513 = (u) => { const p = .25, k = Math.floor(clamp(u) / p), f = clamp(u) / p - k; return Math.min(1, (k * .25 + Math.min(f, .25)) * p); };
function jugTaps513(t, u, L, R) { const k = 1.3, lv = (Lt) => 1000 + 1.35 * (-14 - 290 * Lt / 8), runL = u > 0 && u < 1 ? 1 : 0, f = (clamp(u) / .25) % 1, runR = u > 0 && u < 1 && f < .25 ? 1 : 0;
  const tap = (J, run, Lt) => TF(J[0] - 60 - 72 * k, 300, k, tapBody513(0, 130, 1, run) + (run ? tapRun513(t, 72, 38, (lv(Lt) - 300) / k, 24, 1, { splash: 1 }) : ""));
  return tap(L, runL, 8 * u) + tap(R, runR, 8 * onFrac513(u)); }
// 52: two jugs side by side (a lilac ground): TAP RUNNING fills to 8 LITRES | TAP OFF to 2 LITRES (the bench measured it)
function shotJugs(t) { const a = LA("a102") - .2, u = clamp((t - a) / 3.2), L = [560, 1000], R = [1360, 1000];
  return softGround("#5A4A9A", "#7A6AB8", 281) + tableTop(1000, "#A9703C") + `<path d="M960 220 V1000" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 16" opacity=".7"/>`
    + jugTaps513(t, u, L, R)
    + TF(L[0], L[1], 1.35, jug513(t, { L: 8 * u, labBg: 1 })) + TF(R[0], R[1], 1.35, jug513(t, { L: 8 * onFrac513(u), labBg: 1 }))
    + RUNTAG513(L[0], 230, 1) + RUNTAG513(R[0], 230, 0)
    + chip(t, MK("aeight") - .1, L[0] + 330, 560, "8 LITRES", 50, P.sun) + chip(t, MK("atwo") - .1, R[0] - 340, 760, "2 LITRES", 50, "#fff", "#5E6A78")
    + chip(t, LB("a102") - .3, 960, 140, "ABOUT 4 TIMES AS MUCH!", 46, "#fff", "#C2410C"); }
// 54: more ways to save (a sky-blue ground): three cards pop as named: SHORTER SHOWERS (a 5:00 timer), A HALF-FLUSH, RAINWATER FOR THE
// PLANTS; WATER CONSERVATION (the cards kept clear of the shelf corner)
const HAB13 = [[340, "ashower", "SHORTER SHOWERS"], [820, "aflush", "A HALF-FLUSH"], [1300, "arain", "RAINWATER FOR PLANTS"]];
function shotHabits(t) { let s = softGround("#2B6E9E", "#4A8EBE", 291);
  HAB13.forEach(([x, mk, lab], i) => { const p = MK(mk) - .15; if (t < p) return;
    s += TF(x, 640, spring(t, p, .45), `<g filter="url(#drop)"><rect x="-210" y="-210" width="420" height="420" rx="30" fill="#FFFDF6"/></g><clipPath id="hb513_${i}"><rect x="-200" y="-200" width="400" height="400" rx="24"/></clipPath><g clip-path="url(#hb513_${i})"><rect x="-200" y="-200" width="400" height="400" fill="${["#E6F1FB", "#F2EEE6", "#E2F5E6"][i]}"/>${TF(0, 0, .85, habit513(t, i + 1))}</g>`)
      + chip(t, p + .1, x, 920, lab, 36, "#fff", "#1F5F95"); });
  return s + chip(t, LA("a104") - .1, 820, 130, "MORE WAYS TO SAVE", 44, "#fff", "#1F5F95") + chip(t, MK("acons") - .2, 820, 260, "WATER CONSERVATION", 54, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (about four times as much) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["jugs-compare"], scene: "answer", label: "INSERT: TAP RUNNING fills its jug to 8 LITRES | TAP OFF to 2 LITRES: ABOUT 4 TIMES AS MUCH!", away: 1, render: (t) => shotJugs(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 390, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "INS", subj: ["habits"], scene: "answer", label: "INSERT: more ways to save: SHORTER SHOWERS (a 5:00 timer), A HALF-FLUSH, RAINWATER FOR PLANTS; WATER CONSERVATION", render: (t) => shotHabits(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil", "sink-off"], scene: "answer", label: "CLOSE-UP: Basil: Turning it off doesn't waste more. Noted. (a basin with the tap off beside him)",
    render: (t) => softGround("#7A3A5A", "#9A5A7A", 301) + counterFG(900, 1.1) + TF(1380, 900, 1.1, sink513(t, { run: 0, cup: 1 })) + chip(t, LA("a105") + .3, 1380, 440, "TAP OFF", 50, "#fff", "#5E6A78")
      + stageCast("basil", 690, 1430, 1170, t, { look: 2, poses: [[0, "thinking"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "thinking"]] }) + say("a105", 1100, 200, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the washroom: Basil turns the tap off (CLICK!; a short WIDE: the stream stops, a cup of water by him); then the MEDIUM: Basil close at
   the basin, the tap off, brushing, the cup in his other paw: "So THAT's how! Tap off while I brush, one cup to rinse. Water saved!". */
function shotPayWide(t) { const o0 = MK("yoff") + .2, run = 1 - clamp((t - o0) / .25);
  return washWide(t, { run, scrub: true, pp: [[0, "sit"]], mp: [[0, "surprised"]] }) + TF(1150, CFEET + 2, .42, cup513(.7)) + sfxWord(t, o0, 1000, 330, "CLICK!", { size: 58, d: 1.1, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const [x, y, k] = [640, 900, 1.45];
  return washCU(700, 230, 1.7, 5) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".12"/>` + counterFG(y, k) + TF(x, y, k, sink513(t, { run: 0 }))
    + stageCast("basil", 1250, y - 20 * k, 600, t, { flip: true, look: -2, poses: [[0, "sit"]], held: heldBrush513({ scrub: t < MK("ycup") - .3, cup: .7 }), jump: [[MK("ysaved"), 14]] })
    + chipA(t, MK("yhow") + .4, 640, 300, "TAP OFF WHILE BRUSHING", 44, "#fff", "#2F78B8") + chipA(t, MK("ycup") - .1, 640, 400, "ONE CUP TO RINSE", 44, "#fff", "#2F78B8")
    + chipA(t, MK("ysaved") - .1, 640, 520, "WATER SAVED!", 56, P.sun) + say("y101", 1100, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "tap-off"], scene: "payoff", label: "WIDE (the payoff): back in the washroom: Basil turns the tap off (CLICK!), a cup of water by him", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "sink-off"], scene: "payoff", label: "MEDIUM (the payoff): Basil close at the basin, the tap off, brushing, the cup in his paw; So THAT's how! (TAP OFF WHILE BRUSHING, ONE CUP TO RINSE, WATER SAVED!)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in the beat just
   before): card 1 Momo (2.18: she found she needs her own water bottle too), card 2 Basil (2.19: "Bin it, never drop it. Noted."), card 3
   Basil (2.18: he had it wrong, "Turning it off doesn't waste more. Noted."). */
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: P.momo, keyAt: [1, 2, 4, 8, 9, 11], bgc: "#1F5A3A", size: 58, set: "life" },                                   /* Momo: "And I need my water bottle at recess!" */
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [0, 1, 4, 6, 8, 9], bgc: "#5A2A6A", size: 60, others: ["pip", "momo"], set: "pond" },       /* Basil: "Bin it, never drop it. Noted." */
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [1, 3, 7, 8], bgc: "#8A4A1E", size: 66, set: "jugs" }];                                      /* Basil: "Turning it off doesn't waste more. Noted." (he had it wrong) */
const MSFOOT = "Primary 5 Science · Cycles · Water: water for life, conserving it and keeping it clean";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "life" ? shotLife(t, { bare: 1 }) + LIFEP.map(([x, y, k], i) => TF(x, y, 1, roundPanel(0, 0, 150, lifePic(t, k), "#fff", "ms513_" + i))).join("")
  : m.set === "pond" ? pond513(t, { w: 1920, h: 1080, sy: 420, litter: 1, green: 0 })
  : softGround("#5A4A9A", "#7A6AB8", 311) + tableTop(1000, "#A9703C") + TF(560, 1000, 1.35, jug513(t, { L: 8 })) + TF(1360, 1000, 1.35, jug513(t, { L: 2 }))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "side", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_limited", "hk_conserve"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_littering", "hk_water_pollution"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 250, 1070, 290, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1450, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1720, 1070, 290, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };


/* ---------------------------------------------------------------- THE KEY-WORD SHELF (P4 EP9 on) ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 13 (TheOneApp spell-words.js: life processes,
   limited, conserve, littering, water pollution, water bodies), spelt the same. Each pops in the order first said: LIFE PROCESSES (z102) in the
   ZOOM IN!, LIMITED and CONSERVE (r106) back at the reservoir in the ride, LITTERING and WATER POLLUTION (s105) and WATER BODIES (s105b) in the
   side by side; the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order. Each pops where the
   shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["LIFE PROCESSES", "kwlife", { at: [960, 150], size: 72 }], ["LIMITED", "kwlim", { at: [560, 820], size: 84 }], ["CONSERVE", "kwcons", { at: [1240, 900], size: 84 }],
 ["LITTERING", "kwlitt", { at: [560, 640], size: 84 }], ["WATER POLLUTION", "kwpoll", { at: [1220, 860], size: 72 }], ["WATER BODIES", "kwbod", { at: [1180, 330], size: 76 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_life_processes", "hk_limited", "hk_conserve", "hk_littering", "hk_water_pollution", "hk_water_bodies");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 250, gap: 130, max: 1.6 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
