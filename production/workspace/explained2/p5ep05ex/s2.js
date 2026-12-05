// s2.js: P5 EP5 Explained: ZOOM IN! (Dr Binocs style: the dive onto four real fruits laid on a picnic mat in the park; then one at a time, lit,
// red-traced, labelled on a plain field: SEED DISPERSAL carries seeds away from the parent plant, four ways; WIND: the angsana's WING-LIKE
// structure; WATER: the coconut cut in half, its FIBROUS HUSK; Pip on the beach: how does it float?; the husk close: the air spaces between the
// fibres, TRAPS AIR, and a coconut floating; MARK SENTENCE CARD 1; ANIMALS: a burr's HOOKS caught in a dog's fur, juicy berries eaten by a
// bulbul; SPLITTING: a dry balsam pod splits and flings its seeds (SNAP!), EXPLOSIVE ACTION; Basil counts the four ways; MARK SENTENCE CARD 2)
// and THE RIDE ON AN ANGSANA FRUIT (The Magic School Bus: the Sparkle Warp shrink onto a winged fruit on the angsana tree by the road; the
// trio tiny on the spinning fruit (WHIRR!); it drifts away from the parent tree; Pip and Basil look back at its shade; it lands far away on open
// grass in the sun (THUD!); Basil: nice spot; goodbye; the Sparkle Warp POP! back to the roadside). Camera moves: the two of the episode.
const TRS = "warp";   // the SHRINK / POP! transition style (../transitions.js): Sparkle Warp, the theme map's style for reproduction (P5 EP1-8)
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const fTrace = (t, t0, d, x, y, k, dur = .8) => t > t0 ? TF(x, y, k, redTrace(d, clamp((t - t0) / dur), 8, k)) : "";
const windL55 = (t, x0, y0, w, n = 5) => [...Array(n)].map((_, i) => { const u = ((t * .6 + i / n) % 1), x = x0 + u * w, y = y0 + i * 70; return `<path d="M${n2(x)} ${y} q60 -24 120 0 t120 0" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round" opacity="${n2(.8 * Math.sin(u * Math.PI))}"/>`; }).join("");

/* ---------------------------------------------------------------- ZOOM IN! ---------------------------------------------------------------- */
// 15 WIDE: the park: a picnic mat on the lawn, the four fruits on it; the trio round it
const MAT55 = { x: 960, y: 930 };
function mat(t) { const { x, y } = MAT55; return `<ellipse cx="${x}" cy="${y + 10}" rx="400" ry="70" fill="${P.ink}" opacity=".15"/><path d="M${x - 380} ${y - 50} L${x + 380} ${y - 50} L${x + 420} ${y + 60} L${x - 420} ${y + 60}Z" fill="#E9F3FF" stroke="#7FA6D0" stroke-width="6"/>`
  + [...Array(6)].map((_, i) => `<path d="M${x - 380 + i * 140} ${y - 50} L${x - 420 + i * 160} ${y + 60}" stroke="#9FC0E6" stroke-width="10" opacity=".7"/>`).join("")
  + TF(x - 270, y, .26, angsanaFruit55(150, { sx: .9, rot: 10 })) + TF(x - 90, y + 20, .3, coconut55(150)) + TF(x + 90, y + 4, .3, burr55(80)) + TF(x + 270, y + 4, .3, balsamPod55(260), -20); }
function zoomSrc(t) { return stageBG("park55", [1300, 700], 1.25, [960, 600]) + mat(t)
  + stageCast("momo", 330, 1066, 340, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 1500, 1060, 320, t, { flip: true, poses: [[0, "surprised"]], look: -3 }) + stageCast("basil", 1730, 1062, 350, t, { flip: true, poses: [[0, "sit"]], look: -3 }); }
const zoomPt = () => [MAT55.x, MAT55.y];
// 16: the four fruits on a plain field: SEED DISPERSAL carries seeds AWAY from the parent plant; FOUR WAYS
function shotFour(t, o = {}) { const lit = o.lit; return plainBackdrop({ c0: "#FFFBEF", c1: "#EEDDBA" }) + fruits4_55(t, { lit })
  + (o.bare ? "" : chip(t, Math.max(MK("zaway") - .1, MK("kwdisp") + 2.55), 760, 230, "carries seeds AWAY from the parent plant", 40, "#fff", P.ink) + chip(t, MK("zfour") - .1, 960, 1000, "FOUR WAYS", 60, P.sun)
    + [0, 1, 2, 3].map((i) => chip(t, MK("zfour") + .2 + i * .15, F4X55[i], 870, String(i + 1), 50, "#fff", P.ink)).join("")); }
