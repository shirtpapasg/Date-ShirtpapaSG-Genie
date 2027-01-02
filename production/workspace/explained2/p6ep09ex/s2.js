// s2.js: P6 EP9 Explained: ZOOM IN! (the trio at the whiteboard: ZOOM IN! on the switched-on torch on the ledge (MOVE 1: the dive into its
// circuit, cut away: battery, switch, wires, bulb, the ELECTRICAL ENERGY bar sitting on the bottom wire); Basil's guess (the battery is full of
// light: GREY); the battery slides out into the dark: no glow, the torch goes off; it slides back; ENERGY CONVERSION, CONVERTED; card 1 (Basil);
// Momo's guess (the battery stores electrical energy: GREY); the switch off: the bar empty; a DRAWING of the inside of a battery: CHEMICALS
// (never open a real battery); CHEMICAL POTENTIAL ENERGY; switch on: Basil's guess (straight to light: GREY); the wires do not glow, the bar is
// full; a gap: the bar empty, the bulb off; the gap closes; light spreads; the thermometer BESIDE the bulb 28 -> 35 °C; heat arrows in every
// direction; LIGHT ENERGY; the energy conversion chain), THE RIDE THROUGH A HAND-CRANK TORCH (the Spark Zap shrink along its handle (MOVE 2);
// inside: the trio stand still on the platform at the big gear's hub while the gears turn round them (WHIRR!), far from the wires; no battery;
// the handle turns: KINETIC ENERGY; the wires stay still while sparks run along them (ZAP!); the bar rises, the bulb lights, the thermometer
// rises; the handle stops: the bar falls, the bulb fades; it turns again; the wave; the POP!).
// THE SCIENCE: the battery on its own never glows; the bar (yellow) is full only in a closed circuit; every chain names every form in order.
// DRAWING RULES: nobody walks; nobody reaches or touches the bulb (the thermometer stands beside it); the trio ride standing still.
const TRS = "zap";   // the SHRINK / POP! transition style (../transitions.js): Spark Zap (P6 Ch 2, energy)
const zCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { nofx: true, ...o, scene: "torch" });
const rCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { nofx: true, ...o, scene: "crank", away: 1 });
const MKa = (m) => (typeof m === "number" ? m : MK(m));

/* ---------------------------------------------------------------- the battery torch's state along the timeline ---------------------------------------------------------------- */
const OUT0 = () => MK("ztest") + .2, BACK0 = () => LB("z102e") + .25;
const outU = (t) => t < BACK0() ? eio(clamp((t - OUT0()) / 1.1)) : 1 - eio(clamp((t - BACK0()) / .8));
const closedU = (t) => t < MK("zswoff") ? 1 : t < MK("zswon") ? 1 - clamp((t - MK("zswoff")) / .25) : clamp((t - MK("zswon")) / .25);
const GAPC = () => LA("z104g") + .15;
const gapU = (t) => t < MK("zgap") ? 0 : t < GAPC() ? clamp((t - MK("zgap")) / .4) : 1 - clamp((t - GAPC()) / .5);
const tempV = (t) => lerp(28, 35, eio(clamp((t - MK("zwas") - .4) / (MK("zrise") - MK("zwas")))));
const torchS = (t, o = {}) => ({ closed: closedU(t), out: outU(t), gap: gapU(t), spread: t >= MK("zbulb") - .1 ? 1 : 0, temp: t >= MK("ztherm") - .2 ? tempV(t) : undefined, heat: t >= MK("zgains") - .3 ? 1 : 0, ...o });
// the torch cut away (screen): a soft ground behind it
function shotTorch(t, o = {}) { let s = softGround(o.g0 || "#16122E", o.g1 || "#241E4A", 301) + torch909(t, torchS(t, o.st || {}));
  if (o.ask) s += askChip(t, MKa(o.ask[0]) - .1, o.ask[2] || 960, o.ask[3] || 140, o.ask[1], o.ask[4] || 42);
  (o.chips || []).forEach((c) => { s += chipA(t, MKa(c[0]) - .1, c[1], c[2], c[3], c[4] || 42, c[5] || P.sun, c[6] || P.ink); });
  return s; }
const torchPic = (st = {}, c = [960, 640], z = .62) => fullPic((t) => shotTorch(t, { st }), c[0], c[1], z);
const battPic = objPic(() => battery707({ L: 420, H: 170 }), "#FFF3DC", .9);
const darkPic = fullPic((t) => battDark909(t), 960, 620, .7);
const insidePic = fullPic((t) => battInside909(t), 860, 590, .62);
const bulbPic = (o = {}) => objPic((t) => (o.spread ? lightSpread909(t, 0, -30, 1, 300) : "") + TF(0, 130, 1.9, lamp707(o.off ? 0 : 1)) + (o.heat ? heatAll909(t, 0, -30, 1, 170) : "") + (o.temp ? thermT909(190, -150, .3, typeof o.temp === "function" ? o.temp(t) : o.temp) : ""), o.bg || "#1A2350", 1);
const chainPic = (cols, show) => objPic((t) => TF(0, 0, .52, chain909(t, cols, { z: 46, aw: 120, show })), "#FFF8EC", 1);

