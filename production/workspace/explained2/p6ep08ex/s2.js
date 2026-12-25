// s2.js: P6 EP8 Explained: ZOOM IN! (the trio by the table in the void deck: ZOOM IN! on the torch that is on (MOVE 1: the dive into its
// circuit, cut away: battery, switch, bulb); Basil's guess (only in the bulb: GREY); THE ENERGY VIEW (the key: YELLOW GLOW = ELECTRICAL
// ENERGY, GREEN CHIPS = CHEMICALS): yellow all round the closed loop; the loop red-traced, nothing missing; PRESENT; Pip's guess (the torch
// works by itself: GREY); four battery devices (torch, hand-held fan, robot, phone) work with their circuits closed and stop with them open;
// ELECTRICAL DEVICES; card 1 (Momo); Basil's guess (the bulb gives out electrical energy: GREY); the table BEFORE (dark) and AFTER (lit):
// LIGHT ENERGY; Momo's guess (just light: GREY); Pip's paw NEAR the bulb, never touching; heat arrows: HEAT ENERGY), THE RIDE ROUND THE TORCH
// CIRCUIT (the Spark Zap shrink along the copper wire into the torch, switched off (MOVE 2); inside the battery: green chips, no yellow;
// CHEMICAL POTENTIAL ENERGY; the switch closes in slow motion: the whole loop glows at once, the bulb lights; the switch opens: wire and bulb
// dark together, the gap ringed in red: A GAP; the wave; the POP!).
// THE SCIENCE: yellow only in a CLOSED circuit (loop808 draws it only when closed >= .99), never in a battery on its own; battery devices only.
const TRS = "zap";   // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the README's style for P6 Ch 2 (energy)
const zCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "torchzoom" });
const rCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "torchride", away: 1 });

/* ---------------------------------------------------------------- the table in the void deck (the trio round it) ---------------------------------------------------------------- */
const TBX = 480, TBY = 450, TBK = .5;   // table808 (screen-space) drawn at this offset and scale
function tableWide(t, o = {}) { return `<g filter="url(#stB4)">${deck([960, 640], 1, [960, 640])}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".2"/>` + TF(TBX, TBY, TBK, table808(t, { labels: false }))
  + stageCast("pip", 250, 1064, 330, t, { poses: o.pp || [[0, "thinking"]], look: 3, ...(o.po || {}) })
  + stageCast("momo", 1480, 1066, 340, t, { flip: true, poses: o.mp || [[0, "cheer"]], look: -3, ...(o.mo || {}) })
  + stageCast("basil", 1700, 1062, 350, t, { flip: true, poses: o.bp || [[0, "arms_crossed"]], look: -3, ...(o.bo || {}) }); }
// the dive goes into the torch that is on (its lens): table808 draws it at (940, 700), turned -28 degrees, scale .62
const zoomAt = () => [TBX + TBK * (940 + 280 * .62 * Math.cos(-28 * Math.PI / 180)), TBY + TBK * (700 + 280 * .62 * Math.sin(-28 * Math.PI / 180))];

/* ---------------------------------------------------------------- the torch circuit cut away (loop808) ---------------------------------------------------------------- */
const LX = 180, LY = 40, LK = .8;   // the loop drawn at this offset and scale; its parts on screen:
const LS = (x, y) => [LX + LK * x, LY + LK * y], SWS = () => LS(LP808.sw, LP808.y0), BULS = () => LS(LP808.bulb, LP808.y0), BATS = () => LS(LP808.bat, LP808.y1);
// o: closed, view (0..1: the energy view and its key), trace, gap, flow, heat, paw, ask [mark, text], chips [[t, x, y, text, size, fill, ink]]
function shotLoop(t, o = {}) { const v = o.view === undefined ? 0 : o.view;
  let s = softGround(o.g0 || "#EEF4FB", o.g1 || "#FFFFFF", 301) + TF(LX, LY, LK, loop808(t, { closed: o.closed === undefined ? 1 : o.closed, view: v, trace: o.trace, gap: o.gap, flow: o.flow, heat: o.heat, paw: o.paw }));
  if (v > .02) s += OP(clamp(v), TF(40, 900, 1, key808({})));
  if (o.ask) s += askChip(t, (typeof o.ask[0] === "number" ? o.ask[0] : MK(o.ask[0])) - .1, o.ask[2] || 960, o.ask[3] || 150, o.ask[1], o.ask[4] || 44);
  (o.chips || []).forEach((c) => { s += chipA(t, c[0], c[1], c[2], c[3], c[4] || 44, c[5] || P.sun, c[6] || P.ink); });
  return s; }