// 17: WIND: the angsana fruit big, turning gently, a red trace round its papery wing; WING-LIKE (label), WIND (chip)
const AF = { x: 760, y: 600, r: 330 };
function shotWing(t) { const a = MK("kwwing") + 2.2, sx = .92 + .08 * Math.sin(t * 1.2), rot = 8 * Math.sin(t * .7);
  return plainBackdrop({ c0: "#EAF6FF", c1: "#A9D4F2" }) + windL55(t, 60, 220, 1400) + TF(AF.x, AF.y, 1, angsanaFruit55(AF.r, { sx, rot }))
    + (t > a - .3 ? `<g transform="translate(${AF.x} ${AF.y}) rotate(${n2(rot)}) scale(${n2(sx)} 1)">${redTrace(AFR55(AF.r * 1.02), clamp((t - a + .3) / .9), 8, 1)}</g>` : "")
    + chip(t, MK("zwind") - .1, 1460, 640, "1  WIND", 60, "#fff", "#1F6FD0") + chip(t, MK("zangsana") - .1, 1460, 780, "the angsana fruit", 44, "#fff", P.ink)
    + partTag(t, a, 1440, 940, "WING-LIKE", "a thin, papery wing", "#1F6FD0", AF.x + AF.r * .9, AF.y + AF.r * .45, { size: 56 }) + chip(t, MK("zfurther") - .1, 760, 1010, "the wind carries it further", 40, "#fff", P.ink); }
// 18: WATER: a coconut cut in half on a warm sand-coloured field; the FIBROUS HUSK traced (label); WATER (chip)
const CC = { x: 700, y: 560, r: 400 };
function shotHusk(t) { const a = MK("kwhusk") + 2.2;
  return plainBackdrop({ c0: "#FFF4DE", c1: "#E8C98E" }) + TF(CC.x, CC.y, 1, coconutHalf55(CC.r)) + fTrace(t, a - .4, huskRing55(CC.r), CC.x, CC.y, 1, .9)
    + chip(t, MK("zwater") - .1, 1460, 620, "2  WATER", 60, "#fff", "#1F8AB0") + chip(t, MK("zcoconut") - .1, 1460, 760, "a coconut, cut in half", 42, "#fff", P.ink)
    + partTag(t, a, 1460, 930, "FIBROUS HUSK", "thick and full of fibres", "#8A4A1A", CC.x + CC.r * .78, CC.y + CC.r * .3, { size: 54 }); }
// 19: Pip close on a beach (the sea behind, blurred): so heavy, how does it float?
function beachSet(t, o = {}) { return `<rect width="1920" height="1080" fill="url(#e55Sky)"/><rect y="430" width="1920" height="330" fill="url(#e55Sea)"/>`
  + [...Array(6)].map((_, i) => `<path d="M${n2(-100 + ((i * 360 + t * 40) % 2200))} ${470 + i * 45} q40 -12 80 0 t80 0" stroke="#fff" stroke-width="5" fill="none" opacity=".6"/>`).join("")
  + `<path d="M0 760 Q960 700 1920 760 V1080 H0Z" fill="#F2DDA8"/>` + (o.coco ? TF(o.coco[0], o.coco[1] + 8 * Math.sin(t * 2), o.coco[2] || .5, coconut55(150, { brown: 1 })) : ""); }
