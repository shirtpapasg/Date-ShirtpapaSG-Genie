// s2.js: P5 EP20 Explained: ZOOM IN! (the body outline and the tembusu side by side: both transport SUBSTANCES such as FOOD and WATER TO ALL
// PARTS (SUBSTANCES pops); the trio by a potted sapling on the stage, ZOOM IN! (the dive onto a twig, MOVE 1); the twig cut across: the ring
// of SEPARATE TUBES, blue WATER-CARRYING TUBES and orange FOOD-CARRYING TUBES (SEPARATE TUBES pops); Momo: one kind for water, one for food!;
// a wrist, one blood vessel under the skin lit (BLOOD VESSELS pops); one blood vessel cut away: DIGESTED FOOD, WATER, OXYGEN and CARBON
// DIOXIDE riding together in the red blood) and THE RIDE (the Flow Rush shrink into a blood vessel at the wrist (MOVE 2, tint blood); the
// trio on a red drop among the riders (SPLOOSH!; Basil: crowded in here); THUMP! the heart pumps, the blood surges (a small map: YOU ARE
// HERE); Pip and Momo: a push with every beat!; the blood vessels branching on to every part and back to the heart (WHOOSH!); Momo: time to
// go! (they wave); the Flow Rush POP! back to the stage). Camera moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems
const TRT = "blood";  // its tint: "blood" (EP19's precedent: the ride is inside a blood vessel)
const B2S = (B, x, y) => [B.x + x * B.k, B.y + y * B.k];   // a body point -> the screen

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// v2 SOCRATIC (20 Dec 2026): every buddy line shows that buddy (a host at the side of an insert, or a close-up with a round picture of what
// they notice, s1.js cuWith) with a moving mouth; the textbook words pop only when Heart names them (SUBSTANCES z101e, SEPARATE TUBES z104c,
// BLOOD VESSELS z105e).
// 15 INSERT: a warm cream ground: the body outline (left) and the tembusu cut away (right). o.st: 0 look at both (all faint: WHAT TRAVELS
// INSIDE?); 1 Momo spots the food (the orange food dots light in the tree: FOOD TOO!); 2 Pip: food and water to all parts; 3 Heart names
// SUBSTANCES (no host)
const BZ = { x: 560, y: 990, k: .8 }, TZ = { x: 1260, y: 960, H: 600 };
function shotBoth(t, o = {}) { const st = o.bare ? 3 : (o.st === undefined ? 3 : o.st), w = st === 0 ? 0 : 1, f = st === 0 ? 0 : st === 1 ? clamp((t - MK("zfood") + .3) / .6) : 1;
  const s = softGround("#FFF1DE", "#FFFFFF", 151) + TF(BZ.x, BZ.y, BZ.k, body519(t, { dim: st === 0 ? .5 : .15, lit: { heart: 1, vessels: st === 0 ? .2 : 1 }, flow: w }))
    + TF(TZ.x, TZ.y, 1, tembusu520(t, { H: TZ.H, see: 1, water: st === 0 ? .3 : 1, food: f, foodA: st === 0 ? .4 : .4 + .6 * f }));
  if (o.bare) return s;
  if (st === 0) return s + TF(930, 140, spring(t, MK("zboth") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "WHAT TRAVELS INSIDE?", 48, P.sun, P.ink, { w: 700 })) + NOTSCALE520();
  const fx = TZ.x - TZ.H * .1, fy = TZ.y - TZ.H * .62;
  let x = (st === 1 ? LAB(redTrace(ringTrace(fx + 6, fy + 40, 110), clamp((t - MK("zfood") + .1) / .5), 8)) + chipA(t, MK("zfood") - .1, 930, 600, "FOOD TOO!", 52, "#fff", FOOD515.dk)
      + host("momo", 170, 1080, 380, t, "z101c", "surprised", "pointing") : "")
    + (st >= 2 ? chipA(t, st === 2 ? MK("zfood") - 9 : -1, 930, 700, "FOOD AND WATER", 44, "#fff", "#2F5F88") + chipA(t, st === 2 ? MK("zall") - .1 : -1, 930, 820, "TO ALL PARTS", 44, "#fff", "#2E7A28") : "")
    + (st === 2 ? host("pip", 170, 1080, 360, t, "z101d", "thinking", "cheer") : "");
  return s + x + NOTSCALE520(); }
// a sapling that grows in the round panel (Momo: to stay alive and grow!)
const growPic = (t, px, py, r) => { const g = .55 + .45 * clamp((t - MK("zalive") + .2) / 1.6), k = r / 330 * g;
  return picBg("#E9F7E1")(t, px, py, r) + `<rect x="${px - r}" y="${py + r * .62}" width="${2 * r}" height="${r}" fill="#8FC76A"/>` + TF(px, py + r * .66, k, sapling520(t))
    + [0, 1, 2, 3].map((i) => OP(clamp((t - MK("zalive")) / .4) * (.5 + .5 * Math.sin(t * 4 + i)), `<path d="M${n2(px + (i - 1.5) * r * .4)} ${n2(py - r * .5 - 10 * Math.sin(t * 3 + i))} l10 -26 l10 26 l-10 26Z" fill="${P.sun}"/>`)).join(""); };
// a drinking straw seen end-on (Pip: one big tube, like a straw?)
const strawPic = (t, px, py, r) => picBg("#FFF8EA")(t, px, py, r) + `<g transform="translate(${px} ${py}) rotate(-18)"><rect x="-70" y="-20" width="140" height="${n2(r * 1.4)}" fill="#F2F2F2" stroke="${INK520}" stroke-width="7"/>`
  + [0, 1, 2, 3, 4].map((i) => `<path d="M-70 ${n2(30 + i * 70)} L70 ${n2(-10 + i * 70)}" stroke="#E2483D" stroke-width="18"/>`).join("") + `<ellipse cx="0" cy="-20" rx="70" ry="30" fill="#F2F2F2" stroke="${INK520}" stroke-width="7"/><ellipse cx="0" cy="-20" rx="52" ry="20" fill="#5A5470"/></g>`;