const loopPic = (o = {}, c = [960, 640], z = .62) => fullPic((t) => shotLoop(t, o), c[0], c[1], z);
const VIEWA = () => MK("zview") - .1, viewU = (t) => clamp((t - VIEWA()) / .5);
const TRACEA = () => MK("ztrace") - .1;
const bulbPic = (o = {}) => objPic((t) => TF(0, 130, 1.9, lamp707(1)) + (o.heat ? heatArrows808(t, 0, -20, 1, 120) : "") + (o.paw ? paw808(150, -60, .75, -90) : ""), o.bg || "#FFF6DE", 1);
const torchOnPic = objPic((t) => TF(-120, 40, .55, torch808(t, { on: 1, beam: 420 })), "#E6F2FF", 1);
const devPic = (on) => fullPic((t) => softGround("#F2ECFF", "#FFFFFF", 311) + devices808(t, { on }), 960, 560, .55);
const roomPic = (lit) => objPic((t) => TF(0, 0, .6, room808(t, { lit })), "#E9DFC8", 1);
// four battery devices: the circuits closed at once on the "closes" word (and kept closed), then all opened on "no" (z103e)
const devOn = (t) => (t >= MK("zcloses") + .3 && t < MK("znoee") + .2) || t >= LB("z103f") + .5 ? 1 : 0;
function shotDevices(t, o = {}) { const on = o.on !== undefined ? o.on : devOn(t);
  return softGround("#F2ECFF", "#FFFFFF", 311) + devices808(t, { on, view: 1 }) + (o.ask ? askChip(t, MK(o.ask[0]) - .1, 960, 130, o.ask[1]) : "")
    + (o.named ? chipA(t, MK("zdevices") - .1, 960, 950, "THESE ARE ELECTRICAL DEVICES", 48, P.sun) : "")
    + (o.sfx && on ? sfxWord(t, MK("zcloses") + .3, 960, 900, "CLICK!", { size: 54, d: .8, rot: 6 }) : ""); }
// the table BEFORE (dark) and AFTER (the torch on, the table seen)
function shotBeforeAfter(t) { return softGround("#26324A", "#34425E", 321) + TF(500, 560, .95, room808(t, { lit: 0 })) + TF(1420, 560, .95, room808(t, { lit: 1 }))
  + chipA(t, MK("zbefore") - .1, 500, 200, "BEFORE: THE TORCH WAS OFF", 40, "#fff", "#2B2147") + chipA(t, MK("zafter") - .1, 1420, 200, "AFTER: THE TORCH IS ON", 40, P.sun); }
// the bulb big, lit, its light spreading (LIGHT ENERGY); then the heat arrows (HEAT ENERGY)
function shotBulb(t, o = {}) { let s = softGround(o.heat ? "#3A1A12" : "#1A2350", o.heat ? "#5A2A1A" : "#2A3570", 331)
  + [...Array(12)].map((_, i) => { const a = i / 12 * Math.PI * 2 + t * .2; return `<path d="M${n2(960 + Math.cos(a) * 200)} ${n2(470 + Math.sin(a) * 200)} L${n2(960 + Math.cos(a) * 420)} ${n2(470 + Math.sin(a) * 420)}" stroke="#FFF6B0" stroke-width="14" stroke-linecap="round" opacity="${o.heat ? .25 : .6}"/>`; }).join("")
  + TF(960, 640, 3.2, lamp707(1));
  if (o.heat) s += heatArrows808(t, 960, 420, 1, 260);
  return s; }
