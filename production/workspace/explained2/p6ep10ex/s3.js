// s3.js: P6 EP10 Explained: SIDE BY SIDE (two identical toy cars on a LOW ramp (10 cm) and a HIGH ramp (40 cm), each held by a gate, no
// push, nobody in the way: 1 m/s and 2 m/s at the bottom, 50 cm and 200 cm along the floor; when its speed increases, its kinetic energy
// increases; card 2), THE PLAYGROUND (the same girl, seated feet first, on a short slide then a tall one, her dad watching from the side:
// 2 m/s and 3 m/s), SPOT THE MISTAKE (BASIL'S NOTES, line 2 "The rolling ball stops because its energy is used up."; the ring; Momo spots
// it; the wheel rumbled and got warm: kinetic energy is converted to heat energy and sound energy; the fix in green; four forms; Momo reads
// the mark sentence; YOU +1), THE ANSWER (she starts at 200 cm and stops at 180 cm: card 2, NOT AS HIGH; heat and sound along her path;
// with no push she can never go higher than where she began; YOU +1, Basil +1; a little lower each time), THE PAYOFF (the toy U-ramp: the
// marble is let go by its peg and lands in a cup set LOWER on the far side, CLACK!), the MARK SENTENCE cards (2, both Pip), THE CLOSE, the
// KEY-WORD SHELF and the shot list.
// A wrong line is marked with a ✗ at its START (House Rules), never struck through. No camera moves: every shot is a fixed framing.
// DRAWING RULES: nobody walks; nobody reaches; no hand holds a thing; the cars and the marble are held and let go by gates and pegs.
/* a bystander's idle on the Explained buddy rig (lib.js stageCast): a slow glance and a small nod-hop every 2-3 s */
const idleBud606 = (t, seed, look0 = 0) => ({ look: look0 + 3.2 * Math.sin(t * 1.15 + seed) + 1.8 * Math.sin(t * .41 + seed * 2.3),
  jump: [-1, 0, 1].map((i) => { const k = Math.floor(t / 2.6) + i; return [k * 2.6 + 1.6 * hash(k, seed), 8]; }) });
const WT = (id, w, nth = 0) => { const ws = TL.lines[id].words.filter((x) => x.w.toLowerCase().replace(/[^a-z]/g, "").startsWith(w)); return (ws[nth] || TL.lines[id].words[0]).a; };
const twinkle = (t, pts) => pts.map(([x, y], i) => { const q = .5 + .5 * Math.sin(t * 3.1 + i * 1.7); return TF(x, y, .5 + .6 * q, `<path d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22Z" fill="#FFE27A" stroke="#E0A800" stroke-width="3" opacity="${n2(.5 + .5 * q)}"/>`); }).join("");
const cloud910 = (t, x, y, k = 1) => TF(x + 50 * Math.sin(t * .4), y, k, `<g opacity=".9"><ellipse cx="0" cy="0" rx="120" ry="40" fill="#fff"/><ellipse cx="-60" cy="-26" rx="60" ry="34" fill="#fff"/><ellipse cx="50" cy="-30" rx="70" ry="40" fill="#fff"/></g>`);

/* ---------------------------------------------------------------- SIDE BY SIDE (the two cars) ---------------------------------------------------------------- */
const CGO = (t) => t >= MK("cargo") ? t - MK("cargo") : undefined;
const carsHeld = (t, o = {}) => cars910(t, { h: 1, ...o }) + twinkle(t, [[1500, 300], [1620, 760]]);
const carsRun = (t, o = {}) => { const go = CGO(t); return cars910(t, { h: 1, go, sp: go === undefined ? undefined : [clamp((go - .7) / .2), clamp((go - .8) / .2)], ...o }); };
const carsDone = (t, o = {}) => cars910(t, { h: 1, go: 99, sp: [1, 1], dist: [1, 1], ...o }) + twinkle(t, [[CR910[0].x0 + CR910[0].rl + CR910[0].d + 90, CR910[0].fy - 110], [CR910[1].x0 + CR910[1].rl + CR910[1].d + 90, CR910[1].fy - 110]]);
const carsPic = (fn, cx = 520, cy = 560, z = .62) => fullPic(fn, cx, cy, z);
const SH_CARS = () => [
  QI("r110", "s101", "two-ramps", "twocars", (t) => carsHeld(t, { h: clamp((t - MK("slow") + .1) / .3) }), [["sside", "SIDE BY SIDE", "w"]], { t0: SCN.twocars.t0, y0: 150, cx: 1300, note: "the scene opens on the whole test", over: (t) => popS(t, "shigh", "") }),
  OB("s101", "s101b", "basil", "only-height-differs", "twocars", (t) => carsHeld(t), [["ssame", "SAME CARS, SAME FLOOR, NO PUSH", "w"], ["sheight", "ONLY THE HEIGHT IS DIFFERENT", "y"]], { cx: 1250, post: "arms_crossed" }),
  QI("s101b", "s102", "which-further", "twocars", VW((t) => carsHeld(t), [700, 560], 1.18), [["sfurther", "WHICH CAR WILL TRAVEL FURTHER?", "a"]], { y0: 130, cx: 1250 }),
  CXB("s102", "s102b", "pip", "the-same-guess", "twocars", carsPic((t) => carsHeld(t)), [[LA("s102b") + .7, "THE SAME?", "g"]]),
  QI("s102b", "s103", "cars-go", "twocars", (t) => carsRun(t) + (CGO(t) === undefined ? twinkle(t, [[1500, 300], [1620, 760]]) : ""), [["stest", "LET'S TEST IT", "y"], ["sspeed", "WATCH THE SPEED AT THE BOTTOM", "a"]], { y0: 110, cx: 1300 }),
  OB("s103", "s103b", "basil", "one-and-two", "twocars", (t) => carsRun(t), [["sone", "LOW RAMP: 1 m/s", "w"], ["stwo", "HIGH RAMP: 2 m/s", "y"]], { cx: 1350, post: "arms_crossed" }),
  QI("s103b", "s104", "red-lines", "twocars", (t) => cars910(t, { h: 1, go: 99, sp: [1, 1], dist: [clamp((t - MK("slines")) / .8), clamp((t - MK("slines") - .3) / 1.4)] }) + twinkle(t, [[1700, 300]]), [["slines", "THE RED LINES: WHAT DO THEY SHOW?", "a"]], { y0: 130, cx: 1250 }),
  OB("s104", "s104b", "momo", "fifty-two-hundred", "twocars", (t) => carsDone(t), [[LB("s104b") - 1.9, "THE HIGH CAR WENT MUCH FURTHER!", "y"]], { cx: 1250, pre: "surprised", post: "cheer",
    over: (t) => { const a = CR910[0], b = CR910[1]; return (t >= MK("sfifty") - .05 ? redTrace(ovalTrace(a.x0 + a.rl + a.d / 2, a.fy + 96, 110, 52), clamp((t - MK("sfifty") + .05) / .4), 8) : "") + (t >= MK("shundred") - .05 ? redTrace(ovalTrace(b.x0 + b.rl + b.d / 2, b.fy + 96, 120, 52), clamp((t - MK("shundred") + .05) / .4), 8) : ""); } }),
  QI("s104b", "s105", "where-started", "twocars", (t) => carsDone(t), [["swhy", "WHY?", "a"], ["sstart", "LOOK AT WHERE EACH CAR STARTED", "a"]], { y0: 110, cx: 1300,
    over: (t) => t >= MK("sstart") - .1 ? redTrace(ringTrace(CR910[0].x0 + 30, CR910[0].fy - CR910[0].h + 12, 46), clamp((t - MK("sstart") + .1) / .5), 9) + redTrace(ringTrace(CR910[1].x0 + 30, CR910[1].fy - CR910[1].h + 12, 46), clamp((t - MK("sstart") - .2) / .5), 9) : "" }),
  CXB("s105", "s105b", "momo", "more-gpe", "twocars", carsPic((t) => carsDone(t), 330, 760, .9), [["sgpe", "MORE GRAVITATIONAL", "p"], [MK("sgpe") + .15, "POTENTIAL ENERGY", "p"]]),
  QI("s105b", "s106", "more-at-bottom", "twocars", VW((t) => carsDone(t), [760, 600], 1.06), [["sbottom", "WHAT DID IT HAVE MORE OF AT THE BOTTOM?", "a"]], { y0: 110, cx: 1050 }),
  CXB("s106", "s106b", "pip", "more-speed-ke", "twocars", carsPic((t) => carsDone(t), 640, 760, .9), [[LA("s106b") + .9, "MORE SPEED", "w"], ["ske", "SO MORE KINETIC ENERGY!", "k"]], { post: "cheer" }),
  QI("s106b", "s106c", "increases-word", "twocars", (t) => carsDone(t), [["sinc", "GOING UP = INCREASES", "y"], ["srule", "PIP, SAY THE RULE?", "a"]], { y0: 110, cx: 1300 }),
  OB("s106c", "s106d", "pip", "the-rule", "twocars", (t) => carsDone(t), [[WT("s106d", "speed"), "WHEN ITS SPEED INCREASES", "w"], [WT("s106d", "kinetic"), "ITS KINETIC ENERGY INCREASES", "k"]], { cx: 1300, post: "cheer" }),
];
const SH_CARS2 = () => [
  CXB("m102", "s107", "momo", "longer-ride", "twocars", carsPic((t) => carsDone(t), 1000, 760, .6), [["slonger", "A HIGHER START, A LONGER RIDE!", "y"]]),
];

