// s2.js: P4 EP7 Explained: ZOOM IN! (Dr Binocs style: the belly big on a plain backdrop (the see-through front view), one part at a time,
// lit, red-traced, labelled: SMALL INTESTINE (a long, narrow, coiled tube; the coils unwind; much longer than you are tall (WHOOSH!); more
// digestive juices, digestion is completed; the digested food absorbed into the blood through its walls), LARGE INTESTINE (a wider tube;
// it absorbs water from the undigested food), the end of the tube (what is left leaves the body as waste)) and THE RIDE ON A BIT OF FOOD
// (The Magic School Bus: out of the stomach into the narrow, winding small intestine (SWOOSH!, WHEEE!), the juices finish the job (FIZZ!),
// the tiny digested bits pass through the wall into the blood ("Bye, little bits!"), the trio left on a piece of vegetable skin (undigested
// food) move on into the wide large intestine, water is absorbed (DRIP! DRIP!), the piece gets drier, POP! back). Camera moves: the two of
// the episode (the ZOOM IN! dive into the model's belly, the shrink onto a bit of food at the stomach's exit).
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the front-view model on the Help Desk (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
const EXIT_W = () => [BDESK[0] + BDESK[2] * STO7_EXIT[0], BDESK[1] + BDESK[2] * STO7_EXIT[1]];   // the model's stomach exit (world)
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  const [ex, ey] = EXIT_W();
  s += CAM(deskW(t) + deskSide(t, { ph: 1.1, lit: o.exit ? { small: .35 } : undefined }) + (o.exit ? `<circle cx="${n2(ex)}" cy="${n2(ey)}" r="${n2(16 + 3 * Math.sin(t * 5))}" fill="#FFF1A0" opacity="${n2(.6 + .3 * Math.sin(t * 5))}" filter="url(#b4)"/>` + tinyBit(ex, ey, .42) : deskPlate(t)), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 120, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
// the model's belly on the desk (world) -> screen through ZC: the point the ZOOM IN! dives into
const deskBelly = () => camPt(ZC, [BDESK[0], BDESK[1] + BDESK[2] * -480]);
// the big front view on a clean backdrop: the origin at (X, Y), scale K; the screen point of a local point
const zpt = (p, z) => [z.X + z.K * p[0], z.Y + z.K * p[1]];
const ZB = { X: 760, Y: 540 + 3.2 * 520, K: 3.2 };                       // the belly fills the frame (the stomach at the top, the end at the bottom)
// 14: SMALL INTESTINE (lit; a red trace along the coils)
function shotSmall(t) { const z = ZB, a = MK("si") - .2, u = clamp((t - a) / 1.6);
  return plainBackdrop({ c0: "#FFF6EE", c1: "#EED7C6" }) + TF(z.X, z.Y, z.K, frontE7(t, { lit: { small: clamp((t - a + .2) / .5), stomach: .2 * (1 - u) }, base: .8, blink: blinkE7(t) }) + redTrace(SI7_D, u, 10, z.K))
    + LAB(partTag(t, a + .1, 1530, 300, "SMALL INTESTINE", "after the stomach", "#C4170F", ...zpt(FP7.small, z), { size: 56, lsize: 36 })) + kwChip(t, a + .5, 1530, 130); }
// 15: the small intestine alone: coiled, then it unwinds a little to show how long it is
function shotUnwind(t) { const u0 = MK("coiled") + .2, u = .72 * eio(clamp((t - u0) / 2.2));
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + coilE7(t, u, 560, 600, 3.6).svg
    + chip(t, MK("long") - .1, 480, 130, "long", 52) + chip(t, MK("narrow") - .1, 900, 130, "narrow", 52, "#fff") + chip(t, MK("coiled") - .1, 1380, 130, "coiled up inside your belly", 44, "#fff"); }
// 17: the small intestine stretched out beside a child's outline: much longer than you are tall (WHOOSH!)
function shotStretch(t) { const t0 = MK("notshort") - .2, u = eo(clamp((t - t0) / .9)), Hc = 380, x0 = 330, yb = 950, L = 4 * Hc;
  let tube = []; for (let i = 0; i <= 80; i++) { const f = i / 80; tube.push([x0 + 40 + f * L * u, yb - 30 + 10 * Math.sin(f * 30 + t * 2) * u]); }
  let s = plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + `<rect x="0" y="${yb}" width="1920" height="${1080 - yb}" fill="#B9CBDB" opacity=".6"/>`;
  s += TF(x0 - 120, yb, Hc / 980, bdSilhouette({}) + bdEyes({ blink: blinkE7(t) }));
  s += `<path d="M${x0 - 250} ${yb} V${yb - Hc}" stroke="${P.ink}" stroke-width="7"/><path d="M${x0 - 268} ${yb} h36 M${x0 - 268} ${yb - Hc} h36" stroke="${P.ink}" stroke-width="7"/>`;
  if (u > .02) s += tubeD(plD(tube), 46, SI_COL, { edge: 9 });
  // the child's height laid along the tube again and again (plain brackets, no numbers)
  for (let k = 1; k <= 4; k++) { const xa = x0 + 40 + (k - 1) * Hc, xb = xa + Hc, on = clamp((t - t0 - .9 - k * .25) / .25); if (on <= 0) continue;
    s += OP(on, `<path d="M${xa + 6} ${yb - 90} H${xb - 6} M${xa + 6} ${yb - 108} v36 M${xb - 6} ${yb - 108} v36" stroke="${P.ink}" stroke-width="7" stroke-linecap="round"/>`); }
  return s + LAB(TF(x0 - 120, yb - Hc - 70, 1, tpill(0, 0, "your height", 40, "#fff", P.ink, { w: 700 })))
    + sfxWord(t, t0 + .15, 1500, 560, "WHOOSH!", { size: 96, d: .9, rot: -6, col: "#FFB347" }) + chip(t, MK("longer") - .1, 1150, 220, "much longer than you are tall!", 54); }
// a cut-away section of the intestine (the tube seen from the side, cut open): walls at y0 and y1, folds drifting past; o.col: the inside
function tubeSection(t, o = {}) { const y0 = o.y0 || 220, y1 = o.y1 || 860, off = (t * (o.speed || 70)) % 120;
  let s = `<rect width="1920" height="1080" fill="${o.out || "#6E1E2A"}"/><rect x="0" y="${y0}" width="1920" height="${y1 - y0}" fill="${o.col || "#F2A090"}"/>`;
  for (let x = -120 + off; x < 2040; x += 120) s += `<path d="M${n2(x)} ${y0 + 10} q24 ${n2((y1 - y0) * .5)} 0 ${y1 - y0 - 20}" stroke="#E07F70" stroke-width="10" fill="none" opacity=".55"/>`;
  s += `<rect x="0" y="${y0 - 26}" width="1920" height="36" fill="${SI_COL.o}"/>` + (o.bottom === false ? "" : `<rect x="0" y="${y1 - 10}" width="1920" height="36" fill="${SI_COL.o}"/>`);
  s += `<path d="M0 ${y0 + 46} H1920" stroke="#FFD8CC" stroke-width="12" opacity=".45"/>`;
  return s; }
// 18: more digestive juices mix in; the food breaks down into tiny bits: DIGESTION IS COMPLETED
const CHUNKS = [[420, 560], [760, 610], [1080, 540], [1400, 600], [1650, 560]];
function shotComplete(t) { const ju = MK("juices") - .2, co = MK("completed") - .1, br = clamp((t - co) / .9);
  let s = tubeSection(t, { y0: 250, y1: 860 });
  CHUNKS.forEach(([x, y], i) => { const xx = x + 20 * Math.sin(t * 1.2 + i), yy = y + 10 * Math.sin(t * 2 + i);
    if (br < 1) s += OP(1 - br, `<g transform="translate(${n2(xx)} ${n2(yy)}) rotate(${n2(i * 37)}) scale(1.8)"><path d="M-40 -18 Q-30 -40 6 -36 Q42 -30 40 0 Q36 30 0 32 Q-40 30 -44 4Z" fill="#F5D58A" stroke="#9C6A2E" stroke-width="5"/></g>`);
    if (br > 0) for (let k = 0; k < 7; k++) s += tinyBit(xx + Math.cos(k * .9 + i) * 95 * eo(br), yy + Math.sin(k * .9 + i) * 70 * eo(br), 1.5); });
  if (t > ju) for (let i = 0; i < 16; i++) { const v = ((t - ju) * .6 + hash(i, 3)) % 1, x = 120 + hash(i, 5) * 1680, top = i % 2 === 0, y = top ? lerp(250, 520, v) : lerp(860, 620, v);
    s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(12 + 5 * Math.sin(v * Math.PI))}" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="3" opacity="${n2(.95 * Math.sin(v * Math.PI) * clamp((t - ju) / .4))}"/>`; }
  return s + chip(t, ju, 960, 975, "more digestive juices", 46, "#fff", "#1D5E93") + LAB(TF(1260, 130, spring(t, co, .45), tpill(0, 0, "DIGESTION IS COMPLETED", 56, P.sun, P.ink, { w: 700 })))
    + sfxWord(t, co + .05, 1560, 860, "FIZZ!", { size: 84, d: .8, rot: 6, col: "#9FD8FF" }); }
// 19: the digested food is absorbed into the blood through the small intestine's walls (a red trace along the wall)
function shotAbsorb(t, o = {}) { const ab = o.ab || MK("absorbed") - .2, bl = o.bl || MK("blood") - .1, wl = o.wl || MK("walls") - .3, y0 = 640;
  let s = tubeSection(t, { y0: 120, y1: y0, bottom: false, col: o.col || "#F4AE9E" }) + bloodWall(t, y0 + 24);
  const tb = o.loop && t > ab ? ab + ((t - ab) % o.loop) : t;
  for (let i = 0; i < 16; i++) { const st = ab + .15 * i, v = clamp((tb - st) / 1.2), gx = 60 + 120 * (i % 16) + 60, x0 = 100 + hash(i, 3) * 1720, y0b = 260 + hash(i, 5) * 300;
    const x = lerp(x0, gx, eio(v)) + (v >= 1 ? (tb - st - 1.2) * 140 : 0), y = v < 1 ? lerp(y0b, y0 + 70, ei(v)) : y0 + 70 + (60 + 160 * hash(i, 9)) * clamp((tb - st - 1.2) / .6);
    if (x < 1960) s += tinyBit(x, y + 4 * Math.sin(t * 5 + i), 1.6); }
  s += redTrace(`M0 ${y0 + 24} H1920`, clamp((t - wl) / 1.0), 12);
  if (o.nochip) return s;
  return s + chip(t, ab, 720, 120 + (o.dy || 0), o.c1 || "absorbed", 52) + chip(t, bl, 1320, 120 + (o.dy || 0), o.c2 || "into the blood", 50, "#fff", "#9E1328") + (o.wall === false ? "" : chip(t, wl + .2, 1500, 560, "through its walls", 44, "#fff")); }
// 21: LARGE INTESTINE (lit; a red trace round the wider tube)
function shotLarge(t) { const z = { X: 900, Y: 540 + 3.0 * 505, K: 3.0 }, a = MK("li") - .2, u = clamp((t - a) / 1.6);
  return plainBackdrop({ c0: "#FFF2EA", c1: "#F2CDBD" }) + TF(z.X, z.Y, z.K, frontE7(t, { lit: { large: clamp((t - a + .2) / .5) }, base: .8, blink: blinkE7(t) }) + redTrace(LI7_D, u, 10, z.K))
    + LAB(partTag(t, a + .1, 340, 300, "LARGE INTESTINE", "a wider tube", "#C4170F", ...zpt([-104, -500], z), { size: 54, lsize: 36 })) + kwChip(t, a + .5, 340, 130); }
// 22: the large intestine absorbs water from the undigested food: drops leave through its walls; the food gets drier
function shotWater(t) { const w0 = MK("water") - .2, ud = MK("undig") - .1, dry = clamp((t - w0) / 3.5);
  return largeTunnel(t, { drops: clamp((t - w0 + .3) / .5) }) + skinE7(t, 960 + 30 * Math.sin(t * .8), 600, 330, [], { dry: dry * .7 })
    + chip(t, w0, 560, 280, "absorbs water", 52) + chip(t, ud, 1300, 280, "from the undigested food", 46, "#fff"); }
// 24: the end of the tube: what is left leaves the body as waste (a plain chip)
function shotWaste(t) { const z = { X: 960, Y: 540 + 3.4 * 430, K: 3.4 }, a = MK("waste") - .2, g = .5 + .5 * Math.sin(t * 4);
  return plainBackdrop({ c0: "#F4F2FF", c1: "#D8D2F0" }) + TF(z.X, z.Y, z.K, frontE7(t, { lit: { end: g, large: .3 * g }, base: .75, foods: [.985 + .012 * ((t * .3) % 1)] }))
    + LAB(TF(1460, 300, spring(t, a, .45), tpill(0, 0, "leaves the body", 52, "#fff", P.ink, { w: 700 }))) + LAB(TF(1460, 420, spring(t, a + .3, .45), tpill(0, 0, "as WASTE", 56, P.sun, P.ink, { w: 700 }))); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 13 WIDE (the zoom opens on its wide): the trio round the front-view model on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the see-through child; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the model's belly */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["body"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the belly",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskBelly();
      return zoomThrough(u, lx, ly, deskSrc(t), shotSmall(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["small"], scene: "zoom", label: "INSERT: SMALL INTESTINE (lit, red trace along the coils)", render: (t) => shotSmall(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["unwind"], scene: "zoom", label: "INSERT: the coils unwind a little to show how long it is", render: (t) => shotUnwind(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: but it's called SMALL! (surprised)",
    render: (t) => zoomCU(t, "basil", 1150, 1310, 1150, { flip: true, look: -2, poses: [[0, "surprised"], [LB("z104") + .05, "pointing"]] }) + say("z104", 620, 240, t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["stretch"], scene: "zoom", label: "INSERT: the small intestine stretched beside a child's outline (WHOOSH!)", render: (t) => shotStretch(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["complete"], scene: "zoom", label: "INSERT: DIGESTION IS COMPLETED; clear juices swirl in (FIZZ!)", render: (t) => shotComplete(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["absorb"], scene: "zoom", label: "INSERT: ABSORBED INTO THE BLOOD (red trace along the wall; tiny bits slip into red blood)", render: (t) => shotAbsorb(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHAT about the bits that can't be digested?",
    render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "surprised"], [LB("z108") + .05, "thinking"]] }) + say("z108", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["large"], scene: "zoom", label: "INSERT: LARGE INTESTINE (lit, red trace round the wider tube)", render: (t) => shotLarge(t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["water"], scene: "zoom", label: "INSERT: ABSORBS WATER; water drops leave the tube", render: (t) => shotWater(t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: and what's left after that?",
    render: (t) => zoomCU(t, "pip", 1300, 1400, 1200, { flip: true, look: -5, wx: 700, poses: [[0, "thinking"]] }) + say("z111", 640, 220, t) + HUD(t) },
  { t0: gapCut("z111", "z112"), kind: "INS", subj: ["waste"], scene: "zoom", label: "INSERT: the end of the tube: leaves the body as WASTE (a plain chip)", render: (t) => shotWaste(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// on the bit at the stomach's exit (the medium): the stomach behind, blurred; the bit big with the trio in it
const onBit = (t, o = {}) => `<g filter="url(#stB6)">${stomachRoom(t)}</g><rect width="1920" height="1080" fill="#3A0610" opacity=".45"/>`
  + `<ellipse cx="1650" cy="560" rx="${n2(150 + 8 * Math.sin(t * 3))}" ry="${n2(190 + 8 * Math.sin(t * 3))}" fill="#2A0610" opacity=".7"/>`
  + biteE6(t, o.x || 860, o.y || 760, o.r || 360, ["momo", "basil", "pip"], { poses: o.poses || { pip: [[0, "surprised"]], momo: [[0, "surprised"]] } });
const sign7 = (t, t0, x, y, title, line) => signE5(t, t0, x, y, title, line);
// 27: the bit rides the narrow, winding small intestine (it goes along the tunnel, left to right) (SWOOSH!)
function shotTunnel(t) { const a = LA("r103") - .5, u = clamp((t - a) / 4.2), [x, y] = alongPts(TUN_P, .14 + .5 * u);
  return smallTunnel(t) + biteE6(t, x, y - 50, 112, ["momo", "basil", "pip"], { poses: { pip: [[0, "surprised"]] } }) + sfxWord(t, LA("r103") + .1, 760, 820, "SWOOSH!", { size: 92, d: .9, rot: -6, col: "#FFB347" })
    + sign7(t, LA("r103") + .2, 1480, 190, "SMALL INTESTINE", "narrow and winding"); }
// 29: the juices finish the job: the bit of food fizzes away into tiny digested bits; the trio are left on a piece of vegetable skin (FIZZ!)
function shotFizz(t) { const fz = MK("breaks") - .1, u = clamp((t - fz) / 1.3);
  let s = tubeSection(t, { y0: 160, y1: 940, col: "#EE9C8C", speed: 50 });
  for (let i = 0; i < 18; i++) { const v = ((t * .5 + hash(i, 3)) % 1), x = 140 + hash(i, 5) * 1640, top = i % 2 === 0, y = top ? lerp(160, 460, v) : lerp(940, 700, v); if (t > MK("finish") - .4) s += `<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(14 + 5 * Math.sin(v * Math.PI))}" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="3" opacity="${n2(.9 * Math.sin(v * Math.PI))}"/>`; }
  s += bitAround(t, 960, 640, 300, u) + skinE7(t, 960, 600, 260, ["momo", "basil", "pip"], { poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "sit"], [fz + 1.2, "laughing"]] } });
  s += `<clipPath id="fzC"><rect x="0" y="690" width="1920" height="400"/></clipPath><g clip-path="url(#fzC)">${bitAround(t, 960, 640, 300, u)}</g>` + bitsOut(t, 960, 600, 300, u);
  return s + sfxWord(t, fz + .1, 1560, 330, "FIZZ!", { size: 100, d: .9, rot: 8, col: "#9FD8FF" }) + chip(t, MK("finish") - .2, 900, 80, "digestive juices finish the job", 42, "#fff", "#1D5E93"); }
// 30: the tiny digested bits pass through the wall into the blood; the trio on the skin, up and to the left
function shotPass(t) { return shotAbsorb(t, { ab: LA("r106") - .3, bl: MK("rblood") - .1, wl: MK("pass") - .2, c1: "the tiny bits pass through", c2: "into the blood", wall: false, dy: 0, col: "#EFA595" })
  + skinE7(t, 380, 340, 150, ["momo", "basil", "pip"], { poses: { momo: [[0, "surprised"]] } }); }
// on the skin (mediums): o.bg = the set behind (blurred)
const onSkin = (t, bgf, o = {}) => `<g filter="url(#stB6)">${bgf(t)}</g><rect width="1920" height="1080" fill="#3A0610" opacity="${o.wash || .42}"/>` + (o.under || "")
  + skinE7(t, o.x || 900, o.y || 800, o.r || 440, o.cast || ["momo", "basil", "pip"], { poses: o.poses, dry: o.dry || 0, h: o.h });
// 32: on a piece of vegetable skin: UNDIGESTED FOOD (it rides on along the narrow tunnel)
function shotSkin(t) { const a = gapCut("r107", "r108"), u = clamp((t - a) / 5.5), [x, y] = alongPts(TUN_P, .22 + .4 * u);
  return smallTunnel(t, { speed: 80 }) + skinE7(t, x, y - 20, 150, ["momo", "basil", "pip"]) + LAB(TF(960, 960, spring(t, MK("cant") - .2, .45), tpill(0, 0, "UNDIGESTED FOOD", 58, P.sun, P.ink, { w: 700 })))
    + chip(t, MK("skin") - .2, 960, 90, "a piece of vegetable skin", 46, "#fff"); }
// 33: the tunnel widens: into the large intestine
function shotWiden(t) { const a = gapCut("r108", "r109"), u = clamp((t - a) / 3.4), x = lerp(260, 1240, eio(u)), r = lerp(110, 190, eio(u));
  return junctionE7(t) + skinE7(t, x, 560 + 20 * Math.sin(t * 2), r, ["momo", "basil", "pip"], { poses: { momo: [[0, "sit"], [a + 2.0, "cheer"], [a + 3.2, "sit"]] } }) + sign7(t, LA("r109") + .3, 1480, 230, "LARGE INTESTINE", "wide") + chip(t, MK("wide") - .1, 520, 160, "wide", 52); }
// 34: water is absorbed: drops leave through the walls (DRIP! DRIP!); the piece gets drier
function shotDrip(t) { const w0 = MK("rwater") - .2, dry = clamp((t - w0) / 3.2);
  // a closer, low view on the bottom wall (the pouches big), washed water-blue: the drops leave through the wall under the skin
  return `<g transform="translate(960 760) scale(1.5) translate(-960 -760)">${largeTunnel(t, { drops: clamp((t - w0 + .4) / .5) })}</g><rect width="1920" height="1080" fill="#3A8FD0" opacity=".22"/>`
    + skinE7(t, 960, 560, 300, ["momo", "basil", "pip"], { dry: dry * .85, poses: { pip: [[0, "surprised"]] } })
    + sfxWord(t, w0 + .2, 420, 300, "DRIP!", { size: 84, d: 1.0, rot: -8, col: "#9FD8FF" }) + sfxWord(t, w0 + .75, 1500, 300, "DRIP!", { size: 84, d: 1.0, rot: 8, col: "#9FD8FF" })
    + chip(t, MK("drier") - .2, 960, 980, "our piece gets drier", 46, "#fff"); }
const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the trio at the desk; the model's stomach exit glows, a bit of food at it */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the model's stomach exit, a glowing bit of food", render: (t) => deskSrc(t, { exit: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the bit at the stomach's exit */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["bit"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the bit at the stomach's exit",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = camPt(ZC, EXIT_W());
      return zoomThrough(u, lx, ly, deskSrc(t, { exit: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), onBit(MK("shrinkmove") + .9)) + sfxWord(t, MK("shrinkmove") + .02, 420, 260, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: on the bit at the stomach's exit (Pip: where are we going?)", render: (t) => onBit(t) + say("r102", 1460, 200, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["small-tunnel"], scene: "ride", label: "WIDE: the narrow, winding tunnel (station sign SMALL INTESTINE) (SWOOSH!)", render: (t) => shotTunnel(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the front of the bit (WHEEE!)",
    render: (t) => { const r = 6 * Math.sin((t - LA("r104")) * 2.4); return `<g filter="url(#stB4)">${smallTunnel(t, { speed: 260 })}</g>` + `<g transform="rotate(${n2(r)} 900 820)">${biteE6(t, 900, 820, 520, ["momo", "basil"], { poses: { momo: [[0, "surprised"], [LB("r104") + .05, "cheer"], [LB("r104") + 1.2, "sit"]], basil: [[0, "cheer"], [LA("r104") + 1.3, "laughing"]] } })}</g>`
      + sfxWord(t, LB("r104") + .05, 1480, 620, "WHEEE!", { size: 92, d: .9, rot: 6, col: "#FFB347" }) + say("r104", 1450, 220, t) + HUD(t); } },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["fizz"], scene: "ride", label: "WIDE: juices wash over; the bit fizzes into tiny bits; the trio on a vegetable skin (FIZZ!)", render: (t) => shotFizz(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["pass-wall"], scene: "ride", label: "WIDE: the tiny bits slip through the wall into a red stream", render: (t) => shotPass(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: Momo waves (2 swings, paw down) as the bits slip away",
    render: (t) => { const a = LA("r107"); let bits = ""; for (let i = 0; i < 10; i++) { const v = clamp((t - a + .5 - .12 * i) / 2.4); bits += tinyBit(300 + i * 150 + 30 * Math.sin(i), lerp(520, 1160, ei(v)), 1.6); }
      return onSkin(t, (q) => tubeSection(q, { y0: 160, y1: 940, col: "#EE9C8C" }), { under: bits, poses: { momo: [[0, "sit"], ...waveOnce(a + .05, 1.5)], basil: [[0, "sit"]], pip: [[0, "sit"]] } }) + say("r107", 1450, 200, t) + HUD(t); } },
  { t0: gapCut("r107", "r108"), kind: "WIDE", subj: ["skin"], scene: "ride", label: "WIDE: the trio on a leafy-green skin (chip UNDIGESTED FOOD)", render: (t) => shotSkin(t) + HUD(t) },
  { t0: gapCut("r108", "r109"), kind: "WIDE", subj: ["widen"], scene: "ride", label: "WIDE: the tunnel widens (station sign LARGE INTESTINE)", render: (t) => shotWiden(t) + HUD(t) },
  { t0: gapCut("r109", "r110"), kind: "WIDE", subj: ["drip"], scene: "ride", label: "WIDE: water drips out through the walls (DRIP! DRIP!)", render: (t) => shotDrip(t) + HUD(t) },
  { t0: gapCut("r110", "r111"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: on the drier piece (Pip: time to un-shrink!)",
    render: (t) => onSkin(t, (q) => largeTunnel(q, { drops: .6 }), { dry: .85, poses: { pip: [[0, "thinking"], [W1("r111")[2].a - .05, "pointing"]], momo: [[0, "sit"]], basil: [[0, "sit"]] } }) + say("r111", 1450, 200, t) + HUD(t) },
  /* POP! back to full size at the desk (in the gap after Pip's line) */
  { t0: MK("pop") - .02, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: POP! back to full size at the Help Desk",
    render: (t) => { const p = MK("pop") + .05; return deskWide(t, { plate: "desk", ph: .6, mp: [[0, "surprised"]], bp: [[0, "surprised"]], pp: [[0, "surprised"]] }) + sfxWord(t, p + .02, 960, 200, "POP!", { size: 110, d: .85 }) + HUD(t); } },
];
