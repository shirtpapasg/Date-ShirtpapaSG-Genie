// s3.js: P6 EP8 Explained: SIDE BY SIDE (three panels of Singapore's National Day fireworks over Marina Bay, seen from FAR across the water,
// a small crowd on the near shore: panel 1 light energy (Pip); Basil's guess (just for looking at: GREY); eyes closed, listen: the picture
// dims, the far-off bursts are heard (BOOM!); Pip (still hears them); Momo (another form: it lets us hear); SOUND ENERGY pops; card 2 (Momo);
// Basil (I missed one); panel 3: the air near one burst, a thermometer picture: up (gains heat), down as it fades (loses heat to the cooler
// air); Momo (temperature: they go together); RELATED TO; card 3 (Momo); see it, hear it, feel it; fireworks only from far away), SPOT THE
// MISTAKE (Basil's MY NOTES, line 2 "We see a lamp because light energy comes out of our eyes."; the ring; Pip spots it; the test: a dark
// room, the lamp off: nothing seen; the lamp on: arrows from the lamp INTO the eye; ENTERS; Basil fixes his own line; Pip reads the mark
// sentence; YOU +1), THE ANSWER (the three things again: Pip and Momo drop their picks, Basil says why; card 2 lights; Basil's guess (the
// switch makes it: GREY); green chips in the battery turning into yellow in the wire; CONVERTED; Pip's whole sentence; YOU +1, Basil +1), THE
// PAYOFF (the void deck: Momo puts the battery in the robot and slides its switch on (CLICK!): its eyes light, it waves), the MARK SENTENCE
// cards (3, all Momo), THE CLOSE, the KEY-WORD SHELF and the shot list.
/* a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance and a small nod-hop every 2-3 s */
const idleBud606 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
/* ---------------------------------------------------------------- the fireworks over the bay ---------------------------------------------------------------- */
const fwCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "fireworks" });
// the three panels side by side (panel 1 light, 2 sound, 3 heat); o.hi a panel lit, o.labels the panel names
function shotTriptych(t, o = {}) { const xs = [330, 960, 1590], labs = ["1 LIGHT?", "2 ?", "3 ?"];
  let s = softGround("#3A2E6E", "#5A4A9A", 401);   // a lighter ground than the bay, so the cut to one panel big changes the picture
  xs.forEach((x, i) => { const cid = "tp808_" + i, W = 580, H = 560, y0 = 300;
    s += `<g filter="url(#drop)"><rect x="${x - W / 2}" y="${y0}" width="${W}" height="${H}" rx="24" fill="#0B1030"/></g><clipPath id="${cid}"><rect x="${x - W / 2}" y="${y0}" width="${W}" height="${H}" rx="24"/></clipPath>`
      + `<g clip-path="url(#${cid})">${TF(x - W / 2, y0, H / 1080, `<g transform="translate(${-(1920 - W * 1080 / H) / 2} 0)">${bay808(t + i * 1.3, { mode: i + 1, heat: i === 2 ? 1 : 0, burst: i === 2 ? .45 : undefined })}</g>`)}</g>`
      + `<rect x="${x - W / 2}" y="${y0}" width="${W}" height="${H}" rx="24" fill="none" stroke="${o.hi === i + 1 ? P.sun : "#fff"}" stroke-width="${o.hi === i + 1 ? 12 : 6}"/>`
      + `<circle cx="${x - W / 2 + 50}" cy="${y0 + 50}" r="34" fill="${P.sun}" stroke="${P.ink}" stroke-width="5"/>` + T(x - W / 2 + 50, y0 + 64, String(i + 1), 40, P.ink); });
  if (o.chip) s += chipA(t, o.chip[0], 960, 960, o.chip[1], 44, P.sun);
  if (o.ask) s += askChip(t, MK(o.ask[0]) - .1, 960, 160, o.ask[1]);
  return s; }
const bayPic = (o = {}, c = [960, 500], z = .6) => fullPic((t) => bay808(t, o), c[0], c[1], z);
// the listen test: the picture dims at the mark; the far-off bursts are only heard (BOOM!)
const LSN = () => MK("listen");
const dimU = (t) => clamp((t - LSN()) / .4) * (1 - clamp((t - LB("s102d") - .2) / .6));
function shotListen(t) { return bay808(t, { mode: 2, dim: dimU(t) }) + chipA(t, MK("sclose") - .1, 960, 160, "CLOSE YOUR EYES AND LISTEN", 48, "#fff", "#2F6FD6")
  + sfxWord(t, LSN() + .3, 620, 420, "BOOM!", { size: 90, d: .9, rot: -8 }) + sfxWord(t, LSN() + 1.1, 1320, 360, "BOOM!", { size: 80, d: .8, rot: 6 }); }
