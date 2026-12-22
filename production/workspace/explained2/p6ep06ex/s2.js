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
  CHIPS606.forEach(([lab, col, mk], i) => { const ti = o.bare ? 0 : o.lit ? -1 : MK(mk) - .1, x = 300 + i * 440, lit = o.bare ? 0 : o.lit ? 1 : t >= ti, pic = chipPic(t, i);
    s += lit ? TF(x, 520 - 16 * pulse(t, ti, .02, .25), .98, thingCard606(t, pic, lab, col, { lit: 1, id: "ch606_" + i })) : OP(.5, TF(x, 520, .98, thingCard606(t, pic, lab, col, { id: "ch606_" + i }))); });
  /* v2: z102 asks (no answer chip yet); o.req (z102i): ENERGY IS NEEDED FOR THINGS TO WORK, then REQUIRED; o.mo (z104f): every chip lit and moving, MOVING OBJECTS */
  if (o.req) s += chipA(t, LA("z102i") - .1, 960, 900, "ENERGY IS NEEDED FOR THINGS TO WORK", 42, P.sun) + chipA(t, MK("zreq") - .1, 960, 160, "NEEDED = REQUIRED", 50, "#fff", "#2B2147");
  return s; }
// 17 INSERT: a deep teal ground: a stand fan spinning (its wind lines) and a bird flapping: WE CANNOT SEE ENERGY, WE SEE WHAT IT DOES
function shotWhatItDoes(t, o = {}) { let w = ""; for (let i = 0; i < 6; i++) { const u = ((t * .9 + i / 6) % 1); w += OP(Math.sin(Math.PI * u) * .7, `<path d="M${n2(760 + u * 380)} ${230 + i * 30} q40 -14 80 0 t80 0" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round"/>`); }
  return softGround("#0F4A5A", "#1E6A7A", 171) + `<ellipse cx="520" cy="1000" rx="200" ry="24" fill="#0A2E38" opacity=".5"/>` + TF(520, 990, 1.65, fanSpin606(t, 1)) + w + TF(1400, 470 + 30 * Math.sin(t * 2), 2.0, bird606(t))
    + (o.ans ? chipA(t, LA("z103f") - .1, 560, 150, "WE CANNOT SEE ENERGY", 46, "#fff", "#2B2147") + chipA(t, LA("z103f") + .6, 1380, 860, "WE SEE WHAT IT DOES", 46, P.sun) + chipA(t, MK("zeff") - .1, 1380, 970, "ITS EFFECTS", 46, "#fff", "#0F4A5A") : ""); }
// 18 INSERT: a slate ground: one big train wheel turning on its rail, ringed in red (MOVING OBJECT pops below it): KINETIC ENERGY
const WHC = [960, 450], WHR = 270;
/* fix pass 12 Dec (audit: the wheel spun in place, like wheelspin): the rail and its sleepers run backwards under it at the wheel's own rim
   speed, so the wheel rolls along the rail (the camera keeps pace with it) */
function shotWheel(t, o = {}) { const r = o.ke ? clamp((t - MK("zwheels") + .05) / .6) : 0, v = 260 * Math.PI / 180 * (WHR + 26), off = (t * v) % 160;
  return softGround("#26324A", "#34425E", 181) + TF(WHC[0], WHC[1], 1, wheel606(t, { R: WHR, rot: t * 260, blur: 1 }))
    + [...Array(16)].map((_, i) => `<rect x="${n2(-160 + i * 160 - off)}" y="${WHC[1] + WHR + 54}" width="70" height="26" rx="4" fill="#6A5038" stroke="${INK606}" stroke-width="4"/><path d="M${n2(-120 + i * 160 - off)} ${WHC[1] + WHR + 10} v26" stroke="#5E6672" stroke-width="5"/>`).join("") + LAB(redTrace(ringTrace(WHC[0], WHC[1], WHR + 70), r, 10))
    + (o.ke ? chipA(t, MK("zke") - .1, 380, 150, "KINETIC ENERGY", 46, P.sun) : ""); }
// 19 CLOSE-UP: Pip (wondering: a train standing at the station?), a stopped train at a platform in a round panel beside him (a deep green ground)
const stoppedPanel = (t, x, y, r, id) => roundPanel(x, y, r, `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#CFEAFF"/><rect x="${x - r}" y="${y + 70}" width="${2 * r}" height="${r}" fill="#CFC8B8"/><rect x="${x - r}" y="${y + 90}" width="${2 * r}" height="10" fill="#FFC83A"/>`
  + TF(x + 260, y + 60, .4, train606(t, { cars: 2, pax: .5, rot: 0 })), "#CFEAFF", id);
