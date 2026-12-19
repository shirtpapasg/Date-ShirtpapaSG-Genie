// s2.js: P4 EP6 Explained: ZOOM IN! (Dr Binocs style: first what DIGESTION means (a big piece breaks into tiny bits that slip into the
// blood; a whole piece bounces off), then the mouth big on a plain backdrop (the see-through side view), one part at a time, lit,
// red-traced, labelled: TEETH, SALIVA, TONGUE) and THE RIDE ON A BITE OF CHICKEN RICE (The Magic School Bus: the tongue pushes the bite to
// the back of the mouth (GULP!), down the GULLET (its muscles squeeze it down: SQUEEZE!; no digestion there), into the STOMACH (SPLOOSH!,
// CHURN!: mixed with clear digestive juices; digestion continues), POP! back). Camera moves: the two of the episode (the ZOOM IN! dive
// into the model's mouth, the shrink onto the bite).
const kwChip = (t, t0, x, y) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, "⭐ KEY WORD", 34, P.sun, P.ink, { w: 700 })));
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio round the side-view model on the Help Desk (a new angle: a little closer than the welcome)
const ZC = [1.35, 960, 690];
function deskSrc(t, o = {}) { const c = ZC, at = (p) => camPt(c, p);
  let s = `<g data-layer="bg">${CAM(bg("vd3"), c[0], c[1], c[2])}</g>`;
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "pointing"]], look: -4 }); }
  s += CAM(deskW(t) + deskSide(t, { ph: 1.1, open: 1 }) + (o.spoon ? TF(SPOON_W[0], SPOON_W[1], SPOON_W[2], `<circle cx="0" cy="-20" r="95" fill="#FFF6B0" opacity="${n2(.55 + .25 * Math.sin(t * 5))}" filter="url(#b22)"/>` + spoonE6(1)) : deskPlate(t)), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 120, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "pointing"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "thinking"]], look: -4 }); }
  return s; }
const SPOON_W = [995, 792, .85];                                  // the spoon (with the glowing bite) on the desk, world
// the model's mouth on the desk (world) -> screen through ZC: the point the ZOOM IN! dives into
const deskMouth = () => camPt(ZC, [BDESK[0] + BDESK[2] * 110, BDESK[1] + BDESK[2] * -466]);
// the big side view on a clean backdrop: the origin at (X, Y), scale K; the screen point of a local point
const zpt = (p, z) => [z.X + z.K * p[0], z.Y + z.K * p[1]];
const ZM = { X: 420, Y: 3600, K: 6.4 };                                 // close on the mouth (the teeth, the tongue, the saliva fill the frame)
// the food in the mouth (local units of sideE6): a big piece (chunk), then smaller pieces (bits), soft and shiny (soft), a ball (ball)
function mouthFood(t, st, u = 1) { const C = [112, -466];
  if (st === "chunk") return `<g transform="translate(${C[0]} ${C[1]}) rotate(${n2(4 * Math.sin(t * 6))})"><path d="M-22 -8 Q-18 -18 0 -18 Q20 -18 24 -6 L22 8 Q0 14 -20 8Z" fill="#FFF3D6" stroke="#B9874A" stroke-width="2"/><path d="M-6 -16 Q10 -22 22 -12 L18 -4 Q6 -12 -4 -8Z" fill="#E9B266"/></g>`;
  const P6 = [[-24, -2], [-10, 4], [4, -4], [18, 2], [-16, -10], [10, -10], [26, -6]];
  if (st === "bits" || st === "soft") return P6.map(([dx, dy], i) => { const x = C[0] + dx * (st === "soft" ? 1 : lerp(.4, 1, u)), y = C[1] + dy + 2 * Math.sin(t * 7 + i), r = 4.6;
    return `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${i % 3 === 2 ? "#E9B266" : "#FFF3D6"}" stroke="#B9874A" stroke-width="1.4"/>` + (st === "soft" ? `<circle cx="${n2(x)}" cy="${n2(y)}" r="${r + 1.6}" fill="${SAL.fill}" opacity=".45" stroke="${SAL.stroke}" stroke-width=".8"/><circle cx="${n2(x - 1.5)}" cy="${n2(y - 1.5)}" r="1.2" fill="#fff"/>` : ""); }).join("");
  // ball: the bits roll together (u 0..1) into one soft ball on the tongue
  const B = [84, -476]; let s = ""; if (u < 1) s += P6.map(([dx, dy], i) => { const x = lerp(C[0] + dx, B[0], eio(u)), y = lerp(C[1] + dy, B[1], eio(u)); return `<circle cx="${n2(x)}" cy="${n2(y)}" r="4.6" fill="#FFF3D6" stroke="#B9874A" stroke-width="1.4" opacity="${n2(1 - u)}"/>`; }).join("");
  return s + (u > .3 ? `<g transform="translate(${B[0] + 3 * Math.sin(t * 5)} ${B[1]}) rotate(${n2(t * 120)})" opacity="${n2(clamp((u - .3) / .4))}">${bolusE6(0, 0, .3, t)}</g>` : ""); }
