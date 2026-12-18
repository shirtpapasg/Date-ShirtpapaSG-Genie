// s2.js v2 SOCRATIC (17 Dec 2026): the same sets and the same two camera moves; the lines are now the buddies' own findings (see
// SCRIPT_v2_socratic.md): every shot of an exchange shows the speaker (a host beside the picture, or a close-up with the picture in a round
// panel). The v1 header follows.
// s2.js: P5 EP16 Explained: ZOOM IN! (first the whole respiratory system on a plain field: the outline of a head and chest, the nose, the
// windpipe and the two lungs, white arrows showing the way of a breath (RESPIRATORY SYSTEM pops); then the trio on the hilltop, Basil taking
// a deep breath, the dive onto his nose (MOVE 1); the nose lit and red-traced (NOSE pops): AIR IN, FILTERS, WARMS, MOISTENS; Momo: like a tiny
// air cleaner?; the windpipe lit and red-traced (WINDPIPE pops): BETWEEN THE NOSE AND THE LUNGS, the lungs light (LUNGS pops); the two lungs
// lit and red-traced: TWO LUNGS, ONE ON EACH SIDE OF THE CHEST) and THE RIDE ON A BREATH OF AIR (The Magic School Bus: the Flow Rush shrink
// into the nostril of a big model head on the picnic table; inside the nose: the hairs, dust caught on them (SNIFF!; Basil: very tidy);
// swept along on the air (WHOOSH!); MARK SENTENCE CARD 1 (Basil); down the windpipe (WHOOOSH!), into the lungs; the soft spongy lung (SQUISH!;
// Pip: so spongy); MARK SENTENCE CARD 2 (Pip); one tiny blood vessel beside the air: OXYGEN into the blood, CARBON DIOXIDE out (streams and
// arrows, never dots); the way out: up the windpipe and out through the nose; the sky outside the nose (Momo: time to go!); the Flow Rush
// POP! back to the hilltop). Camera moves: the two of the episode.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems (P5 EP15-21)
const TRT = "water";  // its tint: the pale blue "water" tint reads as air here (the "blood" tint is kept for the circulatory system)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // 18 Dec: an invisible mark, so a speech bubble keeps off the picture (kit/bubble_layout.js reads data-obst; z109's bubble hid the windpipe)

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// the body diagram on a field: sys(t, x, y, k, o) puts the diagram's chest-bottom middle at (x, y)
const sysAt = (t, x, y, k, o = {}) => TF(x, y, k, resp516(t, o) + (o.tr || ""));
// Z1 / Z3 WIDE: the hilltop: the trio by the picnic table; Basil (his jar in his paws) takes a big breath in (a hop; SNIFF!)
function zoomSrc(t, o = {}) { const b = MK("zbreath");
  return hillW() + stageCast("pip", 420, GY, 330, t, { poses: o.late ? [[0, "pointing"]] : [[0, "sit"], [b + .5, "thinking"]], look: 3 }) + stageCast("momo", 720, GY, 340, t, { poses: o.late ? [[0, "surprised"]] : [[0, "sit"], [b + .9, "thinking"]], look: 3 })
  + basilJar(1180, GY + 30, 420, t, { cast: { flip: true, look: -3, jump: o.late ? [] : [[b + .15, 18]] } })
  + (o.late ? "" : sfxWord(t, b + .2, 1480, 500, "SNIFF!", { size: 62, d: 1.2, rot: 8 }) + chipS(t, MK("zwhere") - .1, 520, 300, "WHERE DOES THE AIR GO?", 44, "#fff", "#2F5F88")); }
const zoomPt = () => [1150, GY + 30 - 300];
// Z2 CU: Basil (his guess: the tummy), his jar in his paws (the talking painting), the hilltop soft behind
function shotBasilGuess(t) { return stageBG("hill516", [1240, 620], 1.8, [960, 520], { blur: 6 }) + `<rect width="1920" height="1080" fill="#2B2147" opacity=".1"/>` + grassStrip(1000, "#6FB84E")
  + basilJar(1180, 1070, 720, t, { cast: { flip: true, look: -2, jump: [[LA("z102") - .25, 10]] } })
  + chipS(t, MK("ztummy") - .1, 480, 820, "BASIL'S GUESS: THE TUMMY", 40, "#fff", "#8A6A3A") + say("z102", 520, 420, t, { maxW: 520 }); }
// Z4: the whole respiratory system (a pale blue field): the white arrows of a breath; FOLLOW THE ARROWS
function shotSystem(t, o = {}) { const s = plainBackdrop({ c0: "#F2F8FF", c1: "#C9DDF2" }) + sysAt(t, 1060, 1040, 1.08, { air: 1 }); if (o.bare) return s;
  return s + chipS(t, MK("zarrows") - .1, 440, 300, "FOLLOW THE ARROWS", 46, "#fff", "#2F5F88") + leadA(t, MK("zarrows") - .1, 690, 300, 1010, 300)
    + chipS(t, LB("z105") - .5, 440, 520, "WHERE DOES THE AIR COME IN?", 36, P.sun); }