const SH_ZOOM = () => [
  /* 1 WIDE (the zoom opens on its wide): the trio round the table; Heart: Let's find out. ZOOM IN on the torch that is on! */
  { t0: SCN.torchzoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "table"], scene: "torchzoom", label: "WIDE: the void deck: the trio round the table (the torch off, the torch on, the battery); Heart: Let's find out. ZOOM IN on the torch that is on!",
    render: (t) => tableWide(t, { pp: [[0, "pointing"]], mp: [[0, "cheer"]], bp: [[0, "thinking"]] }) + HUD(t) },
  /* MOVE 1 of 2: the dive into the torch that is on */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["torch"], scene: "torchzoom", label: "MOVE 1/2: ZOOM IN! into the glowing torch: its circuit, cut away",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomAt();
      return zoomThrough(u, lx, ly, tableWide(t, { pp: [[0, "pointing"]], mp: [[0, "cheer"]], bp: [[0, "thinking"]] }), shotLoop(MK("move") + .7, {})) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["loop"], scene: "torchzoom", label: "INSERT: inside the torch, cut away: a battery, a switch (closed) and a bulb (lit), joined by a copper loop: WHAT DO YOU NOTICE?", render: (t) => shotLoop(t, { ask: ["zinside", "LOOK INSIDE: WHAT DO YOU NOTICE?"] }) + HUD(t) },
  zCU("z102", "z102b", "momo", "joined-up", "the torch circuit", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 801, pic: loopPic({}), pbg: "#EEF4FB", pre: "surprised", post: "cheer", over: chipOver2(["zbatt", "A BATTERY, A SWITCH, A BULB", 40, "#fff", "#2F6FD6"], ["zbulb", "ALL JOINED UP!", 44, P.sun]) }),
  { t0: gapCut("z102b", "z102c"), kind: "INS", subj: ["loop-ask"], scene: "torchzoom", label: "INSERT: the torch circuit again: WHERE IS THE ELECTRICAL ENERGY?", render: (t) => shotLoop(t, { ask: [LA("z102c") + .1, "WHERE IS THE ELECTRICAL ENERGY?"] }) + HUD(t) },
  zCU("z102c", "z102d", "basil", "bulb-guess", "the glowing bulb", { g0: "#123A2C", g1: "#1E5A44", seed: 803, pic: bulbPic(), pre: "arms_crossed", post: "arms_crossed", over: chipOver("zonly", "ONLY IN THE BULB?", 46, "#fff", GREY) }),
  /* THE ENERGY VIEW: the key fades in; yellow glows all round the closed loop */
  { t0: gapCut("z102d", "z102e"), kind: "INS", subj: ["energy-view"], scene: "torchzoom", label: "INSERT: THE ENERGY VIEW fades in (the key: YELLOW GLOW = ELECTRICAL ENERGY, GREEN CHIPS = CHEMICALS): yellow glows all round the closed loop: WHERE IS IT?",
    render: (t) => shotLoop(t, { view: viewU(t), ask: ["zyellow", "YELLOW = ELECTRICAL ENERGY: WHERE IS IT?"] }) + HUD(t) },
  zCU("z102e", "z102f", "pip", "all-round", "the loop glowing yellow", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 805, pic: loopPic({ view: 1 }), pbg: "#EEF4FB", pre: "thinking", post: "surprised", over: chipOver2(["zround", "ALL THE WAY ROUND!", 44, P.sun], ["zback", "BATTERY, SWITCH, BULB, AND BACK", 36, "#fff", "#2B2147"]) }),
  { t0: gapCut("z102f", "z102g"), kind: "INS", subj: ["loop-trace"], scene: "torchzoom", label: "INSERT: the glowing loop red-traced all the way round: TRACE THE LOOP: IS ANY PART MISSING?",
    render: (t) => shotLoop(t, { view: 1, trace: clamp((t - TRACEA()) / 1.6), ask: ["ztrace", "TRACE THE LOOP: IS ANY PART MISSING?"] }) + HUD(t) },
  zCU("z102g", "z102h", "basil", "whole-loop", "the traced loop", { g0: "#26324A", g1: "#34425E", seed: 807, pic: loopPic({ view: 1, trace: 1 }), pbg: "#EEF4FB", pre: "thinking", post: "arms_crossed", over: chipOver2([LA("z102h") + .2, "NOTHING IS MISSING", 42, "#fff", "#2B2147"], ["zwhole", "THE WHOLE CLOSED CIRCUIT", 42, P.sun]) }),
  zCU("z102h", "z102i", "momo", "there", "the glowing loop", { side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 809, pic: loopPic({ view: 1 }), pbg: "#EEF4FB", pre: "thinking", post: "cheer", over: chipOver("zthere", "ALL ROUND THE CLOSED CIRCUIT!", 42, P.sun) }),
  { t0: gapCut("z102i", "z102j"), kind: "INS", subj: ["loop-present"], scene: "torchzoom", label: "INSERT: the glowing loop: BEING THERE = PRESENT; then WHAT DOES ELECTRICAL ENERGY DO FOR THE TORCH?",
    render: (t) => shotLoop(t, { view: 1, chips: [[MK("zpresent") - .1, 1300, 150, "BEING THERE = PRESENT", 48, "#fff", "#1F8A4C"]], ask: ["zdo", "WHAT DOES IT DO FOR THE TORCH?", 1300, 990] }) + HUD(t) },
  zCU("z103", "z103b", "pip", "itself-guess", "the torch, on", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 811, pic: torchOnPic, pbg: "#E6F2FF", pre: "thinking", post: "thinking", over: chipOver("zitself", "THE TORCH WORKS BY ITSELF?", 42, "#fff", GREY) }),
  /* the four battery devices */
  { t0: gapCut("z103b", "z103c"), kind: "INS", subj: ["devices"], scene: "torchzoom", label: "INSERT: four battery devices (a torch, a hand-held fan, a robot, a phone), each with its battery and switch; the circuits close (CLICK!): the torch lights, the fan spins, the robot waves, the phone wakes up",
    render: (t) => shotDevices(t, { sfx: 1, ask: ["zcloses", "WHAT HAPPENS WHEN EACH CIRCUIT CLOSES?"] }) + HUD(t) },
  zCU("z103c", "z103d", "momo", "all-work", "the four devices working", { g0: "#5A1E36", g1: "#7A2E4E", seed: 813, pic: devPic(1), pbg: "#F2ECFF", pre: "surprised", post: "cheer", over: chipOver2(["ztorch", "THE TORCH LIGHTS, THE FAN SPINS", 36, "#fff", "#2F6FD6"], ["zrobot", "THE ROBOT WAVES, THE PHONE WAKES!", 36, P.sun]) }),
  { t0: gapCut("z103d", "z103e"), kind: "INS", subj: ["devices-off"], scene: "torchzoom", label: "INSERT: the four devices, their circuits opened: AND WITH NO ELECTRICAL ENERGY?", render: (t) => shotDevices(t, { ask: ["znoee", "AND WITH NO ELECTRICAL ENERGY?"] }) + HUD(t) },
  zCU("z103e", "z103f", "pip", "all-stop", "the four devices stopped", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 815, pic: devPic(0), pbg: "#F2ECFF", pre: "thinking", post: "surprised", over: chipOver2(["zstop", "THEY ALL STOP", 44, "#fff", "#2B2147"], [LB("z103f") - 1.6, "THEY CANNOT WORK BY THEMSELVES!", 36, P.sun]) }),
  zCU("z103f", "z103g", "momo", "lets-work", "the four devices working", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 817, pic: devPic(1), pbg: "#F2ECFF", pre: "thinking", post: "cheer", over: chipOver("zlets", "ELECTRICAL ENERGY LETS THEM WORK!", 38, P.sun) }),
  { t0: gapCut("z103g", "z103h"), kind: "INS", subj: ["devices-named"], scene: "torchzoom", label: "INSERT: the four devices working: THESE ARE ELECTRICAL DEVICES", render: (t) => shotDevices(t, { on: 1, named: 1 }) + HUD(t) },
  /* card 1 (Momo) here: s3.js msCard(0). Then the bulb: light energy */
  { t0: gapCut("m101b", "z104"), kind: "INS", subj: ["loop-bulb"], scene: "torchzoom", label: "INSERT: the torch circuit, the bulb lit: WHAT DOES THE BULB GIVE OUT?", render: (t) => shotLoop(t, { view: 1, ask: ["zgive", "WHAT DOES THE BULB GIVE OUT?"] }) + HUD(t) },
  zCU("z104", "z104b", "basil", "ee-out-guess", "the glowing bulb", { g0: "#123A2C", g1: "#1E5A44", seed: 819, pic: bulbPic(), pre: "arms_crossed", post: "arms_crossed", over: chipOver("zout", "IT GIVES OUT ELECTRICAL ENERGY?", 38, "#fff", GREY) }),
  { t0: gapCut("z104b", "z104c"), kind: "INS", subj: ["before-after"], scene: "torchzoom", label: "INSERT: two panels of the table: BEFORE (the torch off: all dark), AFTER (the torch on: the table seen)", render: (t) => shotBeforeAfter(t) + HUD(t) },
  zCU("z104c", "z104d", "momo", "see-table", "the table lit", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 821, pic: roomPic(1), pbg: "#E9DFC8", pre: "surprised", post: "cheer", over: chipOver2(["zdark", "BEFORE: ALL DARK", 42, "#fff", "#2B2147"], ["zsee", "NOW I CAN SEE THE TABLE!", 42, P.sun]) }),
  zCU("z104d", "z104e", "basil", "gives-light", "the glowing bulb", { g0: "#26324A", g1: "#34425E", seed: 823, pic: bulbPic(), pre: "thinking", post: "thinking", over: chipOver("zlight", "THE BULB GIVES OUT LIGHT", 42, P.sun) }),
  zCU("z104e", "z104f", "pip", "light-see", "the table lit", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 825, pic: roomPic(1), pbg: "#E9DFC8", pre: "thinking", post: "cheer", over: chipOver("zthings", "LIGHT LETS US SEE THINGS!", 44, P.sun) }),
  { t0: gapCut("z104f", "z104g"), kind: "INS", subj: ["bulb-light"], scene: "torchzoom", label: "INSERT: the bulb big, its light spreading out (LIGHT ENERGY pops)", render: (t) => shotBulb(t) + HUD(t) },
  /* heat energy: Pip's paw NEAR the bulb, never touching */
  { t0: kwCut("z104g", "z105", "kwle"), kind: "INS", subj: ["loop-all"], scene: "torchzoom", label: "INSERT: the torch circuit: IS LIGHT ALL THAT THE BULB GIVES OUT?", render: (t) => shotLoop(t, { view: 1, ask: ["zall", "IS LIGHT ALL IT GIVES OUT?"] }) + HUD(t) },
  zCU("z105", "z105b", "momo", "just-light-guess", "the glowing bulb", { side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 827, pic: bulbPic(), pre: "cheer", post: "cheer", over: chipOver("zjust", "JUST LIGHT?", 48, "#fff", GREY) }),
  { t0: gapCut("z105b", "z105c"), kind: "INS", subj: ["paw-near"], scene: "torchzoom", label: "INSERT: the torch circuit: Pip's paw held NEAR the bulb, never touching: NEAR, NOT TOUCHING",
    render: (t) => shotLoop(t, { view: 1, paw: t >= MK("zpaw") - .1 ? 1 : 0, ask: ["zpaw", "HOLD A PAW NEAR IT"], chips: [[MK("znot") - .1, 1500, 640, "NEAR, NOT TOUCHING!", 40, "#fff", TRACE_RED]] }) + HUD(t) },
  zCU("z105c", "z105d", "pip", "warm", "his paw near the bulb", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 829, pic: bulbPic({ paw: 1, heat: 1 }), pre: "thinking", post: "surprised", over: chipOver("zwarm", "THE BULB FEELS WARM", 44, P.sun) }),
  zCU("z105d", "z105e", "momo", "heat-too", "heat arrows from the bulb", { g0: "#5A1E36", g1: "#7A2E4E", seed: 831, pic: bulbPic({ heat: 1 }), pre: "surprised", post: "cheer", over: chipOver("zheat", "HEAT AS WELL AS LIGHT!", 44, P.sun) }),
  { t0: gapCut("z105e", "z105f"), kind: "INS", subj: ["bulb-heat"], scene: "torchzoom", label: "INSERT: the bulb big, wiggly heat arrows spreading out (HEAT ENERGY pops)", render: (t) => shotBulb(t, { heat: 1 }) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ROUND THE TORCH CIRCUIT ---------------------------------------------------------------- */
// the wide: the torch (switched off) big on the table at the right, its tail cap open onto the copper wire; the trio at the left
const RTX = 1180, RTY = 640, RTK = 1.25;
const RA = () => MK("shrinkmove") + TRX.dur(TRS, "shrink");
function rideWide(t, o = {}) { return softGround("#FFF3DC", "#FFFFFF", 351) + `<rect x="0" y="880" width="1920" height="200" fill="url(#e808Table)"/><path d="M0 880 H1920" stroke="${P.ink}" stroke-width="6"/>`
  + TF(RTX, RTY, RTK, torch808(t, { on: o.on || 0 })) + (o.bare ? "" :
    stageCast("basil", 620, 1062, 350, t, { poses: o.bp || [[0, "thinking"]], look: 3, ...(o.bo || {}) })
  + stageCast("momo", 410, 1066, 340, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) })
  + stageCast("pip", 210, 1068, 320, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) })); }
