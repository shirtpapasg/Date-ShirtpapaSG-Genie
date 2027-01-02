// s1.js: P4 EP7 Explained "Digestion Part 2: Small and Large Intestines" (29 Nov 2026): THE HOOK (the food tube after the stomach
// stretched along the void deck past three pillars, a glowing bit of food at its start, WHERE DOES YOUR FOOD GO NEXT?, Heart's voice at
// 0.3 s), the quick trio beat (Momo: is my chicken rice still in there?; no GLITCH), the welcome, THE PICK, THE LOCK-IN and THE PICKS.
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP6 Explained's s1.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 }, BDESK = [930, 790, .33];   // the Help Desk; the see-through front-view model on it (world, vd3): base point and scale
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the see-through front-view model standing on the desk (a teaching model on a little round stand); o = frontE7 options
const blinkE6 = (t, ph = 0) => { const u = ((t + ph) % 3.7); return u < .12 ? Math.sin(u / .12 * Math.PI) : 0; };
const deskSide = (t, o = {}) => TF(BDESK[0], BDESK[1], BDESK[2], `<ellipse cx="0" cy="-4" rx="250" ry="40" fill="#8C96A2" stroke="${INK5}" stroke-width="9"/><rect x="-230" y="-22" width="460" height="20" fill="#A9B3BD"/>` + frontE7(t, { base: .75, blink: blinkE6(t, o.ph || 0), ...o }));
// Momo's plate of chicken rice on the desk (world): beside the model
const PLATE_W = [1215, 782, .4];
const deskPlate = (t, eaten = 1) => TF(PLATE_W[0], PLATE_W[1], PLATE_W[2], plateE6(1, eaten));
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
// a plate held by a buddy (screen units): the plate's centre at (x, y), size k; it bobs a little with her breathing
const heldPlate = (t, x, y, k, eaten = 0) => TF(x, y + 3 * Math.sin(t * 2.1), k, plateE6(1, eaten));

// the hook picture (full frame): the food tube after the stomach stretched along the void deck past three pillars, a glowing bit of food at
// its start; the question slams in
function hookPic(t) { return hookE7(t) + slamV2("WHERE DOES YOUR", 110, 88, P.sun, clamp((t - .05) / .2), 960) + slamV2("FOOD GO NEXT?", 226, 104, P.sun, clamp((t - .25) / .2), 960); }

