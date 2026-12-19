// s2.js: P5 EP19 Explained: ZOOM IN! (the body outline: the circulatory system, the heart and the blood vessels lit (CIRCULATORY SYSTEM and
// BLOOD VESSELS pop); the trio by the big outline on the stage, ZOOM IN! (the dive onto the chest, MOVE 1); the maroon heart in the chest,
// red-traced (THUMP-THUMP!; PUMPS pops); Pip: the size of my fist?; the blood vessels lit, branching to the fingers and the toes; one blood
// vessel cut away: the red blood flowing inside) and THE RIDE: A DROP OF BLOOD GOES ROUND (the body outline with the loop arrows; the Flow
// Rush shrink into a blood vessel at the lungs (MOVE 2, tint blood); on a red drop (SPLOOSH!; Basil: a red river); at the lungs: OXYGEN in,
// CARBON DIOXIDE out (arrows and words; the riders on the drop change); into the heart (THUMP-THUMP!); out along a blood vessel to a leg
// (WHOOSH!); a leg muscle: OXYGEN, DIGESTED FOOD and WATER hop off into the muscle, CARBON DIOXIDE hops on (Momo: a leg muscle!); back, the
// drop a darker red, to the heart and the lungs (WHEEE!); Pip: round and round! (they wave); the Flow Rush POP! back to the stage). Camera
// moves: the two.
const TRS = "flow";   // the SHRINK / POP! transition style (../transitions.js): Flow Rush, the theme map's style for plant and human systems
const TRT = "blood";  // its tint: "blood" (TRANSITIONS.md: the circulatory episode's tint)

const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`
  + `<rect data-obst="pic" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" fill="none" stroke="none"/>`;   // v2 (as EP16/EP18): a speech bubble keeps off the picture
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
const B2S = (B, x, y) => [B.x + x * B.k, B.y + y * B.k];   // a body point -> the screen

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// v2 SOCRATIC (19 Dec 2026): every buddy line shows that buddy (a host at the side of an insert, or a close-up with a round picture of what
// they notice, s1.js cuWith) with a moving mouth; the textbook words pop only when Heart names them (CIRCULATORY SYSTEM and BLOOD VESSELS
// at z101f, PUMPS at z103i).
// 14 INSERT: the body outline on a pale rose ground. o.stage: 0 Heart asks (all dim), 1 Momo spots the lines (the vessels light, the flow),
// 2 Heart names the team (HEART, BLOOD VESSELS, BLOOD chips; CIRCULATORY SYSTEM and BLOOD VESSELS pop)
const BZ = { x: 620, y: 1040, k: .95 };
function shotBodyCS(t, o = {}) { const st = o.stage === undefined ? 2 : o.stage;
  const lh = o.bare || st === 2 ? 1 : st === 1 ? 1 : 0, lv = o.bare || st === 2 ? 1 : st === 1 ? clamp((t - MK("zlines") + .2) / .5) : 0;
  const s = plainBackdrop({ c0: "#FFF6F4", c1: "#F4D9DD" }) + TF(BZ.x, BZ.y, BZ.k, body519(t, { dim: .55, lit: { heart: lh, vessels: lv }, flow: lv }));
  if (o.bare) return s; const [hx, hy] = B2S(BZ, ...BODY519.heart), [ax, ay] = B2S(BZ, 200, -600), [lx, ly] = B2S(BZ, 76, -260), [fx, fy] = B2S(BZ, -216, -470);
  if (st === 0) return s + chipA(t, MK("zsee") - .1, 1150, 560, "WHAT'S INSIDE?", 50, P.sun);
  if (st === 1) return s + LAB(redTrace(ringTrace(fx, fy, 60), clamp((t - MK("zlines") + .1) / .5), 8)) + chipA(t, MK("zlines") - .1, 1080, 420, "LINES!", 50, "#fff", RED519) + leadA(t, MK("zlines") - .1, 960, 430, ax + 26, ay)
    + chipA(t, MK("zspread") - .1, 1080, 560, "THEY SPREAD OUT", 44, P.sun)
    + host("momo", 1660, 1075, 400, t, "z101c", "surprised", "pointing", { flip: true });
  return s + LAB(redTrace(ringTrace(hx, hy, 74), clamp((t - MK("zheart") + .1) / .6), 8))
    + chipA(t, MK("zheart") - .1, 1100, 330, "HEART", 46, "#fff", "#7A1630") + leadA(t, MK("zheart") - .1, 1000, 340, hx + 60, hy)
    + chipA(t, MK("kwbv") + 2.55, 1180, 560, "BLOOD VESSELS", 44, "#fff", RED519) + leadA(t, MK("kwbv") + 2.55, 990, 570, ax + 26, ay)
    + chipA(t, MK("zblood") - .1, 1120, 760, "BLOOD", 46, "#fff", "#B5162E") + leadA(t, MK("zblood") - .1, 1000, 770, lx + 10, ly); }
// the pictures in the close-ups' round panels (pic(t, px, py, r): drawn inside the clip circle)
const picBg = (c) => (t, px, py, r) => `<rect x="${px - r}" y="${py - r}" width="${2 * r}" height="${2 * r}" fill="${c}"/>`;
const bodyPic = (o = {}, k = .44) => (t, px, py, r) => picBg(o.bg || "#FFF6F4")(t, px, py, r) + TF(px - BODY519.chest[0] * k * (o.zoomChest ? 1 : 0), py + (o.zoomChest ? -BODY519.chest[1] * k : r * .95), k, body519(t, o));
const heartPic = (k = 1.15, bgc = "#FFF0F3") => (t, px, py, r) => picBg(bgc)(t, px, py, r) + TF(px, py + 10, k, heart519(t, 1));
// a drop riding round a body loop (o.route: VLOOP519 key): the drop moves out from the heart and back
const dropOn = (route, t, sp = .25) => along515([...VLOOP519[route].out, ...VLOOP519[route].back], (t * sp) % 1);
// a simple fist (the back of the hand, knuckles up), skin coloured, origin its middle, about 200 wide: four knuckle bumps and the thumb across
const fist519 = (k = 1) => `<g transform="scale(${n2(k)})"><g filter="url(#drop)"><path d="M-100 -70 Q-100 -110 -60 -110 L60 -110 Q100 -110 100 -70 L104 60 Q100 110 40 116 L-50 116 Q-104 110 -104 60Z" fill="#F2C29B" stroke="${INK519}" stroke-width="9" stroke-linejoin="round"/></g>`
  + [-66, -22, 22, 66].map((x) => `<path d="M${x - 20} -108 Q${x} -134 ${x + 20} -108" fill="#F2C29B" stroke="${INK519}" stroke-width="8"/><path d="M${x - 18} -60 Q${x} -50 ${x + 18} -60" stroke="#C98E66" stroke-width="6" fill="none" stroke-linecap="round"/>`).join("")
  + `<path d="M-104 10 Q-60 -10 10 20 Q40 40 20 58 Q-20 66 -104 50" fill="#F7CFAE" stroke="${INK519}" stroke-width="8" stroke-linejoin="round"/></g>`;
