// s1.js: P4 EP14 Explained "How Do We See? Light Enters Our Eyes Directly or by Reflection" (30 Nov 2026): THE HOOK (a pitch-dark study
// corner, only the desk's outline; HOW DO YOU SEE / THIS BOOK? from the first frame; CLICK! the desk lamp comes on and the storybook is
// bright on the desk; Heart's voice at 0.3 s), the quick trio beat (Pip: the eyes get used to the dark; Heart: not in TOTAL darkness: a
// sealed box, nothing seen however long we wait; NO GLITCH in this episode), the welcome, THE PICK (how do we see the book? 1 EYES SHINE
// OUT, 2 LIGHT BOUNCES INTO EYES, 3 THE BOOK GLOWS), THE LOCK-IN and THE PICKS (Basil 1, Momo 2, Pip 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP13 Explained's s1.js. The void deck is at NIGHT here (ep13art.js
// nightBG), the desk lamp lit on the Help Desk with the storybook beside it.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// on the desk (world vd3): the desk lamp (lit) and the storybook standing beside it, on the desk top
const DLAMP = [720, 786, .44], DBOOK = [875, 786, .42];
const deskRig = (t) => TF(DLAMP[0], DLAMP[1], DLAMP[2], lampP(t, { on: 1 })) + TF(DBOOK[0], DBOOK[1], DBOOK[2], bookP(t));
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

// the hook picture (full frame, drawn in code): the dark study corner (ep14art.js studyCorner), the lamp on at CLICK!, the question words
function hookPic(t) { const ck = MK("click") + .12, on = clamp((t - ck) / .12);
  return studyCorner(t, { on }) + slamV2("HOW DO YOU SEE", 120, 96, "#fff", clamp((t - .05) / .2)) + slamV2("THIS BOOK?", 250, 112, P.sun, clamp((t - .25) / .2))
    + sfxWord(t, ck, 1450, 470, "CLICK!", { size: 104, d: .9, rot: 6 }); }

// the Help Desk wide (world vd3 at night): the trio round the desk, the lamp and the book on it
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = nightBG([960, 700], 1.3, [960, 600]);
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }
// a close set at the desk: the desk top big (at night), the lamp lit on it (X, its size K) and the book beside it
const benchCU = (t, wx, X = 860, K = 1.6) => nightBG([wx, 700], 2.0, [960, 540], { blur: 4 }) + `<rect x="-20" y="900" width="1960" height="200" fill="#B9A27A"/><rect x="-20" y="900" width="1960" height="200" fill="#1A1440" opacity=".35"/><path d="M-20 900 H1940" stroke="#6E5A3A" stroke-width="6"/>`
  + `<ellipse cx="${X}" cy="930" rx="${n2(260 * K)}" ry="60" fill="#FFF3C0" opacity=".3"/>` + TF(X, 910, K * .9, lampP(t, { on: 1 })) + TF(X + 260 * K, 910, K * .8, bookP(t));
