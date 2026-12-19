// s3.js v2 SOCRATIC (17 Dec 2026): side by side, the fix of Pip's notes and the answer are now the buddies' own findings (see
// SCRIPT_v2_socratic.md); Heart asks, points and names. The v1 header follows.
// s3.js: P5 EP16 Explained: SIDE BY SIDE (two round panels: the air OUTSIDE YOUR NOSE, with dust drifting in it | the air PAST YOUR NOSE,
// no dust; the nose cut away: dust CAUGHT ON THE HAIRS, red-traced: THE NOSE FILTERS THE AIR; two thermometers: OUTSIDE: COOL · DRY | PAST
// THE NOSE: WARMER · MOISTER (water vapour is never drawn: only the words); Basil: a filter and a heater, noted), SPOT THE MISTAKE (Pip's MY
// NOTES easel, THREE statements, the mistake on LINE 2: "The mouth is part of the respiratory system."; SPOT THE MISTAKE? CROSS YOUR ARMS!;
// the arms-crossed ring (5 s, music at 10 %); "respiratory" struck through in red, "The mouth is part of the digestive system." written
// under it in green; Pip shy through the fix (his mouth still moves on his own line: no keepPose on a speaker), Momo reads the cream MARK
// SENTENCE strip (5.1: nose, windpipe and lungs); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1 NITROGEN; the 100-square
// grid: 78 NITROGEN, 21 OXYGEN; the last square: OTHER GASES: CARBON DIOXIDE, WATER VAPOUR (WATER VAPOUR pops)), MARK SENTENCE CARD 3 (Momo),
// the score (YOU +1, Pip +1), Basil: mostly nitrogen, noted, MARK SENTENCE CARD 4 (Basil), THE PAYOFF (on the hilltop Basil presses a new
// label onto his jar (STICK!): AIR · MOSTLY NITROGEN · ABOUT 21 IN 100 OXYGEN: "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 33: side by side (a pale blue ground): two round panels: OUTSIDE YOUR NOSE (sky, dust drifting) | PAST YOUR NOSE (the pink airway, no dust)
const outsidePanel = (t, x, y, r) => { let s = `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="url(#e516Sky)"/>`;
  for (let i = 0; i < 4; i++) { const u = (t * .3 + i / 4) % 1; s += `<path d="M${n2(x - r + u * 2 * r - 120)} ${n2(y - r * .5 + i * r * .32)} q40 -24 80 0 t80 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${n2(.7 * Math.sin(u * Math.PI))}"/>`; }
  for (let i = 0; i < 9; i++) { const u = (t * .12 + i / 9) % 1; s += dust516(x - r + u * 2 * r, y - r * .6 + r * 1.2 * hash(i, 91) + 20 * Math.sin(t * 1.5 + i), 14 + 6 * hash(i, 92), i); }
  return s; };
const pastPanel = (t, x, y, r) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="url(#e516Cave)"/><path d="M${x - r} ${y - r * .55} Q${x} ${y - r * .75} ${x + r} ${y - r * .5}" stroke="#C76470" stroke-width="16" fill="none" opacity=".6"/><path d="M${x - r} ${y + r * .6} Q${x} ${y + r * .8} ${x + r} ${y + r * .55}" stroke="#C76470" stroke-width="16" fill="none" opacity=".6"/>`
  + [...Array(4)].map((_, i) => { const u = (t * .45 + i / 4) % 1; return `<path d="M${n2(x - r + u * 2 * r - 100)} ${n2(y - r * .3 + i * r * .2)} h120" stroke="#FFF6F0" stroke-width="9" stroke-linecap="round" opacity="${n2(.7 * Math.sin(u * Math.PI))}"/>`; }).join("");
function shotSides(t, o = {}) { const s = softGround("#E2EEF8", "#FFFFFF", 331) + roundPanel(560, 520, 330, outsidePanel(t, 560, 520, 330), "#BDE6FB", "sp516a") + roundPanel(1360, 520, 330, pastPanel(t, 1360, 520, 330), "#F6B8BC", "sp516b");
  if (o.bare) return s;
  return s + chipS(t, MK("sout") - .1, 560, 930, "OUTSIDE YOUR NOSE", 46, "#fff", "#2F5F88") + chipS(t, MK("spast") - .1, 1360, 930, "PAST YOUR NOSE", 46, "#fff", "#B5455F")
    + chipS(t, MK("sside") - .1, 960, 90, "SIDE BY SIDE", 46, P.sun); }
// two thermometers in two panels (x0 the left panel's left edge): OUTSIDE | PAST THE NOSE (w 0..1 the second one's rise; q: a question mark)
const coolIcon = (t) => `<g><ellipse cx="0" cy="0" rx="130" ry="56" fill="#fff"/><ellipse cx="-80" cy="14" rx="80" ry="44" fill="#fff"/><ellipse cx="90" cy="16" rx="86" ry="42" fill="#fff"/><ellipse cx="10" cy="-36" rx="80" ry="50" fill="#fff"/></g>`
  + [0, 1, 2].map((i) => { const u = (t * .4 + i / 3) % 1; return `<path d="M${n2(-150 + u * 120)} ${90 + i * 46} q40 -20 80 0 t80 0" stroke="#5FA8D8" stroke-width="10" fill="none" stroke-linecap="round" opacity="${n2(.3 + .6 * Math.sin(u * Math.PI))}"/>`; }).join("");
const noseIcon = (t) => `<g transform="scale(${n2(4 * (1 + .015 * Math.sin(t * 2.4)))}) translate(0 722)"><path d="M-16 -772 Q-34 -712 -42 -694 Q-26 -670 0 -676 Q26 -670 42 -694 Q34 -712 16 -772" fill="#FBE3C8" stroke="${INK516}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="-15" cy="-688" rx="9" ry="6" fill="${INK516}"/><ellipse cx="15" cy="-688" rx="9" ry="6" fill="${INK516}"/></g>`;
function thermoPair(t, x0, w, o = {}) { const xb = x0 + 660;
  return `<rect x="${x0}" y="110" width="600" height="700" rx="40" fill="#BFE0F5" stroke="#fff" stroke-width="10"/><rect x="${xb}" y="110" width="600" height="700" rx="40" fill="#F9C4CC" stroke="#fff" stroke-width="10"/>`
    + TF(x0 + 400, 400, .8, coolIcon(t)) + glowAt516(xb + 400, 400, 230, .5 * w) + TF(xb + 400, 430, .82, noseIcon(t))
    + TF(x0 + 150, 780, .66, thermoE18(t, { T: 18 })) + TF(xb + 150, 780, .66, thermoE18(t, { T: lerp(18, 32, eio(w)), moving: w > 0 && w < 1 ? 1 : 0 }))
    + (o.q ? T(xb + 400, 330, "?", 200, "#C2410C", { x: `stroke="#fff" stroke-width="18" stroke-linejoin="round" paint-order="stroke"` }) : ""); }
