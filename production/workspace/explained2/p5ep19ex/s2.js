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

const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;
const ringTrace = (x, y, r) => `M${n2(x - r)} ${n2(y)} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
const B2S = (B, x, y) => [B.x + x * B.k, B.y + y * B.k];   // a body point -> the screen

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 14 INSERT: the body outline on a pale rose ground: the circulatory system: the heart, then the blood vessels lit (chips HEART, BLOOD
// VESSELS, BLOOD with plain lines; a red ring traced round the heart). CIRCULATORY SYSTEM and BLOOD VESSELS pop in the space at the right.
const BZ = { x: 620, y: 1040, k: .95 };
function shotBodyCS(t, o = {}) { const lh = o.bare ? 1 : clamp((t - MK("zheart") + .2) / .4), lv = o.bare ? 1 : clamp((t - MK("kwbv") + .2) / .5);
  const s = plainBackdrop({ c0: "#FFF6F4", c1: "#F4D9DD" }) + TF(BZ.x, BZ.y, BZ.k, body519(t, { dim: .55 * (1 - Math.max(lh, lv) * 0), lit: { heart: lh, vessels: lv }, flow: lv }));
  if (o.bare) return s; const [hx, hy] = B2S(BZ, ...BODY519.heart), [ax, ay] = B2S(BZ, 200, -600), [lx, ly] = B2S(BZ, 76, -260);
  return s + LAB(redTrace(ringTrace(hx, hy, 74), clamp((t - MK("zheart") + .1) / .6), 8))
    + chipA(t, MK("zheart") - .1, 1100, 330, "HEART", 46, "#fff", "#7A1630") + leadA(t, MK("zheart") - .1, 1000, 340, hx + 60, hy)
    + chipA(t, MK("kwbv") + 2.55, 1180, 560, "BLOOD VESSELS", 44, "#fff", RED519) + leadA(t, MK("kwbv") + 2.55, 990, 570, ax + 26, ay)
    + chipA(t, MK("zblood") - .1, 1120, 760, "BLOOD", 46, "#fff", "#B5162E") + leadA(t, MK("zblood") - .1, 1000, 770, lx + 10, ly); }
// 15 WIDE: the stage: the big body outline on a stand at the right; the trio at the left; Heart: ZOOM IN!
const BW19 = { x: 1100, y: 1050, k: .8 };   /* left of the key-word shelf (top right) */
function shotBodyWide(t, o = {}) { const s = bg("daystage") + `<rect x="${BW19.x - 300}" y="${BW19.y - 30}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BW19.x, BW19.y - 20, BW19.k, body519(t, { lit: { heart: 1, vessels: 1 }, flow: 1 }));
  return s + stageCast("pip", 200, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 460, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 })
    + stageCast("basil", 720, 1050, 370, t, { poses: [[0, "thinking"]], look: 3 }); }
const zoomPt = () => B2S({ ...BW19, y: BW19.y - 20 }, ...BODY519.heart);
// 16 INSERT: the chest close (the body outline big, a pale sun ground): the maroon heart a little to the body's left, red-traced (THUMP-
// THUMP!); chips HEART, A STRONG MUSCLE, IN THE CHEST; PUMPS pops
const BC = { x: 900, y: 2420, k: 2.9 };
function shotHeart(t, o = {}) { const s = plainBackdrop({ c0: "#FFF8E2", c1: "#F6DFA8" }) + TF(BC.x, BC.y, BC.k, body519(t, { lungs: .35, dim: .65, lit: { heart: 1 } }));
  if (o.bare) return s; const [hx, hy] = B2S(BC, ...BODY519.heart);
  return s + LAB(redTrace(ringTrace(hx, hy, 150), clamp((t - LA("z103") - .1) / .7), 10)) + sfxWord(t, MK("zmuscle") - .3, 560, 330, "THUMP-THUMP!", { size: 64, d: 1.4, rot: -8 })
    + chipA(t, LA("z103") - .1, 1500, 560, "HEART", 56, "#fff", "#7A1630") + leadA(t, LA("z103") - .1, 1330, 570, hx + 120, hy)
    + chipA(t, MK("zchest") - .1, 1500, 690, "IN THE CHEST", 42, P.sun) + chipA(t, MK("zmuscle") - .1, 1500, 810, "A STRONG MUSCLE", 42, "#fff", "#2F5F88"); }
