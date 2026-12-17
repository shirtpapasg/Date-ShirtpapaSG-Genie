// s1.js: P4 EP12 Explained "Hypothesis and Fair Test: Does Squashing Plasticine Change Its Mass?" (30 Nov 2026): THE HOOK (a ball of
// green plasticine on an electronic balance, 50 g, beside the same plasticine squashed flat on a second balance, its display covered by a
// big ?; DOES SQUASHING CHANGE ITS MASS?, Heart's voice at 0.2 s), the quick trio beat (Momo presses the ball flat with both paws: SPLAT!;
// "Oops. Was I meant to do that?"; NO GLITCH in this episode), the welcome, THE PICK (the ball 50 g; squash it flat: 1 THE SAME, 2 MORE,
// 3 LESS), THE LOCK-IN and THE PICKS (Basil 1, Momo 2, Pip 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP11 Explained's s1.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 };
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// on the desk (world vd3): the electronic balance (empty, 0 g) at the left; a wooden board at the right with the ball of plasticine and,
// once Momo has squashed hers (the hook), her pancake beside it. o.lit: the ball glows a little (the dives)
const DBAL = [800, 800, .26], DBALL = [1000, 806, .42], DPAN = [1108, 806, .36];
const deskRig = (t, o = {}) => TF(DBAL[0], DBAL[1], DBAL[2], ebalE10(t, { read: "0" }))
  + `<rect x="955" y="798" width="210" height="10" rx="4" fill="#C9955A" stroke="${P.ink}" stroke-width="3"/>`
  + (o.lit ? `<circle cx="${DBALL[0]}" cy="${DBALL[1] - 30}" r="${n2(46 + 6 * Math.sin(t * 5))}" fill="${P.sun}" opacity=".45"/>` : "")
  + TF(DBALL[0], DBALL[1], DBALL[2], ballP(t, { r: 70 })) + (o.noPan ? "" : TF(DPAN[0], DPAN[1], DPAN[2], pancakeP(t, { r: 70, id: "dk" })));
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));
// the "?" sticker over a balance's display (balance units): a yellow note, a big ?, a little wobble
const qSticker = (t) => { const [x0, y0, x1, y1] = EB.disp, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2; return `<g transform="translate(${cx} ${cy}) rotate(${n2(-5 + 2 * Math.sin(t * 2.3))})"><rect x="${n2((x0 - x1) / 2 - 22)}" y="${n2((y0 - y1) / 2 - 16)}" width="${n2(x1 - x0 + 44)}" height="${n2(y1 - y0 + 32)}" rx="12" fill="${P.sun}" stroke="${P.ink}" stroke-width="6"/>` + T(0, 32, "?", 92, P.ink) + `</g>`; };