// one long water-carrying tube: water drops and white mineral-salt specks rising together (Pip: mineral salts go up with the water)
const saltPic = (t, px, py, r) => { let s = picBg("#EAF6E4")(t, px, py, r) + `<rect x="${px - 70}" y="${py - r}" width="140" height="${2 * r}" fill="#CFE9FF" stroke="${WAT515.dk}" stroke-width="8"/>`;
  for (let i = 0; i < 6; i++) { const u = (i / 6 + t * .22) % 1, y = py + r - u * 2 * r; s += wdrop515(px - 25, y, 16) + `<rect x="${px + 18}" y="${n2(y - 40)}" width="18" height="18" fill="#fff" stroke="#8E86A8" stroke-width="3" transform="rotate(45 ${px + 27} ${n2(y - 31)})"/>`; }
  return s + `<path d="M${px + 110} ${py + 80} V${py - 80} M${px + 80} ${py - 50} L${px + 110} ${py - 84} L${px + 140} ${py - 50}" stroke="${WAT515.dk}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`; };
// 16 WIDE: the stage: a potted sapling on a stand at the right; the trio at the left; Heart: ZOOM IN!
const SAP = { x: 1150, y: 1040, k: 1.3 };
function shotSapWide(t, o = {}) { const s = bg("daystage") + `<rect x="${SAP.x - 220}" y="${SAP.y - 6}" width="440" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(SAP.x, SAP.y - 6, SAP.k, sapling520(t));
  if (o.bare) return s;
  return s + stageCast("pip", 210, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 500, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 800, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }); }
const zoomPt = () => [SAP.x + TWIG520[0] * SAP.k, SAP.y - 6 + TWIG520[1] * SAP.k];
// 17 INSERT: the twig cut across on a sky-blue ground: the ring of tube bundles (blue water-carrying, orange food-carrying). o.v: 0 what do
// you see?; 1 Basil (host) sees two kinds: BLUE, ORANGE; 2 WHY TWO KINDS?; 3 Heart names them (WATER-CARRYING TUBES, FOOD-CARRYING TUBES)
const TC = { x: 560, y: 640, r: 300 };
const bundlePt = (i, f = .66) => { const a = (i * 45 + 22.5) * Math.PI / 180; return [TC.x + Math.sin(a) * TC.r * f, TC.y - Math.cos(a) * TC.r * f]; };
function shotTwig(t, o = {}) { const s = softGround("#E4F1FF", "#FFFFFF", 171) + TF(TC.x, TC.y, 1 + .015 * Math.sin(t * 2.2), twigCut520(t, TC.r, {}));
  if (o.bare) return s; const v = o.v === undefined ? 3 : o.v, [bx, by] = bundlePt(2), [wx, wy] = bundlePt(2, .58), [fx, fy] = bundlePt(3, .78);
  // a magnifier sweep: a soft light ring circling the cut face (the micro view comes alive)
  const sw = (t * .7) % 1, [mx, my] = bundlePt(sw * 8, .66), glint = glow519(mx, my, 90, .55);
  if (v === 0) return s + glint + TF(1340, 400, spring(t, MK("zcut") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "WHAT DO YOU SEE?", 50, P.sun, P.ink, { w: 700 })) + sfxWord(t, SCN.zoom.t0 > 0 ? MK("move") + .75 : 0, 1300, 900, "SNIP!", { size: 70, d: 1.0, rot: 8 });
  if (v === 1) return s + LAB(redTrace(ringTrace(bx, by, 70), clamp((t - MK("zblue") + .3) / .5), 8))
    + chipA(t, MK("zblue") - .1, 1290, 560, "BLUE", 50, "#fff", WAT515.dk) + leadA(t, MK("zblue") - .1, 1160, 572, wx + 18, wy)
    + chipA(t, MK("zorange") - .1, 1290, 700, "ORANGE", 50, "#fff", FOOD515.dk) + leadA(t, MK("zorange") - .1, 1130, 712, fx + 22, fy + 8)
    + chipA(t, LB("z103c") - .4, 1290, 840, "TWO KINDS!", 46, P.sun) + host("basil", 1720, 1080, 380, t, "z103c", "thinking", "pointing", { flip: true });
  if (v === 2) return s + glint + LAB(redTrace(ringTrace(bx, by, 70), 1, 8)) + chipA(t, -1, 1290, 560, "BLUE", 50, "#fff", WAT515.dk) + chipA(t, -1, 1290, 700, "ORANGE", 50, "#fff", FOOD515.dk)
    + TF(1290, 860, spring(t, MK("ztwo") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "WHY TWO KINDS?", 48, P.sun, P.ink, { w: 700 }));
  return s + LAB(redTrace(ringTrace(bx, by, 70), clamp((t - MK("kwsep") - 2.6) / .6), 8))
    + chipA(t, MK("zwat") - .1, 1290, 600, "WATER-CARRYING TUBES", 42, "#fff", WAT515.dk) + leadA(t, MK("zwat") - .1, 1000, 612, wx + 18, wy)
    + chipA(t, MK("zfoodt") - .1, 1290, 740, "FOOD-CARRYING TUBES", 42, "#fff", FOOD515.dk) + leadA(t, MK("zfoodt") - .1, 1030, 752, fx + 22, fy + 8); }
// 18 CLOSE-UP: Momo (delighted: to keep things apart! water in one kind, food in the other!), the twig section in a round panel beside her
function shotMomoTubes(t) { return softGround("#0F4A5A", "#1E6A7A", 181) + roundPanel(1270, 640, 270, `<rect x="990" y="360" width="560" height="560" fill="#E4F1FF"/>` + TF(1270, 640, 1, stemCut515(t, 220, {})), "#E4F1FF", "mt520")
    + chipA(t, MK("zwater") - .1, 1100, 960, "WATER", 44, "#fff", WAT515.dk) + chipA(t, MK("zfood2") - .1, 1440, 960, "FOOD", 44, "#fff", FOOD515.dk) + chipS(t, LA("z104") + .3, 1270, 300, "KEEP THINGS APART!", 44)
    + stageCast("momo", 560, 1420, 1150, t, { look: 2, poses: act("z104", "surprised", "cheer") }) + say("z104", 1000, 170, t, { maxW: 600 }); }
// 19 INSERT: a wrist on a warm sand ground: one blood vessel under the skin. o.v: 0 look at this wrist (faint: WHAT CARRIES SUBSTANCES?);
// 1 Momo (host): our tubes carry blood (the vessel lights: BLOOD!); 2 Heart names BLOOD VESSELS
const WR = { x: 820, y: 560 };
function shotWrist(t, o = {}) { const v = o.v === undefined ? 2 : o.v, L = v === 0 ? .15 : v === 1 ? clamp((t - MK("zblood0") + .3) / .6) : 1;
  const s = softGround("#FFF0D8", "#FFFFFF", 191) + TF(WR.x, WR.y, 1, wrist520(t, { lit: L }));
  if (v === 0) return s + TF(1000, 880, spring(t, MK("zwrist") - .1, .4) * (1 + .04 * Math.sin(t * 4.5)), tpill(0, 0, "WHAT CARRIES SUBSTANCES?", 46, P.sun, P.ink, { w: 700 })) + youPill(1000, 980, 1.0);
  if (v === 1) return s + chipA(t, MK("zblood0") - .1, 560, 840, "BLOOD!", 52, "#fff", RED519) + leadA(t, MK("zblood0") - .1, 560, 806, WR.x - 300, WR.y + 22)
    + host("momo", 1720, 1080, 380, t, "z105c", "surprised", "pointing", { flip: true });
  return s + chipA(t, MK("kwbv") + 2.55, 560, 840, "BLOOD VESSELS", 48, "#fff", RED519) + leadA(t, MK("kwbv") + 2.55, 560, 806, WR.x - 300, WR.y + 22); }
// 20 INSERT: one blood vessel cut away on a pale pink ground: the red blood flowing. o.v: 0 what rides in the blood? (Momo, host, reads the
// riders as they hop in: DIGESTED FOOD, WATER, OXYGEN, CARBON DIOXIDE); 2 Pip (host): many substances at once
function shotRiders(t, o = {}) { const v = o.v || 0, a = (mk) => v === 2 ? 1 : clamp((t - MK(mk) + .2) / .3);
  const s = softGround("#FFEAF0", "#FFFFFF", 201) + TF(860, 520, 1, vesselCut519(t, 1500, 320, {}))
    + riders519([["DIGESTED FOOD", a("zdf"), 18 * Math.sin(t * 2)], ["WATER", a("zwa"), 18 * Math.sin(t * 2 + 1)], ["OXYGEN", a("zox"), 18 * Math.sin(t * 2 + 2)], ["CARBON DIOXIDE", a("zco"), 18 * Math.sin(t * 2 + 3)]], 860, 520, 34, 16);
  if (v === 0) return s + TF(860, 150, spring(t, MK("zblood") - .1, .4), tpill(0, 0, "WHAT RIDES IN THE BLOOD?", 46, P.sun, P.ink, { w: 700 }))
    + host("momo", 1730, 1080, 360, t, "z106b", "thinking", "cheer", { flip: true });
  return s + chipA(t, -1, 860, 840, "ALL IN THE BLOOD", 48, "#fff", RED519) + chipA(t, MK("zmany") - .1, 860, 960, "MANY SUBSTANCES AT ONCE", 42, P.sun)
    + host("pip", 1730, 1080, 360, t, "z106e", "thinking", "cheer", { flip: true }); }
const ZS = (t0, kind, subj, label, render, away = 1) => ({ t0, kind, subj, scene: "zoom", label, away, render: (t) => render(t) + HUD(t) });
const SH_ZOOM = () => [
  /* 15 INSERT (the zoom opens on its full-frame insert): the body outline and the tembusu side by side, faint: what travels inside? */
  ZS(SCN.zoom.t0, "INS", ["body-and-tree"], "INSERT: the body outline and the tembusu cut away, faint: Heart: Look at both. What travels inside them?", (t) => shotBoth(t, { st: 0 }), 0),
  ZS(gapCut("z101", "z101b"), "CU", ["basil", "tree-water"], "CLOSE-UP: Basil (the tembusu cut away in a round panel, only the blue water lit): In the plant? Only water. Obviously.",
    (t) => cuWith(t, "basil", "z101b", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 141, pic: treePic({ see: 1, water: 1, foodA: .15 }), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("zonly") - .1, px, py + r + 50, "ONLY WATER?", 44, "#fff", "#8E86A8") })),
  ZS(gapCut("z101b", "z101c"), "INS", ["body-and-tree", "momo"], "INSERT: the two again: orange food dots light up in the tree, ringed in red; Momo (host): Ooh! Look again! Food travels too, in both!: FOOD TOO!", (t) => shotBoth(t, { st: 1 }), 0),
  ZS(gapCut("z101c", "z101d"), "CU", ["pip", "body-and-tree"], "CLOSE-UP: Pip (the tembusu and the body side by side in a round panel, all lit): Um... so both carry food and water to all parts.: FOOD AND WATER, TO ALL PARTS",
    (t) => cuWith(t, "pip", "z101d", { g0: "#2A3A6A", g1: "#3E4E8E", seed: 143, pic: bothPic(), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, LA("z101d") + .3, px, py - r - 50, "FOOD AND WATER", 42, "#fff", "#2F5F88") + chipS(t, MK("zall") - .1, px, py + r + 50, "TO ALL PARTS", 44, "#fff", "#2E7A28") }), 0),
  ZS(gapCut("z101d", "z101e"), "INS", ["body-and-tree"], "INSERT: the two, all lit: FOOD AND WATER, TO ALL PARTS (SUBSTANCES pops as Heart names it)", (t) => shotBoth(t, { st: 3 }), 0),
  ZS(kwCut("z101e", "z102", "kwsub"), "CU", ["momo", "sapling-grows"], "CLOSE-UP: Momo (a sapling growing in a round panel): Heart: Why do all parts need them?; Momo: Ooh! To stay alive and grow!",
    (t) => cuWith(t, "momo", "z102b", { g0: "#1E5A3A", g1: "#2E7A54", seed: 145, pic: growPic, pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zwhy") - .1, px, py - r - 50, "WHY?", 52) + chipS(t, MK("zalive") - .1, px, py + r + 50, "TO STAY ALIVE AND GROW!", 38, "#fff", "#2E7A28") })),
  ZS(gapCut("z102b", "z102c"), "CU", ["basil", "body-flow"], "CLOSE-UP: Basil (the body outline in a round panel, the blood flowing to every part): Hmm. So every part gets what it needs. Noted.",
    (t) => cuWith(t, "basil", "z102c", { side: "R", g0: "#2A3A6A", g1: "#3E4E8E", seed: 147, pic: bodyPic({ dim: .2, lit: { heart: 1, vessels: 1 }, flow: 1 }), pre: "thinking", post: "arms_crossed", cx: 1270,
      over: (t, px, py, r) => chipS(t, MK("zneeds") - .1, px, py + r + 50, "EVERY PART GETS WHAT IT NEEDS", 34, "#fff", "#2F5F88") })),
  /* 16 WIDE: the trio beside a potted sapling on the stage; Heart: ZOOM IN! */
  { t0: gapCut("z102c", "z102d"), kind: "WIDE", subj: ["pip", "momo", "basil", "sapling"], scene: "zoom", label: "WIDE: the trio beside a potted sapling on the stage; Heart: How does a plant carry them? Look at this twig. ZOOM IN!", render: (t) => shotSapWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto a twig */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["twig"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto a twig of the sapling",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, shotSapWide(t, { bare: 1 }), shotTwig(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  ZS(MK("move") + .7, "INS", ["twig-cut"], "INSERT: the twig cut across (a light sweeps round the ring of tube bundles): WHAT DO YOU SEE?", (t) => shotTwig(t, { v: 0 })),
  ZS(gapCut("z103", "z103b"), "CU", ["pip", "straw"], "CLOSE-UP: Pip (a drinking straw end-on in a round panel): Um... one big tube, like a straw?",
    (t) => cuWith(t, "pip", "z103b", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 151, pic: strawPic, pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("zstraw") - .1, px, py + r + 50, "ONE BIG TUBE?", 46, "#fff", "#8E86A8") })),
  ZS(gapCut("z103b", "z103c"), "INS", ["twig-kinds", "basil"], "INSERT: the twig section, a bundle ringed in red; Basil (host): Hmm. Not one tube. Two kinds: blue ones and orange ones.: BLUE, ORANGE, TWO KINDS!", (t) => shotTwig(t, { v: 1 })),
  ZS(gapCut("z103c", "z103d"), "INS", ["twig-why"], "INSERT: the twig section: WHY TWO KINDS?", (t) => shotTwig(t, { v: 2 })),
  ZS(gapCut("z103d", "z104"), "CU", ["momo", "twig-section"], "CLOSE-UP: Momo: Ooh! To keep things apart! Water in one kind, food in the other! (the twig section in a round panel: WATER, FOOD)", (t) => shotMomoTubes(t)),
  ZS(gapCut("z104", "z104b"), "CU", ["pip", "salts"], "CLOSE-UP: Pip (a water-carrying tube in a round panel: water drops and mineral-salt specks rising together): Um... and mineral salts go up with the water.",
    (t) => cuWith(t, "pip", "z104b", { side: "R", g0: "#1E3A6A", g1: "#2E4E8E", seed: 153, pic: saltPic, pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zsalts") - .1, px, py + r + 50, "MINERAL SALTS TOO!", 42, "#fff", WAT515.dk) })),
  ZS(gapCut("z104b", "z104c"), "INS", ["twig-tubes"], "INSERT: the twig section: WATER-CARRYING TUBES (blue) and FOOD-CARRYING TUBES (orange) (SEPARATE TUBES pops as Heart names them)", (t) => shotTwig(t, { v: 3 }), 0),
  ZS(kwCut("z104c", "z104d", "kwsep"), "CU", ["momo", "tree-tubes"], "CLOSE-UP: Momo (the tembusu cut away in a round panel, both tubes flowing): Ooh! Pip's tembusu has them too, all the way up!",
    (t) => cuWith(t, "momo", "z104d", { side: "R", g0: "#2A4A3A", g1: "#3E6A54", seed: 155, pic: treePic({ see: 1, water: 1, food: 1 }), pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("ztemb") - .1, px, py + r + 50, "ALL THE WAY UP!", 44) })),
  ZS(gapCut("z104d", "z105"), "INS", ["wrist"], "INSERT: a wrist, the blood vessel faint: WHAT CARRIES SUBSTANCES? YOU", (t) => shotWrist(t, { v: 0 })),
  ZS(gapCut("z105", "z105b"), "CU", ["basil", "twig-section"], "CLOSE-UP: Basil (the twig section in a round panel): Same as the twig. A food tube and a water tube. Obviously.",
    (t) => cuWith(t, "basil", "z105b", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 157, pic: twigPic({}), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("zsame") - .1, px, py + r + 50, "A FOOD TUBE AND A WATER TUBE?", 34, "#fff", "#8E86A8") })),
  ZS(gapCut("z105b", "z105c"), "INS", ["wrist-blood", "momo"], "INSERT: the wrist: the blood vessel lights up red, the blood flowing; Momo (host): Ooh! But our tubes carry blood. Look at your wrist!: BLOOD!", (t) => shotWrist(t, { v: 1 })),
  ZS(gapCut("z105c", "z105d"), "CU", ["pip", "vessel"], "CLOSE-UP: Pip (a blood vessel cut away in a round panel, the blood flowing): Um... so ours are blood tubes?",
    (t) => cuWith(t, "pip", "z105d", { side: "R", g0: "#5A1A2A", g1: "#7A2E3E", seed: 159, pic: vesPic(null), pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("zbt") - .1, px, py + r + 50, "BLOOD TUBES?", 46) })),
  ZS(gapCut("z105d", "z105e"), "INS", ["wrist-vessels"], "INSERT: the wrist, the blood vessel lit (BLOOD VESSELS pops as Heart names it)", (t) => shotWrist(t, { v: 2 }), 0),
  ZS(kwCut("z105e", "z106", "kwbv"), "INS", ["vessel-riders", "momo"], "INSERT: one blood vessel cut away: WHAT RIDES IN THE BLOOD?; Momo (host) reads the riders as they hop in: DIGESTED FOOD, WATER, OXYGEN, CARBON DIOXIDE", (t) => shotRiders(t, { v: 0 })),
  ZS(gapCut("z106b", "z106c"), "CU", ["basil", "vessel-riders"], "CLOSE-UP: Basil (the blood vessel with its riders in a round panel): Heart: Basil, where is the food tube? The water tube?; Basil: Hmm. There are none. Everything rides together, in the blood.",
    (t) => cuWith(t, "basil", "z106d", { side: "R", g0: "#3A2A5A", g1: "#5A4A7A", seed: 161, pic: vesPic(["DIGESTED FOOD", "WATER", "OXYGEN", "CARBON DIOXIDE"]), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("zwhere") - .1, px, py - r - 50, "FOOD TUBE? WATER TUBE?", 40, "#fff", "#8E86A8") + chipS(t, MK("ztogether") - .1, px, py + r + 50, "NONE! ALL TOGETHER", 44) })),
  ZS(gapCut("z106d", "z106e"), "INS", ["vessel-riders", "pip"], "INSERT: the blood vessel, all four riders together; Pip (host): Um... so blood vessels carry many substances at once!: ALL IN THE BLOOD, MANY SUBSTANCES AT ONCE", (t) => shotRiders(t, { v: 2 })),
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 21 WIDE: the stage: the big body outline on a stand at the right, the blood vessels lit, a glow at the wrist; the trio at the left
const BWR20 = { x: 1200, y: 1030, k: .8 };
const WRISTB = [214, -436];
function shotRideWide(t) { const [gx, gy] = B2S(BWR20, ...WRISTB);
  return bg("daystage") + `<rect x="${BWR20.x - 300}" y="${BWR20.y - 10}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BWR20.x, BWR20.y, BWR20.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 })) + glow519(gx, gy, 70, .6 + .3 * Math.sin(t * 5))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => B2S(BWR20, ...WRISTB);
function raft(t, x, y, r, o = {}) { return TF(x, y, 1, drop519(t, r, { dark: o.dark })) + (o.tags ? riders519(o.tags, x - r * .25, y + r * .18, o.tz || 28, 10) : ""); }
// the trio on the drop; o.say: { who: [ids] } makes that buddy speak (act poses, lip-synced); the others react
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7), sy = o.say || {}, P2 = (w, d) => sy[w] ? act(sy[w], "thinking", d) : (o[w[0] + "p"] || [[0, d]]);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: !sy.pip, shadow: false, poses: P2("pip", "surprised") })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: !sy.momo, shadow: false, poses: P2("momo", "cheer") })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: P2("basil", "surprised") }); }
// the riders drifting round the drop (word tags floating in the blood: the substances ride together)
const FLOATS = [["DIGESTED FOOD", 330, 520], ["WATER", 1560, 430], ["OXYGEN", 300, 930], ["CARBON DIOXIDE", 1500, 960]];
const floaters = (t, a = 1, k = 1) => FLOATS.map(([w, x, y], i) => OP(a, TF(x + 30 * Math.sin(t * 1.3 + i), y + 18 * Math.sin(t * 1.9 + i * 2), k, tag519(w, 30)))).join("");
// 22 MED: inside a blood vessel: the trio on a red drop, crowded by the riders (SPLOOSH!); Basil: crowded in here, everything rides together
function shotCrowd(t, o = {}) { if (o.bare) return rideTube519(t, {}); const dx = 30 * Math.sin(t * 1.3);
  return rideTube519(t, {}) + floaters(t) + raft(t, 980 + dx, 780, 280, {}) + crew(t, 960 + dx, 640, 260, { say: { basil: ["r102"] } })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 380, 300, "SPLOOSH!", { size: 76, d: 1.2, rot: -8 }) + say("r102", 960, 250, t, { maxW: 560 })
    + chipA(t, MK("rtogether") - .1, 960, 1010, "EVERYTHING RIDES TOGETHER", 38, P.sun); }