// 17 CLOSE-UP: Pip (wondering: the size of my fist?), the heart in a round panel beside him (a deep teal ground)
function shotPipFist(t) { return softGround("#0F4A5A", "#1E6A7A", 171) + roundPanel(1250, 640, 270, `<rect x="950" y="340" width="600" height="600" fill="#FFF0F3"/>` + TF(1250, 670, 1.12, heart519(t, 1)), "#FFF0F3", "pf519")
    + chipA(t, MK("zfist") - .1, 1250, 965, "FIST-SIZED?", 46, P.sun)
    + stageCast("pip", 600, 1420, 1150, t, { look: 2, poses: [[0, "thinking"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "thinking"]] }) + say("z104", 1080, 170, t, { maxW: 600 }); }
// 18 INSERT: the blood vessels lit on a deep navy ground: the whole outline, the vessels glowing out to the fingers and the toes (rings traced
// round a hand and a foot); chips BLOOD VESSELS (lit), TUBES, TO EVERY PART
const BV = { x: 760, y: 1050, k: .98 };
function shotVessels(t) { const [fx, fy] = B2S(BV, -232, -380), [tx, ty] = B2S(BV, -100, -22), [ax, ay] = B2S(BV, 205, -600);
  return softGround("#1E2A5A", "#2E3E7E", 181) + TF(BV.x, BV.y, BV.k, body519(t, { dim: .6, lit: { vessels: 1 }, flow: 1 }))
    + LAB(redTrace(ringTrace(fx, fy, 62), clamp((t - MK("zevery") + .1) / .5), 8) + redTrace(ringTrace(tx, ty, 66), clamp((t - MK("zevery") - .2) / .5), 8))
    + chipA(t, MK("znext") - .1, 1400, 560, "BLOOD VESSELS", 50, "#fff", RED519) + leadA(t, MK("znext") - .1, 1180, 570, ax + 20, ay)
    + chipA(t, MK("ztubes") - .1, 1400, 690, "TUBES", 46, P.sun) + chipA(t, MK("zevery") - .1, 1400, 820, "TO EVERY PART", 46, "#fff", "#2F5F88"); }
// 19 INSERT: one blood vessel cut away on a mint ground: the red blood flowing inside, the way the arrow points; BLOOD, FLOWS INSIDE
function shotCut(t) { return softGround("#DFF5EA", "#FFFFFF", 191) + TF(900, 560, 1, vesselCut519(t, 1400, 300, {}))
    + LAB(redTrace("M384 352 H1416 A208 208 0 0 1 1416 768 H384 A208 208 0 0 1 384 352Z", clamp((t - LA("z106") - .1) / .9), 8)) + chipA(t, LA("z106") - .1, 900, 200, "BLOOD", 56, "#fff", "#B5162E")
    + chipA(t, MK("zflows") - .1, 700, 900, "FLOWS INSIDE", 46, P.sun); }
