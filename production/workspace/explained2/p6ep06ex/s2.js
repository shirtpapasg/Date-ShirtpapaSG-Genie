// s2.js: P6 EP6 Explained: ZOOM IN! (the trio on an MRT platform, a train pulling slowly along behind them: ZOOM IN! (the dive into the
// train, MOVE 1); four chips lighting in turn: A TRAIN, A PUPIL, A BIRD, A FAN (energy is needed for things to work); card 1 (Pip); a fan
// spinning and a bird flapping: WE CANNOT SEE ENERGY, WE SEE WHAT IT DOES; one big train wheel turning, ringed in red (MOVING OBJECT pops):
// KINETIC ENERGY; Pip: a train standing at the station?; the train standing at the platform, its KINETIC ENERGY bar empty; it starts to move
// and the bar begins to fill: ONLY MOVING OBJECTS; card 2 (Pip)) and THE RIDE ON THE TRAIN (the Spark Zap shrink into the train's cab
// (MOVE 2: the README's P6 Ch 2 style, energy); the trio tiny on the cab's dashboard, the viaduct track streaking towards them (WHOOSH!; Basil:
// the track is flying past!); the speed meter and the KINETIC ENERGY bar rising together (SPEED UP, MORE KINETIC ENERGY); outside: the train
// slowing into the next station, its bar falling (SLOWS DOWN, LESS KINETIC ENERGY); the cab again, stopped at the platform: the meter at 0, the
// bar empty (STOPPED, NO KINETIC ENERGY); Momo and Pip by the meter and the bar (Momo: speed up, more energy; slow down, less!); the trio wave
// (Pip: phew! time to go!); the Spark Zap POP! back to the platform; card 3 (Momo)). Camera moves: the two.
const TRS = "zap";   // the SHRINK / POP! transition style (../transitions.js): Spark Zap, the README's style for P6 Ch 2 (energy) (a FLAG: TRANSITIONS.md has no P6 theme yet)

/* ---------------------------------------------------------------- the MRT platform ---------------------------------------------------------------- */
// the platform (BG.platform606, z = 1: the whole set) with a train on the track; the trio stand on the platform in front of it
const plat = (o = {}) => stageBG("platform606", [960, 540], 1, [960, 540], o);
// FACES: right (train606 on the rail, nose to +x)
const trainOnTrack = (t, x, o = {}) => TF(x, RAILY606, 1, train606(t, { cars: 3, pax: o.pax === undefined ? .6 : o.pax, rot: o.rot !== undefined ? o.rot : x * 1.8, lines: o.lines || 0 }));
const trio = (t, xs, h, o = {}) => stageCast("basil", xs[0], 1062, h, t, { poses: o.bp || [[0, "sit"]], look: 3, ...(o.bo || {}) }) + stageCast("momo", xs[1], 1066, h * .97, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) })
  + stageCast("pip", xs[2], 1068, h * .92, t, { poses: o.pp || [[0, "sit"]], look: 3, ...(o.po || {}) });

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the platform: a train pulling slowly along the track behind the trio (Basil, Momo, Pip at the left); ZOOM IN!
const zTrainX = (t) => 1500 + 55 * Math.max(0, t - SCN.zoom.t0);
const zoomAt = () => [zTrainX(MK("move")) - 40, RAILY606 - 290];   // the dive goes into the train's front window
function shotPlatWide(t, o = {}) { const s = plat() + trainOnTrack(t, zTrainX(Math.min(t, MK("move") + .7)));
  if (o.bare) return s;
  return s + trio(t, [240, 580, 920], 380, { bp: [[0, "thinking"]], mp: [[0, "surprised"]], pp: [[0, "pointing"]] }); }
// 16 INSERT: a warm cream ground: four chips lighting in turn: A TRAIN, A PUPIL, A BIRD, A FAN (each with its picture on its own ground)
const CHIPS606 = [["A TRAIN", "#DDEFFF", "ztrain"], ["A PUPIL", "#FFE6D2", "zpeople"], ["A BIRD", "#E4F6DA", "zanimals"], ["A FAN", "#EDE4FF", "zmach"]];
const chipPic = (t, i) => i === 0 ? `<rect x="-176" y="40" width="352" height="12" fill="#8E97A4"/>` + TF(150, 40, .3, train606(t, { cars: 1, pax: .5, rot: t * 300, lines: .8 }))
  : i === 1 ? TF(0, -14, .76, pupil606(t)) : i === 2 ? TF(20, -50, 1.3, bird606(t)) : TF(-10, 96, .52, fanSpin606(t, 1.2));