// the hook picture (full frame): two balances side by side on a table; the ball (50 g) on the left; the SAME plasticine squashed flat on
// the right, its display covered by a big ?; DOES SQUASHING / CHANGE ITS MASS? slams in at the top
const HB = [[540, 930], [1380, 930]], HBK = 1.05;
function hookPic(t) { const sq = MK("squash") - .1, bounce = 1 - .12 * pulse(t, sq, .05, .35);
  return stageBG("vd3", [960, 640], 2.2, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".45"/>`
    + `<rect x="0" y="925" width="1920" height="155" fill="#C9A36B"/><path d="M0 925 H1920" stroke="${P.ink}" stroke-width="6"/>`
    + TF(HB[0][0], HB[0][1], HBK, ebalE10(t, { read: "50", on: ballP(t, { r: 92 }) }))
    + TF(HB[1][0], HB[1][1], HBK, ebalE10(t, { read: "", on: `<g transform="scale(1 ${n2(bounce)})">${pancakeP(t, { r: 92, id: "hk" })}</g>` }) + qSticker(t))
    + slamV2("DOES SQUASHING", 150, 96, "#fff", clamp((t - .05) / .2)) + slamV2("CHANGE ITS MASS?", 285, 110, P.sun, clamp((t - .25) / .2))
    + chipA(t, MK("ball") - .1, 540, 1012, "a ball of plasticine", 46, "#fff") + chipA(t, sq, 1380, 1012, "squashed flat", 46, "#fff")
    + sfxWord(t, sq, 1480, 470, "SQUISH!", { size: 72, d: .9, rot: 8 }); }

// the Help Desk wide (world vd3): the trio round the desk, the balance, the ball and Momo's pancake on the board
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = stageBG("vd3", [960, 700], 1.3, [960, 600]);
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskRig(t, o), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }
// the trio beat's close set: the desk top big, a wooden board, the plasticine on it (squashed at f)
const benchCU = (t, wx, f, X = 860, K = 1.9) => stageBG("vd3", [wx, 700], 2.0, [960, 540], { blur: 4 }) + `<rect x="-20" y="900" width="1960" height="200" fill="url(#e12Desk)"/><path d="M-20 900 H1940" stroke="#A3865A" stroke-width="6"/>`
  + `<rect x="${X - 330}" y="884" width="660" height="26" rx="8" fill="#C9955A" stroke="${P.ink}" stroke-width="5"/>` + TF(X, 888, K, squashP(t, f, { r: 70, id: "bc" }));

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the ball (50 g) beside the pancake (?), DOES SQUASHING CHANGE ITS MASS?; Heart inside the first second */
  { t0: 0, kind: "INS", subj: ["hook-balances"], scene: "hook", label: "INSERT: the hook: the ball (50 g) beside the pancake (?), DOES SQUASHING CHANGE ITS MASS?",
    render: (t) => hookPic(t) + say("h001", 960, 470, t, { maxW: 560 }) + LOGO(t) },
  /* 2 WIDE: the void deck Help Desk, the trio, the plasticine on the board */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck Help Desk, the trio, the plasticine",
    render: (t) => deskWide(t, { noPan: 1, mp: [[0, "thinking"]], pp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + say("h002", 960, 200, t) + LOGO(t) },
  /* 3 TWO-SHOT: Momo and Pip at the plasticine: Momo presses the ball flat with both paws (SPLAT!) */
  { t0: LB("h002") + .3, kind: "TWO", subj: ["momo", "pip"], scene: "hook", label: "TWO-SHOT: Momo and Pip at the plasticine; Momo presses it flat (SPLAT!)",
    render: (t) => { const sp = MK("splat"), f = clamp((t - sp - .05) / .22), dip = 70 * pulse(t, sp + .08, .12, .25);
      return benchCU(t, 900, f, 960, 1.9) + stageCast("momo", 560, 1130 + dip, 800, t, { look: 4, keepPose: true, poses: [[0, "pointing"], [sp - .35, "cheer"], [sp + .1, "surprised"]], achieved: true })
        + stageCast("pip", 1460, 1110, 760, t, { flip: true, look: -4, keepPose: true, poses: [[0, "thinking"], [sp + .15, "surprised"]] }) + sfxWord(t, sp + .08, 960, 330, "SPLAT!", { size: 120, d: 1.0, rot: -6 }) + LOGO(t); } },
  /* 4 CLOSE-UP: Momo: "Oops. Was I meant to do that?" (oops), the flat plasticine beside her */
  { t0: MK("splat") + 1.0, kind: "CU", subj: ["momo"], scene: "hook", label: "CLOSE-UP: Momo: was I meant to do that? (oops)",
    render: (t) => benchCU(t, 1300, 1, 1460, 1.5) + stageCast("momo", 640, 1430, 1250, t, { look: 3, poses: [[0, "oops"]] }) + say("p001", 1350, 330, t, { maxW: 620 }) + LOGO(t) },
  /* 5 WIDE (the welcome opens on its wide): the trio at the Help Desk (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk",
    render: (t) => { const w0 = LA("h003") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 THE SAME, 2 MORE, 3 LESS; the pictures: the pancake on a balance reading "? g" and a sign
const FIXLAB3 = [["", "THE SAME"], ["", "MORE"], ["", "LESS"]];
function x3fixPic(t, n) { return cardPic12(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#3A8DFF", "#FF6A3D", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(80, 80 * 400 / tw(s, 80, 700));
  let s = `<g filter="url(#drop)"><rect x="-230" y="-250" width="460" height="500" rx="34" fill="#FFF8EA" stroke="${col}" stroke-width="12"/></g><clipPath id="fcc${n}"><rect x="-220" y="-240" width="440" height="320" rx="26"/></clipPath><g clip-path="url(#fcc${n})"><rect x="-220" y="-240" width="440" height="320" fill="#E4F1FA"/><g transform="translate(0 -60)">${x3fixPic(t, n)}</g></g>`
    + `<path d="M-230 82 h460 v134 a34 34 0 0 1 -34 34 h-392 a34 34 0 0 1 -34 -34z" fill="${col}"/>` + (l1 ? T(0, 156, l1, fit(l1), "#fff") + T(0, 226, l2, fit(l2), "#fff") : T(0, 196, l2, fit(l2), "#fff"))
    + `<g transform="translate(-180 -196)" filter="url(#dropS)"><circle r="76" fill="${P.sun}" stroke="${P.ink}" stroke-width="8"/></g>` + T(-180, -166, String(n), 92, P.ink);
  if (o.glow) s = `<rect x="-252" y="-272" width="504" height="544" rx="44" fill="none" stroke="${P.sun}" stroke-width="${n2(14 * o.glow)}" opacity="${n2(Math.min(1, o.glow))}"/>` + s;
  if (o.stamp && t >= o.stamp[1]) s += TF(0, -70, lerp(2, 1, eo((t - o.stamp[1]) / .15)), `<g transform="rotate(-12)"><rect x="-190" y="-50" width="380" height="100" rx="18" fill="${P.leaf}" stroke="#fff" stroke-width="8"/>${T(0, 22, o.stamp[0], 60, "#fff")}</g>`);
  if (o.note && t >= o.note[1]) s += TF(0, 340, spring(t, o.note[1], .4), tpill(0, 0, o.note[0], 54, o.note[2] || "#fff", o.note[3] || P.ink, { w: 700 }));
  return s; }
const cards3 = (t, xs, y, k, o = {}) => [1, 2, 3].map((n) => { const ti = o.tin ? o.tin[n - 1] : -9, kk = k * (ti > -9 ? spring(t, ti, .45) : 1); if (kk < .02) return "";
  return TF(xs[n - 1], y, kk, x2fixCard(t, n, { glow: o.glow ? o.glow(n) : 0, stamp: o.stamp ? o.stamp(n) : null, note: o.note ? o.note(n) : null })); }).join("");
const stageQ = (t, txt) => DHUD(T(tw(txt, 50, 700) > 900 ? 880 : 960, 70, txt, tw(txt, 50, 700) > 900 ? 42 : 50, "#fff", { ls: 2, x: `stroke="${P.ink}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"` }));
const QTXT = "Squash it flat. Its mass will be...?";
// 7: the ball on a balance, big: 50 g (traced); "Squash it flat": it squashes to a pancake and a ? sticker covers the display. MASS pops.
const PB = { X: 1260, Y: 990, K: 1.45 };
function shotBall50(t) { const sq = MK("lsquash") - .05, f = clamp((t - sq) / .35), g = MK("g50") - .15;
  return bg("daystage") + `<rect width="1920" height="1080" fill="#FFF3DC" opacity=".25"/>` + TF(PB.X, PB.Y, PB.K, ebalE10(t, { read: t < sq + .2 ? "50" : "", on: squashP(t, f, { r: 92, id: "pb" }), trace: { digits: t < sq + .2 ? clamp((t - g) / .6) : 0 }, k: PB.K }) + (t >= sq + .2 ? qSticker(t) : ""))
    + LAB(partTag(t, g, 520, 820, "50 g", "the ball's mass", "#1F8A4C", PB.X + PB.K * EB.disp[0] - 10, PB.Y + PB.K * (EB.disp[1] + EB.disp[3]) / 2, { size: 64 }))
    + sfxWord(t, sq + .05, 1600, 330, "SQUISH!", { size: 80, d: 1.0, rot: 8 }) + stageQ(t, QTXT); }
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the ball on the balance, 50 g (MASS pops); squash it flat: the pancake, a ? over the display */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["ball-50g"], scene: "pick", label: "INSERT: the ball on the balance: 50 g (MASS); squashed flat, the display covered by a ?",
    render: (t) => shotBall50(t) + HUD(t) },
  /* 7b INSERT: the three cards (1 THE SAME, 2 MORE, 3 LESS) pop as Heart names them */
  { t0: gapCut("l102", "l102b"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the three cards (1 THE SAME, 2 MORE, 3 LESS)",
    render: (t) => bg("stage") + stageQ(t, QTXT) + [1, 2, 3].map((n) => { const ti = MK("c" + n) - .1, x = [480, 960, 1440][n - 1]; return t < ti ? OP(.35, TF(x, 600, .95, x2fixCard(t, n))) : OP(Math.min(1, .35 + .65 * clamp((t - ti) / .15)), TF(x, 600 - 18 * pulse(t, ti, .02, .25), .95, x2fixCard(t, n, { glow: .8 * pulse(t, ti, .02, .5) }))); }).join("") + HUD(t) },
  /* 8 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 9 CARD: THE LOCK-IN (6.5 s): the ring with the pancake on the balance (?), the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 10 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Momo 2, Pip 3 (Basil says his) */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (Basil 1, Momo 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [W1("p101")[10].a, "arms_crossed"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 620, 620, t, { maxW: 720 }) + HUD(t) },
  /* 11 CLOSE-UP: Momo (sure) with card 2: "Two! More! It looks bigger now!" */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (more)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("momo", 700, 1430, 1250, t, { achieved: true, poses: [[0, "pointing"], [W1("p102")[1].a, "cheer"], [W1("p102")[1].a + 1.3, "pointing"], [LB("p102") + .3, "sit"]], look: 2 }) + say("p102", 1300, 720, t, { maxW: 700 }) + HUD(t) },
  /* 12 CLOSE-UP: Pip (unsure) with card 3: "Three. Less. It's so much thinner." */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (less, unsure)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("pip", 1240, 1400, 1180, t, { flip: true, poses: [[0, "thinking"], [W1("p103")[1].a, "worried"], [LB("p103") + .2, "thinking"]], look: -2 }) + say("p103", 620, 720, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0], RC[1] + 130, .6, ebalE10(t, { read: "", on: pancakeP(t, { r: 92, id: "lk" }) }) + qSticker(t))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 for the crossed arms
// (the spot-the-mistake: the buddies score nothing on a buddy's mistake), then YOU +1 and Basil +1 (card 1)
SCORE4.push([MK("coin1") - .05, 1, 0, 0, 0], [MK("coin") - .05, 2, 0, 0, 1]);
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