// 15 WIDE: the stage: the big body outline on a stand at the right; the trio at the left; Heart: ZOOM IN!
const BW19 = { x: 1100, y: 1050, k: .8 };   /* left of the key-word shelf (top right) */
function shotBodyWide(t, o = {}) { const s = bg("daystage") + `<rect x="${BW19.x - 300}" y="${BW19.y - 30}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BW19.x, BW19.y - 20, BW19.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 }));
  return s + stageCast("pip", 200, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 460, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 720, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }); }
const zoomPt = () => B2S({ ...BW19, y: BW19.y - 20 }, ...BODY519.heart);
// 16 INSERT: the chest close (the body outline big, a pale sun ground): the maroon heart a little to the body's left. o.v: 0 what is it
// doing? (Basil host: it just sits there); 1 feel the beat (rings pulse out with each beat; THUMP-THUMP!); 2 each squeeze pushes blood out
// (the vessels lit, the flow, a drop riding out; Basil host); 3 Heart names it (HEART, IN THE CHEST, A STRONG MUSCLE, PUMPS BLOOD; PUMPS pops);
// 4 make a fist (a fist slides over the heart)
const BC = { x: 900, y: 2420, k: 2.9 };
function shotHeart(t, o = {}) { const v = o.v || 0, lv = v === 2 ? clamp((t - MK("zwatch") + .2) / .5) : 0;
  const s = plainBackdrop({ c0: "#FFF8E2", c1: "#F6DFA8" }) + TF(BC.x, BC.y, BC.k, body519(t, { lungs: .35, dim: .65, lit: { heart: 1, vessels: lv }, flow: lv, drop: v === 2 && lv > .5 ? dropOn("armR", t, .3) : null, dropK: .3 }));
  if (o.bare) return s; const [hx, hy] = B2S(BC, ...BODY519.heart);
  if (v === 0) return s + LAB(redTrace(ringTrace(hx, hy, 150), clamp((t - LA("z103") - .1) / .7), 10))
    + chipA(t, LA("z103") - .1, 1500, 560, "HEART", 56, "#fff", "#7A1630") + leadA(t, LA("z103") - .1, 1330, 570, hx + 120, hy) + chipA(t, MK("zchest") - .1, 1500, 690, "IN THE CHEST", 42, P.sun)
    + chipA(t, MK("zdoing") - .1, 1500, 810, "WHAT IS IT DOING?", 40, "#fff", "#2F5F88") + chipA(t, MK("zsits") - .1, 1500, 930, "JUST SITS THERE?", 40, "#fff", "#8E86A8")
    + host("basil", 250, 1075, 400, t, "z103b", "thinking", "arms_crossed");
  if (v === 1) { const b = beat519(t); return s + [0, 1, 2].map((i) => { const u = ((t * 1.25) + i / 3) % 1; return `<circle cx="${hx}" cy="${hy}" r="${n2(150 + 260 * u)}" fill="none" stroke="#D7263D" stroke-width="${n2(10 * (1 - u))}" opacity="${n2(.8 * (1 - u))}"/>`; }).join("")
    + sfxWord(t, LB("z103d") + .1, 560, 330, "THUMP-THUMP!", { size: 64, d: 1.4, rot: -8 })
    + chipA(t, MK("zhand") - .1, 1480, 600, "A HAND ON YOUR CHEST", 40, P.sun) + chipA(t, MK("zfeel") - .1, 1480, 730, "WHAT DO YOU FEEL?", 40, "#fff", "#2F5F88")
    + TF(1480, 870, 1 + .08 * b, youPill(0, 0, 1)); }
  if (v === 2) return s + chipA(t, MK("zwatch") - .1, 1480, 470, "WATCH THE BLOOD", 44, "#fff", RED519) + chipA(t, MK("zeach") - .1, 1480, 590, "EACH SQUEEZE...", 42, P.sun)
    + chipA(t, MK("zpush") - .1, 1480, 710, "PUSHES BLOOD OUT", 42, "#fff", "#7A1630") + sfxWord(t, MK("zpush") - .2, 1500, 880, "SQUEEZE!", { size: 60, d: 1.2, rot: 6 })
    + host("basil", 250, 1075, 400, t, "z103g", "thinking", "pointing");
  if (v === 4) { const u = eio(clamp((t - MK("zmake") - .3) / 1.2)); return s + OP(u, TF(lerp(1500, hx, u), lerp(900, hy + 10, u), 1.55, `<g opacity=".82">${fist519(1)}</g>`))
    + chipA(t, MK("zmake") - .1, 1480, 300, "MAKE A FIST", 46, P.sun) + chipA(t, MK("zfelt") - .1, 1480, 420, "WHERE YOU FELT THE BEAT", 36, "#fff", "#2F5F88"); }
  return s + LAB(redTrace(ringTrace(hx, hy, 150), clamp((t - LA("z103i") - .1) / .7), 10)) + sfxWord(t, LA("z103i") - .2, 560, 330, "THUMP-THUMP!", { size: 64, d: 1.4, rot: -8 })
    + chipA(t, LA("z103i") - .4, 1500, 560, "HEART", 56, "#fff", "#7A1630") + leadA(t, LA("z103i") - .4, 1330, 570, hx + 120, hy)
    + chipA(t, LA("z103i") - .3, 1500, 690, "A STRONG MUSCLE", 42, "#fff", "#2F5F88") + chipA(t, MK("kwpumps") + 2.6, 1500, 810, "PUMPS BLOOD", 46, P.sun); }
// 17 CLOSE-UP: Pip (wondering: the size of my fist?), the heart in a round panel beside him (a deep teal ground)
function shotPipFist(t) { return softGround("#0F4A5A", "#1E6A7A", 171) + roundPanel(1250, 640, 270, `<rect x="950" y="340" width="600" height="600" fill="#FFF0F3"/>` + TF(1250, 670, 1.12, heart519(t, 1)), "#FFF0F3", "pf519")
    + chipA(t, MK("zfist") - .1, 1250, 965, "FIST-SIZED?", 46, P.sun)
    + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: act("z104", "thinking", "thinking") }) + say("z104", 1080, 170, t, { maxW: 600 }); }
// 18 INSERT: the blood vessels lit on a deep navy ground: the whole outline, the vessels glowing out to the fingers and the toes. o.v: 0
// follow them (Basil host, left: only to the lungs?); 1 every part (rings round a hand and a foot; Pip and Basil hosts at the right)
const BV = { x: 760, y: 1050, k: .98 };
function shotVessels(t, o = {}) { const v = o.v || 0, [fx, fy] = B2S(BV, -232, -380), [tx, ty] = B2S(BV, -100, -22), [ax, ay] = B2S(BV, 205, -600);
  const s = softGround("#1E2A5A", "#2E3E7E", 181) + TF(BV.x, BV.y, BV.k, body519(t, { dim: .6, lit: { vessels: 1 }, flow: 1, lungs: v === 0 ? .8 : 0 }));
  if (v === 0) return s + chipA(t, MK("zfollow") - .1, 1400, 420, "FOLLOW THE BLOOD VESSELS", 40, "#fff", RED519) + leadA(t, MK("zfollow") - .1, 1130, 430, ax + 20, ay)
    + chipA(t, MK("zlungs") - .1, 1400, 560, "ONLY TO THE LUNGS?", 42, "#fff", "#8E86A8") + host("basil", 230, 1075, 400, t, "z105b", "thinking", "arms_crossed");
  return s + LAB(redTrace(ringTrace(fx, fy, 62), clamp((t - LA("z105d") + .3) / .5), 8) + redTrace(ringTrace(tx, ty, 66), clamp((t - LA("z105d")) / .5), 8))
    + chipA(t, MK("zevery") - .1, 1320, 300, "TO EVERY PART", 50, P.sun) + chipA(t, MK("zevery") + .3, 1320, 420, "NOT ONLY THE LUNGS", 40, "#fff", "#2F5F88")
    + host("pip", 1300, 1075, 360, t, "z105d", "thinking", "cheer", { flip: true }) + host("basil", 1600, 1075, 390, t, "z105e", "thinking", "arms_crossed", { flip: true }); }
// 19 INSERT: one blood vessel cut away on a mint ground: the red blood flowing inside, the way the arrow points; Momo (host): full of air?
function shotCut(t) { return softGround("#DFF5EA", "#FFFFFF", 191) + TF(780, 500, .82, vesselCut519(t, 1400, 300, {}))
    + chipA(t, MK("zinside") - .1, 780, 160, "LOOK INSIDE", 50, P.sun) + chipA(t, MK("zair") - .1, 780, 860, "FULL OF AIR?", 46, "#fff", "#8E86A8")
    + host("momo", 1660, 1075, 400, t, "z106b", "thinking", "surprised", { flip: true }); }
// the three parts, one system (Pip host): the heart + a blood vessel + the blood = ONE SYSTEM (a pale lilac ground)
function shotThree(t) { const a = (i) => spring(t, LA("z106d") + .3 + i * .6, .45), plus = (x) => T(x, 560, "+", 90, INK519);
  return softGround("#F3ECFA", "#FFFFFF", 195) + TF(330, 520, a(0) * .95, heart519(t, 1)) + plus(560) + TF(850, 520, a(1), TF(-260, -70, .37, vesselCut519(t, 1400, 300, { arrow: false })))
    + plus(1110) + TF(1320, 530, a(2), drop519(t, 110, {}))
    + T(330, 760, "HEART", 44, "#7A1630") + T(850, 760, "BLOOD VESSELS", 44, RED519) + T(1320, 760, "BLOOD", 44, "#B5162E")
    + chipA(t, MK("zsystem") - .1, 830, 920, "THREE PARTS, ONE SYSTEM", 46, P.sun) + host("pip", 1720, 1075, 380, t, "z106d", "thinking", "cheer", { flip: true }); }
const ZS = (t0, kind, subj, label, render, away = 1) => ({ t0, kind, subj, scene: "zoom", label, away, render: (t) => render(t) + HUD(t) });
const SH_ZOOM = () => [
  /* 14 INSERT (the zoom opens on its full-frame insert): the body outline, all dim: what do you see inside? */
  ZS(SCN.zoom.t0, "INS", ["body-outline"], "INSERT: the body outline, all faint: Heart: Look at this body. What do you see inside?", (t) => shotBodyCS(t, { stage: 0 }), 0),
  ZS(gapCut("z101", "z101b"), "CU", ["basil", "body-heart"], "CLOSE-UP: Basil (the body in a round panel, the heart glowing): A heart, in the chest. It does the whole job by itself. Obviously.",
    (t) => cuWith(t, "basil", "z101b", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 141, pic: bodyPic({ dim: .6, lit: { heart: 1 } }), pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("zjob") - .1, px, py + r + 50, "DOES IT ALL BY ITSELF?", 40, "#fff", "#8E86A8") })),
  ZS(gapCut("z101b", "z101c"), "INS", ["body-lines", "momo"], "INSERT: the body outline, the blood vessels light up and the flow moves out from the heart; Momo (host): But look at all these lines! They spread out from the heart, everywhere!", (t) => shotBodyCS(t, { stage: 1 }), 0),
  ZS(gapCut("z101c", "z101d"), "CU", ["basil", "body-flow"], "CLOSE-UP: Basil (the body in a round panel, a drop riding along the lines): Heart: So what might travel along those lines?; Basil: The blood. The heart, the lines and the blood work as a team.",
    (t) => cuWith(t, "basil", ["z101e"], { g0: "#2A3A6A", g1: "#3E4E8E", seed: 143, pic: bodyPic({ dim: .3, lit: { heart: 1, vessels: 1 }, flow: 1, drop: dropOn("armL", t, .35), dropK: .5 }), pre: "thinking", post: "pointing",
      over: (t, px, py, r) => chipS(t, MK("ztravel") - .1, px, py - r - 50, "WHAT TRAVELS?", 42) + chipS(t, MK("zteam") - .1, px, py + r + 50, "A TEAM", 46, "#fff", "#2F5F88") })),
  ZS(gapCut("z101e", "z101f"), "INS", ["body-circulatory"], "INSERT: the body outline: the circulatory system: the heart and a network of red blood vessels, lit; HEART, BLOOD VESSELS, BLOOD (CIRCULATORY SYSTEM and BLOOD VESSELS pop as Heart names them)", (t) => shotBodyCS(t, { stage: 2 }), 0),
  /* 15 WIDE: the trio beside the big outline on the stage; Heart: ZOOM IN! */
  { t0: kwCut("z101f", "z102", "kwbv"), kind: "WIDE", subj: ["pip", "momo", "basil", "body-outline"], scene: "zoom", label: "WIDE: the trio beside the big body outline on the stage; Heart: Let's look closer. ZOOM IN!", render: (t) => shotBodyWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the chest */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["chest"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the chest",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, shotBodyWide(t, { bare: 1 }), shotHeart(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  ZS(MK("move") + .7, "INS", ["heart", "basil"], "INSERT: the chest close: the maroon heart, beating, red-traced: HEART, IN THE CHEST, WHAT IS IT DOING?; Basil (host): Nothing much. A heart just sits there. Obviously.", (t) => shotHeart(t, { v: 0 })),
  ZS(gapCut("z103b", "z103c"), "CU", ["momo", "heart-beat"], "CLOSE-UP: Momo (the beating heart in a round panel): No, it's moving! Squeeze, relax, squeeze, relax!",
    (t) => cuWith(t, "momo", "z103c", { g0: "#5A1A2A", g1: "#7A2E3E", seed: 151, pic: heartPic(1.2), pre: "surprised", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zsqueeze") - .1, px, py + r + 50, "SQUEEZE, RELAX!", 44) })),
  ZS(gapCut("z103c", "z103d"), "INS", ["heart-feel"], "INSERT: the chest close: rings pulse out from the heart with each beat (THUMP-THUMP!): A HAND ON YOUR CHEST, WHAT DO YOU FEEL?, YOU", (t) => shotHeart(t, { v: 1 })),
  ZS(gapCut("z103d", "z103e"), "CU", ["pip", "heart-beat"], "CLOSE-UP: Pip (the beating heart in a round panel): A beat! My heart squeezes too, again and again!",
    (t) => cuWith(t, "pip", "z103e", { g0: "#0F4A5A", g1: "#1E6A7A", seed: 155, pic: heartPic(1.2), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zbeat") - .1, px, py + r + 50, "A BEAT!", 50) })),
  ZS(gapCut("z103e", "z103f"), "INS", ["heart-push", "basil"], "INSERT: the chest close: with each squeeze the blood vessels light and a drop rides out (SQUEEZE!): WATCH THE BLOOD, EACH SQUEEZE..., PUSHES BLOOD OUT; Basil (host): Each squeeze pushes blood out, into the blood vessels.", (t) => shotHeart(t, { v: 2 })),
  ZS(gapCut("z103g", "z103h"), "CU", ["momo", "heart-muscle"], "CLOSE-UP: Momo (the beating heart in a round panel): It squeezes like my arm when I make a fist. The heart is a strong muscle!",
    (t) => cuWith(t, "momo", "z103h", { side: "R", g0: "#2A4A3A", g1: "#3E6A54", seed: 157, pic: heartPic(1.3), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zmuscle") - .1, px, py + r + 50, "A STRONG MUSCLE!", 44, "#fff", "#2F5F88") })),
  ZS(gapCut("z103h", "z103i"), "INS", ["heart-pumps"], "INSERT: the chest close: the heart red-traced (THUMP-THUMP!): HEART, A STRONG MUSCLE, PUMPS BLOOD (PUMPS pops as Heart names it)", (t) => shotHeart(t, { v: 3 }), 0),
  ZS(kwCut("z103i", "z104", "kwpumps"), "CU", ["pip", "heart"], "CLOSE-UP: Pip: Um... is it about the size of my fist? (the heart in a round panel beside him: FIST-SIZED?)", (t) => shotPipFist(t), 0),
  ZS(gapCut("z104", "z104b"), "INS", ["heart-fist"], "INSERT: the chest close: a fist slides over the heart: MAKE A FIST, WHERE YOU FELT THE BEAT", (t) => shotHeart(t, { v: 4 })),
  ZS(gapCut("z104b", "z104c"), "CU", ["pip", "fist-heart"], "CLOSE-UP: Pip (a fist beside the heart in a round panel): My fist covers that spot. So my heart is about the size of my fist!",
    (t) => cuWith(t, "pip", "z104c", { g0: "#3A2A6A", g1: "#4E3E8E", seed: 161, pic: (t, px, py, r) => picBg("#FFF0F3")(t, px, py, r) + TF(px - 80, py + 10, .95, heart519(t, 1)) + TF(px + 95, py + 20, .9, fist519(1)), pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("zcovers") - .1, px, py + r + 50, "ABOUT THE SIZE OF YOUR FIST", 38) })),
  ZS(gapCut("z104c", "z105"), "INS", ["vessels", "basil"], "INSERT: the blood vessels lit (the lungs faint): FOLLOW THE BLOOD VESSELS, ONLY TO THE LUNGS?; Basil (host): Only to the lungs. Blood is for breathing. Obviously.", (t) => shotVessels(t, { v: 0 })),
  ZS(gapCut("z105b", "z105c"), "CU", ["momo", "fingers-toes"], "CLOSE-UP: Momo (the body in a round panel, the hand and the foot ringed): They branch out to the fingers, and all the way to the toes!",
    (t) => cuWith(t, "momo", "z105c", { g0: "#1E3A5A", g1: "#2E5A7E", seed: 165, pic: (t, px, py, r) => { const k = .44, X = px, Y = py + r * .95, [hx, hy] = [X - 226 * k, Y - 398 * k], [fx, fy] = [X - 100 * k, Y - 22 * k];
        return bodyPic({ dim: .4, lit: { vessels: 1 }, flow: 1 }, k)(t, px, py, r) + LAB(redTrace(ringTrace(hx, hy, 34), clamp((t - MK("zfingers") + .1) / .5), 6) + redTrace(ringTrace(fx, fy, 34), clamp((t - MK("ztoes") + .1) / .5), 6)); }, pre: "surprised", post: "pointing",
      over: (t, px, py, r) => chipS(t, MK("zfingers") - .1, px, py - r - 50, "FINGERS AND TOES!", 42) })),
  ZS(gapCut("z105c", "z105d"), "INS", ["vessels-every", "pip", "basil"], "INSERT: the blood vessels lit, a hand and a foot ringed: TO EVERY PART, NOT ONLY THE LUNGS; Pip (host): So the blood vessels reach every part of the body!; Basil (host): Not only the lungs, then. Fine.", (t) => shotVessels(t, { v: 1 })),
  ZS(gapCut("z105e", "z106"), "INS", ["vessel-cut", "momo"], "INSERT: one blood vessel cut away: red blood flowing inside: LOOK INSIDE, FULL OF AIR?; Momo (host): Is it full of air? We breathe air in!", (t) => shotCut(t)),
  ZS(gapCut("z106b", "z106c"), "CU", ["basil", "vessel-cut"], "CLOSE-UP: Basil (the cut-away blood vessel in a round panel): No air. It is a tube, and blood is flowing inside it!",
    (t) => cuWith(t, "basil", "z106c", { g0: "#2A5A4A", g1: "#3E7A64", seed: 167, pic: (t, px, py, r) => picBg("#DFF5EA")(t, px, py, r) + TF(px - 380 * .55 - 30, py - 150 * .55, .55, vesselCut519(t, 760, 300, {})), pbg: "#DFF5EA", pre: "thinking", post: "pointing",
      over: (t, px, py, r) => chipS(t, MK("ztube") - .1, px, py - r - 50, "A TUBE", 46) + chipS(t, MK("zflows") - .1, px, py + r + 50, "BLOOD FLOWS INSIDE", 42, "#fff", "#B5162E") })),
  ZS(gapCut("z106c", "z106d"), "INS", ["three-parts", "pip"], "INSERT: the heart + a blood vessel + the blood: THREE PARTS, ONE SYSTEM; Pip (host): So the heart, the blood vessels and the blood. Three parts, one system!", (t) => shotThree(t)),
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// v2 SOCRATIC: on the drop, the buddy who speaks has the talking painting (crew o.say = {pip: ids, momo: ids, basil: ids}); each guess and
// each aha gets its own shot of what they are looking at (the arrows at the lungs, the heart's squeeze, the leg muscle's riders, the loop).
// 20 WIDE: the stage: the big body outline (the lungs faint, the loop of the blood: chevrons) at the right; the trio at the left
function shotRideWide(t) { return bg("daystage") + `<rect x="${BW19.x - 300}" y="${BW19.y - 30}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BW19.x, BW19.y - 20, BW19.k, body519(t, { lungs: 1, lit: { heart: 1, vessels: 1 }, flow: 1 }))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 720, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 460, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 200, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => B2S({ ...BW19, y: BW19.y - 20 }, -90, -620);   // a blood vessel at the lungs
// the drop with its riders standing on it (screen units): the drop at (x, y) of half-width r; o.tags = [[word, alpha, dy], ...] on its front
function raft(t, x, y, r, o = {}) { return TF(x, y, 1, drop519(t, r, { dark: o.dark })) + (o.tags ? riders519(o.tags, x - r * .25, y + r * .18, o.tz || 28, 10) : ""); }
// the trio standing on the drop (positions relative to the drop; drawn in screen units so the kit can take them out); o.say: who speaks
// which lines (their talking painting through each line, a thinking / reaction pose around it)
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7), sy = o.say || {}, P2 = (w, d) => sy[w] ? act(sy[w], "thinking", d) : (o[w[0] + "p"] || [[0, d]]);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: !sy.pip, shadow: false, poses: P2("pip", "surprised") })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: !sy.momo, shadow: false, poses: P2("momo", "cheer") })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: P2("basil", "surprised") }); }
// 21 MED: inside a blood vessel: the trio tiny on a red drop (SPLOOSH!); Basil: red walls, a red river. o.v 1: where next? (Basil: straight to the toes)
function shotRiver(t, o = {}) { if (o.bare) return rideTube519(t, {}); const dx = 30 * Math.sin(t * 1.3), v = o.v || 0, id = v ? "r104b" : "r102";
  return rideTube519(t, {}) + raft(t, 980 + dx, 760, 280, {}) + crew(t, 960 + dx, 620, 260, { say: { basil: [id] } })
    + (v ? chipA(t, MK("rnext") - .1, 480, 990, "WHERE NEXT?", 44, P.sun) + chipA(t, MK("rtoes") - .1, 1460, 990, "STRAIGHT TO THE TOES?", 38, "#fff", "#8E86A8")
      : sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 380, 330, "SPLOOSH!", { size: 76, d: 1.2, rot: -8 }) + chipA(t, MK("rriver") - .1, 1560, 990, "A BLOOD VESSEL", 40, "#fff", "#7A1630"))
    + say(id, 960, 250, t, { maxW: 560 }); }