// round pictures of the diagram for the close-ups (the point (0, -cy) of the diagram at the panel's middle)
const sysPic = (cy, k, o, tr, bgc = "#FFF8EC") => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${bgc}"/>` + sysAt(t, px, py + cy * k, k, { ...(typeof o === "function" ? o(t) : o), tr: tr ? tr(t, k) : "" });
// Z5 CU: Pip reads the diagram: the nose (lit and red-traced; NOSE pops), then a tube with rings
function shotPipNose(t) { return cuWith(t, "pip", "z106", { side: "R", g0: "#0F5A6A", g1: "#1E7A86", seed: 181, pre: "thinking", post: "pointing",
    pic: sysPic(640, 1.9, (t) => ({ lit: { nose: 1, wind: clamp((t - MK("ztube") + .2) / .4) }, dim: .5, air: 1 }), (t, k) => redTrace(NOSE_TR516, clamp((t - MK("kwnose") + .1) / .7), 10, k)) })
  + chipS(t, MK("ztube") - .1, 500, 840, "A TUBE WITH RINGS", 40, "#fff", "#7A2A3A"); }
// Z6 CU: Basil follows the tube: it splits in two and ends at two pink bags in the chest (not the tummy)
function shotBasilTube(t) { return cuWith(t, "basil", "z107", { side: "L", g0: "#3A2A6A", g1: "#5A4A8A", seed: 182, pre: "thinking", post: "arms_crossed", pbg: "#16264A", r: 240,
    pic: sysPic(360, 1.15, (t) => ({ lit: { wind: 1, lungs: clamp((t - MK("zbags") + .2) / .4) }, dim: .55, air: 1 }), (t, k) => redTrace("M-30 -352 L-84 -314 M30 -352 L84 -314", clamp((t - MK("zsplits") + .1) / .6), 10, k), "#16264A") })
  + chipS(t, MK("zsplits") - .1, 1440, 960, "IT SPLITS IN TWO", 40, "#fff", "#7A2A3A") + chipS(t, MK("znot") - .1, 1440, 575, "NOT THE TUMMY", 40, P.sun); }
// Z7: the windpipe (a deep navy field): lit and red-traced as Heart names it (WINDPIPE pops); then the two pink bags light and are traced
// as she names them (LUNGS pops); the textbook words for where they are: ONE ON EACH SIDE OF THE CHEST
const WZ = { x: 860, k: 1.5 }; WZ.y = 540 + 470 * WZ.k;
function shotWind(t) { const u = clamp((t - MK("kwwind") + .1) / .8), l = clamp((t - MK("kwlungs") + .5) / .5), ul = clamp((t - MK("kwlungs") + .3) / 1.0);
  return softGround("#16264A", "#24386A", 191) + sysAt(t, WZ.x, WZ.y, WZ.k, { lit: { wind: 1, lungs: l }, dim: .6, air: 1, tr: redTrace(WIND_TR516, u, 10, WZ.k) + redTrace(LUNGS_TR516, ul, 10, WZ.k) })
    + chipS(t, LA("z108") + .9, 1500, 640, "THAT TUBE", 44, "#fff", "#7A2A3A") + leadA(t, LA("z108") + .9, 1370, 640, 920, 600)
    + chipS(t, LA("z108b") + .3, 330, 640, "THE TWO PINK BAGS", 40, "#fff", "#B5455F") + chipS(t, MK("kwlungs") + .2, 330, 760, "TWO LUNGS", 46, P.sun) + chipS(t, MK("kwlungs") + .7, 380, 1000, "ONE ON EACH SIDE OF THE CHEST", 32, "#fff", "#B5455F"); }
// Z9 CU: Momo says what the windpipe does
function shotMomoWind(t) { return cuWith(t, "momo", "z109", { side: "R", g0: "#6A3A8A", g1: "#9A6AC0", seed: 183, pre: "thinking", post: "cheer", pbg: "#16264A", jump: [[LB("z109") + .15, 14]],
    pic: sysPic(520, 1.25, { lit: { wind: 1, nose: 1, lungs: 1 }, dim: .4, air: 1 }, null, "#16264A") })
  + chipS(t, MK("zthrough") - .1, 500, 820, "AIR MOVES THROUGH IT", 38, "#fff", "#7A2A3A") + chipS(t, MK("zbetw") - .1, 500, 920, "BETWEEN THE NOSE AND THE LUNGS", 32, P.sun); }
// Z11: the whole system again (a warm cream field), each part lit as Heart counts them: NOSE, WINDPIPE, LUNGS = the RESPIRATORY SYSTEM
function shotSystemAll(t) { const a = (k) => clamp((t - MK(k) + .15) / .35);
  return plainBackdrop({ c0: "#FFF8EC", c1: "#F2DDBD" }) + sysAt(t, 1100, 1040, 1.08, { lit: { nose: a("zn1"), wind: a("zn2"), lungs: a("zn3") }, dim: .5, air: 1 })
    + chipS(t, MK("zn1") - .1, 640, 300, "NOSE", 50, "#fff", "#2F5F88") + leadA(t, MK("zn1") - .1, 740, 300, 1070, 300)
    + chipS(t, MK("zn2") - .1, 600, 520, "WINDPIPE", 50, "#fff", "#7A2A3A") + leadA(t, MK("zn2") - .1, 760, 520, 1080, 520)
    + chipS(t, MK("zn3") - .1, 620, 740, "LUNGS", 50, "#fff", "#B5455F") + leadA(t, MK("zn3") - .1, 730, 740, 930, 740); }