const SH_ZOOM = () => [
  /* 14 INSERT (the zoom opens on its full-frame insert): the body outline: the circulatory system */
  { t0: SCN.zoom.t0, kind: "INS", subj: ["body-circulatory"], scene: "zoom", label: "INSERT: the body outline: the circulatory system: the heart and a network of red blood vessels to the head, arms and legs, lit; HEART, BLOOD VESSELS, BLOOD (CIRCULATORY SYSTEM and BLOOD VESSELS pop)", render: (t) => shotBodyCS(t) + HUD(t) },
  /* 15 WIDE: the trio beside the big outline on the stage; Heart: ZOOM IN! */
  { t0: kwCut("z101", "z102", "kwbv"), kind: "WIDE", subj: ["pip", "momo", "basil", "body-outline"], scene: "zoom", label: "WIDE: the trio beside the big body outline on the stage; Heart: Let's look closer. ZOOM IN!", render: (t) => shotBodyWide(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the chest */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["chest"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the chest",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, shotBodyWide(t, { bare: 1 }), shotHeart(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 560, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["heart"], scene: "zoom", label: "INSERT: the chest close: the maroon heart a little to the body's left, red-traced (THUMP-THUMP!): HEART, IN THE CHEST, A STRONG MUSCLE (PUMPS pops)", away: 1, render: (t) => shotHeart(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwpumps"), kind: "CU", subj: ["pip", "heart"], scene: "zoom", label: "CLOSE-UP: Pip: Um... is it about the size of my fist? (the heart in a round panel beside him: FIST-SIZED?)", render: (t) => shotPipFist(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["vessels"], scene: "zoom", label: "INSERT: the blood vessels lit, branching to the fingers and the toes (rings traced): BLOOD VESSELS, TUBES, TO EVERY PART", away: 1, render: (t) => shotVessels(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["vessel-cut"], scene: "zoom", label: "INSERT: one blood vessel cut away: red blood flowing inside, the way the arrow points: BLOOD, FLOWS INSIDE", away: 1, render: (t) => shotCut(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 20 WIDE: the stage: the big body outline (the lungs faint, the loop of the blood: chevrons) at the right; the trio at the left
function shotRideWide(t) { return bg("daystage") + `<rect x="${BW19.x - 300}" y="${BW19.y - 30}" width="600" height="40" rx="14" fill="#A9703C" stroke="#7E4F27" stroke-width="6"/>`
    + TF(BW19.x, BW19.y - 20, BW19.k, body519(t, { lungs: 1, lit: { heart: 1, vessels: 1 }, flow: 1 }))
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
    + stageCast("basil", 720, 1050, 370, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("momo", 460, 1045, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 200, 1040, 330, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => B2S({ ...BW19, y: BW19.y - 20 }, -90, -620);   // a blood vessel at the lungs
// the drop with its riders standing on it (screen units): the drop at (x, y) of half-width r; o.tags = [[word, alpha, dy], ...] on its front
function raft(t, x, y, r, o = {}) { return TF(x, y, 1, drop519(t, r, { dark: o.dark })) + (o.tags ? riders519(o.tags, x - r * .25, y + r * .18, o.tz || 28, 10) : ""); }
// the trio standing on the drop (positions relative to the drop; drawn in screen units so the kit can take them out)
function crew(t, x, y, h, o = {}) { const bob = 6 * Math.sin(t * 7);
  return stageCast("pip", x - h * .78, y + bob, h * .92, t, { noreact: true, shadow: false, poses: o.pp || [[0, "surprised"]] })
    + stageCast("momo", x, y - bob, h * .96, t, { noreact: true, shadow: false, poses: o.mp || [[0, "cheer"]] })
    + stageCast("basil", x + h * .78, y + bob, h, t, { shadow: false, flip: true, poses: o.bp || [[0, "surprised"]], ...(o.bo || {}) }); }
// 21 MED: inside a blood vessel: the trio tiny on a red drop (SPLOOSH!); Basil: red walls, a red river
function shotRiver(t, o = {}) { if (o.bare) return rideTube519(t, {}); const dx = 30 * Math.sin(t * 1.3);
  return rideTube519(t, {}) + raft(t, 980 + dx, 760, 280, {}) + crew(t, 960 + dx, 620, 260, { bp: [[0, "thinking"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "arms_crossed"]] })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .1, 380, 330, "SPLOOSH!", { size: 76, d: 1.2, rot: -8 }) + say("r102", 960, 250, t, { maxW: 560 })
    + chipA(t, MK("rriver") - .1, 1560, 990, "A BLOOD VESSEL", 40, "#fff", "#7A1630"); }
// 22 WIDE: at the lungs: the air spaces above, the blood below; OXYGEN in (a green arrow), CARBON DIOXIDE out (a purple arrow); the riders on
// the drop change (one OXYGEN hops on; one CARBON DIOXIDE hops off)
function shotLung(t) { const ox = clamp((t - MK("roxy") + .2) / .6), co = clamp((t - MK("rco2") + .2) / .6), dx = 20 * Math.sin(t * 1.2);
  const tags = [["OXYGEN", 1, 0], ["OXYGEN", ox, -40 * (1 - ox)], ["CARBON DIOXIDE", 1 - co, -60 * co]];
  return rideLung519(t, { ox, co }) + raft(t, 960 + dx, 830, 240, { tags, tz: 28 }) + crew(t, 940 + dx, 712, 200, {})
    + chipA(t, MK("rlungs") - .1, 960, 220, "AT THE LUNGS", 46, P.sun) + chipA(t, MK("roxy") - .1, 640, 340, "OXYGEN IN", 44, "#fff", OXC519)
    + chipA(t, MK("rco2") - .1, 1290, 340, "CARBON DIOXIDE OUT", 40, "#fff", COC519); }
// 23 WIDE: into the heart: the drop rides the blood vessel from the lungs into the big beating heart (THUMP-THUMP!); LUNGS -> HEART
function shotIntoHeart(t) { const u = clamp((t - LA("r104") + .3) / 3.2);
  return rideHeart519(t) + raft(t, lerp(260, 900, eio(u)), 330 + 6 * Math.sin(t * 6), 120, {}) + crew(t, lerp(250, 890, eio(u)), 270, 110, {})
    + sfxWord(t, LA("r104") + .4, 740, 700, "THUMP-THUMP!", { size: 70, d: 1.5, rot: -6 }) + chipA(t, MK("rflows") - .1, 560, 600, "LUNGS → HEART", 50, "#fff", RED519); }
// 24 WIDE: out along a blood vessel to the body (WHOOSH!): the tube rushing, the drop fast; HEART -> BODY
function shotOut(t, o = {}) { if (o.bare) return rideTube519(t, { speed: 3 }); const sh = 8 * Math.sin(t * 23);
  return rideTube519(t, { speed: 3 }) + raft(t, 900, 720 + sh, 240, { tags: [["OXYGEN", 1], ["DIGESTED FOOD", 1], ["WATER", 1], ["CARBON DIOXIDE", .6]] })   /* fix 12 Dec: a little carbon dioxide rides too (both gases, as the side scene says) */ + crew(t, 880, 600 + sh, 210, {})
    + sfxWord(t, LA("r105") + .2, 1430, 340, "WHOOSH!", { size: 80, d: 1.3, rot: 8 }) + chipA(t, MK("rpumps") - .1, 520, 250, "HEART → BODY", 50, "#fff", RED519)
    + chipA(t, MK("rrest") - .1, 1450, 990, "TO THE REST OF THE BODY", 38, P.sun); }
// 25 TWO: a leg muscle: Momo and Pip big on the drop; OXYGEN, DIGESTED FOOD and WATER hop off up into the muscle, CARBON DIOXIDE hops on
function shotMuscle(t) { const off = clamp((t - LB("r106") + .2) / 1.0), on = clamp((t - LB("r106") - .4) / .8);
  let s = rideMuscle519(t) + TF(980, 940, 1, drop519(t, 300, {}));
  s += riders519([["OXYGEN", 1, -330 * off], ["DIGESTED FOOD", 1, -380 * off], ["WATER", 1, -330 * off]], 900, 1000, 30, 12) + OP(on, TF(1500, 1000 - 60 * (1 - on), 1, tag519("CARBON DIOXIDE", 30)));
  s += stageCast("pip", 700, 860, 420, t, { look: 2, noreact: true, shadow: false, poses: [[0, "surprised"]] })
    + stageCast("momo", 1240, 870, 480, t, { flip: true, look: -2, shadow: false, poses: [[0, "surprised"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "cheer"]] });
  return s + chipA(t, MK("rleg") - .1, 400, 560, "A LEG MUSCLE", 46, "#fff", "#7A1630") + say("r106", 900, 230, t, { maxW: 560 }); }
// 26 WIDE: back, the drop a darker red, to the heart and on to the lungs (WHEEE!): the darker vessel; BODY -> HEART -> LUNGS (the loop small)
function shotBack(t, o = {}) { if (o.bare) return rideTube519(t, { dark: 1, dir: -1 }); const dx = 40 * Math.sin(t * 1.1);
  return rideTube519(t, { dark: 1, dir: -1 }) + TF(980 + dx, 760, 1, `<g transform="scale(-1 1)">${drop519(t, 250, { dark: 1 })}</g>`) + riders519([["OXYGEN", 1], ["CARBON DIOXIDE", 1], ["CARBON DIOXIDE", 1]], 1040 + dx, 800, 26, 10)
    + crew(t, 990 + dx, 640, 210, {}) + sfxWord(t, LA("r107") + .2, 540, 330, "WHEEE!", { size: 80, d: 1.3, rot: -8 })
    + chipA(t, MK("rback") - .1, 1350, 990, "BODY → HEART → LUNGS", 44, "#fff", DRED519) + chipA(t, LA("r107") - .1, 560, 990, "DARKER RED", 40, P.sun); }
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
const SH_RIDE = () => [
  /* 20 WIDE (the ride opens on its wide): the big body outline, the loop of the blood; the trio */
  { t0: LA("r101") - .1, kind: "WIDE", subj: ["body-loop", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the stage: the big body outline, the lungs faint, the blood's loop (chevrons); the trio; Heart: Shrink down, everyone, and ride a drop of blood!", render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Flow Rush SHRINK in (the transition kit, ../transitions.js): the trio into a blood vessel at the lungs */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotRiver(t, { bare: 1 }), at: ridePt(), tint: TRT, scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into a blood vessel at the lungs` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio tiny on a red drop inside a blood vessel (SPLOOSH!); Basil: Red walls. A red river. Obviously.", away: 1, render: (t) => shotRiver(t) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["lungs-ride"], scene: "ride", label: "WIDE: at the lungs: OXYGEN in (a green arrow), CARBON DIOXIDE out (a purple arrow); the riders on the drop change", away: 1, render: (t) => shotLung(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "WIDE", subj: ["into-heart"], scene: "ride", label: "WIDE: the drop flows into the heart (THUMP-THUMP!): LUNGS → HEART", away: 1, render: (t) => shotIntoHeart(t) + HUD(t) },
  ...msCard(1, MK("card2") + .05),
  { t0: gapCut("m102", "r105"), kind: "WIDE", subj: ["to-body"], scene: "ride", label: "WIDE: the drop shoots out along a blood vessel to a leg (WHOOSH!): HEART → BODY", away: 1, render: (t) => shotOut(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "TWO", subj: ["pip", "momo", "leg-muscle"], scene: "ride", label: "TWO-SHOT: Momo and Pip by a leg muscle: OXYGEN, DIGESTED FOOD and WATER hop off into the muscle, CARBON DIOXIDE hops on; Momo: Ooh! We are at a leg muscle!", away: 1, render: (t) => shotMuscle(t) + HUD(t) },
  ...msCard(2, MK("card3") + .05),
  { t0: gapCut("m103", "r107"), kind: "WIDE", subj: ["back-dark"], scene: "ride", label: "WIDE: the drop, a darker red, flows back to the heart and on to the lungs (WHEEE!): BODY → HEART → LUNGS", away: 1, render: (t) => shotBack(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["pip", "momo", "basil", "drop-dark"], scene: "ride", label: "MEDIUM: the trio wave goodbye from the darker drop; Pip: Um... round and round! Time to go!", away: 1, render: (t) => shotWave(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size on the stage */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotWave(t, { bare: 1 }), dst: shotBackSize, from: [960, 600], tint: TRT, scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size on the stage` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "stage-back"], scene: "ride", label: "WIDE: back to size: the trio on the stage by the big body outline", render: (t) => shotBackSize(t) + HUD(t) },
  ...msCard(3, MK("card4") + .05),
];
