// s1.js: P4 EP17 Explained "Shape of Shadows: Can a Cone Make a Circle?" (30 Nov 2026, script v4): THE COLD OPEN (the first in the series:
// Basil's shadow show at the void deck wall at night: the party hat side-on on a puppet stick in Pip's torch light, a triangle "mountain" on
// the wall, the BASIL'S SHADOW SHOW card; CAN A CONE MAKE A CIRCLE? and TA-DA! from the first frame; Basil: "a cone only makes triangle
// shadows"; Momo and Pip come in (a cut: no walk poses); Heart arrives: the welcome + "Let's investigate!", SHAPE pops), THE PICK (Basil
// turns the hat on its stick, tip to the torch; the wall hidden by a "?" panel: 1 A TRIANGLE, 2 A CIRCLE, 3 A TINY DOT), THE LOCK-IN and
// THE PICKS (Basil 1, Momo 2, Pip 3). The show set (showSet, wallWide) is also the ZOOM IN! wide, the POP! back, the payoff and the close.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP16 Explained's s1.js; the wall is ep15art.js, the hat ep17art.js.
// EVERY SHADOW OF THE HAT is the true projection from the torch's bulb (ep17art.js coneShadow): nothing drawn by hand.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

// a torch on a little stool, tilted up towards the wall (mirrored: its head to the left; it has no writing), its faint beam to the spot.
// Its bulb is at (x - 124k, y - 227k) on screen (the world bulb of the night set, NS.S, has that x, y)
const torchStool = (t, x, y, k, to) => { const hx = x - 124 * k, hy = y - 227 * k;
  return (to ? `<path d="M${n2(hx)} ${n2(hy - 20)} L${n2(to[0] - to[2] * .3)} ${n2(to[1] - to[2] * .75)} L${n2(to[0] + to[2] * .6)} ${n2(to[1] + to[2] * .7)} L${n2(hx)} ${n2(hy + 20)}Z" fill="#FFF3C0" opacity=".13"/>` : "")
    + `<g transform="translate(${n2(x)} ${n2(y)}) scale(${k})"><path d="M-60 0 L-46 -100 M60 0 L46 -100" stroke="#6B4A2E" stroke-width="14" stroke-linecap="round"/><rect x="-80" y="-120" width="160" height="26" rx="10" fill="#8E5A2E" stroke="${P.ink}" stroke-width="5"/></g>`
    + `<g transform="translate(${n2(x)} ${n2(y - 150 * k)}) rotate(32) scale(${-k} ${k})">${torchP(t, { on: 1 })}</g>`; };
// THE NIGHT SET (world units = frame px; the wall at z = 0): Pip's torch on its stool at (1690, 990) x.9, its bulb S at depth 1300 in front of
// the wall; the hat on its clear stand at depth 300. The hat's shadow on the wall is its projection from S (ep17art.js hatShadowSvg).
const NS = { S: [1690 - 124 * .9, 990 - 227 * .9, 2000] };
// the night set: o.M (the hat's middle, depth M[2]), o.ax (the hat's axis), o.R / o.H, o.fl (the stand's foot), o.spot [cx, cy, r], o.torch
function nightSet(t, o = {}) { const S = o.S || NS.S, g = coneG(o.M, o.ax || [0, -1, 0], o.R || 72, o.H || 170), sp = o.spot || [860, 470, 400];
  return litWall(t, { cx: sp[0], cy: sp[1], r: sp[2], floor: o.floor || 860, lampX: o.lampX || 200, nolamp: o.nolamp, shadow: o.noShadow ? "" : hatShadowSvg(g, S, o.fl || 930) })
    + (o.extraWall || "") + (o.torch === false ? "" : torchStool(t, 1690, 990, .9, sp)) + clearStand(g, o.fl || 930, o.standK || 1) + hatP(t, g, { k: 1 }); }
