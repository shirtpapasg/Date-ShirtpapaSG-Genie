// s3.js: P5 EP12 Explained: SIDE BY SIDE (AB 2.8: the water cycle | the clean-water catcher in the sun, two panels: in both, water GAINS HEAT
// and EVAPORATES (the dashed paths rise); in both, the water vapour LOSES HEAT to something cooler and CONDENSES (droplets: a cloud; droplets
// under the wrap); the droplets fall: RAIN from the cloud, or INTO THE CUP; Pip: the mud stays behind in the bowl (MUD STAYS BEHIND); the cup
// close: NOT FOR DRINKING, IT MAY STILL HAVE GERMS), MARK SENTENCE CARD 2 (Pip), SPOT THE MISTAKE (Basil's MY NOTES easel in the courtyard,
// THREE statements, the mistake on LINE 3: "Clouds are made of water vapour."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s,
// music at 10 %); "water vapour." struck through in red, "Clouds are made of tiny water droplets." written under it in green (Heart says why);
// Basil shy through the fix (his mouth still moves on his own line: no keepPose on a speaker), Pip and Momo arms crossed; the cream MARK
// SENTENCE strip (Pip reads it: 2.16); YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 2 MORE; two catchers side by side:
// NO ICE vs ICE ON TOP: thicker droplets, more water in the cup, the cold wrap red-traced; YOU +1, Basil +1; Pip: the muddy water still
// evaporates; Momo: just like the cold can), THE PAYOFF (back in the courtyard: Pip puts the ice back on the wrap; PLIP! PLIP!, MORE CLEAN
// WATER!; Pip: "So THAT's how!"), THE CLOSE, the KEY-WORD SHELF and the shot list.
// MARK SENTENCE CARD 1 (Momo) follows the ride's POP! back.
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// two panels (screen units): the water cycle at the left, the catcher at the right; the shelf is away in these shots (away: 1)
const PNL = [[60, 200, 880, 760], [980, 200, 880, 760]];
const panel = (i, inner, col = "#FFFDF6") => { const [x, y, w, h] = PNL[i], id = `pn12_${i}`; return `<g filter="url(#drop)"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="${col}"/></g><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30"/></clipPath><g clip-path="url(#${id})">${inner}</g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`; };
// the left panel's world (panel units 880 x 760 -> drawn at the panel's origin): the sky, the Sun, the sea low, a cloud high up
function cyclePanel(t, o = {}) { const [x, y] = PNL[0];
  let s = `<rect x="${x}" y="${y}" width="880" height="760" fill="url(#e512Sky)"/>` + (o.rainy ? `<rect x="${x}" y="${y}" width="880" height="520" fill="#5E6B7E"/>` : sunDisc512(x + 140, y + 130, 60)) + `<rect x="${x}" y="${y + 520}" width="880" height="240" fill="url(#e512Sea)"/>`
    + [...Array(4)].map((_, i) => `<path d="M${n2(x + ((t * 30 + i * 230) % 950) - 60)} ${y + 560 + i * 45} q30 -10 60 0 t60 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55"/>`).join("");
  if (o.heat) s += [[x + 190, y + 200, x + 330, y + 510], [x + 210, y + 180, x + 520, y + 510]].map(([a, b, c, d], i) => heatLine19(t, a, b, c, d, { w: 10, u: clamp(o.heat * 1.3 - i * .2), ph: i })).join("");
  if (o.vap) s += vapourPath512(t, x + 420, y + 510, x + 520, y + 260, o.vap, { bend: 40, w: 9 });
  if (o.cool) s += `<path d="M${x} ${y + 230} H${x + 880}" stroke="#2F6FA8" stroke-width="4" stroke-dasharray="14 14" opacity=".6"/>` + [[x + 530, y + 230, x + 700, y + 140]].map(([a, b, c, d]) => heatLine19(t, a, b, c, d, { w: 10, u: o.cool, col: "#FF8A3D" })).join("");
  if (o.drops !== undefined) s += o.cloud ? "" : dropsGather512(t, x + 560, y + 190, 150, o.drops, o.gather || 0, 30);
  if (o.cloud) s += cloud512(t, x + 560, y + 180, 170, { drops: 1, grey: o.grey });
  if (o.rain) for (let i = 0; i < 10; i++) { const xx = x + 460 + i * 22, p = (t * 1.3 + h512(i, 121)) % 1, yy = y + 260 + p * 260; s += `<path d="M${xx} ${n2(yy)} l-6 24" stroke="${o.rainy ? "#D6EEFF" : "#3E83B5"}" stroke-width="${o.rainy ? 7 : 5}" stroke-linecap="round" opacity="${n2(o.rain * (1 - p * .5))}"/>`; }
  return s; }
