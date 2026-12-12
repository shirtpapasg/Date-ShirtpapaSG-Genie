// s2.js: P5 EP13 Explained: ZOOM IN! (Dr Binocs style: the dive from the washroom into the running tap's stream onto one big clear drop; then
// one idea at a time, each on its own ground: a big drop and four living things round it (a plant, a fish, a pupil drinking, a cat lapping):
// ALL LIVING THINGS NEED WATER (LIFE PROCESSES pops); a cut-away plant: water from the soil into the roots and up (GROW AND MAKE FOOD, ROOTS
// ABSORB WATER); a bean swelling with water, its root out (GERMINATION); a cat at its bowl | fish in a pond (STAY ALIVE, FISH LIVE IN WATER);
// Momo with her water bottle (AT RECESS); the bench: a watered plant 9 OUT OF 10 | no water 2 OUT OF 10 (it droops, still green)) and THE RIDE
// FROM THE RESERVOIR TO THE TAP (The Magic School Bus: the Bubble Pop shrink into the reservoir; the trio ride a big clear drop (SPLOSH!); Pip:
// it is a long way; the rain fills the reservoir; the waterworks (CLEANED); the pipes to the HDB homes (WHOOSH!); out of the tap and down the drain
// (GLUG-GLUG!); Basil in the drain pipe: all that way, for nothing!; back at the reservoir: CLEAN, FRESH WATER IS LIMITED (LIMITED and CONSERVE
// pop); Pip: save every drop!; the Bubble Pop POP! back to the washroom). Camera moves: the two of the episode. MARK SENTENCE CARD 1 (Momo)
// follows the bench (s3.js msCard(0)).
const TRS = "bubble";   // the SHRINK / POP! transition style (../transitions.js): Bubble Pop, the theme map's style for water (P5 EP9-14)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// a round picture panel (screen units): a white rim, the picture clipped inside
const roundPanel = (x, y, r, inner, bgc, id) => `<g filter="url(#drop)"><circle cx="${x}" cy="${y}" r="${r}" fill="${bgc}"/></g><clipPath id="${id}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><g clip-path="url(#${id})">${inner}</g><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#fff" stroke-width="9"/>`;

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the washroom, the middle tap running; the trio look at the stream
function zoomSrc(t) { return washWide(t, { brush: false, pp: [[0, "pointing"]], bp: [[0, "thinking"]], mp: [[0, "surprised"]] }); }
const zoomPt = () => { const [mx, my] = TAPMOUTH513(SINK513[1], CTOP513 - 22, 1); return [mx, my + 50]; };
// 17: a big clear drop in the middle; four living things round it, each in its own round panel: a plant, a fish, a pupil drinking, a cat
// lapping; ALL LIVING THINGS NEED WATER; LIFE PROCESSES pops (top middle)
const LIFEP = [[330, 340, "plant"], [330, 790, "fish"], [1340, 330, "pupil"], [1600, 790, "cat"]];
function lifePic(t, k) { if (k === "plant") return `<rect x="-200" y="-200" width="400" height="400" fill="#E2F5E6"/><rect x="-200" y="120" width="400" height="90" fill="#B9875A"/>` + TF(0, 126, .5, potPlant513(t, { wet: 1 }));
  if (k === "fish") return `<rect x="-200" y="-200" width="400" height="400" fill="url(#e513Clear)"/><path d="M-200 -120 q50 -12 100 0 t100 0 t100 0 t100 0" stroke="#D6F0FF" stroke-width="5" fill="none"/>` + fishGo513(t, 0, 10, .95, 14, 1) + `<path d="M-150 200 q10 -80 0 -150 M140 200 q-14 -70 0 -130" stroke="#3FA845" stroke-width="10" fill="none"/>`;
  if (k === "pupil") return `<rect x="-200" y="-200" width="400" height="400" fill="#FFF0D8"/>` + TF(-14, 236, .8, kid513(t));   /* reframed (audit): the face clear, the bottle tipped up at the mouth */
  return `<rect x="-200" y="-200" width="400" height="400" fill="#F2E6FF"/><rect x="-200" y="96" width="400" height="104" fill="#C9B8E0"/>` + TF(-84, 100, .5, cat513(t)); }   /* reframed: the whole cat in the panel */