// the sealed dark box: a closed box (a storybook inside), the view through its peep hole: black, however long we wait (a stopwatch runs)
function shotSealed(t) { const tt = MK("total") - .2, no = MK("nothing") - .2;
  return plainBackdrop({ c0: "#3A2F7A", c1: "#17123A" }) + `<rect x="0" y="880" width="1920" height="200" fill="#2A2350"/>`
    + TF(470, 780, 1.15, darkBox(t)) + chipA(t, LA("h005") - .1, 470, 990, "inside: a storybook", 44, "#fff")
    + TF(1180, 470, 1, peepView(t, "none", 250)) + chipA(t, no, 1180, 820, "nothing can be seen", 48, P.sun)
    + TF(1640, 330, .9, clockP(t, { t0: LA("h005") })) + chipA(t, tt, 960, 150, "TOTAL DARKNESS: no light at all", 54, "#fff", "#9E1328"); }

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the pitch-dark study corner, HOW DO YOU SEE THIS BOOK?; CLICK! the lamp on, the book bright; it holds
     through "Now you can. But how?" so the lit book and the question stay up (the study corner's wide comes at the welcome) */
  { t0: 0, kind: "INS", subj: ["hook-dark"], scene: "hook", label: "INSERT: the hook: the dark study corner; CLICK! the lamp comes on and the book appears, HOW DO YOU SEE THIS BOOK?",
    render: (t) => hookPic(t) + say("h001", 1440, 860, t, { maxW: 600 }) + say("h002", 1440, 860, t, { maxW: 600 }) + LOGO(t) },
  /* 3 CLOSE-UP: Pip: "Um... in the dark, my eyes just get used to it." (thinking), the lamp and the book beside him */
  { t0: gapCut("h002", "p001"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip at the Help Desk, the lamp and the book beside him: my eyes just get used to it (thinking)",
    render: (t) => benchCU(t, 600, 1230, 1.0) + stageCast("pip", 560, 1400, 1180, t, { look: 3, poses: [[0, "thinking"], [LB("p001") + .2, "sit"]] }) + say("p001", 1200, 300, t, { maxW: 620 }) + LOGO(t) },
  /* 4 INSERT: a sealed dark box: nothing inside can be seen, however long we wait */
  { t0: gapCut("p001", "h005"), kind: "INS", subj: ["sealed-box"], scene: "hook", label: "INSERT: a sealed dark box: nothing inside can be seen, however long we wait", render: (t) => shotSealed(t) + LOGO(t) },
  /* 5 WIDE (the welcome opens on its wide): the trio at the Help Desk (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk, the lamp on",
    render: (t) => { const w0 = LA("h003") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 EYES SHINE OUT, 2 LIGHT BOUNCES INTO EYES, 3 THE BOOK GLOWS (ep14art.js cardPic14)
const FIXLAB3 = [["EYES", "SHINE OUT"], ["LIGHT BOUNCES", "INTO EYES"], ["THE BOOK", "GLOWS"]];
function x3fixPic(t, n) { return cardPic14(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#FF6A3D", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(66, 66 * 400 / tw(s, 66, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l1 ? T(0, 150, l1, fit(l1), "#fff") + T(0, 222, l2, fit(l2), "#fff") : T(0, 196, l2, fit(l2), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], o.note[4] || 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "How do we see the book?";
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, t < W1("l101")[4].a - .1 ? "THE BIG QUESTION" : QTXT) + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: card 1 big (EYES SHINE OUT), cards 2 and 3 small and dim beside it */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["card1"], scene: "pick", label: "INSERT: card 1 big: EYES SHINE OUT (cards 2 and 3 small, dim)",
    render: (t) => { const ti = MK("c1") - .1; return plainBackdrop({ c0: "#FFF4D6", c1: "#F0C77A" }) + stageQ(t, QTXT) + OP(.35, TF(1330, 470, .55, x2fixCard(t, 2)) + TF(1660, 470, .55, x2fixCard(t, 3)))
      + TF(640, 600 - 18 * pulse(t, ti, .02, .25), 1.25, x2fixCard(t, 1, { glow: .8 * pulse(t, ti, .02, .5) })) + HUD(t); } },
  /* 8 INSERT: the three cards in a row; 2 and 3 light up as Heart names them */
  { t0: gapCut("l102", "l102b"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 EYES SHINE OUT, 2 LIGHT BOUNCES INTO EYES, 3 THE BOOK GLOWS); 2 and 3 lit",
    render: (t) => bg("stage") + stageQ(t, QTXT) + [1, 2, 3].map((n) => { const ti = n === 1 ? -9 : MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.35, TF(x, 640, .95, x2fixCard(t, n))) : OP(Math.min(1, .35 + .65 * clamp((t - ti) / .15)), TF(x, 640 - 18 * pulse(t, ti, .02, .25), .95, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 9 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 10 CARD: THE LOCK-IN (6.5 s): the ring (a ? glowing), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 11 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Momo 2, Pip 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (Basil 1, Momo 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [LB("p101") - .9, "arms_crossed"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 700, 600, t, { maxW: 640 }) + HUD(t) },
  /* 12 CLOSE-UP: Momo (sure) with card 2: "Two! The lamp's light bounces off the book!" */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (light bounces into eyes)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("momo", 700, 1420, 1180, t, { achieved: true, look: 2, poses: [[0, "pointing"], [LB("p102") + .1, "cheer"], [LB("p102") + 1.2, "sit"]] }) + say("p102", 1300, 720, t, { maxW: 700 }) + HUD(t) },
  /* 13 CLOSE-UP: Pip (calm) with card 3: "Three. The book is so bright, it must glow." */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (the book glows)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("pip", 1250, 1400, 1180, t, { flip: true, look: -2, poses: [[0, "thinking"], [LB("p103") + .2, "pointing"], [LB("p103") + 1.2, "sit"]] }) + say("p103", 640, 720, t, { maxW: 700 }) + HUD(t) },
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
