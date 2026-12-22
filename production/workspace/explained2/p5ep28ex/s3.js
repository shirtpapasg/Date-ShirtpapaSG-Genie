// s3.js: P5 EP28 Explained: SIDE BY SIDE: THE FIXES (four hazards, four empty boxes: wet hands: shake (still drops), a towel, dry hands
// (safety measure 1); frayed wires: tape? (the bare metal first) an electrician replaces it (2); too many plugs: another adaptor? (still one
// socket, the glow bigger) fewer plugs in each socket: the plugs spread out, the glow gone (3); the tank: a lid? (fresh water drips beside the
// socket) move the tank (4); four hazards, four fixes; Mark Sentence card 3), SPOT THE MISTAKE (Pip's MY NOTES, the mistake on LINE 2: "A TV
// that is switched on but not being used uses no electricity."; the ring; the TV's red light, the meter still counting; "uses no electricity."
// struck through, "still uses electricity." in green; Pip shy; Momo reads the MARK SENTENCE strip; YOU +1), THE ANSWER (card 3; cards 1 and 2
// are safe, smart habits; YOU +1 and Pip +1), SAFE HANDS (never poke a socket, never open an appliance; ASK AN ADULT; water and electricity
// don't mix), THE PAYOFF (Basil dries his paws and switches the TV off at the wall: the red light goes out), THE CLOSE (the last P5 episode),
// the KEY-WORD SHELF and the shot list.

/* ---------------------------------------------------------------- side by side: the fixes ---------------------------------------------------------------- */
const FIXTXT = [["DRY YOUR HANDS"], ["AN ELECTRICIAN", "REPLACES THE WIRES"], ["ONE PLUG", "IN EACH SOCKET"], ["KEEP WATER AWAY", "FROM SOCKETS"]];
const FIXAT = () => [MK("smeasure"), MK("s2"), MK("s3"), MK("s4")];
// the board: the four hazard pictures down the left, an arrow, a box each; each box fills (a green tick) at its "safety measure"
function fixBoard(t, o = {}) { const at = FIXAT(); let s = softGround("#FFF4E0", "#FFFFFF", 351);
  s += T(840, 180, "4 HAZARDS, 4 FIXES", 52, INK528, { ls: 3 });
  for (let i = 0; i < 4; i++) { const y = 310 + i * 196, d = clamp((t - at[i] + .1) / .35), lines = FIXTXT[i];
    s += TF(330, y, .78, hazIcon528(t, i, { safe: d > .5 })) + `<path d="M450 ${y} H560" stroke="${INK528}" stroke-width="10" stroke-linecap="round"/><path d="M546 ${y - 18} L572 ${y} L546 ${y + 18}" fill="none" stroke="${INK528}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`
      + `<rect x="600" y="${y - 76}" width="760" height="152" rx="24" fill="${d > .02 ? "#E8F6EC" : "#FFFFFF"}" stroke="${d > .02 ? GREEN : "#B9AFA0"}" stroke-width="7" stroke-dasharray="${d > .02 ? "0" : "22 14"}"/>`
      + (d > .02 ? OP(d, lines.map((l, j) => T(940, y + 18 + (j - (lines.length - 1) / 2) * 56, l, lines.length > 1 ? 44 : 52, GREEN, { ls: 1 })).join("")) + tick528(1290, y, .78, d) : ""); }
  return s; }
// the wet hands, shaken: the hand drawn by itself, jittering while Momo shakes them, drops flying off
function shakeSet(t) { const a = LA("s103"), b = LB("s103"), on = t > a && t < b + .2 ? 1 : 0, [wx, wy] = WET528.wrist, [sx, sy] = WET528.sock;
  let s = wetBG528() + cordW528(`M${sx} ${sy + 130} V700 Q${sx} 752 ${sx - 60} 756 L${sx - 620} 760`, 20) + TF(sx, sy, 1.3, sock528({}) + plugIn528({}));
  s += TF(wx + on * 22 * Math.sin(t * 40), wy + on * 16 * Math.cos(t * 33), WET528.k, hand528(t, { wet: 1, sleeve: "#E27A9A" }));
  if (on) for (let i = 0; i < 8; i++) { const u = ((t - a) * 1.4 + hash(i, 3)) % 1, ang = -1.2 + 2.2 * hash(i, 9); s += drop528(wx + 330 + Math.cos(ang) * 260 * u, wy - 60 + Math.sin(ang) * 220 * u + 200 * u * u, 1.2, 1 - u); }
  return s + sfxWord(t, a + .3, 760, 260, "SHAKE, SHAKE!", { size: 64, d: 2.0, rot: -6 }); }