// ================================================================ THE SHOW SET (v4, 30 Nov: the cold open, the payoff, the night-wall wides)
// Basil's shadow show at the void deck wall at night: Pip's torch on its stool (its bulb S, depth SZ in front of the wall), the lit spot on
// the wall, the party hat held up on a thin wooden PUPPET STICK by Basil (his plain painted sit pose: the stick's foot in his front paw; a
// long stick, so Basil himself stands OUTSIDE the beam and casts no shadow on the lit spot; checked: every point of him projects from the
// bulb to outside the spot). The hat, the stick and Basil stand at one depth HZ. The hat's shadow and the stick's thin shadow are their
// TRUE projections from the bulb (ep17art.js coneShadow / projS): side-on (sideAxis: tip up, the round bottom's plane through the bulb) a
// clean triangle, tip to the torch a circle, in between a teardrop.
const SZ = 1800, HZ = 540, SFR = (SZ - HZ) / SZ;   // the bulb near the camera, a little to the side: tip to the torch, the shadow is round (x 1.1 at most) and the hat still shows a little of its side   // SFR: a thing at depth HZ sits SFR of the way from the bulb to the wall (its shadow x 1/SFR)
// Basil's front paw (the sit paintings, 768 px canvas: the paw nearer the way he faces at (535, 485)), through the same breathing / nod
// transform as lib.js buddy0, so the stick stays in his paw
function basilPaw(x, y, h, t, flip, look = 0) { const s0 = h * (SIZE_K.basil || 1) / 593.2, br = Math.sin(2 * Math.PI * t / 3), nod = nodOf("basil", t), q = .016 * nod, fl = flip ? -1 : 1;
  const sy = (1 + .012 * br) * (1 - q), sx = (1 - .004 * br) * (1 + .8 * q), rot = (.35 * Math.sin(2 * Math.PI * t / 4.6) + 1.1 * nod * fl + look) * Math.PI / 180;
  const px = (535 - 423.8) * s0 * sx * fl, py = (485 - 683.2) * s0 * sy; return [x + px * Math.cos(rot) - py * Math.sin(rot), y + px * Math.sin(rot) + py * Math.cos(rot)]; }
// the axis of a hat side-on to the bulb: tip up, the plane of its round bottom through the bulb (so its shadow is a clean triangle)
function sideAxis(M, S, H) { const up = [0, -1, 0]; let a = up; for (let i = 0; i < 4; i++) { const C = V3a(M, V3m(a, -H / 2)), d = V3n(V3s(S, C)); a = V3n(V3s(up, V3m(d, V3d(up, d)))); } return a; }
// the hand-lettered card BASIL'S SHADOW SHOW, taped to the wall (cream paper, two strips of tape, dark marker letters)
const showCard = (x, y, k = 1, rot = -5) => TF(x, y, k, `<g filter="url(#dropS)"><rect x="-200" y="-96" width="400" height="192" rx="14" fill="#FFF4D8" stroke="#C9A86A" stroke-width="5"/></g>`
  + `<rect x="-150" y="-112" width="88" height="30" rx="4" fill="#E8DDB0" opacity=".85" transform="rotate(-8 -106 -97)"/><rect x="66" y="-112" width="88" height="30" rx="4" fill="#E8DDB0" opacity=".85" transform="rotate(7 110 -97)"/>`
  + T(0, -14, "BASIL'S", 62, "#7A2E8C", { ls: 3 }) + T(0, 62, "SHADOW SHOW", 54, P.ink, { ls: 2 }) + `<path d="M-150 80 Q0 96 150 78" stroke="#E0457B" stroke-width="6" fill="none" stroke-linecap="round"/>`, rot);
// the show set. o.torch [x, y, k] (the stool; S = its bulb), o.spot [cx, cy, r], o.R / o.H the hat, o.ax its axis ("side", "tip", a vector,
// or o.turn u: side -> tip), o.basil {x, y, h, flip, poses, jump, look} holds the stick, o.card [x, y, k, rot], o.floor, o.cast (drawn after the
// hat: the others), o.beamOff (no torch beam wedge). Returns the svg; o.out gets { S, M, g, paw } for the caller.
function showSet(t, o = {}) { const [tx, ty, tk] = o.torch || [1700, 1010, .95], S = [tx - 124 * tk, ty - 227 * tk, SZ], sp = o.spot || [860, 520, 400];
  const M = [S[0] + (sp[0] - S[0]) * SFR, S[1] + (sp[1] - S[1]) * SFR + (o.dy || 0), HZ], R = o.R || 105, H = o.H || 250;
  const side = sideAxis(M, S, H), tip = V3n(V3s(S, M)), ax = o.turn !== undefined ? axisTurn(side, tip, o.turn) : o.ax === "tip" ? tip : Array.isArray(o.ax) ? o.ax : side;
  const g = coneG(M, ax, R, H), B = o.basil;
  const paw = B ? basilPaw(B.x, B.y, B.h, t, B.flip, B.look || 0) : [M[0], M[1] + 400];
  const dv = V3n([paw[0] - M[0], paw[1] - M[1], 0]), foot = [paw[0] + dv[0] * 30 * (B ? B.h / 500 : 1), paw[1] + dv[1] * 30 * (B ? B.h / 500 : 1)], sw = o.stickW || 12;
  const pa = projS(S, M), pb = projS(S, [foot[0], foot[1], HZ]);
  const shadow = `<path d="M${n2(pa[0])} ${n2(pa[1])} L${n2(pb[0])} ${n2(pb[1])}" stroke="${SHC}" stroke-width="${n2(sw / SFR)}" stroke-linecap="round"/>` + `<path d="${polyD(coneShadow(g, S))}" fill="${SHC}"/>`;
  if (o.out) Object.assign(o.out, { S, M, g, paw });
  let s = litWall(t, { cx: sp[0], cy: sp[1], r: sp[2], floor: o.floor || 1010, lampX: o.lampX || 200, nolamp: o.nolamp, shadow });
  if (o.card) s += showCard(...o.card);
  s += (o.under || "");
  s += `<path d="M${n2(foot[0])} ${n2(foot[1])} L${n2(M[0])} ${n2(M[1])}" stroke="#7A4A22" stroke-width="${sw}" stroke-linecap="round"/><path d="M${n2(foot[0])} ${n2(foot[1])} L${n2(M[0])} ${n2(M[1])}" stroke="#B07A44" stroke-width="${n2(sw * .4)}" stroke-linecap="round" transform="translate(-${n2(sw * .18)} 0)"/>`;
  if (B) s += stageCast("basil", B.x, B.y, B.h, t, { flip: B.flip, look: B.look || 0, poses: B.poses || [[0, "sit"]], jump: B.jump || [], noreact: true });
  s += hatP(t, g, { k: 1 }) + (o.cast || "");
  if (o.torch !== false) s += (o.beamOff ? "" : beamTo(S, M, R * 1.25)) + torchStool(t, tx, ty, tk, null);
  return s; }
