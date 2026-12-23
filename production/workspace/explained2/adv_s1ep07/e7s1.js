// e7s1.js: S1 EP7 "Whiteout on Kinabalu": the cold open (Laban Rata, the climb, the rockfall), the park-gate flashback and the title.
const rest = (t, c, o = {}) => st("rest", c, o);
const summit = (t, c, o = {}) => st("summit", c, o);
const AY = (o = {}) => ({ strap: 0, temple: 0, mood: "worry", ...o });   // her ankle is bare until the first-aid kit comes out (a01); from there the shots pass strap: 1
const file8 = fileW;   // round 7: the walkers are in side view, facing the way they go (e7props.js fileW)
const rope3 = (t) => ropeP([-40, 800], [1960, 640], 70);
const SH_COLD = () => [
  Mu(0, "INS", ["red-eyes"], "cold", "BLACK: two small eyes glow red in a headlamp beam, then four, then six; the place words",
    (t) => `<rect width="1920" height="1080" fill="#02040A"/><ellipse cx="960" cy="640" rx="620" ry="260" fill="#FFF3C8" opacity="${n2(.07 + .01 * Math.sin(t * 7))}" filter="url(#b30)"/>` + redEyes(840, 640, 1.3, t >= .25 ? 1 : 0) + redEyes(1190, 700, 1, t >= 1.0 ? 1 : 0) + redEyes(620, 760, .8, t >= 1.7 ? 1 : 0)
      + cap(t, .15, "LABAN RATA REST HOUSE · MOUNT KINABALU, SABAH", 190, 54) + cap(t, .5, "3,272 M · 2:05 A.M.", 280, 54, "#FFB52E")),
  Ln("c01", "MED", ["climber", "door", "eyes"], "a climber in a head torch, frozen at the rest-house door; the eyes blink out",
    (t) => rest(t, cam6(870, 640, 2.0), { blur: 3 }) + pMD(t, "climber", 640, { y: 1500, turn: 1, look: 6 }) + redEyes(1550, 720, 1, t < WA("c01", "watching") + .5 ? 1 : 0) + redEyes(1720, 800, .7, t < WA("c01", "watching") + .2 ? 1 : 0)),
  Ln("c02", "TWO", ["ayu", "climber", "boots"], "Ayu, 17, a trainee guide, sits on the step by the door lacing her boot: both hands pinch the laces; calm",
    (t) => { const p = Math.sin(t * 5) * 5, X = 560, Y = 1010, h = 800, bw = AT2(X, Y, h, [1.17, -.52]), e1 = [bw[0] - 40 - p, bw[1] - 36], e2 = [bw[0] + 42 + p, bw[1] - 40];   // the knot on the boot's top; the two lace ends, each pinched
      const ln = (d, w, c) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`, ends = `M${n2(bw[0])} ${n2(bw[1])} Q${n2(bw[0] - 30)} ${n2(bw[1] - 8)} ${n2(e1[0])} ${n2(e1[1])} M${n2(bw[0])} ${n2(bw[1])} Q${n2(bw[0] + 30)} ${n2(bw[1] - 8)} ${n2(e2[0])} ${n2(e2[1])}`;
      const lace = ln(`M${n2(bw[0] - 20)} ${n2(bw[1] + 34)} l44 -12 M${n2(bw[0] - 14)} ${n2(bw[1] + 56)} l46 -12`, 7, "#F4F1EA") + ln(ends, 11, INK4) + ln(ends, 6, "#F4F1EA");
      return rest(t, cam6(870, 700, 1.6), { blur: 2 }) + `<path d="M230 1010 H1080 V1080 H230 Z" fill="#6B4A2A" ${OL(6)}/><path d="M230 1010 H1080" stroke="#8A6238" stroke-width="10"/>`
        + P2(t, "ayu", X, Y, h, { pose: "sit", mood: "calm", lean: 34, tilt: 10, strap: 0, wN: [e1[0] - 22, e1[1] - 46], wAimN: e1, handN: "pinch", wF: [e2[0] + 10, e2[1] - 50], wAimF: e2, handF: "pinch" }) + lace
        + pp(t, "climber", 1500, 1120, 820, { flip: true, turn: 1 }); }),
  Ln("c03", "INS", ["mural", "dragon", "pearl"], "a faded mural on the rest-house wall: a dragon coiled round a pearl on a peak",
    (t) => `<rect width="1920" height="1080" fill="#5C422E"/>` + [...Array(12)].map((_, i) => `<path d="M0 ${i * 98} H1920" stroke="#4A3224" stroke-width="6"/>`).join("") + TF(860, 540, 1.3 + .002 * (t - LA("c03")), dragonMural()) + pp(t, "ayu", 1690, 1500, 1050, { flip: true, mood: "calm" }) + `<ellipse cx="960" cy="420" rx="760" ry="460" fill="#FFD98A" opacity=".07" filter="url(#b30)"/>`),
  Ln("c04", "INS", ["momo-paws", "torch", "bushes"], "PAWS-ONLY: Momo's two paws hold the torch and turn its beam on the bushes; her head in a small round portrait",
    (t) => { const a = -8 + 5 * Math.sin(t * 1.3), r = a * Math.PI / 180, at = (s2) => [640 + s2 * Math.cos(r), 850 + s2 * Math.sin(r)], g1 = at(-165), g2 = at(-5), q = pawAt("momo", g1[0], g1[1] + 10, -90, 2.2, "grip", { d: 56 }), q2 = pawAt("momo", g2[0], g2[1] + 10, -90, 2.2, "grip", { d: 56, up: 1 });
      return rest(t, cam6(1500, 800, 2.0)) + nightFX(.2) + q2[0] + q[0] + `<g transform="translate(640 850) rotate(${n2(a)}) scale(2.6)">${torchP(1)}</g>` + q[1] + q2[1] + budHead("momo", t, 250, 260, 130); }, { bx: 760, by: 200 }),
  Mu(MK("squeak"), "CU", ["summit-rat", "beam"], "cold", "squeak! in the beam a small furry rat with a long tail sits up and licks its whiskers",
    (t) => rest(t, cam6(1600, 850, 2.6), { blur: 6, dim: .35 }) + torchFX(1000, 640, 620, .9) + TF(940, 820, 2.5, ratP(t, { up: 1 })) + SFX(t, MK("squeak") + .15, 1520, 330, "squeak!", { size: 90 })),
  Ln("c05", "MED", ["pip", "rat", "inset"], "Pip, crouching by the rat; the inset label: SUMMIT RAT, ONLY ON KINABALU AND TAMBUYUKON",
    (t) => rest(t, cam6(1600, 850, 2.2), { blur: 4, dim: .25 }) + TF(1340, 900, 1.5, ratP(t, {})) + torchFX(960, 700, 1000, .7) + MD("pip", t, 520, { flip: false, y: 1140, h: 700 })
      + inset7(t, WA("c05", "rat"), 1420, 330, .9, TF(40, 130, 1.2, ratP(t, {}))) + smallTag(t, WA("c05", "lives"), 1400, 560, "SUMMIT RAT · ONLY ON KINABALU AND TAMBUYUKON", 34), { bx: 560, by: 190 }),
  Ln("c06", "WIDE", ["guide", "prayer", "climbers", "ayu"], "Guide Joanis, Ayu's mother, bows her head for a short silent prayer before the climb, her hands pressed together; the climbers wait in silence",
    (t) => rest(t, cam6(760, 640, 1.12)) + [0, 1, 2, 3].map((i) => evac(t, i, 1150 + i * 175, 1010 + (i % 2) * 30, 450, { flip: true, lamp: 0, mood: "calm" })).join("") + P2(t, "guide", 600, 1050, 560, { tilt: 16, shut: 1, mood: "calm", lamp: 0, uN: [.44, -2.5], uF: [.47, -2.52], elbow: -1 }) + pp(t, "ayu", 300, 1060, 500, { mood: "calm", strap: 0 })),
  Mu(MK("boots"), "WIDE", ["eight-headlamps", "stars", "climb"], "cold", "eight headlamps leave the rest house and climb into the dark; above them, stars, no cloud",
    (t) => st("climbn", cam6(960, 540, 1)) + file8(t, MK("boots"), [220, 1100], [1360, 500], 8, 330, { v: .06 })),
  Mu(MK("clink"), "INS", ["beam", "wet-granite", "rope", "karabiner", "glove"], "cold", "a headlamp beam on wet granite and the white trail rope; the guide's gloved hand clips her steel karabiner onto the rope: it clinks on the rock",
    (t) => { const u = t - MK("clink"), dn = 26 * eo(clamp((u - .2) / .25)), q = handIn([700, 1010 - dn], -62, 4.2, "#B5452E", "#3A3F45", "fist", { len: 520, split: 1 });
      return st("rock", cam6(960, 540, 1.3)) + nightFX(.4) + q[0] + TF(790, 760 - dn, 1.25, karabP("steel")) + ropeP([-40, 700], [1960, 560], 50, 34) + `<g transform="translate(790 ${n2(760 - dn)}) scale(1.25)">${stroke2("M-44 -44 L-46 -84 Q-46 -132 6 -132 Q52 -132 54 -90", STEEL, 28)}</g>` + q[1] + torchFX(1000, 640, 700, .9) + SFX(t, MK("clink") + .35, 1420, 320, "clink", { size: 80 }); }),
  Ln("c07", "WIDE", ["laban-rata-lights", "climbers"], "Laban Rata far below, a small cluster of lights on the mountainside; 3,700 M, 3:10 A.M.",
    (t) => st("below", cam6(960, 540, 1)) + evac(t, 1, 250, 830, 250, { flip: false }) + evac(t, 2, 420, 900, 260) + evac(t, 4, 130, 800, 230) + cap(t, LA("c07") + .5, "3,700 M · 3:10 A.M.", 200, 66, "#FFB52E"), { scene: "climb" }),
  Ln("c08", "WIDE", ["cloud-wall", "headlamps", "white-granite"], "a wall of cloud swallows the headlamps one by one; the bare granite summit plateau turns white",
    (t) => { const u = clamp((t - LA("c08")) / 3.6); return st("climbn", cam6(1000, 500, 1.1)) + file8(t, CB("c08"), [300, 1080], [1300, 520], 8, 320, { v: .035, u0: .12, hide: (i) => clamp(u * 10 - (7 - i)) }) + `<rect width="1920" height="1080" fill="#D5DAE0" opacity="${n2(.82 * u)}"/>` + fogFX(t, .75 * u, 14, 5) + OP(clamp((t - WA("c08", "kill") + .2) / .6), summit(t, cam6(960, 540, 1)) + fogFX(t, .5, 8, 9)); }),
  Ln("c09", "MED", ["guide", "rope", "wind"], "Guide Joanis, shouting into the wind, one fist on the white trail rope (the rope runs through it), the other hand cupped at her mouth",
    (t) => { const X = 780, Y = 1560, h = 1150, rp = ropeP([-40, 1010], [1960, 880], 30, 34), gy = 1010 - 130 * (X + 110) / 2000 + 22;
      return summit(t, cam6(700, 620, 1.7), { blur: 3 }) + P2(t, "guide", X, Y, h, { wN: [X + 70, gy], uF: [.5, -3.3], mood: "alarm" }) + rp + handsOn("guide", X, Y, h, {}, "fist", ["R"]) + storm(t, { fog: .45 }); }),
  Mu(MK("rumble"), "WIDE", ["rockfall", "rope-snaps"], "climb", "crack... RUMBLE... SNAP: rain-loosened rocks bounce down the slab and slice the white rope; its loose end whips away into the cloud",
    (t) => { const u = t - MK("rumble"), cut = 1.9; let s = summit(t, cam6(960, 560, 1)); const k = clamp((u - cut) / .9);
      s += u < cut ? ropeP([-40, 760], [1960, 700], 90, 18) : ropeP([-40, 760], [960 - 120 * k, 780 + 190 * eo(k)], 40 * (1 - k), 18) + ropeP([1960, 700], [1000 + 640 * eo(k), 790 - 300 * Math.sin(k * 3.3) + 160 * k], 120 * Math.sin(k * 9) , 18);
      for (let i = 0; i < 7; i++) { const ui = u - .2 - i * .22; if (ui < 0) continue; const x = 1500 - 330 * ui - 120 * rnd(i, 4), y = 120 + 420 * ui - Math.abs(Math.sin(ui * 6 + i)) * 150, r = 34 + 46 * rnd(i, 6); s += `<g transform="translate(${n2(x)} ${n2(Math.min(y, 1040 - r))}) rotate(${n2(ui * 400)})"><path d="M${-r} 0 L${n2(-r * .4)} ${-r} L${r} ${n2(-r * .5)} L${n2(r * .7)} ${n2(r * .8)} L${n2(-r * .5)} ${r} Z" fill="#5E646E" ${OL(6)}/></g>`; }
      return s + storm(t, { fog: .3 }) + SFX(t, MK("rumble") + .15, 1500, 250, "crack...", { size: 80 }) + SFX(t, MK("rumble") + .9, 560, 280, "RUMBLE...", { size: 120 }) + SFX(t, MK("rumble") + cut, 1100, 900, "SNAP!", { size: 130, d: 1.3 }); }),
  Mu(MK("thud"), "INS", ["ayu-boot", "ankle", "wet-slab"], "climb", "Ayu lunges for the rope, her boot skids on the wet slab, and her ankle folds under her",
    (t) => { const u = t - MK("thud"), sk = eo(clamp((u - .25) / .45)), fold = 62 * eo(clamp((u - .6) / .25)), ax = 800 + 420 * sk, ay = 800 + 20 * sk; return st("rock", cam6(900, 700, 1.4)) + [0, 1, 2].map((i) => `<path d="M${560 + i * 90} ${900 + i * 26} h${n2(420 * sk)}" stroke="#E6EEF4" stroke-width="9" opacity=".55" stroke-linecap="round"/>`).join("")
      + `<path d="${b2cap(b2curve([520 + 200 * sk, -80], [760 + 330 * sk, 360], [ax - 10, ay - 70], 12), 300, 176)}" fill="#34394A" ${OL(10)}/>` + `<g transform="translate(${n2(ax)} ${n2(ay)}) rotate(${n2(fold)})"><path d="M-96 -90 H70 V-10 Q200 -6 230 60 V96 H-100 Q-118 20 -96 -90 Z" fill="#4A3628" ${OL(10)}/><path d="M-100 96 H230 V128 H-96 Z" fill="#23262E" ${OL(8)}/><path d="M-40 -60 l80 30 M-40 -20 l90 26" stroke="#E8E0D4" stroke-width="10"/><path d="M-104 -112 H78 V-70 H-104 Z" fill="#2A2E3C" ${OL(8)}/></g>` + storm(t, { fog: .25 })
      + SFX(t, MK("thud") + .3, 500, 420, "skrrt...", { size: 90 }) + SFX(t, MK("thud") + .75, 1420, 420, "THUD!", { size: 130 }); }),
  Ln("c10", "CU", ["ayu", "ankle"], "Ayu sits on the granite clutching her ankle with both hands, her eyes screwed shut, her teeth gritted",
    (t) => summit(t, cam6(900, 760, 2.0), { blur: 4 }) + P2(t, "ayu", 640, 1030, 880, { pose: "sit", mood: "pain", strap: 0, lean: 24, tilt: -4, uN: [.9, -.6], uF: [.84, -.66] }) + storm(t, { fog: .25 }), { bx: 1350, by: 300 }),
  Ln("c11", "CU", ["ayu", "cut-rope"], "Ayu, still on the ground, her fist round the cut end of the rope (it runs through her fist, the frayed end above it); her eyes wide; her headlamp shows nothing but white",
    (t) => { const X = 600, Y = 1040, h = 900, a = AT2(X, Y, h, [.84, -1.74]), fray = `M-30 62 l-16 8 M-30 62 l-8 16 M-30 62 l2 18`;
      return summit(t, cam6(500, 500, 1.8), { blur: 6 }) + `<rect width="1920" height="1080" fill="#E4E8EE" opacity=".45"/>` + ropeP([a[0] + 78, a[1] + 6], [1960, 1010], 190, 24) + b2obj("rope end", a[0], a[1], 60)
        + P2(t, "ayu", X, Y, h, { pose: "sit", mood: "alarm", strap: 0, wN: a, heldN: HELD(h, ropeP([-30, 62], [78, 6], 0, 24) + `<path d="${fray}" stroke="${INK4}" stroke-width="11" stroke-linecap="round"/><path d="${fray}" stroke="#F7F8F4" stroke-width="6" stroke-linecap="round"/>`) }) + storm(t, { fog: .35 }); }, { bx: 1420, by: 280 }),
  Ln("c12", "TWO", ["pip", "momo", "glitch", "boulder"], "Pip and Momo crouched behind a boulder, GLITCH wedged between them",
    (t) => st("boulder", cam6(960, 660, 1.4)) + g3(t, 960, 1030, 440, { faces: [[0, "sad"]] }) + MD("pip", t, 440, { y: 1100, h: 600, flip: false }) + MD("momo", t, 1490, { y: 1100, h: 600, flip: true }) + storm(t, { fog: .3, n: 45 }), { bx: 520, by: 250 }),
  Ln("c13", "MED", ["guide", "rain"], "the guide, wiping rain from her eyes with the back of her glove",
    (t) => st("boulder", cam6(600, 560, 1.8), { blur: 4 }) + P2(t, "guide", 960, 1480, 1100, { uN: [.36 + .05 * Math.sin(t * 4), -3.6], armTop: 1, mood: "worry" }) + storm(t, { fog: .3 })),
  Ln("c14", "INS", ["glitch-hatch", "batteries", "star-nav", "receipt"], "GLITCH's chest hatch whirrs open by itself (his own motor): a bag of batteries, a cheap plastic box, STAR-NAV, and a receipt",
    (t) => { const u = eio(clamp((t - LA("c14") + .2) / .7)); return st("boulder", cam6(960, 600, 1.4), { blur: 8, dim: .3 }) + `<path d="M120 -40 Q60 560 200 1120 H1720 Q1860 560 1800 -40 Z" fill="#E9EEF2" ${OL(12)}/><rect x="300" y="120" width="1320" height="840" rx="60" fill="#0E1620" ${OL(10)}/>`
      + `<path d="M330 800 H1590" stroke="#43C6A8" stroke-width="14"/>` + TF(580, 660, 1.3, bagBattP()) + TF(990, 590, 1.15, starNavP("STAR-NAV")) + TF(1380, 560, .62, receiptP())
      + `<g transform="translate(300 540) scale(${n2(1 - .93 * u)} 1)"><rect x="0" y="-420" width="1320" height="840" rx="60" fill="#D5DEE6" ${OL(12)}/><circle cx="1220" cy="0" r="40" fill="#43C6A8" ${OL(8)}/></g><circle cx="270" cy="250" r="26" fill="#43C6A8" ${OL(6)}/><circle cx="270" cy="830" r="26" fill="#43C6A8" ${OL(6)}/>` + rainFX(t, 30, .35) + SFX(t, LA("c14") - .1, 1560, 200, "whirr", { size: 60 }); }, { bx: 960, by: 70 }),
  Ln("c15", "CU", ["pip"], "Pip, frozen", (t) => st("boulder", cam6(500, 600, 2.0), { blur: 6 }) + CU("pip", t, 700, { poses: [[0, "sit"]], flip: false }) + storm(t, { fog: .3, n: 40 }), { bx: 1350, by: 330 }),
];
/* ---------------- the flashback: the park gate, warm evening light ---------------- */
const table7 = (y = 830, x0 = 420, x1 = 1320) => `<rect x="${x0 + 60}" y="${y + 30}" width="36" height="300" fill="#6B4A2A" ${OL(6)}/><rect x="${x1 - 100}" y="${y + 30}" width="36" height="300" fill="#6B4A2A" ${OL(6)}/><rect x="${x0}" y="${y}" width="${x1 - x0}" height="56" rx="10" fill="#A8824F" ${OL(8)}/>`;
const warm = (t) => `<rect width="1920" height="1080" fill="#FF9A3C" opacity=".10"/>`;
const gate = (t, c, o = {}) => st("gateeve", c, o);
const SH_FLASH = () => [
  Mu(MK("flashin"), "WIDE", ["gate", "stall", "seller"], "flash", "FLASHBACK, warm evening light: the park gate yesterday; the stall GADGET SELLER; a man in a rain poncho and wide hat, his face always in shadow",
    (t) => gate(t, cam6(960, 560, 1)) + pp(t, "fog", 1590, 1040, 560, { flip: true }) + g3(t, 430, 1030, 330, { faces: [[0, "curious"]] }) + warm(t) + SFX(t, MK("flashin") + .1, 450, 520, "whoosh", { size: 50 }) + smallTag(t, MK("flashin") + .5, 250, 170, "YESTERDAY", 40)),
  Ln("c16", "TWO", ["seller", "glitch", "battery-bag", "coat-hem"], "the Seller, close behind his counter, slides a bag of batteries across it with one gloved hand (his other hand rests on the counter); for one frame a white lab-coat hem shows below his poncho",
    (t) => { const u = eio(clamp((t - WA("c16", "batteries") + .3) / 1.6)), X = 1220, Y = 1070, h = 800, bx = lerp(1130, 980, u);
      return gate(t, cam6(900, 640, 1.5), { blur: 3 }) + g3(t, 450, 1060, 620, { faces: [[0, "curious"]] }) + b2obj("battery bag", bx, 600, 110)
        + P2(t, "fog", X, Y, h, { pose: "standF", wN: [bx + 44, 606], wF: [1380, 646], hem: boltFrames(t, WA("c16", "cold") + .1, 1), heldN: HELD(h, `<g transform="translate(-44 -14) scale(.5)">${bagBattP()}</g>`) }) + table7(660, 560, 1560) + warm(t); }, { bx: 760, by: 200 }),
  Ln("c17", "INS", ["seller-glove", "torch", "walkie-talkie", "glitch"], "CLOSE on the counter: the Seller leans over it (hat low, face in shadow) and taps GLITCH's torch, then the guide's walkie-talkie, then GLITCH's chest with one gloved finger, his own arm, his other hand flat on the counter; GLITCH's screen nods along",
    (t) => { const a = WA("c17", "torch"), b = WA("c17", "walkie-talkie"), c = WA("c17", "you"), A = [1130, 742], B = [1420, 580], C = [850, 730], R0 = [1220, 700], X = 1300, Y = 1500, h = 1300;
      const at = (p, q, t0) => { const u = eio(clamp((t - t0 + .4) / .4)); return [lerp(p[0], q[0], u), lerp(p[1], q[1], u)]; };
      let p = t < b - .4 ? at(R0, A, a) : t < c - .4 ? at(A, B, b) : at(B, C, c); const tap = 22 * (pulse(t, a, .12, .25) + pulse(t, b, .12, .25) + pulse(t, c, .12, .25));
      const nod = 16 * (pulse(t, a + .25, .15, .4) + pulse(t, b + .25, .15, .4) + pulse(t, c + .3, .15, .4));
      return gate(t, cam6(900, 640, 1.5), { blur: 6 }) + P2(t, "fog", X, Y, h, { pose: "standF", still: 1, wN: [p[0] + 50, p[1] - 106 + tap], wAimN: [p[0], p[1] - 22 + tap], handN: "point", wF: [1590, 756] })
        + `<path d="M-40 780 H1960 V1100 H-40 Z" fill="#A8824F" ${OL(8)}/><path d="M-40 800 H1960" stroke="#8A6238" stroke-width="8" opacity=".6"/>` + TF(1130, 780, 1.7, torchP(0)) + TF(1440, 740, 1.25, radioP(3))
        + g3(t, 520, 1190 + nod, 880, { faces: [[0, "curious"]] }) + handsOn("fog", X, Y, h, { front: 1 }, "point", ["L"])
        + SFX(t, a, 1130, 560, "tap", { size: 54 }) + SFX(t, b, 1640, 440, "tap", { size: 54 }) + SFX(t, c, 960, 520, "tap", { size: 54 }) + warm(t); }, { bx: 1300, by: 950 }),
  Ln("c18", "INS", ["glitch-gripper", "compass", "seller-glove", "box-of-compasses"], "GLITCH's gripper holds the group compass out and lets it go into the Seller's open glove; the glove carries it over a box already full of compasses and tips it in",
    (t) => { const t0 = LA("c18"), u = eio(clamp((t - t0) / 1.4)), rel = clamp((t - t0 - 1.5) / .25), tC = WA("c18", "one") - .2, d = eio(clamp((t - tC) / .9)), tD = Math.max(tC + 1.0, WA("c18", "bargain") - .7), tip = eo(clamp((t - tD) / .3)), fall = clamp((t - tD - .15) / .35);
      const sl = eio(clamp((t - t0 - 1.9) / .6)), gx = lerp(930, 1040, u) - 120 * sl + 260, gy = lerp(900, 520, u) + 460 * sl;   // the gripper's finger tips
      const hx = lerp(1350, 1680, d) + 520 * eio(clamp((t - tD - .5) / .6)), hy = lerp(560, 640, d) + 60 * tip;   // the glove's palm
      const cx = rel <= 0 ? gx + 14 : fall > 0 ? 1680 - 40 * fall : hx - 30 * tip, cy = rel <= 0 ? gy - 52 : fall > 0 ? 610 + 190 * fall * fall : Math.min(hy - 52, gy - 52 + 500 * rel * rel);
      const box = `<path d="M1350 700 H2020 L1980 1010 H1390 Z" fill="#7A5A36" ${OL(9)}/>`; let fill = ""; for (let i = 0; i < 22; i++) fill += TF(1420 + 540 * rnd(i, 3), 706 + 34 * rnd(i, 4), 1, compassP(-20 + 40 * rnd(i, 5), 56));
      const comp = TF(cx, cy, 1, `<g transform="rotate(${n2(40 * fall + 12 * tip)})">${compassP(20 * Math.sin(t * 3) * (1 - d), 96, { rim: "#3F5A3A" })}</g>`);
      const G = gripIn([gx - 72 * 4.2 * .259, gy + 72 * 4.2 * .966], -75, 4.2, 5 + 16 * rel, { len: 900, split: 1 }), H = handIn([hx + 190, hy + 6], 180 - 14 * tip, 6, "#4F6252", "#26292E", "flat", { len: 900, up: 1 });
      return gate(t, cam6(960, 660, 2.0), { blur: 8 }) + `<rect x="1350" y="640" width="670" height="80" fill="#3A2C1E"/>` + fill + (fall > 0 ? comp : "") + box + H + G[0] + (fall > 0 ? "" : comp) + G[1]
        + smallTag(t, WA("c18", "star-nav"), 360, 780, "12 BATTERIES + STAR-NAV", 44) + warm(t); }, { bx: 560, by: 150 }),
];
const SH_COLD2 = () => [
  Ln("c19", "WIDE", ["glitch", "orange-q"], "back on the summit: GLITCH, an orange ? on his screen",
    (t) => st("boulder", cam6(960, 560, 1.05), { blur: 1 }) + g3(t, 900, 1040, 600, { faces: [[0, "sad"]] }) + qBadge(t, WA("c19", "sums"), 1260, 420, 1.3) + storm(t, { fog: .35 })),
  Mu(MK("receipt"), "CU", ["receipt", "bolt-logo", "glitch-gripper"], "cold2", "the receipt, pinched in GLITCH's gripper: COMPASS TRADED IN, 12 BATTERIES + STAR-NAV FREE, a small bolt logo in the corner",
    (t) => { const G = gripIn([300, 1010], -24, 2.4, 3, { len: 600, split: 1 }); return st("boulder", cam6(960, 700, 2.0), { blur: 8, dim: .35 }) + G[0] + TF(960, 560, 1.4, `<g transform="rotate(-3)">${receiptP()}</g>`) + G[1] + rainFX(t, 30, .3) + SFX(t, MK("receipt") + .1, 1640, 260, "beep...", { size: 66 }); }),
  Mu(MK("signal"), "INS", ["star-nav", "signal-lost", "glove"], "cold2", "the STAR-NAV in the guide's gloved fist: SIGNAL LOST, then black; rain beads on it",
    (t) => { const blk = t >= MK("signal") + 1.2; let beads = ""; for (let i = 0; i < 26; i++) if (t > MK("signal") + .05 * i) beads += `<circle cx="${n2(790 + 340 * rnd(i, 3))}" cy="${n2(220 + 380 * rnd(i, 4))}" r="${n2(6 + 9 * rnd(i, 5))}" fill="#CFE6F2" opacity=".6"/>`;
      const H = handIn([1330, 1090], -128, 5, "#B5452E", "#3A3F45", "fist", { len: 500, split: 1, up: -1 }); return st("boulder", cam6(500, 700, 2.0), { blur: 8, dim: .45 }) + H[0] + TF(960, 600, 2.1, starNavP("SIGNAL LOST", { black: blk })) + beads + H[1] + rainFX(t, 40, .4) + SFX(t, MK("signal") + .1, 420, 330, "bzzt.", { size: 80 }); }),
  Ln("c20", "MED", ["guide", "radio"], "the guide on her hand radio, held up at her mouth in her fist, her other hand shielding it from the rain",
    (t) => st("boulder", cam6(1300, 600, 1.8), { blur: 4 }) + P2(t, "guide", 900, 1480, 1100, { mood: "worry", tilt: 6, uN: [.56, -3.2], heldN: `<g transform="translate(6 -34) scale(.44)">${radioP(1)}</g>`, uF: [.62, -3.62] }) + storm(t, { fog: .3 })),
  Mu(MK("static"), "INS", ["radio", "static", "lightning", "glove"], "cold2", "the radio in the guide's gloved fist: static, a burst of crackle with each far-off flash, then nothing",
    (t) => { const u = t - MK("static"), f = [.3, 1.1, 1.9], on = f.some((x) => u > x && u < x + .45) && u < 2.5, H = handIn([590, 1030], -52, 5, "#B5452E", "#3A3F45", "fist", { len: 500, split: 1, up: -1 });
      return st("summit", cam6(1500, 420, 1.6), { blur: 6, dim: .35 }) + f.map((x) => flashFX(t, MK("static") + x, .4)).join("") + H[0] + TF(820, 640, 2.4, radioP(1)) + H[1]
      + (on ? [...Array(3)].map((_, k) => `<path d="M1050 ${480 + k * 80} ` + [...Array(14)].map((_, i) => `l40 ${n2(90 * (rnd(i + k * 20 + Math.floor(t * 24), 3) - .5))}`).join(" ") + `" stroke="#E8F1FF" stroke-width="7" fill="none" opacity=".9"/>`).join("") + `<g data-lab="1">${T(1350, 360, "krrssshhh...", 70, "#E8F1FF")}</g>` : "") + rainFX(t, 35, .35); }),
  Ln("c21", "WIDE", ["peak", "laban-rata-glow", "ayu", "radio-line"], "a granite peak stands between the party and the faint glow of Laban Rata far below; Ayu sits, pointing at it; the guide holds the radio",
    (t) => st("below", cam6(960, 540, 1)) + stormSky(600) + summitPeak(900, 900, 1.25, "#39404E") + `<rect width="1920" height="1080" fill="#6E7683" opacity=".45"/>` + evac(t, 3, 130, 1060, 330, { side: 1 }) + P2(t, "guide", 600, 1060, 380, { mood: "worry", uN: [.56, -3.2], heldN: `<g transform="translate(6 -34) scale(.44)">${radioP(1)}</g>` }) + P2(t, "ayu", 330, 1070, 400, AY({ pose: "sit", uN: [.74, -2.06], handN: "point", wAimN: [860, 470] }))
      + `<path d="M640 800 Q780 660 830 640" stroke="#9FE9D8" stroke-width="8" stroke-dasharray="20 18" fill="none"/><path d="M805 615 l50 50 M855 615 l-50 50" stroke="#FF6B5E" stroke-width="13" stroke-linecap="round"/>` + smallTag(t, WA("c21", "rest") - .2, 1500, 930, "LABAN RATA", 40) + storm(t, { fog: .55, n: 50 }), { bx: 480, by: 250 }),
  Ln("c22", "TWO", ["radio", "battery-bar", "guide"], "the guide holds the radio up in her fist; an inset shows its battery bar blink: one bar, then empty",
    (t) => { const b = t < WA("c22", "almost") ? (Math.floor(t * 3) % 2 ? 1 : 0) : t < LB("c22") ? 1 : 0; return st("boulder", cam6(1300, 600, 2.0), { blur: 8, dim: .3 }) + P2(t, "guide", 1320, 1480, 1000, { flip: true, mood: "worry", uN: [.7, -2.9], heldN: `<g transform="translate(6 -34) scale(.44)">${radioP(b)}</g>` })
      + inset7(t, LA("c22") - .1, 560, 520, 1.25, TF(60, 330, 5.2, radioP(b))) + rainFX(t, 30, .3); }, { bx: 1300, by: 180 }),
  Ln("c23", "WIDE", ["lightning", "momo", "count"], "far off in the cloud, a flash; Momo counts on her claws",
    (t) => { const f = WA("c23", "lightning"), n = t >= LE("c23") + 1.0 ? 3 : t >= LE("c23") + .5 ? 2 : t >= LE("c23") ? 1 : 0; return summit(t, cam6(960, 480, 1.05)) + nightFX(.25) + strikeFX(t, f, 1560, 0, 1500, 500, .35) + strikeFX(t, f + 2.3, 1300, 0, 1350, 430, .3) + MD("momo", t, 560, { y: 1100, h: 640, poses: [[0, "thinking"]], flip: false }) + (n ? `<g data-lab="1">${[1, 2, 3].slice(0, n).map((k) => BIGT(900 + k * 110, 760, String(k), 90, "#FFD23A")).join("")}</g>` : "") + storm(t, { fog: .2, n: 40 }); }, { bx: 560, by: 230 }),
  Ln("c24", "MED", ["guide", "slab"], "the guide, grey-faced, looking up the slab",
    (t) => summit(t, cam6(1300, 520, 1.8), { blur: 3 }) + pMD(t, "guide", 760, { grey: 1, mood: "worry", tilt: -8 }) + storm(t, { fog: .3 }) + flashFX(t, WA("c24", "summit"), .3), { bx: 1350, by: 300 }),
  Ln("c25", "TWO", ["guide", "ayu", "ankle"], "Ayu sits on the rock; the guide kneels close beside her, bends over and presses the ankle with both gloved hands; Ayu winces",
    (t) => { const AX = 520, AYy = 1040, h = 780, ank = AT2(AX, AYy, h, [1.15, -.4]), pr = 8 * pulse(t, WA("c25", "stand"), .2, .5), X = AX + 2.86 * U2(h), Y = 1044;
      return summit(t, cam6(800, 760, 1.6), { blur: 3 }) + P2(t, "ayu", AX, AYy, h, AY({ pose: "sit", lean: -14, mood: t > WA("c25", "stand") - .2 ? "pain" : "worry", uN: [-.46, -.42] }))
        + P2(t, "guide", X, Y, h, { pose: "kneel", flip: true, lean: 30, mood: "worry", wN: [ank[0] + 10, ank[1] - 30 + pr], wF: [ank[0] + 14, ank[1] - 12 + pr] }) + storm(t, { fog: .25, n: 40 }); }, { bx: 1300, by: 230 }),
  Ln("c26", "MED", ["ayu", "one-foot"], "Ayu stands on one foot, arms out for balance, then tests the other; her face goes white",
    (t) => { const u = eio(clamp((t - WA("c26", "walk")) / .5)), w = .05 * Math.sin(t * 5); return summit(t, cam6(700, 620, 1.6), { blur: 3 }) + P2(t, "ayu", 900, 1120, 1000, AY({ footUp: .3 * (1 - u), mood: "pain", skin: mix2(PPL.ayu.skin, "#B9AFA4", u), uN: [.86, -2.9 + w], uF: [-.9, -2.86 - w] })) + storm(t, { fog: .3 }); }, { bx: 1420, by: 280 }),
  Ln("c27", "CU", ["basil"], "Basil, flattened against the granite, rain running off his spines",
    (t) => st("rock", cam6(600, 500, 1.5), { blur: 3 }) + CU("basil", t, 800, { poses: [[0, "worried"]], keepPose: 1, y: 1460, flip: false }) + rainFX(t, 70, .55), { bx: 1420, by: 300 }),
  Ln("c28", "INS", ["edge", "cloud", "beam"], "at the edge of the beam the granite simply ends in cloud; Ayu sits in the foreground, looking at it",
    (t) => st("edge", cam6(1060, 720, 1.2)) + torchFX(930 + 30 * Math.sin(t), 760, 620, .75) + fogFX(t, .3, 7, 13) + P2(t, "ayu", 300, 1050, 640, AY({ pose: "sit", mood: "worry" })) + smallTag(t, WA("c28", "kilometre"), 1500, 880, "NORTH FACE: 1,500 M DROP", 42), { bx: 760, by: 200 }),
];
/* ---------------- the title ---------------- */
const SH_TITLE = () => [
  Mu(MK("title"), "CARD", ["title-stamp"], "title", "a falling chalk-white TITLE STAMP: WHITEOUT ON KINABALU",
    (t) => { const k = eo(clamp((t - MK("title") - .05) / .28)), sh = jolt(t, MK("title") + .33, 16); return `<g transform="translate(${sh[0]} ${sh[1]})">` + st("edge", cam6(960, 620, 1.1), { blur: 6, dim: .55 }) + fogFX(t, .25, 8, 21) + `<g data-lab="1">` + TF(960, 500, lerp(2.6, 1, k), `<g transform="rotate(-4)"><rect x="-690" y="-260" width="1380" height="520" rx="30" fill="none" stroke="#F4F3EC" stroke-width="16" stroke-dasharray="210 9 90 6"/>${BIGT(0, -50, "WHITEOUT", 210, "#F4F3EC", { ls: 10, sw: .1 })}${BIGT(0, 170, "ON KINABALU", 130, "#F4F3EC", { ls: 8, sw: .12 })}</g>`) + `</g></g>` + SFX(t, MK("title") + .33, 1640, 930, "BOOM.", { size: 90 }); }),
  Mu(MK("card"), "CARD", ["series-card"], "title", "the TheOneApp, Adventure card: S1, EP7; under it STORM ON THE SUMMIT IN: 90 MIN",
    (t) => st("summit", cam6(1400, 420, 1.5), { blur: 8, dim: .55 }) + advCard(t, MK("card") + .1, 960, 420, 1.3, { ep: 7 }) + chip(t, MK("card") + 1.0, 960, 790, "STORM ON THE SUMMIT IN: 90 MIN", 62, "#12161F", "#FFB52E") + flashFX(t, MK("card") + 2.6, .35)),
];