// the dry hand and the towel
const dryIns = (t) => wetSet528(t, { dry: clamp((t - MK("sdry") + .1) / .8) }) + TF(560, 900, 1.1, towel528(t, { wipe: t < MK("sdry") + 1 })) + tick528(760, 300, 1.1, clamp((t - MK("smeasure") + .1) / .3));
const sideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "fixes", ...o });
const boardIns = (prev, id, label) => ({ t0: gapCut(prev, id), kind: "INS", subj: ["fix-board"], scene: "fixes", label, render: (t) => fixBoard(t) + HUD(t) });
// the third-adaptor picture: a ghost adaptor (dashed) stacked on top; the glow bigger
const ghostAdaptor = (t, a) => OP(a * (.7 + .3 * Math.sin(t * 4)), `<rect x="${LD528.s[0] - 70}" y="${LD528.s[1] - 520}" width="140" height="150" rx="16" fill="#fff" stroke="${INK528}" stroke-width="7" stroke-dasharray="18 12"/>` + T(LD528.s[0] + 120, LD528.s[1] - 420, "+1?", 56, "#7A3FB8"));
const SH_FIX = () => [
  { t0: SCN.fixes.t0, kind: "INS", subj: ["fix-board"], scene: "fixes", label: "INSERT: side by side: the four hazards down the left, four empty boxes: HOW DO WE MAKE EACH ONE SAFE?",
    render: (t) => fixBoard(t) + askChip(t, LA("s101") + 4.2, 960, 1020, "HOW DO WE MAKE EACH ONE SAFE?", 40) + HUD(t) },
  { t0: gapCut("s101", "s102"), kind: "INS", subj: ["wet-shake"], scene: "fixes", label: "INSERT: the wet hands again: WHAT SHOULD WE DO? Momo shakes them (SHAKE, SHAKE!): the drops fly",
    render: (t) => shakeSet(t) + askChip(t, LA("s102") + 1.0, 1200, 960, "WHAT SHOULD WE DO?") + HUD(t) },
  sideCU("s102", "s103", "momo", "shake-guess", "the wet hands", { side: "R", g0: "#14304A", g1: "#22486A", seed: 951, pic: fullPic(shakeSet, 700, 540, .9), pre: "cheer", post: "cheer", over: chipOver(LA("s103") + .6, "SHAKE THEM?", 48, "#fff", GREY) }),
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["wet-fingers"], scene: "fixes", label: "INSERT: the fingers close: drops still on them: WHAT DO YOU SEE?",
    render: (t) => fullPic((u) => wetSet528(u, {}), 560, 520, 2.0)(t, 960, 540, 1080 / 2.3) + askChip(t, LA("s104") + 1.2, 960, 980, "LOOK AT THE FINGERS NOW") + HUD(t) },
  sideCU("s104", "s105", "pip", "still-wet", "the fingers, still dripping", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 953, pic: fullPic((u) => wetSet528(u, {}), 680, 520, .9), pre: "thinking", post: "surprised", over: chipOver("sdrops", "STILL WET!", 50, "#fff", "#2F6FD6") }),
  sideCU("s105", "s106", "basil", "towel", "a towel", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 955, pic: objPic((u) => towel528(u, { wipe: 1 }), "#FFF4F6", 1.4), pbg: "#FFF4F6", pre: "thinking", post: "arms_crossed", over: chipOver("stowel", "USE A TOWEL", 48, P.sun) }),
  { t0: gapCut("s106", "s107"), kind: "INS", subj: ["dry-hands"], scene: "fixes", label: "INSERT: the hands dried on the towel: no drops; a green tick: SAFETY MEASURE 1",
    render: (t) => dryIns(t) + chipA(t, MK("smeasure") - .1, 960, 160, "SAFETY MEASURE 1", 50, "#fff", GREEN) + HUD(t) },
  sideCU("s107", "s108", "basil", "tape-guess", "the frayed cord", { g0: "#3A2A1A", g1: "#5A4028", seed: 957, pic: fullPic((u) => cordSet528(u, { dnt: 1 }), 960, 700, 2.0), pre: "arms_crossed", post: "arms_crossed", over: chipOver(LA("s108") + .5, "WRAP IT IN TAPE?", 46, "#fff", GREY) }),
  { t0: gapCut("s108", "s109"), kind: "INS", subj: ["tape-touch"], scene: "fixes", label: "INSERT: the frayed cord, tape held over it; the bare metal ringed in red (DO NOT TOUCH): WHAT WOULD YOUR PAWS TOUCH FIRST?",
    render: (t) => cordSet528(t, { dnt: 1, tape: 1, ring: clamp((t - LA("s109") - .6) / .5) }) + askChip(t, LA("s109") + .8, 960, 980, "WHAT WOULD YOUR PAWS TOUCH FIRST?", 40) + HUD(t) },
  sideCU("s109", "s110", "pip", "bare-first", "the bare metal", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 959, pic: fullPic((u) => cordSet528(u, { metal: 1, dnt: 1 }), 960, 700, 2.2), pre: "surprised", post: "surprised", over: chipOver("sbare", "THE BARE METAL!", 48, "#fff", "#C2183A") }),
  sideCU("s110", "s111", "momo", "electrician", "an electrician", { g0: "#1A2350", g1: "#2A3570", seed: 961, pic: objPic((u) => TF(0, 200, .9, elec528(u, { cord: 1 })), "#E8F0FF", 1), pbg: "#E8F0FF", pre: "pointing", post: "cheer", over: chipOver("selec", "GET AN ELECTRICIAN", 46, P.sun) }),
  { t0: gapCut("s111", "s112"), kind: "INS", subj: ["new-cord", "basil"], scene: "fixes", label: "INSERT (Basil hosts): the electrician fits a new cord, the tear gone; a green tick: SAFETY MEASURE 2. Basil: An electrician. Not me. Noted.",
    render: (t) => withHost(t, cordSet528(t, { newCord: 1 }) + TF(1280, 960, .9, elec528(t, { cord: 1 })) + tick528(960, 420, 1, 1), "basil", "s112", 220, 1100, 420, { pre: "thinking", post: "arms_crossed", bx: 760, by: 200 }) + HUD(t) },
  boardIns("s112", "s113", "INSERT: the board: two boxes filled (DRY YOUR HANDS; AN ELECTRICIAN REPLACES THE WIRES): WHAT ABOUT TOO MANY PLUGS?"),
  sideCU("s113", "s114", "momo", "adaptor-guess", "the stacked adaptors", { side: "R", g0: "#5A2A10", g1: "#7A3E1E", seed: 963, pic: fullPic((u) => loadSet528(u, { n: 5, on: 5, glow: .5 }), 1000, 470, 1.4), pre: "cheer", post: "cheer", over: chipOver(LA("s114") + .4, "ANOTHER ADAPTOR?", 46, "#fff", GREY) }),
  { t0: gapCut("s114", "s115"), kind: "INS", subj: ["third-adaptor"], scene: "fixes", label: "INSERT: let's picture it: a third adaptor (dashed) on the stack; STILL ONE WALL SOCKET; the warm-orange glow bigger",
    render: (t) => { const g = clamp((t - MK("sglow") + .1) / .6); return loadSet528(t, { n: 5, on: 5, glow: .5 + .5 * g }) + ghostAdaptor(t, clamp((t - MK("spict") + .1) / .4)) + askChip(t, MK("ssock") - .1, 1560, 960, "HOW MANY WALL SOCKETS?") + chipA(t, MK("sone") - .1, 520, 960, "STILL ONE SOCKET", 46, "#fff", "#C2183A") + HUD(t); } },
  sideCU("s115", "s116", "basil", "still-one", "the stack, the glow bigger", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 965, pic: fullPic((u) => loadSet528(u, { n: 5, on: 5, glow: 1 }) + ghostAdaptor(u, 1), 1000, 420, 1.2), pre: "thinking", post: "arms_crossed", over: chipOver("sglow", "THE GLOW IS BIGGER", 44, "#fff", "#C2410C") }),
  sideCU("s116", "s117", "pip", "fewer", "three sockets, one plug each", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 967, pic: fullPic((u) => spread528(u), 960, 600, .9), pre: "thinking", post: "cheer", over: chipOver("sfewer", "FEWER PLUGS IN EACH SOCKET", 38, P.sun) }),
  { t0: gapCut("s117", "s118"), kind: "INS", subj: ["plugs-spread"], scene: "fixes", label: "INSERT: the plugs spread out: three wall sockets, one plug each; the glow gone: WHAT HAPPENS TO THE GLOW?",
    render: (t) => { const u = clamp((t - MK("sspread") + .1) / .8); return (u < 1 ? OP(1 - u, loadSet528(t, { n: 5, on: 5, glow: 1 })) : "") + OP(u, spread528(t)) + askChip(t, MK("sglow2") - .1, 960, 160, "WHAT HAPPENS TO THE GLOW?") + HUD(t); } },
  sideCU("s118", "s119", "momo", "glow-gone", "one plug in each socket", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 969, pic: fullPic((u) => spread528(u), 960, 600, .9), pre: "surprised", post: "cheer", over: chipOver("sgone", "THE GLOW IS GONE!", 46, P.sun) }),
  boardIns("s119", "s120", "INSERT: the board: three boxes filled (ONE PLUG IN EACH SOCKET): AND THE FISH TANK?"),
  sideCU("s120", "s121", "pip", "lid-guess", "the tank", { side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 971, pic: fullPic((u) => tankSet528(u, { lid: 1 }), 1000, 560, .9), pre: "thinking", post: "thinking", over: chipOver(LA("s121") + .6, "A LID?", 50, "#fff", GREY) }),
  { t0: gapCut("s121", "s122"), kind: "INS", subj: ["tank-lid-pour"], scene: "fixes", label: "INSERT: the lid on the tank; a jug adds fresh water: drips run down the outside, beside the socket: WHAT DO YOU SEE?",
    render: (t) => tankSet528(t, { lid: 1, pour: MK("sfresh") }) + askChip(t, LA("s122") + 3.2, 1500, 960, "WHAT DO YOU SEE?") + HUD(t) },
  sideCU("s122", "s123", "momo", "drips", "the drips beside the socket", { g0: "#5A1E36", g1: "#7A2E4E", seed: 973, pic: fullPic((u) => tankSet528(u, { lid: 1, pour: MK("sfresh") }), 1150, 560, 1.3), pre: "surprised", post: "surprised", over: chipOver("sdrips", "DRIPS BY THE SOCKET!", 44, "#fff", "#2F6FD6") }),
  sideCU("s123", "s124", "basil", "move-tank", "the tank moved away from the socket", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 975, pic: fullPic((u) => tankSet528(u, { moved: clamp((u - MK("smove")) / 1.2) }), 900, 560, .7), pre: "thinking", post: "arms_crossed", over: chipOver("saway", "MOVE THE TANK AWAY", 44, P.sun) }),
  { t0: gapCut("s124", "s125"), kind: "INS", subj: ["fix-board-full"], scene: "fixes", label: "INSERT: the board: all four boxes filled, four green ticks: SAFETY MEASURE 4",
    render: (t) => fixBoard(t) + HUD(t) },
  sideCU("s125", "s126", "momo", "four-fixes", "the four safe pictures", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 977, pic: objPic((u) => [0, 1, 2, 3].map((i) => TF(-110 + 220 * (i % 2), -110 + 220 * Math.floor(i / 2), .9, hazIcon528(u, i, { safe: 1 }))).join(""), "#EAF6EC", 1), pbg: "#EAF6EC", pre: "cheer", post: "cheer", over: chipOver("sfixes", "4 HAZARDS, 4 FIXES!", 46, P.sun) }),
  sideCU("s126", "s127", "pip", "with-care", "the four safe pictures", { side: "R", g0: "#1A2350", g1: "#2A3570", seed: 979, pic: objPic((u) => [0, 1, 2, 3].map((i) => TF(-110 + 220 * (i % 2), -110 + 220 * Math.floor(i / 2), .9, hazIcon528(u, i, { safe: 1 }))).join(""), "#EAF6EC", 1), pbg: "#EAF6EC", pre: "thinking", post: "cheer", over: chipOver("scare", "HANDLE IT WITH CARE", 44, "#fff", GREEN) }),
];