// S3 CU: the guess (Momo): past the nose the air is just as cool: "Air is air!" (two thermometers small beside her, a "?")
function shotMomoSame(t) { return cuWith(t, "momo", "s104", { side: "R", g0: "#7A4A1E", g1: "#A8703A", seed: 351, pre: "thinking", post: "arms_crossed", pbg: "#F08A3C",
    pic: (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="#F08A3C"/><g transform="translate(${px - 250} ${py - 185}) scale(.4)">${thermoPair(t, 0, 0, { q: 1 })}</g>` })
  + chipS(t, MK("scool") - .1, 500, 840, "JUST AS COOL?", 44, P.sun) + chipS(t, MK("ssame") - .1, 500, 940, "MOMO'S GUESS: THE SAME", 38, "#fff", "#8A6A3A"); }
// S4: the test (a saturated orange ground): the two thermometers; Basil (host) reads them: outside cool; past the nose the line climbs: warmer
function shotWarm(t) { const w = clamp((t - MK("sclimbs") + .3) / 1.2);
  return softGround("#F08A3C", "#FFC58A", 351) + thermoPair(t, 520, w)
    + chipS(t, MK("scoolb") - .1, 820, 880, "OUTSIDE: COOL", 44, "#fff", "#2F5F88") + chipS(t, MK("swarm") - .1, 1480, 880, "PAST THE NOSE: WARMER", 40, "#fff", "#C2410C")
    + host("basil", 250, 1070, 420, t, "s106", "thinking", "arms_crossed") + say("s106", 300, 330, t, { maxW: 440 }); }
// S5 CU: Momo: and it was wet in there, so the air gets damp too (the pink airway beside her: its walls glisten, drops slide)
function shotMomoDamp(t) { return cuWith(t, "momo", "s107", { side: "L", g0: "#1F5A6A", g1: "#2F7A8A", seed: 352, pre: "surprised", post: "cheer", pbg: "#F6B8BC", r: 240, jump: [[MK("sdamp") + .1, 14]],
    pic: (t, px, py, r) => pastPanel(t, px, py, r) + [...Array(6)].map((_, i) => { const u = (t * .3 + i / 6) % 1, x = px - r + 60 + i * 76, top = i % 2 === 0, y0 = top ? py - r * .62 : py + r * .5; return `<path d="M${x} ${n2(y0 + (top ? 1 : -1) * u * 50)} q-11 20 0 30 q11 -10 0 -30Z" fill="#DFF4FF" stroke="#8CC6E6" stroke-width="4" opacity="${n2(Math.sin(u * Math.PI))}"/>`; }).join("") })
  + chipS(t, MK("swet") - .1, 1440, 960, "WET INSIDE", 44, "#fff", "#1F7A8A") + chipS(t, MK("sdamp") - .1, 1440, 575, "THE AIR GETS DAMP", 42, P.sun); }
// S6: the nose (a warm cream field), lit: Heart names it: MOIST; the textbook words: THE NOSE FILTERS, WARMS, MOISTENS THE AIR
const NZ = { x: 700, k: 3.5 }; NZ.y = 470 + 700 * NZ.k;
function shotNoseDef(t) { return plainBackdrop({ c0: "#FFF8EC", c1: "#F2DDBD" }) + sysAt(t, NZ.x, NZ.y, NZ.k, { lit: { nose: 1 }, dim: .55, air: 1, tr: redTrace(NOSE_TR516, clamp((t - LA("s108")) / .8), 10, NZ.k) })
    + chipS(t, MK("smoist") - .1, 1225, 330, "DAMP = MOIST", 50, P.sun) + chipS(t, MK("sfil") - .3, 1225, 520, "THE NOSE", 44, "#fff", "#2B2147") + leadA(t, MK("sfil") - .3, 1110, 520, 850, 440)
    + chipS(t, MK("sfil") - .1, 1225, 650, "FILTERS", 50, "#fff", "#2F5F88") + chipS(t, MK("swarms") - .1, 1225, 780, "WARMS", 50, "#fff", "#C2410C") + chipS(t, MK("smoistens") - .1, 1225, 910, "MOISTENS THE AIR", 50, "#fff", "#1F7A8A")
    + host("pip", 1730, 1070, 360, t, "s108b", "thinking", "cheer", { flip: true, achieved: true }) + say("s108b", 1600, 560, t, { maxW: 420 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["two-panels"], scene: "side", label: "INSERT: side by side: OUTSIDE YOUR NOSE (the sky, dust drifting) | PAST YOUR NOSE (the pink airway, no dust: the buddies saw it caught)", away: 1, render: (t) => shotSides(t) + HUD(t) },
  { t0: gapCut("s101", "s103"), kind: "CU", subj: ["momo", "thermometers-q"], scene: "side", label: "CLOSE-UP: Heart: Guess: is the air past your nose as cool as the air outside?; Momo's guess: The same! Air is air!", render: (t) => shotMomoSame(t) + HUD(t) },
  { t0: gapCut("s104", "s106"), kind: "INS", subj: ["thermometers", "basil"], scene: "side", label: "INSERT: the test: two thermometers; Basil (host) reads them: OUTSIDE: COOL | PAST THE NOSE: the line climbs: WARMER", away: 1, render: (t) => shotWarm(t) + HUD(t) },
  { t0: gapCut("s106", "s107"), kind: "CU", subj: ["momo", "wet-airway"], scene: "side", label: "CLOSE-UP: Momo: and it was wet in there. So the air gets damp too!", render: (t) => shotMomoDamp(t) + HUD(t) },
  { t0: gapCut("s107", "s108"), kind: "INS", subj: ["nose-def", "pip"], scene: "side", label: "INSERT: the nose lit; Heart names the word: DAMP = MOIST; Pip (host) puts the three together: the nose FILTERS, WARMS, MOISTENS THE AIR", away: 1, render: (t) => shotNoseDef(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the hilltop soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("hill516", [wx, 600], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP516(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM516}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#2E7A4E", { a: "start", ls: 4 })
    + [["1", "The nose filters, warms and", "moistens the air."], ["2", "The mouth is part of the", "respiratory system."], ["3", "The windpipe lets air move between", "the nose and the lungs."]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#3E8A5E"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 280, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM516, z = 44, row = (x, y, s, c = INK516, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "The mouth is part of the ", w0 = "respiratory", p1 = " system.", xa = -510 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-560" y="-280" width="1120" height="520" rx="24" fill="#FFFDF6"/></g>` + row(-510, -150, p0) + row(xa, -150, w0, "#8E86A8") + row(xb, -150, p1)
    + `<path d="M${n2(xa - 6)} -164 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-510, -30, "The mouth is part of the", "#1F8A4C", 50) + row(-510, 40, "digestive system.", "#1F8A4C", 50) + T(460, 180, "✔", 64, "#1F8A4C"); };
// P1: the body diagram (a teal ground): Pip (host) names the three parts the air passed; each lights; the mouth is not one of them
function shotThreeParts(t) { const a = (k) => clamp((t - MK(k) + .15) / .35), no = clamp((t - MK("nno") + .1) / .4);
  return softGround("#0F5A6A", "#1E7A86", 372) + sysAt(t, 1180, 1040, 1.08, { lit: { nose: a("nn1"), wind: a("nn2"), lungs: a("nn3") }, dim: .55, air: 1 })
    + chipS(t, MK("nn1") - .1, 1640, 290, "NOSE", 48, "#fff", "#2F5F88") + chipS(t, MK("nn2") - .1, 1660, 620, "WINDPIPE", 48, "#fff", "#7A2A3A") + chipS(t, MK("nn3") - .1, 1660, 820, "LUNGS", 48, "#fff", "#B5455F")
    + (no > 0 ? LAB(redTrace("M1112 369 a68 36 0 1 0 136 0 a68 36 0 1 0 -136 0", no, 9)) : "") + chipS(t, MK("nno") - .1, 740, 560, "THE MOUTH: NOT ON THE WAY", 36, P.sun) + leadA(t, MK("nno") - .1, 900, 520, 1100, 380)
    + stageCast("pip", 330, 1070, 460, t, { look: 3, poses: act("n105", "thinking", "oops") }) + say("n105", 420, 330, t, { maxW: 520 }); }
// P3 CU: Basil's question (the audit's point: we CAN breathe through the mouth); Heart asks back: which way in catches the dust?
function shotBasilMouth(t) { return cuWith(t, "basil", "n105c", { side: "R", g0: "#4A2A5A", g1: "#6A4A7A", seed: 373, pre: "thinking", post: "thinking", pbg: "#FFF8EC",
    pic: sysPic(650, 2.6, { dim: 0 }, (t, k) => redTrace("M-52 -626 Q0 -596 52 -626", clamp((t - MK("nmouth") + .1) / .5), 9, k)) })
  + chipS(t, MK("nmouth") - .1, 500, 840, "THROUGH THE MOUTH TOO?", 40, "#fff", "#8A6A3A"); }
// P4: the nose cut away (a lavender ground), dust caught inside; Basil (host): the nose; filtered first
function shotNoseFirst(t) { let s = softGround("#ECE6F8", "#FFFFFF", 374) + TF(1240, 560, 1.15, noseCut516(t, { caught: 1 }) + redTrace("M-330 -150 H140 V80 H-330Z", clamp((t - MK("nnose") + .1) / .8), 9, 1.15));
  for (let i = 0; i < 5; i++) { const u = (t * .22 + i / 5) % 1; s += dust516(lerp(1900, 1260, u), 560 + 150 * (1 - u) + 40 + 50 * Math.sin(i * 2.3) * (1 - u), 13, i); }
  return s + chipS(t, MK("ncatch") - .1, 1080, 980, "ONLY THE NOSE CATCHES THE DUST", 44, P.sun) + host("momo", 270, 1070, 430, t, "n105d", "pointing", "cheer", { achieved: true }) + say("n105d", 330, 330, t, { maxW: 460 }); }
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES on the hilltop; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1270, 1220, .62, easelP516(t, { lit: noteLit(t) })) + stageCast("pip", 540, 1350, 840, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the mouth is part of the respiratory system), then line 3 lit (the windpipe lets air move between the nose and the lungs); Pip small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(860, 1450, .98, easelP516(t, { lit: noteLit(t) })) + stageCast("pip", 1720, 1092, 290, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 200, t, { maxW: 640, size: 40 }) + say("n102b", 880, 200, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["three-parts", "pip"], scene: "spot", label: "INSERT: the body diagram; Heart: Pip, which three parts did the air pass?; Pip (host) names them as they light: NOSE, WINDPIPE, LUNGS. No mouth! Oops.", away: 1, render: (t) => shotThreeParts(t) + HUD(t) },
  { t0: gapCut("n105", "n105b"), kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: Pip fixes his own notes: 'respiratory' struck through in red; 'The mouth is part of the digestive system.' in green under it", away: 1,
    render: (t) => spotBG(t, 1300) + TF(900, 1180, .8, easelP516(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("pip", 1760, 1080, 290, t, { flip: true, look: -3, poses: act("n105b", "oops", "sit") }) + say("n105b", 1300, 760, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("n105b", "n105c"), kind: "CU", subj: ["basil", "mouth"], scene: "spot", label: "CLOSE-UP: Basil: But I can breathe through my mouth too.", render: (t) => shotBasilMouth(t) + HUD(t) },
  { t0: gapCut("n105c", "n105d"), kind: "INS", subj: ["nose-catches", "momo"], scene: "spot", label: "INSERT: the nose cut away, dust caught inside; Momo (host) answers him: You can! But only the nose catches the dust first!", away: 1, render: (t) => shotNoseFirst(t) + HUD(t) },
  { t0: gapCut("n105d", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (confident), Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .4, easelP516(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["nose,", "windpipe", "lungs."], 960, 6)
      + stageCast("momo", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("basil", 1500, 900, 320, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 900, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "momo", "pip", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1010, .35, easelP516(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1160, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1540, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// the 100-square grid with one gas picked out: hi "n" | "o" | "r" dims the others; cnt 0..1 walks a white ring over the picked squares
// (a count); every square shimmers a little so the grid is never a frozen picture
function gridX(t, c, o = {}) { const g = c * .14, f = o.fill === undefined ? 1 : o.fill, K = { n: [0, 78], o: [78, 99], r: [99, 100] }; let s = `<rect x="-14" y="-14" width="${10 * c + 28}" height="${10 * c + 28}" rx="16" fill="#FFFDF6" stroke="${INK516}" stroke-width="6"/>`;
  for (let i = 0; i < 100; i++) { const x = (i % 10) * c, y = Math.floor(i / 10) * c, kind = i < 78 ? "n" : i < 99 ? "o" : "r", on = i < f * 100, col = !on ? "#EEE9DD" : GAS516[kind], dim = on && o.hi && o.hi !== kind ? .22 : 1, sh = on ? .1 * Math.max(0, Math.sin(t * 2.2 - (i % 10 + Math.floor(i / 10)) * .5)) : 0;
    s += `<rect x="${n2(x + g / 2)}" y="${n2(y + g / 2)}" width="${n2(c - g)}" height="${n2(c - g)}" rx="${n2(c * .14)}" fill="${col}" opacity="${n2(dim)}"/>` + (sh > .02 && dim === 1 ? `<rect x="${n2(x + g / 2)}" y="${n2(y + g / 2)}" width="${n2(c - g)}" height="${n2(c - g)}" rx="${n2(c * .14)}" fill="#fff" opacity="${n2(sh * 2.2)}"/>` : ""); }
  if (o.hi && o.cnt > 0 && o.cnt < 1) { const [a, b] = K[o.hi], i = Math.min(b - 1, a + Math.floor(o.cnt * (b - a))); s += `<rect x="${n2((i % 10) * c - 3)}" y="${n2(Math.floor(i / 10) * c - 3)}" width="${c + 6}" height="${c + 6}" rx="${n2(c * .2)}" fill="none" stroke="#fff" stroke-width="8"/><rect x="${n2((i % 10) * c - 3)}" y="${n2(Math.floor(i / 10) * c - 3)}" width="${c + 6}" height="${c + 6}" rx="${n2(c * .2)}" fill="none" stroke="${INK516}" stroke-width="3"/>`; }
  return s; }
const bigNum = (t, t0, x, y, n, col, k = 1) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4) * (1 + .03 * Math.sin(t * 3)), T(0, 60 * k, String(n), 190 * k, col, { x: `stroke="#fff" stroke-width="${18 * k}" stroke-linejoin="round" paint-order="stroke"` })));
// A0: the three cards again (the question)   A5: card 1 lights: THE ANSWER
const shotCardsQ = (t, ans) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, ans ? { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null } : { glow: (n) => .25 + .25 * Math.sin(t * 3 + n * 2) });
// A1: the jar and the 100-square grid (a mint ground): the squares fill, one colour for each gas
const GD = { x: 620, y: 150, c: 76 };
function shotGrid(t, o = {}) { const f = o.bare ? 1 : clamp((t - MK("asquares") + .6) / 1.8);
  const s = softGround("#E4F4EE", "#FFFFFF", 461) + `<ellipse cx="300" cy="900" rx="200" ry="30" fill="#BFD8C8"/>` + TF(300, 900, 1, jar516(t, 260, {})) + `<path d="M460 600 Q520 560 580 560" stroke="${INK516}" stroke-width="8" fill="none" stroke-dasharray="14 12" stroke-dashoffset="${n2(-t * 30)}" stroke-linecap="round"/>`
    + TF(GD.x, GD.y, 1, gridX(t, GD.c, { fill: f }));
  if (o.bare) return s;
  return s + chipS(t, LA("a101b") + .2, 300, 420, "BASIL'S JAR OF AIR", 36, "#fff", "#2F5F88") + chipS(t, MK("asquares") - .1, 1640, 420, "100 SQUARES", 48, "#fff", "#2B2147") + chipS(t, MK("acolour") - .1, 1640, 560, "ONE COLOUR", 44, P.sun) + chipS(t, MK("acolour") + .3, 1640, 660, "FOR EACH GAS", 44, P.sun); }
// A2 TWO: Momo and Basil with the grid between them: Momo: three colours, so air is not just one gas; Heart: the green squares are oxygen
function shotThreeColours(t) { const gr = t >= MK("agreen") - .1;
  return softGround("#2A2266", "#4A3E9A", 462) + TF(760, 90, 1, gridX(t, 40, { hi: gr ? "o" : null })) + [["n", 0], ["o", 1], ["r", 2]].map(([k, i]) => t < MK("athree") - .1 + i * .18 ? "" : LAB(TF(820 + i * 140, 580, spring(t, MK("athree") - .1 + i * .18, .4), `<rect x="-44" y="-44" width="88" height="88" rx="18" fill="${GAS516[k]}" stroke="#fff" stroke-width="8"/>`))).join("")
    + chipS(t, MK("anotone") - .1, 960, 700, "NOT JUST ONE GAS", 44, P.sun) + chipS(t, MK("agreen") - .1, 960, 800, "GREEN = OXYGEN", 44, "#fff", GAS516.o)
    + stageCast("momo", 400, 1330, 720, t, { look: 3, poses: act("a102", "surprised", "cheer"), jump: [[MK("athree"), 14]], achieved: true }) + stageCast("basil", 1500, 1330, 740, t, { flip: true, look: -3, poses: [[0, "sit"], [MK("agreen"), "thinking"]] })
    + say("a102", 420, 240, t, { maxW: 520 }); }
// A3: the green squares counted (a deep navy ground): Basil (host) counts: 21; only 21 in 100: not pure oxygen (his own idea tested)
function shotCountGreen(t) { const a = gapCut("a103", "a104"), cnt = clamp((t - a - .05) / (MK("a21") - a + .1));
  return softGround("#1E2A4E", "#2E3E6E", 463) + TF(640, 170, 1, gridX(t, 74, { hi: "o", cnt })) + bigNum(t, MK("a21") - .05, 1640, 330, 21, GAS516.o)
    + chipS(t, MK("aonly") - .1, 1640, 560, "21 IN 100", 50, "#fff", GAS516.o) + chipS(t, MK("aonly") + .3, 1640, 670, "OXYGEN", 52, GAS516.o, "#fff") + chipS(t, MK("anot") - .1, 1600, 880, "NOT PURE OXYGEN", 44, P.sun)
    + host("basil", 280, 1070, 440, t, "a104", "pointing", "surprised") + say("a104", 330, 320, t, { maxW: 460 }); }
// A4: the blue squares counted (a warm cream ground): Pip (host) counts: 78: so most of the air is nitrogen (the aha)
function shotCountBlue(t) { const c0 = MK("ablue") - .1, cnt = clamp((t - c0) / (MK("a78") - c0 + .1));
  return plainBackdrop({ c0: "#FFF8EC", c1: "#F2DDBD" }) + TF(150, 170, 1, gridX(t, 74, { hi: "n", cnt })) + bigNum(t, MK("a78") - .05, 1130, 330, 78, GAS516.n)
    + chipS(t, MK("ablue") - .1, 1130, 120, "BLUE = NITROGEN", 44, "#fff", GAS516.n) + chipS(t, MK("a78") + .3, 1130, 560, "78 IN 100", 50, "#fff", GAS516.n) + chipS(t, MK("amost") - .1, 1130, 670, "MOST OF THE AIR", 48, P.sun)
    + stageCast("pip", 1620, 1070, 460, t, { flip: true, look: -3, poses: act("a106", "thinking", "cheer"), jump: [[MK("amost") + .1, 16]], achieved: true }) + say("a106", 1380, 820, t, { maxW: 460 }); }
// A6 CU: Momo looks for her carbon dioxide; Heart points at the very last square (red-traced in the small grid beside her)
function shotMomoWhere(t) { return cuWith(t, "momo", "a108", { side: "R", g0: "#6A3A8A", g1: "#9A6AC0", seed: 464, pre: "thinking", post: "thinking", pbg: "#FFFDF6",
    pic: (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="#FFFDF6"/>` + TF(px - 170, py - 170, 1, gridX(t, 34, {}) + redTrace("M300 300 h46 v46 h-46Z", clamp((t - MK("alast") + .1) / .5), 8)) })
  + chipS(t, MK("awhere") - .1, 500, 840, "WHERE IS THE CARBON DIOXIDE?", 34, "#fff", GAS516.c) + chipS(t, MK("alast") - .1, 500, 940, "THE VERY LAST SQUARE", 40, P.sun); }
// A7: the last square (a deep navy ground), red-traced; Momo (host) reads it: one tiny square, shared: carbon dioxide is only a tiny part
const GL = { x: 150, y: 220, c: 62 };
function shotLastSq(t, o = {}) { const cx = GL.x + 9 * GL.c, cy = GL.y + 9 * GL.c;
  const s = softGround("#1E2A4E", "#2E3E6E", 471) + TF(GL.x, GL.y, 1, gridX(t, GL.c, { hi: o.bare ? null : "r" }));
  if (o.bare) return s;
  return s + LAB(redTrace(`M${cx - 8} ${cy - 8} h${GL.c + 16} v${GL.c + 16} h${-GL.c - 16}Z`, clamp((t - LA("a110") + .5) / .6), 9))
    + chipS(t, LA("a110") - .3, 1150, 560, "OTHER GASES", 50, GAS516.r, "#fff") + leadA(t, LA("a110") - .3, 960, 600, cx + GL.c + 14, cy + GL.c / 2)
    + chipS(t, MK("atiny") - .1, 1150, 340, "ONE SQUARE IN 100", 44, "#fff", "#2B2147") + chipS(t, MK("apart") - .1, 1130, 440, "ONLY A TINY PART", 46, P.sun)
    + stageCast("momo", 1640, 1070, 420, t, { flip: true, look: -3, poses: act("a110", "surprised", "cheer"), jump: [[MK("apart") + .1, 14]], achieved: true }) + say("a110", 1300, 760, t, { maxW: 480 }); }
// A8: the last square big (a deep teal ground): Heart names what is in it: THE REST: OTHER GASES, SUCH AS CARBON DIOXIDE AND WATER VAPOUR
// (only words: water vapour is never drawn; WATER VAPOUR pops)
// the fog on the cold glass: a soft white bloom and tiny drops of water that grow and slide (a: 0..1). Water, never "air": the drops are
// what the buddies SEE; the gas they came from stays unseen. Drawn over a jar516 of width w standing at (0, 0)
function fog516(t, w, a) { if (a <= 0) return ""; const h = w * 1.25, id = id516("fg"); let s = "";
  for (let i = 0; i < 7; i++) s += `<ellipse cx="${n2((hash(i, 31) - .5) * w * .5)}" cy="${n2(-h * (.22 + .5 * hash(i, 33)) + 3 * Math.sin(t * 1.3 + i))}" rx="${n2(w * (.22 + .12 * hash(i, 35)))}" ry="${n2(h * (.13 + .07 * hash(i, 37)))}" fill="#fff" opacity="${n2(.34 * a)}"/>`;
  for (let i = 0; i < 16; i++) { const g = clamp(a * 1.6 - hash(i, 41) * .6), sl = (t * (6 + 8 * hash(i, 43)) + 40 * hash(i, 45)) % (h * .22), x = (hash(i, 47) - .5) * w * .74, y = -h * (.2 + .55 * hash(i, 49)) + sl * g, r = w * (.014 + .016 * hash(i, 51)) * g;
    if (r > .3) s += `<ellipse cx="${n2(x)}" cy="${n2(y)}" rx="${n2(r)}" ry="${n2(r * 1.35)}" fill="#DDF1FB" stroke="#7FB6D6" stroke-width="${n2(w * .006)}"/><circle cx="${n2(x - r * .3)}" cy="${n2(y - r * .4)}" r="${n2(r * .3)}" fill="#fff"/>`; }
  return `<clipPath id="${id}"><rect x="${n2(-w * .46)}" y="${n2(-h * .88)}" width="${n2(w * .92)}" height="${n2(h * .86)}" rx="${n2(w * .1)}"/></clipPath><g clip-path="url(#${id})">${s}</g>`; }
const fogA = (t) => clamp((t - LB("a111") - .35) / .8);
// A9a MED: the picnic table: Basil beside his cold jar; Heart asks him to breathe on it; he does (HAAH!: a hop), the glass fogs
function shotBreathJar(t) { const b = LB("a111") + .2;
  return stageBG("hill516", [1240, 600], 2.0, [960, 520], { blur: 7 }) + tableTop(880, "#B07A42") + TF(1240, 890, 1 + .01 * Math.sin(t * 2.2), jar516(t, 340, {}) + fog516(t, 340, fogA(t)))
    + stageCast("basil", 640, 1075, 640, t, { look: 3, poses: [[0, "thinking"], [MK("abreathe") - .2, "pointing"], [b, "surprised"]], jump: [[b, 16]] })
    + chipS(t, MK("ahides") - .1, 520, 250, "ONE MORE GAS HIDES IN THERE", 40, "#fff", "#1F7A8A") + chipS(t, MK("abreathe") - .1, 1320, 300, "BREATHE ON THE COLD JAR", 40, P.sun)
    + sfxWord(t, b + .05, 960, 520, "HAAH!", { size: 62, d: 1.0, rot: -6 }); }
// A9b INSERT: the fogged glass close (a pale ground): tiny drops of water; Basil (host) says what he sees, and what puzzles him
function shotFogClose(t) { return plainBackdrop({ c0: "#EAF6FF", c1: "#BBD9EE" }) + `<ellipse cx="1180" cy="1010" rx="420" ry="36" fill="#9CC0D8" opacity=".5"/>` + TF(1180, 1000, 1 + .008 * Math.sin(t * 2), jar516(t, 560, {}) + fog516(t, 560, 1))
    + chipS(t, MK("afogs") - .1, 560, 220, "THE GLASS FOGS UP", 44, "#fff", "#2F5F88") + leadA(t, MK("afogs") - .1, 760, 240, 1010, 480)
    + chipS(t, MK("adrops") - .1, 1660, 520, "TINY DROPS OF WATER", 38, "#fff", "#1F7A8A") + chipS(t, MK("anodrops") - .1, 1640, 900, "NO DROPS IN HIS BREATH", 34, P.sun)
    + host("basil", 330, 1070, 470, t, "a111b", "thinking", "arms_crossed") + say("a111b", 420, 420, t, { maxW: 480 }); }
// A9c CU: Pip works it out: the water was in the air, as a gas we cannot see (the fogged jar in the panel)
function shotPipVapour(t) { return cuWith(t, "pip", "a111c", { side: "R", g0: "#1F5A6A", g1: "#2F7A8A", seed: 473, pre: "thinking", post: "cheer", pbg: "#EAF6FF", jump: [[MK("agas") + .1, 14]],
    pic: (tt, px, py, r) => TF(px, py + r * .7, 1, jar516(tt, r * .95, {}) + fog516(tt, r * .95, 1)) })
    + chipS(t, MK("ainair") - .1, 500, 800, "THE WATER WAS IN THE AIR", 40, "#fff", "#1F7A8A") + chipS(t, MK("agas") - .1, 500, 910, "A GAS WE CANNOT SEE", 42, P.sun); }
// A10: the last square big (a teal ground); Heart only names the gas Pip found: WATER VAPOUR (pops). The textbook words on the chips
function shotRest(t) { return softGround("#0F5A6A", "#1E7A86", 472) + TF(420, 520, 1 + .02 * Math.sin(t * 2.4), `<g filter="url(#drop)"><rect x="-190" y="-190" width="380" height="380" rx="54" fill="${GAS516.r}" stroke="#fff" stroke-width="12"/></g>` + T(0, -30, "1", 170, "#fff") + T(0, 80, "IN 100", 60, "#fff"))
    + chipS(t, LA("a111d") - .2, 1060, 300, "THE LAST SQUARE: OTHER GASES", 42, GAS516.r, "#fff") + leadA(t, LA("a111d") - .2, 760, 330, 620, 440)
    + chipS(t, MK("arest") - .1, 1060, 440, "SUCH AS CARBON DIOXIDE", 40, "#fff", GAS516.c) + chipS(t, MK("kwwv") + .2, 1060, 560, "AND WATER VAPOUR", 40, "#fff", "#1F7A8A"); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["grid"], scene: "answer", label: "INSERT: the air from Basil's jar as a 100-square grid; the squares fill: ONE COLOUR FOR EACH GAS", away: 1, render: (t) => shotGrid(t) + HUD(t) },
  { t0: gapCut("a101b", "a102"), kind: "TWO", subj: ["momo", "basil", "grid-colours"], scene: "answer", label: "TWO-SHOT: Momo: Three colours! So air is not just one gas!; Heart: Basil, the green squares are oxygen. Count them.", render: (t) => shotThreeColours(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "INS", subj: ["grid-green", "basil"], scene: "answer", label: "INSERT: the green squares counted (a white ring walks them): Basil (host): Twenty-one. Only twenty-one in a hundred. Not pure oxygen at all.", away: 1, render: (t) => shotCountGreen(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "INS", subj: ["grid-blue", "pip"], scene: "answer", label: "INSERT: the blue squares counted; Heart: the blue squares are nitrogen; Pip (host): seventy-eight! So most of the air is nitrogen!", away: 1, render: (t) => shotCountBlue(t) + HUD(t) },
  { t0: gapCut("a106", "a107"), kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: card 1 (nitrogen) lights up: THE ANSWER", away: 1, render: (t) => shotCardsQ(t, 1) + HUD(t) },
  { t0: gapCut("a107", "a108"), kind: "CU", subj: ["momo", "grid-last"], scene: "answer", label: "CLOSE-UP: Momo: But where is my carbon dioxide?; Heart: Look at the very last square.", render: (t) => shotMomoWhere(t) + HUD(t) },
  { t0: gapCut("a109", "a110"), kind: "INS", subj: ["last-square", "momo"], scene: "answer", label: "INSERT: the last square red-traced (OTHER GASES); Momo (host): one tiny square, shared with other gases: carbon dioxide is ONLY A TINY PART", away: 1, render: (t) => shotLastSq(t) + HUD(t) },
  { t0: gapCut("a110", "a111"), kind: "MED", subj: ["basil", "cold-jar"], scene: "answer", label: "MEDIUM: the picnic table: Heart: One more gas hides in that square. Basil, breathe on your cold jar. He does (HAAH!): the glass fogs", away: 1, render: (t) => shotBreathJar(t) + HUD(t) },
  { t0: gapCut("a111", "a111b", .85), kind: "INS", subj: ["fogged-glass", "basil"], scene: "answer", label: "INSERT: the fogged glass close; Basil (host): The glass fogs up. Tiny drops of water. But I breathed out no drops.", away: 1, render: (t) => shotFogClose(t) + HUD(t) },
  { t0: gapCut("a111b", "a111c"), kind: "CU", subj: ["pip", "fogged-jar"], scene: "answer", label: "CLOSE-UP: Pip works it out: so the water was in the air, as a gas we cannot see!", render: (t) => shotPipVapour(t) + HUD(t) },
  { t0: gapCut("a111c", "a111d"), kind: "INS", subj: ["the-rest"], scene: "answer", label: "INSERT: the last square big; Heart only names the gas: WATER VAPOUR (pops): OTHER GASES, SUCH AS CARBON DIOXIDE AND WATER VAPOUR", render: (t) => shotRest(t) + HUD(t) },
];
const SH_ANSWER2 = () => [
  { t0: gapCut("m103", "a112"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 860, 1040, 400, t, { poses: [[0, "sit"]] }) + stageCast("pip", 1240, 1040, 380, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a112", "a113"), kind: "CU", subj: ["basil", "grid-card"], scene: "answer", label: "CLOSE-UP: Basil: Mostly nitrogen. Noted. (the grid picture beside him)",
    render: (t) => softGround("#5A3A1E", "#7A5A3A", 391) + TF(1430, 800, .7, `<g filter="url(#drop)"><rect x="-300" y="-300" width="600" height="600" rx="30" fill="#FFFDF6"/></g>` + TF(-260, -260, 1, gridX(t, 52, {})))
      + stageCast("basil", 670, 1430, 1170, t, { look: 2, poses: act("a113", "thinking", "arms_crossed") }) + say("a113", 1000, 140, t, { maxW: 560 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   On the hilltop: Basil presses a new label onto his jar (STICK!; a short WIDE); then the MEDIUM: Basil close with the labelled jar: "So
   THAT's how! Mostly nitrogen, about a fifth oxygen. My jar, labelled right!". */
const labelOn = (t) => clamp((t - MK("yta") - .3) / .5);
function shotPayWide(t) { const a = MK("yta");
  return stageBG("hill516", [1100, 640], 1.15, [960, 560]) + stageCast("pip", 420, 1000, 380, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("momo", 800, 1000, 390, t, { look: 3, poses: [[0, "surprised"], [a + .9, "cheer"]] })
    + basilJar(1280, 1030, 440, t, { label: labelOn, cast: { flip: true, look: -3, achieved: true, jump: [[a + .8, 12]] } })
    + sfxWord(t, a + .6, 1020, 380, "STICK!", { size: 64, d: 1.0, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { return stageBG("hill516", [1500, 700], 2.0, [960, 560], { blur: 6 }) + grassStrip(1010, "#6CC24A")
    + basilJar(1250, 1090, 820, t, { label: 1, cast: { flip: true, look: -2, achieved: true } })
    + chipA(t, MK("ynit") - .1, 470, 420, "MOSTLY NITROGEN", 46, GAS516.n, "#fff") + chipA(t, MK("yoxy") - .1, 470, 530, "ABOUT A FIFTH OXYGEN", 42, GAS516.o, "#fff") + chipA(t, MK("yjar") - .1, 470, 640, "LABELLED RIGHT", 44, P.sun)
    + say("y101", 520, 190, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "jar-label"], scene: "payoff", label: "WIDE (the payoff): on the hilltop Basil presses a new label onto his jar (STICK!): AIR · MOSTLY NITROGEN · ABOUT 21 IN 100 OXYGEN", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "jar-label"], scene: "payoff", label: "MEDIUM (the payoff): Basil close with his labelled jar: So THAT's how! (MOSTLY NITROGEN, ABOUT A FIFTH OXYGEN, LABELLED RIGHT)", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 4", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in the beat just
   before): card 1 Basil (5.4a: inside the nose he sees the hairs catching dust: "Very tidy."), card 2 Pip (5.4b: he lands in the spongy lungs at
   the end of the windpipe), card 3 Momo (5.2: she thought air was mostly carbon dioxide; now she sees it is a mixture of gases), card 4 Basil
   (5.2: his "pure oxygen" jar: "Mostly nitrogen. All this time. Noted."). */
const MSC = [
  { sid: "m1s", id: "m101", who: "basil", disc: P.basil, keyAt: [1, 4, 5, 6], bgc: "#7A2A3A", size: 60, set: "sky" },                                         /* Basil: the dust caught in the nose */
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [3, 6, 8, 9, 10], bgc: "#8A3A5A", size: 54, others: ["momo", "basil"], set: "lung" },          /* Pip: "it's so spongy in here!" */
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [6, 7, 8, 9, 10], bgc: "#1F4A6A", size: 58, set: "hill" },                                     /* Momo: air is a mixture, not mostly carbon dioxide */
  { sid: "m4s", id: "m104", who: "basil", disc: P.basil, keyAt: [5, 6, 7, 8, 10, 11], bgc: "#2A5A3A", size: 52, others: ["pip", "momo"], set: "grid2" }];   /* Basil: "Mostly nitrogen. Noted." */
const MSFOOT = "Primary 5 Science · Systems · The respiratory system";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "nose" ? rideNose516(t, {})
  : m.set === "sky" ? shotBye(t, { bare: 1 })
  : m.set === "hill" ? hillW() + jarOnTable(t)
  : m.set === "lung" ? shotLung(t, { bare: 1 })
  : m.set === "grid" ? shotLastSq(t, { bare: 1 })
  : shotGrid(t, { bare: 1 })}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "ride", "answer", "answer"];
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
  { t0: gapCut("uk_carbon_dioxide", "hk_nitrogen"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4, 5)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_windpipe", "hk_lungs"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (6, 7, 8, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 230, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1480, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1730, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 16B (TheOneApp spell-words.js: oxygen, carbon
   dioxide, nitrogen, respiratory system, nose, windpipe, lungs, water vapour), spelt the same. Each pops in the order first said: OXYGEN (o001,
   Basil's cold-open line), CARBON DIOXIDE (o003, Momo), NITROGEN (l103, card 1), RESPIRATORY SYSTEM (z101), NOSE (z103), WINDPIPE and LUNGS
   (z105) in the ZOOM IN!, WATER VAPOUR (a103) in the answer; the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read
   lines in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime.
   The shelf shows in the cold open (OXYGEN pops there). */
[["OXYGEN", "kwoxy", { at: [1600, 900], size: 80 }], ["CARBON DIOXIDE", "kwco2", { at: [1360, 900], size: 66 }], ["NITROGEN", "c1", { at: [960, 990], size: 66 }],
 ["NOSE", "kwnose", { at: [500, 900], size: 90 }], ["WINDPIPE", "kwwind", { at: [1480, 870], size: 74 }], ["LUNGS", "kwlungs", { at: [960, 890], size: 84 }],
 ["RESPIRATORY SYSTEM", "kwresp", { at: [520, 920], size: 56 }], ["WATER VAPOUR", "kwwv", { at: [1060, 820], size: 66 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_oxygen", "hk_carbon_dioxide", "hk_nitrogen", "hk_nose", "hk_windpipe", "hk_lungs", "hk_respiratory_system", "hk_water_vapour");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
window.KWRC = { y0: 160, gap: 100, max: 1.45 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_RIDE2(), ...msCard(1, MK("card2") + .05), ...SH_RIDE3(),
  ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_ANSWER2(), ...msCard(3, MK("card4") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
