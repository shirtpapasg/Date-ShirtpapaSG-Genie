// s2.js: P5 EP4 Explained: ZOOM IN! (Dr Binocs style: the dive onto a chilli flower cut in half on a white tile in the corridor; one part at a
// time, lit, red-traced, labelled: the STIGMA with POLLEN GRAINS on it (pollination, but not the end); the OVARY and its OVULES (through a big
// magnifying-glass lens on a deep blue ground); a pollen grain and an ovule, each in a circle: the MALE and the FEMALE REPRODUCTIVE CELL; Momo:
// how do they meet?; a soft glowing dot travels from a pollen grain on the stigma down the STYLE to one ovule (NO pollen tube drawn);
// FERTILISATION: the two cells fuse (ZING!); Basil: fuse) and THE RIDE TO AN OVULE (The Magic School Bus: the Sparkle Warp shrink onto a pollen
// grain on the stigma; the trio tiny on the grain, the glowing male reproductive cell beside them; down the style (WHOOSH!); the ovary, rows of
// ovules; the male reproductive cell enters one ovule, the two cells fuse (ZING!); more glowing cells reach other ovules, one each (SEED);
// goodbye; the Sparkle Warp POP! back; MARK SENTENCE CARD 1). Camera moves: the two of the episode (the ZOOM IN! dive, the Sparkle Warp shrink in).
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const BLUE53 = "#1F5FD0", BLACK53 = "#2B2147";   // the Activity Book's label colours: blue for the male parts, black for the female parts
const cfTrace = (t, t0, part, x, y, k, d = .8) => t > t0 ? TF(x, y, k, redTrace(cfPartD54(part), clamp((t - t0) / d), 8, k)) : "";
const cfPt = (p, x, y, k) => [x + k * p[0], y + k * p[1]];

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 14 WIDE: the corridor: the chilli plant, and beside it a low stool with the white tile, a flower cut in half on it, the tweezers and the
// magnifying glass; the trio round it
const ZT = { x: 1010, y: 860, w: 230 };
function stoolTile(t) { return `<rect x="${ZT.x - 160}" y="${ZT.y + 40}" width="320" height="28" rx="10" fill="#B9824C" stroke="#5A3A1E" stroke-width="6"/><path d="M${ZT.x - 130} ${ZT.y + 68} L${ZT.x - 150} 1050 M${ZT.x + 130} ${ZT.y + 68} L${ZT.x + 150} 1050" stroke="#8A5A30" stroke-width="18" stroke-linecap="round"/>`
  + TF(ZT.x, ZT.y - 50, ZT.w / 1100, tile53(t) + TF(0, 330, .7, cutFlower54(t))) + TF(ZT.x - 150, ZT.y + 34, .3, tweezers53(), -6) + TF(ZT.x + 140, ZT.y + 26, .3, magnifier53(), -20); }
function zoomSrc(t) { return corW() + plantAt(t, 640, 1000, .72, { pick: 1 }) + stoolTile(t)
  + stageCast("basil", 300, 1062, 360, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 1400, 1070, 340, t, { flip: true, poses: [[0, "thinking"]], look: -4 }) + stageCast("pip", 1680, 1066, 330, t, { flip: true, poses: [[0, "sit"]], look: -4 }); }
const zoomPt = () => [ZT.x, ZT.y - 50];
// the cut flower on its white tile, plain backdrop (o.lit: a part glows; o.glow: the dot down the style; o.fuse)
const CFT = { x: 860, y: 1000, k: 1.05 };
function cutOnTile(t, o = {}) { const { x, y, k } = CFT; return plainBackdrop({ c0: "#FFFBEF", c1: "#EEDDBA" }) + TF(x, 540, 1, tile53(t, { w: 1560, h: 1000 })) + TF(250, 960, .8, tweezers53(), -16) + TF(1560, 920, .7, magnifier53(), -25)
  + TF(x, y, k, cutFlower54(t, o)); }