/* ---------------------------------------------------------------- the trio at the whiteboard and the dive ---------------------------------------------------------------- */
const TZC = [960, 560], TZZ = 1;
const torchWide = (t) => boardWide(t, { board: { torchOn: 1 }, pp: [[0, "thinking"]], mp: [[0, "cheer"]], bp: [[0, "arms_crossed"]], po: idleBud606(t, 11, 3), mo: idleBud606(t, 12, 2), bo: { noreact: true, ...idleBud606(t, 13, -3) } });
const zoomAt = () => B2S(TZC, TZZ, 1420 + 210 * .34, BRD909.y1 + 4);   // the torch's lens on the ledge
// the torch's energy chain lighting in turn under three small pictures (battery, the bar on a wire, the lit bulb)
function shotChainCard(t, o = {}) { const ch = (i) => clamp((t - MK(["zthree", "zorder", "zarrows"][i]) + .1) / .3);
  return softGround("#FFF4E6", "#F2D3B0", 341) + TF(400, 420, .6, battery707({ L: 420, H: 170 })) + TF(960, 420, .9, bar909(0, 0, 1)) + TF(1500, 470, 1.2, lamp707(1))
    + TF(960, 700, 1, chain909(t, CH_BT909, { z: 48, aw: 130, show: (i) => o.all ? 1 : ch(i), arr: (i) => o.all ? 1 : ch(i + 1), hi: (i) => o.hi ? o.hi(i) : 0 }))
    + (o.name ? chipA(t, MK("zchain") - .1, 960, 940, "AN ENERGY CONVERSION CHAIN", 50, "#fff", "#1F8A4C") : ""); }