function shotLife(t, o = {}) { let s = softGround("#1F4E7A", "#2E6A9E", 161) + bigDrop512(960, 560, 210) + `<ellipse cx="900" cy="490" rx="40" ry="56" fill="#fff" opacity=".7"/>`;
  if (o.bare) return s;
  LIFEP.forEach(([x, y, k], i) => { const a = MK("zall") - .3 + i * .3; if (t < a) return; s += TF(x, y, spring(t, a, .45), roundPanel(0, 0, 150, lifePic(t, k), "#fff", "lp513_" + i))
    + LAB(OP(clamp((t - a) / .3), `<path d="M${n2(lerp(x, 960, .32))} ${n2(lerp(y, 560, .32))} L${n2(lerp(x, 960, .62))} ${n2(lerp(y, 560, .62))}" stroke="#BFE6FF" stroke-width="8" stroke-linecap="round" stroke-dasharray="4 16"/>`)); });
  return s + chip(t, MK("zall") + .3, 960, 990, "ALL LIVING THINGS NEED WATER", 48, P.sun); }
// 18: plants (a sky and soil ground): the cut-away plant, water drops from the soil into the roots and up the stem; GROW AND MAKE FOOD; THE
// ROOTS ABSORB WATER FROM THE SOIL (the roots light up)
function shotPlant(t) { const r = MK("zroots") - .2;
  return `<rect width="1920" height="1080" fill="url(#e512Sky)"/><rect y="640" width="1920" height="440" fill="#6E4A2C"/>` + sunDisc512(260, 160, 70)
    + TF(960, 650, 1.05, plantX02(t, { see: clamp((t - r) / .6), lit: { roots: .8 * pulse(t, r, .05, 2.2), leaves: .6 * pulse(t, MK("zgrow") - .2, .05, 1.4) } }))
    + chip(t, MK("zgrow") - .2, 470, 220, "GROW AND MAKE FOOD", 46, "#fff", "#1F7A3A")
    + chip(t, r + .1, 960, 1010, "THE ROOTS ABSORB WATER FROM THE SOIL", 42, "#fff", "#2F6FA8"); }
// 19: seeds (a warm ground): a bean drinking in water drops, swelling, its root out: GERMINATION
function cotton513(t, front) { let s = ""; for (let i = 0; i < 13; i++) { const x = 560 + i * 67, y = (front ? 742 : 704) + 14 * Math.sin(i * 2.1), r = 52 + 16 * h513(i, 81) + (front ? 6 : 0);
    s += `<circle cx="${x}" cy="${n2(y)}" r="${n2(r)}" fill="${front ? "#EEF3F6" : "#E2EAF0"}" stroke="#C3CED8" stroke-width="3"/>`; }
  return s + (front ? `<rect x="520" y="742" width="880" height="56" fill="#EEF3F6"/>` + [...Array(9)].map((_, i) => `<path d="M${600 + i * 90} ${n2(752 + 8 * Math.sin(i))} q14 -6 28 0" stroke="#AFC6D8" stroke-width="4" fill="none" opacity=".8"/>`).join("") : ""); }
function shotSeed(t) { const a = LA("z104") - .4, u = clamp((t - a) / 2.2), drops = [0, 1, 2].map((i) => { const p = (t * .9 + i / 3) % 1; return drop510(1222, 300 + p * 380, 20, 1 - p * .6); }).join("");
  const dish = (front) => front ? `<path d="M450 760 Q450 840 960 846 Q1470 840 1470 760" fill="#D8EEF8" fill-opacity=".45" stroke="#8EB4CC" stroke-width="7"/><path d="M470 774 Q960 800 1450 774" stroke="#fff" stroke-width="5" opacity=".7" fill="none"/>`
    : `<ellipse cx="960" cy="760" rx="510" ry="70" fill="#CFE6F2" fill-opacity=".5" stroke="#8EB4CC" stroke-width="6"/>`;
  return softGround("#E8C27A", "#F6DDA6", 171) + `<rect y="800" width="1920" height="280" fill="#C8955E"/><path d="M0 800 H1920" stroke="#7E4F27" stroke-width="8"/>` + dish(0) + cotton513(t, 0)
    + TF(960, 600, 1, bean56(t, { a: 200, s: u, u: clamp(u * 1.4), r: .45 * clamp((u - .3) * 1.6) }), 0, .74)
    + OP(.78, cotton513(t, 1)) + dish(1)
    + `<g transform="translate(1222 150) rotate(8)"><rect x="-22" y="0" width="44" height="120" rx="12" fill="#E6F4FB" fill-opacity=".8" stroke="#6E8496" stroke-width="5"/><path d="M-10 120 L0 170 L10 120Z" fill="#E6F4FB" stroke="#6E8496" stroke-width="5"/><rect x="-30" y="-70" width="60" height="76" rx="26" fill="#E8604C" stroke="#8A3A2A" stroke-width="5"/></g>` + drops
    + chip(t, MK("zseed") - .1, 470, 900, "SEEDS NEED WATER", 46, "#fff", "#7A4A1E") + chip(t, MK("zgerm") - .1, 1420, 900, "GERMINATION", 52, P.sun); }