/* ---------------------------------------------------------------- THE PLAYGROUND (two slides) ---------------------------------------------------------------- */
const slU = (t, a, d) => Math.pow(clamp((t - a) / d), 1.6);
const slideSky = (t) => cloud910(t, 700, 170, .9);
const SH_SLIDES = () => { const tq = LA("t102") - .2, t3 = LA("t103") - .2, t4 = LA("t103b") + .2, t5 = LA("t103c") + .8;
  return [
  QI("s107", "t101", "two-slides", "slides", (t) => slides910(t, { a: slU(t, MK("tshort"), 2.4) }) + slideSky(t), [[LA("t101") + .2, "THE PLAYGROUND", "w"], ["tshort", "A SHORT SLIDE, THEN A TALL ONE", "y"]], { t0: SCN.slides.t0, y0: 90, cx: 620, note: "the scene opens on the whole playground", over: (t) => popS(t, "ttall", "") }),
  OB("t101", "t101b", "pip", "feet-first", "slides", (t) => slides910(t, { b: 0 }) + slideSky(t), [], { over: (t) => popS(t, "tsits", lead910(1330, 352, 1100, 400) + lab910(1480, 330, "SITS DOWN, FEET FIRST", 38)) + popS(t, "tdad", lead910(620, 650, 815, 748) + lab910(470, 620, "HER DAD IS WATCHING", 38)) }),
  QI("t101b", "t102", "faster-finish", "slides", (t) => slides910(t, { b: slU(t, tq + .4, 3.2) }) + slideSky(t), [["tfaster", "WHICH SLIDE GIVES THE FASTER FINISH?", "a"]], { y0: 90, cx: 600 }),
  CXB("t102", "t102b", "basil", "short-one-guess", "slides", fullPic((t) => slides910(t, { a: slU(t, LA("t102b") - .3, 3.6) }) + slideSky(t), 420, 640, .85), [[LA("t102b") + .3, "THE SHORT ONE?", "g"], ["tsooner", "OVER SOONER", "w"]], { pre: "arms_crossed", post: "arms_crossed" }),
  QI("t102b", "t103", "slide-speeds", "slides", (t) => slides910(t, { a: slU(t, t3 + .2, 2.6), sp: [clamp((t - MK("tspeed") - .9) / .2), clamp((t - MK("tspeed") - 1.3) / .2)] }) + slideSky(t), [["tspeed", "LOOK AT THE SPEED READINGS", "a"]], { y0: 90, cx: 600 }),
  OB("t103", "t103b", "momo", "two-and-three", "slides", (t) => slides910(t, { b: slU(t, t4, 4.6), sp: [1, 1] }) + slideSky(t), [[LB("t103b") - 1.7, "THE TALL ONE IS FASTER!", "y"]], { cx: 620, pre: "surprised", post: "cheer",
    over: (t) => (t >= MK("ttwo") - .05 ? redTrace(`M${SL910[0].cp[0] - 130} ${SL910[0].cp[1] + 52} h260`, clamp((t - MK("ttwo") + .05) / .3), 9) : "") + (t >= MK("tthree") - .05 ? redTrace(`M${SL910[1].cp[0] - 130} ${SL910[1].cp[1] + 52} h260`, clamp((t - MK("tthree") + .05) / .3), 9) : "") }),
  OB("t103b", "t103c", "basil", "higher-start-again", "slides", (t) => slides910(t, { b: slU(t, t5, 5.6), sp: [1, 1] }) + slideSky(t), [["tgpe", "MORE GRAVITATIONAL POTENTIAL ENERGY", "p"], ["tke", "CONVERTED TO KINETIC ENERGY", "k"]], { left: 1, cx: 560, post: "arms_crossed",
    over: (t) => t >= MK("tagain") - .1 ? redTrace(ringTrace(1050, 400, 110), clamp((t - MK("tagain") + .1) / .5), 9) : "" }),
]; };

