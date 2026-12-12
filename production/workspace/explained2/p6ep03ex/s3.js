// s3.js: P6 EP3 Explained: SIDE BY SIDE (a leaf with an IN panel (WATER, CARBON DIOXIDE, LIGHT) and an OUT panel (SUGAR, OXYGEN), joined by
// plain lines; the IN panel big, each red-traced as said; the OUT panel big, each red-traced; Momo: no soil on either side!; the roots in the
// soil: WATER, MINERAL SALTS; the leaf: FOOD MADE HERE; Basil: not lunch), SPOT THE MISTAKE (Pip's MY NOTES easel, THREE statements (teacher,
// 1 Dec), the mistake on LINE 2: "Leaves take in oxygen and give out carbon dioxide for photosynthesis."; SPOT THE MISTAKE? CROSS YOUR ARMS!;
// the arms-crossed ring (5 s, music at 10 %); "oxygen and give out carbon dioxide" struck through in red, "Leaves take in carbon dioxide and
// give out oxygen." in green under it, the doodle's arrows flipping round; Pip shy through the fix (his mouth still moves on his own line: no
// keepPose on a speaker); Momo reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a buddy's mistake), THE ANSWER (card 1
// lights: THE ANSWER; the willow and the bars again, SUGAR in its leaves; arrows from the air (CARBON DIOXIDE) and from the pot (WATER) into
// the tree: MOST OF ITS NEW MASS; card 3 (Basil); the score (YOU +1, Pip +1); Basil: trees do not eat soil), THE PAYOFF (the same garden:
// the soil bag folded shut and put aside, Basil waters the sapling (GLUG!), its crown turned to the sunshine: "So THAT's how! Light, water and
// air. You make your own lunch, little tree!"), the MARK SENTENCE cards (3), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* fix pass (12 Dec, teacher: "no buddy ever frozen"): a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance (the lean
   eases one way and back) and a small nod-hop every 2-3 s at a time of its own. Spread into a stageCast's options: { ...idleBud603(t, 3, -2) } */
const idleBud603 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 32: the side by side on a cream ground: the leaf in the middle, IN at the left, OUT at the right, joined by plain lines: SIDE BY SIDE
function shotInOut(t) { const a = clamp((t - MK("sin") + .2) / .4), b = clamp((t - MK("sout") + .2) / .4);
  return softGround("#FFF6E4", "#FFFFFF", 321) + inOut603(t, { in: a, out: b }) + chipA(t, MK("sside") - .1, 960, 980, "SIDE BY SIDE", 46, P.sun); }
// a row trace inside the panels (inOut603's units): a rounded box round one row
const rowBox = (x, y, w = 420, h = 130) => `M${x - w / 2 + 20} ${y - h / 2} H${x + w / 2 - 20} Q${x + w / 2} ${y - h / 2} ${x + w / 2} ${y - h / 2 + 20} V${y + h / 2 - 20} Q${x + w / 2} ${y + h / 2} ${x + w / 2 - 20} ${y + h / 2} H${x - w / 2 + 20} Q${x - w / 2} ${y + h / 2} ${x - w / 2} ${y + h / 2 - 20} V${y - h / 2 + 20} Q${x - w / 2} ${y - h / 2} ${x - w / 2 + 20} ${y - h / 2}Z`;
// 33: the IN panel big on a deep blue ground: WATER, CARBON DIOXIDE, LIGHT, each red-traced as it is said
function shotIn(t) { const tr = (mk) => clamp((t - MK(mk) + .05) / .5);
  return softGround("#163F78", "#2F72B8", 331) + `<g transform="translate(287 -168) scale(1.3)">${inOut603(t, { in: 1, only: "in" })}${LAB(redTrace(rowBox(430, 420), tr("sw"), 7) + redTrace(rowBox(430, 590), tr("sc"), 7) + redTrace(rowBox(430, 770), tr("sl"), 7))}</g>`; }
// 34: the OUT panel big on a warm cream ground: SUGAR, OXYGEN, each red-traced
function shotOut(t) { const tr = (mk) => clamp((t - MK(mk) + .05) / .5);
  return softGround("#FFE9C8", "#FFFFFF", 341) + `<g transform="translate(-791 -168) scale(1.3)">${inOut603(t, { out: 1, only: "out" })}${LAB(redTrace(rowBox(1490, 470), tr("ss"), 7) + redTrace(rowBox(1490, 690), tr("so"), 7))}</g>`; }
