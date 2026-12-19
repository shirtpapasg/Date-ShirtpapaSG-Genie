// s2.js: P5 EP12 Explained: ZOOM IN! (Dr Binocs style: the dive from the covered walkway out over the horizon onto the sunlit world; then one
// idea at a time, each on its own ground: the Sun heats the sea, the rivers and the land (each glows); at the sea's surface the water GAINS HEAT
// (wiggly heat lines in) and EVAPORATES into WATER VAPOUR (a dashed path rising, never dots: CANNOT BE SEEN; EVAPORATION pops); Pip: I can't
// see it rising; high up the air is COOLER, the water vapour LOSES HEAT (heat lines out); CONDENSATION pops: tiny water droplets form, A GAS
// into A LIQUID; lots of tiny droplets gather into A CLOUD; Momo: clouds are made of water droplets (CLOUDS pops)) and THE RIDE ON A DROPLET
// (The Magic School Bus: the Bubble Pop shrink into the white cloud over the courtyard; the trio ride a big clear droplet in the cloud (Basil:
// crowded and damp); droplets join, too heavy, they fall as RAIN from the grey cloud (WHEEE!; RAIN pops); Pip: we are falling!; down the hills,
// the river, the reservoir and the sea (SPLOOSH!); Momo on the sunny sea: and then the Sun heats us again?; the whole loop, never numbered:
// WATER CYCLE and CONTINUOUS pop; Basil: round and round, time to go!; the Bubble Pop POP! back to the courtyard). Camera moves: the two of the
// episode. MARK SENTENCE CARD 1 (Momo) follows the POP! back (s3.js msCard(0)).
const TRS = "bubble";   // the SHRINK / POP! transition style (../transitions.js): Bubble Pop, the theme map's style for the water cycle (P5 EP9-14)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 16 WIDE: the covered walkway (BG.walk27): the trio look out past the pillars at the sky and the horizon
const walkW = () => stageBG("walk27", [960, 540], 1, [960, 540]);
function zoomSrc(t) { return walkW()
  + stageCast("pip", 330, 1040, 340, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 560, 1046, 350, t, { poses: [[0, "surprised"]], look: 3 }) + stageCast("basil", 1620, 1052, 380, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const zoomPt = () => [960, 560];
// 17: the big world: the Sun heats the sea, the rivers and the land (each glows yellow as it is named; heat lines from the Sun to each)
function shotWorld(t, o = {}) { const L = (m) => o.bare ? 0 : clamp((t - MK(m) + .15) / .3);
  let s = world512(t, { lit: { river: L("zriv"), land: L("zland") } });
  if (o.bare) return s;
  s += L("zsea") > .02 ? `<ellipse cx="360" cy="880" rx="330" ry="150" fill="${P.sun}" opacity="${n2(.22 * L("zsea"))}" stroke="${P.sun}" stroke-width="14" stroke-opacity="${n2(.8 * L("zsea"))}"/>` : "";
  return s + [[400, 270, 420, 700, "zsea"], [470, 240, 980, 930, "zriv"], [470, 190, 1100, 690, "zland"]].map(([x0, y0, x1, y1, m], i) => heatLine19(t, x0, y0, x1, y1, { w: 12, u: clamp((t - MK(m) + .3) / .7), ph: i })).join("")
    + chip(t, MK("zsea") - .1, 330, 930, "THE SEA", 48, "#fff", "#1F5F95") + chip(t, MK("zriv") - .1, 900, 1035, "RIVERS", 46, "#fff", "#2F6FA8") + chip(t, MK("zland") - .1, 1300, 790, "THE LAND", 46, "#fff", "#1F7A3A"); }
// 18: the sea's surface close (the sky over it, the Sun at the left): heat lines from the Sun INTO the surface: GAINS HEAT; dashed paths rising
// off it: WATER VAPOUR (CANNOT BE SEEN); EVAPORATION pops (low middle, over the sea)
const SEA12 = 640;
function shotSurface(t) { const g = MK("zgains") - .3, v = MK("zvap") - .4;
  return `<rect width="1920" height="${SEA12 + 10}" fill="url(#e512Sky)"/>` + sunDisc512(260, 200, 100)
    + `<rect y="${SEA12}" width="1920" height="${1080 - SEA12}" fill="url(#e512Sea)"/><path d="M0 ${SEA12} H1920" stroke="#1F5F95" stroke-width="8"/>`
    + [...Array(7)].map((_, i) => `<path d="M${n2(((t * 40 + i * 300) % 2200) - 200)} ${SEA12 + 50 + i * 55} q40 -10 80 0 t80 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55"/>`).join("")
    + [[360, 300, 520, SEA12 - 8], [400, 260, 760, SEA12 - 8], [330, 330, 330, SEA12 - 8]].map(([x0, y0, x1, y1], i) => heatLine19(t, x0, y0, x1, y1, { w: 13, u: clamp((t - g) / .8 - i * .15), ph: i })).join("")
    + [[820, 1.0, 0], [1040, 1.0, .35], [1260, 1.0, .7]].map(([x, k, d]) => vapourPath512(t, x, SEA12 - 6, x + 60, 230, clamp((t - v - d) / 1.4), { bend: 40 })).join("")
    + chip(t, g + .1, 470, 760, "GAINS HEAT", 50, "#fff", "#C2410C")
    + chip(t, v + .5, 1100, 380, "WATER VAPOUR", 48, P.sun) + chip(t, v + .9, 1100, 470, "(CANNOT BE SEEN)", 40, "#fff", "#C2410C"); }
// 19 CU: Pip peering up (his talking painting on his line), a dashed path rising past him, nothing inside it (a dusk-blue ground of his own)
function shotPipSee(t) { return softGround("#2A3E7A", "#3E5AA0", 81) + vapourPath512(t, 420, 1080, 520, 300, clamp((t - SCN.zoom.t0) / 1), { bend: 80, w: 12 })
  + vapourPath512(t, 700, 1080, 760, 420, clamp((t - LA("z104")) / 1.2), { bend: -50, w: 10 })
  + chip(t, MK("zsee") - .1, 560, 880, "CANNOT BE SEEN", 48, "#fff", "#C2410C")
  + stageCast("pip", 1320, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"], [LA("z104") - .15, "sit"], [LB("z104") + .1, "thinking"]] }) + say("z104", 760, 300, t, { maxW: 600 }); }
// 20: high up (a cool blue sky, dark at the top): the dashed path rises into the cooler air; heat lines OUT of the water vapour into the cool
// air: HIGH UP: COOLER AIR; LOSES HEAT
function shotCool(t) { const c = MK("zcool") - .3, l = MK("zloses") - .3;
  return `<rect width="1920" height="1080" fill="url(#e512Cool)"/>` + [...Array(5)].map((_, i) => `<circle cx="${n2(200 + i * 380)}" cy="${n2(140 + 60 * (i % 2))}" r="3" fill="#fff" opacity=".6"/>`).join("")
    + `<path d="M0 520 H1920" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="14 16" opacity=".5"/>`
    + vapourPath512(t, 760, 1080, 860, 470, 1, { bend: 50, w: 12 })
    + [[870, 520, 1180, 400], [850, 560, 560, 420], [880, 640, 1180, 640]].map(([x0, y0, x1, y1], i) => heatLine19(t, x0, y0, x1, y1, { w: 11, u: clamp((t - l) / .8 - i * .15), ph: i, col: "#FF8A3D" })).join("")
    + chip(t, c + .1, 960, 300, "HIGH UP: COOLER AIR", 50, "#fff", "#2F6FA8") + chip(t, l + .2, 1340, 760, "LOSES HEAT", 50, "#fff", "#C2410C")
    + chip(t, SCN.zoom.t0, 420, 900, "WATER VAPOUR", 44, P.sun); }
// 21: condensation (a deep navy sky): at the dashed path's end tiny water droplets form (each a clear droplet with a glint); WATER VAPOUR (A
// GAS) -> TINY WATER DROPLETS (A LIQUID); CONDENSATION pops (top middle)
function shotCond(t) { const d = MK("zdrop") - .6;
  return softGround("#123A5A", "#1E5A80", 91) + vapourPath512(t, 960, 1080, 960, 640, 1, { bend: 40, w: 12 })
    + TF(960, 470, 1.8, dropsGather512(t, 0, 0, 170, clamp((t - d) / 1.6), 0, 46))
    + chip(t, MK("zdrop") - .1, 960, 760, "TINY WATER DROPLETS", 46, "#fff", "#2F6FA8")
    + chip(t, MK("zgas") - .1, 470, 930, "WATER VAPOUR: A GAS", 42, P.sun)
    + (t >= MK("zliq") - .2 ? LAB(OP(clamp((t - MK("zliq") + .2) / .25), `<path d="M820 930 H1000" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M980 908 L1016 930 L980 952" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`)) : "")
    + chip(t, MK("zliq") - .1, 1440, 930, "WATER DROPLETS: A LIQUID", 42, "#fff", "#1F7A3A"); }
// 22: lots and lots of tiny droplets gather into a cloud (a light sky ground): LOTS OF TINY DROPLETS -> A CLOUD
function shotCloud(t) { const g = MK("zlots") - .2, c = MK("zcloud") - .2, k = clamp((t - c) / .6);
  return `<rect width="1920" height="1080" fill="url(#e512Sky)"/>` + OP(1 - k * .9, dropsGather512(t, 900, 480, 330, 1, clamp((t - g) / 2.6), 60))
    + OP(k, cloud512(t, 900, 500, 330, { drops: 1 }))
    + chip(t, g + .1, 900, 880, "LOTS OF TINY DROPLETS", 46, "#fff", "#2F6FA8") + chip(t, c + .3, 900, 160, "A CLOUD!", 56, P.sun); }
// 23 CU: Momo pointing at a cloud with its tiny droplets drawn in (a warm coral ground); CLOUDS pops under the cloud
function shotMomoCloud(t) { return softGround("#C2504A", "#E07A6A", 101) + cloud512(t, 1280, 640, 270, { drops: 1 })
  + chip(t, MK("kwclouds") + 2.4, 1280, 960, "TINY WATER DROPLETS", 42, "#fff", "#2F6FA8")
  + stageCast("momo", 560, 1430, 1170, t, { look: 2, poses: [[0, "surprised"], [LA("z108") - .15, "sit"], [LB("z108") + .1, "pointing"]] }) + say("z108", 1080, 230, t, { maxW: 560 }); }
const SH_ZOOM = () => [
  /* 16 WIDE (the zoom opens on its wide): the covered walkway; the trio look out at the sky; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["pip", "momo", "basil", "walkway"], scene: "zoom", label: "WIDE: the covered walkway; the trio look out past the pillars at the sky; Heart: Let's find out. ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive out over the horizon onto the sunlit world */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["world"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! out past the pillars onto the sunlit world: the sea, the rivers, the land",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotWorld(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1000, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "WIDE", subj: ["world-sun"], scene: "zoom", label: "WIDE: the Sun heats THE SEA, the RIVERS and THE LAND (each glows; heat lines from the Sun)", render: (t) => shotWorld(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["sea-surface"], scene: "zoom", label: "INSERT: the sea's surface: heat lines in: GAINS HEAT; dashed paths rising: WATER VAPOUR (CANNOT BE SEEN) (EVAPORATION pops)", render: (t) => shotSurface(t) + HUD(t) },
  { t0: kwCut("z103", "z104", "kwevap"), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip: Um... I can't see it rising. (a dashed path rising past him: CANNOT BE SEEN)", render: (t) => shotPipSee(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "INS", subj: ["cool-air"], scene: "zoom", label: "INSERT: high up: HIGH UP: COOLER AIR; heat lines out of the water vapour: LOSES HEAT", render: (t) => shotCool(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["condensation"], scene: "zoom", label: "INSERT: condensation: tiny water droplets form: WATER VAPOUR: A GAS -> WATER DROPLETS: A LIQUID (CONDENSATION pops)", render: (t) => shotCond(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["cloud-forms"], scene: "zoom", label: "INSERT: LOTS OF TINY DROPLETS gather into A CLOUD", render: (t) => shotCloud(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "CU", subj: ["momo", "cloud"], scene: "zoom", label: "CLOSE-UP: Momo: So clouds are made of water droplets! (a cloud with its tiny droplets drawn in; CLOUDS pops)", render: (t) => shotMomoCloud(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// 24 WIDE: the school courtyard (the catcher's table at the left), a big white cloud low in the sky; the trio point up at it
const RCLD = [1000, 300, 220];
function shotRideWide(t) { return yardW() + cloud512(t, RCLD[0], RCLD[1], RCLD[2]) + table12(60, 640, 812) + TF(350, 806, .55, catcher512(t, { drops: .7, cup: .3 }))
  + stageCast("pip", 820, 1046, 330, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("momo", 1300, 1052, 340, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1560, 1058, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const ridePt = () => [RCLD[0], RCLD[1]];
// the riders on a big clear droplet (origin its centre, radius r): they stand on its top, each foot on the curve; o.h their height
function dropRide(t, x, y, r, o = {}) { const who = o.who || ["momo", "pip", "basil"], n = who.length, H = o.h || r * 1.05, bob = (o.bob === undefined ? 6 : o.bob) * Math.sin(t * 2), yy = y + bob;
  let s = bigDrop512(x, yy, r);
  who.forEach((w, i) => { const dx = (i - (n - 1) / 2) * r * (o.gap || .78), fy = yy - Math.sqrt(Math.max(0, r * r - dx * dx)) + r * .05;
    s += stageCast(w, x + dx, fy, H, t, { poses: (o.poses && o.poses[w]) || [[0, "sit"]], look: o.look || 0, shadow: false, flip: w === "basil" || !!o.flipAll, ...(o.opts || {}) }); });
  return s; }
// 25 MED: inside the cloud (the mist, droplets of many sizes floating); the trio on a big droplet (SQUISH! as they land); Basil: crowded, damp
function shotInCloud(t, o = {}) { let s = cloudIn512(t, { clear: [960, 640, 380] });
  if (o.bare) return s + bigDrop512(960, 800, 270);
  return s + dropRide(t, 960, 800, 270, { h: 240, look: 2, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "sit"]] } })
    + sfxWord(t, MK("shrinkmove") + TRX.dur(TRS, "shrink") + .05, 1500, 500, "SQUISH!", { size: 62, d: 1.2, rot: -6 }) + chip(t, MK("rdamp") - .2, 450, 960, "TINY WATER DROPLETS", 42, "#fff", "#2F6FA8"); }
// 26 WIDE: under the grey cloud: droplets join the riders' droplet (it grows), TOO HEAVY, it falls (WHEEE!), rain all round (RAIN pops)
function shotRain(t) { const j0 = MK("rjoin") - .3, h0 = MK("rheavy") + .1, f = clamp((t - h0) / 2.4), r = lerp(170, 230, eio(clamp((t - j0) / 1.6)));
  let s = `<rect width="1920" height="1080" fill="url(#e512Rain)"/>`;
  for (let i = 0; i < 40; i++) { const x = (h512(i, 71) * 1960) - 20, p = (t * (1.2 + .5 * h512(i, 72)) + h512(i, 73)) % 1, y = 300 + p * 820; s += `<path d="M${n2(x)} ${n2(y)} l-8 34" stroke="#3E83B5" stroke-width="6" stroke-linecap="round" opacity=".75"/>`; }
  s += cloud512(t, 960, 70, 640, { grey: 1 });
  // the joining droplets fly in to the riders' droplet
  const cx = 1120, cy = lerp(560, 700, eio(f));
  for (let i = 0; i < 6; i++) { const u = clamp((t - j0 - i * .22) / .7); if (u >= 1) continue; const a = i * 1.05, d = 330 * (1 - eio(u)); s += drop510(cx + Math.cos(a) * d, cy + Math.sin(a) * d * .7, 40, u > 0 ? 1 : .6); }
  if (f > 0) for (let i = 0; i < 5; i++) s += `<path d="M${n2(cx - 120 + i * 60)} ${n2(cy - r - 40)} v${n2(-80 - 60 * f)}" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round" opacity="${n2(.7 * f)}"/>`;
  return s + dropRide(t, cx, cy, r, { h: r * .85, bob: 3, look: 2, poses: { momo: [[0, "surprised"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + chip(t, MK("rjoin") - .1, 470, 560, "DROPLETS JOIN TOGETHER", 42, "#fff", "#2F6FA8") + chip(t, MK("rheavy") - .1, 470, 680, "TOO HEAVY", 48, "#fff", "#C2410C")
    + sfxWord(t, h0 + .15, 1560, 640, "WHEEE!", { size: 70, d: 1.4, rot: 6 }); }
// 27 CU: Pip falling (his talking painting on his line), speed streaks racing up past him, rain all round (a pale sky ground of his own)
function shotPipFall(t) { let s = softGround("#9CCBF0", "#D6F0FF", 111);
  for (let i = 0; i < 18; i++) { const x = 60 + h512(i, 81) * 1800, p = (t * 2.4 + h512(i, 82)) % 1, y = 1100 - p * 1300; s += `<path d="M${n2(x)} ${n2(y)} v${n2(120 + 80 * h512(i, 83))}" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" opacity=".7"/>`; }
  for (let i = 0; i < 12; i++) { const x = 80 + h512(i, 84) * 900, p = (t * 1.6 + h512(i, 85)) % 1; s += drop510(x, 1100 - p * 1250, 18 + 10 * h512(i, 86), .9); }
  return s + `<path d="M760 1080 Q1320 900 1880 1080Z" fill="url(#e512Ball)" stroke="#4E7FA6" stroke-width="10"/>`
    + stageCast("pip", 1320, 1430, 1170, t, { flip: true, look: -2, poses: [[0, "surprised"], [LA("r104") - .15, "sit"], [LB("r104") + .1, "surprised"]] }) + say("r104", 700, 300, t, { maxW: 600 }); }
// 28 WIDE: the world: the rain lands on the hills; the riders' droplet runs down the river, past the reservoir, to the sea (SPLOOSH!)
const RUN12 = [["rhill", 1820, 690], ["rriver", 1600, 830], ["rres", 1440, 860], ["rsea", 700, 1010]];
function runPos(t) { const k = RUN12.map(([m, x, y]) => [MK(m) - .3, x, y]); if (t <= k[0][0]) return [k[0][1], k[0][2] - 120 * clamp((k[0][0] - t) / 1.2)];
  for (let i = 0; i < k.length - 1; i++) if (t < k[i + 1][0]) { const u = eio((t - k[i][0]) / (k[i + 1][0] - k[i][0])); return [lerp(k[i][1], k[i + 1][1], u), lerp(k[i][2], k[i + 1][2], u)]; }
  return [k[k.length - 1][1], k[k.length - 1][2]]; }
function shotRun(t) { const [x, y] = runPos(t), sp = MK("rsea") - .2;
  let s = world512(t, { sunX: 300, sunY: 170 }) + cloud512(t, 1640, 430, 140, { grey: 1 });
  for (let i = 0; i < 12; i++) { const xx = 1540 + i * 22, p = (t * 1.3 + h512(i, 91)) % 1, yy = 490 + p * 170; s += `<path d="M${xx} ${n2(yy)} l-6 24" stroke="#3E83B5" stroke-width="5" stroke-linecap="round" opacity="${n2(.9 * (1 - p * .5))}"/>`; }
  return s + dropRide(t, x, y - 46, 46, { h: 52, bob: 2, poses: { momo: [[0, "cheer"]], pip: [[0, "surprised"]], basil: [[0, "surprised"]] } })
    + chip(t, MK("rhill") - .1, 1000, 690, "HILLS", 44, "#fff", "#1F7A3A") + chip(t, MK("rriver") - .1, 1150, 1030, "RIVERS", 44, "#fff", "#2F6FA8")
    + chip(t, MK("rres") - .1, 1440, 990, "RESERVOIRS", 40, "#fff", "#2F6FA8") + chip(t, MK("rsea") - .1, 330, 900, "THE SEA", 46, "#fff", "#1F5F95")
    + sfxWord(t, sp + .1, 500, 760, "SPLOOSH!", { size: 64, d: 1.3, rot: -6 }); }
// 29 MED: the trio on their droplet floating on the sunny sea, the Sun big at the left; Momo looks up at it: and then the Sun heats us again?
function seaSun(t, o = {}) { return `<rect width="1920" height="700" fill="url(#e512Sky)"/>` + sunDisc512(o.sx || 300, o.sy || 230, 110)
  + `<rect y="660" width="1920" height="420" fill="url(#e512Sea)"/>` + [...Array(7)].map((_, i) => `<path d="M${n2(((t * 30 + i * 290) % 2200) - 200)} ${700 + i * 52} q40 -10 80 0 t80 0" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".55"/>`).join(""); }
function shotSea(t) { return seaSun(t) + [[420, 330, 900, 640], [380, 370, 700, 720]].map(([x0, y0, x1, y1], i) => heatLine19(t, x0, y0, x1, y1, { w: 12, u: clamp((t - LA("r106") - .6) / .8 - i * .2), ph: i })).join("")
  + dropRide(t, 1180, 740, 230, { h: 215, flipAll: true, look: -3, poses: { momo: [[0, "surprised"], [LA("r106") - .15, "sit"], [LB("r106") + .1, "thinking"]], pip: [[0, "sit"]], basil: [[0, "sit"]] } })
  + say("r106", 1150, 200, t, { maxW: 560 }); }
// 30: the whole water cycle as one loop (never numbered): the arrows draw on, the labels pop; WATER CYCLE and CONTINUOUS pop
function shotLoop(t) { const a = LA("r107") - .2; return loop512(t, { u: clamp((t - a) / 2.8), t0: a + .2 }); }
// 31 MED: the trio on their droplet on the sea in the late sun, waving; Basil: round and round. Time to go!
function shotBye(t, o = {}) { let s = seaSun(t, { sx: 1500, sy: 300 }) + `<rect width="1920" height="1080" fill="#FF9A4A" opacity=".12"/>`;
  if (o.bare) return s + bigDrop512(820, 760, 230);
  const w0 = LB("r108") + .1;
  return s + dropRide(t, 820, 760, 230, { h: 215, look: 2, poses: { momo: [[0, "sit"], ...waveOnce(w0 - .3)], pip: [[0, "sit"], ...waveOnce(w0)], basil: [[0, "sit"], [LB("r108") + .1, "waving"]] } })
    + say("r108", 1300, 300, t, { maxW: 520 }); }
// back to size: the trio in the courtyard under the cloud
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return yardW() + cloud512(t, RCLD[0], RCLD[1], RCLD[2]) + table12(60, 640, 812) + TF(350, 806, .55, catcher512(t, { drops: .7, cup: .3 }))
    + stageCast("pip", 760, 1046, 330, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }) + stageCast("momo", 1250, 1052, 340, t, { flip: true, poses: [[0, "cheer"]], look: -3 }) + stageCast("basil", 1620, 1058, 370, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the school courtyard, a big white cloud low in the sky; Heart: shrink down and ride a droplet! */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["cloud", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the school courtyard; a big white cloud low in the sky; the trio point up at it; Heart: Shrink down, everyone, and ride a droplet in the cloud!", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Bubble Pop SHRINK in (the transition kit, ../transitions.js): the trio into the cloud, onto a droplet */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: (t) => shotInCloud(t, { bare: 1 }), at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio into the cloud, onto a big droplet` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "droplet"], scene: "ride", label: "MEDIUM: inside the cloud: the trio on a big clear droplet among tiny droplets (SQUISH!); Basil: It's crowded in here. And damp.", away: 1, render: (t) => shotInCloud(t) + say("r102", 1000, 230, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["rain", "droplet"], scene: "ride", label: "WIDE: under the grey cloud: DROPLETS JOIN TOGETHER, TOO HEAVY, the riders' droplet falls as rain (WHEEE!; RAIN pops)", render: (t) => shotRain(t) + HUD(t) },
  { t0: kwCut("r103", "r104", "kwrain"), kind: "CU", subj: ["pip"], scene: "ride", label: "CLOSE-UP: Pip: Um... we are falling! (speed streaks racing up, rain all round)", away: 1, render: (t) => shotPipFall(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["world-run", "droplet"], scene: "ride", label: "WIDE: the world: the droplet lands on the HILLS, runs down the RIVERS, past the RESERVOIRS, into THE SEA (SPLOOSH!)", render: (t) => shotRun(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "MED", subj: ["momo", "pip", "basil", "sea"], scene: "ride", label: "MEDIUM: the trio on their droplet on the sunny sea; Momo: And then the Sun heats us again?", away: 1, render: (t) => shotSea(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["loop"], scene: "ride", label: "WIDE: the whole water cycle as one loop, never numbered: THE SEA, WATER VAPOUR RISING, CLOUD, RAIN, RIVER (WATER CYCLE and CONTINUOUS pop)", render: (t) => shotLoop(t) + HUD(t) },
  { t0: kwCut("r107", "r108", "kwcont"), kind: "MED", subj: ["basil", "pip", "momo", "sea"], scene: "ride", label: "MEDIUM: the trio on their droplet on the sea in the late sun, waving; Basil: Round and round. Time to go!", away: 1, render: (t) => shotBye(t) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size in the courtyard */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => shotBye(t, { bare: 1 }), dst: shotBack, from: [1100, 600], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size in the school courtyard` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["pip", "momo", "basil", "courtyard-back"], scene: "ride", label: "WIDE: back to size: the trio in the courtyard under the cloud", render: (t) => shotBack(t) + HUD(t) },
];