/* ---------------------------------------------------------------- spot the mistake: Pip's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .45), fix: clamp((t - MK("fixw") + .1) / 1.3) });
const spotBG = (t, wx = 900) => stageBG("vdv2", [wx, 640], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelP528(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 820, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM528}" font-weight="700" font-size="38" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1160" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#6A3FB8", { a: "start", ls: 4 })
    + NOTES528.map(([a, b], i) => { const y = 340 + i * 150;
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#6A3FB8"/>` + T(108, y + 13, String(i + 1), 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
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
const fixedCard = () => { const f = FAM528, z = 40, row = (x, y, s, c = INK528, zz = z) => `<text x="${x}" y="${y}" font-family="${f}" font-weight="700" font-size="${zz}" fill="${c}" xml:space="preserve">${esc(s)}</text>`;
  const l1 = "A TV on standby", l2 = "uses no electricity.";
  return `<g filter="url(#drop)"><rect x="-570" y="-250" width="1140" height="500" rx="24" fill="#FFFDF6"/></g>` + row(-520, -150, l1) + row(-520, -96, l2, "#8E86A8")
    + `<path d="M-526 -108 H${n2(-520 + tw(l2, z, 700, f) + 6)}" stroke="${TRACE_RED}" stroke-width="8" stroke-linecap="round"/>`
    + row(-520, 10, "A TV on standby", "#1F8A4C", 46) + row(-520, 80, "still uses electricity.", "#1F8A4C", 46) + T(470, 180, "✔", 64, "#1F8A4C"); };
// the TV on standby, its wall switch, the meter beside it (counting slowly while the red light is on; it stops when the switch goes off)
const tvOff = () => MK("nwall") + .2;
const tvMeterN = (t) => 3 + .25 * clamp((Math.min(t, tvOff()) - SCN.spot.t0) / 30) * 4;
function tvMeter(t, o = {}) { const off = o.off && t >= tvOff();
  return softGround("#2A2250", "#3E3470", 481) + `<rect y="820" width="1920" height="260" fill="#5A4A6A"/>` + TF(620, 820, 1.35, tv528(t, { standby: off ? 0 : 1 }))
    + TF(1110, 500, .7, sock528({ off }) + plugIn528({ col: "#3A3550", cord: "M0 60 V200 Q0 260 -80 260 H-260" })) + (o.meter ? TF(1500, 640, .7, meter528(t, { n: tvMeterN(t) })) : "")
    + (o.ring ? LAB(redTrace(ringTrace(620 + 170 * 1.35, 820 - 35 * 1.35, 60), clamp(o.ring), 8)) : ""); }
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "pip"], scene: "spot", label: "INSERT (Pip the host): Pip beside his easel MY NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1180, 1150, .66, easelP528(t, { lit: noteLit(t) })) + stageCast("pip", 410, 1350, 780, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 lit (a TV that is switched on but not being used uses no electricity), then line 3 (get an electrician to replace frayed wires); Pip small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y, EZ.k, easelP528(t, { lit: noteLit(t) })) + stageCast("pip", 1770, 1092, 290, t, { flip: true, look: -3, poses: [[0, "sit"]] }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Pip small, shy", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["tv-standby", "basil"], scene: "spot", label: "INSERT (Basil hosts: Line two. Nobody is using the TV, but its red light is on.): the TV on standby, its red light ringed; its wall switch",
    render: (t) => withHost(t, tvMeter(t, { ring: (t - MK("nred") + .1) / .5 }), "basil", "n104", 1580, 1090, 420, { pre: "pointing", post: "thinking", flip: true, bx: 820, by: 190 }) + HUD(t) },
  { t0: gapCut("n104", "n104b"), kind: "INS", subj: ["tv-meter"], scene: "spot", label: "INSERT: the TV on standby and the meter beside it, still counting: WHAT DO YOU NOTICE?",
    render: (t) => TF(-575, -110, 1.3, tvMeter(t, { meter: 1 })) + askChip(t, LA("n104b") + 1.6, 960, 160, "WHAT DO YOU NOTICE?") + HUD(t) },
  { t0: gapCut("n104b", "n104c"), kind: "INS", subj: ["easel-fix", "momo", "pip"], scene: "spot", label: "INSERT (Momo hosts: It's still counting! The TV still uses electricity!): 'uses no electricity.' struck through in red; 'still uses electricity.' in green under it; Pip shy at the side", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelP528(t, { lit: [0, 0, 0], ...fixState(t) })) + stageCast("pip", 1770, 1080, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + host("momo", 150, 1092, 300, t, "n104c", "pointing", "cheer") + say("n104c", 640, 150, t, { maxW: 700, size: 38 })
      + (t >= MK("fixw") + 1.0 ? sfxWord(t, MK("fixw") + 1.0, 1500, 420, "SCRIBBLE!", { size: 52, d: 1.0, rot: 6 }) : "") + HUD(t) },
  { t0: gapCut("n104c", "n104d"), kind: "INS", subj: ["tv-switch"], scene: "spot", label: "INSERT: the TV, its wall switch and the meter: SO HOW COULD WE STOP THAT? (then the switch goes off: the red light out, the meter stops)",
    render: (t) => tvMeter(t, { meter: 1, off: 1 }) + askChip(t, LA("n104d") + .4, 960, 160, "HOW COULD WE STOP THAT?") + HUD(t) },
  CU("n104d", "n104e", "momo", "switch-wall", "the wall switch going off", { scene: "spot", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 981, pic: fullPic((u) => tvMeter(u, { off: 1 }), 900, 600, 1.1), pre: "thinking", post: "cheer", over: chipOver("nwall", "SWITCH OFF AT THE WALL", 42, P.sun) }),
  CU("n104e", "n104f", "basil", "remote-standby", "the remote", { scene: "spot", g0: "#3A2A1A", g1: "#5A4028", seed: 983, pic: objPic(() => TF(0, 0, 1.6, remote528()), "#FFF4E0", 1), pbg: "#FFF4E0", pre: "thinking", post: "thinking", over: chipOver("nstandby", "THE REMOTE: ONLY STANDBY", 40, "#fff", GREY) }),
  { t0: gapCut("n104f", "n105"), kind: "CU", subj: ["pip", "fixed-line"], scene: "spot", label: "CLOSE-UP: Pip shy (oops before and after his line; his talking painting while he speaks), the corrected line beside him",
    render: (t) => softGround("#1E4A3A", "#2E6A54", 491) + LAB(TF(1400, 740, .8, fixedCard())) + stageCast("pip", 640, 1430, 1100, t, { look: 2, poses: [[0, "oops"], [LA("n105") - .15, "sit"], [LB("n105") + .1, "oops"]] }) + say("n105", 900, 190, t, { maxW: 560 }) + HUD(t) },
  { t0: gapCut("n105", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the easel, the MARK SENTENCE strip; Momo reads it (confident), Basil arms crossed, Pip shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelP528(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["conserve", "electricity"], 960, 8)
      + stageCast("momo", 230, 900, 310, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("basil", 1420, 900, 320, t, { flip: true, look: -3, poses: [[0, "arms_crossed"]] }) + stageCast("pip", 1740, 902, 290, t, { flip: true, look: -3, poses: [[0, "oops"]], keepPose: true })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Pip still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelP528(t, { strike: 1, fix: 1 })) + stageCast("pip", 760, 1040, 370, t, { poses: [[0, "oops"]], look: 3, keepPose: true }) + stageCast("momo", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + stageCast("basil", 1370, 1040, 400, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];

/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
const bigCard = (t, n, o = {}) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + TF(960, 560, 1.45, x2fixCard(t, n, o));
const ansCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "answer", ...o });
const cardPicO = (n, st) => objPic((u) => TF(0, 0, .5, x2fixCard(u, n, { stamp: st })), "#FFF4E6", 1);
const SH_ANSWER = () => [
  { t0: SCN.answer.t0, kind: "INS", subj: ["cards-again"], scene: "answer", label: "INSERT: the three cards again: SO, WHICH ONE IS A HAZARD?",
    render: (t) => plainBackdrop({ c0: "#FFF4E6", c1: "#F2D3B0" }) + cards3(t, [480, 960, 1440], 560, .86) + stageQ(t, QTXT) + HUD(t) },
  ansCU("a101", "a102", "pip", "overloading", "card 3: five plugs, two adaptors", { g0: "#5A2A10", g1: "#7A3E1E", seed: 991, pic: cardPicO(3), pre: "thinking", post: "cheer", over: chipOver("aover", "THAT'S OVERLOADING!", 46, P.sun) }),
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["card3-answer"], scene: "answer", label: "INSERT: card 3 stamped THE HAZARD: the overloaded power strip",
    render: (t) => bigCard(t, 3, { glow: .8, stamp: ["THE HAZARD", MK("a3")] }) + HUD(t) },
  ansCU("a103", "a104", "momo", "unplug", "the overloaded socket", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 993, pic: fullPic((u) => loadSet528(u, { n: 5, on: 5, glow: .8 }), 1000, 470, 1.3), pre: "pointing", post: "cheer", over: chipOver("aunplug", "UNPLUG SOME!", 48, P.sun) }),
  { t0: gapCut("a104", "a105"), kind: "INS", subj: ["card1"], scene: "answer", label: "INSERT: card 1 (drying your hands): IS DRYING YOUR HANDS A HAZARD?",
    render: (t) => bigCard(t, 1, { stamp: ["SAFE HABIT", MK("afix")] }) + askChip(t, MK("a1") - .1, 960, 140, "IS DRYING YOUR HANDS A HAZARD?", 40) + HUD(t) },
  ansCU("a105", "a106", "momo", "backwards", "card 1", { g0: "#14304A", g1: "#22486A", seed: 995, pic: cardPicO(1, ["SAFE HABIT", -9]), pre: "surprised", post: "oops", over: chipOver("afix", "DRYING IS THE FIX!", 46, P.sun) }),
  { t0: gapCut("a106", "a107"), kind: "INS", subj: ["card2"], scene: "answer", label: "INSERT: card 2 (switching off at the wall): LOOK AT THE HAND, LOOK AT THE SWITCH",
    render: (t) => bigCard(t, 2, { stamp: ["SAFE HABIT", MK("asafe")] }) + chipA(t, MK("ahand") - .1, 520, 200, "THE HAND", 44, "#fff", "#2F6FD6") + chipA(t, MK("aswitch") - .1, 1400, 200, "THE SWITCH", 44, P.sun) + HUD(t) },
  ansCU("a107", "a108", "pip", "dry-hand", "card 2: a dry hand on the wall switch", { side: "R", g0: "#3A1E4A", g1: "#5A2E6A", seed: 997, pic: objPic((u) => TF(0, 0, .55, cardPic528(u, 2)), "#EEE6FA", 1), pbg: "#EEE6FA", pre: "thinking", post: "cheer", over: chipOver("aoff", "DRY HAND, TV OFF", 46, P.sun) }),
  ansCU("a108", "a109", "momo", "safe-habits", "cards 1 and 2, SAFE HABIT", { g0: "#123A2C", g1: "#1E5A44", seed: 999, pic: objPic((u) => TF(-105, 0, .34, x2fixCard(u, 1, { stamp: ["SAFE HABIT", -9] })) + TF(105, 0, .34, x2fixCard(u, 2, { stamp: ["SAFE HABIT", -9] })), "#FFF4E6", 1), pre: "cheer", post: "cheer", over: chipOver("ahabits", "SAFE, SMART HABITS", 44, "#fff", GREEN) }),
  { t0: gapCut("a109", "a110"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "answer", label: "WIDE: the score: YOU +1 and Pip +1 (card 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .5, { glow: (n) => n === 3 ? .8 : 0, stamp: (n) => n === 3 ? ["THE HAZARD", -9] : null })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, look: -3, achieved: true, poses: [[0, "sit"], [MK("coin") + .2, "cheer"]] })
      + coin(t, MK("coin") - .05, 700, 560, "+1", "you") + coin(t, MK("coin") + .2, 1440, 560, "+1", "Pip") + HUD(t) },
  ansCU("a110", "a111", "basil", "smart", "card 2: switching off at the wall", { side: "R", g0: "#1A2350", g1: "#2A3570", seed: 1001, pic: cardPicO(2, ["SAFE HABIT", -9]), pre: "thinking", post: "arms_crossed", over: chipOver(LA("a111") + 1.2, "SWITCH OFF AT THE WALL: SMART", 38, "#fff", GREEN) }),
];

/* ---------------------------------------------------------------- SAFE HANDS ---------------------------------------------------------------- */
const safeCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { scene: "safe", away: 1, ...o });
const shotSafe = (t) => softGround("#FFF4CC", "#FFFFFF", 533) + TF(900, 600, .85, safe528(t, { a: clamp((t - SCN.safe.t0 - .2) / .4), b: clamp((t - LA("f101") - 1.6) / .4) }));
const safePic = (side) => objPic((u) => TF(side * -260, 0, .55, safe528(u, {})), "#FFF4CC", 1);
const SH_SAFE = () => [
  { t0: SCN.safe.t0, kind: "INS", subj: ["safe-badge"], scene: "safe", label: "INSERT: the yellow SAFE HANDS badge: never poke anything into a socket; never open an appliance: WHAT MUST WE NEVER DO?",
    render: (t) => shotSafe(t) + askChip(t, LA("f101") + 2.2, 960, 1010, "WHAT MUST WE NEVER DO?") + HUD(t) },
  safeCU("f101", "f102", "pip", "never-poke", "the badge: a socket, crossed", { side: "R", g0: "#5A4A10", g1: "#7A6A1E", seed: 1011, pic: safePic(-1), pbg: "#FFF4CC", pre: "thinking", post: "thinking", over: chipOver("fsock", "NEVER POKE A SOCKET", 44, "#fff", "#C2183A") }),
  safeCU("f102", "f103", "basil", "never-open", "the badge: an appliance, crossed", { g0: "#3A2A1A", g1: "#5A4028", seed: 1013, pic: safePic(1), pbg: "#FFF4CC", pre: "thinking", post: "arms_crossed", over: chipOver("fapp", "NEVER OPEN AN APPLIANCE", 42, "#fff", "#C2183A") }),
  { t0: gapCut("f103", "f104"), kind: "INS", subj: ["room-hazards"], scene: "safe", label: "INSERT: the living room, its hazards: AND IF YOU SPOT A HAZARD AT HOME?", away: 1,
    render: (t) => room528(t, {}) + askChip(t, LA("f104") + .4, 960, 150, "IF YOU SPOT A HAZARD AT HOME?") + HUD(t) },
  safeCU("f104", "f105", "pip", "ask-adult", "the living room", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 1015, pic: roomPic({}, 1000, 620, 1.0), pre: "thinking", post: "cheer", over: chipOver("fadult", "DON'T TOUCH. ASK AN ADULT!", 40, P.sun) }),
  safeCU("f105", "f106", "momo", "dont-mix", "a towel by the kettle", { g0: "#14304A", g1: "#22486A", seed: 1017, pic: objPic((u) => TF(-80, 60, .9, kettle528()) + TF(110, 60, .8, towel528(u, {})), "#E4F2F8", 1), pbg: "#E4F2F8", pre: "cheer", post: "cheer", over: chipOver("fmix", "WATER AND ELECTRICITY DON'T MIX!", 36, "#fff", "#2F6FD6") }),
];

