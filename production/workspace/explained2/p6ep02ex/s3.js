// s3.js: P6 EP2 Explained: SIDE BY SIDE (two round panels, the wheat and the hen, joined by plain lines to DIRECTLY and INDIRECTLY; the wheat
// big, a straight line from the Sun red-traced: DIRECTLY, USES ITS LIGHT TO MAKE FOOD; the hen big, a two-step line Sun → wheat → hen
// red-traced: INDIRECTLY, EATS PLANTS, OR ANIMALS THAT ATE PLANTS; Momo: my egg ran on sunshine too! (a glowing egg); Pip: a fox too? (a fox);
// the Sun glowing over the field, the wheat and the hen (PRIMARY SOURCE pops)), SPOT THE MISTAKE (Basil's MY NOTES easel, THREE statements, the
// mistake on LINE 2: "The Sun gives the Earth light only."; SPOT THE MISTAKE? CROSS YOUR ARMS!; the arms-crossed ring (5 s, music at 10 %);
// "light only" struck through in red, "The Sun provides the Earth with heat and light." in green under it; Basil shy through the fix (his
// mouth still moves on his own line: no keepPose on a speaker); Pip reads the cream MARK SENTENCE strip; YOU +1, the buddies nothing on a
// buddy's mistake), THE ANSWER (card 3 lights: THE ANSWER; the two paths red-traced: SUN → WHEAT → TOAST, SUN → WHEAT → HEN → EGG; the plate
// with glowing lines running back to the Sun; the chain dimming link by link from the Sun end, then lit again; the score (YOU +1, Basil +1);
// Momo: breakfast runs on sunshine), THE PAYOFF (the breakfast room: the blinds snap up (SNAP!), sunshine pours in, Momo raises her toast to
// the window: "So THAT's how! ... Good morning, Sun!"), the MARK SENTENCE cards (2), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* fix pass (12 Dec, teacher: "no buddy ever frozen"): a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance (the lean
   eases one way and back) and a small nod-hop every 2-3 s at a time of its own. Spread into a stageCast's options: { ...idleBud602(t, 3, -2) } */
const idleBud602 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- side by side ---------------------------------------------------------------- */
// 31: two round panels on a cream ground: the wheat in the sunshine (left), the hen (right), joined by plain lines to DIRECTLY and INDIRECTLY
const wheatP = (t, x, y) => `<rect x="${x - 290}" y="${y - 290}" width="580" height="580" fill="#CFEAFF"/>` + sunGlow602(x - 240, y - 250, 70, t, { halo: .5 }) + `<path d="M${x - 290} ${y + 170} Q${x} ${y + 140} ${x + 290} ${y + 170} V${y + 290} H${x - 290}Z" fill="#D9A13A"/>` + TF(x + 40, y + 260, .55, wheat602(t, { lit: .6 }));
const henP = (t, x, y) => `<rect x="${x - 290}" y="${y - 290}" width="580" height="580" fill="#CFEAFF"/>` + sunGlow602(x - 240, y - 250, 70, t, { halo: .5 }) + `<path d="M${x - 290} ${y + 150} Q${x} ${y + 120} ${x + 290} ${y + 150} V${y + 290} H${x - 290}Z" fill="#9ED36A"/>` + TF(x - 20, y + 220, 1.35, hen602(t, { peck: henPeckAt602(t, .6), grains: 5 }));
function shotSide(t, o = {}) { return softGround("#FFF6E4", "#FFFFFF", 341) + roundPanel(500, 560, 290, wheatP(t, 500, 560), "#CFEAFF", "sw602") + roundPanel(1240, 560, 290, henP(t, 1240, 560), "#CFEAFF", "sh602")
    + (o.bare ? "" : chipA(t, MK("sside") - .1, 870, 160, "SIDE BY SIDE", 46, P.sun) + leadA(t, MK("sd1") - .1, 500, 860, 500, 920) + chipA(t, MK("sd1") - .1, 500, 960, "DIRECTLY", 48, "#fff", "#2E7A28")
      + leadA(t, MK("si1") - .1, 1240, 860, 1240, 920) + chipA(t, MK("si1") - .1, 1240, 960, "INDIRECTLY", 48, "#fff", "#8A3A1E")); }