// the torch's faint beam in the air: from the bulb to the hat (a circle c, r round the hat), its two tangent lines and the near arc (it stops
// at the hat: nothing pale is ever drawn over the shadow on the wall)
function beamTo(S, c, r) { const dx = c[0] - S[0], dy = c[1] - S[1], d = Math.hypot(dx, dy); if (d <= r) return ""; const a = Math.atan2(dy, dx), b = Math.asin(r / d), L = Math.sqrt(d * d - r * r);
  const p1 = [S[0] + L * Math.cos(a - b), S[1] + L * Math.sin(a - b)], p2 = [S[0] + L * Math.cos(a + b), S[1] + L * Math.sin(a + b)];
  return `<path d="M${n2(S[0])} ${n2(S[1])} L${n2(p1[0])} ${n2(p1[1])} A${n2(r)} ${n2(r)} 0 0 0 ${n2(p2[0])} ${n2(p2[1])}Z" fill="#FFF3C0" opacity=".09"/>`; }
// the trio at the wall (the welcome, the ZOOM IN! wide, POP! back, tell someone at home): Basil holds the hat up, Momo at the left edge of the
// light, Pip by his torch at the right. o.turn / o.ax the hat; o.bj Basil's hops; o.mp / o.pp the others' poses
const WALL = { torch: [1560, 990, .72], spot: [760, 430, 300], R: 72, H: 172, floor: 935, card: [1290, 420, .62, 4] };
function wallWide(t, o = {}) { return showSet(t, { ...WALL, turn: o.turn, ax: o.ax, basil: { x: 600, y: 1000, h: 330, poses: [[0, "sit"]], jump: o.bj || [] },
    cast: stageCast("momo", o.mx || 210, 1000, 330, t, { poses: o.mp || [[0, "sit"]], look: 3, ...(o.mo || {}) }) + stageCast("pip", o.px || 1760, 1000, 320, t, { flip: true, look: -3, poses: o.pp || [[0, "sit"]], ...(o.po || {}) }) }); }
const HAT_W = (() => { const S = [WALL.torch[0] - 124 * WALL.torch[2], WALL.torch[1] - 227 * WALL.torch[2]]; return [S[0] + (WALL.spot[0] - S[0]) * SFR, S[1] + (WALL.spot[1] - S[1]) * SFR, HZ]; })();
// the first frame (shot 1, INS): the show big; CAN A CONE MAKE A CIRCLE? and TA-DA! from frame 0
const SHOW1 = { torch: [1720, 1015, .95], spot: [880, 540, 400], R: 105, H: 250, floor: 1030, card: [1660, 560, .74, 5], basil: { x: 470, y: 1085, h: 560 } };
const hookBig = (t) => slamV2("CAN A CONE", 92, 88, "#fff", clamp((t + .25) / .3)) + slamV2("MAKE A CIRCLE?", 196, 100, P.sun, clamp((t + .15) / .3));
const hookWords = () => T(960, 82, "CAN A CONE MAKE A CIRCLE?", 64, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });
// a close-up's wall: a triangle (or another) shadow on the lit wall, the hat itself out of the frame (nearer the camera)
const cuWall = (t, cx, cy, kind = "up", k = .95, o = {}) => litWall(t, { cx, cy, r: o.r || 430, floor: o.floor || 1000, lampX: o.lampX || 1250, shadow: stdShadow(kind, cx + (o.dx || 0), cy + (o.dy || 0), k).svg });

