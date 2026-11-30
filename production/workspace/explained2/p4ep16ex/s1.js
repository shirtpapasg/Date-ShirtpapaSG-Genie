// s1.js: P4 EP16 Explained "Size of Shadows: How Do You Make a Shadow Bigger?" (30 Nov 2026): THE HOOK (the void deck wall at night, lit by
// Pip's torch held well back; Basil's paw-shadow dragon TINY in the middle of the light; HOW DO YOU MAKE A SHADOW BIGGER? from the first frame;
// Heart's voice at 0.3 s), the quick trio beat (Basil: I need a GIANT dragon; Momo: a baby dragon, TEE-HEE!; NO GLITCH in this episode),
// the welcome (the trio at the lit wall; SIZE pops), THE PICK (Basil wants a giant shadow: 1 TORCH FURTHER AWAY, 2 PAWS CLOSER TO THE WALL,
// 3 TORCH CLOSER TO THE PAWS), THE LOCK-IN and THE PICKS (Basil 1, Momo 2, Pip 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP15 Explained's s1.js; the wall is ep15art.js, the dragon ep16art.js.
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
// THE DRAGON'S SIZE ON THE WALL, true to the ray geometry: Pip's torch well back (bulb 2.4 m from the wall, Basil's paws 0.4 m from the wall:
// x 2.4/2.0 = 1.2), and at the end the torch close (bulb 0.7 m from the wall, paws 0.4 m: x 0.7/0.3 = 2.33). DR_WALL = the dragon's scale on a
// wall shot at "x 1" (the paws themselves at that shot's scale). The ride uses the same two set-ups (s2.js RIDE_FAR / RIDE_NEAR).
const DR_TINY = 1.2, DR_GIANT = 2.33;
const dragonOn = (t, x, y, k, f = 1, roar = 0) => TF(x, y, k * f, shDragon(t, SHC, roar));

// a torch on a little stool, tilted up towards the wall (mirrored: its head to the left; it has no writing), its faint beam to the spot
const torchStool = (t, x, y, k, to) => { const hx = x - 150 * k * Math.cos(.56), hy = y - 120 * k - 150 * k * Math.sin(.56);
  return (to ? `<path d="M${n2(hx)} ${n2(hy - 20)} L${n2(to[0] - to[2] * .3)} ${n2(to[1] - to[2] * .75)} L${n2(to[0] + to[2] * .6)} ${n2(to[1] + to[2] * .7)} L${n2(hx)} ${n2(hy + 20)}Z" fill="#FFF3C0" opacity=".13"/>` : "")
    + `<g transform="translate(${n2(x)} ${n2(y)}) scale(${k})"><path d="M-60 0 L-46 -100 M60 0 L46 -100" stroke="#6B4A2E" stroke-width="14" stroke-linecap="round"/><rect x="-80" y="-120" width="160" height="26" rx="10" fill="#8E5A2E" stroke="${P.ink}" stroke-width="5"/></g>`
    + `<g transform="translate(${n2(x)} ${n2(y - 150 * k)}) rotate(32) scale(${-k} ${k})">${torchP(t, { on: 1 })}</g>`; };
// the wall wide (the void deck at night): the plain tiled wall lit by Pip's torch, Basil's small dragon shadow on it, the trio on the floor
const SPOT_W = [860, 430, 380];
function wallWide(t, o = {}) { let s = litWall(t, { cx: SPOT_W[0], cy: SPOT_W[1], r: SPOT_W[2], floor: 860, lampX: 1300, shadow: o.shadow === undefined ? dragonOn(t, 800, 400, .17, DR_TINY) : o.shadow });
  s += torchStool(t, 1690, 990, .9, SPOT_W);
  s += stageCast("momo", 470, 1010, 360, t, { poses: o.mp || [[0, "sit"]], look: 3 }) + stageCast("basil", 1020, 1010, 370, t, { flip: true, poses: o.bp || [[0, "sit"]], look: -3 })
    + stageCast("pip", 1440, 1010, 350, t, { flip: true, poses: o.pp || [[0, "sit"]], look: -3 });
  return s; }

// the hook picture (full frame): the lit wall, the tiny dragon shadow in the middle of the light, the question words from the first frame
function hookPic(t) { return litWall(t, { cx: 960, cy: 640, r: 460, floor: 1010, nolamp: 1, shadow: dragonOn(t, 940, 620, .2, DR_TINY, .35 * pulse(t, 1.0, .1, 1.2)) })
    + slamV2("HOW DO YOU MAKE A", 120, 96, "#fff", clamp((t - .02) / .2)) + slamV2("SHADOW BIGGER?", 250, 116, P.sun, clamp((t - .22) / .2)); }