// the Help Desk wide (world vd3): the trio round the desk, the side model on it, Momo's plate (o.plate: "desk" or "held")
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = stageBG("vd3", [960, 700], 1.3, [960, 600]);
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskSide(t, { ph: o.ph || 0 }) + (o.plate === "desk" ? deskPlate(t) : ""), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 110, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 });
    if (o.plate === "held") s += heldPlate(t, x + 110, y - MOM[2] * c[0] * .3, .34 * c[0]); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the tube along the void deck, a glowing bit of food; WHERE DOES YOUR FOOD GO NEXT?; Heart inside the first second */
  { t0: 0, kind: "INS", subj: ["hook-tube"], scene: "hook", label: "INSERT: the hook: the food tube stretched along the void deck, WHERE DOES YOUR FOOD GO NEXT?",
    render: (t) => hookPic(t) + say("h001", 1500, 420, t) + LOGO(t) },
  /* 2 WIDE: the void deck Help Desk, the trio (the see-through model on the desk, Momo's plate almost empty) */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck Help Desk, the trio",
    render: (t) => deskWide(t, { plate: "desk", mp: [[0, "sit"]], pp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + say("h002", 960, 200, t) + LOGO(t) },
  /* 3 CLOSE-UP: Momo, curious, a paw on her tummy: "Is my chicken rice still in there?" */
  { t0: gapCut("h002", "m001"), kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: is my chicken rice still in there? (curious)",
    render: (t) => stageBG("vd3", [560, 700], 2.0, [960, 540], { blur: 4 }) + stageCast("momo", 1240, 1430, 1250, t, { poses: [[0, "thinking"]], look: -3 }) + say("m001", 560, 260, t) + LOGO(t) },
  /* 4 CLOSE-UP: Pip: "Um... some of it is!" (thinking, then pointing); GURGLE! */
  { t0: gapCut("m001", "p001"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: some of it is!",
    render: (t) => stageBG("vd3", [1400, 720], 2.0, [960, 540], { blur: 4 }) + stageCast("pip", 700, 1400, 1200, t, { poses: [[0, "thinking"], [W1("p001")[2].a - .05, "pointing"], [LB("p001") + .6, "sit"]], look: 4 })
      + say("p001", 1360, 240, t) + sfxWord(t, LB("p001") + .05, 1450, 640, "GURGLE!", { size: 84, d: .8, rot: 6, col: "#FFB347" }) + LOGO(t) },
  /* 5 WIDE (the welcome opens on its wide): the trio at the Help Desk, the model and the plate on it (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk",
    render: (t) => { const w0 = LA("h003") + .05; return deskWide(t, { plate: "desk", ph: 1.2, bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 STOMACH, 2 SMALL INTESTINE, 3 LARGE INTESTINE; the pictures are the front view itself
const FIXLAB3 = [["", "STOMACH"], ["SMALL", "INTESTINE"], ["LARGE", "INTESTINE"]];
function x3fixPic(t, n) { return partPic7(t, ["stomach", "small", "large"][n - 1]); }
function x2fixCard(t, n, o = {}) { const col = ["#FF6A3D", "#3AA6E8", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(80, 80 * 400 / tw(s, 80, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -80)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l1 ? T(0, 156, l1, fit(l1), "#fff") + T(0, 226, l2, fit(l2), "#fff") : T(0, 196, l2, fit(l2), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Where is digested food absorbed into the blood?";
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the side view, then the three cards pop as Heart names them */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 STOMACH, 2 SMALL INTESTINE, 3 LARGE INTESTINE)",
    render: (t) => bg("daystage") + (t < MK("c1") - .1 ? TF(960, 600, spring(t, LA("l102") - .3, .45), TF(0, 1.75 * 500, 1.75, frontE7(t, { lit: { stomach: .5 + .5 * Math.sin(t * 3), small: .5 + .5 * Math.sin(t * 3 + 2), large: .5 + .5 * Math.sin(t * 3 + 4) }, base: .5, blink: blinkE6(t) }))) : "") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { tin: [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1] }) + HUD(t) },
  /* 8 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 9 CARD: THE LOCK-IN (6.5 s): the ring with the side view, the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 10 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Pip 2, Momo 3 */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "pip", "momo"], scene: "picks", label: "WIDE: the picks (Basil 1, Pip 2, Momo 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "arms_crossed"]], look: 3 }) + stageCast("pip", 960, 1050, 370, t, { poses: [[0, "thinking"]] }) + stageCast("momo", 1440, 1050, 380, t, { flip: true, poses: [[0, "pointing"]], look: -3 }) + say("p101", 760, 560, t) + HUD(t) },
  /* 11 CLOSE-UP: Pip (careful) with card 2: "Digestion finishes there." */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 2 (the small intestine)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("pip", 760, 1360, 1160, t, { poses: [[0, "sit"], [LB("p102") + .05, "thinking"]] }) + say("p102", 1300, 700, t) + HUD(t) },
  /* 12 CLOSE-UP: Momo (bold: "It's large, so it does the big job!") with card 3 */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 3 (the large intestine)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("momo", 1240, 1430, 1250, t, { poses: [[0, "pointing"], [LB("p103") + .05, "cheer"], [LB("p103") + 1.2, "sit"]], look: -2, achieved: true }) + say("p103", 620, 720, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 1.05 * 520, 1.05, frontE7(t, { lit: { stomach: .5 + .5 * Math.sin(t * 3), small: .5 + .5 * Math.sin(t * 3 + 2), large: .5 + .5 * Math.sin(t * 3 + 4) }, base: .5 }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 and Pip +1 (card 2)
SCORE4.push([MK("coin") - .05, 1, 1, 0, 0]);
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
