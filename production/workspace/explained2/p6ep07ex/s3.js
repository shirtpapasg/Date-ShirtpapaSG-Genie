// s3.js: P6 EP7 Explained: SIDE BY SIDE (the fenced, empty orchard, the trio behind the fence: two durians of the same mass, 8 m and 2 m up;
// Basil's guess (only chemical: it is food: GREY); a stalk snapping: the dotted fall path (no real fall); Pip (it would fall: kinetic
// energy); Momo (stored from being up high); a durian on the ground (0 m); Pip (it needs height); Basil answers his own question (position);
// GRAVITATIONAL pops; card 3 (Basil)), THE SAND TEST (trays of soft sand; Pip's guess (the same: GREY); the orchard empty, the trio behind the
// fence; both durians drop (THUD!); the dents in cross-section: 4 cm and 1 cm; Pip: the higher, the more), THE SAME HEIGHT (1000 g and 2000 g,
// one level line; Momo's guess (the same: GREY); the bars, the 2000 g one twice as tall, red-traced; mass matters as well), SPOT THE MISTAKE
// (Momo's MY NOTES, line 2 "A durian high up on its tree has gravitational energy." (a word missing); the ring; Pip spots it, Basil finds
// POTENTIAL by comparing the names, Pip says the fixed line; Pip reads the mark sentence; Momo names the kind; YOU +1), THE ANSWER (Pip changes
// his pick; card 3 lights; the still toy, its spring glowing, the two bars: no kinetic energy yet), LETTING GO (the toy let go: the elastic bar
// falls as the kinetic bar rises, WHIRR!; Basil's guess (it stays in the spring: GREY); ENERGY CONVERSION; the falling durian in an inset;
// potential energy in Momo's words; YOU +1, Momo +1), THE PAYOFF (the void deck: "Ready... go!": the toy zooms off across the floor, away from
// everyone), the MARK SENTENCE cards (3), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance and a small nod-hop every 2-3 s */
const idleBud606 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- the orchard ---------------------------------------------------------------- */
// the orchard (BG.orchard707) through a camera, its props (world) through the same camera; the trio stand OUTSIDE the low fence (world x < 520),
// well back from the tree (its trunk at x 1380): nobody is ever inside the fence or under the tree
const orch = (t, c, z, sp, o = {}, bgo = {}) => stageBG("orchard707", c, z, sp, bgo) + stageFG(stageCam(c, z, sp), orchardProps707(t, o));
const ORW = [[960, 540], 1, [960, 540]];
function orchWide(t, o = {}) { const P0 = (x, y) => W2S(...ORW, x, y);
  return orch(t, ...ORW, o.p || {}) + stageCast("pip", ...P0(205, 1066), 260, t, { poses: o.pp || [[0, "thinking"]], look: 3, ...(o.po || {}) })
    + stageCast("momo", ...P0(335, 1064), 270, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) })
    + stageCast("basil", ...P0(465, 1062), 280, t, { poses: o.bp || [[0, "arms_crossed"]], look: 3, ...(o.bo || {}) }); }
// the close: the two durians and the tree, no one in frame (the fence at the far left)
const ORC = [[1300, 560], 1.15, [1060, 560]];
const orchClose = (t, o = {}) => orch(t, ...ORC, o);
const t0s = (id) => LA(id) - .3;
const durPic = (o = {}, c = [1400, 500], z = .62) => fullPic((t) => orchClose(t, o), c[0], c[1], z);
function shotDents(t) { const a = gapCut("s104e", "s104f"); return `<rect width="1920" height="1080" fill="#FFF6E6"/>` + TF(192, 40, .8, dents707(t, { u: clamp((t - a - .2) / 1) }))
  + stageCast("basil", 200, 1075, 340, t, { look: 3, poses: [[0, "thinking"], [LA("s104f") - .15, "pointing"], [LB("s104f") + .1, "arms_crossed"]] })
  + chipS(t, MK("sfour") - .1, 560, 130, "HIGH: 4 cm", 44, "#fff", TRACE_RED) + chipS(t, MK("slow") - .1, 1160, 130, "LOW: ONLY 1 cm", 44, "#fff", "#2F6FD6") + say("s104f", 960, 260, t, { maxW: 640 }); }