function shotPipFloat(t) { return `<g filter="url(#stB6)">${beachSet(t, { coco: [1400, 520, .6] })}</g>` + stageCast("pip", 640, 1420, 1160, t, { look: 2, poses: [[0, "surprised"], [LA("z105") + 1.4, "thinking"]] }) + say("z105", 1320, 300, t, { maxW: 600 }); }
// 20: the husk close (the left half): the air spaces between the fibres glow and are traced (TRAPS AIR); at the right a coconut floating on the sea (it FLOATS)
function huskClose(t, o = {}) { const a = MK("ztraps") - .2, R = 1100, cx = -260, cy = 560;
  let s = `<rect width="1920" height="1080" fill="#2E2014"/>` + `<clipPath id="hc55"><rect x="0" y="0" width="1180" height="1080"/></clipPath><g clip-path="url(#hc55)">${TF(cx, cy, 1, coconutHalf55(R, { airLit: t > a }))}`;
  if (!o.bare && t > a) CH55.air.forEach(([x, y, ang], i) => { const px = cx + x * R, py = cy + y * R; if (px < 40 || px > 1150 || py < 40 || py > 1040) return; s += TF(px, py, 1, `<g transform="rotate(${n2(ang + 90)})">${redTrace(ell53(0, 0, R * .052, R * .028), clamp((t - a - .05 * i) / .5), 6)}</g>`); });
  s += `</g><rect x="1180" width="740" height="1080" fill="#BFE6FA"/>` + `<clipPath id="hc56"><rect x="1180" y="0" width="740" height="1080"/></clipPath><g clip-path="url(#hc56)"><rect x="1180" y="620" width="740" height="460" fill="url(#e55Sea)"/>`
    + TF(1550, 650 + 10 * Math.sin(t * 2), .9, coconut55(150, { brown: 1 }), 8 * Math.sin(t * 1.3)) + [...Array(4)].map((_, i) => `<path d="M${n2(1180 + ((i * 220 + t * 60) % 800))} ${640 + i * 60} q40 -14 80 0 t80 0" stroke="#fff" stroke-width="6" fill="none" opacity=".7"/>`).join("") + `</g><path d="M1180 0 V1080" stroke="${P.ink}" stroke-width="10"/>`;
  if (o.bare) return s;
  return s + chip(t, a + .3, 620, 160, "air trapped between the fibres", 42, "#fff", P.ink) + partTag(t, a + .2, 620, 960, "TRAPS AIR", "", "#1F6FD0", 520, 760, { size: 60 }) + chip(t, MK("zfloats") - .1, 1550, 900, "it FLOATS", 58, P.sun); }
// 21: ANIMALS: a burr caught in a dog's fur (left), juicy red berries eaten by a bulbul (right): HOOKS, JUICY FRUITS (labels), ANIMALS (chip)
function shotAnimals(t) { const a = MK("kwhooks") + 2.2, j = MK("zjuicy") - .1;
  let s = `<clipPath id="an55"><rect x="0" y="0" width="1100" height="1080"/></clipPath><g clip-path="url(#an55)">${TF(550, 560, 1, burrFur55(t, { br: 150, lit: t > a }))}</g>`;
  if (t > a - .3) for (let i = 0; i < 28; i += 3) { const ang = i / 28 * Math.PI * 2 + .1 * Math.sin(i), x1 = 550 + 150 * 1.55 * Math.cos(ang), y1 = 560 + 150 * 1.55 * Math.sin(ang); s += `<circle cx="${n2(x1)}" cy="${n2(y1)}" r="22" fill="none" stroke="${TRACE_RED}" stroke-width="7" opacity="${n2(clamp((t - a + .3) / .4))}"/>`; }
  s += `<rect x="1100" width="820" height="1080" fill="#DFF2D0"/><path d="M1100 0 V1080" stroke="${P.ink}" stroke-width="10"/>` + TF(1480, 700, 2.0, berries55(1)) + TF(1730, 640, 1.3, bulbul55(t, { eat: t > j, berry: t > j && Math.sin(t * 5) > .2, dir: -1 }));
  return s + chip(t, MK("zanimals") - .1, 550, 140, "3  ANIMALS", 60, "#fff", "#7A3FB0") + partTag(t, a, 300, 960, "HOOKS", "catch on fur", "#7A3FB0", 550 + 150 * 1.55 * Math.cos(2.4), 560 + 150 * 1.55 * Math.sin(2.4), { size: 56 })
    + partTag(t, j, 1500, 975, "JUICY FRUITS", "are eaten", "#C2410C", 1490, 790, { size: 46 }); }