// the right panel: the catcher in the sun (catcher units drawn at (cx, cy) scale .95)
const RC12 = [1420, 900, .95];
function catcherPanel(t, o = {}) { const [x, y] = PNL[1], [cx, cy, k] = o.at || RC12;
  let s = `<rect x="${x}" y="${y}" width="880" height="760" fill="${o.bg || "#FFF1C8"}"/>` + sunDisc512(x + 120, y + 120, 56) + `<rect x="${x}" y="${cy + 6}" width="880" height="80" fill="#C8955E"/>`;
  if (o.heat) s += [[x + 170, y + 190, cx - 200, cy - 120], [x + 190, y + 160, cx - 60, cy - 120]].map(([a, b, c, d], i) => heatLine19(t, a, b, c, d, { w: 10, u: clamp(o.heat * 1.3 - i * .2), ph: i })).join("");
  s += TF(cx, cy, k, catcher512(t, { drops: o.drops === undefined ? .5 : o.drops, cup: o.cup === undefined ? .25 : o.cup, drip: o.drip || 0, circle: o.circle || 0 }));
  if (o.vap) s += [-180, 150].map((dx, i) => vapourPath512(t, cx + dx * k, cy - 120 * k, cx + dx * k + 20, cy - 235 * k, clamp(o.vap * 1.2 - i * .2), { bend: 20, w: 7, col: "#5A4A9A" })).join("");
  return s; }
const sideTitles = (t) => chip(t, SCN.side.t0 + .1, 500, 150, "THE WATER CYCLE", 44, "#fff", "#1F5F95") + chip(t, SCN.side.t0 + .1, 1420, 150, "THE CLEAN-WATER CATCHER", 40, "#fff", "#8A5A2A");
// 33: side by side: the two panels (a navy ground); THE WATER CYCLE | THE CLEAN-WATER CATCHER (IN THE SUN)
function shotSide(t) { return softGround("#1E2A4A", "#2E3E66", 201) + panel(0, cyclePanel(t, { cloud: 1 })) + panel(1, catcherPanel(t, { drops: .6, cup: .3, drip: .5 }))
  + sideTitles(t) + chip(t, MK("scatch") + .2, 1420, 1020, "IN THE SUN", 40, P.sun); }
// 34: evaporation in both (an orange ground): heat lines in, the dashed paths rising; EVAPORATION under each
function shotSideEvap(t) { const g = MK("sgains") - .4, v = MK("sevap") - .4, h = clamp((t - g) / 1), u = clamp((t - v) / 1.4);
  return softGround("#C2410C", "#E0702E", 211) + panel(0, cyclePanel(t, { heat: h, vap: u })) + panel(1, catcherPanel(t, { heat: h, vap: u, drops: .2, cup: .1 }))
    + chip(t, g + .2, 500, 150, "GAINS HEAT", 44, "#fff", "#C2410C") + chip(t, g + .2, 1420, 150, "GAINS HEAT", 44, "#fff", "#C2410C")
    + chip(t, v + .3, 500, 1020, "EVAPORATION", 46, P.sun) + chip(t, v + .3, 1420, 1020, "EVAPORATION", 46, P.sun); }