// Z12 TWO: Momo's next guess, drawn as her thought: two balloons, empty inside? (Pip thinks about it)
const balloon516 = (x, y, r, col, t, ph) => { const bob = 8 * Math.sin(t * 1.7 + ph); return `<g transform="translate(${x} ${n2(y + bob)}) rotate(${n2(4 * Math.sin(t * 1.3 + ph))})"><path d="M0 ${r * 1.18} q-10 40 6 90" stroke="${INK516}" stroke-width="5" fill="none"/><ellipse cx="0" cy="0" rx="${r}" ry="${r * 1.16}" fill="${col}" stroke="${INK516}" stroke-width="7"/><path d="M-10 ${r * 1.14} l10 22 l10 -22Z" fill="${col}" stroke="${INK516}" stroke-width="5" stroke-linejoin="round"/><path d="M${-r * .5} ${-r * .5} q${r * .1} ${-r * .3} ${r * .4} ${-r * .4}" stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round" opacity=".8"/></g>`; };
function shotBalloons(t) { const a = MK("zballoon") - .3, k = spring(t, a, .5);
  return bg("stage") + stageCast("pip", 1380, 1060, 520, t, { flip: true, look: -3, poses: [[0, "sit"], [MK("zempty"), "thinking"]] })
    + stageCast("momo", 560, 1060, 540, t, { look: 3, poses: act("z112", "pointing", "thinking"), jump: [[MK("zballoon"), 12]] })
    + (t >= a ? LAB(TF(1000, 330, k, `<g filter="url(#drop)"><ellipse cx="0" cy="0" rx="300" ry="190" fill="#fff"/><circle cx="-250" cy="190" r="34" fill="#fff"/><circle cx="-320" cy="260" r="20" fill="#fff"/></g>` + balloon516(-110, -30, 84, "#F48CA2", t, 0) + balloon516(100, -30, 84, "#F48CA2", t, 1.4) + T(250, 40, "?", 110, "#B5455F"))) : "")
    + chipS(t, MK("zempty") - .1, 1000, 620, "EMPTY INSIDE?", 46, P.sun) + say("z112", 600, 220, t, { maxW: 560 }); }
