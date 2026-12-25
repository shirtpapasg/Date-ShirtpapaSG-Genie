// s2.js: P4 EP15 Explained: ZOOM IN! (Dr Binocs style, on plain backdrops: light travels in STRAIGHT LINES (straight red rays from the
// torch); an object in the way BLOCKS the light (a paw in the rays, the rays that hit it stop; a red trace round the paw); behind it, where
// the light cannot reach, a SHADOW forms (the side view: torch, paw, screen; the paw-shaped shadow traced); Momo: why doesn't it bend round?;
// the rays fly straight past the paw's edge (✗ bends round); COMPLETELY OR PARTIALLY BLOCKED (BLOCKED pops); Basil: is a shadow my
// reflection?; REFLECTION vs SHADOW), MARK SENTENCE CARD 1 (s3.js msCard), and THE RIDE ON A RAY OF TORCH LIGHT (The Magic School Bus:
// shrink onto one ray; no steering, it shoots dead straight (ZOOM!); the rays beside them hit Momo's paw and stop (BONK!); their ray just
// misses the paw and flies on to the wall (DING!); the dark patch behind: the shadow, the shape of Momo's paw; POP! back to size).
// Every light ray (ep14art.js rayP) is a straight red line, its arrowheads the way the light travels; the ride's rays are glowing beams
// (ep14art.js beamP), dead straight. Camera moves: the two of the episode (the ZOOM IN! dive along the torch beam, the shrink onto one ray).
const chip = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
const divider = `<path d="M960 170 V1000" stroke="${P.ink}" stroke-width="4" stroke-dasharray="12 14" opacity=".35"/>`;
// the zoom scene's wide: the trio at the lit wall (a little closer than the welcome), Pip's torch on
function wallSrc(t, o = {}) { return wallWide(t, { mp: o.mp || [[0, "pointing"]], bp: o.bp || [[0, "thinking"]], pp: o.pp || [[0, "pointing"]] }); }
const torchHead = () => [1560, 790];   // the ZOOM IN! dive: into the head of Pip's torch on its stool (clear of every face)

// 15: LIGHT TRAVELS IN STRAIGHT LINES: the torch big at the left, its rays fanning out as straight red lines, drawn one after another
const TRB = [380, 560, 1.5], bulbT = (x, y, k) => [x + 150 * k, y];
function shotRays(t) { const r0 = MK("move") + .9, [bx, by] = bulbT(...TRB);
  return plainBackdrop({ c0: "#FFF8EA", c1: "#F2DDB8" }) + `<path d="M${bx} ${by - 40} L1920 210 L1920 910 L${bx} ${by + 40}Z" fill="#FFF0B8" opacity=".45"/>` + TF(...TRB, torchP(t, { on: 1 }))
    + [-.3, -.15, 0, .15, .3].map((a, i) => rayP([[bx + 20, by], [bx + 20 + 1300 * Math.cos(a), by + 1300 * Math.sin(a)]], clamp((t - r0 - i * .18) / .9), { w: 11 })).join("")
    + chip(t, r0 + 1.4, 760, 990, "rays of light from the torch", 50, "#fff"); }
// 16: an object in the way BLOCKS the light: the torch at the left, Momo's paw in the rays; the rays that hit it stop (a red trace round the paw)
const PW16 = [1050, 520, .9];
function shotBlock(t) { const b0 = MK("zobj") - .2, bk = MK("zblocks") - .1, [bx, by] = bulbT(260, 560, 1.0), px = PW16[0] - 140 * PW16[2];
  const rays = [-.36, -.24, -.12, .03, .18].map((a, i) => { const dx = Math.cos(a), dy = Math.sin(a), yAt = by + dy / dx * (px - bx), hit = yAt > PW16[1] + (-120) * PW16[2] && yAt < 1080, fx = yAt > PW16[1] + 140 * PW16[2] ? PW16[0] - 72 * PW16[2] : px, yh = by + dy / dx * (fx - bx);   // the forearm is narrower than the paw
    return rayP([[bx + 10, by], hit ? [fx + 10, yh] : [1400, by + dy / dx * (1400 - bx)]], clamp((t - b0 - i * .12) / .8), { w: 10 }); }).join("");
  return plainBackdrop({ c0: "#E6F4FF", c1: "#A8CDEB" }) + TF(260, 560, 1.0, torchP(t, { on: 1 })) + TF(PW16[0], PW16[1], PW16[2], pawP(t)) + rays
    + TF(PW16[0], PW16[1], PW16[2], redTrace(PAW_D, clamp((t - bk) / .7), 10, PW16[2])) + chip(t, bk, 900, 990, "the paw BLOCKS the light", 54, "#fff", "#C2410C"); }