const hookWords = () => T(960, 96, "HOW DO YOU MAKE A SHADOW BIGGER?", 64, P.sun, { ls: 3, x: `stroke="${P.ink}" stroke-width="12" stroke-linejoin="round" paint-order="stroke"` });

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the lit wall, the tiny dragon shadow, HOW DO YOU MAKE A SHADOW BIGGER? */
  { t0: 0, kind: "INS", subj: ["hook-dragon"], scene: "hook", label: "INSERT: the hook: Basil's paw-shadow dragon tiny in the torch light, HOW DO YOU MAKE A SHADOW BIGGER?",
    render: (t) => hookPic(t) + say("h001", 1500, 900, t, { maxW: 520 }) + LOGO(t) },
  /* 2 WIDE: the void deck at night, the trio at the wall, Pip's torch well back on its stool, Basil's paws up (the tiny dragon on the wall) */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the trio at the lit wall at night, the torch well back, the tiny dragon shadow",
    render: (t) => wallWide(t, { bp: [[0, "pointing"]], mp: [[0, "surprised"]], pp: [[0, "sit"]] }) + hookWords() + say("h002", 1250, 330, t, { maxW: 560 }) + LOGO(t) },
  /* 3 CLOSE-UP: Basil, paws up, frowning at his tiny shadow: "I need a GIANT dragon. A fearsome one." */
  { t0: gapCut("h002", "p001"), kind: "CU", subj: ["basil", "dragon"], scene: "hook", label: "CLOSE-UP: Basil frowns at his tiny shadow dragon: I need a GIANT dragon",
    render: (t) => litWall(t, { cx: 640, cy: 470, r: 440, floor: 1000, lampX: 1200, shadow: dragonOn(t, 600, 430, .24, DR_TINY) })
      + stageCast("basil", 1330, 1330, 1120, t, { flip: true, look: -2, poses: [[0, "pointing"], [LB("p001") + .1, "worried"]] }) + say("p001", 900, 150, t, { maxW: 560 }) + LOGO(t) },
  /* 4 CLOSE-UP: Momo giggles: "It's more of a... baby dragon." (TEE-HEE!) */
  { t0: gapCut("p001", "p002"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo giggles: a baby dragon (TEE-HEE!)",
    render: (t) => litWall(t, { cx: 1280, cy: 430, r: 420, floor: 1000, lampX: 200, shadow: dragonOn(t, 1290, 400, .22, DR_TINY) })
      + stageCast("momo", 560, 1400, 1180, t, { look: 3, achieved: true, poses: [[0, "pointing"], [LB("p002") + .05, "cheer"], [LB("p002") + 1.0, "sit"]] }) + say("p002", 1300, 860, t, { maxW: 600 })
      + sfxWord(t, LB("p002") + .05, 1340, 640, "TEE-HEE!", { size: 78, d: 1.0, rot: 6 }) + LOGO(t) },
  /* 5 WIDE (the welcome opens on its wide): the trio at the lit wall, Pip's torch on (waves that move); SIZE pops */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the wall at night, the torch on (SIZE pops)",
    render: (t) => { const w0 = LA("h003") + .05; return wallWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 TORCH FURTHER AWAY, 2 PAWS CLOSER TO THE WALL, 3 TORCH CLOSER TO THE PAWS (ep16art.js cardPic16)
const FIXLAB3 = [["TORCH FURTHER", "AWAY"], ["PAWS CLOSER", "TO THE WALL"], ["TORCH CLOSER", "TO THE PAWS"]];
function x3fixPic(t, n) { return cardPic16(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#FF6A3D", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(60, 60 * 420 / tw(s, 60, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + T(0, 146, l1, fit(l1), "#fff") + T(0, 216, l2, fit(l2), "#fff")
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="62" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -170, String(n), 78, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], o.note[4] || 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "How does Basil get a giant shadow?";
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 MEDIUM: Basil at the wall, paws up, the tiny dragon beside him; WHAT SHOULD HE DO? */
  { t0: gapCut("l101", "l102"), kind: "MED", subj: ["basil", "dragon"], scene: "pick", label: "MEDIUM: Basil at the wall, paws up, the tiny dragon beside him; WHAT SHOULD HE DO?",
    render: (t) => litWall(t, { cx: 700, cy: 470, r: 430, floor: 940, lampX: 1300, shadow: dragonOn(t, 660, 440, .21, DR_TINY) })
      + stageCast("basil", 1250, 1180, 760, t, { flip: true, look: -2, poses: [[0, "pointing"], [MK("what") - .1, "thinking"]] })
      + chipA(t, MK("what") - .15, 640, 900, "WHAT SHOULD HE DO?", 56) + HUD(t) },
  /* 8 INSERT: the three cards in a row; each lights up as Heart names it */
  { t0: gapCut("l102", "l103"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 TORCH FURTHER AWAY, 2 PAWS CLOSER TO THE WALL, 3 TORCH CLOSER TO THE PAWS), each lit as named",
    render: (t) => plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + stageQ(t, QTXT) + [1, 2, 3].map((n) => { const ti = MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.4, TF(x, 640, .92, x2fixCard(t, n))) : OP(Math.min(1, .4 + .6 * clamp((t - ti) / .15)), TF(x, 640 - 18 * pulse(t, ti, .02, .25), .92, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l104", "l105", .9), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 600, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s): the ring (a ? glowing), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Momo 2, Pip 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (Basil 1, Momo 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 760, 600, t, { maxW: 640 }) + HUD(t) },
  /* 12 CLOSE-UP: Momo (sure) with card 2: "Two! Closer to the wall means bigger on the wall!" */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (paws closer to the wall)",
    render: (t) => bg("stage") + TF(1500, 320, .7, x2fixCard(t, 2)) + stageCast("momo", 700, 1420, 1180, t, { achieved: true, look: 2, poses: [[0, "pointing"], [LB("p102") + .1, "cheer"], [LB("p102") + 1.2, "sit"]] }) + say("p102", 1300, 740, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (calm) with card 3: "Three. Torch closer. Then the paws block more light." */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (torch closer)",
    render: (t) => bg("stage") + TF(420, 320, .7, x2fixCard(t, 3)) + stageCast("pip", 1250, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LB("p103") + .2, "pointing"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 640, 740, t, { maxW: 700 }) + HUD(t) },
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
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Pip +1 (card 3)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 1, 0, 0]);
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