// 35: condensation in both (a teal ground): the cooler air high up | the cling wrap; heat lines out; droplets form (a cloud | under the wrap)
function shotSideCond(t) { const l = MK("sloses") - .3, c = MK("scond") - .4, u = clamp((t - c) / 1.4);
  return softGround("#0F5A6A", "#1E7A86", 221) + panel(0, cyclePanel(t, { vap: 1, cool: clamp((t - l) / .8), drops: u, gather: clamp((t - c - 1) / 1.5) }))
    + panel(1, catcherPanel(t, { drops: .2 + .7 * u, cup: .15, circle: clamp((t - c - .6) / .4) }))
    + chip(t, MK("scool") - .1, 500, 150, "COOLER AIR", 44, "#fff", "#2F6FA8") + chip(t, MK("scool") - .1, 1420, 150, "COOLER CLING WRAP", 40, "#fff", "#2F6FA8")
    + chip(t, c + .3, 500, 1020, "CONDENSATION", 46, P.sun) + chip(t, c + .3, 1420, 1020, "CONDENSATION", 46, P.sun); }
// 36: the droplets fall (a purple ground): RAIN from the grey cloud under a rainy grey sky | INTO THE CUP, the catcher seen closer (the drips,
// the cup filling); a new look on both panels so the picture changes at the cut (hold_check: the panels alone kept 10.5 s the same)
function shotSideFall(t) { const r = MK("srain") - .3, c = MK("scup") - .5;
  return softGround("#4A2A6A", "#6A4A8A", 231) + panel(0, cyclePanel(t, { cloud: 1, grey: 1, rainy: 1, rain: clamp((t - r) / .5) })) + panel(1, catcherPanel(t, { at: [1420, 930, 1.5], bg: "#FFE2A8", drops: .9, cup: lerp(.2, .55, clamp((t - c) / 2.5)), drip: t > c - .8 ? .9 : 0 }))
    + chip(t, r + .2, 500, 1020, "RAIN", 50, "#fff", "#2F6FA8") + chip(t, c + .2, 1420, 1020, "INTO THE CUP", 46, "#fff", "#2F6FA8"); }
// 37 CU: Pip (his talking painting on his line), the catcher beside him: the muddy water left in the bowl, red-traced (a warm sand ground)
function shotPipMud(t) { const m = MK("smud") - .2, [cx, cy, k] = [1360, 1000, 1.05];
  return softGround("#B8874A", "#D8A86A", 241) + `<rect y="1000" width="1920" height="80" fill="#8A5A2A"/>` + TF(cx, cy, k, catcher512(t, { drops: .7, cup: .5, drip: .5 }))
    + (t > m ? redTrace(`M${n2(cx - 350 * k)} ${n2(cy - 104 * k)} Q${n2(cx)} ${n2(cy - 60 * k)} ${n2(cx + 350 * k)} ${n2(cy - 104 * k)} Q${n2(cx + 300 * k)} ${n2(cy + 10 * k)} ${n2(cx)} ${n2(cy + 10 * k)} Q${n2(cx - 300 * k)} ${n2(cy + 10 * k)} ${n2(cx - 350 * k)} ${n2(cy - 104 * k)}Z`, clamp((t - m) / .7), 8, 1) : "")
    + chip(t, m + .3, 1360, 560, "THE MUD STAYS BEHIND", 44, "#fff", "#8A5A2A")
    + stageCast("pip", 500, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "cheer"]] }) + say("s105", 1100, 230, t, { maxW: 600 }); }