// 23 WIDE: THUMP! the heart pumps: the drop surges forward on each beat (the tube rushing on the beat); the small map at the bottom left
// (the heart glowing on the beat, the riders' dot). o.v: 0 did you feel that? (WHAT HAPPENED?); 1 Basil: it surges forward each time (IT
// SURGES!); 2 what is doing the pushing? (WHAT IS PUSHING?, the map's heart ringed)
const THUMPT = () => LA("r103") - 1.02;   /* fix 12 Dec: the THUMP! beat sits in the gap before the line (Heart no longer says it) */
const surge = (t) => { const b = Math.max(0, t - THUMPT() + .1); return b <= 0 ? 0 : 140 * (1 - Math.exp(-b * 3)) + 40 * beat519(t); };
function shotSurge(t, o = {}) { const v = o.v || 0, s0 = v ? 140 + 60 * beat519(t) : surge(t), sh = 10 * beat519(t) * Math.sin(t * 40);
  const s = softGround("#4A0F1E", "#6A1A2C", 233) + `<g transform="translate(0 200) scale(1 .66)">${rideTube519(t, { speed: 2 + 2 * beat519(t) })}</g>` + raft(t, 600 + 1.6 * s0, 560 + sh, 150, { tags: [["DIGESTED FOOD", 1], ["OXYGEN", 1]], tz: 22 })
    + crew(t, 588 + 1.6 * s0, 484 + sh, 132, v === 1 ? { say: { basil: ["r104b"] } } : {}) + TF(40, 660, 1, miniMap520(t, { dot: .12 + .02 * Math.sin(t) }))
    + [0, 1, 2].map((i) => OP(beat519(t) * .8, `<path d="M${200 + i * 60} ${n2(470 + i * 30)} h-${n2(120 * beat519(t))}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`)).join("");
  if (v === 0) return s + sfxWord(t, THUMPT() - .05, 1300, 330, "THUMP!", { size: 92, d: 1.2, rot: 8 }) + chipA(t, MK("rfeel") - .1, 1350, 1000, "WHAT HAPPENED?", 46, P.sun);
  if (v === 1) return s + sfxWord(t, LA("r104b") - .3, 1300, 330, "THUMP!", { size: 80, d: 1.0, rot: 8 }) + say("r104b", 1250, 250, t, { maxW: 560 }) + chipA(t, MK("rsurges") - .1, 1350, 1000, "IT SURGES FORWARD!", 44, "#fff", "#7A1630");
  return s + LAB(redTrace(ringTrace(40 + 150 + BODY519.heart[0] * .3, 660 + 350 + BODY519.heart[1] * .3, 50), clamp((t - MK("rwho") + .2) / .5), 7))
    + chipA(t, MK("rwho") - .1, 1350, 1000, "WHAT IS PUSHING?", 46, P.sun); }
