// s1.js: P4 EP13 Explained "Sources of Light: Natural and Man-Made" (30 Nov 2026): THE HOOK (the void deck at night: the full Moon over
// the blocks, a mirror flashing on a pillar, a firefly glowing by the hedge, a torch beam; WHICH ONES MAKE THEIR OWN LIGHT?, Heart's
// voice at 0.2 s), the quick trio beat (Pip switches on a torch: CLICK!; "Um... much better."; NO GLITCH in this episode), the welcome,
// THE PICK (which one is a source of light? 1 THE MOON, 2 A MIRROR, 3 A FIREFLY), THE LOCK-IN and THE PICKS (Momo 1, Basil 2, Pip 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP12 Explained's s1.js. The void deck is at NIGHT here (ep13art.js
// nightBG: the baked set through a night filter, the ceiling lamps glowing).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// on the desk (world vd3): Pip's torch lying on the desk top near his end, its head towards the middle; after CLICK! its beam lights the desk
const DTORCH = [1150, 784, .42];
const torchOn = (t) => t >= MK("click") + .05;
const deskRig = (t, o = {}) => TF(DTORCH[0], DTORCH[1], DTORCH[2], `<g transform="scale(-1 1)">${torchP(t, { on: o.on === undefined ? torchOn(t) : o.on, beam: 620, beamA: .8 })}</g>`)
  + (o.lit ? `<circle cx="${DTORCH[0] - 60}" cy="${DTORCH[1]}" r="${n2(50 + 6 * Math.sin(t * 5))}" fill="${P.sun}" opacity=".35"/>` : "");
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

// the hook picture (full frame, drawn in code): the night sky, the HDB blocks with a few lit windows, the full Moon over them; a void deck
// pillar with a mirror on it that flashes; the hedge with a firefly glowing on a leaf; a torch beam from the left; WHICH ONES MAKE / THEIR
// OWN LIGHT? slams in at the top
function hookPic(t) { let s = `<rect width="1920" height="1080" fill="url(#e13Sky)"/>`;
  for (let i = 0; i < 50; i++) s += `<circle cx="${n2(hash(i, 31) * 1920)}" cy="${n2(hash(i, 33) * 520)}" r="${n2(1.5 + 2 * hash(i, 35))}" fill="#fff" opacity="${n2(.3 + .4 * (.5 + .5 * Math.sin(t * 2 + i)))}"/>`;
  // the blocks
  [[60, 430, 300], [400, 380, 280], [1240, 400, 320], [1600, 450, 300]].forEach(([x, y, w], b) => { s += `<rect x="${x}" y="${y}" width="${w}" height="${1080 - y}" fill="#1B2350" stroke="#0E1433" stroke-width="6"/>`;
    for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) { const on = hash(b * 50 + r * 5 + c, 41) > .62; s += `<rect x="${x + 22 + c * (w - 40) / 5}" y="${y + 28 + r * 62}" width="${n2((w - 40) / 5 - 16)}" height="34" rx="4" fill="${on ? "#FFD97A" : "#2A3468"}" opacity="${on ? .85 : 1}"/>`; } });
  s += TF(1020, 420, 1, moonP(110));
  // the void deck floor and a pillar with the mirror
  s += `<rect x="0" y="880" width="1920" height="200" fill="#3A3A5A"/><path d="M0 880 H1920" stroke="#151530" stroke-width="6"/>`
    + `<rect x="560" y="420" width="190" height="470" fill="#5B5F86" stroke="#151530" stroke-width="7"/>`
    + TF(655, 780, .72, mirrorP(t, { shine: .55 + .45 * Math.max(0, Math.sin(t * 2.2)) }));
  // the hedge and the firefly on a leaf
  s += `<g fill="#1E4A2C" stroke="#0C2414" stroke-width="7">${[[1240, 930, 130], [1400, 900, 150], [1580, 920, 140], [1740, 900, 150], [1890, 930, 130]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`
    + TF(1500, 820, .9, `<g transform="rotate(-10)">${leafP(300, "#2B6B3A")}</g>`) + TF(1510, 770, .5, fireflyP(t, { lit: .7 + .3 * Math.sin(t * 3.4) }));
  // the torch beam from the bottom left
  s += TF(150, 990, .9, `<g transform="rotate(-18)">${torchP(t, { on: 1, beam: 700, beamA: .75 })}</g>`);
  return s + slamV2("WHICH ONES MAKE", 120, 92, "#fff", clamp((t - .05) / .2)) + slamV2("THEIR OWN LIGHT?", 250, 106, P.sun, clamp((t - .25) / .2))
    + chipA(t, LA("h001") + .5, 1020, 580, "the Moon", 42, "#fff") + chipA(t, LA("h001") + .9, 655, 450, "a mirror", 42, "#fff")
    + chipA(t, LA("h001") + 1.3, 1520, 640, "a firefly", 42, "#fff") + chipA(t, LA("h001") + 1.7, 330, 880, "a torch", 42, "#fff"); }

