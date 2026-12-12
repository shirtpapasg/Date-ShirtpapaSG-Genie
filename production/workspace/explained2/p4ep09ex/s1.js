// s1.js: P4 EP9 Explained "Solid, Liquid or Gas?" (29 Nov 2026): THE HOOK (two plastic syringes, no needles, tips capped: one full of air,
// one full of water, a hand on each plunger, WHICH ONE CAN YOU SQUASH?, Heart's voice at 0.3 s), the quick trio beat (Pip: "is it safe?";
// Heart: no needles, caps on; NO GLITCH in this episode), the welcome, THE PICK, THE LOCK-IN and THE PICKS (Basil 1, Momo 2, Pip 3).
// STAGED SHOTS (../kit/stage.js): every shot composed for itself; cuts only in the gaps between lines. No costumes: the buddies in their
// painted P4 look (Pip's goggles; Basil and Momo bare). Built on P4 EP8 Explained's s1.js.
window.PIP_HELMET = false; window.BASIL_HELMET = false;
window.CAP = () => null;                                    // no code-drawn hat on anyone (ep3art.js detHat stays off)
const slamV2 = (txt, y, size, col, k, x = 960) => k <= 0 ? "" : TF(x, y, lerp(2.4, 1, eo(k)) * (1 + .05 * wob(k, 1, .4)), `<g transform="translate(0 10)">${T(0, size * .35, txt, size, P.ink, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .2)}" stroke-linejoin="round" paint-order="stroke"` })}</g>` + T(0, size * .35 - 4, txt, size, col, { ls: 4, x: `stroke="${P.ink}" stroke-width="${n2(size * .15)}" stroke-linejoin="round" paint-order="stroke"` }));
const W1 = (id) => TL.lines[id].words, LA = (id) => W1(id)[0].a, LB = (id) => W1(id)[W1(id).length - 1].b;
const gapCut = (a, b, f = .5) => LB(a) + (LA(b) - LB(a)) * f;
const LAB = (s) => `<g data-lab="1">${s}</g>`;
const DK = { x: 980, y: 800, k: 1.13 };
const SYA = [830, 782, .22], SYW = [1110, 782, .22];        // the air syringe and the water syringe lying on the desk (world vd3)
const deskW = (t) => TF(DK.x, DK.y, DK.k, deskV3(t, { cross: 1, proper: 1 }));
// the two syringes on the desk (world): o.lit (the air syringe glows), o.push (the air plunger in)
const deskSyr = (t, o = {}) => TF(SYA[0], SYA[1], SYA[2], syrE9(t, { push: o.push || 0, glow: o.lit ? .5 + .5 * Math.sin(t * 5) : 0 })) + TF(SYW[0], SYW[1], SYW[2], syrE9(t, { water: true }));
const BAS = [1170, 960, 380], MOM = [500, 1010, 380], PIP = [1505, 1012, 370];
// A WAVE THAT MOVES: the paw goes up, the body rocks 2-3 times (lib.js waving rock), then the arm comes down. Never a raised arm held still.
const waveOnce = (t0, d = 1.35) => [[t0, "waving"], [t0 + d, "sit"]];
const LOGO = (t) => logo(t);
const chipA = (t, t0, x, y, txt, size = 50, fill = P.sun, ink = P.ink) => t < t0 ? "" : LAB(TF(x, y, spring(t, t0, .4), tpill(0, 0, txt, size, fill, ink, { w: 700 })));

// the hook picture (full frame): the two syringes big, one above the other, a hand on each plunger; WHICH ONE CAN YOU SQUASH? slams in
function hookPic(t) { return stageBG("vd3", [960, 640], 2.2, [960, 560], { blur: 6 }) + `<rect width="1920" height="1080" fill="#EAF6FF" opacity=".45"/>`
  + syrHand(t, 1010, 500, 1.12, 0) + syrHand(t, 1010, 830, 1.12, 0, { water: true })
  + slamV2("WHICH ONE CAN YOU SQUASH?", 190, 96, P.sun, clamp((t - .05) / .2))
  + chipA(t, .5, 1720, 500, "AIR", 52, "#fff") + chipA(t, .8, 1720, 830, "WATER", 52, "#fff", "#1D5E93"); }

// the Help Desk wide (world vd3): the trio round the desk, the two syringes on it
function deskWide(t, o = {}) { const c = stageCam([960, 700], 1.3, [960, 600]), at = (p) => camPt(c, p); let s = stageBG("vd3", [960, 700], 1.3, [960, 600]);
  { const [x, y] = at(BAS); s += stageCast("basil", x, y, BAS[2] * c[0], t, { flip: true, poses: o.bp || [[0, "sit"]], look: -4 }); }
  s += CAM(deskW(t) + deskSyr(t, o), c[0], c[1], c[2]);
  { const [x, y] = at(MOM); s += stageCast("momo", x + 60, y, MOM[2] * c[0], t, { poses: o.mp || [[0, "sit"]], look: 4 }); }
  { const [x, y] = at(PIP); s += stageCast("pip", x - 40, y, PIP[2] * c[0], t, { flip: true, poses: o.pp || [[0, "sit"]], look: -4 }); }
  return s; }

// 4: close on the two tips: NO NEEDLES · CAPS ON, PLASTIC; SAFE!
function shotSafe(t) { const n = MK("needles") - .2, c = MK("capson") - .2, sf = MK("safe") - .1;
  return plainBackdrop({ c0: "#F1FBEA", c1: "#BFE3B0" }) + TF(560, 380, 2.0, syrE9(t, {})) + TF(560, 760, 2.0, syrE9(t, { water: true }))
    + chipA(t, LA("h005") - .1, 360, 1000, "PLASTIC", 50, "#fff")
    + LAB(partTag(t, n, 1640, 170, "NO NEEDLES", "", "#2F7A2A", 1395, 330, { size: 56 }))
    + LAB(partTag(t, c, 1640, 990, "CAPS ON", "", "#C4430F", 1395, 800, { size: 56 }))
    + (t >= sf ? TF(1660, 580, spring(t, sf, .4), `<g transform="rotate(-10)"><rect x="-150" y="-62" width="300" height="124" rx="24" fill="${P.leaf}" stroke="#fff" stroke-width="9"/>${T(0, 26, "SAFE!", 76, "#fff")}</g>`) : ""); }

const SH_OPEN = () => [
  /* 1 INSERT, THE HOOK (0:00): the two syringes, a hand on each plunger, WHICH ONE CAN YOU SQUASH?; Heart inside the first second */
  { t0: 0, kind: "INS", subj: ["hook-syringes"], scene: "hook", label: "INSERT: the hook: the air syringe and the water syringe, hands on the plungers, WHICH ONE CAN YOU SQUASH?",
    render: (t) => hookPic(t) + say("h001", 470, 640, t) + LOGO(t) },
  /* 2 WIDE: the void deck Help Desk, the trio and the two syringes on it */
  { t0: gapCut("h001", "h002"), kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "hook", label: "WIDE: the void deck Help Desk, the trio and the two syringes",
    render: (t) => deskWide(t, { mp: [[0, "thinking"]], pp: [[0, "thinking"]], bp: [[0, "thinking"]] }) + say("h002", 960, 200, t) + LOGO(t) },
  /* 3 CLOSE-UP: Pip, careful: "Um... is it safe?" (squeamish, leaning back from the syringe in front of him) */
  { t0: gapCut("h002", "p001"), kind: "CU", subj: ["pip"], scene: "hook", label: "CLOSE-UP: Pip: is it safe? (the syringe at arm's length)",
    render: (t) => stageBG("vd3", [1500, 760], 2.0, [960, 540], { blur: 4 }) + TF(1260, 860, .62, syrE9(t, {}), -8) + stageCast("pip", 760, 1380, 1180, t, { poses: [[0, "surprised"]], look: 2 }) + say("p001", 1400, 300, t) + LOGO(t) },
  /* 4 INSERT: close on the tips: NO NEEDLES · CAPS ON (chips on the two syringes), SAFE! */
  { t0: gapCut("p001", "h005"), kind: "INS", subj: ["safe-tips"], scene: "hook", label: "INSERT: NO NEEDLES · CAPS ON (chips on the two syringes)", render: (t) => shotSafe(t) + LOGO(t) },
  /* 5 WIDE (the welcome opens on its wide): the trio at the Help Desk (waves that move) */
  { t0: SCN.welcome.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "welcome", label: "WIDE: welcome: the trio at the Help Desk",
    render: (t) => { const w0 = LA("h003") + .05; return deskWide(t, { bp: [[0, "sit"], ...waveOnce(w0 + .5)], mp: [[0, "sit"], ...waveOnce(w0)], pp: [[0, "sit"], ...waveOnce(w0 + 1.0)] }) + LOGO(t); } },
];
/* ================================================================ THE PICK, THE LOCK-IN, THE PICKS (the score bar appears here) ================================================================ */
// the three cards (P4 EP3's readable card design): 1 AIR, 2 WATER, 3 BOTH; the pictures: the air syringe, the water syringe, both
const FIXLAB3 = [["", "AIR"], ["", "WATER"], ["", "BOTH"]];
function x3fixPic(t, n) { return syrCard9(t, n); }
function x2fixCard(t, n, o = {}) { const col = ["#FF6A3D", "#3AA6E8", "#8B5CF6"][n - 1], [l1, l2] = FIXLAB3[n - 1], fit = (s) => Math.min(80, 80 * 400 / tw(s, 80, 700));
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
const QTXT = "Push the plungers: which one goes in?";
const SH_PICK = () => [
  /* 6 WIDE (the pick opens on its wide): the trio on the game stage; the score bar appears */
  { t0: SCN.pick.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "pick", label: "WIDE: the game stage, the trio (the score bar appears)",
    render: (t) => bg("stage") + stageQ(t, "THE BIG QUESTION") + stageCast("momo", 560, 1040, 400, t, { poses: [[0, "thinking"]], look: 3 }) + stageCast("pip", 960, 1040, 390, t, { poses: [[0, "thinking"]] }) + stageCast("basil", 1360, 1040, 400, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + HUD(t) },
  /* 7 INSERT: the two syringes with the hands on the plungers, then the three cards pop as Heart names them */
  { t0: gapCut("l101", "l102"), kind: "INS", subj: ["cards"], scene: "pick", label: "INSERT: the syringes, then the three cards (1 AIR, 2 WATER, 3 BOTH)",
    render: (t) => bg("daystage") + (t < MK("c1") - .1 ? syrHand(t, 1010, 420, .95, 0) + syrHand(t, 1010, 720, .95, 0, { water: true }) : "") + stageQ(t, QTXT) + cards3(t, [480, 960, 1440], 600, .95, { tin: [MK("c1") - .1, MK("c2") - .1, MK("c3") - .1] }) + HUD(t) },
  /* 8 MEDIUM: the trio turn to the viewer; the YOU hand counts one, two, three */
  { t0: gapCut("l102b", "l103"), kind: "MED", subj: ["basil", "momo", "pip"], scene: "pick", label: "MEDIUM: the trio to the viewer; the YOU hand counts",
    render: (t) => bg("stage") + stageCast("momo", 330, 1330, 760, t, { poses: [[0, "sit"]], look: 3 }) + stageCast("pip", 900, 1330, 740, t, { poses: [[0, "sit"]] }) + stageCast("basil", 1400, 1330, 760, t, { flip: true, poses: [[0, "sit"]], look: -3 })
      + (t >= MK("f1") - .1 ? TF(1720, 560, spring(t, MK("f1") - .1, .4) * .8, countHand(t < MK("f2") ? 1 : t < MK("f3") ? 2 : 3, {}) + youPill(0, -170, .9)) : "") + HUD(t) },
  /* 9 CARD: THE LOCK-IN (6.5 s): the ring with the two syringes, the cards under it */
  { t0: SCN.lock.t0, kind: "CARD", subj: ["lock"], scene: "lock", label: "CARD: the lock-in (the ring, 6 s)", render: (t, sh) => lockCard(t) + HUD(t) },
  /* 10 WIDE (the picks open on their wide): each buddy under their card: Basil 1, Momo 2, Pip 3 */
  { t0: SCN.picks.t0, kind: "WIDE", subj: ["basil", "momo", "pip"], scene: "picks", label: "WIDE: the picks (Basil 1, Momo 2, Pip 3)",
    render: (t) => bg("stage") + cards3(t, [480, 960, 1440], 300, .62, { glow: (n) => t >= SCN.picks.t0 + .2 + (n - 1) * .25 ? .6 : 0 })
      + stageCast("basil", 480, 1050, 390, t, { poses: [[0, "pointing"], [W1("p101")[4].a, "arms_crossed"]], look: 3 }) + stageCast("momo", 960, 1050, 380, t, { poses: [[0, "thinking"]] }) + stageCast("pip", 1440, 1050, 370, t, { flip: true, poses: [[0, "thinking"]], look: -3 }) + say("p101", 1180, 560, t, { maxW: 700 }) + HUD(t) },
  /* 11 CLOSE-UP: Momo (curious, excited) with card 2: "Two! Water! It's so splashy and squishy!" */
  { t0: gapCut("p101", "p102"), kind: "CU", subj: ["momo"], scene: "picks", label: "CLOSE-UP: Momo picks 2 (water)",
    render: (t) => bg("stage") + TF(1500, 300, .7, x2fixCard(t, 2)) + stageCast("momo", 760, 1430, 1250, t, { poses: [[0, "pointing"], [W1("p102")[2].a, "cheer"], [LB("p102") + .2, "sit"]], look: 2, achieved: true }) + say("p102", 1300, 720, t, { maxW: 700 }) + HUD(t) },
  /* 12 CLOSE-UP: Pip (careful) with card 3: "Three. Both. Neither one is hard like a solid." */
  { t0: gapCut("p102", "p103"), kind: "CU", subj: ["pip"], scene: "picks", label: "CLOSE-UP: Pip picks 3 (both)",
    render: (t) => bg("stage") + TF(420, 300, .7, x2fixCard(t, 3)) + stageCast("pip", 1240, 1400, 1180, t, { flip: true, poses: [[0, "thinking"], [W1("p103")[2].a, "pointing"], [LB("p103") + .2, "sit"]], look: -2 }) + say("p103", 620, 720, t, { maxW: 700 }) + HUD(t) },
];
// the lock-in card (P4 EP3's ring and timing; Pip big at the left, bouncing on the ticks)
function lockCard(t) { const r0 = MK("ring0"), bell = MK("bell"), D = Math.round(bell - r0), rs = ringState(t, r0, D), inT = t >= r0 && t < bell, shut = pulse(t, bell, .01, .6), b = Math.floor(t - r0), RC = [960, 345], RR = 228, s0 = SCN.lock.t0;
  const inner = `<clipPath id="lkV3"><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}"/></clipPath><circle cx="${RC[0]}" cy="${RC[1]}" r="${RR - 26}" fill="#E8F3FF"/><g clip-path="url(#lkV3)">${TF(RC[0] + 30, RC[1] - 60, .34, syrE9(t, {}))}${TF(RC[0] + 30, RC[1] + 60, .34, syrE9(t, { water: true }))}</g>`;
  const ring = ringTimer(RC[0], RC[1], t < bell ? rs.frac : 0, t < bell ? rs.secs : 0, t, { R: RR, sw: 34, tick: rs.tick, shut, chg: inT || (t >= bell && t < bell + .5) ? (t >= bell ? bell : rs.chg) : -9, ns: 1.3, inner });
  return bg("stage") + T(960, 64, QTXT, 46, "#fff", { w: 600 }) + TF(...RC, spring(t, s0, .45) * (1 + .03 * (inT ? rs.tick : 0)), `<g transform="translate(${-RC[0]} ${-RC[1]})">${ring}</g>`)
    + cards3(t, [600, 990, 1380], 880, .8, { glow: (n) => (inT && b % 3 === n - 1 ? .5 + rs.tick * .5 : 0) })
    + OP(ramp(t, r0 - .15, .2) * (t < bell ? .75 + .25 * Math.sin(t * 9) : 1), T(1745, 800, "LOCK IT IN!", 52, P.sun, { ls: 4 }))
    + (t >= bell + .05 ? stamp(t, bell + .05, 960, 610) : "")
    + stageCast("pip", 190, 1076, 440, t, { poses: [[s0, "thinking"], [bell + .4, "sit"]], look: 4, jump: [[r0 + 1.5, 14], [r0 + 3.5, 14], [r0 + 5.4, 10]] }); }
// HUD here = the logo + the four-face score bar (the bar is shown only from the pick to the answer). The score: YOU +1 and Basil +1 (card 1)
SCORE4.push([MK("coin") - .05, 1, 0, 0, 1]);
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
