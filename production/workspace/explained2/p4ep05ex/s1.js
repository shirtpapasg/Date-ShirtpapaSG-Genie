// s1.js: P4 EP5 Explained "Human Body Systems" (29 Nov 2026): THE HOOK (the see-through child on a void deck bench, five systems glowing,
// HOW MANY SYSTEMS ARE WORKING IN YOU?, Heart's voice in the first second), the quick trio beat (Basil "resting", Momo's tummy:
// GRRRUMBLE!; no GLITCH), the welcome, THE PICK, THE LOCK-IN and THE PICKS. STAGED SHOTS (../kit/stage.js): every shot composed for
// itself; cuts only in the gaps between lines. No costumes: the buddies in their painted P4 look (Pip's goggles; Basil and Momo bare).
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 }, BDESK = [880, 790, .3];   // the Help Desk; the see-through body model on it (world, vd3): base point and scale
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the see-through body model standing on the desk (a teaching model on a little round stand); o = bodyE5 options
const deskBody = (t, o = {}) => TF(BDESK[0], BDESK[1], BDESK[2], `<ellipse cx="0" cy="6" rx="190" ry="30" fill="#8C96A2" stroke="${INK5}" stroke-width="8"/><rect x="-190" y="-6" width="380" height="16" fill="#A9B3BD"/>` + bodyE5(t, { lit: o.lit || { resp: .25, circ: .25, skel: .25, musc: .25, dig: .25 }, flow: .5, ...o }));
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
// all five systems glowing, each breathing in its own rhythm (the hook, the cards)
const glowAll = (t, a = .55, b = .45) => Object.fromEntries(SYS.map((k, i) => [k, a + b * (.5 + .5 * Math.sin(t * 2.2 + i * 1.26))]));

