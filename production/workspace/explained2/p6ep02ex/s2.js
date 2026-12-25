// s2.js: P6 EP2 Explained: ZOOM IN! (the trio on the stage by a big window onto a wheat field: ZOOM IN! (the dive into the sunlit field, MOVE
// 1); the field, the Sun a soft glow at the top left corner (never looked at), light pouring down and heat shimmering (LIGHT and HEAT pop);
// card 1; a lizard basking on a warm rock: HEAT KEEPS LIVING THINGS WARM; a wheat leaf red-traced, light pouring in, food made: LIGHT, MAKES
// FOOD; Pip: straight from the Sun?; a straight sun-yellow line from the Sun to the wheat (DIRECTLY pops); a hen pecking at the edge of the
// field: CANNOT MAKE FOOD (INDIRECTLY pops)) and THE RIDE (the Flow Rush shrink into a wheat leaf (MOVE 2, tint water); the trio on a ray of
// light sliding into the leaf (WHOOSH!; Momo: riding sunshine!); inside the plant: FOOD chips stream up the stalk into the grains (STORED IN
// THE GRAINS); the riders on a grain as a hen pecks it up (PECK!): WHEAT → HEN; HEN → EGG → MOMO (Momo at breakfast at the end of the line);
// Basil and Pip on a glowing arrow, the five links popping as Basil counts; Pip: time to go! (they wave); the Flow Rush POP! back to the field).
// Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the plant-systems style (P5 EP14-21); the P6 README's proposal for EP2
const TRT = "sun";    // its tint: fix pass (12 Dec): "sun" (a ride on sunshine, not a blue water slide; was "water")

/* ---------------------------------------------------------------- the field (BG.field602) ---------------------------------------------------------------- */
const field = (c, z, sp, o = {}) => stageBG("field602", c, z, sp, o);
// light pouring down from the Sun's glow (top left) and heat shimmering over the ground (screen coordinates)
const beams = (t, a = 1, x0 = 40, y0 = -40) => a <= .02 ? "" : [0, 1, 2, 3, 4].map((i) => { const ang = (22 + i * 9) * R602, L = 1500, w = 40 + 14 * i, ph = .6 + .4 * Math.sin(t * 2 + i);
  const x1 = x0 + L * Math.cos(ang), y1 = y0 + L * Math.sin(ang), nx = -Math.sin(ang) * w, ny = Math.cos(ang) * w;
  return `<path d="M${n2(x0)} ${n2(y0)} L${n2(x1 + nx)} ${n2(y1 + ny)} L${n2(x1 - nx)} ${n2(y1 - ny)}Z" fill="#FFF2A0" opacity="${n2(.26 * a * ph)}"/>`; }).join("");
const shimmer602 = (t, x0, x1, y, a = 1) => a <= .02 ? "" : [...Array(6)].map((_, i) => { const ph = (t * .5 + i / 6) % 1, x = lerp(x0, x1, (i + .5) / 6);
  return OP(a * Math.sin(Math.PI * ph) * .75, `<path d="M${n2(x)} ${n2(y - 150 * ph)} q22 -24 0 -48 q-22 -24 0 -48" stroke="#FF8A3D" stroke-width="8" fill="none" stroke-linecap="round"/>`); }).join("");

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the bright stage: a big window on a stand at the right looking onto the sunlit wheat field; the trio at the left; ZOOM IN!
const SCR = { x: 1300, y: 540, w: 860, h: 560 };
function fieldWindow(t) { const { x, y, w, h } = SCR, k = h / 1080;
  return `<rect x="${x - 26}" y="${y + h / 2}" width="52" height="${1040 - y - h / 2}" fill="#8A5A36"/><rect x="${x - 200}" y="1020" width="400" height="30" rx="10" fill="#8A5A36"/>`
    + `<clipPath id="fw602"><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14"/></clipPath><g clip-path="url(#fw602)"><g transform="translate(${n2(x - 960 * k)} ${n2(y - 540 * k)}) scale(${n2(k)})">${BG.field602()}${beams(t)}</g></g>`
    + `<rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="14" fill="none" stroke="#FFFFFF" stroke-width="22"/><rect x="${x - w / 2 - 11}" y="${y - h / 2 - 11}" width="${w + 22}" height="${h + 22}" rx="20" fill="none" stroke="${P.ink}" stroke-width="5"/>`
    + `<path d="M${x} ${y - h / 2} V${y + h / 2} M${x - w / 2} ${y} H${x + w / 2}" stroke="#FFFFFF" stroke-width="12" opacity=".9"/>`; }