/* ---------------------------------------------------------------- SPOT THE MISTAKE (Basil's notes) ---------------------------------------------------------------- */
const noteLit = (t) => [t >= MK("l1") - .1 && t < LB("n101") + .3 ? 1 : 0, t >= MK("l2") - .1 && t < LB("n102") + .3 ? 1 : 0, t >= MK("l3") - .1 && t < LB("n102b") + .6 ? 1 : 0];
const fixState = (t) => ({ wrong: clamp((t - MK("strike") + .1) / .4), fix: clamp((t - MK("fixw") + .2) / (MK("fixs") - MK("fixw") + 1.1)) });
const spotBG = (t, c0 = "#FFF3DC", c1 = "#F2D3B0", seed = 1101) => softGround(c0, c1, seed);
const EZ = { x: 860, y: 1180, k: .9 };   // the easel close (a fixed framing)
const armsX = () => `<circle r="118" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/><path d="M-52 -52 L52 52 M52 -52 L-52 52" stroke="${P.ink}" stroke-width="34" stroke-linecap="round"/>`;
function shotPrompt(t) { const c = MK("cross") - .2;
  return bg("stage") + `<g filter="url(#stB4)">${TF(960, 1180, .7, easelB910(t, {}))}</g><rect width="1920" height="1080" fill="${P.night}" opacity=".45"/>`
    + slamV2("SPOT THE MISTAKE?", 330, 110, P.sun, clamp((t - MK("wrong") - .3) / .2)) + slamV2("CROSS YOUR ARMS!", 540, 96, "#fff", clamp((t - c) / .2))
    + (t >= c ? TF(960, 800, spring(t, c, .45) * (1.35 + .04 * Math.sin(t * 6)), `<g filter="url(#dropS)">${armsX()}</g>` + youPill(0, 130, .9)) : ""); }
function shotSpotRing(t) { const r0 = MK("ring0s"), bell = MK("bells"), rs = ringState(t, r0, 5), inT = t >= r0 && t < bell, RC = [1520, 600], RR = 210;
  const tx = (x, y, s, c = P.ink) => `<text x="${x}" y="${y}" font-family="Fredoka" font-weight="700" font-size="38" fill="${c}">${esc(s)}</text>`;
  const ys = [350, 560, 770];
  const lines = `<g filter="url(#drop)"><rect x="40" y="190" width="1150" height="760" rx="28" fill="#FFFDF6"/></g>` + T(80, 256, "BASIL'S NOTES", 44, "#2F6FD6", { a: "start", ls: 4 })
    + N910.map((rows, i) => `<circle cx="108" cy="${ys[i] - 12}" r="28" fill="#2F6FD6"/>` + T(108, ys[i] + 1, String(i + 1), 38, "#fff") + rows.map((r, k) => tx(160, ys[i] + k * 56, r)).join("")).join("");
  const inner = `<circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#CFE4FF"/>` + TF(RC[0], RC[1] + 10 + (inT ? 8 * Math.sin((t - r0) * Math.PI * 2) : 0), .76, `<g filter="url(#dropS)">${armsX()}</g>`);
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut: pulse(t, bell, .01, .6), chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.25, inner });
  return bg("stage") + lines + TF(RC[0], RC[1], spring(t, LB("n103") + .3, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + youPill(RC[0] - 230, RC[1] - 180, 1.1) + T(RC[0] - 50, RC[1] + RR + 100, "cross your arms", 46, P.sun, { ls: 2 })
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 560) : "") + bellIcon(t, r0)
    + stageCast("basil", 1795, 1080, 225, t, { flip: true, look: -2, poses: [[0, "thinking"]], keepPose: true, jump: [[r0 + 1.5, 10], [r0 + 3.5, 10]] }); }
function markStrip(t, id, y, keys, x = 960, split = 10) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const z = 34, toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x }) + (r2 ? bookCaption(t, id, r2, y + 64, { size: z, keys, x, off: split }) : "")
    + OP(a, TF(x - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - 56, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw("MARK SENTENCE", 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, "MARK SENTENCE", 26, P.ink, { a: "start", ls: 2 })))); }
// a ball rolling along a floor, slowing to a stop (a slow replay, again and again): o.hs the sound rings and the heat arrows where it rolls
function ballRoll(t, o = {}) { const q = (t * .22) % 1, u = 1 - Math.pow(1 - clamp(q / .8), 2), x = 300 + 1250 * u, mv = q < .8 ? 1 - q / .8 : 0;
  let s = `<rect width="1920" height="1080" fill="url(#e910Room)"/><rect x="0" y="760" width="1920" height="320" fill="url(#e910Table)"/><path d="M0 760 H1920" stroke="${INK910}" stroke-width="7"/>`;
  if (o.hs && mv > .05) s += rings910(t, x, 750, mv, 200, 3) + heat910(t, x, 748, mv, 110, 7);
  s += `<ellipse cx="${n2(x)}" cy="766" rx="70" ry="12" fill="${INK910}" opacity=".18"/><g transform="translate(${n2(x)} 690) rotate(${n2(x * .82)})"><circle r="70" fill="#3A8DFF" stroke="${INK910}" stroke-width="8"/><path d="M-70 0 H70" stroke="#fff" stroke-width="12" opacity=".8"/><circle cx="-26" cy="-30" r="12" fill="#fff" opacity=".8"/></g>`;
  if (o.hs) s += lab910(520, 930, "SOUND ENERGY", 40, SND910, "#fff") + lab910(1300, 930, "HEAT ENERGY", 40, HEAT910, "#fff");
  return s; }
// the four forms met on the ramp, each pill popping on its word
function forms4(t) { const F = [["GRAVITATIONAL POTENTIAL", GPE910, WT("n105c", "gravitational")], ["KINETIC", KE910, WT("n105c", "kinetic")], ["SOUND", SND910, WT("n105c", "sound")], ["HEAT", HEAT910, WT("n105c", "heat")]];
  let s = softGround("#FFF8EC", "#F2E2C4", 1131) + (t >= MK("nfour") - .1 ? TF(960, 250, spring(t, MK("nfour") - .1, .4), `<g filter="url(#dropS)"><circle r="120" fill="${P.sun}" stroke="${P.ink}" stroke-width="10"/></g>` + T(0, 58, "4", 170, P.ink) + T(0, 190, "FORMS OF ENERGY", 46, P.ink, { ls: 2 })) : "");
  F.forEach(([w, c, t0], i) => { if (t < t0 - .1) return; const x = 500 + (i % 2) * 920, y = 640 + Math.floor(i / 2) * 200 + 5 * Math.sin(t * 2 + i), z = i ? 64 : 46;
    s += TF(x, y, spring(t, t0 - .1, .4), `<g filter="url(#dropS)"><rect x="-420" y="-70" width="840" height="140" rx="70" fill="${c}" stroke="${P.ink}" stroke-width="7"/></g><circle cx="-350" cy="0" r="42" fill="#fff"/>` + T(-350, 20, String(i + 1), 56, c) + T(i ? 40 : 52, z * .36, w, z, "#fff", { ls: 2 })); });
  return s; }