const tailScr = () => [RTX - 270 * RTK, RTY];
// on the copper wire inside the torch (dark: the torch is off): the trio tiny riding along it
function shotWire(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#141028"/>` + `<g opacity=".5">${TF(-300, -200, 1.6, loop808(t, { closed: 0, view: 0, shell: false }))}</g>`
  + `<path d="M0 960 H1920" stroke="${P.ink}" stroke-width="60"/><path d="M0 960 H1920" stroke="${CU808}" stroke-width="40"/>` + [...Array(10)].map((_, i) => `<path d="M${n2(((i * 230 - t * 600) % 2300 + 2300) % 2300 - 190)} 948 h120" stroke="#F2B070" stroke-width="8" stroke-linecap="round"/>`).join("");
  if (o.bare) return s;
  return s + stageCast("pip", 560, 940, 290, t, { noreact: true, poses: [[0, "surprised"]], look: 2 })
    + stageCast("momo", 830, 940, 300, t, { noreact: true, poses: [[0, "cheer"]], look: 2 })
    + stageCast("basil", 1110, 940, 310, t, { poses: [[0, "surprised"], [LA("r102") - .15, "cheer"]], look: -2, flip: true }) + say("r102", 960, 300, t, { maxW: 520 })
    + sfxWord(t, RA() + .2, 1400, 220, "ZAP!", { size: 80, d: 1, rot: 6 }); }