/* ---------------------------------------------------------------- THE PAYOFF ---------------------------------------------------------------- */
// Basil's paw, dried on the towel, presses the TV's wall switch: off; the TV's red light goes out (yta)
function shotPayPaw(t) { const a = MK("yta") + .1, dryU = clamp((t - a) / .9), mv = eio(clamp((t - a - 1.0) / .6)), off = t >= a + 1.7, S = [1150, 460], k = 2.0;
  const sw = [S[0] + 76 * k, S[1] - 68 * k], p0 = [520, 820], px = lerp(p0[0], sw[0] + 10, mv), py = lerp(p0[1], sw[1] + 10, mv);
  return `<rect width="1920" height="1080" fill="url(#e528Wall)"/>` + TF(S[0], S[1], k, sock528({ off }) + plugIn528({ col: "#3A3550", cord: "M0 60 V300" }))
    + TF(300, 640, .9, tv528(t, { standby: off ? 0 : 1 })) + TF(520, 900, 1.0, towel528(t, { wipe: dryU < 1 }))
    + TF(px, py, 1.2, paw528()) + (dryU < 1 ? [0, 1, 2].map((i) => drop528(px - 60 - 30 * i, py + 40 + 80 * ((t * 1.3 + i * .3) % 1), 1.2, 1 - dryU)).join("") : "")
    + (off ? sfxWord(t, a + 1.7, sw[0] + 160, sw[1] - 60, "CLICK!", { size: 64, d: 1.0, rot: 6 }) : ""); }