// 22 WIDE: at the lungs: the air spaces above, the blood below. o.v: 0 where are we? (no arrows yet; Pip: the lungs); 1 the green arrow in
// (Pip reads OXYGEN; one rider hops on); 2 both arrows (Momo sums up: OXYGEN IN, CARBON DIOXIDE OUT)
function shotLung(t, o = {}) { const v = o.v || 0, ox = v === 0 ? 0 : v === 2 ? 1 : clamp((t - MK("rarrows") + .2) / .8), co = v === 2 ? 1 : 0, hop = v === 0 ? 0 : v === 2 ? 1 : clamp((t - MK("roxy") + .2) / .6), dx = 20 * Math.sin(t * 1.2);
  const tags = [["OXYGEN", 1, 0], ["OXYGEN", hop, -40 * (1 - hop)], ["CARBON DIOXIDE", 1 - co, -60 * co]], id = ["r103b", "r103f", "r103i"][v], who = ["pip", "pip", "momo"][v];
  return rideLung519(t, { ox, co }) + raft(t, 960 + dx, 830, 240, { tags, tz: 28 }) + crew(t, 940 + dx, 712, 200, { say: { [who]: [id] } })
    + chipA(t, MK("rlungs") - .1, 960, 220, "AT THE LUNGS", 46, P.sun) + say(id, 960, 380, t, { maxW: 560 })
    + (v >= 1 ? chipA(t, v === 1 ? MK("roxy") - .1 : -1, 640, 340, "OXYGEN IN", 44, "#fff", OXC519) : "")
    + (v === 2 ? chipA(t, -1, 1290, 340, "CARBON DIOXIDE OUT", 40, "#fff", COC519) + chipA(t, MK("rremoved") - .1, 960, 1000, "NOT AIR!", 44, "#fff", "#8E86A8") : ""); }