// 14: the word DIGESTION, a grain of rice beside it
function shotWord(t) { const t0 = SCN.zoom.t0; return plainBackdrop({ c0: "#FFFBEF", c1: "#EADFC6" }) + TF(1340, 560, 1 + .03 * Math.sin(t * 3), grainE6(0, 0, 5.2, -18))
  + LAB(TF(700, 520, spring(t, MK("dword") - .2, .45), tpill(0, 0, "DIGESTION", 118, "#fff", "#C4170F", { w: 700 }))) + kwChip(t, MK("dword"), 700, 360); }
// 15: what digestion is: a big piece breaks down (CRUNCH!) into tiny bits (simpler substances) that slip through into the blood
const BITS15 = [...Array(12)].map((_, i) => [hash(i, 11) * 2 - 1, hash(i, 13) * 2 - 1]);
function shotDefine(t) { const br = MK("brk") - .1, ab = MK("absorb") - .2, cx = 960, cy = 380;
  let s = plainBackdrop({ c0: "#FFF6EE", c1: "#EED7C6" }) + bloodWall(t, 760);
  if (t < br) s += TF(cx, cy + 6 * Math.sin(t * 2), 2.4, `<g transform="rotate(-8)">${chickenE6(0, 0, 1.9, -6)}</g>`);
  else BITS15.forEach(([a, b], i) => { const u = clamp((t - br) / .5), fall = clamp((t - ab - .06 * i) / 1.0), x0 = cx + a * 380 * eo(u), y0 = cy + b * 150 * eo(u), x = x0 + 30 * fall * a, y = lerp(y0, 860 + 40 * (i % 3), ei(fall)) + 4 * Math.sin(t * 5 + i), ride = clamp((t - ab - .06 * i - 1.0) / 2);
    s += `<circle cx="${n2(x + ride * 900)}" cy="${n2(y)}" r="24" fill="${i % 3 ? "#FFD98A" : "#FFF3D6"}" stroke="#9C6A2E" stroke-width="5"/><circle cx="${n2(x + ride * 900 - 7)}" cy="${n2(y - 7)}" r="6" fill="#fff" opacity=".8"/>`; });
  return s + sfxWord(t, br, 1420, 250, "CRUNCH!", { size: 92, d: .85, rot: -6, col: "#FFB347" })
    + chip(t, br - .1, 380, 150, "breaking down food", 46, "#fff") + chip(t, MK("simp") - .1, 380, 270, "into simpler substances", 46, "#fff") + chip(t, ab, 1460, 600, "absorbed into the blood", 44, "#fff", "#9E1328"); }
// 17: a whole piece is far too big: it bounces off the blood stream (BONK!)
function shotBounce(t) { const t0 = LA("z105") - .2, u = t - t0, y = u < .9 ? lerp(200, 690, ei(clamp(u / .9))) : 690 - 260 * Math.sin(clamp((u - .9) / 1.1) * Math.PI) * Math.exp(-(u - .9) * .3), x = 960 + 80 * Math.max(0, u - .9);
  return plainBackdrop({ c0: "#FFF2EE", c1: "#F2D2C8" }) + bloodWall(t, 760) + TF(x, y, 2.4, `<g transform="rotate(${n2(u > .9 ? (u - .9) * 140 : -8)})">${chickenE6(0, 0, 1.9, -6)}</g>`)
    + sfxWord(t, t0 + .9, 1440, 520, "BONK!", { size: 100, d: .8, rot: 8, col: "#FF6B6B" }) + chip(t, MK("toobig") - .1, 420, 220, "far too big", 50) + chip(t, MK("broken") - .1, 420, 340, "broken down first", 46, "#fff"); }