const SH_SPOT = () => [
  { t0: SCN.spot.t0, kind: "INS", subj: ["easel", "basil"], scene: "spot", label: "INSERT (Basil the host): Basil beside his easel BASIL'S NOTES; line 1 lights as he reads",
    render: (t) => spotBG(t) + TF(1200, 1150, .64, easelB910(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 800, t, { look: 3, poses: act("n101", "arms_crossed", "sit") }) + say("n101", 700, 170, t, { maxW: 540, size: 40 }) + HUD(t) },
  { t0: gapCut("n101", "n102"), kind: "INS", subj: ["easel-lines", "basil"], scene: "spot", away: 1, label: "INSERT: the easel close (a fixed framing): line 2 lit (the rolling ball stops because its energy is used up), Basil small at the side, reading",
    render: (t) => spotBG(t, "#E6F0FF", "#B8CCF0", 1103) + TF(EZ.x, EZ.y, EZ.k, easelB910(t, { lit: noteLit(t) })) + stageCast("basil", 1735, 1058, 300, t, { flip: true, look: -3, poses: act("n102", "sit", "sit") }) + say("n102", 880, 170, t, { maxW: 640, size: 40 }) + HUD(t) },
  { t0: gapCut("n102", "n102b"), kind: "MED", subj: ["basil", "easel-line3"], scene: "spot", label: "MEDIUM: Basil at the left, still, beside his easel (right); line 3 lit as he reads it",
    render: (t) => spotBG(t, "#FFF1DC", "#F0CFA8", 1107) + TF(1200, 1150, .64, easelB910(t, { lit: noteLit(t) })) + stageCast("basil", 430, 1350, 800, t, { look: 3, poses: act("n102b", "sit", "arms_crossed") }) + say("n102b", 700, 170, t, { maxW: 660, size: 40 }) + HUD(t) },
  { t0: gapCut("n102b", "n103"), kind: "INS", subj: ["prompt"], scene: "spot", away: 1, label: "INSERT: SPOT THE MISTAKE? CROSS YOUR ARMS! (the YOU arms crossed; the easel small behind)", render: (t) => shotPrompt(t) + HUD(t) },
  { t0: LB("n103") + .2, kind: "CARD", subj: ["spot-ring"], scene: "spot", label: "CARD: the arms-crossed ring (5 s), all three numbered lines of Basil's notes big beside it; Basil small, thinking", render: (t) => shotSpotRing(t) + HUD(t) },
  { t0: MK("bells") + .9, kind: "INS", subj: ["easel-wrong", "momo"], scene: "spot", away: 1, label: "INSERT: the easel close: a red ✗ lands at the START of line 2 (no strike-through); Momo at the side: Line two! The ball's energy is not used up!",
    render: (t) => spotBG(t, "#E4F3FF", "#FFFFFF", 1105) + TF(EZ.x, EZ.y, EZ.k, easelB910(t, { wrong: fixState(t).wrong, fix: 0 })) + stageCast("momo", 1735, 1058, 310, t, { flip: true, look: -3, poses: act("n104", "surprised", "cheer") }) + say("n104", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  QI("n104", "n104b", "rolling-ball", "spot", (t) => ballRoll(t), [["nwhere", "THEN WHERE DOES IT GO?", "a"], ["nwheel", "THINK OF THE SKATEBOARD WHEEL", "a"]], { y0: 130,
    over: (t) => t >= MK("nwheel") - .1 ? TF(1560, 400, spring(t, MK("nwheel") - .1, .4), `<g transform="translate(-1560 -400)">${roundPanel(1560, 400, 190, wheelPic()(t, 1560, 400, 190), "#CFE8FF", "nw910")}</g>`) : "" }),
  OB("n104b", "n104c", "pip", "rumbled-and-warm", "spot", wheelV(), [["nrumb", "THE WHEEL RUMBLED", "s"], ["nwarm", "AND IT GOT WARM", "h"]], { post: "surprised" }),
  { t0: gapCut("n104c", "n104d"), kind: "INS", subj: ["easel-fix", "momo"], scene: "spot", away: 1, label: "INSERT: the easel close: the green rewrite under line 2 (its kinetic energy is converted to heat energy and sound energy); Momo at the side says it",
    render: (t) => spotBG(t, "#FFF4E6", "#F2D3B0", 1113) + TF(EZ.x, EZ.y, EZ.k, easelB910(t, { wrong: 1, fix: fixState(t).fix })) + stageCast("momo", 1735, 1058, 310, t, { flip: true, look: -3, poses: act("n104d", "thinking", "cheer") }) + (t >= MK("fixh") ? "" : "") + (t >= MK("fixs") ? "" : "") + say("n104d", 1250, 170, t, { maxW: 600, size: 40 }) + HUD(t) },
  CXB("n104d", "n105", "basil", "converted-not-used-up", "spot", fullPic((t) => ballRoll(t, { hs: 1 }), 960, 640, .62), [[LA("n105") + .7, "CONVERTED, NOT USED UP", "y"]], { side: "R", pre: "thinking", post: "arms_crossed" }),
  QI("n105", "n105b", "how-many-forms", "spot", RDN(LA("n105b") - .5, LB("n105b") + .9, { x: () => ({ hs: 1 }) }), [["nforms", "HOW MANY FORMS OF ENERGY DID WE MEET?", "a"]], { y0: 110, cx: 1350 }),
  OB("n105b", "n105c", "pip", "four-forms", "spot", forms4, [["nform", "IT KEPT CHANGING FORM!", "y"]], { cx: 1500, post: "cheer" }),
  { t0: gapCut("n105c", "n106"), kind: "MED", subj: ["momo", "pip", "basil", "easel"], scene: "spot", label: "MEDIUM: the corrected easel, the MARK SENTENCE strip; Momo reads it, Pip beside her, Basil a little shy (his own notes)",
    render: (t) => spotBG(t, "#FFF3DC", "#F2D3B0", 1119) + TF(920, 800, .4, easelB910(t, { wrong: 1, fix: 1 })) + markStrip(t, "n106", 930, ["converted", "form"], 960, 10)
      + stageCast("momo", 230, 900, 300, t, { look: 3, poses: act("n106", "thinking", "cheer") }) + stageCast("pip", 1420, 900, 290, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 4, -3) }) + stageCast("basil", 1740, 902, 300, t, { flip: true, poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 6, -3) })
      + say("n106", 640, 170, t, { maxW: 760, size: 38 }) + HUD(t) },
  { t0: gapCut("n106", "n107"), kind: "WIDE", subj: ["score", "pip", "momo", "basil"], scene: "spot", label: "WIDE: the score: YOU +1 (arms crossed); Basil still a little shy, the other two arms crossed",
    render: (t) => bg("stage") + TF(290, 1010, .32, easelB910(t, { wrong: 1, fix: 1 })) + stageCast("basil", 760, 1040, 400, t, { poses: [[0, "oops"]], keepPose: true, ...idleBud606(t, 2, 3) }) + stageCast("pip", 1080, 1040, 380, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 5, -3) }) + stageCast("momo", 1360, 1040, 390, t, { flip: true, poses: [[0, "arms_crossed"]], ...idleBud606(t, 7, -3) })
      + coin(t, MK("coin1") - .05, 1080, 380, "+1", "arms crossed") + HUD(t) },
];