// the switch's slow close and its open: closed 0 (open, the torch off) -> 1 on "on" (r104c) -> 0 on "off" (r105c)
const SWON = () => MK("rswitchon") + .1, SWOFF = () => MK("rswitchoff") + .1;
const swState = (t) => t < SWON() ? 0 : t < SWOFF() ? clamp((t - SWON()) / .45) : 1 - clamp((t - SWOFF()) / .3);
const battOnly = objPic((t) => TF(0, 0, .95, chemBatt808(t, {})), "#141028", 1);
const inBattPic = fullPic((t) => inBatt808(t), 760, 540, .7);
const switchPic = objPic(() => TF(0, 40, 2.2, switch707(0)) + redTrace(ringTrace(60, -10, 90), 1, 8), "#EEF4FB", 1);
function shotWaveIn(t, o = {}) { const w0 = LA("r107") + .3, base = `<g filter="url(#stB6)">${shotWire(t, { bare: 1 })}</g>`;
  if (o.bare) return base;
  return base + stageCast("pip", 640, 940, 320, t, { look: 2, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 960, 940, 330, t, { look: -2, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1280, 940, 340, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 300, t, { maxW: 520 }); }
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return rideWide(t, { bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 1 WIDE (the ride opens on its wide): the switched-off torch big on the table; the trio at the left */
  { t0: SCN.torchride.t0, kind: "WIDE", subj: ["torch", "pip", "momo", "basil"], scene: "torchride", label: "WIDE: the torch (switched off) big on the table, the trio at the left; Heart: Shrink down, everyone, and ride into the torch's circuit!",
    render: (t) => rideWide(t, { pp: [[0, "cheer"]], mp: [[0, "cheer"]], bp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK along the wire into the torch */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: (t) => rideWide(t, { pp: [[0, "cheer"]], mp: [[0, "cheer"]], bp: [[0, "surprised"]] }), dst: (t) => shotWire(t, { bare: 1 }), at: tailScr(), scene: "torchride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio zap along the copper wire into the torch` }),
  { t0: RA(), kind: "MED", subj: ["pip", "momo", "basil", "wire"], scene: "torchride", label: "MEDIUM: the trio tiny, zipping along the dark copper wire inside the switched-off torch (ZAP!); Basil: Whoa! Zipping along the wire!", away: 1, render: (t) => shotWire(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "INS", subj: ["loop-off"], scene: "torchride", label: "INSERT: the torch circuit, the switch OPEN (the torch off): no yellow anywhere; the battery ringed: WHAT IS STORED INSIDE?", away: 1,
    render: (t) => shotLoop(t, { closed: 0, view: 1, g0: "#DCE6F2", chips: [[MK("rofffirst") - .1, 1300, 150, "THE TORCH IS OFF", 44, "#fff", "#2B2147"]], ask: ["rstored", "WHAT IS STORED INSIDE?", 1300, 990] }) + redTrace(ringTrace(...BATS(), 210), clamp((t - MK("rbatt")) / .5), 10) + HUD(t) },
  rCU("r103", "r103b", "momo", "full-guess", "the battery", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 851, pic: objPic(() => battery707({ L: 420, H: 170 }), "#FFF3DC", .9), pre: "cheer", post: "cheer", over: chipOver("rfull", "FULL OF ELECTRICAL ENERGY?", 42, "#fff", GREY) }),
  { t0: gapCut("r103b", "r103c"), kind: "INS", subj: ["in-battery"], scene: "torchride", label: "INSERT: inside the battery: green chips everywhere, NO yellow; the wire running out is dark; the key: CAN YOU SEE ANY YELLOW?", away: 1,
    render: (t) => inBatt808(t) + TF(40, 900, 1, key808({})) + askChip(t, MK("ryellow") - .1, 760, 130, "CAN YOU SEE ANY YELLOW IN HERE?") + HUD(t) },
  rCU("r103c", "r103d", "pip", "no-yellow", "inside the battery", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 853, pic: inBattPic, pbg: "#10301E", pre: "thinking", post: "thinking", over: chipOver2(["rnone", "NO YELLOW IN THE BATTERY", 40, "#fff", "#2B2147"], [LB("r103d") - 1.4, "NONE IN THE WIRE", 42, "#fff", "#2B2147"]) }),
  rCU("r103d", "r103e", "momo", "green-chips", "the green chips", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 855, pic: inBattPic, pbg: "#10301E", pre: "surprised", post: "cheer", over: chipOver2(["rgreen", "GREEN CHIPS EVERYWHERE", 40, "#fff", "#1F8A4C"], ["rchem", "CHEMICALS!", 50, P.sun]) }),
  rCU("r103e", "r103f", "basil", "stores-chem", "the green chips", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 857, pic: inBattPic, pbg: "#10301E", pre: "thinking", post: "arms_crossed", over: chipOver2(["rstores", "ENERGY STORED IN ITS CHEMICALS", 36, P.sun], [LB("r103f") - 1.5, "NOT ELECTRICAL ENERGY", 40, "#fff", "#2B2147"]) }),
  { t0: gapCut("r103f", "r103g"), kind: "INS", subj: ["cpe"], scene: "torchride", label: "INSERT: inside the battery, the green chips: CHEMICAL POTENTIAL ENERGY", away: 1,
    render: (t) => inBatt808(t) + TF(40, 900, 1, key808({})) + chipA(t, MK("rcpe") - .1, 760, 150, "CHEMICAL POTENTIAL ENERGY", 56, P.sun) + HUD(t) },
  /* the switch closes (slow motion): the whole loop glows at once */
  { t0: gapCut("r103g", "r104"), kind: "INS", subj: ["switch-on"], scene: "torchride", label: "INSERT: the torch circuit, the switch still open: NOW THE SWITCH WILL CLOSE: WHAT WILL HAPPEN TO THE WIRE?", away: 1,
    render: (t) => shotLoop(t, { closed: 0, view: 1, ask: ["rclose", "THE SWITCH WILL CLOSE: WHAT WILL HAPPEN TO THE WIRE?", 1150, 150, 38] }) + HUD(t) },
  rCU("r104", "r104b", "pip", "near-guess", "the open switch", { side: "R", t0: gapCut("r104", "r104b"), g0: "#1E5A3A", g1: "#2E7A4A", seed: 859, pic: loopPic({ closed: 0, view: 1 }), pbg: "#EEF4FB", pre: "thinking", post: "thinking", over: chipOver("rnear", "ONLY NEAR THE BATTERY?", 44, "#fff", GREY) }),
  { t0: gapCut("r104b", "r104c"), kind: "INS", subj: ["switch-on-2"], scene: "torchride", label: "INSERT: SWITCH ON! the switch closes in slow motion (CLICK!): the whole loop glows at once, the bulb lights", away: 1,
    render: (t) => shotLoop(t, { closed: swState(t), view: 1, chips: [[MK("rloop") - .1, 1300, 150, "WATCH THE WHOLE LOOP", 42, "#fff", "#2F6FD6"]] }) + sfxWord(t, SWON() + .4, SWS()[0], SWS()[1] - 150, "CLICK!", { size: 60, d: .8, rot: -6 }) + HUD(t) },
  rCU("r104c", "r104d", "momo", "all-glows", "the loop glowing", { t0: LA("r104d") - .12, g0: "#5A2A5A", g1: "#7A3E7A", seed: 861, pic: loopPic({ view: 1 }), pbg: "#EEF4FB", pre: "surprised", post: "cheer", over: chipOver2(["rglows", "IT ALL GLOWS AT ONCE!", 42, P.sun], ["rlights", "THE BULB LIGHTS UP!", 42, "#fff", "#2F6FD6"]) }),
  rCU("r104d", "r104e", "basil", "closed-round", "the loop glowing", { side: "R", g0: "#26324A", g1: "#34425E", seed: 863, pic: loopPic({ view: 1 }), pbg: "#EEF4FB", pre: "thinking", post: "arms_crossed", over: chipOver2(["rclosed", "THE SWITCH CLOSED THE CIRCUIT", 36, "#fff", "#2B2147"], ["rround", "ELECTRICAL ENERGY ALL ROUND IT", 36, P.sun]) }),
  { t0: gapCut("r104e", "r105"), kind: "INS", subj: ["switch-open-ask"], scene: "torchride", label: "INSERT: the glowing loop: NEXT, THE SWITCH WILL OPEN: WHAT WILL THE BULB DO?", away: 1, render: (t) => shotLoop(t, { view: 1, ask: ["ropen", "THE SWITCH WILL OPEN: WHAT WILL THE BULB DO?", 1200, 150, 40] }) + HUD(t) },
  rCU("r105", "r105b", "basil", "stay-guess", "the glowing bulb", { g0: "#123A2C", g1: "#1E5A44", seed: 865, pic: bulbPic(), pre: "arms_crossed", post: "arms_crossed", over: chipOver("rstay", "IT STAYS ON FOR A WHILE?", 42, "#fff", GREY) }),
  { t0: gapCut("r105b", "r105c"), kind: "INS", subj: ["switch-off"], scene: "torchride", label: "INSERT: SWITCH OFF! the switch opens (CLICK!): the wire and the bulb go dark together", away: 1,
    render: (t) => shotLoop(t, { closed: swState(t), view: 1, chips: [[MK("rwatch") - .1, 1300, 150, "WATCH THE WIRE AND THE BULB", 40, "#fff", "#2F6FD6"]] }) + sfxWord(t, SWOFF() + .05, SWS()[0], SWS()[1] - 150, "CLICK!", { size: 60, d: .8, rot: 6 }) + HUD(t) },
  rCU("r105c", "r105d", "pip", "dark-both", "the dark loop", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 867, pic: loopPic({ closed: 0, view: 1 }), pbg: "#EEF4FB", pre: "surprised", post: "surprised", over: chipOver2(["rdark", "DARK!", 50, "#fff", "#2B2147"], ["rboth", "THE WIRE AND THE BULB, BOTH AT ONCE", 34, P.sun]) }),
  rCU("r105d", "r105e", "momo", "not-touching", "the open switch", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 869, pic: switchPic, pbg: "#EEF4FB", pre: "surprised", post: "pointing", over: chipOver("rmetal", "THE METAL PARTS ARE NOT TOUCHING!", 36, P.sun) }),
  rCU("r105e", "r105f", "basil", "broken", "the open switch", { g0: "#26324A", g1: "#34425E", seed: 871, pic: switchPic, pbg: "#EEF4FB", pre: "thinking", post: "thinking", over: chipOver2(["rbroken", "THE LOOP IS BROKEN", 42, "#fff", "#2B2147"], ["rreaches", "NO ELECTRICAL ENERGY REACHES THE BULB", 32, P.sun]) }),
  { t0: gapCut("r105f", "r105g"), kind: "INS", subj: ["gap"], scene: "torchride", label: "INSERT: the dark loop, the open switch ringed in red: THE BREAK = A GAP", away: 1,
    render: (t) => shotLoop(t, { closed: 0, view: 1, gap: clamp((t - MK("rgap") + .3) / .6), chips: [[MK("rgap") - .1, 1300, 150, "THE BREAK IN THE LOOP = A GAP", 44, P.sun]] }) + HUD(t) },
  rCU("r105g", "r106", "momo", "waiting", "the battery on its own", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 873, pic: battOnly, pbg: "#141028", pre: "thinking", post: "cheer", over: chipOver("rwaiting", "MY BATTERY WAS JUST WAITING!", 42, P.sun) }),
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "wire-wave"], scene: "torchride", label: "MEDIUM: the trio wave goodbye on the wire; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWaveIn(t) + HUD(t) },
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWaveIn(t, { bare: 1 }), dst: shotBackSize, from: [400, 880], scene: "torchride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size by the torch` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "torch-back"], scene: "torchride", label: "WIDE: back to size: the trio by the torch", render: (t) => shotBackSize(t) + HUD(t) },
];