function shotChips(t, o = {}) { let s = softGround("#FFF3DC", "#FFFFFF", 161);
  CHIPS606.forEach(([lab, col, mk], i) => { const ti = o.bare ? 0 : MK(mk) - .1, x = 300 + i * 440, lit = o.bare ? 0 : t >= ti, pic = chipPic(t, i);
    s += lit ? TF(x, 520 - 16 * pulse(t, ti, .02, .25), .98, thingCard606(t, pic, lab, col, { lit: 1, id: "ch606_" + i })) : OP(.5, TF(x, 520, .98, thingCard606(t, pic, lab, col, { id: "ch606_" + i }))); });
  return s + (o.bare ? "" : chipA(t, MK("zwork") - .1, 960, 940, "ENERGY IS NEEDED FOR THINGS TO WORK", 44, P.sun)); }
// 17 INSERT: a deep teal ground: a stand fan spinning (its wind lines) and a bird flapping: WE CANNOT SEE ENERGY, WE SEE WHAT IT DOES
function shotWhatItDoes(t) { let w = ""; for (let i = 0; i < 6; i++) { const u = ((t * .9 + i / 6) % 1); w += OP(Math.sin(Math.PI * u) * .7, `<path d="M${n2(760 + u * 380)} ${230 + i * 30} q40 -14 80 0 t80 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`); }
  return softGround("#0F4A5A", "#1E6A7A", 171) + `<ellipse cx="520" cy="1000" rx="200" ry="24" fill="#0A2E38" opacity=".5"/>` + TF(520, 990, 1.65, fanSpin606(t, 1)) + w + TF(1400, 470 + 30 * Math.sin(t * 2), 2.0, bird606(t))
    + chipA(t, MK("zsee") - .1, 560, 150, "WE CANNOT SEE ENERGY", 46, "#fff", "#2B2147") + chipA(t, MK("zdoes") - .1, 1380, 900, "WE SEE WHAT IT DOES", 46, P.sun); }
// 18 INSERT: a slate ground: one big train wheel turning on its rail, ringed in red (MOVING OBJECT pops below it): KINETIC ENERGY
const WHC = [960, 450], WHR = 270;
/* fix pass 12 Dec (audit: the wheel spun in place, like wheelspin): the rail and its sleepers run backwards under it at the wheel's own rim
   speed, so the wheel rolls along the rail (the camera keeps pace with it) */
function shotWheel(t) { const r = clamp((t - MK("zwheels") + .05) / .6), v = 260 * Math.PI / 180 * (WHR + 26), off = (t * v) % 160;
  return softGround("#26324A", "#34425E", 181) + TF(WHC[0], WHC[1], 1, wheel606(t, { R: WHR, rot: t * 260, blur: 1 }))
    + [...Array(16)].map((_, i) => `<rect x="${n2(-160 + i * 160 - off)}" y="${WHC[1] + WHR + 54}" width="70" height="26" rx="4" fill="#6A5038" stroke="${INK606}" stroke-width="4"/><path d="M${n2(-120 + i * 160 - off)} ${WHC[1] + WHR + 10} v26" stroke="#5E6672" stroke-width="5"/>`).join("") + LAB(redTrace(ringTrace(WHC[0], WHC[1], WHR + 70), r, 10))
    + chipA(t, MK("zke") - .1, 380, 150, "KINETIC ENERGY", 46, P.sun); }
// 19 CLOSE-UP: Pip (wondering: a train standing at the station?), a stopped train at a platform in a round panel beside him (a deep green ground)
const stoppedPanel = (t, x, y, r, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#CFEAFF"/><rect x="${x - r}" y="${y + 70}" width="${2 * r}" height="${r}" fill="#CFC8B8"/><rect x="${x - r}" y="${y + 90}" width="${2 * r}" height="10" fill="#FFC83A"/>`
  + TF(x + 260, y + 60, .4, train606(t, { cars: 2, pax: .5, rot: 0 })), "#CFEAFF", id);