/* ---------------------------------------------------------------- THE ANSWER ---------------------------------------------------------------- */
const STOPX = () => rampX910(RP910.H * .9, 1);
// the whole run: she lets go, rolls down, up the far side, and stops at 180 cm (a little sway there)
const runS = (t, a, Dd = 2.4, Du = 2.8) => t < a ? standS(t) : t < a + Dd ? downS(t, a, Dd) : t < a + Dd + Du ? upS(t, a + Dd, Du, 0, .9) : { x: STOPX(), dir: 1, c: .5, lean: 3 * Math.sin(t * 2.2) };
// she keeps rolling, back and forth: each turn a little lower (she faces the way she rolls)
function oscS(t, t0, Dh = 1.9) { const k = Math.max(0, Math.floor((t - t0) / Dh)), u = clamp((t - t0) / Dh - k), X = (j) => j === 0 ? 258 : rampX910(RP910.H * Math.pow(.9, j), j % 2);
  const x = lerp(X(k), X(k + 1), (1 - Math.cos(Math.PI * u)) / 2); return { x, dir: k % 2 ? -1 : 1, c: .8, spin: x * 2.4, lean: 4 * Math.sin(t * 5), k }; }
const stopPic = fullPic((t) => ramp910(t, { x: STOPX(), dir: 1, c: .5, lean: 3 * Math.sin(t * 2.2), dot: 1, stop: 1 }), 1560, 470, 1.0);
const hsLab = (t, mk) => popS(t, mk, lab910(840, 985, "SOUND", 40, SND910, "#fff") + lab910(1090, 985, "HEAT", 40, HEAT910, "#fff"));
const SH_ANSWER = () => { const a0 = SCN.answer.t0 + .5, ar = (t) => ramp910(t, { ...runS(t, a0), dot: clamp((t - MK("adot") + .3) / 1.0), line: t >= MK("astart") - .1 ? 1 : 0, stop: clamp((t - MK("astop") + .1) / .5) });
  const u1 = LA("a102") - .4, u2 = LB("a102b") + .7, o5 = LA("a105") - .3;
  return [
  QI("n107", "a101", "how-high", "answer", ar, [[LA("a101") + .2, QTXT.toUpperCase(), "w"], ["adot", "WATCH THE DOTTED LINE", "a"]], { t0: SCN.answer.t0, y0: 110, note: "the scene opens on the whole ramp" }),
  OB("a101", "a101b", "momo", "two-hundred-one-eighty", "answer", ar, [], { pre: "surprised", post: "surprised", over: (t) => popS(t, "astart", lab910(250, 400, "200 cm", 46, "#fff", RED910)) + popS(t, "astop", lab910(1750, 610, "180 cm", 46, "#fff", RED910)) }),
  CXB("a101b", "a101c", "pip", "change-answer", "answer", cardPic(3, { x: "NOT EXACTLY" }), [[LA("a101c") + 1.0, "NOT EXACTLY AS HIGH", "w"], ["achange", "I CHANGE MY ANSWER!", "y"]], { post: "cheer" }),
  { t0: gapCut("a101c", "a101d"), kind: "INS", subj: ["card-2-answer"], scene: "answer", away: 1, label: "INSERT: card 2 big, glowing: THE ANSWER: NOT AS HIGH as the start",
    render: (t) => plainBackdrop({ c0: "#E6F0FF", c1: "#B8CCF0" }) + stageQ(t, QTXT) + TF(960, 600, 1.12, card910(t, 2, { glow: t >= MK("anumber") - .1 ? .7 + .3 * Math.sin(t * 5) : 0 })) + chipS(t, MK("a2") - .1, 960, 330, "THE ANSWER", 64) + HUD(t) },
  QI("a101d", "a102", "labels-on-path", "answer", RU(u1, u2, { bdy: -110, x: (t) => ({ dot: 1, hs: clamp((t - MK("alabels") + .1) / .4) }) }), [["awhy", "WHY DOES SHE STOP LOWER?", "a"]], { y0: 110, cx: 420, over: (t) => hsLab(t, "alabels") }),
  OB("a102", "a102b", "basil", "heat-and-sound", "answer", RU(u1, u2, { x: () => ({ dot: 1, hs: 1 }) }), [[LB("a102b") - 2.2, "WHERE SOME OF HER ENERGY WENT", "w"]], { cx: 500, post: "arms_crossed",
    over: (t) => hsLab(t, 0) + (t >= MK("aheat") - .05 ? redTrace(ovalTrace(1090, 985, 100, 50), clamp((t - MK("aheat") + .05) / .3), 8) : "") + (t >= MK("asound") - .05 ? redTrace(ovalTrace(840, 985, 110, 50), clamp((t - MK("asound") + .05) / .3), 8) : "") }),
  CXB("a102b", "a102c", "pip", "less-is-left", "answer", stopPic, [["aless", "LESS IS LEFT TO TURN BACK INTO HEIGHT", "w"]], { side: "R" }),
  QI("a102c", "a103", "ever-higher", "answer", (t) => rampTop(t, { dot: 1 }), [["aever", "COULD SHE EVER GO HIGHER THAN THE START?", "a"]], { y0: 150, cx: 1100 }),
  CXB("a103", "a103b", "momo", "maybe-guess", "answer", fullPic(RDN(LA("a103b") - .6, LB("a103b") + 1.0, { nobars: 1 }), 620, 640, .85), [[LA("a103b") + .5, "MAYBE?", "g"], ["afast", "SO FAST AT THE BOTTOM", "w"]]),
  QI("a103b", "a103c", "no-push-speed", "answer", RDN(LA("a103c") - .4, LB("a103c") + .9, { nobars: 1 }), [["apush", "WITH NO PUSH", "w"], ["aspeed", "WHERE DOES ALL THAT SPEED COME FROM?", "a"]], { y0: 130 }),
  OB("a103c", "a103d", "basil", "from-her-height", "answer", (t) => rampTop(t, { line: 1, dot: 1 }), [["aheight", "FROM HER HEIGHT AT THE START", "r"]], { post: "arms_crossed" }),
  OB("a103d", "a103e", "momo", "never-higher", "answer", RU(LA("a103e") - .5, LB("a103e") + .6, { nobars: 1, x: () => ({ dot: 1, stop: 1 }) }), [["anever", "NEVER HIGHER THAN WHERE SHE BEGAN", "y"]], { cx: 600, pre: "surprised", post: "cheer" }),
  { t0: gapCut("a103e", "a104"), kind: "WIDE", subj: ["score", "basil"], scene: "answer", label: "WIDE: the score: YOU +1, Basil +1 (he picked card 2)",
    render: (t) => bg("stage") + stageCast("pip", 480, 1040, 380, t, { poses: [[0, "thinking"]], ...idleBud606(t, 3, 3) }) + stageCast("momo", 860, 1040, 390, t, { poses: [[0, "thinking"]], ...idleBud606(t, 9, 0) }) + stageCast("basil", 1240, 1040, 400, t, { flip: true, achieved: true, poses: [[0, "arms_crossed"], [MK("coin"), "cheer"], [MK("coin") + 1.4, "arms_crossed"]] }) + coin(t, MK("coin"), 1240, 420) + HUD(t) },
  QI("a104", "a105", "keeps-rolling", "answer", (t) => ramp910(t, { ...oscS(t, o5), dot: 1 }), [["akeeps", "AND IF SHE KEEPS ROLLING, BACK AND FORTH?", "a"]], { y0: 130 }),
  OB("a105", "a106", "pip", "lower-each-time", "answer", (t) => ramp910(t, { ...oscS(t, o5), dot: 1 }), [["alower", "A LITTLE LOWER EACH TIME", "y"]], { post: "cheer" }),
]; };