// 32: the wheat big on a sky ground, a straight line from the Sun's glow to its leaf red-traced: DIRECTLY, USES ITS LIGHT TO MAKE FOOD
function shotSideWheat(t) { const r = clamp((t - MK("sdirect") + .1) / .8), W = { x: 1250, y: 1080, k: .95 }, lx = W.x - 200 * W.k, ly = W.y - 500 * W.k;
  return `<rect width="1920" height="1080" fill="#DDF0FF"/>` + sunGlow602(40, -40, 210, t, { halo: .8 }) + `<path d="M0 980 Q960 950 1920 990 V1080 H0Z" fill="#D9A13A"/>` + TF(W.x, W.y, W.k, wheat602(t, { lit: r, flow: clamp((t - MK("sfood") + .2) / .5) }))
    + LAB(redTrace(`M130 90 L${n2(lx)} ${n2(ly)}`, r, 9)) + chipA(t, MK("sdirect") - .1, 520, 640, "DIRECTLY", 54, "#fff", "#2E7A28") + chipA(t, MK("slight") - .1, 520, 780, "USES ITS LIGHT TO MAKE FOOD", 40, P.sun); }
// 33: the hen big on a meadow ground, a two-step line Sun → wheat → hen red-traced: INDIRECTLY, EATS PLANTS, OR ANIMALS THAT ATE PLANTS
// (10 Dec hold fix: the meadow rises to the middle of the frame, a far and a near green, so the cut from the wheat's sky-and-sand insert
// counts as a picture change; was a thin green strip under the same pale sky: hold_check found 10.5 s at 142.25-152.75)
function shotSideHen(t) { const r = clamp((t - MK("sindirect") + .1) / 1.2);
  return `<rect width="1920" height="1080" fill="#E2F4FF"/>` + sunGlow602(40, -40, 200, t, { halo: .8 }) + `<path d="M0 600 Q960 540 1920 610 V1080 H0Z" fill="#86C152"/><path d="M0 860 Q960 820 1920 870 V1080 H0Z" fill="#69A63E"/>` + TF(520, 1000, .48, wheat602(t, { lit: 1 })) + TF(1350, 1010, 1.7, hen602(t, { face: -1, peck: henPeckAt602(t, .5), grains: 5 }))
    + LAB(redTrace(`M125 85 L440 700 L1130 760`, r, 9)) + chipA(t, MK("sindirect") - .1, 860, 350, "INDIRECTLY", 54, "#fff", "#8A3A1E")
    + chipA(t, MK("splants") - .1, 860, 470, "EATS PLANTS", 44, P.sun) + chipA(t, MK("sate") - .1, 860, 590, "OR ANIMALS THAT ATE PLANTS", 38, "#fff", "#5A5470"); }
// 34 CU: Momo (my egg too!), the egg glowing in a round panel beside her (a warm ground)
function shotMomoEgg(t) { return softGround("#8A4A1E", "#A8603A", 381) + roundPanel(1300, 690, 250, `<rect x="1050" y="440" width="500" height="500" fill="#FFF1D6"/>` + sunGlow602(1110, 480, 60, t, { halo: .5 }) + TF(1300, 860, 1.25, egg602(1)) + `<circle cx="1300" cy="700" r="${n2(150 + 8 * Math.sin(t * 4))}" fill="#FFE27A" opacity=".25"/>`, "#FFF1D6", "me602")
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: [[0, "surprised"], [LA("s104") - .15, "sit"], [LB("s104") + .1, "cheer"]] }) + say("s104", 1000, 200, t, { maxW: 560 }); }
// 35 CU: Pip (a fox too?), a fox in a round panel beside him (a deep teal ground)
function shotPipFox(t) { return softGround("#0F4A5A", "#1E6A7A", 391) + roundPanel(560, 690, 250, `<rect x="310" y="440" width="500" height="500" fill="#E2F4FF"/><path d="M310 840 Q560 810 810 840 V940 H310Z" fill="#9ED36A"/>` + TF(600, 860, .95, fox602(t)), "#E2F4FF", "pf602")
    + stageCast("pip", 1340, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("s105") - .15, "sit"], [LB("s105") + .1, "thinking"]] }) + say("s105", 900, 200, t, { maxW: 560 }); }