// 15: the stigma lit, red-traced: STIGMA, POLLEN GRAINS (labels); POLLINATION, but not the end
function shotCutStigma(t) { const { x, y, k } = CFT, a = MK("zstigma") - .2, sg = cfPt(CF54.stig, x, y, k), gr = cfPt(CF54.grains[2], x, y, k);
  return cutOnTile(t, { lit: t > a ? "stigma" : "", glowPart: t > a ? "stigma" : "" }) + cfTrace(t, a, "stigma", x, y, k, .7)
    + partTag(t, a + .2, 360, 330, "STIGMA", "", BLACK53, sg[0] - 52 * k, sg[1], { size: 56 }) + partTag(t, MK("zpollen") + .2, 1240, 260, "POLLEN GRAINS", "", BLUE53, gr[0] + 14, gr[1] - 10, { size: 52 })
    + chip(t, MK("zpoll") - .1, 1400, 600, "POLLINATION", 50, P.sun) + chip(t, MK("zend") - .2, 1400, 720, "...but not the end!", 42, "#fff", P.ink); }
// 16: the ovary cut open, seen through a big magnifying-glass lens on a deep blue ground: OVARY (left), OVULES (right), red traces
const OVC = { x: 860, y: 860, k: 3.6 };
function shotOvaryLens(t) { const { x, y, k } = OVC, a = MK("kwovary") + 2.0, b = MK("kwovule") + 2.0, L = [x, 560, 440];
  return `<rect width="1920" height="1080" fill="#1E2A4A"/><g opacity=".14">${[...Array(7)].map((_, i) => `<circle cx="${160 + i * 280}" cy="${n2(540 + 380 * Math.sin(i * 1.7))}" r="${90 + 40 * (i % 3)}" fill="#fff"/>`).join("")}</g>`
    + `<clipPath id="ovl54"><circle cx="${L[0]}" cy="${L[1]}" r="${L[2]}"/></clipPath><g clip-path="url(#ovl54)"><rect width="1920" height="1080" fill="#FFFDF4"/>${TF(x, y, k, cutFlower54(t, { lit: "ovary", glowPart: t > MK("kwovary") ? "ovary" : "", grains: false }))}${cfTrace(t, a - .4, "ovary", x, y, k, .8)}${cfTrace(t, b - .4, "ovules", x, y, k, .9)}</g>`
    + `<circle cx="${L[0]}" cy="${L[1]}" r="${L[2]}" fill="none" stroke="#2B2147" stroke-width="34"/><circle cx="${L[0]}" cy="${L[1]}" r="${L[2] - 20}" fill="none" stroke="#9FB6D6" stroke-width="6"/><path d="M${L[0] + 320} ${L[1] + 320} L${L[0] + 500} ${L[1] + 500}" stroke="#2B2147" stroke-width="60" stroke-linecap="round"/>`
    + partTag(t, a, 230, 300, "OVARY", "", BLACK53, x - 86 * k, y - 95 * k, { size: 60 }) + partTag(t, b, 1580, 760, "OVULES", "inside the ovary", BLACK53, x + 48 * k, y - 72 * k, { size: 58 }); }
// 17: a pollen grain and an ovule, each in a circle: MALE REPRODUCTIVE CELL (blue), FEMALE REPRODUCTIVE CELL (orange)
function cellsPanel(t, o = {}) { const m = MK("kwmale") - .1, f = MK("kwfemale") - .1;
  let s = plainBackdrop({ c0: "#FFF7E6", c1: "#F2D9A6" });
  for (const [cx, col] of [[500, "#2F5FB0"], [1120, "#B3601A"]]) s += `<g filter="url(#drop)"><circle cx="${cx}" cy="640" r="290" fill="#FFFDF6"/></g><circle cx="${cx}" cy="640" r="290" fill="none" stroke="${col}" stroke-width="12"/>`;
  s += TF(500, 640, 1, grainBig54(210, { halo: t > m ? .9 : .3 })) + TF(1120, 600, 1, ovuleBig54(190));
  if (o.bare) return s;
  const gm = t > m ? `<circle cx="500" cy="640" r="${n2(86 + 6 * Math.sin(t * 5))}" fill="none" stroke="${TRACE_RED}" stroke-width="8"/>` : "", gf = t > f ? `<circle cx="1120" cy="600" r="${n2(80 + 6 * Math.sin(t * 5))}" fill="none" stroke="${TRACE_RED}" stroke-width="8"/>` : "";
  return s + gm + gf + chip(t, LA("z104") - .1, 500, 290, "a POLLEN GRAIN", 44, "#fff", P.ink) + chip(t, MK("kwfemale") - 1.6, 1100, 290, "an OVULE", 44, "#fff", P.ink)
    + chip(t, m + 2.2, 500, 990, "MALE REPRODUCTIVE CELL", 38, "#fff", BLUE54) + chip(t, f + 2.2, 1180, 990, "FEMALE REPRODUCTIVE CELL", 38, "#fff", "#C25A00"); }