const stillTrainPic = (pax = .5) => (t, px, py, r) => stoppedPanelArt(t, px, py, r, pax);
const stoppedPanelArt = (t, x, y, r, pax = .5) => `<rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="#CFEAFF"/><rect x="${x - r}" y="${y + 70 * r / 280}" width="${2 * r}" height="${r}" fill="#CFC8B8"/><rect x="${x - r}" y="${y + 90 * r / 280}" width="${2 * r}" height="${10 * r / 280}" fill="#FFC83A"/>` + TF(x + 260 * r / 280, y + 60 * r / 280, .4 * r / 280, train606(t, { cars: 2, pax, rot: 0 }));
function shotPipStand(t) { return softGround("#1E5A3A", "#2E7A4A", 191) + stoppedPanel(t, 1360, 650, 280, "ps606")
    + stageCast("pip", 600, 1430, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z105") - .15, "sit"], [LB("z105") + .1, "thinking"]] }) + say("z105", 1060, 170, t, { maxW: 540 }); }
// 20 INSERT: the platform (no buddies): the train standing still, its wheels still, the KINETIC ENERGY bar empty (STANDING STILL); then it
// starts to move and the bar begins to fill (ONLY MOVING OBJECTS)
/* v2: the train stays standing (Heart asks, Basil and Pip work it out in close-ups); o.stat (z106d): STANDING STILL = STATIONARY, NO KINETIC ENERGY */
function shotStill(t, o = {}) { const x = 1400;
  return plat() + trainOnTrack(t, x, { rot: 0 }) + TF(1720, 830, .9, keBar606(t, { v: 0, h: 380 }))
    + (o.stat ? chipA(t, MK("zstat") - .1, 560, 230, "STANDING STILL = STATIONARY", 44, "#fff", "#2B2147") + chipA(t, LA("z106d") + .3, 560, 330, "NO KINETIC ENERGY", 42, P.sun) : ""); }
// v2 INSERT (z102f): FOOD and ELECTRICITY, an arrow from each to a big "?": WHAT DO BOTH GIVE THEM?
function shotBoth(t) { const fz = (x, lab, col, pic) => TF(x, 470, 1, `<g filter="url(#drop)"><circle r="190" fill="${col}"/></g><circle r="190" fill="none" stroke="#fff" stroke-width="8"/>` + pic) + chipA(t, -1, x, 720, lab, 44, "#fff", P.ink);
  const plate = `<ellipse cx="0" cy="40" rx="120" ry="40" fill="#fff" stroke="${P.ink}" stroke-width="6"/><circle cx="-30" cy="10" r="38" fill="#F2B233" stroke="${P.ink}" stroke-width="5"/><circle cx="35" cy="14" r="30" fill="#6FBF4A" stroke="${P.ink}" stroke-width="5"/>`;
  const plug = `<rect x="-60" y="-70" width="120" height="110" rx="18" fill="#EDEDED" stroke="${P.ink}" stroke-width="6"/><rect x="-35" y="-120" width="18" height="55" fill="#B8B0A0" stroke="${P.ink}" stroke-width="4"/><rect x="17" y="-120" width="18" height="55" fill="#B8B0A0" stroke="${P.ink}" stroke-width="4"/><path d="M0 40 Q0 110 80 120" stroke="${P.ink}" stroke-width="10" fill="none"/>`;
  return softGround("#FFF3DC", "#FFFFFF", 165) + fz(480, "FOOD", "#FFE6D2", plate) + fz(1440, "ELECTRICITY", "#DDEFFF", plug)
    + `<path d="M690 470 H860 M1230 470 H1060" stroke="${P.ink}" stroke-width="12" stroke-linecap="round"/>` + TF(960, 470, 1 + .05 * Math.sin(t * 3), `<circle r="110" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/>` + T(0, 40, "?", 120, P.ink)); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio on the platform, a train pulling along behind them; Heart: Let's find out. ZOOM IN! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "train"], scene: "zoom", label: "WIDE: the trio on an MRT platform, a train pulling slowly along the track behind them; Heart: Let's find out. ZOOM IN!", render: (t) => shotPlatWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the train */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["train"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the moving train",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomAt();
      return zoomThrough(u, lx, ly, shotPlatWide(t, { bare: 1 }), shotChips(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  /* v2 SOCRATIC: CONCEPT energy is needed. Heart asks on the four chips (dim); Basil guesses BATTERIES (grey); the chips light (Heart: do they
     all have batteries?); Momo (food), Pip (electricity); FOOD and ELECTRICITY (what do both give?); Basil (ENERGY); Pip says it; REQUIRED */
  { t0: MK("move") + .7, kind: "INS", subj: ["chips"], scene: "zoom", label: "INSERT: four things, dim: a train, a pupil, a bird, a fan: WHAT DO THINGS NEED TO WORK?", render: (t) => shotChips(t) + askChip(t, MK("zwork") - .1, 960, 900, "WHAT DO THINGS NEED TO WORK?") + HUD(t) },
  CU("z102", "z102b", "basil", "batteries-guess", "a battery", { side: "R", g0: "#4A2E1E", g1: "#6A4632", seed: 611, pic: objPic(() => batteryArt(), "#FFF6DE", 1), pre: "arms_crossed", post: "arms_crossed", over: chipOver("zbatt", "BATTERIES?", 50, "#fff", GREY) }),
  { t0: gapCut("z102b", "z102c"), kind: "INS", subj: ["chips-lit"], scene: "zoom", label: "INSERT: the four chips light in turn: A TRAIN, A PUPIL, A BIRD, A FAN: DO THEY ALL HAVE BATTERIES?", render: (t) => shotChips(t) + askChip(t, LA("z102c") + 2.6, 960, 900, "DO THEY ALL HAVE BATTERIES?") + HUD(t) },
  CU("z102c", "z102d", "momo", "food", "a pupil and a bird", { g0: "#5A1E36", g1: "#7A2E4E", seed: 613, pic: objPic((t) => TF(-80, 20, .62, pupil606(t)) + TF(110, -40, 1.1, bird606(t)), "#FFE6D2", 1), pre: "thinking", post: "cheer", over: chipOver("zfood", "FOOD!", 54, P.sun) }),
  CU("z102d", "z102e", "pip", "electricity", "a train and a fan", { side: "R", g0: "#14304A", g1: "#22486A", seed: 615, pic: objPic((t) => `<rect x="-300" y="64" width="600" height="12" fill="#8E97A4"/>` + TF(260, 64, .32, train606(t, { cars: 1, pax: .5, rot: t * 300 })) + TF(-120, 60, .38, fanSpin606(t, 1.2)), "#DDEFFF", 1), pre: "thinking", post: "surprised", over: chipOver("zelec", "ELECTRICITY", 50, "#fff", "#1F7FB0") }),
  { t0: gapCut("z102e", "z102f"), kind: "INS", subj: ["food-electricity"], scene: "zoom", label: "INSERT: FOOD and ELECTRICITY, an arrow from each to a big ?: WHAT DO BOTH GIVE THEM?", render: (t) => shotBoth(t) + askChip(t, MK("zboth") - .1, 960, 900, "WHAT DO BOTH GIVE THEM?") + HUD(t) },
  CU("z102f", "z102g", "basil", "energy", "a yellow ENERGY spark", { g0: "#123A2C", g1: "#1E5A44", seed: 617, pic: objPic((t) => TF(0, 0, 1 + .06 * Math.sin(t * 5), boltArt(1.2)), "#FFF6DE", 1), pre: "thinking", post: "arms_crossed", over: chipOver("zenergy", "ENERGY", 54, P.sun) }),
  CU("z102g", "z102h", "pip", "things-need-energy", "the four things, lit", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 619, pic: fullPic((t) => shotChips(t, { lit: 1 }), 960, 520, .55), pbg: "#FFF3DC", pre: "thinking", post: "cheer", over: chipOver("zneed", "THINGS NEED ENERGY TO WORK!", 40, P.sun) }),
  { t0: gapCut("z102h", "z102i"), kind: "INS", subj: ["chips-required"], scene: "zoom", label: "INSERT: the four chips lit: ENERGY IS NEEDED FOR THINGS TO WORK; NEEDED = REQUIRED", render: (t) => shotChips(t, { lit: 1, req: 1 }) + HUD(t) },
  /* card 1 (Pip) here: s3.js msCard(0). CONCEPT we see what energy does: Momo guesses SPARKLES (grey); the fan and the bird (Heart asks: can we
     see any?); Basil (spinning, flapping); Pip (it must be there); Momo says it; Heart: ITS EFFECTS */
  CU("m101", "z103", "momo", "sparkles-guess", "sparkles", { g0: "#3A1E4A", g1: "#5A2E6A", seed: 621, pic: objPic((t) => sparkleArt(t), "#2A2350", 1), pre: "thinking", post: "cheer", over: chipOver("zspark", "ENERGY LOOKS LIKE SPARKLES?", 38, "#fff", GREY) }),
  { t0: gapCut("z103", "z103b"), kind: "INS", subj: ["fan-bird"], scene: "zoom", label: "INSERT: a stand fan spinning (its wind lines) and a bird flapping: CAN WE SEE ANY ENERGY?", render: (t) => shotWhatItDoes(t) + askChip(t, MK("zsee") - .1, 960, 150, "CAN WE SEE ANY ENERGY?") + HUD(t) },
  CU("z103b", "z103c", "basil", "no-sparkles", "the fan spinning, the bird flapping", { side: "R", g0: "#0F4A5A", g1: "#1E6A7A", seed: 623, pic: fullPic((t) => shotWhatItDoes(t), 960, 600, .75), pbg: "#0F4A5A", pre: "thinking", post: "arms_crossed", over: chipOver2(["zspin", "A FAN SPINNING", 40, P.sun], ["zflap", "A BIRD FLAPPING", 40, "#fff", "#0F4A5A"]) }),
  CU("z103c", "z103d", "pip", "must-be-there", "the bird flapping", { g0: "#2A1E5A", g1: "#3E2E7A", seed: 625, pic: objPic((t) => TF(0, 20, 1.6, bird606(t)), "#E4F6DA", 1), pre: "thinking", post: "surprised", over: chipOver("zthere", "THE ENERGY MUST BE THERE", 40, P.sun) }),
  CU("z103d", "z103e", "momo", "what-it-does", "the fan spinning", { side: "R", g0: "#5A1E36", g1: "#7A2E4E", seed: 627, pic: objPic((t) => TF(0, 150, .62, fanSpin606(t, 1)), "#EDE4FF", 1), pre: "surprised", post: "cheer", over: chipOver("zdoes", "WE SEE WHAT IT DOES!", 44, P.sun) }),
  { t0: gapCut("z103e", "z103f"), kind: "INS", subj: ["fan-bird-effects"], scene: "zoom", label: "INSERT: the fan and the bird again: WE CANNOT SEE ENERGY, WE SEE WHAT IT DOES: ITS EFFECTS", render: (t) => shotWhatItDoes(t, { ans: 1 }) + HUD(t) },
  /* CONCEPT kinetic energy: the turning wheel (Heart: what are they doing?); Basil guesses the energy stays in the power rail (grey); could they
     turn with no energy?; Momo (moving wheels have energy); Basil (anything that moves); MOVING OBJECT (the key-word pop); KINETIC ENERGY */
  { t0: gapCut("z103f", "z104"), kind: "INS", subj: ["wheel"], scene: "zoom", label: "INSERT: one big train wheel turning on its rail: WHAT ARE THE WHEELS DOING?", render: (t) => shotWheel(t) + askChip(t, MK("zdoing") - .1, 860, 110, "WHAT ARE THEY DOING?") + HUD(t) },
  CU("z104", "z104b", "basil", "rail-guess", "the power rail", { side: "R", g0: "#26324A", g1: "#34425E", seed: 629, pic: objPic((t) => railArt(t), "#DCE6F0", 1), cx: 1250, pre: "thinking", post: "arms_crossed", over: chipOver("zrail", "THE WHEELS HAVE NONE?", 42, "#fff", GREY) }),
  { t0: gapCut("z104b", "z104c"), kind: "INS", subj: ["wheel-ask"], scene: "zoom", label: "INSERT: the train wheel turning: COULD IT TURN WITH NO ENERGY?", render: (t) => shotWheel(t) + askChip(t, MK("zcould") - .1, 860, 110, "COULD IT TURN WITH NO ENERGY?") + HUD(t) },
  CU("z104c", "z104d", "momo", "wheels-have-energy", "the wheel turning", { g0: "#5A1E36", g1: "#7A2E4E", seed: 631, pic: fullPic((t) => shotWheel(t), 960, 520, .7), pbg: "#26324A", pre: "thinking", post: "cheer", over: chipOver("zhave", "MOVING WHEELS HAVE ENERGY!", 40, P.sun) }),
  CU("z104d", "z104e", "basil", "anything-moves", "the bird flapping", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 633, pic: objPic((t) => TF(0, 20, 1.6, bird606(t)), "#E4F6DA", 1), pre: "thinking", post: "arms_crossed", over: chipOver("zany", "ANYTHING THAT MOVES HAS ENERGY", 38, P.sun) }),
  { t0: gapCut("z104e", "z104f"), kind: "INS", subj: ["chips-moving"], scene: "zoom", label: "INSERT: the train, the pupil, the bird and the fan all moving, lit (MOVING OBJECT pops)", render: (t) => shotChips(t, { lit: 1 }) + HUD(t) },
  { t0: kwCut("z104f", "z104g", "kwmo"), kind: "INS", subj: ["wheel-ke"], scene: "zoom", label: "INSERT: the train wheel turning, ringed in red: KINETIC ENERGY", render: (t) => shotWheel(t, { ke: 1 }) + HUD(t) },
  /* CONCEPT standing still: Pip asks; Momo guesses (so big: lots of kinetic energy, grey); the still wheels (Heart: turning or still?); Basil
     (not moving); Pip (no kinetic energy: only moving objects); STATIONARY */
  { t0: gapCut("z104g", "z105"), kind: "CU", subj: ["pip", "stopped-train"], scene: "zoom", label: "CLOSE-UP: Pip: Um... and a train standing at the station? (wondering; a train stopped at a platform in a round panel)", render: (t) => shotPipStand(t) + HUD(t) },
  CU("z105", "z105b", "momo", "big-guess", "the big train standing", { side: "R", g0: "#5A2A5A", g1: "#7A3E7A", seed: 635, pic: stillTrainPic(.5), pbg: "#CFEAFF", pre: "surprised", post: "cheer", over: chipOver("zbig", "SO BIG: LOTS OF KINETIC ENERGY?", 38, "#fff", GREY) }),
  { t0: gapCut("z105b", "z106"), kind: "INS", subj: ["train-still", "ke-bar"], scene: "zoom", label: "INSERT: the train standing at the platform, its wheels still, its KINETIC ENERGY bar empty: TURNING, OR STILL?", away: 1, render: (t) => shotStill(t) + askChip(t, MK("zstill") - .1, 560, 230, "ARE THE WHEELS TURNING, OR STILL?") + HUD(t) },
  CU("z106", "z106b", "basil", "not-moving", "the train standing still", { g0: "#26324A", g1: "#34425E", seed: 637, pic: fullPic((t) => shotStill(t), 1500, 640, .85), pbg: "#CFEAFF", pre: "thinking", post: "arms_crossed", over: chipOver("znot", "BIG, BUT NOT MOVING", 42, "#fff", "#2B2147") }),
  CU("z106b", "z106c", "pip", "only-moving", "the empty KINETIC ENERGY bar", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 639, pic: objPic((t) => TF(0, 160, .7, keBar606(t, { v: 0, h: 380 })), "#EAF6DC", 1), pre: "thinking", post: "cheer", over: chipOver("zonly", "ONLY MOVING OBJECTS HAVE IT!", 40, P.sun) }),
  { t0: gapCut("z106c", "z106d"), kind: "INS", subj: ["train-stationary"], scene: "zoom", label: "INSERT: the train standing at the platform, its bar empty: STANDING STILL = STATIONARY, NO KINETIC ENERGY", away: 1, render: (t) => shotStill(t, { stat: 1 }) + HUD(t) },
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
/* v2: rolling slowly (.25) from the shrink through Heart's question and Basil's guess; rising from "Faster and faster!" to the end of Momo's
   r103b; full until Heart's "Watch the bar." (r104c); falling to 0 by the platform (r105) */
const rideV = (t) => { const a = RA(), a2 = LA("r103") - .2, b = LB("r103b"), c = LA("r104c"), d = LA("r105") - .2; return t < a ? 0 : t < a2 ? .25 * eio(clamp((t - a) / 1.5)) : t < b ? .25 + .75 * eio((t - a2) / (b - a2)) : t < c ? 1 : t < d ? 1 - eio((t - c) / (d - c)) : 0; };
let _rpos = null; const RPOS = (t) => { if (!_rpos) { _rpos = []; let p = 0; for (let k = 0; k < 4000; k++) { _rpos.push(p); p += rideV(RA() + k * .01) * .01 * 14; } }
  const k = (t - RA()) / .01; if (k <= 0) return 0; const i = Math.min(_rpos.length - 2, Math.floor(k)); return lerp(_rpos[i], _rpos[i + 1], k - i); };
const rideStation = (t) => clamp((t - LA("r104c")) / (LA("r105") - LA("r104c") - .2));
const cabAt = (t) => cab606(t, { pos: RPOS(t), v: rideV(t), station: rideStation(t) });
// 24 MED: inside the cab: the trio tiny on the dashboard, the track streaking towards them (WHOOSH!); Basil: the track is flying past!
function shotCab(t, o = {}) { const base = cabAt(t); if (o.bare) return base;
  return base + stageCast("pip", 640, 1066, 300, t, { noreact: true, poses: [[0, "surprised"]], look: 2 }) + stageCast("momo", 920, 1064, 310, t, { noreact: true, poses: [[0, "cheer"]] })
    + stageCast("basil", 1220, 1062, 320, t, { flip: true, poses: [[0, "surprised"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]], look: -2 })
    + TF(1690, 880, .6, meter606(t, { v: rideV(t) })) + sfxWord(t, RA() + .3, 590, 335, "WHOOSH!", { size: 80, d: 1.3, rot: -8 }) /* fix pass 12 Dec: its slam-in frames inside the frame */ + say("r102", 1240, 300, t, { maxW: 480 }); }
// 25 INSERT: the cab, no buddies: the speed meter big at the left, the KINETIC ENERGY bar big at the right, rising together
function shotMeterBar(t, o = {}) { const v = rideV(t);
  return cabAt(t) + TF(430, 860, .9, meter606(t, { v })) + TF(1560, 915, 1, keBar606(t, { v, h: 500, labc: "#fff" }))
    + chipA(t, MK("rfaster") - .1, 960, 160, "FASTER AND FASTER!", 46, "#fff", "#2B2147") + chipA(t, MK("rspeed") - .1, 430, 560, "SPEED UP", 48, "#fff", "#1F7FB0") + chipA(t, MK("rke") - .1, 1120, 300, "KINETIC ENERGY", 46, P.sun)
    + (o.inc ? chipA(t, MK("rinc") - .1, 1120, 420, "GOING UP = INCREASES", 46, "#fff", "#1F8A4C") : ""); }
// 26 INSERT: outside, a pale sky ground: the train on its viaduct slowing into the next station (its KINETIC ENERGY bar falling)
function shotSlowing(t, o = {}) { const a = LA("r104") - .3, u = clamp((t - a) / (LA("r105") - a)), x = 700 + 820 * (1 - (1 - u) * (1 - u)), v = rideV(t);
  return softGround("#DDF0FF", "#FFFFFF", 261) + [[-40, 300, 260, 420, "#EAD9F0", "#E58A6B"], [320, 360, 220, 360, "#F2E2C4", "#7BB0E0"]].map(([x0, y, w, h, c, r]) => blockP4(x0, y, w, h, c, r)).join("")
    + `<rect x="1280" y="430" width="660" height="40" fill="#E9E4D8" stroke="#B8B0A0" stroke-width="5"/>` + [1320, 1880].map((px) => `<rect x="${px}" y="470" width="30" height="300" fill="#E2DCCF" stroke="#B8B0A0" stroke-width="4"/>`).join("") + `<rect x="1280" y="770" width="660" height="40" fill="#CFC8B8"/><rect x="1280" y="770" width="660" height="10" fill="#FFC83A"/>`
    + `<rect x="-40" y="810" width="2000" height="50" fill="#C9CED6" stroke="#8E97A4" stroke-width="5"/>` + [160, 700, 1240, 1780].map((px) => `<rect x="${px - 30}" y="860" width="60" height="240" fill="#C9CED6" stroke="#8E97A4" stroke-width="4"/>`).join("")
    + TF(x, 810, .5, train606(t, { cars: 3, pax: .5, rot: x * 3.6, lines: v * .9 })) + TF(190, 500, .8, keBar606(t, { v, h: 300 }))
    + chipA(t, MK("rslows") - .1, 960, 150, "SLOWS DOWN", 50, "#fff", "#1F7FB0") + (o.dec ? chipA(t, MK("rdec") - .1, 620, 300, "GOING DOWN = DECREASES", 44, "#fff", "#C2410C") : ""); }
// 27 INSERT: the cab again, stopped at the platform: the meter at 0, the bar empty: STOPPED, NO KINETIC ENERGY
function shotStopped(t) { return cabAt(t) + TF(430, 860, .9, meter606(t, { v: 0 })) + TF(1560, 915, 1, keBar606(t, { v: 0, h: 500, labc: "#fff" }))
    + chipA(t, MK("rstop") - .1, 430, 560, "STOPPED", 50, "#fff", "#2B2147"); }
// 28 TWO-SHOT: Momo and Pip big in the cab (soft behind), a small meter and bar between them going up and down: Momo: speed up, more
// energy; slow down, less!
function shotMomoBar(t) { const v = .5 + .5 * Math.sin((t - LA("r105d")) * 2.2 - 1.2);
  return `<g filter="url(#stB4)">${cabAt(t)}</g>` + `<rect width="1920" height="1080" fill="#1E2840" opacity=".15"/>` + `<g filter="url(#dropS)"><rect x="760" y="150" width="400" height="420" rx="30" fill="#FFFDF6"/></g>` + TF(880, 400, .5, meter606(t, { v })) + TF(1070, 470, .55, keBar606(t, { v, h: 400, label: false }))
    + stageCast("momo", 470, 1080, 600, t, { look: 3, poses: [[0, "thinking"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "cheer"]] })
    + stageCast("pip", 1450, 1080, 560, t, { flip: true, look: -3, noreact: true, poses: [[0, "surprised"]] }) + say("r106", 960, 700, t, { maxW: 560 })
    + chipS(t, MK("rup") - .1, 760, 1010, "SPEED UP: MORE", 40, "#fff", "#1F8A4C") + chipS(t, MK("rdown") - .1, 1160, 1010, "SLOW DOWN: LESS", 40, "#fff", "#C2410C"); }
// 29 MED: the trio wave goodbye on the cab's dashboard (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = `<g filter="url(#stB6)">${cabAt(t)}</g>` + `<rect width="1920" height="1080" fill="#1E2840" opacity=".2"/>`;
  if (o.bare) return base;
  return base + stageCast("pip", 640, 1066, 340, t, { look: 2, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 960, 1064, 350, t, { look: -2, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1280, 1062, 360, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 300, t, { maxW: 520 }); }
// back to size: the trio on the platform by the train
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return shotRideWide(t, { bp: [[0, "surprised"]], mp: [[0, "cheer"]], pp: [[0, "cheer"]], po: { jump: [[a + .1, 12]], achieved: true } }); }
// v2: the ride's close-ups (CU in the ride scene, away from the platform) and their round pictures
const rideCU = (prev, id, who, sub, label, o) => CU(prev, id, who, sub, label, { ...o, scene: "ride", away: 1 });
const meterPic = objPic((t) => TF(0, 60, .75, meter606(t, { v: rideV(t) })), "#26324A", 1);
const barPic = objPic((t) => TF(0, 150, .65, keBar606(t, { v: rideV(t), h: 380 })), "#EAF6DC", 1);
const SH_RIDE = () => [
  /* 23 WIDE (the ride opens on its wide): the train standing at the platform, the trio in a row beside it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["train", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the platform: the train standing at it, the trio in a row; Heart: Shrink down, everyone, and ride the train as it speeds up!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Spark Zap SHRINK in (the transition kit, ../transitions.js): the trio into the cab's front window */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotCab(t, { bare: 1 }), at: cabScr(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio zap into the train's cab through its front window` }),
  { t0: RA(), kind: "MED", subj: ["pip", "momo", "basil", "cab"], scene: "ride", label: "MEDIUM: the trio tiny on the cab's dashboard, the viaduct track streaking towards them (WHOOSH!); Basil: Whoa! The track is flying past!", away: 1, render: (t) => shotCab(t) + HUD(t) },
  /* v2 SOCRATIC: CONCEPT speed. Heart asks (the meter and bar); Basil guesses NOTHING (grey); faster and faster (the meter and bar rise);
     Momo (the bar goes up too); Basil (so what changed?); Momo (its speed); INCREASES */
  { t0: gapCut("r102", "r102b"), kind: "INS", subj: ["meter", "ke-bar"], scene: "ride", label: "INSERT: the speed meter and the KINETIC ENERGY bar big on a dark ground (the train rolling slowly): WHAT WILL HAPPEN TO ITS KINETIC ENERGY?", away: 1,
    /* fix (render 1, shot_rules (ii): the cab MED -> the cab insert changed only 21 % at the cut): the meter and the bar on a ground of their own */
    render: (t) => softGround("#1E2840", "#2E3A5A", 659) + TF(620, 640, 1.25, meter606(t, { v: rideV(t) })) + TF(1340, 940, 1.15, keBar606(t, { v: rideV(t), h: 560, labc: "#fff" })) + askChip(t, MK("rwhat") - .1, 960, 160, "SPEEDING UP: WHAT HAPPENS TO ITS KINETIC ENERGY?", 40) + HUD(t) },
  rideCU("r102b", "r102c", "basil", "nothing-guess", "the KINETIC ENERGY bar", { side: "R", g0: "#26324A", g1: "#34425E", seed: 641, pic: barPic, pre: "arms_crossed", post: "arms_crossed", over: chipOver("rnothing", "NOTHING: SAME TRAIN, SAME ENERGY?", 38, "#fff", GREY) }),
  { t0: gapCut("r102c", "r103"), kind: "INS", subj: ["meter-rising", "ke-bar"], scene: "ride", label: "INSERT: the cab: the speed meter and the KINETIC ENERGY bar rising together: FASTER AND FASTER, SPEED UP, KINETIC ENERGY", away: 1, render: (t) => shotMeterBar(t) + HUD(t) },
  rideCU("r103", "r103b", "momo", "bar-goes-up", "the speed meter and the bar", { g0: "#5A1E36", g1: "#7A2E4E", seed: 643, pic: fullPic((t) => shotMeterBar(t), 960, 640, .8), pbg: "#26324A", pre: "surprised", post: "cheer", over: chipOver("rbar", "THE SPEED GOES UP, THE BAR GOES UP!", 36, P.sun) }),
  rideCU("r103b", "r103c", "basil", "what-changed", "the same train", { side: "R", g0: "#123A2C", g1: "#1E5A44", seed: 645, pic: stillTrainPic(.3), pbg: "#CFEAFF", pre: "thinking", post: "thinking", over: chipOver("rchanged", "SAME TRAIN: SO WHAT CHANGED?", 40, "#fff", "#2B2147") }),
  rideCU("r103c", "r103d", "momo", "its-speed", "the speed meter", { g0: "#5A1E36", g1: "#7A2E4E", seed: 647, pic: meterPic, pre: "thinking", post: "cheer", over: chipOver("rmore", "MORE SPEED, MORE KINETIC ENERGY!", 38, P.sun) }),
  { t0: gapCut("r103d", "r103e"), kind: "INS", subj: ["meter-full", "ke-bar"], scene: "ride", label: "INSERT: the cab: the meter and the bar at the top: GOING UP = INCREASES", away: 1, render: (t) => shotMeterBar(t, { inc: 1 }) + HUD(t) },
  /* CONCEPT slowing: Heart asks (the train slowing outside); Pip guesses STAY FULL (grey); watch the bar; Basil (less speed, the bar falling);
     Pip (it follows the speed); DECREASES */
  { t0: gapCut("r103e", "r104"), kind: "INS", subj: ["train-slowing"], scene: "ride", label: "INSERT: outside: the train on its viaduct slowing into the next station: SLOWS DOWN: WHAT WILL THE BAR DO?", away: 1, render: (t) => shotSlowing(t) + askChip(t, LB("r104") - 1.3, 960, 260, "WHAT WILL THE BAR DO?") + HUD(t) },
  rideCU("r104", "r104b", "pip", "stay-full-guess", "the KINETIC ENERGY bar", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 649, pic: barPic, pre: "thinking", post: "thinking", over: chipOver("rfull", "STAY FULL?", 50, "#fff", GREY) }),
  { t0: gapCut("r104b", "r104c"), kind: "INS", subj: ["train-slowing-bar"], scene: "ride", label: "INSERT: outside: the train slowing, its KINETIC ENERGY bar falling: WATCH THE BAR. IS PIP RIGHT?", away: 1, render: (t) => shotSlowing(t) + askChip(t, MK("rwatch") - .1, 960, 260, "WATCH THE BAR. IS PIP RIGHT?") + HUD(t) },
  rideCU("r104c", "r104d", "basil", "bar-falling", "the bar falling", { g0: "#26324A", g1: "#34425E", seed: 651, pic: barPic, pre: "thinking", post: "arms_crossed", over: chipOver2(["rless", "LESS SPEED", 42, "#fff", "#1F7FB0"], ["rfall", "THE BAR FALLS: LESS KINETIC ENERGY", 36, P.sun]) }),
  rideCU("r104d", "r104e", "pip", "follows-speed", "the speed meter", { side: "R", g0: "#2A1E5A", g1: "#3E2E7A", seed: 653, pic: meterPic, pre: "surprised", post: "cheer", over: chipOver("rfollow", "THE BAR FOLLOWS THE SPEED", 40, P.sun) }),
  { t0: gapCut("r104e", "r104f"), kind: "INS", subj: ["train-slowing-dec"], scene: "ride", label: "INSERT: outside: the train slowing, the bar low: GOING DOWN = DECREASES", away: 1, render: (t) => shotSlowing(t, { dec: 1 }) + HUD(t) },
  /* CONCEPT stopped: Heart asks (the cab stopped); Pip (no speed, the bar empty); Basil (no kinetic energy, like the standing train); the rule asked */
  { t0: gapCut("r104f", "r105"), kind: "INS", subj: ["stopped"], scene: "ride", label: "INSERT: the cab, stopped at the platform: the meter at 0, the bar empty: STOPPED: WHAT DO YOU NOTICE?", away: 1, render: (t) => shotStopped(t) + askChip(t, LB("r105") - 1.3, 1120, 300, "WHAT DO YOU NOTICE?") + HUD(t) },
  rideCU("r105", "r105b", "pip", "no-speed", "the empty bar", { side: "R", g0: "#1E5A3A", g1: "#2E7A4A", seed: 655, pic: barPic, pre: "thinking", post: "surprised", over: chipOver2(["rnone", "NO SPEED", 44, "#fff", "#1F7FB0"], ["rempty", "THE BAR IS EMPTY", 40, P.sun]) }),
  rideCU("r105b", "r105c", "basil", "no-ke", "the train standing at the station", { g0: "#123A2C", g1: "#1E5A44", seed: 657, pic: stillTrainPic(.5), pbg: "#CFEAFF", pre: "thinking", post: "arms_crossed", over: chipOver("rlike", "NO KINETIC ENERGY AT ALL", 40, "#fff", "#2B2147") }),
  { t0: gapCut("r105c", "r105d"), kind: "INS", subj: ["stopped-rule"], scene: "ride", label: "INSERT: the cab stopped, the meter at 0, the bar empty: WHAT IS THE RULE?", away: 1, render: (t) => shotStopped(t) + askChip(t, MK("rrule") - .1, 1120, 300, "WHAT IS THE RULE, MOMO?") + HUD(t) },
  { t0: gapCut("r105d", "r106"), kind: "TWO", subj: ["momo", "pip", "ke-bar"], scene: "ride", label: "TWO-SHOT: Momo and Pip in the cab, a small meter and bar going up and down between them; Momo: Ooh! Speed up, more energy. Slow down, less!", away: 1, render: (t) => shotMomoBar(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "cab"], scene: "ride", label: "MEDIUM: the trio wave goodbye on the cab's dashboard; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the platform */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [660, 640] /* fix pass: off-centre, so no buddy passes over another's face in the burst */, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the platform` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "platform-back"], scene: "ride", label: "WIDE: back to size: the trio on the platform by the train", render: (t) => shotBackSize(t) + HUD(t) },
];