const SH_PAYOFF = () => [
  { t0: SCN.livingpayoff.t0, kind: "INS", subj: ["paw-switch"], scene: "livingpayoff", label: "INSERT: Basil's paw, dried on the towel, presses the TV's wall switch (CLICK!): the TV's red light goes out", render: (t) => shotPayPaw(t) + logo(t) },
  { t0: LA("y101") - .35, kind: "MED", subj: ["basil", "living-room-safe"], scene: "livingpayoff", label: "MEDIUM: Basil in the safe living room (a new lamp cord, one plug in each socket, the tank across the room, the TV off at the wall): So THAT's how!",
    render: (t) => TF(-480, -380, 1.5, room528(t, { safe: 1, cOff: 1, standby: 0 })) + stageCast("basil", 620, 1240, 860, t, { look: 3, achieved: true, poses: act("y101", "cheer", "cheer") }) + say("y101", 900, 200, t, { maxW: 560 }) + logo(t) },
];

/* ---------------------------------------------------------------- the MARK SENTENCE cards (never two back to back) ----------------------------------------------------------------
   One sentence a card, "n of 3", read by Basil in ONE breath each (the script): card 1 after the four hazards are found (an electric shock),
   card 2 after the ride (conserve electricity), card 3 after the fixes (handled safely). */