// panel 3: one burst, its heat arrows; a thermometer picture for the air near it: up, then down as the burst fades
const THU = () => MK("stherm") + .3, THD = () => MK("sfades") + .3;
const thermV = (t) => t < THU() ? .25 : t < THD() ? lerp(.25, .8, eio(clamp((t - THU()) / 2))) : lerp(.8, .3, eio(clamp((t - THD()) / 2.2)));
const burstU = (t) => t < THD() ? .45 : lerp(.45, .97, clamp((t - THD()) / 2.2));
function shotTherm(t, o = {}) { const cid = "th808";
  return softGround("#141A3A", "#232B5A", 411) + `<g filter="url(#drop)"><rect x="60" y="230" width="1180" height="760" rx="28" fill="#0B1030"/></g><clipPath id="${cid}"><rect x="60" y="230" width="1180" height="760" rx="28"/></clipPath>`
    + `<g clip-path="url(#${cid})">${TF(60, 230, 760 / 1080, `<g transform="translate(${-(1920 - 1180 * 1080 / 760) / 2} 0)">${bay808(t, { mode: 3, burst: burstU(t), heat: 1 - clamp((t - THD()) / 1.5) })}</g>`)}</g>`
    + `<g filter="url(#drop)"><rect x="1300" y="230" width="560" height="760" rx="28" fill="#FFFDF6"/></g>` + T(1580, 300, "THE AIR NEAR THE BURST", 32, INK808)
    + TF(1560, 900, 1.05, therm808({ v: thermV(t) }))
    + (o.ask ? askChip(t, MK(o.ask[0]) - .1, o.ask[2] || 650, 150, o.ask[1], o.ask[3] || 44) : "") + (o.chip ? chipA(t, o.chip[0], 650, 150, o.chip[1], 44, o.chip[2] || P.sun, o.chip[3] || P.ink) : ""); }