// 35 CU: Momo (pointing: no soil on either side!), the side by side small in a round panel beside her (a deep teal ground)
function shotMomoSoil(t) { return softGround("#0F4A5A", "#1E6A7A", 351) + roundPanel(1330, 660, 280, `<rect x="1050" y="380" width="560" height="560" fill="#FFF6E4"/>` + `<g transform="translate(1330 660) scale(.29) translate(-960 -560)">${inOut603(t, {})}</g>`, "#FFF6E4", "ms603")
    + stageCast("momo", 580, 1430, 1150, t, { look: 2, poses: [[0, "pointing"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "pointing"]] }) + say("s104", 1040, 170, t, { maxW: 520 }); }
// 36: the roots in the soil (a cut-away pot, P4 EP2's plant) on a pale sky ground: WATER, MINERAL SALTS (on plain lines to the roots); the
// leaves: FOOD MADE HERE
const PX36 = { x: 900, y: 640, k: 1.25 };
function shotRoots(t) { const q = (x, y) => [PX36.x + x * PX36.k, PX36.y + y * PX36.k];
  const [rx, ry] = q(150, 160), [mx, my] = q(-140, 200), [lx, ly] = q(110, -330);
  return softGround("#E4F3FF", "#FFFFFF", 361) + TF(PX36.x, PX36.y, PX36.k, plantX02(t, { see: 1, food: false }))   /* fix pass 12 Dec (audit: a still insert): water drops rise from the roots up the stem */
    + leadA(t, MK("sroot") - .1, 1500, 760, rx, ry) + chipA(t, MK("sroot") - .1, 1560, 760, "WATER", 46, "#fff", "#1F6FB0")
    + leadA(t, MK("smin") - .1, 400, 960, mx, my) + chipA(t, MK("smin") - .1, 400, 980, "MINERAL SALTS", 44, "#fff", "#7A4A24")
    + leadA(t, MK("sfood") - .1, 600, 330, lx, ly) + chipA(t, MK("sfood") - .1, 440, 320, "FOOD MADE HERE", 44, P.sun)   /* fix pass 12 Dec: clear of the key-word shelf */; }