// 24 TWO: Pip and Momo big on the drop, jolted forward on each beat (streaks), a DIGESTED FOOD rider between them. o.v: 0 Momo: hold on to
// this digested food rider! (HOLD ON TIGHT); 1 Pip: a push with every beat! (A PUSH WITH EVERY BEAT)
function shotBeat(t, o = {}) { const v = o.v || 0, j = 30 * beat519(t), id = v ? "r104" : "r103d";
  return softGround("#7A1E30", "#9A2E40", 241) + streaks518(t, 100, 1000, 1, 20, "#F4A0AC", 700 + 900 * beat519(t)) + TF(980 + j, 960, 1, drop519(t, 320, {}))
    + TF((v ? 1320 : 985) + j, 760 + 6 * Math.sin(t * 5), 1, tag519("DIGESTED FOOD", 34))
    + (v ? stageCast("pip", 640 + j, 1120, 820, t, { look: 2, shadow: false, poses: act("r104", "surprised", "cheer") })
      : stageCast("pip", 720 + j, 860, 430, t, { look: 2, noreact: true, shadow: false, poses: [[0, "surprised"]] })
      + stageCast("momo", 1250 + j, 866, 460, t, { flip: true, look: -2, shadow: false, poses: act("r103d", "surprised", "pointing") }))
    + (v ? sfxWord(t, LA("r104") - .3, 1500, 300, "PUSH!", { size: 80, d: 1.0, rot: 8 }) + chipA(t, MK("rbeat") - .1, 960, 1010, "A PUSH WITH EVERY BEAT", 42, P.sun)
      : chipA(t, MK("rhold") - .1, 960, 1010, "HOLD ON TIGHT!", 46, P.sun)) + say(id, 960, 200, t, { maxW: 560 }); }