/* ---------------------------------------------------------------- THE PAYOFF (the toy U-ramp again) ----------------------------------------------------------------
   The same playground (a cut): at yta the peg lets the marble go; it rolls down, up the far side and lands in a cup set LOWER (CLACK!).
   Pip sits beside the far side and says it; nobody reaches; nothing is held in a paw. */
const PYA = () => MK("yta"), PYD = 1.5, PCUP = .78, PUE = .955;
function shotPayoff(t) { const q = clamp((t - PYA()) / PYD), u = PUE * (1 - Math.cos(Math.PI * q)) / 2, [rx, ry] = toyTopR();
  return toySet(t, { u: t < PYA() ? undefined : u, gate: t < PYA(), dot: 1, cup: PCUP })
    + stageCast("momo", 150, 1075, 360, t, { look: 3, poses: [[0, "thinking"], [PYA() + PYD + .2, "cheer"]], noreact: true }) + stageCast("basil", 380, 1075, 370, t, { look: 3, poses: [[0, "arms_crossed"]], noreact: true })
    + stageCast("pip", 1600, 1075, 470, t, { flip: true, look: -3, poses: act("y101", "thinking", "cheer"), achieved: true })
    + sfxWord(t, PYA() + PYD, rx - 250, ry - 30, "CLACK!", { size: 70, d: .9, rot: -8 })
    + chipA(t, MK("yhow") - .1, 960, 110, "SO THAT'S HOW!", 56) + chipA(t, MK("yheat") - .1, 700, 985, "HEAT", 44, HEAT910, "#fff") + chipA(t, MK("ysound") - .1, 980, 985, "SOUND", 44, SND910, "#fff")
    + (t >= MK("ylower") - .1 ? redTrace(ringTrace(rx - 42, ry + 52, 62), clamp((t - MK("ylower") + .1) / .5), 9) : "") + chipA(t, MK("ylower") - .1, 1130, 250, "CATCH IT LOWER!", 46)
    + say("y101", 1180, 420, t, { maxW: 560 }) + LOGO(t); }
const SH_PAYOFF = () => [
  { t0: SCN.payoff.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "toy-ramp-cup"], scene: "payoff", away: 1, label: "WIDE (the payoff): the playground again: the peg lets the marble go; it rolls down, up the far side and lands in a cup set LOWER (CLACK!); Pip: So THAT's how! Some energy turns into heat and sound. Catch it lower!", render: (t) => shotPayoff(t) },
];
/* ---------------------------------------------------------------- the MARK SENTENCE cards (2, both read by Pip) ---------------------------------------------------------------- */
const MSC = [
  { sid: "m1s", id: "m101", who: "pip", disc: P.pip, keyAt: [1, 9, 10, 11], bgc: "#2A4A7A", size: 52, others: ["momo", "basil"], set: "sand" },
  { sid: "m2s", id: "m102", who: "pip", disc: P.pip, keyAt: [1, 2, 6, 9, 10], bgc: "#2A5A3A", size: 54, others: ["momo", "basil"], set: "cars" }];
const MSFOOT = "Primary 6 Science · Energy · Energy Conversion";
const msLine = (m) => { const A = TL.lines[m.id]; if (!m.id2) return A; const B = TL.lines[m.id2]; return { ...A, words: [...A.words, ...B.words], end: B.end, text: A.text + " " + B.text }; };
const withLine = (m, fn) => { if (!m.id2) return fn(m.id); const k = m.id + "_card", had = TL.lines[k]; TL.lines[k] = msLine(m); try { return fn(k); } finally { if (had) TL.lines[k] = had; else delete TL.lines[k]; } };
const msDeco = (i, c) => `<rect width="1920" height="1080" fill="${c}"/><g opacity=".18">${[...Array(6)].map((_, j) => `<circle cx="${200 + j * 330}" cy="${n2(540 + 330 * Math.sin(j * 1.9 + i))}" r="${130 + 50 * (j % 3)}" fill="#fff"/>`).join("")}</g>`;
const msBuddy = (t, m, poses, jump) => `<circle cx="300" cy="700" r="250" fill="${m.disc}"/><circle cx="300" cy="700" r="250" fill="none" stroke="#fff" stroke-width="6" opacity=".5"/>` + stageCast(m.who, 300, 930, 470, t, { poses, jump, flip: true });
const msSetArt = (t, m) => m.set === "sand" ? sandDone(t) + sandTrickle(t) : carsDone(t);
const msSet = (t, m) => `<g filter="url(#stB6)">${msSetArt(t, m)}</g>`;
function msShot(t, i) { const m = MSC[i], R = msLine(m), t0 = gapCut(m.sid, m.id, m.cf || .5);
  return msDeco(i, m.bgc) + msBuddy(t, m, [[0, "sit"]], [])
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 - 1, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT })))
    + LAB(T(1200, 985, "Write it this way in your exam.", 42, "#FFF6DA", { w: 600, x: `stroke="${P.ink}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"` }))
    + (m.others ? stageCast(m.others[0], 1600, 1085, 240, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 1, -2) }) + stageCast(m.others[1], 1780, 1085, 250, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 2, -2) }) : "") + HUD(t); }