// 37 CU: Basil (not lunch: arms crossed, a small nod), the soil bag in a round panel beside him (a deep brown ground)
function shotBasilLunch(t) { return softGround("#4A2E1E", "#6A4632", 371) + roundPanel(1360, 660, 260, `<rect x="1100" y="400" width="520" height="520" fill="#EAF6DC"/>` + TF(1360, 830, .95, soilBag603(t, { open: 0 })), "#EAF6DC", "bl603")
    + stageCast("basil", 650, 1430, 1170, t, { look: 2, poses: [[0, "arms_crossed"], [LA("s106") - .15, "sit"], [LB("s106") + .1, "arms_crossed"]], jump: [[LB("s106") + .3, 8]] }) + say("s106", 1060, 170, t, { maxW: 560 }); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["in-out"], scene: "side", label: "INSERT: side by side: a leaf with an IN panel and an OUT panel, joined by plain lines: SIDE BY SIDE", away: 1, render: (t) => shotInOut(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["in-panel"], scene: "side", label: "INSERT: the IN panel big: WATER, CARBON DIOXIDE, LIGHT, each red-traced", away: 1, render: (t) => shotIn(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["out-panel"], scene: "side", label: "INSERT: the OUT panel big: SUGAR, OXYGEN, each red-traced", away: 1, render: (t) => shotOut(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["momo", "in-out"], scene: "side", label: "CLOSE-UP: Momo: And no soil on either side! (pointing at the panels)", render: (t) => shotMomoSoil(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "INS", subj: ["roots-soil"], scene: "side", label: "INSERT: the roots in the soil: WATER, MINERAL SALTS (chips on plain lines); the leaves: FOOD MADE HERE", render: (t) => shotRoots(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "CU", subj: ["basil", "soil-bag"], scene: "side", label: "CLOSE-UP: Basil: So soil is a drink and some salts. Not lunch. Noted. (arms crossed, a small nod)", render: (t) => shotBasilLunch(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the garden soft behind the easel shots
const spotBG = (t, wx = 900) => gdn([wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP603(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Chlorophyll traps light", "for photosynthesis."], ["2", "Leaves take in oxygen and give out", "carbon dioxide for photosynthesis."], ["3", "The soil gives a plant water", "and mineral salts."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM603}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#2F6FD6", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#2F6FD6"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("pip", 250, 1080, 290, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Pip's close-up)
const fixedCard = () => { const f = FAM603, z = 38, row = (x, y, s, c = INK603, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "Leaves take in ", w0 = "oxygen and give out carbon dioxide", xa = -530 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-530, -140, p0) + row(xa, -140, w0, "#8E86A8")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-530, -10, "Leaves take in carbon dioxide", "#1F8A4C", 48) + row(-530, 64, "and give out oxygen.", "#1F8A4C", 48) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES in the garden; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelP603(t, { lit: noteLit(t) })) + stageCast("pip", 430, 1350, 800, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (leaves take in oxygen and give out carbon dioxide for photosynthesis; the doodle: OXYGEN in, CARBON DIOXIDE out), then line 3 lit (the soil gives a plant water and mineral salts); Pip small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelP603(t, { lit: noteLit(t) })) /* fix pass: slow push-in on the easel */ + stageCast("pip", 1735, 1058, 290, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 8, -3) })   /* fix pass 12 Dec: fully in frame */ + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: 'oxygen and give out carbon dioxide' struck through in red; 'Leaves take in carbon dioxide and give out oxygen.' in green under it; the doodle's arrows flip round; Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelP603(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("pip", 1735, 1058, 290, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud603(t, 9, -3) }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["pip"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#2A2A6A", "#3E3E8A", 431) + LAB(TF(1460, 760, .74, fixedCard()))   /* fix pass 12 Dec: clear of Pip's ear */ + stageCast("pip", 620, 1430, 1130, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["momo", "basil", "pip", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (confident), Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelP603(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["carbon", "dioxide", "oxygen", "tiny", "openings"], 960, 8)
      + stageCast("momo", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 902, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelP603(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 380, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 47: the willow and the bars again on a pale ground; SUGAR (chips) in the willow's leaves
function shotWillowSugar(t, o = {}) { const sg = o.bare ? 0 : clamp((t - MK("asugar") + .1) / .6);
  let s = softGround("#EAF6DC", "#FFFFFF", 471) + TF(560, 1050, .95, willow603(t, { g: 1 })) + TF(1300, 640, .62, massBars603(t, { tree: 1, soil: 1 }));
  if (o.bare) return s;
  [[420, 430], [640, 360], [760, 500]].forEach(([x, y], i) => { const k = clamp(sg * 3 - i); if (k > .02) s += TF(x, y + 6 * Math.sin(t * 2 + i), spring(k, 0, .5) * .8, sugar603(1)); });
  return s + chipA(t, MK("asugar") - .1, 560, 160, "SUGAR: MADE IN THE LEAVES", 42, P.sun) + chipA(t, MK("asoil") - .1, 1300, 1010, "THE SOIL: HARDLY CHANGED", 38, "#fff", "#5A3A20"); }
// 48: the willow on a deep blue ground: arrows from the air (CARBON DIOXIDE) into its crown and from the pot (WATER) up its trunk:
// MOST OF ITS NEW MASS
function shotMass(t) { const a = clamp((t - MK("aair") + .2) / .6), w = clamp((t - MK("awater") + .2) / .6);
  return softGround("#163F78", "#2F72B8", 481) + TF(900, 1050, .95, willow603(t, { g: 1 }))
    + arrow518(210, 230, 640, 420, COC518, a, 34) + (a > .3 ? TF(260, 180, 1, tag519("CARBON DIOXIDE", 36)) : "")
    /* fix pass 12 Dec (audit: static arrows): a puff of carbon dioxide and a water drop keep travelling along the arrows into the tree */
    + (a >= 1 ? OP(Math.min(1, 4 * Math.sin(Math.PI * ((t * .5) % 1))), TF(lerp(240, 610, (t * .5) % 1), lerp(243, 407, (t * .5) % 1), .55, gasIcon603(COC518, t))) : "")
    + (w >= 1 ? OP(Math.min(1, 4 * Math.sin(Math.PI * ((t * .5 + .5) % 1))), wdrop515(lerp(1460, 1000, (t * .5 + .5) % 1), lerp(842, 638, (t * .5 + .5) % 1), 22)) : "") + chipA(t, MK("aair") - .1, 300, 520, "FROM THE AIR", 40, "#fff", "#2F4F88")
    + arrow518(1500, 860, 960, 620, "#3AA6E8", w, 34) + (w > .3 ? TF(1560, 920, 1, tag519("WATER", 38)) : "")
    + chipA(t, MK("amass") - .1, 1440, 1010, "MOST OF ITS NEW MASS", 44, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 1 (it made its own food) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 1 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 1 ? ["THE ANSWER", MK("a1") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 1 ? 1.6 : 1), shine: (n) => n === 1 ? ((t - MK("a1") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["willow-sugar"], scene: "answer", label: "INSERT: the willow and the soil bars again; SUGAR (chips) in its leaves: SUGAR: MADE IN THE LEAVES, THE SOIL: HARDLY CHANGED", render: (t) => shotWillowSugar(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["willow-mass"], scene: "answer", label: "INSERT: arrows from the air (CARBON DIOXIDE) and from the pot (WATER) into the growing tree: MOST OF ITS NEW MASS", render: (t) => shotMass(t) + HUD(t) },
  /* card 3 (Basil) here: msCard(2) */
  { t0: gapCut("m103", "a104"), kind: "WIDE", subj: ["score", "pip"], scene: "answer", label: "WIDE: the score: YOU +1, Pip +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 380, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, look: -3, poses: [[0, "thinking"]] }) + coin(t, MK("coin"), 860, 420) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "CU", subj: ["basil", "sapling"], scene: "answer", label: "CLOSE-UP: Basil: Hmm. Trees do not eat soil. Noted. (oops before his line, then a small smile; the sapling in a round panel beside him)",
    render: (t) => softGround("#2E5A2A", "#3E7A3A", 521) + roundPanel(1330, 660, 270, `<rect x="1060" y="390" width="540" height="540" fill="#E4F3FF"/>` + TF(1330, 960, .62, sapling603(t, {})), "#E4F3FF", "bs603")
      + stageCast("basil", 650, 1430, 1170, t, { look: 2, poses: [[0, "oops"], [LA("a105") - .15, "sit"], [LB("a105") + .15, "sit"]] }) + say("a105", 1060, 170, t, { maxW: 560 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same garden, the same props, done right (a cut: no walk or run poses): the bag of soil folded shut and put aside, Basil waters the
   sapling (GLUG!) and its crown is turned to the sunshine; Pip and Momo watching. Then the MEDIUM: Basil close at the sapling with his can:
   "So THAT's how! Light, water and air. You make your own lunch, little tree!". The can is held in his talking painting, so his mouth moves. */
const BASPAY = [BAS[0] + 45, BAS[1]];   // the payoff: Basil a step nearer the pot, so the can's water lands in it
const POUR = heldCan603({ dx: 40, dy: -132, pour: (t) => { const a = MK("yta"); return clamp((t - a - .2) / .4) * (.75 + .25 * Math.sin(t * 3)); } });
const sapPay = (t) => ({ wet: clamp((t - MK("yta") - .6) / 1.2), lean: -14 * eio(clamp((t - MK("yta") - .3) / 1.4)), sun: clamp((t - MK("yta") - .5) / 1.0) });
function shotPayWide(t) { const a = MK("yta");
  return gardenWide(t, { sap: sapPay(t), held: POUR, bag: { open: 0 }, bagX: 420, bas: BASPAY, bp: [[0, "sit"]], pp: [[0, "surprised"]], mp: [[0, "cheer"]] })
    + sfxWord(t, a + .6, 1050, 330, "GLUG!", { size: 64, d: 1.3, rot: -6 }) + LOGO(t); }
function shotPayoff(t) { const c = [950, 760], z = 1.9, sp = [900, 640], [bx, by] = W2S(c, z, sp, ...BASPAY);
  return gdn(c, z, sp, { blur: 2 }) + stageFG(stageCam(c, z, sp), TF(POT603[0], POT603[1], SAPK, sapling603(t, { wet: 1, lean: -14, sun: 1 })))
    + stageCast("basil", bx, by, 380 * z, t, { look: 3, noreact: true, achieved: true, poses: [[0, "sit"]], held: POUR })
    + chipA(t, MK("ylight") - .1, 1520, 760, "LIGHT", 44, P.sun) + chipA(t, MK("ywater") - .05, 1520, 860, "WATER", 44, "#fff", "#1F6FB0") + chipA(t, MK("yair") - .05, 1520, 960, "AIR", 44, "#fff", "#2F4F88")
    + say("y101", 1300, 200, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["basil", "pip", "momo", "sapling"], scene: "payoff", label: "WIDE (the payoff): the school garden: the soil bag folded shut and put aside; Basil waters the sapling (GLUG!), its crown turned to the sunshine; Pip and Momo watching", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["basil", "sapling"], scene: "payoff", label: "MEDIUM (the payoff): Basil at the sunlit sapling with his watering can: So THAT's how! Light, water and air. You make your own lunch, little tree!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (teacher, 1 Dec: the buddy who LEARNT the fact in
   the beat just before; the script's draft had Basil read all three): card 1 Momo (her pick was "from the water only": the leaf's green
   chlorophyll and the light are what she learns); card 2 Pip (r106 "so the food is made from water, air and light?": he asked it); card 3
   Basil (his pick, "it ate the soil", just put right). Cards 1 and 2 are read in two breaths (two voice lines, the second "<id>b"): the card
   is held whole and its words light across both lines. */
const MSC = [
  { sid: "m1s", id: "m101", id2: "m101b", who: "momo", disc: P.momo, keyAt: [5, 6, 8], bgc: "#2A5A3A", size: 54, others: ["pip", "basil"], set: "garden" },
  { sid: "m2s", id: "m102", id2: "m102b", cf: .85, who: "pip", disc: P.pip, keyAt: [7, 8, 9, 10, 11, 14, 15, 16], bgc: "#2A4A7A", size: 50, others: ["momo", "basil"], set: "stem" },
  { sid: "m3s", id: "m103", who: "basil", disc: P.basil, keyAt: [2, 3, 4, 5, 6, 9, 10, 11], bgc: "#6A3A2A", size: 52, others: ["pip", "momo"], set: "leafin" }];
const MSFOOT = "Primary 6 Science · Energy · Photosynthesis: photosynthesis";
// a card read in two breaths: its words (both voice lines) under one key, only while the card is drawn (never left in TL.lines)
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "garden" ? gdn(WIDEC, WIDEZ, WIDES) + gProps(WIDEC, WIDEZ, WIDES, t, { sap: { heap: 1 } }) : m.set === "stem" ? rideStem02(t, {}) : rideLeafIn603(t, { water: 1, sugar: 1 });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "ride", "answer"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP3 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if P6 EP1 adds one, replaces this local chip)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP3", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud603(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_photosynthesis", "hk_tiny_openings"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud603(t, 6, 0) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_carbon_dioxide", "hk_oxygen"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud603(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud603(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP3 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP3 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (the spelling comb P6 no. 3:
   chlorophyll, photosynthesis, tiny openings, carbon dioxide, oxygen), spelt the same. Each pops in the order first said: CHLOROPHYLL (z102,
   on the glowing leaf), PHOTOSYNTHESIS (z103, on the light rays), TINY OPENINGS (z104, on the underside), CARBON DIOXIDE and OXYGEN (z106, on
   the tiny opening close); the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop order. Each pops
   where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["CHLOROPHYLL", "kwchl", { at: [820, 960], size: 96 }], ["PHOTOSYNTHESIS", "kwphoto", { at: [1060, 250], size: 84 }], ["TINY OPENINGS", "kwtiny", { at: [860, 960], size: 90 }],
 ["CARBON DIOXIDE", "kwco2", { at: [960, 220], size: 84 }], ["OXYGEN", "kwox", { at: [960, 880], size: 100 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_chlorophyll", "hk_photosynthesis", "hk_tiny_openings", "hk_carbon_dioxide", "hk_oxygen");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...msCard(1, MK("card2") + .05), ...SH_SIDE(), ...SH_SPOT(), ...SH_ANSWER(), ...msCard(2, MK("card3") + .05), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