// 22: SPLITTING: a dry balsam pod on its stalk splits along its seams, the strips coil and fling the seeds out (SNAP!): SPLITTING, EXPLOSIVE ACTION
const BP = { x: 700, y: 560, L: 520 };
function shotSplit(t) { const sp = MK("zsplits") - .15, u = clamp((t - sp) / .35), fly = clamp((t - sp) / 1.3);
  return plainBackdrop({ c0: "#F7F2E2", c1: "#D9CDA6" }) + `<path d="M${BP.x - BP.L * .7} ${BP.y - 30} Q${BP.x - BP.L} ${BP.y - 160} ${BP.x - BP.L * 1.3} ${BP.y - 400}" stroke="#7A9A3A" stroke-width="22" fill="none" stroke-linecap="round"/>` + TF(BP.x - BP.L * 1.05, BP.y - 230, 1.6, leaf54(110), -120)
    + TF(BP.x, BP.y, 1, balsamPod55(BP.L, { u, fly })) + sfxWord(t, sp + .05, 1120, 300, "SNAP!", { size: 90, d: 1.4, rot: -8 })
    + chip(t, MK("kwsplit") - .1, 500, 140, "4  SPLITTING", 60, "#fff", "#2F7A3A") + chip(t, MK("kwsplit") + 2.2, 1400, 700, "a dry pod splits open", 42, "#fff", P.ink)
    + chip(t, MK("zflings") - .1, 1400, 820, "it flings its seeds out", 42, "#fff", P.ink) + chip(t, MK("kwexpl") + 2.2, 1400, 950, "EXPLOSIVE ACTION", 54, P.sun); }
// 23: Basil close in the park (soft behind), counting the four ways: four chips pop as he says them
function shotBasilFour(t) { return stageBG("park55", [1500, 760], 2.2, [960, 560], { blur: 6 }) + stageCast("basil", 640, 1430, 1150, t, { look: 2, poses: [[0, "pointing"], [MK("zb4") + .5, "arms_crossed"]] })
  + [["WIND", "zb1", "#1F6FD0"], ["WATER", "zb2", "#1F8AB0"], ["ANIMALS", "zb3", "#7A3FB0"], ["SPLITTING", "zb4", "#2F7A3A"]].map(([w, m, c], i) => chip(t, MK(m) - .05, 1180 + (i % 2) * 330, 640 + Math.floor(i / 2) * 140, w, 50, "#fff", c)).join("") + say("z109", 1340, 300, t, { maxW: 600 }); }