// 17: SHADOW: the side view: the torch, the paw, a screen behind it; the paw-shaped shadow on the screen (traced) where the rays cannot reach
function shotShadowScreen(t) { const s0 = MK("zshadow") - .15;
  return sideRig(t, { kind: "paw", rays: clamp((t - LA("z104") + .3) / 1.0), trace: clamp((t - s0) / .8), bgc: "#2A2266" })
    + chip(t, MK("behind") - .2, 760, 1000, "behind the paw, where light cannot reach", 48, "#fff") + chip(t, s0, 1565, 1010, "SHADOW", 60, P.sun); }
// 19: light cannot curve round: the paw's edge close, the rays flying straight past it; ✗ a dashed curve bending round it (the wrong idea)
function shotPast(t) { const a = MK("zstr2") - .2, c = MK("curve") - .2, [bx, by] = bulbT(200, 380, 1.0);
  return plainBackdrop({ c0: "#F4F0FF", c1: "#C9BEEE" }) + TF(200, 380, 1.0, torchP(t, { on: 1 })) + TF(760, 700, 1.15, pawP(t))
    + [600, 650, 700].map((y, i) => rayP([[bx + 10, by], [1900, y]], clamp((t - a - i * .15) / .9), { w: 11 })).join("")
    + (t >= c ? `<path d="M${bx + 10} ${by + 12} C760 410 1010 470 1010 700 S1000 950 1000 1080" stroke="#7A7396" stroke-width="10" stroke-dasharray="22 18" fill="none" opacity="${n2(clamp((t - c) / .3) * .8)}"/>` : "")
    + chip(t, c, 1380, 900, "✗ light bends round the paw", 48, "#fff", "#9E1328") + chip(t, a + .9, 1050, 250, "✓ straight past the edge", 50, "#fff", "#1F8A4C"); }
// 20: COMPLETELY OR PARTIALLY BLOCKED: the wooden board (all the light blocked: a dark shadow) | tracing paper (some blocked: a faint shadow)
function shotCompPart(t) { const a = MK("completely") - .2;
  const L = `<clipPath id="cpL"><rect x="60" y="230" width="820" height="640" rx="30"/></clipPath><g clip-path="url(#cpL)">${litWall(t, { cx: 470, cy: 520, r: 420, floor: 830, nolamp: 1 })}${frontShadow(t, 420, 800, .95, "wood")}</g>`;
  const R = `<clipPath id="cpR"><rect x="1040" y="230" width="820" height="640" rx="30"/></clipPath><g clip-path="url(#cpR)">${litWall(t, { cx: 1450, cy: 520, r: 420, floor: 830, nolamp: 1 })}${frontShadow(t, 1400, 800, .95, "paper")}</g>`;
  return `<rect width="1920" height="1080" fill="#3C2F78"/>` + L + R + `<rect x="60" y="230" width="820" height="640" rx="30" fill="none" stroke="#fff" stroke-width="8"/><rect x="1040" y="230" width="820" height="640" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`
    + chip(t, a, 470, 960, "COMPLETELY blocked", 54, "#fff", "#1F2A5E") + chip(t, a + .5, 1450, 960, "PARTIALLY blocked", 54, "#fff", "#7A5232"); }