// 18: TEETH (the mouth lit, then the teeth; a red trace round them; the big piece is cut and ground into smaller pieces)
function shotTeeth(t) { const z = ZM, tm = MK("teeth"), u = clamp((t - tm + .3) / 1.0), gr = MK("grind"), st = t < gr ? "chunk" : "bits";
  return plainBackdrop({ c0: "#EEF7FF", c1: "#C7DDF0" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { mouth: clamp((t - MK("mouth") + .2) / .4) * (1 - u) * .6, teeth: u }, base: .9, open: 1, chew: t > tm }) + mouthFood(t, st, clamp((t - gr) / .5)) + redTrace(TEETH_TRACE, u, 12, z.K))
    + LAB(partTag(t, tm - .1, 480, 300, "TEETH", "cut and grind food", "#C4170F", ...zpt([120, -506], z), { size: 60, lsize: 38 })) + chip(t, gr - .1, 480, 900, "into smaller pieces", 46, "#fff")
    + sfxWord(t, gr, 1560, 860, "CHOMP!", { size: 80, d: .8, rot: 6, col: "#FFB347" }); }
// 19: SALIVA (the clear saliva lit; a red trace along it; the pieces soften and shine)
function shotSaliva(t) { const z = { X: 360, Y: 3700, K: 6.6 }, sm = MK("saliva"), u = clamp((t - sm + .3) / 1.0), so = MK("softens");
  return plainBackdrop({ c0: "#F0FAFF", c1: "#BFE0F0" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { saliva: u }, base: .9, open: 1 }) + mouthFood(t, t < so ? "bits" : "soft") + redTrace(SAL_TRACE, u, 12, z.K))
    + LAB(partTag(t, sm - .1, 470, 280, "SALIVA", "a digestive juice", "#1D5E93", ...zpt([60, -470], z), { size: 60, lsize: 38 })) + kwChip(t, sm + .4, 470, 120) + chip(t, so - .1, 470, 900, "it softens the food", 46, "#fff"); }
// 20: DIGESTION BEGINS IN THE MOUTH (the whole side view, the mouth glowing)
function shotBegins(t) { const z = { X: 560, Y: 1480, K: 2.05 }, g = .6 + .4 * Math.sin(t * 4);
  return plainBackdrop({ c0: "#FFF6E0", c1: "#F2D9A8" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { mouth: g, saliva: g, teeth: g * .5 }, base: .55, open: 1, blink: blinkE6(t), food: .02 }))
    + chip(t, MK("starts") - .1, 1340, 300, "saliva starts to digest the food", 46, "#fff") + LAB(TF(1360, 520, spring(t, MK("begins") - .15, .45), `<g transform="rotate(-4)">${tpill(0, 0, "DIGESTION BEGINS", 70, P.sun, P.ink, { w: 700 })}</g>`))
    + LAB(TF(1360, 660, spring(t, MK("begins") + .25, .45), `<g transform="rotate(-4)">${tpill(0, 0, "IN THE MOUTH!", 70, P.sun, P.ink, { w: 700 })}</g>`)); }
// 22: TONGUE (lit; a red trace round it; the soft pieces roll together into one ball)
function shotTongue(t) { const z = { X: 470, Y: 3560, K: 6.3 }, tm = MK("tongue"), u = clamp((t - tm + .3) / 1.0), ro = MK("rolls");
  return plainBackdrop({ c0: "#FFF1F4", c1: "#F4CFD8" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { tongue: u, saliva: .3 }, base: .9, open: 1 }) + mouthFood(t, t < ro - .2 ? "soft" : "ball", clamp((t - ro + .2) / .9)) + redTrace(TONGUE_TRACE, u, 12, z.K))
    + LAB(partTag(t, tm - .1, 520, 250, "TONGUE", "mixes the food with saliva", "#C4170F", ...zpt([46, -464], z), { size: 60, lsize: 36 })) + chip(t, ro - .1, 520, 920, "rolls it into a ball", 46, "#fff"); }