// the lung picture for a close-up's round panel (o: the arrows)
const lungPic = (o) => (t, px, py, r) => TF(px - 960 * .5, py - 500 * .5, .5, rideLung519(t, o));
// 23 WIDE: into the heart: the drop rides the blood vessel from the lungs into the big beating heart (THUMP-THUMP!); Momo: into the heart!
function shotIntoHeart(t) { const u = clamp((t - LA("r104c") + .3) / 3.2);
  return rideHeart519(t) + raft(t, lerp(260, 900, eio(u)), 330 + 6 * Math.sin(t * 6), 120, {}) + crew(t, lerp(250, 890, eio(u)), 270, 110, { say: { momo: ["r104c"] } })
    + sfxWord(t, LA("r104c") + .4, 740, 700, "THUMP-THUMP!", { size: 70, d: 1.5, rot: -6 }) + chipA(t, MK("rtoheart") - .1, 560, 600, "INTO THE HEART!", 50, "#fff", RED519) + say("r104c", 700, 860, t, { maxW: 560 }); }
// the loop picture (lungs, heart, body; o.hl the arrow lit: 0 lungs->heart, 1 heart->body, 2 body->heart, 3 heart->lungs)
const loopPic = (hl, k = .46) => (t, px, py, r) => picBg("#FFF6E4")(t, px, py, r) + TF(px + 10, py - 20, k, loop519(t, { hl, a: [hl >= 0 ? 1 : 0, 1, 1, 1].map((x, i) => i === hl ? clamp((t % 3) / 1.2) : .35) }));
// in the heart: the drop at the heart's door; the heart beats big (SQUEEZE!); Pip: we stay in the heart?
function shotInHeart(t) { const b = beat519(t);
  return rideHeart519(t) + raft(t, 900 + 18 * b, 330 + 6 * Math.sin(t * 6), 150, {}) + crew(t, 890 + 18 * b, 255, 140, { say: { pip: ["r105b"] } })
    + sfxWord(t, LA("r105") + .2, 600, 700, "SQUEEZE!", { size: 72, d: 1.3, rot: -6 }) + chipA(t, MK("rsqueeze") - .1, 560, 560, "FEEL THAT SQUEEZE?", 44, P.sun)
    + chipA(t, MK("rstay") - .1, 560, 860, "STAY IN THE HEART?", 40, "#fff", "#8E86A8") + say("r105b", 960, 560, t, { maxW: 520 }); }