function msIntro(t, i, t0) { const m = MSC[i], S = TL.lines[m.sid], R = msLine(m);
  return msSet(t, m) + `<rect width="1920" height="1080" fill="${m.bgc}" opacity=".5"/>`
    + OP(clamp((t - t0 - .1) / .3), msBuddy(t, m, [[0, "sit"], [S.end + .1, "pointing"], [S.end + 1.0, "sit"]], [[S.t - .1, 20]]))
    + LAB(withLine(m, (id) => markCard(t, { id, text: R.text, keys: m.keys, keyAt: m.keyAt, n: `${i + 1} of ${MSC.length}`, t0: t0 + .3, x: 600, y: 210, w: 1250, size: m.size, footer: MSFOOT }))) + say(m.sid, 330, 330, t, { size: 44 }) + HUD(t); }
const MSC_SCENE = ["sandtest", "twocars"];
const msCard = (i, t0) => { const m = MSC[i]; return [
  { t0, kind: "CARD", subj: ["mark-intro-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: Mark Sentence card ${i + 1} of ${MSC.length} flies in over the set; ${BNAME[m.who]} in the disc: Say it with me!`, render: (t) => msIntro(t, i, t0) },
  { t0: gapCut(m.sid, m.id, m.cf || .5), kind: "CARD", subj: ["mark-" + (i + 1), m.who], scene: MSC_SCENE[i], label: `CARD: MARK SENTENCE ${i + 1} of ${MSC.length}, read by ${BNAME[m.who]}${m.id2 ? " (in two breaths, the card held whole)" : ""}`, render: (t) => msShot(t, i) }]; };
/* ---------------------------------------------------------------- the close ---------------------------------------------------------------- */
const sunburst = (t) => bg("stage") + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 6)})">${[...Array(16)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 8))} ${n2(1400 * Math.sin(i * Math.PI / 8))} L${n2(1400 * Math.cos(i * Math.PI / 8 + .12))} ${n2(1400 * Math.sin(i * Math.PI / 8 + .12))}Z" fill="${P.sun}"/>`).join("")}</g>`;
const cheerBursts = (t0, off = 0) => [[0, "sit"], [t0 + off, "cheer"], [t0 + off + 1.5, "sit"], [t0 + off + 2.2, "waving"], [t0 + off + 3.4, "sit"]];
// the series level, shown on the end beats (a P6 EP10 chip under the logo): the shared logo and subscribe_end.js show no level (a note for the
// parent in STATE.md: a shared P6 badge, if one is added, replaces this local chip, as in P6 EP1-EP3)
const LEVELCHIP = (t, t0) => t < t0 ? "" : DHUD(TF(170, 168, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-112" y="-30" width="224" height="60" rx="30" fill="${P.ink}"/></g><rect x="-104" y="-22" width="88" height="44" rx="22" fill="url(#gSun)"/>` + T(-60, 12, "P6", 32, P.ink) + T(46, 11, "EP10", 28, "#fff", { ls: 2 })));
const SH_END = () => [
  { t0: SCN.home.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "stage"], scene: "home", label: "WIDE: tell someone at home! (the trio wave, then paws down)",
    render: (t) => bg("daystage") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .2)], look: 3 }) + stageCast("pip", 960, 1040, 380, t, { poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .35)] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, look: -3, poses: [[0, "sit"], ...waveOnce(SCN.home.t0 + .5)], jump: [[SCN.home.t0 + .4, 14]] }) + logo(t) },
  { t0: SCN.kwrecap.t0, kind: "CARD", subj: ["kw-1"], scene: "kwrecap", label: "CARD: the key-word read-along (1)",
    render: (t) => sunburst(t) + stageCast("momo", 230, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 4, 0) }) + stageCast("basil", 1690, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 5, 0) }) + logo(t) },
  { t0: gapCut("uk_potential_energy", "hk_gravitational"), kind: "WIDE", subj: ["kw-1b", "momo", "pip"], scene: "kwrecap", label: "WIDE: Pip and Momo read along (2)",
    render: (t) => `<rect width="1920" height="1080" fill="#B4542A"/>` + `<g opacity=".25" transform="translate(960 540) rotate(${n2(t * 5)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="#FFD9A0"/>`).join("")}</g>`
      + stageCast("pip", 250, 1060, 300, t, { poses: [[0, "sit"]], ...idleBud606(t, 11, 3) }) + stageCast("momo", 1680, 1060, 300, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 12, -3) }) + logo(t) },
  { t0: gapCut("uk_gravitational", "hk_kinetic_energy"), kind: "MED", subj: ["kw-2", "pip", "basil"], scene: "kwrecap", label: "MEDIUM: Pip and Basil read along (3, 4)",
    render: (t) => `<rect width="1920" height="1080" fill="#1E5A3A"/>` + `<g opacity=".3" transform="translate(960 540) rotate(${n2(-t * 8)})">${[...Array(12)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 6))} ${n2(1400 * Math.sin(i * Math.PI / 6))} L${n2(1400 * Math.cos(i * Math.PI / 6 + .16))} ${n2(1400 * Math.sin(i * Math.PI / 6 + .16))}Z" fill="#6FCF7A"/>`).join("")}</g>`
      + stageCast("pip", 300, 1230, 520, t, { poses: [[0, "sit"]], ...idleBud606(t, 6, 0) }) + stageCast("basil", 1590, 1230, 520, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 7, 0) }) + logo(t) },
  { t0: gapCut("uk_converted", "hk_speed"), kind: "WIDE", subj: ["kw-3", "momo", "pip", "basil"], scene: "kwrecap", label: "WIDE: the read-along, the last pill (5, Well done!)",
    render: (t) => `<rect width="1920" height="1080" fill="#0F6E8C"/>` + `<g opacity=".28" transform="translate(960 540) rotate(${n2(t * 7)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(1400 * Math.cos(i * Math.PI / 7))} ${n2(1400 * Math.sin(i * Math.PI / 7))} L${n2(1400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(1400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="${P.sun}"/>`).join("")}</g>`
      + stageCast("momo", 200, 1070, 280, t, { poses: [[0, "sit"]], ...idleBud606(t, 8, 3) }) + stageCast("pip", 1510, 1070, 270, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 9, -3) }) + stageCast("basil", 1750, 1070, 280, t, { flip: true, poses: [[0, "sit"]], ...idleBud606(t, 10, -3) })
      + (t >= LA("h864") - .1 ? TF(960, 962, spring(t, LA("h864") - .1, .4), T(0, 34, "Well done!", 96, "#fff", { ls: 4, x: `stroke="${P.ink}" stroke-width="16" stroke-linejoin="round" paint-order="stroke"` })) : "") + logo(t) },
  { t0: SCN.nyk.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "nyk", label: "WIDE: Say it with us! Ready? One! Two!",
    render: (t) => sunburst(t) + stageCast("momo", 560, 1040, 420, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 960, 1040, 410, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1360, 1040, 420, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= LA("h1304o") - .05 ? slamV2("1", 250, 180, P.sun, clamp((t - LA("h1304o") + .05) / .15)) : "") + logo(t) },
  { t0: LA("h1304t") - .25, kind: "CARD", subj: ["two"], scene: "nyk", label: "CARD: two!", render: (t) => `<rect width="1920" height="1080" fill="${P.sun}"/>` + slamV2("2", 520, 380, "#fff", clamp((t - LA("h1304t") + .05) / .15)) + logo(t) },
  { t0: LA("h1305") - .14, kind: "CARD", subj: ["nyk"], scene: "nyk", label: "CARD: NOW YOU KNOW! (the trio say it in their talking paintings, then cheer in bursts and wave; the P6 EP10 chip under the logo)",
    render: (t) => { const k = LA("h1305"), e = TL.lines.u1305.end + .08; return sunburst(t) + confettiBurst(t, k) + slamV2("NOW YOU KNOW!", 300, 150, P.sun, clamp((t - k) / .18))
      + stageCast("momo", 520, 1080, 470, t, { achieved: true, poses: cheerBursts(e) }) + stageCast("pip", 960, 1080, 455, t, { achieved: true, poses: cheerBursts(e, .25) }) + stageCast("basil", 1400, 1080, 470, t, { achieved: true, flip: true, poses: cheerBursts(e, .5) }) + logo(t) + LEVELCHIP(t, k + .3); } },
  /* the like and subscribe beat (the shared kit ../subscribe_end.js): Pip boops LIKE on "like", Momo rings the bell, Basil pushes SUBSCRIBE; the
     P6 EP10 chip stays under the logo to the last frame (the end card shows the level) */
  ((s) => ({ ...s, render: (t) => s.render(t) + LEVELCHIP(t, 0) }))(SUBX.shot(LA("h1306") - .5, { scene: "nyk", ...SUBT() })),   // "Now you know!" holds about 2 s first
];
const SUBT = () => { const like = MK("klike") - .55; return { like, bell: like + 1.25, sub: like + 2.5 }; };
const confettiBurst = (t, t0) => { if (t < t0) return ""; let s = ""; for (let i = 0; i < 46; i++) { const u = t - t0, a = hash(i, 5) * Math.PI * 2, v = 500 + 700 * hash(i, 8), x = 960 + Math.cos(a) * v * u, y = 300 + Math.sin(a) * v * u + 600 * u * u;
  if (y > 1100) continue; s += `<rect x="${n2(x)}" y="${n2(y)}" width="18" height="10" rx="3" fill="${["#FFD34D", "#FF6A3D", "#3AA6E8", "#8B5CF6", "#4FA23A"][i % 5]}" transform="rotate(${n2(u * 400 + i * 30)} ${n2(x)} ${n2(y)})"/>`; } return s; };