function shotPipStand(t) { return softGround("#1E5A3A", "#2E7A4A", 191) + stoppedPanel(t, 1360, 650, 280, "ps606")
    + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z105") - .15, "sit"], [LB("z105") + .1, "thinking"]] }) + say("z105", 1060, 170, t, { maxW: 540 }); }
// 20 INSERT: the platform (no buddies): the train standing still, its wheels still, the KINETIC ENERGY bar empty (STANDING STILL); then it
// starts to move and the bar begins to fill (ONLY MOVING OBJECTS)
function shotStill(t) { const g = Math.max(0, t - MK("zonly") - .2), x = 1400 + 26 * g * g, v = clamp(g / 1.6) * .32;
  return plat() + trainOnTrack(t, x, { rot: (x - 1400) * 1.8 }) + TF(1720, 830, .9, keBar606(t, { v, h: 380 }))
    + OP(1 - clamp(g / .35), chipA(t, MK("zstill") - .1, 560, 230, "STANDING STILL: NO KINETIC ENERGY", 42, "#fff", "#2B2147"))   /* fix pass: gone once the train moves */ + chipA(t, MK("zonly") - .1, 560, 330, "ONLY MOVING OBJECTS HAVE IT", 42, P.sun); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio on the platform, a train pulling along behind them; Heart: Let's find out. ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "train"], scene: "zoom", label: "WIDE: the trio on an MRT platform, a train pulling slowly along the track behind them; Heart: Let's find out. ZOOM IN!", render: (t) => shotPlatWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the train */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["train"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the moving train",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomAt();
      return zoomThrough(u, lx, ly, shotPlatWide(t, { bare: 1 }), shotChips(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["chips"], scene: "zoom", label: "INSERT: four chips lighting in turn: A TRAIN, A PUPIL, A BIRD, A FAN: ENERGY IS NEEDED FOR THINGS TO WORK", render: (t) => shotChips(t) + HUD(t) },
  /* card 1 (Pip) here: s3.js msCard(0) */
  { t0: gapCut("m101", "z103"), kind: "INS", subj: ["fan-bird"], scene: "zoom", label: "INSERT: a stand fan spinning (its wind lines) and a bird flapping: WE CANNOT SEE ENERGY, WE SEE WHAT IT DOES", render: (t) => shotWhatItDoes(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["wheel"], scene: "zoom", label: "INSERT: one big train wheel turning on its rail, ringed in red (MOVING OBJECT pops): KINETIC ENERGY", render: (t) => shotWheel(t) + HUD(t) },
  { t0: kwCut("z104", "z105", "kwmo"), kind: "CU", subj: ["pip", "stopped-train"], scene: "zoom", label: "CLOSE-UP: Pip: Um... and a train standing at the station? (wondering; a train stopped at a platform in a round panel)", render: (t) => shotPipStand(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["train-still", "ke-bar"], scene: "zoom", label: "INSERT: the train standing still at the platform, its KINETIC ENERGY bar empty (STANDING STILL: NO KINETIC ENERGY); it starts to move, the bar begins to fill (ONLY MOVING OBJECTS HAVE IT)", away: 1, render: (t) => shotStill(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 23 WIDE: the platform: the train standing at it (its front at the right), the trio in a row at the left (Basil nearest the cab); the shrink
// goes into the cab's front window (all three on one side, so no one hops across a face still standing: face_cover_scan)
const RTX = 1800, cabScr = () => [RTX - 40, RAILY606 - 290];
function shotRideWide(t, o = {}) { return plat() + trainOnTrack(t, RTX, { rot: 0, pax: .3 })
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order */
    + stageCast("basil", 1000, 1062, 380, t, { poses: o.bp || [[0, "surprised"]], look: 3, ...(o.bo || {}) })
    + stageCast("momo", 660, 1066, 370, t, { poses: o.mp || [[0, "surprised"]], look: 3, ...(o.mo || {}) })
    + stageCast("pip", 320, 1068, 350, t, { poses: o.pp || [[0, "pointing"]], look: 3, ...(o.po || {}) }); }
// the ride's speed (0..1): rising from the shrink to the end of r103, full until r104, falling to 0 by r105; RPOS the distance (integrated)
const RA = () => MK("shrinkmove") + TRX.dur(TRS, "shrink");
const rideV = (t) => { const a = RA(), b = LB("r103"), c = LA("r104"), d = LA("r105") - .2; return t < a ? 0 : t < b ? eio((t - a) / (b - a)) : t < c ? 1 : t < d ? 1 - eio((t - c) / (d - c)) : 0; };
let _rpos = null; const RPOS = (t) => { if (!_rpos) { _rpos = []; let p = 0; for (let k = 0; k < 4000; k++) { _rpos.push(p); p += rideV(RA() + k * .01) * .01 * 14; } }
  const k = (t - RA()) / .01; if (k <= 0) return 0; const i = Math.min(_rpos.length - 2, Math.floor(k)); return lerp(_rpos[i], _rpos[i + 1], k - i); };
const rideStation = (t) => clamp((t - LA("r104") - .4) / (LA("r105") - LA("r104") - .2));
const cabAt = (t) => cab606(t, { pos: RPOS(t), v: rideV(t), station: rideStation(t) });
// 24 MED: inside the cab: the trio tiny on the dashboard, the track streaking towards them (WHOOSH!); Basil: the track is flying past!
function shotCab(t, o = {}) { const base = cabAt(t); if (o.bare) return base;
  return base + stageCast("pip", 640, 1066, 300, t, { noreact: true, poses: [[0, "surprised"]], look: 2 }) + stageCast("momo", 920, 1064, 310, t, { noreact: true, poses: [[0, "cheer"]] })
    + stageCast("basil", 1220, 1062, 320, t, { flip: true, poses: [[0, "surprised"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]], look: -2 })
    + TF(1690, 880, .6, meter606(t, { v: rideV(t) })) + sfxWord(t, RA() + .3, 590, 335, "WHOOSH!", { size: 80, d: 1.3, rot: -8 }) /* fix pass 12 Dec: its slam-in frames inside the frame */ + say("r102", 1240, 300, t, { maxW: 480 }); }
// 25 INSERT: the cab, no buddies: the speed meter big at the left, the KINETIC ENERGY bar big at the right, rising together
function shotMeterBar(t) { const v = rideV(t);
  return cabAt(t) + TF(430, 860, .9, meter606(t, { v })) + TF(1560, 915, 1, keBar606(t, { v, h: 500, labc: "#fff" }))
    + chipA(t, MK("rspeed") - .1, 430, 560, "SPEED UP", 48, "#fff", "#1F7FB0") + chipA(t, MK("rke") - .1, 1120, 300, "MORE KINETIC ENERGY", 46, P.sun); }
// 26 INSERT: outside, a pale sky ground: the train on its viaduct slowing into the next station (its KINETIC ENERGY bar falling)
function shotSlowing(t) { const a = LA("r104") - .3, u = clamp((t - a) / (LA("r105") - a)), x = 700 + 820 * (1 - (1 - u) * (1 - u)), v = rideV(t);
  return softGround("#DDF0FF", "#FFFFFF", 261) + [[-40, 300, 260, 420, "#EAD9F0", "#E58A6B"], [320, 360, 220, 360, "#F2E2C4", "#7BB0E0"]].map(([x0, y, w, h, c, r]) => blockP4(x0, y, w, h, c, r)).join("")
    + `<rect x="1280" y="430" width="660" height="40" fill="#E9E4D8" stroke="#B8B0A0" stroke-width="5"/>` + [1320, 1880].map((px) => `<rect x="${px}" y="470" width="30" height="300" fill="#E2DCCF" stroke="#B8B0A0" stroke-width="4"/>`).join("") + `<rect x="1280" y="770" width="660" height="40" fill="#CFC8B8"/><rect x="1280" y="770" width="660" height="10" fill="#FFC83A"/>`
    + `<rect x="-40" y="810" width="2000" height="50" fill="#C9CED6" stroke="#8E97A4" stroke-width="5"/>` + [160, 700, 1240, 1780].map((px) => `<rect x="${px - 30}" y="860" width="60" height="240" fill="#C9CED6" stroke="#8E97A4" stroke-width="4"/>`).join("")
    + TF(x, 810, .5, train606(t, { cars: 3, pax: .5, rot: x * 3.6, lines: v * .9 })) + TF(190, 500, .8, keBar606(t, { v, h: 300 }))
    + chipA(t, MK("rslows") - .1, 960, 150, "SLOWS DOWN", 50, "#fff", "#1F7FB0") + chipA(t, MK("rless") - .1, 620, 300, "LESS KINETIC ENERGY", 44, P.sun); }
// 27 INSERT: the cab again, stopped at the platform: the meter at 0, the bar empty: STOPPED, NO KINETIC ENERGY
function shotStopped(t) { return cabAt(t) + TF(430, 860, .9, meter606(t, { v: 0 })) + TF(1560, 915, 1, keBar606(t, { v: 0, h: 500, labc: "#fff" }))
    + chipA(t, MK("rstop") - .1, 430, 560, "STOPPED", 50, "#fff", "#2B2147") + chipA(t, MK("rnone") - .1, 1120, 300, "NO KINETIC ENERGY", 46, P.sun); }
// 28 TWO-SHOT: Momo and Pip big in the cab (soft behind), a small meter and bar between them going up and down: Momo: speed up, more
// energy; slow down, less!
function shotMomoBar(t) { const v = .5 + .5 * Math.sin((t - LA("r106")) * 2.2 - 1.2);
  return `<g filter="url(#stB4)">${cabAt(t)}</g>` + `<rect width="1920" height="1080" fill="#1E2840" opacity=".15"/>` + `<g filter="url(#dropS)"><rect x="760" y="150" width="400" height="420" rx="30" fill="#FFFDF6"/></g>` + TF(880, 400, .5, meter606(t, { v })) + TF(1070, 470, .55, keBar606(t, { v, h: 400, label: false }))
    + stageCast("momo", 470, 1080, 600, t, { look: 3, poses: [[0, "cheer"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "cheer"]] })
    + stageCast("pip", 1450, 1080, 560, t, { flip: true, look: -3, noreact: true, poses: [[0, "surprised"]] }) + say("r106", 960, 700, t, { maxW: 560 }); }
// 29 MED: the trio wave goodbye on the cab's dashboard (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = `<g filter="url(#stB6)">${cabAt(t)}</g>` + `<rect width="1920" height="1080" fill="#1E2840" opacity=".2"/>`;
  if (o.bare) return base;
  return base + stageCast("pip", 640, 1066, 340, t, { look: 2, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 960, 1064, 350, t, { look: -2, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1280, 1062, 360, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 300, t, { maxW: 520 }); }
// back to size: the trio on the platform by the train
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return shotRideWide(t, { bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the train standing at the platform, the trio in a row beside it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["train", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the platform: the train standing at it, the trio in a row; Heart: Shrink down, everyone, and ride the train as it speeds up!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio into the cab's front window */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotCab(t, { bare: 1 }), at: cabScr(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio zap into the train's cab through its front window` }),
  { t0: RA(), kind: "MED", subj: ["pip", "momo", "basil", "cab"], scene: "ride", label: "MEDIUM: the trio tiny on the cab's dashboard, the viaduct track streaking towards them (WHOOSH!); Basil: Whoa! The track is flying past!", away: 1, render: (t) => shotCab(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "INS", subj: ["meter", "ke-bar"], scene: "ride", label: "INSERT: the cab: the speed meter and the KINETIC ENERGY bar rising together: SPEED UP, MORE KINETIC ENERGY", away: 1, render: (t) => shotMeterBar(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["train-slowing"], scene: "ride", label: "INSERT: outside: the train on its viaduct slowing into the next station, its KINETIC ENERGY bar falling: SLOWS DOWN, LESS KINETIC ENERGY", away: 1, render: (t) => shotSlowing(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "INS", subj: ["stopped"], scene: "ride", label: "INSERT: the cab, stopped at the platform: the meter at 0, the bar empty: STOPPED, NO KINETIC ENERGY", away: 1, render: (t) => shotStopped(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["momo", "pip", "ke-bar"], scene: "ride", label: "TWO-SHOT: Momo and Pip in the cab, a small meter and bar going up and down between them; Momo: Ooh! Speed up, more energy. Slow down, less!", away: 1, render: (t) => shotMomoBar(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "cab"], scene: "ride", label: "MEDIUM: the trio wave goodbye on the cab's dashboard; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the platform */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [660, 640] /* fix pass: off-centre, so no buddy passes over another's face in the burst */, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the platform` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "platform-back"], scene: "ride", label: "WIDE: back to size: the trio on the platform by the train", render: (t) => shotBackSize(t) + HUD(t) },
];