const MSC = [
  { sid: "m1s", id: "m101", lid: "m101", who: "basil", disc: P.basil, keyAt: [3, 4, 8, 9], bgc: "#2A4A7A", size: 56, others: ["pip", "momo"], set: "wet" },
  { sid: "m2s", id: "m102", lid: "m102", who: "basil", disc: P.basil, keyAt: [6, 7], bgc: "#2A5A4A", size: 60, others: ["pip", "momo"], set: "flat" },
  { sid: "m3s", id: "m103", lid: "m103", who: "basil", disc: P.basil, keyAt: [0, 3, 4], bgc: "#6A3A7A", size: 64, others: ["pip", "momo"], set: "board" }];
const MSFOOT = "Primary 5 Science · Energy · Electricity: using it safely and wisely";
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump, x = 300) => `<circle cx="${x}" cy="700" r="250" fill="${m.disc}"/><circle cx="${x}" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, x, 930, 470, t, { poses, jump, flip: x > 960 });
const msSetArt = (t, m) => m.set === "wet" ? wetSet528(t, { stop: 1, dots: 1 }) : m.set === "flat" ? meterFlat(t, { n: 5, state: { lights: [0, 1, 0], tv: 0, chg: 0 }, tick: false }) : fixBoard(MK("s4") + 2);
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
const msCardArt = (t, m, i, t0, x) => LAB(markCard(t, { id: m.lid, text: TL.lines[m.lid].text, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0, x, y: 190, w: 1250, size: m.size, footer: MSFOOT }));
const msExam = (x = 1200) => LAB(T(x, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }));
function msShot(t, i) { const m = MSC[i], t0 = gapCut(m.sid, m.id, .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], []) + msCardArt(t, m, i, t0 - 1, 600) + msExam()
    + stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, look: -2, poses: [[0, "sit"]] }) + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid];
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${P.night}" opacity=".35"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + msCardArt(t, m, i, t0 + .3, 600) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["fishtank", "meterride", "fixes"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}`, render: (t) => msShot(t, i) }]; };