// 24b INSERT: the heart, the pump: a dark red ground, the blood vessel running into the big beating heart; with every beat a ring bursts out
// and THUMP! pops: YOUR HEART IS A PUMP
function shotPump(t) { const b = beat519(t);
  return rideHeart519(t) + [0, 1].map((i) => { const u = ((t * 1.25) + i / 2) % 1; return `<circle cx="1420" cy="640" r="${n2(260 + 300 * u)}" fill="none" stroke="#FFD1DA" stroke-width="${n2(12 * (1 - u))}" opacity="${n2(.7 * (1 - u))}"/>`; }).join("")
    + raft(t, 300 + ((t * 260) % 900), 330 + 20 * b, 70, {}) + OP(b, T(1420, 300, "THUMP!", 70 + 20 * b, "#FFF6DA", { x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }))
    + chipA(t, MK("rpump") - .1, 760, 900, "YOUR HEART IS A PUMP", 52, P.sun); }
// 25 INSERT: the small map, big (the branching blood vessels dim behind). o.v: 0 where do they go? (the dot rides out to a hand); 1 Basil
// (host): back to the heart: a loop (the way out and back lit, the dot going round)
function shotMap(t, o = {}) { const v = o.v || 0, L = v ? clamp((t - MK("rback") + .4) / .6) : clamp((t - MK("rmap") + .2) / .8) * .5;
  return `<g filter="url(#stB6)">${branch520(t, { speed: .3 })}</g><rect width="1920" height="1080" fill="#2A0610" opacity=".45"/>` + TF(700, 50, 2.55, miniMap520(t, { loop: L, dot: v ? (t * .25) % 1 : Math.min(.45, (t - LA("r105")) * .12) }))
    + (v ? chipA(t, MK("rback") - .1, 380, 760, "BACK TO THE HEART", 44, "#fff", "#7A1630") + chipA(t, LB("r105d") - .6, 380, 900, "A LOOP!", 56, P.sun) + host("basil", 1690, 1080, 380, t, "r105d", "thinking", "pointing", { flip: true })
      : chipA(t, MK("rmap") - .1, 380, 760, "WHERE DO THEY GO?", 44, P.sun)); }