// 20: animals (two halves): a cat lapping from its bowl on a kitchen floor | fish swimming in a pond; STAY ALIVE; FISH LIVE IN WATER
function shotAnimals(t) { const f = MK("zfish") - .4;
  return `<rect width="960" height="1080" fill="#F6E7D2"/><rect y="760" width="960" height="320" fill="#D9B98E"/>` + TF(380, 780, 1.15, cat513(t))
    + `<rect x="960" width="960" height="1080" fill="url(#e513Clear)"/><path d="M960 120 q60 -14 120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0 t120 0" stroke="#D6F0FF" stroke-width="6" fill="none"/>`
    + `<path d="M1040 1080 q20 -140 0 -260 M1200 1080 q-16 -110 0 -200 M1820 1080 q14 -160 0 -300" stroke="#3FA845" stroke-width="14" fill="none"/>`
    + fishGo513(t, 1440, 520, 1.05, 70, .8) + fishGo513(t, 1660, 780, .7, -60, .7, 0, 2) + fishGo513(t, 1200, 360, .6, 50, .9, 1, 4)
    + `<path d="M960 0 V1080" stroke="#fff" stroke-width="10"/>`
    + chip(t, MK("zalive") - .2, 480, 200, "ANIMALS: STAY ALIVE", 46, "#fff", "#7A4A1E") + chip(t, f, 1440, 960, "FISH LIVE IN WATER", 46, "#fff", "#1F5F95"); }
// 21 CU: Momo (her talking painting on her line), her water bottle big on the bench beside her (not in her paws), AT RECESS (a coral ground)
function shotMomoBottle(t) { return softGround("#C2504A", "#E07A6A", 101) + `<rect y="980" width="1920" height="100" fill="#A9703C"/>` + TF(1380, 985, 2.4, bottle56())
  + chip(t, MK("zbottle") - .1, 1380, 380, "AT RECESS", 50, P.sun)
  + stageCast("momo", 600, 1430, 1170, t, { look: 2, poses: [[0, "cheer"], [LA("z106") - .15, "sit"], [LB("z106") + .1, "cheer"]] }) + say("z106", 1080, 200, t, { maxW: 560 }); }