/* ---------------------------------------------------------------- the close (the last P5 episode) ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };
// slow falling stars for the goodbye
const starFall = (t, t0) => { let s = ""; for (let i = 0; i < 24; i++) { const x = 80 + hash(i, 4) * 1760, y = ((t - t0) * (90 + 60 * hash(i, 6)) + hash(i, 2) * 1100) % 1160 - 60;
  s += `<path transform="translate(${n2(x)} ${n2(y)}) rotate(${n2(t * 40 + i * 20)}) scale(${n2(.7 + .6 * hash(i, 9))})" d="M0 -22 L6 -7 L22 -7 L9 3 L14 20 L0 10 L-14 20 L-9 3 L-22 -7 L-6 -7Z" fill="${["#FFD34D", "#FFFFFF", "#FF9AB0", "#7CC8F2"][i % 4]}" opacity=".85"/>`; } return s; };
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_electric_shock", "hk_frayed_wires"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1110, 520, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1620, 1110, 520, t, { flip: true, poses: [[0, "sit"]] }) + logo(t) },
  { t0: gapCut("uk_overloading", "hk_conserve_electricity"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], look: -3 }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h864") - .1 ? TF(960, 1000, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE */
  SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() }),
  /* the goodbye: the last P5 episode: THAT'S ALL OF PRIMARY 5! SEE YOU SOON! (the trio wave, then sit; stars fall; Heart off-screen) */
  { t0: SCN.goodbye.t0, kind: "CARD", subj: ["goodbye", "momo", "pip", "basil"], scene: "goodbye", label: "CARD: THAT'S ALL OF PRIMARY 5! SEE YOU SOON! (the trio wave goodbye, then sit; stars fall)",
    render: (t) => { const g0 = SCN.goodbye.t0; return sunburst(t) + starFall(t, g0) + slamV2("THAT'S ALL OF PRIMARY 5!", 230, 100, P.sun, clamp((t - g0 - .1) / .25)) + slamV2("SEE YOU SOON!", 380, 90, "#fff", clamp((t - MK("bsoon") + .1) / .25))
      + stageCast("momo", 560, 1060, 420, t, { look: 3, poses: [[0, "sit"], [g0 + .3, "waving"], [g0 + 2.9, "sit"]] }) + stageCast("pip", 960, 1060, 400, t, { poses: [[0, "sit"], [g0 + .45, "waving"], [g0 + 3.0, "sit"]] }) + stageCast("basil", 1360, 1060, 420, t, { flip: true, look: -3, poses: [[0, "sit"], [g0 + .6, "waving"], [g0 + 3.1, "sit"]] }) + logo(t); } },
];

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (electrical hazard, electric shock,
   frayed wires, overloading, conserve electricity), spelt the same, each popped in the order first said, where the shot keeps a space free. */
[["ELECTRICAL HAZARD", "kwhaz", { at: [960, 200], size: 84 }], ["ELECTRIC SHOCK", "kwshock", { at: [960, 200], size: 90 }], ["FRAYED WIRES", "kwfray", { at: [960, 240], size: 96 }],
 ["OVERLOADING", "kwover", { at: [1460, 230], size: 92 }], ["CONSERVE ELECTRICITY", "kwcons", { at: [960, 160], size: 72 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_electrical_hazard", "hk_electric_shock", "hk_frayed_wires", "hk_overloading", "hk_conserve_electricity");
window.KWRC = { y0: 190, gap: 96, max: 1.5 };

window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_WET(), ...SH_FRAY(), ...SH_LOAD(), ...SH_TANK(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...msCard(1, MK("card2") + .05),
  ...SH_FIX(), ...msCard(2, MK("card3") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_SAFE(), ...SH_PAYOFF(), ...SH_END()]);
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

/* the thumbnail: see ../thumb_p4ex.js (THUMBNAIL_V2 style) */
window.THUMB = () => {};