const thermPic = fullPic((t) => shotTherm(t), 1300, 600, .5);
const SH_FIRE = () => [
  { t0: SCN.fireworks.t0, kind: "INS", subj: ["triptych"], scene: "fireworks", label: "INSERT: SIDE BY SIDE: three panels of Singapore's National Day fireworks over Marina Bay, seen from far across the bay (a small crowd on the near shore)",
    render: (t) => shotTriptych(t, { chip: [MK("sfar") - .1, "NATIONAL DAY FIREWORKS, FROM FAR ACROSS THE BAY"] }) + HUD(t) },
  { t0: gapCut("s101", "s101b"), kind: "INS", subj: ["panel-1"], scene: "fireworks", label: "INSERT: panel 1 big: the bursts of colour opening over the bay, reflected in the water: WHICH FORM OF ENERGY?",
    render: (t) => bay808(t, { mode: 1 }) + askChip(t, MK("sfirst") - .1, 960, 150, "PICTURE 1: WHICH FORM OF ENERGY?") + HUD(t) },
  fwCU("s101b", "s101c", "pip", "light-see", "the bursts of colour", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 901, pic: bayPic({ mode: 1 }), pbg: "#0B1030", pre: "thinking", post: "cheer", over: chipOver2(["slight", "LIGHT ENERGY", 46, P.sun], ["scolour", "WE SEE THE BURSTS OF COLOUR", 36, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("s101c", "s102"), kind: "INS", subj: ["panel-1-ask"], scene: "fireworks", label: "INSERT: panel 1 again: IS LIGHT ENERGY THE ONLY FORM OF ENERGY HERE?", render: (t) => bay808(t + 2, { mode: 1 }) + askChip(t, MK("sonly") - .1, 960, 150, "IS LIGHT ENERGY THE ONLY ONE HERE?") + HUD(t) },
  fwCU("s102", "s102b", "basil", "looking-guess", "the fireworks", { g0: "#123A2C", g1: "#1E5A44", seed: 903, pic: bayPic({ mode: 1 }), pbg: "#0B1030", pre: "arms_crossed", post: "arms_crossed", over: chipOver("slooking", "JUST FOR LOOKING AT?", 46, "#fff", GREY) }),
  { t0: gapCut("s102b", "s102c"), kind: "INS", subj: ["listen"], scene: "fireworks", label: "INSERT: panel 2: sound rings spread across the water to the crowd; CLOSE YOUR EYES AND LISTEN: the picture dims, the far-off bursts are only heard (BOOM!)", render: (t) => shotListen(t) + HUD(t) },
  fwCU("s102c", "s102d", "pip", "still-hear", "the sound rings", { side: "R", t0: LB("s102c") + (LA("s102d") - LB("s102c")) * .85, g0: "#1E5A3A", g1: "#2E7A4A", seed: 905, pic: bayPic({ mode: 2, dim: .7 }), pbg: "#0B1030", pre: "surprised", post: "surprised", over: chipOver("shear", "I CAN STILL HEAR THEM!", 44, P.sun) }),
  fwCU("s102d", "s102e", "momo", "lets-hear", "the sound rings", { g0: "#5A1E36", g1: "#7A2E4E", seed: 907, pic: bayPic({ mode: 2 }), pbg: "#0B1030", pre: "thinking", post: "cheer", over: chipOver2(["sanother", "ANOTHER FORM OF ENERGY", 40, "#fff", "#2F6FD6"], [LB("s102e") - 1.2, "IT LETS US HEAR!", 46, P.sun]) }),
  { t0: gapCut("s102e", "s102f"), kind: "INS", subj: ["panel-2"], scene: "fireworks", label: "INSERT: panel 2 big: the sound rings travelling across the bay to the crowd (SOUND ENERGY pops)", render: (t) => bay808(t, { mode: 2 }) + HUD(t) },
  /* card 2 (Momo) here: msCard(1) */
  fwCU("m102", "s103", "basil", "missed-one", "the three panels", { side: "R", g0: "#26324A", g1: "#34425E", seed: 909, pic: fullPic((t) => shotTriptych(t), 960, 580, .5), pbg: "#141A3A", pre: "thinking", post: "thinking", over: chipOver2([LA("s103") + .2, "LIGHT AND SOUND", 44, "#fff", "#2F6FD6"], ["smissed", "I MISSED ONE", 44, "#fff", "#2B2147"]) }),
  { t0: gapCut("s103", "s104"), kind: "INS", subj: ["panel-3"], scene: "fireworks", label: "INSERT: panel 3: one burst over the bay: IS THERE A THIRD? WHAT HAPPENS TO THE AIR NEAR A BURST?", render: (t) => bay808(t, { mode: 3, burst: .45 }) + askChip(t, MK("sair") - .1, 960, 150, "WHAT HAPPENS TO THE AIR NEAR A BURST?") + HUD(t) },
  fwCU("s104", "s104b", "pip", "nothing-guess", "one burst", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 911, pic: bayPic({ mode: 3, burst: .45 }, [960, 400], .55), pbg: "#0B1030", pre: "thinking", post: "thinking", over: chipOver("snothing", "NOTHING? IT IS ONLY AIR", 42, "#fff", GREY) }),
  { t0: gapCut("s104b", "s104c"), kind: "INS", subj: ["thermometer"], scene: "fireworks", label: "INSERT: panel 3 with a thermometer picture for the air near one burst: the red line climbs", render: (t) => shotTherm(t, { ask: ["stherm", "LOOK AT THE THERMOMETER"] }) + HUD(t) },
  fwCU("s104c", "s104d", "momo", "hotter", "the thermometer", { g0: "#5A1E36", g1: "#7A2E4E", seed: 913, pic: thermPic, pbg: "#141A3A", pre: "surprised", post: "cheer", over: chipOver2(["sup", "THE RED LINE IS GOING UP!", 40, "#fff", TRACE_RED], ["shotter", "THE AIR IS HOTTER!", 44, P.sun]) }),
  fwCU("s104d", "s104e", "basil", "gains-heat", "the thermometer", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 915, pic: thermPic, pbg: "#141A3A", pre: "thinking", post: "arms_crossed", over: chipOver("sgains", "THE AIR GAINS HEAT", 46, P.sun) }),
  { t0: gapCut("s104e", "s104f"), kind: "INS", subj: ["thermometer-fade"], scene: "fireworks", label: "INSERT: the burst fades; the thermometer's red line drops: AND WHEN THE BURST FADES?", render: (t) => shotTherm(t, { ask: ["sfades", "AND WHEN THE BURST FADES?"] }) + HUD(t) },
  fwCU("s104f", "s104g", "pip", "loses-heat", "the thermometer", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 917, pic: thermPic, pbg: "#141A3A", pre: "thinking", post: "thinking", over: chipOver2(["sdown", "THE LINE GOES DOWN", 42, "#fff", "#2F6FD6"], ["sloses", "IT LOSES HEAT TO THE COOLER AIR", 34, P.sun]) }),
  { t0: gapCut("s104g", "s104h"), kind: "INS", subj: ["thermometer-ask"], scene: "fireworks", label: "INSERT: the thermometer: WHAT CHANGES WHEN THE AIR GAINS HEAT OR LOSES HEAT?", render: (t) => shotTherm(t, { ask: ["schanges", "GAINS HEAT, LOSES HEAT: WHAT CHANGES?"] }) + HUD(t) },
  fwCU("s104h", "s104i", "momo", "temperature", "the thermometer", { g0: "#5A2A5A", g1: "#7A3E7A", seed: 919, pic: thermPic, pbg: "#141A3A", pre: "thinking", post: "cheer", over: chipOver2(["stemp", "ITS TEMPERATURE!", 46, P.sun], ["stogether", "HEAT ENERGY AND TEMPERATURE GO TOGETHER", 30, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("s104i", "s104j"), kind: "INS", subj: ["related"], scene: "fireworks", label: "INSERT: the thermometer: GO TOGETHER = RELATED TO", render: (t) => shotTherm(t, { chip: [MK("srelated") - .1, "GO TOGETHER = RELATED TO", "#fff", "#1F8A4C"] }) + HUD(t) },
  /* card 3 (Momo) here: msCard(2) */
  { t0: gapCut("m103", "s105"), kind: "INS", subj: ["triptych-notice"], scene: "fireworks", label: "INSERT: the three panels again: LIGHT, SOUND, HEAT: HOW CAN WE NOTICE EACH ONE?", render: (t) => shotTriptych(t, { ask: ["snotice", "HOW CAN WE NOTICE EACH ONE?"] }) + HUD(t) },
  fwCU("s105", "s105b", "momo", "see-hear-feel", "the three panels", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 921, pic: fullPic((t) => shotTriptych(t), 960, 580, .5), pbg: "#141A3A", pre: "surprised", post: "cheer", over: chipOver2(["ssee", "SEE IT, HEAR IT", 44, "#fff", "#2F6FD6"], ["sfeel", "FEEL IT!", 48, P.sun]) }),
  fwCU("s105b", "s105c", "pip", "far-away", "the bay from far off", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 923, pic: bayPic({ mode: 1 }, [960, 760], .7), pbg: "#0B1030", pre: "thinking", post: "cheer", over: chipOver("saway", "FIREWORKS ONLY FROM FAR AWAY!", 40, "#fff", TRACE_RED) }),
];
/* ---------------------------------------------------------------- spot the mistake: Basil's notes ---------------------------------------------------------------- */
const noteLit = (t) => [t >= LA("n101") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= LA("n102") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= LA("n102b") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ strike: clamp((t - MK("strike") + .1) / .9), fix: clamp((t - MK("fixw") + .1) / 1.3) });
const spotBG = (t, wx = 900) => deck([wx, 700], 1.5, [960, 560], { blur: 4 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".14"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB808(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 800, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${crossedArms()}</g>` + youPill(0, 130, .9)) : ""); }
const NOTES3 = [["1", "Sound energy allows us to hear.", ""], ["2", "We see a lamp because light energy", "comes out of our eyes."], ["3", "Heat energy is related to changes in", "temperature."]];
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="${FAM606}" font-weight="700" font-size="40" fill="${c}">${esc(s)}</text>`;
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="600" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "MY NOTES", 44, "#2F6FD6", { a: "start", ls: 4 })
    + NOTES3.map(([n, a, b], i) => { const y = 340 + i * 150 + (i === 2 ? 20 : 0);
      return `<circle cx="108" cy="${y - 2}" r="30" fill="#2F6FD6"/>` + T(108, y + 13, n, 40, "#fff") + tx(160, y + 12, a) + (b ? tx(160, y + 62, b) : ""); }).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${crossedArms()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0], RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 250, 1080, 300, t, { look: 2, poses: [[0, "thinking"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close
const SHY = (ids) => act(ids, "oops", "oops", "oops");   // Basil shy from the strike to the score
const eyePic = (o) => fullPic((t) => eyeRoom808(t, o), 960, 620, .62);
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel MY NOTES in the void deck; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelB808(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 820, t, { look: 3, noreact: true, poses: [[0, "pointing"], [LA("n101") - .15, "sit"]] }) + say("n101", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", label: "INSERT: the easel close: line 2 lit (we see a lamp because light energy comes out of our eyes), then line 3 lit (heat energy is related to changes in temperature); Basil small at the side, reading", away: 1,
    render: (t) => spotBG(t, 600) + TF(EZ.x, EZ.y - 30 * clamp((t - gapCut("n101", "n102")) / 9), EZ.k * (1 + .035 * eio(clamp((t - gapCut("n101", "n102")) / 9))), easelB808(t, { lit: noteLit(t) })) + stageCast("basil", 1735, 1058, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 8, -3) }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + say("n102b", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", away: 1, render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three lines of the notes big beside it; Basil small, thinking", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-strike", "pip"], scene: "spot", label: "INSERT: the easel close: line 2 struck through in red; Pip at the side: Um... line two? My eyes do not shine.", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB808(t, { strike: fixState(t).strike, fix: 0 })) + stageCast("pip", 1735, 1058, 300, t, { flip: true, look: -3, poses: act("n104", "thinking", "pointing") }) + say("n104", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  CU("n104", "n104b", "basil", "look-then-see", "the eye drawing", { scene: "spot", g0: "#2A2A6A", g1: "#3E3E8A", seed: 941, pic: eyePic({ on: 1 }), pbg: "#F2E6C8", pre: "oops", post: "oops", over: chipOver("nlook", "I LOOK AT THE LAMP, THEN I SEE IT?", 36, "#fff", GREY) }),
  { t0: gapCut("n104b", "n104c"), kind: "INS", subj: ["dark-room"], scene: "spot", label: "INSERT: the test: a dark room, the lamp off, an eye open: WHAT DO YOU SEE?", away: 1,
    render: (t) => eyeRoom808(t, { on: 0 }) + askChip(t, MK("ndark") - .1, 960, 150, "A DARK ROOM, THE LAMP OFF, EYES OPEN: WHAT DO YOU SEE?", 36) + HUD(t) },
  CU("n104c", "n104d", "basil", "nothing", "the dark room", { scene: "spot", side: "R", g0: "#26324A", g1: "#34425E", seed: 943, pic: eyePic({ on: 0 }), pbg: "#0A0818", pre: "oops", post: "oops", over: chipOver(LA("n104d") + .2, "NOTHING AT ALL", 46, "#fff", "#2B2147") }),
  CU("n104d", "n104e", "momo", "see-in-dark", "the dark room", { scene: "spot", g0: "#5A1E36", g1: "#7A2E4E", seed: 945, pic: eyePic({ on: 0 }), pbg: "#0A0818", pre: "thinking", post: "cheer", over: chipOver2(["ncame", "IF LIGHT CAME OUT OF OUR EYES...", 36, "#fff", "#2F6FD6"], [LB("n104e") - 1.3, "WE COULD SEE IN THE DARK!", 40, P.sun]) }),
  { t0: gapCut("n104e", "n104f"), kind: "INS", subj: ["lamp-on"], scene: "spot", label: "INSERT: the lamp on, the room lit; arrows from the lamp INTO the eye: WHICH WAY DO THE ARROWS GO?", away: 1,
    render: (t) => eyeRoom808(t, { on: t >= MK("non") - .1 ? 1 : 0, arrows: clamp((t - MK("narrows")) / 1) }) + askChip(t, MK("narrows") - .1, 960, 150, "WHICH WAY DO THE ARROWS GO?") + HUD(t) },
  CU("n104f", "n104g", "pip", "into-eyes", "the arrows", { scene: "spot", side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 947, pic: eyePic({ on: 1, arrows: 1 }), pbg: "#F2E6C8", pre: "thinking", post: "cheer", over: chipOver("ninto", "OUT OF THE LAMP, INTO OUR EYES!", 40, P.sun) }),
  { t0: gapCut("n104g", "n104h"), kind: "INS", subj: ["enters"], scene: "spot", label: "INSERT: the arrows into the eye: GOES INTO = ENTERS; BASIL, CAN YOU FIX IT?", away: 1,
    render: (t) => eyeRoom808(t, { on: 1, arrows: 1 }) + chipA(t, MK("nenters") - .1, 960, 150, "GOES INTO = ENTERS", 52, "#fff", "#1F8A4C") + HUD(t) },
  { t0: gapCut("n104h", "n105"), kind: "INS", subj: ["easel-fix", "basil"], scene: "spot", label: "INSERT: the easel close: the green rewrite under line 2 (we see a lamp because its light energy enters our eyes); Basil at the side, shy, says it", away: 1,
    render: (t) => spotBG(t, 1300) + TF(EZ.x, EZ.y, EZ.k, easelB808(t, { strike: 1, fix: fixState(t).fix })) + stageCast("basil", 1735, 1058, 310, t, { flip: true, look: -3, poses: SHY("n105") }) + say("n105", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  CU("n105", "n105b", "basil", "noted-shy", "the arrows into the eye", { scene: "spot", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 951, pic: eyePic({ on: 1, arrows: 1 }), pbg: "#F2E6C8", pre: "oops", post: "oops", over: chipOver(LA("n105b") + .3, "INTO THE EYES", 46, P.sun) }),
  { t0: gapCut("n105b", "n106"), kind: "MED", subj: ["pip", "momo", "basil", "easel"], scene: "spot", label: "MEDIUM: the corrected easel, the MARK SENTENCE strip; Pip reads it, Momo arms crossed, Basil shy",
    render: (t) => spotBG(t, 1000) + TF(920, 800, .4, easelB808(t, { strike: 1, fix: 1 })) + markStrip(t, "n106", 930, ["light", "energy", "allows", "see"], 960, 6)
      + stageCast("pip", 230, 900, 300, t, { look: 3, poses: [[0, "pointing"], [LA("n106") - .15, "sit"], [LB("n106") + .1, "cheer"]] }) + stageCast("momo", 1420, 900, 300, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 4, -3) }) + stageCast("basil", 1740, 902, 310, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 6, -3) })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelB808(t, { strike: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 2, 3) }) + stageCast("pip", 1080, 1040, 370, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 5, -3) }) + stageCast("momo", 1360, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 7, -3) })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];