// 22: the bench (a lab-green ground): two pots; WATERED: upright, 9 OUT OF 10 | NO WATER: drooping, still green, 2 OUT OF 10
const scoreTag = (t, t0, x, y, n, col) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), `<g filter="url(#dropS)"><rect x="-150" y="-62" width="300" height="124" rx="30" fill="${col}" stroke="#fff" stroke-width="7"/></g>` + T(-36, 26, String(n), 82, "#fff") + T(56, 0, "OUT", 30, "#fff") + T(56, 34, "OF 10", 30, "#fff")));
function shotBench(t) { const d = clamp((t - LA("z107") - .5) / 2);
  return softGround("#1F5A3A", "#2F7A4E", 181) + tableTop(900, "#C8955E") + TF(560, 905, 1.25, potPlant513(t, { wet: 1 })) + TF(1360, 905, 1.25, potPlant513(t, { droop: .3 + .55 * d, ph: 1 }))
    + chip(t, LA("z107") + .2, 560, 330, "WATERED", 48, "#fff", "#2F78B8") + chip(t, MK("ztwo") - 1.2, 1360, 330, "NO WATER", 48, "#fff", "#7A4A1E")
    + scoreTag(t, MK("znine") - .1, 560, 1000, 9, "#1F7A3A") + scoreTag(t, MK("ztwo") - .1, 1360, 1000, 2, "#C2410C") + chip(t, LA("z107"), 960, 70, "ON THE BENCH: PLANT HEALTH", 38, "#fff", "#2F5F88"); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the washroom, the tap running; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "washroom"], scene: "zoom", label: "WIDE: the washroom; the trio look at the running tap; Heart: Let's find out why it matters. ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive into the running tap's stream onto one big clear drop */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["drop"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! into the running tap's stream onto one big clear drop",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotLife(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "WIDE", subj: ["drop-life"], scene: "zoom", label: "WIDE: a big clear drop; round it a plant, a fish, a pupil drinking, a cat lapping: ALL LIVING THINGS NEED WATER (LIFE PROCESSES pops)", render: (t) => shotLife(t) + HUD(t) },
  { t0: kwCut("z102", "z103", "kwlife"), kind: "INS", subj: ["plant-roots"], scene: "zoom", label: "INSERT: a cut-away plant: GROW AND MAKE FOOD; water drops from the soil into the roots and up: THE ROOTS ABSORB WATER FROM THE SOIL", render: (t) => shotPlant(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["seed"], scene: "zoom", label: "INSERT: a bean takes in water drops, swells, its root comes out: SEEDS NEED WATER, GERMINATION", render: (t) => shotSeed(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["animals"], scene: "zoom", label: "INSERT: a cat lapping at its bowl | fish swimming: ANIMALS: STAY ALIVE; FISH LIVE IN WATER", render: (t) => shotAnimals(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "CU", subj: ["momo", "bottle"], scene: "zoom", label: "CLOSE-UP: Momo: And I need my water bottle at recess! (her bottle big on the bench beside her)", render: (t) => shotMomoBottle(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["bench-plants"], scene: "zoom", label: "INSERT: the bench: WATERED 9 OUT OF 10 | NO WATER (drooping, still green) 2 OUT OF 10", render: (t) => shotBench(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the riders on a big clear drop (origin its centre, radius r): they stand on its top, each foot on the curve; o.h their height (P5 EP12)
function dropRide(t, x, y, r, o = {}) { const who = o.who || ["momo", "pip", "basil"], n = who.length, H = o.h || r * 1.05, bob = (o.bob === undefined ? 6 : o.bob) * Math.sin(t * 2), yy = y + bob;
  let s = bigDrop512(x, yy, r);
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * r * (o.gap || .78), fy = yy - Math.sqrt(Math.max(0, r * r - dx * dx)) + r * .05;
    s += stageCast(w, x + dx, fy, H, t, { poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, shadow: false, flip: w === "basil" || !!o.flipAll, ...(o.opts || {}) }); });
  return s; }
// 24 WIDE: the reservoir park: the trio on a wooden jetty over the water; Heart: shrink down and ride a drop!
const jetty = (x0, x1, y) => `<rect x="${x0}" y="${y}" width="${x1 - x0}" height="34" fill="#B07A44" stroke="#6E4A26" stroke-width="6"/>` + [...Array(Math.floor((x1 - x0) / 90))].map((_, i) => `<path d="M${x0 + 45 + i * 90} ${y + 4} V${y + 30}" stroke="#8A5A30" stroke-width="4"/>`).join("")
  + [x0 + 60, (x0 + x1) / 2, x1 - 60].map((x) => `<rect x="${x - 14}" y="${y + 30}" width="28" height="180" fill="#8A5A30" stroke="#6E4A26" stroke-width="5"/>`).join("");
function shotResWide(t) { return reservoir513(t) + jetty(-20, 1180, 900)
  /* drawn nearest the shrink point first (Basil, Momo, Pip): the kit sends them in that order, so no one flies over a face still standing */
  + stageCast("basil", 980, 904, 350, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("momo", 680, 904, 330, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("pip", 380, 904, 320, t, { poses: [[0, "pointing"]], look: 3 }); }
const ridePt = () => [1460, 760];
// 26 MED: on the reservoir's surface (sky above, the water below): the trio on a big drop (SPLOSH! as they land); Pip: it is a long way
function resClose(t) { return `<rect width="1920" height="560" fill="url(#e512Sky)"/>` + sunDisc512(260, 170, 80) + `<path d="M0 560 Q400 520 800 545 Q1300 510 1920 540 V600 H0Z" fill="#4FA545"/>`
  + `<rect y="590" width="1920" height="490" fill="url(#e513Res)"/>` + [...Array(6)].map((_, i) => `<path d="M${n2(((t * 40 + i * 330) % 2200) - 160)} ${660 + i * 70} q50 -12 100 0 t100 0" stroke="#D6F0FF" stroke-width="6" fill="none" opacity=".55"/>`).join(""); }
function shotOnDrop(t, o = {}) { let s = resClose(t);
  if (o.bare) return s + bigDrop512(960, 790, 260);
  return s + dropRide(t, 960, 790, 260, { h: 240, look: 2, poses: { momo: [[0, "cheer"]], pip: [[0, "surprised"], [LA("r102") - .15, "sit"], [LB("r102") + .1, "thinking"]], basil: [[0, "sit"]] } })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 1500, 470, "SPLOSH!", { size: 62, d: 1.2, rot: -6 }) + chip(t, MK("rlong") - .3, 420, 980, "THE RESERVOIR", 44, "#fff", "#1F5F95"); }
// 27 WIDE: the rain fills the reservoir (a grey sky, rain, rings on the water); the riders small on their drop
function shotRainRes(t) { return reservoir513(t, { rain: 1 }) + dropRide(t, 1360, 720, 60, { h: 66, bob: 3, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "sit"]] } })
  + chip(t, MK("rrain") - .1, 540, 820, "RAIN FILLS THE RESERVOIR", 46, "#fff", "#1F5F95"); }
// 28 WIDE: the waterworks: the big tanks of clean water; the riders bob in the middle tank (THE WATER IS CLEANED), then rush along the pipes
// to the HDB homes at the right (WHOOSH!: PIPES TO OUR HOMES); one shot, so no cut falls inside Heart's line
function shotWorks(t) { const a = MK("rpipes") - .4, u = eio(clamp((t - a) / 1.6)), x = u > 0 ? lerp(1090, 1790, u) : 1090, y = u > 0 ? lerp(520, 660, clamp(u * 4)) : 520;
  return works513(t) + dropRide(t, x, y, 42, { h: 48, bob: u > 0 ? 1 : 4, poses: { momo: [[0, "cheer"]], pip: [[0, "sit"], [a, "surprised"]], basil: [[0, "surprised"]] } })
    + chip(t, MK("rclean") - .2, 760, 150, "THE WATER IS FILTERED AND CLEANED", 46, "#fff", "#1F7A3A") + sfxWord(t, a + .2, 1180, 820, "WHOOSH!", { size: 56, d: 1.1, rot: -5 })
    + chip(t, MK("rhomes") - .3, 640, 900, "PIPES TO OUR HOMES", 46, "#fff", "#2F78B8"); }
// 30 WIDE: the tap seen from the drop's size: the riders shoot out of the spout, down the stream, round the plughole (GLUG-GLUG!)
function shotTapGiant(t) { const a = MK("rtap") - .3, u = clamp((t - a) / 2.6), x = lerp(840, 980, u), y = lerp(330, 860, eio(u)), sw = clamp((t - MK("rdrain") + .4) / 1);
  return tapGiant513(t) + TF(x + 90 * Math.cos(t * 6) * sw, y + 30 * Math.sin(t * 6) * sw, 1 - .6 * sw, dropRide(t, 0, 0, 70, { h: 78, bob: 0, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } }))
    + chip(t, MK("rtap") - .1, 1420, 260, "OUT OF THE TAP", 46, "#fff", "#2F78B8") + chip(t, MK("rdrain") - .1, 520, 1000, "DOWN THE DRAIN", 46, "#fff", "#5A3E8A")
    + sfxWord(t, LB("r104") + .05, 1400, 820, "GLUG-GLUG!", { size: 60, d: 1.2, rot: 6 }); }
// 31 CU: Basil on the drop in the drain pipe (his talking painting on his line); the grey pipe bending away
function shotBasilDrain(t) { return drainIn513(t) + dropRide(t, 1080, 960, 300, { who: ["basil"], h: 600, bob: 4, look: -2, poses: { basil: [[0, "surprised"], [LA("r105") - .15, "sit"], [LB("r105") + .1, "arms_crossed"]] } })
  + say("r105", 560, 300, t, { maxW: 560 }); }
// 32 WIDE: back at the reservoir, calm: a wooden sign CLEAN, FRESH WATER IS LIMITED (LIMITED and CONSERVE pop over the water, low)
const signBoard = (txt1, txt2) => `<path d="M-14 0 V200 M-14 0" stroke="#6E4A26" stroke-width="22"/><g filter="url(#drop)"><rect x="-380" y="-140" width="760" height="190" rx="22" fill="#C8955E" stroke="#6E4A26" stroke-width="8"/></g>` + T(0, -60, txt1, 52, "#fff", { x: `stroke="#6E4A26" stroke-width="8" paint-order="stroke"` }) + T(0, 14, txt2, 52, P.sun, { x: `stroke="#6E4A26" stroke-width="8" paint-order="stroke"` });
function shotLimited(t) { return reservoir513(t) + TF(620, 330, 1, signBoard("CLEAN, FRESH WATER", "IS LIMITED"))
  + dropRide(t, 280, 800, 46, { h: 52, bob: 3, poses: { momo: [[0, "sit"]], pip: [[0, "sit"]], basil: [[0, "thinking"]] } }); }   /* the riders at the left, off the pops' flight to the shelf */
// 33 MED: the trio on their drop on the reservoir in the late sun, waving; Pip: save every drop! Time to go!
function shotBye(t, o = {}) { let s = resClose(t) + `<rect width="1920" height="1080" fill="#FF9A4A" opacity=".16"/>`;
  if (o.bare) return s + bigDrop512(820, 790, 240);
  const w0 = LB("r107") + .1;
  return s + dropRide(t, 820, 790, 240, { h: 225, look: 2, poses: { momo: [[0, "sit"], ...waveOnce(w0 - .3)], pip: [[0, "cheer"], [LA("r107") - .15, "sit"], [LB("r107") + .1, "waving"]], basil: [[0, "sit"], ...waveOnce(w0)] } })
    + say("r107", 1300, 300, t, { maxW: 520 }); }
// back to size: the trio on the washroom floor in front of the counter (POP! lands at the top middle: kit/transitions.js picks the clearest
// spot; the burst point is the top-left spot, so the word never takes a side spot where its overshoot would leave the frame)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  /* drawn farthest from the burst point first (Basil, Pip, Momo): each lands before a later one could cross it */
  return washW() + midRun(t, 1) + stageCast("basil", 1480, 1050, 360, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("pip", 960, 1046, 330, t, { poses: [[0, "cheer"]], jump: [[a + .1, 16]] })
    + stageCast("momo", 440, 1046, 350, t, { poses: [[0, "cheer"]], look: 3 }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the reservoir park; the trio on a jetty; Heart: shrink down and ride a drop from the reservoir! */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["reservoir", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the reservoir park; the trio on a wooden jetty over the water; Heart: Shrink down, everyone, and ride a drop from the reservoir to the tap!", away: 1, render: (t) => shotResWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Bubble Pop SHRINK in (the transition kit, ../transitions.js): the trio into the reservoir, onto a drop */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotResWide, dst: (t) => shotOnDrop(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the reservoir, onto a big drop` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: on the reservoir: the trio on a big clear drop (SPLOSH!); Pip: Um... it is a long way.", away: 1, render: (t) => shotOnDrop(t) + say("r102", 1000, 230, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["rain-reservoir"], scene: "ride", label: "WIDE: RAIN FILLS THE RESERVOIR (a grey sky, rain, rings on the water; the riders small on their drop)", render: (t) => shotRainRes(t) + HUD(t) },
  { t0: gapCut("r103", "r103b"), kind: "WIDE", subj: ["waterworks"], scene: "ride", label: "WIDE: the waterworks: big tanks of clean water: THE WATER IS CLEANED (the riders bob in a tank), then along the pipes to the HDB homes (WHOOSH!): PIPES TO OUR HOMES", render: (t) => shotWorks(t) + HUD(t) },
  { t0: gapCut("r103b", "r104"), kind: "WIDE", subj: ["giant-tap"], scene: "ride", label: "WIDE: the tap from the drop's size: OUT OF THE TAP, down the stream, round the plughole: DOWN THE DRAIN (GLUG-GLUG!)", render: (t) => shotTapGiant(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "CU", subj: ["basil", "drain-pipe"], scene: "ride", label: "CLOSE-UP: Basil on the drop in the drain pipe: All that way, for nothing!", away: 1, render: (t) => shotBasilDrain(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["reservoir-sign"], scene: "ride", label: "WIDE: back at the reservoir: CLEAN, FRESH WATER IS LIMITED (LIMITED and CONSERVE pop)", render: (t) => shotLimited(t) + HUD(t) },
  { t0: kwCut("r106", "r107", "kwcons"), kind: "MED", subj: ["pip", "momo", "basil", "drop"], scene: "ride", label: "MEDIUM: the trio on their drop on the reservoir in the late sun, waving; Pip: Save every drop! Time to go!", away: 1, render: (t) => shotBye(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the washroom */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [330, 300], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the washroom` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "washroom-back"], scene: "ride", label: "WIDE: back to size: the trio in the washroom", render: (t) => shotBack(t) + HUD(t) },
];