// the hook picture (full frame): the see-through child sitting still on a void deck bench, five systems glowing; the question slams in
function hookPic(t) { const X = 960, Y = 1150, K = .86;
  let s = stageBG("vd3", [1100, 700], 2.2, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#1A1440" opacity=".18"/>`;
  s += `<ellipse cx="${X}" cy="${Y - 60}" rx="560" ry="420" fill="#FFF6D0" opacity=".35" filter="url(#b60)"/>`;
  s += TF(X, Y - 372 * K + 18, K * 1.15, `<g transform="translate(0 -150)"><rect x="-390" y="-46" width="780" height="34" rx="10" fill="#B9773E" stroke="${INK5}" stroke-width="7"/><rect x="-390" y="0" width="780" height="34" rx="10" fill="#B9773E" stroke="${INK5}" stroke-width="7"/></g>`);
  s += TF(X, Y - 372 * K + 18, K * 1.15, `<rect x="-400" y="-12" width="800" height="40" rx="12" fill="#D08A4C" stroke="${INK5}" stroke-width="7"/><rect x="-350" y="28" width="26" height="240" fill="#7E8B96" stroke="${INK5}" stroke-width="6"/><rect x="324" y="28" width="26" height="240" fill="#7E8B96" stroke="${INK5}" stroke-width="6"/>`);
  const gl = glowAll(t); gl.skel *= .45; gl.musc *= .45;   // the organs glow brightest; the bones and muscles stay softer, so the child still reads as a child
  s += TF(X, Y, K, bodyE5(t, { sit: 1, lit: gl, base: .22, flow: 1, food: 1, blink: blinkE5(t, .3) }));
  return s + slamV2("HOW MANY SYSTEMS", 104, 88, P.sun, clamp((t - .05) / .2)) + slamV2("ARE WORKING IN YOU?", 212, 88, P.sun, clamp((t - .25) / .2)); }
// the diagram child blinks now and then (it is a picture of a child sitting still: the eyes blink, nothing else)
const blinkE5 = (t, ph = 0) => { const u = ((t + ph) % 3.7); return u < .12 ? Math.sin(u / .12 * Math.PI) : 0; };
// the void deck bench (world, vd3): seat front centre and scale; the trio sit on it
const BENCH = [960, 905, 1.25];
const benchW = (t) => TF(BENCH[0], BENCH[1], BENCH[2], benchE5(900));
function benchWide(t) { const c = stageCam([960, 640], 1.15, [960, 560]);
  return stageBG("vd3", [960, 640], 1.15, [960, 560]) + CAM(benchW(t), c[0], c[1], c[2])
    + stageCast("momo", 600, 900, 360, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("basil", 960, 900, 370, t, { flip: true, poses: [[0, "sit"]], eyes: "shut", look: -6 }) + stageCast("pip", 1330, 900, 350, t, { flip: true, poses: [[0, "thinking"]], look: -4 }); }

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the see-through child on a bench, five systems glowing; the question slams in; Heart inside the first second */
  { t0: 0, kind: "INS", subj: ["hook-body"], scene: "hook", label: "INSERT: the hook: the see-through child on a bench, five systems glowing, HOW MANY SYSTEMS ARE WORKING IN YOU?",
    render: (t) => hookPic(t) + say("h001", 1500, 940, t) + LOGO(t) },
  /* 2 WIDE: the void deck, the trio sitting on a bench */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck, the trio on a bench",
    render: (t) => benchWide(t) + say("h002", 960, 260, t) + LOGO(t) },
  /* 3 CLOSE-UP: Basil leaning right back on the bench, eyes shut, smug: "Zero. I'm resting." */
  { t0: gapCut("h002", "b001"), kind: "CU", subj: ["basil"], scene: "hook", label: "CLOSE-UP: Basil, eyes shut, leaning back on the bench: Zero. I'm resting.",
    render: (t) => stageBG("vd3", [1000, 760], 2.0, [960, 540], { blur: 4 }) + TF(980, 1240, 2.4, benchE5(900)) + stageCast("basil", 1040, 1300, 1120, t, { flip: true, poses: [[0, "sit"]], eyes: "shut", look: -9 })
      + say("b001", 520, 300, t) + sfxWord(t, LB("b001") + .1, 1640, 300, "Zzz", { size: 80, d: .9, rot: 8, col: "#BFE6FF" }) + LOGO(t) },
  /* 4 TWO-SHOT: Pip and Momo; Momo's tummy rumbles (GRRRUMBLE!), she wobbles, they both look at it */
  { t0: gapCut("b001", "m001", .12), kind: "TWO", subj: ["momo", "pip"], scene: "hook", label: "TWO-SHOT: Pip and Momo, Momo's tummy (GRRRUMBLE!)",
    render: (t) => { const r0 = MK("rumble"), sh = t >= r0 && t < r0 + 1.1 ? 1 : 0;
      return stageBG("vd3", [760, 720], 1.7, [960, 560], { blur: 3 }) + TF(960, 1150, 2.0, benchE5(900))
        + stageCast("momo", 720 + sh * 6 * Math.sin(t * 60), 1180, 720, t, { poses: [[0, "sit"], [r0 + .05, "surprised"]], look: 2, rock: sh * 3 })
        + (sh ? [0, 1, 2].map((i) => `<path d="M${560 + i * 50} ${980 + 20 * Math.sin(t * 30 + i)} q14 -18 28 0 t28 0 t28 0" stroke="${INK5}" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/>`).join("") : "")
        + stageCast("pip", 1320, 1180, 690, t, { flip: true, poses: [[0, "sit"], [r0 + .25, "surprised"]], look: -8 })
        + sfxWord(t, r0 + .05, 1000, 300, "GRRRUMBLE!", { size: 96, d: 1.15, rot: -6, col: "#FFB347" }) + LOGO(t); } },
  /* 5 CLOSE-UP: Momo, a paw on her tummy: "Um... my tummy isn't resting!" (oops) */
  { t0: gapCut("b001", "m001", .82), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: my tummy isn't resting! (oops)",
    render: (t) => stageBG("vd3", [560, 700], 2.0, [960, 540], { blur: 4 }) + stageCast("momo", 1240, 1430, 1250, t, { poses: [[0, "sit"], [LB("m001") + .05, "oops"]], look: -2 }) + say("m001", 600, 260, t) + LOGO(t) },
  /* 6 WIDE (the welcome opens on its wide): the trio at the Help Desk, the see-through body model on it (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk, the body model on it",
    render: (t) => stageBG("vd3", [960, 700], 1.3, [960, 600]) + welcomeCast(t) + LOGO(t) },
];
function welcomeCast(t) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = "";
  const w0 = LA("h003") + .05; { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + .5)], look: -4 }); }
  s += CAM(deskW(t) + deskBody(t, { blink: blinkE5(t) }), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: [[0, "sit"], ...waveOnce(w0)], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: [[0, "sit"], ...waveOnce(w0 + 1.0)], look: -4 }); }
  return s; }
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 ALL FIVE, 2 JUST TWO, 3 NONE
const FIXLAB3 = [["ALL", "FIVE"], ["JUST", "TWO"], ["", "NONE"]];
function x3fixPic(t, n) {
  if (n === 1) return TF(0, 178, .36, bodyE5(t, { lit: glowAll(t, .75, .25), base: .3 }));
  if (n === 2) return TF(-100, 12, 1, sysIcon(t, .78, "resp")) + TF(110, 16, 1, sysIcon(t, .72, "circ"));
  return TF(0, 178, .36, bodyE5(t, { base: 0, blink: 1 })) + T(110, -90, "Zzz", 56, "#6E6890"); }
function x2fixCard(t, n, o = {}) { const col = ["#FF6A3D", "#3AA6E8", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(72, 72 * 420 / tw(s, 72, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#F3EBDA"/><g transform="translate(0 -88) scale(.82)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l1 ? T(0, 156, l1, fit(l1), "#fff") + T(0, 226, l2, fit(l2), "#fff") : T(0, 196, l2, 80, "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "How many systems work while you sit still?";
const SH_PICK = () => [
  /* P1 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* P2 INSERT: the see-through body, then the three cards pop as Heart names them */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 ALL FIVE, 2 JUST TWO, 3 NONE)",
    render: (t) => bg("daystage") + stageQ(t, QTXT) + (t < MK("c1") - .1 ? TF(960, 1020, spring(t, LA("l102") - .3, .45) * .78, bodyE5(t, { lit: glowAll(t, .5, .5), flow: 1 })) : "") + cards3(t, [480, 960, 1440], 600, .95, { tin: [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1] }) + HUD(t) },
  /* P3 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* L1 CARD: THE LOCK-IN (6.5 s): the ring with the body, the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* K1 WIDE (the picks open on their wide): each buddy under their card: Momo 1, Pip 2, Basil 3 */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["momo", "pip", "basil"], scene: "picks", label: "WIDE: the picks (Momo 1, Pip 2, Basil 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("momo", 480, 1050, 380, t, { poses: [[0, "pointing"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1440, 1050, 380, t, { flip: true, poses: [[0, "arms_crossed"]], look: -3 }) + say("p101", 700, 560, t) + HUD(t) },
  /* K2 CLOSE-UP: Pip (careful) with card 2: "I can feel those." */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (just two)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("pip", 760, 1340, 1220, t, { poses: [[0, "sit"], [LB("p102") + .05, "thinking"]] }) + say("p102", 1300, 700, t) + HUD(t) },
  /* K3 CLOSE-UP: Basil (smug: "Obviously.") with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["basil"], scene: "picks", label: "CLOSE-UP: Basil picks 3 (none)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("basil", 1150, 1310, 1150, t, { flip: true, poses: [[0, "sit"], [LB("p103") + .05, "arms_crossed"]], look: -2 }) + say("p103", 640, 720, t) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 168, .34, bodyE5(t, { lit: glowAll(t, .5, .5), flow: 1 }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 and Momo +1 (card 1)
SCORE4.push([MK("coin") - .05, 1, 0, 1, 0]);
// the four-face score bar with a smaller bump on the number that changes (kit/score4.js unchanged): Momo's +1 badge sits on the lower
// right of her face chip, and the kit's 1.35x bump covered her face for a moment (face_cover_scan); here the bump is 1.12x
scoreboard = (t) => { const sc = score4At(t), v = sc.v, bump = (i) => 1 + .12 * pulse(t, sc.tb[i], .01, .3) * (sc.tb[i] > 0 ? 1 : 0), x = 1888, y = 66;
  const H = 76, r = 28, gap = 92, youW = 150, W = youW + 3 * gap + 20, x0 = -W;
  let g = `<g filter="url(#drop)"><rect x="${x0}" y="${-H / 2}" width="${W}" height="${H}" rx="${H / 2}" fill="${P.ink}"/></g>`
    + `<rect x="${x0 + 8}" y="${-H / 2 + 8}" width="${youW - 6}" height="${H - 16}" rx="${(H - 16) / 2}" fill="url(#gSun)"/>` + T(x0 + 58, 11, "YOU", 30, P.ink, { ls: 2 })
    + TF(x0 + 116, 0, 1 + .35 * pulse(t, sc.tb[0], .01, .3) * (sc.tb[0] > 0 ? 1 : 0), `<rect x="-24" y="-24" width="48" height="48" rx="14" fill="${P.ink}"/>` + T(0, 15, v[0], 42, P.sun));
  ["pip", "momo", "basil"].forEach((who, i) => { const cx = x0 + youW + 30 + i * gap;
    g += TF(cx, 0, 1, s4chip(who, t, r)) + TF(cx + 26, 18, bump(i + 1), `<rect x="-17" y="-16" width="34" height="32" rx="10" fill="url(#gSun)" stroke="${P.ink}" stroke-width="4"/>` + T(0, 10, v[i + 1], 26, P.ink)); });
  return TF(x, y, 1, g); };