// a buddy's reaction close-up: back in the room (the void deck behind the desk, blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => stageBG("vd3", [o.wx || 980, 700], 2.0, [960, 540], { blur: 4 }) + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 13 WIDE (the zoom opens on its wide): the trio round the side-view model on the desk; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio round the see-through child; Heart: ZOOM IN!", render: (t) => deskSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the model's mouth */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["body"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the mouth",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = deskMouth();
      return zoomThrough(u, lx, ly, deskSrc(t), shotWord(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1420, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["word"], scene: "zoom", label: "INSERT: the word DIGESTION, a grain of rice beside it", render: (t) => shotWord(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["define"], scene: "zoom", label: "INSERT: a big piece breaks into tiny bits that slip into the blood (CRUNCH!)", render: (t) => shotDefine(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY can't my blood just take it?", render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, poses: [[0, "sit"], [LB("z104") + .05, "thinking"]] }) + say("z104", 600, 220, t, { maxW: 700 }) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["bounce"], scene: "zoom", label: "INSERT: a whole piece bounces off the blood stream (BONK!)", render: (t) => shotBounce(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["teeth"], scene: "zoom", label: "INSERT: TEETH (red trace; the food breaks up)", render: (t) => shotTeeth(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["saliva"], scene: "zoom", label: "INSERT: SALIVA (red trace; the food softens)", render: (t) => shotSaliva(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["begins"], scene: "zoom", label: "INSERT: DIGESTION BEGINS IN THE MOUTH", render: (t) => shotBegins(t) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: my spit is doing science?", render: (t) => zoomCU(t, "pip", 1300, 1350, 1200, { flip: true, look: -5, poses: [[0, "thinking"], [LB("z109") + .05, "surprised"], [LB("z109") + 1.0, "sit"]] }) + say("z109", 640, 220, t) + HUD(t) },
  { t0: gapCut("z109", "z110"), kind: "INS", subj: ["tongue"], scene: "zoom", label: "INSERT: TONGUE (red trace; the food rolls into a ball)", render: (t) => shotTongue(t) + HUD(t) },
  { t0: gapCut("z110", "z111"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHERE does it go next?", render: (t) => zoomCU(t, "momo", 1240, 1430, 1250, { look: -2, wx: 700, poses: [[0, "sit"], [LB("z111") + .05, "pointing"]] }) + say("z111", 600, 220, t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// on the bite in the mouth (the medium shots): the mouth behind, blurred; the bite big with the trio in it
const onBite = (t, bgf, o = {}) => `<g filter="url(#stB6)">${bgf(t)}</g><rect width="1920" height="1080" fill="#3A0610" opacity=".5"/>` + biteE6(t, o.x || 900, o.y || 760, o.r || 360, o.cast || ["momo", "basil", "pip"], { poses: o.poses || { pip: [[0, "surprised"]], momo: [[0, "surprised"]] }, dir: o.dir });
const sign6 = (t, t0, x, y, title, line) => signE5(t, t0, x, y, title, line);
// 26: inside the mouth: the tongue rolls the bite back to the throat and it drops in (GULP!)
function shotTongueRoll(t) { const sw = MK("swallow"), pu = MK("pushes"), u = clamp((t - pu + .4) / (sw - pu + .3)), x = lerp(1380, 330, eio(u)), y = lerp(560, 520, u) + (t > sw ? 500 * ei(clamp((t - sw) / .6)) : 0);
  return mouthRoom(t) + (y < 1300 ? biteE6(t, x, y, 120, ["momo", "basil", "pip"], { dir: -1, poses: { pip: [[0, "surprised"]], momo: [[0, "surprised"]] } }) : "") + sfxWord(t, sw, 560, 260, "GULP!", { size: 104, d: .85, rot: -8, col: "#FFB347" })
    + sign6(t, LA("r103") + .2, 1400, 170, "MOUTH", "the tongue pushes the food back"); }
// 27 / 29: down the gullet tunnel: the bite goes DOWN the screen; a squeezing ring follows just above it
function shotGullet(t, o = {}) { const a = o.a, d = o.d, u = clamp((t - a) / d), by = lerp(o.y0, o.y1, u), ring = (by - 300) / 1080;
  return gulletTube(t, { ring }) + biteE6(t, 960, by, 150, ["momo", "basil", "pip"], { poses: o.poses }) + (o.extra ? o.extra(t) : ""); }
// 30: the bite drops into the stomach (SPLOOSH!)
function shotDrop(t) { const t0 = LA("r107") - .2, u = clamp((t - t0) / .9), y = lerp(230, 700, ei(u)) + (u >= 1 ? 14 * Math.sin((t - t0 - .9) * 5) * Math.exp(-(t - t0 - .9)) : 0);
  let s = stomachRoom(t) + biteE6(t, 960, y, 140, ["momo", "basil", "pip"], { poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "sit"], [t0 + .9, "cheer"], [t0 + 2.0, "sit"]] } });
  if (u >= 1) for (let i = 0; i < 12; i++) { const v = clamp((t - t0 - .9) / .8), a = Math.PI * (.1 + .8 * hash(i, 3)), r = 360 * v * (.6 + .4 * hash(i, 5)); if (v < 1) s += `<circle cx="${n2(960 - Math.cos(a) * r)}" cy="${n2(760 - Math.sin(a) * r + 300 * v * v)}" r="${n2(14 * (1 - v) + 4)}" fill="${SAL.fill}" stroke="${SAL.stroke}" stroke-width="3"/>`; }
  return s + sfxWord(t, t0 + .9, 1220, 330, "SPLOOSH!", { size: 80, d: .9, rot: 6, col: "#9FD8FF" }) + sign6(t, LA("r107") + .1, 470, 170, "STOMACH", ""); }
// 33: the bite breaks into smaller bits round the trio (digestion continues)
function shotBreak(t) { const t0 = MK("continues") - .3, u = clamp((t - t0) / 1.2);
  let s = stomachRoom(t, { level: 330 }); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2 + t * .4, r = 160 + 300 * eo(u), x = 960 + Math.cos(a) * r * 1.4, y = 560 + Math.sin(a) * r * .55; if (u > .02) s += bolusE6(x, y, lerp(1.4, 1.0, u), t); }
  return s + biteE6(t, 960, 470, lerp(170, 130, u), ["momo", "basil", "pip"], { poses: { momo: [[0, "surprised"]], pip: [[0, "sit"]], basil: [[0, "sit"]] } })
    + chip(t, MK("continues") - .1, 960, 150, "digestion continues here", 46, "#fff") + chip(t, MK("more") - .2, 960, 960, "broken down even more", 46); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the trio at the desk, the spoon with a glowing bite of chicken rice */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "ride", label: "WIDE: the spoon, a bite of rice glowing", render: (t) => deskSrc(t, { spoon: 1, mp: [[0, "sit"]], bp: [[0, "thinking"]], pp: [[0, "surprised"]] }) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto the bite */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["bite"], scene: "ride", label: "MOVE 2/2: SHRINK! onto the bite",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = camPt(ZC, [SPOON_W[0], SPOON_W[1] - SPOON_W[2] * 30]);
      return zoomThrough(u, lx, ly, deskSrc(t, { spoon: 1, mp: [[0, "sit"]], bp: [[0, "sit"]], pp: [[0, "surprised"]] }), onBite(MK("shrinkmove") + .9, mouthRoom)) + sfxWord(t, MK("shrinkmove") + .02, 420, 260, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: on the bite (Pip: are we sure?)", render: (t) => onBite(t, mouthRoom) + say("r102", 1500, 200, t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["mouth-room"], scene: "ride", label: "WIDE: the tongue rolls the bite back (GULP!)", render: (t) => shotTongueRoll(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["gullet-tunnel"], scene: "ride", label: "WIDE: down the gullet tunnel (station sign GULLET)",
    render: (t) => shotGullet(t, { a: LA("r104") - .4, d: 3.6, y0: 260, y1: 640, extra: (t) => sign6(t, LA("r104") + .2, 1500, 200, "GULLET", "a tube from the mouth to the stomach") + kwChip(t, MK("gullet") + .3, 1500, 420) }) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "TWO", subj: ["basil", "momo"], scene: "ride", label: "TWO-SHOT: Basil and Momo at the front of the bite (SQUEEZE!)",
    render: (t) => { const p = .5 + .5 * Math.sin((t - LA("r105")) * 3.2); return `<g filter="url(#stB4)">${gulletTube(t, { ring: .05 + .1 * p })}</g>` + biteE6(t, 900, 820, 520, ["momo", "basil"], { poses: { momo: [[0, "surprised"]], basil: [[0, "sit"], [LB("r105") + .05, "laughing"]] } })
      + sfxWord(t, LA("r105") + .1, 1400, 640, "SQUEEZE!", { size: 84, d: .9, rot: 6, col: "#FFB347" }) + say("r105", 1450, 220, t) + HUD(t); } },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["gullet-squeeze"], scene: "ride", label: "WIDE: the gullet's walls squeeze in rings behind the bite",
    render: (t) => { const a = gapCut("r105", "r106"), u = clamp((t - a) / 5.4), by = lerp(200, 880, u);
      return gulletTube(t, { ring: (by - 300) / 1080 }) + biteE6(t, 960, by, 120, ["momo", "basil", "pip"]) + chip(t, MK("squeeze") - .2, 1500, 300, "its muscles squeeze", 44, "#fff") + chip(t, MK("squeeze") + .6, 1500, 410, "the food down", 44, "#fff")
        + chip(t, MK("nodig") - .1, 420, 860, "no digestion here", 46) + HUD(t); } },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["stomach-drop"], scene: "ride", label: "WIDE: the bite drops into the stomach (SPLOOSH!)", render: (t) => shotDrop(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: on the bite, churning (Momo: like a washing machine!)",
    render: (t) => { const r = 7 * Math.sin(t * 2.6); return `<g filter="url(#stB6)">${stomachRoom(t, { churn: 1.6 })}</g><rect width="1920" height="1080" fill="#3A0610" opacity=".5"/>` + `<g transform="rotate(${n2(r)} 900 760)">${biteE6(t, 900, 760, 360, ["momo", "basil", "pip"], { poses: { momo: [[0, "surprised"], [LB("r108") + .05, "cheer"], [LB("r108") + 1.3, "sit"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })}</g>` + say("r108", 1500, 200, t) + HUD(t); } },
  { t0: gapCut("r108", "r109"), kind: "WIDE", subj: ["stomach-churn"], scene: "ride", label: "WIDE: the stomach churns; clear digestive juices swirl (CHURN!)",
    render: (t) => { const a = t * 2.2; return stomachSwirl(t) + biteE6(t, 960 + 420 * Math.cos(a), 600 + 230 * Math.sin(a), 120, ["momo", "basil", "pip"]) + sfxWord(t, LA("r109") + .1, 1500, 260, "CHURN!", { size: 96, d: .9, rot: -6, col: "#FFB347" })
      + chip(t, MK("smix") - .1, 420, 200, "mixes the food", 46, "#fff") + chip(t, MK("juices") - .1, 420, 320, "with digestive juices", 46, "#fff", "#1D5E93") + HUD(t); } },
  { t0: gapCut("r109", "r110"), kind: "WIDE", subj: ["stomach-break"], scene: "ride", label: "WIDE: the bite breaks into smaller bits round the trio", render: (t) => shotBreak(t) + HUD(t) },
  { t0: gapCut("r110", "r111"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: on a smaller bit (Pip: and after the stomach?)",
    render: (t) => `<g filter="url(#stB6)">${stomachRoom(t)}</g>` + bolusE6(300, 300 + 20 * Math.sin(t * 2), 1.4, t) + bolusE6(1680, 820 + 20 * Math.sin(t * 2 + 1), 1.2, t) + biteE6(t, 860, 800, 300, ["momo", "basil", "pip"], { poses: { pip: [[0, "sit"], [LB("r111") + .05, "thinking"]] } }) + say("r111", 1480, 200, t) + HUD(t) },
  { t0: gapCut("r111", "r112"), kind: "INS", subj: ["stomach-trace"], scene: "ride", label: "INSERT: STOMACH (red trace round it)",
    render: (t) => { const z = { X: 560, Y: 1020, K: 4.6 }, u = clamp((t - LA("r112") + .2) / 1.0); return plainBackdrop({ c0: "#FFF1EA", c1: "#F2CDBD" }) + TF(z.X, z.Y, z.K, sideE6(t, { lit: { stomach: .8 }, base: .7, churn: 1 }) + redTrace(STO_TRACE, u, 12, z.K))
      + LAB(partTag(t, LA("r112") - .1, 1480, 300, "STOMACH", "mixes food with digestive juices", "#C4170F", ...zpt([158, -120], z), { size: 60, lsize: 34 })) + kwChip(t, LA("r112") + .4, 1480, 140) + chip(t, LA("r112") + .6, 1480, 900, "next time: where it goes next!", 40, "#fff") + HUD(t); } },
  /* POP! back to full size at the desk (on Heart's "POP!") */
  { t0: gapCut("r112", "r113", .6), kind: "MED", subj: ["basil", "momo", "pip"], scene: "ride", label: "MEDIUM: POP! back to full size at the desk",
    render: (t) => { const p = LA("r113"); return stageBG("vd3", [980, 760], 1.6, [960, 560], { blur: 2 }) + stageCast("momo", 420, 1240, 700, t, { in: p, poses: [[0, "surprised"]] }) + stageCast("basil", 960, 1240, 640, t, { in: p + .1, poses: [[0, "surprised"]] }) + stageCast("pip", 1500, 1240, 680, t, { in: p + .2, flip: true, poses: [[0, "surprised"]] }) + sfxWord(t, p + .02, 960, 250, "POP!", { size: 110, d: .85 }) + HUD(t); } },
];