function shotZoomWide(t, o = {}) { const s = bg("daystage") + fieldWindow(t);
  if (o.bare) return s;
  return s + stageCast("pip", 150, 1040, 300, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 410, 1045, 315, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 680, 1050, 330, t, { poses: [[0, "thinking"]], look: 3 }); }
// 16 INSERT: the sunlit field (the camera now in it): light pouring down from the glow at the top left, heat shimmering over the ground (LIGHT
// and HEAT pop at two spots; then the two chips)
function shotField(t, o = {}) { return field([960, 560], 1, [960, 560]) + beams(t) + shimmer602(t, 900, 1700, 1000)
    + (o.bare ? "" : chipA(t, MK("kwlight") + 2.45, 860, 470, "LIGHT", 50, P.sun) + chipA(t, MK("kwheat") + 2.45, 1300, 860, "HEAT", 50, "#fff", "#C2410C")); }
// 19 INSERT: the warm rock at the edge of the field, close: a lizard basking, heat shimmering: HEAT, KEEPS LIVING THINGS WARM
function shotLizard(t, o = {}) { const c = [420, 860], z = 2.3, sp = [760, 700], C = stageCam(c, z, sp);
  return field(c, z, sp, { blur: 2 }) + stageFG(C, TF(ROCK602[0], ROCK602[1] - 120, 1, lizardRock602(t, { heat: 1 })))
    + (o.bare ? "" : chipA(t, MK("zheat") - .1, 1450, 300, "HEAT", 56, "#fff", "#C2410C") + chipA(t, MK("zwarm") - .1, 1450, 440, "KEEPS LIVING THINGS WARM", 40, P.sun)); }
// 20 INSERT: a wheat leaf big on a sky ground, red-traced, light pouring onto it, food made: LIGHT, MAKES FOOD
const WL = { x: 1260, y: 1300, k: 1.45 };
function shotLeaf(t) { const lt = clamp((t - MK("zlight") + .1) / .6), tr = clamp((t - MK("ztrap") + .1) / .8), fd = clamp((t - MK("zfood") + .2) / .5);
  return `<rect width="1920" height="1080" fill="#CFEAFF"/>` + sunGlow602(40, -40, 200, t, { halo: .8 }) + beams(t, lt, 40, -40)
    + TF(WL.x, WL.y, WL.k, wheat602(t, { lit: lt, light: lt, flow: fd }) + (tr > 0 ? LAB(redTrace(wheatLeafPath602(), tr, 9 / WL.k)) : ""))
    + chipA(t, MK("zlight") - .1, 420, 760, "LIGHT", 56, P.sun) + leadA(t, MK("ztrap") + .5, 520, 690, 900, 520) + chipA(t, MK("zfood") - .1, 420, 900, "MAKES FOOD", 50, "#fff", "#2E7A28"); }