// 24 WIDE: out along a blood vessel to the body (WHOOSH!): the tube rushing, the drop fast; Basil: the squeeze pushes us out
function shotOut(t, o = {}) { if (o.bare) return rideTube519(t, { speed: 3 }); const sh = 8 * Math.sin(t * 23);
  return rideTube519(t, { speed: 3 }) + raft(t, 900, 720 + sh, 240, { tags: [["OXYGEN", 1], ["DIGESTED FOOD", 1], ["WATER", 1], ["CARBON DIOXIDE", .6]] }) + crew(t, 880, 600 + sh, 210, { say: { basil: ["r105c"] } })
    + sfxWord(t, LA("r105c") + .2, 1250, 340, "WHOOSH!", { size: 80, d: 1.3, rot: 8 }) + chipA(t, MK("rvessel") - .1, 520, 990, "A LONG BLOOD VESSEL", 42, "#fff", RED519)
    + chipA(t, MK("rtake") - .1, 1450, 990, "WHERE TO?", 42, P.sun) + say("r105c", 900, 250, t, { maxW: 560 }); }
// 25 TWO: a leg muscle: Momo and Pip big on the drop. o.off: the riders OXYGEN, DIGESTED FOOD and WATER hop up into the muscle (from MK
// o.off); o.on: CARBON DIOXIDE hops on (from MK o.on); o.say: {pip, momo}
function shotMuscle(t, o = {}) { const off = o.off ? clamp((t - MK(o.off) + .2) / 1.0) : o.offAll ? 1 : 0, on = o.on ? clamp((t - MK(o.on) + .2) / .8) : 0, sy = o.say || {};
  let s = rideMuscle519(t) + TF(980, 940, 1, drop519(t, 300, {}));
  s += riders519([["OXYGEN", 1, -330 * off], ["DIGESTED FOOD", 1, -380 * off], ["WATER", 1, -330 * off]], 900, 1000, 30, 12) + OP(on, TF(1500, 1000 - 60 * (1 - on), 1, tag519("CARBON DIOXIDE", 30)));
  s += stageCast("pip", 700, 860, 420, t, { look: 2, noreact: !sy.pip, shadow: false, poses: sy.pip ? act(sy.pip, "thinking", "pointing") : [[0, "surprised"]] })
    + stageCast("momo", 1240, 870, 480, t, { flip: true, look: -2, shadow: false, poses: sy.momo ? act(sy.momo, "surprised", "cheer") : [[0, "surprised"]] });
  return s + chipA(t, MK("rleg") - .1, 400, 560, "A LEG MUSCLE", 46, "#fff", "#7A1630") + (o.chips ? o.chips(t) : "") + [].concat(sy.pip || [], sy.momo || []).map((id) => say(id, 900, 230, t, { maxW: 560 })).join(""); }