/* ---------------------------------------------------------------- THE KEY-WORD SHELF ----------------------------------------------------------------
   lib.js shelf(): top right, under the score pill. The words: EXACTLY the five key words of the script (KEYWORDS), spelt the same. Each pops
   where it is first said: SPEED (p102, Momo), POTENTIAL ENERGY (z102j), GRAVITATIONAL (z102k), KINETIC ENERGY (e103b, Pip), CONVERTED
   (e104); KWLINE lists the read lines in the POP order (KWLINE[i] = the read line of KW[i]); lib.js stands the pills in the order Heart
   reads them. Each pops where the shot keeps a space free (o.at), never over a face. */
[["SPEED", "kwspeed", { at: [560, 600], size: 92 }], ["POTENTIAL ENERGY", "kwpe", { at: [1250, 430], size: 70 }], ["GRAVITATIONAL", "kwgr", { at: [1360, 330], size: 76 }],
 ["KINETIC ENERGY", "kwke", { at: [1440, 455], size: 70 }], ["CONVERTED", "kwco", { at: [1400, 310], size: 92 }]]
  .forEach(([w, mk, o], i) => KW.push({ w, t: MK(mk) - .05, big: 1, from: o.at, i, o, tl: MK(mk) - .05 + KWHOLD + .5 }));
KWLINE.push("hk_speed", "hk_potential_energy", "hk_gravitational", "hk_kinetic_energy", "hk_converted");   // KWLINE[i] = the read-along line of KW[i] (the pop order)
window.KWRC = { y0: 190, gap: 104, max: 1.5 };
window.SHELF_AWAY = (t) => { const L = STAGE.shots; if (!L.length) return 0; const { i, s } = stageAt(t), h = (x) => !!x && (x.kind === "MOVE" || (x.kind === "CARD" && x.scene !== "kwrecap") || !!x.away), prev = i > 0 && h(L[i - 1]);
  return h(s) ? (prev ? 1 : eo((t - s.t0) / .3)) : (prev ? 1 - eo((t - s.t0) / .35) : 0); };

{ const r0 = stageRender; stageRender = function (t) { if (window._SAID) for (const id of TL.order) window._SAID[id] = 1; return r0(t); }; }   // every shot places its own bubbles
/* ---------------------------------------------------------------- the whole episode ---------------------------------------------------------------- */
stageShots([...SH_OPEN(), ...SH_PICK(), ...SH_ZOOM(), ...SH_SAND(), ...msCard(0, MK("card1") + .05), ...SH_DOWN(), ...SH_UP(), ...SH_RIDE(), ...SH_CARS(), ...msCard(1, MK("card2") + .05), ...SH_CARS2(), ...SH_SLIDES(), ...SH_SPOT(), ...SH_ANSWER(), ...SH_PAYOFF(), ...SH_END()]);
// every insert keeps its own chips clear of the key-word shelf: the shelf slides away on each INS shot (as on the MOVE and CARD shots)
for (const s of STAGE.shots) if (s.kind === "INS") s.away = 1;
for (const s of TL.scenes) SC[s.name] = (t) => stageRender(t);
// a cut that starts (almost) exactly on a frame boundary can land one frame late (P5 EP11): offset it by 0.01 s
for (const s of STAGE.shots) { const d = Math.abs(s.t0 * 60 - Math.round(s.t0 * 60)) / 60; if (s.t0 > 0 && d < .002) s.t0 += .01; }
// every key-word pop lands on the shelf BEFORE the next cut: its hold is shortened if it must be; window.KWLAND lists each hold
window.KWLAND = KW.map((k) => { const nx = STAGE.shots.find((s) => s.t0 > k.t + .05); if (nx && k.tl > nx.t0 - .08) k.tl = nx.t0 - .08; return { w: k.w, hold: +(k.tl - .5 - k.t).toFixed(2), lands: +k.tl.toFixed(2), cut: nx ? +nx.t0.toFixed(2) : null }; });