// 38: the cup close (a pale grey-blue ground): the clean-looking water in the cup; NOT FOR DRINKING (the tag slaps on); IT MAY STILL HAVE GERMS
function shotCup(t) { const d = MK("sdrink") - .2, g = MK("sgerms") - .2, [cx, cy, k] = [800, 1240, 2.6];
  return softGround("#DCE6EE", "#FFFFFF", 251) + `<rect y="1176" width="1920" height="10" fill="#8A5A2A"/>` + TF(cx, cy, k, catcher512(t, { drops: .8, cup: .55, drip: .6 }))
    + chip(t, LA("s106") + .2, 1180, 300, "IT LOOKS CLEAN", 44, "#fff", "#2F6FA8")
    + (t >= d ? LAB(TF(1230, 560, lerp(1.6, 1, eo((t - d) / .18)), notTag512(1.15))) : "")
    + chip(t, g, 1230, 780, "IT MAY STILL HAVE GERMS", 42, "#fff", "#C2410C"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["side-panels"], scene: "side", label: "INSERT: side by side: THE WATER CYCLE | THE CLEAN-WATER CATCHER (IN THE SUN), two panels", away: 1, render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["side-evap"], scene: "side", label: "INSERT: in both, GAINS HEAT (heat lines in) and EVAPORATION (dashed paths rising)", away: 1, render: (t) => shotSideEvap(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["side-cond"], scene: "side", label: "INSERT: in both, COOLER AIR | COOLER CLING WRAP: heat lines out; CONDENSATION: droplets (a cloud | under the wrap)", away: 1, render: (t) => shotSideCond(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["side-fall"], scene: "side", label: "INSERT: the droplets fall: RAIN from the grey cloud | INTO THE CUP", away: 1, render: (t) => shotSideFall(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["pip", "catcher"], scene: "side", label: "CLOSE-UP: Pip: And the mud stays behind in the bowl! (the muddy water red-traced: THE MUD STAYS BEHIND)", render: (t) => shotPipMud(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "INS", subj: ["cup-germs"], scene: "side", label: "INSERT: the cup close: IT LOOKS CLEAN; NOT FOR DRINKING; IT MAY STILL HAVE GERMS", render: (t) => shotCup(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .85, easelB512(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 470], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM512}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#B0561E", { a: "start", ls: 4 })
    + [["1", "Evaporation and condensation are two", "important processes in the water cycle."], ["2", "The water cycle gives us a", "continuous supply of water."], ["3", "Clouds are made of water vapour.", ""]].map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#4FA23A"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, SCN.spot.t0 + .1, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 110, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 280, t, { look: 2, poses: [[0, "worried"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
// the courtyard soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("gardenv2", [wx, 700], 1.6, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".12"/>`;
// the MARK SENTENCE strip (one voiced line, shown on two rows, lit word by word; the yellow tab over it)
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected sentence on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM512, z = 44, row = (x, y, s, c = INK512, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Clouds are made of ", w0 = "water vapour.", X = (s) => -490 + tw(s, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-540" y="-260" width="1080" height="470" rx="24" fill="#FFFDF6"/></g>` + row(-490, -150, p0) + row(X(p0), -150, w0, "#8E86A8")
    + `<path d="M${n2(X(p0) - 6)} -164 H${n2(X(p0 + w0) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-490, -40, "Clouds are made of", "#1F8A4C", 48) + row(-490, 30, "tiny water droplets.", "#1F8A4C", 48) + T(440, 150, "✔", 64, "#1F8A4C"); };
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES in the courtyard; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1300, 1185, .66, easelB512(t, { lit: noteLit(t) })) + stageCast("basil", 480, 1350, 880, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 660, 170, t, { maxW: 760, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the tap), then line 3 lit (the cloud); Basil small at the side, reading",
    render: (t) => spotBG(t, 600) + TF(860, 1390, .92, easelB512(t, { lit: noteLit(t) })) + stageCast("basil", 1730, 1092, 300, t, { flip: true, look: -3, poses: [[0, "pointing"]] }) + say("n102", 880, 210, t, { maxW: 640, size: 40 }) + say("n102b", 880, 210, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, worried", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'water vapour.' struck through in red; 'Clouds are made of tiny water droplets.' in green under it (Heart says why); Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(1060, 1190, .78, easelB512(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1720, 1080, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#4A2A5A", "#6A4A7A", 271) + LAB(TF(1400, 760, .78, fixedCard())) + stageCast("basil", 620, 1400, 1150, t, { look: 2, poses: [[0, "oops"]] }) + say("n105", 1160, 170, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(1000, 800, .42, easelB512(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["water", "droplets", "liquid", "state"], 960, 7)
      + stageCast("pip", 230, 900, 320, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "arms_crossed"]] }) + stageCast("momo", 1500, 900, 320, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 900, 340, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 720, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "basil", "pip", "momo"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(330, 1000, .37, easelB512(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 390, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1160, 1040, 360, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1540, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1160, 360, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: two catchers side by side (a lilac ground): NO ICE | ICE ON TOP: thicker droplets, the drips quicker, more water in the cup; the cold
// cling wrap red-traced; COLDER CLING WRAP; MORE DROPLETS; MORE CLEAN WATER
function shotCompare(t) { const a = gapCut("a101", "a102"), u = clamp((t - a - .3) / 4.5), c = MK("acold") - .2, k = 1.08, L = [490, 980], R = [1430, 980];
  const wrapTrace = () => { let d = `M${n2(R[0] - 372 * k)} ${n2(R[1] + WY512(-372) * k)}`; for (let i = 1; i <= 20; i++) { const x = -372 + i * 744 / 20; d += ` L${n2(R[0] + x * k)} ${n2(R[1] + (WY512(x) - 6) * k)}`; } return d; };
  return softGround("#5A4A9A", "#7A6AB8", 281) + tableTop(980, "#A9703C") + divider(960, 200)
    + TF(L[0], L[1], k, catcher512(t, { drops: .5, cup: lerp(.1, .25, u), drip: .45 })) + TF(R[0], R[1], k, catcher512(t, { drops: 1, thick: 1, cup: lerp(.1, .8, u), drip: 1.2, ice: [[-220], [0 + 100], [200]] }))
    + chip(t, a + .1, 520, 300, "NO ICE", 50, "#fff", "#5A5470") + chip(t, a + .1, 1420, 300, "ICE ON TOP", 50, "#fff", "#2F6FA8")
    + (t > c ? redTrace(wrapTrace(), clamp((t - c) / .8), 8, 0) : "") + chip(t, c + .2, 1420, 430, "COLDER CLING WRAP", 42, "#fff", "#2F6FA8")
    + chip(t, MK("acond") - .2, 1420, 1040, "MORE DROPLETS, MORE WATER", 40, P.sun); }
const divider = (x = 960, y0 = 200, y1 = 1080) => `<path d="M${x} ${y0} V${y1}" stroke="#FFFFFF" stroke-width="6" stroke-dasharray="20 16" opacity=".7"/>`;
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 2 (more) lights up", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["catchers-compare"], scene: "answer", label: "INSERT: NO ICE | ICE ON TOP: thicker droplets, more water in the cup; COLDER CLING WRAP (red-traced); MORE DROPLETS, MORE WATER", away: 1, render: (t) => shotCompare(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 370, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 400) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "CU", subj: ["pip", "catcher"], scene: "answer", label: "CLOSE-UP: Pip: Um... the ice is on top, so the muddy water still evaporates. (oops before; the catcher with ice beside him)",
    render: (t) => softGround("#0F5A6A", "#1E7A86", 291) + tableTop(1000, "#A9703C") + TF(1380, 1010, 1.0, catcher512(t, { drops: 1, thick: 1, cup: .5, drip: .9, ice: [[-200], [100], [200]] }))
      + stageCast("pip", 520, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a104") - .15, "sit"], [LB("a104") + .15, "thinking"]] }) + chip(t, MK("atop") + .1, 1380, 560, "STILL EVAPORATES", 46, P.sun) + say("a104", 760, 160, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["momo", "can"], scene: "answer", label: "CLOSE-UP: Momo: A colder cover, more droplets. Just like the cold can! (the cold can, droplets on it, beside her)",
    render: (t) => softGround("#2B6E9E", "#4A8EBE", 301) + tableTop(980, "#B9875A") + TF(1380, 990, 1.6, can510(t, { drops: 1 }))
      + stageCast("momo", 600, 1430, 1170, t, { look: 2, poses: [[0, "sit"], [LB("a105") + .15, "cheer"]] }) + chip(t, MK("acan") - .1, 1380, 520, "JUST LIKE THE COLD CAN", 42, "#fff", "#2F6FA8") + say("a105", 1100, 200, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   Back in the courtyard: Pip puts the ice cubes back on the cling wrap (a short WIDE); then the MEDIUM: the catcher close, thick droplets drip
   into the cup (PLIP! PLIP!), MORE CLEAN WATER!; Pip happy by it: "So THAT's how! Ice on top, more droplets, more clean water!". */
function shotPayWide(t) { const p0 = MK("yice"), xs = [-220, 100, 200], land = xs.map((x, i) => clamp((t - p0 - .2 - i * .3) / .4)), [cx, cy, k] = CW12;
  let s = yardW() + table12(260, 1160, 812) + TF(cx, cy, k, catcher512(t, { drops: .7, cup: .3, drip: .5, ice: xs.map((x, i) => [x, 1, land[i] >= 1 ? 1 : 0]) })) + TF(1040, 806, .5, tub512(t, { n: Math.max(1, 4 - land.filter((u) => u > 0).length) }));
  xs.forEach((x, i) => { const u = land[i]; if (u <= 0 || u >= 1) return; const [px, py] = cPt12(cx, cy, k, x, WY512(x) - 32); s += TF(lerp(1040, px, u), lerp(700, py, u) - 120 * 4 * u * (1 - u), k, iceCube20(t, 62)); });
  return s + stageCast("pip", 1220, 1050, 330, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("momo", 1450, 1056, 340, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1690, 1060, 370, t, { flip: true, poses: [[0, "cheer"]], look: -3 })
    + sfxWord(t, p0 + .6, 700, 460, "CLINK!", { size: 58, d: 1.1, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const a = LA("y101") - .3, [cx, cy, k] = [640, 1080, 1.45];
  return yardCU(600, 760, 1.7, 5) + `<rect width="1920" height="1080" fill="#FFF6C8" opacity=".14"/>` + table12(-40, 1500, 1080, 40)
    + TF(cx, cy, k, catcher512(t, { drops: 1, thick: 1, cup: lerp(.3, .7, clamp((t - a) / 4.5)), drip: 1.1, ice: [[-220], [100], [200]] }))
    + sfxWord(t, a + .4, 360, 360, "PLIP!", { size: 56, d: 1.0, rot: -8 }) + sfxWord(t, a + 1.4, 1100, 330, "PLIP!", { size: 56, d: 1.0, rot: 7 })
    + stageCast("pip", 1420, 1260, 720, t, { flip: true, look: -2, poses: [[0, "cheer"], [LA("y101") - .15, "sit"]], jump: [[LB("y101") + .2, 14]] })
    + chipA(t, MK("yclean") - .2, 640, 470, "MORE CLEAN WATER!", 48, "#fff", "#1F7A3A") + say("y101", 1100, 260, t, { maxW: 700 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "catcher-ice"], scene: "payoff", label: "WIDE (the payoff): back in the courtyard: Pip puts the ice cubes back on the cling wrap (CLINK!)", render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["pip", "catcher-ice"], scene: "payoff", label: "MEDIUM (the payoff): the catcher with ice on top: thick droplets drip into the cup (PLIP! PLIP!), MORE CLEAN WATER!; Pip: So THAT's how!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (v6: SPREAD; never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over its own set (not yet lit) while the reader pops big into the disc and says "Say it with
   me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in the beat just
   before): card 1 Momo (2.14: she asked "and then the Sun heats us again?" and learnt it goes round again), card 2 Pip (2.15: he discovered
   the catcher evaporates and condenses like the water cycle, the mud staying behind). Card 1 (22 words) is voiced as two lines (m101 +
   m101b) and filmed in two shots, as P5 EP7 (no shot over 10 s). */
const mergeLine512 = (a, b, id) => { const A = TL.lines[a], B = TL.lines[b]; TL.lines[id] = { ...A, text: A.text + " " + B.text, words: [...A.words, ...B.words], end: B.end, dur: +(B.end - A.t).toFixed(3) }; };
mergeLine512("m101", "m101b", "m101all");
const MSC = [
  { sid: "m1s", id: "m101all", who: "momo", disc: P.momo, keyAt: [1, 2, 7, 8, 9, 10, 20, 21], bgc: "#1F5A3A", size: 54, others: ["pip", "basil"], set: "loop", split: ["m101", "m101b"] },   /* Momo: "And then the Sun heats us again?" */
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [0, 2, 9, 10], bgc: "#8A4A1E", size: 62, others: ["momo", "basil"], set: "catcher" }];                                        /* Pip: "And the mud stays behind in the bowl!" */
const MSFOOT = "Primary 5 Science · Cycles · Water: the water cycle";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over its own set, never the shot just before it (EP19: a near-duplicate cut)
const msSet = (t, m) => `<g filter="url(#stB6)">${m.set === "loop" ? loop512(t, { lab: false }) : softGround("#FFE9A8", "#FFF8DA", 311) + tableTop(980) + TF(960, 990, 1.4, catcher512(t, { drops: .8, cup: .5, drip: .6 }))}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.split ? m.split[0] : m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) : "") + HUD(t); }
// card 1's second half (cut in the gap between its two voiced lines): the card larger on a new ground, Momo small in her disc at the right, the
// other two at the right edge
function msShotB(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.split[0], .5);
  return `<rect width="1920" height="1080" fill="#14476A"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${160 + j * 330}" cy="${n2(500 + 300 * Math.cos(j * 1.7))}" r="${120 + 40 * (j % 3)}" fill="#fff"/>`).join("")}</g>`
    + `<circle cx="1660" cy="500" r="190" fill="${m.disc}"/><circle cx="1660" cy="500" r="190" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 1660, 670, 350, t, { flip: true, poses: [[0, "sit"]] })
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 120, y: 200, w: 1300, size: 58, footer: MSFOOT }))
    + LAB(T(800, 1000, "Write it this way in your exam.", 44, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + stageCast(m.others[0], 1560, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1770, 1085, 260, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 640, y: 210, w: 1120, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["ride", "side"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.split ? m.split[0] : m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) },
  ...(m.split ? [{ t0: gapCut(m.split[0], m.split[1], .5), kind: "CARD", subj: ["mark-" + (i + 1) + "b", m.who, ...m.others], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length} (the second half, the card larger), read by ${BNAME[m.who]}`, render: (t) => msShotB(t, i) }] : [])]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_evaporation", "hk_condensation"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#2A2266"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#43BF6C"/>`).join("")}</g>`
      + stageCast("pip", 330, 1230, 540, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1590, 1230, 540, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_clouds", "hk_rain"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pills (5, 6, Well done!)",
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
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the P5 spelling list 12 (TheOneApp spell-words.js: water cycle,
   evaporation, condensation, clouds, rain, continuous), spelt the same. Each pops where the script's shelf note puts it, in the order first
   said: EVAPORATION (z103), CONDENSATION (z106) and CLOUDS (z108, Momo) in the ZOOM IN!, RAIN (r103), WATER CYCLE and CONTINUOUS (r107) in the
   ride; the read-along (script.py KEYWORDS) is in the script's order (lib.js stands the pills in the order Heart reads them); KWLINE lists the
   read lines in the pop order. Each pops where the shot keeps a space free (o.at), never over a face, with the chime. */
[["EVAPORATION", "kwevap", { at: [900, 900], size: 76 }], ["CONDENSATION", "kwcond", { at: [960, 180], size: 72 }], ["CLOUDS", "kwclouds", { at: [1280, 960], size: 84 }],
 ["RAIN", "kwrain", { at: [1560, 900], size: 96 }], ["WATER CYCLE", "kwcycle", { at: [600, 290], size: 70 }], ["CONTINUOUS", "kwcont", { at: [760, 690], size: 70 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_evaporation", "hk_condensation", "hk_clouds", "hk_rain", "hk_water_cycle", "hk_continuous");   // KWLINE[i] = the read-along line of KW[i] (the pop order); lib.js stands the pills in the order Heart reads them
SHELF_HIDE.hook = 1;
window.KWRC = { y0: 250, gap: 130, max: 1.6 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_RIDE(), ...msCard(0, MK("card1") + .05), ...SH_SIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