// the leg picture for a close-up (s3.js legMuscle519, the riders going in)
const legPic = (t, px, py, r) => picBg("#EAF4FF")(t, px, py, r) + TF(px - 760 * .36, py - 300 * .36, .36, legMuscle519(t));
// 26 WIDE: back, the drop a darker red (WHEEE!): the darker vessel; Momo: it's moving again, darker red
function shotBack(t, o = {}) { if (o.bare) return rideTube519(t, { dark: 1, dir: -1 }); const dx = 40 * Math.sin(t * 1.1);
  return rideTube519(t, { dark: 1, dir: -1 }) + TF(980 + dx, 760, 1, `<g transform="scale(-1 1)">${drop519(t, 250, { dark: 1 })}</g>`) + riders519([["OXYGEN", 1], ["CARBON DIOXIDE", 1], ["CARBON DIOXIDE", 1]], 1040 + dx, 800, 26, 10)
    + crew(t, 990 + dx, 640, 210, { say: { momo: ["r107j"] } }) + sfxWord(t, LA("r107j") + .2, 540, 330, "WHEEE!", { size: 80, d: 1.3, rot: -8 })
    + chipA(t, MK("rdark") - .1, 560, 990, "DARKER RED", 44, "#fff", DRED519) + say("r107j", 980, 250, t, { maxW: 560 }); }
// the loop insert (Pip host): which way? BODY -> HEART (the arrow lit)
function shotLoopBack(t) { return softGround("#FFF6E4", "#FFFFFF", 265) + TF(900, 560, 1, loop519(t, { hl: 2 }))
    + chipA(t, MK("rway") - .1, 1400, 230, "WHICH WAY?", 46, P.sun) + chipA(t, MK("rback") - .1, 1400, 990, "BODY → HEART", 46, "#fff", DRED519)
    + host("pip", 1720, 1075, 380, t, "r107l", "thinking", "cheer", { flip: true }); }