// 18: Momo close, the cells blurred behind: so how do they meet?
function shotMomoMeet(t) { return `<g filter="url(#stB6)">${shotOvaryLens(MK("kwovary") + .5)}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".08"/>` + stageCast("momo", 640, 1430, 1170, t, { look: 2, poses: [[0, "thinking"]] }) + say("z105", 1320, 300, t, { maxW: 600 }); }
// 19: the whole cut flower again, on a soft blue ground: a glowing dot from a pollen grain on the stigma down the style to one ovule (no tube)
const GLC = { x: 760, y: 900, k: 1.25 };
function shotGlowPath(t) { const { x, y, k } = GLC, a = LA("z106") - .1, g = eio(clamp((t - a) / 3.6)), st = cfPt([12, -230], x, y, k), ov = cfPt(CF54.target, x, y, k);
  return plainBackdrop({ c0: "#EEF4FF", c1: "#BCD0F0" }) + TF(x, y, k, cutFlower54(t, { lit: "style", glow: g }))
    + partTag(t, MK("zstyle") - .1, 1450, 620, "STYLE", "", BLACK53, st[0] + 14, st[1], { size: 58 }) + chip(t, MK("ztravel") - .2, 1360, 800, "the MALE REPRODUCTIVE CELL travels down", 34, "#fff", BLUE54)
    + (g > .97 ? partTag(t, a + 3.6, 1450, 940, "an OVULE", "", BLACK53, ov[0] + 26, ov[1], { size: 50 }) : ""); }
// 20: the ovule big on a deep plum ground: the male reproductive cell arrives, the two cells fuse (a gentle glow ring): FERTILISATION (ZING!)
function fuseShot(t, t0, o = {}) { const m = clamp((t - t0) / 1.8), f = clamp((t - t0 - 1.8) / 1.6);
  return `<rect width="1920" height="1080" fill="#3A1E4E"/><g opacity=".18">${[...Array(8)].map((_, i) => `<circle cx="${120 + i * 250}" cy="${n2(540 + 400 * Math.sin(i * 2.1))}" r="${60 + 30 * (i % 3)}" fill="#FFD9F2"/>`).join("")}</g>` + TF(o.x || 960, o.y || 560, o.k || 1.25, ovuleBig54(260, { male: m, fuse: f })); }
function shotFuse(t) { const t0 = LA("z107") - .2, z = MK("zfuse");
  return fuseShot(t, t0) + chip(t, t0 + .2, 420, 360, "MALE", 46, "#fff", BLUE54) + chip(t, t0 + .4, 1460, 700, "FEMALE", 46, "#fff", "#C25A00")
    + partTag(t, z + .1, 960, 1000, "FERTILISATION", "the two cells fuse", "#C2410C", 960, 760, { size: 58 }) + sfxWord(t, z - .05, 560, 800, "ZING!", { size: 84, d: 1.4, rot: 8 }); }