const SH_ZOOM = () => [
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop"], scene: "zoom", label: "WIDE: the hilltop: Heart: Basil, take a big breath in (SNIFF!). Where does the air go?", render: (t) => zoomSrc(t) + HUD(t) },
  { t0: gapCut("z101", "z102"), kind: "CU", subj: ["basil", "jar"], scene: "zoom", label: "CLOSE-UP: Basil (his guess): Into my tummy. Obviously.", render: (t) => shotBasilGuess(t) + HUD(t) },
  { t0: gapCut("z102", "z104"), kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop-look"], scene: "zoom", label: "WIDE: the hilltop: Heart: Let's look inside. ZOOM IN!", render: (t) => zoomSrc(t, { late: 1 }) + HUD(t) },
  { t0: MK("move") - .05, kind: "MOVE", subj: ["nose"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! through Basil's nose onto the body diagram",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t, { late: 1 }), shotSystem(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["resp-system"], scene: "zoom", label: "INSERT: the body diagram: white arrows show the way of a breath; Heart: Follow the white arrows. Where does the air come in?", render: (t) => shotSystem(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["pip", "nose"], scene: "zoom", label: "CLOSE-UP: Pip reads the diagram: at the nose (red-traced; NOSE pops), then down a tube with rings", render: (t) => shotPipNose(t) + HUD(t) },
  { t0: kwCut("z106", "z107", "kwnose"), kind: "CU", subj: ["basil", "tube"], scene: "zoom", label: "CLOSE-UP: Basil follows the tube: it splits in two, it ends at two pink bags in the chest. Not the tummy. (his own guess tested)", render: (t) => shotBasilTube(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["windpipe", "lungs"], scene: "zoom", label: "INSERT: the tube lit and red-traced; Heart names it: the windpipe (WINDPIPE pops); the two pink bags light: the lungs (LUNGS pops): TWO LUNGS, ONE ON EACH SIDE OF THE CHEST", render: (t) => shotWind(t) + HUD(t) },
  { t0: kwCut("z108b", "z109", "kwlungs"), kind: "CU", subj: ["momo", "windpipe"], scene: "zoom", label: "CLOSE-UP: Momo says what the windpipe does: air moves through it, BETWEEN THE NOSE AND THE LUNGS", render: (t) => shotMomoWind(t) + HUD(t) },
  { t0: gapCut("z109", "z111"), kind: "INS", subj: ["resp-system-all"], scene: "zoom", label: "INSERT: the whole diagram: NOSE, WINDPIPE, LUNGS light one by one; Heart names the RESPIRATORY SYSTEM (pops)", render: (t) => shotSystemAll(t) + HUD(t) },
  { t0: kwCut("z111", "z112", "kwresp"), kind: "TWO", subj: ["momo", "pip", "balloons"], scene: "zoom", label: "TWO-SHOT: Momo's next guess (a thought bubble: two balloons): the lungs look like two balloons! Are they empty inside?", render: (t) => shotBalloons(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
const MH = { x: 1200, y: HILL516.ty - 6, k: .8 };   // the model head (kept out of the shelf corner: top right to y 560)
function shotRideWide(t) { return hillW() + TF(MH.x, MH.y, MH.k, head516(t, {})) + jarOnTable(t, 1470)
    + stageCast("basil", 860, GY, 360, t, { flip: true, poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 580, GY, 340, t, { poses: [[0, "surprised"], [MK("shrink"), "cheer"]], look: 3, achieved: true }) + stageCast("pip", 300, GY, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [MH.x + MH.k * 214, MH.y - MH.k * 342];
// R2 MED: inside the nose: the trio among the hairs (SNIFF! as they land); Heart: what do you see?; Momo's guess: the hairs tickle
function shotInNose(t, o = {}) { if (o.bare) return rideNose516(t, { clear: 1, streak: false });
  return rideNose516(t, { clear: 1, streak: false }) + stageCast("pip", 560, 905, 380, t, { poses: [[0, "surprised"], [LA("r103"), "thinking"]], look: 3 })
    + stageCast("momo", 880, 905, 390, t, { poses: act("r103", "surprised", "laughing"), look: 3, jump: [[MK("rtickle"), 12]] })
    + stageCast("basil", 1260, 905, 420, t, { flip: true, look: -3, poses: [[0, "surprised"], [LA("r103"), "thinking"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 640, 250, "SNIFF!", { size: 62, d: 1.2, rot: -6 })
    + chipS(t, LA("r102") + .3, 330, 330, "INSIDE THE NOSE", 48, "#fff", "#4A2E24") + chipS(t, MK("rtickle") - .1, 330, 460, "TO TICKLE?", 48, P.sun) + say("r103", 880, 300, t, { maxW: 560 }); }
// R3: look closely (the roof of the nose, 1.7 times closer): dust stuck on the hairs (ringed in red), the sticky walls glisten
function shotHairsClose(t, o = {}) { const u = o.bare ? 1 : clamp((t - MK("rlook") + .1) / .7), g = o.bare ? 1 : clamp((t - MK("rsticky") + .2) / .4);
  let s = `<g transform="translate(-330 -150) scale(1.7)">${rideNose516(t, { streak: false })}</g>` + `<rect width="1920" height="1080" fill="#3A0E1A" opacity=".18"/>`;
  s += LAB(redTrace("M520 330 a120 120 0 1 0 240 0 a120 120 0 1 0 -240 0", u, 10) + redTrace("M1130 470 a110 110 0 1 0 220 0 a110 110 0 1 0 -220 0", clamp(u * 1.4 - .4), 10));
  if (o.bare) return s;
  return s + glowAt516(960, 190, 420, .45 * g * (.7 + .3 * Math.sin(t * 5))) + chipS(t, MK("rlook") - .1, 960, 960, "WHAT IS STUCK ON THE HAIRS?", 44, P.sun) + chipS(t, MK("rsticky") - .1, 1500, 760, "STICKY WALLS", 44, "#fff", "#4A2E24"); }
// round pictures of the nose's inside for the close-ups
const nosePic = (k, ox, oy, o = {}) => (t, px, py, r) => `<g transform="translate(${px - ox * k} ${py - oy * k}) scale(${k})">${rideNose516(t, o)}</g>`;
// R4 CU: Basil: dust, stuck on the hairs, stuck in the sticky stuff too
function shotBasilDust(t) { return cuWith(t, "basil", "r105", { side: "L", g0: "#5A2A3A", g1: "#7A3A4E", seed: 185, pre: "thinking", post: "arms_crossed", r: 240, pic: nosePic(1.5, 640, 330, { streak: false }) })
  + chipS(t, MK("rdust") - .1, 1440, 960, "DUST, STUCK ON THE HAIRS", 36, "#fff", "#5E5E68") + chipS(t, MK("rstuff") - .1, 1440, 575, "AND IN THE STICKY STUFF", 36, "#fff", "#4A2E24"); }
// R5 CU: Pip: the dust stays here, so the air that goes on is cleaner (the aha)
function shotPipClean(t) { const c = clamp((t - MK("rcleaner") + .2) / .5);
  return cuWith(t, "pip", "r106", { side: "R", g0: "#1E4A8A", g1: "#3A6AB8", seed: 186, pre: "thinking", post: "cheer", jump: [[MK("rcleaner") + .1, 16]],
    pic: (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${r}" height="${2 * r}" fill="#BDE6FB"/><rect x="${px}" y="${py - r}" width="${r}" height="${2 * r}" fill="#FFD6D2"/>`
      + [0, 1, 2, 3, 4, 5].map((i) => { const u = (t * .22 + i / 6) % 1; return u < .52 ? dust516(px - r + u * 2 * r, py - 150 + i * 58 + 14 * Math.sin(t * 2 + i), 12, i) : ""; }).join("")
      + [...Array(7)].map((_, i) => { const h = hair516(px - 20 + (i % 2) * 34, py - r + 20 + i * 76, 90, 70 + 30 * (i % 2 ? -1 : 1), 9, t, i); return `<path d="${h.d}" stroke="#4A2E24" stroke-width="9" fill="none" stroke-linecap="round"/>` + dust516(h.tip[0], h.tip[1], 9, i); }).join("")
      + [0, 1, 2].map((i) => { const u = (t * .5 + i / 3) % 1; return `<path d="M${n2(px + 30 + u * (r - 60))} ${py - 120 + i * 120} h70" stroke="#fff" stroke-width="10" stroke-linecap="round" opacity="${n2(.85 * Math.sin(u * Math.PI))}"/>`; }).join("") })
    + chipS(t, MK("rstays") - .1, 330, 820, "THE DUST STAYS", 40, "#fff", "#5E5E68") + chipS(t, MK("rcleaner") - .1, 640, 920, "CLEANER AIR GOES ON", 40, P.sun); }
// R6: the floor of the nose, close (a cooler, darker tint): Heart names the sticky stuff: MUCUS; HAIRS AND MUCUS TRAP DUST
function shotMucus(t) { return `<g transform="translate(-460 -1010) scale(1.9)">${rideNose516(t, { streak: false })}</g>` + `<rect width="1920" height="1080" fill="#2A1E5A" opacity=".3"/>`
    + chipS(t, MK("rmucus") - .1, 560, 300, "MUCUS", 76, P.sun) + leadA(t, MK("rmucus") - .1, 640, 360, 760, 610); }
// R6c CU: Momo closes her own guess: the hairs are not for tickling; she says what the hairs and the mucus do
function shotMomoTrap(t) { return cuWith(t, "momo", "r107c", { side: "R", g0: "#6A2A4A", g1: "#8A4A6A", seed: 192, pre: "surprised", post: "cheer", jump: [[MK("rtrap") + .1, 14]], pic: nosePic(1.5, 640, 330, { streak: false }) })
    + chipS(t, MK("rnot") - .1, 500, 800, "NOT FOR TICKLING", 42, "#fff", "#B5455F") + chipS(t, MK("rtrap") - .1, 520, 910, "THE HAIRS AND THE MUCUS TRAP DUST", 34, P.sun); }
const NC = { x: 1180, y: 600, k: 1.2 };
// R8 WIDE: down the windpipe (WHOOOSH!): the rings rushing past; Momo names it herself; the way splits in two
function shotDownPipe(t) { const f = t >= MK("rlungs") - .5, bob = 8 * Math.sin(t * 9);
  return rideWind516(t, { fork: f }) + ["pip", "momo", "basil"].map((w, i) => stageCast(w, 720 + i * 240, 960 + bob * (i % 2 ? 1 : -1), 260, t, { noreact: true, shadow: false, flip: w === "basil", poses: w === "momo" ? act("r110", "surprised", "cheer") : [[0, i === 0 ? "cheer" : "surprised"]] })).join("")
    + sfxWord(t, LA("r110") - .9, 500, 300, "WHOOOSH!", { size: 72, d: 1.3, rot: -8 }) + chipS(t, MK("rrings") - .1, 420, 520, "RINGS ALL AROUND", 42, "#fff", "#7A2A3A") + chipS(t, MK("rwind") - .1, 1500, 240, "THE WINDPIPE", 50, "#fff", "#7A2A3A") + chipS(t, MK("rlungs") - .1, 1500, 360, "INTO THE LUNGS", 44, P.sun)
    + say("r110", 960, 560, t, { maxW: 560 }); }
// R9 MED: the soft lung (SQUISH!): the trio bouncing on its soft floor; Heart: is it empty, like a balloon?
function shotLung(t, o = {}) { const sq = (tt) => .6 * Math.sin(tt * 5) * (tt > SCN.ride.t0 ? 1 : 0); if (o.bare) return rideLung516(t, { squish: sq });
  const a = gapCut("r110", "r111");
  return rideLung516(t, { squish: sq }) + stageCast("momo", 560, 860, 360, t, { look: 3, poses: [[0, "surprised"], [MK("rballoon"), "thinking"]], jump: [[a + .2, 26], [a + 1.0, 22], [a + 1.8, 22]] }) + stageCast("pip", 960, 860, 350, t, { look: 3, poses: [[0, "surprised"]], jump: [[a + .7, 18]] })
    + stageCast("basil", 1360, 860, 380, t, { flip: true, look: -3, poses: [[0, "surprised"]], jump: [[a + .5, 20], [a + 1.4, 20]] })
    + sfxWord(t, a + .15, 1490, 330, "SQUISH!", { size: 64, d: 1.2, rot: 6 }) + chipS(t, MK("rlanded") - .1, 400, 250, "IN A LUNG", 48, "#fff", "#B5455F") + chipS(t, MK("rballoon") - .2, 400, 370, "EMPTY, LIKE A BALLOON?", 38, P.sun); }
// R10 CU: Momo tests her own idea: not empty: soft, and full of tiny air spaces
function shotMomoLung(t) { return cuWith(t, "momo", "r112", { side: "L", g0: "#8A2A4A", g1: "#B04A6A", seed: 187, pre: "surprised", post: "cheer", r: 240, jump: [[MK("rsoft"), 14]],
    pic: (t, px, py, r) => `<g transform="translate(${px - 620 * 1.3} ${py - 420 * 1.3}) scale(1.3)">${rideLung516(t, {})}</g>` })
  + chipS(t, MK("rsoft") - .1, 1440, 960, "NOT EMPTY: SOFT", 42, "#fff", "#B5455F") + chipS(t, MK("rspaces") - .1, 1440, 575, "FULL OF TINY AIR SPACES", 38, P.sun); }
// R11 WIDE: the lung, wider: Pip: it's so spongy in here! (Momo and Basil still bouncing)
function shotLungWide(t) { const sq = (tt) => .6 * Math.sin(tt * 5), a = LA("r113");
  return `<g transform="translate(160 60) scale(.84)">${rideLung516(t, { squish: sq })}</g><rect x="0" y="0" width="160" height="1080" fill="#F29AAE"/><rect x="0" y="0" width="1920" height="60" fill="#F29AAE"/><rect x="1770" y="0" width="150" height="1080" fill="#F29AAE"/><rect x="0" y="960" width="1920" height="120" fill="#F4A6B8"/>`
    + stageCast("momo", 520, 800, 250, t, { look: 3, poses: [[0, "cheer"]], achieved: true, jump: [[a + .2, 22], [a + 1.1, 20]] }) + stageCast("basil", 1420, 800, 270, t, { flip: true, look: -3, poses: [[0, "surprised"]], jump: [[a + .6, 18]] })
    + stageCast("pip", 960, 830, 300, t, { poses: act("r113", "surprised", "cheer"), achieved: true }) + chipS(t, MK("rspongy") - .1, 700, 985, "SPONGY ALL THROUGH", 46, P.sun) + chipS(t, MK("rcant") - .3, 1260, 985, "SO NOT EMPTY", 46, "#fff", "#B5455F") + say("r113", 960, 300, t, { maxW: 560 }); }
// the blood-vessel set and the small trio standing on the vessel; who speaks which lines
function vesselTrio(t, lines = {}) { return ["pip", "momo", "basil"].map((w, i) => stageCast(w, 1420 + i * 170, VES516.y + 6, 200, t, { noreact: !lines[w], flip: true, look: -3, poses: lines[w] ? act(lines[w], "surprised", i === 1 ? "cheer" : "arms_crossed") : [[0, i === 1 ? "pointing" : "surprised"]] })).join(""); }
// R12 WIDE: one tiny blood vessel beside the air; Heart: what happens to the oxygen here?
function shotVessel(t, o = {}) { if (o.bare) return rideVessel516(t, { ox: 1, co: 1 });
  return rideVessel516(t, { ox: 0, co: 0 }) + vesselTrio(t)
    + chipS(t, LA("r114") + .1, 380, 150, "IN THE LUNGS", 44, "#fff", "#B5455F") + chipS(t, MK("rvessel") - .1, 560, 1010, "A TINY BLOOD VESSEL", 44, "#fff", "#B5162E") + chipS(t, MK("rbeside") - .1, 760, 420, "AIR", 60, "#fff", "#2F5F88")
    + chipS(t, MK("rwhat") - .1, 1340, 200, "THE OXYGEN: WHERE DOES IT GO?", 38, P.sun); }
// R13 CU: Basil's guess: it stays in the lungs, stored
function shotBasilStored(t) { return cuWith(t, "basil", "r115", { side: "R", g0: "#3A2A1E", g1: "#5A4A3A", seed: 188, pre: "thinking", post: "arms_crossed", pbg: "#5A1E3A",
    pic: (t, px, py, r) => `<g transform="translate(${px - 760 * .72} ${py - 560 * .72}) scale(.72)">${rideVessel516(t, { ox: 0, co: 0 })}</g>` })
  + chipS(t, MK("rstored") - .1, 500, 840, "BASIL'S GUESS: IT STAYS", 40, "#fff", "#8A6A3A"); }
// R14 WIDE: the green stream (oxygen) flows from the air into the blood; Momo says it
function shotVesselOx(t) { const ox = clamp((t - MK("rgreen") + .2) / .7);
  return rideVessel516(t, { ox, co: 0 }) + vesselTrio(t, { momo: "r117" })
    + chipS(t, MK("rgreen") - .1, 330, 560, "OXYGEN", 50, "#fff", GAS516.o) + leadA(t, MK("rgreen") - .1, 450, 560, 560, 560)
    + chipS(t, MK("rinto") - .1, 560, 1010, "INTO THE BLOOD", 46, "#fff", "#B5162E") + say("r117", 1500, 330, t, { maxW: 520 }); }
// R15 CU: Pip watches the purple stream (carbon dioxide): it comes out of the blood; we breathe it out
function shotPipCo2(t) { const co = clamp((t - MK("rpurple") + .3) / .7);
  return cuWith(t, "pip", "r119", { side: "L", g0: "#3E2A6A", g1: "#5E4A9A", seed: 189, pre: "thinking", post: "cheer", pbg: "#5A1E3A", r: 240, jump: [[MK("rbreathe") + .1, 14]],
    pic: (t, px, py, r) => `<g transform="translate(${px - 930 * .8} ${py - 600 * .8}) scale(.8)">${rideVessel516(t, { ox: 1, co })}</g>` })
  + chipS(t, MK("rpurple") - .1, 1440, 575, "CARBON DIOXIDE", 40, "#fff", GAS516.c) + chipS(t, MK("rcomes") - .1, 1440, 925, "OUT OF THE BLOOD", 40, "#fff", "#B5162E") + chipS(t, MK("rbreathe") - .1, 1440, 1004, "WE BREATHE IT OUT", 40, P.sun); }
// R16 WIDE: both streams; Basil sums it up: a swap
function shotVesselSwap(t) { return rideVessel516(t, { ox: 1, co: 1 }) + vesselTrio(t, { basil: "r120" })
    + chipS(t, MK("rin") - .3, 330, 560, "OXYGEN IN", 48, "#fff", GAS516.o) + chipS(t, MK("rco2") - .1, 1250, 150, "CARBON DIOXIDE OUT", 44, "#fff", GAS516.c) + chipS(t, MK("rswap") - .1, 760, 300, "A SWAP!", 56, P.sun)
    + say("r120", 1500, 360, t, { maxW: 520 }); }
// a textbook sentence on a cream strip, lit word by word as Heart reads it (two rows; its tab says where it comes from)
function defStrip(t, id, y, keys, split, tab = "YOUR TEXTBOOK SAYS", z = 44) { const L = TL.lines[id], a = ramp(t, L.t - .3, .3); if (a <= 0) return ""; const toks = L.text.split(" "), r1 = toks.slice(0, split).join(" "), r2 = toks.slice(split).join(" ");
  return LAB(bookCaption(t, id, r1, y, { size: z, keys, x: 960 }) + (r2 ? bookCaption(t, id, r2, y + z * 1.9, { size: z, keys, x: 960, off: split }) : "")
    + OP(a, TF(960 - tw(r1, z, 700, "Atkinson Hyperlegible") / 2 + 60, y - z * 1.65, 1, `<g filter="url(#dropS)"><rect x="-40" y="-26" width="${n2(tw(tab, 26, 700, "Fredoka", 2) + 90)}" height="52" rx="26" fill="url(#gSun)"/></g><circle cx="-8" cy="0" r="15" fill="${P.ink}"/><path d="M-15 0 L-10 5 L-1 -5" fill="none" stroke="${P.sun}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + T(16, 9, tab, 26, P.ink, { a: "start", ls: 2 })))); }
// R17: the textbook sentence (a deep teal ground): the vessel picture small above, the sentence on the strip
function shotGasDef(t) { return softGround("#0F4A5A", "#1E6A7A", 190) + `<g filter="url(#drop)"><rect x="480" y="70" width="960" height="540" rx="30" fill="#5A1E3A"/></g><clipPath id="gd516"><rect x="480" y="70" width="960" height="540" rx="30"/></clipPath><g clip-path="url(#gd516)"><g transform="translate(480 70) scale(.5)">${rideVessel516(t, { ox: 1, co: 1 })}</g></g><rect x="480" y="70" width="960" height="540" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`
    + defStrip(t, "r121b", 800, ["oxygen", "blood,", "carbon", "dioxide", "removed."], 9) + host("pip", 230, 1010, 400, t, "r121b", "thinking", "cheer"); }
// R18: the way out (a dusk ground): the head in profile, the way out lit; Momo (host) says the way herself
function shotWayOut(t) { return softGround("#3A2A6A", "#5A4A8A", 301) + TF(860, 1090, 1.5, head516(t, { lit: 1, out: 1 }))
    + chipS(t, MK("rout") - .1, 1500, 300, "WHICH WAY IS OUT?", 44, P.sun) + chipS(t, MK("rup") - .1, 1500, 680, "UP THE WINDPIPE", 44, "#fff", "#7A2A3A") + leadA(t, MK("rup") - .1, 1290, 680, 820, 880)
    + chipS(t, MK("rnose2") - .1, 1560, 460, "OUT THROUGH THE NOSE", 44, "#fff", "#2F5F88") + leadA(t, MK("rnose2") - .1, 1300, 470, 1200, 580)
    + host("momo", 260, 1070, 400, t, "r123", "thinking", "cheer", { jump: [[MK("rgo"), 16]], achieved: true }) + say("r123", 420, 420, t, { maxW: 480 }); }
// R19 MED: outside the nose: the sky; the trio on the giant nose's top, waving goodbye
function shotBye(t, o = {}) { if (o.bare) return rideSky516(t);
  const w0 = MK("bye") + .1;
  return rideSky516(t) + stageCast("pip", 520, 900, 350, t, { look: 2, poses: [[0, "sit"], ...waveOnce(w0)] }) + stageCast("momo", 900, 900, 360, t, { poses: [[0, "cheer"], [w0 + .2, "waving"]], achieved: true })
    + stageCast("basil", 1280, 902, 380, t, { flip: true, look: -2, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }); }
// back to size: the trio on the hilltop by the picnic table again (the model head, the jar on the table)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return hillW() + TF(MH.x, MH.y, MH.k, head516(t, {})) + jarOnTable(t, 1470)
    + stageCast("pip", 380, GY, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true }) + stageCast("momo", 660, GY, 340, t, { poses: [[0, "cheer"]], look: 3, achieved: true }) + stageCast("basil", 940, GY, 370, t, { flip: true, poses: [[0, "surprised"]], look: -3 }); }
const SH_RIDE = () => [
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["model-head", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the hilltop: a big model head in profile on the picnic table; Heart: Let's go and see! Shrink down, everyone, and ride a breath of air in!", render: (t) => shotRideWide(t) + HUD(t) },
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotInNose(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the nostril` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "in-nose"], scene: "ride", label: "MEDIUM: inside the nose (SNIFF!); Heart: What do you see?; Momo's guess: Hairs everywhere! Are they here to tickle us?", away: 1, render: (t) => shotInNose(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "INS", subj: ["hairs-close"], scene: "ride", label: "INSERT: the hairs close: grey dust stuck on them (ringed in red), the sticky walls glisten; Heart: Look closely. What is stuck on the hairs, and on the sticky walls?", away: 1, render: (t) => shotHairsClose(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "CU", subj: ["basil", "dust"], scene: "ride", label: "CLOSE-UP: Basil: Dust. Stuck on the hairs. Stuck in the sticky stuff too.", render: (t) => shotBasilDust(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "CU", subj: ["pip", "clean-air"], scene: "ride", label: "CLOSE-UP: Pip (the aha): the dust stays here; the air that goes on is cleaner!", render: (t) => shotPipClean(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "INS", subj: ["mucus"], scene: "ride", label: "INSERT: the sticky lining close; Heart names it: MUCUS; THE HAIRS AND THE MUCUS TRAP DUST", away: 1, render: (t) => shotMucus(t) + HUD(t) },
  { t0: gapCut("r107", "r107c"), kind: "CU", subj: ["momo", "hairs"], scene: "ride", label: "CLOSE-UP: Momo (her tickle guess closed): So they are not for tickling! The hairs and the mucus trap dust!", render: (t) => shotMomoTrap(t) + HUD(t) },
];
const SH_RIDE2 = () => [
  { t0: gapCut("m101", "r110", .25), kind: "WIDE", subj: ["down-windpipe"], scene: "ride", label: "WIDE: down a ringed tube (WHOOOSH!); Momo names it herself: Rings all around! It's the windpipe! And it splits, into the lungs!", away: 1, render: (t) => shotDownPipe(t) + HUD(t) },
  { t0: gapCut("r110", "r111"), kind: "MED", subj: ["pip", "momo", "basil", "lung"], scene: "ride", label: "MEDIUM: landed in a lung (SQUISH!): the trio bouncing; Heart: Momo, is it empty, like a balloon?", away: 1, render: (t) => shotLung(t) + HUD(t) },
  { t0: gapCut("r111", "r112"), kind: "CU", subj: ["momo", "air-spaces"], scene: "ride", label: "CLOSE-UP: Momo tests her idea: No! It's soft, and full of tiny air spaces!", render: (t) => shotMomoLung(t) + HUD(t) },
  { t0: gapCut("r112", "r113"), kind: "WIDE", subj: ["lung-wide", "pip"], scene: "ride", label: "WIDE: the lung: Pip (the second to work it out): Um... it is spongy all the way through. So it can't be empty! (SPONGY ALL THROUGH, SO NOT EMPTY)", away: 1, render: (t) => shotLungWide(t) + HUD(t) },
];
const SH_RIDE3 = () => [
  { t0: gapCut("m102", "r114"), kind: "WIDE", subj: ["vessel"], scene: "ride", label: "WIDE: one tiny blood vessel (red) beside the air in the lungs; Heart: What happens to the oxygen here?", away: 1, render: (t) => shotVessel(t) + HUD(t) },
  { t0: gapCut("r114", "r115"), kind: "CU", subj: ["basil", "vessel"], scene: "ride", label: "CLOSE-UP: Basil's guess: It stays in the lungs. Stored. Obviously.", render: (t) => shotBasilStored(t) + HUD(t) },
  { t0: gapCut("r115", "r116"), kind: "WIDE", subj: ["vessel-oxygen"], scene: "ride", label: "WIDE: the green stream (OXYGEN) flows from the air INTO THE BLOOD; Momo sees it and says it", away: 1, render: (t) => shotVesselOx(t) + HUD(t) },
  { t0: gapCut("r117", "r118"), kind: "CU", subj: ["pip", "vessel-co2"], scene: "ride", label: "CLOSE-UP: Pip watches the purple stream (CARBON DIOXIDE): it comes OUT OF THE BLOOD; so WE BREATHE IT OUT", render: (t) => shotPipCo2(t) + HUD(t) },
  { t0: gapCut("r119", "r120"), kind: "WIDE", subj: ["vessel-swap"], scene: "ride", label: "WIDE: both streams: Basil: Oxygen in. Carbon dioxide out. A swap. Noted.", away: 1, render: (t) => shotVesselSwap(t) + HUD(t) },
  { t0: gapCut("r120", "r121b"), kind: "INS", subj: ["gas-definition", "pip"], scene: "ride", label: "INSERT: the textbook sentence on a strip, lit as Pip (host) reads it out: In the lungs, oxygen from the air enters the blood, and carbon dioxide is removed.", away: 1, render: (t) => shotGasDef(t) + HUD(t) },
  { t0: gapCut("r121b", "r122"), kind: "INS", subj: ["way-out", "momo"], scene: "ride", label: "INSERT: the head in profile, the way out lit; Heart: which way is out?; Momo (host): Back up the windpipe, and out through the nose! Time to go!", away: 1, render: (t) => shotWayOut(t) + HUD(t) },
  { t0: LB("r123") + .25, kind: "MED", subj: ["pip", "momo", "basil", "sky"], scene: "ride", label: "MEDIUM: outside the nose: the trio on the giant nose's top in the sky, waving", away: 1, render: (t) => shotBye(t) + HUD(t) },
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [960, 700], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the hilltop` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "hilltop-back"], scene: "ride", label: "WIDE: back to size: the trio on the hilltop by the picnic table", render: (t) => shotBack(t) + HUD(t) },
];