// 27 MED: the trio wave goodbye from the darker drop (2-3 swings); Pip: round and round! time to go!
function shotWave(t, o = {}) { const w0 = LB("r108") + .1, base = softGround("#5A0E20", "#7A1E30", 271) + streaks518(t, 100, 1000, -1, 18, "#F4A0AC", 400);
  if (o.bare) return base;
  return base + TF(960, 900, 1, drop519(t, 330, { dark: 1 })) + stageCast("pip", 700, 760, 330, t, { look: -2, shadow: false, poses: [[0, "cheer"], [LA("r108") - .15, "sit"], [LB("r108") + .1, "waving"], [LB("r108") + 1.5, "sit"]] })
    + stageCast("momo", 1010, 760, 340, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0 - .3)] })
    + stageCast("basil", 1300, 762, 360, t, { flip: true, look: -2, shadow: false, poses: [[0, "sit"], ...waveOnce(w0)] }) + say("r108", 960, 250, t, { maxW: 520 }); }
// back to size: the trio on the stage by the big outline
function shotBackSize(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return bg("daystage") + `<rect x="${BW19.x - 300}" y="${BW19.y - 30}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>` + TF(BW19.x, BW19.y - 20, BW19.k, body519(t, { lungs: 1, lit: { heart: 1, vessels: 1 }, flow: 1 }))
    + stageCast("pip", 200, 1040, 330, t, { poses: [[0, "cheer"]], look: 3, jump: [[a + .1, 12]], achieved: true })
    + stageCast("momo", 460, 1045, 350, t, { poses: [[0, "cheer"]], look: 3 }) + stageCast("basil", 720, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }); }