// 22: REFLECTION (a mirror: light bouncing back) | SHADOW (where light is blocked: the paw and its shadow on the wall)
function shotReflShadow(t) { const r = MK("zrefl") - .2, s = MK("zsh2") - .2;
  return plainBackdrop({ c0: "#E8F7EE", c1: "#A9D9BC" }) + divider + TF(520, 900, 1.25, mirrorP(t, { shine: clamp((t - r - .7) / .3) }))
    + rayP([[90, 330], [500, 570], [140, 820]], clamp((t - r) / 1.0), { w: 11 })
    + `<clipPath id="rsR"><rect x="1010" y="170" width="860" height="760" rx="30"/></clipPath><g clip-path="url(#rsR)">${litWall(t, { cx: 1440, cy: 520, r: 440, floor: 900, nolamp: 1 })}${frontShadow(t, 1360, 700, .6, "paw")}</g>`
    + `<rect x="1010" y="170" width="860" height="760" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`
    + chip(t, r, 480, 1010, "REFLECTION: light bouncing back", 46, "#fff", "#1F5FD0") + chip(t, s, 1440, 1010, "SHADOW: light blocked", 50, "#fff", "#9E1328"); }
// a buddy's reaction close-up: back at the lit wall (blurred: depth of field)
const zoomCU = (t, who, x, y, h, o = {}, extra = "") => `<g filter="url(#stB4)">${litWall(t, { cx: o.wx || 980, cy: 430, r: 470, floor: 980, lampX: 1300 })}</g>` + extra + stageCast(who, x, y, h, t, { poses: [[0, "sit"]], ...o });

const SH_ZOOM = () => [
  /* 14 WIDE (the zoom opens on its wide): the trio at the lit wall, Pip's torch on; Heart: "ZOOM IN!" */
  { t0: SCN.zoom.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "zoom", label: "WIDE: the trio at the lit wall, the torch; Heart: ZOOM IN!", render: (t) => wallSrc(t) + HUD(t) },
  /* MOVE 1 of 2: the dive along the torch beam, out onto the torch and its rays on a plain backdrop */
  { t0: MK("move") - .05, kind: "MOVE", subj: ["torch"], scene: "zoom", label: "MOVE 1/2: ZOOM IN! along the torch beam",
    render: (t) => { const u = clamp((t - MK("move") + .05) / .7), [lx, ly] = torchHead();
      return zoomThrough(u, lx, ly, wallSrc(t), shotRays(MK("move") + .7)) + sfxWord(t, MK("move") + .02, 620, 300, "ZOOM!", { size: 100, d: .75, rot: -8 }) + HUD(t); } },
  { t0: MK("move") + .7, kind: "INS", subj: ["torch-rays"], scene: "zoom", label: "INSERT: LIGHT TRAVELS IN STRAIGHT LINES: the torch, its rays as straight red lines", render: (t) => shotRays(t) + HUD(t) },
  { t0: gapCut("z102", "z103", .85), kind: "INS", subj: ["paw-block"], scene: "zoom", label: "INSERT: a paw in the rays: the rays that hit it stop (BLOCKS, red trace round the paw)", render: (t) => shotBlock(t) + HUD(t) },
  { t0: gapCut("z103", "z104"), kind: "INS", subj: ["paw-shadow-screen"], scene: "zoom", label: "INSERT: SHADOW: behind the paw, where the light cannot reach (the paw-shaped shadow traced)", render: (t) => shotShadowScreen(t) + HUD(t) },
  { t0: gapCut("z104", "z105"), kind: "CU", subj: ["momo"], scene: "zoom", label: "CLOSE-UP: Momo: but WHY doesn't the light just bend round? (curious)",
    render: (t) => zoomCU(t, "momo", 1300, 1430, 1250, { look: -2, wx: 700, poses: [[0, "thinking"], [LB("z105") + .05, "surprised"], [LB("z105") + .9, "sit"]] }) + say("z105", 640, 220, t, { maxW: 680 }) + HUD(t) },
  { t0: gapCut("z105", "z106"), kind: "INS", subj: ["paw-edge"], scene: "zoom", label: "INSERT: the rays fly straight past the paw's edge (✗ bends round)", render: (t) => shotPast(t) + HUD(t) },
  { t0: gapCut("z106", "z107"), kind: "INS", subj: ["comp-part"], scene: "zoom", label: "INSERT: COMPLETELY OR PARTIALLY BLOCKED: the wooden board | tracing paper (BLOCKED pops)", render: (t) => shotCompPart(t) + HUD(t) },
  { t0: gapCut("z107", "z108", .9), kind: "CU", subj: ["basil"], scene: "zoom", label: "CLOSE-UP: Basil: so is a shadow my reflection? (thinking)",
    render: (t) => zoomCU(t, "basil", 1250, 1330, 1150, { flip: true, look: -2, wx: 1200, poses: [[0, "thinking"], [LB("z108") + .2, "surprised"]] }) + say("z108", 620, 240, t, { maxW: 640 }) + HUD(t) },
  { t0: gapCut("z108", "z109"), kind: "INS", subj: ["refl-shadow"], scene: "zoom", label: "INSERT: side by side: REFLECTION (a mirror) vs SHADOW (where light is blocked)", render: (t) => shotReflShadow(t) + HUD(t) },
];