// 25b WIDE: the blood vessels branching on (WHOOSH!): the drop small, riding on into a branch; the small map: the way out and back lit;
// Momo (host): No, look! They branch out to every part!
function shotBranch(t) { const u = .12 + .5 * clamp((t - SH_BR) / 4.9), p = along515(u < .5 ? BR520[0] : BR520[1], u < .5 ? u * 2 : (u - .5) * 2);
  return branch520(t, { speed: .5 }) + raft(t, p[0], p[1] - 10, 110, {}) + crew(t, p[0] - 10, p[1] - 70, 95, {})
    + sfxWord(t, SH_BR + .2, 1400, 760, "WHOOSH!", { size: 80, d: 1.3, rot: 8 })
    + chipA(t, MK("revery") - .1, 1300, 640, "TO EVERY PART", 46, P.sun)
    + TF(40, 660, 1, miniMap520(t, { loop: clamp((t - MK("revery") + .3) / .6), dot: (t - SH_BR) * .18 }))
    + host("momo", 1730, 1080, 360, t, "r105c", "surprised", "pointing", { flip: true }); }
let SH_BR = 0;
// the pictures for the ride's close-ups: the drop with riders getting off (o.off) / on (o.on); a CARBON DIOXIDE rider with a question mark
const dropPic = (o = {}) => (t, px, py, r) => { const off = o.off ? clamp((t - o.off) / 1.2) : 0, on = o.on ? clamp((t - o.on) / 1.0) : 0;
  return picBg("#7A1E30")(t, px, py, r) + streaks518(t, py - r, py + r, 1, 12, "#F4A0AC", 300) + TF(px + 40, py + 40, r / 330, drop519(t, 250, {}))
    + [["DIGESTED FOOD", -90], ["WATER", -20], ["OXYGEN", 50]].map(([w, dy], i) => OP(1 - off, TF(px + 20 - off * (60 + 30 * i), py + dy * r / 240 + off * r * .9, r / 260, tag519(w, 30)))).join("")
    + (o.on ? OP(on, TF(px + 20, py + 120 * r / 240 - (1 - on) * r * .8, r / 260, tag519("CARBON DIOXIDE", 30))) : ""); };