// the Help Desk wide (world vd3 at night): the trio round the desk, Pip's torch on the desk
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = nightBG([960, 700], 1.3, [960, 600]);
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t, o), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }
// the trio beat's close set: the desk top big (at night), the torch on it (on after CLICK!), its beam across the desk
const benchCU = (t, wx, X = 860, K = 1.6, on) => nightBG([wx, 700], 2.0, [960, 540], { blur: 4 }) + `<rect x="-20" y="900" width="1960" height="200" fill="#B9A27A"/><rect x="-20" y="900" width="1960" height="200" fill="#1A1440" opacity=".35"/><path d="M-20 900 H1940" stroke="#6E5A3A" stroke-width="6"/>`
  + TF(X, 870, K, `<g transform="scale(-1 1)">${torchP(t, { on, beam: 900, beamA: .85 })}</g>`) + (on ? `<ellipse cx="${X - 520}" cy="960" rx="420" ry="60" fill="#FFF3C0" opacity=".35"/>` : "");

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the Moon, the mirror, the firefly and the torch at night, WHICH ONES MAKE THEIR OWN LIGHT? */
  { t0: 0, kind: "INS", subj: ["hook-night"], scene: "hook", label: "INSERT: the hook: the Moon, a mirror, a firefly and a torch at night, WHICH ONES MAKE THEIR OWN LIGHT?",
    render: (t) => hookPic(t) + say("h001", 1500, 420, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: the void deck at night, the trio by the Help Desk (the torch still off) */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck at night, the trio by the Help Desk",
    render: (t) => deskWide(t, { on: 0, mp: [[0, "thinking"]], pp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + say("h002", 960, 200, t) + LOGO(t) },
  /* 3 MEDIUM: Pip switches on his torch on the desk (CLICK!), the beam lights the desk */
  { t0: LB("h002") + .3, kind: "MED", subj: ["pip", "torch"], scene: "hook", label: "MEDIUM: Pip's torch comes on (CLICK!)",
    render: (t) => { const ck = MK("click"); return benchCU(t, 1300, 760, 1.5, torchOn(t)) + stageCast("pip", 1350, 1150, 760, t, { flip: true, look: -4, keepPose: true, poses: [[0, "thinking"], [ck - .4, "pointing"], [ck + .6, "surprised"]] })
      + sfxWord(t, ck + .05, 820, 380, "CLICK!", { size: 110, d: .9, rot: -6 }) + LOGO(t); } },
  /* 4 CLOSE-UP: Pip: "Um... much better." (relieved), the lit torch beside him */
  { t0: MK("click") + 1.0, kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: much better (relieved)",
    render: (t) => benchCU(t, 600, 1500, 1.2, 1) + stageCast("pip", 640, 1400, 1180, t, { look: 3, poses: [[0, "sit"]] }) + say("p001", 1300, 330, t, { maxW: 560 }) + LOGO(t) },
  /* 5 WIDE (the welcome opens on its wide): the trio at the Help Desk, lit by the void deck lamps (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk, lit by the void deck lamps",
    render: (t) => { const w0 = LA("h003") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 THE MOON, 2 A MIRROR, 3 A FIREFLY (ep13art.js cardPic13)
const FIXLAB3 = [["", "THE MOON"], ["", "A MIRROR"], ["", "A FIREFLY"]];
function x3fixPic(t, n) { return cardPic13(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#FF6A3D", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(80, 80 * 400 / tw(s, 80, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l1 ? T(0, 156, l1, fit(l1), "#fff") + T(0, 226, l2, fit(l2), "#fff") : T(0, 196, l2, fit(l2), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], o.note[4] || 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Which one is a source of light?";
// 7a: SOURCE OF LIGHT? the three things big on a night backdrop (the Moon, a mirror, a firefly), a big glowing ? over them; the key word
// SOURCE OF LIGHT pops at the top left
function shotWhich(t) { let s = `<rect width="1920" height="1080" fill="url(#e13Sky)"/>`;
  for (let i = 0; i < 40; i++) s += `<circle cx="${n2(hash(i, 51) * 1920)}" cy="${n2(hash(i, 53) * 1080)}" r="${n2(1.5 + 2 * hash(i, 55))}" fill="#fff" opacity="${n2(.3 + .3 * Math.sin(t * 2 + i))}"/>`;
  return s + TF(1320, 440, 1, moonP(130)) + TF(980, 960, .8, mirrorP(t, { shine: .3 })) + TF(1560, 900, .9, `<g transform="rotate(-8)">${leafP(380)}</g>`) + TF(1570, 840, .55, fireflyP(t, { lit: .8 + .2 * Math.sin(t * 3) }))
    + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7a INSERT: which one is a source of light? the Moon, a mirror, a firefly at night (SOURCE OF LIGHT pops) */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["which-night"], scene: "pick", label: "INSERT: which one is a source of light? (SOURCE OF LIGHT pops)",
    render: (t) => shotWhich(t) + HUD(t) },
  /* 7b INSERT: the three cards (1 THE MOON, 2 A MIRROR, 3 A FIREFLY) pop as Heart names them (FIREFLY pops) */
  { t0: gapCut("l102", "l102b"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE MOON, 2 A MIRROR, 3 A FIREFLY)",
    render: (t) => bg("stage") + stageQ(t, QTXT) + [1, 2, 3].map((n) => { const ti = MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.35, TF(x, 660, .95, x2fixCard(t, n))) : OP(Math.min(1, .35 + .65 * clamp((t - ti) / .15)), TF(x, 660 - 18 * pulse(t, ti, .02, .25), .95, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 8 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 9 CARD: THE LOCK-IN (6.5 s): the ring (a ? glowing), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 10 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Basil 2, Pip 3 (Momo says hers) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (Momo 1, Basil 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { achieved: true, poses: [[0, "pointing"], [LB("p101") + .1, "cheer"], [LB("p101") + 1.2, "sit"]], look: 3 }) + stageCast("basil", 960, 1050, 390, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 640, 600, t, { maxW: 640 }) + HUD(t) },
  /* 11 CLOSE-UP: Basil (sure) with card 2: "Two. A mirror. It's so bright. Obviously." */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 2 (a mirror)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 2)) + stageCast("basil", 1250, 1330, 1150, t, { flip: true, poses: [[0, "pointing"], [LB("p102") + .2, "arms_crossed"]], look: -2 }) + say("p102", 620, 720, t, { maxW: 700 }) + HUD(t) },
  /* 12 CLOSE-UP: Pip (calm) with card 3: "Three. A firefly. It makes its own light." */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (a firefly)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 3)) + stageCast("pip", 700, 1400, 1180, t, { poses: [[0, "thinking"], [LB("p103") + .2, "pointing"], [LB("p103") + 1.2, "sit"]], look: 2 }) + say("p103", 1300, 720, t, { maxW: 700 }) + HUD(t) },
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