const SH_OPEN = () => [
  /* 1 INSERT, THE COLD OPEN'S FIRST FRAME (0:00): Basil's shadow show: the hat side-on on its stick in the torch light, the triangle
     "mountain" on the wall, the BASIL'S SHADOW SHOW card; CAN A CONE MAKE A CIRCLE? and TA-DA! from frame 0 (a fanfare) */
  { t0: 0, kind: "INS", subj: ["show", "basil"], scene: "hook", label: "INSERT (the first frame): Basil's shadow show: the hat side-on on its stick in the torch light, a triangle mountain on the wall, BASIL'S SHADOW SHOW, CAN A CONE MAKE A CIRCLE?, TA-DA!",
    render: (t) => showSet(t, { ...SHOW1, nolamp: 1, basil: { ...SHOW1.basil, jump: [[MK("otada") - .1, 16]] } }) + hookBig(t)
      + sfxWord(t, -.12, 1350, 395, "TA-DA!", { size: 84, d: 2.4, rot: 7 }) + sfxWord(t, MK("otada") - .05, 1350, 395, "TA-DA!", { size: 84, d: 1.0, rot: 7 })
      + say("o001", 330, 420, t, { maxW: 520 }) + LOGO(t) },
  /* 2 WIDE: Momo and Pip have come in at the edge of the light (a cut: no walk or run poses); Basil beaming beside his mountain */
  { t0: gapCut("o001", "o002"), kind: "WIDE", subj: ["basil", "momo", "pip", "show"], scene: "hook", label: "WIDE: Momo and Pip have come in at the edge of the light; Basil and his triangle mountain on the wall",
    render: (t) => wallWide(t, { mp: [[0, "sit"], [LB("o002") + .1, "pointing"]], pp: [[0, "surprised"]] }) + hookWords() + say("o002", 420, 560, t, { maxW: 520 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip, happy, nodding at the mountain (goggles whole): "Ooh, a pointy mountain! A cone's shadow is always pointy." */
  { t0: gapCut("o002", "o003"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip, happy, nodding at the mountain: a cone's shadow is always pointy",
    render: (t) => cuWall(t, 1300, 440, "up", 1.05, { lampX: 200 }) + TF(1880, 1060, 1.35, `<g transform="rotate(26) scale(-1 1)">${torchP(t, { on: 1 })}</g>`)
      + stageCast("pip", 560, 1400, 1180, t, { look: 3, poses: [[0, "sit"], [LB("o003") + .1, "pointing"]], jump: [[LA("o003") + .25, 10], [MK("opointy") + .05, 10], [LB("o003") - .5, 8]] }) + say("o003", 1300, 860, t, { maxW: 600 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo (painted think pose), puzzled: "Only triangles? How will you make a round moon?" */
  { t0: gapCut("o003", "o004"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo, puzzled (think pose): how will you make a round moon?",
    render: (t) => cuWall(t, 600, 450, "up", 1.1) + stageCast("momo", 1320, 1380, 1150, t, { flip: true, look: -2, poses: [[0, "thinking"]] }) + say("o004", 640, 900, t, { maxW: 600 }) + LOGO(t) },
  /* 5 WIDE (the welcome): the trio at the wall, the triangle mountain still on it, the torch on its stool; Heart arrives: SHAPE pops */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip", "show"], scene: "welcome", label: "WIDE: Heart arrives: the trio at the wall, the triangle mountain still on it (SHAPE pops)",
    render: (t) => { const w0 = LA("h004") + .05; return wallWide(t, { mx: 300, px: 1700, bj: [[w0 + .4, 14], [MK("hinv"), 12]], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + .5), [MK("hinv") - .1, "pointing"]] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 A TRIANGLE, 2 A CIRCLE, 3 A TINY DOT (ep17art.js cardPic17)
const FIXLAB3 = [["A TRIANGLE", ""], ["A CIRCLE", ""], ["A TINY DOT", ""]];
function x3fixPic(t, n) { return cardPic17(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#FF6A3D", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s, z = 60) => Math.min(z, z * 420 / tw(s, z, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l2 ? T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff") : T(0, 190, l1, fit(l1, 66), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], o.note[4] || 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Tip to the torch: what shape is the shadow?";
// 7: Basil turns the hat on its puppet stick so its tip points at the torch (off the frame at the left, its faint beam coming in); the wall
// behind hidden by a big "?" panel (no shadow shown). Basil at the right, outside the beam, the stick's foot in his paw
const PICK = { S: [-150, 780, 1300], M: [820, 560, 300], R: 110, H: 260, B: { x: 1480, y: 1180, h: 700 } };
function shotTurn(t) { const u = (t - MK("ptip") + 1.4) / 1.3, side = sideAxis(PICK.M, PICK.S, PICK.H), tip = V3n(V3s(PICK.S, PICK.M)), g = coneG(PICK.M, axisTurn(side, tip, u), PICK.R, PICK.H), sp = [900, 470, 470];
  const panel = `<g filter="url(#drop)"><rect x="${sp[0] - 330}" y="${sp[1] - 300}" width="660" height="600" rx="40" fill="#3B2F7A" stroke="#fff" stroke-width="10"/></g>` + T(sp[0] + 150, sp[1] + 110, "?", 340, P.sun, { x: `stroke="${P.ink}" stroke-width="18" stroke-linejoin="round" paint-order="stroke"` });
  const paw = basilPaw(PICK.B.x, PICK.B.y, PICK.B.h, t, true, -2), dv = V3n([paw[0] - PICK.M[0], paw[1] - PICK.M[1], 0]), ft = [paw[0] + dv[0] * 45, paw[1] + dv[1] * 45];
  return litWall(t, { cx: sp[0], cy: sp[1], r: sp[2], floor: 900, lampX: 1300 }) + panel + beamTo(PICK.S, PICK.M, PICK.R * 1.25)
    + `<path d="M${n2(ft[0])} ${n2(ft[1])} L${n2(PICK.M[0])} ${n2(PICK.M[1])}" stroke="#7A4A22" stroke-width="16" stroke-linecap="round"/><path d="M${n2(ft[0])} ${n2(ft[1])} L${n2(PICK.M[0])} ${n2(PICK.M[1])}" stroke="#B07A44" stroke-width="6" stroke-linecap="round" transform="translate(-3 0)"/>`
    + stageCast("basil", PICK.B.x, PICK.B.y, PICK.B.h, t, { flip: true, look: -2, poses: [[0, "sit"]], noreact: true }) + hatP(t, g, { k: 1 }) + HUD(t); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: Basil turns the hat on its stick so its tip points at the torch; the wall behind hidden by a "?" panel (no shadow shown) */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["basil", "hat"], scene: "pick", label: "MEDIUM: Basil turns the hat on its stick, tip to the torch; the wall hidden by a ? panel",
    render: (t) => shotTurn(t) },
  /* 8 INSERT: the three cards in a row; each lights up as Heart names it */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 A TRIANGLE, 2 A CIRCLE, 3 A TINY DOT), each lit as named",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + stageQ(t, QTXT) + [1, 2, 3].map((n) => { const ti = MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 620, .92, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 620 - 18 * pulse(t, ti, .02, .25), .92, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l103", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s): the ring (a ? glowing), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Momo 2, Pip 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (Basil 1, Momo 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 12 CLOSE-UP: Momo (sure) with card 2: "Two! A circle! The round edge is still in the way!" */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (a circle)",
    render: (t) => bg("stage") + TF(1500, 320, .7, x2fixCard(t, 2)) + stageCast("momo", 700, 1420, 1180, t, { achieved: true, look: 2, poses: [[0, "pointing"], [LB("p102") + .1, "cheer"], [LB("p102") + 1.2, "sit"]] }) + say("p102", 1300, 740, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (calm) with card 3: "Three. A tiny dot. The tip is just a point." */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (a tiny dot)",
    render: (t) => bg("stage") + TF(330, 300, .62, x2fixCard(t, 3)) + stageCast("pip", 1250, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LB("p103") + .2, "pointing"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 640, 740, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks); inside the ring: a big glowing ? on the night sky
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#16205A"/><g clip-path="url(#lkV3)"><circle cx="${RC[0]}" cy="${RC[1]}" r="${n2(120 + 10 * Math.sin(t * 4))}" fill="url(#e13Warm)"/>${T(RC[0], RC[1] + 60, "?", 170, P.sun, { x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` })}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Momo +1 (card 2)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 1, 0]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged; as P4 EP5: the kit's 1.35x bump covered
// a face chip for a moment, so the bump here is 1.12x)
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