const co2Pic = (t, px, py, r) => picBg("#FFF4F6")(t, px, py, r) + TF(px, py - 30, r / 200, tag519("CARBON DIOXIDE", 30)) + T(px, py + r * .62, "?", 130 + 10 * Math.sin(t * 4), "#8E86A8");
// 25c INSERT: the body outline with the lungs: a CARBON DIOXIDE rider rides from a hand to the lungs; Basil (host): every part gives it out,
// the blood takes it to the lungs
const BL = { x: 760, y: 1045, k: .98 };
function shotToLungs(t) { const u = clamp((t - LA("r105h") - .8) / 3.2), [hx, hy] = B2S(BL, ...BODY519.handR), [cx, cy] = B2S(BL, -40, -680), x = lerp(hx, cx, eio(u)), y = lerp(hy, cy, eio(u)) - 60 * Math.sin(u * Math.PI);
  return plainBackdrop({ c0: "#FFF6F4", c1: "#F4D9DD" }) + TF(BL.x, BL.y, BL.k, body519(t, { dim: .3, lungs: 1, lit: { heart: 1, vessels: 1 }, flow: 1 }))
    + glow519(cx, cy, 120, .4 + .4 * u) + TF(x, y, 1, tag519("CARBON DIOXIDE", 30))
    + chipA(t, MK("rlungs") - 1.6, 1300, 400, "EVERY PART GIVES IT OUT", 40, "#fff", COC519) + chipA(t, MK("rlungs") - .1, 1300, 540, "TO THE LUNGS", 50, P.sun) + leadA(t, MK("rlungs") - .1, 1100, 550, cx + 70, cy)
    + host("basil", 1720, 1080, 380, t, "r105h", "thinking", "pointing", { flip: true }); }
// 25d WIDE: at the lungs (EP19's set): the air spaces above, the blood below; the CARBON DIOXIDE rider hops off and out (the purple arrow),
// an OXYGEN rider hops on (the green arrow); Momo: we breathe it out! and oxygen gets on there
function shotLung(t) { const co = clamp((t - MK("rbreathe") + .3) / .8), ox = clamp((t - MK("roxy") + .3) / .8), dx = 20 * Math.sin(t * 1.2);
  const tags = [["WATER", 1, 0], ["OXYGEN", ox, -40 * (1 - ox)], ["CARBON DIOXIDE", 1 - co, -60 * co]];
  return rideLung519(t, { ox, co }) + raft(t, 960 + dx, 830, 240, { tags, tz: 28 }) + crew(t, 940 + dx, 712, 200, { say: { momo: ["r105j"] } })
    + chipA(t, MK("rwhat") - .1, 960, 220, "AT THE LUNGS", 46, P.sun) + say("r105j", 960, 380, t, { maxW: 560 })
    + chipA(t, MK("rbreathe") - .1, 1480, 600, "BREATHED OUT", 42, "#fff", COC519) + chipA(t, MK("roxy") - .1, 480, 600, "OXYGEN GETS ON", 42, "#fff", OXC519); }