// 21 CLOSE-UP: Pip big at the right (straight from the Sun?), the wheat under a soft glow in a round panel at the left (a deep blue ground)
const wheatSunPanel = (t) => `<rect x="190" y="370" width="600" height="600" fill="#CFEAFF"/>` + sunGlow602(220, 400, 80, t, { halo: .6 }) + beams(t, .8, 220, 400) + `<path d="M190 880 Q490 840 790 880 V970 H190Z" fill="#D9A13A"/>` + TF(560, 950, .55, wheat602(t, { lit: 1 }));
function shotPipSun(t) { return softGround("#1E3A6A", "#2E5490", 211) + roundPanel(490, 670, 290, wheatSunPanel(t), "#CFEAFF", "ws602")
    + stageCast("pip", 1330, 1420, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"], [LA("z105") - .15, "sit"], [LB("z105") + .1, "thinking"]] }) + say("z105", 840, 200, t, { maxW: 560 }); }
// 22 INSERT: a straight sun-yellow line from the Sun's glow (top left) to the wheat (DIRECTLY pops)
function shotDirect(t, o = {}) { const u = clamp((t - LA("z106") - .3) / .9), x0 = 120, y0 = 90, x1 = 1180, y1 = 560;
  return `<rect width="1920" height="1080" fill="#DDF0FF"/>` + sunGlow602(40, -40, 220, t, { halo: .9 }) + `<path d="M0 940 Q960 900 1920 950 V1080 H0Z" fill="#D9A13A"/>`
    + TF(1420, 1040, .95, wheat602(t, { lit: u })) + (u > 0 ? `<path d="M${x0} ${y0} L${n2(lerp(x0, x1, u))} ${n2(lerp(y0, y1, u))}" stroke="${P.ink}" stroke-width="30" stroke-linecap="round"/><path d="M${x0} ${y0} L${n2(lerp(x0, x1, u))} ${n2(lerp(y0, y1, u))}" stroke="${P.sun}" stroke-width="18" stroke-linecap="round"/>` : "")
    + (o.bare ? "" : chipA(t, MK("zstraight") > LA("z106") ? MK("zstraight") : LA("z106") + .9, 1450, 180, "SUN → WHEAT", 48, P.sun)); }
// 23 WIDE: the edge of the field by the fence: a hen pecking at fallen grains; CANNOT MAKE FOOD (INDIRECTLY pops)
// fix pass (12 Dec): the hen faces the fallen grains (left) and each peck lands on one: that grain is gone (PECK! on a peck)
function shotHenField(t) { const c = [1500, 900], z = 1.9, sp = [1100, 760], C = stageCam(c, z, sp), u = t - LA("z107") - .25 + .175 / .8;
  const hen = hen602(t, { face: -1, peck: u > 0 ? henPeckAt602(u, .8) : 0, grains: 9, eaten: u > 0 ? Math.min(7, henPecks602(u, .8)) : 0 });
  return field(c, z, sp) + stageFG(C, TF(1450, 1060, .82, hen))
    + chipA(t, MK("zhen") + .4, 560, 830, "CANNOT MAKE FOOD", 48, "#fff", "#8A3A1E") + sfxWord(t, LA("z107") + .2, 1580, 520, "PECK!", { size: 56, d: 1.0, rot: 8 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio by the big window onto the wheat field; Heart: ZOOM IN on a wheat field! */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "window-field"], scene: "zoom", label: "WIDE: the trio on the stage by a big window onto a sunlit wheat field; Heart: Let's find out. ZOOM IN on a wheat field!", render: (t) => shotZoomWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive through the window into the field (never into the Sun) */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["field"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! through the window into the sunlit wheat field",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7);
      return zoomThrough(u, SCR.x + 80, SCR.y + 120, shotZoomWide(t, { bare: 1 }), shotField(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["field-sun"], scene: "zoom", label: "INSERT: the sunlit field: the Sun a soft glow at the top left, light pouring down, heat shimmering (LIGHT and HEAT pop): LIGHT, HEAT", render: (t) => shotField(t) + HUD(t) },
  /* (card 1 here: s3.js msCard(0)) */
  { t0: gapCut("m101", "z103"), kind: "INS", subj: ["lizard-rock"], scene: "zoom", label: "INSERT: a lizard basking on a warm rock at the edge of the field, heat shimmering: HEAT, KEEPS LIVING THINGS WARM", render: (t) => shotLizard(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["wheat-leaf"], scene: "zoom", label: "INSERT: a wheat leaf big, red-traced, light pouring onto it, food made: LIGHT, MAKES FOOD", render: (t) => shotLeaf(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["pip", "wheat"], scene: "zoom", label: "CLOSE-UP: Pip: Um... so the wheat gets energy straight from the Sun? (the wheat under a soft glow in a round panel)", render: (t) => shotPipSun(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["sun-wheat-line"], scene: "zoom", label: "INSERT: a straight sun-yellow line from the Sun's glow to the wheat (DIRECTLY pops): SUN → WHEAT", render: (t) => shotDirect(t) + HUD(t) },
  { t0: kwCut("z106", "z107", "kwdirect"), kind: "WIDE", subj: ["hen-field"], scene: "zoom", label: "WIDE: a hen pecking at fallen grains at the edge of the field (PECK!): CANNOT MAKE FOOD (INDIRECTLY pops)", render: (t) => shotHenField(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 24 WIDE: the trio on the dirt path in the field, a big wheat plant at the right (its traced leaf glowing in the light)
const WB602 = { x: 1450, y: 1070, k: .95 };
function shotRideWide(t) {
  return field([960, 560], 1, [960, 560]) + beams(t, .7) + TF(WB602.x, WB602.y, WB602.k, wheat602(t, { lit: .8, light: .8 }))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 900, 1075, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 590, 1070, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 300, 1065, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [WB602.x - 170 * WB602.k, WB602.y - 470 * WB602.k];
// the riders' raft: a plank of sunlight (a glowing yellow bar)
function raft(t, x, y, w) { return `<g transform="translate(${n2(x)} ${n2(y)})"><rect x="${-w / 2 - 20}" y="-34" width="${w + 40}" height="68" rx="34" fill="#FFE27A" opacity=".35"/><rect x="${-w / 2}" y="-20" width="${w}" height="40" rx="20" fill="#FFD34D" stroke="#E8A400" stroke-width="5"/><rect x="${-w / 2 + 16}" y="-14" width="${w * .6}" height="10" rx="5" fill="#FFF6C8"/></g>`; }
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]] })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]] })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
// inside a wheat leaf: a deep green world, pale veins running along it, light pouring in from the top left in moving bands
function leafInside(t, o = {}) { let s = `<rect width="1920" height="1080" fill="#2E8A3A"/><rect width="1920" height="1080" fill="url(#e602Leaf)" opacity=".7"/>`;
  for (let i = 0; i < 5; i++) s += `<path d="M-100 ${120 + i * 230} Q960 ${80 + i * 230 + 60 * Math.sin(i)} 2020 ${140 + i * 230}" stroke="#A8DE8A" stroke-width="${i % 2 ? 10 : 26}" fill="none" opacity=".55"/>`;
  s += [0, 1, 2, 3].map((i) => { const x = ((t * 220 + i * 560) % 2400) - 400; return `<path d="M${n2(x)} -20 L${n2(x + 160)} -20 L${n2(x + 640)} 1100 L${n2(x + 420)} 1100Z" fill="#FFF2A0" opacity=".22"/>`; }).join("");
  return s + streaks518(t, 120, 1000, -1, 20, "#E8FF9A", o.sp || 1300); }
// 25 MED: inside the leaf: the trio on a plank of sunlight sliding in (WHOOSH!); Momo: riding sunshine into a leaf!
function shotRush(t, o = {}) { const base = leafInside(t); if (o.bare) return base; const dx = 24 * Math.sin(t * 1.6);
  return base + raft(t, 980 + dx, 820, 560) + crew(t, 960 + dx, 800, 270, { mp: [[0, "cheer"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "cheer"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .2, 1420, 250, "WHOOSH!", { size: 64, d: 1.2, rot: 8 }) + say("r102", 960, 240, t, { maxW: 560 }); }
// 26 WIDE: inside the plant: the wheat big (its leaf lit), FOOD chips stream from the leaf up the stalk into the grains, the grains filling; the
// riders small on a FOOD chip: FOOD, STORED IN THE GRAINS
function shotStore(t) { const fill = clamp((t - MK("rstores")) / 1.6), u = clamp((t - gapCut("r102", "r103")) / 3.2), x = 1000 + 4 * Math.sin(t), y = lerp(760, 380, eio(u));
  return softGround("#E6FADF", "#FFFFFF", 261) + sunGlow602(40, -40, 180, t, { halo: .6 }) + TF(1000, 1150, .85, wheat602(t, { lit: 1, flow: 1, fill }))
    + TF(x + 80, y + 40, .8, foodChip602(1)) + crew(t, x + 80, y + 6, 70, { mp: [[0, "cheer"]] })
    + chipA(t, MK("rfood") - .1, 470, 640, "FOOD", 54, "#FFF3A8", "#7A4A00") + chipA(t, MK("rgrains") - .1, 1480, 330, "STORED IN THE GRAINS", 44, P.sun); }
// 27 WIDE: on the ground: the riders on a big grain as a hen pecks it up (PECK!); WHEAT → HEN (two links and an arrow)
// fix pass (12 Dec): the hen FACES the big grain (left); PECK! is her beak landing on it: the grain goes up in her beak and is gone, the riders
// hop off it onto her back (they ride the energy on into the hen), and she glows warm as the energy passes from the plant to the hen
function shotPeck(t) { const t0 = gapCut("r103", "r104"), tp = MK("reats") + .3, HX = 1250, HY = 1060, HK = 2.3;
  const d = .8 * (t < tp ? ss(tp - .32, tp, t) : 1 - ss(tp + .15, tp + .55, t)), bk = (dd) => { const [bx, by] = henBeak602(dd); return [HX - bx * HK, HY + by * HK]; };
  let s = `<rect width="1920" height="1080" fill="#CFEAFF"/><path d="M0 760 Q960 720 1920 770 V1080 H0Z" fill="#D8A56A"/><path d="M0 760 Q960 720 1920 770" stroke="#A87444" stroke-width="6" fill="none"/>`;
  const G = [870, 1010], grain = (k) => `<g transform="scale(${n2(k)})"><ellipse cx="0" cy="0" rx="120" ry="76" fill="url(#e602Wheat)" stroke="#9A6A20" stroke-width="7"/><path d="M-70 -10 Q0 -50 70 -10" stroke="#9A6A20" stroke-width="5" fill="none"/></g>`;
  // the grain: on the ground until the beak lands; then up in the beak, shrinking (swallowed)
  if (t < tp) s += TF(G[0], G[1], 1, grain(1)); else if (t < tp + .45) { const [bx, by] = bk(d), q = clamp((t - tp) / .45); s += TF(lerp(G[0], bx, ss(0, .3, q)), lerp(G[1], by + 20, ss(0, .3, q)), 1, grain(lerp(1, .12, eo(q)))); }
  s += TF(HX, HY, HK, hen602(t, { face: -1, peck: d, glow: clamp((t - MK("rpass") + .2) / .5) * (.75 + .25 * Math.sin(t * 5)) }));
  // the riders: on the grain; as her head comes down they hop off in an arc onto the hen's back (clear of the beak before it lands)
  const j = clamp((t - tp + .5) / .65), rx = lerp(G[0], 1300, eio(j)), ry = lerp(G[1] - 70, HY - 335, eio(j)) - 260 * 4 * j * (1 - j);
  s += crew(t, rx, ry, 120, { pp: [[0, "surprised"]], mp: [[0, "surprised"]] });
  return s + sfxWord(t, MK("reats") + .25, 560, 700, "PECK!", { size: 64, d: 1.0, rot: -8 })
    + (t >= t0 + .3 ? TF(330, 300, .62 * spring(t, t0 + .3, .4), linkCard602(t, "wheat")) : "") + linkArrow602(440, 300, 640, { u: clamp((t - MK("rpass") + .1) / .4) })
    + (t >= MK("rhen") - .3 ? TF(760, 300, .62 * spring(t, MK("rhen") - .3, .4), linkCard602(t, "hen")) : ""); }
// 28 WIDE: HEN → EGG → MOMO: the hen, the egg, then Momo at her breakfast table in a round panel at the end of the line (a warm ground)
const momoPanel = (t) => `<g transform="translate(1520 560) scale(.27) translate(-960 -540)">${kitchen(t, [930, 700], 1.6, [960, 640], (W, k) => momoAt(t, W, k, 440, { look: -2 }))}</g>`;
function shotChain(t) { const t0 = gapCut("r104", "r105"), a = clamp((t - MK("rlays") + .1) / .4), b = clamp((t - MK("rmomo") + .3) / .4);
  /* fix pass 12 Dec (audit: a still insert): energy dots run along both arrows, the hen pecks, the egg card rocks, Momo's panel breathes */
  const dots = (x0, x1, ph) => [0, 1].map((i) => { const q = (t * .6 + ph + i / 2) % 1; return `<circle cx="${n2(lerp(x0, x1 - 40, q))}" cy="560" r="${n2(11 * Math.sin(Math.PI * q))}" fill="#FFF6C8" stroke="#E08A00" stroke-width="3"/>`; }).join("");
  return softGround("#FFE9B0", "#FFF6DA", 281) + TF(330, 560 + 5 * Math.sin(t * 1.7), .95, linkCard602(t, "hen")) + linkArrow602(470, 560, 700, { u: a }) + (a >= 1 ? dots(470, 700, 0) : "")
    + (t >= MK("regg") - .2 ? TF(860, 560, .95 * spring(t, MK("regg") - .2, .4), linkCard602(t, "egg"), 5 * Math.sin(t * 2.6)) : "") + linkArrow602(1000, 560, 1230, { u: b }) + (b >= 1 ? dots(1000, 1230, .3) : "")
    + (t >= MK("rmomo") - .2 ? OP(clamp((t - MK("rmomo") + .2) / .3), roundPanel(1520, 560, 270, momoPanel(t), "#FFF1D6", "mp602") + tpill(1520, 890, "MOMO", 40, "#fff", INK602, { w: 700 })) : "")
    + chipA(t, MK("rlays") + .2, 600, 880, "LAYS AN EGG", 44, "#fff", "#8A3A1E"); }
// 29 TWO-SHOT: Basil and Pip on a glowing arrow in the energy stream; the five links pop in a row as Basil counts (SUN, WHEAT, HEN, EGG, MOMO)
const LINKS = [["sun", "rc1"], ["wheat", "rc2"], ["hen", "rc3"], ["egg", "rc4"], ["momo", "rc5", "MOMO"]];   /* fix pass 12 Dec: the MOMO card shows Momo (was a toast) */
function arrowStream(t) { return softGround("#3A2A6A", "#5A3E8A", 291) + streaks518(t, 100, 1000, -1, 18, "#FFE27A", 700)
    + `<path d="M-60 940 H1700" stroke="${INK602}" stroke-width="92" stroke-linecap="round"/><path d="M-60 940 H1700" stroke="${P.sun}" stroke-width="70" stroke-linecap="round"/><path d="M1660 840 L1880 940 L1660 1040Z" fill="${P.sun}" stroke="${INK602}" stroke-width="10" stroke-linejoin="round"/>`; }
function shotCount(t) { let s = arrowStream(t);
  LINKS.forEach(([k, m, lab], i) => { const x = 330 + i * 300; if (t >= MK(m) - .1) s += TF(x, 290, .7 * spring(t, MK(m) - .1, .35), linkCard602(t, k, { lab })); if (i && t >= MK(m) - .1) s += linkArrow602(x - 200, 290, x - 100, { u: 1 }); });
  return s + stageCast("pip", 560, 905, 340, t, { look: 2, shadow: false, noreact: true, poses: [[0, "surprised"]] })
    + stageCast("basil", 1050, 909, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "thinking"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "arms_crossed"]] })
    + say("r106", 1480, 660, t, { maxW: 520 }); }
// 30 MED: the trio wave goodbye from the glowing arrow (2-3 swings); Pip: phew! time to go!
function shotWave(t, o = {}) { const w0 = LA("r107") + .3, base = softGround("#2A1E5A", "#4A3A7A", 311) + streaks518(t, 100, 1000, -1, 18, "#FFE27A", 400);
  if (o.bare) return base;
  return base + `<path d="M200 800 H1600" stroke="${INK602}" stroke-width="80" stroke-linecap="round"/><path d="M200 800 H1600" stroke="${P.sun}" stroke-width="60" stroke-linecap="round"/>`
    + stageCast("pip", 700, 780, 330, t, { look: -2, shadow: false, poses: [[0, "sit"], [LB("r107") + .1, "cheer"]] })
    + stageCast("momo", 1010, 780, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("basil", 1300, 782, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r107", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the dirt path by the big wheat
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return field([960, 560], 1, [960, 560]) + beams(t, .7) + TF(WB602.x, WB602.y, WB602.k, wheat602(t, { lit: .8 }))
    + stageCast("pip", 300, 1065, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 590, 1070, 350, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 900, 1075, 370, t, { poses: [[0, "surprised"]], look: 3 }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the trio on the path in the field, the big wheat at the right */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["wheat-big", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the wheat field: the trio on the dirt path, a big wheat plant at the right, its leaf in the light; Heart: Shrink down, everyone, and ride the energy from the Sun!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into the wheat leaf */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRush(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a wheat leaf` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "light-plank"], scene: "ride", label: "MEDIUM: inside the leaf: the trio on a plank of sunlight sliding in (WHOOSH!); Momo: Ooh! We're riding sunshine into a leaf!", away: 1, render: (t) => shotRush(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["wheat-food"], scene: "ride", label: "WIDE: inside the plant: FOOD chips stream up the stalk into the grains, the grains filling; the riders small on a FOOD chip: FOOD, STORED IN THE GRAINS", away: 1, render: (t) => shotStore(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["hen-peck", "grain"], scene: "ride", label: "WIDE: the riders on a big grain as a hen pecks it up (PECK!): WHEAT → HEN", away: 1, render: (t) => shotPeck(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["chain", "momo-breakfast"], scene: "ride", label: "WIDE: HEN → EGG → MOMO: the hen, the egg, Momo at her breakfast table at the end of the line: LAYS AN EGG", away: 1, render: (t) => shotChain(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["basil", "pip", "links"], scene: "ride", label: "TWO-SHOT: Basil and Pip on a glowing arrow; SUN, WHEAT, HEN, EGG, MOMO pop in a row as Basil counts: Sun, wheat, hen, egg, Momo. Noted.", away: 1, render: (t) => shotCount(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["pip", "momo", "basil", "arrow"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the glowing arrow; Pip: Um... phew! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the field */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the wheat field` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "field-back"], scene: "ride", label: "WIDE: back to size: the trio on the path by the big wheat", render: (t) => shotBackSize(t) + HUD(t) },
];