const RS = (t0, kind, subj, label, render) => ({ t0, kind, subj, scene: "ride", label, away: 1, render: (t) => render(t) + HUD(t) });
const SH_RIDE = () => [
  /* 20 WIDE (the ride opens on its wide): the big body outline, the loop of the blood; the trio */
  { t0: LA("r101") - .1, kind: "WIDE", subj: ["body-loop", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big body outline, the lungs faint, the blood's loop (chevrons); the trio; Heart: Shrink down, everyone, and ride a drop of blood!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a blood vessel at the lungs */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRiver(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a blood vessel at the lungs` }),
  RS(MK("shrinkmove") + TRX.dur(TRS, "shrink"), "MED", ["pip", "momo", "basil", "drop"], "MEDIUM: the trio tiny on a red drop inside a blood vessel (SPLOOSH!); Basil: Red walls. A red river. Obviously.", (t) => shotRiver(t)),
  RS(gapCut("r102", "r103"), "WIDE", ["lungs-ride", "pip"], "WIDE: at the lungs (no arrows yet): AT THE LUNGS; Heart: Where are we now?; Pip (on the drop): We're at the lungs! They fill up with air.", (t) => shotLung(t, { v: 0 })),
  RS(gapCut("r103b", "r103c"), "CU", ["momo", "lungs-pic"], "CLOSE-UP: Momo (the lungs in a round panel): Heart: So what does the blood pick up here?; Momo: The air! The blood fills up with air!",
    (t) => cuWith(t, "momo", "r103d", { side: "R", g0: "#5A2A4A", g1: "#7A4A6A", seed: 221, pic: lungPic({}), pbg: "#F29AAE", pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("rpick") - .1, px, py - r - 50, "PICK UP WHAT?", 42) + chipS(t, MK("rair") - .1, px, py + r + 50, "THE AIR?", 46, "#fff", "#8E86A8") })),
  RS(gapCut("r103d", "r103e"), "WIDE", ["lungs-oxygen", "pip"], "WIDE: at the lungs: the green arrow grows from the air space into the blood; an OXYGEN rider hops on; Pip: The arrow says oxygen. Just one gas from the air goes in.", (t) => shotLung(t, { v: 1 })),
  RS(gapCut("r103f", "r103g"), "CU", ["basil", "lungs-co2"], "CLOSE-UP: Basil (the lungs in a round panel, the purple arrow out): Carbon dioxide. It leaves the blood, into the lungs, to be breathed out.",
    (t) => cuWith(t, "basil", "r103h", { g0: "#2A2A5A", g1: "#3E3E7E", seed: 225, pic: (t, px, py, r) => lungPic({ ox: 1, co: clamp((t - LA("r103g") + .2) / .8) })(t, px, py, r), pbg: "#F29AAE", pre: "thinking", post: "pointing",
      over: (t, px, py, r) => chipS(t, MK("rco2") - .1, px, py + r + 50, "CARBON DIOXIDE OUT", 40, "#fff", COC519) })),
  RS(gapCut("r103h", "r103i"), "WIDE", ["lungs-both", "momo"], "WIDE: at the lungs, both arrows: OXYGEN IN, CARBON DIOXIDE OUT, NOT AIR!; Momo (on the drop): So the blood takes in oxygen, and carbon dioxide is removed. Not air!", (t) => shotLung(t, { v: 2 })),
  RS(gapCut("r103i", "r104"), "MED", ["river-next", "basil"], "MEDIUM: the drop rides on along the blood vessel: WHERE NEXT?, STRAIGHT TO THE TOES?; Basil: Straight to the toes. Obviously.", (t) => shotRiver(t, { v: 1 })),
  RS(gapCut("r104b", "r104c"), "WIDE", ["into-heart", "momo"], "WIDE: the drop flows into the heart (THUMP-THUMP!): INTO THE HEART!; Momo: No, look! We're going into the heart!", (t) => shotIntoHeart(t)),
  RS(gapCut("r104c", "r104d"), "CU", ["basil", "loop-lungs-heart"], "CLOSE-UP: Basil (the loop in a round panel, LUNGS -> HEART lit): So blood flows from the lungs to the heart first. Noted.",
    (t) => cuWith(t, "basil", "r104d", { g0: "#5A3A1E", g1: "#7A5A2E", seed: 229, pic: loopPic(0), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rflows") - .1, px, py + r + 50, "LUNGS → HEART", 46, "#fff", RED519) })),
  ...msCard(1, MK("card2") + .05),
  RS(gapCut("m102", "r105"), "WIDE", ["in-heart", "pip"], "WIDE: inside the heart, the drop at its door; the heart squeezes (SQUEEZE!): FEEL THAT SQUEEZE?, STAY IN THE HEART?; Pip: We stay in the heart, safe and warm?", (t) => shotInHeart(t)),
  RS(gapCut("r105b", "r105c"), "WIDE", ["to-body", "basil"], "WIDE: the drop shoots out along a long blood vessel (WHOOSH!): A LONG BLOOD VESSEL, WHERE TO?; Basil: No. The squeeze pushes us out, into a long blood vessel.", (t) => shotOut(t)),
  RS(gapCut("r105d", "r106"), "TWO", ["leg-muscle", "momo", "pip"], "TWO-SHOT: Momo and Pip on the drop by a leg muscle (the riders still on): A LEG MUSCLE; Momo: We are at a leg muscle!; Heart: How did we get all the way down here?",
    (t) => shotMuscle(t, { say: { momo: ["r106"] }, chips: (t) => chipA(t, MK("rhow") - .1, 1580, 250, "HOW DID WE GET HERE?", 40, P.sun) })),
  RS(gapCut("r106b", "r106c"), "CU", ["momo", "loop-heart-body"], "CLOSE-UP: Momo (the loop in a round panel, HEART -> BODY lit): The heart pumped us here, through the blood vessels, to the rest of the body!",
    (t) => cuWith(t, "momo", "r106c", { g0: "#2A5A4A", g1: "#3E7A64", seed: 233, pic: loopPic(1), pbg: "#FFF6E4", pre: "thinking", post: "cheer",
      over: (t, px, py, r) => chipS(t, MK("rpumps") - .1, px, py - r - 50, "HEART → BODY", 46, "#fff", RED519) + chipS(t, MK("rrest") - .1, px, py + r + 50, "TO THE REST OF THE BODY", 38) })),
  ...msCard(2, MK("card3") + .05),
  RS(gapCut("m103", "r107"), "TWO", ["leg-riders", "momo", "pip"], "TWO-SHOT: Momo and Pip on the drop by the leg muscle, the riders on the drop: LOOK AT THE RIDERS; Momo: They're all just enjoying the ride?",
    (t) => shotMuscle(t, { say: { momo: ["r107b"] }, chips: (t) => chipA(t, MK("rriders") - .1, 1580, 250, "LOOK AT THE RIDERS", 40, P.sun) + chipA(t, MK("renjoy") - .1, 1580, 350, "JUST RIDING?", 40, "#fff", "#8E86A8") })),
  RS(gapCut("r107b", "r107c"), "INS", ["leg-off", "pip"], "INSERT: a leg muscle: OXYGEN, DIGESTED FOOD and WATER hop off the drop into the muscle (arrows up); Pip (host): No, look. Some riders hop off, into the leg muscle!",
    (t) => shotDeliver(t, { off: "rhop", host: ["pip", "r107c"] })),
  RS(gapCut("r107c", "r107d"), "CU", ["basil", "leg-pic"], "CLOSE-UP: Basil (the leg and its muscles in a round panel): Heart: Why might the muscle need them?; Basil: To keep working. Running in PE is hard work. Obviously.",
    (t) => cuWith(t, "basil", "r107e", { g0: "#1E3A5A", g1: "#2E5A7E", seed: 237, pic: legPic, pbg: "#EAF4FF", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rneed") - .1, px, py - r - 50, "WHY?", 46) + chipS(t, MK("rwork") - .1, px, py + r + 50, "TO KEEP WORKING", 44, "#fff", "#2F5F88") })),
  RS(gapCut("r107e", "r107f"), "TWO", ["leg-co2", "momo", "pip"], "TWO-SHOT: Momo and Pip by the leg muscle: CARBON DIOXIDE hops on the drop; Momo: Carbon dioxide hops on! The blood takes it away.",
    (t) => shotMuscle(t, { offAll: 1, on: "rco2b", say: { momo: ["r107g"] }, chips: (t) => chipA(t, MK("rhopon") - .1, 1580, 250, "WHICH HOPS ON?", 40, P.sun) + chipA(t, MK("raway") - .1, 1580, 350, "TAKEN AWAY", 40, "#fff", COC519) })),
  RS(gapCut("r107g", "r107h"), "CU", ["basil", "drop-dark"], "CLOSE-UP: Basil (the darker drop in a round panel): It is used up. It stops here. Obviously.",
    (t) => cuWith(t, "basil", "r107i", { g0: "#3A1E2A", g1: "#5A2E3E", seed: 241, pic: (t, px, py, r) => picBg("#F3E4EA")(t, px, py, r) + TF(px + 40, py + 10, 1, drop519(t, 120, { dark: 1 })) + riders519([["CARBON DIOXIDE", 1], ["OXYGEN", 1]], px - 10, py + 120, 24, 8), pbg: "#F3E4EA", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rstops") - .1, px, py + r + 50, "IT STOPS HERE?", 42, "#fff", "#8E86A8") })),
  RS(gapCut("r107i", "r107j"), "WIDE", ["back-dark", "momo"], "WIDE: the drop, a darker red, moving again (WHEEE!): DARKER RED; Momo: No, it's moving again! And it's a darker red now.", (t) => shotBack(t)),
  RS(gapCut("r107j", "r107k"), "INS", ["loop-back", "pip"], "INSERT: the blood's loop, BODY -> HEART lit: WHICH WAY?; Pip (host): Back up to the heart!", (t) => shotLoopBack(t)),
  RS(gapCut("r107l", "r107m"), "CU", ["basil", "loop-heart-lungs"], "CLOSE-UP: Basil (the loop in a round panel, HEART -> LUNGS lit): Heart: And where does the heart send it next?; Basil: To the lungs again, for more oxygen. Hmm. Noted.",
    (t) => cuWith(t, "basil", "r107n", { g0: "#5A2A4A", g1: "#7A4A6A", seed: 245, pic: loopPic(3), pbg: "#FFF6E4", pre: "thinking", post: "arms_crossed",
      over: (t, px, py, r) => chipS(t, MK("rsend") - .1, px, py - r - 50, "SENT WHERE?", 42) + chipS(t, MK("rlungs2") - .1, px, py + r + 50, "HEART → LUNGS", 46, "#fff", DRED519) })),
  RS(gapCut("r107n", "r108"), "MED", ["pip", "momo", "basil", "drop-dark"], "MEDIUM: the trio wave goodbye from the darker drop; Pip: Um... round and round! Time to go!", (t) => shotWave(t)),
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big body outline", render: (t) => shotBackSize(t) + HUD(t) },
  ...msCard(3, MK("card4") + .05),
];