// 36 WIDE: the Sun glowing over the field, the wheat and the hen (PRIMARY SOURCE pops): PRIMARY SOURCE OF ENERGY, FOR LIVING THINGS
function shotPrimary(t) { const c = [1100, 760], z = 1.25, sp = [1000, 640], C = stageCam(c, z, sp);
  return field(c, z, sp) + beams(t, 1) + stageFG(C, TF(1500, 1065, .85, wheat602(t, { lit: 1 })) + TF(1050, 1080, .75, hen602(t, { peck: henPeckAt602(t, .7), grains: 5 })))
    + chipA(t, MK("kwprimary") + 2.45, 700, 820, "PRIMARY SOURCE OF ENERGY", 44, P.sun) + chipA(t, MK("sliving") - .1, 700, 940, "FOR LIVING THINGS", 40, "#fff", "#2E7A28"); }
const SH_SIDE = () => [
  { t0: SCN.side.t0, kind: "INS", subj: ["side-panels"], scene: "side", label: "INSERT: side by side: the wheat and the hen in two round panels, joined by plain lines to DIRECTLY and INDIRECTLY", render: (t) => shotSide(t) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["wheat-direct"], scene: "side", label: "INSERT: the wheat, a straight line from the Sun red-traced: DIRECTLY, USES ITS LIGHT TO MAKE FOOD", render: (t) => shotSideWheat(t) + HUD(t) },
  { t0: gapCut("s102", "s103"), kind: "INS", subj: ["hen-indirect"], scene: "side", label: "INSERT: the hen, a two-step line Sun → wheat → hen red-traced: INDIRECTLY, EATS PLANTS, OR ANIMALS THAT ATE PLANTS", render: (t) => shotSideHen(t) + HUD(t) },
  { t0: gapCut("s103", "s104"), kind: "CU", subj: ["momo", "egg"], scene: "side", label: "CLOSE-UP: Momo: Ooh! So my egg ran on sunshine too! (the egg glowing in a round panel beside her)", render: (t) => shotMomoEgg(t) + HUD(t) },
  { t0: gapCut("s104", "s105"), kind: "CU", subj: ["pip", "fox"], scene: "side", label: "CLOSE-UP: Pip: Um... and a fox that eats the hen gets it indirectly too? (a fox in a round panel beside him)", render: (t) => shotPipFox(t) + HUD(t) },
  { t0: gapCut("s105", "s106"), kind: "WIDE", subj: ["field-sun", "wheat", "hen"], scene: "side", label: "WIDE: the Sun glowing over the field, the wheat and the hen (PRIMARY SOURCE pops): PRIMARY SOURCE OF ENERGY, FOR LIVING THINGS", render: (t) => shotPrimary(t) + HUD(t) },
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
// the wheat field soft behind the easel shots
const spotBG = (t, wx = 900) => stageBG("field602", [wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB602(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 800, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Plants get energy directly", "from the Sun."], ["2", "The Sun gives the Earth light only.", ""], ["3", "The Sun is the primary source", "of energy for living things."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM602}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#C2410C", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#C2410C"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the corrected line on a cream card (for Basil's close-up)
const fixedCard = () => { const f = FAM602, z = 40, row = (x, y, s, c = INK602, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const p0 = "The Sun gives the Earth ", w0 = "light only", xa = -520 + tw(p0, z, 700, f), xb = xa + tw(w0, z, 700, f);
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -140, p0) + row(xa, -140, w0, "#8E86A8") + row(xb, -140, ".")
    + `<path d="M${n2(xa - 6)} -152 H${n2(xb + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, -10, "The Sun provides the Earth", "#1F8A4C", 46) + row(-520, 60, "with heat and light.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES in the wheat field; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelB602(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (the Sun gives the Earth light only), then line 3 lit (the Sun is the primary source of energy for living things); Basil small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelB602(t, { lit: noteLit(t) })) + stageCast("basil", 1735, 1058, 300, t, { flip: true, look: -3, poses: [[0, "sit"]] })   /* fix pass 12 Dec: fully in frame */ + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: 'light only' struck through in red; 'The Sun provides the Earth with heat and light.' in green under it; Basil shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB602(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("basil", 1735, 1058, 300, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true }) + HUD(t) },
  { t0: gapCut("n104", "n105"), kind: "CU", subj: ["basil"], scene: "spot", label: "CLOSE-UP: Basil shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 471) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("basil", 640, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it (confident), Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelB602(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["directly", "indirectly", "sun", "energy"], 960, 6)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("momo", 1420, 900, 310, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("basil", 1740, 902, 320, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelB602(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("momo", 1360, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// 48: the two paths on a cream ground, red-traced as they are said: SUN → WHEAT → TOAST (directly); SUN → WHEAT → HEN → EGG (indirectly,
// from the grains). Every link left of the key-word shelf (top right)
// fix pass (12 Dec, audit): DIRECTLY sits on the Sun → wheat link (the wheat gets its energy straight from the Sun; the toast is made from
// the wheat), INDIRECTLY and FROM THE GRAINS on the wheat → hen link; every link is an arrow with a head, drawn only once both its cards
// are there; the red traces run ON the links; energy dots keep running along every link (never a still diagram)
const AP = { sun: [220, 560], wheat: [620, 560], toast: [1060, 330], hen: [1060, 800], egg: [1460, 800] };
function shotPaths(t) { const r1 = clamp((t - MK("atoast") + .1) / 1.4), r2 = clamp((t - MK("ahen") + .1) / 1.8), K = .62, tT = LA("a102"), tH = MK("ahen") - .2, tE = MK("ahen") + .2;
  const card = (k, tt) => t >= tt ? TF(AP[k][0], AP[k][1] + 6 * Math.sin(t * 1.6 + AP[k][0] * .01), K * spring(t, tt, .4), linkCard602(t, k)) : "";
  const tr = (segs, u) => { let s = "", L = segs.map(([a, b]) => Math.hypot(b[0] - a[0], b[1] - a[1])), tot = L.reduce((x, y) => x + y, 0), acc = 0;
    segs.forEach(([a, b], i) => { const v = clamp((u * tot - acc) / L[i]); acc += L[i]; if (v > 0) s += LAB(redTrace(`M${n2(a[0])} ${n2(a[1])} L${n2(b[0])} ${n2(b[1])}`, v, 9)); }); return s; };
  const sw = linkSeg602(AP.sun, AP.wheat), wt = linkSeg602(AP.wheat, AP.toast), wh = linkSeg602(AP.wheat, AP.hen), he = linkSeg602(AP.hen, AP.egg);
  return softGround("#FFF4E0", "#FFFFFF", 481) + linkArrowXY602(AP.sun, AP.wheat, { pulse: t })
    + (t >= tT + .2 ? linkArrowXY602(AP.wheat, AP.toast, { u: clamp((t - tT - .2) / .4), pulse: t + .3 }) : "") + (t >= tH + .2 ? linkArrowXY602(AP.wheat, AP.hen, { u: clamp((t - tH - .2) / .4), pulse: t + .6 }) : "")
    + (t >= tE + .2 ? linkArrowXY602(AP.hen, AP.egg, { u: clamp((t - tE - .2) / .4), pulse: t + .9 }) : "")
    + card("sun", SCN.answer.t0) + card("wheat", SCN.answer.t0) + card("toast", tT) + card("hen", tH) + card("egg", tE)
    + tr([sw, wt], r1) + tr([sw, wh, he], r2)
    + chipA(t, MK("adirect") - .1, 420, 420, "DIRECTLY", 44, "#fff", "#2E7A28") + chipA(t, MK("aindirect") - .1, 760, 800, "INDIRECTLY", 44, "#fff", "#8A3A1E") + chipA(t, MK("agrains") - .1, 760, 890, "FROM THE GRAINS", 36, P.sun); }
// 49: the breakfast plate on the table, glowing lines running back from the toast and the egg to the Sun's glow (top left)
function shotTraceBack(t) { const u = clamp((t - MK("atrace") - .1) / 1.6), dash = (x0, y0, x1, y1) => { const xe = lerp(x0, x1, u), ye = lerp(y0, y1, u);
    return u > 0 ? `<path d="M${x0} ${y0} L${n2(xe)} ${n2(ye)}" stroke="#FFE27A" stroke-width="26" stroke-linecap="round" opacity=".55"/><path d="M${x0} ${y0} L${n2(xe)} ${n2(ye)}" stroke="#FFB020" stroke-width="10" stroke-linecap="round" stroke-dasharray="26 18"/>` : ""; };
  return `<rect width="1920" height="1080" fill="#E6F2FF"/>` + sunGlow602(40, -40, 220, t, { halo: .9 }) + `<path d="M0 820 H1920 V1080 H0Z" fill="url(#e602Ging)"/><path d="M0 820 H1920" stroke="${P.ink}" stroke-width="6"/>`
    + dash(820, 760, 125, 95) + dash(1290, 700, 150, 85) + TF(860, 880, 1.6, plate602(1)) + TF(1300, 900, 1.35, egg602(1)) + chipA(t, MK("areach") - .1, 1000, 160, "BACK TO THE SUN", 50, P.sun); }
// 50: the chain dims link by link from the Sun end (a soft whoomp), then lights back up: SUN → WHEAT → GRAINS → EGG → BREAKFAST
const CHAIN602 = [["sun", "ad1", "SUN"], ["wheat", "ad2", "WHEAT"], ["grains", "ad3", "GRAINS"], ["egg", "ad4", "EGG"], ["toast", "ad5", "BREAKFAST"]];
function shotChainDim(t) { const back = clamp((t - LB("a104") - .1) / .4); let s = softGround("#2A2350", "#3A3270", 501);
  CHAIN602.forEach(([k, m, lab], i) => { const x = 220 + i * 330, d = clamp((t - MK(m) + .1) / .3) * (1 - back);
    if (i) s += linkArrow602(x - 230, 520, x - 100, { col: d > .5 ? "#8E86A8" : P.sun });
    s += TF(x, 520, .62, linkCard602(t, k, { dim: d, lab })); });
  return s + (back > 0 ? OP(back, `<rect width="1920" height="1080" fill="#FFE27A" opacity=".12"/>`) : "") + chipA(t, MK("ad5") - .1, 960, 880, "NO SUN, NO BREAKFAST", 52, P.sun); }
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: card 3 (both) lights up: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 3 ? 1.6 : 1), shine: (n) => n === 3 ? ((t - MK("a3") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  { t0: gapCut("a101", "a102"), kind: "INS", subj: ["paths"], scene: "answer", label: "INSERT: the two paths red-traced: SUN → WHEAT → TOAST (DIRECTLY); SUN → WHEAT → HEN → EGG (INDIRECTLY, FROM THE GRAINS)", render: (t) => shotPaths(t) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["plate-trace"], scene: "answer", label: "INSERT: the breakfast plate with glowing lines running back to the Sun's glow: BACK TO THE SUN", render: (t) => shotTraceBack(t) + HUD(t) },
  { t0: gapCut("a103", "a104"), kind: "INS", subj: ["chain-dim"], scene: "answer", label: "INSERT: the chain SUN → WHEAT → GRAINS → EGG → BREAKFAST dims link by link from the Sun end, then lights back up: NO SUN, NO BREAKFAST", render: (t) => shotChainDim(t) + HUD(t) },
  { t0: gapCut("a104", "a105"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("momo", 480, 1040, 390, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 860, 1040, 380, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, look: -3, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  { t0: gapCut("a105", "a106"), kind: "CU", subj: ["momo", "breakfast"], scene: "answer", label: "CLOSE-UP: Momo: Ooh! Breakfast runs on sunshine. Got it. (oops before her line; the plate under a soft glow in a round panel beside her)",
    render: (t) => softGround("#6A4A1E", "#8A643A", 541) + roundPanel(1300, 700, 250, `<rect x="1050" y="450" width="500" height="500" fill="#E6F2FF"/>` + sunGlow602(1090, 480, 70, t, { halo: .6 }) + TF(1250, 860, .95, plate602(1)) + TF(1440, 880, .8, egg602(1)), "#E6F2FF", "mb602")
      + stageCast("momo", 600, 1420, 1150, t, { look: 2, poses: [[0, "oops"], [LA("a106") - .15, "sit"], [LB("a106") + .15, "cheer"]] }) + say("a106", 1060, 190, t, { maxW: 600 }) + HUD(t) },
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same breakfast room (a cut): the blinds snap up (SNAP!), the sunshine pours in over the table; Pip and Basil at the ends of the table.
   Then the MEDIUM: Momo close behind her plate, the window bright behind her: "So THAT's how! The toast and the egg both go back to the Sun.
   Good morning, Sun!" and on "Good morning" she raises her toast to the window. The toast is held in her talking painting (the sit
   paintings), so her mouth moves; she faces the viewer (never the Sun's glow in the window corner). */
const OPEN = (t) => { const a = MK("yta") + .3; return { open: eo(clamp((t - a) / .35)), sun: clamp((t - a - .1) / .9) }; };
function shotPayWide(t) { const a = MK("yta") + .3;
  return roomWide(t, { K: OPEN(t), mo: { achieved: true, jump: [[a + .5, 10]] }, pp: [[0, "surprised"]], bp: [[0, "surprised"]] }) + sfxWord(t, a, 1250, 180, "SNAP!", { size: 64, d: 1.2, rot: -6 }) + LOGO(t); }
const LIFT = heldToast602({ lift: (t) => eio(clamp((t - MK("ymorning") + .5) / .6)) });
function shotPayoff(t) { const c = [1100, 640], z = 1.7, sp = [960, 620];
  return kitchen(t, c, z, sp, (W, k) => { const [x, y] = W(...SEAT); return stageCast("momo", x, y, 440 * k, t, { poses: [[0, "sit"]], look: 2, noreact: true, achieved: true, held: LIFT }); }, OPEN(t), { jarX: 625 })   /* the kaya jar slides in so its label is whole in this close framing (40 px margin) */
    + chipA(t, MK("yback") - .1, 1450, 430, "BACK TO THE SUN", 50, P.sun) + say("y101", 600, 210, t, { maxW: 640 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "breakfast"], scene: "payoff", label: "WIDE (the payoff): the breakfast room: the blinds snap up (SNAP!), sunshine pours in over the table; Momo with her toast, Pip and Basil at the ends of the table", away: 1, render: (t) => shotPayWide(t) },
  { t0: LA("y101") - .3, kind: "MED", subj: ["momo", "breakfast-sun"], scene: "payoff", label: "MEDIUM (the payoff): Momo behind her plate in the sunshine: So THAT's how! The toast and the egg both go back to the Sun. Good morning, Sun! (she raises her toast to the window)", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 2", the cream card with the yellow "✔ MARK SENTENCE" tab, the key words highlighted as read, the footer, "Write
   it this way in your exam."; the card flies in over a set (never the shot just before) while the reader pops big into the disc and says
   "Say it with me!", then the card alone, read by that buddy (lib.js markCard). The readers (the buddy who LEARNT the fact in the beat just
   before, the 1 Dec rule): card 1 Momo (o001 "No sunshine needed!": the Sun gives light AND heat, the room she ate in was dim); card 2 Pip
   (s105 "a fox that eats the hen gets it indirectly too?": Heart's "Yes! So the Sun is the primary source..." answers him). Card 2 (book 1.7)
   is one sentence read in two breaths (m102 + m102b, P5 EP12's pattern): the card held whole, a second shot cut in the gap between the breaths. */
const mergeLine602 = (a, b, id) => { const A = TL.lines[a], B = TL.lines[b]; TL.lines[id] = { ...A, text: A.text + " " + B.text, words: [...A.words, ...B.words], end: B.end, dur: +(B.end - A.t).toFixed(3) }; };
mergeLine602("m102", "m102b", "m102all");
const MSC = [
  { sid: "m1s", id: "m101", who: "momo", disc: P.momo, keyAt: [0, 1, 6, 7, 8], bgc: "#7A4A1E", size: 60, others: ["pip", "basil"], set: "rock" },
  { sid: "m2s", id: "m102all", who: "pip", disc: P.pip, keyAt: [4, 5, 6, 7, 13, 14, 15], bgc: "#2A4A7A", size: 52, others: ["momo", "basil"], set: "side", split: ["m102", "m102b"] }];
const MSFOOT = "Primary 6 Science · Energy · Photosynthesis: the Sun, our primary source of energy";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "rock" ? shotLizard(t, { bare: 1 }) : shotSide(t, { bare: 1 });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.split ? m.split[0] : m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 4, -2) }) : "") + HUD(t); }
// card 2's second half (cut in the gap between its two voiced lines): the card larger on a new ground, Pip small in his disc at the right, the
// other two at the right edge
function msShotB(t, i) { const m = MSC[i], R = TL.lines[m.id], t0 = gapCut(m.sid, m.split[0], .5);
  return `<rect width="1920" height="1080" fill="#14476A"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${160 + j * 330}" cy="${n2(500 + 300 * Math.cos(j * 1.7))}" r="${120 + 40 * (j % 3)}" fill="#fff"/>`).join("")}</g>`
    + `<circle cx="1660" cy="500" r="190" fill="${m.disc}"/><circle cx="1660" cy="500" r="190" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 1660, 670, 350, t, { flip: true, poses: [[0, "sit"]] })
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 120, y: 200, w: 1300, size: 56, footer: MSFOOT }))
    + LAB(T(800, 1000, "Write it this way in your exam.", 44, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + stageCast(m.others[0], 1560, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 2, -2) }) + stageCast(m.others[1], 1770, 1085, 260, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 5, -2) }) + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = TL.lines[m.id];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(markCard(t, { id: m.id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom", "side"];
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
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud602(t, 1) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 6) }) + logo(t) },
  { t0: gapCut("uk_heat", "hk_directly"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud602(t, 2) }) + stageCast("basil", 1590, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 7) }) + logo(t) },
  { t0: gapCut("uk_indirectly", "hk_primary_source"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud602(t, 3, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 8, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud602(t, 5, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 962, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  /* + the level tag (P6 EP2) beside the logo, as the thumbnail's P6 chip: the end card says which level and episode this is */
  levelEnd602(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
function levelEnd602(sh) { const r = sh.render, t0 = sh.t0;
  return { ...sh, render: (t) => r(t) + OP(clamp((t - t0 - .2) / .3), tpill(470, 80, "P6 EP2", 30, "#fff", INK602, { w: 800 })) }; }
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (TheOneApp spelling list: light, heat,
   directly, indirectly, primary source), spelt the same. Each pops in the order first said: LIGHT and HEAT (z102, the sunlit field, two spots),
   DIRECTLY (z106, the line from the Sun to the wheat), INDIRECTLY (z107, the hen at the field's edge), PRIMARY SOURCE (s106, the Sun over the
   field; said as "primary source of energy"); the read-along (script.py KEYWORDS) is in the same order; KWLINE lists the read lines in the pop
   order. Each pops where the shot keeps a space free (o.at), never over a face, never in the shelf corner, with the chime. */
[["LIGHT", "kwlight", { at: [1180, 300], size: 100 }], ["HEAT", "kwheat", { at: [1180, 560], size: 100 }], ["DIRECTLY", "kwdirect", { at: [640, 800], size: 96 }],
 ["INDIRECTLY", "kwindirect", { at: [620, 330], size: 90 }], ["PRIMARY SOURCE", "kwprimary", { at: [820, 380], size: 80 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_light", "hk_heat", "hk_directly", "hk_indirectly", "hk_primary_source");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_SIDE(), ...msCard(1, MK("card2") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