/* ---------------------------------------------------------------- THE RIDE ---------------------------------------------------------------- */
// a dark room: the torch big at the left, its rays as glowing beams (dead straight) fanning out to the right towards Momo's paw and the wall
const RIDT = [250, 600, 2.0], RIDB = [RIDT[0] + 150 * RIDT[2], RIDT[1]];
const rayBeam = (t, x0, y0, ang, L, h = 26, o = {}) => `<g transform="translate(${n2(x0)} ${n2(y0)}) rotate(${n2(ang)})">${beamP(t, 0, L, 0, h, { speed: o.speed || 700, head: o.head, op: o.op })}</g>`;
function rideRoom(t) { return `<rect width="1920" height="1080" fill="#151A3E"/><rect x="1780" y="0" width="140" height="1080" fill="#2B3368"/><path d="M1780 0 V1080" stroke="#0E1230" stroke-width="8"/>`
  + `<ellipse cx="1850" cy="560" rx="90" ry="420" fill="url(#e15Spot)" opacity=".55"/>`; }
function shotRideWide(t) { let s = rideRoom(t);
  [-16, -8, 0, 8, 16].forEach((a) => { s += rayBeam(t, RIDB[0], RIDB[1], a, 1500 / Math.cos(a * Math.PI / 180), 22, { op: .8 }); });
  return s + TF(...RIDT, torchP(t, { on: 1 }))
    + stageCast("momo", 1140, 1060, 280, t, { poses: [[0, "surprised"]], look: -3, flip: true }) + stageCast("basil", 1380, 1060, 290, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + stageCast("pip", 1610, 1060, 270, t, { flip: true, poses: [[0, "thinking"]], look: -3 }); }
const rayPt = () => [900, RIDB[1]];
// the riders on a beam (screen units): the trio stand on its middle line, facing the way the light goes (to the right)
const RID = { momo: -170, basil: 0, pip: 170 };
function beamRiders(t, X, Y, h, poses = {}, o = {}) { let s = "";
  for (const who of o.cast || ["momo", "basil", "pip"]) s += stageCast(who, X + RID[who] * h / 190, Y + h * .04, h, t, { flip: who === "pip", look: who === "pip" ? -3 : 3, poses: poses[who] || [[0, "sit"]], achieved: (o.ach || {})[who] });
  return s; }
// 26 MED: the trio standing on one ray, other rays streaking past above and below (Pip: can we steer?)
function shotOnRay(t) { return `<rect width="1920" height="1080" fill="#151A3E"/>` + rayBeam(t, -60, 260, 0, 2000, 40, { speed: 900, op: .55 }) + beamP(t, -60, 1980, 880, 110, { speed: 900 })
  + beamRiders(t, 1040, 880, 380, { pip: [[0, "thinking"]], momo: [[0, "surprised"]], basil: [[0, "pointing"]] }); }
// 27 WIDE: the ray shoots dead straight across the dark room towards the wall, the trio small on its front (ZOOM!)
function shotRayFly(t) { const t0 = gapCut("r102", "r103"), u = clamp((t - t0) / 3.4), X = lerp(500, 1500, eio(u));
  return rideRoom(t) + `<path d="M${RIDB[0]} 600 H1780" stroke="#fff" stroke-width="3" stroke-dasharray="6 26" opacity=".3"/>` + beamP(t, -60, X, 600, 56, { speed: 900, head: 1 }) + beamRiders(t, X - 90, 600, 84, {})
    + sfxWord(t, LA("r103") + .2, 760, 300, "ZOOM!", { size: 96, d: 1.1, rot: -6 }) + chip(t, MK("rstr") - .2, 1000, 930, "dead straight: no steering", 50, "#fff"); }
// 28 TWO: Basil and Momo big on their ray; above them the next rays hit Momo's paw (huge, top right) and stop there (BONK!)
const PAWR = [1500, 300, 1.35];
function shotBonk(t) { const t0 = gapCut("r103", "r104"), hit = (i) => t0 + .3 + i * .35, px = PAWR[0] - 150 * PAWR[2];
  let s = `<rect width="1920" height="1080" fill="#151A3E"/>` + TF(...PAWR, pawP(t));
  [120, 300, 480].forEach((y, i) => { const L = lerp(0, px + 20, clamp((t - hit(i) + .5) / .5)); s += `<g opacity=".9">${beamP(t, -60, L, y, 32, { speed: 900, head: L >= px + 19 })}</g>`;
    if (t >= hit(i)) s += `<circle cx="${n2(px + 10)}" cy="${y}" r="${n2(50 * (1 - clamp((t - hit(i)) / .6)) + 20)}" fill="#FFF3C0" opacity="${n2(.8 - .5 * clamp((t - hit(i)) / .6))}"/>`; });
  return s + beamP(t, -60, 1980, 950, 110, { speed: 1400 }) + stageCast("momo", 470, 970, 560, t, { look: 3, poses: [[0, "surprised"]] }) + stageCast("basil", 930, 970, 580, t, { look: 3, poses: [[0, "pointing"], [LB("r104") + .1, "surprised"]] })
    + sfxWord(t, hit(1) + .05, 1250, 640, "BONK!", { size: 84, d: .9, rot: 8 }) + say("r104", 640, 160, t, { maxW: 560 }); }
// 29 WIDE: their ray just skims past the top of the paw's fingers and flies on to the wall; the rays below hit the paw and stop
const PAWS = [900, 800, 1.0];
function shotSkim(t) { const t0 = gapCut("r104", "r105"), u = clamp((t - t0) / 3.6), X = lerp(200, 1700, eio(u)), py = PAWS[1] - 150 * PAWS[2], px = PAWS[0] - 150 * PAWS[2];
  let s = rideRoom(t) + TF(...PAWS, pawP(t));
  [py + 120, py + 260].forEach((y) => { s += beamP(t, -60, px + 20, y, 22, { speed: 800, op: .7 }); });
  return s + beamP(t, -60, X, py - 36, 40, { speed: 900, head: 1 }) + beamRiders(t, X - 70, py - 36, 70, {})
    + chip(t, MK("misses") - .2, 1240, 1000, "just misses the paw", 50, "#fff") + chip(t, MK("rwall") - .2, 1560, 160, "on to the wall", 50); }
// 30 WIDE: on the wall (face on): the trio land in the torch's light at the edge of the paw-shaped shadow (DING!)
function shotOnWall(t) { const land = gapCut("r105", "r106") + .3;
  return litWall(t, { cx: 960, cy: 470, r: 640, floor: 1000, nolamp: 1, shadow: TF(640, 520, 1.15, shPaw()) })
    + beamRiders(t, 1330, 1000, 300, { momo: [[0, "surprised"], [LB("r106") + .1, "pointing"]] }, {}) + sfxWord(t, land, 1560, 380, "DING!", { size: 96, d: .9, rot: 6 }) + say("r106", 1240, 200, t, { maxW: 560 }); }
// 31 WIDE: the dark patch close, its edge traced in red: no rays reach it; the trio small at the right edge
function shotPatch(t) { const p = MK("patch") - .2;
  return litWall(t, { cx: 900, cy: 560, r: 820, floor: 1080, nolamp: 1, shadow: TF(820, 520, 1.5, shPaw()) }) + `<rect width="1920" height="1080" fill="#3A1F5A" opacity=".12"/>`
    + TF(820, 520, 1.5, redTrace(PAW_D, clamp((t - p) / .9), 10, 1.5)) + beamRiders(t, 1640, 1060, 170, {})
    + chip(t, p, 820, 150, "no rays reach this patch", 52, "#fff", "#1F2A5E") + chip(t, MK("rshadow") - .2, 1500, 600, "the SHADOW", 56, P.sun); }
// 32 MED: back to size at the void deck wall: Momo's paw up, its shadow on the wall behind it (the same shape); POP!
function shotPopBack(t) { const p = MK("pop") + .05;
  return litWall(t, { cx: 760, cy: 400, r: 420, floor: 900, lampX: 1250, shadow: TF(760, 380, .75, shPaw()) })
    + stageCast("momo", 560, 1060, 400, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("basil", 1050, 1060, 410, t, { flip: true, poses: [[0, "thinking"]], look: -3 })
    + stageCast("pip", 1420, 1060, 390, t, { flip: true, look: -3, achieved: true, poses: [[0, "sit"], [LB("r108") + .1, "cheer"], [LB("r108") + 1.2, "sit"]], jump: [[gapCut("r107", "r108") + .1, 16]] })
    + say("r108", 1360, 330, t, { maxW: 520 }) + sfxWord(t, p, 1000, 260, "POP!", { size: 100, d: .9 }); }

const SH_RIDE = () => [
  /* 25 WIDE (the ride opens on its wide): the dark room, the torch big, its rays fanning to the wall; the trio small (Heart: shrink!) */
  { t0: SCN.ride.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "torch-rays"], scene: "ride", label: "WIDE: the torch, its rays fanning to the wall; the trio (Heart: shrink!)", away: 1, render: (t) => shotRideWide(t) + HUD(t) },
  /* MOVE 2 of 2: SHRINK! onto one ray */
  { t0: MK("shrinkmove") - .05, kind: "MOVE", subj: ["ray"], scene: "ride", label: "MOVE 2/2: SHRINK! onto one ray of torch light",
    render: (t) => { const u = clamp((t - MK("shrinkmove") + .05) / .85), [lx, ly] = rayPt(), t1 = MK("shrinkmove") + .9;
      return zoomThrough(u, lx, ly, shotRideWide(t), shotOnRay(t1)) + sfxWord(t, MK("shrinkmove") + .02, 420, 300, "SHRINK!", { size: 100, d: .8, rot: -8 }) + HUD(t); } },
  { t0: MK("shrinkmove") + .85, kind: "MED", subj: ["momo", "pip", "basil"], scene: "ride", label: "MEDIUM: the trio on one ray (Pip: can we steer?)", away: 1, render: (t) => shotOnRay(t) + say("r102", 1300, 200, t, { maxW: 600 }) + HUD(t) },
  { t0: gapCut("r102", "r103"), kind: "WIDE", subj: ["ray-fly"], scene: "ride", label: "WIDE: the ray shoots dead straight towards the wall (ZOOM!)", away: 1, render: (t) => shotRayFly(t) + HUD(t) },
  { t0: gapCut("r103", "r104"), kind: "TWO", subj: ["momo", "basil"], scene: "ride", label: "TWO-SHOT: Basil and Momo see the rays beside them stop at Momo's paw (BONK!)", away: 1, render: (t) => shotBonk(t) + HUD(t) },
  { t0: gapCut("r104", "r105"), kind: "WIDE", subj: ["ray-skim"], scene: "ride", label: "WIDE: their ray skims past the paw's edge, on to the wall", away: 1, render: (t) => shotSkim(t) + HUD(t) },
  { t0: gapCut("r105", "r106"), kind: "WIDE", subj: ["on-wall", "momo"], scene: "ride", label: "WIDE: the trio land on the lit wall at the shadow's edge (DING!)", away: 1, render: (t) => shotOnWall(t) + HUD(t) },
  { t0: gapCut("r106", "r107"), kind: "WIDE", subj: ["patch"], scene: "ride", label: "WIDE: the dark patch, its edge red-traced: no rays reach it", away: 1, render: (t) => shotPatch(t) + HUD(t) },
  { t0: gapCut("r107", "r108"), kind: "MED", subj: ["momo", "basil", "pip"], scene: "ride", label: "MEDIUM: back to size by the paw-shaped shadow (POP!)", away: 1, render: (t) => shotPopBack(t) + HUD(t) },
];