/* ---------------------------------------------------------------- the answer ---------------------------------------------------------------- */
// the table again, close: o.gap a red ring at the switched-off torch's switch; o.dot a dotted loop round the loose battery (where a circuit
// would go), its chip; o.trace the switched-on torch's loop red-traced
function shotAnsTable(t, o = {}) { let s = softGround("#E4F3FF", "#FFFFFF", 961) + table808(t, { hi: o.hi || 0, labels: 1 });
  if (o.gap) s += redTrace(ringTrace(500, 610, 120), clamp(o.gap), 10) + chipA(t, MK("agap") - .1, 500, 440, "A GAP", 44, "#fff", TRACE_RED);
  if (o.dot) s += OP(clamp(o.dot), `<rect x="1250" y="560" width="380" height="300" rx="60" fill="none" stroke="#2F6FD6" stroke-width="8" stroke-dasharray="22 16"/>`) + chipA(t, MK("acpe") - .1, 1440, 440, "CHEMICAL POTENTIAL ENERGY", 34, "#fff", "#1F8A4C");
  if (o.trace) s += redTrace(`M760 760 L800 480 L1180 480 L1180 760`, clamp(o.trace), 10) + chipA(t, MK("aclosed") - .1, 960, 400, "A CLOSED CIRCUIT", 44, P.sun);
  if (o.ask) s += askChip(t, MK(o.ask[0]) - .1, 960, 150, o.ask[1]);
  return s; }