// 21: Basil close, the fused ovule behind (blurred): fuse, they join into one
function shotBasilFuse(t) { return `<g filter="url(#stB6)">${fuseShot(t, -99, { x: 1300, k: 1.0 })}</g><rect width="1920" height="1080" fill="#FFF8EC" opacity=".15"/>` + stageCast("basil", 640, 1430, 1150, t, { look: 2, poses: [[0, "pointing"], [MK("zjoin") + .3, "laughing"]], achieved: true }) + say("z108", 1340, 300, t, { maxW: 600 }); }
const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio round the stool, the cut flower on its white tile; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "tile"], scene: "zoom", label: "WIDE: the corridor: the chilli plant and a stool with a white tile, a chilli flower cut in half on it; the trio round it; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the cut flower */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["cut-flower"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the chilli flower cut in half on the white tile",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), cutOnTile(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["cut-flower-stigma"], scene: "zoom", label: "INSERT: the cut flower on a plain backdrop: the stigma lit, pollen grains on it (red trace; STIGMA, POLLEN GRAINS labels; POLLINATION)", render: (t) => shotCutStigma(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["ovary-ovules"], scene: "zoom", label: "INSERT: the ovary cut open, through a big magnifying-glass lens on a deep blue ground: OVARY, OVULES (labels, red traces)", render: (t) => shotOvaryLens(t) + HUD(t) },
  { t0: gapCut("z103", "z104", .9), kind: "INS", subj: ["cells"], scene: "zoom", label: "INSERT: a pollen grain and an ovule, each in a circle: MALE REPRODUCTIVE CELL, FEMALE REPRODUCTIVE CELL", render: (t) => cellsPanel(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: so how do they meet?", render: (t) => shotMomoMeet(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["glow-style"], scene: "zoom", label: "INSERT: a soft glowing dot moves from a pollen grain on the stigma down the style to one ovule (no tube drawn); STYLE", render: (t) => shotGlowPath(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["fuse"], scene: "zoom", label: "INSERT: the two cells fuse in the ovule: a gentle glow ring; FERTILISATION (ZING!)", render: (t) => shotFuse(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: fuse, they join into one. Neat.", render: (t) => shotBasilFuse(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 22 WIDE: the cut flower big on its tile; the trio small at the tile's foot, looking up at the stigma (Heart: shrink down and ride!)
const RC22 = { x: 760, y: 1000, k: 1.0 };
function shotRideWide(t) { const { x, y, k } = RC22; return plainBackdrop({ c0: "#FFFBEF", c1: "#EEDDBA" }) + TF(960, 640, 1, tile53(t, { w: 1800, h: 900 })) + TF(x, y, k, cutFlower54(t))
  + stageCast("pip", 1180, 1000, 230, t, { poses: [[0, "thinking"]], look: -3, flip: true }) + stageCast("momo", 1420, 1004, 240, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1660, 1002, 240, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const ridePt = () => cfPt(CF54.grains[2], RC22.x, RC22.y, RC22.k);
// 23 MED: the trio tiny on a pollen grain on the stigma (a big yellow grain as the ground, sticky green stigma round it), the glowing male cell beside them
function grainTop(t) { let s = `<rect width="1920" height="1080" fill="#E6F4D2"/><g filter="url(#stB8)"><ellipse cx="300" cy="200" rx="500" ry="200" fill="#C9E87A"/><ellipse cx="1600" cy="180" rx="520" ry="210" fill="#B8DC7A"/></g>`;
  for (const [cx, cy, r] of [[180, 1150, 420], [1760, 1180, 440]]) s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#e53Stig)" stroke="#4E7A1C" stroke-width="10"/>`;
  s += TF(960, 1780, 1, grain53(1000, { seed: 4 })) + [[260, 700, 90], [1640, 690, 100]].map(([x, y, r]) => TF(x, y, 1, grain53(r, { seed: x }))).join("");
  return s; }
function shotOnGrain(t) { const bob = 10 * Math.sin(t * 3);
  return grainTop(t) + TF(1380, 560 + bob, 1, maleCell54(70)) + stageCast("pip", 640, 820, 300, t, { poses: [[0, "thinking"]], look: 2 }) + stageCast("momo", 900, 806, 310, t, { poses: [[0, "surprised"]], look: 2 })
    + stageCast("basil", 1140, 812, 310, t, { poses: [[0, "pointing"]], look: 2 }) + chip(t, SCN.ride.t0 + 3, 1380, 360, "MALE REPRODUCTIVE CELL", 34, "#fff", BLUE54); }
// 24 WIDE: down the style: pale green tissue walls rushing up, a soft golden glow down the middle (no tube), the trio gliding down behind the glowing cell
function styleDown(t) { let s = `<rect width="1920" height="1080" fill="#F4FBE8"/>`, sc = (t * 900) % 120;
  for (const [x0, x1] of [[0, 640], [1280, 1920]]) for (let r = -1; r < 11; r++) for (let c = 0; c < 6; c++) { const w = (x1 - x0) / 5, x = x0 + c * w - (r % 2) * w / 2, y = r * 120 - sc + 60;
    s += `<rect x="${n2(x + 6)}" y="${n2(y + 6)}" width="${n2(w - 12)}" height="108" rx="26" fill="url(#e54Tissue)" stroke="#9CC46A" stroke-width="5"/>`; }
  s += `<rect x="640" y="0" width="640" height="1080" fill="#FFFBEA" opacity=".85"/><rect x="900" y="0" width="120" height="1080" fill="#FFE9A8" opacity=".55"/>`;
  for (let i = 0; i < 10; i++) { const y = (i * 130 - t * 1300) % 1300 + 1300; s += `<path d="M${n2(680 + (i % 4) * 160)} ${n2(y % 1300 - 100)} v160" stroke="#C9DDA8" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }
  return s; }
function shotStyle(t) { const w = 14 * Math.sin(t * 4);
  return styleDown(t) + TF(960, 860 + w * .5, 1, maleCell54(56)) + stageCast("momo", 820 + w, 640, 260, t, { poses: [[0, "surprised"]], shadow: false }) + stageCast("pip", 1080 - w, 520, 250, t, { flip: true, poses: [[0, "surprised"]], shadow: false })
    + stageCast("basil", 940, 380 + w, 255, t, { poses: [[0, "surprised"]], shadow: false }) + chip(t, LA("r103") + .2, 330, 540, "THE STYLE", 50, "#fff", BLACK53) + sfxWord(t, LA("r103") - .05, 1340, 760, "WHOOSH!", { size: 76, d: 1.6, rot: -6 }); }
// 25 TWO: Momo and Basil inside the ovary: its pale wall round them, rows of big cream ovules on the middle column
// o.c: the room's colours [ground, room, its edge, the middle column, the floor] (the video's hold check: the ride's ovary shots need different looks)
function ovaryRoom(t, o = {}) { const [c0, c1, c2, c3, c4] = o.c || ["#DDF0C2", "#F4FBE6", "#8AB45A", "#CFE6A0", "#C9E39A"]; let s = `<rect width="1920" height="1080" fill="${c0}"/><ellipse cx="960" cy="540" rx="1100" ry="760" fill="${c1}" stroke="${c2}" stroke-width="30"/><rect x="900" y="-40" width="120" height="1160" rx="50" fill="${c3}" stroke="${c2}" stroke-width="8"/>`;
  const OV = o.ov || [[700, 180], [700, 470], [1220, 180], [1220, 470], [470, 330], [1450, 330], [470, 620], [1450, 620]];
  OV.forEach(([x, y], i) => { const lf = o.fert ? o.fert(i) : 0; s += `<path d="M${x < 960 ? 900 : 1020} ${y} L${x} ${y}" stroke="#B7C98A" stroke-width="10"/>` + TF(x, y, .42, ovuleBig54(200, { fuse: lf }), x < 960 ? 90 : -90); });
  return s + `<path d="M0 900 Q960 840 1920 900 V1080 H0Z" fill="${c4}" stroke="${c2}" stroke-width="8"/>`; }
function shotOvaryIn(t) { return ovaryRoom(t) + stageCast("momo", 560, 1000, 380, t, { poses: [[0, "surprised"], [MK("rovules") - .2, "pointing"]], look: 3 }) + stageCast("basil", 1380, 1004, 390, t, { flip: true, poses: [[0, "surprised"]], look: -3 })
  + chip(t, MK("rovary") - .1, 960, 760, "THE OVARY", 50, "#fff", BLACK53) + say("r104", 1500, 760, t, { maxW: 520 }); }
// 26 WIDE: one ovule big at the right: the male reproductive cell enters it, the two cells fuse (a gentle glow ring, ZING!); the trio small at the left
function shotFuseRide(t) { const t0 = LA("r105") + .6;
  return ovaryRoom(t, { ov: [[470, 330], [470, 620]], c: ["#2E1640", "#4A2862", "#B98AD0", "#6A4A86", "#5A3A78"] }) + TF(1260, 470, 1.05, ovuleBig54(300, { male: clamp((t - t0) / 1.8), fuse: clamp((t - MK("rfuse") + .3) / 1.6) }))
    + stageCast("pip", 260, 1000, 240, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 480, 1004, 250, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 700, 1002, 250, t, { poses: [[0, "pointing"]], look: 3 })
    + chip(t, MK("rholds") - .1, 520, 160, "FEMALE REPRODUCTIVE CELL", 34, "#fff", "#C25A00") + sfxWord(t, MK("rfuse") + .3, 1440, 860, "ZING!", { size: 78, d: 1.4, rot: -8 }) + chip(t, MK("rfert") - .1, 1260, 1000, "FERTILISATION!", 48, P.sun); }
// 27 WIDE: more glowing cells reach the other ovules, one each; each fertilised ovule glows (one ovule, one seed)
function shotMoreOvules(t) { const t0 = LA("r106") - .2, arr = (i) => t0 + .3 + i * .45;
  const OV = [[470, 330], [700, 200], [700, 470], [470, 620], [1220, 560], [1220, 760], [1450, 620], [1450, 800]];
  let s = ovaryRoom(t, { ov: OV, fert: (i) => clamp((t - arr(i) - 1.0) / 1.2), c: ["#12321E", "#1F4A2C", "#6FB04A", "#2E6A3A", "#2A5A34"] });
  OV.forEach(([x, y], i) => { const u = clamp((t - arr(i)) / 1.0); if (u <= 0 || u >= 1) return; s += TF(lerp(960, x, eo(u)), lerp(-60, y, eo(u)), 1, maleCell54(22)); });
  return s + chip(t, MK("revery") - .1, 640, 820, "ONE OVULE, ONE FERTILISATION", 44, "#fff", P.ink) + chip(t, MK("kwseed") + 2.2, 640, 960, "each becomes a SEED", 46, P.sun); }
// 28 MED: the trio wave goodbye to the ovules
function rideBye(t, o = {}) { const w0 = LA("r107");
  return ovaryRoom(t, { fert: () => 1 }) + stageCast("momo", 560, 1010, 380, t, { poses: [[0, "sit"], ...waveOnce(w0 + .1)], look: 2 })
    + stageCast("pip", 960, 1000, 360, t, { poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + stageCast("basil", 1360, 1010, 380, t, { flip: true, poses: [[0, "sit"]], look: -2 }); }
// back to size: the trio in the corridor beside the chilli plant (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return corW() + plantAt(t, 980, 1000, .72, { pick: 1 }) + stageCast("pip", 400, 1066, 340, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 680, 1070, 350, t, { poses: [[0, "sit"]], look: 3 })
    + stageCast("basil", 1420, 1062, 360, t, { flip: true, poses: [[0, "sit"]], look: -3, jump: [[a + .1, 16]] }); }
const SH_RIDE = () => [
  /* 22 WIDE (the ride opens on its wide): the cut flower big, the trio small at the tile's foot */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "cut-flower-big"], scene: "ride", label: "WIDE: the cut flower big on its tile; the trio small at its foot (Heart: shrink down and ride with a male reproductive cell!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio onto a pollen grain on the stigma */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotOnGrain, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto a pollen grain on the stigma` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "basil", "momo", "grain-top"], scene: "ride", label: "MEDIUM: the trio tiny on a pollen grain on the stigma, the glowing male reproductive cell beside them", away: 1, render: (t) => shotOnGrain(t) + say("r102", 640, 300, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["style-down", "momo", "pip", "basil"], scene: "ride", label: "WIDE: the trio glide down the style behind the glowing cell (a soft glow path, no tube drawn) (WHOOSH!)", away: 1, render: (t) => shotStyle(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil", "ovary-in"], scene: "ride", label: "TWO-SHOT: Momo and Basil inside the ovary, rows of ovules round them", away: 1, render: (t) => shotOvaryIn(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["ovule-fuse", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the male reproductive cell enters one ovule; the two cells fuse; a gentle glow ring (ZING!)", away: 1, render: (t) => shotFuseRide(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["ovules-all"], scene: "ride", label: "WIDE: more glowing cells arrive at the other ovules, one each (SEED)", render: (t) => shotMoreOvules(t) + HUD(t) },
  { t0: gapCut("r106", "r107", .9), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the ovules", away: 1, render: (t) => rideBye(t) + say("r107", 1500, 330, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the corridor */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [960, 960], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the corridor` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "corridor-back"], scene: "ride", label: "WIDE: back to size: the trio in the corridor beside the chilli plant", render: (t) => shotBack(t) + HUD(t) },
];