const massPic = (o) => fullPic((t) => massPair707(t, o), 900, 560, .85);
const SH_SIDE = () => [
  { t0: SCN.side_durian.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "orchard"], scene: "side_durian", label: "WIDE: a fenced, empty orchard; the trio well back behind the fence: two durians of the same mass, red-traced, 8 m and 2 m up: SAME MASS: WHAT IS DIFFERENT?",
    render: (t) => orchWide(t, { p: { trace: clamp((t - MK("sside")) / .8), lines: clamp((t - MK("sdiff")) / .5) } }) + chipA(t, MK("ssame") - .1, 1000, 120, "THE SAME MASS", 46, "#fff", "#D9452B") + askChip(t, MK("sdiff") - .1, 960, 240, "WHAT IS DIFFERENT?") + HUD(t) },
  CU("s101", "s101b", "momo", "heights", "the two durians", { scene: "side_durian", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 801, pic: durPic({ trace: 1, lines: 1 }), pbg: "#CFEAFF", pre: "surprised", post: "cheer", over: chipOver2(["sspiky", "SPIKY FRUITS!", 46, P.sun], ["seight", "ONE 8 m HIGH, ONE ONLY 2 m", 40, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("s101b", "s102"), kind: "INS", subj: ["durians"], scene: "side_durian", label: "INSERT: the two durians close (8 m and 2 m), rocking gently: THEY ARE NOT MOVING. WHAT STORED ENERGY COULD THEY HAVE?", render: (t) => orchClose(t, { lines: 1 }) + askChip(t, MK("scould") - .1, 760, 1000, "NOT MOVING: WHAT STORED ENERGY COULD THEY HAVE?", 40) + HUD(t) },
  CU("s102", "s102b", "basil", "chem-only-guess", "a durian", { scene: "side_durian", g0: "#123A2C", g1: "#1E5A44", seed: 803, pic: objPic(() => durian707(120), "#E6F4D8", 1), pre: "arms_crossed", post: "arms_crossed", over: chipOver("sfood", "ONLY CHEMICAL: IT IS FOOD?", 42, "#fff", GREY) }),
  { t0: gapCut("s102b", "s102c"), kind: "INS", subj: ["stalk"], scene: "side_durian", label: "INSERT: the high durian on its stalk, ringed: WHAT IF A STALK SNAPPED?", render: (t) => orchClose(t, { lines: 1, trace: clamp((t - MK("sstalk") + .1) / .5) }) + askChip(t, MK("sstalk") - .1, 760, 1000, "IS THAT ALL? WHAT IF A STALK SNAPPED?") + HUD(t) },
  CU("s102c", "s102d", "pip", "would-fall", "the dotted fall path", { scene: "side_durian", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 805, pic: durPic({ path: 1 }, [1200, 520], .66), pbg: "#CFEAFF", pre: "thinking", post: "surprised", over: chipOver2(["sfall", "IT WOULD FALL", 44, "#fff", "#2B2147"], ["ske", "MOVING: KINETIC ENERGY!", 42, P.sun]) }),
  { t0: gapCut("s102d", "s102e"), kind: "INS", subj: ["fall-path"], scene: "side_durian", label: "INSERT: the dotted path a falling durian would take (no real fall; nobody under the tree): NOBODY PUSHES IT. WHERE DOES THAT ENERGY COME FROM?", render: (t) => orchClose(t, { lines: 1, path: clamp((t - LA("s102e")) / .6) }) + askChip(t, MK("snobody") - .1, 760, 1000, "NOBODY PUSHES IT: WHERE DOES THE ENERGY COME FROM?", 38) + HUD(t) },
  CU("s102e", "s102f", "momo", "up-high", "the high durian glowing", { scene: "side_durian", g0: "#5A2A5A", g1: "#7A3E7A", seed: 807, pic: durPic({ glowHi: 1 }, [1150, 300], .5), pbg: "#CFEAFF", pre: "thinking", post: "cheer", over: chipOver2(["shigh", "FROM BEING UP HIGH!", 44, P.sun], ["sstored", "STORED, JUST WAITING", 42, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("s102f", "s102g"), kind: "INS", subj: ["ground-durian"], scene: "side_durian", label: "INSERT: a third durian lying on the ground: 0 m: AND A DURIAN ON THE GROUND?", render: (t) => orchClose(t, { lines: 1, ground: 1 }) + askChip(t, MK("sground") - .1, 760, 120, "AND A DURIAN LYING ON THE GROUND?") + HUD(t) },
  CU("s102g", "s102h", "pip", "needs-height", "the durian on the ground", { scene: "side_durian", side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 809, pic: durPic({ ground: 1 }, [980, 900], .62), pbg: "#CFEAFF", pre: "thinking", post: "cheer", over: chipOver2(["slower", "IT CANNOT FALL ANY LOWER", 40, "#fff", "#2B2147"], ["sheight", "IT NEEDS HEIGHT ABOVE THE GROUND!", 36, P.sun]) }),
  CU("s102h", "s103", "basil", "position-answer", "his question card", { scene: "side_durian", g0: "#26324A", g1: "#34425E", seed: 811, pic: fullPic((t) => shotHoldQ(t), 960, 540, .55), pbg: "#2A1E5A", pre: "thinking", post: "surprised", over: chipOver("spos", "BEING UP HIGH = POSITION!", 42, P.sun) }),
  { t0: gapCut("s103", "s103b"), kind: "INS", subj: ["durians-grav"], scene: "side_durian", label: "INSERT: the two durians up on the tree, glowing (GRAVITATIONAL pops)", render: (t) => orchClose(t, { lines: 1, glowHi: .8, glowLo: .5 }) + HUD(t) },
];
/* ---------------------------------------------------------------- the sand test ---------------------------------------------------------------- */
const DROP0 = () => MK("sdrop") + .1;
const SH_SAND = () => [
  { t0: SCN.sand_durian.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "sand-trays"], scene: "sand_durian", label: "WIDE: the same orchard, a tray of soft sand under each durian; the trio behind the fence: WHICH HAS MORE GRAVITATIONAL POTENTIAL ENERGY?",
    render: (t) => orchWide(t, { p: { trays: 1, lines: 1 } }) + askChip(t, MK("swhich") - .1, 820, 120, "WHICH HAS MORE GRAVITATIONAL POTENTIAL ENERGY?", 36) + HUD(t) },
  CU("s104", "s104b", "pip", "same-guess", "the two durians", { scene: "sand_durian", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 821, pic: durPic({ trays: 1, lines: 1 }), pbg: "#CFEAFF", pre: "thinking", post: "thinking", over: chipOver("smass", "THE SAME? THE SAME MASS", 44, "#fff", GREY) }),
  { t0: gapCut("s104b", "s104c"), kind: "WIDE", subj: ["pip", "momo", "basil", "fence"], scene: "sand_durian", label: "WIDE: the orchard empty, the trio well back behind the fence: THE ORCHARD IS EMPTY, WE STAY BEHIND THE FENCE",
    render: (t) => orchWide(t, { p: { trays: 1 }, pp: [[0, "surprised"]], mp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + chipA(t, MK("sempty") - .1, 980, 120, "THE ORCHARD IS EMPTY", 44, "#fff", "#1F8A4C") + chipA(t, MK("sfence") - .1, 980, 240, "WE STAY BEHIND THE FENCE", 44, P.sun) + HUD(t) },
  CU("s104c", "s104d", "momo", "stand-back", "the high durian", { scene: "sand_durian", g0: "#5A1E36", g1: "#7A2E4E", seed: 823, pic: durPic({ trays: 1 }, [1150, 400], .6), pbg: "#CFEAFF", pre: "surprised", post: "surprised", over: chipOver("sback", "STAND WELL BACK!", 48, "#fff", TRACE_RED) }),
  { t0: gapCut("s104d", "s104e"), kind: "INS", subj: ["drop"], scene: "sand_durian", label: "INSERT: the empty orchard: both durians drop into the soft sand in slow motion (THUD!), the sand puffs up: WHICH DENT IS DEEPER?",
    render: (t) => orchClose(t, { trays: 1, drop: (t - DROP0()) / 1.0 }) + askChip(t, MK("sdent") - .1, 760, 120, "WHICH DENT IS DEEPER?") + sfxWord(t, DROP0() + .5, 1460, 790, "THUD!", { size: 70, d: .9, rot: 6 }) + sfxWord(t, DROP0() + 1, 880, 760, "THUD!", { size: 90, d: 1, rot: -6 }) + HUD(t) },
  { t0: gapCut("s104e", "s104f"), kind: "MED", subj: ["basil", "dents"], scene: "sand_durian", label: "MEDIUM: the dents in cross-section, measured: 4 cm (from 8 m) and 1 cm (from 2 m); Basil reads them", render: (t) => shotDents(t) + HUD(t) },
  CU("s104f", "s104g", "pip", "higher-more", "the two dents", { scene: "sand_durian", side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 825, pic: fullPic((t) => dents707(t), 960, 640, .8), pbg: "#FFF6E6", pre: "surprised", post: "cheer", over: chipOver2(["shigher", "THE HIGHER IT IS", 44, "#fff", "#2F6FD6"], ["smore", "THE MORE GRAVITATIONAL POTENTIAL ENERGY!", 30, P.sun]) }),
];
const SH_MASS = () => [
  { t0: SCN.mass_durian.t0, kind: "INS", subj: ["mass-pair"], scene: "mass_durian", label: "INSERT: two durians at the same height, one level line; one bigger: SAME HEIGHT, ONE BIGGER?",
    render: (t) => massPair707(t, {}) + askChip(t, MK("sbigger") - .1, 820, 120, "THE SAME HEIGHT, BUT ONE IS BIGGER?") + HUD(t) },
  CU("s105", "s105b", "momo", "same-guess", "the two durians", { scene: "mass_durian", side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 831, pic: massPic({}), pbg: "#E2F6EA", pre: "cheer", post: "cheer", over: chipOver(LA("s105b") + .3, "SAME HEIGHT, SO THE SAME ENERGY?", 38, "#fff", GREY) }),
  { t0: gapCut("s105b", "s105c"), kind: "INS", subj: ["mass-bars"], scene: "mass_durian", label: "INSERT: the masses (1000 g, 2000 g), then the two GRAVITATIONAL POTENTIAL ENERGY bars rise, the 2000 g one twice as tall, red-traced",
    render: (t) => massPair707(t, { masses: clamp((t - MK("smasses") + .1) / .4), bars: clamp((t - MK("sbars") + .1) / .7), trace: clamp((t - MK("sbars") - .6) / .4) }) + HUD(t) },
  CU("s105c", "s105d", "basil", "taller-bar", "the bars", { scene: "mass_durian", g0: "#123A2C", g1: "#1E5A44", seed: 833, pic: massPic({ masses: 1, bars: 1, trace: 1 }), pbg: "#E2F6EA", pre: "thinking", post: "arms_crossed", over: chipOver2(["sthousand", "2000 g", 50, "#fff", "#D9452B"], ["staller", "THE TALLER BAR", 44, P.sun]) }),
  CU("s105d", "s105e", "momo", "mass-matters", "the bars", { scene: "mass_durian", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 835, pic: massPic({ masses: 1, bars: 1 }), pbg: "#E2F6EA", pre: "surprised", post: "cheer", over: chipOver2(["smatters", "MASS MATTERS AS WELL!", 44, P.sun], [LB("s105e") - 2.2, "MORE MASS, MORE GRAVITATIONAL POTENTIAL ENERGY", 28, "#fff", "#2B2147"]) }),
];
/* ---------------------------------------------------------------- spot the mistake: Momo's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .9), fix: clamp((t - MK("fixw") + .1) / 1.3) });
const spotBG = (t, wx = 900) => deck([wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelM707(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 800, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "A stretched rubber band has elastic", "potential energy."], ["2", "A durian high up on its tree has", "gravitational energy."], ["3", "A battery stores chemical potential", "energy."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM606}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#E36A12", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150 + (i === 2 ? 20 : 0);
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#E36A12"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("momo", 250, 1080, 300, t, { look: 2, poses: [[0, "oops"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// the three names side by side (Basil compares them): line 2 is missing POTENTIAL
const namesCard = (t, o = {}) => { const row = (y, a, b, c, miss) => T(-430, y, a, 46, P.ink, { a: "start" }) + (miss ? `<rect x="${-430 + tw(a + " ", 46, 700) - 4}" y="${y - 40}" width="230" height="52" rx="10" fill="none" stroke="${TRACE_RED}" stroke-width="5" stroke-dasharray="12 8"/>` + (o.fix ? T(-430 + tw(a + " ", 46, 700) + 110, y, "potential", 44, "#1F8A4C") : T(-430 + tw(a + " ", 46, 700) + 110, y, "?", 46, TRACE_RED))
    : T(-430 + tw(a + " ", 46, 700), y, b, 46, "#2F6FD6", { a: "start" })) + T(-430 + tw(a + " ", 46, 700) + (miss ? 240 : tw(b + " ", 46, 700)), y, c, 46, P.ink, { a: "start" });
  return `<g filter="url(#drop)"><rect x="-480" y="-200" width="960" height="400" rx="26" fill="#FFFDF6"/></g>` + row(-90, "elastic", "potential", "energy") + row(10, "gravitational", "", "energy", 1) + row(110, "chemical", "potential", "energy"); };
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "momo"], scene: "spot", label: "INSERT (Momo the host): Momo beside her easel MY NOTES in the void deck; line 1 lights as she reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelM707(t, { lit: noteLit(t) })) + stageCast("momo", 430, 1350, 800, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "momo"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a durian high up on its tree has gravitational energy), then line 3 lit (a battery stores chemical potential energy); Momo small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelM707(t, { lit: noteLit(t) })) + stageCast("momo", 1735, 1058, 290, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 8, -3) }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Momo small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-fix", "pip"], scene: "spot", label: "INSERT: the easel close: line 2's 'gravitational energy' ringed in red, a caret between the words; Pip at the side: Um... line two! A word is missing!", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM707(t, { strike: fixState(t).strike, fix: 0 })) + stageCast("pip", 1735, 1058, 300, t, { flip: true, look: -3, poses: act("n104", "thinking", "pointing") }) + say("n104", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n104", "n104b"), kind: "INS", subj: ["names"], scene: "spot", label: "INSERT: the three names side by side: elastic potential energy, gravitational ___ energy, chemical potential energy: COMPARE THE THREE NAMES", away: 1,
    render: (t) => softGround("#26324A", "#34425E", 841) + TF(960, 560, 1.2, namesCard(t)) + askChip(t, MK("nnames") - .1, 960, 140, "COMPARE THE THREE NAMES: WHICH WORD IS IT?") + HUD(t) },
  CU("n104b", "n104c", "basil", "potential", "the three names", { scene: "spot", g0: "#2A2A6A", g1: "#3E3E8A", seed: 843, pic: objPic((t) => TF(0, 0, .5, namesCard(t, { fix: t >= MK("npot") })), "#26324A", 1), pre: "thinking", post: "arms_crossed", over: chipOver2(["npot", "POTENTIAL!", 50, P.sun], ["nfull", "ALWAYS SAY THE FULL NAME", 40, "#fff", "#1F8A4C"]) }),
  { t0: gapCut("n104c", "n104d"), kind: "INS", subj: ["easel-fixed-pip"], scene: "spot", label: "INSERT: the easel close: 'potential' written in green into line 2; Pip at the side says the fixed line", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM707(t, { strike: 1, fix: fixState(t).fix })) + stageCast("pip", 1735, 1058, 300, t, { flip: true, look: -3, poses: act("n104d", "thinking", "cheer") }) + say("n104d", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  { t0: gapCut("n104d", "n105"), kind: "CU", subj: ["momo"], scene: "spot", label: "CLOSE-UP: Momo shy (oops before and after her line), the full name beside her",
    render: (t) => softGround("#5A1E36", "#7A2E4E", 431) + LAB(TF(1400, 740, .8, namesCard(t, { fix: 1 }))) + stageCast("momo", 620, 1430, 1150, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n105b"), kind: "INS", subj: ["easel-fixed"], scene: "spot", label: "INSERT: the corrected easel: PIP, CAN YOU READ THE MARK SENTENCE?", away: 1, render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelM707(t, { strike: 1, fix: 1 })) + askChip(t, MK("nread") - .1, 960, 120, "PIP, CAN YOU READ THE MARK SENTENCE?") + HUD(t) },
  { t0: gapCut("n105b", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Pip reads it, Basil arms crossed, Momo shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelM707(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["higher", "above", "ground", "more", "potential", "energy"], 960, 8)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 310, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 4, -3) }) + stageCast("momo", 1740, 902, 300, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 6, -3) })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n106b"), kind: "INS", subj: ["three-kinds"], scene: "spot", label: "INSERT: three kinds of potential energy, a picture each: ELASTIC (the band), GRAVITATIONAL (the durian up high), CHEMICAL (the battery): WHICH KIND IS THAT, MOMO?", away: 1,
    render: (t) => { const P3 = [[480, "ELASTIC", (t) => TF(-210, 120, 1, bench707(t, { pull: 1 }))], [960, "GRAVITATIONAL", (t) => `<path d="M-200 -120 H120" stroke="#7A5434" stroke-width="22" stroke-linecap="round"/>` + TF(0, -10, 1, durian707(70))], [1440, "CHEMICAL", () => TF(0, 0, .8, battery707({}))]];
      return softGround("#FFF3DC", "#FFFFFF", 845) + P3.map(([x, lab, f], i) => roundPanel(x, 520, 220, `<rect x="${x - 220}" y="300" width="440" height="440" fill="#EAF2FB"/>` + TF(x, 540, .8, f(t)), "#EAF2FB", "tk" + i) + chipA(t, -1, x, 800, lab, 40, i === 1 ? P.sun : "#fff", i === 1 ? P.ink : "#2B2147")).join("")
        + askChip(t, MK("nkind") - .1, 960, 150, "WHICH KIND OF POTENTIAL ENERGY IS THAT?") + HUD(t); } },
  CU("n106b", "n106c", "momo", "grav-full", "the durian up high", { scene: "spot", side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 847, pic: objPic(() => `<path d="M-220 -150 H160" stroke="#7A5434" stroke-width="24" stroke-linecap="round"/>` + TF(0, -20, 1, durian707(90)), "#CFEAFF", 1), pre: "oops", post: "oops", over: chipOver2(["ngrav", "GRAVITATIONAL POTENTIAL ENERGY", 38, P.sun], [LB("n106c") - 1.4, "THE FULL NAME!", 44, "#fff", "#1F8A4C"]) }),
  { t0: gapCut("n106c", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Momo still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelM707(t, { strike: 1, fix: 1 })) + stageCast("momo", 760, 1040, 390, t, { poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 2, 3) }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 5, -3) }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 7, -3) })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const card3Pic = objPic((t) => TF(0, 0, .75, cardPic707(t, 3)), "#EAF6DC", 1);
const stillToy = (t, o = {}) => floor707(t, { go: null, glow: o.glow === undefined ? .7 + .3 * Math.sin(t * 3) : o.glow });
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-answer"], scene: "answer", label: "INSERT: the answer: the three cards: SO, WHAT ENERGY DOES THE WOUND-UP TOY HAVE?", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) }) + HUD(t) },
  CU("a101", "a101b", "pip", "change-answer", "card 3", { scene: "answer", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 851, pic: card3Pic, pbg: "#EAF6DC", pre: "thinking", post: "cheer", over: chipOver("achange", "I CHANGE MY ANSWER: ELASTIC POTENTIAL ENERGY!", 30, P.sun) }),
  { t0: gapCut("a101b", "a101c"), kind: "INS", subj: ["cards-answer-lit"], scene: "answer", label: "INSERT: card 3 (elastic potential energy) lights up: NUMBER THREE: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 3 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 3 ? ["THE ANSWER", MK("a3") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 3 ? 1.6 : 1), shine: (n) => n === 3 ? ((t - MK("a3") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  { t0: gapCut("a101c", "a102"), kind: "INS", subj: ["still-toy"], scene: "answer", label: "INSERT: the still toy on a clear floor, its spring glowing through the clear back; the two bars: ELASTIC POTENTIAL full, KINETIC empty: WHERE IS THAT ENERGY?", away: 1,
    render: (t) => stillToy(t) + askChip(t, MK("awhere") - .1, 660, 160, "THE STILL TOY: WHERE IS THAT ENERGY?") + HUD(t) },
  CU("a102", "a102b", "basil", "in-spring", "the wound spring", { scene: "answer", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 853, pic: springPic(1), pbg: "#E8F6FF", pre: "thinking", post: "arms_crossed", over: chipOver2(["aspring", "STORED IN THE WOUND SPRING", 40, P.sun], ["ayet", "NO KINETIC ENERGY YET: IT IS STILL", 34, "#fff", "#2B2147"]) }),
];
/* ---------------------------------------------------------------- letting go ---------------------------------------------------------------- */
const LGO = () => MK("alet") + .25;
const loopGo = (t, per = 3.4) => t - (((t % per) + per) % per) + .4;
const floorPic = fullPic((t) => floor707(t, { go: loopGo(t) }), 1000, 600, .6);
const loosePic = objPic((t) => TF(0, 0, 1, spiral707(170, 1 - .8 * clamp(((t * .5) % 1.3)), { rot: -300 * clamp(((t * .5) % 1.3)) })), "#E8F6FF", 1);
const durInset = objPic((t) => TF(0, 0, .62, durFall707(t, { loop: 1 })), "#CFEAFF", 1);
function shotConv(t) { return softGround("#1A2350", "#2A3570", 861) + chipA(t, -1, 520, 560, "ELASTIC POTENTIAL ENERGY", 46, "#fff", "#6A4FB8") + `<path d="M890 560 H1080" stroke="${P.sun}" stroke-width="16" stroke-linecap="round"/><path d="M1060 530 L1100 560 L1060 590" stroke="${P.sun}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
  + chipA(t, -1, 1420, 560, "KINETIC ENERGY", 46, P.sun) + chipA(t, MK("aconv") - .1, 960, 300, "ENERGY CONVERSION", 64, "#fff", "#1F8A4C") + TF(960, 860, .55, toy707(t, { rot: t * 600, wind: .3 })); }
function shotOwnWords(t) { const P3 = [[480, (t) => TF(0, 30, 1, spiral707(150, 1, { glow: .5 + .3 * Math.sin(t * 3) }))], [960, (t) => `<path d="M-200 -120 H120" stroke="#7A5434" stroke-width="22" stroke-linecap="round"/>` + TF(0, -10, 1, durian707(70, { glow: .5 }))], [1440, () => TF(0, 0, .8, battery707({ glow: .6 }))]];
  return softGround("#2A1E5A", "#3E2E7A", 871) + P3.map(([x, f], i) => roundPanel(x, 560, 230, `<rect x="${x - 230}" y="330" width="460" height="460" fill="#F4F8FF"/>` + TF(x, 580, .8, f(t)), "#F4F8FF", "ow" + i)).join("")
    + askChip(t, MK("awords") - .1, 960, 150, "WHAT IS POTENTIAL ENERGY, IN YOUR OWN WORDS?"); }
const SH_LETGO = () => [
  { t0: SCN.letgo_toy.t0, kind: "INS", subj: ["floor", "toy"], scene: "letgo_toy", label: "INSERT: a long clear floor: the still toy, its spring showing; the two bars: WHAT WILL HAPPEN TO THAT STORED ENERGY WHEN WE LET GO?",
    render: (t) => stillToy(t, { glow: .4 }) + PAW(420 - 40 * 1.25, 900 - 196 * 1.25, 1) + askChip(t, MK("ahappen") - .1, 660, 160, "WHEN WE LET GO?") + HUD(t) },
  CU("a103", "a103b", "basil", "stays-guess", "the wound spring", { scene: "letgo_toy", g0: "#26324A", g1: "#34425E", seed: 861, pic: springPic(0), pbg: "#E8F6FF", pre: "arms_crossed", post: "arms_crossed", over: chipOver("astays", "IT STAYS IN THE SPRING?", 44, "#fff", GREY) }),
  { t0: gapCut("a103b", "a103c"), kind: "INS", subj: ["let-go"], scene: "letgo_toy", label: "INSERT: THE TEST: a paw lets go: the toy rolls off (WHIRR!), the spring loosens, the ELASTIC POTENTIAL bar falls as the KINETIC bar rises",
    render: (t) => floor707(t, { go: LGO() }) + (t < LGO() ? PAW(420 - 40 * 1.25, 900 - 196 * 1.25, 1) : "") + chipA(t, MK("abars") - .1, 1500, 160, "WATCH BOTH BARS", 44, "#fff", "#2F6FD6") + sfxWord(t, LGO() + .1, 760, 560, "WHIRR!", { size: 84, d: 1.2, rot: -6 }) + HUD(t) },
  CU("a103c", "a103d", "momo", "down-up", "the two bars", { scene: "letgo_toy", side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 863, pic: floorPic, pbg: "#EAF2FB", pre: "surprised", post: "cheer", over: chipOver2(["adown", "ELASTIC POTENTIAL ENERGY: DOWN", 36, "#fff", "#6A4FB8"], ["aup", "KINETIC ENERGY: UP!", 42, P.sun]) }),
  CU("a103d", "a103e", "basil", "comes-loose", "the spring loosening", { scene: "letgo_toy", g0: "#123A2C", g1: "#1E5A44", seed: 865, pic: loosePic, pbg: "#E8F6FF", pre: "thinking", post: "thinking", over: chipOver("aloose", "THE SPRING COMES LOOSE", 44, "#fff", "#2B2147") }),
  CU("a103e", "a103f", "pip", "changes-into", "the toy rolling", { scene: "letgo_toy", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 867, pic: floorPic, pbg: "#EAF2FB", pre: "thinking", post: "cheer", over: chipOver2(["achanges", "THE STORED ENERGY CHANGES", 38, "#fff", "#2F6FD6"], ["ake", "INTO KINETIC ENERGY!", 42, P.sun]) }),
  { t0: gapCut("a103f", "a103g"), kind: "INS", subj: ["conversion"], scene: "letgo_toy", label: "INSERT: ELASTIC POTENTIAL ENERGY -> KINETIC ENERGY: ENERGY CONVERSION", away: 1, render: (t) => shotConv(t) + HUD(t) },
  { t0: gapCut("a103g", "a103h"), kind: "INS", subj: ["durian-inset"], scene: "letgo_toy", label: "INSERT: an inset: a durian falling in the empty fenced orchard, its two bars changing the same way: WHAT ABOUT THE FALLING DURIAN?", away: 1,
    render: (t) => softGround("#E2F6EA", "#FFFFFF", 869) + roundPanel(960, 560, 360, `<rect x="600" y="200" width="720" height="720" fill="#CFEAFF"/>` + TF(960, 560, .85, durFall707(t, { loop: 1 })), "#CFEAFF", "di1") + askChip(t, MK("afalling") - .1, 960, 120, "WHAT ABOUT THE FALLING DURIAN?") + HUD(t) },
  CU("a103h", "a103i", "basil", "grav-to-ke", "the durian falling", { scene: "letgo_toy", side: "R", g0: "#26324A", g1: "#34425E", seed: 871, pic: durInset, pbg: "#CFEAFF", pre: "thinking", post: "arms_crossed", over: chipOver2(["agrav", "GRAV. POTENTIAL ENERGY", 36, "#fff", "#2F6FD6"], ["afalls", "CHANGES INTO KINETIC ENERGY", 30, P.sun]) }),
  { t0: gapCut("a103i", "a104"), kind: "INS", subj: ["own-words"], scene: "letgo_toy", label: "INSERT: the spring, the durian up high and the battery, glowing: WHAT IS POTENTIAL ENERGY, IN YOUR OWN WORDS?", away: 1, render: (t) => shotOwnWords(t) + HUD(t) },
  CU("a104", "a104b", "momo", "stored-waits", "the spring glowing", { scene: "letgo_toy", g0: "#5A1E36", g1: "#7A2E4E", seed: 873, pic: springPic(1), pbg: "#E8F6FF", pre: "thinking", post: "cheer", over: chipOver2(["astored", "STORED ENERGY!", 48, P.sun], ["awaits", "IT WAITS UNTIL SOMETHING LETS IT GO", 34, "#fff", "#2B2147"]) }),
  { t0: gapCut("a104b", "a105"), kind: "WIDE", subj: ["score", "momo"], scene: "letgo_toy", label: "WIDE: the score: YOU +1, Momo +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], ...idleBud606(t, 3, 3) }) + stageCast("momo", 860, 1040, 390, t, { achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], ...idleBud606(t, 9, -3) }) + coin(t, MK("coin"), 860, 420) + HUD(t) },
  CU("a105", "a106", "pip", "full-of-energy", "the still toy", { scene: "letgo_toy", side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 875, pic: toyPic2({ glow: .8 }), pre: "thinking", post: "cheer", over: chipOver(LA("a106") + .4, "STILL, BUT FULL OF ENERGY", 42, P.sun) }),
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same void deck, the same toy (a cut): Pip holds it close ("...Ready... go!"); then the WIDE: Basil and Momo behind Pip at the left, and on
   "go!" (the mark yta) the toy leaves his paw and zooms off across the clear floor to the right (WHIRR!), away from everyone. */
const PYC = [860, 900], PYZ = 1.6, PYS = [820, 700];
function shotPayHold(t) { const [x, y] = W2S(PYC, PYZ, PYS, ...PIPW7);
  return deck(PYC, PYZ, PYS, { blur: 2 }) + stageCast("pip", x, y, 350 * PYZ, t, { look: 3, poses: [[0, "pointing"], [LA("y101") - .15, "sit"], [MK("ygo"), "cheer"]] }) + toyAt(PYC, PYZ, PYS, t, { key: 540, glow: .6 + .3 * Math.sin(t * 3), tremble: t >= MK("yready") ? 1 : 0 })
    + PAW(...W2S(PYC, PYZ, PYS, TOYW[0] - 40 * TOYK, TOYW[1] - 196 * TOYK), PYZ * TOYK) + chipA(t, MK("yela") - .1, 1420, 430, "ELASTIC POTENTIAL ENERGY", 42, P.sun) + chipA(t, MK("yspring") - .1, 1420, 550, "WAITING IN THE SPRING", 40, "#fff", "#2F6FD6") + say("y101", 1300, 150, t, { maxW: 640 }) + LOGO(t); }
const payX = (t) => { const g = Math.max(0, t - MK("yta")); return TOYW[0] + 500 * g + 420 * g * g; };
function shotPayWide(t) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w), a = MK("yta"), x = payX(t), u = t > a ? 1 : 0;
  return deck(WIDEC, WIDEZ, WIDES) + stageCast("momo", ...P0([170, 1018]), 340, t, { look: 3 + 4 * clamp((t - a) / 1.2), poses: [[0, "surprised"], [a + .5, "cheer"]], jump: [[a + .6, 12]] })
    + stageCast("basil", ...P0([450, 1012]), 350, t, { look: 3 + 4 * clamp((t - a - .1) / 1.2), poses: [[0, "thinking"], [a + .7, "surprised"]] })
    + stageCast("pip", ...P0([760, 1016]), 330, t, { look: 3, achieved: true, poses: [[0, "cheer"]], jump: [[a + .3, 14]] })
    + (x < 2150 ? toyAt(WIDEC, WIDEZ, WIDES, t, { x, rot: (x - TOYW[0]) * 1.6, wind: 1 - .8 * clamp((t - a) / 2), srot: -300 * clamp((t - a) / 2) }) : "")
    + (u && x < 2100 ? [0, 1, 2].map((i) => `<path d="M${n2(x - 180 - i * 18)} ${TOYW[1] - 40 - i * 34} h-120" stroke="#9AA6B4" stroke-width="8" stroke-linecap="round"/>`).join("") : "")
    + sfxWord(t, a + .05, 1380, 640, "WHIRR!", { size: 90, d: 1.4, rot: -6 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff_toy.t0, kind: "INS", subj: ["pip", "toy"], scene: "payoff_toy", label: "INSERT (the payoff): the void deck: Pip holds his wound-up toy: So THAT's how! Elastic potential energy, waiting in the spring. Ready... go!", away: 1, render: (t) => shotPayHold(t) },
  { t0: MK("yta") - .04, kind: "WIDE", subj: ["pip", "momo", "basil", "toy-zoom"], scene: "payoff_toy", label: "WIDE (the payoff): on go! the toy leaves Pip's paw and zooms off across the clear floor (WHIRR!), away from everyone; Basil and Momo turn to follow it", away: 1, render: (t) => shotPayWide(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", the cream card with the yellow "✔ MARK SENTENCE" tab; all three read by Basil (the script): card 1 and card 3
   in two breaths (id2), the card held whole. */
const MSC = [
  { sid: "m1s", id: "m101", id2: "m101b", who: "basil", disc: P.basil, keyAt: [0, 1, 14, 16], bgc: "#2A4A7A", size: 52, others: ["pip", "momo"], set: "spring", cf: .9 },
  { sid: "m2s", id: "m102", who: "basil", disc: P.basil, keyAt: [7, 8, 9], bgc: "#2A5A3A", size: 54, others: ["pip", "momo"], set: "battery" },
  { sid: "m3s", id: "m103", id2: "m103b", who: "basil", disc: P.basil, keyAt: [1, 2, 10, 18, 19, 20], bgc: "#6A3A2A", size: 46, others: ["pip", "momo"], set: "orchard", cf: .9 }];
const MSFOOT = "Primary 6 Science · Energy · Energy Conversion: potential energy";
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "spring" ? shotSpring(t, { bare: 1, glow: 1 }) : m.set === "battery" ? inBattery707(t, { closed: 1, lit: 1 }) : orchClose(t, { lines: 1, glowHi: .6 });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["zoom_spring", "ride_battery", "side_durian"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP7 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if one is added, replaces this local chip, as in P6 EP1-EP3)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP7", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_potential_energy", "hk_elastic"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud606(t, 6, 0) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_gravitational", "hk_chemical_potential"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud606(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 962, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP7 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP7 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (KEYWORDS), spelt the same. Each pops
   where it is first said: KINETIC ENERGY (o004, Basil's guess), POTENTIAL ENERGY and ELASTIC (l104, l104b, the cards), CHEMICAL POTENTIAL
   (r103d, inside the battery), GRAVITATIONAL (s103b, the orchard); KWLINE lists the read lines in the POP order (KWLINE[i] = the read line of
   KW[i]); lib.js stands the pills in the order Heart reads them. Each pops where the shot keeps a space free (o.at), never over a face. */
[["KINETIC ENERGY", "kwke", { at: [1440, 1010], size: 76 }], ["POTENTIAL ENERGY", "kwpe", { at: [960, 940], size: 88 }], ["ELASTIC", "kwela", { at: [1340, 700], size: 100 }],
 ["CHEMICAL POTENTIAL", "kwchem", { at: [760, 560], size: 80 }], ["GRAVITATIONAL", "kwgrav", { at: [700, 990], size: 84 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_kinetic_energy", "hk_potential_energy", "hk_elastic", "hk_chemical_potential", "hk_gravitational");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_BENCH(), ...SH_RIDE(), ...msCard(1, MK("card2") + .05), ...SH_SIDE(), ...msCard(2, MK("card3") + .05), ...SH_SAND(), ...SH_MASS(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_LETGO(), ...SH_PAYOFF(), ...SH_END()]);
// every insert keeps its own chips clear of the key-word shelf: the shelf slides away on each INS shot (as on the MOVE and CARD shots)
for (const s of STAGE.shots) if (s.kind === "INS") s.away = 1;
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