const SH_ANSWER = () => [
  { t0: SCN.torchanswer.t0, kind: "INS", subj: ["table-answer"], scene: "torchanswer", label: "INSERT: the answer: the table again, close: SO, WHERE IS THE ELECTRICAL ENERGY? LOOK AT ALL THREE AGAIN", away: 1,
    render: (t) => shotAnsTable(t, { ask: ["athree", "LOOK AT ALL THREE AGAIN"] }) + stageQ(t, "Where is the electrical energy?") + HUD(t) },
  CU("a101", "a101b", "pip", "change-answer", "the switched-off torch", { scene: "torchanswer", side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 971, pic: objPic((t) => TF(0, 0, .75, cardPic808(t, 1)), "#E4E2EC", 1), pre: "thinking", post: "cheer", over: chipOver2(["agap", "NOT THE SWITCHED-OFF TORCH: A GAP", 34, "#fff", "#2B2147"], ["achange", "I CHANGE MY ANSWER", 42, P.sun]) }),
  { t0: gapCut("a101b", "a101c"), kind: "INS", subj: ["table-battery"], scene: "torchanswer", label: "INSERT: the table: the switched-off torch's gap ringed in red; the loose battery ringed with a dotted loop where a circuit would go: THE BATTERY ON ITS OWN?", away: 1,
    render: (t) => shotAnsTable(t, { hi: 3, gap: 1, dot: clamp((t - MK("abatt") + .1) / .5), ask: ["abatt", "WHAT ABOUT THE BATTERY ON ITS OWN?"] }) + HUD(t) },
  CU("a101c", "a101d", "momo", "needs-circuit", "the battery on its own", { scene: "torchanswer", g0: "#5A1E36", g1: "#7A2E4E", seed: 973, pic: objPic((t) => TF(0, 0, .95, chemBatt808(t, {})), "#EAF6DC", 1), pre: "thinking", post: "cheer", over: chipOver2(["acpe", "IT STORES CHEMICAL POTENTIAL ENERGY", 32, "#fff", "#1F8A4C"], ["aneeds", "IT NEEDS A CLOSED CIRCUIT TOO!", 38, P.sun]) }),
  CU("a101d", "a101e", "basil", "only-on", "the torch switched on", { scene: "torchanswer", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 975, pic: objPic((t) => TF(0, 0, .75, cardPic808(t, 2)), "#FFF6D8", 1), pre: "thinking", post: "arms_crossed", over: chipOver2(["aonly", "ONLY THE TORCH SWITCHED ON", 38, P.sun], ["aclosed", "A CLOSED CIRCUIT", 44, "#fff", "#2F6FD6"]) }),
  { t0: gapCut("a101e", "a102"), kind: "INS", subj: ["cards-answer-lit"], scene: "torchanswer", label: "INSERT: card 2 (the torch switched on) lights up: NUMBER TWO: THE ANSWER", away: 1,
    render: (t) => bg("daystage") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { glow: (n) => n === 2 && t >= MK("anumber") - .1 ? 1 : 0, stamp: (n) => n === 2 ? ["THE ANSWER", MK("a2") + .2] : null, bob: (n) => 7 * Math.sin(t * 1.8 + n * 1.3) * (n === 2 ? 1.6 : 1), shine: (n) => n === 2 ? ((t - MK("a2") - .5) / 1.6) % 1 : 0 }) + HUD(t) },
  { t0: gapCut("a102", "a103"), kind: "INS", subj: ["loop-from"], scene: "torchanswer", label: "INSERT: the switched-on torch's circuit, the energy view: ONE MORE PUZZLE: WHERE DOES THE ELECTRICAL ENERGY COME FROM?", away: 1,
    render: (t) => shotLoop(t, { view: 1, ask: ["afrom", "WHERE DOES THE ELECTRICAL ENERGY COME FROM?", 1200, 150, 38] }) + HUD(t) },
  CU("a103", "a103b", "basil", "switch-guess", "the switch", { scene: "torchanswer", g0: "#26324A", g1: "#34425E", seed: 977, pic: objPic(() => TF(0, 40, 2.2, switch707(1)), "#EEF4FB", 1), pre: "arms_crossed", post: "arms_crossed", over: chipOver("aswitch", "THE SWITCH MAKES IT?", 46, "#fff", GREY) }),
  { t0: gapCut("a103b", "a103c"), kind: "INS", subj: ["loop-flow"], scene: "torchanswer", label: "INSERT: the battery in the closed circuit: its green chips turn into yellow glow at its + end, running into the wire; the switch only closes the gap", away: 1,
    render: (t) => shotLoop(t, { view: 1, flow: clamp((t - MK("alook") + .2) / .5), ask: ["alook", "THE BATTERY IN THE CLOSED CIRCUIT: WHAT DO YOU NOTICE?", 1150, 150, 36] }) + redTrace(ringTrace(...BATS(), 210), clamp((t - MK("alook")) / .6), 10) + HUD(t) },
  CU("a103c", "a103d", "pip", "green-yellow", "the battery in the circuit", { scene: "torchanswer", side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 979, pic: loopPic({ view: 1, flow: 1 }, [880, 780], .45), pbg: "#EEF4FB", pre: "thinking", post: "surprised", over: chipOver2(["agreen", "GREEN IN THE BATTERY, YELLOW IN THE WIRE", 30, "#fff", "#1F8A4C"], ["anothing", "NOTHING COMES FROM THE SWITCH", 34, P.sun]) }),
  CU("a103d", "a103e", "momo", "changing", "the battery in the circuit", { scene: "torchanswer", g0: "#5A2A5A", g1: "#7A3E7A", seed: 981, pic: loopPic({ view: 1, flow: 1 }, [880, 780], .45), pbg: "#EEF4FB", pre: "surprised", post: "cheer", over: chipOver2(["achanging", "CHEMICAL POTENTIAL ENERGY", 38, "#fff", "#1F8A4C"], [MK("achanging") + .6, "CHANGING INTO ELECTRICAL ENERGY!", 36, P.sun]) }),
  CU("a103e", "a103f", "basil", "closes-gap", "the switch", { scene: "torchanswer", side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 983, pic: objPic(() => TF(0, 40, 2.2, switch707(1)), "#EEF4FB", 1), pre: "thinking", post: "thinking", over: chipOver("acloses", "THE SWITCH ONLY CLOSES THE GAP", 38, "#fff", "#2B2147") }),
  { t0: gapCut("a103f", "a103g"), kind: "INS", subj: ["converted"], scene: "torchanswer", label: "INSERT: CHEMICAL POTENTIAL ENERGY -> ELECTRICAL ENERGY: CHANGED = CONVERTED", away: 1,
    render: (t) => softGround("#1A2350", "#2A3570", 985) + chipA(t, -1, 470, 560, "CHEMICAL POTENTIAL ENERGY", 42, "#fff", "#1F8A4C") + `<path d="M860 560 H1060" stroke="${P.sun}" stroke-width="16" stroke-linecap="round"/><path d="M1040 530 L1080 560 L1040 590" stroke="${P.sun}" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
      + chipA(t, -1, 1430, 560, "ELECTRICAL ENERGY", 46, P.sun) + chipA(t, MK("aconv") - .1, 960, 300, "CHANGED = CONVERTED", 64, "#fff", "#1F8A4C") + TF(470, 800, 1.0, chemBatt808(t, {})) + TF(1400, 830, 1.4, lamp707(1)) + HUD(t) },
  CU("a103g", "a103h", "pip", "whole-sentence", "the battery in the circuit", { scene: "torchanswer", g0: "#2A1E5A", g1: "#3E2E7A", seed: 987, pic: loopPic({ view: 1, flow: 1 }), pbg: "#EEF4FB", pre: "thinking", post: "cheer", over: chipOver2(["achem", "CHEMICAL POTENTIAL ENERGY", 36, "#fff", "#1F8A4C"], ["ato", "IS CONVERTED TO ELECTRICAL ENERGY", 32, P.sun]) }),
  { t0: gapCut("a103h", "a104"), kind: "WIDE", subj: ["score", "basil"], scene: "torchanswer", label: "WIDE: the score: YOU +1, Basil +1",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "sit"]], ...idleBud606(t, 3, 3) }) + stageCast("momo", 860, 1040, 390, t, { poses: [[0, "thinking"]], ...idleBud606(t, 9, 0) }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, poses: [[0, "sit"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "sit"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  CU("a104", "a105", "momo", "got-it", "the switched-on torch", { scene: "torchanswer", g0: "#5A1E36", g1: "#7A2E4E", seed: 989, pic: torchOnPic, pbg: "#E6F2FF", pre: "thinking", post: "cheer", over: chipOver(LA("a105") + .4, "ONLY IN A CLOSED CIRCUIT", 42, P.sun) }),
];
/* ---------------------------------------------------------------- THE PAYOFF ----------------------------------------------------------------
   The same void deck, the same robot (a cut): at the mark yta Momo puts the battery into the robot's holder, then slides its switch on (CLICK!);
   the robot's eyes light up and it waves; Pip and Basil watch. */
const PYA = () => MK("yta"), PYIN = () => PYA() + .7, PYSW = () => PYA() + 1.1;
function shotPayoff(t) { const P0 = (w) => W2S(WIDEC, WIDEZ, WIDES, ...w), a = PYA(), u = eio(clamp((t - a) / .7)), on = t >= PYSW() ? 1 : 0;
  const [bx, by] = [lerp(BATW[0], ROBW[0], u), lerp(BATW[1], ROBW[1] - 225 * ROBK, u) - 120 * Math.sin(Math.PI * u)];
  return deck(WIDEC, WIDEZ, WIDES) + robotAt(WIDEC, WIDEZ, WIDES, t, { batt: t >= PYIN() ? 1 : 0, sw: clamp((t - PYSW()) / .15), wave: on ? 40 + 30 * Math.sin((t - PYSW()) * 7) : 0 })
    + (t < PYIN() ? battAt(WIDEC, WIDEZ, WIDES, bx, by, 0) : "")
    + stageCast("momo", ...P0(MOMW8), 370, t, { look: 3, poses: [[0, "pointing"], [LA("y101") - .15, "sit"], [LB("y101") + .1, "cheer"]], jump: [[PYSW() + .2, 12]] })
    + stageCast("pip", ...P0([PIPW8[0] - 170, PIPW8[1]]), 350, t, { flip: true, look: -3, poses: [[0, "thinking"], [PYSW() + .3, "surprised"], [PYSW() + 1.5, "cheer"]] })
    + stageCast("basil", ...P0(BASW8), 380, t, { flip: true, look: -3, poses: [[0, "arms_crossed"], [PYSW() + .5, "surprised"]] })
    + sfxWord(t, PYSW(), 1080, 520, "CLICK!", { size: 70, d: 1, rot: -6 }) + say("y101", 1150, 300, t, { maxW: 600 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.robotpayoff.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "robot-on"], scene: "robotpayoff", label: "WIDE (the payoff): the void deck: Momo puts the battery into the robot's holder and slides its switch on (CLICK!); the robot's eyes light up and it waves: So THAT's how! Battery in, switch on, a closed circuit. Hello, robot!", away: 1, render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (3, all read by Momo) ---------------------------------------------------------------- */
const MSC = [
  { sid: "m1s", id: "m101", id2: "m101b", who: "momo", disc: P.momo, keyAt: [0, 1, 7, 10, 11, 14, 15], bgc: "#2A4A7A", size: 50, others: ["pip", "basil"], set: "loop", cf: .9 },
  { sid: "m2s", id: "m102", who: "momo", disc: P.momo, keyAt: [0, 1, 8], bgc: "#2A5A3A", size: 56, others: ["pip", "basil"], set: "sound" },
  { sid: "m3s", id: "m103", who: "momo", disc: P.momo, keyAt: [0, 1, 7, 8, 9, 11], bgc: "#6A3A2A", size: 50, others: ["pip", "basil"], set: "heat" }];
const MSFOOT = "Primary 6 Science · Energy · Energy Conversion: forms of energy";
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump });
// each card's intro is drawn LIVE over a set of its own, never the shot just before it (a near-duplicate cut); no buddy in the set
const msSetArt = (t, m) => m.set === "loop" ? shotLoop(t, { view: 1 }) : m.set === "sound" ? bay808(t, { mode: 2 }) : bay808(t, { mode: 3, burst: .45, heat: 1 });
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${i ? m.bgc : P.night}" opacity="${i ? .6 : .35}"/>`   // cards 2 and 3 come straight after the same bay: tinted in the card's colour so the cut changes the picture
    
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["torchzoom", "fireworks", "fireworks"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP8 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if one is added, replaces this local chip, as in P6 EP1-EP3)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(44, 11, "EP8", 30, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1, 2)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_closed_circuit", "hk_light_energy"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud606(t, 6, 0) }) + stageCast("basil", 1620, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_heat_energy", "hk_sound_energy"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud606(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 962, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP8 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP8 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (KEYWORDS), spelt the same. Each pops
   where it is first said: ELECTRICAL ENERGY (o001, Momo), CLOSED CIRCUIT (p103, Basil's pick), LIGHT ENERGY (z104g), HEAT ENERGY (z105f),
   SOUND ENERGY (s102f); KWLINE lists the read lines in the POP order (KWLINE[i] = the read line of KW[i]); lib.js stands the pills in the
   order Heart reads them. Each pops where the shot keeps a space free (o.at), never over a face. */
[["ELECTRICAL ENERGY", "kwee", { at: [700, 960], size: 76 }], ["CLOSED CIRCUIT", "kwcc", { at: [1300, 980], size: 80 }], ["LIGHT ENERGY", "kwle", { at: [960, 960], size: 92 }],
 ["HEAT ENERGY", "kwhe", { at: [960, 960], size: 92 }], ["SOUND ENERGY", "kwse", { at: [960, 900], size: 90 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_electrical_energy", "hk_closed_circuit", "hk_light_energy", "hk_heat_energy", "hk_sound_energy");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...msCard(0, MK("card1") + .05), ...SH_RIDE(), ...SH_FIRE(), ...msCard(1, MK("card2") + .05), ...msCard(2, MK("card3") + .05), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
// every insert keeps its own chips clear of the key-word shelf: the shelf slides away on each INS shot (as on the MOVE and CARD shots)
for (const s of STAGE.shots) if (s.kind === "INS") s.away = 1;
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