// 26 MED: the trio wave goodbye from the drop (2-3 swings); Momo: every part! time to go!
function shotWave(t, o = {}) { const w0 = LB("r106") + .1, base = softGround("#5A0E20", "#7A1E30", 261) + streaks518(t, 100, 1000, -1, 18, "#F4A0AC", 400);
  if (o.bare) return base;
  return base + TF(960, 900, 1, drop519(t, 330, {})) + stageCast("pip", 700, 760, 330, t, { look: -2, shadow: false, poses: [[0, "cheer"], ...waveOnce(w0)] })
    + stageCast("momo", 1010, 760, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "cheer"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "waving"], [LB("r106") + 1.5, "sit"]] })
    + stageCast("basil", 1300, 762, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 + .3)] }) + say("r106", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the big outline
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + `<rect x="${BWR20.x - 300}" y="${BWR20.y - 10}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(BWR20.x, BWR20.y, BWR20.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 }))
    + stageCast("pip", 190, 1040, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 480, 1045, 350, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 790, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }); }
const RS = (t0, kind, subj, label, render) => ({ t0, kind, subj, scene: "ride", label, away: 1, render: (t) => render(t) + HUD(t) });
const RG = { g0: "#5A1A2A", g1: "#7A2E3E" };
const SH_RIDE = () => { SH_BR = gapCut("r105b", "r105c"); return [
  /* 21 WIDE (the ride opens on its wide): the big body outline, a glow at the wrist; the trio */
  { t0: LA("r101") - .1, kind: "WIDE", subj: ["body-wrist", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big body outline, the blood vessels lit, a glow at the wrist; the trio; Heart: Shrink down, everyone, and ride inside a blood vessel!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a blood vessel at the wrist */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotCrowd(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a blood vessel at the wrist` }),
  RS(MK("shrinkmove") + TRX.dur(TRS, "shrink"), "MED", ["pip", "momo", "basil", "drop", "riders"], "MEDIUM: the trio on a red drop inside a blood vessel, crowded by the riders (SPLOOSH!); Basil: Crowded in here. Everything rides together.", (t) => shotCrowd(t)),
  RS(gapCut("r102", "r103"), "WIDE", ["surge", "map"], "WIDE: THUMP! the heart pumps and the drop surges along (the small map: YOU ARE HERE); Heart: Did you feel that?: WHAT HAPPENED?", (t) => shotSurge(t, { v: 0 })),
  RS(gapCut("r103", "r103b"), "CU", ["basil", "vessel"], "CLOSE-UP: Basil (a blood vessel in a round panel, the blood flowing): Nothing. Blood just flows by itself. Obviously.",
    (t) => cuWith(t, "basil", "r103b", { ...RG, seed: 171, pic: vesPic(null), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rflows") - .1, px, py + r + 50, "FLOWS BY ITSELF?", 44, "#fff", "#8E86A8") })),
  RS(gapCut("r103b", "r103c"), "TWO", ["pip", "momo", "drop"], "TWO-SHOT: Pip and Momo big on the drop, a DIGESTED FOOD rider between them; Heart: Hold on tight. Watch the next beat.; Momo: Ooh! Hold on to this digested food rider!", (t) => shotBeat(t, { v: 0 })),
  RS(gapCut("r103d", "r104"), "CU", ["pip", "drop"], "CLOSE-UP: Pip big on the drop, jolted forward on each beat (PUSH!); Pip: Um... a push with every beat!", (t) => shotBeat(t, { v: 1 })),
  RS(gapCut("r104", "r104b"), "WIDE", ["surge", "basil"], "WIDE: the drop surges on each beat; Basil: Hmm. It surges forward each time. It doesn't flow by itself!: IT SURGES FORWARD!", (t) => shotSurge(t, { v: 1 })),
  RS(gapCut("r104b", "r104c"), "WIDE", ["surge", "map"], "WIDE: the surge; the small map's heart ringed in red: WHAT IS PUSHING?", (t) => shotSurge(t, { v: 2 })),
  RS(gapCut("r104c", "r104d"), "CU", ["momo", "heart"], "CLOSE-UP: Momo (the beating heart in a round panel): Ooh! The heart! It pumps the blood along!",
    (t) => cuWith(t, "momo", "r104d", { ...RG, seed: 173, pic: heartPic(1.2), pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("rpumps") - .1, px, py + r + 50, "THE HEART PUMPS!", 46) })),
  RS(gapCut("r104d", "r104e"), "INS", ["heart-pump"], "INSERT: the big beating heart, the blood vessel running in; with every beat a ring bursts out (THUMP!): YOUR HEART IS A PUMP", (t) => shotPump(t)),
  RS(gapCut("r104e", "r105"), "INS", ["map"], "INSERT: the small map, big: the dot rides out to a hand: WHERE DO THEY GO?", (t) => shotMap(t, { v: 0 })),
  RS(gapCut("r105", "r105b"), "CU", ["pip", "map"], "CLOSE-UP: Pip (the map in a round panel): Um... out to the fingers and toes. Then the blood stops?",
    (t) => cuWith(t, "pip", "r105b", { side: "R", g0: "#1E3A6A", g1: "#2E4E8E", seed: 175, pic: (t, px, py, r) => picBg("#FFF8EA")(t, px, py, r) + TF(px - 150 * r / 200, py - 190 * r / 200, r / 200, miniMap520(t, { dot: .45, loop: .4 })), pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("rstops") - .1, px, py + r + 50, "THE BLOOD STOPS?", 44, "#fff", "#8E86A8") })),
  RS(SH_BR, "WIDE", ["branching", "map", "momo"], "WIDE: the blood vessels branch on (WHOOSH!), the drop riding into a branch: TO EVERY PART; Momo (host): Ooh! No, look! They branch out to every part!", (t) => shotBranch(t)),
  RS(gapCut("r105c", "r105d"), "INS", ["map-loop", "basil"], "INSERT: the small map, big: the way out and back lit, the dot going round; Basil (host): Hmm. Then back to the heart. A loop. Noted.: BACK TO THE HEART, A LOOP!", (t) => shotMap(t, { v: 1 })),
  RS(gapCut("r105d", "r105e"), "CU", ["momo", "drop-riders"], "CLOSE-UP: Momo (the drop with its riders hopping off in a round panel): Heart: Why visit every part?; Momo: Ooh! To drop off all the riders!",
    (t) => cuWith(t, "momo", "r105f", { ...RG, seed: 177, pic: dropPic({ off: MK("rdrop") + .2 }), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("rvisit") - .1, px, py - r - 50, "WHY VISIT EVERY PART?", 40) + chipS(t, MK("rdrop") - .1, px, py + r + 50, "DROP OFF THE RIDERS!", 42, "#fff", "#7A1630") })),
  RS(gapCut("r105f", "r105g"), "CU", ["pip", "co2"], "CLOSE-UP: Pip (a CARBON DIOXIDE rider and a question mark in a round panel): Um... all of them? Does every part need carbon dioxide?",
    (t) => cuWith(t, "pip", "r105g", { side: "R", g0: "#3A2A5A", g1: "#5A4A7A", seed: 179, pic: co2Pic, pre: "thinking", post: "thinking",
      over: (t, px, py, r) => chipS(t, MK("rco2") - .1, px, py + r + 50, "NEED CARBON DIOXIDE?", 40, "#fff", "#8E86A8") })),
  RS(gapCut("r105g", "r105h"), "INS", ["body-lungs", "basil"], "INSERT: the body outline with the lungs: a CARBON DIOXIDE rider rides from a hand to the lungs; Basil (host): Hmm. No. Every part gives it out. The blood takes it to the lungs.", (t) => shotToLungs(t)),
  RS(gapCut("r105h", "r105i"), "WIDE", ["lungs", "pip", "momo", "basil"], "WIDE: at the lungs: CARBON DIOXIDE hops off and out, OXYGEN hops on (arrows); Heart: And what happens at the lungs?; Momo: Ooh! We breathe it out! And oxygen gets on there.", (t) => shotLung(t)),
  RS(gapCut("r105j", "r105k"), "CU", ["pip", "drop-swap"], "CLOSE-UP: Pip (the drop in a round panel: DIGESTED FOOD, WATER and OXYGEN hop off, CARBON DIOXIDE hops on): Um... so blood drops off digested food, water and oxygen, and picks up carbon dioxide.",
    (t) => cuWith(t, "pip", "r105k", { side: "R", g0: "#2A4A3A", g1: "#3E6A54", seed: 181, pic: dropPic({ off: LA("r105k") + 1.0, on: MK("rpicks") }), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, LA("r105k") + .9, px, py - r - 50, "DROPS OFF", 44, "#fff", "#7A1630") + chipS(t, MK("rpicks") - .1, px, py + r + 50, "PICKS UP CARBON DIOXIDE", 38, "#fff", COC519) })),
  RS(gapCut("r105k", "r106"), "MED", ["pip", "momo", "basil", "drop"], "MEDIUM: the trio wave goodbye from the drop; Momo: Every part! Time to go!", (t) => shotWave(t)),
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big body outline", render: (t) => shotBackSize(t) + HUD(t) },
]; };