const SH_ZOOM = () => [
  /* 1 WIDE (the torch scene opens on its wide): the trio at the whiteboard, the torch switched on on the ledge */
  { t0: SCN.torch.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "board-torch"], scene: "torch", label: "WIDE: the whiteboard: the trio in front of it; the battery torch switched on, on the ledge; Heart: Let's find out. ZOOM IN on the torch!",
    render: (t) => torchWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the switched-on torch */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["torch"], scene: "torch", label: "MOVE 1/2: ZOOM IN! into the switched-on torch on the ledge: its circuit, cut away",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomAt();
      return zoomThrough(u, lx, ly, torchWide(t), shotTorch(MK("move") + .7, {})) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["torch-cut"], scene: "torch", label: "INSERT: inside the torch, cut away: battery, switch (on), wires, bulb (lit); the ELECTRICAL ENERGY bar on the bottom wire (full): WHERE WAS ITS LIGHT BEFORE?",
    render: (t) => shotTorch(t, { ask: ["zwhere", "THE TORCH IS ON. WHERE WAS ITS LIGHT BEFORE?"] }) + HUD(t) },
  zCU("z102", "z102b", "basil", "full-of-light-guess", "the battery", { g0: "#123A2C", g1: "#1E5A44", seed: 801, pic: battPic, pbg: "#FFF3DC", pre: "arms_crossed", post: "arms_crossed", over: chipOver("zfull", "THE BATTERY IS FULL OF LIGHT?", 40, "#fff", GREY) }),
  /* the test: the battery slides out of the torch into the dark (the torch goes off); the dark closes round it: no glow */
  { t0: gapCut("z102b", "z102c"), kind: "INS", subj: ["battery-out"], scene: "torch", label: "INSERT: the test: the battery slides out of the torch (the torch goes off) and is left alone in the dark: no glow at all",
    render: (t) => { const d = clamp((t - LA("z102c") - 2.2) / .6); return shotTorch(t, { ask: ["ztest", "LET'S TEST THAT"] }) + (d > 0 ? OP(d, battDark909(t)) : "") + (d > .5 ? chipA(t, MK("zdark") - .1, 960, 200, "THE BATTERY, ALONE IN THE DARK", 46, "#fff", "#2B2147") : "") + HUD(t); } },
  zCU("z102c", "z102d", "momo", "not-glowing", "the battery in the dark", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 803, pic: darkPic, pbg: "#0B0A1C", pre: "surprised", post: "surprised", over: chipOver("znoglow", "NOT GLOWING: NO LIGHT AT ALL", 40, "#fff", "#2B2147") }),
  zCU("z102d", "z102e", "pip", "off-without", "the torch without its battery", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 805, pic: torchPic({ out: 1 }), pbg: "#16122E", pre: "thinking", post: "thinking", over: chipOver2(["zoff", "THE TORCH IS OFF WITHOUT IT", 38, "#fff", "#2B2147"], ["zgives", "THE BATTERY GIVES IT ENERGY", 38, P.sun]) }),
  zCU("z102e", "z102f", "basil", "changes-form", "the torch, the battery back", { side: "R", g0: "#26324A", g1: "#34425E", seed: 807, pic: torchPic({ out: 0 }), pbg: "#16122E", pre: "thinking", post: "thinking", over: chipOver2(["zgoes", "ENERGY GOES IN, LIGHT COMES OUT", 34, "#fff", "#2F6FD6"], ["zchanges", "IT CHANGES FORM!", 46, P.sun]) }),
  /* ENERGY CONVERSION: the battery -> the lit bulb; CONVERTED pops */
  { t0: gapCut("z102f", "z102g"), kind: "INS", subj: ["conversion"], scene: "torch", label: "INSERT: the battery and the lit bulb, an arrow between: ENERGY CHANGING FORM = ENERGY CONVERSION; CHANGED = CONVERTED (CONVERTED pops)",
    render: (t) => softGround("#1A2350", "#2A3570", 311) + TF(520, 520, .9, battery707({ L: 420, H: 170 })) + `<path d="M830 520 H1120" stroke="${P.sun}" stroke-width="18" stroke-linecap="round"/><path d="M1090 485 L1135 520 L1090 555" stroke="${P.sun}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` + TF(1420, 600, 1.7, lamp707(1))
      + chipA(t, MK("zconv") - .1, 960, 170, "ENERGY CHANGING FORM = ENERGY CONVERSION", 44, "#fff", "#1F8A4C") + chipA(t, MK("kwconv") - 1.2, 960, 300, "CHANGED = CONVERTED", 40, P.sun) + HUD(t) },
  /* card 1 (Basil) here: s3.js msCard(0). Then: what does the battery store? */
  { t0: gapCut("m101", "z103"), kind: "INS", subj: ["battery-dark"], scene: "torch", label: "INSERT: the battery alone in the dark again: WHAT FORM OF ENERGY DOES THE BATTERY STORE?",
    render: (t) => battDark909(t) + askChip(t, MK("zstore") - .1, 960, 200, "WHAT FORM OF ENERGY DOES THE BATTERY STORE?", 42) + HUD(t) },
  zCU("z103", "z103b", "momo", "stores-elec-guess", "the battery", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 809, pic: battPic, pbg: "#FFF3DC", pre: "cheer", post: "cheer", over: chipOver("zelec", "IT STORES ELECTRICAL ENERGY?", 40, "#fff", GREY) }),
  { t0: gapCut("z103b", "z103c"), kind: "INS", subj: ["switch-off"], scene: "torch", label: "INSERT: the torch cut away: the switch turns OFF (CLICK!): the bulb goes off, the ELECTRICAL ENERGY bar on the wire is empty",
    render: (t) => shotTorch(t, { ask: ["zbar", "LOOK AT THE ELECTRICAL ENERGY BAR"], chips: [["zswoff", 760, 250, "SWITCH OFF", 40, "#fff", "#2B2147"]] }) + sfxWord(t, MK("zswoff") + .05, 760, 560, "CLICK!", { size: 60, d: .8, rot: 6 }) + HUD(t) },
  zCU("z103c", "z103d", "momo", "bar-empty", "the empty bar", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 811, pic: torchPic({ closed: 0 }, [1200, 760], .9), pbg: "#16122E", pre: "surprised", post: "surprised", over: chipOver("zempty", "THE BAR IS EMPTY!", 46, "#fff", "#2B2147") }),
  /* the drawing of the inside of a battery */
  { t0: gapCut("z103d", "z103e"), kind: "INS", subj: ["battery-drawing"], scene: "torch", label: "INSERT: A DRAWING OF THE INSIDE OF A BATTERY: chemicals, labelled CHEMICALS; Drawing only. Never open a real battery.: WHAT DO YOU SEE?",
    render: (t) => battInside909(t) + askChip(t, MK("zdraw") - .1, 1180, 110, "WHAT DO YOU SEE?", 42) + HUD(t) },
  zCU("z103e", "z103f", "pip", "chemicals", "the battery drawing", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 813, pic: insidePic, pbg: "#FFFDF6", pre: "thinking", post: "surprised", over: chipOver2(["zchem", "CHEMICALS!", 46, "#fff", "#1F8A4C"], ["zstored", "THE ENERGY IS STORED IN THEM", 36, P.sun]) }),
  { t0: gapCut("z103f", "z103g"), kind: "INS", subj: ["cpe"], scene: "torch", label: "INSERT: the battery drawing: CHEMICAL POTENTIAL ENERGY",
    render: (t) => battInside909(t) + chipA(t, MK("zcpe") - .1, 1100, 110, "CHEMICAL POTENTIAL ENERGY", 50, P.sun) + HUD(t) },
  zCU("z103g", "z103h", "momo", "starts-cpe", "the chain's first chip", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 815, pic: chainPic([["CHEMICAL POTENTIAL"]]), pbg: "#FFF8EC", pre: "surprised", post: "cheer", over: chipOver2(["zstarts", "THE TORCH STARTS WITH CHEMICAL POTENTIAL", 30, P.sun], [LB("z103h") - .9, "NOT ELECTRICAL!", 42, "#fff", "#2B2147"]) }),
  /* switch on */
  { t0: gapCut("z103h", "z104"), kind: "INS", subj: ["switch-on"], scene: "torch", label: "INSERT: SWITCH ON! (CLICK!): the bulb lights, the bar on the wire is full: HOW DOES THE ENERGY REACH THE BULB?",
    render: (t) => shotTorch(t, { ask: ["zreach", "HOW DOES THE ENERGY REACH THE BULB?"], chips: [["zswon", 760, 250, "SWITCH ON", 40, P.sun]] }) + sfxWord(t, MK("zswon") + .05, 760, 560, "CLICK!", { size: 60, d: .8, rot: -6 }) + HUD(t) },
  zCU("z104", "z104b", "basil", "one-step-guess", "the lit bulb", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 817, pic: bulbPic(), pre: "arms_crossed", post: "arms_crossed", over: chipOver("zstraight", "STRAIGHT THERE AS LIGHT? ONE STEP?", 34, "#fff", GREY) }),
  { t0: gapCut("z104b", "z104c"), kind: "INS", subj: ["wires"], scene: "torch", label: "INSERT: the torch cut away, on: the wires red-traced: ARE THEY GLOWING?",
    render: (t) => shotTorch(t, { ask: ["zwires", "LOOK AT THE WIRES. ARE THEY GLOWING?"] }) + redTrace(`M${TC909.x0} ${TC909.y1} V${TC909.y0} H${TC909.sw - 60}`, clamp((t - MK("zwires")) / 1.2), 8) + HUD(t) },
  zCU("z104c", "z104d", "pip", "bar-full", "the full bar", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 819, pic: torchPic({}, [1200, 760], .9), pbg: "#16122E", pre: "thinking", post: "surprised", over: chipOver2([LA("z104d") + .3, "THE WIRES DO NOT GLOW", 38, "#fff", "#2B2147"], ["znow", "THE BAR IS FULL NOW!", 42, P.sun]) }),
  { t0: gapCut("z104d", "z104e"), kind: "INS", subj: ["gap"], scene: "torch", label: "INSERT: a gap opens in the right-hand wire: WHAT IF WE MAKE A GAP?",
    render: (t) => shotTorch(t, { ask: ["zgap", "WHAT IF WE MAKE A GAP IN THE CIRCUIT?"] }) + redTrace(ringTrace(TC909.x1, TC909.gy, 110), clamp((t - MK("zgap") - .3) / .6), 9) + HUD(t) },
  zCU("z104e", "z104f", "momo", "gap-off", "the gap", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 821, pic: torchPic({}, [1150, 640], .7), pbg: "#16122E", pre: "surprised", post: "surprised", over: chipOver2(["zbar2", "THE BAR IS EMPTY", 42, "#fff", "#2B2147"], ["zbulboff", "THE BULB GOES OFF!", 42, P.sun]) }),
  zCU("z104f", "z104g", "basil", "cpe-to-ee", "the circuit closed again", { g0: "#26324A", g1: "#34425E", seed: 823, pic: torchPic({}, [1000, 640], .62), pbg: "#16122E", pre: "thinking", post: "thinking", over: chipOver2(["zclosed", "IN THE CLOSED CIRCUIT", 40, "#fff", "#2F6FD6"], ["zinto", "CHEMICAL POTENTIAL -> ELECTRICAL", 34, P.sun]) }),
  /* the bulb: light spreads; the thermometer beside it; heat */
  { t0: gapCut("z104g", "z105"), kind: "INS", subj: ["bulb-out"], scene: "torch", label: "INSERT: the torch cut away, on: light spreads from the bulb: WHAT DOES IT GIVE OUT?",
    render: (t) => shotTorch(t, { ask: ["zbulb", "NOW THE BULB. WHAT DOES IT GIVE OUT?"] }) + HUD(t) },
  zCU("z105", "z105b", "basil", "only-light-guess", "the lit bulb", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 825, pic: bulbPic({ spread: 1 }), pre: "arms_crossed", post: "arms_crossed", over: chipOver("zonly", "ONLY LIGHT?", 48, "#fff", GREY) }),
  { t0: gapCut("z105b", "z105c"), kind: "INS", subj: ["thermometer"], scene: "torch", label: "INSERT: the torch cut away: a thermometer BESIDE the bulb (not touching), 28 °C: LOOK AT THE THERMOMETER",
    render: (t) => shotTorch(t, { ask: ["ztherm", "LOOK AT THE THERMOMETER BESIDE THE BULB", 820, 140, 40] }) + redTrace(ringTrace(1450, 250, 150), clamp((t - MK("ztherm")) / .6), 8) + HUD(t) },
  zCU("z105c", "z105d", "momo", "28-to-35", "the thermometer beside the bulb", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 827, pic: bulbPic({ spread: 1, temp: tempV }), pre: "surprised", post: "cheer", over: chipOver2(["zwas", "IT WAS 28 °C", 40, "#fff", "#2B2147"], ["zrise", "NOW IT IS 35 °C!", 44, P.sun]) }),
  zCU("z105d", "z105e", "pip", "air-heat", "heat arrows from the bulb", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 829, pic: bulbPic({ spread: 1, heat: 1, temp: 35 }), pre: "thinking", post: "surprised", over: chipOver("zgains", "THE AIR GAINS HEAT FROM THE BULB!", 36, P.sun) }),
  zCU("z105e", "z105f", "basil", "light-and-heat", "the bulb, light and heat", { g0: "#26324A", g1: "#34425E", seed: 831, pic: torchPic({}, [1150, 420], .6), pbg: "#16122E", pre: "thinking", post: "arms_crossed", over: chipOver2(["zlh", "ELECTRICAL -> LIGHT AND HEAT", 36, P.sun], ["zboth", "BOTH!", 50, "#fff", "#E8473B"]) }),
  { t0: gapCut("z105f", "z105g"), kind: "INS", subj: ["bulb-big"], scene: "torch", label: "INSERT: the bulb big: light spreading out, heat arrows in every direction (LIGHT ENERGY pops; HEAT ENERGY)",
    render: (t) => softGround("#3A1A12", "#5A2A1A", 331) + lightSpread909(t, 960, 420, 1, 600) + TF(960, 640, 3, lamp707(1)) + heatAll909(t, 960, 400, 1, 300, 10) + chipA(t, MK("zheat") - .1, 1500, 170, "HEAT ENERGY", 50, "#fff", "#E8473B") + HUD(t) },
  zCU("z105g", "z106", "momo", "relay", "the chain", { t0: kwCut("z105g", "z106", "kwle"), g0: "#5A1E36", g1: "#7A2E4E", seed: 833, pic: chainPic(CH_BT909), pbg: "#FFF8EC", pre: "surprised", post: "cheer", over: chipOver("zrelay", "LIKE A RELAY RACE!", 46, P.sun) }),
  zCU("z106", "z106b", "pip", "three-steps", "the chain", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 835, pic: chainPic(CH_BT909), pbg: "#FFF8EC", pre: "thinking", post: "cheer", over: chipOver2(["zthree", "THREE STEPS, IN ORDER", 40, "#fff", "#2F6FD6"], ["zarrows", "WITH ARROWS!", 46, P.sun]) }),
  { t0: gapCut("z106b", "z106c"), kind: "INS", subj: ["chain-named"], scene: "torch", label: "INSERT: the torch's chain, each chip lighting in turn: CHEMICAL POTENTIAL -> ELECTRICAL -> LIGHT and HEAT: AN ENERGY CONVERSION CHAIN",
    render: (t) => shotChainCard(t, { all: 1, name: 1, hi: (i) => { const a = LA("z106c") + .3 + i * .9; return pulse(t, a, .05, .8); } }) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE THROUGH A HAND-CRANK TORCH ---------------------------------------------------------------- */
// the handle's turn (degrees): turning from the scene's start, slowing to a stop at "Stop", turning again for r107
const SPD = 200, STOPA = () => MK("rstop") + .1, STOPD = 1.2, AGAIN = () => LA("r107") - .2;
function crankRot(t) { const t0 = SCN.crank.t0, a = STOPA(), g = AGAIN();
  if (t < a) return SPD * (t - t0);
  const base = SPD * (a - t0), u = clamp((t - a) / STOPD), stop = base + SPD * STOPD * (u - u * u / 2);
  return t < g ? stop : stop + SPD * (t - g) * clamp((t - g) / .8 + .2); }
const turning = (t) => t < STOPA() + STOPD * .8 || t >= AGAIN();
const crankBar = (t) => { const r0 = MK("rbar") - .2, r1 = MK("rrise") + .6, f0 = MK("rwatch"), f1 = MK("rfade") + .4, g = AGAIN() + .3;
  if (t < r0) return 0; if (t < f0) return eio(clamp((t - r0) / (r1 - r0))); if (t < g) return 1 - eio(clamp((t - f0) / (f1 - f0))); return eio(clamp((t - g) / 1.4)); };
const crankTemp = (t) => 28 + 4 * crankBar(t - 1.5);
const crankS = (t, o = {}) => ({ rot: crankRot(t), spark: turning(t) && crankBar(t) > .05 ? 1 : 0, bar: crankBar(t), heat: t >= MK("rhe") - .2 ? crankBar(t) : 0, temp: t >= MK("rbulb") - .2 ? crankTemp(t) : undefined, ...o });
// the trio stand still on the platform at the big gear's hub (they ride; nobody walks)
const rideTrio = (t, o = {}) => stageCast("pip", CI909.px - 120, CI909.py - 10, 150, t, { poses: o.pp || [[0, "surprised"]], look: 2, noreact: !o.pp })
  + stageCast("momo", CI909.px, CI909.py - 10, 156, t, { poses: o.mp || [[0, "cheer"]], noreact: !o.mp })
  + stageCast("basil", CI909.px + 120, CI909.py - 10, 160, t, { flip: true, poses: o.bp || [[0, "surprised"]], look: -2, noreact: !o.bp });
function shotInside(t, o = {}) { let s = crankIn909(t, crankS(t, o.st || {}));
  if (o.trio !== false) s += rideTrio(t, o.trioO || {});
  if (o.ask) s += askChip(t, MKa(o.ask[0]) - .1, o.ask[2] || 1180, o.ask[3] || 120, o.ask[1], o.ask[4] || 40);
  (o.chips || []).forEach((c) => { s += chipA(t, MKa(c[0]) - .1, c[1], c[2], c[3], c[4] || 40, c[5] || P.sun, c[6] || P.ink); });
  return s; }
const insidePicR = (c, z, st = {}) => fullPic((t) => crankIn909(t, crankS(t, st)), c[0], c[1], z);
const crankOutPic = objPic((t) => TF(0, 0, .5, crank909(t, { ang: crankRot(t), light: crankBar(t) })) + redTrace(ringTrace(-60, 5, 80), 1, 7), "#FFF3DC", 1);
// the wide: the hand-crank torch big on a table beside its home emergency kit box; the trio stand at the left
const CRX = 1180, CRY = 640, CRK = 1.3;
function crankWide(t, o = {}) { return softGround("#FFF3DC", "#FFFFFF", 351) + `<rect x="0" y="880" width="1920" height="200" fill="url(#e808Table)"/><path d="M0 880 H1920" stroke="${P.ink}" stroke-width="6"/>`
  + `<g transform="translate(1680 880)"><rect x="-170" y="-200" width="340" height="200" rx="18" fill="#E8473B" stroke="${P.ink}" stroke-width="7"/><rect x="-40" y="-150" width="80" height="80" rx="8" fill="#fff"/><path d="M0 -140 V-80 M-30 -110 H30" stroke="#E8473B" stroke-width="18"/>${T(0, -26, "EMERGENCY KIT", 26, "#fff", { ls: 2 })}</g>`
  + TF(CRX, CRY, CRK, crank909(t, { ang: o.ang !== undefined ? o.ang : crankRot(t), light: 0 }))
  + (o.bare ? "" : stageCast("basil", 650, 1062, 350, t, { poses: o.bp || [[0, "thinking"]], look: 3, ...(o.bo || {}) })
  + stageCast("momo", 415, 1066, 340, t, { poses: o.mp || [[0, "cheer"]], look: 3, ...(o.mo || {}) })
  + stageCast("pip", 180, 1068, 320, t, { poses: o.pp || [[0, "surprised"]], look: 3, ...(o.po || {}) })); }
const handleScr = () => [CRX + CRK * -120, CRY + CRK * 10];
const RA = () => MK("shrinkmove") + TRX.dur(TRS, "shrink");
function shotWave(t, o = {}) { const w0 = LA("r108") + .2;
  return shotInside(t, { trio: false, ...(o.bare ? {} : {}) }) + (o.bare ? "" : rideTrio(t, { pp: [[0, "sit"], ...waveOnce(w0)], mp: [[0, "cheer"], ...waveOnce(w0 + .3)], bp: [[0, "arms_crossed"], [LA("r107") - .15, "sit"], [LB("r107") + .12, "arms_crossed"], [w0 + .5, "waving"], [w0 + 1.8, "arms_crossed"]] })
    + say("r107", 960, 260, t, { maxW: 520 }) + say("r108", 960, 260, t, { maxW: 520 })); }
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return crankWide(t, { ang: crankRot(t), bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 1 WIDE (the ride opens on its wide): the hand-crank torch big on the table, its emergency kit box; the trio at the left */
  { t0: SCN.crank.t0, kind: "WIDE", subj: ["crank-torch", "pip", "momo", "basil"], scene: "crank", label: "WIDE: a hand-crank torch from a home emergency kit, big on a table, its handle turning; the trio at the left; Heart: Shrink down, everyone, and ride through a hand-crank torch!",
    render: (t) => crankWide(t, { po: idleBud606(t, 21, 3), mo: idleBud606(t, 22, 3), bo: idleBud606(t, 23, 3) }) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK along the handle into the torch */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: (t) => crankWide(t, {}), dst: (t) => shotInside(t, { trio: false }), at: handleScr(), scene: "crank", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio zap along the handle into the hand-crank torch` }),
  { t0: RA(), kind: "MED", subj: ["pip", "momo", "basil", "gears"], scene: "crank", label: "MEDIUM: inside the hand-crank torch: the trio tiny, standing still on the platform at the big gear's hub while the gears turn round them (WHIRR!), far from the wires; Momo: Ooh! The handle is whirling us round!", away: 1,
    render: (t) => shotInside(t, { trioO: { mp: act("r102", "cheer", "cheer"), pp: [[0, "surprised"]], bp: [[0, "surprised"]] } }) + sfxWord(t, RA() + .3, 900, 760, "WHIRR!", { size: 70, d: 1.2, rot: -6 }) + say("r102", 900, 260, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "INS", subj: ["inside-find"], scene: "crank", label: "INSERT: inside the hand-crank torch: gears, a generator, wires, a bulb; no battery anywhere: CAN YOU FIND A BATTERY?", away: 1,
    render: (t) => TF(-290, -100, 1.17, crankIn909(t, { ...crankS(t), noHead: 1 })) + askChip(t, MKa("rfind") - .1, 760, 170, "CAN YOU FIND A BATTERY IN HERE?", 40) + HUD(t) },
  rCU("r103", "r103b", "basil", "no-battery", "inside the torch", { g0: "#123A2C", g1: "#1E5A44", seed: 851, pic: insidePicR([1000, 500], .55), pbg: "#20193E", pre: "arms_crossed", post: "arms_crossed", over: chipOver2([LA("r103b") + .2, "NO BATTERY", 44, "#fff", "#2B2147"], ["rcannot", "SO IT CANNOT LIGHT UP?", 40, "#fff", GREY]) }),
  { t0: gapCut("r103b", "r103c"), kind: "INS", subj: ["handle"], scene: "crank", label: "INSERT: inside, an inset of the handle outside turning (red-traced): LOOK AT THE HANDLE: WHAT IS IT DOING?", away: 1,
    render: (t) => shotInside(t) + roundPanel(1490, 580, 200, `<rect x="1290" y="380" width="400" height="400" fill="#FFF3DC"/>` + TF(1540, 580, .5, crank909(t, { ang: crankRot(t), light: 0 })) + redTrace(ringTrace(1540 - 60, 585, 78), clamp((t - MK("rhandle")) / .7), 7), "#FFF3DC", "hdl909") + askChip(t, MK("rhandle") - .1, 1180, 120, "LOOK AT THE HANDLE. WHAT IS IT DOING?") + HUD(t) },
  rCU("r103c", "r103d", "momo", "turning-ke", "the turning handle", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 853, pic: crankOutPic, pbg: "#FFF3DC", pre: "surprised", post: "cheer", over: chipOver2(["rturn", "TURNING!", 48, "#fff", "#2F6FD6"], ["rke", "KINETIC ENERGY", 46, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("r103d", "r104"), kind: "INS", subj: ["gears-wires"], scene: "crank", label: "INSERT: the turning gears and the generator, the wires running to the bulb: WHAT WILL THE TURNING PARTS SEND INTO THE WIRES?", away: 1,
    render: (t) => TF(-380, -200, 1.4, crankIn909(t, { ...crankS(t), noHead: 1 })) + askChip(t, MK("rparts") - .1, 1100, 120, "WHAT WILL THE TURNING PARTS SEND INTO THE WIRES?", 36) + HUD(t) },
  rCU("r104", "r104b", "pip", "wires-spin-guess", "the wires", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 855, pic: insidePicR([1450, 480], .7), pbg: "#20193E", pre: "thinking", post: "thinking", over: chipOver2([LA("r104b") + .2, "KINETIC ENERGY?", 42, "#fff", GREY], ["rspin", "WILL THE WIRES SPIN TOO?", 40, "#fff", GREY]) }),
  { t0: gapCut("r104b", "r104c"), kind: "INS", subj: ["wires-bar"], scene: "crank", label: "INSERT: inside: the wires stay still while sparks run along them (ZAP!); the ELECTRICAL ENERGY bar starts to rise: LOOK AT THE WIRES, AND THE BAR", away: 1,
    render: (t) => shotInside(t, { ask: ["rlook", "LOOK AT THE WIRES, AND THE BAR"] }) + sfxWord(t, MK("rbar"), 1400, 260, "ZAP!", { size: 70, d: .9, rot: 6 }) + HUD(t) },
  rCU("r104c", "r104d", "momo", "bar-rising", "the wires and the bar", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 857, pic: insidePicR([1450, 640], .62), pbg: "#20193E", pre: "surprised", post: "cheer", over: chipOver2(["rstill", "THE WIRES ARE STILL", 40, "#fff", "#2B2147"], ["rrise", "THE BAR IS RISING!", 44, P.sun]) }),
  rCU("r104d", "r104e", "pip", "ke-to-ee", "the gears and the generator", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 859, pic: insidePicR([820, 470], .6), pbg: "#20193E", pre: "surprised", post: "cheer", over: chipOver2(["rconvert", "THE TURNING PARTS CONVERT IT", 36, "#fff", "#2F6FD6"], ["ree", "KINETIC -> ELECTRICAL", 40, P.sun]) }),
  { t0: gapCut("r104e", "r105"), kind: "INS", subj: ["bulb-crank"], scene: "crank", label: "INSERT: the bulb close, lit, a thermometer beside it (not touching): AND WHAT HAPPENS AT THE BULB?", away: 1,
    render: (t) => TF(-1500, -260, 1.9, crankIn909(t, crankS(t, { platform: false }))) + askChip(t, MK("rbulb") - .1, 700, 140, "AND WHAT HAPPENS AT THE BULB?") + HUD(t) },
  rCU("r105", "r105b", "basil", "ee-to-lh", "the lit bulb", { g0: "#26324A", g1: "#34425E", seed: 861, pic: bulbPic({ heat: 1, temp: crankTemp, bg: "#20193E" }), pre: "thinking", post: "arms_crossed", over: chipOver2(["rlights", "IT LIGHTS UP!", 44, P.sun], ["rle", "ELECTRICAL -> LIGHT AND HEAT", 36, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("r105b", "r106"), kind: "INS", subj: ["stop-ask"], scene: "crank", label: "INSERT: inside, everything turning, the bulb lit: WHAT IF WE STOP TURNING?", away: 1,
    render: (t) => shotInside(t, { ask: ["rwhatif", "WHAT IF WE STOP TURNING?"] }) + HUD(t) },
  rCU("r106", "r106b", "momo", "stays-guess", "the lit bulb", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 863, pic: bulbPic({ bg: "#20193E" }), pre: "cheer", post: "cheer", over: chipOver("rbright", "IT STAYS BRIGHT?", 46, "#fff", GREY) }),
  { t0: gapCut("r106b", "r106c"), kind: "INS", subj: ["stop"], scene: "crank", label: "INSERT: the handle stops: the gears slow to a stop, the bar falls, the bulb fades: STOP THE HANDLE. WATCH THE BULB.", away: 1,
    render: (t) => TF(-700, -230, 1.45, crankIn909(t, { ...crankS(t, { platform: false }), noHead: 1 })) + askChip(t, MK("rstop") - .1, 960, 140, "STOP THE HANDLE. WATCH THE BULB.") + HUD(t) },
  rCU("r106c", "r106d", "momo", "fading", "the fading bulb", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 865, pic: (tt, px, py, r) => objPic((t) => TF(0, 130, 1.9, lamp707(crankBar(t))), "#20193E", 1)(tt, px, py, r), pbg: "#20193E", pre: "surprised", post: "surprised", over: chipOver("rfade", "THE LIGHT IS FADING!", 44, "#fff", "#2B2147") }),
  rCU("r106d", "r106e", "pip", "nothing-convert", "the still gears", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 867, pic: insidePicR([650, 560], .62), pbg: "#20193E", pre: "thinking", post: "thinking", over: chipOver2([LA("r106e") + .3, "NO KINETIC ENERGY", 42, "#fff", "#2B2147"], ["rnone", "NOTHING TO CONVERT", 42, P.sun]) }),
  { t0: gapCut("r106e", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "wave"], scene: "crank", label: "MEDIUM: the handle turns again, the bulb lights; Basil: No battery needed. Just paws. Noted.; the trio wave goodbye on the platform; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [CI909.px, CI909.py - 80], scene: "crank", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size by the hand-crank torch` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "crank-back"], scene: "crank", label: "WIDE: back to size: the trio by the hand-crank torch", render: (t) => shotBackSize(t) + HUD(t) },
];