const SH_ZOOM = () => [
  /* 15 WIDE (the zoom opens on its wide): the trio round a picnic mat in the park, the four fruits on it; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "mat"], scene: "zoom", label: "WIDE: the park: a picnic mat on the lawn with four fruits on it; the trio round it; Heart: ZOOM IN!", render: (t) => zoomSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive onto the four fruits */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["fruits"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! onto the four fruits",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = zoomPt();
      return zoomThrough(u, lx, ly, zoomSrc(t), shotFour(MK("move") + .7, { bare: 1 })) + sfxWord(t, MK("move") + .02, 1350, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["four-fruits"], scene: "zoom", label: "INSERT: four fruits in a row on a plain field: SEED DISPERSAL carries seeds away from the parent plant; FOUR WAYS", render: (t) => shotFour(t) + HUD(t) },
  { t0: gapCut("z102", "z103"), kind: "INS", subj: ["angsana-fruit"], scene: "zoom", label: "INSERT: the angsana fruit lit (a round, flat pod with a papery wing): red trace round the wing; WING-LIKE (label), WIND (chip)", render: (t) => shotWing(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["coconut-half"], scene: "zoom", label: "INSERT: a coconut cut in half: the brown fibrous husk round the hard shell; FIBROUS HUSK (label), WATER (chip)", render: (t) => shotHusk(t) + HUD(t) },
  { t0: gapCut("z104", "z105", .8), kind: "CU", subj: ["pip"], scene: "zoom", label: "CLOSE-UP: Pip on a beach (the sea behind, a coconut floating): so heavy, how does it float?", render: (t) => shotPipFloat(t) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["husk-air"], scene: "zoom", label: "INSERT: the husk close: red traces round the air spaces between the fibres; TRAPS AIR; a coconut floating on the sea", render: (t) => huskClose(t) + HUD(t) },
];
const SH_ZOOM2 = () => [
  { t0: gapCut("m101", "z107"), kind: "INS", subj: ["burr-berries"], scene: "zoom", label: "INSERT: a burr with tiny hooks caught in a dog's fur; red juicy berries, a bulbul eating one; HOOKS, JUICY FRUITS (labels), ANIMALS (chip)", render: (t) => shotAnimals(t) + HUD(t) },
  { t0: gapCut("z107", "z108"), kind: "INS", subj: ["balsam-pod"], scene: "zoom", label: "INSERT: a dry balsam pod splits along its seams and flings its seeds out (SNAP!); SPLITTING, EXPLOSIVE ACTION", render: (t) => shotSplit(t) + HUD(t) },
  { t0: gapCut("z108", "z109", .7), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil counts the four ways (WIND, WATER, ANIMALS, SPLITTING)", render: (t) => shotBasilFour(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// the roadside: an angsana tree by a Singapore road (a kerb, the grass verge, HDB blocks behind)
const AT = { x: 900, y: 860, k: 1.15 };
function roadSet(t) { return `<rect width="1920" height="1080" fill="url(#e55Sky)"/>` + hdbBlock27(-60, 200, 380, 520, "#F2E2C4", "#7BB0E0") + hdbBlock27(1500, 160, 440, 560, "#EAD9F0", "#E58A6B")
  + `<rect y="700" width="1920" height="190" fill="url(#e55Lawn)"/><rect y="880" width="1920" height="30" fill="#C9C2B4"/><rect y="910" width="1920" height="170" fill="#5E5E66"/>` + [...Array(8)].map((_, i) => `<rect x="${i * 260 + 40}" y="990" width="140" height="14" fill="#F2F2F2"/>`).join(""); }
function shotRideWide(t) { return roadSet(t) + TF(AT.x, AT.y, 1, angsanaTree55(t, { k: AT.k }))
  + stageCast("momo", 1300, 870, 230, t, { poses: [[0, "surprised"]], look: -3, flip: true }) + stageCast("pip", 1520, 866, 220, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + stageCast("basil", 1740, 868, 240, t, { flip: true, poses: [[0, "pointing"]], look: -3 }); }
const ridePt = () => { const b = ANGSANA_B[5]; return [AT.x + b[2] * AT.k, AT.y + (b[3] + 30) * AT.k]; };
// the sky the fruit rides in; o.tree [x, y, k]: the parent tree far off; o.ground: the ground line's y
function skySet(t, o = {}) { let s = `<rect width="1920" height="1080" fill="${o.sky || "url(#e55Sky)"}"/>`;
  for (let i = 0; i < 6; i++) { const x = ((i * 420 - t * (o.drift || 60)) % 2400 + 2400) % 2400 - 240; s += `<ellipse cx="${n2(x)}" cy="${120 + (i % 3) * 140}" rx="${150 + 40 * (i % 2)}" ry="50" fill="#fff" opacity=".85"/>`; }
  if (o.ground) s += `<path d="M0 ${o.ground} Q960 ${o.ground - 40} 1920 ${o.ground} V1080 H0Z" fill="url(#e55Lawn)"/>`;
  if (o.tree) s += TF(o.tree[0], o.tree[1], o.tree[2], (o.shade ? `<ellipse cx="0" cy="10" rx="520" ry="90" fill="#1E3A1A" opacity=".35"/>` : "") + angsanaTree55(t, { k: 1 }));
  return s; }
// the trio standing ON the winged fruit (its flat top seen at a slant: the disc squashed to a ring under them), spinning slowly
function fruitRide(t, x, y, R, o = {}) { const sp = (o.spin === undefined ? 1 : o.spin) * t * 60, h = o.h || 180;
  const disc = `<g transform="translate(${x} ${y}) scale(1 .34)"><g transform="rotate(${n2(sp)})">${angsanaFruit55(R)}</g></g>`;
  return `<ellipse cx="${x}" cy="${y + R * .34 + 14}" rx="${R * .9}" ry="${R * .08}" fill="${P.ink}" opacity="${o.shadow ? .18 : 0}"/>` + disc
    + (o.cast === false ? "" : stageCast("pip", x - R * .42, y + 6, h, t, { poses: o.pp || [[0, "surprised"]], look: 2, shadow: false }) + stageCast("momo", x, y - 4, h * 1.04, t, { poses: o.mp || [[0, "cheer"]], achieved: true, shadow: false }) + stageCast("basil", x + R * .42, y + 6, h * 1.06, t, { flip: true, poses: o.bp || [[0, "surprised"]], look: -2, shadow: false })); }
// 25 MED: the trio tiny on the spinning fruit, close (WHIRR!)
function shotSpin(t) { const bob = 12 * Math.sin(t * 2.2); return skySet(t, { drift: 120 }) + windL55(t, 0, 300, 1700, 4) + fruitRide(t, 960, 820 + bob, 640, { h: 330, mp: [[0, "cheer"]] }) + sfxWord(t, LA("r102") - .1, 1560, 300, "WHIRR!", { size: 76, d: 2.0, rot: 8 }); }
// 26 WIDE: the fruit spins away, the parent tree behind it getting smaller; THE WING CATCHES THE AIR
function shotDrift(t) { const a = LA("r103") - .3, u = clamp((t - a) / 5.5), tk = lerp(.9, .32, eo(u));
  return skySet(t, { ground: 900, tree: [lerp(520, 260, eo(u)), 920, tk], drift: 90 }) + fruitRide(t, lerp(900, 1320, eo(u)), lerp(420, 520, u) + 10 * Math.sin(t * 2), 260, { h: 120 })
    + chip(t, MK("rwing") - .1, 1320, 180, "the WING catches the air", 44, "#fff", P.ink) + chip(t, MK("rdrift") - .1, 520, 300, "away from the PARENT TREE", 40, "#fff", "#2F7A3A"); }
// 27 TWO: Pip and Basil on the fruit, looking back at the parent tree's shade far behind and below
function shotLookBack(t) { const bob = 10 * Math.sin(t * 2.4); return skySet(t, { ground: 820, tree: [330, 860, .38], shade: 1, drift: 70 }) + `<g transform="translate(1180 ${960 + bob}) scale(1 .34)"><g transform="rotate(${n2(t * 60)})">${angsanaFruit55(760)}</g></g>`
  + stageCast("pip", 980, 990 + bob, 420, t, { flip: true, poses: [[0, "surprised"]], look: -3, shadow: false }) + stageCast("basil", 1420, 990 + bob, 450, t, { flip: true, poses: [[0, "thinking"]], look: -3, shadow: false })
  + chip(t, MK("rshade") - .1, 330, 580, "the parent's SHADE", 42, "#fff", "#1E3A1A") + say("r104", 1180, 330, t, { maxW: 560 }); }
// 28 WIDE: the fruit lands on open grass in the sun, plenty of space (THUD!)
function openField(t, o = {}) { return `<rect width="1920" height="1080" fill="#9FDBFF"/><circle cx="1650" cy="170" r="${n2(90 + 4 * Math.sin(t * 2))}" fill="#FFE36A"/>` + [...Array(12)].map((_, i) => `<path d="M${n2(1650 + 120 * Math.cos(i * .52))} ${n2(170 + 120 * Math.sin(i * .52))} L${n2(1650 + 160 * Math.cos(i * .52))} ${n2(170 + 160 * Math.sin(i * .52))}" stroke="#FFD34D" stroke-width="10" stroke-linecap="round"/>`).join("")
  + `<path d="M0 620 Q960 560 1920 620 V1080 H0Z" fill="url(#e55Lawn)"/>` + [...Array(40)].map((_, i) => `<path d="M${n2(h55(i, 31) * 1920)} ${n2(650 + h55(i, 32) * 420)} l-6 -18 M${n2(h55(i, 31) * 1920 + 8)} ${n2(650 + h55(i, 32) * 420)} l4 -20" stroke="#4E9A35" stroke-width="5" stroke-linecap="round" opacity=".6"/>`).join("")
  + TF(160, 640, .22, angsanaTree55(t, { k: 1 })); }
function shotLand(t) { const a = MK("rland") - .3, u = clamp((t - a) / 1.0), y = lerp(380, 860, eo(u)), thud = MK("rland") + .7;
  return openField(t) + fruitRide(t, 1000, y, 380, { h: 170, spin: u < 1 ? 1 : .0, shadow: u > .9, mp: [[0, "surprised"]] }) + sfxWord(t, thud, 1500, 620, "THUD!", { size: 80, d: 1.4, rot: -6 })
    + chip(t, MK("rsun") - .1, 560, 300, "SUNLIGHT", 52, P.sun) + chip(t, MK("rspace") - .1, 960, 420, "PLENTY OF SPACE", 52, "#fff", "#2F7A3A"); }
// 29 CU: Basil pleased on the open grass (soft behind): nice spot
// (a ground of its own: a warm sun-ray sky, so the close-up never reads as the landing wide again: the render's near-duplicate check)
const sunRays = (t) => `<rect width="1920" height="1080" fill="#FFB347"/><g opacity=".35" transform="translate(1500 160) rotate(${n2(t * 5)})">${[...Array(14)].map((_, i) => `<path d="M0 0 L${n2(2400 * Math.cos(i * Math.PI / 7))} ${n2(2400 * Math.sin(i * Math.PI / 7))} L${n2(2400 * Math.cos(i * Math.PI / 7 + .14))} ${n2(2400 * Math.sin(i * Math.PI / 7 + .14))}Z" fill="#FFF3B0"/>`).join("")}</g><circle cx="1500" cy="160" r="150" fill="#FFE36A" opacity=".9"/><path d="M0 980 Q960 930 1920 980 V1080 H0Z" fill="#6DB346"/>`;
function shotNice(t) { return sunRays(t) + stageCast("basil", 1280, 1430, 1150, t, { flip: true, look: -2, achieved: true, poses: [[0, "thinking"], [MK("rnice") - .3, "laughing"]] }) + say("r106", 620, 300, t, { maxW: 620 }); }
// 30 MED: the trio on the grass beside the landed fruit wave goodbye
function rideBye(t, o = {}) { const w0 = LA("r107") - .2;
  return openField(t) + `<g transform="translate(980 900) scale(1 .34)">${angsanaFruit55(330)}</g>` + stageCast("momo", 540, 1000, 340, t, { poses: [[0, "sit"], ...waveOnce(w0 + .1)], look: 2 })
    + stageCast("pip", 1440, 990, 320, t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .3)], look: -2 }) + stageCast("basil", 1700, 1000, 340, t, { flip: true, poses: [[0, "sit"]], look: -2 }); }
// back to size: the trio at the roadside under the angsana tree (the shelf slides back)
function shotBack(t) { const a = MK("popmove") + TRX.dur(TRS, "pop");
  return roadSet(t) + TF(1250, 860, 1, angsanaTree55(t, { k: .9 })) + stageCast("pip", 380, 900, 320, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("momo", 640, 904, 330, t, { poses: [[0, "sit"]], look: 3 })
    + stageCast("basil", 900, 900, 340, t, { poses: [[0, "sit"]], look: 3, jump: [[a + .1, 16]] }); }
const SH_RIDE = () => [
  /* 24 WIDE (the ride opens on its wide): the angsana tree by the road, its winged fruits; the trio small on the verge */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["momo", "pip", "basil", "angsana-tree"], scene: "ride", label: "WIDE: an angsana tree by a Singapore road, its winged fruits; the trio small on the verge (Heart: shrink down and ride an angsana fruit!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: the Sparkle Warp SHRINK in (the transition kit, ../transitions.js): the trio onto one winged fruit */
  TRX.shot("shrink", TRS, MK("shrinkmove"), { src: shotRideWide, dst: shotSpin, at: ridePt(), scene: "ride", label: `MOVE 2/2: SHRINK! in (${TRX.name(TRS)}): the trio onto a winged angsana fruit` }),
  { t0: MK("shrinkmove") + TRX.dur(TRS, "shrink"), kind: "MED", subj: ["pip", "momo", "basil", "spin"], scene: "ride", label: "MEDIUM: the trio tiny on the spinning fruit (WHIRR!)", away: 1, render: (t) => shotSpin(t) + say("r102", 520, 300, t, { maxW: 520 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["drift", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the fruit spins away, the parent tree behind it getting smaller", away: 1, render: (t) => shotDrift(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["pip", "basil", "shade"], scene: "ride", label: "TWO-SHOT: Pip and Basil look back at the parent tree's shade", away: 1, render: (t) => shotLookBack(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["land", "pip", "momo", "basil"], scene: "ride", label: "WIDE: the fruit lands on open grass in the sun, plenty of space (THUD!)", away: 1, render: (t) => shotLand(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "CU", subj: ["basil"], scene: "ride", label: "CLOSE-UP: Basil pleased: no crowd, no shade, nice spot", away: 1, render: (t) => shotNice(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "MED", subj: ["momo", "pip", "basil", "bye"], scene: "ride", label: "MEDIUM: the trio wave goodbye to the fruit on the grass", away: 1, render: (t) => rideBye(t) + say("r107", 960, 330, t, { maxW: 520 }) + HUD(t) },
  /* the POP! back (the kit; still framings, not a camera move): the riders burst out at full size by the road */
  TRX.shot("pop", TRS, MK("popmove"), { src: (t) => rideBye(t, { bare: 1 }), dst: shotBack, from: [980, 900], scene: "ride", label: `INSERT: POP! back (${TRX.name(TRS)}): the trio burst out at full size by the road` }),
  { t0: MK("popmove") + TRX.dur(TRS, "pop"), kind: "WIDE", subj: ["momo", "basil", "pip", "roadside-back"], scene: "ride", label: "WIDE: back to size: the trio by the road under the angsana tree", render: (t) => shotBack(t) + HUD(t) },
];
